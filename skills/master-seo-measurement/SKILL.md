---
name: master-seo-measurement
description: "Measure SEO and diagnose changes end to end: Search Console and GA4 setup and hygiene, key events, attribution, quick wins, low CTR, cannibalisation, rank tracking, decay, traffic-drop and core-update diagnosis, indexing and Core Web Vitals health, AI traffic and the Generative AI report, change logging and impact reads, scheduled checks, competitor monitoring, monthly reports. Use for \"SEO report\", \"why did traffic drop\", \"is SEO working\", \"did this change work\", \"Search Console quick wins\", \"track AI traffic\", \"set up GA4\"."
---

# Master SEO: measurement, diagnosis and change tracking

## 1. What this skill is

The operating procedure Claude follows to prove whether SEO produces business results, find the next best improvement in the site's own data, explain every ranking or traffic change, and judge each change it makes. Sources, in order of authority:
1. **Google's documentation** (Search Central, Search Console Help, Search Status Dashboard), fetched 2026-10-26: `references/google.md`. **Google wins every conflict.**
2. **Google Search Central videos** (Daniel Waisberg, Martin Splitt, John Mueller, Gary Illyes and colleagues): batches 1-7 in M57-M89, batches 8-32 in M90-M111 (`references/techniques-2.md`).
3. **Brian Dean (Backlinko) and Ahrefs videos**: 56 techniques (M01-M56).
4. **claude-seo** (MIT, agricidaniel) and **marketing-skills** (MIT, Corey Haines) gap analyses: M57-M89.
When Google is silent, take the more conservative, evidence-backed position and say so. Every technique with its currency and sources is in `references/techniques.md`.

## 2. Operating procedure

Run the steps in order the first time; afterwards run them on the cadence in Step 12. Each step: diagnose (commands), decide, change, verify, log, measure.

### Step 0. Start every session

