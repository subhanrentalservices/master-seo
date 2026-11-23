# Claims and numbers about structured data (attributed)

Use these only with their attribution. None is a promise: Google says valid markup enables a feature but never guarantees it, and structured data does not change rankings. "Verified" = matches Google's documentation fetched 2026-10-26.

## Google's own statements
| Claim | Source | Status |
|---|---|---|
| Rotten Tomatoes: 25% higher CTR on 100,000 pages with structured data vs without | Google docs: intro to structured data (case study) | Google-quoted case study; one site |
| Food Network: 80% of pages converted, 35% more visits | Google docs: intro | Google-quoted case study |
| Rakuten: 1.5x time on page; 3.6x interaction rate on AMP pages with search features | Google docs: intro | Google-quoted case study (AMP-era) |
| Nestlé: rich-result pages 82% higher CTR than non-rich-result pages | Google docs: intro | Google-quoted case study |
| Eventbrite: 100% increase in typical year-over-year traffic growth from Search after event markup | Google docs: event | Google-quoted case study |
| A structured-data manual action removes rich-result eligibility; it doesn't affect ranking | Google docs: general guidelines | Verified |
| Rich result ranking takes extra (recommended) information into account | Google docs: general guidelines | Verified |
| Structured data "will not improve your site's ranking" but can make results more prominent; JSON-LD is the most popular format (2021) | John Mueller, Google video (batch-07) | Google statement; still consistent with docs |
| Google recommends JSON-LD; markup "does not guarantee" a rich result (2024) | Martin Splitt, Google video (batch-04) | Verified |
| Rich results don't affect monetisation directly but can raise click-through (2021) | Google video (batch-08) | Google statement |
| Feeds are read more reliably than crawled markup; Merchant Center can cross-check prices; markup alone doesn't get products into the Shopping tab; SKU isn't an acceptable product identifier (2022-2023) | Alan Kent, Google videos (batch-06) | Google statements; docs agree that feed + markup maximises eligibility |
| Structured data isn't required for generative AI search and no special schema is needed; keep using it for rich results | Google docs: AI optimization guide (2026-07-10), AI features | Verified |
| Googlebot may use a smaller fetch limit than the 15 MB crawler default (2 MB given as an example) | Google docs: crawlers overview | Verified (example, not a published hard number for every case) |
| Structured data is one quiet signal for understanding a page, mostly helpful in edge cases; Google combines provider markup with its own ML extraction and checks markup against the page because of abuse and stale data (2022) | Ryan Levering, Google video (batch-18) | Google statement; consistent with docs |
| Structured data helps AI features as it helps other features, but it is "not a secret switch" (2025) | Danny Sullivan, Google video (batch-17) | Google statement; consistent with the AI optimization guide |
| Google extracts all relevant structured data at indexing, including types the Rich Results Test doesn't validate (2020) | Gary Illyes, Google video (batch-22) | Google statement |
| Structured data errors only affect eligibility for that feature, not the page's other rankings (2022) | Ryan Levering, Google video (batch-30) | Consistent with docs (manual action = rich-result eligibility only) |
| For forum and Q&A previews, markup takes priority over Google's own extraction (2019) | Google engineer (likely Phiroze Parakh), Google video (batch-13) | Google statement; types now DiscussionForumPosting / QAPage |
| When a Merchant Center feed and on-page markup conflict, Google generally prefers the feed (2020) | Daniel Waisberg, Google video (batch-19) | Verified: merchant listing doc precedence list |
| Rakuten Recipes: 2.7x more search traffic after adding recipe markup (2018) | Mariya Moeva and John Mueller, Google video (batch-20) | Google-quoted case study; one site, 2018 |
| Structured data is still "everywhere" despite the AI focus (2024) | John Mueller, Google video (batch-25) | Google statement |

## Third-party figures quoted in Google videos
| Claim | Source | Status |
|---|---|---|
| 23.9% of home pages carried aggregateRating markup about the business itself (2020 data) | Aleyda Solis (guest) in a Google video, 2021 (batch-31), from the Web Almanac | Third-party figure; that markup is ineligible for stars (self-serving) |

