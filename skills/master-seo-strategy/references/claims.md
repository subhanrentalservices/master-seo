# Attributed claims (strategy)

Numbers said in the videos, attributed to whoever said them, with video ids. They are claims, not verified facts: many are self-reported, single-site anecdotes, dated, or come from the presenter's own tool (Ahrefs data on the Ahrefs channel; Exploding Topics/Backlinko for Brian Dean). Quote them as "X says/reports...", never as established fact, and never reuse them as a promise to a client or customer.

Audited 2026-10-26 against Google's documentation (google.md). Google's own statements come first below; where a video claim touches something Google documents, the note says so. Figures from claude-seo and marketing-skills are listed separately and are equally unverified.

## What Google itself states (documentation fetched 2026-10-26)

These are Google's statements about its own systems, not third-party measurements. Cite the page.
- Core updates happen "several times a year"; most sites "don't need to worry" about them. Wait at least a full week after a rollout ends before comparing; small drop example = position 2 to 4, large = 4 to 29 (core-updates, 2025-12-10).
- Recovery: some changes take effect in a few days, others several months; Google also makes smaller, unannounced core updates, so improvements can be rewarded between named updates (core-updates; section added 9 Dec 2025). The SEO starter guide says changes can take "a few hours" to "several months" and to wait "a few weeks" before judging (seo-starter-guide, 2025-12-10).
- Confirmed ranking updates 2023 to 2026-10-26: 27 on the Search Status Dashboard; rollout durations from 19.5 hours (March 2026 spam update) to 45 days (March 2024 core update) (ranking-updates-status-dashboard).
- Site diversity: generally no more than two listings from the same site in the top results; subdomains usually count as the same site (ranking-systems-guide).
- Word count: "No, we don't" have a preferred word count; no minimum or maximum content length for ranking (creating-helpful-content; seo-starter-guide).
- Third-party "reputation" or "authority" scores "don't correspond to any of Google's own signals" (Google blog, 5 Mar 2024). No third-party tool has access to Google's internal ranking or AI systems (ai-optimization-guide, 2026-07-10).
- Appearing in Google Search costs nothing (search-essentials).
- Link spam update: ranking benefit lost when spammy links are discounted "cannot be regained" (spam-updates).
- Clicks from results pages with AI Overviews are "higher quality" (users more likely to spend more time on site); Google gives no number (ai-features; Google blog, 21 May 2025).
- Google says the Generative AI performance report in Search Console rolled out to all websites as of 31 Aug 2026 (Google blog, 3 Jun 2026, note).

## Figures from claude-seo and marketing-skills (attributed, not verified against Google)
- claude-seo cites Ahrefs (Dec 2025): position-one CTR ~58% lower when an AI Overview is present; seoClarity: ~25% of top ChatGPT-cited URLs had no Google organic visibility.
- claude-seo says Google reported ~45% less low-quality unoriginal content in results after the March 2024 enforcement (not in the fetched Google docs; secondary reporting).
- claude-seo says Search Console impressions/average position were unreliable from 13 May 2025 to 27 Apr 2026 because of a logging issue. Not found in the fetched Google docs; check Search Console's Data anomalies page before relying on it or on trends across that window.
- claude-seo says Google News inclusion has been automatic since March 2025 and that sites like Forbes, WSJ, Time and CNN were hit under site reputation abuse in late 2024 (secondary reporting).
- claude-seo quality-gate heuristics: location pages warn at 30+, stop at 50+; programmatic pages warn at 100+, stop at 500+; flag < 40% unique content; batches of 50-100 with a 2-4 week watch. These are tool rules, not Google thresholds.
- marketing-skills heuristics: content mix 60% searchable / 30% shareable / 10% experimental; idea score weights 40/30/20/10; interviews: aim for 10, accept 5; High confidence needs 3+ independent unprompted sources. Its platform claims ("Facebook organic reach fell from ~20% to under 2%", "80% of B2B social leads come from LinkedIn") are unsourced.

