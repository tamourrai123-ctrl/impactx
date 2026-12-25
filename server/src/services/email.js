import { config } from '../config.js'

/** Accepts "Name <a@b.com>" or "a@b.com". */
function parseFrom(v) {
  const m = String(v).match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
  return m ? { name: m[1].replace(/^"|"$/g, '') || undefined, email: m[2].trim() } : { email: String(v).trim() }
}

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

/** Sends the team notification through Brevo's REST API (EMAIL_FROM must be a sender verified in Brevo). Returns true when sent. Never throws. */
export async function notifyTeam(lead, transcript = []) {
  const { apiKey, from, to, apiUrl } = config.email
  if (!apiKey || !from || !to.length) { console.warn('[email] not configured, skipping notification'); return false }
  const rows = [
    ['Name', lead.name], ['Email', lead.email], ['Business', lead.business_name], ['Website', lead.website], ['Industry', lead.industry],
    ['Service', lead.service_interest], ['Budget', lead.budget], ['Challenge', lead.business_challenge], ['Project details', lead.project_details],
    ['Conversation summary', lead.conversation_summary],
  ].filter(([, v]) => v)
  const html = `<h2>New website enquiry</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="vertical-align:top;color:#555"><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`
  const chat = (transcript || []).slice(-20).map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
  const html2 = chat.length ? `<h3>Conversation</h3><div style="font-family:sans-serif;font-size:13px;color:#333">${chat.map((l) => `<p>${esc(l).replace(/\n/g, '<br>')}</p>`).join('')}</div>` : ''
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + (chat.length ? `\n\n--- Conversation ---\n${chat.join('\n')}` : '')
  try {
    const res = await fetch(`${apiUrl}/smtp/email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': apiKey },
      body: JSON.stringify({
        sender: parseFrom(from), to: to.map((email) => ({ email })), replyTo: { email: lead.email },
        subject: `New enquiry: ${lead.name} (${lead.service_interest})`, htmlContent: html + html2, textContent: text,
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) { console.error('[email] Brevo HTTP', res.status, (await res.text().catch(() => '')).slice(0, 200)); return false }
    return true
  } catch (e) { console.error('[email] failed:', e.message); return false }
}
