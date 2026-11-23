# Page outlines (e-commerce and affiliate)

Outlines merged from the techniques (ids in brackets). Fill only with true information: never invent test results, scores, prices, reviews or credentials. Leave a section out rather than fake it.

## 1. "Best X" roundup (T35, T39, T40, T42, T45)

1. H1: "Best [product] for [use/year if genuinely updated]".
2. Hero image (your own photo of the products being tested, if you have one).
3. Credibility line (1-2 sentences): how many products were tested, for how long, on which criteria, by whom (link the author bio). Only if true.
4. "At a glance" block above the fold: category winners (best overall, best budget, best for [use]), each with one line, price band, and buttons to buy (more than one seller where possible) and to the full review.
5. Optional comparison/shopping table: size, colour, weight, price band, key spec, availability.
6. One section per product, same format each time:
   - H2/H3 = product name
   - one-line verdict; who it suits
   - scores per test criterion and overall score (from your own testing log)
   - your own photo/video of testing or your analysis chart
   - pros / cons
   - merchant link(s) (rel="sponsored") and link to the full review
7. How we tested (method, conditions, what was measured).
8. Buying guide: the criteria that matter, briefly.
9. Conclusion: top picks restated; links to related "vs" posts and guides.
10. Disclosure of affiliate relationship near the top and/or by links.

## 2. Single product review (T39, T43)

1. Intro (2-3 sentences): what the product is, who should read this, link back to the roundup.
2. Quick verdict box: rating, best for, not for, price band, where to buy.
3. Body sections = the buying criteria shoppers care about for this category (e.g. safety, size, comfort, installation, portability, specs).
4. Evidence from testing: own photos/video, measurements, duration of use.
5. Positives / negatives.
6. Alternatives (link to "vs" posts and the roundup).
7. Conclusion: who it suits, who should choose something else.

## 3. Branded comparison "X vs Y" (T41, T44)

1. Intro framing the decision in one paragraph.
2. Quick answer: choose X if..., choose Y if...
3. Side-by-side table of the same criteria used in the reviews.
4. Criterion-by-criterion sections with evidence.
5. Verdict by use case.
6. Links to both full reviews and the roundup.

## 4. Store category page (T15, T16, T21, T23, T25, T28)

1. H1 = category name (the head term people search).
2. Short unique intro (above or below the grid, written for buyers; no boilerplate).
3. Product grid with filters; only demand-backed facet combinations are crawlable/indexable.
4. Links to subcategories and to the buying guide / how-to content.
5. Optional short FAQ written from real customer questions (FAQ rich results are no longer shown for any site since 7 May 2026).
6. BreadcrumbList markup only (breadcrumb rich result is desktop-only). No Product markup on category pages: Google supports product rich results only on single-product pages (X15).
7. Paginated pages: plain links, each page self-canonical; filters handled per T72.

## 5. Store product page (T25, T28, T29, T30, T38)

1. Title: product name (+ brand/model + a true, lasting modifier); no price, "sale" or stock counts in the title (X23); H1 = product name, distinct per variant URL.
2. Unique description first (what it is, who it is for, key specs, sizing/fit, care, what is in the box); shared boilerplate (shipping, returns) last.
3. Own product photos/video; size/colour options; price and availability.
4. Genuine customer reviews (user-generated content).
5. Links to the category, related products and relevant how-to content.
6. Back-in-stock / waitlist capture when out of stock.
7. Merchant listing markup in the initial HTML (Product + Offer: price > 0, priceCurrency, availability, identifiers, aggregateRating only from real reviews shown on the page) and BreadcrumbList; shipping/returns referenced from the Organization-level policy; validate with the Rich Results Test, URL Inspection and the Merchant listings report (T54-T64).
8. Images: several high-resolution shots (product first), alt text naming the product and its distinguishing feature, hero image not lazy-loaded (T65, T66).

## 6. Merchant listing JSON-LD skeleton (fill only with real data from the product database)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "<product name as shown in H1>",
  "image": ["<1x1 url>", "<4x3 url>", "<16x9 url>"],
  "description": "<visible description>",
  "sku": "<sku, no spaces>",
  "gtin13": "<numeric GTIN if it exists>",
  "mpn": "<manufacturer part number>",
  "brand": { "@type": "Brand", "name": "<one brand>" },
  "offers": {
    "@type": "Offer",
    "url": "<canonical product URL>",
    "price": 0.00,
    "priceCurrency": "<ISO 4217>",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
```
Replace the placeholder price with the live price (must be > 0). Add `aggregateRating`/`review` only when genuine reviews are visible on the page. Add a strikethrough `priceSpecification` only for a genuine regular price during a real sale, with `validFrom`/`validThrough`. Put `hasMerchantReturnPolicy` and `hasShippingService` under the site's `Organization`/`OnlineStore` markup (T57) unless a product's policy differs.

## 7. Editorial review page markup (product snippet, affiliate/review sites)

Product with `name`, a `review` (author = the real tester, Person or Team; `reviewRating`; `positiveNotes`/`negativeNotes` with at least two statements matching the visible pros and cons) and, for multi-seller price info, `offers` as `AggregateOffer` (lowPrice, highPrice, priceCurrency, offerCount). One product per page; a "best X" list page is not eligible for a product rich result.
