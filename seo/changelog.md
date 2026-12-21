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

## 2026-12-02 — new /pricing page (local, not deployed)
- New route `/pricing`: one price table (offices, desks, meeting room, virtual office) built from the existing published figures in `src/site.js`, answer-first summary, price FAQs, OfferCatalog JSON-LD (NZD, GST excluded). Added to sitemap, llms.txt, footer and menu (utility list).
- Why: AI Mode quotes competitors' price tables for desk and meeting-room questions (p03–p05) and omits Cloud Studios. New URL, so no page under the 60-day WAIT is changed.
- Expected to move: p03, p04, p05. Verdict due ~2027-01-15.
- 2026-12-02: /pricing live (828f7f6). Google Search Console: indexing requested (was "URL is unknown to Google"). Brave submit-url: Success.

## 2026-12-02 — owner-confirmed facts added (local, awaiting deploy)
- Jay confirmed: open 8:00 am – 2:00 am daily; showers, lockers, printing, AC; free street parking nearby; half day up to 4 h, full day up to 8 h. Virtual-office price stays private. GPTBot allowed in hPanel.
- Site: FAQ gains "What are the opening hours?" and "What facilities are available?"; parking answer adds free street parking; meeting-room half/full-day lengths on /meeting-rooms, /pricing, /faq and llms.txt. Hours kept out of structured data (new test).
- Factual correction, allowed during the 60-day WAIT. Ledger: AI Mode claims re-scored as correct (described correctly 6/6).

## 2026-12-02 · parking wording made consistent (local, not yet live)

Factual correction backed by the owner's confirmation (Jay, 2026-12-02): free street parking nearby; on-site parking by arrangement, subject to availability.

| Change | Where | Why |
|---|---|---|
| Home intro and proof row: "on-site parking" → "free street parking nearby" / "Free street parking" | `src/App.jsx` | Home stated on-site parking without conditions, contradicting the FAQ |
| Location hero, facts and home Location section: free street parking nearby + on-site by arrangement | `src/App.jsx` | Location page never mentioned street parking |
| `/office-suites` and `/location` meta descriptions aligned | `src/site.js` | Same contradiction in search snippets and llms.txt |

Expected to affect: p01 (quiet coworking near Newmarket/Epsom with parking). Re-test on the 2026-12-09 AI Mode run.

## 2026-12-03 · DataForSEO on-page crawl + charset header (local, not yet live)

Crawl: DataForSEO On-Page via treg, 20 URLs, task `12022316-2171-0216-0000-b88b77186bc9`, cost $0.036. Score 98.6; 0 broken
links/resources, 0 duplicate titles/descriptions/content, 0 non-indexable pages; `?interest=` form URLs canonicalise to
their base page.

| Change | Where | Why |
|---|---|---|
| `AddDefaultCharset UTF-8` and `AddCharset UTF-8 .html .txt .xml` | `public/.htaccess` | Header sent `content-type: text/html` with no charset while pages declare `<meta charset="UTF-8">` |

Not changed: `http://www` → `https://www` → `https://` is two hops, but the first hop is Hostinger's forced HTTPS, which
runs before `.htaccess`; the `.htaccess` www rule already goes straight to the final URL.

## 2026-12-04 · Checks (no site change)

- Search Console URL Inspection, `https://cloudstudios.co.nz/`: last crawl 4 Dec 2026 03:19 as Googlebot smartphone,
  crawl allowed, page fetch successful, indexed. Live test 08:35 "URL is available to Google". Hostinger's 403 to
  spoofed Googlebot user agents doesn't affect real Googlebot.
- Search Console query × page exports pulled via treg (free) → `seo/data/gsc-query-page-*.csv`; `gsc.py blocker` run.
- Live NZ SERPs for three coworking searches ($0.012) → `seo/data/serp-nz-desktop-2026-12-04/`: map pack + AI Overview
  built only from it; Cloud Studios absent from central-Auckland results. Led to `seo/gbp-checklist.md`.
