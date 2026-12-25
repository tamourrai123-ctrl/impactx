// Prints the model IDs your Groq key can use. Never prints the key itself.
import { config } from '../src/config.js'

if (!config.groq.apiKey) { console.error('GROQ_API_KEY is empty in server/.env'); process.exit(1) }
const res = await fetch(`${config.groq.baseUrl}/models`, { headers: { Authorization: `Bearer ${config.groq.apiKey}` } })
if (!res.ok) { console.error(`Groq answered HTTP ${res.status}. ${res.status === 401 ? 'The API key looks invalid.' : ''}`); process.exit(1) }
const ids = (await res.json()).data.map((m) => m.id).sort()
const skip = /whisper|tts|orpheus|guard|safeguard|embed/i
console.log('Chat models available to your key:')
for (const id of ids.filter((i) => !skip.test(i))) console.log('  ' + id)
console.log('\nSet one of them as GROQ_MODEL in server/.env')
