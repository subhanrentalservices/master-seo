# What Google says about keyword research

Short paraphrases of Google's own documentation and Google Search Central videos that bear on choosing, grouping and measuring keywords. Fetched 2026-10-26. "Updated" = the "last updated" date shown on the page (support pages and blog posts show none; the post date is given instead). When a video method or third-party skill disagrees with these, these win.

## Matching queries to pages

| Point | Google says (paraphrase) | Source | Updated |
|---|---|---|---|
| Anticipate wording, don't chase every variant | Think about the words readers use (novices and experts differ: "cheese board" vs "charcuterie"), but don't worry about missing variations: Google's language matching relates pages to queries without exact terms. | https://developers.google.com/search/docs/fundamentals/seo-starter-guide | 2025-12-10 |
| Systems that understand meaning | BERT (word combinations and intent), RankBrain (words to concepts), neural matching (concepts in queries and pages), passage ranking (sections of a page). | https://developers.google.com/search/docs/appearance/ranking-systems-guide | 2025-12-10 |
| No need for long-tail coverage pages | You "don't have to worry that you don't have enough long-tail keywords or haven't captured every variation". | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 2026-07-10 |
| Pages per variation = scaled content abuse | Creating separate content for every search variation or fan-out query primarily to manipulate rankings or AI responses violates the scaled content abuse policy and is ineffective long term. | same | 2026-07-10 |
| Query fan-out | AI Overviews and AI Mode issue several related sub-queries (example: a weed-lawn question fans out to herbicides, chemical-free removal, prevention) and show a wider set of supporting links. | same; https://developers.google.com/search/docs/appearance/ai-features | 2026-07-10; 2025-12-10 |
| Results vary by searcher | Relevance uses hundreds of factors including the user's location, language and device; the query also decides which SERP features show ("bicycle repair shops" gets local results, "modern bicycle" gets images). | https://developers.google.com/search/docs/fundamentals/how-search-works | 2025-12-18 |
| A listed query may not show you | Search Console queries can show your site even if you don't see it when you search: results depend on time, place, device and history. | https://support.google.com/webmasters/answer/7576553 | not shown |
| Site diversity | Generally no more than two listings from one site in the top results (subdomains usually count as the same site). | ranking systems guide | 2025-12-10 |
| Freshness | "Query deserves freshness" systems show fresher content where it's expected (new film, recent earthquake). | ranking systems guide | 2025-12-10 |
| Domains and URLs | Keywords in the domain or URL path have hardly any effect beyond breadcrumbs; ccTLD matters only for targeting a country and is low impact; the exact-match-domain system stops keyword domains getting too much credit. Use readable words, the audience's language, hyphens not underscores. | SEO Starter Guide; ranking systems guide; https://developers.google.com/search/docs/crawling-indexing/url-structure | 2025-12-10; 2026-10-21 |
| Titles | Descriptive, concise titles; a few descriptive terms help, repeating words or phrases is keyword stuffing. | https://developers.google.com/search/docs/appearance/title-link | 2025-12-10 |
| Meta keywords | Not used. | SEO Starter Guide | 2025-12-10 |

## Choosing what to write about

| Point | Google says (paraphrase) | Source | Updated |
|---|---|---|---|
| People-first test | Do you have an audience that would find this useful if they came to you directly? Does it show first-hand expertise? Does the site have a primary purpose? | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | 2026-10-05 |
| Search-engine-first warning signs | Content made mainly for search visits; many topics hoping some rank; heavy automation; summarising others; writing about trends you wouldn't otherwise cover; entering a niche without expertise for traffic; writing to a word count (Google has none); answering questions that have no answer; changing dates without substantial change; adding/removing content to seem fresh. | same | 2026-10-05 |
| E-E-A-T and YMYL | E-E-A-T isn't a specific ranking factor; systems give more weight to strong E-E-A-T on YMYL topics (health, finances, safety, society). YMYL content must be highly accurate and match expert consensus. Fabricated author profiles are deception. | same | 2026-10-05 |
| Main content includes tools | Main content can be text, media, calculators and other interactive tools, relevant UGC, tabs, titles and headings. Raters judge effort, originality, skill and accuracy. | same | 2026-10-05 |
| Non-commodity content | Commodity content repeats common knowledge ("7 tips for first-time homebuyers"); non-commodity content gives a unique expert or first-hand take. Unique, satisfying content matters more for AI features than any other tactic. | AI optimization guide | 2026-07-10 |
| No special AI optimisation | No extra requirements, files (llms.txt), markup or "chunking" for AI Overviews/AI Mode; normal SEO applies; a page must be indexed and snippet-eligible. | AI features doc; AI optimization guide | 2025-12-10; 2026-07-10 |
| AI-assisted content | Gen AI is fine for research and structure; generating many pages without adding value may be scaled content abuse; fact-check everything, including titles and metadata. | https://developers.google.com/search/docs/fundamentals/using-gen-ai-content | 2026-10-01 |
| Value beyond clicks | Clicks from results with AI Overviews are higher quality; judge Search visits by conversions (sales, sign-ups, engagement, business lookups). | https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search | post 21 May 2025 |
| Reviews | The reviews system rewards insightful analysis, original research and expert/enthusiast authors; show how products were tested. | https://developers.google.com/search/docs/appearance/reviews-system | 2025-12-10 |

