# Changelog: master-seo-measurement

## 2026-10-26 upgrade (REQ-044): currency audit against Google's documentation + gap fill

Inputs: Google Search documentation fetched 2026-10-26 (Performance report, URL Inspection, Page indexing and Core Web Vitals help; debugging-search-traffic-drops; core and spam updates; Search Status Dashboard ranking history; AI features; AI optimization guide; Generative AI performance report and web multimodal blog posts; page experience; ranking systems guide; docs changelog), Google Search Central video notes (batches 1-7), gap analyses vs claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines) including their `_new-topics.md` (Google APIs, drift monitoring, analytics/attribution, loops), and the SEO Auditor change-log module.

### Counts
| | Count |
|---|---|
| Techniques before | 56 (M01-M56) |
| Kept unchanged in substance | 42 |
| Corrected to match Google / current products | 14 (M01, M12, M13, M14, M19, M25, M28, M29, M30, M31, M32, M36, M44, M45) |
| Added | 33 (M57-M89) |
| Moved to Avoid (advice taken out of existing techniques) | 3 (12-vs-12-month UI compare from M28; "GA4 has no annotations" premise from M36; rank-tracker bots inflating impressions from M13) |
| New Avoid / outdated rows overall | 17 (table L now 28 rows) |
| Techniques after | 89 |

### Corrected (what and why)
- M01: GA4 "conversions" renamed key events (2024); GA4 bounce rate exists as 1 - engagement rate; hygiene settings added.
- M12, M14: Search Console's native Branded/Non-branded filter and Insights (Google video, Dec 2025) replace regex-only brand splits.
- M13: average position = topmost result's average (Google); row limits (UI 1,000; API 25,000 per request; bulk export unlimited); anonymised queries omitted from query rows; bots-inflate-impressions claim marked unverified.
- M19: Google's own pattern (impressions flat, clicks down = title/snippet or competitors' rich results); FAQ/HowTo no longer lift CTR; impressions logging caveat.
- M25: confirmed by Google (results depend on time, place, device, history).
- M28: 12-vs-12 compare impossible in the UI (16-month history); 3-month YoY instead.
- M29: 16-month view and Google Trends per Google's drop guide.
- M30: dated Status Dashboard table; helpful content merged into core March 2024; smaller unannounced core updates.
- M31: AI Overview signature is a hypothesis to confirm with the Generative AI report; AI features sit inside Web totals; logging-window caveat.
- M32: rebuilt on Google's cause list (data anomalies, technical, security, spam/manual actions, seasonality, migrations; small vs large drop; search types separately).
- M36: Search Console custom annotations exist (late 2025); structured log still needed; request-indexing timing per Google; INP-era CWV baseline.
- M44: GA4 native AI assistants channel; AI Overview/AI Mode clicks are google/organic; regex extended.
- M45: Generative AI report for Google surfaces; third-party AI-visibility numbers are estimates (Google, 2026).

### Added (by group)
- Search Console and Google data (M57-M72, M89): data hygiene and report header; Generative AI performance report; web multimodal search type; Insights weekly glance; custom annotations; stored history and bulk export; Google's core-update protocol; spam/manual-action/security check; Page indexing monitoring; URL Inspection; CWV field data and CrUX trends; real-user Web Vitals; drift monitoring; dated update list; recommendation discipline (failure check, leading indicator, priority SLA); composite scores as heuristics; platform/social properties.
- Analytics, attribution and automation (M73-M88): GA4 hygiene; tracking plan and naming; UTM conventions; tracking validation; attribution triangulation; self-reported source; first-party stitching; consent undercount; scheduled-check loops; form metrics; PR metrics; AI visibility ladder; Google API access; entity and safety checks; paid-data spend guard; SEO Auditor change log and difference-in-differences impact read.

