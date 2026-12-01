# CodWebX website

Website for **CodWebX**, an IT company in Ahmedabad, Gujarat, India that builds websites, web and mobile applications and custom software.

## Stack
React 19, TypeScript, Vite, Tailwind CSS v4, Supabase (admin panel and content), Lucide icons.
Framer Motion is used only for the modal and form transitions.
Home page is pre-rendered at build time (`entry-server.tsx` + `scripts/prerender.mjs`) for SEO.

## Run
```bash
npm install
npm run dev
npm run build
```

## Admin panel (Supabase)
`/admin` manages case studies, blog posts, demos and pricing (prices stay hidden until switched on).
Setup steps: see `README-UPDATE.md` and `supabase/schema.sql`.
Environment variables (`.env`): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

## Structure
```
src/
  components/   page sections (Hero, Services, Portfolio, TechStack, ...)
  data/         content: services, projects, tech icons, FAQs, process
  pages/        /admin, /case-studies, /blog (client-rendered)
  hooks/, lib/  Supabase helpers
public/         robots.txt, sitemap.xml, images, legal pages
```

## SEO
Title, description, canonical, Open Graph, Twitter tags and Schema.org JSON-LD (Organization, WebSite, services, FAQ) are in `index.html` and `entry-server.tsx`. Update `public/sitemap.xml` when adding pages.
