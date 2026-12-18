import { faqs } from '../config/content'

export default function FAQ() {
  return (
    <section className="bg-bone pad-y text-ink">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <h2 className="display text-[clamp(2.5rem,5.4vw,5.75rem)]">Things you might want to know.</h2>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q} name="faq" className="group border-t border-ink/20 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-[clamp(1.2rem,1.8vw,1.6rem)] font-semibold leading-tight tracking-[-.02em] transition-colors hover:text-crim">
                {q}
                <span aria-hidden className="relative size-5 shrink-0 transition-transform duration-500 group-open:rotate-45">
                  <i className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-red" /><i className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-red" />
                </span>
              </summary>
              <p className="max-w-[56ch] pb-7 pr-12 text-[#4a4040]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
