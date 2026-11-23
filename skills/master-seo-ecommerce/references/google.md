# What Google's documentation says about e-commerce and affiliate SEO

Short paraphrases, not quotes. Source: Google Search Central pages as fetched 2026-10-26 (local copy in the upgrade's `googledocs/` folder), plus Google Search Central videos (Alan Kent's Ecommerce Essentials series, Martin Splitt, Gary Illyes). "Last updated" is the date shown on the page. Where a page is linked from a fetched page but was not itself fetched, it is marked "(not in local copy: re-read before quoting)". Google's documentation is the referee for this skill: when a video, claude-seo, marketing-skills or Backlinko/Ahrefs disagrees, this file wins.

## 1. Product structured data: which kind

**Intro to Product structured data**: https://developers.google.com/search/docs/appearance/structured-data/product (last updated 2025-12-10)
- Two classes. **Product snippets**: product pages where people cannot buy directly (editorial reviews, aggregators); more review options such as pros and cons. **Merchant listings**: pages where the customer buys from you; more product detail options (sizing, shipping, returns).
- Adding the required merchant-listing properties usually also makes the page eligible for product snippets. Add as many properties as you truthfully can; enhancements are shown at Google's discretion.
- Variants: use product variant markup (ProductGroup); both snippets and merchant listings support it.
- Business-wide policies (returns, loyalty programme) belong under `Organization` markup.
- Surfaces: product snippet (text result with rating/price/availability), popular products, shopping knowledge panel, Google Images, Lens. Enhancements: ratings, pros/cons, shipping, availability, price drop (computed by Google from price history, never guaranteed), returns.
- Providing both on-page structured data and a Merchant Center feed maximises eligibility; some experiences combine the two (for example a snippet may take price from the feed). The Shopping tab needs Merchant Center.

## 2. Merchant listing markup

**Merchant listing (Product, Offer)**: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing (last updated 2026-09-08)
- Eligible pages: only pages where a shopper can buy the product from you, not pages linking to other sellers. Google may verify the data before showing it.
- Product rich results support pages focused on one product (or variants of one product). Google recommends adding markup to product pages, not to pages that list products or a category.
- One currency per URL (separate URLs per currency).
- `Car` is not automatically a Product subtype: co-type `["Product", "Car"]` to attach ratings.
- Put `Product` markup in the initial HTML for best results. JavaScript-generated Product markup can make Shopping crawls less frequent and less reliable, which matters for fast-changing price and availability (changelog entry 2024-10-01).
- Required on Product: `name`, `image`, `offers` (an `Offer`; merchant listings do not accept `AggregateOffer` because the merchant must be the seller).
- Images: crawlable and indexable, represent the product, supported format; for best results several high-resolution images (at least 50,000 pixels, width x height) in 16x9, 4x3 and 1x1; a clear product shot (for example on white) is preferred.
- Recommended on Product: `aggregateRating`, `audience` (PeopleAudience), `brand.name` (at most one), `category` (Text and/or `CategoryCode` with Google Product Taxonomy `inCodeSet` + `codeValue`, added 2026-07-07; custom product types under 750 characters), `color`, `description` (strongly recommended), GTINs in numeric form (use the most specific: gtin8/12/13/14; `isbn` only on a co-typed Book), `hasAdultConsideration` (required for adult-oriented products; only `https://schema.org/SexualContentConsideration` supported; added 2026-05-20), `hasCertification` (up to 10; EPREL energy labels, vehicle CO2 classes), `inProductGroupWithID`, `isVariantOf`, `material`, `mpn`, `pattern`, `review` (reviewer must be a valid Person or Team name), `size`/`SizeSpecification`, `sku` (no whitespace, ASCII recommended), `subjectOf` (3DModel).
- Offer: `price` (greater than zero for merchant listings) + `priceCurrency` (ISO 4217), or the same inside `priceSpecification`; if both are given, `offers.price` wins. Recommended: `availability` (one value: BackOrder, Discontinued, InStock, InStoreOnly, LimitedAvailability, OnlineOnly, OutOfStock, PreOrder, PreSale, SoldOut), `itemCondition` (New/Refurbished/Used), `priceValidUntil` (a past date can stop the listing showing), `validFrom`/`validThrough`, `url` (one), `shippingDetails`, `hasMerchantReturnPolicy`.
- Prices: active price (no `priceType`, no `validForMemberTier`); strikethrough price (`priceType` = `https://schema.org/StrikethroughPrice`, `ListPrice` tolerated in transition) which turns the active price into a sale price; member price (`validForMemberTier`, beta). A price specification with both properties is ignored. Unit pricing (`referenceQuantity`) matters in the EU, New Zealand and Australia for goods sold by volume, length or weight.
- Sale duration (added 2026-07-07): `validFrom` plus `validThrough` or `priceValidUntil`, ISO 8601 with time and timezone; start not after end; on the Offer when `price` is the sale price, or on the sale `UnitPriceSpecification` (where `priceValidUntil` does not apply).
- Shipping (`OfferShippingDetails`): `deliveryTime` (handling + transit, min/max whole days, unit DAY), `shippingDestination` (`addressCountry`; regions only for US, Australia, Japan; postcodes for Australia, Canada, US), `shippingRate` (one per OfferShippingDetails, same currency as the offer; free = 0). Google recommends a business-wide shipping policy under `Organization` (`hasShippingService`) and offer-level markup only to override it.
- Returns (`MerchantReturnPolicy`): `applicableCountry` (up to 50), `returnPolicyCategory` (finite window needs `merchantReturnDays`), `returnFees`, `returnMethod`, `returnShippingFeesAmount`. Google recommends a standard policy under `Organization`; product-level policies support a subset and override the organisation policy. `returnPolicyCountry` is required for MerchantReturnPolicy (changelog March 2025).
- Precedence when policies are set in several places (strongest first): Merchant Center product feeds > Content API settings > Merchant Center or Search Console settings > product-level markup > organisation-level markup. Account-level shipping and returns can be set in Search Console and are copied to Merchant Center.
- Content policy: no markup for widely prohibited or regulated goods (weapons, recreational drugs, tobacco/vaping, gambling).
- Monitoring: Rich Results Test, then deploy a few pages and check with URL Inspection, then the Search Console **Merchant listings** report (buyable pages) and **Product snippets** report (other product pages); after a template release, watch for rising invalid items or falling valid items; Performance report by search appearance. A structured-data manual action removes rich-result eligibility only.

