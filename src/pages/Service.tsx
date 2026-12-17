import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { services } from '../config/content'
import ServiceVisual from '../components/ServiceVisuals'
import { Button, Label, Reveal } from '../components/ui'

export default function Service() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  useEffect(() => { if (s) document.title = `${s.name} | ImpactX Marketing` }, [s])
  if (!s) return <Navigate to="/#services" replace />
  return (
    <div className="wrap pb-24 pt-36 lg:pt-44">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Label>{s.name}</Label>
          <h1 className="display mt-8 text-[clamp(1.75rem,4.2vw,4rem)]">{s.headline}</h1>
          <p className="mt-7 max-w-lg leading-relaxed text-muted sm:text-lg">{s.description}</p>
          <div className="mt-10"><Button to={`/contact?service=${s.slug}`}>Let's Work Together</Button></div>
        </Reveal>
        <ServiceVisual slug={s.slug} />
      </div>
      <Reveal className="mt-24 lg:mt-32">
        <h2 className="display text-2xl sm:text-3xl">What's included</h2>
        <ul className="mt-8 grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
          {s.items.map((t) => <li key={t} className="flex items-center gap-4 border-b border-line py-5"><span aria-hidden className="h-px w-5 bg-red" />{t}</li>)}
        </ul>
      </Reveal>
      <nav aria-label="Other services" className="mt-20">
        <h2 className="text-sm text-muted">Other services</h2>
        <ul className="mt-3">
          {services.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><Link to={`/services/${x.slug}`} className="block border-b border-line py-5 text-xl font-semibold uppercase transition-[color,padding] duration-300 [font-stretch:118%] hover:pl-3 hover:text-red sm:text-2xl">{x.name}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
