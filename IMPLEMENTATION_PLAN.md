# Implementation Plan

## Goal
Improve the existing Next.js portfolio (SEO, UX, accessibility, responsiveness, content structure) without fabricating achievements, changing stack/domain, or rewriting unrelated pages.

## Phase 1 — Baseline audit (completed)
- Inspected stack/routes/components/content/metadata/schema/robots/sitemap.
- Ran `npm run typecheck`, `npm run lint`, `npm run build`.
- Recorded findings in `AUDIT.md`.

## Phase 2 — Critical fixes (completed / safe)
- Replace Gmail compose email links with standard `mailto:` links.
- Fix cross-page `/#contact` hash landing issue caused by homepage intro loader.
- Add WhatsApp contact option with real provided number.
- Update README route table for Guides.

## Phase 3 — UI polish (completed, conservative)
- Reduce/tighten global spacing rhythm (hero, sections, cards, prose, CTA, mobile) while preserving existing visual direction.

## Phase 4 — Content/SEO structure (partially completed)
- Added `/guides` listing and 6 guide detail pages with metadata/canonical/OG/JSON-LD/breadcrumbs/internal links/sitemap entries.
- Kept content factual (no fabricated metrics/results/experience).
- Remaining (needs owner input / careful follow-up): homepage “Professional highlights” and “Featured guides” sections, richer case-study evidence fields only where real assets exist, guide TOC/byline enhancements if desired.

## Phase 5 — Validation (completed for code changes made)
- `npm run typecheck` passed.
- `npm run lint` passed.
- `npm run build` passed.
- Local production smoke test passed for `/guides`, all 6 guide slugs, and sitemap entries.

## Phase 6 — Docs/handoff (completed)
- Added audit/plan/changelog/SEO/performance/deployment/content TODO reports.

## Constraints respected
- No fabricated metrics/rankings/client results/certifications.
- No URL/domain/deployment-config changes.
- No CV PDF overwrite.
- Existing design direction preserved; changes targeted.
