# Cyberduce Information Technologies — Corporate Website

Production corporate website for **Cyberduce Information Technologies**, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis smooth scrolling, Framer Motion, React Hook Form, and Zod.

## Brand Identity & Assets
Authentic supplied Cyberduce logo assets are preserved untouched in `public/brand/`:
- `public/brand/cyberduce-symbol.png` — Official full-color brand mark
- `public/brand/cyberduce-logo-white.png` — Official white monochrome lockup
- `public/brand/cyberduce-logo-color.png` — Official full-color horizontal lockup

## Editable Content & Laravel CMS Readiness
All company content is separated from presentation inside `src/content/` and accessed via `src/lib/cms.ts`:
- `src/content/site.ts` — Official email, telephone, headquarters address, business hours, and verified social media URLs
- `src/content/services.ts` — All 10 core engineering services and detail page specifications
- `src/content/solutions.ts` — All 8 business software solutions and flagship products
- `src/content/portfolio.ts` — Editable client case study slots and architectural blueprints
- `src/content/technologies.ts` — Verified Cyberduce technology ecosystem
- `src/content/industries.ts` — All 7 served industry sectors
- `src/content/insights.ts` — Technical journal articles
- `src/content/about.ts` — Mission, vision, values, editable team leadership slots, and journey
- `src/content/careers.ts` — Culture pillars and editable open role listings

Set `NEXT_PUBLIC_LARAVEL_API_URL` in `.env.local` to connect the Contact and Careers forms directly to your Laravel backend endpoints (`/api/enquiries` and `/api/careers/apply`).

## Development Commands
```bash
pnpm install
pnpm dev
pnpm run typecheck
pnpm run build
```
