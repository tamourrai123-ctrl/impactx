import { Router } from 'express'
import { leadSubmitSchema } from '../lib/leadSchema.js'
import { findRecentLead, insertLead, insertConversation } from '../services/supabase.js'
import { notifyTeam } from '../services/email.js'

export const leadsRouter = Router()

leadsRouter.post('/', async (req, res) => {
  const parsed = leadSubmitSchema.safeParse(req.body)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return res.status(400).json({ error: { code: 'invalid_lead', message: issue?.message || 'Invalid enquiry.', field: issue?.path?.slice(-1)[0] } })
  }
  const { lead, transcript, sessionId, hp } = parsed.data
  // Honeypot filled in = bot. Pretend success so the bot learns nothing.
  if (hp) return res.json({ ok: true })

  try {
    if (await findRecentLead(lead.email)) {
      return res.status(409).json({ error: { code: 'duplicate', message: "We've already received an enquiry from this email in the last 24 hours. The team will be in touch." } })
    }
    const saved = await insertLead(lead)
    await insertConversation({ leadId: saved.id, sessionId, transcript })
    const emailed = await notifyTeam(lead)
    res.status(201).json({ ok: true, id: saved.id, emailed })
  } catch (e) {
    console.error('[leads]', e.message)
    const notConfigured = e.message === 'supabase_not_configured'
    res.status(notConfigured ? 503 : 500).json({ error: { code: 'save_failed', message: "We couldn't send your enquiry just now. Please try again, or use the contact form on this site." } })
  }
})
