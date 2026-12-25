import { Router } from 'express'
import { z } from 'zod'
import { config } from '../config.js'
import { streamChat, GroqError } from '../services/groq.js'
import { createStreamFilter, splitReply } from '../lib/leadDraft.js'

export const chatRouter = Router()

const body = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']), // clients can never send "system" messages
    content: z.string(),
  })).min(1).max(60),
})

chatRouter.post('/', async (req, res) => {
  const parsed = body.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: { code: 'invalid_request', message: 'Invalid request.' } })
  // keep the most recent turns, cap each message, drop empties
  const history = parsed.data.messages
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, config.limits.maxMessageChars) }))
    .filter((m) => m.content)
    .slice(-config.limits.maxMessages)
  if (!history.length || history[history.length - 1].role !== 'user') {
    return res.status(400).json({ error: { code: 'empty_message', message: 'Please type a message first.' } })
  }

  res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' })
  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
  const abort = new AbortController()
  res.on('close', () => { if (!res.writableEnded) abort.abort() })

  const filter = createStreamFilter()
  try {
    await streamChat(history, (tok) => { const out = filter.push(tok); if (out) send('token', { t: out }) }, abort.signal)
    const { tail, full } = filter.finish()
    if (tail) send('token', { t: tail })
    const { draft, draftError } = splitReply(full)
    if (draftError) console.warn('[chat] discarded lead draft:', draftError)
    if (!full.trim()) { send('error', { code: 'empty_reply', message: 'The assistant did not reply. Please try again.' }); return res.end() }
    if (draft) send('lead', draft)
    send('done', {})
  } catch (e) {
    if (e instanceof GroqError) { if (e.code !== 'client_closed') send('error', { code: e.code, message: e.message }) }
    else { console.error('[chat] unexpected:', e); send('error', { code: 'server_error', message: 'Something went wrong. Please try again.' }) }
  }
  res.end()
})
