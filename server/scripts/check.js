// Checks Brevo and Groq connections using server/.env. Never prints secrets.
import { config } from '../src/config.js'

const ok = (m) => console.log(`  OK    ${m}`)
const bad = (m) => console.log(`  FAIL  ${m}`)

console.log('Brevo')
if (!config.email.apiKey) bad('BREVO_API_KEY is empty')
else {
  try {
    const r = await fetch(`${config.email.apiUrl}/account`, { headers: { 'api-key': config.email.apiKey, Accept: 'application/json' } })
    if (r.ok) ok('key accepted')
    else if (r.status === 401) bad('key rejected by Brevo. Use an API key (starts with xkeysib-), not an SMTP key.')
    else bad(`Brevo answered HTTP ${r.status}`)
  } catch (e) { bad(`could not reach Brevo: ${e.message}`) }
  if (!config.email.from) bad('EMAIL_FROM is empty')
  else {
    const addr = (config.email.from.match(/<([^>]+)>/)?.[1] || config.email.from).trim().toLowerCase()
    try {
      const r = await fetch(`${config.email.apiUrl}/senders`, { headers: { 'api-key': config.email.apiKey, Accept: 'application/json' } })
      if (r.ok) {
        const j = await r.json().catch(() => ({}))
        const hit = (j.senders || []).find((x) => String(x.email).toLowerCase() === addr)
        if (!hit) bad(`EMAIL_FROM (${addr}) is not a sender in Brevo. Add it under Senders, Domains & Dedicated IPs.`)
        else if (hit.active === false) bad(`sender ${addr} is not verified yet. Open the verification email from Brevo.`)
        else ok(`sender ${addr} is verified`)
      }
    } catch { /* sender list is a nice-to-have */ }
  }
  if (!config.email.to.length) bad('LEAD_NOTIFY_EMAIL is empty')
}

console.log('Groq')
if (!config.groq.apiKey) bad('GROQ_API_KEY is empty')
else {
  try {
    const r = await fetch(`${config.groq.baseUrl}/models`, { headers: { Authorization: `Bearer ${config.groq.apiKey}` } })
    if (!r.ok) bad(`Groq answered HTTP ${r.status}`)
    else {
      const ids = (await r.json()).data.map((m) => m.id)
      ids.includes(config.groq.model) ? ok(`model "${config.groq.model}" available`) : bad(`model "${config.groq.model}" not available to your key (run npm run models)`)
    }
  } catch (e) { bad(`could not reach Groq: ${e.message}`) }
}
