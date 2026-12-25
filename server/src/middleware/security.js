import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { config } from '../config.js'

export const securityHeaders = helmet()

export const corsPolicy = cors({
  origin(origin, cb) {
    if (!origin) return cb(null, true) // same-origin tools, curl, health checks
    cb(null, config.allowedOrigins.includes(origin))
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  maxAge: 600,
})

const limiter = (windowMs, limit, message) => rateLimit({
  windowMs, limit, standardHeaders: 'draft-7', legacyHeaders: false,
  handler: (_req, res) => res.status(429).json({ error: { code: 'rate_limited', message } }),
})

export const chatLimiterMinute = () => limiter(60_000, config.limits.chatPerMinute, 'You are sending messages too quickly. Please wait a moment.')
export const chatLimiterDay = () => limiter(86_400_000, config.limits.chatPerDay, 'Daily message limit reached. Please use the contact form instead.')
export const leadLimiter = () => limiter(3_600_000, config.limits.leadsPerHour, 'Too many enquiries from this connection. Please try again later.')
