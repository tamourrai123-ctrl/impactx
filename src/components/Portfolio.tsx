import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../config/content'

export default function Portfolio() {
  const car = useRef<HTMLDivElement>(null)
  const go = (d: number) => {
    const c = car.current
    const card = c?.querySelector('article')
    if (c && card) c.scrollBy({ left: d * (card.getBoundingClientRect().width + 24), behavior: 'smooth' })
  }
  const ctl = 'grid size-[54px] place-items-center rounded-full border border-rose/50 text-paper transition-colors hover:bg-rose hover:text-wine'
  return (
    <section id="work" className="bg-wine pad-y">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-[12ch] text-[clamp(2.75rem,6.6vw,7.25rem)]">Good work speaks for itself.</h2>
        <div className="flex gap-2.5">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project" className={ctl}><ArrowLeft aria-hidden className="size-5" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next project" className={ctl}><ArrowRight aria-hidden className="size-5" /></button>
        </div>
      </div>
      <div ref={car} tabIndex={0} aria-label="Selected projects" className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2.5 pt-14 [scrollbar-width:none] sm:px-8 lg:px-14 [&::-webkit-scrollbar]:hidden" style={{ scrollPaddingLeft: 'max(1.25rem, calc((100vw - 1500px) / 2 + 3.5rem))' }}>
        {projects.map((p) => (
          <article key={p.name} className="relative w-[min(82vw,920px)] shrink-0 snap-start">
            <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} (new tab)`} className="group block aspect-[16/10] overflow-hidden rounded-[14px] border border-rose/20 bg-ink">
              <img src={p.image} alt={`Homepage of the ${p.name} website concept`} loading="lazy" className="size-full object-cover object-top transition-transform duration-[900ms] group-hover:scale-[1.04]" />
            </a>
            <div className="mt-5 grid items-end gap-x-8 gap-y-2 sm:grid-cols-[1fr_auto]">
              <div>
                <h3 className="display text-[clamp(1.9rem,3.6vw,3.5rem)]">{p.name}</h3>
                <span className="mt-2.5 inline-block rounded-full bg-rose px-3 py-0.5 text-sm font-semibold text-wine">{p.industry}</span>
              </div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[54px] items-center justify-center rounded-full bg-rose px-8 font-bold text-wine transition-transform hover:-translate-y-0.5 sm:row-span-2 sm:col-start-2 sm:row-start-1 max-sm:w-full">
                View Project<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="max-w-[44ch] text-[#D8B7B4]">{p.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
