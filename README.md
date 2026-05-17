# Your Fishing Trip

International fishing trip planner — Next.js 14, TypeScript, Tailwind, multilingual (en/de/fr/es), SEO-optimized, affiliate-ready (Stay22, Amazon Associates).

## Stack

- Next.js 14 (App Router, static generation)
- TypeScript, strict
- Tailwind CSS (custom outdoor/nautical palette)
- Lucide React icons
- Local TypeScript data files for MVP content
- Stay22 + Amazon Associates integration ready (env vars)

## Routes

- English (canonical, no prefix): `/`, `/fishing-trips`, `/fishing-trips/[country]`, `/fishing-spots`, `/fishing-spots/[country]/[spot]`, `/fishing-gear`, `/fishing-gear/[slug]`, `/fish-species`, `/fish-species/[slug]`
- French: `/fr/voyages-peche`, `/fr/spots-peche/[country]/[spot]`, `/fr/materiel-peche/[slug]`, `/fr/poissons/[slug]`
- German: `/de/angelreisen`, `/de/angelplaetze/[country]/[spot]`, `/de/angelausruestung/[slug]`, `/de/fischarten/[slug]`
- Spanish: `/es/viajes-pesca`, `/es/lugares-pesca/[country]/[spot]`, `/es/equipo-pesca/[slug]`, `/es/especies-peces/[slug]`

Plus `/about`, `/affiliate-disclosure`, `/privacy-policy` in each language.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Deploy on Vercel

1. Push to GitHub.
2. Import the repo on https://vercel.com.
3. Set environment variables (see `.env.example`).
4. Deploy.

## Environment variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — e.g. `https://yourfishingtrip.com`
- `NEXT_PUBLIC_STAY22_PARTNER_ID` — Stay22 partner ID
- `NEXT_PUBLIC_STAY22_SCRIPT_URL` — Stay22 widget script URL (when going beyond placeholder)
- `NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG` — Amazon Associates tracking tag

## Content

Edit local TypeScript data in `/data`:

- `countries.ts` — destination overviews
- `fishing-spots.ts` — spot detail pages
- `species.ts` — fish species pages
- `gear.ts` — gear/checklist pages
- `gear-items.ts` — reusable gear items

The UI dictionary lives in `/lib/i18n.ts`.

## SEO

- Dynamic title / description / canonical / Open Graph / Twitter card per page
- hreflang alternates across en/de/fr/es + x-default
- JSON-LD: WebSite, Organization, BreadcrumbList, FAQPage, ItemList, TouristDestination
- Dynamic `app/sitemap.ts` with localized URLs and alternates
- `app/robots.ts` allowing all crawlers

## Affiliate

Stay22 component renders a placeholder + CTA until `NEXT_PUBLIC_STAY22_SCRIPT_URL` is set, then renders an iframe.

Amazon Associates: every Amazon URL is automatically tagged via `withAmazonTag` in `/lib/affiliate.ts`. No tag hardcoded in components.

Disclosures: page-level `AffiliateDisclosureNote` + dedicated `/affiliate-disclosure` page (in all languages).
