# SEO Ranking Plan

**Website:** https://www.sajalbajracharya.com.np/  
**Owner:** Sajal Bajracharya (Junior SEO Executive, Kathmandu, Nepal)  
**Date:** 2026-12-08  
**Note:** This is an implementation/monitoring plan. No #1 ranking is guaranteed.

## 1. Initial technical findings (confirmed)

- Stack: Next.js App Router (static/SSG capable), TypeScript, custom domain configured in code (`https://www.sajalbajracharya.com.np`).
- Crawl/index basics present: `robots.txt`, `sitemap.xml`, canonical URLs, metadata, OG tags, `lang="en"`, JSON-LD.
- Routes present: `/`, `/work`, `/work/*`, `/guides`, `/guides/*`, `/design`, `/cv`, `/tools` (added in workspace).
- Issues fixed in workspace: Gmail-compose email links replaced with `mailto:`; cross-page `/#contact` hash scroll issue fixed; WhatsApp contact added; sitemap updated for guides/tools.
- Not measured in this environment: Lighthouse/CWV field data, Search Console impressions/clicks/positions, backlink profile.

## 2. Changes implemented (workspace)

- Standardized contact links (`mailto:` + WhatsApp).
- Added Guides section (6 articles) with unique metadata/canonicals/schema/internal links.
- Added `/tools` page with working browser-based SEO tools (meta/snippet checker, slug generator, CTR calculator, technical SEO checklist, JSON-LD generator, robots.txt generator).
- Tightened spacing rhythm and fixed homepage hash navigation behavior.
- Added/updated docs: `AUDIT.md`, `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `SEO_REPORT.md`, `PERFORMANCE_REPORT.md`, `DEPLOYMENT_CHECKLIST.md`, `CONTENT_TODO.md`.

## 3. Keyword mapping (unique primary intent per page)

| Page | Primary keyword / intent | Secondary/supporting |
|---|---|---|
| `/` | Junior SEO Executive in Nepal / Sajal Bajracharya | SEO Executive in Nepal, Kathmandu, Nepal, SEO portfolio |
| `/work` | SEO portfolio Nepal / SEO case studies | Junior SEO Executive portfolio, on-page SEO, technical SEO |
| `/work/on-page-seo-content-optimization` | on-page SEO case study / content optimization process | keyword research, internal linking, meta titles |
| `/work/local-seo-citations-backlinks` | local SEO case study Nepal | citations, NAP consistency, backlink research |
| `/cv` | Sajal Bajracharya CV | Junior SEO Executive CV Nepal, SEO skills/experience |
| `/guides` | practical SEO guides | SEO guides Nepal, technical SEO/on-page SEO guides |
| `/guides/keyword-research-search-intent` | keyword research and search intent guide | how to do keyword research |
| `/guides/on-page-seo-content-optimization` | on-page SEO guide | content optimization checklist |
| `/guides/technical-seo-audit` | technical SEO audit guide | crawl/index/site speed checklist |
| `/guides/google-search-console-guide` | Google Search Console guide | GSC performance/indexing |
| `/guides/local-seo-link-building` | local SEO and link building guide | local citations, NAP, ethical backlinks |
| `/guides/visual-communication-graphic-design` | visual communication for digital content | design for SEO/content clarity |
| `/tools` | free SEO tools | meta title checker, SERP preview, CTR calculator, robots.txt generator |
| `/design` | graphic design portfolio Nepal | social media graphics, e-commerce design |

**Cannibalization rule:** Do not create separate near-duplicate pages for “Nepal”, “Kathmandu”, “Lalitpur” with the same intent. Use local context naturally inside relevant pages.

## 4. Content cluster strategy

### Cluster A — Personal brand / SEO career (Nepal)
- Hub: `/` + `/cv` + `/work`
- Support articles (publish only when original/verified): “How to Become a Junior SEO Executive in Nepal”, “What Does a Junior SEO Executive Do in Nepal?”, “Journey from SEO Intern to Junior SEO Executive”, “Essential SEO Skills for Professionals in Nepal”, “How to Build an SEO Portfolio in Nepal”.

### Cluster B — Technical/on-page SEO
- Hub: `/guides/technical-seo-audit`, `/guides/on-page-seo-content-optimization`, `/guides/google-search-console-guide`
- Support: technical SEO case study (real data only), SEO tools page, Search Console how-tos.

### Cluster C — Local/e-commerce SEO
- Hub: `/guides/local-seo-link-building`, `/work/local-seo-citations-backlinks`
- Support (verified only): local SEO for businesses in Nepal, e-commerce SEO in Nepal.

### Cluster D — Content/search intent
- Hub: `/guides/keyword-research-search-intent`
- Support: keyword mapping template, content brief template.

## 5. Internal linking strategy

- Homepage -> `/work`, `/guides`, `/tools`, `/cv`, `/#contact`.
- Every case study -> related guides + `/work` + contact/CV.
- Every guide -> related guides + relevant case study/work page + `/tools` where useful.
- `/tools` -> relevant guides (`technical SEO audit`, `on-page SEO`) and `/work`.
- `/cv` -> homepage/contact/work/LinkedIn.
- Use descriptive anchors (e.g., “technical SEO audit guide”, “SEO case studies”), avoid repetitive exact-match anchors.

