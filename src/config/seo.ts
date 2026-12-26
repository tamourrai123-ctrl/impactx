import { faqs, projects, services } from './content'
import { site } from './site'

export const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://impactx.ovacsol.com').replace(/\/$/, '')
const TITLE = 'ImpactX Marketing'

export interface PageMeta { title: string; description: string; noindex?: boolean }

export function metaFor(pathname: string): PageMeta {
  const path = pathname.replace(/\/$/, '') || '/'
  if (path === '/') return { title: `${TITLE} | Web Development, Google Ads & AI Automation`, description: 'ImpactX Marketing helps businesses grow with modern websites, strategic Google Ads campaigns and practical AI automation.' }
  if (path === '/contact') return { title: `Contact | ${TITLE}`, description: 'Tell ImpactX Marketing about your business and what you want to achieve. We reply with questions or a time to talk.' }
  if (path === '/privacy') return { title: `Privacy Policy | ${TITLE}`, description: 'What information ImpactX Marketing collects through its contact form and chat assistant, and how it is used.' }
  if (path === '/terms') return { title: `Terms of Use | ${TITLE}`, description: 'Terms for using the ImpactX Marketing website and chat assistant.' }
  const s = services.find((x) => path === `/services/${x.slug}`)
  if (s) return { title: `${s.name} | ${TITLE}`, description: s.description }
  return { title: `Page not found | ${TITLE}`, description: 'This page does not exist.', noindex: true }
}

const url = (p: string) => `${SITE_URL}${p === '/' ? '/' : p}`

/** JSON-LD graph for a page: Organization, WebSite and WebPage everywhere, plus FAQPage and Service where the page has that content. */
export function jsonLd(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/'
  const m = metaFor(path)
  const org = {
    '@type': 'Organization', '@id': `${SITE_URL}/#organization`,
    name: site.name, url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/impactx-logo.png` },
    description: metaFor('/').description,
    sameAs: site.socials.map((s) => s.url),
    ...(site.email ? { email: site.email } : {}),
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: `${SITE_URL}/contact`, ...(site.email ? { email: site.email } : {}) },
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/services/${s.slug}#service` } })),
  }
  const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: site.name, publisher: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'en' }
  const page: Record<string, unknown> = {
    '@type': path === '/contact' ? 'ContactPage' : 'WebPage', '@id': `${url(path)}#webpage`, url: url(path),
    name: m.title, description: m.description, isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'en',
  }
  const graph: unknown[] = [org, website, page]
  const crumb = (items: [string, string][]) => ({
    '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })),
  })
  const s = services.find((x) => path === `/services/${x.slug}`)
  if (path === '/') {
    graph.push({
      '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    })
    graph.push({
      '@type': 'ItemList', name: 'Services', itemListElement: services.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`/services/${x.slug}`), name: x.name })),
    })
    graph.push({ '@type': 'ItemList', name: 'Concept projects', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: p.url, name: p.name })) })
  } else if (s) {
    graph.push({
      '@type': 'Service', '@id': `${url(path)}#service`, name: s.name, description: s.description, url: url(path),
      provider: { '@id': `${SITE_URL}/#organization` },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: `${s.name} services`, itemListElement: s.items.map((t) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t } })) },
    })
    graph.push(crumb([['Home', '/'], [s.name, path]]))
  } else if (m.noindex !== true) {
    graph.push(crumb([['Home', '/'], [m.title.split(' | ')[0], path]]))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
