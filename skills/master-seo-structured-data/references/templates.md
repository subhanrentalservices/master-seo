# JSON-LD templates (example.com data only)

Every value below is a placeholder. Replace each one with a fact the site owner has confirmed and that is **visible on the page**; delete any property you can't fill truthfully (never leave a placeholder, never invent a value). Put the script in the server-rendered HTML (`<head>` or `<body>`). Validate every template you ship (Rich Results Test, Schema Markup Validator, URL Inspection). Property rules: `references/google.md`.

Conventions: one `@graph` per page; stable `@id`s built from the canonical URL plus a hash (`https://www.example.com/#organization`); other nodes point to them with `{"@id": "..."}` instead of repeating data; ISO 8601 dates with a timezone offset; absolute HTTPS URLs; `"@context": "https://schema.org"` (https, not http).

Contents: T1 home graph · T2 local business · T3 branch location · T4 inner page + breadcrumb · T5 service page · T6 article · T7 author profile · T8 merchant listing · T9 sale price · T10 variants · T11 store policies · T12 editorial review · T13 software app · T14 video · T15 event · T16 Q&A · T17 forum post · T18 third-party review · T19 site name only · T20 preferred image

---

## T1. Home page graph (any site)
Use on the home page. Organization (or the most specific subtype) + WebSite (site name) + WebPage.
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.example.com/#organization",
      "name": "Example Co",
      "alternateName": "ExCo",
      "legalName": "Example Co Pty Ltd",
      "url": "https://www.example.com/",
      "logo": {"@type": "ImageObject", "url": "https://www.example.com/images/logo-512.png", "width": 512, "height": 512},
      "telephone": "+1-555-0100",
      "email": "hello@example.com",
      "address": {"@type": "PostalAddress", "streetAddress": "1 Example Street", "addressLocality": "Exampleville", "addressRegion": "EX", "postalCode": "00000", "addressCountry": "US"},
      "sameAs": ["https://www.facebook.com/example", "https://www.linkedin.com/company/example"]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.example.com/#website",
      "name": "Example Co",
      "alternateName": ["ExCo", "example.com"],
      "url": "https://www.example.com/",
      "publisher": {"@id": "https://www.example.com/#organization"}
    },
    {
      "@type": "WebPage",
      "@id": "https://www.example.com/#webpage",
      "url": "https://www.example.com/",
      "name": "Example Co: what we do in one line",
      "isPartOf": {"@id": "https://www.example.com/#website"},
      "about": {"@id": "https://www.example.com/#organization"}
    }
  ]
}
</script>
```
Notes: `name`/`alternateName` must match the site name used in titles and `og:site_name`. Logo at least 112x112 px and readable on white. `sameAs` only for profiles the organisation controls. No SearchAction (sitelinks search box retired 2024).

## T2. Local business (single location)
Replace the Organization node of T1 with this on a local business site (keep the same `@id` everywhere). Pick the most specific true subtype(s) from schema.org (e.g. `Plumber`, `Dentist`, `AutoRepair`); several types go in an array.
```json
{
  "@type": ["Plumber", "HVACBusiness"],
  "@id": "https://www.example.com/#organization",
  "name": "Example Plumbing",
  "url": "https://www.example.com/",
  "logo": "https://www.example.com/images/logo-512.png",
  "image": "https://www.example.com/images/shopfront.jpg",
  "telephone": "+1-555-0100",
  "email": "jobs@example.com",
  "address": {"@type": "PostalAddress", "streetAddress": "1 Example Street", "addressLocality": "Exampleville", "addressRegion": "EX", "postalCode": "00000", "addressCountry": "US"},
  "geo": {"@type": "GeoCoordinates", "latitude": 12.34567, "longitude": -98.76543},
  "openingHoursSpecification": [
    {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00:00", "closes": "18:00:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "10:00:00", "closes": "15:00:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "00:00:00", "closes": "00:00:00"}
  ],
  "areaServed": [{"@type": "City", "name": "Exampleville"}],
  "sameAs": ["https://www.facebook.com/exampleplumbing"],
  "department": {"@type": "HardwareStore", "name": "Example Plumbing Supplies", "telephone": "+1-555-0101"}
}
```
Notes: hours must equal the visible hours and the Business Profile (00:00-00:00 = closed all day; 00:00-23:59 = open 24 h; "by appointment" periods are described in page text, not invented as open hours). `geo` with at least 5 decimals, matching the map pin. Add `priceRange` only if a true range is published (under 100 characters). `areaServed` is valid schema.org but not a Google-documented property: list only areas genuinely served. **Never add `aggregateRating` or `review` about this business on its own site** (self-serving, ineligible). Drop `department` unless it exists.

## T3. Branch page (multi-location business with real branches)
One per real location page; the brand Organization (T1) lives on the home page.
```json
{
  "@type": "Plumber",
  "@id": "https://www.example.com/locations/northside/#location",
  "name": "Example Plumbing Northside",
  "url": "https://www.example.com/locations/northside/",
  "parentOrganization": {"@id": "https://www.example.com/#organization"},
  "telephone": "+1-555-0110",
  "address": {"@type": "PostalAddress", "streetAddress": "2 Example Road", "addressLocality": "Northside", "addressRegion": "EX", "postalCode": "00001", "addressCountry": "US"},
  "geo": {"@type": "GeoCoordinates", "latitude": 12.35678, "longitude": -98.77654},
  "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "08:00:00", "closes": "17:00:00"}]
}
```
Never create this for an area without a staffed branch (doorway risk).

## T4. Inner page with breadcrumb
```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.example.com/services/blocked-drains/#webpage",
      "url": "https://www.example.com/services/blocked-drains/",
      "name": "Blocked drains",
      "isPartOf": {"@id": "https://www.example.com/#website"},
      "breadcrumb": {"@id": "https://www.example.com/services/blocked-drains/#breadcrumb"}
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.example.com/services/blocked-drains/#breadcrumb",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.example.com/"},
        {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.example.com/services/"},
        {"@type": "ListItem", "position": 3, "name": "Blocked drains"}
      ]
    }
  ]
}
</script>
```
Notes: show the same trail visibly on the page. Breadcrumb rich results appear on desktop only (since Jan 2025).

## T5. Service page (entity clarity; no Google rich result)
Add to the T4 graph. `Service` has no Google feature; keep it short and true.
```json
{
  "@type": "Service",
  "@id": "https://www.example.com/services/blocked-drains/#service",
  "name": "Blocked drains",
  "serviceType": "Drain clearing",
  "description": "One-sentence description copied from the visible page.",
  "provider": {"@id": "https://www.example.com/#organization"},
  "areaServed": {"@type": "City", "name": "Exampleville"}
}
```
No `offers`/`price` unless a real published price exists; no ratings.

## T6. Article / blog post
```json
{
  "@type": "BlogPosting",
  "@id": "https://www.example.com/blog/how-to-find-a-hidden-leak/#article",
  "mainEntityOfPage": {"@id": "https://www.example.com/blog/how-to-find-a-hidden-leak/#webpage"},
  "headline": "How to find a hidden water leak",
  "image": ["https://www.example.com/images/leak-1x1.jpg", "https://www.example.com/images/leak-4x3.jpg", "https://www.example.com/images/leak-16x9.jpg"],
  "datePublished": "2026-10-01T09:00:00+10:00",
  "dateModified": "2026-10-20T14:30:00+10:00",
  "author": [{"@type": "Person", "name": "Jane Example", "jobTitle": "Senior Plumber", "url": "https://www.example.com/team/jane-example/"}],
  "publisher": {"@id": "https://www.example.com/#organization"}
}
```
Notes: `NewsArticle` for news, `Article` otherwise. Dates match the visible byline. `author.name` is only the name. Each image at least 50,000 pixels (width x height), relevant (not the logo).

## T7. Author / team profile page
```json
{
  "@type": "ProfilePage",
  "@id": "https://www.example.com/team/jane-example/#webpage",
  "url": "https://www.example.com/team/jane-example/",
  "dateModified": "2026-09-01T10:00:00+10:00",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://www.example.com/team/jane-example/#person",
    "name": "Jane Example",
    "jobTitle": "Senior Plumber",
    "description": "Byline or credential exactly as shown on the page.",
    "image": "https://www.example.com/images/jane-example.jpg",
    "worksFor": {"@id": "https://www.example.com/#organization"},
    "sameAs": ["https://www.linkedin.com/in/jane-example"]
  }
}
```
Only real people with consent; credentials only if verified. No placeholder image.

## T8. Product page (merchant listing: the shopper buys on this page)
```json
{
  "@type": "Product",
  "@id": "https://www.example.com/products/widget-pro/#product",
  "name": "Widget Pro 500",
  "description": "Description copied from the visible page.",
  "image": ["https://www.example.com/images/widget-pro-1x1.jpg", "https://www.example.com/images/widget-pro-4x3.jpg"],
  "sku": "WP-500",
  "gtin13": "0000000000000",
  "mpn": "WP500",
  "brand": {"@type": "Brand", "name": "ExampleBrand"},
  "category": "Tools > Widgets",
  "aggregateRating": {"@type": "AggregateRating", "ratingValue": 4.6, "reviewCount": 27},
  "review": [{"@type": "Review", "author": {"@type": "Person", "name": "Sam Buyer"}, "datePublished": "2026-08-14", "reviewRating": {"@type": "Rating", "ratingValue": 5}, "reviewBody": "Review text shown on the page."}],
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/products/widget-pro/",
    "price": "129.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": {"@type": "MonetaryAmount", "value": "0", "currency": "USD"},
      "shippingDestination": {"@type": "DefinedRegion", "addressCountry": "US"},
      "deliveryTime": {"@type": "ShippingDeliveryTime",
        "handlingTime": {"@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY"},
        "transitTime": {"@type": "QuantitativeValue", "minValue": 2, "maxValue": 5, "unitCode": "DAY"}}
    }
  }
}
```
Notes: generate from live product data, not hand-typed. Price > 0, equal to the visible price, in the page's currency (one URL per currency). Ratings and reviews only from genuine on-site customer reviews that are visible, all of them marked up; none copied from other sites; incentivised reviews only with clear disclosure. Delete `gtin13` if you have no real GTIN. Shipping/returns are better set once at Organization level (T11) or in Merchant Center; product-level values override.

## T9. Sale price with strikethrough price and sale dates
Replace `offers` in T8:
```json
"offers": {
  "@type": "Offer",
  "url": "https://www.example.com/products/widget-pro/",
  "priceCurrency": "USD",
  "availability": "https://schema.org/InStock",
  "price": "99.00",
  "validFrom": "2026-11-01T00:00:00-05:00",
  "validThrough": "2026-11-30T23:59:59-05:00",
  "priceSpecification": {"@type": "UnitPriceSpecification", "priceType": "https://schema.org/StrikethroughPrice", "price": "129.00", "priceCurrency": "USD"}
}
```
Only for a real sale with a real former price. Never put `priceType` on the active price; never combine `priceType` and `validForMemberTier` in one spec.

## T10. Product variants (verify against Google's product-variants page before use; not in the local copy)
```json
{
  "@type": "ProductGroup",
  "@id": "https://www.example.com/products/tee/#group",
  "name": "Example Tee",
  "productGroupID": "TEE-01",
  "variesBy": ["https://schema.org/size", "https://schema.org/color"],
  "brand": {"@type": "Brand", "name": "ExampleBrand"},
  "hasVariant": [
    {"@type": "Product", "sku": "TEE-01-S-BLK", "name": "Example Tee small black", "size": "S", "color": "Black", "image": "https://www.example.com/images/tee-s-blk.jpg",
     "offers": {"@type": "Offer", "url": "https://www.example.com/products/tee/?size=S&color=black", "price": "25.00", "priceCurrency": "USD", "availability": "https://schema.org/InStock"}},
    {"@type": "Product", "sku": "TEE-01-M-BLK", "name": "Example Tee medium black", "size": "M", "color": "Black", "image": "https://www.example.com/images/tee-m-blk.jpg",
     "offers": {"@type": "Offer", "url": "https://www.example.com/products/tee/?size=M&color=black", "price": "25.00", "priceCurrency": "USD", "availability": "https://schema.org/OutOfStock"}}
  ]
}
```
Never use AggregateOffer to describe variants.

## T11. Store-wide return policy (Organization level)
Add to the Organization/OnlineStore node of T1 on the home or policy page.
```json
"hasMerchantReturnPolicy": {
  "@type": "MerchantReturnPolicy",
  "applicableCountry": "US",
  "returnPolicyCountry": "US",
  "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
  "merchantReturnDays": 30,
  "returnMethod": "https://schema.org/ReturnByMail",
  "returnFees": "https://schema.org/FreeReturn"
}
```
For `hasShippingService` (Organization-level shipping, Nov 2025) and `hasMemberProgram` (loyalty, Jun 2025) copy the property lists from Google's live shipping-policy and loyalty-program pages (not in the local copy). Values must equal the published policy page.

## T12. Editorial product review (product snippet with pros and cons)
For a review page where the product is not bought on the page.
```json
{
  "@type": "Product",
  "name": "Widget Pro 500",
  "image": "https://www.example.com/images/review-widget-pro.jpg",
  "review": {
    "@type": "Review",
    "author": {"@type": "Person", "name": "Jane Example", "url": "https://www.example.com/team/jane-example/"},
    "datePublished": "2026-10-10",
    "reviewRating": {"@type": "Rating", "ratingValue": 4, "bestRating": 5},
    "positiveNotes": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Quiet motor"}, {"@type": "ListItem", "position": 2, "name": "Long battery life"}]},
    "negativeNotes": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Heavy"}]}
  }
}
```
Only after a genuine hands-on test; pros/cons must appear on the page; disclose any free sample or payment.

## T13. Software app (verify against Google's software-app page before use; not in the local copy)
```json
{
  "@type": "SoftwareApplication",
  "@id": "https://www.example.com/#app",
  "name": "Example Planner",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, Windows, macOS",
  "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
  "aggregateRating": {"@type": "AggregateRating", "ratingValue": 4.4, "ratingCount": 312}
}
```
Rating only from the app's own users collected and shown on this site; never G2/Capterra numbers; never competitor ratings. Use `WebApplication` for browser-only apps.

## T14. Video on a watch page
```json
{
  "@type": "VideoObject",
  "@id": "https://www.example.com/videos/drain-clearing/#video",
  "name": "How we clear a blocked drain",
  "description": "Unique description of this video.",
  "thumbnailUrl": ["https://www.example.com/images/drain-clearing-16x9.jpg"],
  "uploadDate": "2026-09-15T10:00:00+10:00",
  "duration": "PT4M12S",
  "contentUrl": "https://www.example.com/media/drain-clearing.mp4",
  "embedUrl": "https://www.example.com/player/drain-clearing",
  "creator": {"@id": "https://www.example.com/#organization"},
  "hasPart": [
    {"@type": "Clip", "name": "Locating the blockage", "startOffset": 30, "endOffset": 95, "url": "https://www.example.com/videos/drain-clearing/?t=30"},
    {"@type": "Clip", "name": "Clearing and testing the line", "startOffset": 96, "endOffset": 180, "url": "https://www.example.com/videos/drain-clearing/?t=96"}
  ]
}
```
Alternatives: let Google find key moments with `"potentialAction": {"@type": "SeekToAction", "target": "https://www.example.com/videos/drain-clearing/?t={seek_to_second_number}", "startOffset-input": "required name=seek_to_second_number"}` (instead of `hasPart`). Live stream: add `"publication": {"@type": "BroadcastEvent", "isLiveBroadcast": true, "startDate": "...", "endDate": "..."}` and notify the Indexing API at start, end and changes. Video must be at least 30 s for key moments; thumbnail URL stable.

## T15. Event (physical, open to the public)
```json
{
  "@type": "Event",
  "name": "Example Home Maintenance Workshop",
  "startDate": "2026-12-05T10:00:00+10:00",
  "endDate": "2026-12-05T12:00:00+10:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "location": {"@type": "Place", "name": "Example Plumbing training room", "address": {"@type": "PostalAddress", "streetAddress": "1 Example Street", "addressLocality": "Exampleville", "addressRegion": "EX", "postalCode": "00000", "addressCountry": "US"}},
  "image": ["https://www.example.com/images/maintenance-event-1920.jpg"],
  "description": "What attendees will do and learn.",
  "organizer": {"@type": "Organization", "name": "Example Plumbing", "url": "https://www.example.com/"},
  "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://www.example.com/events/home-maintenance-workshop/"}
}
```
Cancelled: set `eventStatus` to `https://schema.org/EventCancelled` and keep every other value. Rescheduled: `EventRescheduled`, new `startDate`, old one in `previousStartDate`. Webinars and online-only sessions are not eligible.

