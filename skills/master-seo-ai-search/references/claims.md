# AI search: attributed numeric claims

These are claims made in the videos, not verified facts. Cite them as "Ahrefs reports..." or "Brian Dean cites...". Most are Ahrefs' own studies (often run with Ahrefs' own tools such as Brand Radar) and are correlations, not proof of cause. Figures shift quickly; recheck before relying on one. Where videos disagree, both figures are shown side by side.

**Checked 2026-10-26 against Google's documentation.** No figure below appears in Google's docs. Google publishes no AI citation statistics; its only quantitative statements are dates (see `google.md`). Google warns that no third-party tool has access to its internal ranking or AI systems (AI optimization guide; third-party SEO guidance, 5 Jun 2026), so treat every figure here as a vendor or practitioner claim. Additions from claude-seo and marketing-skills are in the section "Added 2026-10" at the end.

## Google statements that replace or qualify video claims

| Video claim | Google's documentation | Use |
|---|---|---|
| FAQ rich results "limited to a few authoritative sites" | FAQ rich results stopped showing 7 May 2026; docs removed 15 Jun 2026 (changelog) | Google |
| "Slow pages are dropped from real-time retrieval" | Google lists page experience as a best practice; says nothing about dropping slow pages from AI retrieval | Label as Ahrefs claim |
| "ChatGPT's crawler doesn't render JS" | Google processes JS if not blocked (AI optimization guide); silent on third-party crawlers | Server-render anyway (conservative) |
| AIO clicks: CTR loss 35-58% (Ahrefs) | Google: clicks from AI-Overview result pages are "higher quality", with users spending more time on site (AI features; blog May 2025) | Show both; Google gives no CTR figure |
| Word count correlates 0.04 with citation | "There's no ideal page length" (AI optimization guide) | Consistent |

## Conflicting figures (side by side)

| Topic | Figure A | Figure B | Notes |
|---|---|---|---|
| CTR loss for the #1 result when an AI Overview appears | ~35% (April study) (EJj4CpzawPI, KjK5-L-wDVg, Qs_p21vLp1A, tiW6xRYSXmM) | ~58% (rerun, Dec 2025) (MLKgbeDeCxU, uza9GX0E2mw, J0lLvVYahNY, tiW6xRYSXmM) | Same Ahrefs research line; the later rerun is higher. Inspired Taste separately reports clicks fell 58% (J0lLvVYahNY). |
| Share of AIO citations from top-10 organic pages | 76% (58MR03s0ev8, uza9GX0E2mw) | ~38% (newer study) (LXdtraYM1dg, W3Fq5wiAAcw) | 14% of cited pages don't rank in the top 100 (same sources). Treat the newer figure as more current. |
| "Strongest factor" for AI visibility | Branded web mentions correlate 0.664 with AI Overview visibility, above backlinks, RDs and DR; 75,000 brands; brand-topic association ranked #1 of 11 signals (SIXVq28jTc4, vJHsyq_dbso, uza9GX0E2mw, gReszNnykpg, LIP9f_VI6qE, SRlfk1ufZ1o, 8S4ewSQPs8s, tiW6xRYSXmM) | YouTube mentions correlate 0.737 with ChatGPT visibility, "the strongest factor studied" (58MR03s0ev8, _b_cTpLHMTM) | Different platforms (AIO vs ChatGPT). Mentions on highly linked pages correlate 0.7 with AIO appearance (vJHsyq_dbso). |
| AI traffic conversion at Ahrefs | AI was 0.5% of visits but 12.1% of sign-ups, 23x organic's rate (June 2025) (58MR03s0ev8, MLKgbeDeCxU, JS5gKesQFzM) | ~3% of conversions self-reported AI as the source (9TpyYFcAhmk) | Different measures (referrer vs self-report). |
| Google vs AI chatbot traffic | Google sends ~210x more traffic than AI; AI referrals average ~0.25% of a site's traffic (Y_QrXGeNfQU) | Google sends ~345x more than AI chatbots (EJj4CpzawPI) | Different dates/samples. |
| ChatGPT scale vs Google | ChatGPT has 900M weekly users and ~12% of Google's search volume (MLKgbeDeCxU, uza9GX0E2mw) | Google gets ~5 trillion searches a year, ~100x ChatGPT conversations (Sam, _s2h7X-c2jE) | Different definitions (searches vs conversations). |
| Fake-brand misinformation test | Gemini/Perplexity repeated planted misinformation in 37-39% of answers; ChatGPT under 7% and cited the official FAQ in 84% (Y_QrXGeNfQU, uza9GX0E2mw) | Perplexity, Gemini, Grok, Copilot and AI Mode repeated planted claims; ChatGPT cited the official FAQ; Claude declined to confirm the brand existed (XLLG-wwv5ok) | Same experiment, reported at different detail. |
| Deep-research fan-out | ChatGPT deep research reportedly ran 420 searches for one prompt (58MR03s0ev8) | "Hundreds" in deep research mode (n97sCCcoCvs) | Consistent in direction. |
| Sites blocking AI crawlers | 5.9% of 140M sites block GPTBot (58MR03s0ev8, RyJYGpVyl0o, gReszNnykpg) | ~5.9% of websites "accidentally" block ChatGPT's crawlers (_f8cZib2Sc8) | Same number; the second framing assumes the blocks are accidental. |

