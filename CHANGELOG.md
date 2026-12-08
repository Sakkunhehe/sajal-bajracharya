# Changelog (workspace)

## 2026-12-08

### Added
- `/guides` listing page and 6 guide detail routes:
  - `/guides/keyword-research-search-intent`
  - `/guides/on-page-seo-content-optimization`
  - `/guides/technical-seo-audit`
  - `/guides/google-search-console-guide`
  - `/guides/local-seo-link-building`
  - `/guides/visual-communication-graphic-design`
- `/tools` page with working browser-based SEO tools (meta/snippet checker, slug generator, CTR calculator, technical SEO checklist, JSON-LD generator, robots.txt generator).
- `lib/guides.ts` data source for guide content/metadata.
- `guideArticleSchema` in `lib/structured-data.ts`.
- WhatsApp contact constants in `lib/site.ts` (`WHATSAPP_NUMBER`, `WHATSAPP_URL`).
- Audit/implementation/report docs: `AUDIT.md`, `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `SEO_REPORT.md`, `PERFORMANCE_REPORT.md`, `DEPLOYMENT_CHECKLIST.md`, `CONTENT_TODO.md`, `SEO_RANKING_PLAN.md`.

### Changed
- Replaced Gmail compose email links with standard `mailto:` (`lib/site.ts`) and updated email link labels/attributes in Portfolio/PageShell/CtaBand/Design/CV.
- Added WhatsApp CTA/details in homepage contact, CTA band, and CV.
- Fixed cross-page hash navigation to homepage anchors by scrolling to hash after intro skip/completion (`components/portfolio/Portfolio.tsx`).
- Updated sitemap to include all guide pages (`app/sitemap.ts`).
- Updated site metadata title/description to accurate Nepal-focused branding (`lib/site.ts`).
- Updated guides nav label/route integration (header/footer/shell/home nav) and README routes.
- Conservative global spacing/padding rhythm adjustments (`app/globals.css`).
- Updated homepage hero CTA labels slightly (`Explore my SEO work`, `Download CV`).

### Not changed (intentional)
- No domain/deployment config changes.
- No CV PDF replacement.
- No fake metrics, rankings, testimonials, certifications, or fabricated client results.
- No unrelated page rewrites.
