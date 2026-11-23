# What Google's documentation says about measurement

Short paraphrases of Google's own pages, fetched 2026-10-26. "Updated" is the last-updated date shown on the page ("n/s" = not shown). Google's documentation is the referee for this skill: when a video, a tool or another skill disagrees, this file wins. Google Search Central video notes (Daniel Waisberg, Martin Splitt and colleagues) are marked "(Google video)".

## 1. Search Console Performance report

Source: https://support.google.com/webmasters/answer/7576553 (updated n/s)
- Metrics: clicks; impressions; CTR = clicks / impressions; **average position = the average position of the topmost result from your site** (chart: whole site; table: per row). It is not a rank.
- Dimensions: queries, pages, countries, devices, search appearance, dates. Results depend on time, place, device and recent history, so a query in the list may not show your site when you search it yourself.
- Search types: **Web: text-based**, **Web: multimodal** (Lens, Circle to Search, image uploads, Chrome "Search this image"; added 24 Sep 2026, https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc), Image, Video, News.
- Granularity: hourly (24-hour view only; includes preliminary data), daily, weekly, monthly. Weekly/monthly smooth weekday and holiday noise.
- Aggregation: chart and Queries/Countries/Devices/Dates tables aggregate by property; Pages and Search appearance tables aggregate by page. Chart totals and table totals can differ.
- Newest data is preliminary (dotted line). Exported "~" or "-" values become zeros.
- (Google video, Dec 2025, "Analyzing performance on Google Search") Dates are Pacific Time except the 24-hour view; only complete days by default; Compare mode (previous period / year over year); Branded and Non-branded query filter (brand, domain, brand products, misspellings); **custom chart annotations** (right-click a date; visible to everyone with access; hidden in comparison and 24-hour views); Discover and News reports appear only above an impression threshold.
- (Google video, Dec 2025) Search Console Insights: 7/28-day/3-month summary; top and trending pages and query groups vs the previous equal period; Branded traffic card; Additional traffic sources (Discover, News, Image/Video tabs).
- (Google video, 2023) UI and Sheets export: 1,000 rows; API and Looker Studio connector: up to 50,000 rows; bulk export to BigQuery: no row limit except anonymised queries, first export within 48 hours, set a table expiration, check BigQuery cost first.

## 2. AI features in Search Console

- https://developers.google.com/search/docs/appearance/ai-features (updated 2025-12-10): AI Overviews and AI Mode appearances are counted in the normal Performance report under the Web search type. No special markup or files are needed to appear. Google says clicks from results pages with AI Overviews are "higher quality" (users spend more time on site); track conversions in an analytics tool.
- Docs changelog, June 2025 entry: AI Mode data now counts towards Performance report totals.
- https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports (3 Jun 2026; note: rolled out to all websites worldwide as of 31 Aug 2026): Generative AI performance reports for Search and for Discover. **Impressions only**, by pages, countries, devices (Search) and dates (hourly to monthly). The same data stays inside the overall Performance report.
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (updated 2026-07-10): measure generative-AI visibility with the Generative AI performance report; a site must be included in Search generative AI features in Search Console to be eligible; llms.txt and other "special" files are ignored by Google Search (neither help nor harm); "be wary of third-party tools that promise ranking success or claim to use 'internal' Google metrics. No third-party tool has access to our internal ranking or AI systems."

## 3. Debugging traffic drops

