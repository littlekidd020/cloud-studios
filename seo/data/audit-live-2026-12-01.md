# seogeo tech audit: https://cloudstudios.co.nz/
_run 2026-12-01T22:25:50+1300 · audit.py 1.0.0 · 1 HTML pages crawled · sitemap URLs 0_

## Summary
Severity: critical 0, high 2, medium 4, low 2, info 1
Blocking layer (critical/high/medium): found 4, selected 1, described 1  — *found* = can engines reach & read it; *selected* = can a passage be lifted as the answer; *described* = will facts be stated correctly

## AI & search crawler access (robots.txt)
robots.txt: HTTP 404, named agents: none
- **search_bots**: Googlebot allowed, Bingbot allowed, Applebot allowed, Baiduspider allowed, YandexBot allowed
- **ai_search_bots**: OAI-SearchBot allowed, ChatGPT-User allowed, Claude-SearchBot allowed, Claude-User allowed, PerplexityBot allowed, Perplexity-User allowed, DuckAssistBot allowed, MistralAI-User allowed
- **ai_training_bots**: GPTBot allowed, ClaudeBot allowed, Google-Extended allowed, Applebot-Extended allowed, CCBot allowed, Bytespider allowed, meta-externalagent allowed, Amazonbot allowed

User-agent fetch test (homepage, UA string only; real bots are IP-verified):
- browser: HTTP 200, 2999 bytes
- OAI-SearchBot: HTTP 200, 2999 bytes
- GPTBot: HTTP 429, 0 bytes
- ChatGPT-User: HTTP 200, 2999 bytes
- ClaudeBot: HTTP 200, 2999 bytes
- Claude-User: HTTP 200, 2999 bytes
- PerplexityBot: HTTP 200, 2999 bytes

Accept: text/markdown -> HTTP 200 (text/html)
/llms.txt: absent (HTTP 404)
/llms-full.txt: absent (HTTP 404)
HTTP->HTTPS: 301 http://cloudstudios.co.nz/ -> 200 https://cloudstudios.co.nz/
Alt host www.cloudstudios.co.nz: 200 https://www.cloudstudios.co.nz/
404 probe: final HTTP 404

## Findings (ranked)
### 1. [HIGH] CDN/WAF treats AI crawler user-agents differently from a browser  `waf_blocks_ai_ua`
- layer: found · area: access · affected: 1
- evidence: GPTBot: HTTP 429 (browser got HTTP 200)
- fix: Check Cloudflare/WAF bot settings (AI-crawler blocking has been default on Cloudflare since 2025-07-01). Allow verified search/answer bots. Note this test spoofs UA only: real bots are verified by IP, so confirm in server logs.
- urls: https://cloudstudios.co.nz/

### 2. [HIGH] Content only exists after JavaScript runs  `js_shell`
- layer: found · area: access · affected: 1
- evidence: raw HTML has <60 words and heavy script / empty app root
- fix: Server-render or pre-render. GPTBot, ClaudeBot and PerplexityBot do not execute JavaScript; AI answers will see an empty page.
- urls: https://cloudstudios.co.nz/

### 3. [MEDIUM] No XML sitemap found  `sitemap_missing`
- layer: found · area: crawl · affected: 2
- evidence: checked 2 locations; errors []
- fix: Publish an XML sitemap of canonical 200 URLs, reference it in robots.txt, submit in GSC and Bing Webmaster Tools.
- urls: https://cloudstudios.co.nz/sitemap.xml, https://cloudstudios.co.nz/sitemap_index.xml

### 4. [MEDIUM] www.cloudstudios.co.nz serves the site without redirecting  `host_variant`
- layer: found · area: access · affected: 1
- evidence: 200 on alternate host
- fix: Permanently redirect the alternate host to the primary.
- urls: https://www.cloudstudios.co.nz/

### 5. [MEDIUM] No H1  `h1_missing`
- layer: selected · area: onpage · affected: 1
- fix: One H1 stating the topic with the primary keyword.
- urls: https://cloudstudios.co.nz/

### 6. [MEDIUM] Trust/fact pages not found in crawl: about, contact, privacy, terms, pricing  `trust_pages`
- layer: described · area: trust · affected: 1
- evidence: no URL or link text matched
- fix: AI answers check: who runs this, how to contact, what happens to my data, refunds, real price. Publish them (and use a domain email, not gmail/qq).
- urls: https://cloudstudios.co.nz/

### 7. [LOW] No robots.txt  `robots_missing`
- layer: found · area: access · affected: 1
- evidence: status 404
- fix: Publish robots.txt that allows crawling and lists the sitemap.
- urls: https://cloudstudios.co.nz/robots.txt

### 8. [LOW] Open Graph title/image missing  `og_missing`
- layer: selected · area: structured · affected: 1
- fix: Add og:title, og:description, og:image.
- urls: https://cloudstudios.co.nz/

### 9. [INFO] No /llms.txt  `llms_missing`  _(heuristic)_
- layer: selected · area: geo · affected: 1
- fix: Optional. Google says it does not use it. If you publish one, keep prices/features in it exactly current.
- urls: https://cloudstudios.co.nz/llms.txt

## Page inventory
| url | depth | words | inlinks | title chars | H1 | opening words | schema | q-headings |
|---|---|---|---|---|---|---|---|---|
| https://cloudstudios.co.nz/ | 0 | 0 | 0 | 50 | 0 | 0 | LocalBusiness, WebSite | 0 |

## Limits
- Sampled crawl; inlink/orphan counts only see crawled pages. No GSC, logs, rankings or traffic were used.
- UA test spoofs user-agent strings; WAFs that verify bot IPs may behave differently for the real crawlers. Confirm with server logs (seogeo/scripts/ai_logs.py).
- Heuristic findings are conventions, not Google requirements. Judge them, don't obey them.
