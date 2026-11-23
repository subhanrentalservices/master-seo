# Local SEO claims (attributed, not verified)

Part 1 holds claims from the Brian Dean/Ahrefs videos; Part 2 (end of file) holds 2024-2026 vendor studies imported via claude-seo and what Google itself says. None of these numbers is a Google statement unless marked "Google". Labels: **Google** (Google documentation), **Study** (vendor research), **Consensus** (practitioner opinion), **Caution** (contested or method-dependent).

## Part 1. Claims from the videos

Every figure below is a claim made in or quoted by a video. Quote them as "Ahrefs reports..." or "a 2018 Moz study cited by Ahrefs...", never as current fact. Many are 2014-2018 vintage. Ahrefs figures about its own tools are promotional. Source ids are YouTube video ids.

## Conflicting or overlapping figures (side by side)

### How soon local searchers visit a business
| Figure | Who says it | Source |
|---|---|---|
| 88% of people doing a local search on a smartphone visit a related store within a week | Ahrefs | NPD2RnGvZDA |
| 76% of nearby smartphone searchers visit a business within a day | Google, cited by Ahrefs (2014-2016-era studies) | -XYtBGifGxY |
| 72% of consumers who do a local search visit a store within 5 miles | Sam Oh (Ahrefs) | V2Kdl9Kuhio |
These measure different things (time window vs distance) and come from different years; do not combine them.

### Click share on local SERPs
| Figure | Who says it | Source |
|---|---|---|
| Map pack ~33% of clicks, organic ~40% | Sam Oh (Ahrefs), 2018 | pQSVsHvpTTA |
| Ahrefs ranked #1 for "local business seo" and got 0.5% CTR because of ads | Ahrefs | V2Kdl9Kuhio |
The first is an average split; the second is one query where ads took most clicks.

### Citations vs links as local ranking factors
| Figure | Who says it | Source |
|---|---|---|
| Moz 2017 survey: citations rank high; links are the top local organic factor and second for the pack | Moz, quoted by Ahrefs | pQSVsHvpTTA |
| Moz 2018 study: citation signals help both map pack and organic rankings | Moz, cited by Sam Oh | 3sF-m5LKCf4 |
| Moz 2018 study: links matter for both map pack and local organic rankings | Moz, cited by Ahrefs | Tp7UkYL4nVg |
| Directory/profile (created) links carry little ranking weight | Ahrefs | 5lkzCLsOKrI, EuBM6A47SBs |
Surveys of practitioners, not Google statements; old.

## Local search behaviour
- 46% of searches are local (Sam Oh, Ahrefs; pQSVsHvpTTA).
- 4 in 5 consumers use search for local information; 28% of nearby searches lead to a purchase (Google, cited by Ahrefs; 2014-2016 era; -XYtBGifGxY).
- "Restaurants near me"-type searches are almost all mobile (Sam Oh; y-abxi0Pclc).
- 61% of mobile users are more likely to contact a business with a mobile site (BrightLocal, quoted by Ahrefs; pQSVsHvpTTA).
- Google has ~87% US search share (Sam Oh, 2018; pQSVsHvpTTA).

## Listings and directories
- 56% of local retailers had not claimed their listing (Sam Oh, 2018; pQSVsHvpTTA).
- Real business directory listings have a "near 100% success rate" (Ahrefs; Qs_p21vLp1A).
- Yelp is mentioned in tens of thousands of AI Overviews (Ahrefs; iXUel633tAk).
- In legal, clicks cost $300-400, directory listings can cost $300-400/month, and ranking without paid directory links is "impossible" (a panelist in an Ahrefs debate; iC95JElqP8A). One person's opinion for one vertical.

## Case studies
- hiregoats.com: ~1,900 monthly organic visits (sister site ~1,500), #1 for "rent a goat" since 2022; earns from 70 affiliates paying $2,000-2,400/year plus $500 onboarding (Ahrefs; B_z_SqaX0Ug). Part 1 also rounds the traffic to ~2,000 visits a month.
- DoorDash "restaurants near me": ~9.1M visits worth ~$41.6M/month; the "near me" cluster 15M+ visits/month (Ahrefs estimates; Ag_-pPtJpuI). Ahrefs itself notes traffic value is inflated for local queries.

## Part 2. 2024-2026 evidence (via claude-seo local-seo-signals.md and seo-maps, read 2026-10-26)

### What Google actually states (Google)
- Local results are mainly based on relevance, distance and prominence; prominence includes how many websites link to the business and review count; more reviews and positive ratings can help; no one can pay for better local ranking (support.google.com/business/answer/7091).
- Categories affect local ranking (support.google.com/business/answer/7249669).
- Google publishes no factor weights. Everything below is outside research.

### Local ranking-factor studies
| Claim | Label | Source (as cited by claude-seo) |
|---|---|---|
| GBP signals ~32% of pack weight; reviews ~20% (up from ~16%); on-page ~15-19%; links ~26% of local organic but declining for the pack; 3 of the top 5 AI-visibility factors are citation-related | Study (survey of 47 experts, 187 factors) | Whitespark Local Search Ranking Factors 2026, published 6 Nov 2025 |
| Top pack factors: primary category, keywords in the business name, proximity, verified, open at time of search, rating, native review count, extra categories, review recency | Study | Whitespark 2026. "Keywords in the name" breaks Google's guidelines: explain, never recommend |
| Wrong primary category is the single worst negative; duplicate profiles at one address next | Study | Whitespark 2026 |
| Proximity explains ~55% of rank variance, review count ~19%, domain power ~6%, review-text relevance ~5% | Study (machine-learning analysis) | Search Atlas, Aug 2025 |
| "Open at time of search" a top-5 individual pack factor | Study (controlled test) | Sterling Sky; Whitespark 2026 |
| SAB service-area setting does not change ranking; the verification address does | Study | Sterling Sky, Mar 2025 |
| Posts have no direct ranking effect; can trigger "post justifications" | Study | WebFX |
| Geotagging photos has no effect | Study | cited by claude-seo |
| Google's prominence description dropped "directories" (Jul 2025) | Consensus (observation of Google's help text; current text agrees) | claude-seo |
| Proximity radius rule of thumb: urban 1-2 miles, rural 5-10+ | Consensus | claude-seo |