## How AI search retrieves

- Average prompt triggers 9-11 fan-out queries, up to 28 (Seer Interactive research, cited by Ahrefs) (58MR03s0ev8, W3Fq5wiAAcw, uza9GX0E2mw, RwKKLnyXCig, n97sCCcoCvs).
- Over 95% of fan-out queries have zero search volume (58MR03s0ev8, RwKKLnyXCig).
- Training data refreshed roughly every 6 months (uza9GX0E2mw, W3Fq5wiAAcw).
- Prompts are about 5x longer than keywords (RwKKLnyXCig, uza9GX0E2mw).

## AI Overviews

- AIOs appear on ~21% of keywords and ~58% of question queries; 99.9% of AIO keywords are informational (58MR03s0ev8, b8PyeJOE--Y).
- Over 45% of AIO citations change on refresh, about every 2 days (6NFei1FbytM, b8PyeJOE--Y).
- From about 3 Nov 2025, product names in "best X" AIOs link to new Google searches (6NFei1FbytM, i8-pTvf15uM).
- Clicks to informational pages dropped 30% or more in some cases (ke-53zivOaw).
- Yelp is mentioned in tens of thousands of AI Overviews (iXUel633tAk).

## Citations, platforms and sources

- Only ~28% of AI mentions include a link: Perplexity 51.6%, AI Mode 36.8%, ChatGPT 26.9%, AIO 10.7% (SIXVq28jTc4, uza9GX0E2mw).
- Only 7 of the top 50 cited domains appear on all of AIO, ChatGPT and Perplexity; 86% of top cited sources are unique to each assistant (LXdtraYM1dg, uza9GX0E2mw, gReszNnykpg, tiW6xRYSXmM, Dkemv18SwZQ).
- Median DR of ChatGPT's top cited pages is 90 (LXdtraYM1dg).
- 28.6% of Perplexity citations rank in Google's top 10 vs 8-10% for ChatGPT (LXdtraYM1dg, gReszNnykpg).
- AIO vs AI Mode citation overlap 13.7% despite 86% semantic similarity; AI Mode cites Quora 3.5x more (gReszNnykpg, uza9GX0E2mw).
- YouTube is the most cited domain in AI Overviews/Google's AI features, ~5.6% of AIO citations (58MR03s0ev8, _b_cTpLHMTM, LXdtraYM1dg, Qmi_oR2-YiE).
- GPT-4/OpenAI trained on 1M+ hours of YouTube transcripts (58MR03s0ev8, _b_cTpLHMTM).
- Athlean-X videos appear for 6,000+ fitness queries in AI Overviews and 15,000+ in AI Mode (Qmi_oR2-YiE).

## Content and freshness

- Word count correlates 0.04 with citation; 53.4% of cited pages are under 1,000 words (174,000+ AIO-cited pages) (5OccF4g0UKI, 58MR03s0ev8, JMh3A6bEvzQ).
- 43.8% of ChatGPT-cited pages are lists, comparisons or reviews (vJHsyq_dbso, 58MR03s0ev8).
- AI-cited content is 25.7% fresher than organic results (17M citations, 7 platforms) (58MR03s0ev8, gReszNnykpg, uza9GX0E2mw, JMh3A6bEvzQ).
- 89.7% of ChatGPT's top-cited pages were updated in 2025; 76% within the last 30 days (58MR03s0ev8, uza9GX0E2mw, JMh3A6bEvzQ).
- A refreshed page's AI citations rose within days (exact figure garbled in the transcript) (SRMT6tR2aT0).

## Traffic, growth and conversion

- AI traffic grew 9.7x in a year (58MR03s0ev8, Y_QrXGeNfQU).
- Vercel reportedly sees 10% conversion from AI traffic; Tally reportedly gained ~$1M ARR from AI (JS5gKesQFzM).
- Ahrefs was mentioned 7,470 times across 2,309 pages in AI search without trying (MLKgbeDeCxU).
- Brian Dean cites an unnamed survey: half of 1,000 B2B SaaS buyers start research in AI tools, and 87% say AI changed their vendor choice (RFcs7_Mn8vk).

## Case studies

- Inspired Taste: clicks fell 58% after AIOs; their tracker found 34 wrong ("Frankenstein") AI answers out of 393 (J0lLvVYahNY).
- An e-bike brand's ChatGPT impressions rose ~170x (about 4,000 to ~700,000) after a creator series (rgU7IbrFo8o).

