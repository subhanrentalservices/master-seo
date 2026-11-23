# What Google's documentation says (content and on-page)

Short paraphrases of Google Search Central documentation, fetched 2026-10-26. Each entry: page, URL, last-updated date shown on the page (blog posts: publish date), then the points that matter for content work. Google's documentation is the referee for this skill: where any technique, video or helper skill disagrees, this file wins. Re-check the live page before quoting it to anyone; Google changes these pages (changelog: https://developers.google.com/search/updates).

## Quality and people-first content

**Creating helpful, reliable, people-first content** · https://developers.google.com/search/docs/fundamentals/creating-helpful-content · updated 2026-10-05
- Ranking systems prioritise helpful, reliable content made for people, not to manipulate rankings. Self-assess with content, quality and expertise questions; ask unaffiliated people for an honest read; audit pages that dropped.
- Questions include: original information or analysis; substantial, complete description; insight beyond the obvious; adds real value when drawing on sources; descriptive, non-exaggerated title and main heading; worth bookmarking or recommending; no spelling or style problems; not mass-produced; clear sourcing and author background; no easily verified errors.
- Warning signs: made mainly for search visits; many topics hoping some rank; extensive automation; mainly summarising others; chasing trends; readers must search again; writing to a word count ("we don't" have a preferred one); entering a niche without expertise; promising answers that don't exist; changing dates without substantial change; adding or removing lots of content to seem fresh ("No, it won't").
- E-E-A-T: trust is most important; E-E-A-T itself isn't a ranking factor, but systems use signals that align with it, weighted more for YMYL. Raters don't control rankings.
- Main content (new section): primary text and media, interactive features, UGC that fulfils the page's purpose, tabbed or expanded sections, titles and headings. Raters judge effort, originality, talent or skill, and accuracy (YMYL: highly accurate, consistent with expert consensus). Bulk AI text without oversight = little or no effort; attribution doesn't replace original effort.
- Who/How/Why: bylines where expected, linking to author background; no fabricated profiles, AI headshots, made-up names or false credentials (deception = untrustworthy). Explain how content was made, including automation, where readers would expect it. "Why" should be to help people; automation used mainly to manipulate rankings breaks the spam policies.

**Google Search's guidance on using generative AI content** · https://developers.google.com/search/docs/fundamentals/using-gen-ai-content · updated 2026-10-01
- Generative AI helps with research and structure; generating many pages without adding value may be scaled content abuse. Cites QRG sections 4.6.5 (scaled content abuse) and 4.6.6 (little effort, originality or added value).
- Models predict words, so outputs can be inaccurate: manually fact-check all AI content, including titles, meta descriptions, structured data and alt text.
- Give context on how content was created; consider image metadata. Merchant Center: AI images need IPTC `DigitalSourceType` `TrainedAlgorithmicMedia`; AI product titles and descriptions labelled.

**Google Search's guidance about AI-generated content (blog)** · https://developers.google.com/search/blog/2023/02/google-search-and-ai-content · 2023-02-08
- Rewards quality however produced; automation to manipulate rankings is spam. AI "doesn't give content any special gains". Bylines where readers would ask who wrote it; AI disclosures where readers would ask how; listing AI as author is "probably not the best way".

**Optimizing your website for generative AI features on Google Search** · https://developers.google.com/search/docs/fundamentals/ai-optimization-guide · updated 2026-07-10 (announced 2026-05-15)
- SEO best practices still apply; AI features use core ranking (retrieval-augmented generation, query fan-out). "AEO/GEO" is still SEO.
- Most important: unique, non-commodity content (first-hand, expert takes beyond common knowledge), well organised with headings, with high-quality images and video.
- Don't create content for every variation or fan-out query to manipulate rankings or AI answers: scaled content abuse and ineffective.
- Myths to ignore for Google: llms.txt or other AI files and special markup (ignored by Google Search; fine to keep for other services); "chunking" content; rewriting just for AI; seeking inauthentic mentions; over-focusing on structured data (not required, no special schema). "There's no ideal page length".
- Measure with the Search Console Generative AI performance report; no third-party tool has access to Google's internal ranking or AI systems.
- Agents read screenshots, DOM and the accessibility tree; see web.dev agent-friendly guidance.

**AI features and your website** · https://developers.google.com/search/docs/appearance/ai-features · updated 2025-12-10
- No extra requirements for AI Overviews or AI Mode: indexed and snippet-eligible. Keep important content in text, support it with images and video, keep structured data matching visible text. AI feature traffic counts in the Web totals of Search Console. Preview controls (`nosnippet`, `data-nosnippet`, `max-snippet`, `noindex`) limit use in AI features. Google says clicks from AI Overview pages are "higher quality".

