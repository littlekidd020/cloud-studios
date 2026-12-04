# Entity card: Cloud Studios

**One line:** Cloud Studios is a quiet serviced office and coworking space at 109 Great South Road, Epsom, Auckland,
near Newmarket, offering private office suites, dedicated desks, a meeting and training room, and virtual office services.

**Category (one semantic cluster):** serviced office · coworking space · shared workspace · flexible office (Auckland).
Off-cluster (defects if a listing says it): cloud software, recording/photo studio, event venue, co-living.

**Differentiators that are true and checkable:** small and low-density (five private suites); Epsom location near
Newmarket and Remuera; on-site meeting/training room with 65-inch interactive display; part-time desk from $300 + GST;
5.0 Google rating (35 reviews, GBP, 2026-12-02; not to be put in schema).

## Knowledge Graph check (2026-12-05, manual, Google NZ, unpersonalised)
- **Entity exists, one id:** `kg:/g/11yvkvfdnp` (the Business Profile; `/g/` = created after 2015). Searching
  "Cloud Studios" shows its local panel; `google.com/search?kgmid=/g/11yvkvfdnp` opens the same panel. No second
  Cloud Studios id on the page, so not split.
- **Panel:** category "Coworking space in Auckland"; address, phone 09 218 8670 and hours match the site; owner
  description present ("serviced office and coworking space located in Epsom ... near Newmarket"); Products list the
  meeting room ($60), private offices and coworking. Profiles linked: Facebook, Instagram (no LinkedIn).
- **Same-name things in the results:** cloudstudios.online (a Berlin product studio) and "Cloud Studio" (an IoT
  platform on GetApp). Disambiguate by always pairing the name with Epsom / Auckland / coworking.
- **Gap (fixed 2026-12-05, see changelog):** the site's Organization JSON-LD has `hasMap` pointing at this id but no `sameAs`. Adding `sameAs`
  (Instagram, Facebook, LinkedIn, the Maps cid URL) ties the website to the same entity. The `contact.maps` URL still
  carries the old "Cloud Studios 雲間" slug; a `maps.google.com/?cid=14328732366073356675` link is cleaner.
- `kg.py` (API) not run: no `KG_API_KEY`. Re-check monthly.

## Topic map → URL owner
| topic | sub-topics | URL |
|---|---|---|
| Serviced / private offices | small team offices, furnished office Epsom, flexible terms | /office-suites |
| Dedicated desks | part-time desk, full-time desk, desk near Newmarket | /dedicated-desks |
| Meeting & training rooms | room hire hourly/half/full day, training room 12–20 people | /meeting-rooms |
| Virtual office | business address Auckland, mail handling | /virtual-office-auckland |
| Training / private sessions | workshops, presentations | /experiences |
| Location | Epsom, Newmarket, parking, transport | /location |
| Prices (all services) | one comparison table | none yet (candidate /pricing) |

## What we do NOT cover / do
- Not a CBD, North Shore or Takapuna space: don't target those queries.
- No hot-desk / day-pass product on the site: don't claim one.
- Virtual-office price: $108 + GST / month, published on the site and Office Hub (owner decision 2026-12-04, replacing "keep private" from 2026-12-02).
- No opening hours, response times, ratings or reviews in schema or copy unless confirmed and visible.