## T16. Q&A page (users can post answers)
```json
{
  "@type": "QAPage",
  "mainEntity": {
    "@type": "Question",
    "name": "Why does my tap keep dripping after I turn it off?",
    "text": "Full question text as posted.",
    "answerCount": 2,
    "datePublished": "2026-10-02T08:00:00+10:00",
    "author": {"@type": "Person", "name": "forumuser42", "url": "https://www.example.com/users/forumuser42/"},
    "acceptedAnswer": {"@type": "Answer", "text": "Full answer text.", "upvoteCount": 12, "url": "https://www.example.com/q/123#answer-1", "datePublished": "2026-10-02T09:10:00+10:00", "author": {"@type": "Person", "name": "plumber_j", "url": "https://www.example.com/users/plumber_j/"}},
    "suggestedAnswer": [{"@type": "Answer", "text": "Full answer text.", "upvoteCount": 3, "url": "https://www.example.com/q/123#answer-2", "datePublished": "2026-10-02T11:40:00+10:00", "author": {"@type": "Person", "name": "driver_k"}}]
  }
}
```
Not for a site-written FAQ section (no rich result for FAQs since 7 May 2026).

## T17. Forum thread (user-generated)
```json
{
  "@type": "DiscussionForumPosting",
  "mainEntityOfPage": "https://www.example.com/forum/t/987",
  "headline": "Best way to protect outdoor pipes in winter?",
  "text": "Full text of the original post.",
  "url": "https://www.example.com/forum/t/987",
  "datePublished": "2026-10-05T19:20:00+10:00",
  "author": {"@type": "Person", "name": "member_a", "url": "https://www.example.com/users/member_a/"},
  "commentCount": 1,
  "comment": [{"@type": "Comment", "text": "Full reply text.", "datePublished": "2026-10-05T20:02:00+10:00", "author": {"@type": "Person", "name": "member_b", "url": "https://www.example.com/users/member_b/"}}]
}
```

