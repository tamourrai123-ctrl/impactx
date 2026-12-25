import { createClient } from '@supabase/supabase-js'
import { config } from '../config.js'

let client
function db() {
  if (!config.supabase.url || !config.supabase.serviceKey) throw new Error('supabase_not_configured')
  client ??= createClient(config.supabase.url, config.supabase.serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
  return client
}

/** Returns an existing lead from the same email in the last 24h, if any (duplicate protection). */
export async function findRecentLead(email) {
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString()
  const { data, error } = await db().from('leads').select('id').eq('email', email).gte('created_at', since).limit(1)
  if (error) throw new Error(`supabase_query_failed: ${error.message}`)
  return data?.[0] ?? null
}

export async function insertLead(lead) {
  const { data, error } = await db().from('leads').insert({ ...lead, lead_status: 'new' }).select('id').single()
  if (error) throw new Error(`supabase_insert_failed: ${error.message}`)
  return data
}

export async function insertConversation({ leadId, sessionId, transcript }) {
  const { error } = await db().from('conversations').insert({ lead_id: leadId, session_id: sessionId || null, messages: transcript })
  if (error) console.error('[supabase] conversation save failed:', error.message) // lead already saved; do not fail the visitor
}
