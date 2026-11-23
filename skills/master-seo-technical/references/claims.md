# Technical SEO: attributed claims

Claims as stated in Brian Dean (Backlinko) and Ahrefs YouTube videos, Google Search Central videos, claude-seo and marketing-skills, de-duplicated. They are not verified facts. Cite them as "Ahrefs reports...", "Gary Illyes (Google, 2026) says...", "claude-seo reports...", with the source. Figures about Ahrefs' own tools are promotional. Statements by Googlers in videos are informal; Google's written documentation (see `google.md`) overrides any of these. Checked against Google docs on 2026-10-26.

## Page speed and Core Web Vitals

| Claim | Who | Source |
|---|---|---|
| A test page went from PageSpeed Insights 28 to 100 on desktop (13 on mobile before) and from 40 s to 1.68 s load; its rank stayed #8 and organic visits were 305 vs 311 in matching two-week windows; the page was rolled back afterwards | Brian Dean | zpV0_jdo0og |
| His 5M-page study found larger pages load slower | Brian Dean | zpV0_jdo0og |
| Google punishes slow sites more than it rewards fast ones (opinion) | Brian Dean | B9x3IkU8eaw |
| Meeting Core Web Vitals thresholds made users 24% less likely to abandon page loads (22% and 24% drops on news and shopping sites) | Google, as cited by Ahrefs | LCZzLmIp0H0 |
| Content quality comes first; page experience matters more among similar results | John Mueller, as quoted by Ahrefs | LCZzLmIp0H0 |
| The Speed Update affects only the slowest pages and a small share of queries | Google, as quoted by Ahrefs | RFlpwKQ0bEs, Fx0ks8KDj2s |
| Google has used speed in desktop ranking since 2010 and mobile since 2018, affecting only a small share of slow sites | Ahrefs | BrY6a-lsLp8, R-XxAk8-OXY |
| Google confirmed page speed as a ranking factor for desktop and mobile | Sam Oh (Ahrefs) | du-NB9FqVis |
| A demo WordPress page went from PSI mobile 45 to 95 and from 1.72 s to about 200 ms | Ahrefs | BrY6a-lsLp8 |
| A plugin stack took a blank WordPress install to near-perfect PSI scores and sub-1-second loads | Sam Oh (Ahrefs) | cFI_jRVOQZk |
| Going from 1 s to 3 s load time raises bounce probability by 32% | Google, as quoted by Ahrefs | ZWiNz-7gZ24, mz0NGqjkx7Y |
| Being 1 s faster could add $7,000/day on a $100k/day site | HubSpot, as quoted by Ahrefs | ZWiNz-7gZ24, mz0NGqjkx7Y |

**Conflicting views on how much speed matters for rankings (shown side by side):**

| View | Who | Source |
|---|---|---|
| Slow sites are punished more than fast sites are rewarded | Brian Dean (opinion) | B9x3IkU8eaw |
| ~40x faster page: no rank or traffic change in two weeks | Brian Dean (one-page test) | zpV0_jdo0og |
| Speed is a confirmed ranking factor (desktop and mobile) | Sam Oh | du-NB9FqVis |
| Only the slowest pages / a small share of queries are affected; a tie-breaker among similar results | Google via Ahrefs; Mueller | RFlpwKQ0bEs, Fx0ks8KDj2s, LCZzLmIp0H0, BrY6a-lsLp8 |

Reconciliation (updated 2026-10-26): all four fit Google's current page-experience doc (2026-09-22): Core Web Vitals are used by ranking systems, good scores don't guarantee top rankings, relevance can outweigh poor experience, and chasing a perfect score "just for SEO" may not be worth the time. Martin Splitt (Google, 2024) adds that loading performance is "not as important as some people might think".

## HTTPS

Currency note (2026-10-26): the 2014 "HTTPS ranking signal" claims below are history. Google's page-experience doc (2026-09-22) says aspects beyond Core Web Vitals, HTTPS included, don't directly help a site rank; HTTPS still matters for users and for canonical selection (Google prefers HTTPS URLs as canonical).

