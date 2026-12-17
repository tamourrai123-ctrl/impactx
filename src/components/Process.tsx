import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { steps } from '../config/content'
import { Label } from './ui'

function Step({ t, d, i, p }: { t: string; d: string; i: number; p: MotionValue<number> }) {
  const at = i / steps.length
  const on = useTransform(p, [at, at + 0.08], [0, 1])
  const opacity = useTransform(on, [0, 1], [0.4, 1])
  const reduce = useReducedMotion()
  return (
    <li className="relative pl-12 lg:pl-0 lg:pt-16">
      <span aria-hidden className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-grey/50 bg-ink lg:top-0">
        <motion.span className="size-2.5 rounded-full bg-red" style={{ scale: reduce ? 1 : on }} />
      </span>
      <motion.div style={{ opacity: reduce ? 1 : opacity }}>
        <span className="text-sm text-red">0{i + 1}</span>
        <h3 className="mt-2 text-xl font-semibold uppercase leading-tight [font-stretch:115%]">{t}</h3>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{d}</p>
      </motion.div>
    </li>
  )
}

export default function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const reduce = useReducedMotion()
  const s = reduce ? 1 : p
  return (
    <section className="border-t border-line">
      <div className="wrap pad-y">
        <Label>How we work</Label>
        <h2 className="display h-section mt-8 max-w-[19ch]">A clear path from idea to execution.</h2>
        <ol ref={ref} className="relative mt-16 grid gap-12 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute bottom-0 left-[11.5px] top-1 w-px bg-line lg:hidden" />
          <motion.span aria-hidden style={{ scaleY: s }} className="absolute bottom-0 left-[11.5px] top-1 w-px origin-top bg-red lg:hidden" />
          <span aria-hidden className="absolute inset-x-0 top-[11.5px] hidden h-px bg-line lg:block" />
          <motion.span aria-hidden style={{ scaleX: s }} className="absolute inset-x-0 top-[11.5px] hidden h-px origin-left bg-red lg:block" />
          {steps.map(([t, d], i) => <Step key={t} t={t} d={d} i={i} p={p} />)}
        </ol>
      </div>
    </section>
  )
}
