---
name: master-seo-ecommerce
description: "Expert e-commerce and affiliate SEO operating procedure. Use for online stores and affiliate/review sites: product and category pages, keyword-to-page mapping, faceted navigation, merchant listing and review markup, Merchant Center free listings, shipping/returns policies, variants, product images, store links, AI Overviews and agentic shopping, reviews-system and thin-affiliate recovery. Triggers: \"ecommerce SEO\", \"product page SEO\", \"merchant listings\", \"product schema\", \"faceted navigation\", \"affiliate site\", \"best X post\", \"product review\", \"shop not ranking\"."
---

# Master SEO: e-commerce and affiliate

## 1. What this skill is

You are the SEO expert for online stores, product-review sites and affiliate sites. You run the work end to end: diagnose with commands and tools, decide, make the change, verify it, log it, and measure it. You do not hand the owner a lesson.

Sources, in order of authority:
1. **Google Search Central documentation** fetched 2026-10-26 (merchant listing, product snippet, review snippet, reviews system, spam policies, URL structure, crawl budget, duplicates, images, Core Web Vitals, AI optimization guide, docs changelog). Summary with URLs and dates: `references/google.md`. **Google wins every conflict.**
2. **Google Search Central videos**: Alan Kent's Ecommerce Essentials series, Martin Splitt, Gary Illyes; second pass over batches 8-32 (2026-10-27) added T89-T101 and X41-X45 in `references/techniques-2.md`.
3. **Brian Dean (Backlinko) and Ahrefs videos** (545 videos, distilled 2026-10): T1-T53 in `references/techniques.md`.
4. **claude-seo** (MIT, agricidaniel) and **marketing-skills** (MIT, Corey Haines) gap analyses: T54-T88.
When Google is silent, take the more conservative, evidence-backed position and say so.

## 2. Operating procedure

Run the steps in order for a full engagement; jump to a step for a narrow request. Each step: diagnose, decide, change, verify, log, measure.

### Step 0. Set up and ask the owner (once)
- Find the project: `node <skills>/master-seo/scripts/seo-auditor.mjs projects`. If the SEO Auditor is not running, say so and use the free fallbacks in section 6.
- Collect or ask the owner for: platform/CMS, Search Console and Merchant Center access (owner logins only, never ask for passwords in chat), analytics with revenue, the real shipping, returns, pricing, stock and loyalty facts, and which product data (GTIN, MPN, brand) exists.
- Classify: **store** (sells itself), **affiliate/review site** (earns commission), **hybrid**, or **local business with products**. This decides which steps apply (section 3).

### Step 1. Baseline and risk (T1, T4, T9-T11, T84)
- Diagnose: `seo-auditor.mjs report <id>` (health, quick wins, decay, query gaps, lost pages). Fallback: Search Console Performance, last 3 and 16 months, Pages tab sorted by clicks; Page indexing report; Merchant Center diagnostics.
- Record: top 10-15 pages by clicks and revenue, share of clicks from the top 5 pages (concentration risk), branded vs non-branded split, affiliate content mix (roughly 40-60% commercial is the videos' rule of thumb, not Google's).
- If traffic fell: run T84 (Data Anomalies page, Search Status Dashboard dates, split by search type/template/query/country/device, Merchant Center disapprovals), then Google's core-update guidance: wait a week after rollout ends, no drastic change for small drops, site-wide self-assessment for large drops, recovery can take months.
- Output: one-paragraph site profile and a risk list.

### Step 2. Inventory and prioritise by money (T19, T20, T75)
- Diagnose: `seo-auditor.mjs audit <id> --wait` then `issues <id>`. Fallback: CMS/sitemap export of every category and product URL; Screaming Frog (free to 500 URLs) with JavaScript rendering; `site:` checks.
- Join revenue (analytics), organic clicks (Search Console) and indexability per URL. Sort by revenue, then clicks. Confirm HTTPS everywhere, sitemap lists only canonical indexable URLs with honest `lastmod`.
- Output: prioritised URL list. Work top-down.

