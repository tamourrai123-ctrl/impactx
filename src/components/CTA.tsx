import { Button } from './ui'

export default function CTA() {
  return (
    <section className="wrap py-10 lg:py-20">
      <div className="rounded-[28px] bg-red p-8 text-ink sm:p-16 lg:p-28">
        <h2 className="display max-w-[12ch] text-[clamp(2.5rem,7vw,8rem)]">Let's make something that moves your business forward.</h2>
        <p className="mb-10 mt-8 max-w-[28em] text-xl font-medium">Have an idea, a challenge, or a project in mind? Let's talk about what we can build together.</p>
        <div className="flex flex-wrap gap-3.5">
          <Button to="/contact" variant="black">Start a Conversation</Button>
          <Button to="/#services" variant="outlineDark">Explore Our Services</Button>
        </div>
      </div>
    </section>
  )
}
