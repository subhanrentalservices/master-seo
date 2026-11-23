# Changelog: master-seo-strategy

## 2026-10-26: expert upgrade (currency audit against Google + gap fill)

Inputs: Google Search documentation fetched 2026-10-26 (91 pages; strategy-relevant ones summarised in google.md), Google Search Central video notes (batches 01-07), gap analyses against claude-seo v2.2.5 (MIT, agricidaniel) and marketing-skills v2.11.17 (MIT, Corey Haines), and the previous version distilled from 545 Brian Dean and Ahrefs videos.

### Counts
| | Count |
|---|---|
| Video techniques kept (1-75 unchanged in substance; 6 gained Google citations: 10, 13, 18, 41, 52, 69) | 54 |
| Video techniques corrected to match Google | 21 |
| Avoid entries kept (H1-H18; H10 and H12 gained Google citations) | 16 |
| Avoid entries corrected (H8 renamed policy and EEA change; H16 now a policy violation, not "speculative") | 2 |
| Techniques added (76-104) | 29 |
| Avoid entries added (H19-H22, H26, H28-H30) | 8 |
| Items moved from current to avoid (H23, H24, H25, H27) | 4 |
| Totals now | 104 techniques, 30 avoid entries |

### Corrected (technique → what changed)
- 3 Niche selection, 4 Finding niche ideas: expertise is required, not optional; entering a niche for traffic is a Google warning sign; thin affiliation spam named.
- 7 Name/domain: keywords in domains have "hardly any effect"; exact match domain system; TLD only for country targeting.
- 12 Core priorities: no single factor; E-E-A-T not a ranking factor (trust most important, YMYL weighted); among page experience only CWV are used in ranking.
- 14 Timelines: Google's own timing wording; KD/DR are third-party estimates that don't match Google signals.
- 20 New vs refresh, 38 Promotion mistakes: refreshes must be substantive; no date bumping; deletion last resort; leave performing pages alone after small drops.
- 25 CART timing: trends only for the existing audience.
- 32 Creator sponsorships, 33 Influencers, 35 Free tools, 49 Partnerships, 50 Referral partners: link spam rules (product-for-link, exchanges, required embed links) and rel="sponsored".
- 58 Monetisation: ad density and thin affiliation.
- 59 Diversify: Google says most sites needn't worry about core updates; subdomain-dodging is circumvention.
- 60 Update recovery: Google's step-by-step core-update procedure, smaller unannounced core updates (9 Dec 2025), link-spam losses not regained.
- 61 Leaks and statements: Google's documented position on page-level vs site-wide signals, third-party authority scores, no tool access to Google internals; leak/testimony marked unverified.
- 67 Assembly line, 71 Systemise: Google's mass-produced/outsourced quality question; scaled content abuse applies to humans and AI.
- 73 AI in the process: fact-check metadata too, disclosure, no AI bylines, no fabricated authors, Merchant Center AI labelling.
- 75 Buying sites: an old domain for a genuine new site is fine.
- H8: "site reputation abuse" → "site reputation policy" (Aug 2026) with dates and EEA enforcement change (30 Aug 2026).
- H16: moving content to subdomains is policy circumvention (spam policies; Nov 2024 blog).

### Moved to avoid
- H23 Date-bumping relaunches (from 20, 38).
- H24 Entering a niche for traffic without expertise (from 3, 4).
- H25 Trend-chasing for an audience you don't have (from 25).
- H27 Product/payment for followed links; inauthentic mentions (from 32, 33).

### Added avoid entries
H19 DA/DR as KPI · H20 word-count targets · H21 publishing quotas as an SEO lever · H22 llms.txt/AI files/chunking as Google levers (was only in the SKILL table) · H26 a page per query or fan-out variation · H28 back-button hijacking (enforced 15 Jun 2026) · H29 FAQ/HowTo rich results as a CTR plan (HowTo gone 13 Sep 2023; FAQ not shown from 7 May 2026) · H30 E-E-A-T or a single factor as the lever.

### Added techniques (76-104)
From Google docs: 76 helpful-content gate, 77 Who/How/Why and main-content attributes, 78 E-E-A-T and YMYL, 79 traffic-drop triage, 80 dated update calendar, 87 AI features and agents, 99 vetting third-party advice, 103 hosting third-party content, 104 one link rule.
From Google videos: 82 impact x effort with developers, 100 Google Trends for strategy, 101 reading Search Console for strategy, 102 quality learned per section (with ranking-systems guide).
From claude-seo: 81 Perceive-Analyze-Validate-Act synthesis, 83 phased roadmap and KPI table, 84 scale guardrails, 85 site-type detection, 86 publisher surfaces (with Google), 88 FLOW loop and balanced scorecard, 89 weighted health view as triage.
From marketing-skills: 90 positioning context document, 91 searchable/shareable mix and idea scoring, 92 ORB distribution and atomisation, 93 current-state rubric, 94 customer research method, 95 reputation and crisis, 96 automation guardrails, 97 PR as a channel, 98 honest urgency.

### SKILL.md
- Rewritten as a 12-step operating procedure (Step 0 evidence through Step 11 measure/log) with SEO Auditor bridge commands, free fallbacks, owner gates and a Google-based traffic-drop procedure.
- Site types extended with publisher/news and agency.
- Avoid table rebuilt with dates; hand-off table for marketing-skills and claude-seo; "Ask the owner" section added.
- Conflicts resolved for Google: DA/DR KPIs, word-count minimums, cadence quotas, llms.txt, suburb pages, review incentives (all from claude-seo or marketing-skills templates) overruled.

