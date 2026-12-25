import { config } from '../config.js'
import { SYSTEM_PROMPT } from '../prompts/system.js'

export class GroqError extends Error {
  constructor(message, code, status) { super(message); this.code = code; this.status = status }
}

/** Streams a chat completion from Groq's OpenAI-compatible endpoint. Calls onToken for each text delta. */
export async function streamChat(history, onToken, signal) {
  if (!config.groq.apiKey) throw new GroqError('The assistant is not configured yet.', 'not_configured', 503)
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(new Error('timeout')), config.groq.timeoutMs)
  signal?.addEventListener('abort', () => ctrl.abort(new Error('client_closed')), { once: true })
  let res
  try {
    res = await fetch(`${config.groq.baseUrl}/chat/completions`, {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.groq.apiKey}` },
      body: JSON.stringify({
        model: config.groq.model,
        stream: true,
        temperature: config.groq.temperature,
        max_tokens: config.groq.maxTokens,
        ...(/gpt-oss/i.test(config.groq.model) ? { reasoning_effort: config.groq.reasoningEffort } : {}),
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
      }),
    })
  } catch (e) {
    clearTimeout(timer)
    if (ctrl.signal.reason?.message === 'timeout') throw new GroqError('The assistant took too long to respond.', 'timeout', 504)
    if (ctrl.signal.reason?.message === 'client_closed') throw new GroqError('Client closed the connection.', 'client_closed', 499)
    throw new GroqError('Could not reach the AI service.', 'upstream_unreachable', 502)
  }
  if (!res.ok) {
    clearTimeout(timer)
    const retry = res.status === 429
    console.error(`[groq] HTTP ${res.status}`, (await res.text().catch(() => '')).slice(0, 300))
    throw new GroqError(retry ? 'The assistant is busy right now. Please try again in a moment.' : 'The AI service returned an error.', retry ? 'upstream_busy' : 'upstream_error', retry ? 503 : 502)
  }
  try {
    const decoder = new TextDecoder()
    let buf = ''
    for await (const chunk of res.body) {
      buf += decoder.decode(chunk, { stream: true })
      let nl
      while ((nl = buf.indexOf('\n')) !== -1) {
        const line = buf.slice(0, nl).trim()
        buf = buf.slice(nl + 1)
        if (!line.startsWith('data:')) continue
        const data = line.slice(5).trim()
        if (data === '[DONE]') return
        try {
          const delta = JSON.parse(data).choices?.[0]?.delta?.content
          if (delta) onToken(delta)
        } catch { /* ignore malformed keep-alive lines */ }
      }
    }
  } catch (e) {
    if (ctrl.signal.reason?.message === 'timeout') throw new GroqError('The assistant took too long to respond.', 'timeout', 504)
    if (ctrl.signal.reason?.message === 'client_closed') throw new GroqError('Client closed the connection.', 'client_closed', 499)
    throw new GroqError('The response was interrupted.', 'stream_interrupted', 502)
  } finally {
    clearTimeout(timer)
  }
}
