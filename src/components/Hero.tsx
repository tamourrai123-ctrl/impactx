import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Globe from './Globe'
import { Button, ease, DUR } from './ui'

const lines: { t: string; red?: boolean }[][] = [
  [{ t: 'Make your' }],
  [{ t: 'next move', red: true }],
  [{ t: 'count.' }],
]
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: DUR, ease, delay },
})

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  return (
    <section id="home" ref={ref} className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <motion.div style={{ y }} className="pointer-events-none absolute -right-[28%] top-[7%] w-[105%] sm:-right-[14%] sm:w-[78%] lg:-right-[7%] lg:-top-[1%] lg:w-[min(52%,880px)]">
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease, delay: 0.5 }}>
          <Globe className="w-full opacity-60 lg:opacity-100" />
        </motion.div>
      </motion.div>
      <div className="wrap relative pb-10 pt-32 sm:pb-14">
        <h1 className="display text-[clamp(2.15rem,8.3vw,7.75rem)] !leading-[.9]" aria-label="Make your next move count.">
          {lines.map((l, i) => (
            <span key={i} aria-hidden className="block overflow-hidden pb-[.04em]">
              <motion.span className={`block ${l[0].red ? 'text-red' : ''}`}
                initial={{ y: '105%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}>
                {l[0].t}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:mt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.p {...fade(0.6)} className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            We build digital experiences, drive customer acquisition, and create intelligent automations that help businesses move forward.
          </motion.p>
          <motion.div {...fade(0.75)} className="flex flex-col gap-3 sm:flex-row">
            <Button to="/contact">Let's Work Together</Button>
            <Button to="/#work" variant="line">Explore Our Work</Button>
          </motion.div>
        </div>
        <motion.p {...fade(0.95)} className="mt-10 text-[10px] font-medium uppercase tracking-[0.24em] text-grey sm:text-xs">
          Web Development <span className="text-red">/</span> Google Ads <span className="text-red">/</span> AI Automation
        </motion.p>
      </div>
    </section>
  )
}
