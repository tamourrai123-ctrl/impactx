import { leadDraftSchema } from './leadSchema.js'

const OPEN = '<lead_draft>'
const CLOSE = '</lead_draft>'

/** Extracts and validates the assistant's lead draft from its full reply. Returns { text, draft|null, draftError|null }. */
export function splitReply(full) {
  const start = full.indexOf(OPEN)
  if (start === -1) return { text: full.trim(), draft: null, draftError: null }
  const text = full.slice(0, start).trim()
  const end = full.indexOf(CLOSE, start)
  const raw = full.slice(start + OPEN.length, end === -1 ? undefined : end).trim()
  try {
    const parsed = leadDraftSchema.safeParse(JSON.parse(raw))
    if (parsed.success) return { text, draft: parsed.data, draftError: null }
    return { text, draft: null, draftError: parsed.error.issues[0]?.message || 'invalid draft' }
  } catch {
    return { text, draft: null, draftError: 'unparseable draft' }
  }
}

/** Incrementally filters a streamed reply so the machine-readable block never reaches the visitor. */
export function createStreamFilter() {
  let full = ''
  let emitted = 0
  return {
    push(chunk) {
      full += chunk
      const idx = full.indexOf(OPEN)
      // hold back a possible partial tag at the tail
      const safeEnd = idx !== -1 ? idx : Math.max(emitted, full.length - (OPEN.length - 1))
      if (safeEnd <= emitted) return ''
      const out = full.slice(emitted, safeEnd)
      emitted = safeEnd
      return out
    },
    finish() {
      const idx = full.indexOf(OPEN)
      const out = idx === -1 ? full.slice(emitted) : ''
      emitted = full.length
      return { tail: out, full }
    },
  }
}
