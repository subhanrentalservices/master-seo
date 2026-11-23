# What Google's documentation says on SaaS, comparison, tool and lead-capture topics

Short paraphrases from Google Search Central documentation fetched 2026-10-26 (the "referee" for this skill), plus Google Search Central videos where noted. "Updated" is the last-updated date shown on the page. Re-check a page before relying on a detail that may have changed.

## Content quality and scale

| Topic | What Google says (paraphrase) | Source (updated) |
|---|---|---|
| Scaled content abuse | Many pages generated mainly to manipulate rankings, "no matter how it's created": unreviewed generative AI output, scraped or automatically transformed content (synonymising, translating), stitched pages, multiple sites hiding scale, keyword pages that make little sense. | https://developers.google.com/search/docs/essentials/spam-policies (2026-08-28) |
| Doorway abuse | Pages built to rank for similar queries that funnel users to the real destination; includes "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy" and region/city pages funnelling to one page. | same |
| Misleading functionality | Claiming to provide a function (generator, PDF merge, timer, dictionary) but not providing it, or leading users to ads instead, is spam. | same |
| Thin affiliation | Affiliate pages copying merchant descriptions add no value; good affiliate pages add original reviews, testing, price information, navigation and product comparisons. | same |
| Link spam | Includes buying links, exchanging goods or services for links, "sending someone a product in exchange for them writing about it and including a link", optimised-anchor links in guest posts and press releases, low-quality directory links, widget and footer links. Paid links are fine with `rel="sponsored"` or `nofollow`. | same |
| Site reputation policy | Third-party content published mainly to borrow a host's ranking signals; renamed and changed for the EEA (from 30 Aug 2026 no manual actions for EEA users; sections may be ranked separately). Unchanged elsewhere. | same; https://developers.google.com/search/blog/2026/08/update-site-reputation-policy |
| Cloaking and gating | A paywall or content gate is not cloaking if Google can see the full gated content like an entitled user and the site follows Flexible Sampling guidance. | spam policies (cloaking) |
| Back button hijacking | Interfering with browser history so users cannot go straight back is a malicious practice (new policy April 2026). | spam policies; blog 2026-04 |
| Spam and AI answers | Spam policies also cover attempts to manipulate generative AI responses in Search (clarified May 2026). | https://developers.google.com/search/updates (docs changelog, 2026-10-23) |
| People-first content | Self-assessment: original information or analysis, substantial value vs other results, first-hand expertise (for example from actually using a product), clear sourcing, no writing to a word count ("we don't" have a preferred one), no date changes without substantial updates. | https://developers.google.com/search/docs/fundamentals/creating-helpful-content (2026-10-05) |
| Main content includes tools | Main content can be "interactive features: built-in functionality such as calculators, online tools"; raters judge effort, originality, talent or skill (including "functional page tools") and accuracy; YMYL content "must be highly accurate". | same |
| Who / How / Why | Bylines where expected; no fabricated creator profiles; explain how content was produced (for reviews: how many products tested, how, with evidence such as photos); disclose automation where readers would ask. | same |
| Generative AI content | Allowed when it adds value; fact-check everything including titles, descriptions, structured data and alt text; scaled content abuse rules still apply. | https://developers.google.com/search/docs/fundamentals/using-gen-ai-content (2026-10-01) |
| Reviews system | Rewards insightful, original review content by experts or enthusiasts; covers single-item reviews, head-to-head comparisons and ranked lists; evaluated mainly per page, site-wide for review-heavy sites. | https://developers.google.com/search/docs/appearance/reviews-system (2025-12-10) |
| Helpful content system | Retired as a separate system; now part of core ranking systems. | https://developers.google.com/search/docs/appearance/ranking-systems-guide (2025-12-10) |

## AI features

