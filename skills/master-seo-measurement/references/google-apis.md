# Google APIs for automated measurement

Setup, quotas and caveats for pulling Google data into reports and scheduled checks. Sources: claude-seo (seo-google references; MIT, agricidaniel), Google Search Central videos, Google docs where noted. Quotas change: confirm on each API's quota page before building on a number. Credentials stay in git-ignored files or a secrets store, never in a repository or a report.

## 1. Credential tiers

| Tier | Gives | Setup |
|---|---|---|
| API key | PageSpeed Insights v5, CrUX, CrUX History, Knowledge Graph Search, YouTube Data, Natural Language (billing on) | Google Cloud project > APIs & Services > enable API > create key; restrict it to those APIs |
| Service account or OAuth | Search Console Search Analytics, URL Inspection, Sitemaps, Sites | Enable the Search Console API; add the service-account email as a user on the Search Console property (Owner only for the Indexing API) |
| + GA4 property access | GA4 Data API | Add the service account as Viewer on the GA4 property; note the numeric property ID |
| + Google Ads developer token | Keyword Planner | Ads account and approved token |

Read-only is enough for measurement. Anything that writes (sitemap submit, Indexing API) is a gated action.

## 2. Search Console API

- Search Analytics: dimensions date, hour (2025+), query, page, country (ISO alpha-3), device, searchAppearance; search types web, image, video, news, discover, googleNews (Discover and News have no query dimension or position). Up to 25,000 rows per request (paginate with startRow); regex filters are RE2, max 4,096 characters; ~16 months of history; data 2-3 days behind (claude-seo). Google's 2023 video cites 50,000 rows via API/Looker Studio.
- Totals: request without query/page dimensions; query-level rows omit anonymised queries.
- URL Inspection API: index status, coverage, Google vs user canonical, last crawl, rich results; claude-seo cites 2,000/day and 600/min per site. Mobile-usability verdict retired Dec 2023.
- Annotations cannot be created or read through the API: keep the change log elsewhere (SEO Auditor `log`).
- Bulk data export to BigQuery (property owner): grant the Search Console service account BigQuery Job User + BigQuery Data Editor; choose the dataset location once; set table expiration; check BigQuery pricing; failures are emailed to owners and logged in the export log table.
- Reading the bulk export (Google video: Daniel Waisberg, 2023): `ExportLog` lists days saved, and a failed export isn't logged, so a missing day = a failure; `searchdata_site_impression` is property level (two of your URLs in one result = one impression at the topmost position); `searchdata_url_impression` is URL level, the largest, with `is_` search-appearance flags. Average position = `SUM(sum_top_position) / SUM(impressions) + 1` (zero-based). Always aggregate (SUM ... GROUP BY: rows aren't one per date/key), always filter the `data_date` partition to cap cost, and filter `is_anonymized_query = false` for query analysis.
- There is no API for the Page indexing report: use the URL Inspection API on key URLs, or export the report from the UI (Google video: Mihai Aperghis, 2024).
- Site Verification API: lets platforms and agencies verify properties programmatically and show Search Console data inside a CMS (Google video: Mariya Moeva, John Mueller, 2018).
- Privacy: pull API data straight into your own sheet or database rather than through a third-party server (Google video: Mihai Aperghis, 2024).

## 3. GA4 Data API

- Methods: runReport, batchRunReports (up to 5 per call), runRealtimeReport (last 30 min), getMetadata, checkCompatibility.
- GA4 to BigQuery linking (Admin > Product links > BigQuery; data within 24 hours) for event-level analysis such as Web Vitals by debug target; the BigQuery sandbox has a free monthly processing allowance (Google video: Minhaz Kazi, 2021: 1 TB; check current pricing).
- Looker Studio: Google publishes an "Organic Google Search traffic" template (GA4 + Search Console), a Search Console bubble-chart template and a Web Vitals connector template; copy and reconnect rather than building from scratch (Google video: Daniel Waisberg, Cherry Prommawin, 2023, 2025).
- SEO dimensions: landingPage, landingPagePlusQueryString, sessionDefaultChannelGroup, sessionSource, sessionMedium, sessionSourceMedium, deviceCategory, pageReferrer. Metrics: sessions, engagedSessions, engagementRate, keyEvents (replaced the deprecated `conversions`), totalUsers.
- Quota (claude-seo): roughly 25,000 tokens/day per property, 10 concurrent requests.

## 4. PageSpeed Insights and CrUX

- PSI v5: lab (Lighthouse) plus field data where available; claude-seo cites 240 requests/min and 25,000/day. Lab results vary per run: run 3+ times, report the median, label "lab".
- CrUX API (daily, ~2-day lag) and CrUX History API (up to 25 weekly points, each a 28-day window ending Sunday; published Mondays). 404 = not enough Chrome traffic: report field data NOT MEASURED. CLS p75 can come back as a string; ineligible weeks as NaN/null. Shared quota ~150/min (claude-seo).
- CrUX Dashboard (Looker Studio) shut down Nov 2025: use CrUX Vis.

## 5. Other APIs

| API | Use | Caveat |
|---|---|---|
| Knowledge Graph Search | Does Google hold an entity for the brand? Type, description, resultScore | API key; ~100,000 reads/day free (claude-seo) |
| Web Risk | Safe Browsing threat check when warnings or deindexing appear | Billing must be enabled |
| Indexing API | JobPosting and BroadcastEvent (livestream) pages only | Not for normal pages; quota page updated Oct 2026 (Google changelog) |
| Custom Search JSON API | Do not build rank checks on it | Closed to new customers; existing users migrate by Jan 2027 (claude-seo) |
| Google Trends | Demand checks in drop diagnosis | Use the web UI (Google drop guide) |

## 6. Free fallbacks when no API access exists

Search Console UI (Performance, Insights, Page indexing, URL Inspection, CWV, Manual actions, Security issues, Links), PageSpeed Insights web UI, Rich Results Test, Schema Markup Validator, Google Trends, Search Status Dashboard, Bing Webmaster Tools (its own performance, URL inspection and backlinks data), Google search operators (`site:`, quoted phrases) for spot checks only.
