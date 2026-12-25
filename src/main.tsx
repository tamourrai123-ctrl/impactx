import { StrictMode, Suspense, lazy, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatWidget from './chatbot/ChatWidget'
import Home from './pages/Home'
import { ease } from './components/ui'
import './styles/globals.css'

const Contact = lazy(() => import('./pages/Contact'))
const Service = lazy(() => import('./pages/Service'))

function scrollToTarget(hash: string) {
  const el = hash && document.getElementById(hash.slice(1))
  if (el) el.scrollIntoView()
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

function App() {
  const location = useLocation()
  // same-page hash navigation; cross-page scrolling happens in onExitComplete
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [location.key, location.hash])
  return (
    <>
      <a href="#main" className="sr-only z-[100] bg-red px-4 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <Navbar />
      <main id="main">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          <motion.div key={location.pathname}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onAnimationComplete={(d) => { if ((d as { opacity: number }).opacity === 1 && location.hash) scrollToTarget(location.hash) }}>
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/services/:slug" element={<Service />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      {/* Hidden in production until a chat server address is configured (VITE_CHAT_API_URL). */}
      {(import.meta.env.DEV || import.meta.env.VITE_CHAT_API_URL) && <ChatWidget />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user"><App /></MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
