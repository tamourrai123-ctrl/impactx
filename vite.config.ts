import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// CANONICAL / SEO: set VITE_SITE_URL in .env once the production domain is known.
// Until then the placeholder below is used in canonical, OG tags, sitemap.xml and robots.txt.
const PLACEHOLDER = 'https://your-domain.example'
const routes = ['/', '/contact', '/services/web-development', '/services/google-ads', '/services/ai-automation']

export default defineConfig(({ mode }) => {
  const site = (loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL || PLACEHOLDER).replace(/\/$/, '')
  return {
    // Local development: forward /api calls to the chat server (npm run dev in /server).
    server: { proxy: { '/api': 'http://localhost:8787' } },
    plugins: [react(), tailwindcss(), {
      name: 'seo-files',
      transformIndexHtml: (html: string) => html.replaceAll('__SITE_URL__', site),
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` })
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `  <url><loc>${site}${r}</loc></url>`).join('\n')}\n</urlset>\n` })
      },
    }],
  }
})
