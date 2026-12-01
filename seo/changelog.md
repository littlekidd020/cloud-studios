# SEO / GEO changelog

## 2026-12-01 · branch `seo-geo-prerender` (not yet live)

Baseline: `seo/data/audit-live-2026-12-01.md` (live site, before these changes).

| Change | Where | Why |
|---|---|---|
| Every route is prerendered to static HTML at build time and hydrated in the browser | `src/entry-server.jsx`, `src/main.jsx`, `scripts/prepare-static-routes.mjs`, `package.json` | Live pages shipped an empty `<div id="root">`; AI crawlers do not run JavaScript |
| FAQ page crash fixed (`faqs` was never imported) | `src/App.jsx` | `/faq` rendered nothing in production |
| `robots.txt`, `sitemap.xml`, `llms.txt` and a noindex `404.html` generated from `src/site.js` | `scripts/prepare-static-routes.mjs` | All four returned 404 on the live site |
| `www` → bare domain and trailing-slash → slash-free 301s; slash-free URLs served directly | `public/.htaccess` | Canonicals pointed at URLs that 301-redirected; `www` served a duplicate site |
| Schema: WebPage, BreadcrumbList, Service offers (NZD, ex GST), FAQPage on service pages, MeetingRoom, map and contact point | `src/site.js` | Describe prices, capacity and location in machine-readable form; all values already visible on the pages |
| `og:image`, `twitter:image`, `og:locale` per route | `index.html`, `src/App.jsx`, build script | Link previews had no image |
| Service intros rewritten answer-first with the brand named; service FAQ questions are headings; three price questions added to the FAQ | `src/site.js`, `src/App.jsx`, `src/styles.css` | Passages an answer engine can lift and attribute |

Not changed: page titles, H1s, photography, layout, prices, policies.

Judge results no earlier than 2027-02-01 (two months after go-live).

## 2026-12-02 — measurement baseline (no site change)
- AI visibility: 12 frozen prompts (`seo/geo/prompts.csv` v1), Google AI Mode baseline n=1 logged in `seo/geo/ledger.csv`; report `seo/geo/report-2026-12-02.md`.
- Keyword strategy `seo/keywords.md`, off-site tracker `seo/offsite.md`, wrong-claims tracker `seo/geo/wrong-claims.md`, first weekly review `seo/reviews/2026-12-02.md`.