Source: https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops (updated 2025-12-10)
- Causes to check: algorithmic update, technical issues (server, robots.txt fetch, 404, misplaced noindex), security issues, spam issues / manual actions, seasonality and changing interests, site moves and migrations. Also check the Search Console **Data anomalies** page (https://support.google.com/webmasters/answer/6211453): the drop may be a data-processing or logging issue.
- **Small drop** (e.g. position 2 to 4): can reverse on its own; avoid radical changes to pages that perform well. **Large drop** (e.g. 4 to 29 across many terms): self-assess the whole site against the helpful-content questions. Some changes take days, others months; wait a few weeks before re-analysing. No change is guaranteed to have an effect.
- Pattern reading: impressions and clicks both down = the common causes above; **impressions flat but clicks down** = title/snippet or a more appealing rich result from others.
- Steps: set the date range to the last 16 months (seasonality); Compare last 3 months to the previous period or year over year and click every tab (queries, pages, countries, devices, search appearance); analyse search types separately; watch average position but judge success by impressions and clicks; sort Pages by Clicks Difference; sitewide drop = Page indexing report; group of pages = URL Inspection on a few. Check Crawl stats, Page indexing, Security issues and Manual actions reports.
- Industry check: Google Trends for your top queries, to see whether demand fell across the web; compare regional top queries with yours.
- Migrations: medium sites take a few weeks to settle, larger ones longer.

## 4. Core and spam updates

- https://developers.google.com/search/docs/appearance/core-updates (updated 2025-12-10): (1) confirm the update has finished on the Search Status Dashboard; (2) **wait at least a full week after it completes, then compare that week with a week before the rollout started**; (3) review top pages and queries: small drop = no drastic action, large drop = deeper assessment; (4) analyse search types separately. Avoid "quick fix" removals; deleting content is a last resort. Effects of improvements can take months; Google also ships **smaller, unannounced core updates** continually (changelog, 9 Dec 2025), so recovery need not wait for a named update.
- https://developers.google.com/search/docs/appearance/spam-updates (updated 2025-12-10): sites hit by a spam update should review the spam policies; recovery can take months; after a **link spam** update, lost benefit from spammy links does not come back.
- https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history (fetched 2026-10-26): 27 confirmed ranking updates 2023 to date; see the table in templates.md. Since November 2023 reviews-system updates are continuous and no longer announced. The helpful content system became part of core ranking in March 2024 (https://developers.google.com/search/docs/appearance/ranking-systems-guide, updated 2025-12-10).

## 5. Indexing and URL Inspection

- https://support.google.com/webmasters/answer/9012289 (URL Inspection, updated n/s): the default view is the **last indexed version, not a live test**; "URL is on Google" does not guarantee it appears; the Google-selected canonical can only be read from indexed data; daily inspection and request limits per property; request indexing typically takes a day or so but can take a week or two and does not guarantee indexing; for many URLs submit a sitemap with `<lastmod>`. Not tested: quality/spam compliance, manual actions, security issues, legal removals, temporary blocks.
- https://support.google.com/webmasters/answer/7440203 (Page indexing, updated n/s): goal = every important canonical page indexed, not 100% of URLs; expect a gradually rising indexed count; "duplicate/alternate" is usually fine; fix reasons whose Source is "Website"; a drop in indexed pages without new errors suggests robots.txt, noindex or login blocks; error spikes often follow a template change or a sitemap listing blocked URLs; validate fixes and check back after a few days.

## 6. Core Web Vitals and page experience

- https://developers.google.com/search/docs/appearance/core-web-vitals (updated 2025-12-10): LCP <= 2.5 s, INP < 200 ms, CLS < 0.1. INP replaced FID in March 2024.
- https://support.google.com/webmasters/answer/9205520 (CWV report, updated n/s): field data from CrUX; status bands Good / Need improvement / Poor = LCP <=2.5 s / <=4 s / >4 s, INP <=200 / <=500 / >500 ms, CLS <=0.1 / <=0.25 / >0.25, at the 75th percentile of visits; URL groups take the worst metric; groups without enough data fall back to an origin group or are omitted ("No data available" = too little CrUX data); only indexed URLs; data is assigned to the actual URL, not the canonical. Validation = a 28-day CrUX monitoring window; it does not trigger recrawling. Status can change without site changes (borderline groups, traffic or CDN latency shifts, browser updates).
- https://developers.google.com/search/docs/appearance/page-experience (updated 2026-09-22): no single page-experience signal; Core Web Vitals are used by ranking systems, but good report scores don't guarantee top rankings and chasing perfect scores "just for SEO" may not be the best use of time; other aspects (HTTPS, mobile display, no intrusive interstitials, limited ads) don't directly help rankings but align with what systems reward.

## 7. Analytics and tools

- Docs changelog, 6 Feb 2025: Google added a guide to using Search Console and Google Analytics data together (https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console). (Google video) A Search Console click is not a GA session (logs vs clickstream); average position is not a ranking; reconcile with that in mind.
- Docs changelog, 5 Jun 2026: Google's guidance on third-party SEO tools, services and advice (https://developers.google.com/search/docs/fundamentals/third-party-seo): evaluate tools and advice against official guidance; tools have no access to Google's ranking data. Treat every composite score as an internal heuristic.
- Docs changelog, 29 Jul 2026: guide to analysing social and video platform content performance in Search Console (https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content).
- (Google video, 2023) Search Console APIs: Search Analytics, URL Inspection, Sitemaps, Sites; OAuth required; the Search Analytics API gained hourly data in 2025. Mobile usability report and API verdict were retired Dec 2023.
- (Google video) Lighthouse/PSI lab scores vary run to run; run several times and confirm with field data. For faster feedback than the 28-day CrUX window, send LCP/INP/CLS from real users to analytics as custom events.

## 8. Not found in Google's documentation (treat as third-party claims)

- Search Console impressions/CTR/position logging error 13 May 2025 to 27 Apr 2026 (claude-seo). Not in the fetched pages; check the property's Data anomalies page and annotations before trusting impressions comparisons that span those dates.
- GA4 native "AI assistants" default channel (claude-seo, ~May 2026), GA4 data-retention default of 2 months (marketing-skills), GA4 attribution models (marketing-skills): Google Analytics Help was not in the fetched set; verify in the property's Admin before relying on them.

## 9. Google Search Central videos, batches 8-32 (added 2026-10-27)

Statements from Google speakers, checked against the documentation above. Where they differ, sections 1-8 win (see claims.md, "Conflicts resolved 2026-10-27").
- Search Console has three parts: Performance (search analytics), reporting (indexing, crawling, enhancements with validation) and configuration (verification, users, email alerts); 16 months of performance data (Google video: Daniel Waisberg, Hillel Maoz, 2020).
- Data is stored for **canonical URLs only**; canonical flips and same-language hreflang alternates make page data look erratic or "not indexed" (Google video: Gary Illyes, 2023, 2024; Martin Splitt, 2020).
- A featured snippet is position 1; features are logged at their slot (Google video: Gary Illyes, 2021). Average position counts only your topmost URL per impression; be cautious when impressions are tiny vs search volume (Google video: unnamed Google presenter, 2021).
- Emails go out for **new** issue types, not when an existing issue grows: check reports periodically, after each release and when investigating; don't check daily (Google video: Daniel Waisberg, 2020; Lizzi Sassman, 2022).
- Search Console Recommendations (Overview) flag site-wide patterns, e.g. the home page not indexed (Domain property needed) and site-wide crawl failures (about 5% of requests), which can reveal outages (Google video: John Mueller, 2024, 2025).
- 2025-2026 Performance features (Google video: John Mueller, 2025, 2026): 24-hour hourly view; AI-assisted report configuration in plain language; weekly and monthly aggregation; query groups and Insights "achievements"; custom annotations; AI-classified Branded / Non-branded filter (top-level properties with enough traffic); multi-country and multi-device filters; social profile properties; Generative AI reports for all sites; multimodal reports.
- Three performance reports: Search results (Web, Image, Video, News tab), **Google News** (news.google.com and the News app, not the News tab) and **Discover** (only above a minimum impression threshold) (Google video: Daniel Waisberg, Cherry Prommawin, 2023). Merchant listings report shows Shopping validation plus impressions and clicks (Google video: Irina, 2024).
- Search Status Dashboard: incidents (crawling, indexing, serving) are Google's to fix; "mitigated" = symptoms gone, fix continuing; updates about every 12 hours; English only; RSS and JSON; ranking updates listed since 2023 (Google video: Gary Illyes, John Mueller, Lizzi Sassman, 2022, 2024).
- Crawl Stats: last 90 days; requests, download size, average response time; host status (robots.txt, DNS, server connectivity); CDN resources not counted; measures fetching, not user speed (Google video: Daniel Waisberg, 2021; Gary Illyes, 2021-2024). Consistent with the crawl-budget doc (slower responses and 5xx/429 lower Google's crawl limit).
- `site:` results are not complete or diagnostic (Google video: John Mueller, 2021). The Page indexing help (section 5) still suggests `site:` spot checks of key URLs for sites under ~500 pages: presence check yes, count no.
- Validation: Google checks a sample first (Google video: Martin Splitt, 2026); the documentation says it typically takes up to about two weeks, sometimes longer, and a key-pages sitemap filter speeds it up (gsc-page-indexing-report).
- Search Console and GA4: only clicks and sessions overlap and never match; Search Console is the source of truth for Google organic; GA4 session = 30 minutes inactivity timeout by default; engaged session = key event, > 10 s, or 2+ page views (Google video: Daniel Waisberg, Cherry Prommawin, 2025).
- Google Analytics and other Google products are not used in ranking (Google video: John Mueller, 2021; Search Off the Record, 2025). Google doesn't use third-party SEO scores or the Lighthouse score (Google video: John Mueller, 2023).
- Small changes on a small site (e.g. a home-page title) usually show within one to two weeks (Google video: John Mueller, 2025). Search Console can take weeks to reflect index changes; your own crawl gives feedback in an hour (Google video: Gary Illyes, 2020).
