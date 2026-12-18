import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/impactx-logo.png'
import { nav } from '../config/site'
import { Button } from './ui'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname, key } = useLocation()

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24)
      let cur = 'home'
      for (const { id } of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id
      }
      setActive(cur)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [pathname])
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  const current = pathname === '/' ? active : pathname.startsWith('/services') ? 'services' : ''
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${scrolled || open ? 'border-line bg-ink/90 backdrop-blur-md' : 'border-transparent'}`}>
      <div className="wrap flex items-center justify-between py-2.5">
        <Link to="/#home" aria-label="ImpactX Marketing, home" onClick={() => setOpen(false)} className="block shrink-0">
          <img src={logo} alt="ImpactX Marketing logo" width={356} height={234} className="h-[60px] w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden gap-1 rounded-full border border-line bg-ink/40 p-[5px] lg:flex">
          {nav.map((l) => (
            <Link key={l.id} to={l.to} aria-current={current === l.id ? 'true' : undefined}
              className={`rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${current === l.id ? 'bg-paper text-ink' : 'text-muted hover:text-paper'}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="hidden lg:block"><Button to="/contact" className="!min-h-[46px] !px-6 !text-[15px]">Let's Talk</Button></div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-12 place-items-center lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-80px)] overflow-y-auto bg-ink lg:hidden">
          <div className="wrap flex flex-col pb-10 pt-4">
            {nav.map((l) => (
              <Link key={l.id} to={l.to} onClick={() => setOpen(false)} className={`display border-b border-line py-5 text-3xl ${current === l.id ? 'text-red' : ''}`}>{l.label}</Link>
            ))}
            <div className="mt-8"><Button to="/contact">Let's Talk</Button></div>
          </div>
        </nav>
      )}
    </header>
  )
}
