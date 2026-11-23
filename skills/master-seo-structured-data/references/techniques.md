# Structured data techniques (with sources and currency)

Every technique for this skill, checked against Google's documentation fetched 2026-10-26 (`google.md`). Format: Steps · Best for · Currency · Sources. Source tags: (Google docs: page), (Google video: batch file in the project's Google Search Central notes), (Ahrefs/Backlinko videos: id, as quoted in the older master-seo skills), (claude-seo), (marketing-skills). Google wins conflicts; where Google is silent the conservative option is chosen and labelled.

Contents: A Decide · B Build · C Validate and ship · D Monitor and measure · E Types · F Avoid / outdated

---

## A. Decide what to mark up

### A1. Check eligibility before adding any type
- Steps: look the type up in the status table (SKILL.md section 2) and Google's search gallery; if the feature is retired or limited (region, access, device), say so before any work. Retired types bring no Search feature; don't add them for SERP benefit. Google can drop a markup-driven feature without a blog post: when a feature ends, its doc is deleted and redirected to the changelog, so a missing doc page = retired. Watch the documentation changelog and Search Central blog for Google support, and schema.org releases for vocabulary changes.
- Best for: all. Currency: current (gallery 2026-10-16; changelog 2026-10-23).
- Sources: Google docs: search gallery, documentation changelog; claude-seo (status table); marketing-skills (eligibility table); Google video batch-04 ("check the current search gallery before adding a type"); Google video: Sassman and Mueller, 2024 (batch-09, doc removal); Splitt, Illyes, Mueller, 2023 (batch-31, removals without announcement); Irina, Google Shopping, 2024 (batch-24, schema.org GitHub).

### A2. Mark up the page's main thing first
- Steps: decide the one main entity of the page (product, article, event, business, video, question) and mark it up completely; add supporting items (breadcrumb, video, reviews) nested or linked by `@id`. A page with only VideoObject can't become a recipe result. Rollout order across a site: generic types that fit every site first (Organization and WebSite on the home page, BreadcrumbList), then the vertical type for the business (Product, Article, Event, Recipe, JobPosting).
- Best for: all. Currency: current. Sources: Google docs: general guidelines (multiple items, additional tips); Google video: Levering, 2022 (batch-18, batch-30: generic then vertical); Waisberg, 2020 (batch-27).

### A3. Only visible, true, owner-confirmed facts
- Steps: build a fact sheet (legal and trading name, address, phone with country code, hours, services, prices, identifiers, people, credentials) from the owner's confirmation; every value in markup must be on the page and on the fact sheet. Missing fact = omit the property.
- Best for: all. Currency: current. Sources: Google docs: intro, general guidelines (visible content, accuracy, no impersonation); marketing-skills (honesty rule); existing master-seo technical/local skills.

