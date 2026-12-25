# ImpactX Marketing website

React + Vite + TypeScript + Tailwind CSS v4 + Motion for React.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```
Needs Node 20.19+ or 22.12+.

## Configure
Copy `.env.example` to `.env` and fill in what you have. Everything is optional.

| Variable | What it does |
|---|---|
| `VITE_SITE_URL` | Production domain for canonical URL, OG tags, sitemap.xml, robots.txt. Placeholder `https://your-domain.example` is used until set. |
| `VITE_FORM_ENDPOINT` | **Contact form integration point.** URL that accepts a JSON POST (e.g. a Formspree form URL). Until set, the form validates and tells the visitor nothing was sent. |
| `VITE_CONTACT_EMAIL` | Shows a mailto link on the contact page. Hidden until set. |
| `VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL` | Turns the footer social names into links. |

## Where things live
- Text, services, projects, FAQ: `src/config/content.ts`
- Nav + env-based settings: `src/config/site.ts`
- Brand colors (CSS variables): `src/styles/globals.css`
- Sections: `src/components/`, pages: `src/pages/`

## Deploy
Vercel: import the folder, framework "Vite". `vercel.json` already handles client-side routes.


## AI chat assistant
The floating assistant (`src/chatbot/`) talks to the separate backend in `server/`. See `server/README.md` for setup, deployment and testing. Set `VITE_CHAT_API_URL` to the deployed server URL in Vercel.
