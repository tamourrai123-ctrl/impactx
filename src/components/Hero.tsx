import { Fragment } from 'react'
import { motion } from 'motion/react'
import { projects } from '../config/content'
import { Button, ease } from './ui'

const frames = [
  { p: projects[0], cls: 'left-0 top-0 z-[1]', rot: -4, delay: 0.4 },
  { p: projects[1], cls: 'left-[22%] top-[31%] z-[2]', rot: 2.5, delay: 0.55 },
  { p: projects[2], cls: 'left-[2%] top-[60%] z-[3]', rot: -2, delay: 0.7 },
]
const lines = ['Make your', 'next move', 'count.']

export default function Hero() {
  return (
    <section id="home" className="wrap grid min-h-svh items-center gap-10 overflow-hidden pb-16 pt-28 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <div>
        <h1 className="display text-[clamp(3.25rem,7vw,8rem)]" aria-label="Make your next move count.">
          {lines.map((l, i) => (
            <Fragment key={l}>
              <span aria-hidden className="block overflow-hidden pb-[.08em] -mb-[.08em]">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: i * 0.1 }}>{l}</motion.span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>
        <motion.p className="mb-8 mt-8 max-w-[30em] text-lg text-muted lg:text-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.9 }}>
          We build digital experiences, drive customer acquisition, and create intelligent automations that help businesses move forward.
        </motion.p>
        <motion.div className="flex flex-wrap gap-3.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.9 }}>
          <Button to="/contact">Let's Work Together</Button>
          <Button to="/#work" variant="outline">Explore Our Work</Button>
        </motion.div>
              </div>
      <div className="relative mx-auto aspect-[1/1.06] w-full max-w-[640px] lg:justify-self-end">
        <div aria-hidden className="absolute inset-y-[4%] left-[18%] right-[-4%] top-[10%] rounded-md bg-red" />
        {frames.map(({ p, cls, rot, delay }) => (
          <motion.a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} (new tab)`}
            className={`absolute w-[74%] overflow-hidden rounded-[10px] border border-paper/20 bg-surface shadow-[0_30px_70px_rgba(0,0,0,.65)] ${cls}`}
            initial={{ opacity: 0, x: 60, rotate: rot }} animate={{ opacity: 1, x: 0, rotate: rot }} whileHover={{ y: -14, rotate: 0, zIndex: 5 }}
            transition={{ duration: 1, ease, delay }}>
            <div className="flex items-center gap-1.5 border-b border-line bg-ink px-3 py-2">
              <i className="size-2 rounded-full bg-red" /><i className="size-2 rounded-full bg-grey/60" /><i className="size-2 rounded-full bg-grey/60" />
              <span className="ml-2.5 truncate text-[11px] text-muted">{p.url.replace('https://', '')}</span>
            </div>
            <img src={p.image} alt={`Homepage of the ${p.name} website concept`} className="aspect-[16/10] w-full object-cover object-top" />
          </motion.a>
        ))}
      </div>
    </section>
  )
}