## Spam lines keyword plans must not cross

| Policy | Relevant examples (paraphrase) | Source | Updated |
|---|---|---|---|
| Doorway abuse | Pages created to rank for similar queries; multiple domains/pages targeting regions or cities that funnel to one page; substantially similar pages closer to search results than a browsable hierarchy. | https://developers.google.com/search/docs/essentials/spam-policies | 2026-08-28 |
| Scaled content abuse | Many pages for ranking manipulation, however produced: AI pages without value, scraped/synonymised/translated pages, stitched content, pages that make little sense but contain keywords. | same | 2026-08-28 |
| Keyword stuffing | Lists of phone numbers without value; blocks of text listing cities and regions to rank for; unnatural repetition. | same | 2026-08-28 |
| Thin affiliation | Merchant descriptions copied without original content; good affiliates add price info, original reviews, testing, comparisons. | same | 2026-08-28 |
| Site reputation abuse | Third-party content placed on a host mainly to exploit its ranking signals; first-party oversight doesn't exempt it. From 30 Aug 2026 these manual actions no longer apply to users in the EEA; unchanged elsewhere. | same; https://developers.google.com/search/blog/2026/08/update-site-reputation-policy | 2026-08-28; post 28 Aug 2026 |
| Spam policies cover AI answers | Spam policies apply to generative AI responses in Search too. | https://developers.google.com/search/updates | changelog 15 May 2026 |

## Local

| Point | Google says (paraphrase) | Source | Updated |
|---|---|---|---|
| Local ranking factors | Relevance (how well the profile matches the search), distance (from the searcher or their known location), prominence (how well-known: links to the business, review count and ratings). No way to pay for better local ranking. | https://support.google.com/business/answer/7091 | not shown |
| What to keep complete | Verified profile; full address (if customers visit), hours, category, attributes; reply to reviews; photos and videos. | same | not shown |
| AI features use profiles | Business Profile and Merchant Center data can appear in AI responses; keep them current. | AI optimization guide | 2026-07-10 |

## Measuring demand with Google's own tools

| Point | Google says (paraphrase) | Source | Updated |
|---|---|---|---|
| Performance report | Metrics clicks, impressions, CTR, average position (topmost result); dimensions queries, pages, countries, devices, search appearance, dates; search types web (text or multimodal), image, video, news; hourly/daily/weekly/monthly granularity; newest data preliminary. Chart totals aggregate by property, page tables by page, so totals can differ. | https://support.google.com/webmasters/answer/7576553 | not shown |
| AI features in Search Console | AI Overviews are logged in the Performance report like other features (clarified 2024); AI Mode counts toward totals (June 2025). | https://developers.google.com/search/updates; AI features doc | 2026-10-23 |
| Generative AI performance report | Impressions in AI Overviews, AI Mode and Discover AI features by page, country, device and date; launched 3 Jun 2026, all sites from 31 Aug 2026. | https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports | post 3 Jun 2026 |
| Multimodal filter | New search type for image-based searches (Lens, Circle to Search, uploads, Chrome "Search this image"), Sep 2026. | https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc | post 24 Sep 2026 |
| Seasonality and gaps | Filter one query at a time and check Google Trends to see whether a drop is web-wide; compare year over year; compare your region's top queries with the queries you get traffic from and cover missing ones; check related queries for rising topics. | https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops | 2025-12-10 |
| Google Trends | Google added a getting-started page because Trends helps with content strategy and audience language (changelog Oct 2024). | https://developers.google.com/search/docs/monitor-debug/trends-start | changelog 24 Oct 2024 |
| Third-party tools | No third-party tool has access to Google's internal ranking or AI systems; evaluate tool advice against official guidance (guidance page added 5 Jun 2026). | AI optimization guide; https://developers.google.com/search/docs/fundamentals/third-party-seo | 2026-07-10 |
| Rich results that are gone | HowTo rich results removed (2023); FAQ rich results stopped showing 7 May 2026 and docs were removed June 2026. Carousel markup works only with recipe, course list, restaurant or movie. | search-docs-updates; https://developers.google.com/search/docs/appearance/structured-data/search-gallery | 2026-10-23; 2026-10-16 |

