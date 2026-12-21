# AI-visibility coverage by engine

Last updated 2026-12-22. Source: `seo/geo/ledger.csv` (85 valid runs, 0 invalid) and the live `robots.txt`.

Three things are kept apart for every engine:
- **Crawler allowed**: robots.txt lets its bots in.
- **Indexed**: its search source has our pages.
- **Cited**: its answers name us or link our URLs.

An ordinary search result is not an AI citation. An engine we have not run is **unverified**: it is not "not mentioned" and stays out of every rate.

| Engine | Entry | Runs (dates) | Crawler allowed | Indexed | Mentioned | Own URL cited | Status |
|---|---|---|---|---|---|---|---|
| Google AI Mode | web | 37 (12-02, 12-10, 12-11) | yes | yes: Search Console shows impressions | 24/37 | 21/37 | measured |
| ChatGPT | scraper | 24 (12-04) | yes | **partly, and stale**: of 7 money pages only the homepage and `/dedicated-desks/` are in ChatGPT's search index; the stored copies use old trailing-slash URLs and the old title "Cloud Studios Epsom" (index check 2026-12-16, below) | 15/24 | 12/24 | measured, one date |
| Gemini | scraper | 12 (12-04) | yes | yes (Google index) | 4/12 | 0/12 | measured, one date |
| Perplexity | api | 12 (12-04) | yes | unknown: never cited our URLs | 4/12 | 0/12 | measured, one date |
| Claude | — | 0 | yes | Brave index not checked | — | — | **unverified** |
| Copilot | — | 0 | yes | **no**: Bing has indexed 1 of 17 known URLs (privacy policy only); the homepage is "Discovered but not crawled" (Bing Webmaster Tools, 12-15). Bing AI Performance: 0 citations in the last 3 months | — | — | **unverified**; blocked by Bing indexing |

Notes
- Crawler allowed: the live robots.txt has `User-agent: *` / `Allow: /` with no AI-bot blocks; only the form handlers and `/includes/` are disallowed.
- The counts pool branded and unbranded prompts. Use them for coverage only, not for comparison. Rates with intervals are in the dated reports (`report-2026-12-02.md`), and most prompts have only 1 run per engine (baseline).
- Next:
  - **Claude:** check the Brave index (planned 2026-12-18), then run the frozen prompts in Claude.
  - **Copilot:** run it once Bing has crawled the money pages (Bing Webmaster Tools signed in 2026-12-15; 1 of 17 URLs indexed; recheck about 2026-12-22).
  - **All engines:** re-run late December or early January, with repeats.
  - **ChatGPT index:** rechecked 2026-12-22: unchanged (homepage plus the same stale slash copies; `/pricing` 0 results). Next check mid-January.
  - **Bing (2026-12-22):** still 1 of 16 URLs indexed (privacy policy). Homepage and `/office-suites`: "Discovered but not crawled". `/pricing`: **"Blocked – URL cannot appear on Bing"**, although its Live URL test says it can be indexed (one notice: meta description 183 characters, too long). No manual URL blocks in Bing Webmaster Tools (0 active). Bing gives no reason; most likely its quality filter on a young site with few links. Next check mid-January.

## When to judge a change (Ahrefs data, skill sources #211 and #213)
- ChatGPT's cited sources change a lot from day to day: 59% were gone the next day, and about three quarters of those came back within 20 days. Compare windows of **20 days or more**, never one day against the next.
- New pages took a median of **76 days** to get their first ChatGPT citation, and only 0.87% were ever cited. Most of the site's pages relaunched in early December 2026, so the late-December/early-January re-run is a progress check for ChatGPT, not a verdict. Judge ChatGPT citations of the newer pages from about **mid-February 2027**. Google AI Mode moves faster (it reads Google's index), so the January comparison is meaningful there.
- Judge share over weeks, never one answer.

## ChatGPT own-index check (2026-12-16)
Method (seogeo-tech-audit): ChatGPT web, temporary chat, Unpersonalized, web search on, GPT-6.2; prompt `Search the web for: "<exact page title>" site:cloudstudios.co.nz. List the results with their URLs. Don't open any page.` Sign-in state of the built-in browser: unknown (no "Log in" button shown). OAI-SearchBot log lines were not checked (needs Hostinger access logs), so a hit is read as the stored copy only because the answer said no page was opened.

| Page (live title) | Run 1 | Run 2 | In ChatGPT's index? |
|---|---|---|---|
| `/` (Cloud Studios \| Serviced Offices & Coworking Epsom) | found `/` | — (also returned for the office-suites query, twice) | **yes** |
| `/pricing` (Workspace Prices Epsom Auckland) | 0 results | 0 results | **no** |
| `/office-suites` (Private Office Suites Epsom) | only `/` | only `/` | **no** |
| `/virtual-office-auckland` (Virtual Office & Business Address Epsom) | 0 results | 0 results | **no** |
| `/dedicated-desks` (Dedicated Desks Epsom Auckland) | found as `/dedicated-desks/`, title "Cloud Studios Epsom" | — | **yes, stale copy** |
| `/meeting-rooms` (Meeting & Training Room Hire Epsom) | 0 results | — | **no** |
| `/location` (Cloud Studios Location \| Epsom Auckland) | 0 results | — | **no** |

A bare `site:cloudstudios.co.nz` search returned 5 of our URLs: `/experiences/`, `/dedicated-desks/`, `/contact/`, `/community/` (all titled "Cloud Studios Epsom", the pre-relaunch title) and `/book-a-tour` (old title "Book a Tour \| Private Offices & Desks in Epsom (Near Newmarket)"). All four slash URLs return a single 301 to the slash-free URL on the live site, so nothing is broken; the copies are just old. It also returned four outside pages: LinkedIn, companyhub.nz (the company record), a Crunchbase "Cloud Studios" profile (not checked whether it is us) and localnewzealand.net listing us under **"Staffing in Auckland"** (wrong category; added to offsite.md).

What it means: ChatGPT answers that cite us mostly get the homepage. The pricing, virtual-office and office-suites pages, the ones that carry the facts we want quoted, are not in ChatGPT's index yet. ChatGPT search draws on Bing as well as its own crawler, so the Bing push (URL submission 2026-12-15, IndexNow, outside links) is the main lever. Nothing to change on the site.

## How answers frame us (stored answers of 2026-12-04)
Engines now often say who a business is *not* for, so a mention can be a loss. A scan of the stored ChatGPT, Gemini and Perplexity answers found no "avoid Cloud Studios" framing. The rule-outs are accurate:
- ChatGPT (p09): "less certain" if you need a large office, staffed reception, extensive storage or guaranteed parking. ChatGPT (p12): "choose Cloud Studios if you want a quieter, practical place to get work done".
- Gemini (p09): "skip it if" you want a high-energy scene with large networking events, or immediate space for a large team because the suites run a waitlist (true: all five suites are leased, waitlist open).
From the next run, the ledger records framing in `notes` as `framing=recommended|neutral|hedged|ruled-out (<reason>)`.
