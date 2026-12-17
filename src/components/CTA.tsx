import Globe from './Globe'
import { Button, Reveal } from './ui'

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <Globe className="pointer-events-none absolute left-1/2 top-1/2 w-[min(150%,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-25" />
      <div className="wrap pad-y relative text-center">
        <Reveal>
          <h2 className="display mx-auto max-w-[19ch] text-[clamp(1.85rem,6vw,5.75rem)]">
            Let's make something that <span className="text-red">moves your business</span> forward.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-xl leading-relaxed text-muted sm:text-lg">Have an idea, a challenge, or a project in mind? Let's talk about what we can build together.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/contact">Start a Conversation</Button>
            <Button to="/#services" variant="line">Explore Our Services</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
