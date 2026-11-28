# SpaCar Detailing website

Astro and Tailwind website for mobile detailing in Orlando and Clermont, with a photographic Finish Studio, GSAP motion and content based on the supplied service and SEO PDFs.

## Development

Use Node.js 22.23.4 or later. Install with `npm install`, then run `npm run dev -- --background`. Manage the server with `npm run astro -- dev status`, `npm run astro -- dev logs` and `npm run astro -- dev stop`. Build with `npm run build`.

## Implemented

Home, four service pages, eight-package pricing with filters, seven city pages, the coverage hub, About, FAQ, booking requests and a 404. Home and Reviews show six sourced five-star review summaries in animated cards, with a public Google review invitation. Reviews is included in the sitemap; see `docs/testimonial-sources.md` for provenance and limits. Memberships are visible with proposal pricing and a contact request flow; Lake Nona and Wave 2 cities remain planning-only.

Booking embeds the verified GHL calendars. Home and Booking also embed the SpaCar GHL contact form; unavailable calendars and membership inquiries fall back to this form. Privacy and Terms are linked globally. Source/UTM parameters are forwarded, with final contact-field mapping and separate SMS/email consent configuration required inside GHL. See [CRM handoff](docs/crm-handoff.md) for the current blocker and acceptance tests. Google Ads, Meta Pixel and Typebot are integrated; recurring membership billing has not been connected.

## Finish Studio

The home page blends photographs through wash, polish and protection chapters using opacity transitions, native scrolling, stage controls and a direct skip to packages. Low-height phones use manual stages, and reduced motion switches images instantly. Three.js and WebGL have been removed.

## Content and assets

- [Page inventory and source documents](docs/site-plan/README.md)
- [Visual direction](docs/site-plan/visual-direction.md)
- [Implementation notes and validation](docs/implementation.md)
- Package data and local content: `src/data/site.ts`
- Shared styles: `src/styles/global.css`
- GSAP and navigation behavior: `src/scripts/site.ts`

The original SpaCar logo is served from `public/logo.png` in the header and footer. Hero imagery is generated conceptual artwork, not an actual customer result. Other images are editorial assets; replace them with authorized SpaCar photographs before production launch. Production is hosted separately; local changes must be reviewed in preview before deployment.