## Reddit and UGC

- Panellists mention a reported $60M Google-Reddit data deal (hIE9ckHT2NE).
- Sam (Ahrefs) says Reddit grew its Google traffic ~10x to nearly 1B visits a month (vE_A4IhmkKQ).

## Pre-AI zero-click baseline

- About 80-90% of "km to miles" searches get no click (MAikiySP5Yc, xsVTqzratPs).

## Added 2026-10 (claude-seo and marketing-skills; all third-party, label as claims)

### Citation sources and position
| Claim | Source (as reported) | Notes |
|---|---|---|
| ~92% of AI Overview citations come from top-10 pages, but ~47% from pages below position 5 | claude-seo (seo-geo, third-party study) | Conflicts with Ahrefs' 76% and ~38% (table above): different samples and dates. Show all three; trust none alone |
| AI Mode is weakly rank-correlated; ~9 domains cited per query | Ahrefs via claude-seo | |
| AIO and AI Mode reach the same conclusion ~86% of the time but share URLs only 13.7% | Ahrefs (540K query pairs) via claude-seo; also gReszNnykpg | Score them as separate surfaces |
| ChatGPT: Wikipedia ~47.9%, Reddit ~11.3% of citations; Perplexity: Reddit ~46.7% | One study cited by claude-seo | Before the reported Aug 2026 ChatGPT shift (below) |
| Only ~11% of domains are cited by both ChatGPT and AIO for the same query | claude-seo | Consistent with Ahrefs' "86% unique" |
| ~44% of AI citations come from the first 30% of a page | SE Ranking via claude-seo | Supports answer-early writing; no fixed length implied |
| Content updated within 3 months is ~3x more likely to be cited; pages left 6+ months lose citations | SE Ranking (1.3M citations) via claude-seo | Real updates only (Google: no fake freshness) |
| Pages with images, video or charts: ~156% higher selection | claude-seo | Correlation |
| ChatGPT cites pages updated within 30 days ~3.2x more | marketing-skills | Same caution |

### Format volatility (Aug-Oct 2026 snapshots)
| Claim | Source | Notes |
|---|---|---|
| After a ChatGPT model update (Aug 2026), listicles fell from 15.77% to 7.80% of ChatGPT citations (-50.5%); comparison pages from 9.08% to 6.17% (-32.1%) | Peec AI data via Tomek Rudzki and Lily Ray (marketing-skills) | Background fan-outs shifted to `site:` and "official" searches |
| ChatGPT's Aug 2026 retrieval change nearly removed Reddit as a source | Practitioner reports (marketing-skills) | Conflicts with older "Reddit favoured" claims (T4, T6): newer and narrower (ChatGPT only) |
| Business-owned sites are ~60% of Gemini citations | Practitioner report (marketing-skills) | |
| LinkedIn citations on ChatGPT fell ~36% mid-August 2026; `/pulse/` articles -86% and `/posts/` +74% (May-Oct) | Ahrefs data pull 2026-10-02 (marketing-skills) | |

### Recommendation vs citation, attribution
| Claim | Source | Notes |
|---|---|---|
| Self-promotional listicles earned 323 AIO citations; in 224 (69%) the answer recommended competitors | Lily Ray, 100-query B2B study, spring 2026 (marketing-skills) | Single study |
| After a ChatGPT recommendation, only ~9% of the next week's extra visits arrived as visible AI referrals | SimilarWeb (marketing-skills) | Most arrive as branded search or direct |
| Practitioner: a concrete "4-8 weeks" statement on an implementation page plus founder posts shifted a repeated AI objection over 1.5-2 years | marketing-skills anecdote | Anecdote |

### Reach and adoption
| Claim | Source | Notes |
|---|---|---|
| AI Overviews 2.5B+ monthly users; AI Mode 1B+; ChatGPT ~900M weekly users; Perplexity 500M+ monthly queries | Third-party I/O reporting (claude-seo) | ChatGPT's 900M matches Ahrefs (table above) |
| AI-referred sessions +527% Jan-May 2025 | SparkToro (claude-seo) | Compare with Ahrefs' 9.7x in a year |
| ~3-5% of sites have AI-specific robots rules | claude-seo | Compare with Ahrefs' 5.9% blocking GPTBot |

### llms.txt evidence
| Claim | Source | Notes |
|---|---|---|
| 1 of the 50 most AI-cited domains had an llms.txt | SE Ranking (claude-seo) | |
| ~0.1% of AI-bot requests hit `/llms.txt` | OtterlyAI logs (claude-seo) | |
| Google Search ignores llms.txt; it neither helps nor harms | Google AI optimization guide (note added 15 Jun 2026) | **Google statement, not a claim** |

