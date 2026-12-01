# seogeo tech audit: https://cloudstudios.co.nz/
_run 2026-12-02T10:03:07+1300 · audit.py 1.0.0 · 21 HTML pages crawled · sitemap URLs 14_

## Summary
Severity: critical 0, high 2, medium 2, low 0, info 1
Blocking layer (critical/high/medium): described 2, found 1, selected 1  — *found* = can engines reach & read it; *selected* = can a passage be lifted as the answer; *described* = will facts be stated correctly

## AI & search crawler access (robots.txt)
robots.txt: HTTP 200, named agents: *
- **search_bots**: Googlebot allowed, Bingbot allowed, Applebot allowed, Baiduspider allowed, YandexBot allowed
- **ai_search_bots**: OAI-SearchBot allowed, ChatGPT-User allowed, Claude-SearchBot allowed, Claude-User allowed, PerplexityBot allowed, Perplexity-User allowed, DuckAssistBot allowed, MistralAI-User allowed
- **ai_training_bots**: GPTBot allowed, ClaudeBot allowed, Google-Extended allowed, Applebot-Extended allowed, CCBot allowed, Bytespider allowed, meta-externalagent allowed, Amazonbot allowed

User-agent fetch test (homepage, UA string only; real bots are IP-verified):
- browser: HTTP 200, 22224 bytes
- OAI-SearchBot: HTTP 200, 22224 bytes
- GPTBot: HTTP 429, 0 bytes
- ChatGPT-User: HTTP 200, 22224 bytes
- ClaudeBot: HTTP 200, 22224 bytes
- Claude-User: HTTP 200, 22224 bytes
- PerplexityBot: HTTP 200, 22224 bytes

Accept: text/markdown -> HTTP 200 (text/html)
/llms.txt: present, 7726 bytes
/llms-full.txt: absent (HTTP 404)
HTTP->HTTPS: 301 http://cloudstudios.co.nz/ -> 200 https://cloudstudios.co.nz/
Alt host www.cloudstudios.co.nz: 301 https://www.cloudstudios.co.nz/ -> 200 https://cloudstudios.co.nz/
404 probe: final HTTP 404

## Findings (ranked)
### 1. [HIGH] Stale/forbidden phrase still on site: 'Enquire'  `find_enquire`
- layer: described · area: consistency · affected: 5
- evidence: 5 pages contain it
- fix: Update every occurrence (and llms.txt, schema, directories, guest posts) the same day.
- urls: https://cloudstudios.co.nz/, https://cloudstudios.co.nz/office-suites, https://cloudstudios.co.nz/dedicated-desks, https://cloudstudios.co.nz/meeting-rooms, https://cloudstudios.co.nz/virtual-office-auckland

### 2. [HIGH] CDN/WAF treats AI crawler user-agents differently from a browser  `waf_blocks_ai_ua`
- layer: found · area: access · affected: 1
- evidence: GPTBot: HTTP 429 (browser got HTTP 200)
- fix: Check Cloudflare/WAF bot settings (AI-crawler blocking has been default on Cloudflare since 2025-07-01). Allow verified search/answer bots. Note this test spoofs UA only: real bots are verified by IP, so confirm in server logs.
- urls: https://cloudstudios.co.nz/

### 3. [MEDIUM] Pages with little main content (<250 words)  `thin`  _(heuristic)_
- layer: selected · area: content · affected: 9
- evidence: 249w; 123w; 149w; 61w; 30w; 85w; 154w; 162w
- fix: Expand with substance the visitor needs, merge, or prune (410). Word count is a warning sign, not a ranking factor.
- urls: https://cloudstudios.co.nz/virtual-office-auckland, https://cloudstudios.co.nz/experiences, https://cloudstudios.co.nz/community, https://cloudstudios.co.nz/contact, https://cloudstudios.co.nz/book-a-tour, https://cloudstudios.co.nz/location, https://cloudstudios.co.nz/privacy-policy, https://cloudstudios.co.nz/workplace-policy …

### 4. [MEDIUM] Trust/fact pages not found in crawl: pricing  `trust_pages`
- layer: described · area: trust · affected: 1
- evidence: no URL or link text matched
- fix: AI answers check: who runs this, how to contact, what happens to my data, refunds, real price. Publish them (and use a domain email, not gmail/qq).
- urls: https://cloudstudios.co.nz/

