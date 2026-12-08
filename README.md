# Sajal Bajracharya Portfolio

SEO-focused portfolio for Sajal Bajracharya, a Junior SEO Executive in Kathmandu, Nepal, with graphic design as a secondary discipline. Built with the Next.js App Router, TypeScript, Tailwind CSS, and GSAP.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage: profile, SEO experience, selected work, skills, education, contact |
| `/work` | SEO projects and process case studies |
| `/work/[slug]` | Individual case studies |
| `/guides` | SEO/design guides listing |
| `/guides/[slug]` | Individual guide articles |
| `/tools` | Browser-based SEO tools |
| `/design` | Graphic design portfolio and design approach |
| `/cv` | CV preview, print view, and PDF download |

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Production

```bash
npm run build
npm run start
```

Production canonical host: `https://www.sajalbajracharya.com.np`. The apex domain redirects to `www`.

## SEO

- Metadata, canonical URLs, Open Graph, and Twitter cards are generated per route.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`.
- Person, WebSite, ProfilePage, CollectionPage, Article, and BreadcrumbList JSON-LD are emitted where relevant.
- The Open Graph image is generated at `/opengraph-image`.
- Optional search-engine verification values can be provided at build time:
  - `GOOGLE_SITE_VERIFICATION` (or the legacy `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`)
  - `BING_SITE_VERIFICATION` (or the legacy `NEXT_PUBLIC_BING_SITE_VERIFICATION`)

## Getting indexed on Google

The site is already crawlable, but Google only indexes it after it has been
verified and submitted in Google Search Console. The domain's DNS is hosted on
Vercel, so the **Domain property + DNS TXT** method is the most reliable and does
not require a redeploy.

### 1. Verify the domain (recommended: DNS)

1. Open <https://search.google.com/search-console> and choose **Add property**.
2. Select **Domain** and enter `sajalbajracharya.com.np` (no `https://`, no `www`).
3. Copy the TXT value, which looks like
   `google-site-verification=xxxxxxxxxxxxxxxx`.
4. In Vercel, open **Project → Settings → Domains → sajalbajracharya.com.np →
   DNS Records** (or **Account/Team → Domains → DNS Records**) and add:
   - Type: `TXT`
   - Name: `@`
   - Value: the full `google-site-verification=...` string
5. Return to Search Console and click **Verify**. DNS changes usually apply
   within a minute, but can take longer.

### 2. Verify with an HTML tag instead (alternative)

If you prefer the URL-prefix property:

1. In Search Console, add a **URL prefix** property for
   `https://www.sajalbajracharya.com.np/`.
2. Choose **HTML tag** and copy only the token inside `content="..."`.
3. In Vercel, add an environment variable for Production:
   `GOOGLE_SITE_VERIFICATION=<token>` (see `.env.example`).
4. Redeploy, then click **Verify** in Search Console.
5. Confirm the deployed page contains
   `<meta name="google-site-verification" content="...">`.

### 3. Submit the sitemap and request indexing

1. In Search Console, open **Sitemaps** and submit
   `https://www.sajalbajracharya.com.np/sitemap.xml`.
2. Open **URL Inspection**, paste
   `https://www.sajalbajracharya.com.np/`, and choose **Request indexing**.
3. Repeat for `/work`, `/design`, `/cv` and each case study URL.
4. Check **Pages** (indexing) and **Sitemaps** after a few days. Indexing
   typically takes days to a few weeks for a new site.

### 4. Help Google recognise the person (profile panel)

Google does not offer a way to directly create or claim a personal profile
panel. It appears automatically when Google is confident about the entity. The
foundation is in place (`Person` + `ProfilePage` structured data), but you still
need consistent external signals:

- Use the same name, photo, job title and location on LinkedIn and this site.
- Add every profile you own (GitHub, Instagram, Facebook, X, etc.) to
  `PROFILE_URLS` in `lib/site.ts`, and add the portfolio URL to those profiles.
- Ask your employer and college to mention/link to the site.
- Publish and share the case studies so other sites can link to them.
- Keep the LinkedIn profile complete; Google often uses it as a corroborating
  source for name, role and photo.

Search Console is the non-negotiable first step. Without it, none of the
structured data or on-page work can be reliably picked up.

## CV PDF

The downloadable CV lives at `public/cv/sajal-bajracharya-cv.pdf`. It is generated from `/cv` using the print stylesheet. To regenerate it locally, run the production server and print the page to PDF with a headless browser, or open `/cv` and use **Print / save as PDF**.