### Reviews
| Claim | Label | Source |
|---|---|---|
| ~10 reviews is a visible threshold ("magic 10") | Study | Sterling Sky |
| Rankings dipped after ~3 weeks with no new review ("18-day rule") | Study | Sterling Sky |
| 74% of consumers care only about reviews from the last 3 months; 68% use only 4+ star businesses, 31% only 4.5+; 41% "always" read reviews; ~6 review platforms used; Google 71%, Apple Maps 27% | Study (consumer survey) | BrightLocal Local Consumer Review Survey 2026 (Feb 2026) |
| Google removed 240M+ policy-violating reviews in 2024; 38% of reviews deleted in 2025 were 5-star | Study / company report | cited by claude-seo |
| US FTC Consumer Review Rule effective 21 Oct 2024, civil penalties up to $53,088 per violation | Law (US only) | FTC, cited by claude-seo |
| Healthcare reply confirming a patient led to a $30,000 HIPAA penalty (example) | Law (US) | cited by claude-seo |

### SERP layout and clicks
| Claim | Label | Source |
|---|---|---|
| Some US mobile packs show only 1-2 businesses (32% fewer shown) | Study | Sterling Sky |
| Local pack ads grew from ~1% to ~22% of tracked mobile keywords in 12 months | Study | cited by claude-seo |
| Zero-click rate up to ~78% on mobile local queries | Study | Similarweb |
| AI Overviews on up to ~68% of local searches vs ~0.14% in another 2025 dataset | Caution (method-dependent; measure yourself) | Whitespark Q2 2025 vs other dataset |

### AI assistants and local
| Claim | Label | Source |
|---|---|---|
| "Best of" list placements are the #1 AI-visibility factor | Study | Whitespark 2026 |
| Brand mentions correlate ~3x more with AI visibility than links (0.664 vs 0.218) | Study (correlation) | Ahrefs |
| ChatGPT does not read GBP; leans on Bing, Yelp, Tripadvisor, BBB, Reddit | Study | Search Engine Land |
| Perplexity averages ~22 citations per answer | Study | Qwairy |
| ChatGPT local referrals convert 15.9% vs Google organic 1.76% | Study | Seer |
| ChatGPT local traffic ~2% of Google's | Study | Sterling Sky |
| Ask Maps (Gemini in Maps) launched 12 Mar 2026 (US/India); agentic calling/booking for local services, US, summer 2026 | Reported product news; verify per country | blog.google, cited by claude-seo |
| Bing Places overhauled Oct 2025; feeds Copilot, ChatGPT search, Alexa | Reported; verify | claude-seo |
| Google Verified badge replaced Google Guaranteed/Screened, Oct 2025 | Reported; verify | claude-seo |

### Links and PR
| Claim | Label | Source |
|---|---|---|
| 5-10 quality local links a month for a small business | Consensus (no evidence) | claude-seo |
| Chamber members get ~80% more consumer visits | Study (vendor) | GlueUp, cited by claude-seo |
| 66% of PR practitioners track AI citations as a KPI | Study | BuzzStream 2026 |
| An HVAC firm lost ~80% of rankings after the March 2024 core update for city-swap pages | Case report (single site) | RicketyRoo, cited by claude-seo |
| Location pages need 60-70% unique content | Consensus (no Google figure) | claude-seo |

## Part 3. Google video notes, batches 8-32 (second pass, 2026-10-27)

### Conflicts resolved (Google documentation wins; newer Google statements win)
| Video statement | Documentation / newer statement | Resolution |
|---|---|---|
| Server location "isn't a geotargeting signal" (Google, 2022, "geographic location of a web server") | Managing multi-regional sites: server location can be a signal about the intended audience but is not definitive | Docs: treat it as a weak hint; use a ccTLD or clear local content (techniques M9, X33) |
| "LocalBusiness markup can feed knowledge panels but is not a rich result" (note-taker's comment on a 2020 Search Console video) | LocalBusiness doc and search gallery: "Local Business rich results", shown in the knowledge panel and carousels | Docs: it is a rich-result type (techniques K1) |
| "Build a website only when other channels can't meet your goals" (2014 series) | 2026 video (Gary Illyes and Martin Splitt): an owned site gives ownership, conversions and trust; people still check it for hours | Newer statement wins (techniques M10, X30) |

### Dated or unverified figures
| Claim | Label | Source |
|---|---|---|
| Verified, complete business listings are seen by users as "twice as likely" to be reputable | Google marketing statistic, 2019-2020; dated, not a ranking claim | Search for Beginners Ep 11; WMConf 2019 knowledge-panel talk |
| 85% of smartphone users had searched local info; 81% acted, 40% visited, 35% called | Google, 2014; dated | "Bring your local business online" #1 |
| Small content changes show in about 1-2 weeks | Google video opinion (John Mueller, 2025); timing varies by site | "SEO for small businesses" |
| Crash or injury photos may be blurred or filtered by SafeSearch | Caution: a note-taker's inference; Google's docs only say SafeSearch can show, blur or block explicit content. Not used in the procedure | 2023 SafeSearch video notes |
| Client reviews of a professional's past work are usually not delisted under the EU/UK right to be forgotten (future clients' legitimate interest) | Google, 2023; EU/UK only | Right to be forgotten interactive video |