- treg has no Google Business Profile connection; requested in the treg catalog 2026-12-04.
- Brave Search index (`site:cloudstudios.co.nz`, search.brave.com, 2026-12-04): 8 live pages found (/, /office-suites,
  /dedicated-desks, /meeting-rooms, /virtual-office-auckland, /contact, /community, /book-a-tour) plus the old /ai URL
  (now 404). Not found: /pricing, /location, /faq, /experiences. Several snippets are from older page versions
  ("AI-friendly flexible workspace", "Dedicated Desks & Budget Office Space", "On-site car park available").
  `src/site.js` still says "Flexible terms and on-site car park" on /office-suites (site wording elsewhere: on-site
  parking by arrangement).

## 2026-12-04 · Office-suites parking wording (live)

| Change | Where | Why |
|---|---|---|
| "Flexible terms and on-site car park" → "Flexible terms; on-site parking by arrangement" | `src/site.js` (/office-suites facts) | Missed in the 2026-12-02 parking clean-up; matches the owner-confirmed wording. Factual correction, allowed during the 60-day wait |

## 2026-12-04 · Brave Search URL submissions

Submitted at search.brave.com/submit-url, each answered "Success": /pricing, /faq, /location, /experiences (missing
from Brave's index) and /office-suites (to refresh the parking wording). Re-check `site:cloudstudios.co.nz` on Brave
around 2026-12-18; compare Claude answers before and after if a Claude run is done.

## 2026-12-04 · virtual office price published (local, awaiting deploy)

Owner decision (Jay, 2026-12-04): the virtual office is $108 + GST a month. It replaces the 2026-12-02 decision to keep the price private. Jay removed the 10% Office Hub discount (the ~$98 AI answers quoted), so the site and Office Hub show the same figure.

| Change | Where | Why |
|---|---|---|
| Virtual office price "Enquire for current options" → "$108 + GST / month" on the service card, /virtual-office-auckland, /pricing and llms.txt | `src/site.js`, `src/App.jsx` | One price everywhere; p06 competitors all publish prices |
| "How much is a virtual office?" added to the virtual office page FAQ and /faq | `src/site.js` | Answer-first passage for price questions |
| Virtual office Service `offers` (108 NZD / month, GST excluded) and /pricing OfferCatalog entry | `src/site.js` | Price is now visible on the page |
| Meta descriptions for /virtual-office-auckland and /pricing name the price | `src/site.js` | Snippet shows the price |

Factual correction, allowed during the 60-day WAIT.

## 2026-12-05 · measurement only (no site change)

- `seo/geo/prompts.csv`: added a `capability` column to the 9 unbranded prompts (wording unchanged, so no new
  version). `ledger.py lint` passes. First gap list: "training room hire" never named us (p04).
- Manual Knowledge Graph check: Cloud Studios is one entity, `kg:/g/11yvkvfdnp`, category coworking space. Details and
  the `sameAs` gap in `seo/entity.md`.


## 2026-12-05 · entity links (local, awaiting push)

| Change | Where | Why |
|---|---|---|
| LocalBusiness `sameAs`: Google Maps listing, Instagram, Facebook, LinkedIn (profile URLs taken from the Business Profile's own "Profiles" links) | `src/site.js` | Ties the website to the Knowledge Graph entity `kg:/g/11yvkvfdnp` |
| Map link (`hasMap`, "Open in Google Maps", "Get directions", llms.txt) → `https://www.google.com/maps?cid=14328732366073356675` | `src/site.js` | Same listing; drops the old "Cloud Studios 雲間" slug from the URL |

Structured-data change only; no visible copy changed.

## 2026-12-05 — Quick answers on /pricing and in llms.txt (local, not deployed)
- New "Quick answers" block on `/pricing` (above the price table) and a matching "## Quick answers" section in `llms.txt`: every published price, what is and isn't on the price list (no hot desks or day passes listed), parking, hours and facilities, address. Built from `quickAnswers` in `src/site.js`; a test checks every dollar figure matches the published prices and that hours stay out of structured data.
- Why: in the 5 December rival teardown, Cloud Studios appeared in 3 of 30 AI price answers; Thinkspace's `/pricing` was cited 26 times and its llms.txt carries the same kind of block.
- /pricing went live 2026-12-02, so this is inside the 60-day window: changed at the user's explicit request (2026-12-05). Only additive; title, H1, table and existing copy unchanged.
- Expected to move: price prompts (p03–p05, n-series price questions). Verdict no earlier than ~2027-01-05.

## 2026-12-05 — off-site drafts (no site change)
- `seo/outreach/2026-12-listings.md`: wisemove guide pitch with a ready-made entry, and listing copy for 12 directories/lists the rivals are on. Nothing sent or submitted; Jay does each. Tracked in `offsite.md`.

## 2026-12-05 — ChatGPT Business Hub sheet (no site change)
- `seo/chatgpt-business-hub.md` (+ `.zh-Hant.md`): eligibility check, profile details, product list and upkeep for Jay. Nothing claimed. Tracked in `offsite.md` with Bing Places.
- Seen while checking: a burst of spoofed crawler requests got 403 from the host; spaced requests as Googlebot, bingbot and OAI-SearchBot all return 200. Hosting rate limit, not a block. Jay to glance at crawl errors in GSC and Bing.

## 2026-12-05 — crawl check and indexing requests (no site change)
- Search Console (URL Inspection API, all 15 sitemap URLs): no 403s; every fetched page "Successful". /meeting-rooms, /dedicated-desks, /virtual-office-auckland, /book-a-tour were "Page with redirect" (last crawled 19–25 Nov, before the 1 Dec slash-free switch; Google still holds the old `/…/` canonical). /faq, /location, /privacy-policy "Discovered – not indexed"; /terms-of-service unknown.
- GSC "Request indexing" (via Chrome, user's request): /meeting-rooms, /dedicated-desks, /virtual-office-auckland, /location, /book-a-tour, /faq.
- Bing Site Explorer: Indexed 1 (/privacy-policy only), Error 0, Warning 4 (old 404s: /ai, /about-us, /booking, /meeting-room), Excluded 14. /meeting-rooms "Discovered but not crawled" since 8 Jan 2026; /pricing and /location not known to Bing.
- Bing URL Submission (10/day quota, used in full): /, /pricing, /office-suites, /meeting-rooms, /dedicated-desks, /virtual-office-auckland, /location, /book-a-tour, /faq, /contact.
- Recheck both around 2026-12-12. If Bing still hasn't crawled them, consider IndexNow (needs a key file and a build step).
- Spoofed Googlebot requests from our machine got intermittent 403 from Hostinger's CDN; real Googlebot fetches succeed (GSC). No action.

## 2026-12-06 — Google Analytics (deployed 46a5711)
- New GA4 account "Cloud Studios", property cloudstudios.co.nz (properties/567563599), web stream measurement ID G-V2TFXWZEHG. NZ time zone, NZD. All optional Google data sharing off; marketing emails declined. Terms accepted by the user.
- Tag in `index.html`, loaded only on the cloudstudios.co.nz hostname (local previews and Sites handoffs don't count). Enhanced measurement on (page views incl. client-side route changes, scrolls, outbound clicks).
- Existing intent events now also go to GA: phone_click, email_click, map_click, tour_cta, service_cta, form_start, form_submit_success/error, plus generate_lead on a successful tour or enquiry. Event name, page and button label only; form contents are never sent.
- Privacy policy: new "Website analytics" section; updated date 6 December 2026 (factual change, allowed inside the 60-day window).
- AI referrals: the default channel group already has an "AI Assistant" channel, assigned by Google's own classification. No custom group yet; revisit if AI sources show up under Referral.
- To do after deploy: star generate_lead and phone_click as key events once they appear (GA only lets you star events it has seen). Deployed 46a5711 and verified live (gtag loads, collect hit received). Event data retention raised from 2 to 14 months on 2026-12-06 (user data was already 14 months; reset on new activity stays on).

## 2026-12-06 — Google Business Profile: pacing, tracked link, review pace (docs only)
- Source: seogeo batch 15, new `references/local.md` (local SEO playbook checked against Google's representation guidelines).
- Primary category already shows "Coworking space" on Google Maps (seen 2026-12-06): marked done in the checklist.
- Checklist: one major profile edit at a time, about two weeks apart (additional categories and services about
  2026-12-20, then description, attributes and website link); prices only in the price field, never in service names;
  profile website field to carry `?utm_source=google&utm_medium=organic&utm_campaign=gbp` so GA can separate Maps
  visits (every other listing keeps the plain URL).
- Review pace baseline (Maps, newest first): The Workshop Ponsonby 161 total, 5 in about 30 days, 8 in about 3 months;
  Cloud Studios 35 total, 0 in 30 days, about 15 in 3 months (about 13 in one burst roughly 3 months ago), no owner
  replies for about 4 months. Target about 3 a month, steady. Recount 2027-01-05.
- New WhatsApp for Jay: `seo/jay-whatsapp-2026-12-06.md` (+ zh-Hant). Not sent.

## 2026-12-07 — Site name in Google results (check only, no change)
- Jay's screenshot: Google shows "cloudstudios.co.nz" above the result instead of "Cloud Studios" (favicon now shows).
- Live homepage already sends every site-name signal: WebSite JSON-LD name "Cloud Studios" + alternateName "Cloud Studios Epsom" (since ff22362, 2026-12-02), og:site_name, application-name, title starting "Cloud Studios", logo alt "Cloud Studios". Signals first live 2026-09-05 (2e65558).
- GSC URL inspection: homepage last crawled 2026-12-06 07:37 UTC, indexed, canonical correct, so Google has seen the alternateName. Site names update on Google's own schedule after a crawl; nothing more to change on the site.
- Recheck the result 2026-12-21. If it still shows the domain, review the homepage H1 ("Space to focus. Room to grow.", no brand name) after the 60-day freeze.

## 2026-12-07 — Verified Jay's "all done" (public views only)
- Google Business Profile (Maps, 2026-12-07): primary category Coworking space ✓. Not yet visible: website link still plain (no UTM; fine, it was scheduled for later), no business description, no services shown; 0 of the 16 reviews from the last ~4 months have owner replies (18 unreplied in total). Edits can take a few days to show after Google reviews them.
- GBP attributes list "Free parking lot", "Free multi-storey car park", "On-site parking" and "Paid street parking": contradicts the site ("free street parking nearby; on-site by arrangement") and is the likely source of the "free on-site parking" AI claim (wrong-claims.md).
- Bing Places: claimed and verified ✓ (category, description, hours, phone, website).
- LinkedIn: Specialties unchanged (no Coworking / Dedicated desks / Meeting room hire / Virtual office); pricing post still "$300" without "from"; the July post (P2 & O1 available, "from $300/week", "Parking available") still up.
- Not checkable from outside: Apple Business Connect, wisemove email, directory sign-ups, What Founders Want form.

## 2026-12-11 — Weekly checks, AI Mode re-run, Clarity (Clarity local, not deployed)
- Search Console, Generative AI report (new clicks/CTR columns): 2026-09-09 to 12-08, 5 clicks, 288 impressions, CTR 1.7%; home page 4 clicks / 236 impressions, /meeting-rooms 1 / 8. Five-band impression share not shown yet (rollout, or under 100 impressions per group). Baseline for the Google AI side.
- Crawl stats (90 days): 641 requests, avg response 456 ms, host OK; 64% 200, 20% 301, 9% 404, 7% 304. Purpose 98% refresh.
- Indexing: 12 of 15 sitemap URLs indexed; /privacy-policy and /terms-of-service "Discovered – not indexed", /workplace-policy "Crawled – not indexed" (legal pages, fine). /pricing last crawled 2026-12-01, before Quick answers went live (12-05): Google hasn't seen them yet.
- GA: phone_click marked as a key event (2 events since 12-06). generate_lead not received yet; star it when it appears. First AI Assistant session already recorded (12-06 to 12-11: 19 sessions, 10 direct, 8 organic, 1 AI Assistant).
- Google Business Profile: owner replies now on all recent reviews (posted ~12-08). Parking attributes unchanged; no description or services visible yet.
- Mentions sweep: `seo/outreach/2026-12-listing-fixes.md`. Office Hub shows virtual office $98 "was $109" (owner price $108, no discount), labels the $430 desk "Coworking/Hot Desk", and says "on-site parking and ample free street parking"; Yellow lacks Level 2 and uses http.
- AI Mode re-run (ledger.csv): signed-in personalised run 2026-12-10 named us in 7/9 unbranded answers, but the same prompts with personalisation off (peek_pws=0, 2026-12-11) named us in 4/9 (p01, p07, p08, p12), the same level as 2026-12-02 (4/10). Treat the unpersonalised run as the comparable series; future AI Mode runs use &peek_pws=0. Gaps unchanged: p04 training room, p05 hourly meeting room; p03 dedicated desk and p06 virtual office not found unpersonalised. Branded p09–p11 all correct. ChatGPT re-run not done (it used the paid DataForSEO scraper; needs a cost OK).
- Microsoft Clarity: project "Cloud Studios" (zqultwcva7), tag added inside the same hostname gate as GA in index.html; masking left at Balanced (typed text masked). Privacy policy: new "Microsoft Clarity" section, updated 11 December 2026. Build, npm test (13) and test:sites (4) pass. A duplicate empty project (zqulridalo) created by a failed first attempt was deleted on 2026-12-11 with the user's OK; zqultwcva7 is the only Cloud Studios project. Deployed 222b56f, verified collecting live.

## 2026-12-14 — Old-URL redirects and "How did you hear about us?" field
- `public/.htaccess`: 301 `/meeting-room` → `/meeting-rooms`, `/booking` → `/book-a-tour`, `/about-us` → `/`. All three returned 404 on 2026-12-14 and appear in Bing's crawl warnings (skill batch 33: redirect old linked URLs that now 404). `/ai` left as 404 (no known equivalent).
- Tour and enquiry forms: optional "How did you hear about us?" select (Google search, Google Maps, ChatGPT or another AI assistant, listing site, social, recommendation, walked past, other). Sent in the admin email and stored in the private submission log as `heard_from`; not sent to Google Analytics. Reason: AI referrals often arrive as "direct" in analytics (skill batch 38). Form change only; page copy untouched (60-day freeze).
- Expect: count of "ChatGPT or another AI assistant" answers per month, read next to GA's AI Assistant channel.

## 2026-12-15 — IndexNow
- Bing check: Webmaster Tools was signed out in Chrome and Bing's `site:` search returned a CAPTCHA, so Bing's index count could not be read. Added IndexNow anyway (discovery only, free): key file in `public/`, `npm run indexnow` posts every live sitemap URL (or named paths) to api.indexnow.org, which shares with Bing, Yandex, Naver and Seznam. Run it after any deploy that changes a page. Reason: Yahoo Scout answers are grounded on Bing (skill batch 37).
- First submission 2026-12-15: Hostinger missed the webhook for 91a1dec; pushing the docs commits made it deploy ae0d590. Key file then live (200). `npm run indexnow` → **202 Accepted for 15 URLs** (all sitemap URLs). Next: check Bing Webmaster Tools → URL submission / IndexNow once signed in.

## 2026-12-15 — Core-update baseline and AI landing pages (measurement only)
- Google December core update baseline, Search Console 2026-11-14 to 12-11 (28 days, web): 22 clicks, 1,655 impressions (daily 27–94). Home page 19 clicks / 1,001 impressions; /contact 3 clicks; every other page 0 clicks. Trailing-slash URLs (/dedicated-desks/, /meeting-rooms/ etc.) still collect impressions from before the slash-free canonicals.
- Notable queries: "coworking space auckland" 68 impressions at avg position 1.1 with 0 clicks (likely a local/map result; check the SERP before acting); "dedicated desk north shore" 94 impressions at 45, "hot desk" 61 at 70, "professional webinar studio auckland" 76 at 50 (not our market or product).
- Rule: once Google marks the update complete, wait a week, then compare equal-length windows against this one. No page edits are planned before then (60-day freeze runs to ~2027-01-31).
- GA landing pages for AI assistants (2026-12-06 to 12-15): 3 sessions, all chatgpt.com (2 on /, 1 on /meeting-rooms), no key events yet. Same period: 21 organic Google, 14 direct sessions. A "serpcraft.online" referral looks like spam; ignore.
- Instagram search-engine setting added to the listing fixes for Jay (`seo/outreach/2026-12-listing-fixes.md`).

## 2026-12-15 — Search Console linked to GA4
- GA4 property cloudstudios.co.nz (p567563599) → Product links → Search Console: linked to the URL-prefix property https://cloudstudios.co.nz/ and the "Cloud Studios website" web stream. Google confirmed "Link created". Search Console data appears in GA after about a day (up to 48 h); the Search Console report collection may need publishing in Reports → Library to show in the left menu.

## 2026-12-15 — AI-visibility coverage table
- Added `seo/geo/coverage.md` (skill batch 40): per engine, crawler allowed / indexed / cited kept apart. Claude and Copilot have never been run and are marked **unverified**, not "not mentioned". Notes only; no site change.

## 2026-12-15 — Jay's to-do list recheck (public views only)
- Google Business Profile: still 35 reviews (no new ones since 12-02); owner replies on recent reviews ✓; parking attributes unchanged (free lot, multi-storey, on-site, paid street); no description, services or tracked website link yet (services were scheduled for ~12-20).
- Office Hub: unchanged — virtual office NZ$98 "was NZ$109", $430 desk as "Coworking/Hot Desk", "on-site parking" text. Also lists a 3-person office at NZ$1,500, below the 2-person NZ$1,600; ask Jay if that's right.
- wisemove guide: still "Updated July 30, 2026", no Cloud Studios or Epsom.
- Not checkable from outside: LinkedIn (sign-in wall), Yellow (search not reachable), Apple Business Connect, ChatGPT Business Hub, directory sign-ups, emails, Instagram setting.
- `offsite.md` Office Hub row corrected: it still said the ≈$97 discounted price was acceptable, which the 2026-12-04 owner decision replaced.

## 2026-12-15 — Bing Webmaster Tools check (signed in)
- IndexNow: all 15 sitemap URLs listed as received today at 07:56 (source "Self"). Confirms the submission worked.
- **Index: Bing has indexed 1 of 17 known URLs** (`/privacy-policy`, last crawled 2026-10-13); 15 excluded, 1 warning, 0 errors, 0 guideline issues. Homepage: "Discovered but not crawled", discovered 2025-12-14. Live URL test today: "URL can be indexed by Bing" (only notice: 3 images with empty alt, the decorative home collage). So nothing technical blocks Bing; it hasn't chosen to crawl.
- Search performance: 0 clicks, 0 impressions (3 months). AI Performance (Copilot and partners): 0 citations in the last 3 months (the 2026-09-14 citation is now outside the window). Explains Copilot/Bing-grounded engines' blind spot (ChatGPT search, Yahoo Scout).
- Sitemaps: sitemap.xml last read 2026-12-01, Success, 14 URLs (before /location was added). A stale 2026-02-17 entry for `http://cloudstudios.co.nz/` (0 URLs) is harmless. Recommendations: none.
- URL Submission: the same pages had already been submitted on 2026-12-05 and were still not crawled 10 days later. Re-submitted 9 (home, pricing, office-suites, dedicated-desks, meeting-rooms, virtual-office-auckland, location, contact, book-a-tour) on 2026-12-15 16:47 NZT with the user's OK: "Success: 9 URLs submitted" (daily quota 10).
- Recheck Site Explorer around 2026-12-22. If the pages are still not crawled after two submissions plus IndexNow, the cause is site authority (Bing knows 0 referring domains), not discovery: the directory and list outreach is the lever.

## 2026-12-16 — Skill sources #206–215 applied (notes only, no site change)
- ChatGPT own-index check (`seo/geo/coverage.md`): logged-out-style temporary chat, `"<title>" site:cloudstudios.co.nz`, 2 runs for the money pages. In ChatGPT's index: the homepage, plus stale copies of `/dedicated-desks/`, `/experiences/`, `/contact/`, `/community/` (old slash URLs, old title "Cloud Studios Epsom") and `/book-a-tour` (old title). Not in it: `/pricing`, `/office-suites`, `/virtual-office-auckland`, `/meeting-rooms`, `/location`. The slash URLs 301 once to the live URLs. Lever: Bing crawling and outside links, not a site change. Recheck about 2026-12-22 with the Bing recheck.
- Judging windows written into coverage.md: compare ChatGPT over 20+ days; new pages median 76 days to a first ChatGPT citation, so the ChatGPT verdict on the relaunched pages is about mid-February 2027.
- Answer framing: stored 12-04 answers have no "avoid" framing; rule-outs (large teams, networking events, staffed reception, waitlist) are accurate. Ledger `notes` gets `framing=` from the next run.
- Jay's directory list grouped by listing form (`seo/outreach/2026-12-listings.md`). New offsite row: localnewzealand.net lists Cloud Studios under "Staffing in Auckland".

## 2026-12-17 — Analytics hygiene (skill source #216)
- `index.html`: Google Analytics and Clarity no longer load on the 404 page (detected by its noindex robots meta, the only noindex page), in automated browsers (`navigator.webdriver`), or on devices opted out with `?no_analytics=1` (stored in localStorage; `?no_analytics=0` undoes it). The live-domain-only rule stays. Why: test, audit and bot visits were inflating the GA4/Clarity baselines we compare in January. The built-in Claude browser reports `webdriver=false`, so it needs the opt-out flag. Build, 13 + 4 tests pass; guard checked on the live 404 page (would not load) and /pricing (would load).
- Note for later comparisons: GA4 sessions and 404 page views before this deploy include those visits.
- Deployed 2026-12-17 (live `deployment.txt` = d4688f7). Checked live in the built-in browser: 404 page loads neither tag; `?no_analytics=1` sets the flag and suppresses both tags on later pages; `?no_analytics=0` clears it and both tags load again (one test page view counted). The built-in browser is now opted out. IndexNow not needed (no page content changed).

## 2026-12-19 — Internal links to /pricing (skill source #238)
- Why: /pricing had 15 inlinks, all from the footer "Information" column, and 0 in-body links; office-suites had 49. ChatGPT's index also lacks /pricing (2026-12-16 check). Owner OK'd adding links now (link-only, no copy change) despite the 60-day freeze.
- Changes: "See all prices" link in the price section of /office-suites, /dedicated-desks, /meeting-rooms and /virtual-office-auckland; Pricing in the desktop top menu (after Virtual office) and in the phone menu's main list (item 10; it was in the small utility list). Built site now has 34 links to /pricing.
- Layout fix that came with it: the desktop menu already overflowed below ~1050px (Book a tour and the menu button pushed off screen); one more item made it overflow from ~1360-1640px too. Now: 9px menu text and 19px gaps up to 1700px; Experiences and Community hidden from the top bar below 1180px (still in the full-screen menu); 13px gaps below 1000px. Measured clear of the logo and buttons at 901, 1024, 1180, 1181, 1361, 1440, 1701 and 1920px; phone menu fits 375x812 with no scroll.
- Expectation: judge by Bing/ChatGPT index of /pricing (recheck about 2026-12-22, then January) and GSC impressions for /pricing after 4+ weeks.
- Deployed 2026-12-19 (live `deployment.txt` = d5c06c0); live HTML shows 3 /pricing links on each service page. IndexNow: submitted /pricing and the four service pages.

## 2026-12-21 — Freeze-safe technical SEO, schema, CWV & enquiry-form upgrades (local, awaiting deploy)

| Change | Where | Why |
|---|---|---|
| `/pricing` meta description trimmed (`183 → 154` chars); `OfferCatalog` expanded to all 7 priced tiers (`1200, 300, 430, 60, 200, 360, 108` NZD ex GST) plus 4-question `FAQPage` JSON-LD (no hours or ratings) | `src/site.js`, `tests/app.test.mjs` | Previous `/pricing` meta truncated past ~158 chars in SERPs; schema omitted FT desk, half/full-day room hire and visible `/pricing` FAQs |
| Explicit `width`/`height` HTML attributes added to every `<img>`; `location4k` (`689 KiB`) excluded from background cache warming; `warmImageCache` scheduled on idle after load without re-requesting active route preloads; Three.js `TextureLoader` uses same-origin `no-cors` loading; `main.jsx` hydrates only when the canonical path matches `location.pathname` | `src/site.js`, `src/App.jsx`, `src/HeroScene.jsx`, `src/main.jsx`, `src/styles.css`, `vite.config.mjs` | Eliminates unsized `<img>` CLS warnings, prevents mobile/standard-DPR devices from background-fetching the 4096w derivative, removes the 3 duplicate CORS `.webp` texture fetches on `/`, and prevents React `#418` hydration mismatches on SPA fallback/404 shells |
| GSAP `[data-reveal]` scrolls vertically without initial `opacity: 0` concealment (and skips in `navigator.webdriver`); service `.price-table` blocks converted from `<div>` pairs to semantic HTML `<table>`s; `<span class="sr-only">Cloud Studios</span>` added to brand link | `src/App.jsx`, `src/styles.css` | Keeps below-the-fold copy and `"See all prices"` visible to non-scrolling JS renderers, exposes service rates as semantic tables, and removes empty brand-anchor warnings |
| Link-only contextual cross-links added for existing service mentions in service facts, service FAQs and `/faq` (no copy wording changed); `Epsom, Auckland, New Zealand` added to `llms.txt` section headers | `src/App.jsx`, `src/styles.css`, `scripts/prepare-static-routes.mjs` | Connects sibling money pages inside `<main>` within the 60-day copy freeze and disambiguates Epsom NZ from Epsom UK in AI chunk retrieval |
| Mobile (`<= 900px`) tap targets raised to `>= 44px` height; `.htaccess` adds HTML `Cache-Control` for `hcdn`, `Strict-Transport-Security`, and `X-Robots-Tag: noindex, nofollow` on `google2583a46381846816.html` | `src/styles.css`, `public/.htaccess` | Meets mobile tap-target guidelines, enables edge caching for prerendered HTML, and keeps the GSC verification file out of search results |
| Optional date, session-length and room-format fields shown on `/contact` when `?interest=Meeting Rooms`, `Experiences` or `Virtual Office` is selected (logged & emailed; never sent to GA4) | `src/App.jsx`, `public/send-enquiry.php` | Captures structured booking details on room-hire and virtual-office enquiries without changing prerendered page copy |

## 2026-12-22 — Bing and ChatGPT recheck; follow-up questions; directory check (skill sources #251–260)
- Bing Webmaster Tools: Site Explorer unchanged (Indexed 1, Excluded 15; 10 backlinks). URL Inspection: `/` and `/office-suites` "Discovered but not crawled"; `/pricing` "Blocked – URL cannot appear on Bing" while its Live URL test passes. Block URLs tool: 0 active blocks. Bing's only page notice: `/pricing` meta description is 183 characters (Bing wants roughly 25–160).
- ChatGPT index (temporary chat, `site:` searches): unchanged since 2026-12-16; `/pricing` not found.
- Follow-up questions from Google's People also ask and AI answers for 7 queries saved in `seo/geo/follow-ups.md`, with 8 questions for Jay (minimum term, deposit, virtual-address use for company/IRD/bank, mail handling, trial day, meeting room for non-members and equipment, suite sizes, waitlist length). No site text until Jay answers.
- `seo/outreach/2026-12-listings.md`: check before paying any listing site (indexed, real traffic, outbound links; DR alone isn't a signal).
- 2026-12-22: Jay's WhatsApp draft (English + zh-Hant) gets item 5, the 8 booking questions from `seo/geo/follow-ups.md`. Not sent. The /pricing meta description trim (183 → 152 characters) is already in uncommitted site changes dated 2026-12-21 (not from this session), so it was not edited again here.

## 2026-12-22 — Site update (owner's 2026-12-21 changes)
- `/pricing`: meta description trimmed to 154 characters (Bing flagged 183). Structured data: OfferCatalog now lists all seven published prices (office $1,200; desk $300 / $430; room $60 / $200 / $360; virtual office $108, all ex-GST) plus a FAQPage of the four "How much…" questions, all visible on the page.
- Service pages: price tables are real `<table>` markup; one in-text link per service mention in the facts and FAQ answers (to the matching service page or /location).
- Every `<img>` has width and height (layout shift); `img { height: auto }`. Image cache warming waits for page load and idle time; the 4096px location image is no longer pre-warmed.
- Hydration only when the prerendered page matches the current route (fixes SPA-fallback mismatches); `vite preview` serves slash-free subroutes like Hostinger.
- `.htaccess`: HSTS (1 year, includeSubDomains); Google verification file noindex; HTML cached 5 min in browsers and 1 hour at the CDN (stale-while-revalidate 1 day), so a deploy can take up to an hour to show everywhere.
- Enquiry form: optional preferred date, session length and layout for meeting-room and experiences enquiries; added to the log and both emails. Honeypot, admin and customer emails and the private log are unchanged.
- llms.txt: services and price headings say "Epsom, Auckland, New Zealand".
- Build, 13 + 4 tests pass; checked in `vite preview`: /pricing, /office-suites, /meeting-rooms, meeting-room enquiry form, no console errors.
