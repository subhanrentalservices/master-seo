---
name: master-seo-local
description: "Local SEO operating procedure: Google Business Profile setup, compliance audit, suspension recovery, categories, hours, service areas, policy-safe reviews and replies, fake-review reporting, geo-grid map-pack tracking (Share of Local Voice), NAP and citations, LocalBusiness schema, local links, service and branch pages, local AI answers. Use for \"local SEO\", \"Google Business Profile\", \"GBP\", \"map pack\", \"geo-grid\", \"Google reviews\", \"citations\", \"NAP\", \"near me\", \"service area\", \"GBP suspended\"."
---

# Master SEO: Local

## 1. What this skill is

An operating procedure Claude runs end to end for local search: diagnose, decide, change, verify, log, measure. Built from five sources, in this order of authority:
1. **Google's documentation** (fetched 2026-10-26): Business Profile guidelines, policies, categories, service areas, local ranking and review help; Maps contribution policy; LocalBusiness and review-snippet structured data; spam policies; AI optimization guide. Summarised with URLs in `references/google.md`. **Google wins every conflict.**
2. **Google Search Central videos** (Search Relations team notes).
3. **Brian Dean (Backlinko) and Ahrefs videos** (545 videos): keyword research, SERP reading, citations, local links. Thin on GBP (one 2018 tutorial); the GBP procedure below comes from Google's docs.
4. **claude-seo** (MIT, agricidaniel): GBP 25-field audit, geo-grid and Share of Local Voice, review intelligence, local schema, vendor ranking studies.
5. **marketing-skills** (MIT, Corey Haines): schema wiring, small-business site structure, conversion, review-reply and crisis routines.
Where Google is silent, take the more conservative, evidence-backed position and say so. Vendor numbers are "Study", never Google facts (`references/claims.md`).

## 2. Operating procedure

### Step 0. Set up (output: tool status line)
- SEO Auditor running? `node <skills>/master-seo/scripts/seo-auditor.mjs projects`. If it answers, note the project id; if not, use the free fallbacks named in each step (Search Console, URL Inspection, Rich Results Test, Schema Markup Validator, PageSpeed Insights, Bing Webmaster Tools, Google search operators, the GBP dashboard).
- Access check: who owns the Business Profile, Search Console, GA4, Bing Places, Apple Business Connect. Missing access = **ask the owner** (logins are owner-only).
- Paid data (DataForSEO, OpenSEO credits, rank-grid scans): show the estimate and **ask the owner** first; respect any budget cap.

### Step 1. Lock the facts and the business model (output: fact sheet + model)
1. Fact sheet: exact real-world name (as on signage), address, phone, hours (incl. holiday rules), service area, real services, verified differentiators, owner-approved claims, the online goal and what counts as a conversion (call, form, visit, booking) (Google video: Maile Ohye, 2014). The only facts allowed anywhere: profile, site, schema, listings, replies, outreach. Unknown facts stay out until the owner confirms them.
2. Eligibility (Google docs: policies overview, guidelines): in-person contact with customers during stated hours; no P.O. box, virtual office or unstaffed co-working desk; storefronts need permanent signage; lead-gen and online-only businesses are ineligible. If ineligible, say so; no workarounds.
3. Model: **storefront** (address shown), **service-area** (address hidden, up to 20 cities/postcodes, no radius, within about 2 hours' drive), **hybrid** (address shown plus service area, staffed during hours; Google's own example is a repair garage with roadside service), **multi-location** (one profile per real, staffed location). Detect from the site too (claude-seo): street address, map embed and "visit us" = storefront; "we come to you", `areaServed` without `streetAddress` = SAB; both = hybrid. Note the vertical (auto, legal, health, trades, food, real estate): it changes categories, schema subtype, directories and reply rules.

