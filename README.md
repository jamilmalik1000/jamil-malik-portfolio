# Jamil Malik — Portfolio

Next.js 16 · React Three Fiber · GSAP · Lenis · Tailwind CSS v4

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

All text, projects, skills, experience and education live in
`src/data/portfolio.ts`. Edit that file; no component changes needed.

- **Education:** replace the placeholder entry in `education`.
- **WhatsApp:** `profile.whatsapp` (digits with country code) powers the contact form, the floating button and the "Discuss on WhatsApp" links.
- **Email:** optional; set `profile.email` to add a "Send by email" button next to WhatsApp.
- **Projects:** each product in `products` points to a screenshot in `/public` via `image`.
- **Photo:** replace `public/jamil-malik.jpg`.

## Theme

Colours come from the palette sky `#8ecae6` · ocean `#219ebc` · navy `#023047` · amber `#ffb703` · orange `#fb8500`,
defined as CSS variables in `src/app/globals.css` (`:root` for dark, `:root.light` for light).
The 3D scene's colours live in `PALETTES` in `src/components/three/Scene.tsx`.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) so canonical URLs,
the sitemap, Open Graph and JSON-LD use your real domain. Deploys as-is to Vercel.