### claims.md
- New sections: what Google itself states (with pages), and figures from claude-seo/marketing-skills (attributed, unverified).
- Notes added where video claims touch Google-documented topics (algorithm change counts, social signals, click signals and leaks).

### Not placed / not verified
- Search Console impressions/position logging problem (13 May 2025 - 27 Apr 2026) reported by claude-seo: not in the fetched Google docs; recorded as unverified in claims.md and google.md.
- Google News automatic inclusion (Mar 2025), AMP no longer needed for Top Stories, I/O 2026 agent features: claude-seo reporting only; noted as unverified.
- Google's "third-party SEO tools, services and advice" page (added 5 Jun 2026) is known only from the changelog and the AI optimization guide's summary; the page itself wasn't in the fetched set.

## 2026-10-27: second pass (Google video notes batches 8–32)

Inputs: the strategy digests of the Google Search Central video notes, batches 08-32 plus the Whisper-transcribed set (gdigest parts A-E), checked against the Google documentation fetched 2026-10-26 (`googledocs`). Google's docs won every conflict; newer Google statements beat older ones.

### Counts
| | Count |
|---|---|
| Digest items read (incl. 22 audit-tool ideas) | 224 |
| Skipped as already covered (incl. repeats across parts) | 85 |
| Added (folded into 10 new techniques, 12 extended entries, google.md and claims.md) | 104 |
| Conflicts resolved (recorded in claims.md) | 6 |
| Moved to avoid (myths and dated items, into H31-H33) | 21 |
| Audit-tool ideas the bridge can't answer (left for the SEO Auditor backlog) | 8 |
| Totals now | 114 techniques, 33 avoid entries |

### Added techniques (105-114)
105 working model of Search for diagnosis (stages, no per-site index limit, indexed-but-not-shown) · 106 how Google ships changes and why every update has losers · 107 drop triage: Status Dashboard, market rollout, traffic quality, SafeSearch · 108 manual actions, security issues and reconsideration · 109 legal removals and search reputation · 110 one site per audience (sister domains, region sites) · 111 change management, one change at a time · 112 hiring and judging SEO help · 113 selling and running SEO inside the business · 114 keeping up with Google.

### Extended entries
7 (brand and domain for the long term; did-you-mean; spam-heavy TLD caution), 12 (Search Essentials order; topicality first; basics before hype; HTTPS conflict note), 14 (no sandbox; only need to beat real competitors), 47 (community cadence trial), 57 (website as owned home base; trust cues; hiring a developer), 58 (two rulebooks for monetised sites), 60 (core updates aren't penalties; Help Community review), 80 (Status Dashboard RSS), 99 (third-party scores labelled; average-of-top-results; quotes in context), 102 (UGC counts as your content), H12 (copied and fake reviews), H30 (E-E-A-T as rater shorthand).

### Added avoid entries
H31 ranking myths Google has denied (meta keywords, keyword density, H1 count, URL details, TLD/EMD/hyphens, CMS or framework choice, 301 vs 302, AMP, audio versions, shared hosting, Google products, social signals, crawl frequency, blogs or publishing frequency, sandbox, synonym lists, Lighthouse scores, authorship markup and rel=prev/next, dynamic rendering) · H32 "200 factors" checklists and averages of the top results · H33 ad spend, Google products or insider access for organic results.

### Conflicts resolved
HTTPS as a tie-breaking boost (videos) vs page-experience doc (only CWV used directly): doc wins · "over 200 signals" vs no fixed list and the doc's "hundreds of factors" · site diversity "except brand queries" vs the doc's "especially relevant" wording · CWV "relative, no pass/fail" vs the doc's "good" targets · spam reports acted on individually (2021) vs used in aggregate (2020, 2025): newer wins · Chrome and click data (2020 denial vs later testimony): docs silent, left unconfirmed.

### SKILL.md
Sources list updated; Step 0 adds the Status Dashboard; Step 1 adds Google's hiring checklist; Step 3 adds stage-location and the myth filter; Step 4 adds "no sandbox"; Step 9 adds step 0 of the drop procedure, manual actions, SafeSearch, sister domains, legal removals and owner messaging; Step 10 adds change management, internal selling and keeping up; four Avoid rows, three checklist lines and two owner gates added. 311 lines.

### Verified before use
- The note-taker's comment "region-specific pages must be genuinely distinct or they risk being doorway pages" (batch-28, "Location-specific websites") was checked against Google's spam policies (doorway abuse: "multiple domain names or pages targeted at specific regions or cities that funnel users to one page"; "multiple websites with slight variations") and is cited to the doc, not to the video, in T110.

### Bridge commands cited
`A report <id>` (lost pages and query gaps for T107; prioritised top issues for T112), `A trends <id>` (detected drops, T107), `A changes <id>` and `A log` (T107, T111).

### Not placed (tool backlog, not answerable by the bridge)
Manual-action and security-issue alerts; Transparency Report copyright check; SafeSearch visibility check; flagging ad slots next to unmoderated comments; near-duplicate sister-domain detection; hidden-text detection (each idea appeared in one or more parts; 8 items in all).
