import apex from '../assets/apex-autocare.webp'
import realty from '../assets/real-estate-demo.webp'
import loud from '../assets/loudmouth-studio.webp'

export type ServiceSlug = 'web-development' | 'google-ads' | 'ai-automation'
export const services = [
  { slug: 'web-development' as ServiceSlug, num: '01', name: 'Web Development',
    headline: 'Websites built to make an impact.',
    description: 'We design and develop modern, responsive websites that communicate your value, build trust, and turn visitors into enquiries.',
    items: ['Custom website development', 'Website redesigns', 'Landing pages', 'Responsive development', 'Performance optimization', 'SEO foundations'] },
  { slug: 'google-ads' as ServiceSlug, num: '02', name: 'Google Ads',
    headline: 'Put your business in front of the right people.',
    description: 'Reach customers actively searching for your services through carefully structured and optimized Google Ads campaigns.',
    items: ['Google Ads setup', 'Keyword research', 'Campaign strategy', 'Ad copywriting', 'Conversion tracking', 'Campaign optimization'] },
  { slug: 'ai-automation' as ServiceSlug, num: '03', name: 'AI Automation',
    headline: 'Make repetitive work a thing of the past.',
    description: 'Build smarter workflows with practical AI automation that helps manage enquiries, follow up with leads, and simplify everyday business processes.',
    items: ['AI-powered lead management', 'Automated lead follow-ups', 'Lead qualification', 'Customer enquiry automation', 'Workflow automation'] },
]

export const projects = [
  { name: 'Apex AutoCare', industry: 'Automotive', url: 'https://apexautocare-one.vercel.app', image: apex,
    description: 'Automotive website concept focused on presenting services through a modern digital experience.' },
  { name: 'Real Estate Demo', industry: 'Real Estate', url: 'https://realestate-zeta-mauve.vercel.app', image: realty,
    description: 'Real estate website concept designed to showcase property listings and create an intuitive browsing experience.' },
  { name: 'Loudmouth Studio', industry: 'Creative Studio', url: 'https://loudmouthstudio.vercel.app', image: loud,
    description: 'Creative website concept with a distinctive visual identity and modern presentation.' },
]

export const principles = [
  ['Built around your business', 'Every business has different goals. Our solutions should reflect that.'],
  ['Modern by design', 'Use modern technologies and thoughtful digital experiences.'],
  ['Clear communication', 'Straightforward collaboration without unnecessary complexity.'],
  ['Focused on progress', 'Practical solutions designed to help businesses improve and grow.'],
]

export const steps = [
  ['Discover', 'Understand your business, goals, challenges, and requirements.'],
  ['Strategize', 'Develop a practical approach tailored to your objectives.'],
  ['Build', 'Design, develop, test, and implement the solution.'],
  ['Launch & improve', 'Launch the project and identify opportunities for improvement.'],
]

export const faqs = [
  ['What types of businesses do you work with?', 'Service businesses, local companies, startups and established brands that need a stronger website, more qualified enquiries or less manual work. If we are not the right fit, we will say so.'],
  ['Do you work with international clients?', 'Yes. We work remotely and coordinate calls, reviews and updates around your time zone.'],
  ['Can you redesign my existing website?', 'Yes. We review what is working, keep what has value (including pages that already rank) and rebuild the rest.'],
  ['How long does website development take?', 'It depends on scope. A focused landing page is often a matter of weeks, while a larger custom site takes longer. You get a timeline in writing after we understand the project.'],
  ['What kind of AI automation can you build?', 'Lead capture and qualification, automated follow-ups, enquiry handling and workflows that connect the tools you already use. We recommend automation only where it saves real work.'],
  ['How does your Google Ads service work?', 'We research your keywords, structure the campaigns, write the ads and set up conversion tracking, then optimize based on the data. Ad spend is paid to Google separately, and no honest provider can guarantee results.'],
  ['How do I get started?', 'Send us a short note about your business and what you want to achieve. We will reply with questions or a time to talk, then propose a clear scope.'],
]