### Step 2. Baseline (output: dated baseline note; nothing changes before this exists)
- **Site:** `node <skills>/master-seo/scripts/seo-auditor.mjs report <id>` (health, top issues, GSC quick wins, decay, query gaps), then `issues <id>` and `align <id>`. Fallback: Search Console Performance (queries with city/"near me" terms, pages), Page indexing, URL Inspection on the homepage and service pages.
- **Profile:** GBP Performance for the last 6 months (searches by query, views, calls, website clicks, directions, bookings); export or copy reviews.
- **Map visibility:** a geo-grid scan for 2-3 keywords (method and free manual version in `references/gbp-maps-procedure.md` §4). Record SoLV, average rank, weakest quadrant, top-3 competitors.
- **Reviews:** review audit (§3 of the same file): monthly velocity, 3-week gaps, rating distribution, response rate, themes.
- **NAP:** page vs JSON-LD vs profile vs Tier 1 listings (Step 9).
- **Name and service self-check** (techniques M7): name and domain search, "near me" and service + place queries, Search Console branded vs non-branded split (Google video: John Mueller, 2025-2026). Ask recent customers what they searched and where (G3).
- Write a "what we could not measure" list (claude-seo): e.g. no profile access, no grid scan, no backlink data.

### Step 3. Business Profile compliance and completeness (output: scored audit + fix list; full worksheet in `references/gbp-maps-procedure.md` §1)
Fix compliance breaches first (they risk suspension), then completeness. Every rule below is Google's unless marked.
1. **Name**: real-world name only. Remove taglines, service words, locations, phone numbers, legal terms without proof. Vendor surveys rank keyword names highly (claims.md); Google's guidelines win: never add them; report competitors who do.
2. **Categories**: primary = most specific category that completes "this business IS a"; additional = the fewest true ones; none for products, amenities or co-located businesses. Category edits can trigger re-verification: change deliberately, one at a time, and log the date.
3. **Address/service area**: per Step 1 model; one profile per location; pin on the entrance; find duplicates (search name, phone, address in Maps) and request removal or merge.
4. **Phone**: local number reaching this location, under the business's control, not premium, no redirecting/referral numbers. **Website**: the page representing this location (homepage for one location, branch page for chains); add UTM parameters so GA4 separates profile traffic.
5. **Hours**: regular customer-facing hours; special hours set before every public holiday; "More hours" only as subsets; appointment-only businesses list no hours; temporarily closed when shut, with the site kept online plus a banner (Google video: John Mueller, 2020). Site, schema and profile hours identical.
6. **Description**: services, products, mission, history; no links, prices or promotions. Use the true positioning line; up to 750 characters.
7. **Services/products/menu**: the complete set of real services with short descriptions; products and prices only if true; menu or booking links to the business's own pages.
8. **Attributes**: only true ones; identity attributes only on the owner's word.
9. **Photos/video**: real photos of this business (exterior with signage, interior, work, team with consent, logo, cover); no stock or copied images; no customer faces or personal data without consent. Geotagging does nothing (claude-seo): skip it.
10. **Posts**: offers and updates are allowed in posts (never in name or description); no unrelated contact details or links; link each post to the matching page with UTM. Conversion tool, not a ranking lever; cadence is the owner's choice. Field-tested workflow (2026-11): (a) **audit old posts first**: years-old offer posts with prices or warranties the business no longer confirms stay visible under Updates; list them for the owner to delete or edit. (b) One post = one article or service page: hook as the first line, 3-5 sentences of verified facts from that page, button "Learn more" to the page with `utm_source=google&utm_medium=organic&utm_campaign=gbp-post&utm_content=<slug>`; curl every link for 200. (c) Keep phone numbers and prices out of the text (frequent rejections; the profile already shows the phone; use "Call now" if calls are the goal). (d) Image: a real photo if one exists; otherwise a branded graphic (logo, short headline, address, brand colours; no fake "our workshop" photo, no price, no phone) rendered from HTML with Playwright at 1200x900 (4:3), with every headline checked to fit on its line; never an AI or stock photo passed off as the business. The post form is a cross-origin frame (no file input reachable): render a screen-sized version with the design centred, open it in a tab and drop that screenshot onto the drop zone. Old Offer posts past their end date are already hidden from customers and can't be turned into Updates: replace them with new Updates rather than re-running a fake offer. (e) Spread posts out (e.g. every 3 days, "Schedule this post") instead of five at once. (f) Publishing is an outward-facing write: harness safety checks may block the final Post click even with owner approval, so save the drafts as an owner document (text + link + date) and leave the first one filled in the editor.
11. **Retired leftovers on the site**: "Message us on Google" chat buttons (chat ended 31 Jul 2024), `*.business.site` links, "Google Guaranteed/Screened" claims (claude-seo reports a single Google Verified badge since Oct 2025; verify). Q&A: verify the feature still exists in that region and category before advising.
Making the edits needs the owner's login: prepare exact field values in a change sheet and **ask the owner** to apply or approve them. Record each with date.