## 3. Product snippet markup

**Product snippet (Product, Review, Offer)**: https://developers.google.com/search/docs/appearance/structured-data/product-snippet (last updated 2026-09-08)
- Required: `name` plus one of `review`, `aggregateRating` or `offers` (the Rich Results Test may warn about offers without reviews).
- `AggregateOffer` (lowPrice, priceCurrency, highPrice, offerCount) is for one product sold by several merchants; never for a set of variants. For the price-drop enhancement use `Offer`.
- Pros and cons (`positiveNotes` / `negativeNotes` as ItemList, at least two statements): only editorial product review pages are eligible, not merchant product pages or customer reviews. Available in Dutch, English, French, German, Italian, Japanese, Polish, Portuguese, Spanish, Turkish.
- Same single-product, initial-HTML and JavaScript cautions as merchant listings.

## 4. Reviews: snippets and the reviews system

**Review snippet (Review, AggregateRating)**: https://developers.google.com/search/docs/appearance/structured-data/review-snippet (last updated 2026-09-08)
- Reviews must be visible on the marked-up page; about a specific item, not a category or list; include an aggregate when several reviews are marked up; never aggregate reviews from other websites.
- Added 2026-07-24: no fake reviews and no incentivised reviews (money, discounts, vouchers, free products) unless the incentive is clearly and prominently disclosed, on the page and in markup.
- Recommendation (2025-01-15): accept ratings only with a review comment and the author's name.
- Clarified 2025-11-12: use one way of saying what is reviewed (nesting or `itemReviewed`, not both).
- Self-serving reviews: a LocalBusiness/Organization page that controls reviews about itself (directly or via an embedded Google/Facebook reviews widget) is not eligible for stars. Ratings for businesses must come directly from users, not editors. Violations can bring a manual action.
- AggregateRating needs `ratingCount` or `reviewCount`; bestRating defaults to 5, worstRating to 1. Reviewer `author` names must be real names under 100 characters.

**Reviews system**: https://developers.google.com/search/docs/appearance/reviews-system (last updated 2025-12-10)
- Rewards reviews with insightful analysis and original research by experts or enthusiasts; demotes thin content that summarises products. Covers single-item reviews, head-to-head comparisons and ranked lists, about products, services, businesses, media.
- Evaluates first-party standalone review content, not users' reviews on a product page. Mostly page-level; sites with a lot of review content can be evaluated site-wide.
- Languages: English, Spanish, German, French, Italian, Vietnamese, Indonesian, Russian, Dutch, Portuguese, Polish.
- Product structured data may help identify a review but is not relied on. Recovery is possible over time after improvements. Updates are continuous: since the November 2023 reviews update Google no longer announces them (Search Status Dashboard).
- Guidance page "Write high quality reviews": https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews (not in local copy: re-read before quoting).

