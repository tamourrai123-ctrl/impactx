import { services } from '../config/content'
import ServiceVisual from './ServiceVisuals'
import { Button, Label, Reveal } from './ui'

type S = (typeof services)[number]
const Items = ({ s, cols }: { s: S; cols?: boolean }) => (
  <ul className={`mt-8 grid border-t border-line ${cols ? 'sm:grid-cols-2 sm:gap-x-8' : ''}`}>
    {s.items.map((t) => (
      <li key={t} className="group relative flex items-center gap-3 border-b border-line py-3 text-sm transition-[padding] duration-300 hover:pl-2">
        <span aria-hidden className="h-px w-3 bg-red transition-[width] duration-300 group-hover:w-6" />{t}
        <span aria-hidden className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
      </li>
    ))}
  </ul>
)
const Copy = ({ s, cols }: { s: S; cols?: boolean }) => (
  <Reveal>
    <p className="flex items-baseline gap-3 text-sm"><span className="text-red">{s.num}</span><span className="uppercase tracking-[0.18em]">{s.name}</span></p>
    <h3 className="mt-5 max-w-[16ch] text-3xl font-semibold leading-[1.05] tracking-tight [font-stretch:112%] sm:text-4xl lg:text-5xl">{s.headline}</h3>
    <p className="mt-6 max-w-lg leading-relaxed text-muted">{s.description}</p>
    <Items s={s} cols={cols} />
    <div className="mt-9"><Button to={`/services/${s.slug}`} variant="line">Explore {s.name}</Button></div>
  </Reveal>
)

export default function Services() {
  const [web, ads, ai] = services
  return (
    <section id="services" className="border-t border-line">
      <div className="wrap pt-[clamp(5rem,10vw,9.5rem)]">
        <Label>What we do</Label>
        <h2 className="display h-section mt-8 max-w-[19ch]">The tools to move your business forward.</h2>
      </div>
      {/* 01: copy left, tilting browser right */}
      <article className="wrap grid items-center gap-12 py-20 lg:grid-cols-[.85fr_1.15fr] lg:gap-20 lg:py-32">
        <Copy s={web} cols /><ServiceVisual slug={web.slug} />
      </article>
      {/* 02: full-bleed surface band, visual first */}
      <article className="border-y border-line bg-surface">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
          <div className="border border-line lg:order-1 max-lg:order-2"><ServiceVisual slug={ads.slug} /></div>
          <div className="lg:order-2"><Copy s={ads} cols /></div>
        </div>
      </article>
      {/* 03: open composition with workflow graph */}
      <article className="wrap grid items-center gap-16 py-20 lg:grid-cols-[1fr_1fr] lg:py-32">
        <Copy s={ai} /><ServiceVisual slug={ai.slug} />
      </article>
    </section>
  )
}
