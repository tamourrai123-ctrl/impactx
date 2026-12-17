import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react'
import { services } from '../config/content'
import { site } from '../config/site'

type Field = 'name' | 'email' | 'business' | 'service' | 'details'
type Values = Record<Field, string>
type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'

function validate(v: Values) {
  const e: Partial<Values> = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@company.com.'
  if (!v.service) e.service = 'Choose a service.'
  if (v.details.trim().length < 10) e.details = 'Tell us a little more (at least 10 characters).'
  return e
}

const input = 'mt-2 w-full border-b bg-transparent py-3 text-base text-paper outline-none transition-colors placeholder:text-muted/60 focus:border-red'
const options = [...services.map((s) => s.name), 'Not sure yet']

export default function ContactForm({ initialService = '' }: { initialService?: string }) {
  const [v, setV] = useState<Values>({ name: '', email: '', business: '', service: initialService, details: '' })
  const [errors, setErrors] = useState<Partial<Values>>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: Field, value: string) => {
    setV({ ...v, [k]: value })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
    if (status !== 'sending') setStatus('idle')
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) { document.getElementById(first)?.focus(); return }
    // INTEGRATION POINT: delivery happens only when VITE_FORM_ENDPOINT is set (see README.md).
    if (!site.formEndpoint) { setStatus('unconfigured'); return }
    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: site.formAccessKey, subject: `New ImpactX website enquiry: ${v.service}`, from_name: 'ImpactX website', ...v }),
      })
      if (!res.ok) throw new Error(String(res.status))
      // some providers (e.g. Web3Forms) answer 200 with { success: "false" }
      const data = await res.json().catch(() => null)
      if (data && String(data.success) === 'false') throw new Error('rejected')
      setStatus('sent')
      setV({ name: '', email: '', business: '', service: '', details: '' })
    } catch { setStatus('failed') }
  }

  const props = (k: Field) => ({
    id: k, name: k, value: v[k], 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined,
    className: `${input} ${errors[k] ? 'border-red' : 'border-grey/40'}`,
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
  })
  const err = (k: Field) => errors[k] && (
    <p id={`${k}-error`} className="mt-2 flex items-center gap-2 text-xs text-paper"><AlertCircle aria-hidden className="size-4 text-red" />{errors[k]}</p>
  )
  const label = 'text-sm text-muted'
  const note = 'flex gap-3 border p-4 text-sm leading-relaxed'
  return (
    <form noValidate onSubmit={submit} className="grid gap-8 sm:grid-cols-2">
      <div><label className={label} htmlFor="name">Name</label><input {...props('name')} autoComplete="name" />{err('name')}</div>
      <div><label className={label} htmlFor="email">Email</label><input {...props('email')} type="email" autoComplete="email" />{err('email')}</div>
      <div><label className={label} htmlFor="business">Business name (optional)</label><input {...props('business')} autoComplete="organization" /></div>
      <div><label className={label} htmlFor="service">Service interested in</label>
        <select {...props('service')}>
          <option value="" className="bg-surface">Choose a service</option>
          {options.map((o) => <option key={o} className="bg-surface">{o}</option>)}
        </select>{err('service')}</div>
      <div className="sm:col-span-2"><label className={label} htmlFor="details">Project details</label><textarea {...props('details')} rows={5} />{err('details')}</div>
      <div className="space-y-5 sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-red px-8 text-sm font-semibold transition-colors hover:bg-paper hover:text-ink disabled:opacity-60 max-sm:w-full">
          {status === 'sending' && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {status === 'sending' ? 'Sending message' : 'Send message'}
        </button>
        <div aria-live="polite">
          {status === 'sent' && <p className={`${note} border-paper`}><CheckCircle2 aria-hidden className="size-5 shrink-0" />Message sent. We'll reply to the email address you provided.</p>}
          {status === 'failed' && <p className={`${note} border-red`}><AlertCircle aria-hidden className="size-5 shrink-0 text-red" />Your message could not be sent. Check your connection and try again.</p>}
          {status === 'unconfigured' && <p className={`${note} border-red`}><Info aria-hidden className="size-5 shrink-0 text-red" />Your details look good, but this form isn't connected to an inbox yet, so nothing was sent.{site.email && ` Please email us at ${site.email}.`}</p>}
        </div>
      </div>
    </form>
  )
}
