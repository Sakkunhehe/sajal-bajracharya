# Audit

Date: 2026-12-08  
Scope: Full codebase audit (Next.js App Router portfolio) + production/build checks run locally in this workspace.

## Baseline (confirmed)

- Stack: Next.js 16.3.5 (App Router), React 19.3.0, TypeScript (strict), Tailwind CSS v4, GSAP.
- Routes: `/`, `/work`, `/work/[slug]` (2 case studies), `/guides`, `/guides/[slug]` (6 guides), `/design`, `/cv`, `/robots.txt`, `/sitemap.xml`, OG/icon assets.
- Deployment config: `vercel.json` present (`framework: nextjs`). No DNS/deployment changes made.
- Canonical/host strategy (code): `https://www.sajalbajracharya.com.np` in `lib/site.ts`; metadata canonical uses absolute URLs.
- SEO assets present: `app/robots.ts`, `app/sitemap.ts`, metadata in layout/pages, JSON-LD (Person/WebSite/ProfilePage/Article/Breadcrumb/CollectionPage).
- Build check (before/after fixes in this session): `npm run typecheck`, `npm run lint`, `npm run build` passed.

## Findings (severity / affected / recommendation)

### High

1. **Email links used Gmail compose URL instead of standard `mailto:`** (fixed)
   - Severity: High (usability/accessibility/contact reliability)
   - Affected: `lib/site.ts`, `components/portfolio/Portfolio.tsx`, `components/site/PageShell.tsx`, `components/site/CtaBand.tsx`, `app/design/page.tsx`, `app/cv/page.tsx`
   - Issue: Contact links opened Gmail web compose (`https://mail.google.com/mail/?view=cm...`) with Gmail-specific aria labels / new-tab behavior.
   - Fix: Replaced with `mailto:bajracharyasajal@gmail.com` and removed Gmail-specific labels/target behavior.

2. **Cross-page hash navigation to homepage contact could fail to land on section** (fixed locally)
   - Severity: High (conversion/contact)
   - Affected: `components/portfolio/Portfolio.tsx` (homepage intro/loader flow)
   - Issue: Links like `/work` -> `/#contact` can land at top because intro loader/animation affects initial scroll position.
   - Fix: Added hash scroll handling after intro skip/completion.

### Medium

3. **WhatsApp contact option missing** (fixed)
   - Severity: Medium (contact conversion)
   - Affected: homepage contact, CTA band, CV page
   - Fix: Added WhatsApp link (`https://wa.me/9779808115031`, `+977 9808115031`) in contact UI and CV.

4. **README route/docs outdated after Guides addition** (fixed)
   - Severity: Medium (maintainability)
   - Affected: `README.md`
   - Fix: Added `/guides` and `/guides/[slug]` to route table.

5. **Spacing/padding felt heavy across pages** (partially improved)
   - Severity: Medium (UI/UX)
   - Affected: `app/globals.css`
   - Fix: Conservative global spacing/rhythm adjustments for hero/sections/cards/prose/CTA/mobile.
   - Remaining: Needs visual confirmation from owner on specific sections/screens.

6. **CV PDF may be out of sync with HTML CV content** (not changed)
   - Severity: Medium (consistency)
   - Affected: `public/cv/sajal-bajracharya-cv.pdf`, `/cv`
   - Issue: HTML CV now includes WhatsApp; PDF was not regenerated (PDF left untouched per constraints).
   - Recommendation: Regenerate PDF from `/cv` print view and replace existing PDF (preserve URL).

### Low / Opportunities

7. **Homepage meta title suggested by prompt would inflate role** (not applied as suggested)
   - Severity: Low (SEO/accuracy)
   - Affected: `lib/site.ts`
   - Note: Prompt suggested "SEO Executive in Nepal"; actual role is Junior SEO Executive. Kept accurate title: `Sajal Bajracharya | Junior SEO Executive in Nepal`.

8. **Homepage structure gaps vs master prompt** (partially addressed)
   - Severity: Low/Medium (content strategy)
   - Missing/limited: dedicated "Professional highlights" metrics-free block, "Featured SEO guides" section on homepage, some case-study template fields (measured results/supporting evidence) only where real data exists.
   - Recommendation: Add sections only with verified content.

9. **Analytics event tracking not configured** (documented only)
   - Severity: Low (measurement)
   - Affected: none (no analytics installed)
   - Issue: No GA/GTM code found. No IDs should be invented.
   - Recommendation: Add env-based analytics and event helper when real GA4 ID is available.

10. **Design gallery has no public project media** (intentional)
    - Severity: Low
    - Affected: `/design`
    - Note: Page correctly avoids fake projects and offers samples on request.

## Accessibility / SEO / Performance notes (confirmed)

- `lang="en"` present; skip link present; semantic landmarks used on most pages.
- Favicon/icon assets and metadata are present; Google search-result favicon display depends on Google crawl/selection (not guaranteed).
- Sitemap includes static pages, case studies, and all 6 guide pages.
- Robots allows crawling and references sitemap.
- No fake metrics/results/testimonials/certifications were added.
- Lighthouse/Core Web Vitals field scores were **not measured** in this environment (no reliable browser Lighthouse run captured here). Do not treat as passing/failing scores.
