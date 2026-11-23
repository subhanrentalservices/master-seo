# Changelog: master-seo-structured-data

## 2026-10-26: skill created (REQ-044 upgrade)

New skill. Inputs: Google Search Central documentation fetched 2026-10-26 (intro, general guidelines, search gallery, Article, Breadcrumb, Organization, Local business, Review snippet, Product intro, Product snippet, Merchant listing, Event, Video, Profile page, Discussion forum, Q&A, site names, images, publication dates, mobile-first, JavaScript SEO, crawler limits, URL Inspection, video SEO, AI features and AI optimization guide, documentation changelog, HowTo/FAQ 2023 and simplification 2025 blog posts); Google Search Central video notes (batches 01-08); structured-data points scattered in the 11 existing master-seo skills; claude-seo `_new-topics.md` section 2 and the structured-data parts of its ecommerce, local, saas, youtube, technical, content and ai-search gap files; marketing-skills `_new-topics.md` section 1 and its local, ecommerce, technical, saas and ai-search gap files.

### Counts
- Techniques in `techniques.md`: **43** (A 6, B 8, C 5, D 5, E 19) plus an Avoid table of 20 rows.
- Existing master-seo structured-data statements audited: **24**. **Kept 14**, **corrected 10**, of which **3 moved to Avoid** (FAQ/HowTo as a goal; Product markup on category pages; "Data Highlighter retired").
- **Added 31** techniques with no equivalent in master-seo (12 of the 43 carry existing points forward).
- Templates added: **20** (T1-T20, example.com data, all JSON blocks parse).
- Gap-file items placed: about 30 claude-seo points (status table, deprecations, validation checklist, local, product, video, SaaS, JS rendering, drift, entity, image licensing) and about 12 marketing-skills points (eligibility table, `@graph`/`@id`, per-site templates, rendered-DOM rule, validation flow, honesty rule, LocalBusiness fields); gap-file statements corrected against Google: claude-seo 4, marketing-skills 3.