### Step 4. Protect the profile (output: access and monitoring routine)
- Two owners on business-controlled Google Accounts; staff and agencies as managers. The owner logs in at least monthly (inactive owners can lose access; Google docs). Search Console the same: business-owned account, old owners and verification tokens removed (Google video: John Mueller, 2017).
- Knowledge panel: managed through the profile for a local business; claim it only for entities without one (techniques H20).
- Weekly: check for Google-applied or user-suggested edits (name, category, hours, phone, website); reject wrong ones; keep site and listings consistent so other sources agree.
- **Suspended, disabled or missing from the pack?** Run the diagnosis in `references/gbp-maps-procedure.md` §2 and techniques J4: name search (present for name, absent for category = filter or relevance; absent for name = suspension/disable/unverified), policy notices, recent category edits, duplicates, update dates on the Search status dashboard. Fix to reality, one evidence-backed appeal; **never create a new profile to escape a suspension**. Appeals need owner documents: **ask the owner**.
- Competitor spam: suggest edits for factual errors, flag fake reviews, use the Business Redressal Complaint Form for repeated abuse; never post on a competitor's profile.

### Step 5. Reviews (output: request system, reply routine, monthly review audit)
**Requests (Google docs: prohibited content; tips to get more reviews).** Ask every customer the same way after the job using the Google review link or QR code. Never: incentives of any kind (discounts, draws, gifts, staff bonuses tied to reviews), gating or selective asking, pressure on the premises, staff quotas, suggested wording, asking customers to name a staff member, reviews from staff, family, contractors or anyone with a conflict of interest. Check the country's consumer law too.
**Replies.** Every review, personal not templated, short, no promotions, no private details; move complex cases offline; acknowledge mistakes honestly; owner approval before replying to disputes, legal, insurance, injury or regulator matters. Healthcare and legal have extra privacy limits. Frameworks: `references/gbp-maps-procedure.md` §7. Internal target: replies within 24-48 h; report response rate.
**Monitoring.** Monthly velocity and 3-week gaps (Sterling Sky Study: rankings dipped after about 3 weeks without a review), distribution, themes (feed service-page wording), competitor comparison. Fake-review check: 2 of 6 signals (same-day bursts, one-review accounts, far-away reviewers, 5-star spike, near-identical text, unexplained volume) → flag and log.
**On the site.** Show real reviews with source and date; no self-serving review or aggregateRating markup about your own business, embedded third-party widgets included (only sites reviewing other businesses qualify; Google docs, review snippet 2026-09-08). Never re-post reviews from one platform onto another (Google video, 2014).
**Crisis** (viral complaint): facts, one spokesperson, holding statement, next-update time, legal advice before admitting fault (marketing-skills).

### Step 6. Keywords and the local SERP (output: keyword sheet with intent and page decision)
1. Service inventory from real services; expand via competitors' menus and keyword tools (country set); customer phrasing from autocomplete, reviews and calls; a local competitor's organic keywords with brand excluded [video].
2. Confirm local intent: map pack or local results on the SERP. Local volumes are country-wide and bucketed: prioritise relatively and by Search Console impressions [video].
3. Check SERPs from the target location and device (signed-out window plus location setting; or the geo-grid). Note pack, ads, PAA, AI Overview; estimate organic share before forecasting.
4. Page decision by reading the top 10: variant-specific results → its own service page; generic → the broader page; DIY/no pack → guide or nothing. All pack and directories → profile and citations first.
5. Weak SERPs (classifieds, thin or over-optimised pages, aggregators) are openings.
6. Use the exact, full place names people search; partial matches don't count (Google video: Paul Haahr, 2019). Content about real local needs beats generic topics (Google video: Danny Sullivan, 2026; techniques A11-A12).
Auditor: `align <id>` (searches missing from title/H1, merge candidates), `serp <id>` (stored SERP features; buys nothing). Hand off deep research to master-seo-keyword-research.

