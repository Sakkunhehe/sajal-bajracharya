# Performance Report

## Environment / method
- Local production build tested in workspace (Windows, Next.js 16.3.5 Turbopack).
- Commands run: `npm run typecheck`, `npm run lint`, `npm run build`.
- Local smoke checks: started `next start` and fetched key routes (`/guides`, all 6 guide slugs, `/sitemap.xml`) with HTTP 200 responses.

## Measured results (actual)

- TypeScript: pass (`tsc --noEmit`).
- ESLint: pass (`eslint .`).
- Production build: pass (`next build`).
- Route generation: static/SSG routes generated including all 6 guide detail pages and 2 case study pages.
- Sitemap smoke check: live/local sitemap response included all 6 guide URLs.

## Not measured (not claimed)

- Lighthouse scores (Performance/Accessibility/Best Practices/SEO) were **not captured** in this environment.
- Core Web Vitals field data (LCP/INP/CLS from real users) was **not measured**.
- No performance score/ranking/traffic claims are made.

## Performance-related changes made

- Reduced/tightened global spacing CSS (smaller layout rhythm) without adding dependencies or heavy visual effects.
- Kept existing image usage (Next/Image) and avoided adding new third-party scripts.
- Added no new runtime dependencies.

## Recommended next measurements (after deploy)

- Run Lighthouse (mobile + desktop) for `/`, `/work`, `/guides`, one guide detail, `/design`, `/cv`.
- Run PageSpeed Insights on live URLs.
- Check Search Console Core Web Vitals / Page indexing after recrawl.
- Validate no layout shift/regressions on 320/375/390/430/768/1024/1440/1920.
