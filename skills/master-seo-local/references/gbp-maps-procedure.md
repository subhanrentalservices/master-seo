# Google Business Profile and Maps: worksheets and methods

Detail for SKILL.md steps 3, 4, 9 and 10. Google's rules come from references/google.md (Business Profile guidelines, policies, local ranking, review and service-area help; Maps contribution policy). Scoring models, benchmarks and the geo-grid method come from claude-seo (MIT, agricidaniel: maps-gbp-checklist.md, maps-geo-grid.md, local-seo-signals.md, seo-maps). Vendor numbers are labelled "Study" and are not Google statements.

---

## 1. GBP completeness and compliance audit (25 fields)

Score each field: present and compliant/optimised = 2, present = 1, missing = 0 (claude-seo). Max 50; normalise to 0-100. A field that breaks a Google guideline scores 0 whatever else it has, and goes to the fix list first. Never guess a field you cannot see: write "Unknown (manual check)" (claude-seo's rule for verification status, which public data sources don't expose).

### Critical (8)
| # | Field | Compliant means (Google rule first) |
|---|---|---|
| 1 | Primary category | Passes "this business IS a"; the most specific category in the list that describes the core business (Google: categories, guidelines) |
| 2 | Additional categories | Fewest needed; each is also true as "IS a"; none for products, amenities or co-located businesses (Google). claude-seo cites BrightLocal's "about 4"; ignore the count, apply Google's "fewest" |
| 3 | Business name | Exactly the real-world name on signage/site/stationery; none of the banned additions (taglines, service, location, legal terms without proof) (Google) |
| 4 | Address or service area | Storefront: precise address with permanent signage, no P.O. box/virtual office; SAB: address hidden, up to 20 areas within about 2 hours' drive; hybrid: both, staffed during hours (Google) |
| 5 | Phone | Local number under the business's direct control, reaches this location, not premium, matches the website (Google) |
| 6 | Website URL | A page that represents this location (homepage for a single location, branch page for chains); no redirecting/referral landing pages or social pages in place of the site (Google) |
| 7 | Hours | Regular customer-facing hours, special hours for holidays, "More hours" subsets where useful; no hours if the business only operates by appointment (Google) |
| 8 | Verified | Verified, owner on a business-controlled Google Account, at least one backup owner/manager (Google: policies overview) |