### New reference files
- `google.md` (Google's documentation on measurement), `analytics.md` (GA4 hygiene, tracking plan, attribution readout), `google-apis.md` (credentials, quotas, caveats), `loops.md` (scheduled-check rules and catalogue), `changelog.md` (this file). `templates.md` rewritten (report header, AI regex, Google update table, Google-order drop triage, expanded monthly report). `claims.md` gained Google's own figures and a table of third-party claims to verify.

### SKILL.md
- Rewritten as an operating procedure (Steps 0-12: session start with SEO Auditor commands and free fallbacks, instrument, KPIs, weekly glance, monthly mining, ranks, drops, indexing/CWV health, AI measurement, links, competitors, change-log-and-judge, attribution/reporting/scheduling), plus site types, checklists, dated Avoid list, hand-offs, "ask the owner" and honesty rules.

### Not resolved from Google's documentation (kept as attributed claims)
- Search Console impressions logging window 13 May 2025 - 27 Apr 2026 (claude-seo): not in the fetched Google pages; check the Data anomalies page.
- GA4 specifics (native AI channel date, default retention, attribution thresholds, annotations): Google Analytics Help was not in the fetched set; verify in the property.

## 2026-10-27 second pass (Google video notes batches 8-32)

Inputs: the measurement digests sorted from Google Search Central video notes batches 8-32 plus the Whisper-transcribed set (`gdigest/A-E/measurement.md`), checked against Google's documentation fetched 2026-10-26 (`googledocs/`: Page indexing, URL Inspection, Performance report, crawl budget, drop guide, core updates). Note-taker comments in the notes ("dated: ...") were used only where the documentation confirms them; the rest are listed in claims.md and not stated as facts.

### Counts
| | Count |
|---|---|
| Items read | 210 (173 statements + 37 audit-tool ideas) |
| Statements skipped as already covered (incl. 1 unverified note-taker claim and 3 out-of-scope items) | 77 |
| Statements added (new techniques, steps, values, official statements or nuances) | 91 |
| Conflicts resolved (Google's documentation won) | 1 (`site:` for indexing checks: presence spot check for sites under ~500 pages, never a count) |
| Statements moved to Avoid | 4 (`site:` counts, "position 0", scroll depth/time on page as universal success metrics, GA data as a ranking factor); 2 more Avoid rows came from added items (indexed ratio as KPI; old report/tool names), so section L gained 6 rows |
| Audit-tool ideas | 12 answered fully or partly by the bridge (`decay`, `trends`, `report`, `align`, `log`, `gsc`, `audit --wait`; commands cited in the procedure); 25 recorded as feature gaps (techniques-2.md section T) |
| Techniques after | 111 (M90-M111 added in `techniques-2.md`) |

### Changed files
- New `techniques-2.md` (M90-M111 and the Auditor coverage table); `techniques.md` links it, gains 6 Avoid rows and extra sources on M70 and M72.
- `SKILL.md`: Step 1 access hygiene and GA4 link; Step 3 email and noise rules; Step 4 items 9-11 (missing pages, quadrant, sections and features) and CTR/position nuances; Step 6 incident-and-shape first step, market and all-channel checks; Step 7 Page indexing focus, validation timing, small-site `site:` rule, Crawl Stats, spot checks, real-user Web Vitals, correctness probes; Step 9 Links report caveat; Step 12 Search Console vs GA4, Looker Studio, reporting discipline, qualitative research; site types (local, e-commerce, publisher); checklists; Avoid; honesty; references.
- `google.md` section 9 (video statements); `claims.md` (Google video figures, conflict table, unverified note-taker comments); `analytics.md` sections 9-10 (Search Console vs GA4 gap checklist, Web Vitals events); `google-apis.md` (bulk-export reading, no Page indexing API, Site Verification API, GA4 BigQuery link, Looker templates); `templates.md` (6 filters, triage step 0, report items 6 and 12); `loops.md` (5 loops).

## 2026-11-04: owner reel batch 39, marketing terms (REQ-094)
- New references/marketing-terms.md: the ten terms with Google's definitions, where each is measured and when it applies; procedure for reading all channels, spotting unlinked Google Ads, CTR, share of voice and CAC.
- SKILL.md Step 12: read every channel before judging; paid-only terms NOT MEASURED until Ads is linked and spend is shared.
- claims.md: batch 39 verdict.
- SEO Auditor (public 4fa30a4): Analytics → "All channels" card (engagement and bounce rate per channel; flag for google / cpc sessions with a placeholder campaign).