**Ranking systems guide**: https://developers.google.com/search/docs/appearance/ranking-systems-guide (last updated 2025-12-10)
- The helpful content system became part of the core ranking systems in March 2024; there is no separate "helpful content update" any more.

## 5. Spam policies that hit stores and affiliates

**Spam policies**: https://developers.google.com/search/docs/essentials/spam-policies (last updated 2026-08-28; apply to generative AI responses too since May 2026)
- **Thin affiliation**: affiliate pages whose descriptions and reviews are copied from the merchant with no added value, or cookie-cutter network content. Good affiliates add price information, original reviews, rigorous testing and ratings, navigation of products or categories, and comparisons.
- **Link spam** includes sending someone a product in exchange for a post with a link, paid links that pass credit, advertorials with followed links, keyword-anchor links in guest posts or press releases. Paid and sponsored links are fine when qualified with `rel="sponsored"` or `nofollow`.
- **Site reputation policy** (renamed from "site reputation abuse"; EEA enforcement changed August 2026): third-party content placed on a host mainly to borrow its ranking signals. Not a violation: affiliate links "treated appropriately" throughout a page, authored freelance affiliate content with editorial oversight, an integrated coupons section with disclosure and editorial responsibility. Likely action: unauthored, unintegrated affiliate articles copied from a marketplace.
- **Expired domain abuse**, **scaled content abuse** (many pages, however produced, with little value; separate pages for every query variation to manipulate AI responses counts too), **doorway abuse** (substantially similar pages closer to search results than a browsable hierarchy), **scraping**.
- **Policy circumvention**: using new subdomains, subdirectories or sites to keep violating policies can bring broader action.

**Qualify outbound links**: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links (last updated 2025-12-10)
- `rel="sponsored"` for ads and paid placements (nofollow still acceptable). `rel="ugc"` for user content. For links inside your own site, use robots.txt `disallow` to stop crawling, not nofollow; to keep a page out of the index, allow crawling and use `noindex`.

## 6. Crawling, URLs, facets and duplicates

**URL structure**: https://developers.google.com/search/docs/crawling-indexing/url-structure (last updated 2026-10-21)
- Follow IETF STD 66; don't change content with `#` fragments (use the History API); parameters as `key=value` joined by `&` (commas fine for multiple values); descriptive words; audience language; hyphens not underscores; as few parameters as possible; URLs are case-sensitive, so normalise case. Additive filtering, sort/referral/session parameters and infinite calendars explode URL counts: block problem URLs in robots.txt, and manage faceted navigation per the faceted-navigation guide.
- Faceted navigation guide: https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation (added December 2024 per the changelog; not in local copy: re-read before quoting).

**Crawl budget**: https://developers.google.com/crawling/docs/crawl-budget (last updated 2026-07-22)
- For large or fast-changing sites: consolidate duplicates; block sorted versions and infinite-scroll duplicates in robots.txt; don't use `noindex` to save crawl budget (Google still fetches the page); don't use robots.txt to temporarily shift budget; 404/410 for removed pages; remove soft 404s; keep sitemaps current with `lastmod`; avoid redirect chains; support 304.

**Consolidate duplicate URLs**: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls (last updated 2026-07-10)
- `rel="canonical"` is the preferred method; it is a hint. Don't use robots.txt for canonicalisation (blocked URLs can still be indexed without content). Don't use `noindex` to choose a canonical within a site.

**Canonicalization**: https://developers.google.com/search/docs/crawling-indexing/canonicalization (last updated 2026-08-20)
- Sorting and filtering results of a category page are a normal source of duplicates.

**Structured data general guidelines**: https://developers.google.com/search/docs/appearance/structured-data/sd-policies (last updated 2026-07-10)
- JSON-LD recommended; don't block marked-up pages; mark up only visible content; up-to-date information; complete required properties; place markup on the page it describes; put the same markup on duplicate pages, not only the canonical; if you mark up reviews, include all visible ones. No guarantee of rich results.

## 7. Images and page experience