1. Check the SEO Auditor (optional local app; skip this step if it isn't running):
   `node <skills>/master-seo/scripts/seo-auditor.mjs projects` then `report <projectId>`.
   If it answers, refresh Search Console data first: `gsc <projectId>`. Detail commands: `decay | align | lost | links | trends | serp | changes <projectId>`; `issues <projectId>` after `audit <projectId> --wait`.
2. If it isn't running, use the free fallbacks: Search Console (Performance, Insights, Page indexing, URL Inspection, Core Web Vitals, Manual actions, Security issues, Links), PageSpeed Insights, Rich Results Test, Google Trends, Search Status Dashboard, Bing Webmaster Tools, Google search operators (spot checks only).
3. Write the **report header** (templates.md) before any number: date ranges, Pacific Time, preliminary days, Data anomalies checked, the impressions caveat if the range overlaps 13 May 2025 - 27 Apr 2026 (claude-seo; confirm on the Data anomalies page), consent-gated GA4, and what is NOT MEASURED. (M57)

### Step 1. Instrument (once; re-check quarterly)

- Search Console: Domain property (DNS) verified plus a second verification method as backup; the business is a verified owner; agencies and tools get read-only or delegated access; former users removed together with their verification tokens; sitemap submitted (M90). If over ~1,000 queries/pages matter, store history via API pulls or bulk export (M62, M107). WordPress: Site Kit can place the tags (M91).
- Link Search Console to GA4 (Search Console queries and landing pages inside GA4) (M105).
- GA4: apply the hygiene checklist in `references/analytics.md` (retention 14 months, internal traffic, test hosts, unwanted referrals, cross-domain, counting, consent, no PII). (M73)
- Key events = real outcomes only: form submitted, phone/email click, booking, sign-up/trial, purchase. Write the tracking plan with object_action names. (M01, M74)
- Validate tracking (DebugView, Realtime, no duplicates, mobile) and repeat after every deploy that touches templates or scripts. (M76)
- AI traffic: check for GA4's native AI assistants channel; add the custom "AI traffic" channel above Referral (regex in templates.md). (M44)
- Optional "How did you hear about us?" with AI options at the conversion moment; store on the lead record. (M07, M78)
- UTM-tag every off-site link you control (Business Profile, email, social, ads); lowercase; register sheet; never tag internal links. (M08, M75)
- Start the change log (Step 11) and a per-URL baseline of key pages for drift checks. (M69)
- Verify: one test conversion shows in DebugView and as a key event next day; a UTM-tagged visit shows the right source/medium.

### Step 2. KPIs and baseline (once; revisit quarterly)

- Primary KPI: leads, customers or revenue from organic per month, counted in one **source of truth** (lead inbox, CRM, booking or order system), never by summing platform claims. Secondary: non-branded clicks, impressions, CTR, AI referrals, Generative AI report impressions. Never report posts published, views or subscribers as success. (M02, M77)
- Tag landing pages by intent bucket (decision vs informational) and business value; record each bucket's conversion rate. (M04, M05)
- Baseline: 16 months by month (seasonality), non-branded share (Branded filter, regex fallback), top-1/top-3 page share of clicks, indexed-page count, CWV status per template. Flag one page carrying > 50% of clicks. (M06, M14, M15, M29, M65, M67)
- Note GA4 undercounting where consent gates tags; use Search Console clicks for volume. (M80)
- Composite scores (the Auditor's health score, AI-visibility %, authority scores) are heuristics, never KPIs. (M72)

### Step 3. Weekly glance (15 minutes)

- Search Console Insights, 28 days: trending-down pages and query groups, branded share, other Google sources. (M60)
- Auditor `trends <id>` (drops by segment) and `changes <id>` (changes due for a read).
- Tracking QA and drift alerts from the loops (Step 12). Movers in the rank tracker. New competitor content triaged covered / needs update / real gap. (M24, M55)
- Search Console emails only for new issue types, not when an existing issue grows: glance at enhancement and Page indexing trends after every release (M98). Odd query spikes get a look (M94).
- Read multi-week trends, not day-to-day wiggles; weekly granularity, ranges in multiples of 7 days (M92).
- Decide: anything Critical (indexing, noindex, 5xx, broken lead event, manual action) is fixed now; everything else waits for the monthly pass. Don't watch dashboards daily. (M03)

### Step 4. Monthly Search Console mining

Run each filter in templates.md (or `report` / `align` in the Auditor), group by landing page, and output a ranked action list:
1. Quick wins: positions ~3-10 with real impressions; fix intent first, then on-page, internal links, links; prioritise by business value, no features stacked above, some clicks already. (M16)
2. Striking distance: 11-20 by impressions with last-modified date; open each SERP first. (M17)
3. Page-2 questions: question regex + position > 10; answer each directly. (M18)
4. Low CTR: position <= 10 and CTR well below your own CTR at that position; exclude other brands and navigation; look at the live SERP (ads, map pack, AI Overview, video) before rewriting; impressions flat and clicks down = title/snippet (Google). Only queries the page truly serves count; ignore low CTR on loose matches; if impressions rose, a CTR fall may not be a loss. Don't rely on FAQ/HowTo rich results to lift CTR (gone). (M19, M20, M94)
   Judge a page by its **page row**, not by its visible query rows: Search Console hides rare queries, so a page with 5,490 impressions showed only a handful of query rows.
5. Query-page alignment: queries a page earns that its title/H1/body never mention (`align`). (M21)
6. Cannibalisation: alternating URLs for one query over 3-6 months; merge, re-target or differentiate. (M22)
7. Decliners: last 3 months YoY, Pages sorted by Clicks Difference. (M28)
8. Visual search: Web: multimodal search type for product/visual pages. (M59)
9. Missing queries and pages: expected queries absent = content gap; hubs or key pages absent from the Pages tab = URL Inspection and internal links (`decay <id>` lists indexable pages with no impressions). (M95)
10. Quadrant: high-CTR/low-position queries = push the ranking; top-position/low-CTR = snippet or SERP layout (Looker Studio bubble chart). (M96)
11. Sections and features: roll clicks/CTR/position up by site section and flag falling ones; measure each rich result type in Search appearance. (M97, M98)
- Remember: average position = your topmost result's average, not a rank (low-confidence when impressions are tiny); a featured snippet is position 1; data is stored against the Google-selected canonical, so canonical flips make page data erratic; query rows omit anonymised queries. (M13, M93)
- Hand the actual page edits to `master-seo-content` / `master-seo-technical`; log each one (Step 11).

### Step 5. Rankings and the full SERP

- Tracker: http+https, location per keyword (city/postcode or map grid for local), desktop and mobile, tags by page type, up to ~5 real competitors, add each new page's keywords. (M23)
- Weekly movers; monthly 11-15 band, SERP features you don't own, feature trends, changed ranking URL, share of voice. (M24)
- Money keywords: record AI Overview presence and sources, ads, map pack. (M26)
- Check from the target location and device before concluding; Google says results depend on time, place, device and history. (M25)
- Free path: Search Console query + country + device filters; manual checks with location set.

### Step 6. Decay and drop diagnosis

1. Decay: per page, 28 days, 3 months and YoY (`decay <id>`); rule out seasonality with 16 months and Google Trends. (M27, M29)
2. First the Search Status Dashboard (incident listed = Google's to fix; still check your site) and the drop's shape (sudden site-wide = technical or manual action; gradual = page-level technical, core update or interest; repeating = seasonal; spike-and-recover = reporting glitch). Leads down in every channel = look offline and at the market. (M99, M92, M100) Auditor: `trends <id>` shows drops by segment.
3. Drop triage in Google's order (templates.md): Data anomalies → chart shape → seasonal? → small vs large position drop → search types separately → sitewide (Page indexing, Crawl stats) vs page group (URL Inspection) → Manual actions and Security issues → update window → branded/device/country and language splits (updates can launch in one market first) → who replaced you → AI Overview signature checked against the Generative AI report → recent migration/template/tracking change. (M32, M31, M64)
4. Core update: confirm the rollout ended on the Status Dashboard; wait a full week; compare that week with the week before the rollout began; small drop = no drastic changes; large sustained drop = whole-site self-assessment against Google's helpful-content questions; no quick-fix removals; deleting content is a last resort. Recovery can take months and can arrive with smaller unannounced core updates. (M63, M30, M70)
   - **Announced isn't started (2026-12-23).** Since late 2026 Google opens the dashboard incident when it announces an update. The December 2026 core update shows a begin date of 24 Nov, but the text says it was released on 2 Dec and finished on 18 Dec. The January 2027 core update was opened on 16 Dec and hadn't been released on 23 Dec. Read the incident's text and compare with the week before the *release*.
   - **Don't cut pages on low views before checking their age.** On one site almost all the "no views" posts were under seven weeks old; six older ones were left. Compare age, impressions and links in, show the owner the list, and offer a rewrite first.
5. Spam update: review the spam policies; recovery takes months; value from spammy links does not return. (M64)
6. New content: judge months 3-6, not the launch spike; seasonal businesses need a full year of data; flag "spike then flatline" after ~90 days. (M33, M34)
- Output: decay list with cause and action (refresh, merge, re-target, leave, wait) and one hypothesis per drop.

### Step 7. Indexing and page-experience health (monthly)

- Page indexing: indexed count rising gradually; investigate drops/spikes; fix "Website"-source reasons; for important pages watch "Crawled/Discovered - currently not indexed" by folder; ignore the indexed ratio. Validate fix only for real problems (typically up to ~2 weeks; a key-pages sitemap filter speeds it up). Sites under ~500 pages may spot-check key URLs with `site:` instead; never use `site:` counts. For fast feedback on a fix, crawl it yourself: `audit <id> --wait`. (M65, M102)
- Crawl Stats and host status: robots.txt, DNS or server errors in the last week = fix now; request drops or rising response time after hosting/robots.txt changes. (M101)
- Spot checks: `site:` + spam words, Images `site:`, brand + private URL patterns; manual action = fix all, then reconsideration request. (M103)
- URL Inspection on key URLs and any page that lost traffic: Google-selected canonical, last crawl, live test, request indexing once (usually ~1 day, up to 1-2 weeks; not guaranteed). (M66)
- Core Web Vitals (field, p75): LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1; trend via CrUX History; no field data = NOT MEASURED, lab labelled lab; Start tracking after fixes (28 days). Don't chase perfect scores for ranking alone. (M67, M68)
- Real-user Web Vitals with rating, debug target and site version per release (M68, M111).
- Drift: compare key URLs with their baseline after each deploy; also probe that 200 responses carry the right content and alert on new 301s/5xx or a missing sitemap; Critical = fix now. (M69, M104)
- Lost pages with traffic or links: `lost <id>` → 301 to the best match (technical change; log it).

### Step 8. AI search measurement (monthly)

- Google surfaces: Generative AI performance report (impressions by page, country, device, date; all sites since 31 Aug 2026). AI Overview and AI Mode clicks are inside Web totals and google/organic in GA4: they cannot be split. (M58)
- Other assistants: AI-channel sessions, key events and conversion rate vs organic; pages with AI referrals vs important pages with none; expect undercounting. (M44)
- Fixed prompt set, repeated runs, vs competitors, climbing the ladder: presence, citation, share of voice, framing, recommendation, cited pages. Platforms you can't access = NOT MEASURED. Paid runs need the owner. (M45, M84)
- Indirect evidence: branded trend, "how did you hear" AI answers. llms.txt is not a Google measure (Google ignores it). Hand optimisation to `master-seo-ai-search`.

### Step 9. Links and mentions (weekly alerts, monthly chart)

- New/lost referring domains; flag sitewide/footer links; free: diff Search Console Links monthly (it includes nofollow and disavowed links, so it is not a list of links passing value). (M46, M93)
- Referring domains vs traffic for you and competitors; links competitors gained that you lack. (M47)
- Brand-mention trend and spikes (Google Alerts, news search with `-site:`); PR measured by placements, links, referral visits, branded lift, AI citations, enquiries. (M48, M83)
- Monthly Knowledge Graph entity check for the brand (optional). (M86)

### Step 10. Competitors (quarterly deep dive, weekly light monitor)

- Real search competitors by shared keywords/share of voice; top pages and folders; branded vs non-branded; keyword, content and link gaps; best-by-links and 404s; paid keywords and ad libraries; channel mix. (M49, M50, M54)
- Forensics on jumps: link spikes by date, page history, shared vs single-site moves; never copy spam found. (M51-M53)
- Third-party traffic and traffic value are low, relative estimates. (M41, M56)
- Free path: `site:` searches, manual SERP reviews, competitor sitemaps/RSS, Meta Ad Library, Google Ads Transparency Center, Keyword Planner. Record observations separately from recommendations, with source URL and date.

### Step 11. Change, log, judge (every change Claude or anyone makes)

1. **Before**: write the hypothesis, the one variable, the baseline (clicks, impressions, CTR, position, key events, field CWV), "how would we know it failed?" and a leading indicator. (M36, M71)
2. **Ship** through the site's normal deploy and verification path (another skill does the edit).
3. **Log the same day**: `node <skills>/master-seo/scripts/seo-auditor.mjs log <projectId> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]` (kind: title | content | links | technical | schema | new-page | redirect | other). Add a Search Console annotation for major changes. Without the Auditor: the change-log table in templates.md. (M88, M61)
4. **Request indexing** for the changed URL once, or rely on the sitemap lastmod for many URLs.
5. **Judge after 2-4 weeks**: `gsc <id>` then `changes <id>`. The Auditor compares the changed pages 14 and 28 days before vs after with the rest of the site over the same days (difference in differences; ±10 points = ahead / behind / in line; impressions used when the pages had < 10 clicks; nothing shown until 7 days of after-data). Without the Auditor: Search Console Compare for the page vs the site total, same windows.
6. **Decide**: ahead → repeat on 2-3 similar pages before calling it a pattern; in line → leave it, re-read content changes at 2-3 months; behind → check for confounders (update window, seasonality, SERP change), then consider a revert test. A single result never proves cause. (M37, M38)
7. Weigh conversions, not only rankings.

### Step 12. Attribute, report, schedule

- Attribution readout (analytics.md section 5): source of truth, per-source table not summed, model note, blind spots (Direct, branded, AI Overviews), confidence, gap. Accept imperfect attribution for brand activity; add qualitative data (surveys, user tests, chat logs). (M10, M11, M77)
- Search Console vs GA4: Search Console is the source of truth for Google organic; report that trends move together, never that totals match; large gaps go through analytics.md section 9. A Looker Studio dashboard from Google's template serves teams. (M105, M106)
- Monthly one-page report (templates.md), every figure sourced, recommendations with failure check and leading indicator, what was and wasn't done and why, gaps marked NOT MEASURED. Define the question before the report; no cherry-picking. (M71, M110)
- Numbers say what, people say why: a few short user interviews, an on-page feedback widget, distributions not averages. (M109)
- Marketing terms (owner reel, 2026-11-04): read every channel, not only organic, before judging a page or a campaign. The SEO Auditor's Analytics screen shows "All channels" with engagement and bounce rate and flags Google Ads clicks with no campaign name. Definitions and which ones a small business can measure: `references/marketing-terms.md`. Paid-only terms (CPC, view-through conversions, Brand Lift, MMM, incrementality tests) are NOT MEASURED until the owner links Google Ads to GA4 and shares spend.
- Cadence: weekly glance (Step 3); monthly Steps 4-9 and the report; quarterly competitor deep dive (Step 10), KPI and instrumentation review (Steps 1-2).
- Scheduled checks follow `references/loops.md`: threshold, self-check, durable state, bail-out, one output, kill switch; autonomous vs gated actions. (M81)

## 3. By site type

**Local service business**
- KPIs: calls, form leads, bookings; phone-link and form key events; UTM on the Business Profile website link. Self-reported source matters most when calls dominate. (M07, M78)
- Rank tracking by suburb/postcode or map grid; check from the service area. Map pack and ads suppress organic CTR; traffic value is inflated for "near me". (M23, M25, M19, M56)
- Branded impressions as a reputation signal; small sites often lack CrUX field data (report NOT MEASURED, use lab). Under ~500 pages, `site:` spot checks of key URLs can replace the Page indexing report; a home-page title change usually shows within 1-2 weeks (Google video: John Mueller, 2025). Map-pack measurement goes to `master-seo-local`. (M102)

**SaaS / software**
- KPIs: trials, sign-ups, demos, and AI-referral conversion rate vs organic. Stitch conversions that finish in the app or a hosted checkout (M79). Bucket pages: definition vs decision ("best X", "X vs Y", "X alternative"). (M02, M04, M44)
- Long cycles: first-touch next to last-touch. Study competitors' top folders (glossaries, free tools, templates). (M50, M77)

**Content / blog**
- Sustained organic traffic and conversions per post; keystone share; zero-click posts. (M05, M33)
- Decay, YoY decliners, update overlaps, Generative AI report on informational pages; measure by country. (M27-M31, M58)

**E-commerce**
- Revenue and transactions from organic landing pages, plus average order value, conversion rate and time to purchase; branded vs non-branded; seasonality before reacting; Web: multimodal for product imagery; Merchant listings report (validation, impressions, clicks); section rollups joined with stock and margin. (M14, M29, M59, M97, M98, M108)
- Ads headline tests for low-CTR category/product pages (spend = owner approval); watch Shopping ads and features above you. (M20, M26)

**Affiliate / publisher**
- Revenue per page, not traffic; ad networks or ads vs affiliate compared over equal periods; affiliate CTR = link clicks / page views of pages with the links; concentration risk; Discover (above an impression threshold) and Google News reports (news.google.com and the app, not the News tab) and the Discover Generative AI report where eligible. (M42, M06, M58, M108)
- Link AdSense/Ad Manager with Analytics to see which topics and templates earn; investigate spikes from a single referrer or country (possible invalid traffic). (Google video: Daniel Waisberg, Aurora, Mariya Moeva, 2021; Google publisher policy team, 2020)
- Monitor competitors' best/review/vs pages and republishing cadence. (M50, M53)

## 4. Checklists

**Setup**
- [ ] Search Console Domain property verified with a backup method; the business is a verified owner; agencies read-only; old users and tokens removed; sitemap submitted; linked to GA4
- [ ] GA4 hygiene done (retention, internal traffic, referrals, cross-domain, counting, consent)
- [ ] Key events: form, phone click, booking/sign-up/purchase; tracking plan written; validated
- [ ] AI channel (native checked + custom above Referral); "how did you hear" live
- [ ] UTM register; Business Profile link tagged
- [ ] Change log started (Auditor `log` or sheet); per-URL baseline captured; 16-month baseline recorded

**Monthly**
- [ ] Report header with caveats
- [ ] Quick wins, striking distance, page-2 questions, low CTR (SERP checked), alignment, cannibalisation, decliners
- [ ] Page indexing trend (crawled/discovered-not-indexed on key pages), key URLs inspected, Crawl Stats host status, CWV field trend, manual actions/security clear, Search Status Dashboard checked for incidents
- [ ] Generative AI report + AI channel + prompt-set ladder (or NOT MEASURED)
- [ ] Links/mentions vs competitors
- [ ] Change log: every change due read at 14/28 days
- [ ] Report with sourced figures, failure checks and leading indicators

**Before claiming a change worked**
- [ ] Logged with date, one variable, baseline
- [ ] 14/28-day read vs the rest of the site (`changes <id>`)
- [ ] Seasonality, update windows, data anomalies ruled out
- [ ] Device and location checked
- [ ] Repeated on other pages, or revert test
- [ ] Conversions checked, not only rankings

## 5. Avoid / outdated (with dates)

- **Fixed CTR curves; CTR, dwell time or time on page as confirmed ranking factors**: unconfirmed by Google; benchmark your own CTR by position and SERP type.
- **"Compare last 12 months vs previous 12" in the Search Console UI**: history is ~16 months; use 3-month YoY or stored history (corrected 2026-10-26).
- **Reading impressions/CTR/position trends across 13 May 2025 - 27 Apr 2026 at face value**: reported logging issue (claude-seo); lean on clicks.
- **Splitting AI Overview / AI Mode clicks from totals**: they're inside Web totals (AI Mode since June 2025); use the Generative AI report (June 2026).
- **"Helpful Content Update" as its own system**: part of core ranking since March 2024.
- **FID**: replaced by INP, March 2024.
- **Page Experience report, Mobile Usability report, Mobile-Friendly Test, robots.txt Tester**: retired 2023 (Dec 2023 / Nov 2023).
- **CrUX Dashboard**: shut down Nov 2025; use CrUX Vis / CrUX History API.
- **"Add FAQ/HowTo schema to lift CTR"**: FAQ rich result gone 7 May 2026; HowTo gone 2023.
- **llms.txt or AI files as a Google visibility metric**: Google Search ignores them (June 2026).
- **Composite scores or third-party "internal Google metrics" as KPIs**: no tool has Google's ranking data (Google, 5 Jun 2026).
- **Universal Analytics goals and UA bounce rate; GA4 "conversions"; rule-based attribution models; an IP-anonymisation step**: UA retired 2023; key events since 2024; rule-based models retired 2023; GA4 stores no IPs.
- **Indexing API or Custom Search JSON API for normal pages / rank checks**: Indexing API is JobPosting/BroadcastEvent only; Custom Search closed to new customers.
- **`site:` counts as index counts; indexed ratio as a KPI; "position 0"; scroll depth or time on page as universal success metrics; GA data as a ranking factor; old names (Index Coverage, Speed report, Data Studio)**: added 2026-10-27 from Google videos, see techniques.md section L.
- **Single uncontrolled tests, crediting every move to your edit, daily dashboard watching, vanity metrics, launch-spike judging, third-party traffic as fact, copying spam found in forensics, trusting vendor case studies, one-off AI checks as "visibility", archive.org as your only history, old Ahrefs UI names**: see techniques.md section L.

## 6. Automation and hand-offs

- **SEO Auditor** (first choice when running): `report`, `gsc`, `decay`, `align`, `lost`, `links`, `trends`, `serp`, `changes`, `log`, `issues`, `audit --wait`. It never starts paid runs. When a check had to be done by hand (e.g. Generative AI report export, CrUX History trend, GA4 hygiene audit, drift diff, verification-token and user audit, URL Inspection batches, Search Console vs GA4 per landing page, section rollups), note it as a feature for the tool (coverage table: techniques-2.md section T).
- **Google APIs** for scripted reports: credential tiers, quotas and caveats in `references/google-apis.md`. Paid data (DataForSEO etc.) goes through a spend guard with a cap and a log (M87).
- **Scheduled checks**: `references/loops.md`; authoring help from `marketing-skills:marketing-loops`.
- Optional helpers (never required): `marketing-skills:analytics` (tracking plans, GA4/GTM), `marketing-skills:attribution` (models, reconciliation, incrementality), `marketing-skills:ab-testing` (on-page conversion tests), `marketing-skills:cro` (form and page conversion), `marketing-skills:revops` (lead stages), `marketing-skills:competitor-profiling` (dossiers); `claude-seo:seo-google` (GSC/GA4/CrUX scripts), `claude-seo:seo-drift` (baselines and diffs), `claude-seo:seo-maps` (geo-grid), `claude-seo:seo-dataforseo` (paid data, within budget).
- Other master-seo skills do the fixes this skill finds: content (`master-seo-content`), indexing/speed (`master-seo-technical`), links (`master-seo-links`), map pack (`master-seo-local`), AI search (`master-seo-ai-search`).

## 7. Ask the owner (never decide alone)

Spending money (paid APIs beyond the cap, ads for CTR tests, BigQuery, tools); new accounts or giving a service account access to properties; outreach; deleting or noindexing pages; changing business facts; changing tracking that affects legal consent; sharing reports or data outside the team; acting on a suspected manual action or core-update hit beyond diagnosis.

## 8. Honesty rules

- Never fabricate data, rankings, traffic, conversions, reviews, testimonials, credentials, prices, backlinks or AI-search results. Missing data = NOT MEASURED.
- Label video figures as attributed claims ("Ahrefs reports...", "Brian Dean says..."); presenters promote their own tools (Ahrefs; Backlinko/Exploding Topics). claude-seo and marketing-skills figures not found in Google's docs are labelled as theirs (claims.md).
- State estimates as estimates (third-party traffic, traffic value, AI-channel counts, consent-gated GA4, lab vs field) with their known bias.
- Correlation is not cause: "ahead of the rest of the site" supports a change; it doesn't prove it.
- Read Google statements literally and in context; check third-party data provenance; never cherry-pick data for a hypothesis (M110).
- No promises of rankings, traffic or AI citations; give the expected direction and how it will be measured.

## 9. References

- `references/techniques.md`: techniques M01-M89 with steps, best for, currency and sources; section L = Avoid / outdated.
- `references/techniques-2.md`: M90-M111 from Google Search Central videos batches 8-32 (access hygiene, reading Search Console, incidents, Crawl Stats, Search Console + GA4 + Looker Studio + BigQuery, goals and research, real-user Web Vitals) and the SEO Auditor coverage table.
- `references/google.md`: what Google's documentation says on this topic, with URLs and last-updated dates.
- `references/claims.md`: attributed figures, Google's own figures, and third-party claims to verify.
- `references/templates.md`: GSC filters, report header, AI channel regex, change-log table, dated Google update list, drop triage, monthly report.
- `references/analytics.md`: GA4 hygiene, tracking plan, validation, consent, attribution readout, UTM register.
- `references/google-apis.md`: credentials, quotas and caveats for Search Console, GA4, PSI/CrUX and other Google APIs.
- `references/loops.md`: rules and catalogue for scheduled checks.
- `references/marketing-terms.md`: CTR, CPC, CAC, attribution, MMM, Brand Lift, share of voice, view-through conversions, incrementality and bounce rate, with Google's definitions, where each is measured and when it applies.
- `references/changelog.md`: what changed in the 2026-10-26 upgrade and the 2026-10-27 second pass.
