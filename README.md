# PARCO Engineers (Mumbai) Pvt. Ltd. — Next.js Website

Corporate website for **PARCO Engineers (Mumbai) Pvt. Ltd.** ([parcoengineers.com](https://parcoengineers.com/)), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** combined with modular corporate CSS stylesheets in a light navy-and-copper engineering theme.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `^16.5.3` (App Router, Turbopack) |
| UI Library | React `^19.3.1` / React DOM `^19.3.1` |
| Language | TypeScript `^7.1.2` (`strict` mode, `@/*` path alias) |
| Styling | Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`, `@theme` tokens without Preflight) + ordered CSS modules under `styles/` |
| Typography | Google Fonts self-hosted via `next/font/google`: **Alumni Sans** (display) & **Inter Tight** (body) |
| SEO | Route-level Next.js Metadata API, Open Graph, `Organization` & `ItemList` JSON-LD, `app/sitemap.ts`, `app/robots.ts` |

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (recommended LTS)
- **npm** (or compatible package manager)

### Installation & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the site in development mode.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server (`next dev`) |
| `npm run build` | Creates the production build (`next build`) |
| `npm start` | Serves the production build (`next start`) |
| `npm run lint` | Runs `eslint` (requires ESLint configured in environment) |
| `npx tsc --noEmit` | Runs strict TypeScript type-checking |

---

## Project Structure

```text
parco-nextjs-light/
├── app/                        # Next.js App Router pages, metadata, and API route
│   ├── about-us/page.tsx
│   ├── api/enquiry/route.ts    # POST /api/enquiry validation & submission handler
│   ├── capabilities/page.tsx
│   ├── careers/page.tsx
│   ├── contact-us/page.tsx
│   ├── error-404/page.tsx
│   ├── industries-we-serve/page.tsx
│   ├── products/page.tsx
│   ├── projects/page.tsx
│   ├── services/page.tsx
│   ├── team/page.tsx
│   ├── globals.css             # Tailwind CSS v4 @theme tokens & CSS cascade layers
│   ├── layout.tsx              # Root layout, self-hosted fonts, Organization JSON-LD
│   ├── not-found.tsx
│   ├── page.tsx                # Homepage & ItemList product schema
│   ├── robots.ts               # /robots.txt generator
│   └── sitemap.ts              # /sitemap.xml generator
├── components/
│   ├── common/                 # Counter, Reveal (scroll animations), VideoModal
│   ├── footer/                 # Footer, BackToTop
│   ├── header/                 # Header (sticky desktop nav & dropdowns), MobileDrawer
│   ├── sections/               # Shared & page-specific section components
│   │   ├── about/
│   │   ├── careers/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── industries/
│   │   ├── services/
│   │   └── team/
│   └── ui/                     # Img wrapper, Eyebrow, inline SVG icon & brand logo components
├── hooks/
│   └── useInView.ts            # One-shot IntersectionObserver hook for reveals & counters
├── lib/
│   ├── content.ts              # Structured PARCO copy, products, projects, industries, team & metadata
│   ├── image-manifest.ts       # Intrinsic width/height map for all local image assets
│   ├── image-sizes.ts          # Responsive sizes presets for Next/Image
│   └── navigation.ts           # Route constants, navigation dropdowns & active-link matching
├── public/
│   └── assets/                 # PARCO facility photos, product imagery, ISO certificates, logos & icons
├── styles/                     # Ordered stylesheets (base, header, home, footer, page layouts, responsive)
├── types/
│   └── index.ts                # Shared TypeScript interfaces
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage (Hero, About PARCO, Client Partners, Products, SolSun Solar, Capabilities, ISO Quality, Projects, Leadership, Testimonials, Contact & FAQ) |
| `/about-us` | Company overview, heritage since 1999, stats, and facility story |
| `/products` | Full PARCO galvanized steel & SolSun product catalog |
| `/industries-we-serve` | Industry sectors served (Infrastructure, Power, Solar, Railways & Metro, Manufacturing, Construction, Ports, Utilities) |
| `/projects` | Featured infrastructure project showcase (NMIA, Mumbai Metro, BMCT/JNPT, Ghatampur Power Plant, Suraksha Smart City) |
| `/capabilities` | Hot-dip galvanizing, fabrication, manufacturing capacity & process steps |
| `/services` | Industrial services overview |
| `/team` | Leadership spotlight & core team directory |
| `/careers` | Careers overview and open positions |
| `/contact-us` | Mumbai Head Office, Kalamboli Plant & Stockyard details, interactive enquiry form, and FAQs |
| `/error-404` | Previewable 404 page (mirrors `app/not-found.tsx`) |
| `/api/enquiry` | `POST` endpoint validating and handling contact enquiries |
| `/sitemap.xml`, `/robots.txt` | Generated SEO sitemap and crawler directives |

---

## Styling & Design System

Global styling is orchestrated in `app/globals.css` with explicit CSS cascade layering:

```css
@layer theme, base, components, utilities;
```

- **Tailwind CSS v4** imports `tailwindcss/theme.css` and `tailwindcss/utilities.css` without Preflight so the custom reset in `styles/base.css` and chamfered `clip-path` layouts remain exact.
- **Brand Color Tokens (`@theme` & `:root`)**:
  - Primary Navy: `#07275B` (`--color-navy-dark`), `#0D3473` (`--color-navy-mid`), `#144896` (`--color-navy-light`)
  - Accent Copper Orange: `#E87938` (`--color-accent`)
  - Light Backgrounds: `#FFFFFF` (`--color-bg-page`), `#F2F6FC` (`--color-bg-warm`), `#E3ECF9` (`--color-bg-steel`)
  - Borders & Text: `#C9DAEE` (`--color-border`), `#334E73` (`--color-body-gray`)
- Responsive rules are consolidated in `styles/responsive-core.css` alongside page-specific modules (`page-about.css`, `page-services.css`, `pages-misc.css`).

---

## Image Handling & Configuration

- `components/ui/Img.tsx` wraps `next/image` and resolves each local asset's intrinsic `[width, height]` from `lib/image-manifest.ts` to prevent cumulative layout shift (CLS).
- When adding a new local image under `public/assets/`, register its dimensions in `lib/image-manifest.ts`.
- `next.config.ts` sets `output: "export"` and `images: { unoptimized: true }` for portable image rendering. Note that `app/api/enquiry/route.ts` is a Next.js Route Handler used by `ContactForm` (`POST /api/enquiry`), which requires a Node.js/serverless Next.js runtime (`next start` or managed Next.js hosting) rather than pure static file hosting unless pointed to an external form endpoint.

---

## Key Client & Interactive Components

- **`Header` & `MobileDrawer`**: Sticky scroll-aware navigation, desktop dropdowns (`Products`, `Capabilities`), and accessible mobile drawer.
- **`HomeHero` / `HeroSlideshow`**: Animated hero presentation with subtle Ken Burns backdrop motion.
- **`Reveal` & `Counter`**: Scroll-triggered reveal and number count-up animations backed by `hooks/useInView.ts` (respecting `prefers-reduced-motion`).
- **`PartnersCarousel` & `Testimonials`**: Client partner marquee and review carousel.
- **`ContactForm` & `FaqAccordion`**: Client-validated enquiry form posting to `/api/enquiry` and accessible FAQ accordions.
- **`Footer` & `BackToTop`**: Corporate contact directory, full-color official social links (LinkedIn, Instagram, Facebook, YouTube), and smooth scroll-to-top button.
