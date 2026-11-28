# SpaCar visual direction

Use the supplied detailing website screenshots as layout and atmosphere references, adapted to SpaCar's cyan and pink identity. This document records the design direction; it does not implement UI, Astro routes or Tailwind styles. The existing content and SEO page plan remains the information architecture.

## Brand palette

| Role | Color | Intended use |
|---|---|---|
| Primary | #36C3FF | Primary actions, selected navigation and restrained service accents |
| Secondary | #FF299B | Small emphasis, secondary highlights and occasional contrasting details |
| Background | #111111 | Main dark canvas; explicitly labeled in the supplied palette screenshot |
| Text | #E3E3E3 | Light body text; taken from the reference palette |
| Surface | #1B1B1B | Proposed slightly raised card surface |
| Muted text | #A8A8A8 | Proposed supporting text; verify final contrast in context |

Replace the reference's lime accents with cyan. Pink adds a controlled second accent rather than competing with every cyan element. Preserve generous dark areas. Do not turn the page into a continuous cyan/pink gradient or apply large neon glows to all cards.

Primary filled buttons use dark text. Pink-filled controls also use dark text subject to final contrast checks. White text on bright brand fills should not be assumed accessible. Keep keyboard focus and active state distinguishable beyond color.

## Brand content supplied by the owner

| Field | Value |
|---|---|
| Brand | SpaCar Detailing |
| Tagline | Precision Engineered Shine |
| Email | spacardetailingllc@gmail.com |
| Display phone | +1 (843) 246-7487 |
| Call target | tel:+18432467487 |
| Text target | sms:+18432467487 |
| Email target | mailto:spacardetailingllc@gmail.com |
| Location label | Orlando, FL |
| Instagram | https://www.instagram.com/spacardetailingllc_/ |
| Facebook | https://www.facebook.com/profile.php?id=61578662736692 |

These are owner-supplied details, not independently verified account ownership. Use the supplied phone presentation consistently across the eventual site; confirm business-profile formatting before launch. Orlando is the supplied contact location label; retain Clermont and Orlando coverage from the content plan without inventing a street address.

The words mail, call and location_on in the supplied message are icon cues, not customer-facing copy. Use accessible icons with clear labels; never display raw icon identifiers. Keep the tagline as supporting brand copy while retaining the page's descriptive service/location H1 for search intent.

## Layout and atmosphere

### Home

Compact dark header with brand at the left, restrained navigation and a clear Book Now action. Centered headline and concise supporting copy above a large automotive image. Maintain the reference's visual hierarchy while making mobile, at-home detailing and the Orlando/Clermont service area clear immediately.

Signature element: a frontal vehicle image with subtle cyan illumination on one side and a small pink counter-accent. It communicates precision and finish. If a split before/after treatment is used, it must be an authentic matched result or clearly labeled conceptual artwork; never present a manufactured transformation as customer proof.

Follow with four service-hub entries, package pricing, at-home service explanation, coverage, authentic reviews, FAQ and booking. The reference's five service categories do not replace the four confirmed SpaCar hubs. Keep the eight real packages discoverable without making eight competing service landing pages.

### Services and pricing

Use the reference's text-and-photography split for service introductions. Show starting prices, durations and vehicle eligibility near the booking action. Use thin accent borders, modest corner rounding and editorial photography. On pricing pages, favor a readable comparison of the actual package differences over decorative cards with hidden inclusions.

A quiet, bordered benefits panel may carry the brand name as a side label on wide screens; on mobile, move that label into normal reading order. Do not reproduce the reference's unrelated service offerings such as wraps, tinting, bodywork or soundproofing.

### Supporting pages

City pages share the visual system but use distinct, verified local content and photos. About and Reviews emphasize genuine people and work. FAQ favors clear answers. Booking gives the request form and contact actions priority. Membership visuals remain conditional on approval of the existing proposal.

### Mobile

Keep the same dark identity, with a simple menu, single-column sections and large image crops. Place heading, price and booking action before secondary detail. Use readable body text, comfortable touch targets and a compact Call/Text/Book action area that does not cover page content. Wide price comparisons must remain understandable on narrow screens.

## Typography

The screenshots name Aktay Regular for display and Manrope Regular for supporting text. Treat Aktay as a reference candidate pending font files and licensing; do not download or bundle an unverified font. Manrope is the proposed body family, subject to obtaining suitable licensed assets. If Aktay is unavailable, choose an appropriately licensed geometric display face during implementation rather than silently substituting.

Use generous display sizing, clear sentence-case headings, restrained weights and comfortably spaced body text. The brand tagline should not compete with the primary H1. Prices and durations need consistent, easily scanned figures.

## Photography and motion

Use crisp vehicle surfaces, hands at work, interiors and real equipped vans. Mostly neutral or monochrome supporting images can echo the reference, while authentic result photography should retain accurate paint color. Use actual mobile settings so the website does not suggest a fixed indoor studio.

Source screenshots are reference material, not licensed production photographs or SpaCar branding. Do not reuse the other business's logo, author portrait, contact details, vehicle images, statistics or testimonial claims as site assets. The credits slide belongs to the reference presentation and is not a SpaCar page.

Keep hover and focus feedback subtle. Any reveal or hero motion should preserve readable content, respect reduced-motion preferences and avoid delaying the main image or booking action.

## Saved reference set

- [Mobile layouts](references/mobile-layout.png)
- [Home composition](references/home-layout.png)
- [Visual concept](references/visual-concept.png)
- [Service composition](references/service-layout.png)
- [Photography treatment](references/photography-treatment.png)
- [Typography and source palette](references/typography-palette.png)
- [Presentation credits](references/presentation-credits.png), provenance only

## Before implementation

Obtain the real SpaCar logo, approved automotive/van photography and any chosen font assets. The screenshots establish direction, but do not supply a production identity kit. Implement within the approved Astro and Tailwind scope only when coding is requested.
