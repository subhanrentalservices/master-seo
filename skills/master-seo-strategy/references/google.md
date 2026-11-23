# What Google says about SEO strategy, quality, updates and spam

Short paraphrases of Google's own documentation, fetched 2026-10-26. Each entry gives the page URL and the "last updated" date shown on the page (blog posts: publish date). Google's documentation is the referee for this skill: where a video, claude-seo or marketing-skills says otherwise, this file wins. Re-check a page when its date changes (docs changelog: https://developers.google.com/search/updates).

## Quality and helpful content

**Creating helpful, reliable, people-first content** — https://developers.google.com/search/docs/fundamentals/creating-helpful-content (2026-10-05)
- Ranking systems aim to prioritise helpful, reliable content made for people, not to manipulate rankings.
- Self-assessment: originality, completeness, insight beyond the obvious, added value over other results, non-exaggerated titles, bookmark-worthy, no sloppy production; not mass-produced or outsourced to many creators so pages lack care. Expertise questions: clear sourcing, author background, written or reviewed by someone who knows the topic, no easily verified errors. Ask unaffiliated people to assess too; audit which pages and query types dropped.
- People-first signs: an audience that would value it if they came directly; first-hand expertise; a primary purpose; readers learn enough to reach their goal and leave satisfied.
- Warning signs: made mainly for search visits; lots of content on many topics; extensive automation; summarising others; trend-chasing; writing to a word count ("No, we don't" have one); entering a niche without expertise for traffic; promising answers that don't exist; changing dates without substantial change; adding/removing lots of content to seem fresh ("No, it won't").
- E-E-A-T: systems use a mix of factors aligned with it; trust matters most; YMYL topics get more weight. E-E-A-T itself isn't a specific ranking factor. Raters don't control rankings.
- Main content attributes raters judge: effort, originality, talent or skill, accuracy (YMYL must match expert consensus). Interactive tools, UGC, tabbed sections and headings can be main content.
- Who/How/Why: accurate bylines where expected, linked to author info; fabricated profiles (AI headshots, made-up names, false credentials) are deception. Explain how content was made, including automation, where readers would ask. The "why" should be helping people; automation used mainly to manipulate rankings breaks the scaled content policy.

**Guidance on using generative AI content** — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content (2026-10-01)
- Generating many pages without added value may violate scaled content abuse. Fact-check all AI output, including titles, meta descriptions, structured data and alt text. Give context on how content was created. Merchant Center: AI images need IPTC TrainedAlgorithmicMedia; AI product data labelled separately. Points to rater guidelines sections 4.6.5 and 4.6.6.

**Google Search's guidance about AI-generated content (blog)** — https://developers.google.com/search/blog/2023/02/google-search-and-ai-content (8 Feb 2023)
- Quality matters, not how it's produced; AI used mainly to manipulate rankings is spam; AI gives no special gains; bylines where readers would ask "who wrote this?"; giving AI an author byline is "probably not the best way".

**Search Essentials** — https://developers.google.com/search/docs/essentials (2025-12-10)
- Three parts: technical requirements, spam policies, key best practices. Appearing in Search costs nothing. Meeting everything doesn't guarantee crawling, indexing or serving. Best practices include people-first content, the words people search in prominent places, crawlable links, telling people about your site and being active in communities.

**SEO starter guide: things not to focus on** — https://developers.google.com/search/docs/fundamentals/seo-starter-guide (2025-12-10)
- Ignored or minor: meta keywords; keyword stuffing (spam); keywords in domain/URL ("hardly any effect" beyond breadcrumbs); TLD (only for country targeting); content length (no target); subdomains vs subdirectories (business choice); PageRank is one signal of many; no duplicate-content "penalty" (copying others is different); heading order/count; E-E-A-T is not a ranking factor. Changes take hours to months; wait a few weeks to judge.

**Page experience** — https://developers.google.com/search/docs/appearance/page-experience (2026-09-22)
- No single page experience signal. Core Web Vitals are used by ranking systems; other aspects (HTTPS, ads, interstitials, distinguishing main content) don't directly raise rankings but align with what systems reward. Don't chase perfect scores for SEO alone.

**Byline dates** — https://developers.google.com/search/docs/appearance/publication-dates (2025-12-10)
- Show a visible, labelled published/updated date; Google uses several factors; don't use future dates or event dates as the page date.

## Ranking systems and updates

**How Google Search works** — https://developers.google.com/search/docs/fundamentals/how-search-works (2025-12-18)
- Fully automated: crawling, indexing, serving. Google doesn't accept payment to crawl more often or rank higher. No guarantee of crawling, indexing or serving even when Search Essentials is followed. Indexing clusters duplicates and picks a canonical; low content quality, robots meta rules and site design can block indexing. Relevance uses hundreds of factors, including location, language and device. A page can be indexed yet not shown (low quality, robots meta rules preventing serving).

**A guide to Google Search ranking systems** — https://developers.google.com/search/docs/appearance/ranking-systems-guide (2025-12-10)
- Systems work mainly at page level; site-wide signals and classifiers also contribute. Named systems include BERT, deduplication, exact match domain (no extra credit for query-matching domains), freshness ("query deserves freshness"), link analysis/PageRank, local news, neural matching, original content, removal-based demotions, passage ranking, RankBrain, reliable information, reviews, site diversity (generally max two listings per site; subdomains usually same site), spam detection (SpamBrain). Retired into core: helpful content (March 2024), Panda (2015), Penguin (2016), Hummingbird.

**Core updates and your website** — https://developers.google.com/search/docs/appearance/core-updates (2025-12-10)
- Broad changes several times a year, not targeting sites; most sites needn't worry. Procedure: confirm rollout complete on the Search Status Dashboard; wait a full week; compare a week after with the week before; small drop (2 to 4) needs no drastic action; large drop (4 to 29) needs a whole-site self-assessment; analyse search types separately. Avoid quick fixes; improve meaningfully; deleting is a last resort (wanting to delete whole sections suggests they were made for search engines). Effects take days to months; smaller unannounced core updates can reward improvements at any time (added 9 Dec 2025); no guarantee of impact.

**Debugging drops in Google Search traffic** — https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops (2025-12-10)
- Causes: algorithmic update, technical issues, security issues, spam/manual action, seasonality and changing interest, site moves. Check Data anomalies. Use 16 months, compare periods, split by search type, average position only as a hint, pages table sorted by clicks difference; site-wide → Page indexing; a group → URL Inspection. Impressions flat but clicks down → titles, snippets or richer competing results. Use Google Trends to separate market demand from site problems.

**Spam updates** — https://developers.google.com/search/docs/appearance/spam-updates (2025-12-10)
- SpamBrain is improved periodically; affected sites should review the spam policies; recovery can take months. After a link spam update, lost link credit can't be regained.

**Reviews system** — https://developers.google.com/search/docs/appearance/reviews-system (2025-12-10)
- Rewards first-party review content with insightful analysis and original research by experts or enthusiasts; page-level, but site-wide where a site has a lot of review content; updates are no longer announced (since Nov 2023).

**Search Status Dashboard: ranking updates** — https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history (latest entry: September 2026 spam update, ended 8 Oct 2026)
- Core: Mar 2023, Aug 2023, Oct 2023, Nov 2023, Mar 2024 (5 Mar - 19 Apr), Aug 2024, Nov 2024, Dec 2024, Mar 2025 (13-27 Mar), Jun 2025 (30 Jun - 17 Jul), Dec 2025 (11-29 Dec), Mar 2026 (27 Mar - 8 Apr), May 2026 (21 May - 2 Jun). Discover core: Feb 2026 (5-27 Feb, US English). Spam: Oct 2023, Mar 2024, Jun 2024, Dec 2024, Aug 2025 (26 Aug - 22 Sep), Mar 2026 (24-25 Mar), Jun 2026 (24-26 Jun), Aug 2026 (18-21 Aug), Sep 2026 (24 Sep - 8 Oct). Helpful content: Sep 2023 (last). Reviews: Feb, Apr, Nov 2023 (last announced). Ranking bug incidents: Oct 2023 (Discover) and 15-20 Aug 2024. Times are US/Pacific.

## Spam policies

**Spam policies for Google web search** — https://developers.google.com/search/docs/essentials/spam-policies (2026-08-28)
- Spam includes attempts to manipulate rankings or generative AI responses in Search; policies apply to AI responses too (clarified 15 May 2026).
- Policies: cloaking; doorway abuse (region/city pages funnelling to one page; substantially similar pages closer to search results than a browsable hierarchy); expired domain abuse; hacked content; hidden text/links (accordions, tabs, sliders, tooltips, screen-reader text are fine); keyword stuffing (incl. blocks of city names); link spam (buying/selling, product-for-link, excessive exchanges, automated links, required links in ToS, unqualified ads, advertorials and guest posts/press releases with optimised anchors, low-quality directories, widget and footer links, forum signatures, low-value content made for links; paid links are fine with rel="sponsored"/"nofollow"); machine-generated traffic (incl. scraping results for rank checking without permission); malicious practices (incl. back-button hijacking); misleading functionality; scaled content abuse (AI or other tools, scraping, stitching, multiple sites to hide scale, nonsense with keywords; exclude such content from Search); scraping; site reputation policy; sneaky redirects; thin affiliation; user-generated spam. Other demotions: legal removals, personal information removals, policy circumvention (new subdomains/subdirectories/sites to keep violating), scam and fraud.
- Site reputation policy: third-party content (users, freelancers, white-label, non-employees) published mainly to exploit the host's ranking signals. Not violations by themselves: wire services, syndicated news, UGC sites, editorial columns, advertorials meant for readers, qualified affiliate links. Review factors: presentation consistency, quality vs the main domain, stated authorship and responsibility, duplication across sites. From 30 Aug 2026: manual actions affect results outside the EEA; inside the EEA the section may be ranked separately instead.

**March 2024 core update and new spam policies (blog)** — https://developers.google.com/search/blog/2024/03/core-update-spam-policies (5 Mar 2024; updated 26 Apr and 4 Jun 2024)
- Helpful-content signals folded into core ("no longer one signal or system"). New policies: expired domain abuse (an old domain for a new original site is fine), scaled content abuse (applies to humans, automation or both), site reputation abuse (effective 5 May 2024). Third-party "authority" scores don't correspond to Google signals.

**Updating the site reputation abuse policy (blog)** — https://developers.google.com/search/blog/2024/11/site-reputation-abuse (19 Nov 2024; updated 6 Dec 2024, 21 Jan 2025)
- No amount of first-party involvement makes exploiting host signals acceptable. Freelance and affiliate content alone aren't violations. Moving content to a subdomain/subdirectory doesn't fix it and may be circumvention; don't redirect moved content; nofollow links to it. Google may also treat starkly different sections as standalone sites (not a penalty).

**Update to the Site Reputation Policy (blog)** — https://developers.google.com/search/blog/2026/08/update-site-reputation-policy (28 Aug 2026)
- EEA-specific enforcement from 30 Aug 2026; reconsideration and mediation options.

**Back button hijacking (blog)** — https://developers.google.com/search/blog/2026/04/back-button-hijacking (13 Apr 2026)
- Interfering with browser history so users can't go straight back is a malicious practice; enforcement from 15 Jun 2026; check libraries and ad platforms; manual actions or automated demotions possible.

**Incentivized or biased reviews (Maps user-contributed content policy)** — https://support.google.com/contributionpolicy/answer/16597558 (date not shown)
- Reviews influenced by payment, discount, free goods or any benefit, or by a conflict of interest, are prohibited.

**Qualify outbound links** — https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links (2025-12-10)
- rel="sponsored" for paid placements (nofollow still acceptable); rel="ugc" for user-generated links.

## AI search

**Optimizing for generative AI features** — https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (2026-07-10; announced 15 May 2026)
- AI features are rooted in core ranking (retrieval/grounding, query fan-out); optimising for them "is still SEO". Non-commodity content with a unique point of view matters most. Don't make separate content for every query variation or fan-out query (scaled content abuse). Eligibility: indexed, snippet-eligible, site included in Search generative AI features in Search Console. Keep Business Profile and Merchant Center accurate. Ignore for Google: llms.txt and special files/markup, chunking, AI-only rewrites, inauthentic mentions, over-focusing on structured data. Measure with the Generative AI performance report. Be wary of tools claiming internal Google metrics. Agents: see web.dev agent-friendly guidance; UCP emerging.

**AI features and your website** — https://developers.google.com/search/docs/appearance/ai-features (2025-12-10)
- No extra requirements or special optimisation for AI Overviews/AI Mode; their traffic is in the Performance report (Web); clicks from AI Overview pages tend to be higher quality; track conversions in analytics.

**Succeeding in AI search (blog)** — https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search (21 May 2025)
- Unique, non-commodity content; page experience; technical access; preview controls (nosnippet, max-snippet, noindex); structured data matching visible content; multimodal (images, video, Business Profile, Merchant Center); judge visits by conversions, not clicks alone.

**Generative AI performance reports (blog)** — https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports (3 Jun 2026; all sites from 31 Aug 2026)
- Impressions, pages, countries, devices and dates for appearances in AI features in Search and Discover.

## Other surfaces and rich results

**February 2026 Discover core update (blog)** — https://developers.google.com/search/blog/2026/02/discover-core-update (5 Feb 2026)
- More locally relevant content, less sensationalism and clickbait, more in-depth, original, timely content from sites with topic-by-topic expertise; US English first.

**HowTo and FAQ rich result changes (blog)** — https://developers.google.com/search/blog/2023/08/howto-faq-changes (8 Aug 2023; updated 14 Sep 2023)
- FAQ rich results limited to authoritative government and health sites; HowTo rich results gone from mobile then desktop (13 Sep 2023). Unused markup causes no problems. Docs changelog: FAQ rich results no longer shown from 7 May 2026; documentation removed 24 Jul 2026.

**Docs changelog entries relevant to strategy** — https://developers.google.com/search/updates (2026-10-23)
- 1 Oct 2026: gen-AI content guide synced with rater guidelines. 20 Aug 2026: preferred sources custom button. 5 Jun 2026: guidance on third-party SEO tools, services and advice; "Do you need an SEO?" updated. 27 May 2026: preferred sources in AI Overviews/AI Mode. 15 May 2026: AI optimization guide; spam policies apply to AI responses. 13 Apr 2026: back-button hijacking policy. 9 Dec 2025: smaller core updates section. Nov 2025 and June 2025: several structured data features retired as part of simplifying results. Aug 2024: core updates docs restructured; helpful content FAQ redirected.

## Google Search Central videos (notes in docs/learning/google, batches 01-07)
- "What is THE most important thing for SEO?" (2023): no single factor; improve the whole site for users.
- "The effect of quality on Search" (SOTR, 2023): quality drives crawling, indexing and ranking and can be learned per URL pattern; isolate or improve weak sections; early pages set expectations.
- "Analyzing performance on Google Search" (Dec 2025): branded/non-branded filter, custom annotations, compare mode, search types; Discover/News reports need minimum impressions.
- "3 ways to improve your content" (2023): high impressions, low clicks = expectations mismatch; rework, then compare before/after; rising-impression queries = content ideas.
- Google Trends series (2024): topics over 5 years, Rising vs Top, publish before seasonal peaks, brand/competitor and regional comparisons, YouTube Search property.
- SEOs & Devs series (2021-2022): impact x effort, bring problems not solutions, SEO in planning and sprints, read Google docs first and check third-party article dates, drop legacy checks.
- "Top 5 things to consider for your website" (2020): discoverable, useful, fast and mobile-friendly, HTTPS, consider hiring an SEO (Mobile-Friendly Test since retired; GMB is now Business Profile).

## Google Search Central videos (batches 08-32, added 2026-10-27)
Background, not documentation; each point below was checked against the docs above, and conflicts are in claims.md.
- Ranking mechanics (Gary Illyes, 2021; Paul Haahr via Gary Illyes, 2019): topicality first, then quality; launches tested by ~1% live experiments and rater side-by-sides; about six wins per five losses is a good launch, so every update has losers. Used in T105-T106.
- Search Status Dashboard first on a sudden drop; subscribe to its RSS; some updates launch in one language or country first (Gary Illyes, John Mueller, Kenichi Suzuki, 2022-2024). Used in T107.
- Manual actions vs algorithmic effects vs security issues; full-fix-then-one-request reconsideration (Daniel Waisberg, Aurora Morales, 2020-2021). Used in T108.
- Two domains with the same content aren't penalised but only one canonical shows; near-duplicate domain networks are doorways (Google, 2025; consistent with spam-policies). Used in T110.
- Change one thing at a time; URL structure changes behave like site moves (Martin Splitt, John Mueller, 2020-2022). Used in T111.
- Hiring an SEO: business questions first, no guarantees, paid prioritised audit, read-only access; third-party scores aren't Google metrics (Search for Beginners, 2020; Danny Sullivan and John Mueller, 2026). Used in T112.
- Myth list (meta keywords, H1 count, URL details, TLDs, CMS, AMP, shared hosting, sandbox, social signals, crawl frequency) (John Mueller, Gary Illyes, Martin Splitt, 2017-2025). Used in H31.
- "Do you still need a website in 2026?" (Gary Illyes, Martin Splitt, 2026): a site remains the owned home base; social for reach. Used in T57.

## Not in Google's documentation (treat as unverified)
- A Search Console impressions/position logging problem from 13 May 2025 to 27 Apr 2026 (claude-seo): not found in the fetched docs; check Search Console's Data anomalies page.
- Google News automatic inclusion since March 2025; AMP not required for Top Stories (claude-seo).
- I/O 2026 features (merged AI Overviews/AI Mode flow, information agents, agentic checkout and calling) (claude-seo).
- Content Warehouse leak attributes and NavBoost court testimony (Ahrefs videos).
- CTR, dwell time, social signals or comments as ranking factors (videos).
- Google's 2020 statement that Chrome and Android data aren't used for ranking the way people suspect, and that click data is too noisy (Martin Splitt, 2020), versus later US antitrust testimony on aggregated interaction data (NavBoost). The fetched docs say neither; treat clicks as unconfirmed either way and optimise for satisfied users (H15).