**Top ways to ensure your content performs well in AI experiences (blog)** · https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search · 2025-05-21
- Unique, satisfying, non-commodity content; good page experience; technical access; preview controls; structured data matching visible content; images and video for multimodal search; judge visits by conversions, not just clicks.

**SEO Starter Guide** · https://developers.google.com/search/docs/fundamentals/seo-starter-guide · updated 2025-12-10
- Wait a few weeks to judge a change. Descriptive URLs; group topics in directories on big sites; reduce duplicate content (not a spam violation).
- Compelling, useful content matters more than anything else in the guide: easy to read, well organised, unique, up to date ("update ... or even delete it if it's not relevant anymore"), helpful.
- Anticipate different search terms but don't worry about every variation. Avoid distracting ads and interstitials. Link to relevant resources with good anchor text; `nofollow` untrusted or user links.
- Titles: unique, clear, concise, accurate; may include brand and location. Snippets come mainly from page content; meta description short, unique, relevant.
- Images: high quality, near relevant text, descriptive alt text. Videos on standalone pages near relevant text.
- Not worth focusing on: meta keywords; keyword stuffing (spam); keywords in domain or URL ("hardly any effect" beyond breadcrumbs); content length ("no magical word count target, minimum or maximum"); subdomains vs subdirectories; PageRank alone; duplicate-content "penalty"; heading number and order ("doesn't matter" for Search); E-E-A-T as a ranking factor ("No, it's not").

**Core updates** · https://developers.google.com/search/docs/appearance/core-updates · updated 2025-12-10
- Wait until a core update finishes plus a week; compare a week before vs after; small drops (2 to 4) need no drastic action, don't change well-performing content; large drops (4 to 29) get a whole-site self-assessment.
- Avoid quick fixes; improve meaningfully; "deleting content is a last resort". Recovery can take months; smaller unannounced core updates can reward improvements sooner.

**Debugging drops in Google Search traffic** · https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops · updated 2025-12-10
- Causes: algorithmic updates, technical issues, security, spam, seasonality, site moves. Check the Data anomalies page. Use 16 months of data, compare like periods, analyse search types separately, look for patterns across affected pages, use Google Trends for seasonality.

**Ranking systems guide** · https://developers.google.com/search/docs/appearance/ranking-systems-guide · updated 2025-12-10
- Freshness ("query deserves freshness") where expected; original content systems; reliable information systems; reviews system; helpful content system became part of core ranking in March 2024.

**Reviews system** · https://developers.google.com/search/docs/appearance/reviews-system · updated 2025-12-10
- Rewards first-party reviews with insightful analysis and original research by experts or enthusiasts; evaluates articles and pages that recommend or analyse, not user reviews; page-level, site-wide only for sites with lots of reviews.

**Page experience** · https://developers.google.com/search/docs/appearance/page-experience · updated 2026-09-22
- Good Core Web Vitals, HTTPS, mobile display, no excessive distracting ads, no intrusive interstitials, main content easy to distinguish. CWV are used in ranking; other aspects don't directly raise rankings but align with what systems reward. No single page-experience signal; mostly page-level with some site-wide assessments.

**Discover core update (blog)** · https://developers.google.com/search/blog/2026/02/discover-core-update · 2026-02-05
- More locally relevant content, less sensational content and clickbait, more in-depth, original, timely content from sites with expertise judged topic by topic. English/US first, then expanding.

## Spam policies

