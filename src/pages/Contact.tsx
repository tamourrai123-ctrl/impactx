import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ContactForm from '../components/ContactForm'
import { site } from '../config/site'
import { services } from '../config/content'

export default function Contact() {
  const [params] = useSearchParams()
  useEffect(() => { document.title = 'Contact | ImpactX Marketing' }, [])
  const initial = services.find((s) => s.slug === params.get('service'))?.name
  return (
    <section>
      <div className="wrap grid min-h-svh gap-14 pb-24 pt-36 lg:grid-cols-2 lg:gap-24 lg:pt-44">
        <div>
          <h1 className="display text-[clamp(3rem,7vw,7.5rem)]">Let's talk.</h1>
          <p className="mt-7 max-w-md text-lg text-muted">Have an idea, a challenge, or a project in mind? Tell us a bit about it and what you want to achieve.</p>
          {site.email && <a href={`mailto:${site.email}`} className="mt-6 inline-flex min-h-12 items-center border-b-2 border-red font-semibold">{site.email}</a>}
          <ul className="mt-10 flex flex-wrap gap-3">
            {site.socials.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium transition-colors hover:border-paper hover:bg-paper hover:text-ink">{s.label}</a></li>)}
          </ul>
        </div>
        <div className="rounded-2xl bg-surface p-6 sm:p-10"><ContactForm initialService={initial} /></div>
      </div>
    </section>
  )
}
