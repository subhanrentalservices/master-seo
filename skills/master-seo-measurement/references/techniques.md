# Measurement techniques (545 Brian Dean + Ahrefs videos, distilled 2026-10; currency-audited against Google's documentation 2026-10-26)

Every distinct technique, de-duplicated and grouped. Each has a Steps line and one line with Best for · Currency · Sources. M01-M56 come from the Brian Dean and Ahrefs videos (source = YouTube video ids); M57-M89 were added in the 2026-10-26 upgrade from Google's documentation (google.md), Google Search Central videos, claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines). Where a video disagreed with Google, the entry was rewritten to match Google and the old advice moved to section L. Ahrefs tools (Site Explorer, Rank Tracker, Page Inspect, Content Explorer, Brand Radar, Keywords Explorer, AWT, Web Analytics) are the Ahrefs presenters' own products; the methods are tool-agnostic unless noted.

Contents: A. Setup and KPIs · B. Attribution · C. Search Console analysis · D. Rank tracking · E. Change detection and diagnosis · F. Experiments and data hygiene · G. AI traffic and AI visibility · H. Links and mentions monitoring · I. Competitor research · J. Search Console and Google data (new) · K. Analytics, attribution and automation (new) · L. Avoid / outdated

Continued in `techniques-2.md`: M90-M111 from the second pass over Google Search Central video notes (batches 8-32, 2026-10-27): access hygiene, reading Search Console correctly, incidents and Crawl Stats, the Search Console + GA4 + Looker Studio + BigQuery stack, goals and research discipline, real-user Web Vitals.

---

## A. Setup and KPIs