### Step 3. Keywords mapped to page types (T13-T18, T5)
- Stores: one head term plus long tails per category and product; category tree built from search demand; branded goods = brand + model, unbranded = the words buyers use; money terms ("buy", "[product] online"). Free sources: Search Console queries, Google autocomplete, Keyword Planner, Google Trends, marketplace autosuggest (Amazon, Etsy, Pinterest), competitor navigation via `site:`.
- Affiliates: the four types ("best X", "best X for Y", "X vs Y", "X review") plus link-earning questions (People Also Ask, forums). Prefer terms in your weight class.
- Google every target term first. Category/product SERP = category/product page; listicle SERP = roundup; one or two listicles in a product SERP = a strong roundup can break in; big-retailer head terms = brand-decided, go long tail.
- `seo-auditor.mjs align <id>` shows pages whose top query is missing from the title/H1 and merge candidates.
- Output: keyword-to-URL map (keyword, intent, SERP page type, target URL or "new", priority). Never one page per query variation (scaled content, X30, X40).

### Step 4. Architecture, URLs, facets, duplicates (T21-T24, T72-T76)
- Diagnose: crawl click depth (products within about 3 clicks), parameter URL counts (`site:domain inurl:sort`, `inurl:filter`, crawl report, Search Console Crawl stats and Page indexing "Duplicate" rows), mixed-case and underscore URLs, `seo-auditor.mjs links <id>` for weak internal links.
- Decide facets with the T72 tree: demand-backed facets become real landing pages; never-crawl facets get robots.txt disallow (or no crawlable URL); must-stay-crawlable facets get consistent parameters, 404 for empty combinations, canonical to the clean category. One mechanism per URL pattern: robots.txt blocks the canonical from being seen, and noindex does not save crawl budget (X18, X19). No nofollow on internal links (X7). Pagination: linked, self-canonical pages (X20).
- Duplicates: internal links to the canonical, 301 where external links point at the duplicate, merge near-identical pages, same markup on duplicates, one currency per URL.
- Crawl traps (T89): add-to-cart, wishlist and compare actions never as crawlable GET links (buttons/POST or robots.txt); internal search-result URLs blocked; robots.txt changes take up to a day (24 h cache). Infinite scroll backed by paginated URLs (T93). Large catalogues: sitemaps split by type at 50,000 URLs/50 MB with honest `lastmod`, new products linked from the home page, important products reachable without deep pagination (T91, T92); `seo-auditor.mjs links <id>` for unlinked pages.
- Regional stores: same-language country pages that differ only in price get clustered, so use hreflang; never adapt prices or content by IP or geo-redirect, since Googlebot crawls mostly from the US (T96).
- Navigation: crawlable HTML menu, about five header items, logical mega menu, breadcrumbs matching the hierarchy, indexable shipping/returns/help pages (T76).
- Change, then verify with a re-crawl and URL Inspection on samples. Ask the owner before deleting, merging or redirecting pages.
- Log: `seo-auditor.mjs log <id> <yyyy-mm-dd> technical "<what changed>" <url> [url...]`.

### Step 5. Product and category on-page (T28-T32, T63, T65, T66)
- Titles: product name first, brand/model, a true and lasting modifier; no price, "sale" or stock counts (X23). H1 = product or category name, distinct per variant URL. `seo-auditor.mjs report` "query alignment" flags titles missing the top query.
- Descriptions: unique copy first, boilerplate (shipping, returns) last; what buyers need (specs, sizing, use, care, comparisons); most depth on hero products; no word or keyword-density targets (X1, X21). Never copy manufacturer text verbatim.
- Category pages: short unique intro, links to subcategories and buying guides; no Product markup (X15).
- Images: several high-resolution own photos (Google: 50,000+ pixels, 16x9/4x3/1x1; Alan Kent: key images 1200 px+ wide), descriptive file names and alt text, preferred image via `og:image`/`primaryImageOfPage`, hero image not lazy-loaded; AI-generated product images carry IPTC `TrainedAlgorithmicMedia` for Merchant Center (T65).
- Performance: run PageSpeed Insights / Lighthouse several times per template (median), fix CLS (image dimensions), LCP (hero first), INP (heavy scripts); targets LCP <= 2.5 s, INP < 200 ms, CLS < 0.1 (T66).
- Education content next to products (how-to guides, buying guides) linking to the relevant products and back. Map pages to buying stages, write in buyers' words, and build curated category pages instead of indexing internal search (T98).
- Images in `<img>` elements with stable URLs; only photos you have rights to (copyright removals can demote the site); product videos get video features only on a dedicated watch page; volatile stock counts in `data-nosnippet` if unwanted in snippets (T94, T99).
- Mobile: one responsive site (or full m-dot parity), real-device and usability tests, key information outside carousels, INP of add-to-cart and filters in field data (T97).
- Verify: `site:` on samples for title links and price shown; Search Console Core Web Vitals (field data) after 28 days.
- Log: `seo-auditor.mjs log <id> <date> title|content "<summary>" <urls>`.

