# Deployment Checklist

## Before deploy
- [ ] Review `git status` and confirm only intended files are included.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Smoke test key routes locally: `/`, `/work`, `/guides`, all guide slugs, `/design`, `/cv`, `/sitemap.xml`, `/robots.txt`.
- [ ] Confirm contact links: mailto opens email client, WhatsApp opens `wa.me` chat, LinkedIn opens profile.
- [ ] Confirm no secrets/IDs were added.

## Deploy
- [ ] Commit intended changes.
- [ ] Push to deployment branch (Vercel deploy flow).
- [ ] Do not claim indexing/ranking/favicon changes until verified live.

## After deploy (verify live)
- [ ] `https://www.sajalbajracharya.com.np/` loads.
- [ ] `/#contact` works from nav and from `/work` "Discuss an opportunity" link.
- [ ] `/guides` lists all 6 guides.
- [ ] All 6 guide URLs return 200.
- [ ] `/sitemap.xml` includes all guide URLs.
- [ ] `/robots.txt` references sitemap.
- [ ] Canonical/OG/title/description present on new guide pages.
- [ ] Request indexing/recrawl in Google Search Console for changed/new URLs.

## Follow-up
- [ ] Regenerate and replace `public/cv/sajal-bajracharya-cv.pdf` to match updated CV contact info (manual/approved).
- [ ] If adding analytics, use env vars and verify no duplicate pageviews/events.
