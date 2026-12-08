# SEO Report

## Scope
Technical/content SEO checks and changes made in this workspace (Next.js App Router). No search ranking/indexing guarantees.

## Confirmed SEO foundation

- Canonical host (configured): `https://www.sajalbajracharya.com.np` (`lib/site.ts`).
- Metadata: global defaults in `app/layout.tsx`; per-page metadata via `buildMetadata` / page metadata.
- Canonical URLs: set per page (`alternates.canonical` / `buildMetadata`).
- Robots: `app/robots.ts` allows crawling and references sitemap.
- Sitemap: `app/sitemap.ts` includes `/`, `/work`, `/guides`, `/design`, `/cv`, case study pages, and all 6 guide pages.
- Structured data (JSON-LD): Person + WebSite (layout), ProfilePage (home/CV), CollectionPage (work/design/guides), Article (case studies/guides), BreadcrumbList (detail/list pages where used).
- Language: `<html lang="en">`.
- Accessibility/UX basics: skip link, focus-visible styles, semantic sections/headings, mobile-responsive layout.

## Changes made in this session

- Added 6 guide article pages under `/guides/<slug>` with unique titles, meta descriptions, canonicals, OG metadata, breadcrumbs, and JSON-LD.
- Added Guides listing page with internal links to all 6 guides.
- Added all guide URLs to sitemap.
- Replaced Gmail compose contact links with standard `mailto:` links.
- Added WhatsApp contact link (`wa.me`) with real number.
- Updated homepage/site title+description to accurate Junior SEO Executive branding.

## Indexing notes (factual)

- Google/Bing indexing and favicon display depend on crawl/selection and can take time.
- Search Console verification token support exists via env vars (`GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`).
- Do not claim rankings, traffic, CTR, impressions growth, or indexing outcomes without Search Console/analytics evidence.

## Remaining SEO TODOs (owner/input dependent)

- Regenerate CV PDF so PDF matches updated HTML CV contact details.
- Add real GA4/Search Console properties (if desired) via env vars; do not hardcode IDs.
- Add genuine project/gallery assets for `/design` before publishing project cards.
- Consider adding "Featured guides" on homepage and richer case-study evidence sections only when real materials exist.
- Validate live deployed metadata/schema with Rich Results Test / URL Inspection after deployment.
