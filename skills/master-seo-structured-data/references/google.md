# What Google's documentation says about structured data

Short paraphrases of Google Search Central pages, fetched 2026-10-26. Each entry: page, URL, "last updated" date shown on the page, then the rules. Google's documentation is the referee for this skill: when anything else (videos, claude-seo, marketing-skills, schema.org) disagrees, this file wins. Re-check the live page before relying on a detail older than six months.

Contents: 1 Intro · 2 General guidelines · 3 Search gallery · 4 Retirements and changes (changelog) · 5 Type pages · 6 Related pages · 7 Gallery types not in the local copy

---

## 1. Introduction to structured data
https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data (updated 2025-12-10)
- Structured data gives Google explicit clues about a page's meaning; it can make a page eligible for rich results. Google also uses it to understand entities (people, companies, books) and may use `sameAs` and other schema.org data for future features.
- Google's own documentation, not schema.org, is definitive for Search behaviour. schema.org has many types and properties Google does not use (they may help other engines).
- Formats: JSON-LD (recommended, easiest to maintain), Microdata, RDFa. All three are "equally fine" if valid. JSON-LD can sit in `<head>` or `<body>`, and Google can read JSON-LD injected by JavaScript.
- Markup must be on the page it describes. Don't create blank pages to hold markup; don't mark up information that isn't visible, even if accurate.
- All required properties are needed for eligibility. More recommended properties can help, but "fewer but complete and accurate" beats many badly-formed ones.
- Test with the Rich Results Test during development; watch the rich result status reports after deployment (templates and serving can break markup later).
- Measuring: before/after test on a few stable pages with months of Search Console data; confirm Google found the markup with URL Inspection; compare in the Performance report (filter by URL, search appearance).
- Case studies Google quotes (their figures, not promises): Rotten Tomatoes +25% CTR on enhanced pages; Food Network +35% visits after converting 80% of pages; Rakuten 1.5x time on page; Nestlé +82% CTR for rich-result pages.
- data-vocabulary.org markup is no longer eligible (sunset announced Jan 2020; ineligible from 29 Jan 2021 per the Oct 2020 changelog).