## Google Search Central videos, batches 08-32 (attributed; added 2026-10-27)
Statements by Google staff in videos. Older figures are dated; none is a forecast for any site.
- Gary Illyes (2021): retrieval can collect up to a billion matching documents, a first pass cuts to about 1,000, then re-ranking adjusts scores; Google serves from more than 10 data centres holding copies of index shards.
- Gary Illyes (2021): the HTTPS boost's weight was cut back four or five times until it only broke ties; in Hindi-India it changed the order about 17% of the time. See the conflicts table.
- Paul Haahr via Gary Illyes (2019): a launch with a 6-to-5 win/loss ratio counts as good. Gary Illyes (2021): launches are tested on around 1% of users; about 4-5 algorithm changes in ~10 years were made specifically because of SEO gaming.
- Gary Illyes and John Mueller (2022): about five related reports from the industry can trigger an internal check for a Search Status Dashboard incident.
- Kenichi Suzuki and Gary Illyes (2022): Panda took close to two years to affect Japanese results.
- Duy, Google search quality (2021): about 40 billion spam pages detected a day; fewer than 1% of searches lead to spam; nearly 140 million Search Console messages sent in 2020. Google (2022): more than 10,000 search quality raters. Dated.
- Martin Splitt and John Mueller (2018-2019): about 130 trillion pages known (2016 figure), about 20 billion crawls a day, a Knowledge Graph of over 1 billion things and 70 billion facts, Discover over 800 million monthly users. Dated.
- Gary Illyes (2021) citing Marissa Mayer: a few hundred milliseconds of added delay noticeably cut search revenue. Anecdote.
- Aurora Morales (2021): after a copyright counter-notice you have about 10-14 days to show legal action has started; removing ad code from flagged inventory clears within about a week.
- Danny Weinberg and Emma Higham (2023): if a site is still misclassified by SafeSearch 2-3 months after fixes, use the review form.

## Conflicting or differing figures (side by side)