| Claim | Who | Source |
|---|---|---|
| Google made HTTPS a ranking signal in 2014 and later grouped it under page experience | Ahrefs | AB0VMbvEz7g, Fx0ks8KDj2s |
| Google said in 2014 that HTTPS affected under 1% of queries | Google, as cited by Ahrefs | AB0VMbvEz7g |
| Even Amazon has an HTTP-only subdomain | Ahrefs | AB0VMbvEz7g |
| Google calls HTTPS a light ranking signal | Sam Oh (Ahrefs) | tDanA-9wi6Q |

## Indexing, mobile-first, submission

| Claim | Who | Source |
|---|---|---|
| A case site's indexed pages fell from about 50,000 to about 4,000 after junk URLs were cleaned up | Brian Dean | aZCIbskIFkk |
| Mobile-first indexing became the default for new sites on 1 July 2019 (now complete for all sites) | Ahrefs | R-XxAk8-OXY |
| Google retired its public URL submission tool in 2018 | Joshua Hardwick (Ahrefs) | H2a6H5vOKOk |
| Yahoo is powered by Bing | Ahrefs | 6Ba6PHW7zMM |
| Google's pagination video recommended a view-all page with canonicals from component pages (dated advice) | Sam Oh (Ahrefs) | du-NB9FqVis |

## Redirects, 404s and site-audit findings

| Claim | Who | Source |
|---|---|---|
| Disney's login URL ranked with a "black hat SEO" title because a 302 kept the contentless URL indexed and spam anchors filled the gap (Ahrefs' explanation) | Ahrefs | jMvnEGgSVXQ |
| AI assistants send visitors to 404 pages 2.87x more often than Google Search; about 1% of URLs clicked from ChatGPT are 404s | Ahrefs | RyJYGpVyl0o, uza9GX0E2mw |
| Ahrefs' own site had 126 pages linking to broken pages | Ahrefs | ipTk-qGrNlc |
| A sample site had 276 redirects and 30 404s | Ahrefs | oJPGa0J6p5Q, _oU8lclN114 |
| An example site had about 164 indexed non-https URLs and apparent hack spam | Sam Oh (Ahrefs) | oJPGa0J6p5Q |
| Problogger had 1,184 4xx URLs (4.63%) and 219 redirect chains | Sam Oh (Ahrefs) | G_9-AkZch4k |
| A paid Fiverr audit found none of the planted issues and pasted tool screenshots | Ahrefs | xDxNZPBTaVg |

## Migrations

| Claim | Who | Source |
|---|---|---|
| Wirecutter had about 5M monthly Google visits before moving into nytimes.com in May 2020, about 8M by Nov 2020 and nearly 15M at the time of the video | Ahrefs (own traffic estimates) | rjvIph3Sx4c |

## Platforms and tools (promotional where about the presenter's tool)

| Claim | Who | Source |
|---|---|---|
| 46.1% of WordPress sites vs 1.39% of Wix sites got some search traffic (2019 study of 6.4M domains; correlation, not proof the platform caused it) | Ahrefs | VR9CUVXy_Eo |
| Ahrefs Webmaster Tools crawls up to 10,000 pages per site for free | Ahrefs (own product) | RFlpwKQ0bEs |
| Ahrefs Site Audit checks 100+ issues | Ahrefs (own product) | ipTk-qGrNlc |
| AhrefsBot crawled 4.1M pages a minute, second most active crawler after Google (third-party study) | Ahrefs (own product) | d0nuGfPfYNM |

## AI crawlers

| Claim | Who | Source |
|---|---|---|
| About 5.9% of websites accidentally block ChatGPT's crawlers | Ahrefs | _f8cZib2Sc8 |
| Cloudflare's AI-bot blocking is on by default | Ahrefs | _f8cZib2Sc8 |
| ChatGPT's crawler does not render JavaScript; Gemini and Copilot do | Ahrefs | RyJYGpVyl0o, uza9GX0E2mw |
| AI crawlers in general don't execute JavaScript (blanket statement; conflicts with Ahrefs above; no Google doc settles third-party bots) | claude-seo | seo-geo |
| Copilot depends on Bing's index; ChatGPT search uses a Bing-based index; Claude's web search uses Brave (vendor-reported, re-check) | marketing-skills | ai-seo platform-ranking-factors |