## 2. General structured data guidelines
https://developers.google.com/search/docs/appearance/structured-data/sd-policies (updated 2026-07-10)
- Markup must not violate Google's content policies or spam policies. A structured-data issue can bring a **manual action**: the page loses rich-result eligibility; ranking in web search is not affected. Check the Manual Actions report.
- No guarantee: valid markup *enables* a feature, never guarantees it. Common reasons a rich result doesn't show: Google judged another layout better for that user; markup not representative of the main content or misleading; errors the Rich Results Test can't catch; marked-up content hidden; guideline violations.
- Technical: one of the three formats; don't block marked-up pages with robots.txt, `noindex` or other access control. Rich Results Test and URL Inspection catch most technical errors.
- Quality (not machine-testable; can stop display or be treated as spam): follow spam policies; keep information up to date (no rich results for stale time-sensitive content); original content; **don't mark up content not visible to readers**; no irrelevant or misleading markup (e.g. fake reviews); no impersonation or misrepresenting ownership, affiliation or purpose; follow each feature's own content policies.
- Relevance: markup must truly represent the page (a woodworking site labelling instructions as recipes is irrelevant markup).
- Completeness: all required properties; more recommended properties give a better result. Reviews or ratings not by actual users may lead to a manual action.
- Location: put markup on the page it describes unless the feature doc says otherwise. Duplicate pages: put the same markup on all duplicates, not only the canonical.
- Specificity: use the most specific schema.org type and property names.
- Images: relevant to the page; all image URLs crawlable and indexable.
- Multiple items: nest them under one main item, or give separate items and link related ones with `@id` (if a recipe and its video aren't linked, Google may not know the video belongs to the recipe). Include the main type that reflects the page's focus. If you mark up reviews, mark up all reviews visible on the page.

## 3. Search gallery (features Google supports)
https://developers.google.com/search/docs/appearance/structured-data/search-gallery (updated 2026-10-16)
Listed features: Article; Breadcrumb; Carousel (only combined with Recipe, Course list, Restaurant, Movie); Course list; Dataset (appears in Dataset Search); Discussion forum; Education Q&A; Employer aggregate rating; Event; Image metadata; Job posting; Local business; Math solver; Movie; Organization; Product; Profile page; Q&A; Recipe; Review snippet (for Book, Recipe, Movie, Product, Software App, Local business); Software app; Speakable; Subscription and paywalled content; Vacation rental; Video.
Not in the gallery any more: FAQ, How-to, Sitelinks search box, Special announcement, Course info, Claim review (fact check), Estimated salary, Learning video, Vehicle listing, Practice problem, Home activities, Book actions (see 4).

## 4. Retirements and notable changes (dated)
Sources: documentation changelog https://developers.google.com/search/updates (updated 2026-10-23); blog posts 2023-08 "Changes to HowTo and FAQ rich results", 2025-06 "Simplifying the search results page" (updated 2025-09-08), 2025-11 "Update on our efforts to simplify the search results page".

| Date | Change |
|---|---|
| Jan 2020 | data-vocabulary.org sunset announced (first date 6 Apr 2020) |
| 17 Mar 2020 | Event: optional `eventAttendanceMode`, `VirtualLocation`, `eventStatus` values for changed/online events (online properties later removed, 5 Jun 2025) |
| 30 Oct 2020 | data-vocabulary.org timeline updated: ineligible for rich results from 29 Jan 2021 |
| 9 Aug 2021 | Structured Data Testing Tool redirected to a tool-chooser page; Schema Markup Validator stable at validator.schema.org |
| Sep 2019 (still in force) | Self-serving reviews: LocalBusiness/Organization pages reviewing themselves ineligible for review stars (review-snippet doc links the 2019 blog post) |
| 4 May 2023 | Video `description` moved from required to recommended |
| 2 Aug 2023 | LocalBusiness `review`/`aggregateRating` recommended only for sites reviewing *other* businesses |
| 8 Aug 2023 | FAQ rich results limited to well-known authoritative government and health sites; How-to limited to desktop |
| 15 Aug 2023 | Opening-hours `dayOfWeek` only standard schema.org values, in English |
| 13 Sep 2023 | How-to rich results gone on desktop too (deprecated); docs removed; report and Rich Results Test support dropped ~30 days later; Search Console API support removed after 180 days |
| 17 Oct 2023 | Article: timezone reminder; without one Google assumes Googlebot's timezone (PST) |
| 18 Oct 2023 | Paywalled content markup supported in the Rich Results Test |
| 29 Nov 2023 | Organization doc (merged the old Logo doc) |
| 27 Nov 2023 | ProfilePage and DiscussionForumPosting docs added; Q&A recommendations expanded |
| 9 Jan 2024 | Google examples switch in-page `@id` values to hash fragments (`#...`); existing ids needn't change |
| 8 Feb 2024 | Web Stories: no icon in Google Images; grid view became a carousel |
| 20 Feb 2024 | Product variants (`ProductGroup`, `isVariantOf`) |
| 29 Feb 2024 | Structured data carousels (beta) doc (ItemList on summary pages; limited regions) |
| 28 Mar 2024 | Guided recipes removed (Assistant feature gone) |
| 17 Apr 2024 | Video carousel (limited access) removed; markup can stay |
| 1 May 2024 | Product docs split into intro / product snippet / merchant listing |
| 4 Jun 2024 | Discussion forum: `SocialMediaPosting` supported; image/video-only comments allowed |
| 11 Jun 2024 | Home activities docs removed; Organization-level return policies added |
| 23 Aug 2024 | Perspectives renamed Forums (profile page / forum markup) |
| 26 Aug 2024 | Organization: some properties influence the logo/knowledge panel, others disambiguate behind the scenes |
| 10 Sep 2024 | Video `ineligibleRegion` accepted |
| 23 Sep 2024 | Sale pricing with `priceType` (strikethrough) |
| 1 Oct 2024 | Product markup: initial HTML recommended; JS-generated Product markup works but can make Shopping crawls less frequent and less reliable |
| 3 Oct 2024 | `Certification` replaces `EnergyConsumptionDetails` from April 2025 (old pattern still accepted) |
| Oct 2024 / 29 Nov 2024 | Sitelinks search box no longer shown; docs removed and `nositelinkssearchbox` archived |
| 15 Jan 2025 | Review snippet: recommend accepting only ratings that come with a comment and author name |
| 22 Jan 2025 | Breadcrumbs shown on desktop results only (not mobile) |
| 13 Feb 2025 | Price encoding: `priceType` and beta `validForMemberTier` (active, strikethrough, member prices) |
| 14 Mar 2025 | Return policy examples add `returnPolicyCountry` ("required for MerchantReturnPolicy") |
| 23 Apr 2025 | Special announcement deprecated from 31 Jul 2025 |
| 5 Jun 2025 | Events must be bookable by the public and at a physical location; online-event properties removed |
| 5 Jun 2025 | Recipe `image` affects only recipe rich results, not the text-result image |
| 10-17 Jun 2025 | Loyalty program markup (available AU, BR, CA, FR, DE, MX, UK, US); return policy doc moved to its own page |
| 12 Jun 2025 | Retirement announced: Book actions, Course info, Estimated salary, ClaimReview, Learning video, Special announcement, Vehicle listing ("won't affect ranking") |
| 11 Jul 2025 | Offer-level return policies support only a subset; merchant-level policies must sit under `Organization`; loyalty programs defined under Organization or Merchant Center |
| 28 Aug 2025 | JavaScript-based paywall guidance added (JS-revealed paywalls make it hard to tell which content is paywalled) |
| 9 Sep 2025 | Course info, Estimated salary, Learning video, Special announcement, Vehicle listing docs removed; these and ClaimReview dropped from Search Console reports, Rich Results Test and search-appearance filters (API until Dec 2025; bulk export fields NULL from 1 Oct 2025) |
| 5 Nov 2025 | Practice problem deprecated (tooling removed Jan 2026); Dataset clarified as Dataset Search only, not Google Search; **Book actions deprecation banner removed** ("still a feature using the markup") |
| 12 Nov 2025 | Review snippet: don't use multiple ways of indicating the reviewed item; merchant shipping policy markup (Organization-level) |
| Dec 2025 | JS: Google may not render pages with non-200 status; `noindex` in the original HTML may stop rendering; canonical should match between raw and rendered HTML |
| 6 Jan 2026 | Practice problem docs removed |
| 24 Mar 2026 | More Discussion Forum and Q&A properties (comment thread structure) |
| 7-8 May 2026 | **FAQ rich result no longer shown in Google Search from 7 May 2026** (all sites) |
| 20 May 2026 | `hasAdultConsideration` for merchant listings and product variants |
| 15 Jun 2026 | FAQ rich result docs removed |
| 7 Jul 2026 | `Product.category` (Text and `CategoryCode`); sale duration with `validFrom` + `validThrough`/`priceValidUntil` |
| 24 Jul 2026 | Review snippet guideline: no fake or undisclosed incentivised reviews |
| 24 Sep 2026 | VideoObject `creator` (and `author`) documented; supported `interactionStatistic` types listed |

Old FAQPage markup: Google said in 2023 that unused structured data "does not cause problems" and there is no need to proactively remove it. Same logic applies after May 2026.

## 5. Type pages

### Article (Article, NewsArticle, BlogPosting)
https://developers.google.com/search/docs/appearance/structured-data/article (updated 2026-09-08)
- Helps Google show better title text, images and dates. No markup is required for Top stories. **No required properties.**
- Recommended: `author` (Person or Organization), `author.name`, `author.url` (or `sameAs`; internal profile pages should carry ProfilePage markup), `datePublished`, `dateModified` (ISO 8601 with timezone, otherwise Googlebot's timezone is assumed), `headline` (no hard length limit since Jan 2023; long titles truncate), `image` (relevant, crawlable, supported format; best: several high-resolution images, at least 50,000 pixels (width x height), in 16x9, 4x3 and 1x1).
- Author best practices: list every visible author, each in its own `author` entry; `author.name` holds only the name (no "posted by", job title, honorific or publisher name: use `jobTitle`, `honorificPrefix`, `publisher`); Person for people, Organization for organisations, never `Thing`.
- Multi-part articles: canonical to each part or a view-all page, not page 1. Paywalled content: add paywall markup.

### Breadcrumb (BreadcrumbList)
https://developers.google.com/search/docs/appearance/structured-data/breadcrumb (updated 2026-09-08)
- Available on **desktop** in all regions and languages (not mobile, since Jan 2025).
- At least two `ListItem`s. Required per item: `item` (URL, or `@id` in JSON-LD; not needed on the last item, which defaults to the page URL), `name`, `position` (1 = start).
- Represent a typical user path rather than mirroring the URL; the home/root and the page itself may be omitted. Multiple trails allowed (array of BreadcrumbLists).

### Organization
https://developers.google.com/search/docs/appearance/structured-data/organization (updated 2026-09-08)
- Put it on the home page or one "about" page; not needed on every page. No required properties.
- Use the most specific subtype (`OnlineStore` over `OnlineBusiness`; a local business uses the most specific `LocalBusiness` subtype and also the LocalBusiness doc).
- Focus on user-useful properties: `name`/`alternateName` (same as the site name), real-world presence (`address`, `telephone`) and online presence (`url`, `logo`).
- Recommended list: `address` (PostalAddress; multiple allowed), `alternateName`, `contactPoint` (telephone with country code, email), `description`, `email`, `foundingDate`, `globalLocationNumber`, `hasMerchantReturnPolicy`, `hasMemberProgram`, `hasShippingService`, `iso6523Code` (`0060:` DUNS, `0088:` GLN, `0199:` LEI), `legalName`, `logo`, `naics`, `numberOfEmployees`, `sameAs` (social/review profiles; several allowed), `taxID` (matches the address country), `telephone`, `url`, `vatID`. `duns`/`leiCode` work but `iso6523Code` is preferred.
- Logo: at least 112x112 px, crawlable and indexable, supported format, looks right on white.

### Local business
https://developers.google.com/search/docs/appearance/structured-data/local-business (updated 2026-09-08)
- Feeds the knowledge panel (hours, departments) and, for limited-access partners, restaurant carousels. Bookings/orders in results come through the Maps Booking API, not markup.
- Required: `name`, `address` (PostalAddress, as complete as possible).
- Recommended: `aggregateRating` and `review` (**only for sites that capture reviews about other local businesses**), `department` (name as "{store} {department}" unless separately branded), `geo` (latitude/longitude, **at least 5 decimal places**), `menu`, `openingHoursSpecification` (`dayOfWeek`, `opens`, `closes` hh:mm:ss; `validFrom`/`validThrough` for seasonal closures; 24 h = 00:00-23:59; closed all day = 00:00-00:00; past-midnight hours in one spec), `priceRange` (under 100 characters or not shown), `servesCuisine`, `telephone` (country and area code), `url` (working location URL).
- Multiple types go in an `@type` array; `additionalType` isn't supported. Follow the Organization doc too.

### Review snippet (Review, AggregateRating)
https://developers.google.com/search/docs/appearance/structured-data/review-snippet (updated 2026-09-08)
- Supported for Book, Course list, Event, Local business (only sites reviewing other businesses), Movie, Product, Recipe, Software App; also CreativeWorkSeason/Series, Episode, Game, MediaObject, MusicPlaylist, MusicRecording, Organization (only sites reviewing other organisations). Employer reviews use EmployerAggregateRating.
- Guidelines: aggregate of many people = AggregateRating; name the reviewed item by nesting or by `itemReviewed` (one way only, Nov 2025); reviews must be readily visible on the page (text and rating; the aggregate visible if marked up); recommended to accept only ratings with a comment and author name; review a specific item, not a category or list; with multiple reviews also include the aggregate; **don't aggregate reviews or ratings from other websites**; **no fake or undisclosed incentivised reviews** (no genuine experience; written for money, discounts, vouchers or free products without clear, prominent disclosure).
- Local business / Organization extra rules: if the entity controls reviews about itself, its LocalBusiness/Organization pages are ineligible for stars, whether the reviews are in its own markup or an embedded third-party widget (Google or Facebook reviews); ratings must come directly from users; no editor-compiled ratings.
- Review required: `author` (valid name, under 100 characters: "50% off until Saturday" is not a name), `itemReviewed` (unless nested), item `name`, `reviewRating`, `reviewRating.ratingValue` (number, fraction or percentage; dot decimal). Recommended: `datePublished`, `bestRating` (default 5), `worstRating` (default 1).
- AggregateRating required: `itemReviewed` (unless nested), item `name`, `ratingValue`, and `ratingCount` or `reviewCount`. Recommended `bestRating`, `worstRating`.

### Product (intro)
https://developers.google.com/search/docs/appearance/structured-data/product (updated 2025-12-10)
- Two classes: product snippets (pages where you can't buy: editorial reviews, aggregators) and merchant listings (pages where customers buy from you). Merchant listing properties usually also qualify a page for snippets. Variants: product variant markup.
- Recommends Organization-nested return policy and loyalty program markup for stores.
- Experiences: product snippet, popular products, shopping knowledge panel, Google Images; enhancements: ratings, pros/cons, shipping, availability, price drop (computed by Google), returns.
- Markup plus a Merchant Center feed "maximizes eligibility"; some experiences combine both (snippets may take price from the feed).

### Product snippet
https://developers.google.com/search/docs/appearance/structured-data/product-snippet (updated 2026-09-08)
- Only pages focused on a single product (or variants of one product); "shoes in our shop" is not a product. Mark up product pages, not listing/category pages.
- One distinct URL per currency. `Car` needs co-typing `["Product","Car"]` to carry ratings.
- Pros and cons only for editorial product review pages (not merchant pages or customer reviews); at least two statements via `positiveNotes`/`negativeNotes` (ItemList of ListItem `name`); languages: Dutch, English, French, German, Italian, Japanese, Polish, Portuguese, Spanish, Turkish.
- Required: `name`; one of `review`, `aggregateRating`, `offers` (offers alone may trigger a warning). Reviewer name must be a valid Person or Team name.
- Offer: `price` (or `priceSpecification.price`); recommended `availability` (BackOrder, Discontinued, InStock, InStoreOnly, LimitedAvailability, OnlineOnly, OutOfStock, PreOrder, PreSale, SoldOut), `priceCurrency` (ISO 4217; required for merchant listings so always add it), `priceValidUntil` (a past date can stop display). AggregateOffer: `lowPrice`, `priceCurrency`; recommended `highPrice`, `offerCount`; not for variants. Price drop needs `Offer`, not `AggregateOffer`.
- Content: no widely prohibited/regulated goods (weapons, recreational drugs, tobacco/vaping, gambling products). Initial HTML recommended for merchants; JS-generated Product markup needs server capacity.

### Merchant listing
https://developers.google.com/search/docs/appearance/structured-data/merchant-listing (updated 2026-09-08)
- Only pages where the shopper can buy from you; Google may verify data. Same single-product, per-currency URL, `Car` co-typing and initial-HTML rules as snippets; also the Merchant Center free listings guidelines.
- Required: `name`, `image` (clear product photos, crawlable), `offers` (an `Offer`, not AggregateOffer), `offers.price` > 0 (or `priceSpecification.price`), `priceCurrency`.
- Recommended Product: `aggregateRating`, `audience` (PeopleAudience), `brand.name` (one), `category` (Text and/or CategoryCode, Jul 2026), `color`, `description`, `gtin`/`gtin8/12/13/14`/`isbn` (numeric, most specific), `hasAdultConsideration`, `hasCertification` (up to 10), `inProductGroupWithID`, `isVariantOf`, `material`, `mpn`, `pattern`, `review`, `size`/SizeSpecification, `sku` (no whitespace, ASCII recommended, one value), `subjectOf` (3DModel, glTF `.gltf`/`.glb`).
- Recommended Offer: `availability`, `hasMerchantReturnPolicy`, `itemCondition` (New/Refurbished/Used), `priceValidUntil`, `shippingDetails`, `url` (one), `validFrom`, `validThrough`.
- Prices: active price (no `priceType`, no `validForMemberTier`), strikethrough (`priceType` = StrikethroughPrice; `ListPrice` allowed in a transition period), member price (`validForMemberTier`, beta `membershipPointsEarned`). A spec with both `priceType` and `validForMemberTier` is ignored. If both `offers.price` and `priceSpecification` give the active price, `offers.price` wins. Unit pricing with `referenceQuantity` (important in EU, NZ, Australia).
- Sale duration: `validFrom` + (`validThrough` or `priceValidUntil`), ISO 8601 with time and timezone; on the Offer when `price` is the sale price, or on the sale `PriceSpecification` (no `priceValidUntil` there).
- Shipping (`OfferShippingDetails`): `deliveryTime` (handlingTime/transitTime with min/max days, unit DAY or d), `shippingDestination` (addressCountry; region codes for US, AU, JP; postal codes for AU, CA, US; not both), `shippingRate` (value or maxValue + currency; 0 = free).
- Returns (`MerchantReturnPolicy`, product level): required `applicableCountry` (up to 50), `returnPolicyCategory` (Finite window needs `merchantReturnDays`); recommended `returnFees` (FreeReturn, ReturnFeesCustomerResponsibility, ReturnShippingFees + `returnShippingFeesAmount`), `returnMethod`. Prefer Organization-level policies; product-level overrides.
- Precedence (strongest first): product feed in Merchant Center > Content API settings > Merchant Center / Search Console settings > product-level markup > Organization-level markup.
- Certification: `issuedBy.name` (EC/European_Commission, ADEME, BMWK), `name` (EPREL, Vehicle_CO2_Class, Vehicle_CO2_Class_Discharged_Battery), `certificationIdentification` or `certificationRating`.

### Event
https://developers.google.com/search/docs/appearance/structured-data/event (updated 2026-09-08)
- Regions: Australia, Brazil, Canada, Germany, India, Latin America, Spain, UK, US (languages listed on the page). Ticketing platforms already integrated with Google: just keep posting there.
- Each event on its own URL with its own markup; pages about one event. Multi-day: start and end; separately ticketed performances = separate Events.
- Content: accurate name, start date, location; no non-events (trip packages, sales, business hours, coupons); bookable by the general public; no school events for minors; **no virtual-only events**.
- Dates: give the UTC offset; date-only when time unknown; never midnight placeholders.
- Required: `location` (Place with `address` and `name`), `location.address`, `name` (the event, not the venue, no sales text), `startDate`. Recommended: `description`, `endDate`, `eventStatus` (keep `startDate` when cancelled/postponed/rescheduled; `previousStartDate` with EventRescheduled), `image` (1920 px wide recommended, 720 px minimum), `location.name`, `offers` (one per ticket type; `price` lowest incl. fees, 0 if free; `priceCurrency`; `availability` InStock/SoldOut/PreOrder; `validFrom`; `url` to a crawlable ticket page), `organizer` (name, url), `performer`.

### Video
https://developers.google.com/search/docs/appearance/structured-data/video (updated 2026-09-24)
- Required: `name` (unique per video), `thumbnailUrl` (stable URL), `uploadDate` (with timezone).
- Recommended: `contentUrl` (preferred: lets Google fetch the file) or `embedUrl` (player URL, not the page), `creator`/`author` (name, url), `description` (unique), `duration` (ISO 8601), `expires` (only if it expires), `hasPart` (Clip), `ineligibleRegion` or `regionsAllowed`, `interactionStatistic` (WatchAction, LikeAction, CommentAction, ShareAction...; replaces `interactionCount`), `publication` (BroadcastEvent).
- LIVE badge: `publication` BroadcastEvent with `isLiveBroadcast`, `startDate`, `endDate` (required once finished); use the Indexing API when it goes live, ends, or changes (Indexing API supports livestreams only for video).
- Key moments: Google detects automatically; you can set them with `Clip` (`name`, `startOffset`, `url` with time parameter; recommended `endOffset`; no two clips with the same start) or `SeekToAction` (`target` with `{seek_to_second_number}`, `startOffset-input` = `required name=seek_to_second_number`). Video must allow deep links, be at least 30 s long and be on a page where users can watch it. YouTube: timestamps in the description.

### Profile page
https://developers.google.com/search/docs/appearance/structured-data/profile-page (updated 2026-09-08)
- For pages focused on one person or organisation affiliated with the site (forum user, news author page, blog "about me", employee page). Not a store home page; not a page about an organisation the site isn't associated with.
- Required: `mainEntity` (Person or Organization; default Person if unknown) with `name` (or `alternateName`). Recommended: `dateCreated`, `dateModified`, `agentInteractionStatistic`, `alternateName`, `description` (byline/credential), `identifier`, `image` (no placeholders), `interactionStatistic` (only stats on this platform), `sameAs`.

### Discussion forum
https://developers.google.com/search/docs/appearance/structured-data/discussion-forum (updated 2026-09-08)
- For user-generated posts only (not publisher-written articles, even with comments; not product reviews). `SocialMediaPosting` for social platforms. Q&A structure: use QAPage.
- Microdata/RDFa recommended here (avoids duplicating long text); JSON-LD still fine. Include the full text of each post and comment; nest comments in page order; `mainEntity` for a single-post page; don't mark a post as main entity on list pages.
- Required: `author` (+ `author.name`), `datePublished`, one of `text`/`image`/`video`. Recommended include `author.url` (to a ProfilePage), `comment`, `commentCount`, `creativeWorkStatus` (Deleted), `dateModified`, `digitalSourceType` (AI vs human), `headline` (only if a real title exists), `interactionStatistic`, `isPartOf`, `sharedContent`, `url`.

### Q&A page
https://developers.google.com/search/docs/appearance/structured-data/qapage (updated 2026-09-08)
- Only for a page about one question where **users can submit answers**. Not for a site-written FAQ, a product page with many Q&As, how-to guides, blog posts or essays. Not for advertising. Full text of question and answers.
- Required: `QAPage.mainEntity` (one Question); Question `name`, `answerCount`, `acceptedAnswer` or `suggestedAnswer` (or answerCount 0); Answer `text`. Recommended: author with url, dates, `upvoteCount`, `url` per answer (strongly recommended), comments, `digitalSourceType`, images/video.

## 6. Related pages
- Site names (https://developers.google.com/search/docs/appearance/site-names, 2025-12-10): `WebSite` markup on the **home page** of a domain or subdomain (not subdirectories) with `name` and `url` (canonical home page); optional `alternateName` list in order of preference, including the lowercase domain as a last fallback. Same markup on duplicate home pages; one WebSite node. The Rich Results Test does not support site names: use the Schema Markup Validator and URL Inspection. Allow days to weeks.
- Images (https://developers.google.com/search/docs/appearance/google-images, 2026-03-02): prefer an image for previews with `primaryImageOfPage` or an `image` on the main entity, or `og:image`; avoid logos, text-heavy images and extreme aspect ratios.
- Publication dates (https://developers.google.com/search/docs/appearance/publication-dates, 2025-12-10): `datePublished`/`dateModified` on a CreativeWork subtype; visible and structured dates must match; no future dates or event dates as publication dates.
- Mobile-first indexing (https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing): same markup on mobile and desktop, mobile URLs inside mobile markup; if prioritising, start with Breadcrumb, Product and VideoObject. Still mentions Data Highlighter for sites that use it.
- JavaScript SEO basics (https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): JS-generated JSON-LD is supported; test it. Non-200 pages may not be rendered; `noindex` may stop rendering.
- Crawlers overview (https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers): crawlers read the first 15 MB of a file by default; Googlebot may use a smaller limit (example given: 2 MB for HTML).
- URL Inspection help: shows detected rich result items, errors and warnings for the indexed and live page; the Rich Results Test is the interactive debugger.
- Video SEO (https://developers.google.com/search/docs/appearance/video, 2025-12-18): video features need a dedicated watch page; consistent title/thumbnail/URL across markup, sitemaps and HTML; `expires` in the past removes the video result.
- AI features (2025-12-10) and AI optimization guide (2026-07-10): no special markup or files are needed for AI Overviews/AI Mode; structured data isn't required for generative AI search but stays useful for rich results; make sure markup matches visible text.
- Establish business details: Organization logo markup and Breadcrumb markup are features "all websites can benefit from"; allow a week for changes.
- Maps contribution policy, incentivized reviews (support.google.com/contributionpolicy/answer/16597558): reviews influenced by payment, discounts, free goods or other benefits, or biased by conflicts of interest, are not allowed on Google Maps.

## 7. Gallery types whose pages are not in the local copy
Recipe, Carousel (host), Structured data carousels (beta), Course list, Dataset, Education Q&A, Employer aggregate rating, Image metadata, Job posting, Math solver, Movie, Software app, Speakable, Subscription and paywalled content, Vacation rental, Product variants, Merchant return policy, Merchant shipping policy, Loyalty program, Book actions. Before implementing any of them, open the live page under https://developers.google.com/search/docs/appearance/structured-data/ and copy its required properties; don't rely on memory.
