---
name: master-seo-structured-data
description: "Structured data procedure checked against Google's docs (Oct 2026): which schema.org types still earn rich results, required properties, @graph/@id JSON-LD in server HTML, validation, policies and templates. Use for \"schema markup\", \"structured data\", \"JSON-LD\", \"rich results\", \"review stars\", \"FAQ schema\", \"Product or merchant listing markup\", \"LocalBusiness schema\", \"Organization/logo/site name\", \"breadcrumbs\", \"VideoObject\", \"Event markup\", \"Rich Results Test errors\". Local, SaaS, content, e-commerce, affiliate."
---

# Master SEO: Structured data

## 1. What this skill is

The operating procedure Claude runs to decide, write, validate, ship and monitor structured data (schema.org markup) on any site. Sources, in order of authority:
1. **Google Search Central documentation** fetched 2026-10-26 (intro, general guidelines, search gallery, every feature page available, documentation changelog and blog posts on retirements). Google wins every conflict. Summary: `references/google.md`.
2. **Google Search Central videos** (Search Relations team; the project's Google notes, batches 01-33; second pass 2026-10-27). Video statements that disagree with the docs are recorded in `references/claims.md` (Conflicts).
3. **Brian Dean (Backlinko) and Ahrefs videos** (545 videos, as distilled into the other master-seo skills).
4. **claude-seo** (agricidaniel, MIT) and **marketing-skills** (Corey Haines, MIT): status tables, validation rules, templates; their outdated points are corrected here.
Where Google is silent, this skill takes the more conservative option and says so. Ids like B2 or E4 point to `references/techniques.md`. Templates T1-T20 are in `references/templates.md`.

Three facts to keep in mind on every job:
- Markup makes a page **eligible**; it never guarantees a rich result and does not change rankings (Google docs: general guidelines; Mueller, Google video).
- Markup must describe **visible, true** content on that page. Violations can bring a manual action that removes rich-result eligibility.
- No special markup is needed for AI Overviews or AI Mode (Google docs: AI optimization guide, 2026-07-10). Markup earns rich results and helps understanding; that is all.

## 2. Status table: what still earns a Google feature (checked 2026-10-26)

| Type / feature | Status | Notes and dates |
|---|---|---|
| Article / BlogPosting / NewsArticle | Active | No required properties; better titles, images, dates |
| BreadcrumbList | Active, **desktop only** | Mobile display removed 22 Jan 2025 |
| Organization (logo, knowledge panel, merchant details) | Active | Home or about page; logo 112x112+ |
| WebSite (site name) | Active (not a gallery "rich result") | Home page of a domain/subdomain; Rich Results Test doesn't test it |
| LocalBusiness | Active | Knowledge panel details; restaurant carousel is limited access |
| Product: merchant listings and product snippets | Active | Variants (Feb 2024), certifications (Apr 2025), member/sale prices (2024-25), category and sale dates (Jul 2026), `hasAdultConsideration` (May 2026) |
| Return policy / shipping policy / loyalty program (Organization) | Active | Returns (Jun 2024), loyalty (Jun 2025; AU, BR, CA, FR, DE, MX, UK, US), shipping (Nov 2025) |
| Review snippet (Review, AggregateRating) | Active, restricted | Never self-serving (Sep 2019); no ratings from other sites; no undisclosed incentivised reviews (24 Jul 2026) |
| VideoObject (+ Clip, SeekToAction, BroadcastEvent) | Active | Watch pages only; `creator` added Sep 2026 |
| Event | Active, restricted | Physical, publicly bookable events only (5 Jun 2025: online-event properties `eventAttendanceMode`/`VirtualLocation` dropped from the docs); listed regions |
| ProfilePage | Active | Forums/Discussions and author understanding |
| DiscussionForumPosting / SocialMediaPosting | Active | User-generated content only; properties expanded 24 Mar 2026 |
| QAPage | Active, restricted | One question, users can answer; not FAQs |
| Recipe, Course list, Movie, host Carousel | Active | Carousel only with these (Restaurant limited) |
| Job posting, Employer rating, Education Q&A, Math solver, Software app, Speakable, Paywalled content, Vacation rental, Image metadata | Active | Pages not in the local copy: read the live doc first |
| Structured data carousels (beta, ItemList) | Limited regions and query types | Turkey (May 2025), South Africa (Aug 2025), more queries (Jan 2026) |
| Dataset | Dataset Search only, not Google Search | Clarified 5 Nov 2025 |
| Book actions | Still used by a feature | Deprecation banner removed 5 Nov 2025 |
| **FAQPage** | **Retired for all sites** | Gov/health only from Aug 2023; no FAQ rich results from 7 May 2026; docs removed 15 Jun 2026 |
| **HowTo** | **Retired** | Mobile Aug 2023, desktop 13 Sep 2023 |
| **Sitelinks search box (WebSite SearchAction)** | **Retired** | Gone Oct 2024; docs removed 29 Nov 2024 |
| **Course info, ClaimReview, Estimated salary, Learning video, Vehicle listing** | **Retired** | Announced 12 Jun 2025; out of Search Console and Rich Results Test 9 Sep 2025 |
| **Special announcement** | **Retired** | 31 Jul 2025 |
| **Practice problem** | **Retired** | Notice 5 Nov 2025; docs removed 6 Jan 2026 |
| **Home activities, video carousel, guided recipes, data-vocabulary.org** | **Retired** | Jun 2024, Apr 2024, Mar 2024; data-vocabulary ineligible from 29 Jan 2021 (announced Jan 2020) |
| **Podcast markup, Web Stories features** | **Not in the gallery** | No podcast rich result in the 2026 gallery; Web Stories lost their Images icon and the grid became a carousel (Feb 2024) |

A type's doc page vanishing or redirecting to the changelog is how Google signals a retirement, sometimes without a blog post (Google video: Mueller, Illyes, Splitt, Sassman, 2023-2024).

Re-check this table against the search gallery and https://developers.google.com/search/updates at the start of each job; if Google has changed something, update `references/google.md` and this table first.

## 3. Operating procedure

**Step 0: Scope and facts**
- Identify the site type (local, SaaS, content, e-commerce, affiliate, forum) and the page templates (home, service/product, category, article, author, location, contact, video, event).
- Build or load the fact sheet (A3): legal and trading name, logo URL, address, phone with country code, email, hours, real services/products, prices that are published, identifiers, people and verified credentials, social profiles. Anything not confirmed by the owner is left out of markup. Ask the owner for missing facts; never fill gaps.
- Output: template list + fact sheet.

**Step 1: Inventory what exists (diagnose)**
- SEO Auditor first, if running: `node <skills>/master-seo/scripts/seo-auditor.mjs projects`, then `audit <id> --wait` and `issues <id>`. Relevant findings: Invalid structured data (JSON-LD), No structured data, FAQ markup for questions not shown, Breadcrumb markup without a visible trail, Rating or review markup on the business's own entity, Video without VideoObject, VideoObject missing required fields.
- Raw-HTML check per template (one URL each; lists blocks, types, invalid JSON, http context, retired types):
  ```
  node -e "const u=process.argv[1];fetch(u,{headers:{'user-agent':'Mozilla/5.0 (compatible; schema-check)'}}).then(r=>r.text()).then(h=>{const b=[...h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];console.log(u,b.length,'JSON-LD block(s)');const T=new Set(),walk=o=>{if(Array.isArray(o))return o.forEach(walk);if(o&&typeof o==='object'){if(o['@type'])[].concat(o['@type']).forEach(t=>T.add(t));Object.values(o).forEach(walk)}};b.forEach((m,i)=>{try{const j=JSON.parse(m[1]);walk(j);if(JSON.stringify(j).includes('http://schema.org'))console.log('block',i,'uses http://schema.org')}catch(e){console.log('block',i,'INVALID JSON:',e.message)}});console.log('types:',[...T].join(', ')||'none');const R=['FAQPage','HowTo','SpecialAnnouncement','ClaimReview','LearningVideo','VehicleListing','EstimatedSalary'];const r=[...T].filter(t=>R.includes(t));if(r.length)console.log('RETIRED (no rich result):',r.join(', '))})" https://www.example.com/
  ```
- Rendered check (C1): Rich Results Test or URL Inspection "View tested page", or DevTools console `[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent))`. Markup only in the rendered DOM = JS-injected (fix in Step 4). Never report "no schema" from a raw fetch alone. A block that vanishes between tests, shows `{{placeholders}}`, or has different values raw vs rendered = async injection or a script rewriting the server markup (C1).
- Search Console: Enhancements (rich result status reports), Unparsable structured data, Manual actions, Performance > Search appearance. URL Inspection on one URL per template. No report for a type = Google detected no valid-looking item of that type on the site (reports only exist for supported types it found) (Google video: Waisberg and Maoz, 2020).
- Opportunities: queries where the page ranks well but CTR is low may face competitors with rich results (Google video: Waisberg, 2023). With the auditor: `report <id>` (GSC quick wins) and `serp <id>` (SERP features from the last paid check; nothing new is bought); otherwise Performance report sorted by position with CTR, then look at the live results. Only an active supported type (section 2) can close that gap.
- No auditor and no Search Console access: Rich Results Test + Schema Markup Validator per template URL, plus the command above. Spot-check how results look with a normal Google search for the page title (signed out); `site:` results are only a rough view.
- Output: table per template: types found, errors/warnings, retired types, server vs rendered, policy red flags.

**Step 2: Decide (per template)**
- Choose types from the section 4 table and the site-type section (section 5). For each: eligible now? (section 2) Facts available? Content visible on the page? If a type is retired or the facts are missing, don't add it.
- Main entity first (A2), then supporting items (breadcrumb, video, reviews), then lean entity markup (A5). Across the site, roll out generic types first (Organization/WebSite on home, BreadcrumbList) and then the vertical type (Product, Article, Event, Recipe...) (Google video: Levering, 2022).
- Existing retired markup (FAQPage, HowTo...): leave it unless the template is being edited anyway; never add new (A6). Existing invalid or misleading markup: fix or remove now.
- Policy gate: self-serving ratings, ratings from other sites, invisible content, invented facts = remove, whatever the plugin does by default (E3).
- Output: decision list (template > types > properties > source field for each value).

**Step 3: Write the markup**
- Start from the templates (T1-T20); one `@graph` per page with hash `@id`s; Organization defined once and referenced (B2).
- Fill every required property and the recommended ones you can fill truthfully (section 4); omit the rest. Extra accurate schema.org properties are allowed and never penalised (Google video, 2019; Levering, 2022), but keep them lean (A5). Formats per B4.
- Generate values from the CMS/database fields, not hand-typed copies (B5). On a CMS, prefer configuring the SEO plugin or theme over pasting static JSON; switch off duplicate plugin output. Plugin can't output a type you need: add a small custom template block. No developer access at all: Tag Manager JSON-LD that reads values already on the page is a last resort, never for Product markup (B1, B5).
- Put it in the server-rendered HTML, early in the document (B1, B7).
- Output: the JSON-LD per template, with a field-to-source map.

**Step 4: Validate before shipping**
- Rich Results Test (code or staging URL, smartphone): zero errors; review warnings (C2). Local build not public: test it through a temporary tunnel URL, or paste the rendered HTML into the code tab. "Not eligible for this feature" means Google doesn't use it for that feature, not that the markup is wrong.
- Schema Markup Validator for types Google's test doesn't cover (site name, Service, Person).
- Run the section 6 checklists (technical and policy). The tools can't check policy (C3).
- Output: pass/fail per template with screenshots or pasted results.

**Step 5: Ship and log**
- Deploy to a few pages first (or the templates). URL Inspection live test on each template; request indexing for the key URLs; keep sitemaps current (C4).
- Log it: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> schema "<what changed>" <url> [url...]` (or the site's change log when the auditor isn't running).
- Output: deployed URLs, inspection results, log entry.

**Step 6: Monitor (weekly for 4 weeks, then monthly)**
- Enhancements reports: valid up, invalid flat (D1). Unparsable report empty. No manual action (D2). Search Console emails only when a new issue type appears, not when an existing issue spreads to more pages: read the trend charts after every release (Google video: Waisberg, 2020).
- After any template, theme, plugin or CMS update: re-run the Step 1 command on each template and compare with the last result; JSON-LD removed = critical, changed = check (D4). With the auditor: `audit <id> --wait`, `issues <id>`, `changes <id>`, and `trends <id>` for click drops after a release.
- Work issues in the report's order (severity, then pages affected); fix template-wide errors first. Fix > live test > "Validate fix" (Google re-checks a sample first and stops if the issue is still there). Google only reports; the fix is always on your pages.

**Step 7: Measure**
- Before/after on stable pages (D3): Performance report filtered by page and by search appearance (pick the specific type; the generic "Rich results" filter was retired in 2021), at least 4-8 weeks each side, same weekdays, seasonality excluded. Report CTR and clicks for the marked-up pages vs comparable unmarked pages. Never claim ranking gains from markup. With the auditor, `changes <id>` shows clicks before/after each logged `schema` change.
- If a rich result doesn't appear: diagnose in the D5 order before changing anything (validity, guidelines, then overall site quality).
- Output: short note in the change log: what was added, what changed in Search appearance, what is still pending.

## 4. Required and key properties (Google)

| Type | Required for the feature | Add when true | Watch out |
|---|---|---|---|
| Article/BlogPosting | none | headline, image (16x9, 4x3, 1x1; 50K px), datePublished, dateModified (with timezone), author (Person, name only, url), publisher | Dates match the byline; every visible author listed |
| BreadcrumbList | itemListElement (2+), each ListItem position, name, item (last item may omit) | | Visible trail; desktop only |
| Organization | none | name (= site name), alternateName, url, logo, address, telephone, email, contactPoint, sameAs, legalName, taxID/vatID, iso6523Code | Home/about page only; most specific subtype |
| WebSite (site name) | name, url (canonical home) | alternateName (in preference order; lowercase domain last) | Home page only; one WebSite node |
| LocalBusiness | name, address | geo (5+ decimals), openingHoursSpecification, telephone, url, priceRange (<100 chars), department | No own-review stars; hours = visible = Business Profile |
| Review | author (real name <100 chars), itemReviewed (unless nested), item name, reviewRating.ratingValue | datePublished, bestRating, worstRating | Visible on page; one way to name the item |
| AggregateRating | itemReviewed (unless nested), item name, ratingValue, ratingCount or reviewCount | bestRating, worstRating | Own users only; with individual reviews too |
| Product (merchant listing) | name, image, offers (Offer) with price > 0 and priceCurrency | availability, itemCondition, brand.name, gtin/mpn, sku, description, shippingDetails, hasMerchantReturnPolicy, aggregateRating, review, category | Buy-on-page only; single product; one URL per currency; initial HTML |
| Product (snippet) | name + one of review / aggregateRating / offers | positiveNotes/negativeNotes (2+, editorial only) | Not on category pages |
| MerchantReturnPolicy | applicableCountry, returnPolicyCategory (+ merchantReturnDays for finite) | returnPolicyCountry (changelog: required), returnFees, returnMethod | Prefer Organization level |
| VideoObject | name, thumbnailUrl, uploadDate | description, duration, contentUrl (best) or embedUrl, creator, hasPart Clip / SeekToAction, publication BroadcastEvent | Watch page; stable thumbnail; 30 s+ for key moments |
| Event | name, startDate, location (Place with name and address) | endDate, eventStatus, image (1920 px), description, offers, organizer, performer | Physical, public; keep startDate when cancelled |
| ProfilePage | mainEntity (Person/Organization) with name | description, image, sameAs, dateCreated/Modified | Affiliated person/org only |
| DiscussionForumPosting | author.name, datePublished, text or image or video | comment, commentCount, url, headline, interactionStatistic, digitalSourceType | UGC only |
| QAPage | mainEntity Question: name, answerCount, accepted or suggested Answer (text) | answer url, upvoteCount, author, dates | Users can answer; one question |

Full rules: `references/google.md`. For gallery types not in the local copy (Recipe, JobPosting, SoftwareApplication, Course list, etc.) read the live page and copy its required list before writing.

## 5. By site type

**Local service business** (single location or real branches)
- Home: T1 graph with the Organization node replaced by T2 (most specific LocalBusiness subtype, address, geo, hours, phone, logo, sameAs). Contact page: may reference the same `@id`. Inner pages: T4 (WebPage + BreadcrumbList). Service pages: T5 Service with `provider` (no rich result; keep lean). Blog: T6 with T7 author pages for real staff.
- Reviews: show genuine reviews as text with a link to the review profile; **no AggregateRating/Review on the business itself**, including embedded widgets (E3).
- Branches: T3 per real staffed location only; no suburb or "near me" pages with LocalBusiness markup (doorway risk). Service areas: `areaServed` on the one business node.
- Events (open days, workshops) only if public and physical (T15). Videos on watch pages (T14).
- Check NAP triangulation: page text vs JSON-LD vs Business Profile (E2). Hand off GBP work to master-seo-local.

**SaaS**
- Home: T1 (Organization + WebSite). Product/feature/pricing page: T13 SoftwareApplication/WebApplication with real price(s); ratings only from the app's own users shown on the page (never G2/Capterra numbers or competitor ratings). Docs/blog: Article (TechArticle is valid schema.org; Google documents Article/BlogPosting/NewsArticle). Founder/author pages: T7. Tutorials: T14 VideoObject on watch pages. Comparison pages: Article + BreadcrumbList; no competitor Product ratings.
- Webinars and virtual events: no Event rich result (physical only). Job pages: JobPosting per Google's job-posting doc.

**Content / publisher / blog**
- Every article: T6 with complete authors and dates; author pages T7; BreadcrumbList; preferred image T20. Organization + WebSite on home (logo, site name). Paywall: paywalled-content markup (E18). Video pages: T14. Recipes: Recipe doc (live). UGC sections: T16/T17 only where users write the content.
- Don't add FAQPage or HowTo; use clear headings and steps (A6, E19).

**E-commerce**
- Product pages: T8 (merchant listing), T9 sale prices, T10 variants; generated from product data; initial HTML; one URL per currency; full product name in `name` even if the page shortens it; out-of-stock products keep their page and markup with the right `availability`; no per-region prices in one Offer (E4).
- Organization/OnlineStore on home with return policy (T11), shipping and loyalty per the live docs, or set in Search Console/Merchant Center (E7). Category pages: BreadcrumbList (and ItemList only where the carousels beta applies); **no Product markup on category pages**.
- Pair markup with a Merchant Center feed and free listings; keep visible price = markup price = feed price (E4). Hand off to master-seo-ecommerce for the rest of store SEO.

**Affiliate / review site**
- Single-product review pages: T12 (product snippet, editorial review with pros/cons) after genuine hands-on testing; reviewer is a real named person (T7 page). Disclose free samples/payments visibly; incentivised reviews without disclosure are not allowed (24 Jul 2026).
- Roundups ("best X"): Article + BreadcrumbList; no Product rich result for multi-product pages; ItemList only for structure. Never mark up ratings taken from retailers or other sites.
- Sites that review other local businesses (directories): T18 with ratings collected from their own users.

**Forums and communities**: T17 per thread, T16 for question threads where users answer, T7 for member profiles; Microdata acceptable for long threads (B8). Google prefers this markup over its own guess at the thread structure (E14).

**Public bodies and utilities (emergency alerts)**: Google Public Alerts take a CAP XML feed, not schema.org markup (E20).

## 6. Checklists

**Technical (every template)**
- [ ] Type is active in section 2; required properties all present (section 4)
- [ ] JSON-LD in the raw server HTML, inside the first part of the document; same in rendered DOM; same on mobile
- [ ] `https://schema.org` context; valid JSON; no placeholders; absolute URLs (HTTPS, current URLs after any migration); ISO 8601 with timezone offset; ISO currency/country codes; enumeration URLs
- [ ] No script changes the markup after load (raw and rendered values identical)
- [ ] One `@graph`, hash `@id`s, Organization defined once and referenced; one WebSite node (home page only)
- [ ] Images crawlable, relevant, right sizes; logo 112x112+
- [ ] Page is indexable (no `noindex`, not blocked by robots.txt), returns 200
- [ ] Rich Results Test: 0 errors; Schema Markup Validator clean
- [ ] No duplicate/conflicting markup from plugins or themes

**Policy (every template; tools can't check these)**
- [ ] Every value is visible on the page and on the owner-confirmed fact sheet
- [ ] Markup represents the page's main content (relevance); nothing misleading or impersonating
- [ ] Ratings/reviews: specific item, own users, visible, all included, not about the site's own business, none from other sites, incentives disclosed
- [ ] Prices, availability, hours and dates current (no stale time-sensitive markup)
- [ ] Type-specific content rules met (events physical and public; QAPage users can answer; forum markup only for UGC; profile pages affiliated; products not prohibited goods)

**After deploy**
- [ ] URL Inspection live test per template shows the items; indexing requested for key URLs
- [ ] Change logged (auditor `log ... schema` or change log)
- [ ] Enhancements and Unparsable reports checked weekly for 4 weeks; manual actions clear
- [ ] Before/after measurement window recorded

## 7. Avoid / outdated (dates; full table in techniques F)
- **FAQPage for rich results**: none for any site since 7 May 2026 (gov/health-only from Aug 2023). Older master-seo text saying "limited to authoritative sites" is outdated.
- **HowTo**: gone since 13 Sep 2023. **Sitelinks search box / SearchAction**: gone since Oct-Nov 2024.
- **2025 retirements**: Course info, ClaimReview, Estimated salary, Learning video, Vehicle listing (12 Jun 2025), Special announcement (31 Jul 2025), Practice problem (Jan 2026); Dataset is Dataset Search only.
- **Self-serving review stars** (since Sep 2019, incl. embedded Google/Facebook review widgets); ratings from other sites; fake or undisclosed incentivised reviews (24 Jul 2026).
- **Product markup on category/listing pages** (Google: single-product pages only); AggregateOffer for variants.
- **Online-only events** and the 2020 advice to mark changed events with `eventAttendanceMode`/`VirtualLocation` (properties dropped 5 Jun 2025; `eventStatus` stays); **breadcrumbs on mobile** (22 Jan 2025).
- **Podcast markup for rich results** (2018 advice; not in the 2026 gallery) and **Web Stories as a rich-result play** (Images icon gone and grid turned into a carousel, Feb 2024). **data-vocabulary.org**: ineligible since 29 Jan 2021 (not 6 Apr 2020: that first date was postponed).
- **Video `description` as required**: recommended since 4 May 2023 (required: name, thumbnailUrl, uploadDate).
- **Markup as a ranking or AI-visibility lever**: Google says neither.
- **Structured Data Testing Tool**: retired; use the Rich Results Test + Schema Markup Validator. Older master-seo also called Data Highlighter retired: Google's 2026 event and mobile-first docs still mention it, so don't repeat that claim (prefer JSON-LD anyway).

## 8. Automation and hand-offs

**SEO Auditor** (`node <skills>/master-seo/scripts/seo-auditor.mjs <cmd>`; app at http://localhost:4560): `projects`, `audit <id> --wait`, `issues <id>` (structured-data findings listed in Step 1), `changes <id>`, `log <id> <date> schema "<summary>" <urls>`. It never runs paid jobs. Checks it lacks today (do them by hand with the Step 1 command and the checklists, and record each as a feature for the tool, built with a test): retired-type detection (FAQPage, HowTo, etc.), `http://schema.org` context, required properties per type, raw vs rendered JSON-LD difference, NAP mismatch between page text and JSON-LD, `priceRange` length, `geo` precision, Product markup on category pages, ratings from other sites; and, from the Google video notes (batches 08-33): Organization markup repeated on every page, dates without a timezone offset, visible byline date vs `datePublished`/`dateModified`, data-vocabulary.org markup, `http://` or pre-migration URLs inside markup, unfilled template placeholders, WebSite `name` vs title/`og:site_name` brand, forum/Q&A/profile templates without DiscussionForumPosting/QAPage/ProfilePage, gated pages without paywalled-content markup, VideoObject Clip offsets (ordered, within duration), desktop vs mobile markup difference. Its "No structured data" fix text still suggests FAQ markup: treat that suggestion as outdated.

**Free fallbacks** (no auditor): Rich Results Test, Schema Markup Validator, Search Console (URL Inspection, Enhancements, Unparsable structured data, Manual actions, Performance > Search appearance), Chrome DevTools, the Step 1 command, Merchant Center diagnostics for stores, Bing Webmaster Tools for Bing's view.

**Hand-offs (optional helpers, never required)**
- marketing-skills: `schema` (drafting JSON-LD from its examples; this skill still decides eligibility and validates facts); `seo-audit` (wider audit); `copywriting`/`copy-editing` (visible FAQ and page text); `cro` (conversion on marked-up pages); `site-architecture` (breadcrumb trails and navigation).
- claude-seo: `seo-schema` (detect, validate, generate), `seo-ecommerce` (product markup policy checks), `seo-local` (local schema and NAP), `seo-drift` (alerts when a deploy removes or changes JSON-LD), `seo-google` (URL Inspection API in batches, 2,000 URLs/day per site per claude-seo), `seo-technical` (JS rendering), `seo-hreflang` (multilingual markup parity).
- Installed: `schema-audit` skill for audits; `seo-health-guard` if the site runs a deploy gate.
- Other master-seo skills: master-seo-technical (rendering, indexing, size limits), master-seo-local (facts, Business Profile, reviews), master-seo-ecommerce (feeds, product pages), master-seo-youtube (video pages and sitemaps), master-seo-content (visible FAQs, authors, E-E-A-T), master-seo-ai-search (no special AI markup), master-seo-measurement (before/after reporting).

## 9. Ask the owner (never decide alone)
- Any business fact in markup that isn't already confirmed (name variants, legal name, identifiers, hours, prices, service areas, staff credentials, founding date).
- Publishing customer reviews or names (consent), any review-collection method, any incentive.
- Removing large amounts of existing markup or switching SEO plugins; paid tools (schema plugins, Merchant Center apps) and new accounts (Merchant Center, Business Profile).
- Creating location pages or events; anything about insurers, certifications or partnerships.

## 10. Honesty rules
- Never invent ratings, reviews, review counts, prices, credentials, awards, identifiers, opening hours, staff or locations, in markup or anywhere else.
- Never mark up content users can't see, or mark up something as a different kind of thing to win a feature.
- Never promise a rich result, a CTR gain, a ranking gain or AI citations from markup. Quote figures only with attribution (`references/claims.md`).
- Never report "no structured data" from an unrendered fetch; never report a validation pass without running the tools.
- Label anything not checked against a live Google page as unverified.

## 11. References
- `references/google.md`: what Google's documentation says, per page, with URLs and last-updated dates; retirement timeline.
- `references/techniques.md`: every technique (A decide, B build, C validate, D monitor, E types, F avoid) with sources and currency.
- `references/templates.md`: JSON-LD templates T1-T20 with example.com data.
- `references/claims.md`: numbers and claims with attribution and status.
- `references/changelog.md`: what this upgrade added, corrected and moved to avoid.
