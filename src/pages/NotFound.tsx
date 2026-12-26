import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <section className="wrap grid min-h-svh content-center pb-24 pt-36">
      <h1 className="display text-[clamp(3rem,7vw,7.5rem)]">Page not found.</h1>
      <p className="mt-7 max-w-md text-lg text-muted">The page you asked for does not exist or has moved.</p>
      <div className="mt-10"><Button to="/">Back to the homepage</Button></div>
    </section>
  )
}
