# Keyword strategy: Cloud Studios (cloudstudios.co.nz)

Run 2026-12-02. Market: New Zealand (Auckland). Sources: Google Search Console (16 months to 2026-12-01, URL-prefix
property), Google SERPs read 2026-12-02 (gl=nz, hl=en), Google AI Mode baseline (`seo/geo/report-2026-12-02.md`).
Volumes added 2026-12-03 from DataForSEO (Google Ads data via treg), New Zealand, English, 12-month average monthly
searches; raw file `seo/data/keyword-volume-nz-2026-12-03.csv`. Google Ads rounds small numbers into buckets (10, 20, 30…)
and returns nothing below ~10: blank = n/a, not zero. GSC impressions cover all countries, so they run higher than NZ volume.

## Baseline: brand split
- 506 clicks, 17.4k impressions, avg position 14.6, 844 queries.
- Brand queries (cloud studios / cloud studio / cloudstudio / cloudstudios) ≈ 159 of ~222 clicks on identified queries
  (~72% brand). The site is found mostly by people who already know it. **Non-brand click share is the number to move.**

## Patterns worth owning
| pattern | keyword (GSC impr / avg pos) | SERP top 3 type | intent | must-have / growth | fit | our URL | priority | notes |
|---|---|---|---|---|---|---|---|---|
| `<workspace type> + auckland` | coworking space auckland (677 / 1.5, CTR 0.7%) | local pack + operator pages + lists | commercial | must-have | ok | / | 1 | Position 1.5 with 0.7% CTR = the local pack and AI Overview take the clicks. Lever is GBP + lists, not on-page. |
| `dedicated desk(s) [auckland]` | dedicated desk (599 / 14), dedicated desks (165 / 10.7) | operator pages; AI Overview price table | commercial | must-have | ok (prices published by Thinkspace, FootPrint, The Workshop) | /dedicated-desks | 1 | AI quotes $400–645/mo + GST and omits Cloud's $300 part-time. Make the $300 desk price and what it includes the first lines of the page. |
| `virtual office [auckland]` | virtual office auckland (183 / 20.8), virtual office (255 / 13) | operator pages with prices | commercial | must-have | **reopened – $108 + GST now published (Jay, 2026-12-04)** | /virtual-office-auckland | 2 | Track as an accuracy prompt; compete on address + mail facts. |
| `serviced / private office auckland` | serviced office (165 / 18.6), serviced office auckland (81 / 25.4), premium/furnished office suites (~20) | operator pages | commercial | must-have | ok ($1,200/mo published) | /office-suites | 2 | |
| `training / meeting room hire auckland` | training room hire auckland (285 / 25) | venue pages + EMA | commercial | must-have | ok ($60/hr published) | /meeting-rooms | 2 | Page needs capacity + equipment up front (AI picked EMA for "15 people big screen"). |
| `<service> + epsom / newmarket / remuera` | 109 great south road epsom (191 / 9) | maps / directories | navigational-local | growth | ok | /location | 3 | Local qualifier is where a small operator beats Spaces/Regus. |
| generic | workspace (646 / 4.2), office space auckland (72 / 3.1) | mixed | mixed | — | — | / | watch | Broad; track only. |

## NZ search volume (Google Ads, 12-month avg, 2026-12-03)
| cluster | keyword (NZ / month, competition) | our URL | read |
|---|---|---|---|
| coworking | coworking space 720 (low) · coworking space auckland 210 (high) · coworking near me 110 · coworking auckland 50 · shared workspace auckland 20 · coworking space newmarket 10 | / | Biggest local demand. "coworking space" 720 is national; GSC already has us at position ~1.5 for the Auckland phrase, so the click loss is to the local pack and AI Overview. |
| meeting rooms | meeting room(s) auckland 110 · meeting space auckland 110 · meeting room hire auckland 90 · meeting room hire 50 · conference room hire 20 · small meeting room hire 20 · conference venue hire 20 · boardroom hire 10 · training room hire auckland 10 | /meeting-rooms | Second-largest cluster and the highest CPC ($9–17 top-of-page bids): buyers ready to book. Underweighted until now. |
| shared office | shared office space auckland 90 (CPC $12) · shared office space 70 · shared office auckland 20 · shared office space newmarket 10 | /office-suites | Our pages never say "shared office"; this wording is how buyers search. |
| office rental | office for rent auckland 50 · office space (for rent) auckland 40 · office lease auckland 30 · small office for rent auckland 20 | /office-suites | Mostly lease intent (agents, commercial property); only "small office for rent" fits well. |
| virtual office | virtual office auckland 40 · virtual office 40 · virtual office nz 30 · virtual business address auckland 10 · registered office address nz 10 | /virtual-office-auckland | Small; $108 + GST / month published (owner, 2026-12-04). |
| serviced office | serviced office(s) auckland 20 · serviced office 20 · serviced office space auckland 10 | /office-suites | Small but CPC $12: high-value buyer. |
| desks | hot desk(ing) auckland 20 (CPC $14) · dedicated desk 10 · dedicated desk near me 10 · coworking dedicated desk 10 | /dedicated-desks | "Dedicated desk" is tiny in NZ (GSC's 599 impressions are mostly overseas). Buyers say "hot desk"; we don't sell hot desks, so only use it where true ("not a hot desk"). |
| brand / local | cloud studio(s) 170 (shared with other "cloud studio" meanings) · 109 great south road epsom 50 | / , /location | Epsom-, Remuera- and "near me"-style phrases mostly below Google's 10 floor. |

## Dropped (and why)
- North Shore / Takapuna desk queries: wrong area, can't serve them.
- "claude cowork", cloud-computing queries: name collision, no business value.
- Old `/ai` URL (213 impressions): page no longer exists; not a target.

## First pages to work (must-have first; one change at a time, each needs owner approval)
1. /dedicated-desks: price + inclusions answer-first (fit ok).
2. Google Business Profile: services, categories, hours confirmed (off-site; owner).
3. /meeting-rooms: capacity, screen, half/full-day terms stated answer-first.
4. /office-suites: "serviced office" wording in title/H1 alongside "office suites".
5. /virtual-office-auckland: win on address + mail handling facts and the published $108 + GST / month price.
