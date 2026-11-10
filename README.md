# Brains — website

The marketing site for **Brains** by Brains Balance — https://brains-balance.vercel.app

Next.js 16 · Tailwind · three.js (the 3D section renders the app's own `src/lib/models.json`).

## Run

```bash
npm install
npm run dev   # http://localhost:3000
```

## Settings (Vercel → Settings → Environment Variables)

| Name | What |
|---|---|
| `BRAINS_AI_KEY` | key for the website chat buddy (server-side only) |
| `NEXT_PUBLIC_SITE_URL` | public address, e.g. a custom domain (defaults to brains-balance.vercel.app) |

Download links: `src/lib/site-config.ts`.
