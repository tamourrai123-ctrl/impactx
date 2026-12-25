import express from 'express'
import { config } from './config.js'
import { securityHeaders, corsPolicy, chatLimiterMinute, chatLimiterDay, leadLimiter } from './middleware/security.js'
import { chatRouter } from './routes/chat.js'
import { leadsRouter } from './routes/leads.js'

export function createApp() {
  const app = express()
  app.set('trust proxy', config.trustProxy)
  app.disable('x-powered-by')
  app.use(securityHeaders)
  app.use(corsPolicy)
  app.use(express.json({ limit: config.limits.bodyBytes }))
  app.get('/health', (_req, res) => res.json({ ok: true }))
  app.use('/api/chat', chatLimiterMinute(), chatLimiterDay(), chatRouter)
  app.use('/api/leads', leadLimiter(), leadsRouter)
  app.use((_req, res) => res.status(404).json({ error: { code: 'not_found', message: 'Not found.' } }))
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.too.large') return res.status(413).json({ error: { code: 'too_large', message: 'Message too large.' } })
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: { code: 'invalid_request', message: 'Invalid request.' } })
    console.error('[server]', err)
    res.status(500).json({ error: { code: 'server_error', message: 'Something went wrong.' } })
  })
  return app
}

// Default export so platforms that pick src/app.js as the entry (Vercel) get a ready app.
export default createApp()
