// Runs after `vite build` and the SSR build. Turns the SPA shell into real HTML per page and writes the
// agent-facing files (sitemap, robots, llms.txt, Markdown copies). No browser needed.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import TurndownService from 'turndown'

const dist = resolve('dist')
const ssr = await import(pathToFileURL(resolve('node_modules/.cache/ssr/entry-server.js')).href)
const { routes, render, metaFor, jsonLd, SITE_URL, services, projects, site } = ssr
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const setAttr = (html, re, value) => {
  if (!re.test(html)) throw new Error(`template is missing ${re}`)
  return html.replace(re, (_m, pre) => `${pre}${esc(value)}"`)
}
const htmlFile = (p) => (p === '/' ? 'index.html' : `${p.slice(1)}.html`)
const mdFile = (p) => (p === '/' ? 'index.md' : `${p.slice(1)}.md`)
const write = (file, data) => { const f = join(dist, file); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data) }

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' })
td.remove(['script', 'style', 'svg', 'form', 'button', 'noscript'])
td.addRule('no-images', { filter: 'img', replacement: () => '' })
// Decorative duplicates (aria-hidden) are dropped, except the line spans inside the h1, which carry the headline text.
const insideH1 = (n) => { for (let p = n.parentNode; p; p = p.parentNode) if (p.nodeName === 'H1') return true; return false }
td.addRule('decorative', { filter: (n) => n.getAttribute?.('aria-hidden') === 'true' && !insideH1(n), replacement: () => '' })
// One-line links with absolute URLs, so the Markdown works on its own.
td.addRule('link', {
  filter: 'a',
  replacement: (content, n) => {
    const text = content.replace(/\s+/g, ' ').trim()
    const href = n.getAttribute('href') || ''
    return text ? `[${text}](${href.startsWith('/') ? SITE_URL + href : href})` : ''
  },
})

const stats = []
async function page(path, { notFound = false } = {}) {
  const meta = metaFor(notFound ? '/__not-found' : path)
  const app = await render(notFound ? '/__not-found' : path)
  let html = template.replace('<div id="root"></div>', `<div id="root">${app}</div>`)
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  html = setAttr(html, /(<meta name="description" content=")[^"]*"/, meta.description)
  html = setAttr(html, /(<meta property="og:title" content=")[^"]*"/, meta.title)
  html = setAttr(html, /(<meta property="og:description" content=")[^"]*"/, meta.description)
  let extra = ''
  if (notFound) {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '')
    extra = '<meta name="robots" content="noindex" />'
  } else {
    const url = `${SITE_URL}${path}`
    html = setAttr(html, /(<link rel="canonical" href=")[^"]*"/, url)
    html = setAttr(html, /(<meta property="og:url" content=")[^"]*"/, url)
    extra = `<link rel="alternate" type="text/markdown" href="${SITE_URL}/${mdFile(path)}" />\n    <link rel="describedby" type="text/plain" href="${SITE_URL}/llms.txt" />\n    <script type="application/ld+json">${JSON.stringify(jsonLd(path)).replace(/</g, '\\u003c')}</script>`
  }
  html = html.replace('</head>', `    ${extra}\n  </head>`)
  write(notFound ? '404.html' : htmlFile(path), html)

  if (!notFound) {
    const main = /<main id="main">([\s\S]*)<\/main>/.exec(app)?.[1]
    if (!main) throw new Error(`no <main> rendered for ${path}`)
    const md = td.turndown(main).replace(/\n{3,}/g, '\n\n').trim() + `\n\nSource: ${SITE_URL}${path === '/' ? '/' : path}\n`
    write(mdFile(path), md)
    const text = app.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    stats.push([path, html.length, text.length, md.length, (html.match(/<h1[ >]/g) || []).length])
  }
}

for (const p of routes) await page(p)
await page('/__not-found', { notFound: true })

// sitemap with lastmod
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)

// robots.txt with Content Signals (search + AI answers allowed, model training not)
write('robots.txt', `User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// llms.txt
const md = (p) => `${SITE_URL}/${mdFile(p)}`
const llms = [
  `# ${site.name}`, '',
  `> ${metaFor('/').description}`, '',
  'Every page is also available as Markdown: send an `Accept: text/markdown` header, or use the .md links below.', '',
  '## Services',
  ...services.map((s) => `- [${s.name}](${md(`/services/${s.slug}`)}): ${s.description}`), '',
  '## Company',
  `- [Home](${md('/')}): What ImpactX Marketing does, how it works and common questions`,
  `- [Contact](${md('/contact')}): Send an enquiry`,
  `- [Privacy Policy](${md('/privacy')}): What the contact form and chat assistant collect`,
  `- [Terms of Use](${md('/terms')}): Terms for using the website`, '',
  '## Concept projects',
  ...projects.map((p) => `- [${p.name}](${p.url}): ${p.description}`), '',
].join('\n')
write('llms.txt', llms)

console.log('\nprerender: path | html chars | visible text chars | markdown chars | h1 count')
for (const s of stats) console.log(' ', s.join(' | '))