### Step 7. Site: homepage, service pages, branch pages, conversion (output: page briefs and edits)
- Single location: homepage targets "service + city" in title, H1 and natural copy; NAP in the homepage and site-wide footer identical to the profile; address and hours on an easy-to-find page (Google video); real reviews.
- One page per real service: talking points the ranking pages cover (method, duration, durability, cost only if verified, PAA); title = service + location + true differentiator + brand; a clear next step.
- **Conversion** (marketing-skills): above the fold say what, where and the primary action (`tel:` link and/or short form) with verified trust signals beside it; CTA text says what happens and promises only true things; form with the fewest fields, visible labels, reply-time expectation and a phone alternative; sticky call/enquiry CTA on mobile; track call clicks, form starts and submits as key events. Embedded map: reinforcement only, lazy-loaded.
- Cognitive walkthrough of the enquiry/booking flow as a first-time visitor (Google video, 2024); booking must work end to end (AI agents may use it).
- Structure: flat, 1-2 levels; service pages within 3 clicks; descriptive internal links; obvious contact/services/booking links (they help sitelinks; Google video, 2019).
- Real work photos with descriptive titles, captions, file names and alt text; stock is decoration only (techniques D5). Menus and price lists in HTML; any PDF has selectable text and links back (D7).
- Retiring a page: 301 to a true replacement, else 404/410 plus internal links and sitemap entry removed (D6); `node <skills>/master-seo/scripts/seo-auditor.mjs lost <id>` lists lost URLs worth a 301. Domain move: M11.
- Upkeep for small sites: auto-updated CMS/plugins or managed hosting, internal search URLs blocked, images and unused JavaScript before CDNs; shared hosting and crawl budget are non-issues (M9).
- **Branch pages only for real branches** (doorway policy, Google spam policies 2026-08-28). Swap test: if replacing the city name leaves the page true, it is a doorway. Single-location and SAB businesses cluster place variants on one strong page; no suburb, "near me" or city-swap page sets.
- Location-personalised content: never geo-block non-local IPs (Googlebot crawls mostly from the US) and always serve a sensible default when the location is unknown (Google video).
- Verify every change: render the page on a phone width, URL Inspection (live test), then log it: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> content "<summary>" <url>`.

### Step 8. Local structured data (output: validated JSON-LD)
Google LocalBusiness doc (2026-09-08): required `name` and `address` (full PostalAddress); recommended `geo` (≥5 decimals, matching the pin), `openingHoursSpecification` (matching the profile, special hours with validFrom/validThrough), `telephone` with country code, `url` of the location, `image`, `priceRange` (<100 characters, only if a true range is published), `department`. Most specific true subtype (e.g. AutoRepair, AutoBodyShop, Dentist, LegalService not Attorney); multiple types as an array. One `@graph` with Organization/LocalBusiness (`@id` like `https://domain/#business`), WebSite, BreadcrumbList; pages reference the business by `@id`; `sameAs` to the Maps/profile URL and real social profiles (marketing-skills, claude-seo). Multi-location: one LocalBusiness per branch page with its own `@id`, geo, phone, hours, linked to the Organization. SAB with a hidden address: don't publish the address in markup; use `areaServed` and accept that the rich result may not show (conservative; Google is silent). No self-serving review markup. JSON-LD in server HTML. Events: `location` Place with venue name and full street address, not just the city (Google docs: Event; K6).
Validate: Rich Results Test, Schema Markup Validator, URL Inspection. Log with kind `schema`. Hand-offs: marketing-skills `schema` or claude-seo `seo-schema` for drafting.

### Step 9. Citations and NAP consistency (output: citation tracker: site, URL, NAP status, action)
1. Triangulate NAP: visible page vs JSON-LD vs profile vs each listing; severity name = Critical, address = High, phone = Medium (claude-seo).
2. Tier 1 first: Google Business Profile, Bing Places, Apple Business Connect, Facebook, plus Yelp where customers in that country use it; then the country's core citation sites and data aggregators that operate there, chamber/association directories, the vertical's niche directories, and every directory on page one for the target terms.
3. Competitors' legitimate listings: Link Intersect "links to any", or free `"competitor name" "phone" -site:competitor.com`; click through; list only where customers look.
4. Complete each listing fully and identically; fix outdated third-party descriptions (AI tools repeat them).
5. Expect trust and consistency, not rankings: Google's prominence wording names links to the business and reviews, not directory counts.
Paid listings are advertising: **ask the owner**; qualify any paid link.

