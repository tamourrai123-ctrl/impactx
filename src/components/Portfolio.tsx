import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../config/content'
import { Label, Reveal, ease } from './ui'

function Project({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [16, -16])
  const flip = i % 2 === 1
  return (
    <article ref={ref} className="grid items-end gap-7 lg:grid-cols-12 lg:gap-12">
      <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden
        className={`group block lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}>
        <motion.div className="relative overflow-hidden border border-line bg-surface"
          initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <motion.div style={{ y, scale: 1.07 }}>
            <img src={p.image} alt={`Homepage of the ${p.name} website concept`} loading="lazy"
              className="block aspect-[5/3] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
          </motion.div>
          <motion.div className="absolute inset-0 origin-bottom bg-red" variants={{ hide: { scaleY: 1 }, show: { scaleY: 0 } }} transition={{ duration: 1, ease }} />
        </motion.div>
      </a>
      <Reveal className={`lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
        <p className="text-xs uppercase tracking-[0.2em] text-muted">Concept <span className="text-red">/</span> {p.industry}</p>
        <h3 className="display mt-4 text-2xl sm:text-3xl lg:text-[2.1rem]">{p.name}</h3>
        <p className="mt-5 max-w-md leading-relaxed text-muted">{p.description}</p>
        <a href={p.url} target="_blank" rel="noopener noreferrer"
          className="group mt-6 inline-flex min-h-12 items-center gap-3 border-b border-red text-sm font-semibold transition-colors hover:text-red">
          View Project<span className="sr-only">: {p.name} (opens in a new tab)</span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
      </Reveal>
    </article>
  )
}

export default function Portfolio() {
  return (
    <section id="work" className="border-t border-line">
      <div className="wrap pad-y">
        <Label>Our work</Label>
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="display h-section max-w-[15ch]">Good work speaks for itself.</h2>
          <p className="max-w-xs text-sm leading-relaxed text-muted">A selection of website concepts we designed and built. They are demonstration projects, live for you to explore.</p>
        </div>
        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-36">
          {projects.map((p, i) => <Project key={p.url} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
