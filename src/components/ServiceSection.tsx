import { useState, type KeyboardEvent } from 'react'
import { services } from '../config/content'
import ServiceVisual from './ServiceVisuals'
import { Button } from './ui'

export default function Services() {
  const [i, setI] = useState(0)
  const onKey = (e: KeyboardEvent, idx: number) => {
    const n = e.key === 'ArrowDown' ? idx + 1 : e.key === 'ArrowUp' ? idx - 1 : null
    if (n === null) return
    e.preventDefault()
    const t = (n + services.length) % services.length
    setI(t)
    document.getElementById(`tab-${t}`)?.focus()
  }
  const s = services[i]
  return (
    <section id="services" className="bg-bone pad-y text-ink">
      <div className="wrap">
        <h2 className="display max-w-[13ch] text-[clamp(2.75rem,6.6vw,7.25rem)]">The tools to move your business forward.</h2>
        <div className="mt-16 grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div role="tablist" aria-label="Services" aria-orientation="vertical" className="flex flex-col items-start">
            {services.map((x, idx) => (
              <button key={x.slug} id={`tab-${idx}`} role="tab" aria-selected={i === idx} aria-controls={`panel-${idx}`} tabIndex={i === idx ? 0 : -1}
                onClick={() => setI(idx)} onKeyDown={(e) => onKey(e, idx)}
                className={`display cursor-pointer py-1 text-left text-[clamp(2.4rem,5.6vw,6rem)] transition-[color,transform] duration-500 ${i === idx ? 'translate-x-3.5 text-ink' : 'text-ink/30 hover:text-ink/60'}`}>
                {i === idx && <span aria-hidden className="mr-[.16em] inline-block size-[.26em] rounded-full bg-red align-[.14em]" />}{x.name}
              </button>
            ))}
          </div>
          <div id={`panel-${i}`} role="tabpanel" aria-labelledby={`tab-${i}`} className="grid gap-x-10 gap-y-7 rounded-2xl border border-ink/10 bg-paper p-6 shadow-[0_24px_60px_rgba(42,5,8,.08)] sm:p-10 md:grid-cols-2">
            <div className="md:col-span-2">
              <h3 className="text-[clamp(1.6rem,2.5vw,2.5rem)] font-bold leading-[1.08] tracking-[-.03em]">{s.headline}</h3>
              <p className="mt-3.5 max-w-[38em] text-[#4a4040]">{s.description}</p>
            </div>
            <div className="self-start">
              <ul>{s.items.map((t) => <li key={t} className="border-t border-ink/15 py-2.5 text-base">{t}</li>)}</ul>
              <div className="mt-6"><Button to={`/services/${s.slug}`}>Explore {s.name}</Button></div>
            </div>
            <div className="self-center"><ServiceVisual key={s.slug} slug={s.slug} /></div>
          </div>
        </div>
      </div>
    </section>
  )
}