### Step 10. Local links and mentions (output: prospect list scored on topical relevance, local relevance, authority)
Cheapest and safest first [video]: memberships and sponsors the business already has; chamber and "city + niche + association" directories; competitors' shared links; local resource pages (`intitle:resources <suburb>`, `inurl:resources <city> <niche>`); local "best [service] in [city]" articles and the sources AI answers cite (pitch honestly, nothing paid or exchanged); referral partners in neighbouring trades (no swap pages, disclose fees); a genuinely useful local resource; local press and podcasts via the country's journalist-request services; one local forum under the disclosed business name; real sponsorships. Google says inauthentic mentions don't help its AI features. Outreach, sponsorships and new accounts: **ask the owner**. Hand off execution to master-seo-links.

### Step 11. Local AI answers (output: AI visibility note with evidence)
- Google says Business Profile helps visibility in AI responses; keep it complete and current (AI optimization guide, 2026-07-10). No llms.txt, chunking or special markup for Google.
- Other assistants use other sources (claude-seo): Bing Places (Copilot, ChatGPT search), Apple Business (Siri), Yelp and aggregators; claude-seo cites a study that ChatGPT doesn't read GBP. Keep them consistent.
- Reported 2026 features (claude-seo; verify per country): Ask Maps (Gemini in Maps) and agentic calling/booking: accurate hours, services and phone answering matter because an agent may act on them.
- Measure: Search Console Generative AI performance report; self-reported source at enquiry ("what did you type?"); dated prompt checks with screenshots; "not measured" where no access. Hand off to master-seo-ai-search.

### Step 12. Log, measure, iterate (output: monthly local report)
- Log every site change (`log <id> ...`; kinds title|content|links|technical|schema|new-page|redirect|other) and every profile change (kind `other`, URL = the page the profile links to). Read effects later with `changes <id>`.
- Weekly: profile edits check, new reviews replied, `trends <id>` for drops. Monthly: GBP Performance, geo-grid rescan (same grid, keywords, device), review audit, `report <id>`, `decay <id>`, `links <id>`. Quarterly: citation tracker, competitor radius (J2), category and services review, holiday hours for the next quarter.
- Read the data with care (techniques M8): top position with low CTR on name/info queries often means the SERP already answers it; out-of-area leads mean refocusing pages, judged by qualified enquiries; small content changes show in about 1-2 weeks, so log, wait, then compare (Google video, 2022-2025). Being a bit better than local competitors is enough (Google video, 2020).
- Read drops against update dates (Search status dashboard: e.g. Sep 2026 spam update 24 Sep - 8 Oct; May 2026 core 21 May - 2 Jun) and against your own change log before acting. Wait for a rollout to finish.
- Report: what changed, evidence, what moved (calls, direction requests, website clicks, form leads, SoLV, review velocity), what we could not measure, next actions, owner decisions needed.

## 3. By site type

- **Local service business (single location or SAB):** the whole procedure. Homepage targets "service + city"; one page per real service; no suburb pages; the profile, reviews, citations and local links carry the pack. Hybrid garages, clinics and trades: address shown plus a service area only if staffed in hours.
- **Multi-location chain:** one profile per real staffed location; same name and main category across locations unless the real-world name varies (Google); branch pages with unique detail and their own schema; locator pages crawlable (server-rendered URL per location); per-branch grids and review audits.
- **E-commerce with stores:** profile per store; in-store products or local inventory via Merchant Center where eligible (Google video); "near me" visibility through local inventory, not near-me page sets. Online-only stores get no profile.
- **SaaS:** no Business Profile unless customers are met in person at an office during stated hours; otherwise use Organization schema and master-seo-saas. Local tactics rarely apply.
- **Content / blog and affiliate / directories:** no profile for the site itself. Local guides can rank on their usefulness; marketplaces may build location pages only with real local inventory behind each page; directory or sister-site networks drift into doorway abuse. Directories that publish reviews of other businesses may use LocalBusiness review markup, following the review-snippet rules.