### Do not quote (no traceable method; see avoid.md A18-A19)
- "Single H1 gives 2.8x citations"; "87% of ChatGPT-cited pages use one H1"; "AI traffic converts 6-27x"; "1,500-2,500 words is optimal"; "60% of searches end without a click"; "proper schema shows 30-40% higher AI visibility"; Princeton GEO "+40% cite sources / +37% statistics" as a live-engine method.

## Added 2026-10-27 (second pass, Google video notes batches 8-33)

### Google statements from videos (not docs)
| Statement | Source | Notes |
|---|---|---|
| AI Mode queries are nearly three times longer than traditional queries. | John Mueller, Q4 '25 Search Console update video, 2025 | Compare Ahrefs' "prompts ~5x longer than keywords" (above): different baselines (AI Mode queries vs chatbot prompts). |
| Visitors arriving from AI formats are more engaged (longer time on site), probably because they had context before clicking. | Danny Sullivan, 2025 | Matches the AI-features doc ("higher quality" clicks). |
| Commodity facts (event times, puzzle answers) are answered directly from feeds and AI, so that traffic can vanish. | Danny Sullivan, John Mueller, 2025 | Supports T8/T45. |
| Most AI-built sites Google's team has looked at "just work" in Search. | John Mueller, 2026 | Anecdotal (T69). |
| AI crawlers were seen fetching a sitemap and RSS feeds in server logs. | John Mueller, 2026 | One site's logs (T70). |

### Conflicts and checks resolved
| Item | Resolution |
|---|---|
| Video (Q2 '26 news): Generative AI performance reports roll out gradually from June and reach all sites "by October 2026". Google blog/docs: rolled out to all sites 31 Aug 2026. | Docs win: keep 31 Aug 2026. |
| Note on a 2019 video: "Search Console has no separate assistant report; AI traffic is inside normal web data". | Partly dated: AI-feature data is still inside Performance (Web), and since June 2026 the separate Generative AI report shows AI-feature impressions (blog 3 Jun 2026). Skill already reflects this (T48). |
| Note-taker's comment (batch 25): Google's AI-features doc names `nosnippet`, `max-snippet`, `max-image-preview` and noindex for limiting AI use. | Checked against `googledocs/ai-features.md` and `robots-meta-tag.md`: the AI-features doc names `nosnippet`, `data-nosnippet`, `max-snippet` and `noindex`; `max-image-preview` is not named for AI features. Not added as an AI control. |
| Note-taker's comment (batch 33): Google-Extended opts out of Gemini training and grounding without affecting Search. | Verified: AI-features doc ("limit AI training and grounding in some of Google's other systems") and docs changelog. |
| Notes (batches 12, 21, 31): AIO appearances count in the Web search type; Google-Extended separate from Search crawling; `nosnippet`/`data-nosnippet` apply to AI features. | Verified against `ai-features.md`; already covered (google.md, T44). |

## Reels, batch 38 (2026-11-04)
- "Google just told us how to rank on AI" (Muhammad Moeen, 3 Nov 2026): Google's page says the opposite of a special recipe: "specific optimization isn't required for AI Overviews and AI Mode"; a page must be indexed and snippet-eligible, "There are no additional technical requirements" (developers.google.com/search/docs/appearance/ai-features, updated 2025-12-10, read 2026-11-04). The 8 tips are sound general practice; "100-150 words per section" and "word-for-word headings" are the creator's rules of thumb.

## Reel, batch 40 (2026-11-05): "Google AI Overviews ranking 100%" (Ghulam Ali, @ghulam_ali_seo, 4 Nov 2026, 55 s)
- Claim: "Any keyword can rank in AI Overviews": search the keyword, open every page the AI Overview cites, give Claude the AI answer, those pages and your page, ask for the gaps, implement them. Verdict: the method is sound as a coverage check; "any keyword" and "100%" are not supported. Google (Search Central, "AI features and your website"): no extra requirements or special optimisation; the same SEO best practices apply; a page must be indexed and eligible to be shown with a snippet; AI Overviews use query fan-out across subtopics, so covering the subtopics the cited pages cover is a reasonable way to become a candidate, never a guarantee. Google's spam policies (scraped content) and helpful-content guidance (original information, not rewriting others) rule out copying the cited pages. Tested on a client site: 4 searches; real gaps were small (warranty FAQ, link to the after-crash guide); for "accident repair centre with towing Dandenong" the AI Overview cited only directories (Yellow Pages, Yelp, MapQuest, White Pages), so the fix there is listings.
- Batch 40 follow-up (live check, 26 searches, 2026-11-05): 14 of 26 AI Overviews were Maps lists of 3 businesses (no web citations), so the reel's page method only applies to web-cited answers; for Maps-list answers reviews and the Business Profile decide. Of the 8 web-cited searches, the site was cited in 2 at the start.
