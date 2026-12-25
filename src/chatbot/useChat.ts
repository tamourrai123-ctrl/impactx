import { useCallback, useEffect, useRef, useState } from 'react'
import { streamChat, submitLead, ApiError } from './api'
import type { ChatMessage, LeadDraft, LeadState } from './types'

export const WELCOME = `Hey! Welcome to ImpactX Marketing 👋

I'm your AI assistant. Looking to grow your business, improve your website, or automate your operations? Let's figure out what you need.`

const KEY = 'impactx-chat-v1'
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2))
const welcome = (): ChatMessage => ({ id: 'welcome', role: 'assistant', content: WELCOME, ts: Date.now(), local: true })

interface Saved { sessionId: string; messages: ChatMessage[]; lead: LeadDraft | null; leadState: LeadState }
function load(): Saved {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null') as Saved | null
    if (s?.messages?.length) return { ...s, messages: s.messages.map((m) => ({ ...m, failed: false })) }
  } catch { /* storage unavailable or corrupt: start fresh */ }
  return { sessionId: uid(), messages: [welcome()], lead: null, leadState: 'idle' }
}

export function useChat() {
  const [init] = useState(load)
  const [sessionId, setSessionId] = useState(init.sessionId)
  const [messages, setMessages] = useState<ChatMessage[]>(init.messages)
  const [lead, setLead] = useState<LeadDraft | null>(init.lead)
  const [leadState, setLeadState] = useState<LeadState>(init.leadState)
  const [leadError, setLeadError] = useState('')
  const [streaming, setStreaming] = useState(false)
  const abort = useRef<AbortController | null>(null)
  const live = useRef(messages)
  live.current = messages

  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify({ sessionId, messages, lead, leadState } satisfies Saved)) } catch { /* ignore */ }
  }, [sessionId, messages, lead, leadState])

  const history = (list: ChatMessage[]) => list.filter((m) => !m.local && !m.failed && m.content.trim()).map(({ role, content }) => ({ role, content }))

  const run = useCallback(async (base: ChatMessage[]) => {
    const reply: ChatMessage = { id: uid(), role: 'assistant', content: '', ts: Date.now() }
    setMessages([...base, reply])
    setStreaming(true)
    setLead(null)
    setLeadState('idle')
    const ctrl = new AbortController()
    abort.current = ctrl
    try {
      await streamChat(history(base), {
        onToken: (t) => setMessages((cur) => cur.map((m) => (m.id === reply.id ? { ...m, content: m.content + t } : m))),
        onLead: (d) => setLead(d),
      }, ctrl.signal)
    } catch (e) {
      if ((e as Error).name === 'AbortError') return
      const msg = e instanceof ApiError ? e.message : 'Something went wrong. Please try again.'
      setMessages((cur) => cur.map((m) => (m.id === reply.id ? { ...m, content: m.content ? `${m.content}\n\n${msg}` : msg, failed: true } : m)))
    } finally {
      setStreaming(false)
      abort.current = null
    }
  }, [])

  const send = useCallback((text: string) => {
    const content = text.trim()
    if (!content || streaming) return
    void run([...live.current, { id: uid(), role: 'user' as const, content, ts: Date.now() }])
  }, [run, streaming])

  const retry = useCallback(() => {
    if (streaming) return
    const cur = live.current
    const trimmed = cur.filter((m, i) => !(m.failed && i === cur.length - 1))
    if (trimmed[trimmed.length - 1]?.role === 'user') void run(trimmed)
  }, [run, streaming])

  const clear = useCallback(() => {
    abort.current?.abort()
    setStreaming(false)
    setMessages([welcome()])
    setLead(null)
    setLeadState('idle')
    setLeadError('')
    setSessionId(uid())
  }, [])

  const confirmLead = useCallback(async () => {
    if (!lead || leadState === 'sending') return
    setLeadState('sending'); setLeadError('')
    try {
      await submitLead(lead, history(messages), sessionId)
      setLeadState('sent')
      setMessages((cur) => [...cur, { id: uid(), role: 'assistant', content: `Thanks ${lead.name.split(' ')[0]}, your enquiry is with the ImpactX team and they will reply to ${lead.email}. Anything else I can help with while you're here?`, ts: Date.now(), local: true }])
    } catch (e) {
      setLeadState('error')
      setLeadError(e instanceof ApiError ? e.message : 'We could not send your enquiry. Please try again.')
    }
  }, [lead, leadState, messages, sessionId])

  const dismissLead = useCallback(() => { setLead(null); setLeadState('idle'); setLeadError('') }, [])

  return { messages, streaming, lead, leadState, leadError, send, retry, clear, confirmLead, dismissLead }
}