## 4. Checklists

**Profile (monthly)**
- [ ] Fact sheet current; profile, site, schema and listings match it exactly
- [ ] Eligible; correct model (storefront/SAB/hybrid); one profile per location; no duplicates
- [ ] Real-world name; most specific primary category; fewest true additional categories
- [ ] Phone local and controlled; website = location page with UTM
- [ ] Hours exact; holiday hours set ahead; no hours if appointment-only
- [ ] Description without links, prices or promotions; services complete; attributes true
- [ ] Real recent photos; posts link to matching pages; retired-feature leftovers removed from the site
- [ ] Two owners; owner logged in this month; suggested edits reviewed
**Reviews**
- [ ] Same request to every customer via link/QR; no incentives, gating, quotas, scripts or conflicted reviewers
- [ ] All reviews answered personally; sensitive ones owner-approved; response rate reported
- [ ] Velocity, gaps, fake-review signals checked; violations flagged and logged
**Site and schema**
- [ ] NAP in footer and contact page identical; address and hours easy to find
- [ ] One page per real service; branch pages only for real branches (swap test passed)
- [ ] Mobile call/enquiry CTA visible; calls and forms tracked as key events
- [ ] LocalBusiness JSON-LD: subtype, PostalAddress, geo ≥5 decimals, hours, phone with country code, @id, sameAs; no self-serving reviews; Rich Results Test clean
- [ ] No geo-blocking; default content when location unknown
**Off-site and measurement**
- [ ] Citation tracker: Tier 1 complete and consistent; outdated text fixed
- [ ] Link prospects scored; paid items owner-approved and qualified
- [ ] Geo-grid baseline and monthly rescan; GBP Performance and GA4 trended; changes logged

## 5. Avoid / outdated (full table with reasons: `references/techniques.md`, X1-X34)

| Avoid | Why / date | Do instead |
|---|---|---|
| Suburb-swap, city or "near me" page sets for one location | Doorway abuse (Google spam policies, 2026-08-28) | One page per real service; branch pages for real branches |
| Keywords, places or taglines in the GBP name | Guidelines; suspension risk | Real-world name |
| "Add 3-5 (or 4) categories" as a rule | Google: fewest categories | Most specific primary, fewest true extras |
| Incentives, gating, quotas, scripted or conflicted reviews; gift-card review drives | Maps prohibited content policy; consumer law | Same honest ask to everyone |
| Self-serving aggregateRating/review markup | Not eligible (review-snippet doc, 2026-09-08); fake/undisclosed incentivised reviews barred 24 Jul 2026 | Show real reviews unmarked |
| FAQ markup for rich results or AI | FAQ rich results stopped 7 May 2026; no special AI markup | Visible FAQs only |
| VehicleListing markup | Phased out; removed from tools 9 Sep 2025 | Product/Offer where eligible |
| Links/prices/promotions in the description; hours on appointment-only profiles | Guidelines | Posts; no hours |
| P.O. box, virtual office, second profile, new profile after suspension | Ineligible / duplicate | Fix and appeal once |
| Service area as a radius, whole regions, beyond ~2 h drive | Service-area rules | Up to 20 cities/postcodes |
| Geotagging photos; stock photos; weekly posts "for rankings" | No effect (claude-seo Study); copied photos break policy | Real photos; posts for conversion |
| Chat CTAs, business.site links, "Google Guaranteed" claims | Chat ended 31 Jul 2024; GBP sites shut 2024; badge replaced Oct 2025 (verify) | Phone/form CTAs, own site |
| llms.txt or bought mentions for local AI answers | Google ignores AI files; inauthentic mentions don't help (AI guide 2026-07-10) | Complete profile, genuine coverage |
| Google My Business name, Mobile-Friendly Test, Structured Data Markup Helper | Renamed 2021; retired Dec 2023; retired | GBP; Lighthouse/PSI; Rich Results Test |
| "HARO closed 2024" as the whole story | Connectively closed Dec 2024; HARO relaunched 2025 (verify) | Country services, direct journalist relationships |
| Mass directory submissions, "DR-building" directories, paid followed links | Link schemes | Directories customers use; qualify paid links |
| 2014-2018 local statistics as current | Old vendor surveys | Quote as dated claims |
| Google+ Local pages, Apple Maps via Yelp, "website only if needed" (2014 Google videos) | Google+ shut 2019; Apple has its own route; owned site now the base | GBP + Apple Business Connect + own site |
| Moving hosts or picking a server location "for local SEO"; crawl-budget work on a small site | Shared hosting fine (Google video, 2021); server location a weak hint (Google docs); crawl budget is for very large sites | Speed work, ccTLD, content |
| Scanned PDF as the only menu or price list | Not selectable; poor on phones | HTML page; PDF only for printing |

