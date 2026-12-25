import type { ChatMessage, LeadDraft } from './types'

const BASE = (import.meta.env.VITE_CHAT_API_URL ?? '').replace(/\/$/, '')

export class ApiError extends Error {
  code: string
  constructor(message: string, code = 'error') { super(message); this.code = code }
}

interface StreamHandlers {
  onToken: (t: string) => void
  onLead: (d: LeadDraft) => void
}

/** Sends the conversation and reads the server-sent event stream. Resolves when the reply is complete. */
export async function streamChat(history: Pick<ChatMessage, 'role' | 'content'>[], h: StreamHandlers, signal: AbortSignal): Promise<void> {
  let res: Response
  try {
    res = await fetch(`${BASE}/api/chat`, {
      method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
    })
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e
    throw new ApiError("Can't reach the assistant right now. Check your connection and try again.", 'network')
  }
  if (!res.ok || !res.body) {
    const j = await res.json().catch(() => null)
    throw new ApiError(j?.error?.message ?? 'The assistant is unavailable right now. Please try again.', j?.error?.code ?? 'http')
  }
  const reader = res.body.getReader()
  const dec = new TextDecoder()
  let buf = ''
  let finished = false
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buf += dec.decode(value, { stream: true })
    let i: number
    while ((i = buf.indexOf('\n\n')) !== -1) {
      const block = buf.slice(0, i)
      buf = buf.slice(i + 2)
      const ev = /^event: (\w+)/m.exec(block)?.[1]
      const raw = /^data: (.*)$/m.exec(block)?.[1]
      if (!ev || raw === undefined) continue
      const data = JSON.parse(raw)
      if (ev === 'token') h.onToken(data.t)
      else if (ev === 'lead') h.onLead(data as LeadDraft)
      else if (ev === 'error') throw new ApiError(data.message, data.code)
      else if (ev === 'done') finished = true
    }
  }
  if (!finished) throw new ApiError('The response was interrupted. Please try again.', 'interrupted')
}

export async function submitLead(lead: LeadDraft, transcript: Pick<ChatMessage, 'role' | 'content'>[], sessionId: string): Promise<void> {
  let res: Response
  try {
    res = await fetch(`${BASE}/api/leads`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ confirmed: true, lead, transcript, sessionId, hp: '' }),
    })
  } catch {
    throw new ApiError("Can't reach the server. Check your connection and try again.", 'network')
  }
  if (res.ok) return
  const j = await res.json().catch(() => null)
  throw new ApiError(j?.error?.message ?? 'We could not send your enquiry. Please try again.', j?.error?.code ?? 'http')
}
