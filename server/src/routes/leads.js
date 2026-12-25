import { Router } from 'express'
import { leadSubmitSchema } from '../lib/leadSchema.js'
import { notifyTeam } from '../services/email.js'

export const leadsRouter = Router()

// No database: enquiries are delivered by email only. Duplicate protection lives in memory (per running process).
const DAY = 24 * 3600 * 1000
const recent = new Map() // email -> time of last accepted enquiry
function seenRecently(email) {
  const now = Date.now()
  for (const [k, t] of recent) if (now - t > DAY) recent.delete(k)
  return recent.has(email.toLowerCase())
}

leadsRouter.post('/', async (req, res) => {
  const parsed = leadSubmitSchema.safeParse(req.body)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return res.status(400).json({ error: { code: 'invalid_lead', message: issue?.message || 'Invalid enquiry.', field: issue?.path?.slice(-1)[0] } })
  }
  const { lead, transcript, hp } = parsed.data
  // Honeypot filled in = bot. Pretend success so the bot learns nothing.
  if (hp) return res.json({ ok: true })

  if (seenRecently(lead.email)) {
    return res.status(409).json({ error: { code: 'duplicate', message: "We've already received an enquiry from this email in the last 24 hours. The team will be in touch." } })
  }
  // The email IS the record, so a failed email must never be reported as success.
  const emailed = await notifyTeam(lead, transcript)
  if (!emailed) {
    return res.status(503).json({ error: { code: 'save_failed', message: "We couldn't send your enquiry just now. Please try again, or use the contact form on this site." } })
  }
  recent.set(lead.email.toLowerCase(), Date.now())
  res.status(201).json({ ok: true })
})
