import type { ReactNode } from 'react'

export default function LegalLayout({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="wrap pb-24 pt-36 lg:pt-44">
      <h1 className="display text-[clamp(2.5rem,6vw,5.5rem)]">{title}</h1>
      <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>
      <div className="mt-12 max-w-[42rem] space-y-10 text-lg leading-relaxed text-muted [&_a]:text-paper [&_a]:underline [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-paper [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </article>
  )
}
