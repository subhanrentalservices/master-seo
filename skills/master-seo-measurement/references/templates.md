# Measurement templates

Copy-ready filters, regexes, tables and report layouts used by the procedure in SKILL.md. Updated 2026-10-26.

## Search Console filters (Performance > Search results)

| Purpose | Filter | Sort | Technique |
|---|---|---|---|
| Quick wins | Position 3-10 (or ~3-5), impressions above your site's noise floor | Impressions desc, then position | M16 |
| Page-one push | Position 11-20 (variants 11-15, 8-20, 11-30) | Impressions desc | M17 |
| Page-2 questions | Query > Custom (regex) `^(how\|what\|who\|when\|where\|why\|do\|can\|is)\b` + Position > 10 | Position asc | M18 |
| Low CTR | Position <= 10 (<= 20 on weak sites), CTR + Position columns on | Impressions desc, then CTR asc | M19 |
| Non-branded | Branded / Non-branded filter > Non-branded; fallback Query > Custom (regex) "doesn't match" `brand\|brnd\|brand name` | Clicks desc | M14 |
| Branded demand | Branded filter (or brand regex); Insights Branded traffic card | Date | M15 |
| Decliners | Date > Compare > last 3 months year over year (or vs previous period); Pages tab | Clicks Difference asc | M28 |
| Cannibalisation | Click one query > Pages tab; 3-6 month range | Clicks | M22 |
| Visual search | Search type > Web: multimodal | Impressions desc | M59 |
| Seasonality | Date > Last 16 months; weekly or monthly granularity | Date | M29 |
| Missing pages | Pages tab: are hubs and recent key pages listed? Absent = URL Inspection + internal links (or Auditor `decay <id>`) | Clicks | M95 |
| Loose vs served queries | One page > Queries tab; mark queries the page truly serves | Impressions desc | M94 |
| Rich result type | Search appearance tab, one type at a time; plus its enhancement report trend | Date | M98 |
| Markets | Country filter per main market (multi-country filter for groups); Devices tab | Clicks Difference | M100 |
| Quadrant | Looker Studio bubble-chart template: log CTR vs inverted log position, size = clicks, brand excluded | n/a | M96 |
| Section rollup | Export Pages; map URL to section (SPLIT by directory or a lookup sheet); sum per section | Clicks Difference | M97 |

GSC regex is RE2 and matches anywhere in the query unless anchored with `^`/`$`. The UI shows 1,000 rows; use the API (25,000 rows per request, paginate) or bulk export for more. Query rows omit anonymised queries: take totals from the chart.

## Report header (every report starts with this)

`Data: Search Console <start> to <end> (Pacific Time; last 2-3 days preliminary) · GA4 <start> to <end> (consented visitors only) · Data anomalies checked: <yes/no, note> · Impressions caveat: <range overlaps 13 May 2025 - 27 Apr 2026? yes/no> · Not measured: <list>`

## GA4 AI traffic (M44)

1. Check Admin > Data display > Channel groups > default group for a native "AI assistants" channel; note the date it started.
2. Custom group (history and extra sources): copy the default group > Add new channel "AI traffic" > Source matches regex:
   `.*(chatgpt\.com|chat\.openai\.com|openai|perplexity|gemini\.google\.com|bard\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek|grok|meta\.ai|mistral|you\.com|phind).*`
3. Move it above Referral (channels evaluate top-down), save. Reports > Acquisition > Traffic acquisition > switch the primary dimension to the custom group.
4. Note on the report: Google AI Overviews / AI Mode clicks are google / organic and cannot be separated; many assistant apps send no referrer (Direct). Extend the regex as new assistants appear.

## "How did you hear about us?" (M07, M78)

Google search · Google Maps · ChatGPT · Perplexity · Google AI Overview / Gemini · Other AI assistant · YouTube · Social media · Friend or family · Returning customer · Other (free text). Optional, one field, asked at the conversion moment. If an AI assistant is picked, ask "What did you ask it?" Store on the lead record.

## Change log (M36, M88)

| Date live | URLs | Kind (title/content/links/technical/schema/new-page/redirect/other) | Change (one variable) | Hypothesis | Baseline (clicks, impressions, CTR, position, key events, field CWV) | How we'd know it failed | Leading indicator | Read at (14 d, 28 d; content 2-3 months) | Result vs rest of site |
|---|---|---|---|---|---|---|---|---|---|

Logged in the SEO Auditor with `node <skills>/master-seo/scripts/seo-auditor.mjs log <projectId> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]`; read with `changes <projectId>`. Mirror big changes as a Search Console annotation.

## Confirmed Google ranking updates (Search Status Dashboard, US/Pacific; fetched 2026-10-26)

