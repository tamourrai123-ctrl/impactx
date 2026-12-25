import { config, configProblems } from './config.js'
import { createApp } from './app.js'

createApp().listen(config.port, () => {
  console.log(`ImpactX chat server listening on :${config.port}`)
  for (const p of configProblems()) console.warn('[config]', p)
})
