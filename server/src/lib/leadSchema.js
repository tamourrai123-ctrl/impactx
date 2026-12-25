import { z } from 'zod'
import { SERVICE_OPTIONS } from '../prompts/system.js'

const text = (max) => z.string().trim().max(max).optional().default('')
const urlish = z.string().trim().max(200).optional().default('').refine(
  (v) => v === '' || /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v), 'Enter a valid website address.')

/** The draft the assistant proposes and the visitor confirms. */
export const leadDraftSchema = z.object({
  name: z.string().trim().min(2, 'Name is required.').max(100),
  email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(160),
  business_name: text(120),
  website: urlish,
  industry: text(100),
  service_interest: z.enum(SERVICE_OPTIONS).catch('Not sure yet'),
  business_challenge: text(1000),
  budget: text(80),
  project_details: text(2000),
  conversation_summary: text(1200),
}).refine((d) => d.business_challenge || d.project_details, { message: 'Describe the challenge or project.', path: ['business_challenge'] })


const turn = z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(4000) })

/** Body of POST /api/leads */
export const leadSubmitSchema = z.object({
  confirmed: z.literal(true, { errorMap: () => ({ message: 'The visitor must confirm before submitting.' }) }),
  lead: leadDraftSchema,
  transcript: z.array(turn).max(60).optional().default([]),
  sessionId: z.string().trim().max(80).optional().default(''),
  hp: z.string().max(200).optional().default(''), // honeypot: real visitors leave it empty
})
