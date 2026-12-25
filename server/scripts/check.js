// Checks Supabase, Brevo and Groq connections using server/.env. Never prints secrets.
import { config } from '../src/config.js'
import { createClient } from '@supabase/supabase-js'

const ok = (m) => console.log(`  OK    ${m}`)
const bad = (m) => console.log(`  FAIL  ${m}`)

console.log('Supabase')
if (!config.supabase.url || !config.supabase.serviceKey) bad('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is empty in server/.env')
else {
  try {
    const db = createClient(config.supabase.url, config.supabase.serviceKey, { auth: { persistSession: false } })
    for (const t of ['leads', 'conversations']) {
      const { error, count } = await db.from(t).select('id', { count: 'exact', head: true })
      if (!error) ok(`table "${t}" reachable (${count ?? 0} rows)`)
      else if (/relation .* does not exist|schema cache|PGRST205|42P01/i.test(`${error.code} ${error.message}`)) bad(`table "${t}" not found. Run supabase/schema.sql in the Supabase SQL Editor.`)
      else if (/invalid api key|JWT|apikey/i.test(error.message)) bad('key rejected. Use the secret / service_role key, not the publishable (anon) key.')
      else bad(`table "${t}": ${error.message || error.code || 'unknown error'}`)
    }
  } catch (e) { bad(`could not connect: ${e.cause?.code || e.message}. Check SUPABASE_URL.`) }
}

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
