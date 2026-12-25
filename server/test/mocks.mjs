// Local stand-ins for Groq, Supabase (PostgREST) and Brevo. Used only by tests.
import http from 'node:http'

export const state = { groqRequests: [], leads: [], conversations: [], emails: [] }

const readBody = (req) => new Promise((r) => { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => r(b)) })
const json = (res, code, obj, headers = {}) => { res.writeHead(code, { 'Content-Type': 'application/json', ...headers }); res.end(JSON.stringify(obj)) }

export function startGroq(port) {
  return new Promise((ok) => {
    const s = http.createServer(async (req, res) => {
      const body = JSON.parse(await readBody(req))
      state.groqRequests.push({ auth: req.headers.authorization, body })
      const msgs = body.messages
      const last = msgs[msgs.length - 1].content
      if (last.includes('FAIL500')) return json(res, 500, { error: 'boom' })
      if (last.includes('RATE429')) return json(res, 429, { error: 'slow down' })
      if (last.includes('SLOW')) { await new Promise((r) => setTimeout(r, 3000)); return json(res, 200, {}) }
      const all = msgs.map((m) => m.content).join(' ')
      let reply = `Thanks for that. I can see ${msgs.length - 1} earlier message(s) in this chat.`
      if (/Sam Carter/.test(all) && /sam@acme\.com/.test(all)) {
        const draft = { name: 'Sam Carter', email: 'sam@acme.com', business_name: 'Acme Plumbing', website: '', industry: 'Plumbing', service_interest: 'Google Ads', business_challenge: 'Needs more local customers', budget: '', project_details: '', conversation_summary: 'Plumbing business wants more customers through Google Ads.' }
        reply = `Here is what I have: Sam Carter at Acme Plumbing wants Google Ads. Shall I send this to the team?\n<lead_draft>${JSON.stringify(draft)}</lead_draft>`
      }
      res.writeHead(200, { 'Content-Type': 'text/event-stream' })
      for (let i = 0; i < reply.length; i += 7) {
        res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: reply.slice(i, i + 7) } }] })}\n\n`)
        await new Promise((r) => setTimeout(r, 5))
      }
      res.write('data: [DONE]\n\n'); res.end()
    }).listen(port, () => ok(s))
  })
}

export function startSupabase(port) {
  return new Promise((ok) => {
    const s = http.createServer(async (req, res) => {
      const url = new URL(req.url, 'http://x')
      if (req.headers.apikey !== 'service-key-test') return json(res, 401, { message: 'bad key' })
      if (url.pathname === '/rest/v1/leads' && req.method === 'GET') {
        const email = url.searchParams.get('email')?.replace('eq.', '')
        return json(res, 200, state.leads.filter((l) => l.email === email).map((l) => ({ id: l.id })))
      }
      if (url.pathname === '/rest/v1/leads' && req.method === 'POST') {
        const row = { id: `lead-${state.leads.length + 1}`, ...JSON.parse(await readBody(req)) }
        state.leads.push(row)
        return json(res, 201, { id: row.id })
      }
      if (url.pathname === '/rest/v1/conversations' && req.method === 'POST') {
        state.conversations.push(JSON.parse(await readBody(req)))
        res.writeHead(201); return res.end()
      }
      json(res, 404, { message: 'nope' })
    }).listen(port, () => ok(s))
  })
}

export function startBrevo(port) {
  return new Promise((ok) => {
    const s = http.createServer(async (req, res) => {
      if (req.headers['api-key'] !== 'xkeysib-test') return json(res, 401, {})
      state.emails.push(JSON.parse(await readBody(req)))
      json(res, 201, { messageId: '<m1@brevo.test>' })
    }).listen(port, () => ok(s))
  })
}
