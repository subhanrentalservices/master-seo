# Attributed claims: links and internal linking

Numbers said in Brian Dean (Backlinko) and Ahrefs YouTube videos, de-duplicated, with source video ids, plus (since 2026-10-26) figures quoted by claude-seo and marketing-skills. These are the presenters' or vendors' claims, often about their own sites, tools or clients; none is independently verified. Quote them as claims ("Ahrefs reports...", "Brian Dean says...", "claude-seo cites..."), never as facts or as benchmarks a site will hit. "Sam" = Sam Oh (Ahrefs), "Tim" = Tim Soulo (Ahrefs). What Google itself says is in `google.md`, not here; where a claim below conflicts with Google, the note says so.

## Checked against Google's documentation (2026-10-26)

| Claim | Status |
|---|---|
| "Google still uses PageRank" (Ahrefs) | Confirmed: Google's ranking systems guide says PageRank continues to be part of core ranking (2025-12-10). |
| "Penguin wiped out 98% of traffic" (Brian) and other Penguin-era losses | Historical anecdotes. Penguin is retired as a separate system (folded into core in 2016). |
| "Disavow bad-neighbourhood links immediately" (Tim) | Contradicts Google's spam-updates doc (systems remove spam links' effect); disavow only after a manual action or for a scheme you joined. |
| "Nofollow is a hint" (several presenters) | Google's current docs say qualified links are "generally not followed"; the hint wording is from a 2019 blog post. |
| "No over-optimisation penalty for internal anchors" (presenters) | Contradicts Google: cramming keywords into anchors is keyword stuffing (links-crawlable doc). Moved to Avoid (techniques I22). |
| Internal-link counts (2-5 out, ≥ 3 in, 5-20 subpages, per-1,000-word densities) | Heuristics. Google: every page you care about needs at least one internal link; there is no magic number. |
| Anchor thresholds (~20% single exact-match anchor; 15% whole-profile exact match) | Heuristics; Google states no percentage. |
| "Nofollow, sponsored and ugc are hints"; "nofollow links pass no PageRank" (Google videos: Google, 2019; Gary Illyes, 2020; John Mueller, 2019) [added 2026-10-27] | Conflict between older video wording and the current docs. The docs (2025-12-10) say qualified links "will generally not be followed"; docs win. Treat qualified links as little or no ranking credit, with value for visits and mentions. |
| "`rel=sponsored` and `rel=ugc` are optional" (Google video: Gary Illyes, 2020) [added 2026-10-27] | Docs win: `sponsored` is preferred for paid links (`nofollow` still acceptable) and `ugc` is recommended for user content. |
| "302 redirects lose PageRank" (SEO folklore) [added 2026-10-27] | Contradicted by Google videos (Google, 2023; John Mueller, 2022): no redirect type loses PageRank; docs confirm it for permanent redirects. Moved to Avoid (techniques I27). |

## Figures said in Google Search Central videos (added 2026-10-27)

Spoken figures from Google staff or guests; dated where marked. Not benchmarks.
- For each new link Google finds there are about two more it hasn't seen yet (Mariya Moeva and John Mueller, 2018; dated figure).
- Google's internal PageRank sits on a far larger scale than Toolbar PageRank's 0-10; Gary Illyes mentioned values up to about 65,000 (2020).
- Under 0.3% of pages used `rel="ugc"` or `rel="sponsored"` in 2020; home pages had a median of 61 (desktop) and 54 (mobile) internal links in 2020 (Aleyda Solis, guest, 2021; dated benchmark, not a target).

## Conflicting or diverging figures (side by side)

