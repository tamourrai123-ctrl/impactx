import { useRef } from 'react'
import { useInView } from 'motion/react'
import { steps } from '../config/content'

function Step({ n, t, d }: { n: number; t: string; d: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const on = useInView(ref, { margin: '-40% 0px -40% 0px' })
  return (
    <li ref={ref} className="grid min-h-[30svh] grid-cols-[clamp(5rem,10vw,9.5rem)_1fr] gap-5 border-t border-line pb-14 pt-9 max-lg:min-h-0">
      <span aria-hidden className={`text-[clamp(4rem,9vw,8.75rem)] font-extrabold leading-[.85] tracking-[-.06em] transition-colors duration-500 ${on ? 'text-red' : 'text-[#2a2a2a]'}`}>0{n}</span>
      <div>
        <h3 className="mb-3 text-[clamp(1.75rem,3vw,2.9rem)] font-bold leading-[1.05] tracking-[-.035em]">{t}</h3>
        <p className="max-w-[30em] text-lg text-muted">{d}</p>
      </div>
    </li>
  )
}
export default function Process() {
  return (
    <section className="wrap pad-y grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
      <h2 className="display self-start text-[clamp(2.75rem,6vw,6.75rem)] lg:sticky lg:top-28">A clear path from idea to execution.</h2>
      <ol>{steps.map(([t, d], i) => <Step key={t} n={i + 1} t={t} d={d} />)}</ol>
    </section>
  )
}
