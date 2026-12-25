import 'dotenv/config'

const num = (v, d) => (Number.isFinite(Number(v)) && v !== undefined && v !== '' ? Number(v) : d)
const list = (v) => (v || '').split(',').map((s) => s.trim()).filter(Boolean)

export const config = {
  port: num(process.env.PORT, 8787),
  trustProxy: num(process.env.TRUST_PROXY, 1), // 1 = one proxy hop (Render, Railway, Fly). Use 0 for none.
  allowedOrigins: list(process.env.ALLOWED_ORIGINS), // e.g. https://impactx.vercel.app,https://www.yourdomain.com
  groq: {
    apiKey: process.env.GROQ_API_KEY || '',
    baseUrl: (process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/$/, ''),
    model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
    // gpt-oss models spend part of this budget on hidden reasoning, so keep headroom. Replies stay short because the prompt asks for it.
    maxTokens: num(process.env.GROQ_MAX_TOKENS, 1200),
    reasoningEffort: process.env.GROQ_REASONING_EFFORT || 'low', // used only by gpt-oss models: low | medium | high
    timeoutMs: num(process.env.GROQ_TIMEOUT_MS, 25000),
    temperature: num(process.env.GROQ_TEMPERATURE, 0.5),
  },
  supabase: { url: process.env.SUPABASE_URL || '', serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '' },
  email: {
    apiKey: process.env.BREVO_API_KEY || '',
    apiUrl: (process.env.BREVO_API_URL || 'https://api.brevo.com/v3').replace(/\/$/, ''),
    from: process.env.EMAIL_FROM || '',
    to: list(process.env.LEAD_NOTIFY_EMAIL),
  },
  limits: {
    chatPerMinute: num(process.env.RATE_CHAT_PER_MIN, 12),
    chatPerDay: num(process.env.RATE_CHAT_PER_DAY, 150),
    leadsPerHour: num(process.env.RATE_LEADS_PER_HOUR, 5),
    maxMessages: 20, // history turns accepted per request
    maxMessageChars: 1000,
    bodyBytes: '32kb',
  },
}

/** Returns a list of problems that stop the server from working. Called at startup. */
export function configProblems() {
  const p = []
  if (!config.groq.apiKey) p.push('GROQ_API_KEY is not set: chat will return a "not configured" error.')
  if (!config.supabase.url || !config.supabase.serviceKey) p.push('SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set: lead submission will fail.')
  if (!config.email.apiKey || !config.email.from || !config.email.to.length) p.push('BREVO_API_KEY / EMAIL_FROM / LEAD_NOTIFY_EMAIL not set: leads are saved but no email is sent.')
  if (!config.allowedOrigins.length) p.push('ALLOWED_ORIGINS is empty: browsers from other origins will be blocked.')
  return p
}