| Topic | Figure A | Figure B | Note |
|---|---|---|---|
| Broken link building conversion | Sam's 2018 campaign: 15 links from 52 emails (28.8%), #1 ranking (k_0jmRvK4gs, IOSrx95e4lo) | Sam's 2021 campaign: 74 sent, 4 bounced, 5 replies, 1 link = 1.4% of deliverable (k_0jmRvK4gs) | Another Sam campaign: 15.5% reply, 58 links from 489 delivered (~12%) (aqmTWHunB0I). Results vary hugely by niche and pitch fatigue. |
| Ahrefs SEO-statistics outreach | 515 emails, 473 delivered, 17.55% reply, 5.75% link rate = 27 domains (32 incl. unsolicited) (gMcA-8nalL8; 27 links also EJj4CpzawPI, GK049ajJWRQ) | Sam: SEO-stats campaign converted 6.8% with no follow-ups (pg10r_PxisM) | Likely different denominators (sent vs delivered or a different cut). |
| Share of skyscraper-post links due to the branded name | Brian: ~90% of the 9,000+ links credited the name "Skyscraper Technique" (t_838Dk966Y) | Tim: "skyscraper technique" was 34% of Backlinko's anchors (rVyU2KT3Dr0) | Different measures (links crediting the name vs anchor share). |
| Follow-ups | Ahrefs presenters: at most one follow-up (8ZBBBdwGF2o, nAIWG8883uo, gMcA-8nalL8) | Authority Hacker (cited): three follow-ups doubled results (8ZBBBdwGF2o) | Sam: a screenshot plus one follow-up took a batch from 6 links/32 emails to 9 links/20 (IOSrx95e4lo). |
| How concentrated stat links are | Ahrefs: ~10% of stats drive ~90% of links (eTF6OBwidhc) | Brian: 75-80% of links to one Moz keyword-research page cited one statistic (gVTxEmXH4hc) | Same direction, different scope. |
| Size of the "93%" stat audience | 652 sites cite SEJ's "93%" stat (from a 2006 Forrester study) (eTF6OBwidhc) | Sam: the "93%" segment held 800+ prospects (PYkiIlf-eBQ) | Different snapshots/tools. |
| Cost of links from search ads | Ahrefs campaign 1: ~US$541, 447 clicks, 11 non-scraper linking sites (~$49/link, ~$77 per decent link); campaign 2: ~US$705, 4 decent links (~$176 each) (Uz2bGhdnJN0, wy_wFmwsuDk) | Sam: US$16,100 earned 101 RDs (~$159 each), only 36 good (~$447 each) (UXL3K1eD75E) | Ahrefs' SEO stats page: 22 RDs from 1,664 paid clicks (~1.3%) (wy_wFmwsuDk). Lag 2.5 weeks to 3 months. |
| Outreach conversion: personalisation | Pitchbox data (12M emails): personalised outreach got 32.7% more replies (9Cu4EgGHKEw, bkI3zrNesBs, rpwD50v0Ubo) | Brian: personalised outreach converts "10 times better" (HMwYlxpgRAY) | Second figure is a loose statement. |
| Internal linking effect | Sam: internal linking has a "100% success rate" (hyperbole) (3tbDkc3k48E) | Ahrefs test: a few internal links alone, no ranking change in 48 h (Ghtc28vjrys) | Internal links help, but content and backlinks may matter more. |
| Traffic loss after bad links | Brian: Penguin wiped out 98% of his traffic (t_838Dk966Y) | A presenter: lost ~85% after buying PBN links (e8wJBq6vOAI); an affiliate's sites fell from ~US$16K to ~US$1.5-2K/month (Chris Dreyer, QZXh4TMm58A) | All anecdotes. |
| Natural vs manual links | Tim: Ahrefs gets ~80% of links naturally (~50,000-subscriber list plus ads), builds ~20% manually (chhuYT6jVPQ, OkBjMAFhYCk) | Tim: the reverse on his personal blog (~80% manual) (OkBjMAFhYCk, BLdr0CNXZxs) | Depends on audience size. |

## Links and rankings (correlation)

