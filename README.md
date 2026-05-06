# DentalCare Pro — Premium Multi-Theme Dental Template

A production-ready Next.js 16 dental clinic website template with **6 themes**, **3 languages** (EN/FR/AR + RTL), **4 demo clinic profiles**, and a full ThemeForest-quality feature set.

## Features

- **6 Themes** — Dently, Smile, Prestige, Familia, Apex, Nordic
- **3 Languages** — English, French, Arabic (full RTL support)
- **4 Demo Clinics** — Paris (EUR), London (GBP), Algiers (DZD), Toronto (CAD)
- **Multi-step Booking** — 4-step animated appointment form → WhatsApp submit
- **Before/After Gallery** — Per-card toggle + lightbox with navigation
- **FAQ with Search** — Fuse.js fuzzy search with accordion animations
- **Dark Mode** — Full dark theme across all 6 color themes
- **SEO Ready** — sitemap.xml, robots.txt, per-page metadata
- **Zero backend** — All forms submit via WhatsApp deep links

## Pages

| Route | Description |
|-------|-------------|
| `/[locale]` | Home (Hero, Stats, Services, About, Team, Reviews, Booking, FAQ, Newsletter) |
| `/[locale]/services` | Services grid/list |
| `/[locale]/about` | About + Stats + Team |
| `/[locale]/team` | Doctor profiles |
| `/[locale]/gallery` | Before/After gallery + lightbox |
| `/[locale]/reviews` | Patient reviews |
| `/[locale]/faq` | FAQ with fuzzy search |
| `/[locale]/booking` | Full 4-step booking form |
| `/[locale]/contact` | Contact form + map |
| `/[locale]/pricing` | Service pricing by category |
| `/[locale]/blog` | Blog with category filter |
| `/[locale]/demo` | Theme/language/layout playground |

## Quick Start

```bash
# 1. Clone and install
git clone <repo-url>
cd dental-clinic
npm install

# 2. Configure environment
cp .env.local.example .env.local
# Edit .env.local with your site URL and clinic settings

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it auto-redirects to `/en`.

## Customization

### Switch Theme
The active theme is stored in `localStorage` under `dental-theme`. Available values:
`dently` | `smile` | `prestige` | `familia` | `apex` | `nordic`

### Configure Your Clinic
Edit `src/lib/demo-data/clinics.ts` — update name, address, phone, WhatsApp number, doctors, services, and reviews.

### Add a Language
1. Add the locale to `src/i18n/routing.ts`
2. Create `src/messages/<locale>.json` (copy `en.json` as a starting point)
3. Update `src/app/[locale]/layout.tsx` to set `dir="rtl"` for RTL languages

### Disable Demo Bar
Set `NEXT_PUBLIC_DEMO_MODE=false` in `.env.local`.

## Tech Stack

- **Next.js 16.2** (App Router)
- **next-intl 4.x** (i18n + routing)
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Fuse.js** (FAQ search)
- **next-themes** (dark mode)
- **lucide-react** (icons)

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/BILALFALI/dental-clinic)

Set `NEXT_PUBLIC_SITE_URL` to your Vercel deployment URL in the Vercel project settings.

## License

Extended License — for use in client projects and ThemeForest distribution.