| Update | Start | End |
|---|---|---|
| September 2026 spam | 2026-09-24 | 2026-10-08 |
| August 2026 spam | 2026-08-18 | 2026-08-21 |
| June 2026 spam | 2026-06-24 | 2026-06-26 |
| May 2026 core | 2026-05-21 | 2026-06-02 |
| March 2026 core | 2026-03-27 | 2026-04-08 |
| March 2026 spam | 2026-03-24 | 2026-03-25 |
| February 2026 Discover (US English) | 2026-02-05 | 2026-02-27 |
| December 2025 core | 2025-12-11 | 2025-12-29 |
| August 2025 spam | 2025-08-26 | 2025-09-22 |
| June 2025 core | 2025-06-30 | 2025-07-17 |
| March 2025 core | 2025-03-13 | 2025-03-27 |
| December 2024 spam | 2024-12-19 | 2024-12-26 |
| December 2024 core | 2024-12-12 | 2024-12-18 |
| November 2024 core | 2024-11-11 | 2024-12-05 |
| August 2024 core (plus a separate ranking bug 15-20 Aug 2024) | 2024-08-15 | 2024-09-03 |
| June 2024 spam | 2024-06-20 | 2024-06-27 |
| March 2024 spam | 2024-03-05 | 2024-03-20 |
| March 2024 core (helpful content merged into core) | 2024-03-05 | 2024-04-19 |
| November 2023 reviews (last announced reviews update) | 2023-11-08 | 2023-12-07 |
| November 2023 core | 2023-11-02 | 2023-11-28 |
| October 2023 core / spam | 2023-10-04 | 2023-10-20 |
| September 2023 helpful content | 2023-09-14 | 2023-09-28 |
| August 2023 core | 2023-08-22 | 2023-09-07 |

Earlier 2023 entries and incident links: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history. Add new incidents as they are announced. Smaller core updates and reviews-system changes are not announced.

## Traffic-drop triage (M32, Google order)

0. Search Status Dashboard incidents (crawling, indexing, serving) in the window: listed = Google's to fix, wait, but still check your own site; several unrelated properties dropping the same day = Google-side (M99). Shape: sudden site-wide crash = site-level technical or manual action; gradual = page-level technical, core update or interest; repeating = seasonal; spike-and-recover = reporting glitch; day-to-day wiggles = noise (M92). Leads down in every channel = offline or market cause (M100). 1. Data anomalies page and annotations: reporting artefact? 2. Chart shape: impressions and clicks down, or clicks only (snippet / rich result)? 3. Real or seasonal: last 16 months, YoY by month, Google Trends for top queries (M29). 4. Small or large position drop? 5. Search types separately (Web text, Web multimodal, Image, Video, News). 6. Sitewide (Page indexing, Crawl stats) or a page group (URL Inspection)? 7. Manual actions and Security issues. 8. Update window overlap (table above, M63)? 9. Branded or non-branded; mobile or desktop; country and language (some updates launch in one market first, M100); which queries were lost and did the page answer them? 10. Who replaced you, and what do they do differently? 11. AI Overview signature, checked against the Generative AI report (M31, M58)? 12. Recent migration, template or tracking change (change log, drift M69)? Then one hypothesis, one change, logged, wait a few weeks.

## Monthly measurement report (one page)

0. Report header (above).
1. Business outcomes: leads/calls/forms/sales from organic vs last month and same month last year; by intent bucket; source of truth named (M02, M04, M77).
2. Organic clicks, impressions, CTR: total, non-branded share, branded trend (M14, M15).
3. AI: Generative AI report impressions and pages; AI-channel sessions, key events and conversion rate vs organic; "how did you hear" counts; AI visibility ladder for other assistants or NOT MEASURED (M44, M58, M84).
4. Pages: top 10 by clicks and by conversions; concentration (top 1 / top 3 share) (M05, M06).
5. Movers: decliners, decay, seasonality note, update overlap (M27-M30, M63).
6. Health: Page indexing trend (crawled/discovered-not-indexed for key pages), Crawl Stats host status, CWV field status and trend, manual actions/security, Search Console users and owners unchanged (M65, M67, M64, M90, M101, M102).
7. Opportunities worked and their measured result vs the rest of the site (M16-M19, M88).
8. Links and mentions vs competitors (M46-M48).
9. Competitors: new content, ranking jumps, SERP feature changes (M24, M52, M55).
10. Change log: entries this month, entries due for a 14/28-day read (M88).
11. Recommendations, each with failure check and leading indicator (M71); what could not be measured.
12. Work log: what was planned, what was and wasn't done and why, and whether earlier recommendations were implemented before their results are judged (M110).
Mark anything without data as NOT MEASURED; never fill gaps with estimates presented as facts.