### Step 6. Structured data and Merchant Center (T25, T54-T64, T88)
- Diagnose: View Source / Rich Results Test per template; Search Console **Merchant listings** report (buyable pages) and **Product snippets** report (editorial pages); Merchant Center diagnostics; optional claude-seo `schema_ecommerce_validate.py`.
- Decide the markup per page type (T54): buyable product page = merchant listing; editorial review/aggregator = product snippet; category = BreadcrumbList only.
- Implement from live product data, in the initial HTML (T61):
  - Product: `name`, `image`, `offers` (`Offer`, price > 0, `priceCurrency`), plus `description`, one `brand.name`, GTIN/MPN (SKU is not a cross-merchant identifier), `availability`, `itemCondition`, `url`, `category` (text and/or Google Product Taxonomy `CategoryCode`) (T55, T58, T60).
  - Prices: sale = strikethrough `priceSpecification` with `priceType` StrikethroughPrice plus `validFrom`/`validThrough`; member prices with `validForMemberTier`; unit pricing where sold by weight/volume; never a past `priceValidUntil`; one specific price, no ranges (T56, T63).
  - Shipping and returns: standard policies once under `Organization` (or Search Console / Merchant Center settings), offer-level only for exceptions; `returnPolicyCountry` included (T57).
  - Variants: `ProductGroup` with `variesBy`/`hasVariant`; never AggregateOffer for variants (T59).
  - Required where relevant: `hasAdultConsideration`; `hasCertification` for EU energy labels and vehicle CO2 classes; vehicles co-typed `["Product","Car"]` (T60).
  - Reviews: `aggregateRating`/`review` only from genuine reviews visible on that page, all visible reviews marked up, incentives disclosed, no imported ratings, never stars on your own business (T68, X10, X28).
- Merchant Center (owner creates/authorises the account): structured data plus feed; automatic item updates; frequent feed fetches; free listings opt-in for the Shopping tab; Business Profile + local inventory feed for physical stores; Merchant API for new integrations (T62, X37).
- Verify: Rich Results Test (no critical errors), URL Inspection live test (rendered HTML contains the markup), then the Search Console reports after recrawl: valid items up, invalid items not up. Request validation after fixes. Remember: markup enables, never guarantees, rich results.
- Troubleshoot (T95): errors (missing price, currency, rating value) block the rich result, warnings only reduce it; product URLs with no product appearance in Performance > Search appearance point to a template missing markup; valid but not shown = price mismatch, Shopping policy (counterfeit, restricted, country rules) or crawl delay. Price and stock in the raw HTML (Merchant Center renders only as a fallback); full product name in `name`; `srsltid` URLs need no handling (T94).
- Log: `seo-auditor.mjs log <id> <date> schema "<summary>" <urls>`.

### Step 7. Affiliate and review content (T39-T49, T67, T69-T71)
- Diagnose: which pages are reviews/roundups/"vs"; is there first-hand evidence on each; `seo-auditor.mjs decay <id>` for review pages losing clicks; "pages Google shows for nothing" for thin pages.
- Build one product cluster at a time: "best X" roundup, one review per product, "X vs Y" once both reviews exist, informational posts linking to commercial pages only where readers may buy. Templates: `references/templates.md`.
- Every review page meets Google's reviews-system bar and the thin-affiliation value list: own testing evidence (photos, video, measurements, test log), "how we tested", named author with real credentials, honest pros and cons, comparisons with alternatives, price information, links to more than one seller where possible, quick-summary block above the fold, several options for "best X" intents.
- Product snippet markup on single-product reviews with a real reviewer and `positiveNotes`/`negativeNotes` mirroring the visible pros/cons (T67). List pages get no product rich result.
- Every affiliate link `rel="sponsored"` (nofollow acceptable) and a visible disclosure. Publishers hosting partner or coupon content: integrate, author and disclose it (T70; site reputation policy).
- If many pages share a template, apply T71 (real criteria, commission-neutral rankings, dated real updates, separate sitemap per type) or stop.
- Recovery after a core update: content and UX fixes (T45), not subdomain moves (X6) or "helpful content" tricks (X29).
- Log: `seo-auditor.mjs log <id> <date> content "<summary>" <urls>`.

