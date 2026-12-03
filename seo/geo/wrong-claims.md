# Wrong or unverified claims about Cloud Studios in AI answers

| claim (verbatim / paraphrase) | engine | first seen | likely source | source fixed (where, date) | re-crawl requested | re-test | resolved |
|---|---|---|---|---|---|---|---|
| Open "8:00 AM – 2:00 AM daily" | google-ai-mode (p08–p12) | 2026-12-02 | Google Business Profile hours | confirmed correct by owner 2026-12-02 | — | — | not wrong |
| Shower facilities, lockers, printing, AC | google-ai-mode (p09) | 2026-12-02 | sharedspace.co.nz / office-hub.com listing (unverified) | confirmed correct by owner 2026-12-02 | — | — | not wrong |
| "Free street parking" | google-ai-mode (p07) | 2026-12-02 | GBP / listings (site says nearby street parking) | confirmed correct by owner 2026-12-02 | — | — | not wrong |
| Half-day "up to 4 hours", full-day "up to 8 hours" | google-ai-mode (p11) | 2026-12-02 | not on site; source unknown | confirmed correct by owner 2026-12-02; adding to site | — | — | not wrong |
| Coworking desk NZ$409/mo; virtual office NZ$98/mo | office-hub.com listing (search snippet) | 2026-12-02 | Office Hub marketplace | desk: corrected on Office Hub to match the site (Jay, 2026-12-04). Virtual office ~$98 was Jay's NZ$108 less a 10% Office Hub discount; Jay removed the discount and the site now publishes $108 + GST (2026-12-04) | — | re-test after Office Hub re-crawl | desk: fixed at source; VO: fixed at source |
| "2-person office at $1,600/month" (third-party listing) | chatgpt (p02) | 2026-12-04 | office-hub.com listing | not wrong: Jay's Office Hub listing shows a 2-person private office at NZ$1,600/mth (NZ$800/person), status Leased (screenshot 2026-12-04). Fits the site's "from $1,200 + GST" | — | — | not wrong |
| Private office price "Enquire" | chatgpt (p09) | 2026-12-04 | unclear; site publishes "from $1,200 / month" | check that the price is plain text on /office-suites and /pricing (not only in an image or tab) | — | — | no |
| "I couldn't verify a current public desk rate" | chatgpt (p12) | 2026-12-04 | answer used only sharedspace.co.nz and trademe.co.nz | site publishes $300 / $430 + GST on /dedicated-desks and /pricing; add the desk prices to the Sharedspace listing | — | — | no |
| "On-site parking is a practical advantage" | chatgpt (p12) | 2026-12-04 | overstated from "on-site parking by arrangement" | site wording is right ("free street parking nearby; on-site by arrangement"); watch only | — | — | no |
| Location "Greenlane / Remuera" | gemini (p08) | 2026-12-04 | model memory (no sources cited) | site, schema and GBP all say Epsom; watch | — | — | no |
| "24/7 secure keycard access"; room "seats 24 chair-only" | gemini (p09) | 2026-12-04 | model memory (no sources cited) | site says open 8 am–2 am seven days; room 12 boardroom / 20+ presentation. Check no listing says 24/7 | — | — | no |
| "about NZ$662 per desk per month" | perplexity api (p09) | 2026-12-04 | office-hub.com listing | still open: Jay corrected the desk listing on 2026-12-04; unclear whether $662 is a per-desk figure Office Hub derives from an office listing. Re-test p09 later | — | — | no |
| "A public phone number was not listed"; "does not appear to publish prices online" | perplexity api (p10, p11) | 2026-12-04 | Perplexity relied on LinkedIn only; cloudstudios.co.nz never cited in 12 answers | put phone and prices on the LinkedIn company page; site already publishes both | — | — | no |
| Meeting room "chair-only for up to 24" | chatgpt (cloro p11), gemini (p09) | 2026-12-04 | not on the site (says 20+ presentation); likely a third-party listing | find the listing that says 24 (Sharedspace?) and align it, or confirm 24 with Jay | — | — | no |

"Resolved" = the engine says it right on the same frozen prompt after a re-crawl, not just that a page changed.
