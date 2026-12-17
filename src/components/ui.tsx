import { useRef, type ReactNode, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export const ease = [0.22, 1, 0.36, 1] as const
export const DUR = 0.8

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className}
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }} transition={{ duration: DUR, ease, delay }}>
      {children}
    </motion.div>
  )
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="label"><span aria-hidden className="h-px w-8 bg-red" />{children}</p>
}

/** Link styled as a button, with animated arrow and a subtle magnetic pull for mouse users. */
export function Button({ to, children, variant = 'red' }: { to: string; children: ReactNode; variant?: 'red' | 'line' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 })
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.14)
    y.set((e.clientY - r.top - r.height / 2) * 0.22)
  }
  const styles = variant === 'red'
    ? 'bg-red text-paper hover:bg-paper hover:text-ink focus-visible:bg-paper focus-visible:text-ink'
    : 'border border-grey/40 text-paper hover:border-paper hover:bg-paper hover:text-ink'
  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} className="inline-flex max-sm:w-full">
      <Link to={to} className={`group inline-flex min-h-12 items-center justify-between gap-6 rounded-full py-2 pl-6 pr-2 text-sm font-semibold transition-colors duration-300 max-sm:w-full ${styles}`}>
        {children}
        <span className="relative grid size-9 place-items-center overflow-hidden rounded-full bg-ink/15">
          <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-8 group-hover:translate-x-8" />
          <ArrowUpRight aria-hidden className="absolute size-4 -translate-x-8 translate-y-8 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </Link>
    </motion.div>
  )
}