## Google Search Central videos (Search Relations team)

From the Search Central video notes (batches 1-7, distilled Oct 2026). Points used in this skill:
- **Google Trends for SEO / Intro / Walkthrough / Advanced Tips / Trending now (2024)**: search the topic, 5-year range, Related topics and queries (Top = existing demand, Rising = growth, Breakout > 5,000%); operators; YoY and market comparisons; publish a little before the yearly peak; Trending now shows approximate absolute volume.
- **Search Console Performance training and Insights (2024-2025)**: Compare mode, contains/doesn't-contain and regex filters, Branded/Non-branded filter, query groups (Top, Trending up, Trending down); expected queries missing = content gap.
- **"3 ways to improve your content" (Martin Splitt, 2023)**: high impressions with few clicks = content misses expectations; restructure, recrawl, compare before/after; rising-impression queries = new content ideas.
- **"How Google Search serves pages" (Gary Illyes, 2024)**: synonyms and stop-word handling mean no need to repeat every variant; page content is the strongest relevance signal; target the SERP format the query triggers.
- **URL video (Gary Illyes, 2026)**: keywords in domain or URL are "an incredibly small signal".
- **"Why should developers learn SEO" (2022)**: refresh existing pages using Search Console queries; cut sections that don't fit the intent into their own articles.

### Second pass: video notes batches 8-32 (added 2026-10-27)

- **Query matching** (Paul Haahr, 2019; Gary Illyes, 2021): queries are expanded at search time (segmentation, synonyms, plurals, stems, stop words kept inside entities, accent variants); synonyms are added to the query, not stored with the page; typed words weigh more than synonyms; place names and fixed phrases match as units ("New York hotels" won't rank for "York hotels"); emoji are searchable. Local-intent queries trigger a separate local lookup using the searcher's location (Gary Illyes, 2021).
- **Start from customers** (John Mueller, 2023 and 2025; Danny Sullivan, 2026): ask customers what they searched and where; run those searches; judge honestly whether a page could appear; target local needs over generic topics; many sites never say clearly what they offer.
- **Search Console** (Daniel Waisberg, 2020-2023; John Mueller, 2021-2026): brand vs non-brand (regex or the AI-classified filter, 2026); brand / product / category classes for shops; query groups (2025); bubble chart in Looker Studio; winning queries per country; anonymised rows in BigQuery exports; voice queries included (2019); average position unreliable when impressions are far below volume (2021).
- **Google Trends** (Daniel Waisberg, 2023; John Mueller, 2024 and 2026): country, category and search-property filters (Web, Image, News, Shopping, YouTube); "largely unfiltered sample"; Trending now only where you add value; the 2026 Explore page suggests comparisons with AI.
- **Query length** (Elizabeth Tucker, 2024; John Mueller, 2025; Nikola Todorovic and Martin Splitt, 2026): queries are longer and more conversational; AI Mode queries are about three times longer; don't make a page per variant (Danny Sullivan and John Mueller, 2025).
- **Myths confirmed again**: meta keywords ignored (John Mueller, 2022); keyword domains and TLDs give no meaningful boost (Gary Illyes, 2022 and 2023; Google, 2020); URL keywords a very small factor (John Mueller, 2019); no need to list synonyms (John Mueller, 2021; Google, 2020).
- **Brand names** (John Mueller, 2025; Lizzi Sassman, 2022): "did you mean" on a brand fades as people use it; during a rebrand confirm the old name's interest is really falling.
