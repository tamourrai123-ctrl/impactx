import { Link } from 'react-router-dom'
import logo from '../assets/impactx-logo.png'
import { nav, site } from '../config/site'

const link = 'inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-red'
export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <img src={logo} alt="ImpactX Marketing logo" width={356} height={234} loading="lazy" className="h-28 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">Building better digital experiences for businesses worldwide.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-sm font-semibold">Navigation</h2>
          <ul>
            {[...nav, { label: 'Contact', to: '/contact', id: 'contact' }].map((l) => (
              <li key={l.id}><Link to={l.to} className={link}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Social</h2>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                {s.url
                  ? <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a>
                  : <span className="inline-flex min-h-11 items-center text-sm text-muted">{s.label}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 border-t border-line py-4 text-xs text-muted">
        <p>© 2026 ImpactX Marketing. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-6">
          {site.email && <li><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center hover:text-red">{site.email}</a></li>}
          <li><Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-red">Privacy Policy</Link></li>
          <li><Link to="/terms" className="inline-flex min-h-11 items-center hover:text-red">Terms of Use</Link></li>
        </ul>
      </div>
    </footer>
  )
}