## Conflicts resolved in the second pass (Google video notes batches 08-33, 2026-10-27)
Rule: Google's documentation beats video statements; newer beats older.
| Video statement | What the docs say | Resolution |
|---|---|---|
| data-vocabulary.org "stopped being supported on 6 April 2020" (Google Search News, Jan 2020, batch-16) | Changelog 30 Oct 2020: ineligible from 29 Jan 2021 (first date postponed) | Use 29 Jan 2021; status table, google.md and Avoid table fixed |
| Book actions among the 2025 phase-outs (batch notes' currency check, not said in the video, batch-14) | Changelog 5 Nov 2025: Book actions deprecation banner removed, "still a feature using the markup" | Book actions stays "still used by a feature"; the other six 2025 retirements confirmed by the Jun 2025 blog and Sep 2025 changelog |
| Use `eventAttendanceMode` for events moved online (Mueller, 2020, batch-16) | Event doc: online-event properties removed 5 Jun 2025; virtual-only events ineligible | Keep `eventStatus`; drop the attendance-mode advice (Avoid) |
| "LocalBusiness markup supports knowledge panels but is not a rich result in itself" (note-taker's comment, batch-27, not a Google quote) | Search gallery lists Local business as a feature: business details in the knowledge panel | Treat LocalBusiness as a supported feature whose display is the knowledge panel; no review stars for self-reviews |
| "Without a timezone Googlebot assumes a US time zone" (batch-16) | Changelog 17 Oct 2023: Googlebot's timezone is PST | Same meaning, made precise: Pacific time |
| Podcast rich results (2018, batch-20); notes say they ended with Google Podcasts in 2024 | Not in the 2026 search gallery; the 2024 shutdown isn't in the local docs | Don't add podcast markup for rich results; the shutdown date is unverified here |
| Web Stories need markup to be eligible for story features (2020-2021, batch-26, batch-31) | Changelog 8 Feb 2024: no Images icon; grid became a carousel | Moved to Avoid as a feature play |

## Third-party claims
| Claim | Source | Status |
|---|---|---|
| Structured data lifted CTR by about 30% | Sam Oh, Ahrefs video tDanA-9wi6Q | One presenter's figure; no rich result or CTR is guaranteed |
| Structured data gives no generic ranking boost | Mueller, quoted in Ahrefs video gDYjjkvtOVo; claude-seo (Mueller/Illyes) | Consistent with Google |
| "Proper schema shows 30-40% higher AI visibility" | marketing-skills (ai-seo) | Unsupported; contradicts Google's AI guide (no special markup). Don't repeat |
| Schema.org current version v30.0 (19 Mar 2026) | claude-seo | Not checked against schema.org; irrelevant to Google eligibility |
| Search Console impressions/position unreliable 13 May 2025 - 27 Apr 2026 | claude-seo | Not found in the local Google docs; check the Search Console data anomalies page before comparing those windows |
| JSON-LD injected by JavaScript is "processed late" (Dec 2025) | claude-seo | Partly supported: Google supports JS JSON-LD, recommends Product markup in initial HTML (Oct 2024) and may not render non-200 pages (Dec 2025). Server HTML is the safe default |
| Googlebot reads 64 MB of a PDF | claude-seo | Not in the local Google docs |
| Product-markup completeness score (required 50, +rating 65, +identifiers 75, +shipping 85, +returns 90, +3 reviews 100) | claude-seo | Internal heuristic, not Google's; useful only for prioritising |
| Local SEO score weights local schema at 10%; site health weights schema at 10% | claude-seo | Internal heuristics |
| `returnPolicyCountry` required in MerchantReturnPolicy since Mar 2025 | claude-seo; Google changelog 14 Mar 2025 | Supported by the changelog; the current product-level table lists `applicableCountry` and `returnPolicyCategory` as required: include all three |
| Book actions deprecated (Jun 2025) | claude-seo | Corrected: Google removed the deprecation banner on 5 Nov 2025 ("still a feature using the markup") |
| "Course (single result)" is a live rich result | claude-seo | Corrected: Course info retired Jun 2025; Course list (carousel) remains |
| FAQ rich results limited to authoritative government/health sites | marketing-skills; older master-seo skills | Outdated: no FAQ rich result for any site since 7 May 2026 |
| WebSite SearchAction enables the sitelinks search box | marketing-skills (schema examples) | Outdated: feature removed Oct-Nov 2024 |