### Important (8)
| # | Field | Compliant means |
|---|---|---|
| 9 | Description | Services, products, mission, history; no links, prices, promotions or gimmicky characters (Google). Length: the editor allows up to 750 characters; claude-seo suggests 250-750 with the main service and place worded naturally |
| 10 | Services | Complete list of real services with short descriptions (service menu must be complete, no "popular items" excerpt: Google menu rules) |
| 11 | Products | Only where real and eligible; prices only if true and current |
| 12 | Photos (count/mix) | Real photos of the business: exterior with signage, interior, team (with consent), work; logo and cover. claude-seo uses 10+ as the "present and optimised" mark; Google gives no number |
| 13 | Photo recency | A new genuine photo in the last 30 days (claude-seo; habit, not a Google rule) |
| 14 | Attributes | True attributes only (accessibility, payments, amenities; identity attributes only if the owner confirms) |
| 15 | Service areas (SAB/hybrid) | Cities/postcodes actually served; no radius; no whole states or countries (claude-seo reports this rule from June 2025; Google's page says up to 20 areas within about 2 hours) |
| 16 | Menu/services/booking link | Points to the business's own page, not a third-party ordering page (Google menu rule); booking links only to a real booking flow |

### Supplementary (9)
| # | Field | Compliant means |
|---|---|---|
| 17 | Posts exist | Offers/updates allowed; no unrelated contact details or links (Google) |
| 18 | Recent post | A post in the last 7 days (claude-seo cadence; conversion habit, no proven ranking effect) |
| 19 | Booking/appointment link | Present if the business takes bookings |
| 20 | Social profiles | Real profiles of the business |
| 21 | Logo | Square logo |
| 22 | Cover photo | Representative, real |
| 23 | Video | At least one genuine video |
| 24 | Review replies | Every review answered personally; report response rate (claude-seo target 80%+; this skill's rule is all) |
| 25 | Q&A / Ask features | Where the feature still exists in the region and category: owner checks questions and answers factually. Verify live before advising; Google has been changing it |

### Vertical weights (claude-seo, optional)
Multiply before normalising: home services: service areas x2, hours x1.5, photos x1.5; automotive: products x2, photos x2, services x1.5; healthcare: services x2, hours and attributes x1.5; legal: services x2, description x1.5, photos x0.5; restaurants: menu link x2, photos/booking/attributes x1.5; real estate: photos x2, social/posts x1.5. These are claude-seo judgements, not Google's.

Bands: 90-100 excellent, 75-89 good, 50-74 needs work, 25-49 poor, 0-24 critical (claude-seo).

### Compliance red flags (fix before anything else)
- Name carries keywords, location or taglines; category stuffing; P.O. box or virtual office; storefront without signage; two profiles for one location; call-centre or premium number; website field pointing at a redirect or third-party page; hours on an appointment-only business; links or prices in the description; incentivised or gated review requests; reviews from staff or family.
- Retired features still promoted on the site: "Message us on Google"/Business Messages buttons (chat and call history ended 31 Jul 2024, claude-seo), `*.business.site` links (Google's free GBP websites were shut down in 2024; claude-seo marks the details "verify live"). Scan with claude-seo's `gbp_deprecation_lint.py` or search the site source for "business.site" and "message us".
- "Google Guaranteed"/"Google Screened" badge claims: claude-seo reports both replaced by a single "Google Verified" badge in Oct 2025 (verify before stating).

## 2. Suspension and access problems

1. Identify which it is: suspended profile (shown in the dashboard), disabled profile, or restricted Google Account (every profile on it suspended) (Google: policies overview).
2. Read the cited policy; list what in the profile breaks it (name additions, address eligibility, category, duplicate, content).
3. Fix the profile to match reality first. Collect proof: signage photo, business registration, utility bill or lease at the address, branded vehicle or tools for SABs, website and stationery showing the same name.
4. Appeal through the Business Profile reinstatement flow (support.google.com/business/answer/4569145 for suspended; 9334246 for disabled). One appeal, complete evidence; repeated appeals do not help.
5. Do not create a new profile to escape a suspension: duplicates are a violation and Google may link the accounts.
6. Ask the owner before any appeal: it involves business documents and an owner login.

Prevention: owner logs in at least monthly (inactive owners can lose access); two owners on business-controlled accounts; agencies and staff as managers, not primary owners; record every change with date.

## 3. Review audit

Data: the profile's reviews (GBP dashboard export, or an OpenSEO/DataForSEO reviews call if connected and within budget).

1. Reviews per month for the last 6-12 months. Flag any gap of 3+ weeks (claude-seo, citing Sterling Sky's "18-day" observation that rankings dipped after about 3 weeks without a new review: Study, not Google).
2. Star distribution: healthy is skewed to 5 but not uniform. Google itself notes a mix of positive and negative reviews often reads as more trustworthy.
3. Response rate and median response time; list unanswered reviews.
4. Themes: words customers use (feeds service-page copy and FAQs; hand off to marketing-skills `customer-research`).
5. Compare with 3-5 map-pack competitors: count, average, last-90-days velocity.
6. Cross-platform: Facebook, Yelp/Trustpilot/vertical sites where customers in the country actually look.

Benchmarks to quote only as attributed vendor studies (claude-seo, local-seo-signals.md): ~10 reviews as a visible threshold (Sterling Sky); BrightLocal LCRS 2026: 74% of consumers care only about reviews from the last 3 months, 68% use only 4+ star businesses, 31% only 4.5+.

### Fake-review signals (flag a review that matches 2 or more; claude-seo)
- Several reviews on one day or hour; reviewer with one review or a thin history; reviewer location inconsistent with the business; 5-star-only spike against the baseline; near-identical wording; volume spike with no marketing cause.
- Use it on your own profile (attack or bought reviews) and on competitors (to report, never to copy).

### Reporting
- Single review that breaks policy (off-topic, conflict of interest, fake, personal info, offensive): flag it from the profile manager (Google: report inappropriate reviews). Keep a log: date, review, policy, outcome.
- Competitor spam (fake listing, keyword-stuffed name, fake reviews): suggest an edit on Maps for factual errors; for repeated abuse use Google's Business Redressal Complaint Form (find the current link from the Business Profile help centre). Evidence only, no retaliation reviews (posting on a competitor's profile to undermine it is itself prohibited).

## 4. Geo-grid rank tracking and Share of Local Voice (claude-seo method)

Why: map rankings change street by street because distance is one of Google's three local factors; one rank number from one location is misleading.

### Grid
- Centre: the business's map-pin coordinates (SAB: the verification address, which claude-seo reports still drives ranking even when hidden).
- Spacing = 2 x radius / (grid size - 1). Latitude offset (degrees) = km / 111.32. Longitude offset = km / (111.32 x cos(latitude)).
- Sizes: 3x3 at 2 km (quick snapshot), 5x5 at 3 km (dense urban), 7x7 at 5 km (default), 9x9 at 8 km (suburban), 13x13 at 15 km (rural or large metro). Radius guide: dense urban 2-5 km, suburban 5-10 km, rural 10-25 km. Keep the grid inside the area the business really serves.
- Keywords: 2-3 per scan: the main service ("[service]"), a brand + place check, and one high-intent variant ("emergency [service] near me"). Same keywords every scan.
- Query each point as a mobile Maps search (depth 20) and record the business's position (or "not in top 20").

### Metrics
- **SoLV = points where the business is in the top 3 / total points x 100.** Bands: 80-100 dominant, 60-79 strong, 40-59 moderate, 20-39 weak, 0-19 critical.
- Average rank (count "not found" as 21); visibility score (top 3 = 3 points, 4-10 = 1, else 0); weakest compass quadrant (N/E/S/W) to explain gaps.
- Competitors: who holds the top 3 at the points you lose; note their primary category, review count and velocity.

### Cost and running it
- Paid APIs: 7x7 x 1 keyword = 49 Maps queries (claude-seo estimates about US$0.10 live / US$0.03 standard queue on DataForSEO). Always show the estimate and ask the owner before running; respect any budget cap. Monthly is enough; weekly only after a change worth watching.
- If an OpenSEO MCP is connected, `get_local_rank_grid` does the same; the `local-seo` skill wraps it.
- **Free manual check (rough):** Chrome DevTools > More tools > Sensors > Location override, set each grid point's coordinates, open google.com/maps in a signed-out window and search the keyword; record position. Personalisation and IP location can still leak in; use it for direction, not decimals. 3x3 is practical by hand.

### Reading results
- Strong centre, weak edges: normal distance decay; widen relevance and prominence (categories, services, reviews, links) rather than adding pages per suburb.
- Weak even at the centre: relevance or trust problem (wrong primary category, suspended/filtered profile, very few reviews, name/address inconsistencies). Check the filter: search the exact business name; if it is missing for the category search but present for the name, it may be filtered as a near-duplicate of another listing at the same address.
- Compare scans only with the same grid, keywords and device. Log GBP changes with dates so a later scan can be read against them.

## 5. Competitor radius mapping

- Free: geocode with Nominatim (1 request per second, a real User-Agent, cache results, no bulk), list same-category businesses from OpenStreetMap via Overpass (tags such as `shop=car_repair`, `craft=*`) or Geoapify Places (free daily credits, caching allowed). OSM coverage varies by country (claude-seo).
- Paid: Maps SERP top 20 for the main keyword at the business pin; compare primary category, additional categories, rating, review count, review velocity, photos, attributes, hours. Density = competitors per km² within the grid radius.
- Output: who you compete with at each grid point, what they have that you lack (only truthful gaps are actions: e.g. a missing real service in the services list, missing holiday hours, slow review replies).
- Google Maps Platform data: its terms allow storing only place IDs, and coordinates for at most 30 days (claude-seo); don't build a scraped database.

## 6. Local scoring model (claude-seo) with a limitations section

Weights: GBP signals 25%, reviews and reputation 20%, local on-page 20%, NAP and citations 15%, local schema 10%, local links and authority 10%. Score each Full / Partial / Low. The weights are claude-seo's judgement, broadly echoing vendor surveys; Google publishes no weights.

Every report ends with "What we could not measure": e.g. geo-grid rank (no scan run), GBP Performance data (no owner access), full backlink data, live pack positions, verification status; and the tool that would fill each gap.

## 7. Review reply frameworks (write each reply fresh; never paste one template to every review)

- **Positive:** thank by first name, mention the specific job or detail they raised, add one useful fact if relevant (aftercare, warranty terms that are verified), sign with a name. No offers or promotions (Google: conversational, not promotional).
- **Negative:** acknowledge, apologise where appropriate, state facts calmly without private details, explain what you can and cannot do, give a direct contact to resolve offline, sign with a name. Never argue, never reveal anything about the customer's job, claim, health or finances. Route to the owner before posting when it involves a dispute, legal, insurance, injury or regulator issue (marketing-skills).
- **Suspected fake:** short, neutral public reply ("We can't find a record of this visit; please call us on [number] so we can look into it") and flag it; no accusations.
- **Regulated sectors:** healthcare replies must not confirm someone is a patient; legal replies mind privilege (claude-seo). Check the country's privacy law.
- **Crisis (viral complaint):** first hour: confirm facts, one spokesperson, a short holding statement with a time for the next update; legal advice before admitting fault where injury, regulators or litigation are involved (marketing-skills `public-relations`).