| Topic | Figure A | Figure B | Note |
|---|---|---|---|
| Share of content with no Google traffic | Ahrefs: over 96% (_RVG1pJlGNE) | Ahrefs: ~91% (wy_wFmwsuDk, oRGUdHlOqI0) | Different study versions/dates |
| Blog posts published per day | Sam: ~7.5M (cQmH8LH9p20) | Ahrefs: 4M+ (PoVYweKH4ck) | Different years |
| Exploding Topics monthly visits | Brian: 400,000+ (IkmPjeNKkBQ, llulQdW2ZXk) | Brian: 425k (lte-d42t8aQ) | Different dates |
| Backlinko monthly visits | Brian: 180,000+ (IkgLUo82eWg, older) and 300,000-426,496 at various dates (9Cu4EgGHKEw, bkI3zrNesBs, SwksMt9mE6Y, 4X4OgMV9dJs) | Brian: ~500,000 at sale (Kowie3IFnYs) | Growth over time; also "2 million visitors in a year" (b5-GZwJgdrY) |
| Exploding Topics newsletter size | Brian: ~90,000 subscribers, ~50% opens (4u_Z-9Ah2Wc, CDYIDUaLjaY) | Brian: 155,000+, ~25% of ARR (FCF1XtU5FcY) | Later video |
| Newsletter opens | Brian: 50%+ in Gmail Primary vs 30-something % in Promotions (GtP3LWjwMRs, CDYIDUaLjaY); plain "ET: date" subject 50% (ce8Q3pI9INY); Backlinko random-day sends stayed under 30% (Brian, newsletter videos; id not split out in the notes) | Noah Kagan: opens settle at 20-30% (ObrRgyu91Y4) | Single-list anecdotes |
| Quora test results | Sam: one answer sent ~48,000 users and 15,700 subscribers (i3nLJfZ8ZU4) | Sam: 48,000 visitors and 15,000 leads (rE8j6zFjKac) | Same test retold |
| Quora link performance | Relevant link drove ~39x the clicks (i3nLJfZ8ZU4) | Answer links get 30-40% CTR (rE8j6zFjKac) | Different metrics |
| Pinterest ad CPC | ~$0.26 (i3nLJfZ8ZU4) | ~$0.10 (rE8j6zFjKac) | Both dated |
| Facebook cost per click | Ahrefs paid ~15-30 cents (PoVYweKH4ck); Buffer ~7 cents (xn2XCFqREbU) | Brian's retargeting ~$0.50 (SwksMt9mE6Y) or $0.67 (b5-GZwJgdrY) | Different niches, years, targeting |
| Ahrefs blog traffic | Tim: grew ~15k → ~150k visits/month in ~2 years (chhuYT6jVPQ, SWW5KD-lV08, OcGODHvx_pA, jLGCSC1C2OQ) | Sam: ~300,000 monthly search visits worth $500,000+/month (rUjZ0GRIx6M); 2M+ Google visits in 3 months (MAikiySP5Yc) | Different dates |
| HTTPS as a ranking factor | Gary Illyes (2021) and Google (2020) videos: a small tie-breaking boost | Google docs, page-experience (2026-09-22): beyond Core Web Vitals, page experience aspects "don't directly help" rankings | Resolved for the doc: treat HTTPS as a user and trust requirement, not a ranking lever |
| Number of ranking signals | Martin Splitt (2019-2020): "over 200" | John Mueller, Gary Illyes, Martin Splitt (2020): no fixed countable list; docs: "hundreds of factors" (how-search-works) | Resolved for the doc and newer statement: no checklist of 200 (H32) |
| Results per site | Danny Sullivan (2023): generally no more than two, except brand queries; Martin Splitt et al. (2023): several from one domain when useful | Docs, ranking-systems-guide: generally no more than two, more "where our systems determine it's especially relevant" | Use the doc wording; brand queries are one example, not the rule |
| Core Web Vitals thresholds | SEO Mythbusting (Martin Splitt, Barry Schwartz, 2020): CWV are relative, no pass/fail | Docs, core-web-vitals: "good" targets (LCP 2.5 s, INP 200 ms, CLS 0.1); scores don't guarantee rankings | Resolved for the doc: aim for good, don't chase perfect scores |
| Spam reports | Duy (2021): report a spamming competitor | Gary Illyes, John Mueller and Martin Splitt (2020); John Mueller (2025): reports are used in aggregate to train detection, not acted on one by one | Newer statement wins: report, but expect no individual action |
| Chrome or click data in ranking | Martin Splitt (2020): not used the way people suspect; clicks are noisy | Later US antitrust testimony (NavBoost) | Docs silent: unconfirmed either way (google.md) |
| Spam-heavy TLDs | Gary Illyes (2023): Google may be wary of whole TLDs overrun by spam | Docs, seo-starter-guide: TLD matters only for country targeting | Not a ranking conflict: a trust and brand caution (T7) |
| Email list sizes | Backlinko list ~200,000 at sale (Kowie3IFnYs, CDYIDUaLjaY) | Bryan Harris: ~200,000 in ~4 years (doZQ1CbmC50) | Different people, consistent scale |