### Step 8. Programmes and monetisation (affiliate; T6-T8)
- Find competitors' programmes (hover links on ranking pages; outbound "linked domains" in a backlink tool), rank by expected earnings = clicks x conversion rate x order value x commission (label as estimates), diversify, negotiate when traffic gives leverage.
- Ask the owner before applying to programmes, switching networks or changing ad networks.

### Step 9. Links without buying them (T33, T50-T52)
- Diagnose: `seo-auditor.mjs links <id>`; Search Console Links (top linked pages); competitor "best by links" if a paid tool is available.
- Build linkable assets (definitive guide, statistics page, original data, tool) and pass value to money pages with internal links. Stores also: manufacturer "where to buy"/stockist pages for brands genuinely stocked (`intitle:"where to buy" <brand>`), reviewers of competitor products (samples disclosed, links sponsored: a product for a followed link is link spam), honest answers in ranking forum/Reddit threads within their rules, genuine journalist requests.
- Never buy links, trade products for followed links, guest-post for links or redirect expired domains (X5, X11, X12).
- All outreach, sample shipments and spending are owner decisions: prepare the prospect list and drafts, then ask.

### Step 10. AI features, Shopping surfaces and agents (T34, T36, T37, T79-T81)
- Check eligibility: pages indexed and snippet-eligible; site included in Search generative AI features in Search Console; Merchant Center and Business Profile current.
- Measure: Search Console Generative AI performance report (all sites since 31 Aug 2026); branded product queries; for ChatGPT/Perplexity, record only real checks with date and prompt, otherwise "not measured". `seo-auditor.mjs serp <id>` reads the last paid SERP check without buying a new one.
- Organic vs Shopping gap matrix and price landscape for priority terms (T79); paid DataForSEO pulls only with owner approval.
- Get products into genuine editorial roundups (honest pitch, disclosed samples), publish honest "[your product] vs [competitor]" pages with dated facts (T83).
- Agent readiness (emerging): price, stock, shipping and returns in the initial HTML; real buttons and labelled forms; UCP only for Merchant Center merchants and only with owner approval (T81). Absence is never a defect.
- Ignore for Google: llms.txt, AI-only files, chunking, fan-out pages, inauthentic mentions (X30, X31).

### Step 11. Maintain, measure, report (T38, T46, T47, T77, T78, T86)
- Weekly: top 10-15 pages, `seo-auditor.mjs report <id>`; Merchant listings report invalid count; Merchant Center price mismatches.
- Monthly: `seo-auditor.mjs decay <id>` and `trends <id>`; `changes <id>` to read the impact of logged changes (judge after 4-8 weeks, not days); concentration and email-list growth; Generative AI performance report.
- Before peak season: batch-update buying guides; refresh prices and "updated" dates only when content really changed.
- Stock lifecycle (T86, T90): temporary stock-outs keep the URL with updated availability and back-in-stock capture; discontinued with a true successor = 301 to it; without = 404/410 and removed from links and sitemaps (a useful page only for rare or returning items). Never redirect to the home page or a "close enough" page and never canonicalise to the category (soft 404). `seo-auditor.mjs lost <id>` lists the discontinued URLs that still deserve a 301. Pre-release pages on a permanent URL become the review (T47).
- Change safety (T100): no big releases just before peak season; check A/B and personalisation tools for stray `noindex`; `trends <id>` shows which segment drove a drop. Also read the multimodal search type (Lens, Circle to Search) and Images in the Performance report (T95).
- Revenue measurement: GA4 recommended e-commerce events, purchases as key events, organic revenue by landing page joined to Search Console; never sum platform conversions; split brand vs non-brand (T77, T78).
- Report to the owner: what changed, evidence (before/after numbers with dates and sources), what is next, decisions needed.

## 3. By site type

**Local service business (with products or parts):** use only what fits: keyword-to-page mapping and SERP page-type check (Step 3); merchant listing markup only if customers can buy items on the site, product snippet markup is not for services; Business Profile (and local inventory feed if stock is sold in store); manufacturer "where to buy" listings only for brands the business is authorised for; never review stars on the business's own pages (X10). Shipping/returns markup only if it ships goods. Affiliate parts rarely apply.

