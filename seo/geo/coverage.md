# AI-visibility coverage by engine

Last updated 2026-12-15. Source: `seo/geo/ledger.csv` (85 valid runs, 0 invalid) and the live `robots.txt`.

Three things are kept apart for every engine:
- **Crawler allowed**: robots.txt lets its bots in.
- **Indexed**: its search source has our pages.
- **Cited**: its answers name us or link our URLs.

An ordinary search result is not an AI citation. An engine we have not run is **unverified**: it is not "not mentioned" and stays out of every rate.

| Engine | Entry | Runs (dates) | Crawler allowed | Indexed | Mentioned | Own URL cited | Status |
|---|---|---|---|---|---|---|---|
| Google AI Mode | web | 37 (12-02, 12-10, 12-11) | yes | yes: Search Console shows impressions | 24/37 | 21/37 | measured |
| ChatGPT | scraper | 24 (12-04) | yes | yes in practice: answers cite our URLs | 15/24 | 12/24 | measured, one date |
| Gemini | scraper | 12 (12-04) | yes | yes (Google index) | 4/12 | 0/12 | measured, one date |
| Perplexity | api | 12 (12-04) | yes | unknown: never cited our URLs | 4/12 | 0/12 | measured, one date |
| Claude | — | 0 | yes | Brave index not checked | — | — | **unverified** |
| Copilot | — | 0 | yes | **no**: Bing has indexed 1 of 17 known URLs (privacy policy only); the homepage is "Discovered but not crawled" (Bing Webmaster Tools, 12-15). Bing AI Performance: 0 citations in the last 3 months | — | — | **unverified**; blocked by Bing indexing |

Notes
- Crawler allowed: the live robots.txt has `User-agent: *` / `Allow: /` with no AI-bot blocks; only the form handlers and `/includes/` are disallowed.
- The counts pool branded and unbranded prompts. Use them for coverage only, not for comparison. Rates with intervals are in the dated reports (`report-2026-12-02.md`), and most prompts have only 1 run per engine (baseline).
- Next:
  - **Claude:** check the Brave index (planned 2026-12-18), then run the frozen prompts in Claude.
  - **Copilot:** run it once Bing Webmaster Tools is signed in.
  - **All engines:** re-run late December or early January, with repeats.