- Ahrefs: in a study of over a billion pages, unique referring domains correlate clearly with organic traffic (oFyF417Q0oM, C5ddo63kHHI, xsVTqzratPs).
- Tim: backlink factors had the strongest correlation with rank in a 2-million-query study (chhuYT6jVPQ); page-level referring domains are the strongest-correlating backlink factor (cl1Ch9ARdQs).
- Ahrefs: Google still uses PageRank (3tbDkc3k48E, kpz9-QZRYn8). Confirmed by Google (ranking systems guide).
- Ahrefs: repeated links from one domain are worth less (XZKYf4mpO7w); Tim: 100 sites linking once beats one site linking 100 times (RcLrW59UzHc).
- Ahrefs examples: ~150 RDs → ~4,500 visits/month (golf), ~175 RDs → 4,000+ (travel), ~70 RDs → 5,000+ (parenting); Sam: ~100 quality links is enough in many low/mid-competition niches (IBEnDuEbpmo).
- Tim: Backlinko's #1 post had 936 backlinks from 406 RDs vs Ahrefs' 139 from 30 at #3; links count more than anchors (rVyU2KT3Dr0).
- Tim: his post with links from YouTube (DR 95), Reddit (DR 83) and chrome.google.com (DR 78) outranked a page with similar counts (8WzTO3RBBoI) (tactic is in Avoid).
- Ahrefs: a site with only an NYT link has DR 2 vs DR 34 with only an IMDb link (NYT links to 280k+ sites, IMDb ~5k) (cl1Ch9ARdQs).
- Sam cites a 2018 Moz study: citation signals help both map-pack and organic rankings (3sF-m5LKCf4).
- Ahrefs: only 16 sites linked to its featured-snippets study with the anchor "featured snippet" (Yf1Bc3JsTSA).

## Linkable assets and stats pages

- Brian: reverse outreach brings ~1,000+ links a month to Exploding Topics; a Bitcoin-ownership page earned thousands of links with no outreach; a mobile-traffic stat page 1,000+ (gVTxEmXH4hc).
- Brian: with a 10% reply rate, closing a 10,000-link gap would take 100,000 emails (llulQdW2ZXk).
- Brian: a "how much data is created per day" page started earning links about a week after publishing (IkmPjeNKkBQ).
- Brian: his ChatGPT-users data page was linked thousands of times and cited by Forbes, Fast Company, Fortune, journals and the UK government (PowM7Nx9eGU).
- Brian, citing a Backlinko x BuzzSumo study: 94% of published content gets zero external links; long-form gets 77% more links (SEQBi9LtZjQ, rpwD50v0Ubo).
- Brian: a case study with one headline result (785% conversion lift) was linked far more than one with many results; his voice-search stats post earned thousands of links (OUqMSy_vNys).
- Brian: Inbox Zero post 5,000+ backlinks (t_838Dk966Y).
- A competitor's annual "state of the industry" report earned 229-373 referring domains (Sk8MAbD39Qw).
- Sam: 88% of HubSpot's 50 most-linked pages are blog posts or free courses (433XlvMl508); half of Ahrefs' most-linked pages are studies; Backlinko has 2,600+ links with "%" nearby (IGtv_2YTqfI, JV5GQxLDZ70).
- Ahrefs: Search Engine Land's page has 10x the referring domains and traffic of Kissmetrics' (IGtv_2YTqfI, JV5GQxLDZ70).
- Ahrefs: HubSpot's stats page has ~14,000 backlinks, 600+ prospects mention the "$42" stat; 48M pages mention it without linking (x5hH_lt8Guw).
- Sam: ~1,800 unique sites linked to one competitor page because of one stat; 3,000+ lookalikes across competitors (AXFBvxYACjE, PYkiIlf-eBQ).
- Ahrefs: Drift's chatbot hub earned 500+ referring domains in ~7 months and ~6,000 monthly visits (nIbJI1kCxrU).
- Ahrefs: MacRumors has 190,000+ referring domains and ~10M monthly search visits worth ~US$7.8M; Moz's algorithm-update history page 7,000+ RDs (g5XVJcOcgMI).
- Ahrefs: Chewy has 35,000+ referring domains (lt1bA0NU5wY).
- Ahrefs: Quick Sprout's advanced SEO guide earned 613 backlinks (RcLrW59UzHc).
- Tim: about one natural link per ~1,000 visitors is a good rate (chhuYT6jVPQ, OkBjMAFhYCk, BLdr0CNXZxs).

## Outreach performance