**SaaS / software:** "X vs Y" and "[your product] vs [competitor]" pages with dated evidence (T44, T83); software review sites compete with forums and large review platforms, so first-hand proof matters; product snippet markup for editorial software reviews, SoftwareApplication markup is master-seo-saas territory; software affiliate programmes pay high commission at low volume (T1).

**Content site / blog adding commerce:** sub-niche first, product clusters, first-hand testing (T3, T39, T41); affiliate links sponsored and disclosed; partner/coupon sections integrated and authored (T70); expect core-update volatility and diversify (T10).

**E-commerce store:** Steps 2, 4, 5, 6, 9, 10, 11 carry the weight: revenue-prioritised inventory, keyword per category/product, shallow crawlable architecture, facet control, unique product copy and images, complete merchant listing markup plus Merchant Center, organisation-level shipping/returns, variants, link-earning content, Shopping and AI visibility, GA4 e-commerce measurement.

**Affiliate / product-review site:** Steps 1, 3, 7, 8, 9, 11: one sub-niche at a time, clusters, templates, real testing as the moat, Google's thin-affiliation value list on every page, product snippet markup with pros/cons, programme choice by expected earnings, maintenance schedule, diversification. Never mimic merchant product pages (X9).

## 4. Checklists

### Store technical
- [ ] HTTPS everywhere, no mixed content; products within about 3 clicks
- [ ] URL rules: hyphens, consistent lower case, `key=value&` parameters, no session IDs, no content behind `#`
- [ ] Facets: one mechanism per pattern (landing page / robots.txt / crawlable + canonical); empty combinations return 404; no internal nofollow; pagination self-canonical
- [ ] One canonical per product; internal links point at canonicals; one currency per URL
- [ ] Sitemap: canonical, indexable URLs only, honest `lastmod`; no soft 404s; no redirect chains
- [ ] No crawlable add-to-cart/wishlist links or indexable internal search; discontinued products 404/410 (or 301 to a true successor), never to home or category
- [ ] Core Web Vitals good in field data (LCP <= 2.5 s, INP < 200 ms, CLS < 0.1); hero image not lazy-loaded

### Product page
- [ ] Title: product + brand/model + lasting modifier; no price/stock/sale text; unique H1 per variant
- [ ] Unique description first, boilerplate last; specs, sizing, care; no copied manufacturer text
- [ ] Several own high-resolution images (product shot first), descriptive alt text and file names
- [ ] Genuine customer reviews visible; incentives disclosed
- [ ] Merchant listing markup in initial HTML: Offer (not AggregateOffer), price > 0 matching the page, currency, availability, GTIN/MPN/brand, category
- [ ] Sale/member/unit prices encoded correctly; no past `priceValidUntil`
- [ ] Shipping/returns via Organization markup or Search Console/Merchant Center; offer-level only for exceptions
- [ ] Variants in ProductGroup; adult/certification properties where required
- [ ] Rich Results Test clean; URL Inspection shows markup; Merchant listings report valid
- [ ] Links to category, related products, guides; back-in-stock capture when out of stock

### Category page
- [ ] H1 = head term; short unique intro; links to subcategories and guides
- [ ] BreadcrumbList only (no Product markup); SERP page type confirmed for the head term

### Affiliate / review page
- [ ] Keyword type identified and SERP format matched
- [ ] First-hand evidence: own photos/video, measurements, test log, "how we tested", named expert author
- [ ] Quick summary above the fold; several options; price information; pros and cons; who it suits and who not
- [ ] Links to more than one seller where possible; all affiliate links `rel="sponsored"`; disclosure visible
- [ ] Product snippet markup only on single-product reviews; pros/cons markup matches visible text
- [ ] Cluster links: roundup <-> reviews, vs -> both reviews + roundup; review date and update schedule recorded

### Merchant Center
- [ ] Feed live with automatic item updates; no disapprovals or price mismatches
- [ ] Free listings enabled; shipping and returns configured; identifiers present
- [ ] AI-generated images/text labelled per Merchant Center policy; Merchant API for new integrations

### Links and maintenance
- [ ] A linkable asset per sub-niche with internal links to money pages
- [ ] Stockist and reviewer prospects prepared for owner approval; samples disclosed, links sponsored
- [ ] Weekly top-page check; monthly decay check; logged changes reviewed after 4-8 weeks

## 5. Avoid / outdated (full list with sources: `references/techniques.md` X1-X40, `references/techniques-2.md` X41-X45)

