import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ContactForm from '../components/ContactForm'
import Globe from '../components/Globe'
import { Label, Reveal } from '../components/ui'
import { site } from '../config/site'
import { services } from '../config/content'

export default function Contact() {
  const [params] = useSearchParams()
  useEffect(() => { document.title = 'Contact | ImpactX Marketing' }, [])
  const initial = services.find((s) => s.slug === params.get('service'))?.name
  return (
    <section className="relative overflow-hidden">
      <div className="wrap grid min-h-svh gap-14 pb-24 pt-36 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:pt-44">
        <Reveal>
          <Label>Contact</Label>
          <h1 className="display mt-8 text-[clamp(2.1rem,5.2vw,5rem)]">Let's <span className="text-red">talk.</span></h1>
          <p className="mt-7 max-w-md leading-relaxed text-muted sm:text-lg">Have an idea, a challenge, or a project in mind? Tell us a bit about it and what you want to achieve.</p>
          {site.email && <a href={`mailto:${site.email}`} className="mt-6 inline-flex min-h-12 items-center border-b border-red font-semibold">{site.email}</a>}
          <Globe className="mt-6 hidden w-full max-w-md opacity-70 lg:block" />
        </Reveal>
        <Reveal delay={0.12}><ContactForm initialService={initial} /></Reveal>
      </div>
    </section>
  )
}
