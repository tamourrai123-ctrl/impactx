import { config, configProblems } from './config.js'
import { createApp } from './app.js'

const app = createApp()

// Vercel runs the exported app as a function; locally and on Render/Railway we start our own listener.
if (!process.env.VERCEL) {
  app.listen(config.port, () => {
    console.log(`ImpactX chat server listening on :${config.port}`)
    for (const p of configProblems()) console.warn('[config]', p)
  })
} else {
  for (const p of configProblems()) console.warn('[config]', p)
}

export default app