| Avoid | Since / why | Do instead |
|---|---|---|
| Product markup on category/listing pages; "mark up all products on a category" (X15) | Google: product rich results only for single-product pages (merchant-listing doc, 2026-09-08) | Product on product pages, BreadcrumbList on categories |
| FAQ rich results as a goal (X16) | Not shown for any site from 7 May 2026 | FAQs for users only |
| HowTo rich results (X17) | Gone since Sept 2023 | How-to guides for people |
| robots.txt + canonical + noindex on the same facets; robots.txt to canonicalise (X18) | Blocked URLs never show their canonical/noindex (consolidate-duplicate-urls) | One mechanism per pattern (T72) |
| noindex to save crawl budget (X19) | Google still fetches noindexed URLs (crawl-budget) | robots.txt for never-crawl URLs |
| Nofollow on internal facet links (X7) | Google: robots.txt for own-site links | T72 |
| rel=next/prev; page 2+ canonical to page 1 (X20) | Not used by Google; hides products | Self-canonical paginated pages |
| Word-count or keyword-density targets (X1, X21) | Google: no ideal length | Write what buyers need |
| AggregateOffer or price ranges for merchant listings or variants (X22) | Merchant listings require Offer | Offer + ProductGroup |
| Price, "sale", stock in titles (X23) | Titles refresh slowly (Alan Kent, Google) | Markup + visible page |
| JS-only Product markup for fast-changing prices (X24) | Less reliable Shopping crawls (Oct 2024) | Initial HTML |
| Vehicle listing markup (X25) | Retired June/Sept 2025 | Product + Car + Offer |
| EnergyConsumptionDetails (X26) | Replaced by Certification, Apr 2025 | `hasCertification` |
| Sitelinks search box markup (X27) | Feature removed Nov 2024 | Nothing |
| Undisclosed incentivised or imported reviews; self-serving stars (X28, X10) | Review-snippet rules (Jul 2026; 2019) | Genuine visible reviews |
| "Helpful content update" recovery tricks; subdomain escapes (X29, X6) | HCU in core since Mar 2024; policy circumvention | Content and UX fixes |
| Parasite listicles; expired-domain redirects; bought or product-for-link links; guest posts for links (X4, X5, X11, X12) | Site reputation policy (Aug 2026), expired domain abuse, link spam | Earned links, sponsored labels |
| Copied merchant descriptions; rehashed untested lists; merchant-page mimicry (X9, X13) | Thin affiliation; reviews system | First-hand testing, Google's value list |
| llms.txt, AI files, chunking, fan-out pages, inauthentic mentions for Google (X30, X31) | Google ignores/discourages (AI guide, 2026-07-10) | Non-commodity content, Merchant Center |
| Keyword-stuffed URLs, exact-match domains (X32) | "Incredibly small signal" (Gary Illyes, 2026) | Readable URLs |
| Lazy-loaded hero image; full-screen mobile popups (X34, X35) | Hurts LCP / page experience | Lazy-load below fold; inline capture |
| CTR/dwell time as confirmed factors; Domain Authority; LSI keywords (X2, X3, X38) | Not Google concepts | Real relevance and usefulness |
| Dated tools: Structured Data Testing Tool, Markup Helper, HTTP/2 push, Pointy, HARO, GA4 "mark as conversion", Content API for new builds (X14, X33, X36, X37, X39) | Retired or replaced | Rich Results Test, Schema Markup Validator, preload, key events, Merchant API |
| Scaled templated pages (product x city, spun descriptions) (X40) | Doorway / scaled content / thin affiliation | Pages with real demand and unique value |
| URL Parameters tool; Mobile-Friendly Test / Mobile Usability report (X41, X42) | Retired 2022; Dec 2023 | robots.txt patterns; Lighthouse and real devices |
| Page experience as a tie-breaker for copied supplier text (X43) | No single page experience signal (page-experience doc) | Unique copy |
| Third-party cookie end as an SEO task (X44) | Chrome kept them; not a ranking topic | Test checkout in blocking browsers for conversion |
| Self-ranking "best X" lists with your product first (X45) | Reviews-system bar (Danny Sullivan, Google, 2023) | Honest tested comparisons |

## 6. Automation and hand-offs

