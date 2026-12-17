import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { faqs } from '../config/content'
import { Label, ease } from './ui'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="border-t border-line">
      <div className="wrap pad-y grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div>
          <Label>Common questions</Label>
          <h2 className="display mt-8 text-[clamp(1.75rem,3.5vw,3.4rem)]">Things you might want to know.</h2>
        </div>
        <div className="border-t border-line">
          {faqs.map(([q, a], i) => (
            <div key={q} className="border-b border-line">
              <h3>
                <button type="button" id={`faq-q-${i}`} aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? null : i)}
                  className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-base font-medium transition-colors hover:text-red sm:text-lg">
                  {q}
                  <Plus aria-hidden className={`size-5 shrink-0 text-red transition-transform duration-500 ${open === i ? 'rotate-45' : ''}`} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}>
                    <p className="max-w-xl pb-6 leading-relaxed text-muted">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
