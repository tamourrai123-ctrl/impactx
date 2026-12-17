import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/impactx-logo.png'
import { nav } from '../config/site'
import { Button, ease } from './ui'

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
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${scrolled || open ? 'border-line bg-ink/80 backdrop-blur-md' : 'border-transparent'}`}>
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link to="/#home" aria-label="ImpactX Marketing, home" onClick={() => setOpen(false)} className="block shrink-0">
          <motion.img src={logo} alt="ImpactX Marketing logo" width={356} height={234} className="h-[60px] w-auto mix-blend-screen" whileHover={{ scale: 1.06 }} transition={{ duration: 0.4, ease }} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <Link key={l.id} to={l.to} aria-current={current === l.id ? 'true' : undefined}
              className={`relative px-4 py-3 text-sm transition-colors ${current === l.id ? 'text-paper' : 'text-muted hover:text-paper'}`}>
              {l.label}
              {current === l.id && <motion.span layoutId="nav-active" className="absolute inset-x-4 bottom-1.5 h-px bg-red" transition={{ duration: 0.5, ease }} />}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block"><Button to="/contact">Let's Talk</Button></div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-12 place-items-center lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" className="overflow-hidden bg-ink lg:hidden"
            initial={{ height: 0 }} animate={{ height: 'calc(100dvh - 72px)' }} exit={{ height: 0 }} transition={{ duration: 0.5, ease }}>
            <div className="wrap flex flex-col pb-10 pt-6">
              {nav.map((l, i) => (
                <motion.div key={l.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease }}>
                  <Link to={l.to} onClick={() => setOpen(false)} className={`display block border-b border-line py-5 text-2xl ${current === l.id ? 'text-red' : ''}`}>{l.label}</Link>
                </motion.div>
              ))}
              <div className="mt-8"><Button to="/contact">Let's Talk</Button></div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