- Sam: hybrid outreach typically converts 5-12%; shotgun often ~0.5% (D1kVGMzOWcQ, AjVJELPCTuY).
- Sam: link rates by contact title in one campaign: authors 7.56%, editors 7.55%, generic emails 4% (mostly small companies), other titles 1.64% (4aG2f3hxDJY, fNUxzKZE6K8).
- Sam: the cinnamon correction campaign converted at almost 20% with links from big publications (pg10r_PxisM); a correction to a journalist's cinnamon article earned a deep link from a powerful site (pgi6Z9GH6rc).
- Sam: unlinked-mentions campaign got 51 links from 406 emails (12.6%) (aqmTWHunB0I).
- Sam: a screenshot raised outreach conversion from under 7% to ~13% (JV5GQxLDZ70); contacts cost 3-10 cents each (IOSrx95e4lo).
- Ahrefs' stats outreach replies: 8 asked for link swaps, 3 for payment (gMcA-8nalL8).
- Tim: open rates rarely above 80%, reply rates rarely above 30% (nvwuN5IwY54, chhuYT6jVPQ).
- Brian: his skyscraper outreach email converted over 15% and organic traffic doubled (110%) in under two weeks (pqe7U4YOGOA).
- Brian: two-step outreach got "40 more responses" (probably 40%) for Mike Bonadio (P_hPlUpLD54).
- Brian: .edu resource-page outreach ~5% success (t_838Dk966Y).
- Brian: 50+ podcast appearances in 18 months, 70+ total (t_838Dk966Y, SEQBi9LtZjQ).
- Brian: a guest post's bonus resource page pulled 471 visitors in a month vs ~50 for an average guest post (bkI3zrNesBs); an in-content resource link brought 78% more traffic than an author-bio link (IkgLUo82eWg).
- Brian: guestographics raised his organic traffic ~175.5% and a reader got 963% in 6 weeks; Mike Bonadio's pest-control infographic earned 4,000+ shares and links from 20 sites (LfXH6WPUkKc, AUaUfOhDGQU, 9Cu4EgGHKEw) (tactic is in Avoid).
- Aira's 2020 report ranked broken link building the second most popular tactic (k_0jmRvK4gs, cited by Sam).
- Sam: 1,000 prospects can yield 60-120 emails in 15-30 minutes via a blitz list (p7MupxU0BEg).
- Sam: ~70% of email addresses follow a permutator pattern; NeverBounce "valid" ~98% deliverable, "catch-all" ~80-85% (HA5tLHG80js, HyIXvIaUlLk).
- Sam: checking one page by hand takes ~30 s (1,000 pages ≈ 8 h); a crawl confirmed 779 of 875 URLs still had the stat, removing 96 and saving ~48 min (5-gNWLhOAhQ).
- A DR ≥ 30 filter cut one prospect list by ~77% (E3mDlVutW_o).
- Broken outbound-link outreach on one dead resource: 5 links from 27 linkers contacted (MJG4LKUGcrU).
- AI outreach pipeline: Sam's agents found 165 prospects, qualified 102, drafted 74; 54 sends → 11 replies, 7 meetings; vs an agency's 100 emails → 3 replies (2 unsubscribes) (rGdR1KC6O2s, -1YszdfmuAo, mgl048F-wIk).

## Link reclamation and broken-link inventory

- Ahrefs: redirecting two broken pages would reclaim ~90 referring domains (x5hH_lt8Guw); its blog had ~160 broken backlinks, one from a DR 73 site with a typo URL (IIU3GJi3kW4).
- Tim: 81 of ~188 indexed pages on his blog had broken links; ahrefs.com had 13,000+ broken backlinks (79NQlL6c8w8).
- Ahrefs: CMI has 23,000+ broken pages with backlinks (one with 188 linking domains) and ~2M backlinks from ~23,000 domains (BjT-QOqsjz4, Io4ugroDedo).
- Tim: Copyblogger had 2,210 broken links and 740 broken-link opportunities; another site had 583 pages with broken links (Q6aYWovKaNM, MJG4LKUGcrU).
- Sam: one redirected proposal page had 300+ referring domains (B5jmQig8FJU); a redirected Point Blank SEO page 130+ RDs, an OpenSecrets page 800+ (PsmA6bm3COY).
- Brian: Borders.com still had 180,000+ linking pages after closing (lVMaSvTVmGI).
- Tim: Backlinko had 11k+ referring domains; 66 sites linked to all 5 top Backlinko articles, 3,400 in "any" mode; 200+ sites linked to all 5 competitor blogs but not Ahrefs (zgJtVnJnufA).