## 6. Backlink / authority recommendations (ethical, manual)

- Add portfolio URL to LinkedIn, GitHub, and other real profiles (same name/photo/title/location).
- Get mentioned/linked by employer/college/community profiles where legitimate.
- Publish useful original guides/case studies and share on LinkedIn.
- Use relevant local/business citations only where accurate (NAP consistent).
- Avoid paid link schemes, spam directories, private blog networks, and fake profiles.

## 7. 90-day action plan

### Days 1–7 (technical/indexing)
- Deploy approved changes.
- Verify Google Search Console (Domain property DNS TXT preferred).
- Submit sitemap: `https://www.sajalbajracharya.com.np/sitemap.xml`.
- Request indexing for `/`, `/work`, `/guides`, `/tools`, `/cv`, `/design`, and new guide URLs.
- Check canonical/HTTPS/www redirect behavior on live host.

### Days 8–30 (content/entity)
- Add “Featured guides” and a factual “Professional highlights” block on homepage (no fake numbers).
- Add author byline block to guides (name, role, location, LinkedIn/portfolio link).
- Publish 1–2 original, experience-based articles only with real examples/screenshots.
- Regenerate CV PDF to match HTML CV.

### Days 31–60 (evidence/tools)
- Improve case studies with real anonymized evidence/screenshots where permitted.
- Add downloadable resources only when complete (SEO audit checklist, keyword map sheet, report template).
- Track tool usage/CTA clicks via GA4 events (after real GA4 ID is configured).

### Days 61–90 (measure/refine)
- Review Search Console queries/pages: improve titles/meta for low-CTR pages, expand pages with clear intent mismatch.
- Refresh 1–2 guides based on actual query data.
- Build/earn a few relevant legitimate mentions/links.

## 8. Search Console monitoring instructions

- **Performance report:** monitor queries/pages for clicks, impressions, CTR, average position (by Nepal + date comparisons).
- **URL Inspection:** inspect changed/new URLs after deploy; request indexing for important pages.
- **Pages/Indexing:** fix only real issues (noindex, canonical mismatch, 404/redirect, blocked crawl).
- **Sitemaps:** confirm sitemap processed and discovered URLs are expected.
- **Enhancements/Core Web Vitals:** review after enough field data exists (do not assume lab = field).
- **Look for:** queries containing “Sajal Bajracharya”, “Junior SEO Executive Nepal/Kathmandu”, guide topics; improve matching pages.

## 9. Remaining manual tasks

- Deploy workspace changes.
- Regenerate CV PDF.
- Confirm WhatsApp/availability details.
- Add real GA4 ID via env var and wire events (no fake IDs).
- Provide real design/work evidence assets.
- Validate live structured data with Rich Results Test / Schema validator.
- Run Lighthouse/PageSpeed Insights on live URLs and record actual scores.