**Spam policies for Google web search** · https://developers.google.com/search/docs/essentials/spam-policies · updated 2026-08-28
- Apply to all web results and to generative AI responses (clarified May 2026).
- Doorway abuse: pages for regions or cities that funnel users to one page; substantially similar pages closer to search results than a browsable hierarchy.
- Keyword stuffing: lists of phone numbers; blocks of text listing cities and regions; unnatural repetition.
- Hidden text: not tabs, accordions, sliders, tooltips or screen-reader text.
- Scaled content abuse: many pages generated mainly to manipulate rankings, however created: generative AI without added value; scraped or automatically transformed (synonymised, translated) content; stitching pages; content that makes no sense but has keywords.
- Scraping; thin affiliation (copied merchant descriptions; good affiliates add original reviews, testing, comparisons); site reputation (third-party content hosted mainly to use the host's signals; EEA enforcement changed Aug 2026); malicious practices including back-button hijacking (added April 2026); misleading functionality; scam and fraud (false business information).
- Link spam includes paid links without `sponsored`/`nofollow` and optimised-anchor links in guest posts or press releases.

**March 2024 core update and new spam policies (blog)** · https://developers.google.com/search/blog/2024/03/core-update-spam-policies · 2024-03-05
- Helpfulness now uses multiple signals in core ranking; new policies for expired domain, scaled content and site reputation abuse. Third-party "authority" scores don't correspond to Google signals.

## Appearance: titles, snippets, dates, images

**Title links** · https://developers.google.com/search/docs/appearance/title-link · updated 2025-12-10
- Every page needs a descriptive, concise `<title>`; no length limit but truncated to the device width; no keyword stuffing or repeated phrases; no boilerplate titles; brand concisely with a delimiter; main title clearly the most prominent (e.g. first visible `<h1>`); same language and script as the page.
- Title link sources: `<title>`, main visual title, headings, `og:title`, prominent styled text, page text, anchor text on the page and in links to it, WebSite structured data. Google may rewrite half-empty, obsolete (old year), inaccurate, micro-boilerplate or unclear titles. Changes take days to weeks to be seen.

**Snippets and meta descriptions** · https://developers.google.com/search/docs/appearance/snippet · updated 2026-04-20
- Snippets come mainly from page content and vary by query; the meta description is used when it describes the page better. No length limit; truncated to fit. Unique per page; prioritise home and popular pages; may list facts (author, date, price, hours, location); programmatic generation fine for large sites if readable and varied; keyword lists are less likely to show. `nosnippet`, `max-snippet`, `data-nosnippet` control snippets.
- "Read more" deep links (April 2026): content visible (not in tabs or expanders), no forced scroll on load, keep the URL hash.

**Byline dates** · https://developers.google.com/search/docs/appearance/publication-dates · updated 2025-12-10
- Visible, labelled date ("Published", "Last updated"); `datePublished`/`dateModified` in CreativeWork markup; consistent visible and structured dates; correct timezone if given; no future dates or event dates; minimise other dates if Google picks the wrong one. Google estimates the date from several factors.

**Image SEO best practices** · https://developers.google.com/search/docs/appearance/google-images · updated 2026-03-02
- `<img src>` (not CSS backgrounds); image sitemaps; `srcset`/`<picture>` with `src` fallback; supported formats BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; speed and quality.
- Preferred image via `primaryImageOfPage`, main-entity `image`, or `og:image`: representative, not a logo or text image, no extreme aspect ratio, high resolution (added March 2026).
- Descriptive filenames, alt text (most important attribute; keyword stuffing in alt is spam), images near relevant text; consistent image URLs.

**Article structured data** · https://developers.google.com/search/docs/appearance/structured-data/article · updated 2026-09-08
- Helps Google show title, images and dates. Author markup: list every author separately; `@type` and `url` or `sameAs`; name only in `author.name` (use `jobTitle`, `honorificPrefix`, `publisher`); ProfilePage markup for internal author pages.

**Review snippets** · https://developers.google.com/search/docs/appearance/structured-data/review-snippet · updated 2026-09-08
- LocalBusiness and Organization review snippets only for sites reviewing other businesses (self-serving reviews ineligible). Guideline added 2026-07-24: no fake or undisclosed incentivised reviews on the page or in markup.

**Documentation changelog** · https://developers.google.com/search/updates · updated 2026-10-23
- FAQ rich result deprecated 8 May 2026 ("no longer appear ... starting May 7, 2026"); FAQ docs removed June 2026. HowTo docs removed (rich result gone since Sept 2023).
- June 2026: llms.txt clarification; guidance on third-party SEO tools, services and advice.
- May 2026: AI optimization guide; spam policies apply to generative AI responses.
- April 2026: back-button hijacking policy; "Read more" deep links section. March 2026: preferred image section; more Discussion Forum and QAPage properties.
- Dec 2025: smaller core updates section. June/Nov 2025: several structured data types retired.

**Changes to HowTo and FAQ rich results (blog)** · https://developers.google.com/search/blog/2023/08/howto-faq-changes · 2023-08-08, updated 2023-09-14
- FAQ limited to authoritative government and health sites (Aug 2023; later retired entirely, May 2026); HowTo mobile removed, then desktop from 13 Sept 2023. Unused markup causes no problems.

**Generative AI performance reports (blog)** · https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports · 2026-06-03 (all sites from 2026-08-31)
- Impressions in AI Overviews, AI Mode and Discover AI features by page, country, device and date; also included in the overall performance report.

## Links and URLs

**Link best practices** · https://developers.google.com/search/docs/crawling-indexing/links-crawlable · updated 2025-12-10
- Crawlable `<a href>` links; descriptive, concise anchor text (no "click here"); context around links; don't chain links; every page you care about linked from at least one other page; "no magical ideal number" of links; external links citing sources can help establish trust; `nofollow` only for untrusted sources; `sponsored` for paid; `ugc` for user links; image links use alt as anchor text.

**URL structure** · https://developers.google.com/search/docs/crawling-indexing/url-structure · updated 2026-10-21
- Descriptive words over IDs; audience's language; percent-encode as needed; hyphens not underscores; few parameters; URLs are case sensitive (use one case); no fragments to change content.

**Qualify outbound links** · https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links · updated 2025-12-10
- `sponsored` for paid placements (nofollow still accepted), `ugc` for user content, `nofollow` otherwise when you don't want association.

## Google Search Central videos used (Search Relations team; notes in the owner's learning folder)
- "Anatomy of a search result" (Gary Illyes, 2024): title links can come from headings or anchors; snippets come from page content; byline dates are Google's estimate.
- "How to change my Google Search result snippet?" (2020): unique titles and descriptions; descriptions can list facts; check what Google shows.
- "3 ways to improve your content" (Martin Splitt, 2023): high impressions with low clicks; queries per page; rework; compare dates; rising queries.
- "What can you actually put in a URL?" (Gary Illyes, Oct 2026): keywords in domains or URLs an "incredibly small signal"; hyphens over underscores.
- "How to avoid duplicate content" (Martin Splitt, 2024): no quality penalty; canonicals are hints; merge near-duplicates.
- "Should I use markdown for my site?" (Mueller, Splitt, June 2026): normal HTML is the foundation; no parallel Markdown or llms.txt for discovery.
- "The effect of quality on Search" (Gary Illyes, 2023): quality learned per URL pattern; isolate low-quality sections; delete-by-click-depth was a joke.
- "What is THE most important thing for SEO?" (2023) and "Does semantic HTML help?" (2023): no single factor; semantic HTML helps understanding, not ranking.
- "How to use internal linking for SEO" (Martin Splitt, 2024); image dimensions and Alan Kent's image tips (2022).

## Added 2026-10-27 (checked while merging Google video notes batches 8-32)

**Canonicalization** · https://developers.google.com/search/docs/crawling-indexing/canonicalization · updated 2026-08-20
- At indexing Google determines each page's primary content (the "centerpiece"); pages whose primary content is the same or very similar are clustered and one is chosen as canonical (the most complete and useful). Duplicates are crawled less. Canonical methods are for duplicate or very similar pages (consolidate-duplicate-URLs doc). Used for T2 and the archive-canonical conflict (claims.md section 9).

**Spam policies: user-generated spam** · https://developers.google.com/search/docs/essentials/spam-policies · updated 2026-08-28
- Spammy accounts, forum posts, blog comments and uploaded files added by users count as user-generated spam; owners are pointed to Google's "prevent abuse of your site's public areas" guidance. Used for T17.

**Image and video best practices: SafeSearch** · images doc updated 2026-03-02; video doc (https://developers.google.com/search/docs/appearance/video) updated 2025-12-18
- SafeSearch can show, blur or block explicit images, videos and sites; help Google understand the nature of the site so filters apply correctly (links to the SafeSearch labelling page, not fetched). Nothing about graphic but non-explicit images (claims.md section 9).

**Documentation changelog, further entries** · https://developers.google.com/search/updates · updated 2026-10-23
- Feb 2024: Web Stories no longer show with an icon in Google Images; the grid became a carousel (L29).
- Sept 2026: new guide "add a Search profile badge to your website" (T23). Sept 2025-2026 regional features (aggregator and supplier units) are outside this skill.
- Oct 2026: "control what you share with Google Search" page lists robots meta, `data-nosnippet`, `X-Robots-Tag` and the Search generative AI control (T10, S6); new UGC Fresh Data Program page.
- SEO starter guide (2025-12-10) confirms "Google Search doesn't use the keywords meta tag" (L26) and "duplicate content ... not something that will cause a manual action; copying others' content ... is a different story".

## Google Search Central videos used in the second pass (batches 8-32)
Search Off the Record episodes 2020-2026 (content decay; rewriting the SEO Starter Guide; UX and SEO; de-SEOing; accessibility; Gemini myths game; technical writing at Google; indexing and comments; ranking updates with Danny Sullivan; quality metrics with Elizabeth Tucker); SEO Mythbusting (2019-2020: more content, canonicalization, JavaScript); Search Console Training (2020-2023: nonprofits, governments, e-commerce, news, bubble charts); Sustainable Monetized Websites (2021: thin content, duplicate content, UGC, copyright); Google I/O and WMConf talks (2018-2021: titles and snippets, Google Images); Office Hours shorts (2025); "How AI is changing Google Search and SEO" and "Thoughts on SEO & SEO for AI" (2025-2026); "PDFs in Search" (2026); "How does CSS affect SEO?" (2025). Detail and speakers: `techniques-2026.md` section T.