### Existing master-seo statements: kept (14)
1. Keep relevant, true markup; add the right type on new pages (technical H1) -> A1, A2.
2. Evidence that schema helps AI answers is mixed (technical H1, ai-search) -> A5, now backed by Google's AI optimization guide (no special markup needed).
3. Validate in the Rich Results Test and Schema Markup Validator, then Search Console enhancements; markup must match visible true facts (technical H2) -> C2, D1.
4. LLM-drafted JSON-LD must be validated (technical H3) -> B5, C2.
5. Mobile has the same structured data as desktop (technical F1) -> B3 (Google's mobile-first doc adds: start with Breadcrumb, Product, VideoObject).
6. Self-serving review markup is ineligible (technical K, content L7, ecommerce) -> E3 (date and widget detail added).
7. Schema only where it matches visible content; no generic ranking boost (content E7) -> A3, claims.
8. JSON-LD or a CMS plugin (content) -> B5 (Google intro: CMS plugins/settings).
9. Validate products; check enhancement reports (ecommerce) -> C2, D1.
10. Prices and availability in markup must match the page; real ratings only (ecommerce) -> E4, E3.
11. Sam Oh: ~30% CTR lift (ecommerce claims) -> claims.md, attributed, with Google's own case-study figures added.
12. LocalBusiness or most specific subtype with full postal address (local, technical) -> E2 (expanded: geo, hours, departments, branches).
13. Schema fine when it matches visible content, unproven for AEO (ai-search) -> A5.
14. VideoObject validated, Video indexing report (youtube) -> E11, D1.

### Existing master-seo statements: corrected (10)
1. technical H1 currency "FAQ and HowTo rich results no longer shown for most sites" -> FAQ: none for any site since 7 May 2026; HowTo: none since 13 Sep 2023.
2. technical K "FAQ/HowTo markup for rich results: limited to few sites" -> retired; moved to Avoid.
3. content L7 "FAQ/HowTo limited or removed since 2023" -> dated retirement (moved to Avoid).
4. ecommerce Avoid "FAQ limited to authoritative government/health sites; HowTo dropped (2023)" -> FAQ retired for all 7 May 2026.
5. saas A8 (same FAQ wording) -> corrected.
6. keyword-research I9 "FAQ rich results no longer shown for most sites" -> corrected.
7. ai-search A2 "FAQ rich results limited to a few authoritative sites" -> corrected.
8. ecommerce T25 + templates "if you mark up products on a category page, mark up all of them" -> Google: product rich results only support single-product pages; mark up product pages, not listings; category pages get BreadcrumbList. Moved to Avoid.
9. youtube Step 8 "VideoObject (name, description, thumbnailUrl, uploadDate)" as the core set -> required are name, thumbnailUrl, uploadDate; description recommended since 4 May 2023; contentUrl preferred over embedUrl.
10. technical H2 / local / content "Data Highlighter and Markup Helper retired" -> Google's Event (2026-09-08) and mobile-first docs still mention Data Highlighter; claim dropped (Markup Helper status not documented in the local copy). Moved to Avoid as a claim not to repeat. The Structured Data Testing Tool retirement stays.

### Added (31 techniques with no master-seo equivalent)
A4 subtype arrays; A6 retired-type handling and replacements; B1 server-HTML rule with Google's Oct 2024 and Dec 2025 reasons; B2 `@graph` + hash `@id`; B3 placement rules (Organization home only, WebSite home only, duplicates, mobile URLs); B4 data formats; B6 image sizes in markup; B7 crawler size limit; B8 Microdata for forums and duplicate-plugin conflicts; C1 raw vs rendered inventory (with a runnable command); C3 manual policy review; C4 deploy-inspect-recrawl; C5 change log; D2 Unparsable report and manual actions; D3 before/after measurement; D4 drift; D5 missing-rich-result diagnosis order; E1 Organization identifiers and site name; E5 product snippets and pros/cons; E6 variants; E7 store policies and precedence; E8 author best practices and dates; E9 ProfilePage; E12 Event rules; E13 QAPage; E14 forum markup; E15 preferred image; E16 software apps; E17 carousels; E18 paywalled content; E19 visible FAQs without markup expectations. Plus the dated status table (SKILL.md section 2), the per-type required-property table (section 4), per-site-type plans (section 5), three checklists (section 6) and templates T1-T20.

### Gap-file statements corrected against Google
- claude-seo "Book Actions deprecated (Jun 2025)" -> Google removed the deprecation banner on 5 Nov 2025.
- claude-seo "Course (single result)" as active -> Course info retired (Jun 2025); only Course list remains.
- claude-seo `branchOf` for branches -> use `parentOrganization` (schema.org's current property; Google documents neither).
- claude-seo "JS-injected JSON-LD processed late (Dec 2025)" -> reworded to Google's actual statements (Product markup best in initial HTML, Oct 2024; non-200 pages may not render, Dec 2025); server HTML kept as the conservative rule.
- marketing-skills "FAQ rich results limited to authoritative gov/health sites" -> retired for all 7 May 2026.
- marketing-skills "WebSite SearchAction enables the sitelinks search box" -> feature removed 2024.
- marketing-skills type table including FAQPage and HowTo -> both retired; moved to Avoid.
- Kept from claude-seo with a Google source: `returnPolicyCountry` (Google changelog 14 Mar 2025), FAQ retirement dates, 2025 retirements, review transparency rule, `hasAdultConsideration`, `Product.category`, sale duration, Certification, loyalty, shipping policy, Dataset scope.

### Follow-ups for other skills and the SEO Auditor (not done here: other folders are out of scope)
- Replace the FAQ wording in master-seo-technical (H1 currency, K table, Step 11, Avoid), master-seo-content (L7, Avoid table), master-seo-ecommerce (Avoid table), master-seo-saas (A8, Avoid), master-seo-keyword-research (I9, Avoid), master-seo-ai-search (A2, Avoid) with "FAQ rich results retired for all sites 7 May 2026" and a pointer to this skill.
- master-seo-ecommerce T25 and `templates.md`: drop "mark up all products on a category page"; point to E4/E5.
- master-seo-youtube Step 8: required VideoObject properties are name, thumbnailUrl, uploadDate.
- master-seo-technical and master-seo-local: remove "Data Highlighter retired".
- Router `master-seo`: add a routing row "structured data, schema, rich results -> master-seo-structured-data".
- SEO Auditor: its "No structured data" fix text suggests FAQ markup (outdated); missing checks listed in SKILL.md section 8.

## 2026-10-27: second pass (Google video notes batches 8-32)

Inputs: the structured-data digests of Google Search Central video notes batches 08-33 (parts A-E, including the Whisper-transcribed set). Batch-08 items already used in the first pass were skipped. Bullets marked as a note-taker's comment, "from the batch notes' currency check" or "not in video" were checked against the local Google docs copy (search gallery, documentation changelog, Jun and Nov 2025 simplification posts, Event, Video and Article docs) before use.

### Counts
- Items read: **128** digest items (+ 33 audit-tool ideas).
- Skipped as already covered: **83** (3 of them batch-08 items from the first pass; sources added to techniques.md where useful).
- Added: **39** (techniques A1, A2, A5, B1, B4, B5, B8, C1, C2, D1, D3, D5, E4, E8, E11, E12, E14, E15, E18, new E20; SKILL.md Steps 1-7, section 5, checklist, section 8; 9 attributed claims).
- Conflicts resolved: **4** (data-vocabulary.org date: 29 Jan 2021, not 6 Apr 2020; Book actions not retired; `eventAttendanceMode` dropped 2025; LocalBusiness is a gallery feature, not "no rich result"). Recorded in claims.md; status table, google.md and Avoid table fixed.
- Moved to Avoid: **2** (podcast markup for rich results; Web Stories as a feature play), plus Avoid rows for the dated `eventAttendanceMode` advice and the 2018-2023 FAQ/HowTo video advice.
- Audit-tool ideas: 33 read; 11 new checks added to the SEO Auditor feature list in SKILL.md section 8; 4 answered by existing bridge commands and now cited (`report`, `serp`, `trends`, `changes`); the rest were already listed.

### Most valuable additions
1. Search Console emails only for new issue types, not for spreading issues: read trend charts after each release; work issues by severity then pages, template errors first; validation checks a sample first (D1, Step 6).
2. Raw vs rendered diagnostics: async injection symptoms (vanishing blocks, unfilled placeholders), scripts rewriting server markup, Merchant Center reading raw HTML first, Tag Manager only as a last resort and never for Product (B1, C1).
3. Opportunity finding: good position with low CTR where competitors show a supported rich result, via `report <id>` / `serp <id>` or the Performance report; Search appearance per specific type to find unmarked groups and post-release drops (Step 1, D3).
4. Product details: full name in `name`, no per-region prices in one Offer, out-of-stock pages kept with `availability`, main product unmistakable (E4).
5. Paywalls: serve full text to Googlebot with `isAccessibleForFree`/`hasPart`/`cssSelector`; no JS-revealed paywalls (Aug 2025 guidance) (E18).
