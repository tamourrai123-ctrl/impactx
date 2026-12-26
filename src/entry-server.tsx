import { MotionConfig } from 'motion/react'
import { StaticRouter } from 'react-router-dom'
import { prerender } from 'react-dom/static'
import App from './App'

export { routes } from './config/routes'
export { SITE_URL, jsonLd, metaFor } from './config/seo'
export { faqs, projects, services } from './config/content'
export { site } from './config/site'

/** Renders the full app for one URL to an HTML string (no browser needed). */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StaticRouter location={url}><MotionConfig reducedMotion="user"><App /></MotionConfig></StaticRouter>,
    // Inline every Suspense boundary in the HTML. By default React streams large ones in a hidden block that needs JavaScript to be swapped in.
    { progressiveChunkSize: Infinity },
  )
  const reader = prelude.getReader()
  const decoder = new TextDecoder()
  let html = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    html += decoder.decode(value, { stream: true })
  }
  return html + decoder.decode()
}