## Google Search Central videos (informal statements by Googlers)

| Claim | Who | Source |
|---|---|---|
| Google's crawling infrastructure fetches 15 MB by default; Google Search overrides it to 2 MB for most files, PDFs about 64 MB | Gary Illyes (Google, 2026) | "Google crawlers behind the scenes" (JpweMBnpS4Q) |
| 503s slow crawling; 403/404 "don't mean anything" for crawl rate | Gary Illyes (Google, 2026) | JpweMBnpS4Q |
| Google's crawls mostly come from US (Mountain View) IPs | Gary Illyes (Google, 2026) | JpweMBnpS4Q |
| Median mobile home page: 845 KB (2015) vs 2.3 MB (July 2025), citing the Web Almanac | Martin Splitt (Google, 2026) | "Are websites getting fat?" (kype1JQbrks) |
| Google's docs site lints out images over 1 MB | Martin Splitt / Gary Illyes (2026) | kype1JQbrks |
| Invalid elements in the head close it early; later metadata is "useless for indexing" | Gary Illyes (Google, 2024) | "How Google Search indexes pages" (pe-NSvBTg2o) |
| Google ignores hreflang links that end up in the body; HTML validity is not a ranking boost; multiple H1s are fine; resource hints don't help Googlebot | Martin Splitt, Gary Illyes (Google, 2026) | "How Browsers Really Parse HTML" (SriA8lB3MXY) |
| Keywords in a domain or URL are "an incredibly small signal"; underscore-joined words read as one word | Gary Illyes (Google, 2026) | "What can you actually put in a URL?" (Mfvw43BbHy0) |
| Duplicate content doesn't influence perceived site quality; canonical is a hint | Martin Splitt (Google, 2024) | "How to avoid duplicate content" (VQ0CW1fS2Og) |
| Google almost never indexes all of a site; it may skip URL patterns it associates with low quality | Martin Splitt (Google, 2024) | "Help! Google Search isn't indexing my pages" (Q5kYrmzNhcU) |
| There is no way to have a whole site recrawled at once | Google Search Relations (2024) | "Can my entire site be re-indexed at my request?" (2uIMWzZMrjA) |
| `site:` and the cache "are not meant for debugging purposes" | Martin Splitt (Google, 2023) | "3 tips for debugging technical problems" (jFeLHfY0xkE) |
| Optimising llms.txt for discovery "doesn't make any sense at all"; HTML pages are "basically the main thing" | John Mueller (Google, 2026) | "Should I use markdown for my site?" (Vkn3R6DUJ34) |
| Googlebot doesn't register service workers and keeps no cookies | Martin Splitt (Google, 2022) | "Service worker sorcery" (OR2zpkPpBCc); "How Alamy's website migrated to React" (dj51xoDJSts) |
| Crawl requests fell to zero within a month after a robots.txt `Disallow: /` | Jason Stevens (Google, 2023) | "Resolving rogue robots directives" (5nK-WtNJqQ0) |
| Web Almanac: 84.9% of robots.txt requests return 200, 13% return 404; Googlebot named in 6.2% of files | Martin Splitt quoting the Web Almanac (2026) | "Analysing robots.txt at scale" (DchuJS7JWvk) |
| Mobile product pages ~15% faster after bundle trimming, GIF loader swap and lazy loading | Ruth Mesfun (Zillow) | "Product page performance problems" (c6m8QtEUkeo) |

## claude-seo and marketing-skills figures (third-party, unverified against Google docs)