## Internal linking

- Ahrefs: DoorDash's "restaurants near me" page has ~190 mostly low-quality RDs and 190,000+ internal links, including from the homepage (Ag_-pPtJpuI, CF3Uk2jc_ig).
- Ahrefs: all four homepage-linked roundups on Garage Gym Reviews rank #1 (Sam, ZkCuOP6-iJQ).

## Paid links, spam and monitoring

- Ahrefs: contacted 250 sites; average quoted price for one link ~US$353 (5lkzCLsOKrI, C5ddo63kHHI, xsVTqzratPs).
- Ahrefs: sponsored posts on DR 80+ sites cost ~US$500-1,260 (some media sites over US$4,200); one agency had nearly 700 bylined pages on news sites; Outlook India's sponsored traffic fell by over a third after the August 2023 core update (FrqVe7Rg454).
- Ahrefs / an interviewed couple: buying the companies.tools domain for ~US$3,500 and redirecting it took a review site from ~US$7k/month to roughly 10x (qYE0AyBoCuY, 7B4W7WQ4DNw) (anecdotal; expired-domain abuse risk).
- Ahrefs: Disney's login page got ~10x its usual referring domains in a couple of months from spam anchors (jMvnEGgSVXQ).
- One case: 53% exact-match anchors for another service area made a page rank for that area instead (ejpbSZKj-pA).
- Ahrefs: ~73.6% of 140,000 sites with 10k+ visits had at least one reciprocal dofollow link; 43.7% of top-10 pages for 10,000 KD 40-60 queries had some reciprocal link (dON_kBewzAg).
- Tim: 99% of comment links are nofollow (IVXACuFlqvE).
- Ahrefs: its alerts tool returned on average 2,376% more results than Google Alerts (pgi6Z9GH6rc) (vendor claim).
- Tim: negative SEO is rare, but bad-neighbourhood links should be disavowed immediately (vaIhU4nwx3I) (outdated: Google's spam-updates doc says its systems remove the effect of spammy links; see `profile-audit.md` section 8).

## Figures quoted by claude-seo (added 2026-10-26)

All are claude-seo's heuristics or its citations of third-party studies; Google confirms none of them.
- Free backlink sources together capture roughly 20-40% of raw links but 60-70% of actionable value; for sites under ~500 backlinks, 50%+ of the meaningful profile; commercial indexes hold 35-45 trillion links (free-backlink-sources.md).
- Source confidence weights: DataForSEO 1.00, verification crawler 0.95, Moz 0.85, Bing Webmaster 0.70, Common Crawl 0.50; Moz free tier ~2,500 rows/month at 1 request per 10 s.
- Health-score weights (RDs 20, quality 20, anchors 15, toxic 20, velocity 10, follow ratio 5, geography 10) and the 4-of-7 data-sufficiency gate.
- Profile bands: RDs > 100 good / < 20 critical; followed share > 60% good / < 40% critical; no domain > 5% of links; > 20% quarterly decline critical; anchor-mix ranges per site type (`profile-audit.md` section 4).
- Velocity flags: 10x weekly norm; 50%+ lost in a month; 3+ months with no new links; "5-10 quality local links a month" as small-business consensus.
- Disavow triggers (toxic > 10% of profile; don't disavow under ~2% spam): overruled by Google's position (techniques I24).
- Ahrefs, Dec 2025, 75K brands (cited by claude-seo): brand mentions correlate with AI visibility ~3x more than links (0.664 vs 0.218); YouTube mentions ~0.737; domain rating ~0.266.
- Whitespark 2026 (cited by claude-seo): "best of" list placements were the top AI-visibility factor for local; links ~26% of local organic factors, declining for the map pack.
- BuzzStream 2026 (cited by claude-seo): 66.2% of PR practitioners track AI citations as a KPI.
- Internal-link cluster rules: every page ≥ 3 internal links in; spokes within 2 clicks of the pillar; no internal anchor > 40% of links to a page; 2-3 sibling links; 3-5 links per 1,000 words (2-5 local; 5-10 for a ~1,500-word post).

## Figures quoted by marketing-skills (added 2026-10-26)

- Foundation Inc. B2B Backlink Intelligence Report (March 2026, B2B SaaS, single vendor): backlinks relative to share of pages: stats/data roundups 4.25x, glossary pages 1.47x, interactive tools 1.38x, how-tos 1.36x, original research 0.80x, ultimate guides 0.77x, thought leadership 0.74x, templates 0.68x.
- Press requests: about 2-4 of ~50 daily requests are a real fit; most quotes go to replies in the first ~6 hours; judge the channel after ~30 responses; worth it only at ~5 hours/week for 90 days.
- Pitches under ~150 words; journalist list of 20-40 scored on beat (x3), reach (x2), engagement (x2), recent coverage (x1); press replies under ~200 words.
- Internal links: 5-10 contextual links per 1,000 words.
- Directory programme KPIs (DR 20 by day 30, DR 30+ by day 90, 50-70 listings): rejected here as DR-building (techniques I23).

## Instagram reel 2026-11-10: "parasite SEO" in five steps (SS REQ-122)
- Claim: "rank on page one of Google without touching your own website" by posting on sites Google trusts. Verdict: it depends on the method. Google (spam policies, checked 2026-11-10) allows third-party content in general and names forums and user-generated content as fine. It is spam only when content sits on a host "mainly because of that host site's already-established ranking signals".
- 1. "Write next year's page now (best X tools 2027)": no Google source supports it. A 2027 title in November 2026 states facts that don't exist yet. Honest version: refresh the year once the facts are re-checked.
- 2. Zenodo: real archive, DOI per record. Fine for a genuine dataset. Not a link channel: Zenodo is for research outputs.
- 3. Short LinkedIn articles answering in the first sentence: consistent with answer-first guidance (master-seo-ai-search). LinkedIn links are nofollow, so the value is the reach and the AI citation, not PageRank.
- 4. "A Gamma deck for every search in your space, with your link": scaled content abuse plus site reputation abuse. Rejected.
- 5. Reddit (find threads, help, say you built it): fine when disclosed and genuinely helpful, inside each subreddit's rules (A8 in master-seo-ai-search).

## Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng)
- "Never fail": consistent monitoring and updating until results come. Fine; measure with Search Console and the change log.
- Keyword test: allintitle under 50 (video 1) or under 300 (video 2), a low-DR site, a forum/social site and an off-topic result in the top 5, a site about a year old. Heuristics only (allintitle counts are estimates; DR is a third-party metric). Now `seo-auditor keyword-fit`.
- "Buy Ahrefs cheap from a seller": shared or resold logins break the tool's terms. Use the free tools or the owner's own account.
- Website structure = URL hierarchy and keyword mapping by topic; avoid cannibalisation. Matches Google's site-structure guidance.
- Semantic content with NLP terms from Surfer/Frase/NeuronWriter/Rankability; AI writing with Claude plus the term list and prompts. Google: no LSI; helpful, people-first content; AI is fine if not scaled abuse.
- On-page slots: title, meta description, H1, H2, first paragraph, image alt, internal links, an external link, video, schema. Useful gap check; none is required by Google.
- Technical: under 2 s load, SSL, not hacked, no 404s, mobile-friendly, few redirects, few thin pages, no cannibalisation, correct canonicals, valid schema. Matches Google's technical docs (Core Web Vitals use LCP 2.5 s, not "2 s").
- Off-page is more than backlinks (brand searches, engagement, social); quality over quantity; Google says PageRank is still a core ranking system. Become a data source: original research attracts links. Fine.
- Link tactics listed: broken link building and resource links (fine, earned); Web 2.0, forum links, profile links, guest posts with optimised anchors and paid niche edits (link spam under Google's spam policies; rejected).
- "Rank on Google in 7 minutes, #1 in a day or two": one example on a low-competition informational query (300 searches/month); not a general promise.