## Ranking timelines and content performance
- Ahrefs (study of ~2M pages/keywords): only 5.7% of new pages reach the top 10 within a year, mostly within 61-182 days; 0.3% for high-volume terms; nearly 75% never reach the top 100 in year one; the average top-10 page is 2+ years old and #1 almost 3; 22% of top-10 pages are under a year old (O75u6p2tD9E, BLdr0CNXZxs, Q3voFGCpws0, IcB9kF_aJgQ).
- Sam Oh claims a page-1 ranking within three days and 500-600 visits/month with zero links using the zero-referring-domain topic method (NKurQTHDcDc).
- Ahrefs says Google changes its algorithm 500-600 times a year (Fx0ks8KDj2s, btwC4zmewss, xsVTqzratPs) (Google's docs give no count; they say updates are continual, including smaller unannounced core updates); Sam says three 2019 core updates didn't change fundamentals (GywO1qN8J6Y).
- Panellists say 98% of organic traffic is intent-based (opinion) (hIE9ckHT2NE).
- Sam says a celebrity-net-worth site lost 65% of traffic after featured snippets; quotes voice-era Google stats (55% of teens, 41% of adults use voice daily) (zojOvpZ83gE).

## Google updates and risk
- Publishers interviewed by Ahrefs report losses of 75% (food blog; secondary sites 80%), ~85% (Retro Dodo: from a couple of million to ~200,000 monthly visits), 90-95% (fitness site, ~US$20,000/month) and 3.8M → 592k monthly visits (a "mega site") (BRN-LnrSdG0, fZdVtLY83ds, K8OGNNNOdGU, sM-5ed4q1Ys, _GB1GQ-JWzo).
- A presenter says they lost ~85% of traffic after buying PBN links (FrqVe7Rg454, e8wJBq6vOAI, xDxNZPBTaVg).
- Matt Diggity says everyone he knew in Chiang Mai lost their sites in Penguin (Cnj7oQwVDXo).
- Ahrefs says ~82% of Americans mostly trust Google results (FrqVe7Rg454); 72% of polled Twitter users believe Google deceives SEOs; Chrome has ~63% browser share; Rand Fishkin moved a result from page 2 to #1 in ~45 minutes on stage via crowd clicks (loophole closed) (uahBcx6vTf8).
- John Mueller (via Ahrefs) said social signals don't directly affect rankings (MAikiySP5Yc) (not stated in the fetched Google docs).
- Tim Soulo says Google "admitted" it tracks post-click behaviour; not confirmed as a ranking factor (chhuYT6jVPQ). Google's ranking systems guide doesn't list click or dwell signals; leak and DOJ-testimony details (NavBoost) are not in Google's documentation.

## SEO economics and market
- Ahrefs cites Smart Insights' average SEO ROI of 2,200%; SEO leads close 8.5x more often than outbound; Google's revenue more than doubled 2006-2008 (IcB9kF_aJgQ).
- Ahrefs quotes average SEO costs ~$134/h agency retainer, $122/h consultant, $68/h freelancer (-XYtBGifGxY); its survey of 357 SEOs found 50% charge $75-200/hour (1BgBS-4CJd4).
- Sam says the SEO industry approaches $80 billion (JJu-Am3wxS8).
- Sam cites: 72% of consumers who do a local search visit a store within 5 miles; ~5B Google searches a day; search drives 10x more traffic to shopping sites than social (V2Kdl9Kuhio).
- Sam says a sale takes 8-60 touchpoints; the example content pipeline produces 14 posts/week (30 once scaled) (cQmH8LH9p20).
- Sam says Ahrefs had ~50 staff (9 in marketing), grows ~50% a year (partly content), US$40M ARR in 2018 (eedeyfy_B-Q, 4XrtVkhOBfQ, 9fglNtHmc8I); the blog ran on two in-house writers plus two freelancers, rarely more than one post a week (SWW5KD-lV08, OcGODHvx_pA).
- Chris Dreyer says US$32M revenue last year with 200+ law-firm clients (QZXh4TMm58A).
- Steve Toth says one LinkedIn post won a US$5,000/month client; he reached US$50,000/month; 99% of agency leads come via the website and ~90% now ask about AEO (tKc0sqQycYg).

## Niche, affiliate and site sales
- Sam says golf affiliate modifiers show nearly 2M US monthly searches, nearly 1M at KD ≤ 20; "bed frames" affiliate keywords total 130,000+ US monthly searches (iccsLJmylJQ, nAvXcDnKRdU).
- Sam says sleepfoundation.org gets 5M+ monthly visits, nearly 90% from search; a Flippa example earns ~3 cents per pageview (rUjZ0GRIx6M).
- Sam says he bought a mom blog for ~$6,000, earned ~$1,000/hour of work over its life and sold at a profit; AdSense pays publishers 51-68% of revenue (M8dythS5nDs).
- Brian says Backlinko had ~500,000 visitors a month and a ~200,000-person list at sale; the sale took about three months; the buyer only asked about list size and engagement; almost half of recurring revenue came from email (Kowie3IFnYs, iumttovQB9Y).

## Email and newsletters
- Brian says the newsletter format added 30%+ MRR (LQvmjK3QI50); 150 issues without a miss, no paid ads (CDYIDUaLjaY).
- Brian says Tim Ferriss' newsletter went from zero to a million subscribers in a few months (NSD6tkRkrTI).
- Brian says one tweet got 340 clicks vs 13,000+ from the same newsletter announcement (4X4OgMV9dJs); plain newsletters got ~3x the average click rate (bkI3zrNesBs).
- Noah Kagan says AppSumo makes 90% of revenue through email; 40-50% of confirmed giveaway entrants became good customers (ObrRgyu91Y4).
- Bryan Harris says ConvertKit ran 142 partner webinars in 2016 and grew to $1M+ MRR (doZQ1CbmC50).

## Promotion, social and paid
- Brian says the homepage-as-landing-page change 10x'd Backlinko sign-ups (VemBHbacmr4); his video squeeze page converts at 21.7%, ~10x any other page (YNKdFJog8Fo).
- Brian says the thank-you-page follow button gained ~20,000 Twitter followers; a LinkedIn repost got 3,800 views (bkI3zrNesBs).
- Brian says one list post got 18,000+ shares and 331,000 visits; one podcast episode sent 984 visitors (IkgLUo82eWg).
- Brian cites BuzzSumo: list posts get 6x the shares of how-tos; 3,000+ word posts get 208% more shares (IkgLUo82eWg) (dated, see techniques H4).
- Brian cites a Sheffield University study that design shapes first impressions more than content (4X4OgMV9dJs, 8wNTbifE8QU).
- Sam says the SEO tips post earned 9,300+ shares via snippets (rE8j6zFjKac, JV5GQxLDZ70).
- Sam says ~US$17,000 Pinterest ad spend earned ~2.5x in commissions (i3nLJfZ8ZU4).
- Brian Peters (Buffer) says Facebook ads drove 125,000+ blog clicks reaching 1.2M people in six months; Instagram Stories ads got 2,000+ podcast clicks at ~11 cents (xn2XCFqREbU).
- Ahrefs says Quora had 300M monthly uniques (2018) (PoVYweKH4ck).
- Ahrefs says decent Instagram engagement is roughly 2-7%; fake engagement costs about half a cent (zEgOI1rNlyc).
- Ahrefs says a large static billboard quote was ~$25,000 for 4 weeks; its free SEO course has 3.5M+ views (5EMX4iCK9Xc).
- Sam says ~$200,000 moved from Google/Facebook ads to creator sponsorships in Dec 2021, ~$400,000 more in 2022, ~$100,000 on conferences; total ~$838,875 (UXL3K1eD75E).

## Case studies
- Ahrefs says Inspired Taste has 7M sessions/month (10M in Q4) and 25% returning users (J0lLvVYahNY).
- Ahrefs says the Ryan Trahan challenge raised over $11M and the e-bike brand pledged $600,000+ (rgU7IbrFo8o); Pop Mart reached ~$40B valuation (RXv3zcO76Uo); Groupon fell from $16B+ at IPO to ~$394M (jx8NUpy5R6s).
- Sam says Jell-O's free recipe book helped reach $1M+ sales by 1906; Superdrug's campaign earned 837 linking sites; the cars.com loan calculator has 570+ linking sites and 100,000+ Google visits a month (4XrtVkhOBfQ).

## Roadmap to 100,000 visitors a month (reel, 25 Dec 2026)
- Ghulam Ali: at least one year, and not without backlinks. Seven steps: topical map; rewrite existing pages before new ones; 90-day calendar from rivals, tools and Search Console with easy keywords first; 100-200 programmatic pages with unique content and template; 3-5 free tools in a market gap; 20-50 commercial pages (landing, alternative, comparison); weekly work on content and internal links.
- Verdict: the order fits Google's advice (improve what exists, stay on topic). The page counts are the presenter's; Google publishes none, and its scaled-content policy applies to step 4. A site that already has hundreds of built pages should release them slowly instead of adding more.
