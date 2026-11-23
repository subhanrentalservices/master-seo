# Changelog: master-seo-local

## 2026-10-26 upgrade (REQ-044): Google-checked, GBP procedure built

Inputs: Google documentation fetched 2026-10-26 (Business Profile guidelines, policies overview, categories, service areas, local ranking, review tips; Maps contribution policy pages; LocalBusiness and review-snippet structured data; spam policies; AI optimization guide; docs changelog; ranking updates dashboard), Google Search Central video notes (batches 1-7), claude-seo gap file and _new-topics, marketing-skills gap file and _new-topics.

### Counts
| | Count |
|---|---|
| Techniques before | 40 (A1-A10, B1-B4, C1-C3, D1-D4, E1-E6, F1-F9, G1-G4) + 9 Avoid (X1-X9) |
| Kept as they were (some now cite Google) | 29 |
| Corrected | 11: B1, B4, C1, C2, C3, D1, E1, F4, F7, G2, G3 |
| Added | 46: E7-E8, F10, H1-H19 (GBP procedure), I1-I6 (reviews), J1-J4 (maps visibility), K1-K5 (local schema), L1-L3 (local AI), M1-M6 (site, conversion, detection) |
| Moved to / added in Avoid | 18 new rows (X10-X27); 4 of them retire advice the skill itself gave (X10 "add other relevant categories", X13 "links to key pages" in the GBP description, X24 "HARO closed 2024", X25 national KD/DR and citations as pack levers); X3, X7, X8 widened with dates |
| Techniques after | 86 + 27 Avoid rows |
| New reference files | google.md, gbp-maps-procedure.md, changelog.md |

### Most important corrections
1. **Categories:** Google says use the fewest categories that describe the core business, most specific first, and that category edits may trigger re-verification. The old "then add other relevant categories" and claude-seo's "3-5 / about 4" are replaced.
2. **Local ranking factors:** Google's stated factors are relevance, distance and prominence (prominence includes links to the business and review count/ratings); nobody can pay for better local ranking. The old list counted reviews as a fourth factor; vendor factor weights are now labelled Study.
3. **Review requests:** beyond "no incentives, no gating", Google's Maps policy bans pressuring customers on the premises, staff review quotas, asking for specific content or for a staff member to be named, and conflict-of-interest reviews (staff, family, contractors). Review link/QR code is Google's recommended route.
4. **GBP fields:** the description allows no links, prices or promotions (the 2018 tutorial's "links to key pages"); appointment-only businesses shouldn't list hours; phone must be local, controlled and non-redirecting; service areas are up to 20 named areas within about 2 hours' drive, never a radius.
5. **LocalBusiness schema:** Google's doc (updated 2026-09-08, not Dec 2025 as claude-seo dated it) recommends geo with at least 5 decimals and telephone with country code; review/aggregateRating only for sites that review other businesses, so the claude-seo/marketing-skills "reviews page with AggregateRating" pattern is wrong for a business's own site. Since 24 Jul 2026 fake or undisclosed incentivised reviews are barred from pages and markup.

### Other corrections and additions
- Google My Business → Google Business Profile (2021); Mobile-Friendly Test retired Dec 2023; Structured Data Markup Helper retired; FAQ rich results gone 7 May 2026; VehicleListing removed from tools 9 Sep 2025.
- HARO: Connectively (renamed HARO) closed Dec 2024; the HARO name was relaunched under new ownership in 2025 (verify).
- Doorway rule now cites Google's wording (pages targeted at regions or cities that funnel to one page); swap test added.
- Local AI: Google says Business Profile helps AI-response visibility; llms.txt and bought mentions don't help in Google; spam policies apply to AI responses.
- Removed GBP features to clean off sites: chat CTAs (ended 31 Jul 2024), business.site links, Google Guaranteed/Screened claims (claude-seo; verify).
- New methods: 25-field GBP audit with compliance-first scoring, suspension diagnosis and appeal, review audit and fake-review rules, geo-grid with SoLV (plus a free DevTools manual version), competitor radius mapping, local score with a "could not measure" section, reply frameworks, crisis routine, NAP severity grading, conversion and tracking rules.
- SKILL.md rewritten as a 12-step operating procedure with SEO Auditor bridge commands, free fallbacks, owner-decision list and hand-offs.

### Not placed (judged out of scope or unverifiable)
- claude-seo's 2026 GBP API additions (review media URLs, recurring post scheduling, reply-state moderation, invitation Place ID): developer API detail; no workflow here uses the API.
- claude-seo FLOW local prompt templates: generic scaffolds, low value.
- "Local Lists" (Local Gems, Trending, Top List) in packs and Google Food Ordering's end (Jun 2024): reported by claude-seo only; no action attached.
- Vertical directory lists (US automotive, legal, healthcare) and DealerRater syndication: US-centric; the procedure says to use the country's own directories.
- Search Console impressions/position reporting anomaly (13 May 2025 - 27 Apr 2026, per claude-seo): not found in the fetched Google docs; not cited.
- Aggregator and supplier units for local business queries (Google changelog, Sep 2026): regional feature; recorded in google.md only.

## 2026-10-27 second pass (Google video notes batches 8-32)

Inputs: Google Search Central video notes batches 8-32 plus the Whisper-transcribed set, sorted into gdigest parts A-E (local.md). Items flagged as a note-taker's comment, inference or "notes on" were checked against the fetched Google docs (LocalBusiness, search gallery, review snippet, Event, image best practices, multi-regional sites, site move, crawl budget) before use.

### Counts
| | Count |
|---|---|
| Items read (88 notes + 21 audit-tool ideas) | 109 |
| Skipped as covered (incl. 1 out of scope: About-page titles, master-seo-content; 1 unverified inference: SafeSearch on crash photos, recorded in claims.md only) | 56 |
| Added | 46, merged into 15 new techniques (A11, A12, D5, D6, D7, E9, E10, H20, K6, M7-M11) and extensions to G3, H7, H13, I5, K1, M3, M4, M6 and SKILL.md Steps 1-8 and 12 |
| Conflicts resolved | 2 (server location as geotargeting signal; "LocalBusiness is not a rich result"), both in favour of the docs; recorded in claims.md Part 3 |
| Moved to Avoid | 5 items (Google+ Local, Apple Maps via Yelp, "website only if needed", 2014 mobile statistics, shared-hosting myth); new Avoid rows X28-X34 (X32 crawl budget and X33 server location come from added/conflict items) |

### Most valuable additions
1. Name and service self-check plus the Search Console branded/non-branded split as a baseline step (M7).
2. Exact full place names in titles and headings, wired to `align <id>` (A11).
3. Reading local data correctly: low CTR at top position on info queries, out-of-area leads, 1-2 week wait after small changes (M8).
4. Review stars are ineligible even through embedded third-party widgets; never re-post reviews across platforms (I5).
5. Small-business upkeep and domain moves: auto-updates, blocked internal search URLs, shared hosting and crawl budget as non-issues, 301s kept at least a year, `lost <id>` after a move (M9, M11).
