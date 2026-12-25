import { spawn } from 'node:child_process'
import { startGroq, startSupabase, startBrevo, state } from './mocks.mjs'
import http from 'node:http'
await startGroq(9101); await startSupabase(9102); await startBrevo(9103)
// tiny control endpoint to read mock state
http.createServer((req, res) => { res.setHeader('Access-Control-Allow-Origin', '*'); res.end(JSON.stringify({ leads: state.leads, emails: state.emails, conversations: state.conversations })) }).listen(9104)
spawn('node', ['src/index.js'], { stdio: 'inherit', env: { ...process.env, PORT: '8787', TRUST_PROXY: '0', ALLOWED_ORIGINS: 'http://localhost:4173', GROQ_API_KEY: 'gsk_test_key', GROQ_BASE_URL: 'http://127.0.0.1:9101/v1', SUPABASE_URL: 'http://127.0.0.1:9102', SUPABASE_SERVICE_ROLE_KEY: 'service-key-test', BREVO_API_KEY: 'xkeysib-test', BREVO_API_URL: 'http://127.0.0.1:9103', EMAIL_FROM: 'a@b.test', LEAD_NOTIFY_EMAIL: 'team@impactx.test', RATE_CHAT_PER_MIN: '100' } })