**M01 Free measurement stack plus conversion tracking**
- Steps: install Google Search Console (GSC) and Google Analytics 4 (GA4); on WordPress add an SEO plugin; optionally Ahrefs Webmaster Tools (free site audit plus own-site backlinks/keywords). In GA4 mark calls, forms, sign-ups, trials and purchases as key events (formerly "goals"). Report organic sessions and key events per landing page.
- Best for: all sites; small sites without paid tools. · Currency: corrected 2026-10-26. Universal Analytics retired 2023; "goals" and GA4 "conversions" are now **key events** (renamed 2024; "conversions" is the Google Ads term); GA4 still reports bounce rate, defined as the inverse of engagement rate (not UA's definition), so prefer engagement rate and key events. Also set GA4 hygiene (M73) on day one, especially data retention. · Sources: SEQBi9LtZjQ, 9Cu4EgGHKEw, b5-GZwJgdrY, E0_SRjju6iM, 4u_Z-9Ah2Wc, bG-AL2Hd6Cc, IIU3GJi3kW4, RFlpwKQ0bEs, 9fglNtHmc8I, V2Kdl9Kuhio, iZwr2mAmIxE.

**M02 Judge SEO by business outcomes, not traffic**
- Steps: make leads/sales/customers per month (calls, forms, trials, sign-ups) the primary KPI; treat articles published, visitors, views, posts per week and subscribers as secondary. Join conversion events (lead, call click) with organic sessions per post; flag posts with traffic but no conversions, or with no CTA/service link.
- Best for: all commercial sites; business blogs of every type. · Currency: current. · Sources: SEQBi9LtZjQ, E0_SRjju6iM, 4u_Z-9Ah2Wc, jx8NUpy5R6s, chhuYT6jVPQ, y5kQXogrLN0, 3jdlguFTly0, UG4qqscHpfI.

**M03 Review on a schedule, and give changes time**
- Steps: check metrics on a fixed cadence (weekly scan, monthly report) rather than daily refreshing; do not panic over small dips or chase every update; give an SEO change 2-3 months before changing course (examples in claims.md run to 6-10 months).
- Best for: all teams. · Currency: current. · Sources: SEQBi9LtZjQ, jx8NUpy5R6s, chhuYT6jVPQ, eedeyfy_B-Q, dJr_4bcALIM.

**M04 Conversions by content bucket / intent / funnel stage**
- Steps: tag landing pages by bucket: high-intent/decision (e.g. "best [service] in [city]") vs broad/definition (e.g. "[topic] ideas"); report conversions and conversion rate per bucket and per landing page; shift effort to the bucket nearest the paid offer. Frame growth as protect current traffic plus add new opportunities.
- Best for: service, SaaS, lead-gen and all commercial sites. · Currency: current. · Sources: gwV2tCdKSjk, 4u_Z-9Ah2Wc, UG4qqscHpfI, 3jdlguFTly0.

**M05 Keystone-page share of clicks**
- Steps: report each page's share of organic clicks to find the few keystone pages and the posts that get none; join GSC clicks per page with a business-value tag (high/medium/low) to see what share of clicks lands on low-value pages; check whether top-traffic pages convert.
- Best for: content sites, business blogs. · Currency: current. · Sources: OcGODHvx_pA, xhM7xf8XscU.

**M06 Traffic concentration risk**
- Steps: compute share of clicks from the top 1 and top 3 pages (GSC Pages or a Top pages report); warn when one page carries most traffic (e.g. > 50%); if a page type works, build more of that type to spread risk.
- Best for: all sites; especially tool and small sites. · Currency: current. · Sources: p6KTT217iI8, DQdpW8AkSkU, qYE0AyBoCuY, uMVuAejdIWs.

## B. Attribution

**M07 Ask customers how they found you (with AI options)**
- Steps: add a "How did you hear about us?" field to the form, checkout, sign-up or a post-purchase survey with options including Google search, Google Maps, ChatGPT, Perplexity, other AI assistant, Google AI Overviews, YouTube, word of mouth; also ask why they chose you. Use it to catch indirect channels and as a fallback when conversion tracking is missing. Sort activities into working (measured by customers), not working (drop after a fair test) and to try.
- Best for: all businesses; especially local and service businesses. · Currency: current. · Sources: b5-GZwJgdrY, 5Z7Sz1Km7TY, 9TpyYFcAhmk, Y_QrXGeNfQU, eedeyfy_B-Q, N8MvgpFf_-k.

**M08 UTM-tag every campaign**
- Steps: tag paid, social, email and Google Business Profile links with utm_source, utm_medium (e.g. cpc, social, organic-gbp) and utm_campaign using a campaign URL builder; compare platforms in GA4 by key events; keep what converts, cut the rest.
- Best for: all businesses running campaigns. · Currency: current. · Sources: 9fglNtHmc8I, V2Kdl9Kuhio, iZwr2mAmIxE.

**M09 Unique codes for ad/offline responses**
- Steps: give each ad variant (print, radio, video, offline) its own code, number or URL so responses can be attributed; measure the real-world action, not view-through rate.
- Best for: businesses running ads or offline campaigns. · Currency: current. · Sources: 3d1osGr0hkc.

**M10 Accept imperfect attribution**
- Steps: for brand activity (sponsorships, conferences, PR) accept that UTM landing pages cannot prove causation; use common sense rather than bad data; record earned referring domains and branded search lift as campaign outcomes.
- Best for: brand campaigns. · Currency: current. · Sources: UXL3K1eD75E.

**M11 Validate UX with qualitative data**
- Steps: user testing, heatmaps, a like/dislike rating at the end of each post, live-chat feedback, customer interviews (how they found you, why they chose you).
- Best for: all sites. · Currency: current. · Sources: N8MvgpFf_-k.

## C. Search Console analysis

**M12 GSC as a free rank tracker, link report and index report**
- Steps: Performance for queries, pages, average position and CTR; Links for a rough link report (top linking sites, anchors); Page indexing for coverage; the Branded/Non-branded filter or Insights' Branded traffic card for brand demand; Search Console Insights for a weekly glance (M60).
- Best for: all sites, especially without paid tools. · Currency: current; extended with Insights and the branded filter (Google video, Dec 2025). · Sources: u3Q-_A5lT7c, 9Cu4EgGHKEw, p6KTT217iI8.

**M13 Know GSC's quirks**
- Steps: average position is the average position of your **topmost** result (Google docs), not a rank; use a rank tracker for exact positions and history. The UI and Sheets export cap at 1,000 rows; the API returns up to 25,000 rows per request (paginate; Google's 2023 training video cites up to 50,000 rows via API/Looker Studio); bulk export to BigQuery has no row limit. Query-level rows omit anonymised queries, so take totals from a request without query/page dimensions (claude-seo). Chart and table totals can differ (property vs page aggregation). Newest data is preliminary; dates are Pacific Time; ~16 months of history only. GSC has no search volumes or competitor data. The Ahrefs claim that rank-tracker bots inflate impressions is not stated by Google: treat as unverified.
- Best for: everyone using GSC. · Currency: corrected 2026-10-26 to Google's definitions (google.md section 1). · Sources: 73lj6m6Xulc, iZwr2mAmIxE, FXVEb_eklhk, ipTk-qGrNlc.

**M14 Branded vs non-branded split**
- Steps: use Search Console's **Branded / Non-branded** query filter where the property shows it (covers brand, domain, brand products and misspellings; Google video Dec 2025; claude-seo says it is AI-classified and rolled out Nov 2025 to ~Mar 2026); otherwise filter Query with a custom regex that doesn't match the brand and misspellings. Report the non-branded share over time. Do this before crediting any site's SEO (yours, a competitor's, one you might buy).
- Best for: all sites. · Currency: corrected 2026-10-26 (native filter first, regex fallback). · Sources: VR9CUVXy_Eo, WTi8b01YJXE.

**M15 Brand search demand as a health metric**
- Steps: track branded-query impressions in GSC (or brand search volume trends in a keyword tool / Google Trends) month over month as a sign of reputation and offline growth; flag declines. Also a downstream signal of AI Overview/AI-assistant exposure (see M45).
- Best for: all; especially local and community brands. · Currency: current. · Sources: KGmiXYkXk9I, u4v56IRAxOU, p6KTT217iI8.

**M16 Near-miss keywords at positions 3-10**
- Steps: Performance > Search results; show CTR and Average position; filter position < ~8-10 (or 3-10; quick wins at ~3-5); sort by position descending or CTR ascending; ignore tiny impressions; click a query > Pages to find the URL. Improve: fix intent first, then on-page, internal links, links. Prioritise by business value, absence of SERP features stacked above you (snippet, PAA, video carousel), and keywords already sending some traffic; compare the top-2 result's traffic to estimate upside.
- Best for: all sites; the best starting point for small sites ranking on pages 1-2. · Currency: current. · Sources: FXVEb_eklhk, Rm1MbJneLSI, FUYAe5ROeP0, ZWiNz-7gZ24.

**M17 Striking distance (page-one push) list**
- Steps: in GSC (or a tool's Organic keywords) filter queries with average position 11-20 (variants: 11-15, 8-20, 11-30) and meaningful impressions; rank by impressions; group by landing page and include the page's last-modified date; open each SERP to plan the push; act with internal links, content depth, title rewrites and links. Also list 2-10 as internal-link targets, and check how many clicks you already get from beyond page 1 for research queries.
- Best for: all sites; especially sites whose rankings sit just off page one. · Currency: current. · Sources: B9x3IkU8eaw, hIE9ckHT2NE, 5OUD5pXsOC4, kpz9-QZRYn8, ipTk-qGrNlc, 73lj6m6Xulc, ZWiNz-7gZ24, mz0NGqjkx7Y, 8wjvguG27tg, aUR1e8vO55A, vdFm0J-tizI.

**M18 Page-2 question queries via GSC regex**
- Steps: Performance > Query > Custom (regex): `^(how|what|who|when|where|why|do|can|is)\b` (an AI assistant can write variants); add Position > 10; sort ascending; group by landing page. Result: question keywords on page 2 to push to page 1 (answer them directly on the page, add a section, or create a dedicated page).
- Best for: all sites. · Currency: current. · Sources: 59hsPSrYvmk.

**M19 Low-CTR finder for title/snippet rewrites**
- Steps: Performance > Search results; tick Average CTR and Average position; filter position <= 10 (or < 5 / < 3; <= 20 on weak sites); sort impressions descending or CTR ascending; show 100+ rows. Keep queries that are relevant (not other brands, not broad navigational) with decent impressions and CTR well below a position-based CTR curve. Also flag missing, duplicate or truncated titles/descriptions. Confirm the page meets intent (look at the top 10) and check the volume/click trend; rewrite the title/description around the page's real primary keyword; re-measure clicks, CTR and position. For top-3 queries with low CTR inspect the SERP: if a snippet, video, PAA or ads push results down, target that feature or make a video; if ads/commercial intent mean clicks won't come, deprioritise or consider ads. Locally the map pack and ads are what suppress CTR. Re-check new pages after a few months.
- Best for: pages ranking 1-10; all sites. · Currency: corrected 2026-10-26. Google's own reading: impressions flat but clicks down = title/snippet problem or a more appealing rich result from others (debugging-search-traffic-drops). CTR as a ranking factor is unconfirmed; published CTR curves are old and AI Overviews have shifted them, so compare against your own site's CTR by position. "Add structured data to lift CTR" no longer applies to FAQ (rich result gone 7 May 2026) or HowTo (gone 2023). If the date range overlaps 13 May 2025 - 27 Apr 2026, CTR may be distorted by an impressions logging issue (claude-seo; check the Data anomalies page). · Sources: L_6zAGJ-JO4, aZCIbskIFkk, 73lj6m6Xulc, FXVEb_eklhk, jqEoZsIOrYw, i3nLJfZ8ZU4, iZwr2mAmIxE, Rm1MbJneLSI, V2Kdl9Kuhio, ZWiNz-7gZ24, mz0NGqjkx7Y, vdFm0J-tizI.

**M20 CTR testing with Google Ads headlines**
- Steps: for pages with weak organic CTR in the top 5, run search ads on those queries with different headlines/descriptions; move the winning wording into the title tag and meta description.
- Best for: sites with an ads budget. · Currency: current (ad settings changed since the video). · Sources: iZwr2mAmIxE.

**M21 "Accidental" keywords / ranks-for-but-doesn't-cover / intent mismatch**
- Steps: per URL pull GSC queries with impressions; flag queries whose main terms appear nowhere in the title, headings or body: add them to the page or create a dedicated page. Compare the page's title/H1 phrase with its highest-impression query and flag mismatches (no shared terms can signal intent mismatch). Landing pages whose GA4 engagement time is far below the site median are review candidates (diagnostic only). YouTube equivalent: YouTube Analytics > Traffic source: YouTube search.
- Best for: all sites. · Currency: current (engagement is a diagnostic, not a ranking factor). · Sources: b0fJuFdl6nM, lyiikzjg9a0, IqiVfHWgLEE, 3o9ekkEBF0A, 9LF3NGKJsD8, PPzSteaow00, Ml4mQJjgX6g.

**M22 Cannibalisation detection**
- Steps: free: GSC > Performance > a query > Pages tab over 3-6 months; several URLs alternating for one query = cannibalisation. Paid: a keyword's position-history view listing every URL of your site that ranked. Also group target keywords by parent topic / shared top-ranking URL and flag two pages targeting the same one; a rank tracker showing a changed ranking URL flags it too. Fix by merging, re-targeting or differentiating.
- Best for: all sites. · Currency: current. · Sources: dJr_4bcALIM, 3zLBu_NfOaQ, EBgguPTAPkc, x5IJ0APR0EQ, 8wjvguG27tg.

## D. Rank tracking

**M23 Rank tracker setup**
- Steps: protocol "http + https" so all rankings count; add keywords by typing, paste or CSV; add suggested keywords you already rank for; add each new page's keyword after publishing; set a location per keyword (country, city or postcode; track one term in several places to compare); tag keywords by page type, writer, category, campaign or group; track desktop and mobile; keep SERP-feature history; add up to ~5 competitors picked from sites ranking top 10 for the same keywords; annotate change dates (e.g. "internal links added"). Allow weeks, not days.
- Best for: all; local businesses need city/suburb location or a grid tracker for the map pack. · Currency: current concept; Ahrefs UI dated (Positions Tracker renamed Rank Tracker). · Sources: x5hH_lt8Guw, kpz9-QZRYn8, dHW-izBq2-I, _TcURPdmTn8, xDxNZPBTaVg, Rm1MbJneLSI, _oU8lclN114, 9fglNtHmc8I, R-XxAk8-OXY, 73lj6m6Xulc, 8wjvguG27tg, Q44G4-kSaIc.

**M24 Rank tracker analysis routine**
- Steps: weekly one-minute gains/losses scan plus weekly/monthly email report. Custom position filter 11-15 for near-page-one pages (check post age, then refresh or build links). SERP features where "you don't rank" plus featured snippets = targets. Year-long date range for trends (flags mark keyword additions/removals that move totals). SERP-features graph: growing snippets/PAA/video share = make that format; rising ads = competitors bidding on your terms. Positions-band graph over time. Per keyword: desktop vs mobile history, top-10/100 view, which URL ranks. Pages tab counts traffic from tracked keywords only, so add more relevant terms. Competitors' share-of-voice/"market share" view reveals unlisted competitors.
- Best for: all. · Currency: current method (Ahrefs UI redesigned). · Sources: 8wjvguG27tg, x5hH_lt8Guw, kpz9-QZRYn8.

**M25 Check results by device and location before concluding**
- Steps: rankings differ between mobile and desktop and between cities/countries, and Google says results depend on the time, place, device and recent history of the searcher (Performance report help); check from the target location with a location-set tracker or VPN before drawing conclusions; in GSC filter by country and device.
- Best for: all; especially local. · Currency: current; confirmed by Google's Performance report help. · Sources: zlNIHl92b3k, KGm17ERgqTw, Rm1MbJneLSI, Q44G4-kSaIc.

**M26 Track the full SERP for money keywords**
- Steps: for each commercial keyword record rank plus whether the brand appears in the AI Overview text and its sources, ads, map pack and other features above the organic results.
- Best for: commercial keywords. · Currency: current. · Sources: _0cQ8eCcWe0, lt1bA0NU5wY.

## E. Change detection and diagnosis

**M27 Content-decay detection and alerts**
- Steps: per page compare clicks and position over the last 28 days, 3 months and year-on-year; list lost keywords and who now outranks you; watch the top 10-15 pages weekly (or the top 1,000 automated, daily); send email/Slack alerts on drops and daily "demotion"/SERP-change alerts; track all target keywords and refresh when they drop. Free decay lists exist (Animalz Revive was cited).
- Best for: any site with valuable pages. · Currency: current. · Sources: u3Q-_A5lT7c, Sk8MAbD39Qw, Xq9qD7Xl5Ps, gwV2tCdKSjk, 5OccF4g0UKI, bkI3zrNesBs.

**M28 Year-over-year page decliners in GSC**
- Steps: Performance > Date > Compare > **last 3 months year over year** (or last 3 months vs previous period) > Pages tab > sort by Clicks Difference; the biggest losers are refresh candidates. Search Console keeps only ~16 months, so a "last 12 vs previous 12 months" comparison needs your own stored history (API pulls or bulk export, M62).
- Best for: sites with 1+ year of history. · Currency: corrected 2026-10-26 (the 12-vs-12 UI comparison in the video exceeds the 16-month retention; Google's drop guide uses 3-month comparisons). · Sources: Ghtc28vjrys.

**M29 Separate seasonality from real decline**
- Steps: set Performance to the last 16 months and compare clicks year-over-year by month before reacting to a dip; check the top queries one at a time in Google Trends to see whether demand fell across the web (Google docs: debugging-search-traffic-drops); use historic traffic to find seasonal peaks and schedule updates a few weeks before them.
- Best for: all; essential for seasonal businesses. · Currency: current; Google Trends step added from Google's drop guide. · Sources: B_z_SqaX0Ug, Sk8MAbD39Qw.

**M30 Overlay traffic with Google update dates**
- Steps: plot daily clicks (GSC) against the confirmed update windows on the Search Status Dashboard (dated table in templates.md); flag sitewide drops over a set percentage that start inside a rollout window. Then follow Google's core-update protocol (M63): wait until the rollout ends plus a full week, compare that week with the week before the rollout began. A drop with no matching named update can still be one of Google's smaller unannounced core updates (Google changelog 9 Dec 2025), or a reviews-system change (unannounced since Nov 2023).
- Best for: all; especially content sites. · Currency: corrected 2026-10-26. The September 2023 "helpful content update" was the last of its kind: that system became part of core ranking in March 2024. · Sources: ILMikbOdvjo, FozpcXclAtU.

**M31 AI Overview click-loss signature**
- Steps: impressions up + average position up (better) + clicks down on a query set is a **hypothesis** that AI Overviews or other features absorb clicks. Confirm with (1) the Generative AI performance report (M58): are those pages getting AI-feature impressions? (2) the live SERP from the target location and device. AI Overview and AI Mode appearances are already inside the Web totals (Google docs), so the signature cannot be split from totals alone.
- Best for: content sites; informational queries. · Currency: corrected 2026-10-26. Only trust the signature for periods wholly after 27 Apr 2026, because impressions/position were reportedly mis-logged 13 May 2025 - 27 Apr 2026 (claude-seo; not in Google's fetched docs; check the Data anomalies page). · Sources: J0lLvVYahNY.

**M32 Traffic-drop diagnosis routine**
- Steps (Google's cause list first, then the video steps): (0) Data anomalies page and your own annotations: is it a reporting artefact? (1) shape of the chart: impressions and clicks both down vs impressions flat and clicks down (snippet/rich-result issue); (2) small drop (e.g. 2 to 4) vs large drop (e.g. 4 to 29 across many terms): small = don't make radical changes; (3) search types separately (Web text/multimodal, Image, Video, News); (4) Pages sorted by Clicks Difference: sitewide = Page indexing and Crawl stats reports; group of pages = URL Inspection on a few; (5) Security issues and Manual actions reports; (6) list the main keywords lost and who replaced you, what the winners do differently; (7) branded vs non-branded, mobile vs desktop, country; (8) update overlap (M30, M63); (9) Google Trends: niche-wide demand change or only you; compare peer sites; (10) recent site move or template change. Then one hypothesis, one change, logged, wait a few weeks; do not spend heavily on guesses.
- Best for: all. · Currency: corrected 2026-10-26 to Google's debugging-search-traffic-drops guide (google.md section 3). · Sources: srAAwZiMsrQ, FozpcXclAtU.

**M33 Judge content by sustained search traffic, not the launch spike**
- Steps: a launch spike is mostly existing followers, community shares and word of mouth; compare first-week sessions with months 3-6; flag posts with no sustained organic traffic after ~90 days ("spike then flatline") as re-target/merge/refresh candidates; check which posts' monthly traffic slopes up.
- Best for: all blogs. · Currency: current. · Sources: 8ljluLebq7c, SWW5KD-lV08, 4qPaHyOQA9c.

**M34 Monthly traffic and ranking trend review**
- Steps: GA4 organic landing pages for the past month and 12 months; the site's organic-keywords trend; history of recently updated pages; after a new page has run a few months, check GSC for low CTR at good positions and rework. Time-on-page vs the site average can flag weak pages (not a confirmed ranking factor).
- Best for: all. · Currency: current (GA4 replaced Universal Analytics). · Sources: vdFm0J-tizI, mz0NGqjkx7Y.

**M35 Recurring keyword health checklist**
- Steps: export organic keywords; filter low difficulty (KD < 20) for easy targets; cross-reference content gaps; flag pages losing traffic month on month; group keywords by search intent; check which keywords show AI Overviews (informational queries absorbed by AI).
- Best for: all. · Currency: current (implied by an Ahrefs comedy sketch, so low-weight). · Sources: F9tYTSaeBKU.

## F. Experiments and data hygiene

**M36 Experiment discipline and change log**
- Steps: keep a structured change log (date live, URLs, kind, one-line summary, hypothesis, baseline) outside the analytics tools (the SEO Auditor `log` command, M88, or a sheet), and mirror major changes as Search Console custom annotations (M61); do not assume a ranking change came from your edit (Google ships thousands of changes a year and continual smaller core updates); look for large, sustained changes right after the change date; repeat the same change on several pages (ideally several sites) before believing it; keep unchanged pages as a control (the rest of the site); run single-variable tests instead of trusting forum advice; watch which tactics survive updates. Controlled recipe: pick a page with stable rankings; record baseline clicks, impressions, CTR, position and field Core Web Vitals (LCP, INP, CLS; lab only if no field data, labelled lab); change one thing; request indexing in URL Inspection (usually indexed in about a day, can take a week or two; Google docs); read at 14 and 28 days; content changes need 2-3 months. Blind-test AI vs human content with a reviewer.
- Best for: all sites. · Currency: corrected 2026-10-26. The video premise "GA4 has no annotations" is dated: Search Console added custom chart annotations in late 2025 (Google video), and GA4 has had annotations since 2025 (not in the fetched Google docs; verify in the property). A separate structured log is still needed because neither can be created or queried through the Search Console API. · Sources: HMwYlxpgRAY, Cnj7oQwVDXo, zpV0_jdo0og, 3iNJeArrUu4, Rm1MbJneLSI, 9fglNtHmc8I, dHW-izBq2-I.

**M37 Revert test for causation**
- Steps: after a change that seemed to work, retrieve the old version (a page-history tool; archive.org may lack it; keep your own copies), restore it, request indexing, and watch; losing the gain supports causation.
- Best for: experiments on established pages. · Currency: current (a single uncontrolled test still proves little). · Sources: dHW-izBq2-I.

**M38 Isolate test pages**
- Steps: when testing a tactic (e.g. outreach or ads to earn links), isolate the test page (noindex, out of the blog index/RSS/categories, no other promotion) so results can be attributed; remove scraper links and low-traffic sites from results to get the real cost per decent link.
- Best for: experiments. · Currency: current. · Sources: gMcA-8nalL8, Uz2bGhdnJN0.

**M39 Median, not mean, for skewed data**
- Steps: when comparing traffic or link data across sites, compute mean and median; a large gap means skew and the median is the honest summary; equalise sample sizes and strip branded keywords first.
- Best for: anyone running studies or benchmarks. · Currency: current. · Sources: VR9CUVXy_Eo.

**M40 Vet vendor and AI-tool claims with third-party data**
- Steps: before buying an AI SEO automation tool, check the traffic trend of the case-study sites it advertises in a third-party traffic tool; sanity-check any agent's or script's computed numbers by hand on a few rows (a traffic-slope bug once disqualified growing sites).
- Best for: anyone buying tools or automating analysis. · Currency: current. · Sources: 31_vVCVk9Zk, rGdR1KC6O2s.

**M41 Treat third-party traffic estimates as low, rough numbers**
- Steps: third-party organic traffic is an estimate, usually well below reality (see claims.md for the range); for your own site use GSC/GA4; compare competitors with each other in the same tool, not against your real GSC numbers; cached content indexes may lag, so confirm in the live report.
- Best for: everyone using SEO tools. · Currency: current. · Sources: OcGODHvx_pA, nFqHWjgM3_U, ipTk-qGrNlc, LSeqUaPMTNE, chhuYT6jVPQ, 1J6qdRsRjg4, xn2XCFqREbU.

**M42 Monetisation A/B by period**
- Steps: compare ad networks (e.g. Mediavine vs Ezoic) by logging traffic and revenue (RPM) for equal periods; test display ads vs affiliate revenue on your own pages.
- Best for: publishers and affiliate sites. · Currency: current. · Sources: uMVuAejdIWs, M8dythS5nDs.

**M43 Sanity-check YouTube volumes against your own impressions**
- Steps: compare third-party YouTube volumes with YouTube Studio impressions/search terms; optionally run a YouTube ad on a keyword for about a month and read impressions in the search terms report (still an underestimate).
- Best for: video publishers. · Currency: current. · Sources: TyafwIednkU, kAuM2nQb_P8.

## G. AI traffic and AI visibility

**M44 GA4 AI-traffic channel and AI conversion rate**
- Steps: first check whether the property's default channel group already has an **AI assistants** channel (claude-seo: live ~May 2026, `medium=ai-assistant` for ChatGPT, Gemini, Claude, DeepSeek, Copilot, Grok; forward-only; Perplexity may need checking). Keep or add a custom channel too, for history and extra sources: Admin > Data display > Channel groups > copy the default group > add "AI traffic" with Source matching the regex in templates.md; place it above Referral; view in Reports > Acquisition > Traffic acquisition with that group. Report AI sessions and key events separately and compare their lead/sign-up rate with organic search. Expect undercounting: many assistant apps send no referrer (lands in Direct), and **Google AI Overviews / AI Mode clicks arrive as google / organic** and cannot be separated in GA4 (use M58 for Google's AI surfaces). Review which pages get AI traffic and keep them accurate with clear CTAs; investigate important pages with zero AI referrals.
- Best for: all GA4 sites. · Currency: corrected 2026-10-26 (native channel, AI Overview caveat, regex extended). · Sources: 9TpyYFcAhmk, uza9GX0E2mw, MLKgbeDeCxU, JS5gKesQFzM.

**M45 AI visibility and share-of-voice tracking**
- Steps: for Google's AI surfaces use the Generative AI performance report (M58, first-party). For other assistants (ChatGPT, Perplexity, Gemini app, Copilot, Claude) track brand mentions across a fixed prompt set with repeated runs (answers vary run to run) instead of one-off checks; benchmark against competitors; climb the ladder in M84; track branded search as a downstream effect; combine with M07/M78 self-reported attribution. Platforms you cannot access are NOT MEASURED.
- Best for: all. · Currency: corrected 2026-10-26. Google warns that no third-party tool has access to its internal ranking or AI systems: third-party AI-visibility percentages are estimates, not Google data. · Sources: PW14dH1ZQ2w, i8-pTvf15uM, -uQPUw9JD1Y, D1GrspJRbAY.

## H. Links and mentions monitoring

**M46 Backlink monitoring: new and lost**
- Steps: watch the referring-domains growth graph; set new/lost link alerts (domain, page or subfolder level) or monthly emails so earned links are noticed even without a reply; flag sitewide/footer-only links separately; free: diff the GSC Links report (top linking sites, anchors) month to month.
- Best for: all sites. · Currency: current. · Sources: BAnEGLpxkYU, ipTk-qGrNlc, Ovu2ZYWgOJQ, O5L9mBceJ7s, vaIhU4nwx3I, Io4ugroDedo, 2DWfK7kaUmk.

**M47 Link velocity vs traffic and vs competitors**
- Steps: export monthly referring-domain counts and chart them against traffic for you and competitors; compare growth over all time, last year and 30 days; alert when your count falls; report "competitor gained links you don't have".
- Best for: link-building programmes; all. · Currency: current. · Sources: kWsA_rkdzuo, g5XVJcOcgMI, IBEnDuEbpmo, vaIhU4nwx3I, Io4ugroDedo, 2DWfK7kaUmk.

**M48 Brand-mention trend monitoring**
- Steps: monthly, search your brand in a content/mention index excluding your own site; do the same for competitors; zoom into date spikes to see which PR or campaign caused them. Free alternative: Google Alerts or a news search with `-site:yourdomain`.
- Best for: brands with PR activity; competitor monitoring. · Currency: current. · Sources: Y0efU3BI4UI, 2-VFb7rS16o.

## I. Competitor research

**M49 Competitor research workflow**
- Steps (record everything in one sheet): (1) find real search competitors: Organic/Competing domains by shared keywords, rank-tracker share of voice, traffic share by domain for your keyword set (shows who owns the traffic, e.g. forums); pick 2-3. (2) Top pages (all countries): what drives their traffic; branded homepage traffic = brand strength; commercial pages that convert; filter position 0-5, traffic >= 500, sort referring domains ascending for high-traffic/low-link topics. (3) Organic keywords: patterns; keyword gap (2+ competitors in top 20, "all of the below targets", at least one in top 10). (4) Content gap at domain and page level (top-3 URLs). (5) Best by links: what earns links; filter 404 for broken pages to reclaim. (6) Referring domains/backlinks (filters: content links, dofollow, "resources") to judge quality and find a link gap. (7) Paid pages, PPC keywords, ads and landing pages; country filter for localisation; Meta Ad Library for social ads. (8) Overlay sister/competitor domains for total SERP share. (9) Cross-check with the company's annual report (an AI assistant can summarise it). (10) Site audit and rank tracker with competitors.
- Free alternatives: `site:` searches, manual SERP review of your money keywords, Meta Ad Library, Google Ads Transparency Center, Google Keyword Planner.
- Best for: all sites. · Currency: current method; the "eleven use cases" Ahrefs UI and report names are partly dated. · Sources: I2_Rlwr8KB0, B_z_SqaX0Ug, DQdpW8AkSkU, EJj4CpzawPI, 3n-24cTaE0Y, gwV2tCdKSjk, eXQo1i0z190, _oU8lclN114, DZE7FbMBuJY, 1J6qdRsRjg4, E5KVlNQ-H6k, cIPZ3-KnH9A, RNYp2byMdIY, okVlUZ4flG4, n-kxOhnSH-Q.

**M50 Competitor site-structure and top-folder analysis**
- Steps: Site structure (traffic and pages by subfolder/subdomain) to find the sections that drive traffic (glossaries, roundups, free tools, app directories); then Top pages for that folder and its keywords; filter Top pages by URL containing best/review/vs to see whether traffic is commercial; Competing domains for more rivals; content gap vs named competitors.
- Best for: all. · Currency: current. · Sources: x5hH_lt8Guw, srAAwZiMsrQ, kWsA_rkdzuo, u4v56IRAxOU, N8MvgpFf_-k, g5XVJcOcgMI, KGmiXYkXk9I, l45QlTFNWaQ, uMVuAejdIWs.

**M51 Competitor page history**
- Steps: compare historical versions of a competitor page (Ahrefs Page Inspect; free: archive.org where captured) to see what changed when its traffic grew.
- Best for: all. · Currency: current. · Sources: FozpcXclAtU.

**M52 Competitor ranking-jump forensics**
- Steps: when a competitor jumps in position history, open its referring-domains graph (all time), find the link spike, filter New backlinks by those dates to see what they did (outreach, guest posts, redirects, PBNs, negative SEO aimed at others); overlay several competitors' pages to tell shared drops (algorithm or intent change) from one site's rise. Report forbidden tactics you find; never copy them.
- Best for: competitive niches. · Currency: current (PBNs only as something you may find; they violate Google's spam policies). · Sources: dJr_4bcALIM, IGtv_2YTqfI.

**M53 Competitor history graphs and publishing cadence**
- Steps: compare referring-domain and organic-traffic history for you and competitors; investigate cliffs (acquisitions, redirects, core updates) and traffic spikes without link growth; check how often competitors publish new pages and republish old ones (`site:competitor.com` in a content index, "republished" filter).
- Best for: competitive niches, competitor monitoring. · Currency: current. · Sources: DZE7FbMBuJY, Y0efU3BI4UI.

**M54 Competitor channel mix and social**
- Steps: put a dedicated competitor (not a big publisher) into Similarweb to see its channel mix (e.g. 90% search = lead with SEO); check which product terms it ranks for and its PPC keyword count; Similarweb for non-Google advertising; copy viable channels (sites they guest on, YouTube); review their most engaging social posts for topic and caption ideas.
- Best for: niche/market research; all businesses. · Currency: current (third-party estimates; Facebook "Pages to Watch" is gone). · Sources: rUjZ0GRIx6M, 1HhE_ewaOxQ, IkgLUo82eWg, xn2XCFqREbU.

**M55 Weekly competitor new-content monitor**
- Steps: feed competitor domains (sitemaps/RSS) into a monitor; collect each new post (title, author, date, word count) in one inbox; triage weekly; for saved posts pull the main keyword and metrics and compare with your most similar page, labelled "already covered / needs update / real gap".
- Best for: competitive niches. · Currency: current. · Sources: jlNIu1mANHc.

**M56 Traffic value as a commercial-worth proxy**
- Steps: traffic value = what the organic traffic would cost in Google Ads (sum of clicks x CPC); join GSC queries with CPC to estimate your own; use it to compare pages or competitors' commercial worth. It is not revenue and is inflated for local "near me" queries.
- Best for: competitor and niche research; all sites. · Currency: current (rough estimate only). · Sources: p6KTT217iI8, DQdpW8AkSkU, qYE0AyBoCuY, Ag_-pPtJpuI, FrqVe7Rg454, iccsLJmylJQ, rUjZ0GRIx6M.


---

## J. Search Console and Google data (added 2026-10-26)

**M57 Search Console data hygiene before any comparison**
- Steps: before reading a trend: (1) note data freshness (final data ~2-3 days behind; newest points preliminary; dates Pacific Time); (2) open the Data anomalies page and the property's annotations; (3) take totals from the chart or a no-dimension API request, never by summing query rows (anonymised queries are omitted); (4) compare like with like (same search type, same days of week, same length); (5) if the range overlaps 13 May 2025 - 27 Apr 2026, mark impressions, CTR and position comparisons "possibly affected by the logging issue" and lean on clicks; (6) write the freshness and caveats line at the top of every report.
- Best for: all sites; most acute for small sites that judge demand from impressions. · Currency: current (Google Performance report help; logging window from claude-seo, not in Google's fetched docs). · Sources: Google docs (gsc-performance-report, debugging-search-traffic-drops); claude-seo (search-console-api.md).

**M58 Generative AI performance report**
- Steps: Search Console > Generative AI performance (Search, and Discover if eligible). Read impressions by page, country, device and date. List pages with AI-feature impressions; compare with their Web clicks trend; list important pages with no AI-feature impressions and check they are indexed, snippet-eligible and not limited by `nosnippet`/`max-snippet`. Impressions only: no clicks or positions. Export monthly (rows are capped; claude-seo cites 1,000).
- Best for: all; informational and comparison content most. · Currency: current. Launched 3 Jun 2026 to a subset; rolled out to all websites worldwide by 31 Aug 2026 (Google blog note). · Sources: Google blog 2026-06 gen-ai-performance-reports; Google AI optimization guide; claude-seo.

**M59 Web multimodal search type**
- Steps: Performance > Search type > Web: multimodal (Lens, Circle to Search, image uploads, Chrome "Search this image"); also in the Generative AI report. Check which pages and images earn visual-search impressions; if product or visual pages earn none, review image quality, alt text and image indexing (hand off to master-seo-technical).
- Best for: e-commerce, local businesses with photographed products/work, recipe and visual content. · Currency: current (rolled out globally from 24 Sep 2026). · Sources: Google blog 2026-09 web-multimodal-in-sc; gsc-performance-report.

**M60 Search Console Insights weekly glance**
- Steps: weekly, open Insights at 28 days: headline clicks/impressions direction; Trending down pages and query groups (vs the previous equal period); Branded traffic card; Additional traffic sources. Click a trending-down page to open Performance filtered to it; feed real drops into M32. Use the 7-day view to check a newly published page.
- Best for: all; especially small teams. · Currency: current (Google video, Dec 2025). · Sources: Google video BKtQ5tVAwSo.

**M61 Search Console custom annotations**
- Steps: right-click the Performance chart on the change date > add a short note (launch, migration, template change, fix, tracking change). Everyone with property access sees it; hidden in comparison and 24-hour views. Keep the structured record in the change log (M88) as well.
- Best for: all. · Currency: current (added late 2025; Google video Dec 2025). · Sources: Google video 5LF6SwB5jZ0.

**M62 Store history beyond 16 months**
- Steps: monthly API pull of page x date and query x page x date data into your own storage (sheet, database, the SEO Auditor's GSC refresh), or set up bulk data export to BigQuery (property owner; grant the Search Console service account BigQuery Job User and Data Editor; pick the dataset location once; set table expiration; check BigQuery costs; first export within 48 hours). Needed for true YoY by month, 12-vs-12 comparisons and change-log impact reads.
- Best for: any site that will want YoY comparisons; bulk export for large sites. · Currency: current (Google video 2023; Google drop guide). · Sources: Google docs (debugging-search-traffic-drops); Google video (bulk export intro).

**M63 Core-update assessment protocol (Google's)**
- Steps: (1) confirm on the Search Status Dashboard that the rollout has ended; (2) wait at least one full week; (3) compare that week with the week before the rollout started (Performance > Compare, custom dates); (4) top pages and queries: small drop (e.g. 2 to 4) = no drastic action; large, sustained drop (e.g. 4 to 29) = self-assess the whole site with Google's helpful-content questions, ideally with an unaffiliated reviewer; (5) analyse search types separately; (6) avoid quick-fix element removals; deleting content is a last resort; (7) improvements can take months to register and may show after smaller unannounced core updates.
- Best for: all. · Currency: current (Google docs core-updates, updated 2025-12-10). · Sources: Google docs core-updates, ranking-updates-status-dashboard.

**M64 Spam, manual-action and security check**
- Steps: on any unexplained drop, open Manual actions and Security issues reports; check whether the drop starts inside a spam-update window; if so, review the spam policies, fix, and expect recovery over months; after a link-spam update, lost link value does not return (Google). Suspected malware/phishing warnings: check the Security issues report and optionally the Web Risk API (M86).
- Best for: all. · Currency: current (Google docs spam-updates, debugging-search-traffic-drops). · Sources: Google docs.

**M65 Page indexing report monitoring**
- Steps: monthly: indexed count should rise gradually as the site grows; investigate drops or spikes. Fix reasons whose Source is "Website"; ignore duplicate/alternate pages that point to the right canonical; a falling indexed count with no new errors suggests robots.txt, noindex or login blocks; error spikes usually follow a template change or a sitemap that lists blocked URLs. After fixing, Validate Fix and check back after a few days. Do not target 100% indexing.
- Best for: all. · Currency: current (Google Page indexing help). · Sources: Google docs gsc-page-indexing-report.

**M66 URL Inspection for page-level checks**
- Steps: for a page that lost traffic or never appears: inspect (indexed view): coverage, Google-selected vs user-declared canonical, last crawl, rich results detected; then Live test to see whether a fix is visible; View crawled/tested page for rendered HTML and resources; Request indexing once (daily quota). Confirm appearance with a search for the URL. Remember the indexed view is not live, and it does not check quality, manual actions or security.
- Best for: all. · Currency: current (Google URL Inspection help; the Mobile usability verdict was retired Dec 2023). · Sources: Google docs gsc-url-inspection; Google video (Search Console APIs).

**M67 Core Web Vitals field data and trends**
- Steps: Search Console CWV report (mobile and desktop) for URL groups at the 75th percentile: Good = LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1. Use the CrUX History API (up to 25 weekly points, each a 28-day window; claude-seo) to label each metric improving / stable / degrading rather than one snapshot. "No data available" or a CrUX 404 = not enough Chrome traffic: report "field data NOT MEASURED", use lab (Lighthouse/PSI, several runs) and label it lab. After a fix, Start tracking (28-day window; does not trigger recrawl). Status can change without site changes (borderline groups). Don't chase perfect scores for ranking alone (Google page-experience doc).
- Best for: all. · Currency: current. INP replaced FID March 2024; the CrUX Dashboard (Looker Studio) was shut down Nov 2025, use CrUX Vis (claude-seo). · Sources: Google docs core-web-vitals, gsc-core-web-vitals-report, page-experience; claude-seo pagespeed-crux-api.md.

**M68 Real-user Web Vitals in analytics**
- Steps: send LCP, INP and CLS from real visits as analytics events (web-vitals library) to get daily feedback instead of waiting for the 28-day CrUX window, and to cover low-traffic sites CrUX omits. Segment by page template and device.
- Best for: sites changing templates or scripts often. · Currency: current (Google video on LCP/RUM). · Sources: Google video notes batch-07.

**M69 Baseline and drift monitoring per URL**
- Steps: capture for key URLs: status code, title, meta description, canonical, meta robots, H1-H3, JSON-LD (hash), Open Graph, field CWV, body hash. Re-compare after each deploy. Critical: noindex added, canonical changed/removed, title or H1 removed, structured data removed, 2xx to 4xx/5xx. Warning: title/description changed, CWV p75 more than 20% worse, Lighthouse performance down 10+ points, OG removed, schema content changed. Info: schema added, H2s or body changed. Critical = fix now; Warning = confirm it was intended and log it; after a title/description change watch CTR for 2 weeks. Catches unlogged changes from CMS or tag-manager edits. Reuse an existing deploy gate or audit diff rather than running two systems.
- Best for: every site that deploys changes; CMS sites with several editors. · Currency: current. · Sources: claude-seo (seo-drift); Google video notes (alert when a deploy removes sitemap/canonicals).

**M70 Dated update list for overlays**
- Steps: keep the Search Status Dashboard history as a dated table (templates.md) with start/end dates and the incident URL; add new incidents when announced; keep third-party "unconfirmed update" chatter in a separate, clearly labelled list. Overlay on daily clicks.
- Best for: all; anyone scripting drop alerts. · Currency: current to 2026-10-26 (latest: September 2026 spam update, ended 8 Oct 2026). · Sources: Google ranking-updates-status-dashboard; claude-seo (google-updates.json); community chatter as an early sign of unannounced updates (Google video: Barry Schwartz, 2022, batch 17).

**M71 Recommendation discipline**
- Steps: every recommendation carries: the observation it rests on (with the number and source); dependencies (what it waits for or unblocks); a **"how would we know it failed?"** check; a **leading indicator** the owner can watch without a new audit (e.g. one cluster's impressions, a CWV trend, enquiries from one page); priority: Critical (blocks indexing or risks a penalty: now), High (1 week), Medium (1 month), Low (backlog). Put the single highest-leverage constraint first. End each report with what could not be measured.
- Best for: all reports and audits. · Currency: current. · Sources: claude-seo (thinking-framework.md, seo SKILL).

**M72 Label composite scores as heuristics**
- Steps: any 0-100 "health", "AI visibility", "E-E-A-T" or authority score (including the SEO Auditor's) is an internal triage heuristic; never a KPI or a promise. Report the underlying findings and business outcomes instead.
- Best for: all. · Currency: current (Google third-party SEO tools guidance, 5 Jun 2026; Google doesn't use third-party SEO scores or the Lighthouse score: Google video: John Mueller, 2023). · Sources: Google docs changelog; claude-seo; batch 27.

**M89 Platform and social properties in Search Console**
- Steps: where the business has YouTube/social accounts, check whether Search Console offers them as separate properties and read their Google Search performance alongside the site (guide added 29 Jul 2026).
- Best for: brands with active video/social channels. · Currency: current (Google docs changelog 2026-07-29; claude-seo says platform properties launched Jul 2026). · Sources: Google docs changelog; claude-seo.

## K. Analytics, attribution and automation (added 2026-10-26)

**M73 GA4 hygiene settings**
- Steps: (1) data retention: raise from the default (marketing-skills: 2 months) to 14 months, otherwise YoY Explorations break (standard reports are unaffected); (2) define internal traffic (office, developer IPs) and activate the filter; exclude test/staging hosts; (3) cross-domain measurement if a booking, checkout or form step lives on another domain; (4) enhanced measurement: keep scroll, outbound clicks, file downloads, site search (set the query parameter); switch off what nobody uses; (5) key-event counting: leads once per session, purchases every event; (6) Google Signals only with consent; consent mode configured; no IP-anonymisation step (GA4 doesn't store IPs); (7) unwanted referrals (payment gateways, OAuth) excluded. Full checklist in analytics.md.
- Best for: all GA4 sites. · Currency: current (marketing-skills; not in Google's fetched docs: verify each setting in Admin). · Sources: marketing-skills (analytics, ga4-implementation.md).

**M74 Tracking plan and event naming**
- Steps: start from the decision each number informs; drop events nobody will act on. Write a tracking plan table (event | description | parameters | trigger | owner) plus custom-dimension and key-event tables. Names: object_action, lowercase with underscores, specific (`cta_hero_clicked`, not `button_clicked`); context in parameters, not names. Lead-form funnel: `form_started`, `form_error`, `form_submitted` (with `form_name`, `form_location`), plus phone-link and email-link clicks. No personal data in parameters.
- Best for: all; lead-gen sites most. · Currency: current. · Sources: marketing-skills (analytics, event-library.md).

**M75 UTM conventions**
- Steps: lowercase only; one separator style; `utm_source` = where (google, newsletter), `utm_medium` = channel type (organic-gbp, email, social, cpc), `utm_campaign` = initiative, `utm_content` = placement (e.g. `gbp_website_button`); keep a shared UTM register; **never tag internal links** (it overwrites the session source).
- Best for: all businesses running off-site links. · Currency: current. · Sources: marketing-skills (analytics); Brian Dean/Ahrefs videos (M08).

**M76 Tracking validation after every deploy**
- Steps: events fire on the right trigger; parameters populate; no duplicates (two containers, double triggers); works on mobile and major browsers; key events record (DebugView with `?debug_mode=true`, Realtime within ~30 min; custom dimensions take 24-48 h); no PII leaks. A broken lead event is escalated immediately.
- Best for: all. · Currency: current. · Sources: marketing-skills (analytics, ga4-implementation.md).

**M77 Attribution interpretation and triangulation**
- Steps: pick one source of truth for the conversion count (CRM, lead inbox, booking or order system); never add up platform-reported conversions; report per-source numbers side by side ("platforms claim N, we can verify M"). Models are opinions: first-touch over-credits awareness, last-touch over-credits branded search and direct. GA4 and Google Ads offer data-driven and last-click only (rule-based models retired 2023, per marketing-skills); data-driven needs volume (marketing-skills cites Google's guidance of roughly 200 conversions and 2,000 ad interactions in 30 days), below which it behaves like last-click. For long consideration cycles report first- and last-touch side by side. Blind spots: Direct is a junk drawer (stripped referrers, apps, dark social, many AI assistants); branded search hides what created the demand. Small budgets: clean UTMs + last non-direct + a survey; incrementality tests (geo or on/off holdouts) only when stakes justify.
- Best for: all businesses with more than one channel. · Currency: current (marketing-skills; Google's GA Help not in the fetched set). · Sources: marketing-skills (attribution, measurement-paradigms.md, by-business-type.md); Ahrefs (M10).

**M78 Self-reported source, done properly**
- Steps: ask at the conversion moment (form, booking, checkout, call script); pick-list plus free-text "other"; if an AI assistant is chosen, follow up "What did you ask it?" (feeds the AI prompt set); store the answer on the lead record; treat recall shares as evidence of awareness, not as credit percentages.
- Best for: all; calls-heavy local businesses most. · Currency: current. · Sources: marketing-skills (attribution, citations-vs-recommendations.md); Brian Dean/Ahrefs videos (M07).

**M79 First-party stitching for conversions on another domain**
- Steps: only when a booking or checkout completes on a third-party domain: pass the anonymous analytics client ID through the tool's metadata/passthrough at click time; the tool's webhook returns it; your handler fires the key event. Pass only the anonymous ID (reject anything containing "@"); exclude payment/OAuth referrers. Not needed when forms post to your own server.
- Best for: SaaS, booking-tool and hosted-checkout sites. · Currency: current. · Sources: marketing-skills (attribution, first-party-tracking.md).

**M80 Consent-gated undercount**
- Steps: where analytics tags load only after cookie consent, GA4 counts only consenting visitors; EU/EEA traffic under Consent Mode v2 (since 7 Mar 2024) is not comparable across that date and is lower (modelled conversions may fill part of the gap). Note it on every report; use Search Console clicks (and any cookieless first-party page-view count) as the volume measure, and GA4 for rates and paths.
- Best for: all sites with a consent banner. · Currency: current (claude-seo dma-consent-mode-v2.md). · Sources: claude-seo.

**M81 Scheduled checks ("loops") with guardrails**
- Steps: each recurring check has: trigger and cadence; threshold; a self-check (real change vs seasonality, tracking artefact, SERP layout change, data anomaly); stored state so the same item isn't re-flagged (last run, watermark, handled set, append-only log, no raw PII); a bail-out ("no action" logged; halt on partial data); one output. Two tiers: autonomous (read, analyse, diff, score, draft, stage) vs gated (spend, publish, deploy, delete, send, change live settings) which need a human or an explicit allowlist with caps. Escalate suspected algorithm hits to a human rather than mass-editing. Document a kill switch where the loops are scheduled. Catalogue in loops.md.
- Best for: anyone automating SEO checks. · Currency: current. · Sources: marketing-skills (marketing-loops, loop-guardrails.md, loop-state.md).

**M82 Form metrics**
- Steps: per lead form: start rate, completion rate, field drop-off, error rate by field, time to complete, device split. Use with M74 events; hand the fixes to marketing-skills:cro.
- Best for: lead-gen and local service sites. · Currency: current. · Sources: marketing-skills (cro/form.md).

**M83 PR and mention measurement**
- Steps: placements, quality of placements, referral visits, links earned, branded-search lift, AI citation of the coverage, enquiries mentioning it. Never advertising value equivalency.
- Best for: brands running PR. · Currency: current. · Sources: marketing-skills (public-relations).

**M84 AI visibility ladder**
- Steps: per platform and prompt set measure in order: presence (mentioned at all), citation rate (your URL linked), share of AI voice vs competitors, framing (accurate, positive, neutral), recommendation rate, which pages get cited. Because few AI-influenced visits arrive as visible AI referrals (marketing-skills cites SimilarWeb at ~9%), add branded-search lift and self-reported source as proxies.
- Best for: all. · Currency: current (claim figures are third-party). · Sources: marketing-skills (ai-seo, citations-vs-recommendations.md).

**M85 Google API access for automated reports**
- Steps: credential tiers: API key (PageSpeed Insights, CrUX, CrUX History, Knowledge Graph) > service account or OAuth added as a Search Console user (Search Analytics, URL Inspection, Sitemaps) > GA4 property access (Data API, `keyEvents` metric replaces `conversions`) > Google Ads developer token (Keyword Planner). Respect quotas (google-apis.md). The Indexing API is only for JobPosting/BroadcastEvent pages, not a shortcut for normal pages.
- Best for: anyone automating reports. · Currency: current. · Sources: claude-seo (seo-google, auth-setup.md, rate-limits-quotas.md); Google video (Search Console APIs).

**M86 Entity and safety checks**
- Steps: monthly Knowledge Graph Search API lookup of the brand (is there an entity, which type, description); on sudden warnings or deindexing, check URLs with the Web Risk API (billing required) alongside the Security issues report.
- Best for: brands; any site with an unexplained sitewide drop. · Currency: current. · Sources: claude-seo (supplementary-apis.md).

**M87 Paid-data spend guard**
- Steps: before each paid call (keyword, SERP, backlink, AI-visibility data) check it against the agreed cap (approved / needs approval / blocked); log the actual cost; large pulls always need the owner's approval.
- Best for: anyone using paid SEO APIs. · Currency: current. · Sources: claude-seo (cost-tiers.md, dataforseo_costs.py).

**M88 SEO Auditor change log and impact read**
- Steps: log every SEO change on the day it goes live: `node <skills>/master-seo/scripts/seo-auditor.mjs log <projectId> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]` with kind = title | content | links | technical | schema | new-page | redirect | other. Keep the Search Console data fresh (`gsc <id>`). After 2-4 weeks run `changes <id>`: the tool compares the changed pages' clicks and impressions for 14 and 28 days before vs after (and since the change) with the same comparison for every other page of the site (difference in differences; ±10 points = ahead / behind / in line; judged on impressions when the pages had fewer than 10 clicks before; nothing compared until 7 days of after-data). "Ahead of the rest of the site" supports the change; it never proves cause. Repeat the change on more pages before calling it a pattern; content changes get re-read at 2-3 months. Without the tool: Search Console Compare on the page vs the site total for the same windows.
- Best for: all. · Currency: current (SEO Auditor change-log module). · Sources: SEO Auditor (src/changes.mjs); Brian Dean/Ahrefs videos (M36).

---

## L. Avoid / outdated

| Item | Why | Do instead | Sources |
|---|---|---|---|
| Universal Analytics "goals", annotations, UA bounce rate | UA retired 2023; GA4 uses key events and engagement rate (GA4 bounce rate = 1 - engagement rate) | GA4 key events; change log (M36, M88) | SEQBi9LtZjQ, 9fglNtHmc8I, vdFm0J-tizI, bG-AL2Hd6Cc |
| Treating CTR, dwell time, time on page or "clicks show satisfaction" as confirmed ranking factors | Not confirmed by Google; presenters' opinion; the Chrome-click-data claim is a panellist's reading of the antitrust trial | Use CTR and engagement as diagnostics for title/intent problems | FozpcXclAtU, hIE9ckHT2NE, vdFm0J-tizI, mz0NGqjkx7Y, 73lj6m6Xulc |
| Fixed published CTR curves as truth | Curves are old; AI Overviews, ads and local packs shift them | Benchmark against your own CTR by position, per SERP type | FXVEb_eklhk, Rm1MbJneLSI, 73lj6m6Xulc |
| Single uncontrolled tests / crediting your edit for every move | Google ships thousands of changes a year, plus continual smaller core updates | Controls, repetition, revert tests (M36-M38, M88) | HMwYlxpgRAY, dHW-izBq2-I; Google core-updates |
| Daily dashboard watching; vanity metrics (views, posts per week, subscribers) | Noise; not tied to business results | Scheduled reviews; leads/customers KPIs (M02, M03) | jx8NUpy5R6s, chhuYT6jVPQ, eedeyfy_B-Q |
| Judging content by the launch spike | Spike is your existing audience | Months 3-6 organic traffic (M33) | 8ljluLebq7c |
| Third-party traffic numbers as real figures | Estimates, usually low | GSC/GA4 for your site; relative comparisons only (M41) | OcGODHvx_pA, chhuYT6jVPQ |
| Copying PBNs or other spam found during forensics | Violates Google spam policies | Note it; compete with legitimate links | dJr_4bcALIM |
| Ahrefs UI names in older videos (Positions Tracker, "eleven use cases" report layout), Facebook "Pages to Watch" | Renamed or removed | Use the current report names / other social research | 8wjvguG27tg, _oU8lclN114, xn2XCFqREbU |
| Relying on archive.org for your own old versions | Often missing captures | Keep your own copies / git history before edits | dHW-izBq2-I |
| Trusting AI-tool or vendor case studies | Many showcased sites were losing traffic | Verify with third-party trend data (M40) | 31_vVCVk9Zk |
| "Compare last 12 months vs previous 12" in the Search Console UI (moved 2026-10-26) | Search Console keeps ~16 months | 3-month YoY compare in the UI; stored history for 12-vs-12 (M28, M62) | Ghtc28vjrys; Google drop guide |
| "GA4 has no annotations, so only an external log" (moved 2026-10-26) | Search Console added custom annotations late 2025; GA4 added annotations in 2025 (verify) | Annotations for humans + structured change log (M61, M88) | Google video 5LF6SwB5jZ0 |
| Rank-tracker bots inflating impressions as an explanation for low CTR (moved 2026-10-26) | Not stated in Google's documentation | Diagnose low CTR from the SERP and your own CTR by position | 73lj6m6Xulc |
| "Helpful Content Update" as a separate thing to overlay or recover from | Became part of core ranking March 2024 | Treat as core; follow M63 | Google ranking-systems-guide |
| FID as a Core Web Vital | Replaced by INP March 2024 | LCP, INP, CLS at p75 (M67) | Google core-web-vitals |
| Page Experience report, Mobile Usability report, Mobile-Friendly Test, robots.txt Tester | Retired 2023 (Mobile-Friendly Test and Mobile Usability Dec 2023; robots.txt Tester replaced by the robots.txt report Nov 2023) | CWV report, Lighthouse/PSI, robots.txt report, URL Inspection | Google video notes batches 2, 5, 6, 7 |
| CrUX Dashboard (Looker Studio) | Shut down Nov 2025 | CrUX Vis, CrUX History API (M67) | claude-seo |
| "Add FAQ/HowTo schema to lift CTR" | FAQ rich result gone from 7 May 2026 (docs removed June 2026); HowTo removed 2023 | Better title/snippet; eligible types only (hand off to structured-data work) | Google docs changelog |
| llms.txt or "AI files" as a visibility lever or KPI for Google | Google Search ignores them (AI optimization guide, June 2026) | Measure Google AI visibility with the Generative AI report (M58) | Google docs |
| Third-party tools "using Google's internal metrics"; composite scores as KPIs | No tool has Google's ranking data (Google, 5 Jun 2026) | Label scores as heuristics; report outcomes (M72) | Google docs; claude-seo |
| Splitting AI Mode / AI Overview clicks out of Search Console totals | They are counted inside Web totals (AI Mode since June 2025) | Generative AI report for impressions; clicks only in totals | Google docs ai-features |
| GA4 "Mark as conversion", rule-based attribution models, IP anonymisation step | Renamed key events (2024); rule-based models retired 2023; GA4 stores no IPs | Key events; data-driven or last-click with triangulation (M77) | marketing-skills (conflict resolution) |
| Indexing API or Custom Search JSON API for normal pages / rank checks | Indexing API is for JobPosting/BroadcastEvent only; Custom Search JSON API closed to new customers (migrate by Jan 2027) | Sitemaps with lastmod, URL Inspection; a rank tracker | claude-seo |
| Domain Rating or other third-party authority scores as an SEO maturity KPI | Third-party metric, not used by Google | Outcomes, non-branded clicks, referring domains to money pages | marketing-skills (conflict resolution) |
| Refresh targets from vendor correlations (e.g. "updated within 30 days is cited 3.2x more") | Vendor correlation, not causal | Refresh on measured decay (M27) | marketing-skills (conflict resolution) |
| Automated fixes proposed straight from rank-drop alerts | One hypothesis, one change, logged (M32) | Automate detection and diagnosis drafts; changes stay human-approved | marketing-skills (conflict resolution) |
| Impressions/CTR/position trends across 13 May 2025 - 27 Apr 2026 taken at face value | Reported logging issue (claude-seo; check Data anomalies) | Lean on clicks; caveat the report (M57) | claude-seo |
| `site:` result counts as an index count or diagnosis (added 2026-10-27) | Neither complete nor diagnostic (Google video: John Mueller, 2021) | Page indexing report and URL Inspection; sites under ~500 pages may spot-check key URLs with `site:` (Google docs) (M102) | batches 23, 28; Google docs gsc-page-indexing-report |
| Indexed ratio (indexed / all known URLs) as a health KPI (added 2026-10-27) | Many "not indexed" rows are intended (noindex, canonicals, removed items) (Google video: Martin Splitt, John Mueller, 2026) | Important pages indexed; watch crawled/discovered-not-indexed (M65, M102) | batches 8, 11; Google docs |
| "Position 0" for featured snippets (added 2026-10-27) | A featured snippet is logged as position 1 (Google video: Gary Illyes, 2021) | Read features by the slot they occupy (M93) | batch 12 |
| Scroll depth or time on page as universal success metrics (added 2026-10-27) | A reader can find the answer mid-page and leave satisfied (Google video: Rio Ichikawa, Lizzi Sassman, John Mueller, 2024) | A conversion point per page type (M108) | batch 9 |
| Google Analytics setup or GA data as a ranking factor (added 2026-10-27) | Google Analytics and other Google products such as Ads are not used in Search ranking (Google video: John Mueller, 2021; Search Off the Record, 2025) | Use GA4 to measure, not to rank | batch 26 |
| Old report and tool names in older Google videos: Index Coverage, Speed report, Data Studio, checking social media for Google outages (added 2026-10-27) | Renamed or replaced | Page indexing report, Core Web Vitals report, Looker Studio, Search Status Dashboard (M99) | batches 12, 13, 25 |
