import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { services } from '../config/content'
import ServiceVisual from '../components/ServiceVisuals'
import { Button } from '../components/ui'

export default function Service() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  useEffect(() => { if (s) document.title = `${s.name} | ImpactX Marketing` }, [s])
  if (!s) return <Navigate to="/#services" replace />
  return (
    <div className="wrap pb-24 pt-36 lg:pt-44">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-lg font-semibold text-red">{s.name}</p>
          <h1 className="display mt-4 text-[clamp(2.75rem,6vw,6.5rem)]">{s.headline}</h1>
          <p className="mt-7 max-w-lg text-lg text-muted">{s.description}</p>
          <div className="mt-10"><Button to={`/contact?service=${s.slug}`}>Let's Work Together</Button></div>
        </div>
        <ServiceVisual slug={s.slug} />
      </div>
      <section className="-mx-5 mt-24 bg-bone px-5 py-16 text-ink sm:-mx-8 sm:px-8 lg:-mx-14 lg:mt-32 lg:px-14">
        <h2 className="display text-[clamp(2rem,4vw,3.5rem)]">What's included</h2>
        <ul className="mt-10 grid border-t border-ink/20 sm:grid-cols-2 sm:gap-x-12">
          {s.items.map((t) => <li key={t} className="border-b border-ink/20 py-5 text-lg">{t}</li>)}
        </ul>
      </section>
      <nav aria-label="Other services" className="mt-20">
        <h2 className="text-sm text-muted">Other services</h2>
        <ul className="mt-3">
          {services.filter((x) => x.slug !== s.slug).map((x) => (
            <li key={x.slug}><Link to={`/services/${x.slug}`} className="display block border-b border-line py-5 text-[clamp(2rem,4vw,3.5rem)] transition-[color,padding] duration-300 hover:pl-3 hover:text-red">{x.name}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