| Claim | Who | Source |
|---|---|---|
| May 2026 CrUX: 55.9% of origins pass all three Core Web Vitals; ~77% pass INP vs ~62% LCP on mobile, so LCP is the binding constraint | claude-seo | cwv-thresholds |
| GSC crawl-rate limiter removed Jan 2024 (Google's site-move page still mentions the setting); confirmed by Google Search News, Dec 2023, and Mueller (2023): removed 8 Jan 2024 | claude-seo; Google video | seo-technical |
| LCP subparts and LCP resource type added to CrUX early 2025; CrUX Dashboard shut down end of Nov 2025; Lighthouse 13 (Oct 2025) moved to insight audits | claude-seo | pagespeed-crux-api |
| Lighthouse "Agentic Browsing" category: 13.2.0 (May 2026), default from 13.3.0, in the PSI API from 13.4.1 | claude-seo | agent-friendly-pages |
| "VSI", "CWV 2.0", "Engagement Reliability" and "LCP lowered to 2.0 s" are fabrications circulating on SEO blogs | claude-seo | cwv-thresholds |
| Copilot needs pages under 2 seconds (vendor claim; Google's CWV bands remain the standard) | marketing-skills | platform-ranking-factors |
| Agent-readiness scores: 80+ good, 60-79 gaps, under 60 real problems (Frase checker) | marketing-skills | agent-readiness |

## Google Search Central videos, second pass (batches 8-32, added 2026-10-27)

Informal statements and figures; Google's written docs override them. Year = year of the video.

| Claim | Who | Source (video) |
|---|---|---|
| Crawl issues reported to Google in 2025: faceted navigation ~50%, action parameters ~25%, irrelevant parameters ~10%, calendar/event spaces ~5%, other (e.g. double encoding) ~2% | Gary Illyes (Google, 2026) | "Crawling Challenges: What the 2025 Year-End Report Tells Us" |
| A single plugin pattern can expose up to 100 million new URLs | Gary Illyes (Google, 2026) | same |
| Google's developer-docs property has about 5% of known URLs indexed, with all important content indexed | Martin Splitt, John Mueller (Google, 2026) | "How to read the Indexing Report" |
| Errors lasting up to about a day are treated as temporary | John Mueller (Google, 2026) | same |
| Canonical selection weighs over 20 signals (2020) / roughly 40 signals (2024); a "redirect to the shorter URL" heuristic was removed | Gary Illyes (2020); Allan Scott (Google, 2024) | "How technical Search content is written..."; "Handling Dupes" |
| Google tends to prefer the shorter, cleaner duplicate when picking a canonical (older; Scott's 2024 remark suggests this heuristic is weaker now) | Google (2021) | "Does URL length matter?" |
| Google's average fetch time fell from ~800 ms to ~500 ms over ten years | Gene (Googlebot engineer, 2019) | "Googlebot and Web Hosting (WMConf MTV '19)" |
| robots.txt fetches in 2019: ~69% returned 200/404, ~5% 5xx, ~26% other errors; ~75% of Google's crawl was HTTPS | Gene (2019) | same |
| A weak server may take about a thousand URLs a day | Gary Illyes (Google, 2023) | "Staging and launching a site" |
| A rendered page makes ~50-60 fetches; with a 60-70% shared-cache hit rate ~20 real fetches, ~20x the crawl volume of HTML alone | Erik Hendriks (Google, 2019) | "Rendering (WMConf MTV '19)" |
| A few broken image links redirecting endlessly kept an 80k-URL store at ~55k indexed until removed | Crystal Carter, Martin Splitt (2022) | "Curing crawling chaos" |
| A robots-blocked inventory script made ~3 million listing pages soft 404s | Jamie Indigo (guest, 2023) | "JavaScript product page problems" |
| ~12% of landing pages had improper links (Web Almanac) | Gary Illyes (Google, 2022) | "Let's talk about UX and SEO" |
| Only one of the top 200 home pages was valid HTML | John Mueller, Martin Splitt (Google, 2025) | "Demystifying SEO for developers" |
| 70-80% of LCP elements are images; LCP is the most-failed vital; only 29% of HTML is served via a CDN | Barry Pollard (Chrome, 2023) | "The 9 most effective Core Web Vitals opportunities of 2023" |
| Signed exchanges cut a publisher's LCP by ~300 ms (dated; check SXG support before investing) | Jeffrey Jose (Google, 2021) | "Preparing for page experience ranking" |
| Google roughly buckets pages slow/okay/fast; Lighthouse 90 vs 95 makes no difference | Martin Splitt (Google, 2020) | "Page Speed: SEO Mythbusting" |
| Core Web Vitals are a "tiny" factor in most cases | John Mueller (Google, 2024) | "Deciphering INP and Core Web Vitals" |
| Page-weight budget of about 500 KB; more than ~200 KB of JS is large | Eric Enge (guest, 2020); Google (2021) | "Page Speed: SEO Mythbusting"; "How to improve First Input Delay" |
| Identical HTML and JS test sites were indexed about equally fast; subpages were found faster on the HTML site | Martin Splitt (Google, 2023) | "JavaScript page performance problems" |
| A JS site took about 3-6 months to fully reflect a rebuild; removing a loading overlay lifted traffic within days | Bartosz Goralewicz (guest, 2023) | same |
| Google uses rendered CSS to judge relative heading importance (a styled-down H1 or giant H3 sends mixed signals) | Gary Illyes (Google, 2020) | "How Search Off the Record tackles SEO and web development" |
| A missing home-page H1 is a common, easy fix (practitioner view; Google says a missing H1 isn't a ranking problem as such) | Crystal Carter (2022) | "Which SEO tools and tests should every developer know?" |
| Change of Address keeps forwarding for a 180-day window | Glenn Gabe (guest, 2020) | "Site Migrations: SEO Mythbusting" |
| Use rel=canonical for legitimate syndication/cross-posting (older advice; Google's current written guidance on syndication isn't in the local docs copy, so re-check it before relying on this) | Tom Greenway, John Mueller (2018); Martin Splitt (2020) | "Deliver search-friendly JavaScript-powered websites"; "Canonicalization: SEO Mythbusting" |
| Since July 2024 sites not accessible on mobile are no longer indexed (note-taker's comment; not in the local Google docs copy) | video note | "Mobile-first Indexing: Is Google Planning Opt-in/Opt-out?" (2019) |
| Web Almanac 2020 (home pages): 75% valid robots.txt on mobile, 53.6% canonical, 99% title, ~68.6% meta description, 33.1% desktop / 20% mobile passing CWV, 77.4% HTTPS on desktop | Aleyda Solis (guest, 2021) | "The state of web search engine optimization" |

## Conflicts resolved in the second pass (2026-10-27)

| Video statement | Wins | Resolution in the skill |
|---|---|---|
| Googlebot reads the first 15 MB of HTML (Illyes and Sassman 2022; Splitt 2023) | Google docs + Mueller 2026: 15 MB is the infrastructure default; Googlebot for Search uses 2 MB of HTML (K1) | K1 keeps 2 MB; 15 MB recorded as history |
| Google doesn't use sitemap `lastmod`, "highly unreliable" (Illyes 2022) | Docs (build sitemap) + Mueller 2026: used when consistently accurate | L3 unchanged |
| Noindex unimportant page types to focus crawling (Carter 2022) | Docs (crawl budget): noindex doesn't save crawling; use robots.txt for spaces you never want crawled | B8/K6 unchanged; Avoid row kept |
| Let the old domain go once its crawling fades (Splitt 2020) | Docs (site move): keep redirects at least 1 year, for users indefinitely | V4 states the docs rule |
| Rendering via web workers is generally fine (Splitt 2019) | Newer Splitt 2021: the renderer doesn't reliably wait for worker network responses | U5 |
| Dates in URLs don't affect crawling, indexing or ranking (Google 2021) vs marketing-skills "no dates in new blog paths" | Google: no ranking effect | architecture.md keeps "no dates" only as an editorial preference (refreshing dated URLs is harder), not an SEO rule |
| Put nofollow on facet links to stop crawling (Mueller 2021) | Docs (qualify outbound links): for your own pages use robots.txt, not nofollow | B11 unchanged; Avoid row kept |
| HTTPS gives a small ranking boost (Google 2020) | Docs (page experience, 2026-09-22): beyond Core Web Vitals, page-experience aspects incl. HTTPS don't directly help ranking | D1 unchanged; claims history only |
| Crawl budget matters above "a few thousand pages" (Waisberg 2021) or "several hundred thousand" (2020) | Docs (crawl budget): ~1M+ pages changing weekly or 10k+ daily, or many "Discovered - currently not indexed" | K6 unchanged |
| URL Inspection on a redirecting URL shows the target's result (Splitt 2019) | Docs (URL Inspection): the indexed view reports the tested URL; the live test follows redirects silently | R1 updated |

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
