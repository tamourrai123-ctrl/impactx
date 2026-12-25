export type Role = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: Role
  content: string
  ts: number
  /** Local-only messages (welcome text) are never sent to the AI. */
  local?: boolean
  /** Set when this assistant message failed; the UI offers a retry. */
  failed?: boolean
}

export interface LeadDraft {
  name: string
  email: string
  business_name: string
  website: string
  industry: string
  service_interest: string
  business_challenge: string
  budget: string
  project_details: string
  conversation_summary: string
}

export type LeadState = 'idle' | 'sending' | 'sent' | 'error'
