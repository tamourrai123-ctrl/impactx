const words = ['Web Development', 'Google Ads', 'AI Automation', 'Make your next move count']
export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div aria-hidden className="overflow-hidden border-y border-ink bg-crim py-5">
      <div className="marquee flex w-max">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap text-[clamp(1.9rem,4.4vw,4rem)] font-extrabold leading-none tracking-[-.04em] text-paper">
            {w}<span className="mx-[.7em] size-[.34em] rounded-full bg-bone" />
          </span>
        ))}
      </div>
    </div>
  )
}
