# First SpaCar implementation

A local Astro and Tailwind site now follows the supplied dark automotive references, with cyan #36C3FF, pink #FF299B, black #111111 and locally served Syne/Manrope typography. The original SpaCar logo supplied in `public/logo.png` is used in the header and footer, with its aspect ratio preserved.

## Scope and behavior

19 content routes plus a 404 build successfully. Reviews is a temporary noindex page, excluded from the sitemap; it does not show invented ratings or testimonials. Memberships are now visible from navigation, home, services and pricing. The membership page includes the supplied plan prices, visits, sedan savings, Elite benefits and proposal terms; online enrollment and billing remain inactive. Lake Nona and all seven Wave 2 cities are not implemented as public routes.

Home includes a cinematic hero, the four service hubs, the SpaCar care narrative, ceramic protection, featured packages, coverage, FAQ and booking CTA. Pricing contains all eight exact catalog entries and category filtering. Service pages share catalog data; city pages have distinct source-grounded copy.

GSAP provides a sequenced hero entrance, scroll-linked vehicle depth, section reveals, reading progress and a scroll-driven service ribbon. CSS provides image zoom and control feedback. Content remains in the initial HTML. Reduced-motion preference disables the entrance, parallax and reveal effects; scrolling is not hijacked. The mobile menu supports Escape and resets when switching to desktop.

The request form validates fields, accepts a package from the pricing URL and prepares email/SMS links. Nothing is submitted or persisted by the website. The visitor must send the message in their app. There is no booking confirmation, backend or payment integration.

## SEO foundations

Distinct titles/descriptions, one H1, canonical URLs, Open Graph tags, robots.txt and generated sitemap. LocalBusiness markup uses supplied identity and core service areas without a fabricated storefront. Service markup describes actual packages with starting minimum prices. No self-serving review schema is included. Search results, indexing and rich-result eligibility have not been measured or promised.

## Assets

| Asset | Source and treatment |
|---|---|
| `public/images/hero.webp` | Generated conceptual automotive image; page caption explicitly identifies it as conceptual |
| `public/images/detailing.jpg` | Unsplash photo ID `1607860108855-64acf2078ed9`; editorial washing image |
| `public/images/porsche.jpg` | Unsplash photo ID `1503376780353-7e6692767b70`; editorial vehicle image |
| `public/images/interior.jpg` | Unsplash photo ID `1605437241278-c1806d14a4d9`; editorial interior image |
| Fonts | Locally served @fontsource Syne and Manrope packages; Aktay was not supplied |

Production launch still requires approved SpaCar job and van photography, verified business-profile alignment, review source, operating policies and confirmed coverage. Source screenshots have not been used as production photography.

## Validation

- Production compilation completed for 20 generated pages in a verification copy, with temporary local caches.
- The desktop workspace filesystem rejected directory rename/removal used by Astro/Vite caches. Verification used the same source and dependencies copied to `/private/tmp/spacar-verification`, with only cache locations adjusted. No dependency source was patched.
- Browser checked at 1440px desktop and 390px mobile widths.
- Ceramic pricing filter showed exactly two packages.
- Pricing selection arrived preselected in the request form.
- Preparing a sample request generated email/text links without sending anything.
- Mobile menu opened and closed with Escape; a pricing FAQ expanded correctly.
- Mobile home reported no horizontal page overflow or failed images.

No deployment, real messages, subscriptions or GBP edits were performed.

## Compact plans and source descriptions

Package cards now show the name, vehicle, starting price, duration, an inclusions button and Book now. A native modal dialog contains each complete Services Spec section 3 description and an explicit inclusion list. Native modal semantics support keyboard focus containment and Escape; the page locks background scrolling while a dialog is open. All eight descriptions live in `src/data/package-content.ts`.

At 372 × 853, the first three full-detail cards end at approximately 363, 516 and 685px, above the mobile action bar. Tested Silver dialog opening, full description, Escape closure, memberships navigation and Plus selection carried to the request form. Static checks verified unique IDs, dialog targets and all eight dialogs on pricing.

## Motion refinement

GSAP now also animates package and membership entrances, fine-pointer card tilt/lift and localized light response, selected CTA magnetic feedback, and pricing reordering with Flip. Card arrivals begin partially visible and finish quickly so prices are never gated behind an animation. Native page transitions, short button light sweeps, mobile menu entrance and progressive FAQ expansion add feedback without scroll interception.

Package dialogs animate both entrance and exit; the native close still restores focus to the opener. Reduced-motion preferences bypass GSAP entrances, pointer motion and dialog transitions, and disable the CSS page transitions. Desktop pointer interactions are scoped to fine-pointer devices and their event listeners are removed when media conditions change.

Validation: production build passed for 20 pages in the verification copy. Browser confirmed motion enabled, working 3D card transforms on pointer movement, two ceramic results and eight total results after animated filtering, and Escape restoring focus and background scrolling. At the default 372px mobile width the third full-detail card still ends at 685px, above the action bar at 786px, without horizontal overflow. No browser console errors were reported during filter testing.

## Photographic Finish Studio

The home narrative now uses four photographs with opacity-only transitions: a conceptual vehicle image, editorial washing, an editorial vehicle finish, and a generated macro photograph of water beads on paint. The earlier procedural 3D scene, canvas, ambient lighting controls and Three.js dependency have been removed at the user's request. The protection image is saved as `public/images/protection.webp` and is labeled conceptual imagery, not customer evidence.

Scroll position blends adjacent photographs while keeping the lower layer opaque, avoiding a dark dip between images. The stage buttons, service links, starting prices and Skip to packages remain. Short phones use manual stage selection; reduced motion switches instantly. No perpetual animation or image rotation/zoom is used in the Studio. Other site interactions and the compact mobile service cards remain intact.

Validation: production compilation passed for 20 pages. Browser confirmed four loaded images, zero Studio canvases, a fully selected protection image, and an intermediate blend with the previous photo at opacity 1 and the next at approximately 0.62. Mobile at 390 × 844 showed no horizontal overflow or text/control overlap. Stage synchronization was corrected for page reload and viewport changes by explicitly deriving the image phase from ScrollTrigger progress.
