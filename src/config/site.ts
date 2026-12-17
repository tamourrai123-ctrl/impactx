const env = import.meta.env
const clean = (v?: string) => v?.trim() || null

export const site = {
  name: 'ImpactX Marketing',
  /** Contact form integration point: set VITE_FORM_ENDPOINT to an endpoint accepting a JSON POST. */
  formEndpoint: clean(env.VITE_FORM_ENDPOINT) ?? 'https://api.web3forms.com/submit',
  /** Web3Forms access key (public by design). Delivers to the inbox it was created for. */
  formAccessKey: clean(env.VITE_FORM_ACCESS_KEY) ?? 'f827df93-c3ae-49d1-95de-d1f8c0ca7505',
  email: clean(env.VITE_CONTACT_EMAIL),
  socials: [
    { label: 'Facebook', url: clean(env.VITE_FACEBOOK_URL) ?? 'https://www.facebook.com/ImpactXmarketing' },
    { label: 'Instagram', url: clean(env.VITE_INSTAGRAM_URL) ?? 'https://www.instagram.com/xmarketing.0/' },
  ],
}

export const nav = [
  { label: 'Home', to: '/#home', id: 'home' },
  { label: 'Services', to: '/#services', id: 'services' },
  { label: 'Our Work', to: '/#work', id: 'work' },
  { label: 'About', to: '/#about', id: 'about' },
]