**Image SEO**: https://developers.google.com/search/docs/appearance/google-images (last updated 2026-03-02)
- Supported formats: BMP, GIF, JPEG, PNG, WebP, SVG, AVIF. Preferred image via `primaryImageOfPage` or `og:image` (not a logo or text-heavy image; high resolution). Descriptive file names, useful alt text without stuffing.

**Core Web Vitals**: https://developers.google.com/search/docs/appearance/core-web-vitals (last updated 2025-12-10)
- Good: LCP within 2.5 s, INP under 200 ms, CLS under 0.1 (INP replaced FID in March 2024).

**Generative AI content**: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content (last updated 2026-10-01)
- Fact-check AI output, including titles, descriptions, structured data and alt text. Merchant Center policy: AI-generated images need IPTC `DigitalSourceType` `TrainedAlgorithmicMedia`; AI-generated titles and descriptions must be supplied separately and labelled as AI-generated.

## 8. AI features and agents

**Optimizing for generative AI features**: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (last updated 2026-07-10)
- AI Overviews and AI Mode run on core ranking (RAG, query fan-out); SEO best practice still applies; "AEO/GEO" is SEO. Eligibility: indexed and snippet-eligible, and the site must be included in Search generative AI features in Search Console.
- Non-commodity content: first-hand reviews beat summaries. Don't create a page for every fan-out query (scaled content abuse).
- AI answers can show product listings and product information; Merchant Center feeds and Business Profiles help products appear. Business Agent is an optional conversational experience.
- Ignore for Google: llms.txt and other AI files, "chunking", rewriting for AI, inauthentic mentions, special schema for AI (structured data is still useful for rich results).
- Measure with the Search Console Generative AI performance report (rolled out to all sites 31 August 2026).
- Agents: browser agents read screenshots, DOM and the accessibility tree; see web.dev agent-friendly guidance; protocols like the Universal Commerce Protocol (UCP) "are emerging".

**AI features and your website**: https://developers.google.com/search/docs/appearance/ai-features (last updated 2025-12-10)
- Keep Merchant Center and Business Profile information up to date; AI feature traffic counts in the Performance report "Web" totals.

## 9. Recovery and monitoring

**Core updates**: https://developers.google.com/search/docs/appearance/core-updates (last updated 2025-12-10)
- Wait for the rollout to finish and at least a week more; compare week vs week; small drops (2 to 4) need no drastic action; large drops: self-assess the site as a whole; avoid quick fixes; deleting content is a last resort; recovery can take months or the next core update.

**Debugging traffic drops**: https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops (last updated 2025-12-10)
- Check the Search Console Data Anomalies page first; view 16 months; compare periods; split by search type, query, page, country, device; use Google Trends for market-wide changes.

## 10. Retired or changed features relevant to stores

| Feature | Status | Source |
|---|---|---|
| HowTo rich results | Gone (mobile Aug 2023, desktop 13 Sep 2023) | blog 2023-08 howto-faq-changes |
| FAQ rich results | Not shown from 7 May 2026; docs removed June 2026 | search-docs-updates |
| Sitelinks search box | Gone; docs removed 29 Nov 2024 | search-docs-updates |
| Breadcrumb rich result | Desktop only since January 2025 | sd-breadcrumb, changelog |
| Vehicle listing | Phased out June 2025; removed from Rich Results Test and Search Console 9 Sep 2025 | blog 2025-06 simplifying |
| EnergyConsumptionDetails | Replaced by `Certification` (`hasCertification`) from April 2025; old pattern still read | merchant listing, changelog |
| Helpful content system | Merged into core ranking, March 2024 | ranking systems guide |
| Reviews update announcements | Stopped after November 2023; system updates continuously | status dashboard |

## 11. Google Search Central videos (Ecommerce Essentials and related)