| Topic | What Google says | Source (updated) |
|---|---|---|
| SEO still applies | AI Overviews and AI Mode are rooted in core ranking and quality systems (retrieval-augmented generation, query fan-out). "AEO/GEO" for Google is still SEO. | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (2026-07-10) |
| Eligibility | A page must be indexed and eligible to show with a snippet; no extra technical requirement; the site must be included in Search generative AI features in Search Console. | same; https://developers.google.com/search/docs/appearance/ai-features (2025-12-10) |
| Non-commodity content | First-hand, unique points of view beat summaries of what others said; commodity listicles add little. | AI optimization guide |
| Fan-out pages | Creating separate content for every query variation, including fan-out queries, primarily to manipulate rankings or AI responses violates the scaled content abuse policy. | same |
| What to ignore | llms.txt and other AI text files or special markup (Google Search does not use them; keeping them for other services neither helps nor harms); "chunking"; rewriting for AI; seeking inauthentic mentions; over-investing in structured data. | same; changelog June 2026 |
| Agents | Browser agents read screenshots, the DOM and the accessibility tree; see web.dev agent-friendly guidance; protocols such as UCP are emerging. | same |
| Measuring | Search Console Generative AI performance report (impressions, pages, countries, devices, dates) for Search and Discover; rolled out to all sites 31 Aug 2026. AI Mode data counts in Performance totals (June 2025). | blog 2026-06 gen AI performance reports; changelog |
| Third-party tools | No third-party tool has access to Google's internal ranking or AI systems; evaluate tool advice against official guidance (guidance added 5 June 2026). | AI optimization guide; changelog |
| Value of visits | Clicks from AI results can be higher quality; look at conversions (sales, sign-ups, engaged audience), not clicks alone. | https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search |

## Structured data

| Topic | What Google says | Source (updated) |
|---|---|---|
| Supported features | Gallery lists Article, Breadcrumb, Carousel (only with Recipe, Course list, Restaurant, Movie), Dataset, Discussion forum, Education Q&A, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, Video. FAQ and HowTo are absent. | https://developers.google.com/search/docs/appearance/structured-data/search-gallery (2026-10-16) |
| FAQ rich results | No longer shown in Search from 7 May 2026; documentation removed June 2026. Earlier (Aug 2023) limited to authoritative government and health sites. | changelog; blog 2023-08 HowTo/FAQ changes |
| HowTo rich results | Limited to desktop Aug 2023, removed Sept 2023. | blog 2023-08 (updated 2023-09-14) |
| Review snippets | Ratings must be visible; about a specific item, not a category or list; don't aggregate ratings from other websites; no fake or undisclosed incentivised reviews (added July 2026); LocalBusiness/Organization pages are ineligible for stars when the entity controls reviews about itself (including embedded Google or Facebook review widgets). Software app is a valid reviewed type. | https://developers.google.com/search/docs/appearance/structured-data/review-snippet (2026-09-08) |
| General guidelines | Mark up only visible, representative content; no misleading or irrelevant markup; JSON-LD recommended; required properties needed for eligibility; structured-data manual actions remove rich-result eligibility but do not affect ranking. | https://developers.google.com/search/docs/appearance/structured-data/sd-policies (2026-07-10) |
| Organization | Home-page Organization markup helps Google understand administrative details (logo, legal name, contact, identifiers, sameAs); use the most specific subtype; no required properties. | https://developers.google.com/search/docs/appearance/structured-data/organization (2026-09-08) |
| ProfilePage | For pages focused on one person or organisation affiliated with the site; authors in Article markup can link to them. | https://developers.google.com/search/docs/appearance/structured-data/profile-page (2026-09-08) |
| Software app | Listed in the gallery; detailed doc not in the local copy (check live before implementing). | gallery |
| Byline dates | Show a visible, labelled published/updated date and match `datePublished`/`dateModified`. | https://developers.google.com/search/docs/appearance/publication-dates (2025-12-10) |

## Technical and page experience

| Topic | What Google says | Source (updated) |
|---|---|---|
| JavaScript | Links must be `<a href>`; use the History API, not fragments; canonical set in HTML and not changed by JS (or only added by JS when absent); `noindex` in original code may stick even if JS removes it; non-200 pages may not be rendered; avoid soft 404s in SPAs. | https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics (2026-03-04); changelog Dec 2025 |
| Core Web Vitals | LCP within 2.5 s; INP under 200 ms; CLS under 0.1; used by ranking systems, but a perfect score is not required and does not guarantee rankings. | https://developers.google.com/search/docs/appearance/core-web-vitals (2025-12-10); page experience (2026-09-22) |
| Page experience | Good CWV, HTTPS, mobile display, no excessive ads, no intrusive interstitials, main content easy to distinguish. | https://developers.google.com/search/docs/appearance/page-experience (2026-09-22) |
| Outbound links | `rel="sponsored"` for paid placements (nofollow still acceptable), `rel="ugc"` for user content, `nofollow` otherwise. | https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links (2025-12-10) |
| Traffic drops | Check the Search Console Data Anomalies page first; drops may be logging or processing changes. | https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops (2025-12-10) |
| Update history | Recent confirmed updates: September 2026 spam update (24 Sep - 8 Oct 2026), August 2026 spam update, June 2026 spam update, May 2026 core update (21 May - 2 Jun), March 2026 core and spam updates, December 2025 core update. Compare traffic changes against these dates before blaming page edits. | https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history (latest incident ended 2026-10-08) |