### A4. Most specific type; arrays for several types
- Steps: choose the narrowest true schema.org subtype (`OnlineStore` over `OnlineBusiness`; `AutoRepair`, `Dentist`, `LegalService` (not the retired `Attorney`), `RealEstateAgent`); several true types go in an `@type` array (`additionalType` isn't supported by Google for LocalBusiness).
- Best for: all, especially local. Currency: current. Sources: Google docs: organization, local business, general guidelines (specificity); claude-seo (subtype examples).

### A5. Entity markup that earns no rich result: keep it lean
- Steps: Service, Person, WebPage, `sameAs`, `knowsAbout`, `areaServed` help understanding but produce no Google feature; add them once in templates, keep them short and true, and don't spend more effort on them than on eligible types. Google: add what earns search features rather than piling on every type (markup adds weight users never see). Google does read relevant types it has no rich result for (entity understanding at indexing), and extra accurate schema.org properties beyond Google's list are allowed and never penalised; structured data is one quiet signal for understanding, mostly useful in edge cases, and Google cross-checks it against the page.
- Best for: all. Currency: current. Sources: Google video (batch-04, page weight); Google docs: intro (Google may use sameAs and other schema.org data); claude-seo (entity building: a hypothesis, not Google guidance); Google video: Illyes, 2020 (batch-22); Levering, 2022 (batch-18, batch-30); Google, 2019 (batch-30, Google docs vs schema.org properties).

### A6. Retired types: leave, don't add, replace with content
- Steps: existing FAQPage/HowTo/SpecialAnnouncement/etc. can stay (Google: unused markup "does not cause problems"); remove it only during a normal template edit. Don't add new. Replacements: HowTo -> clear numbered steps in HTML; FAQ -> visible FAQ answering real questions (QAPage only if users can answer); EstimatedSalary -> JobPosting `baseSalary`; LearningVideo -> VideoObject; SpecialAnnouncement -> Article or Event; VehicleListing -> Product co-typed with Car + Offer (merchant feed for vehicle ads).
- Best for: all. Currency: current. Sources: Google blog 2023-08 (HowTo/FAQ), 2025-06 (simplification); changelog (FAQ 7 May 2026); claude-seo (replacement list).

## B. Build

### B1. JSON-LD in the server-rendered HTML
- Steps: emit JSON-LD from the server/template so it is in the raw HTML. JS-injected JSON-LD is supported by Google, but Google recommends Product markup in the initial HTML (JS-generated Product markup makes Shopping crawls less frequent and less reliable), Google may not render pages with a non-200 status, and a raw `noindex` can stop rendering. Merchant Center reads the raw HTML first and renders only when it can't find price and availability there. Ship the final markup in the server HTML; don't let scripts rewrite it after load. Tag Manager injection (custom JS reading values already on the page) is a last resort when nobody can edit templates, never for Product markup. Conservative rule for every type: server HTML.
- Best for: all; critical for stores and JS frameworks. Currency: current (Oct 2024, Dec 2025). Sources: Google docs: intro, merchant listing, JavaScript SEO basics, changelog; claude-seo (server HTML rule); marketing-skills (JS-injected schema detection trap); Google video: Illyes and Splitt, 2020 (batch-12, Merchant Center raw HTML first); Levering, 2022 and Search Central LIVE, 2021 (batch-18, Tag Manager as fallback); Aleyda Solis (guest), 2021 (batch-31, no JS changes after load).

### B2. One `@graph` per page, stable `@id`s, references instead of copies
- Steps: give each entity an `@id` = canonical URL + hash (`https://www.example.com/#organization`, `.../page/#webpage`, `#breadcrumb`, `#article`); define the Organization once (home page) and point to it from `publisher`, `provider`, `author`, `parentOrganization`; one WebSite node only. `@graph` wrappers are valid (not malformed).
- Best for: all. Currency: current (Google switched its examples to hash ids, Jan 2024). Sources: Google docs: general guidelines (`@id` linking), changelog 2024-01; marketing-skills (`@graph` + `@id` pattern); claude-seo (`@graph` valid).

### B3. Put each type where Google reads it
- Steps: Organization on the home or about page (not needed site-wide); WebSite (site name) only on the domain/subdomain home page; LocalBusiness on the home/contact page or each real location page; Product on product pages; Article on articles; Event on its own event page; VideoObject on the watch page; markup on the page it describes; same markup on duplicate URLs and on mobile and desktop versions (mobile URLs in mobile markup).
- Best for: all. Currency: current. Sources: Google docs: organization, site names, general guidelines (location), mobile-first indexing, video SEO.

### B4. Data formats that pass
- Steps: `@context` `https://schema.org`; absolute HTTPS URLs, updated in every HTTPS move or URL migration like any other internal reference; ISO 8601 dates with timezone offset (e.g. `2026-10-26T09:00:00+11:00`; without one Google assumes Googlebot's timezone, Pacific time, and a date can shift by a day; date only when time unknown, never midnight placeholders for events); dot decimals in ratings; ISO 4217 currency; ISO 3166-1 alpha-2 countries; enumeration URLs (`https://schema.org/InStock`); hours `hh:mm:ss` with English day names; phone with country code; numeric GTINs; `sku` without whitespace; `geo` at least 5 decimals; `priceRange` under 100 characters; reviewer names under 100 characters and real.
- Best for: all. Currency: current. Sources: Google docs: article, event, review snippet, local business, merchant listing, changelog Oct 2023 (Googlebot timezone PST); claude-seo (validation checklist); marketing-skills (exact enumerations); Google video: Google, 2023 (batch-16, timezone); Google, 2020 and Mueller, 2022 (batch-29, batch-28: URLs in markup after HTTPS moves and migrations).

### B5. Generate from data, not by hand
- Steps: map each property to its source field (CMS title, product DB price/stock, review store, hours setting); add a dedicated CMS field when a value has none, so one field feeds both the page and the markup; one template per page type; hard-fail the build/save when a required value is empty or a placeholder remains; never hand-edit prices or stock in JSON-LD. Choose a CMS/plugin setup that makes adding and removing types easy, because Google adds and retires types regularly; if the plugin lags behind a new feature, add a small custom template block rather than waiting.
- Best for: stores, multi-page sites. Currency: current. Sources: marketing-skills (templating per stack, live product data); claude-seo (validate-schema hook blocking placeholders, http context, deprecated types); Google docs: intro (CMS plugins/settings); Google video: Levering, 2022 (batch-18, same fields for page and markup); Google, 2023 (batch-15) and Mueller, 2025 (batch-21: easy to add and remove); Illyes and Splitt, 2020 (batch-12: custom code when plugins lag).

### B6. Images in markup
- Steps: relevant to the page, crawlable and indexable (not blocked in robots.txt), supported format; for Article/Product/Recipe give 16x9, 4x3 and 1x1 versions of at least 50,000 pixels; logo at least 112x112 and legible on white; event image 1920 px wide (720 px minimum); no placeholder or default images in profile/forum markup.
- Best for: all. Currency: current. Sources: Google docs: general guidelines, article, organization, event, profile page.

### B7. Keep JSON-LD inside what Googlebot fetches
- Steps: keep pages lean and put JSON-LD early (in `<head>` or near the top of `<body>`); Google's crawlers read the first 15 MB by default and Googlebot may use a smaller limit (Google gives 2 MB as an example). Inline base64 images and huge inline scripts push markup out of range.
- Best for: heavy templates, page builders. Currency: current. Sources: Google docs: crawlers overview; claude-seo (2 MB rule); Google video (batch-04, page weight).

### B8. Format choice per case
- Steps: JSON-LD by default; Microdata/RDFa is fine and recommended by Google for long forum threads (avoids duplicating text). Don't describe the same entity twice in conflicting formats; if a plugin already outputs markup, extend or replace it rather than adding a second block. Existing Microdata that works: fix it in place rather than rewriting everything as JSON-LD (the efficient fix wins).
- Best for: all; forums. Currency: current. Sources: Google docs: intro, discussion forum; Google video (batch-04: flag Microdata/JSON-LD conflicts); Levering, 2022 (batch-30: conflicting plugin blocks can cost the feature); Crystal Carter (guest), 2022 (batch-22: update existing microdata).

## C. Validate and ship

### C1. Inventory raw vs rendered markup
- Steps: extract JSON-LD from the raw HTML (command in SKILL.md Step 1) and from the rendered DOM (DevTools: `[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent))`, or the Rich Results Test / URL Inspection rendered HTML). A raw fetch that shows no markup is not proof of absence; a rendered-only block is a B1 risk. Symptoms of markup injected asynchronously (or loaded from a separate resource) racing the HTML: a whole block missing in one test and present in the next, or unfilled template values (`{{price}}`) in the testing tool. Values that differ between raw and rendered = a script rewriting the markup: fix the template so both match.
- Best for: all. Currency: current. Sources: marketing-skills (JS-injected schema false negative); Google docs: JavaScript SEO basics, URL Inspection; Google video: Levering, 2022 (batch-18, async injection symptoms); Splitt, 2020 and Clifford, 2024 (batch-12, batch-11: JS-injected JSON-LD indexed after rendering).

### C2. Rich Results Test, then Schema Markup Validator
- Steps: Rich Results Test (search.google.com/test/rich-results) by URL or code, smartphone crawler: fix every error, consider warnings. It only covers Google features: use the Schema Markup Validator (validator.schema.org) for syntax of everything else (site name WebSite, Service, Person, Organization extras). Retired types (2025 retirements, practice problem) are no longer reported by either Google tool from Sep 2025 / Jan 2026. Use the code tab to try fixes before deploying; for a local build, test a temporary tunnel URL (the tool fetches and renders JavaScript) or paste the rendered HTML. "Not eligible for this feature" means Google doesn't use that markup for that feature; it isn't an error, and semantically correct markup needn't be stripped because Google stopped using it (other consumers may).
- Best for: all. Currency: current (Structured Data Testing Tool redirected Aug 2021). Sources: Google docs: intro, site names, article (fix critical errors), changelog; existing master-seo technical H2; Google video: Splitt, 2019 (batch-20, batch-21: URL, tunnel or code); Google, 2023 (batch-25: code editor); Levering, 2022 (batch-18: "not eligible").

### C3. Policy review by hand
- Steps: the tools can't check quality rules; run the pre-publish policy checklist (SKILL.md section 5): visible, true, relevant, complete, up to date, reviews compliant, no impersonation.
- Best for: all. Currency: current. Sources: Google docs: general guidelines (quality guidelines aren't testable), review snippet.

### C4. Deploy, inspect, recrawl
- Steps: ship a few pages first; URL Inspection live test (Enhancements: detected items, errors) on each template; request indexing; keep the sitemap current; allow days (site names: days to weeks; business details: about a week).
- Best for: all. Currency: current. Sources: Google docs: article/breadcrumb "how to add", site names, establish business details.

### C5. Log the change
- Steps: record date, kind `schema`, summary and URLs (SEO Auditor `log` command, or the change log file) so later Search Console changes can be attributed.
- Best for: all. Currency: current. Sources: master-seo router (SEO Auditor change log); claude-seo (drift baselines).

## D. Monitor and measure

### D1. Rich result status reports after every template change
- Steps: Search Console > Enhancements: valid items should rise, invalid shouldn't. More invalid items = broken template; fewer valid without more invalid = markup no longer emitted (check with URL Inspection). A report exists only for supported types Google detected (each is a pipeline that periodically classifies indexed pages against the feature's rules), so a missing report means Google found none. Errors disqualify the rich result (the page still shows as a plain link); warnings allow a reduced one. Store reports are split into Product snippets and Merchant listings; the Merchant listings report runs Shopping's extra checks. Emails arrive only for a new issue type, not when an issue spreads: read the trend charts after each release; Recommendations can flag a site-wide pattern. Work issues in default order (severity, then pages), template errors first; open an issue for first-detected date and examples, share with the developer, fix, live-test, then "Validate fix" (Google checks a sample first and stops if the issue remains). Search Console only reports: the fix is on the site.
- Best for: all. Currency: current (Products report split 2022). Sources: Google docs: breadcrumb (monitor rich results), article (troubleshooting); Google video: Waisberg and Maoz, 2020 (batch-14, report pipeline); Waisberg, 2020 (batch-14, batch-19, batch-27: errors vs warnings, emails, order, validation); Mueller, 2022 (batch-15: report split); Mueller, 2024 (batch-15: Recommendations); Irina, Google Shopping, 2024 (batch-24: Merchant listings report); Cohen, 2023 (batch-10: Google can't fix your markup); Waisberg, 2025 (batch-25: reports as source of truth).

### D2. Unparsable structured data and manual actions
- Steps: check the Unparsable structured data report (syntax errors stop Google reading the block); check Manual actions for "structured data issue" (loses rich-result eligibility, not rankings); fix the cause (content or markup), then request reconsideration.
- Best for: all. Currency: current. Sources: Google docs: general guidelines, article (troubleshooting).

### D3. Measure with a before/after test
- Steps: pick stable, regularly visited pages with months of data and no seasonality; add markup; confirm with URL Inspection; compare clicks/CTR for months in the Performance report (filter by page and by search appearance: click one specific type, then look at its queries, pages, countries and devices; the generic "Rich results" appearance was retired in 2021). Use the same view to find gaps: page or query groups with no rich-result appearance (markup missing) and drops right after a release (markup broken). Opportunity signal: good position but low CTR where competitors show a supported rich result. Don't credit rankings to markup (Google: no ranking effect). Read claude-seo's reported GSC impressions logging problem (13 May 2025 - 27 Apr 2026) as unverified in Google's docs: check the Search Console data anomalies page before comparing those windows.
- Best for: all. Currency: current. Sources: Google docs: intro (measuring the effect), performance report; claude-seo (bug window); Google video: Waisberg, 2020 (batch-14, batch-19, batch-27: Search appearance gaps and drops); Mueller, 2021 (batch-16: generic filter retired); Waisberg, 2023 and Google, 2026 (batch-22, batch-23: low-CTR queries). SEO Auditor: `report <id>`, `serp <id>`, `changes <id>`.

### D4. Watch for markup drift
- Steps: baseline JSON-LD per key URL; after each deploy compare: block removed = critical; content changed = warning; new block = info. Prefer the site's existing deploy gate or the SEO Auditor over adding a second system.
- Best for: sites with frequent deploys or several editors. Currency: current. Sources: claude-seo (seo-drift rules).

### D5. Missing rich result: diagnose in this order
- Steps: crawlable and indexed? (URL Inspection; markup on uncrawlable pages is never seen) > markup in the indexed version and valid? > all required properties? > policy problems (visible, self-serving reviews, relevance)? > feature retired, limited to a region/device/partner, or not triggered for that query? > manual action? > overall site quality (Mueller lists it as a reason valid markup may not show) > give it time. Remember eligibility is not a guarantee. Markup errors only cost that feature; they don't hurt the page's other rankings.
- Best for: all. Currency: current. Sources: Google docs: general guidelines (reasons), article (troubleshooting), breadcrumb (desktop only); Google video: Mueller, 2019 (batch-25: validity, guidelines, site quality); Levering, 2022 (batch-30: crawlable first; errors only affect the feature).

## E. Type techniques

### E1. Organization and site identity
- Steps: Organization (or subtype) on the home page with `name` = site name, `alternateName`, `url`, `logo`, `address`, `telephone`/`email` (or `contactPoint`), `sameAs` official profiles, and only real identifiers (`legalName`, `taxID`/`vatID` matching the address country, `iso6523Code`, `naics`, `foundingDate`, `numberOfEmployees`). WebSite with the same `name` and `alternateName` (domain in lowercase as last fallback) on the home page. Favicon and title brand consistent.
- Best for: all. Currency: current. Sources: Google docs: organization, site names, establish business details; Google video (batch-01, batch-05: site name markup).

### E2. LocalBusiness
- Steps: required `name` + full `address`; add `geo` (5+ decimals), `openingHoursSpecification` equal to the visible hours and Business Profile (seasonal `validFrom`/`validThrough`; special cases per google.md), `telephone`, `url`, `priceRange` only if published, `department` for real departments. Multi-location: Organization on home; one LocalBusiness per real branch page with its own `@id` and `parentOrganization` (claude-seo uses `branchOf`, which schema.org now treats as superseded). Service-area businesses: `areaServed` for genuinely served areas (schema.org, not Google-documented). Compare visible NAP, JSON-LD and Business Profile: name mismatch critical, address high, phone medium.
- Best for: local. Currency: current. Sources: Google docs: local business; claude-seo (multi-location pattern, NAP triangulation severity); marketing-skills (LocalBusiness fields and `@graph`); Google video (batch-02, batch-08: address and hours in text and markup).

### E3. Reviews and ratings
- Steps: mark up ratings only when (1) the page is about a specific supported item, (2) the reviews are visible on that page, (3) they come directly from real users of this site, (4) they are not about the site's own business/organisation, (5) incentivised ones are clearly disclosed, (6) none are copied from other sites. Include all visible reviews plus an AggregateRating. Name the item by nesting or `itemReviewed`, not both. Prefer collecting ratings with a comment and author name. Third-party ratings (Google, G2, Trustpilot): show as cited text with a link, never in your markup; never competitor ratings.
- Best for: stores, review sites, SaaS (own users), directories. Currency: current (rules dated Sep 2019, Jan 2025, Nov 2025, Jul 2026). Sources: Google docs: review snippet, local business, product snippet; claude-seo (saas conflict resolution, review transparency); marketing-skills (ratings only from real reviews).

### E4. Product: merchant listings
- Steps: only on pages where the product is bought from you; one product (or its variants) per page; `name`, `image`, `offers` (Offer) with `price` > 0 and `priceCurrency`; add `availability`, `itemCondition`, `brand.name`, GTIN/MPN, `sku`, `description`, `url`, `shippingDetails`/`hasMerchantReturnPolicy` (or Organization-level), `aggregateRating`/`review` from on-site reviews; sale prices with `priceType` StrikethroughPrice and `validFrom`/`validThrough`; member prices with `validForMemberTier`; `hasCertification`, `category`, `hasAdultConsideration` where relevant. One URL per currency. Initial HTML. Pair with a Merchant Center feed (and opt into free listings) where possible: some experiences need the feed, and feed data outranks markup.
- Details from Google's videos: `name` carries the full product name even when the page shows a shortened one (shorten with CSS); one product can't carry different prices per state/region in one Offer: express differences through tax and shipping, or publish separate products with their own pages; out-of-stock or temporarily unavailable products keep their page and markup with the right `availability` instead of being removed; make the main product unmistakable and don't mark up related or recommended products as equal Product entities; markup lets Google tell the current price from an original or discounted one and whether tax and shipping are included.
- Best for: e-commerce; local businesses with an online shop. Currency: current (2024-2026 additions). Sources: Google docs: product, merchant listing; Google video (batch-06, Alan Kent: markup plus feed, price consistency); claude-seo (Offer not AggregateOffer, field rules); Google video: Mueller, 2025 (batch-23: full name; regional prices); Illyes, 2020 (batch-12) and Kent, 2022 (batch-24: out of stock); Kent, 2021 and Levering, 2022 (batch-29, batch-30: main product, price types); Irina, Google Shopping, 2024 (batch-24: visible = markup = feed price).

### E5. Product snippets and editorial reviews
- Steps: pages where the product isn't sold (reviews, comparisons, aggregators): `name` + one of `review`/`aggregateRating`/`offers`; editorial reviews may add `positiveNotes`/`negativeNotes` (2+ statements, visible on the page). AggregateOffer only for multi-seller price ranges, never variants. Roundup "best X" pages are not single-product pages: no Product rich result expected; use Article (+ ItemList if useful) and a separate review page per product.
- Best for: affiliate, review sites. Currency: current. Sources: Google docs: product snippet, product (decide).

### E6. Variants
- Steps: ProductGroup with `productGroupID`, `variesBy`, `hasVariant` (or each variant Product with `isVariantOf`/`inProductGroupWithID`); variant URLs distinct when the variant changes the URL. Verify against Google's product-variants page (not in the local copy).
- Best for: stores with sizes/colours. Currency: current (Feb 2024). Sources: Google docs: changelog, merchant listing (properties); claude-seo (ProductGroup).

### E7. Store policies
- Steps: standard return policy under Organization (`hasMerchantReturnPolicy`, with `applicableCountry`, `returnPolicyCountry`, `returnPolicyCategory`, days, fees, method); shipping under Organization (`hasShippingService`, Nov 2025); loyalty program under Organization (`hasMemberProgram`, Jun 2025; AU, BR, CA, FR, DE, MX, UK, US). Product-level only to override. Or set them in Search Console / Merchant Center. Precedence: Merchant Center feed > Content API > Merchant Center/Search Console settings > product markup > Organization markup.
- Best for: e-commerce. Currency: current. Sources: Google docs: organization, merchant listing, changelog (Jun 2024 to Nov 2025); Google video (batch-06: policies in Search Console or Organization markup).

### E8. Articles, authors and dates
- Steps: Article/BlogPosting/NewsArticle on each post: `headline`, `image` (3 ratios), `datePublished`/`dateModified` with timezone matching the visible byline, every visible author as its own Person (name only in `name`) with `url` to an author page carrying ProfilePage markup, `publisher` -> Organization `@id`. No future dates; update `dateModified` only for real changes: together with sitemap `lastmod` and HTTP headers these dates help Google judge when content changed (Google video: Splitt, 2020). Show the same date and timezone on the page as in the markup (Google video: Mueller, 2019; Waisberg and Prommawin, 2023). Topic clusters: pillar and spoke pages each carry their own Article; a spoke may point to its pillar with `isPartOf` (schema.org; no Google feature).
- Best for: content sites, blogs on any site. Currency: current. Sources: Google docs: article, publication dates, profile page; claude-seo (pillar/spoke markup).

### E9. Profile pages
- Steps: author, team member or creator pages: ProfilePage with `mainEntity` Person/Organization (`name`, `description` byline/credential, `image`, `sameAs`, `jobTitle`); only pages about someone affiliated with the site.
- Best for: content, forums, service businesses with team pages. Currency: current (Nov 2023; forum features Aug 2024). Sources: Google docs: profile page; claude-seo (ProfilePage for entity pages).

### E10. Breadcrumbs
- Steps: BreadcrumbList on inner pages matching a visible trail that reflects a typical user path; 2+ items; last item may omit `item`. Expect display on desktop only.
- Best for: all with hierarchy. Currency: current (desktop only since 22 Jan 2025). Sources: Google docs: breadcrumb; existing master-seo; SEO Auditor (hidden-breadcrumb check).

### E11. Video
- Steps: one watch page per important video (video is the main content); VideoObject with `name`, `thumbnailUrl` (stable, unique), `uploadDate`; add `description`, `duration`, `contentUrl` (best) or `embedUrl`, `creator`; key moments with `Clip` or `SeekToAction` (video 30 s+, deep-linkable; the page URL must accept a start-time parameter such as `?t=30`; Google prioritises moments you define over detected ones; opt out of key moments entirely with `nosnippet`); LIVE badge with BroadcastEvent + Indexing API; same title/thumbnail across markup, sitemap and page; `expires` only if true.
- Best for: any site with video; tutorials (SaaS), product demos. Currency: current (`creator` Sep 2026; description optional since May 2023). Sources: Google docs: video, video SEO, video best practices (prioritised moments, nosnippet opt-out); Google video (batch-07: Clip/SeekToAction); Danielle Marshak (Google), 2021-2022 (batch-17, batch-27, batch-31: contentUrl preferred, key moments, LIVE badge); claude-seo (video templates).

### E12. Events
- Steps: only public, bookable, physical events, each on its own URL: `name` (event, not venue), `startDate` with offset, `location` Place with `name` and full `address`; add `endDate`, `eventStatus`, `image`, `description`, `offers` (lowest price incl. fees, 0 if free), `organizer`, `performer`. Keep `startDate` when cancelled; `previousStartDate` when rescheduled. Webinars/virtual-only: no event markup benefit. Changed events: `eventStatus` (EventCancelled, EventPostponed, EventRescheduled); the 2020 advice to add `eventAttendanceMode`/`VirtualLocation` for events moved online is outdated: Google removed the online-event properties on 5 Jun 2025.
- Best for: venues, local businesses running open events. Currency: current (physical-only since 5 Jun 2025). Sources: Google docs: event, changelog (online properties added 2020, removed 2025); Google video: Mueller, 2020 (batch-16, dated part noted).

### E13. Q&A pages
- Steps: QAPage only when one question is the focus and users can submit answers; full text; `answerCount`; accepted/suggested answers with `url`, `upvoteCount`, author, dates.
- Best for: forums, support communities. Currency: current (properties expanded Mar 2026). Sources: Google docs: Q&A.

### E14. Forums and social posts
- Steps: DiscussionForumPosting (or SocialMediaPosting) for user-generated threads: author, datePublished, text/image/video, nested comments in page order, `commentCount`, `interactionStatistic`, `digitalSourceType` for AI-generated posts; never for publisher articles or product reviews. Google uses this markup in preference to its own extraction when building forum previews, so it is worth the effort on community sites.
- Best for: communities. Currency: current (Mar 2026 properties). Sources: Google docs: discussion forum; Google video: Google engineer (likely Phiroze Parakh), 2019 (batch-13: markup takes priority over extraction).

### E15. Preferred preview image
- Steps: set `primaryImageOfPage` (or `image` on the main entity) and `og:image` to the same representative, high-resolution photo; no logos or text-heavy images. Licensable images: Image metadata markup (ImageObject `license`, `acquireLicensePage`, creator/credit) or IPTC fields; AI-generated images can carry IPTC `DigitalSourceType` (Image metadata page not in the local copy: read it live). Page-type markup (Product, Recipe, Article, VideoObject) also lets Google Images show richer details and badges for the page's images.
- Best for: all, especially content and Discover-eligible pages. Currency: current (Mar 2026 doc). Sources: Google docs: images, search gallery (image metadata); claude-seo (licensable badge, DigitalSourceType); Google video: Spies, 2019 (batch-18); Mueller, 2019-2021 (batch-25, batch-28: page-type markup in Images); Mueller, 2020 (batch-16: licence per image via IPTC or per page via markup).

### E16. Software apps
- Steps: SoftwareApplication/WebApplication on the product page with name, category, operating system, offers (price, 0 if free) and ratings only from the app's own users shown on the page. Confirm required properties on Google's software-app page (not in the local copy).
- Best for: SaaS. Currency: listed in the gallery 2026-10-16. Sources: Google docs: search gallery, review snippet; claude-seo (SaaS schema by page type).

### E17. Carousels
- Steps: host carousels exist only for Recipe, Course list, Restaurant (limited access) and Movie. Structured data carousels (beta) use ItemList on a summary page linking detail pages, in limited regions (Turkey added May 2025, South Africa Aug 2025, more query types Jan 2026) and query types: read the live doc before building.
- Best for: recipe, course, travel, local, shopping aggregators in eligible regions. Currency: current. Sources: Google docs: search gallery, changelog.

### E18. Paywalled content
- Steps: if content is behind a paywall, login, meter or ad gate and should be indexed, serve the full text to Googlebot and mark the gated section with Google's paywalled-content markup (`isAccessibleForFree: false` on the CreativeWork, plus `hasPart` WebPageElement with `isAccessibleForFree: false` and a `cssSelector` for the gated element) so it isn't treated as cloaking. Don't ship the hidden text to every browser and reveal it with JavaScript: Google added JavaScript-paywall guidance (28 Aug 2025) because that pattern makes it hard to tell which content is paywalled. Page not in the local copy: follow the live doc for exact properties.
- Best for: publishers, membership sites. Currency: current (JS paywall guidance Aug 2025). Sources: Google docs: search gallery, article (technical guidelines), video SEO, changelog 2025-08-28; Google video: Mueller, 2025 (batch-21: login and paywalled content); Waisberg and Prommawin, 2023 (batch-32: isAccessibleForFree, cssSelector).

### E19. Visible FAQs without FAQ markup expectations
- Steps: keep FAQ sections that answer real customer questions (calls, emails, People Also Ask) for users; no FAQ rich result exists since 7 May 2026; no FAQ blocks "for AI" (Google: no special markup for AI features).
- Best for: all. Currency: current. Sources: Google docs: changelog; AI features; claude-seo and marketing-skills conflict resolutions.

### E20. Public alerts (emergency agencies, utilities, public bodies)
- Steps: Google Public Alerts use a public CAP (Common Alerting Protocol) XML feed, not schema.org markup; onboard through Google's Public Alerts partner page. Use OASIS event codes and only the accepted severity, urgency and certainty values (unknown values aren't shown); plain, proofread descriptions with human-readable dates (no Unix timestamps); small polygons inside your jurisdiction; `onset`/`expires` set, and end an alert early by updating its expiry (deleting it from the feed doesn't remove it); one alert with an `info` block per language using valid ISO codes ("EU"/"UK" are not language codes).
- Best for: government, emergency services, utilities. Currency: current (2025). Sources: Google video: Stephanie (Search Partnerships) and Cherry Prommawin, 2025 (batch-25). Not in the local Google docs copy: check Google's Public Alerts documentation before onboarding.

## F. Avoid / outdated

| Item | Why (date) | Do instead |
|---|---|---|
| FAQPage for rich results | Gov/health only from 8 Aug 2023; not shown for anyone from 7 May 2026; docs removed 15 Jun 2026 | Visible FAQs; QAPage only for user-answered questions |
| HowTo | Mobile removed Aug 2023, desktop 13 Sep 2023 | Numbered steps in HTML, video with Clip markup |
| WebSite SearchAction "for the sitelinks search box" | Feature gone Oct 2024; docs removed 29 Nov 2024 | Nothing; WebSite only for site name |
| Course info, ClaimReview, Estimated salary, Learning video, Special announcement, Vehicle listing | Retired 12 Jun 2025 (Special announcement 31 Jul 2025); removed from Search Console/Rich Results Test 9 Sep 2025 | Replacements in A6 |
| Practice problem | Deprecated 5 Nov 2025; docs removed 6 Jan 2026 | Education Q&A where it fits |
| Dataset markup for Google Search | Used only by Dataset Search (Nov 2025) | Keep only if Dataset Search matters |
| Home activities, video carousel (limited), guided recipes | Removed Jun 2024, Apr 2024, Mar 2024 | n/a |
| data-vocabulary.org | Sunset announced Jan 2020; ineligible for rich results since 29 Jan 2021 (the first date, 6 Apr 2020, was postponed) | schema.org |
| `eventAttendanceMode` / `VirtualLocation` for events moved online (2020 advice) | Online-event properties removed from Google's Event doc 5 Jun 2025 | `eventStatus`; event markup only for physical events |
| Podcast markup for rich results (2018 advice) | Not in the 2026 search gallery | VideoObject on watch pages; plain episode pages |
| Web Stories as a search feature play | Images icon removed and grid view turned into a carousel, Feb 2024 (stories appear in Images like other pages) | Ordinary pages with Article markup |
| FAQ/HowTo advice in 2018-2023 videos (support content, government sites) | Superseded: HowTo Sep 2023, FAQ 7 May 2026 | E19 |
| Self-serving review stars (own LocalBusiness/Organization, incl. embedded Google/Facebook widgets) | Ineligible since Sep 2019 | Show reviews as text; link to the profile |
| Ratings copied from other sites, fake or undisclosed incentivised reviews | Review snippet rules; incentive rule 24 Jul 2026 | Only own users' genuine reviews; disclose incentives |
| Product markup on category/listing pages | Product rich results only for single-product pages (Google) | Product markup on product pages; BreadcrumbList (and ItemList if useful) on categories |
| AggregateOffer for variants; AggregateOffer for merchant listings | Not supported for those uses | Offer per variant; ProductGroup |
| `EnergyConsumptionDetails` | Superseded by `Certification` (Apr 2025; still accepted) | `hasCertification` |
| `interactionCount` on video | Replaced by `interactionStatistic` (2019; still accepted) | `interactionStatistic` |
| Online-only events | Ineligible since 5 Jun 2025 | Event markup only for physical public events |
| Expecting breadcrumbs on mobile results | Desktop only since 22 Jan 2025 | Keep markup; judge on desktop |
| Schema as a ranking factor or AI-visibility lever | Google: no ranking change; no special markup for AI features | Eligibility and understanding only |
| `http://schema.org` context, placeholders, relative URLs | Validation errors or misleading data | B4 formats |
| Structured Data Testing Tool | Retired: redirected to a tool-chooser page 9 Aug 2021 (replaced by the Schema Markup Validator) | Rich Results Test + Schema Markup Validator |
| Claim "Data Highlighter is retired" (older master-seo) | Google's event and mobile-first docs still mention it (2026) | Treat as legacy; write JSON-LD anyway |
