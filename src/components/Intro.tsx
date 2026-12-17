import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Label, Reveal } from './ui'

const words = 'We turn digital potential into real-world progress.'.split(' ')

function Word({ w, i, p, red }: { w: string; i: number; p: MotionValue<number>; red: boolean }) {
  const opacity = useTransform(p, [i / words.length * 0.8, (i + 1) / words.length * 0.8], [0.16, 1])
  const reduce = useReducedMotion()
  return <><motion.span aria-hidden style={{ opacity: reduce ? 1 : opacity }} className={red ? 'text-red' : ''}>{w}</motion.span>{' '}</>
}

export default function Intro() {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.45'] })
  return (
    <section className="border-t border-line">
      <div className="wrap pad-y">
        <Label>Who we are</Label>
        <h2 ref={ref} aria-label={words.join(' ')} className="display mt-10 max-w-[18ch] text-[clamp(1.85rem,5.6vw,5.5rem)]">
          {words.map((w, i) => <Word key={i} w={w} i={i} p={scrollYProgress} red={i >= words.length - 2} />)}
        </h2>
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <motion.div aria-hidden className="hidden h-px origin-left bg-gradient-to-r from-red to-red lg:block"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} />
          <Reveal>
            <p className="max-w-md border-l border-red pl-6 text-base leading-relaxed text-muted sm:text-lg">
              ImpactX Marketing helps businesses strengthen their digital presence through modern websites, strategic advertising, and intelligent automation.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