## Google Search Central videos (paraphrased; see docs/learning/google batch notes)

- Internal linking (2024): use `<a href>` with descriptive anchors; ask what the next logical step is; don't link everything from everywhere.
- Quality on Search (2023, Gary Illyes): quality affects crawling, indexing and ranking and can be learned per URL pattern; keep sections in clean patterns; affiliate content is fine when original; have humans review machine translations.
- Markdown and llms.txt (2026, John Mueller and Martin Splitt): HTML pages remain the main thing for search and AI discovery; llms.txt for discovery "doesn't make any sense"; Markdown copies make sense mainly for developer documentation generated from the same source.
- Google Trends (2024): relative interest 0-100, not volume; compare topics with topics; Related queries Top vs Rising; useful for brand vs competitor interest.
- SEOs and developers (2022): impact/effort ranking, problem statements with counts, SEO checks in release processes.
- Search Console (Dec 2025): Branded traffic filter/card; custom annotations to mark launches and fixes.

## Second pass (2026-10-27): documentation checked while merging video notes batches 8-32

| Topic | What Google says (paraphrase) | Source (local copy) |
|---|---|---|
| Status codes in JS apps | Use meaningful status codes, for example 404 for not-found pages and 401 for pages behind a login; in SPAs avoid soft 404s with a JS redirect to a URL that returns 404, or a JS-added noindex. | javascript-seo-basics |
| Web components | Google flattens shadow DOM and light DOM when rendering; use slots so both appear in the rendered HTML. | javascript-seo-basics |
| Long-lived caching | The renderer may ignore caching headers and use outdated JS/CSS; fingerprint file names so each update gets a new URL. | javascript-seo-basics |
| JavaScript redirects | Use them only when server-side or meta refresh redirects are impossible; a failed render means the redirect is never seen. | redirects |
| Dynamic rendering | Documentation revised Feb 2024 to reflect that it has "evolved"; treat it as a workaround (the page itself is not in the local copy). | search-docs-updates |
| Indexing API | Supports livestream videos (video doc); submissions are subject to spam detection and quota abuse can revoke access. | sd-video; search-docs-updates |
| Login-protected pages | Pages requiring a login are not indexed; to keep a page out, require a login or use noindex; robots.txt blocking is a separate case in the Page indexing report. | gsc-page-indexing-report |
| Paywalled content | Subscription and paywalled content markup helps Google tell paywalls from cloaking. | sd-search-gallery; sd-article |
| PDFs and other files | A `rel="canonical"` HTTP header can name the canonical for PDFs and other non-HTML files. | consolidate-duplicate-urls |
| data-nosnippet | Keeps marked text out of snippets (including AI Overviews and AI Mode inputs for `nosnippet`). | robots-meta-tag |
| Retired tools | Mobile-Friendly Test and Mobile Usability report removed from the docs on 1 Dec 2023. | search-docs-updates |
| Agents | The AI guide links web.dev's agent-friendly site guidance. | ai-optimization-guide |

### Videos (batches 8-32 and the Whisper set; details in techniques.md T67-T78)
- Martin Splitt, "Website rendering strategies" (2025): rendering model per page type; CSR has no fallback.
- Zoe Clifford, "Rendering JavaScript for Google Search" (2024): degrade gracefully, don't block needed APIs, cookie banners hide content.
- John Mueller, "Optimizing login-page content for Google Search" (2025): private URLs showing one login form get folded together; redirect to a public page, describe the service on login pages, noindex not robots.txt, paywall model for gated content.
- John Mueller and Martin Splitt, "Demystifying SEO for developers" (2025): developer myths, Indexing API limits, head parsing, theme switches as SEO changes.
- John Mueller, "SEO for vibe-coded websites" and "Vibe Coding - yay or nay?" (2026): absolute self-canonicals, URL Inspection, Git/CI and pre-deploy checks.
- Martin Splitt and John Mueller, "How to read the Indexing Report" (2026): a docs property with about 5% of URLs indexed can be healthy.
- Lizzi Sassman and John Mueller, "Let's talk Content Decay" (2024): deprecations, redirects to changelogs, six-month notice.
- Gary Illyes, "Staging and launching a site" (2023) and "What SEOs should know about devs" (2025): staging leaks, URL-generating plugins.