## 6. Automation and hand-offs (all optional; never required)

**SEO Auditor bridge** (`node <skills>/master-seo/scripts/seo-auditor.mjs`): `projects`; `report <id>`; `audit <id> --wait`; `gsc <id>`; `issues <id>`; `align|decay|lost|links|trends|serp|changes <id>`; `log <id> <date> <kind> "<summary>" <urls>`. It never buys data. The app UI also has business-listing, AI-visibility and Core Web Vitals checks.
**Free fallbacks:** GBP dashboard (Performance, reviews), Search Console (Performance, Page indexing, URL Inspection, Generative AI report), Rich Results Test, Schema Markup Validator, PageSpeed Insights, Bing Webmaster Tools and Bing Places, Apple Business Connect, Chrome DevTools location override for a manual grid, search operators.
**Hand-offs:**
- claude-seo: `seo-local` (scored local audit), `seo-maps` (geo-grid, GBP and review pulls via DataForSEO), `seo-schema` (JSON-LD), `seo-drift` (catch template regressions on NAP/schema), `seo-google` scripts (GSC/CrUX/GA4 pulls), `gbp_deprecation_lint.py` (chat/business.site scan).
- Installed `local-seo` skill / OpenSEO tools if connected: `get_business_profile`, `get_business_reviews`, `get_local_rank_grid`, `search_local_businesses` (credits: ask first).
- marketing-skills: `schema`, `site-architecture`, `cro`, `copywriting` (service pages, CTAs), `customer-research` (review language), `public-relations` (local press, crisis), `analytics` (call/form events, UTM), `ads` (Local Services/Search ads: owner decision).
- Other master-seo skills: keyword-research, links, ai-search, measurement, technical.

## 7. Honesty rules and owner decisions

- Never fabricate reviews, testimonials, photos, credentials, prices, listings, branches, service areas, hours, badges or results. Facts come only from the fact sheet.
- Never imply a location, branch or service area that doesn't exist; never promise rankings ("no one can pay for better local ranking": Google).
- Label every number: Google, Study (vendor), Consensus or Caution. Videos' 2014-2018 stats are dated claims. Tools named by Ahrefs/Backlinko are their own products: offer free alternatives.
- Write "Unknown (manual check)" or "not measured" instead of guessing (verification status, grid rank without a scan, AI visibility without access).
- Re-check a Google help page before quoting it in an appeal or dispute; GBP features change without notice (Q&A, badges, chat).
- **Ask the owner** before: changing the business name, categories, address, hours, phone or service area; suspension appeals and documents; spending (paid scans, listings, sponsorships, ads); outreach and new accounts; replying to sensitive reviews; deleting pages or profiles; publishing any claim not on the fact sheet.

## 8. References

- `references/gbp-maps-procedure.md`: 25-field GBP audit worksheet, suspension recovery, review audit and fake-review detection, geo-grid and SoLV method (with free manual version), competitor radius mapping, local score model, reply frameworks.
- `references/techniques.md`: every technique (A-M) with steps, sources and currency status (kept/corrected/new; "second pass" = Google video notes batches 8-32), plus Avoid X1-X34.
- `references/google.md`: what Google's documentation says, with URLs and last-updated dates.
- `references/claims.md`: attributed numbers from the videos and 2024-2026 vendor studies, labelled.
- `references/changelog.md`: what changed in the 2026-10-26 upgrade and the second pass.
