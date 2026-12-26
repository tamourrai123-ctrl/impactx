import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import App from './App'
import './styles/globals.css'

const root = document.getElementById('root')!
const tree = (
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user"><App /></MotionConfig>
    </BrowserRouter>
  </StrictMode>
)
// Pages are prerendered at build time, so hydrate the existing HTML instead of replacing it.
if (root.hasChildNodes()) hydrateRoot(root, tree)
else createRoot(root).render(tree)