- Alan Kent, "Merchant listing experiences eligibility (6 tips)" (2023-01-17): use structured data and a Merchant Center feed (start with markup, then an auto feed, then a direct feed); keep one simple unit price; verify shipping display; add GTIN, MPN or brand + name; SKU is not an identifier across merchants; validate in the Merchant listings report.
- Alan Kent, "How to make your ecommerce website stand out in Google Search (6 tips)" (2022-07-28): check title links; no dynamic data (price, stock) in titles; key images at least 1200 px wide; don't restrict `max-image-preview`; price drop needs one specific price; Business Profile only with a physical presence.
- Alan Kent, "How to improve your ecommerce website's presence in Search results (6 tips)" (2022-08-29): feeds help discovery and are read more reliably; price mismatches can hurt products until fixed; automatic item updates; local inventory feed + Business Profile; Shopping tab needs a feed (free listings); Manufacturer Center.
- Alan Kent, "How to optimize images for your ecommerce website" (2022-05-06): width/height to stop CLS, responsive srcset, WebP/AVIF, tuned quality, long caching, hero image first, lazy-load only below the fold.
- Martin Splitt with Zillow, "Product page performance problems" (2022-12-29): repeated Lighthouse runs per template, bundle analysis, drop heavy plugins and GIF loaders.
- Martin Splitt, "How to avoid duplicate content" (2024-11-12): duplicates do not lower site quality; canonical is a hint; fix internal links; 301 when external links point at the wrong URL; merge near-identical pages.
- Gary Illyes, Non-Canonical Cabinet (2026-10-14): keywords in URLs are a tiny signal; hyphens, not underscores.

## 12. Second pass (2026-10-27): more Google pages and videos that matter to stores

Documentation points confirmed in the local copy while checking the batch 8-32 video notes:
- **Irrelevant redirects** (site-move-with-url-changes): redirecting many old URLs to one irrelevant page such as the home page can be treated as a soft 404; redirecting to a page that consolidates the old content is fine. Applies to discontinued products (T90).
- **Soft 404** (gsc-page-indexing-report, crawl-budget): return a real 404 for "not found" pages; soft 404s keep being crawled and waste budget.
- **Crawl budget thresholds** (crawl-budget, 2026-07-22): mainly for 1 million+ pages changing weekly or 10,000+ pages changing daily.
- **Sitemaps** (sitemaps-build): 50 MB uncompressed or 50,000 URLs per file; sitemap index optional; `lastmod` used only when consistently accurate; changes to main content, structured data or links count as significant.
- **robots.txt caching** (robots-txt-how-google-interprets): cached up to 24 hours, longer if refresh fails.
- **Locale and IP** (international-multiregional, google-crawlers-overview): Googlebot mostly egresses from US IP addresses and does not vary location per site; do not adapt content by IP; use hreflang, locale URLs and explicit links.
- **data-nosnippet** (robots-meta-tag): keeps marked text out of snippets.
- **Page experience** (page-experience): there is no single page experience signal; core ranking looks at several signals aligned with it.
- **Removal-based demotion** (ranking-systems-guide): many valid copyright removal requests, and complaints about counterfeit goods, can demote other content on the site.
- **Video features** (video-best-practices): key moments, video mode and other video features need a dedicated watch page where the video is the main content.
- **Multimodal reporting** (blog 2026-09 web-multimodal-in-sc): a multimodal search type filter (Lens, Circle to Search, image uploads, Chrome "Search this image") in the Performance and Generative AI reports.
- **Retired tools** (search-docs-updates, 1 Dec 2023): Mobile-Friendly Test and Mobile Usability report removed from the docs.

Videos (batches 8-32 and the Whisper set; short paraphrases, full list in techniques-2.md):
- Gary Illyes, "Crawling Challenges: What the 2025 Year-End Report Tells Us" (2026): facets and action parameters (add to cart, wishlist) are the biggest crawl problems; robots.txt for both.
- Allan Scott, "Handling Dupes" (2024): 200 "no longer available" pages cluster as duplicates; regional pages differing only by price cluster too.
- Daniel Waisberg, "SEO for ecommerce - Google Search Console Training" (2020): product report errors vs warnings; Search appearance filter to find templates missing markup; analytics funnel.
- Irina (Google Shopping), "Let's talk shopping markup" (2024): use markup and Merchant Center together; only Merchant Center sets refresh timing; troubleshoot price mismatches and Shopping policies.
- Alan Kent, "How to SEO optimize your ecommerce website (8 Tips)" and "How to make your ecommerce website mobile friendly (8 Tips)" (2022): business goals first, buying stages, variant URLs, permanent sale URLs, mobile parity and usability.
- Alan Kent, "How to get your products into Search" (2021): all products to Merchant Center (free listings since 2020), feed options, organic lag behind feed updates.
- Martin Splitt, "Should I redirect all 404s to the homepage?" (2025): no; 404/410 for discontinued, 301 only for moved.
- John Mueller and Martin Splitt, "Should you block your Search result pages?" (2026): build real category pages instead of indexing internal search.
- John Mueller, Search News (2024): `srsltid` is Merchant Center auto-tagging; Organization-level return policy; ProductGroup variants. (Q4 2026): Merchant Center AI performance and Search Console multimodal reports.
