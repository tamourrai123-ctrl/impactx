import { CheckCircle2, Loader2 } from 'lucide-react'
import type { LeadDraft, LeadState } from './types'

const rows: [keyof LeadDraft, string][] = [
  ['name', 'Name'], ['email', 'Email'], ['business_name', 'Business'], ['website', 'Website'], ['industry', 'Industry'],
  ['service_interest', 'Service'], ['business_challenge', 'Challenge'], ['budget', 'Budget'], ['project_details', 'Details'],
]

interface Props { lead: LeadDraft; state: LeadState; error: string; onConfirm: () => void; onEdit: () => void }

export default function LeadCard({ lead, state, error, onConfirm, onEdit }: Props) {
  if (state === 'sent') {
    return (
      <div role="status" className="mx-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-sm">
        <CheckCircle2 aria-hidden className="size-5 shrink-0 text-red" />Enquiry sent to the ImpactX team.
      </div>
    )
  }
  return (
    <section aria-label="Review your enquiry" className="mx-4 rounded-2xl border border-line bg-surface p-4">
      <h3 className="text-sm font-bold">Check your details before sending</h3>
      <dl className="mt-3 space-y-1.5 text-[13px]">
        {rows.filter(([k]) => lead[k]).map(([k, label]) => (
          <div key={k} className="grid grid-cols-[84px_1fr] gap-2"><dt className="text-muted">{label}</dt><dd className="break-words">{lead[k]}</dd></div>
        ))}
      </dl>
      {error && <p role="alert" className="mt-3 text-[13px] text-red">{error}</p>}
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={onConfirm} disabled={state === 'sending'} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-red px-4 text-sm font-bold text-paper transition-colors hover:bg-paper hover:text-ink disabled:opacity-60">
          {state === 'sending' && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {state === 'sending' ? 'Sending' : state === 'error' ? 'Try again' : 'Send to ImpactX'}
        </button>
        <button type="button" onClick={onEdit} disabled={state === 'sending'} className="min-h-11 rounded-full border border-paper/30 px-4 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink disabled:opacity-60">Change something</button>
      </div>
      <p className="mt-3 text-[11px] leading-snug text-muted">Nothing is sent until you press the button. Your chat is only saved if you send this enquiry.</p>
    </section>
  )
}
