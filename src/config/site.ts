const env = import.meta.env
const clean = (v?: string) => v?.trim() || null

export const site = {
  name: 'ImpactX Marketing',
  /** Contact form integration point: set VITE_FORM_ENDPOINT to an endpoint accepting a JSON POST. */
  formEndpoint: clean(env.VITE_FORM_ENDPOINT) ?? 'https://formsubmit.co/ajax/tamourrr@gmail.com',
  email: clean(env.VITE_CONTACT_EMAIL),
  socials: [
    { label: 'Facebook', url: clean(env.VITE_FACEBOOK_URL) },
    { label: 'Instagram', url: clean(env.VITE_INSTAGRAM_URL) },
    { label: 'LinkedIn', url: clean(env.VITE_LINKEDIN_URL) },
  ],
}

export const nav = [
  { label: 'Home', to: '/#home', id: 'home' },
  { label: 'Services', to: '/#services', id: 'services' },
  { label: 'Our Work', to: '/#work', id: 'work' },
  { label: 'About', to: '/#about', id: 'about' },
]