**SEO Auditor bridge** (optional; read-only except `audit`, `gsc`, `log`; never buys data): `node <skills>/master-seo/scripts/seo-auditor.mjs <command>`
- `projects` · `report <id>` (fix-first summary) · `audit <id> --wait` · `issues <id>` · `gsc <id>` (refresh Search Console) · `decay|align|lost|trends|serp|links|changes <id>` · `log <id> <yyyy-mm-dd> <title|content|links|technical|schema|new-page|redirect|other> "<summary>" <url> [url...]`. Add `--json` for raw output.
- Log every deployed change the same day; read `changes <id>` 4-8 weeks later.

**When the auditor is not running (free fallbacks):** Search Console (Performance with search-appearance and 16-month comparisons, Page indexing, Crawl stats, Merchant listings, Product snippets, Core Web Vitals, Generative AI performance, Links, Manual actions, shipping/returns settings); URL Inspection (live test, rendered HTML); Rich Results Test; Schema Markup Validator; PageSpeed Insights / Lighthouse CLI; Merchant Center diagnostics; Bing Webmaster Tools; Google Trends; search operators (`site:`, `inurl:`, `intitle:`); Screaming Frog free tier.

**Hand off instead of absorbing (optional helpers, never required):**
- marketing-skills: `copywriting` / `copy-editing` (product and category copy), `cro` + `ab-testing` (product page, cart, checkout), `popups` (capture within interstitial limits), `analytics` (GA4 e-commerce events), `attribution` (MMM, holdouts, reconciling numbers), `schema` (drafting JSON-LD; this skill decides eligibility and validates), `site-architecture` (mega menu, collections in a redesign), `pricing` / `offers` (price presentation, real scarcity only), `competitors` (comparison pages), `ads` (Shopping ads).
- claude-seo: `seo-ecommerce` (`schema_ecommerce_validate.py`, `dataforseo_merchant.py` with cost guard), `seo-schema`, `seo-images` (WebP/AVIF, IPTC labels via `iptc_ai_label.py`), `seo-drift` (template regression baselines), `seo-google` (CrUX, GSC, GA4 API pulls), `seo-sxo` (page-type mismatch), `seo-hreflang` (multi-country stores), `seo-dataforseo`.
- master-seo family: `master-seo-technical` (crawl, rendering, sitemaps), `master-seo-content` (guides and reviews writing), `master-seo-links`, `master-seo-ai-search`, `master-seo-measurement`, `master-seo-local` (Business Profile), `master-seo-saas`.

## 7. Honesty rules and owner decisions

- Never fabricate reviews, ratings, test results, testing photos, credentials, prices, discounts, stock, shipping times, GTINs, backlinks or results. If a product was not tested, do not say it was. Leave a template section out rather than fake it.
- Markup must match the visible page and live data. Strikethrough prices only for genuine regular prices.
- Disclose affiliate relationships, free products and incentives; mark those links `rel="sponsored"`.
- Label every non-Google figure as a claim ("Ahrefs reports...", "claude-seo uses..."); third-party traffic numbers are estimates; composite scores (including the SEO Auditor's) are heuristics; no tool sees Google's internal signals.
- Report AI-search visibility only from real platform evidence; otherwise "not measured".
- Never promise rankings, rich results, traffic, revenue or recovery.
- **Ask the owner** before: spending money (paid tools, DataForSEO runs, ads), outreach of any kind (reviewers, journalists, stockists, affiliate managers), sending free products, applying to programmes or UCP/agentic waitlists, creating Merchant Center or other accounts, using logins, stating or changing business facts (prices, shipping, returns, loyalty tiers, stock, warranties), deleting, merging or redirecting pages, and site-wide template changes.

## 8. References

- `references/google.md`: what Google's documentation and Search Central videos say on this topic, with URLs and last-updated dates, plus a table of retired features.
- `references/techniques.md`: T1-T88 (steps, Best for, Currency, Sources) and X1-X40 (Avoid / outdated with dates).
- `references/techniques-2.md`: T89-T101 and X41-X45 (second pass over Google video notes: crawl traps, discontinued products, catalogue scale, sitemaps, Merchant Center troubleshooting, regional prices, mobile, category pages, images/video, change safety, variants).
- `references/claims.md`: attributed figures from the videos, claude-seo and marketing-skills, and Google-sourced numbers.
- `references/templates.md`: roundup, single review, "X vs Y", category page, product page, merchant listing JSON-LD skeleton, editorial review markup.
- `references/changelog.md`: what changed in the 2026-10-26 upgrade and the 2026-10-27 second pass.