### 5. [INFO] Query-string variants canonicalise to their clean URL (correct)  `param_variants`
- layer: found · area: crawl · affected: 7
- evidence: 7 ?param URLs; content checks skip them
- fix: Nothing to fix. If there are many, keep them out of the sitemap and avoid linking facets/filters as crawlable URLs.
- urls: https://cloudstudios.co.nz/book-a-tour?interest=Office%20Suites, https://cloudstudios.co.nz/contact?interest=Office%20Suite%20Waitlist, https://cloudstudios.co.nz/book-a-tour?interest=Dedicated%20Desks, https://cloudstudios.co.nz/contact?interest=Meeting%20Rooms, https://cloudstudios.co.nz/contact?interest=Virtual%20Office, https://cloudstudios.co.nz/contact?interest=Experiences, https://cloudstudios.co.nz/book-a-tour?interest=Not%20sure%20%E2%80%94%20recommend%20me

## Page inventory
| url | depth | words | inlinks | title chars | H1 | opening words | schema | q-headings |
|---|---|---|---|---|---|---|---|---|
| https://cloudstudios.co.nz/ | 0 | 222 | 20 | 50 | 1 | 22 | LocalBusiness, WebPage, WebSite | 0 |
| https://cloudstudios.co.nz/office-suites | 1 | 297 | 20 | 43 | 1 | 23 | BreadcrumbList, FAQPage, ListItem, LocalBusiness | 3 |
| https://cloudstudios.co.nz/dedicated-desks | 1 | 268 | 20 | 46 | 1 | 21 | BreadcrumbList, FAQPage, ListItem, LocalBusiness | 3 |
| https://cloudstudios.co.nz/meeting-rooms | 1 | 253 | 20 | 50 | 1 | 20 | BreadcrumbList, FAQPage, ListItem, LocalBusiness | 3 |
| https://cloudstudios.co.nz/virtual-office-auckland | 1 | 249 | 20 | 55 | 1 | 21 | BreadcrumbList, FAQPage, ListItem, LocalBusiness | 3 |
| https://cloudstudios.co.nz/experiences | 1 | 123 | 20 | 54 | 1 | 11 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/community | 1 | 149 | 20 | 54 | 1 | 10 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/contact | 1 | 61 | 20 | 27 | 1 | 15 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 1 |
| https://cloudstudios.co.nz/book-a-tour | 1 | 30 | 20 | 42 | 1 | 14 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/faq | 1 | 338 | 20 | 35 | 1 | 28 | BreadcrumbList, FAQPage, ListItem, LocalBusiness | 11 |
| https://cloudstudios.co.nz/location | 1 | 85 | 20 | 39 | 1 | 11 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/privacy-policy | 1 | 154 | 20 | 30 | 1 | 13 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 1 |
| https://cloudstudios.co.nz/workplace-policy | 1 | 162 | 20 | 32 | 1 | 10 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/terms-of-service | 1 | 161 | 20 | 32 | 1 | 12 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/book-a-tour?interest=Office%20Suites | 2 | 30 | 1 | 42 | 1 | 14 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/contact?interest=Office%20Suite%20Waitlist | 2 | 61 | 1 | 27 | 1 | 15 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 1 |
| https://cloudstudios.co.nz/book-a-tour?interest=Dedicated%20Desks | 2 | 30 | 1 | 42 | 1 | 14 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |
| https://cloudstudios.co.nz/contact?interest=Meeting%20Rooms | 2 | 61 | 1 | 27 | 1 | 15 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 1 |
| https://cloudstudios.co.nz/contact?interest=Virtual%20Office | 2 | 61 | 1 | 27 | 1 | 15 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 1 |
| https://cloudstudios.co.nz/contact?interest=Experiences | 2 | 61 | 1 | 27 | 1 | 15 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 1 |
| https://cloudstudios.co.nz/book-a-tour?interest=Not%20sure%20%E2%80%94%20recommend%20me | 2 | 30 | 1 | 42 | 1 | 14 | BreadcrumbList, ListItem, LocalBusiness, WebPage | 0 |

## Limits
- Sampled crawl; inlink/orphan counts only see crawled pages. No GSC, logs, rankings or traffic were used.
- UA test spoofs user-agent strings; WAFs that verify bot IPs may behave differently for the real crawlers. Confirm with server logs (seogeo/scripts/ai_logs.py).
- Heuristic findings are conventions, not Google requirements. Judge them, don't obey them.