## T18. Review of another business (only for sites that review third parties)
```json
{
  "@type": "LocalBusiness",
  "name": "Another Business Name",
  "address": {"@type": "PostalAddress", "streetAddress": "9 Sample Avenue", "addressLocality": "Exampleville", "addressCountry": "US"},
  "aggregateRating": {"@type": "AggregateRating", "ratingValue": 4.2, "reviewCount": 18},
  "review": [{"@type": "Review", "author": {"@type": "Person", "name": "Pat Reviewer"}, "datePublished": "2026-07-01", "reviewRating": {"@type": "Rating", "ratingValue": 4}, "reviewBody": "Visible review text."}]
}
```
Ratings must come directly from this site's users; no editor-compiled scores; never on the reviewed business's own site.

## T19. Site name only (home page, when nothing else is wanted)
```json
<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "WebSite", "name": "Example Co", "alternateName": ["ExCo", "example.com"], "url": "https://www.example.com/"}
</script>
```
Domain or subdomain home page only; merge into an existing WebSite node rather than adding a second one.

## T20. Preferred preview image for a page
```json
{"@context": "https://schema.org", "@type": "WebPage", "url": "https://www.example.com/guide/", "primaryImageOfPage": "https://www.example.com/images/guide-hero-16x9.jpg"}
```
Representative photo, high resolution, not a logo or text-heavy graphic, no extreme aspect ratio; keep `og:image` consistent.
