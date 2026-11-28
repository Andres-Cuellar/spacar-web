# Shared SEO and implementation requirements

This is a future implementation checklist, not implemented functionality or proof of search performance. Astro is already present in the starter; Tailwind is the requested styling choice and is not listed in the current package dependencies. Confirm current official Astro routing and styling documentation when implementation begins.

## Content and URL ownership

- Primary content, navigation, forms and metadata use polished American English. A Spanish version is deferred until requested.
- Home owns the broad Orlando/Clermont mobile detailing intent; four service hubs own distinct service topics; pricing owns comparisons; city pages own city-specific intent.
- Use one descriptive H1 per public page, then coherent H2/H3 subsections. Brief document headings are planning structure, not final HTML headings.
- Give each page a distinct title and description. The source's under-60/155-character targets are editorial budgets, not guarantees of Google display or ranking.
- Do not invent search volumes, search difficulty, review quotes, availability or rankings. No top-position promise.
- Publish useful local pages with verified coverage and distinct content; never generate city-name substitutions as finished pages.

## Business and conversion details

- Source display name: SpaCar Detailing; legal name: Spa Car Detailing LLC. Source phone: (843) 246-7487. Verify against the actual GBP before launch.
- Present the business as a mobile service-area business. Never invent a storefront or expose an unapproved residential address.
- Mirror the eight package names, prices and eligibility from the service catalog. Use Starting from on service cards.
- Both ceramic entries carry At your home · Same day, with the scheduling distinction made clear.
- Plan Book Now on package entries and service pages, plus accessible Call and Text actions on mobile.
- Explain appointment requests accurately until the scheduling workflow is confirmed.

## Crawlability and performance

- Target canonical host https://spacardetailingllc.com/ and consistent trailing-slash URLs, subject to domain/hosting confirmation.
- Plan HTTP and www redirects to the canonical host; self-referencing canonicals on public indexable pages.
- Generate an XML sitemap of indexable 200-status URLs, referenced by robots.txt. Use the actual sitemap URL produced by the selected integration.
- Exclude held, incomplete and future city pages from deployment and sitemap. A Markdown planning brief does not require a noindex tag because it is outside the route tree.
- Use real optimized images, meaningful alt text, explicit dimensions, and lazy loading below the fold. Keep essential text crawlable and limit unnecessary client JavaScript.
- Source performance targets: LCP <= 2.5 seconds, INP <= 200 ms and CLS <= 0.1. Measure the implemented site; no performance claim is made for these briefs.

## Structured data and measurement

- Evaluate the source's proposed LocalBusiness/AutoRepair type against the actual detailing business and current official documentation before choosing the most accurate type.
- Plan Service and offer information only for real published services. Include breadcrumbs on appropriate nested pages.
- FAQ markup must match visible approved answers; validate current eligibility before implementing. The PDF's example is not a promise of FAQ rich results.
- Do not add self-serving review-star markup or fake AggregateRating. Display authentic reviews with appropriate attribution instead.
- Validate markup and public URLs after implementation. Review current Google guidance at that time rather than treating a static PDF as a platform policy authority.
- Plan Search Console, sitemap submission and GA4 events book_now_submit, call_click and sms_click after the actual workflows and privacy requirements are decided.
- A booking submit event should represent a successfully accepted request, not merely a button click.

## Release checks

- [ ] Complete original page copy and authentic assets for each launch URL.
- [ ] Resolve coverage, package eligibility, membership terms and operational claims.
- [ ] Verify phone, GBP details, pricing, hours and booking destinations.
- [ ] Verify metadata, canonical tags, internal links, sitemap and status codes.
- [ ] Verify form behavior, keyboard accessibility, Call/Text actions and mobile layout.
- [ ] Measure performance and validate applicable structured data.

Current scope stops at the page briefs. None of these checks is marked complete by this documentation.
