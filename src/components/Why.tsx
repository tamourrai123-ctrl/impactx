import { principles } from '../config/content'
import { Label, Reveal } from './ui'

export default function Why() {
  return (
    <section id="about" className="border-t border-line bg-surface">
      <div className="wrap pad-y grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Label>Why ImpactX</Label>
          <h2 className="display mt-8 text-[clamp(1.75rem,3.5vw,3.4rem)]">Not just another digital agency.</h2>
        </div>
        <ol className="border-t border-line">
          {principles.map(([t, d], i) => (
            <li key={t} className="group relative border-b border-line">
              <Reveal className="grid grid-cols-[3.25rem_1fr] gap-4 py-10 sm:grid-cols-[6.5rem_1fr] lg:py-14">
                <span className="text-3xl font-light text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_#999] group-hover:text-red group-hover:[-webkit-text-stroke-color:#ED101B] sm:text-6xl">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold uppercase leading-tight [font-stretch:118%] sm:text-2xl">{t}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
              <span aria-hidden className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-700 group-hover:scale-x-100" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
