import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { Bot, Check, Inbox, Search, Send, UserCheck } from 'lucide-react'
import { ease } from './ui'
import type { ServiceSlug } from '../config/content'

function WebVisual() {
  const reduce = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 9)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9)
  }
  return (
    <div aria-hidden onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0) }} className="py-6 [perspective:1100px]">
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative border border-line bg-surface shadow-[18px_18px_0_-1px_#000,18px_18px_0_0_rgba(237,16,27,.55)]">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <i className="size-2 rounded-full bg-red" /><i className="size-2 rounded-full bg-grey/50" /><i className="size-2 rounded-full bg-grey/50" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-ink" />
        </div>
        <div className="aspect-[4/3] p-6 sm:p-9">
          <div className="flex justify-between"><b className="h-2 w-16 bg-paper" /><div className="flex gap-3">{[0, 1, 2].map((i) => <b key={i} className="h-2 w-8 bg-grey/40" />)}</div></div>
          <div className="mt-[12%] space-y-3">
            {['82%', '64%', '46%'].map((w, i) => (
              <motion.b key={w} style={{ width: w }} className={`block h-[7%] min-h-4 origin-left ${i === 1 ? 'bg-red' : 'bg-paper'}`}
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.14 }} />
            ))}
          </div>
          <div className="mt-8 space-y-2"><b className="block h-1.5 w-3/5 bg-grey/40" /><b className="block h-1.5 w-2/5 bg-grey/40" /></div>
          <div className="mt-8 flex gap-3"><b className="h-8 w-28 rounded-full bg-red" /><b className="h-8 w-28 rounded-full border border-grey/40" /></div>
        </div>
      </motion.div>
    </div>
  )
}

const query = 'web designer near me'
function AdsVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setN(query.length); return }
    const t = setInterval(() => setN((v) => { if (v >= query.length) clearInterval(t); return Math.min(v + 1, query.length) }), 70)
    return () => clearInterval(t)
  }, [inView, reduce])
  const done = n >= query.length
  return (
    <div ref={ref} aria-hidden className="bg-surface p-5 sm:p-8">
      <div className="flex items-center gap-3 rounded-full border border-grey/35 bg-ink px-5 py-3.5 text-sm">
        <Search className="size-4 text-grey" />
        <span>{query.slice(0, n)}<span className="caret text-red">|</span></span>
      </div>
      <motion.div className="mt-5 border border-red bg-ink p-5" animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.7, ease }}>
        <p className="text-[11px] font-semibold">Sponsored <span className="font-normal text-muted">· yourbusiness</span></p>
        <p className="mt-2 text-lg font-semibold sm:text-xl">Your business, at the moment they search</p>
        <p className="mt-2 text-sm text-muted">Clear message. Relevant offer. One obvious next step.</p>
      </motion.div>
      {[0, 1].map((i) => (
        <div key={i} className="mt-3 space-y-2.5 border border-line p-5">
          <b className="block h-1.5 w-1/4 bg-grey/30" /><b className="block h-2.5 w-3/4 bg-grey/40" /><b className="block h-1.5 w-11/12 bg-grey/25" />
        </div>
      ))}
      <div className="mt-6 grid grid-cols-3 border-t border-line pt-5 text-[11px] text-muted sm:text-xs">
        {['Keywords', 'Ad copy', 'Tracking'].map((s, i) => (
          <motion.span key={s} className="flex items-center gap-1.5" animate={{ opacity: done ? 1 : 0.25 }} transition={{ delay: 0.5 + i * 0.25 }}>
            <Check className="size-3.5 text-red" />{s}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

const nodes = [
  { x: 50, y: 10, label: 'New enquiry', Icon: Inbox },
  { x: 50, y: 37, label: 'AI reads & sorts', Icon: Bot, hot: true },
  { x: 24, y: 67, label: 'Qualify lead', Icon: UserCheck },
  { x: 76, y: 67, label: 'Send follow-up', Icon: Send },
  { x: 50, y: 92, label: 'Your team closes', Icon: Check },
]
const edges = ['M50 10V37', 'M50 37C50 54 24 48 24 67', 'M50 37C50 54 76 48 76 67', 'M24 67C24 86 50 76 50 92', 'M76 67C76 86 50 76 50 92']
function AiVisual() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
        {edges.map((d, i) => (
          <g key={d}>
            <motion.path d={d} stroke="#999" strokeOpacity=".35" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: i * 0.16 }} />
            <path d={d} stroke="#ED101B" strokeWidth=".7" pathLength={120} className="flow-line" style={{ animationDelay: `${i * -0.6}s` }} />
          </g>
        ))}
      </svg>
      {nodes.map(({ x, y, label, Icon, hot }, i) => (
        <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.13 }}
            className={`flex w-max max-w-[44vw] items-center gap-2 rounded-full border px-3 py-2 text-[11px] sm:px-4 sm:py-2.5 sm:text-sm ${hot ? 'border-red bg-red' : 'border-grey/40 bg-ink'}`}>
            <Icon className="size-4 shrink-0" />{label}
          </motion.div>
        </div>
      ))}
    </div>
  )
}

export default function ServiceVisual({ slug }: { slug: ServiceSlug }) {
  return slug === 'web-development' ? <WebVisual /> : slug === 'google-ads' ? <AdsVisual /> : <AiVisual />
}
