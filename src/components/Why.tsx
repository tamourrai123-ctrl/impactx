import { principles } from '../config/content'

export default function Why() {
  return (
    <section id="about" className="bg-red pad-y text-ink">
      <div className="wrap">
        <h2 className="display max-w-[11ch] text-[clamp(2.75rem,7.4vw,8.25rem)] text-paper">Not just another digital agency.</h2>
        <div className="mt-20 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([t, d]) => (
            <article key={t} className="border-ink py-8 pr-6 max-sm:not-first:border-t-2 sm:max-lg:border-t-2 sm:max-lg:nth-[-n+2]:border-t-0 sm:max-lg:even:border-l-2 sm:max-lg:even:pl-6 lg:border-l-2 lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
              <h3 className="mb-3.5 text-[clamp(1.5rem,2.2vw,2.1rem)] font-extrabold leading-[1.05] tracking-[-.03em] text-paper">{t}</h3>
              <p className="text-lg font-medium">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
