# AI search techniques (AEO / GEO): full reference

Merged and de-duplicated from the four sorted topic files (batches 01-33) distilled from the Brian Dean and Ahrefs YouTube channels, 2026-10. Each technique lists steps, **Best for**, **Currency** and source video ids. Brian Dean video ids: RFcs7_Mn8vk, hU-4cZloVtk, AwuIC8-4eW8, _YYByheCM6Q, v3fL5UAK-bU (his own brands are Backlinko and Exploding Topics). Everything else is Ahrefs; Brand Radar, Site Explorer and Content Explorer are Ahrefs' own paid products, so treat their mention as promotional and use the free alternatives given.

Batches 17-24 (Ahrefs 2018-2022) contain no generative-search material; their only contributions are T38 and T39.

**Upgrade 2026-10-26 (REQ-044):** every item was checked against Google's Search documentation, fetched 2026-10-26 (see `google.md`). Google wins on conflict. Items marked **[Corrected 2026-10]** were rewritten to match Google or newer evidence. T43-T68 and A15-A23 are new, from Google docs and Search Central videos (Google), claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines), written in our own words. Video ids without a label are Ahrefs/Backlinko.

Numbering: T1-T68 are current techniques (this file), T69-T79 in `techniques-2.md`; A1-A25 are in `avoid.md` ("Avoid / outdated").

## 1. How AI search works

### T1. Two influence routes; classic SEO is the foundation
- AI answers come from (a) training data and (b) live retrieval (RAG) of pages that rank in classic search.
- Route 1: be mentioned widely on credible sources so the brand enters training data (refreshed roughly every 6 months, per Ahrefs).
- Route 2: rank in classic search for the pages AI retrieves live.
- Order: rank organically first, then layer AEO on top. AI search can grow alongside classic search; it is not zero-sum. Rankings and long-built authority still feed AI answers.
- Google confirms the retrieval half for its own surfaces: AI Overviews and AI Mode use core ranking systems with retrieval-augmented generation (grounding) and query fan-out. "Optimizing for generative AI search is ... still SEO" (Google docs: AI optimization guide, 2026-07-10). The 6-month training refresh is an Ahrefs claim.
- **Best for:** all sites. **Currency:** current; Google-confirmed for Google surfaces. **Sources:** W3Fq5wiAAcw, uza9GX0E2mw, MLKgbeDeCxU, RwKKLnyXCig, kHYVfexiaSg; Google AI optimization guide.

### T2. Query fan-out: cover the whole topic on your site
- Each prompt fans out into many sub-searches (Ahrefs/Seer: average 9-11, up to 28; deep research can run hundreds). AI stitches the answer from several sources and recommends brands that appear consistently across them.
- List the sub-questions a complete answer needs (for a podcast guide: equipment, hosting, promotion; for a local service: cost, timing, who pays, documents, what happens next) and cover them on the page or in a linked cluster. Aim to own the topic, not one head term.
- Build clusters that answer complex, specific long-tail questions; prompts are conversational and about 5x longer than keywords.
- Treat visible fan-out queries (shown by some ChatGPT/Perplexity tooling) as hints about which subtopics matter, not as a keyword list: they are synthetic, inconsistent and over 95% have zero search volume.
- Avoid thin or duplicate pages per sub-question (see A9). Google now says it directly: creating separate content for fan-out queries or query variations, mainly to manipulate rankings or AI responses, violates the scaled content abuse policy. You also don't need every long-tail variant, because AI systems understand synonyms (Google docs: AI optimization guide).
- **Best for:** all sites; local service pages should cover the adjacent practical sub-questions. **Currency:** current; Google-confirmed (fan-out is described in Google's AI features page and AI optimization guide). **Sources:** 58MR03s0ev8, W3Fq5wiAAcw, uza9GX0E2mw, b8PyeJOE--Y, gReszNnykpg, RwKKLnyXCig, n97sCCcoCvs, RrXRe0Mof_8.

### T3. Fan-out mentions: be named on the pages that rank for the sub-queries
- Sub-queries are often comparisons, "best for", "vs", "alternatives", "is X worth it".
- Find the pages ranking for those sub-queries (autosuggest, People Also Ask, related searches) and work to be mentioned on them, since mentions there feed AI visibility.
- **Best for:** all. **Currency:** current (the mention-visibility link is correlational). **Sources:** tiW6xRYSXmM, n97sCCcoCvs, 6NFei1FbytM.

### T4. Treat each AI platform separately; prioritise [Corrected 2026-10]
- Correction: the platform preferences below are dated snapshots, not fixed rules. Sources shift with model releases; for example, marketing-skills reports listicle and Reddit citations falling sharply on ChatGPT in Aug 2026 (T53). Re-derive them every month from your own cited-URL logs. Google says AI Overviews and AI Mode "may use different models and techniques" (Google docs: AI features), so score them as separate surfaces.
- Citation sources barely overlap between platforms (Ahrefs: only 7 of the top 50 cited domains shared; 86% of top cited sources unique per assistant).
- Google AI Overviews: lean on authoritative sites and Google properties (YouTube, Reddit, Quora). Invest in YouTube and Reddit presence.
- ChatGPT: high-authority publishers (Reddit, Wikipedia, Amazon, Forbes, news). Chase high-authority editorial coverage and Reddit mentions.
- Perplexity: follows Google's top 10 most closely; leans to niche and regional sites. Get listed on niche/regional sites.
- Google AI Mode: favours YouTube, Google, Wikipedia, Quora and social.
- Prioritise by market share (Google AI features, ChatGPT) and overlap with existing SEO; check each platform's cited domains separately; earn mentions across several source types.
- **Best for:** all brands; local brands should expect Google Business Profile, directories, forums and reviews to feed answers. **Currency:** current (2026 data; shifts fast). **Sources:** LXdtraYM1dg, uza9GX0E2mw, gReszNnykpg, tiW6xRYSXmM, Dkemv18SwZQ.

### T5. Map the multi-platform buyer journey
- List where buyers research the category (Google, Reddit, YouTube, review sites, Quora, Amazon reviews) and assume AI assistants research the same places.
- Map each platform to its role: Google to understand the category, YouTube to see it in action, Reddit for user opinions, branded search to decide, ChatGPT for remaining situation-specific questions.
- Plan presence at each stage.
- **Best for:** all brands; locally: Google search and Maps, Business Profile reviews, short videos, AI answers. **Currency:** current. **Sources:** hU-4cZloVtk, RFcs7_Mn8vk, tiW6xRYSXmM, 0R_3iarc8IA.

### T6. Expect Reddit and user-generated content in SERPs and AI answers [Corrected 2026-10]
- Correction: UGC's share of AI citations is volatile. Practitioners report ChatGPT's Aug 2026 retrieval change nearly removed Reddit as a source (marketing-skills), while Google's AI features still show forum discussions. Check per platform; don't build the plan on one UGC site. Google says its AI features can show what's said in blogs, videos and forums, but seeking inauthentic mentions there isn't helpful (Google docs: AI optimization guide).
- Reddit/UGC holds top spots for many queries (people add "reddit" because they distrust affiliate content), and AI Overviews lean on YouTube, Reddit and Quora.
- Answer relevant threads genuinely as the business, disclosed, no spam; consider YouTube presence. SEO now spans YouTube, marketplaces and LLM answers too.
- **Best for:** all. **Currency:** current as opinion (Oct 2024 panel; Reddit's dominance may change). **Sources:** hIE9ckHT2NE, tiW6xRYSXmM, vE_A4IhmkKQ, Ghtc28vjrys.

## 2. Strategy and research

### T7. Brand gap analysis (six gap types)
1. Map branded entities: brand, sub-brands, products, proprietary features/terms, people (founders, authors).
2. Attach the topics and attributes each should be known for (keyword research shows which adjectives people pair with the category).
3. Baseline per platform: SEO metrics plus mentions, citations, impressions and AI share of voice vs competitors.
4. Filter for "mentioned but not cited" (missed citations), "competitor mentioned, you not", and topic association.
5. Bucket the gaps: visibility; narrative (how AI describes you vs your positioning); topic; format (guides, video, reviews, comparisons you lack); web mentions (listicles, review sites, forums naming only competitors); demand (searches where your brand never comes up).
6. Label each gap fix (improve existing), build (new content) or influence (offsite mentions); weigh demand, credibility and citation odds; quick wins first.
7. Repeat on competitors' branded queries.
- Suggested order: technical check, then measurement, then the biggest gap (topic gap: refresh slipped pages; competitor gap: listicles/reviews/Reddit; format gap: video).
- **Best for:** all brands. **Currency:** current; method is tool-agnostic (Brand Radar is Ahrefs' product). **Sources:** E0VFNbZtZKM, uza9GX0E2mw, 58MR03s0ev8.

### T8. "Can AI fully satisfy this?" filter for keyword/prompt targeting
1. Generate seeds and modifiers with an AI prompt; multiply them in a keyword tool; vet by business value, intent and difficulty.
2. Google each keyword. If the AI Overview fully satisfies it, don't target it for clicks; aim for a mention inside the answer instead.
3. If AI cannot fully satisfy it and it has business value, target it with classic SEO (content, links, technical).
4. Target tool and transactional queries for clicks; listicle queries ("best X") for mentions.
5. Find action queries via a keyword tool's matching-terms report with include words such as calculator, checker, generator, template, or an intent filter set to transactional. Free: autosuggest with those modifiers.
- **Best for:** all; local "<service> near me" and emergency queries are action queries where classic local SEO still wins. **Currency:** current. **Sources:** 58MR03s0ev8, b8PyeJOE--Y, KjK5-L-wDVg, EJj4CpzawPI, uza9GX0E2mw, tiW6xRYSXmM, vE_A4IhmkKQ.

### T9. Prefer "AI-proof" topics and build free tools
- Don't base traffic plans on definitions, basic tip listicles and no-expertise how-tos; check which target keywords show AI Overviews (informational queries lose clicks).
- Favour "why" and analysis topics needing expertise, first-hand experience and synthesis; put effort into decision keywords.
- Free tools (calculators, checkers, converters) still get clicks because AI answers don't replace them; they are durable assets.
- Invest in first-hand experience and video.
- Google's own term for this is "non-commodity content" (see T45). Google's example contrasts a generic "7 tips for first-time homebuyers" with a first-hand piece about waiving an inspection.
- **Best for:** publishers and service sites; tools for any site with a real calculation or check to offer. **Currency:** current; Google-aligned. **Sources:** llulQdW2ZXk, UG4qqscHpfI, zojOvpZ83gE, ke-53zivOaw, F9tYTSaeBKU, tiW6xRYSXmM, vE_A4IhmkKQ.

### T10. Competitor mention-gap shortlist ("others only")
1. In an AI-visibility tool, enter your brand, competitors and niche.
2. Per platform, choose "others only" (competitors mentioned, you not); open cited pages/domains.
3. Filter queries containing best, top, versus, vs, compare, comparison, review, alternative, worth.
4. Repeat per platform; revisit regularly (Ahrefs: over 45% of AIO citations change on refresh, about every 2 days).
- Tool-agnostic version: run a fixed prompt set across platforms and list prompts that name a competitor but not you.
- **Best for:** brands with known competitors. **Currency:** current. **Sources:** b8PyeJOE--Y, KjK5-L-wDVg, 6NFei1FbytM, gReszNnykpg, 58MR03s0ev8, RwKKLnyXCig.

### T11. Mine customer conversations for real prompts
- Feed sales calls, support emails, chat logs or relevant Reddit threads (with personal data removed) to an LLM; ask what customers care about, fear and doubt.
- Turn the answers into the prompt set you track and the questions your pages answer.
- **Best for:** businesses with conversation data. **Currency:** current. **Sources:** RwKKLnyXCig.

### T12. Three buckets of effort
1. Be discoverable everywhere (mentions on lists, comparisons, reviews, social).
2. Get cited by AI (extractable, fresh, accurate pages).
3. Keep doing traditional SEO for action queries.
- **Best for:** all. **Currency:** current. **Sources:** tiW6xRYSXmM.

### T13. Read the AI Overview as an intent clue
- The AI Overview (with People Also Ask and related searches) shows the features and subtopics people care about; make sure your page covers all of them, as the #1 page does.
- **Best for:** all. **Currency:** current. **Sources:** vE_A4IhmkKQ.

### T14. Don't trust AI chatbots for search data
- ChatGPT invents search volumes and difficulty scores, misclassifies intent (navigational, local), and may fail or hallucinate when asked to "visit" pages. Verify against real tools and the live SERP.
- **Best for:** all. **Currency:** current (ChatGPT can now browse, unlike in the 2023 video; the data-invention problem remains). **Sources:** 59hsPSrYvmk, bZ7LEJQzfNM, WLVMVCwWJxk.

## 3. Earning mentions off-site

### T15. Earn brand mentions in three tiers [Corrected 2026-10]
- Correction: only **authentic** mentions. Google lists "seeking inauthentic mentions" as a myth: its AI features depend on core ranking (quality) and spam systems, and spam policies explicitly cover attempts to manipulate generative AI responses (Google docs: AI optimization guide; spam policies, changelog 15 May 2026). Any outreach, sample or sponsorship is an owner decision.
- Tier 1 editorial: find the domains and pages AI cites for your topics (cited-domain reports: AI responses, pages, mentions per domain). Target well-linked list/comparison pages before AI cites them (content search: topic + title:best or title:versus, minus your brand, sort by referring domains). Pitch publishers for PR.
- Tier 2 community: check if reddit.com is among cited domains; find the exact threads AI cites or that rank (organic-keywords report on reddit.com, top 5 positions, niche include filter; free: `site:reddit.com <topic>`). Answer genuinely only where you truly fit. Repeat for niche forums and Q&A sites.
- Tier 3 own properties: YouTube, podcast, LinkedIn.
- Aim for mentions on highly linked pages (AIO) and high-traffic pages (ChatGPT/Perplexity).
- Never pay for or fake mentions or reviews.
- **Best for:** all brands; locally: directories, local "best of" lists, community groups, Business Profile, YouTube, the owner's LinkedIn. **Currency:** current. **Sources:** vJHsyq_dbso, 58MR03s0ev8, uza9GX0E2mw, gReszNnykpg, 6NFei1FbytM, RwKKLnyXCig, Qs_p21vLp1A.

### T16. Find the pages AI already cites and get included
1. Find cited domains and cited pages for your niche (filter queries containing best, top, versus, review, alternative) to list the roundups, comparisons and reviews feeding AI answers.
2. Contact their authors/owners to be considered for review or inclusion (offer product samples where relevant).
- Disclose free products; links from sample-for-review deals must be qualified (rel="sponsored" or nofollow).
- **Best for:** product brands and competitive categories; local services via "best <service> <area>" lists and directories. **Currency:** current if honest. **Sources:** YHqtNdbAkfY, vJHsyq_dbso, 6NFei1FbytM, tiW6xRYSXmM.

### T17. "Best X" listicle inclusion after AIO product links (Nov 2025) [Corrected 2026-10]
- Correction: "get onto as many listicles as possible" is narrowed to **genuine editorial** inclusion. Paid or pay-to-play list placements are inauthentic mentions (Google myth list) and break link policies unless qualified. Listicle share of ChatGPT citations reportedly halved in Aug 2026 (marketing-skills, Peec AI data), so don't over-invest in one format (T53).
- From about 3 Nov 2025, Google's "best X" AI Overviews link product names to new Google searches, creating demand for recommended products.
- Check whether AIOs now show on your commercial "best X" queries.
- Get onto as many relevant listicles as possible rather than chasing today's few cited pages; target pages ranking for predictable fan-out patterns ("best X for Y", "best X [year]", "top X", "X vs Y", "is X worth it", "X alternatives") found via autosuggest, PAA and related searches.
- Offer YouTubers the product for honest reviews (disclosed); spend about 30 minutes a day genuinely helping in a niche subreddit.
- **Best for:** product brands; services via local "best of" lists. **Currency:** current late-2025 observation with no sales data yet; listicle placement is spam-prone and may be temporary; disclosure required. **Sources:** 6NFei1FbytM, RwKKLnyXCig.

### T18. Be one of the few products AI Overviews name
- AI Overviews narrow a "best X" choice to a handful of products, summarise the comparison and borrow Google's trust, so being named beats ranking among many blue links.
- Because product links in AIOs open a new Google search, track branded/product search volume as an AIO effect, and make sure product pages, merchant listings and ads exist for product-name queries.
- **Best for:** e-commerce, SaaS, branded products. **Currency:** current as of early 2026 (opinion plus an interface behaviour that can change). **Sources:** YOJupUEXUWA, i8-pTvf15uM.

### T19. Brand-topic association: unlinked mentions are wins
- Treat unlinked brand mentions as a win in PR/outreach, not a consolation prize; they teach AI the brand-topic association.
- Pitch for mentions on credible sites that put the brand name next to the specific topic you want to own ("Brand, [city] [service]"), repeatedly: press, roundups, community discussions, partner pages.
- Don't chase backlinks alone for AI visibility.
- **Best for:** all, including small local brands. **Currency:** current, but based on Ahrefs' own correlation study (75,000 brands), not a confirmed Google factor. **Sources:** LIP9f_VI6qE, 8S4ewSQPs8s, SRlfk1ufZ1o, SIXVq28jTc4.

### T20. Get described beyond your own website
- If ChatGPT names competitors but not you, it is usually because you are only described on your own site.
- Get covered in third-party articles, forums, already-ranking pages and lists; a strong blog that others cite helps; mentions in more places beat on-site files.
- **Best for:** all. **Currency:** current. **Sources:** YQMRGFMu3DY, kHYVfexiaSg.

### T21. Own one concept: one consistent positioning statement everywhere
- LLMs work on entities, not page-keyword matches.
- Choose the concepts you want tied to the brand; state in one line what makes you unique (narrow the niche if you can't); decline adjacent markets where you'd be one of many.
- Write one consistent description (what the brand is, who it is for) and use it in every listing, review profile, article, community and profile.
- Get mentioned next to those concepts across source types (news, research, comparison reviews, YouTube how-tos) and keep the association consistent over time.
- **Best for:** all brands; local businesses via listings/citations ("<specialism> in <town>" phrased the same way everywhere). **Currency:** current (Brian Dean's anecdotes from his own brands; not independently shown). **Sources:** _YYByheCM6Q, AwuIC8-4eW8, v3fL5UAK-bU.

### T22. Directories and listings as AI evidence
- Foundation listings (Google Business Profile, Yelp, Apple Maps, Bing Places) and the directories that dominate your niche bring referrals and signal to AI assistants that the business is real.
- Only real directories customers use; keep facts identical across them.
- Google says Business Profile and Merchant Center information can appear in AI responses, and lists keeping both up to date as an AI-features best practice (Google docs: AI features; AI optimization guide). See T47.
- **Best for:** local and new businesses. **Currency:** current; Google-aligned for Business Profile. **Sources:** iXUel633tAk.

### T23. Moments that trigger unprompted conversation
- A genuine trigger (product woven into a creator's story with a real charity element) created unprompted Reddit/X conversation that became training/retrieval data (Reddit licenses data to Google and OpenAI).
- Track AI mentions and impressions after the moment; it only lasts if the product holds up.
- **Best for:** consumer brands with budget. **Currency:** current case study; causation is Ahrefs' interpretation. **Sources:** rgU7IbrFo8o, KjK5-L-wDVg.

### T24. Use YouTube to get cited
- YouTube is the most cited domain in AI Overviews/AI Mode, and YouTube mentions correlate strongly with ChatGPT visibility (Ahrefs).
- Find queries where AI already cites YouTube: in an AI-visibility tool enter a big channel in your niche (or your topic), open the topics report, filter cited domain = youtube.com; make videos on those topics to target Google, YouTube and AI answers together. Free: run the prompts and note where YouTube appears in AIO/AI Mode sources.
- Make "search hit" videos that answer a specific query; video is hard for AI summaries to replace.
- **Best for:** brands able to produce video; local businesses only with genuine footage. **Currency:** current (correlations are Ahrefs' studies; Brand Radar is Ahrefs' paid product). **Sources:** _b_cTpLHMTM, lgUrHqaPrhU, 58MR03s0ev8, J0lLvVYahNY, RwKKLnyXCig, Qmi_oR2-YiE.

## 4. Your own site as the source of truth

### T25. Make the site the clear, contradiction-free source of truth (official facts/FAQ)
- The site is the only source LLMs use that you fully control, and they check others against it.
- State clearly and completely what you do, what you offer and who it's best for.
- Fill every information gap with official, specific content (an FAQ with concrete numbers, dates, facts): AI prefers specific claims over vague ones, so if you leave gaps, others' specifics (even wrong ones) win.
- Publish honest comparison content where people compare options.
- Keep facts identical across site, Business Profile and listings; fix third-party sites that describe you inconsistently.
- **Best for:** all brands; local businesses (verified facts identical everywhere). **Currency:** current. **Sources:** BFiLXdwhi3o, RFcs7_Mn8vk, Y_QrXGeNfQU, uza9GX0E2mw, XLLG-wwv5ok.

### T26. Monitor and correct how AI describes you
1. Ask AI tools about your brand and product names; compare the stated facts with your own pages (Inspired Taste built a tracker that crawled their pages and compared ingredients in AI answers: 34 wrong answers in 393).
2. Run a regular mention audit: drops, lists that removed you, inaccurate or negative descriptions, sentiment.
3. Monitor third-party pages about the brand (Reddit, Medium, blogs, directories) because AI treats them as evidence.
4. When something is wrong: publish the correction on your own site first, then ask the third-party source to fix it; send feedback to Google on the AI answer.
- Never plant fake sources (deceptive).
- **Best for:** all brands. **Currency:** current. **Sources:** J0lLvVYahNY, Y_QrXGeNfQU, vJHsyq_dbso, uza9GX0E2mw, E0VFNbZtZKM, XLLG-wwv5ok.

## 5. Content that gets cited

### T27. Write for extraction: BLUF, self-contained, entity-rich, plain [Corrected 2026-10]
- Correction: frame this as **reader-first writing**, not an AI format. Google says you don't need to rewrite content for AI systems or "chunk" it, and that its systems understand several topics on one page and synonyms (Google docs: AI optimization guide, mythbusting). Keep answer-first sections, clear headings, scope and named entities because readers benefit. The "rewrite This/It openers" rule is an Ahrefs heuristic that may help third-party engines quote a passage; it is not a Google requirement. Never apply a fixed word count (A15).
- Put a one-to-two-sentence direct answer at the top of the page and open each section with its answer (bottom line up front), then context; key points at start and end.
- Put the most citable points (stats, steps, key facts, direct answers) near the top and under clear descriptive headings.
- Make each H2 section make sense alone: read it out of context; rewrite if it relies on earlier text or starts with "This", "It" or "As mentioned".
- Name concrete entities (brands, products, places, numbers) and how they relate.
- Short subject-verb-object sentences, one idea each; if it needs two reads, simplify. Confident and truthful; no buzzwords or hedging.
- Add scope: who it applies to, who it doesn't, when it doesn't hold (for example a service answer stated with its real conditions).
- Don't break everything into choppy FAQ blurbs. There is no special "AI format"; write for humans.
- **Best for:** all informational and service pages. **Currency:** current. **Sources:** 58MR03s0ev8, 5OccF4g0UKI, uza9GX0E2mw, EJj4CpzawPI, SNiehuLPK5U, gReszNnykpg, JMh3A6bEvzQ, Qorc_Et1Mys, EeocVsZQZ-M, _RVG1pJlGNE, zlNIHl92b3k.

### T28. Answer, don't pad; favour cited formats
- Length doesn't earn citations (Ahrefs: word count correlates 0.04 with citation). Answer quickly; don't pad to 3,000 words. Google agrees: "There's no ideal page length" (AI optimization guide), and writing to a word count is a warning sign (helpful-content guidance).
- Favour listicles, X-vs-Y comparisons, reviews and original data (Ahrefs: 43.8% of ChatGPT-cited pages are lists/comparisons/reviews).
- **Best for:** all content sites. **Currency:** current (Ahrefs correlation data). **Sources:** 5OccF4g0UKI, 58MR03s0ev8, uza9GX0E2mw, gReszNnykpg, RwKKLnyXCig, JMh3A6bEvzQ, Qorc_Et1Mys.

### T29. Keep cited pages fresh with real updates
- Update your best pages on a refresh cycle with meaningful changes: new stats, current examples, removed stale parts.
- Refresh decayed pages with genuinely new content; afterwards watch AI citations (AIO, ChatGPT) as well as organic traffic (Ahrefs reports citations rose within days of one refresh).
- Change the visible date only when the update is real (date-only changes are not updates; see A6). Google's self-assessment asks: "Are you changing the date of pages to make them seem fresh when the content has not substantially changed?" (creating helpful content, 2026-10-05).
- Third-party evidence for a cycle (claims, SE Ranking via claude-seo): content updated within 3 months is ~3x more likely to be cited.
- **Best for:** all. **Currency:** current. **Sources:** 5OccF4g0UKI, 58MR03s0ev8, uza9GX0E2mw, gReszNnykpg, RwKKLnyXCig, JMh3A6bEvzQ, SRMT6tR2aT0.

### T30. Brand your original frameworks
- Name genuinely original methods with your brand ("[Brand] content scoring matrix"), define them, and repeat the name across blog, social, podcasts and Reddit so AI credits you instead of absorbing the idea.
- **Best for:** brands with real proprietary methods. **Currency:** current; only if the process is real. **Sources:** 5OccF4g0UKI, uza9GX0E2mw.

## 6. Technical access for AI

### T31. Let AI crawlers in (robots.txt, CDN/WAF) [Corrected 2026-10]
- Correction: the six-token list was incomplete, and ClaudeBot was not classified. Use the full table in `ai-crawlers.md` (T57). It separates training crawlers (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended...), search-index crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot) and user-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User, Google-NotebookLM, Google-Agent), which may ignore robots.txt. Google lists "crawling is allowed in robots.txt, and by any CDN or hosting infrastructure" as an AI-features best practice (Google docs: AI features). Don't geo-block the US: Google crawls mainly from US IPs (Google crawler overview; Google video).
1. Open /robots.txt; look for Disallow rules that apply to GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot and Google-Extended; remove unintended ones.
2. Check CDN/WAF behaviour (Cloudflare's AI-bot setting that writes robots.txt rules is on by default; bot-fight modes can return 403s).
3. Or run a site-audit crawl that flags blocked AI bots (a 5-minute job).
4. Decide per bot: training crawlers (GPTBot, Google-Extended token) vs search/retrieval crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot). Blocking retrieval bots removes you from those answers.
- Google-Extended is a robots.txt control token, not a separate crawler (Google fetches with Googlebot); blocking it opts out of Gemini training/grounding only, not Google Search or AI Overviews.
- **Best for:** all sites. **Currency:** current. **Sources:** 58MR03s0ev8, RyJYGpVyl0o, Y_QrXGeNfQU, uza9GX0E2mw, gReszNnykpg, _f8cZib2Sc8.

### T32. Retrieval-friendly pages [Corrected 2026-10]
- Serve key content in the HTML. For Google this is not strictly needed: Google processes JavaScript as long as it isn't blocked (AI optimization guide; JS SEO basics, 2026-03-04). Several third-party AI crawlers, ChatGPT's among them, are reported not to render JS (Ahrefs; claude-seo). So the conservative rule is to server-render main content, prices or conditions, and contact details, then test with `curl` and with JS disabled.
- Fast pages and a good page experience: Google lists page experience (devices, latency, clear main content) as an AI-features best practice. "Slow pages get dropped from real-time retrieval" is an Ahrefs claim, not Google's.
- Clean H1/H2/H3 hierarchy and semantic HTML help readers and screen readers. Google says perfect semantic HTML isn't required.
- Structured data: Google says it isn't required for AI features and there's no special schema, but keep using it for rich-result eligibility. It must match visible content (AI features; structured data general guidelines, 2026-07-10).
- Important content in text form, supported by images and video (Google docs: AI features).
- **Best for:** all sites. **Currency:** current (corrected to Google's JS position). **Sources:** RyJYGpVyl0o, uza9GX0E2mw.

### T33. Redirect AI-hallucinated URLs
- Find URLs that get AI-referrer traffic but return 404 (analytics filtered to AI referrers + 404 page title, or server logs) and 301 them to the closest real page.
- **Best for:** all sites, especially those with guessable URL patterns. **Currency:** current. **Sources:** RyJYGpVyl0o, uza9GX0E2mw.

## 7. Measurement

### T34. Measure AI visibility as a probability, at scale
- AI answers vary every run; asking once or twice proves nothing.
- Ask each prompt several times per platform and report share of answers (k of N), not a single rank.
- Track a fixed prompt set over repeated runs; benchmark share of voice by counting how often your brand vs each competitor is mentioned.
- Keep classic rank tracking alongside.
- **Best for:** anyone tracking AI visibility. **Currency:** current (skits and quizzes in the sources promote Ahrefs' tools). **Sources:** W3Fq5wiAAcw, uza9GX0E2mw, PW14dH1ZQ2w, -uQPUw9JD1Y, 2P_6cg7D__g, WHw9QSv5fhw.

### T35. Three visibility states and target response types
- Classify each query/platform as: cited with a link; mentioned without a link; not visible. Fix absence first; don't ignore unlinked mentions (they teach the brand-topic association).
- Match the target response type to the business: step-by-step guides (service businesses recommended as the expert), direct factual answers (publishers; little click value), video citations (YouTube); product sellers want category queries ("best <product>").
- The gap between a topic's AI impressions and your mentions is the opportunity.
- **Best for:** all brands. **Currency:** current. **Sources:** SIXVq28jTc4, uza9GX0E2mw.

### T36. Track the whole SERP, not just rank
- For each money keyword, record whether the brand appears in the AI Overview text, its source list, and the blue links; a #1 organic result now sits below ads and an AIO.
- Aim for several slots at once (organic, AIO recommendation, AIO source, ads, shopping).
- **Best for:** commercial keywords. **Currency:** current. **Sources:** _0cQ8eCcWe0, lt1bA0NU5wY.

### T37. Spot and measure AI Overview click loss in Search Console [Corrected 2026-10]
- Correction: (1) Use the Search Console **Generative AI performance report** for AI-feature impressions by page (T48), and don't infer AI impressions from totals alone. (2) AI Overview and AI Mode data are already counted inside Performance totals (Web search type), so totals can't be split into classic vs AI clicks (Google docs: AI features; changelog June 2025). (3) Before reading a click-loss pattern, check the Search Console Data Anomalies page (Google: debugging traffic drops). Per claude-seo, impressions/CTR/position were unreliable 13 May 2025 - 27 Apr 2026; this is not in the fetched Google docs, so verify it there, and don't compare across that window (A21).
- Signal: impressions rising and average position improving while clicks fall suggests AIOs are taking clicks.
- Classify GSC queries as action/transactional vs informational; report clicks and CTR separately; flag informational pages whose CTR collapsed while impressions held.
- Featured snippets now share space with AIOs, so snippet wins pay less.
- Response: build a returning audience (email, community) and video rather than chasing the lost clicks; shift effort to action queries (T8).
- **Best for:** informational publishers and content-heavy sites. **Currency:** current. **Sources:** J0lLvVYahNY, tiW6xRYSXmM, IIU3GJi3kW4.

### T38. Re-base CTR assumptions for AI Overviews
- Old click-share rules (#1 ~30%, #2 ~15%, #3 ~10%) and 2019 CTR curves are dated; when estimating traffic potential or flagging low-CTR queries, use current curves and inspect the live SERP for AI answers.
- **Best for:** all sites. **Currency:** method current; old curves dated (A11). **Sources:** nFqHWjgM3_U, 73lj6m6Xulc, FXVEb_eklhk.

### T39. Zero-click check via traffic potential
- Compare keyword volume with the top-ranking page's actual traffic; a big gap shows queries answered on the SERP (answer boxes, unit conversions) and now those answered by AIOs.
- Free: GSC impressions vs clicks for the query; inspect the live SERP.
- **Best for:** all sites. **Currency:** current method. **Sources:** xsVTqzratPs, MAikiySP5Yc, DZE7FbMBuJY.

### T40. AI referral traffic: GA4 channel, landing pages, conversions, attribution [Corrected 2026-10]
- Correction: GA4 now has a native AI-assistant channel (claude-seo: live around 13 May 2026, `medium=ai-assistant` for ChatGPT, Gemini, Claude, DeepSeek, Copilot, Grok). It **excludes** Google AI Overviews/AI Mode, which arrive as Google organic, and it needs a Perplexity check. It is forward-only. Use it where present, and keep the custom regex channel below for history and for missing sources (T50). Google's own position: clicks from AI-Overview result pages are "higher quality" (more time on site), so judge them by conversions (Google docs: AI features; blog May 2025).
- GA4: Admin > Data display > Channel groups > copy the default group > add channel "AI traffic" with source matching a regex covering chatgpt.com, chat.openai.com, perplexity, gemini.google.com, copilot.microsoft.com, claude.ai, deepseek.com; place it above Referral; view in Reports > Acquisition > Traffic acquisition with the new group.
- Expect undercounting: ChatGPT source links pass referrers but in-content links for paid users may not; Claude passes them; Perplexity web yes, desktop app no; Copilot web yes, Windows app no; Grok none. Recheck; referrer behaviour changes often.
- Judge AI search by conversions (sign-ups, leads), not raw clicks; compare its conversion rate with organic.
- Review which landing pages receive AI traffic; keep them accurate with clear calls to action; investigate important pages with zero AI referrals (content, crawling, or topic not surfaced).
- Add "How did you hear about us?" with options such as ChatGPT, Perplexity, other AI assistant, Google AI Overview to enquiry, sign-up or checkout forms or a post-purchase survey.
- **Best for:** all sites with analytics and forms. **Currency:** current. **Sources:** 9TpyYFcAhmk, uza9GX0E2mw, Y_QrXGeNfQU, MLKgbeDeCxU, 58MR03s0ev8, JS5gKesQFzM.

### T41. AI bot log analysis
- Read bot hits from server logs (raw access logs from shared hosting work) or a CDN integration.
- Separate training bots (GPTBot, ClaudeBot, CCBot; Google-Extended is only a token and never appears in logs) from search-index bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot) and user-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User). User-triggered hits mean a real person's prompt pulled the page. [Corrected 2026-10: three-way split]
- Pages hit often by retrieval bots are likely being cited; important pages bots never visit may be poorly linked internally.
- Verify identity: user agents are spoofed. Check Googlebot by reverse DNS or Google's published IP ranges (Google video); others by the vendor's IP list or Web Bot Auth signatures where offered (claude-seo).
- **Best for:** sites with log access. **Currency:** current. **Sources:** 9TpyYFcAhmk, uza9GX0E2mw, 58MR03s0ev8.

### T42. Monthly AEO review and a this-week starter list [Corrected 2026-10]
- This week: (0) [Corrected 2026-10] confirm money pages are indexed and snippet-eligible, and the site is included in Search generative AI features in Search Console (T43, T44); export the GSC Generative AI report baseline (T48); (1) check robots.txt and the WAF let retrieval bots in; (2) set up the GA4 AI channel (native + custom); (3) add "how did you hear about us" plus "what did you type"; (4) make meaningful, non-commodity updates to your top 5-10 pages; (5) run a brand gap analysis; (6) list your top 10 genuine mention targets from cited-domain/page reports.
- Monthly: AI share of voice vs competitors; which domains cite you (new ones?); topic coverage (gaps closed?); mention sentiment and accuracy.
- Quarterly: deeper competitive audit.
- **Best for:** all brands. **Currency:** current. **Sources:** Y_QrXGeNfQU, uza9GX0E2mw, 58MR03s0ev8.

## 8. Added 2026-10: Google eligibility, controls and content (T43-T47)

### T43. Google eligibility gate for AI features
1. URL Inspection per money page: indexed, crawl allowed, fetch OK, user-declared canonical = Google-selected canonical.
2. Confirm the page can show with a snippet. There must be no `nosnippet`, no `max-snippet:0` and no `noindex` (meta tag or `X-Robots-Tag`), checked with curl and URL Inspection's crawled HTML.
3. In Search Console, confirm the site is **included in Search generative AI features**. The AI optimization guide (2026-07-10) names this an eligibility condition; the Oct 2026 "control what you share" page lists the Search generative AI control.
4. Meet the Search technical requirements: Googlebot not blocked, HTTP 200, indexable content.
- Google: "There are no additional requirements to appear in AI Overviews or AI Mode", and indexing/serving is never guaranteed (AI features).
- **Best for:** all sites. **Currency:** current (Google, 2025-12-10 / 2026-07-10). **Sources:** Google docs: AI features, AI optimization guide, technical requirements, URL Inspection.

### T44. Preview controls decide AI-feature use of your text
- `nosnippet` blocks text snippets everywhere in Google (web, Images, Discover, AI Overviews, AI Mode) and stops the page being a direct input to AIO/AI Mode. `max-snippet:[n]` caps how much text can be used, including as AI input. `data-nosnippet` (on `span`, `div` and `section` only) excludes passages. `noindex` removes the page entirely. With conflicting rules, the more restrictive one wins.
- Use: never put `nosnippet` on pages you want cited. Use `data-nosnippet` for passages you must not see quoted out of context (volatile prices, legal small print). Add it in the initial HTML, not by JS later.
- Troubleshooting: if content still appears, check that Googlebot sees the control (URL Inspection), then allow recrawl time (days to months) and request recrawl.
- Google-Extended limits training and grounding in some other Google systems (Gemini apps, Vertex AI), not Search.
- Structured data stays usable even inside `data-nosnippet` and isn't limited by snippet rules, except description fields.
- **Best for:** all; publishers and sites with sensitive passages. **Currency:** current (robots meta spec 2026-03-24). **Sources:** Google docs: robots meta tag, AI features, blog May 2025; Google video (snippet controls).

### T45. Non-commodity content: Google's main lever
- Google says this "will likely influence your website's presence in generative AI search in the long run more than any of the other suggestions" (AI optimization guide). Attributes:
  - a unique point of view, such as a first-hand review;
  - expert or experienced takes beyond common knowledge;
  - organised for readers (sections, headings);
  - supporting images and video;
  - no content made for every query variant.
- Self-check: "Is this content that my visitors would find satisfying?" Then apply Who/How/Why. Who: bylines where readers expect them, plus author background. How: disclose automation or AI where readers would ask. Why: to help people, not to attract clicks. Warning signs: writing to a word count, faking freshness, entering topics without expertise.
- If AI tools assist, fact-check everything, including titles, meta descriptions, structured data and alt text (gen-AI content guidance, 2026-10-01).
- **Best for:** all; decisive for publishers and affiliates. **Currency:** current. **Sources:** Google docs: AI optimization guide, creating helpful content (2026-10-05), using gen-AI content.

### T46. Images, video and multimodal search
- Support text with high-quality, relevant images and video. AI features can show them, and multimodal searches (Lens, Circle to Search, image upload) return AI answers with links.
- Following image and video SEO best practices "is already optimizing for generative AI search" (Google). Specify a preferred image via schema.org `image` or `og:image`.
- Measure with Search Console's **multimodal** search-type filter (Performance and Generative AI reports; Sept 2026).
- Third-party claim (claude-seo): pages with images, video or charts are reportedly selected ~156% more often. Treat it as a correlation.
- **Best for:** e-commerce, local (real photos), how-to and publishers. **Currency:** current. **Sources:** Google docs: AI optimization guide, blog May 2025, blog Sept 2026, image best practices (2026-03-02).

### T47. Business Profile, Merchant Center and Business Agent as AI inputs
- Google says AI responses can include product listings and local business information, and that Merchant Center feeds and Business Profiles help. Keep hours, categories, services, products and prices current and identical to the site.
- Merchant experiences like **Business Agent** (a conversational brand chat on Search) and protocols like UCP may matter depending on the business (Google guide; eligibility varies by region).
- **Best for:** local, e-commerce. **Currency:** current (2026). **Sources:** Google docs: AI optimization guide, AI features, establish business details.

## 9. Added 2026-10: measurement (T48-T51, T55, T61, T63)

### T48. Search Console Generative AI performance report
- Shows **impressions** of your URLs in generative AI features (AI Overviews, AI Mode) in Search, with a separate Discover view. Dimensions: pages, countries, devices (Search), dates (hourly to monthly). Launched 3 Jun 2026 to a subset; **all sites since 31 Aug 2026**. No clicks, CTR, position or queries (claude-seo adds: 1,000-row export cap, newest data preliminary).
- Use: export monthly, then list pages with AI impressions vs pages you want cited. Pages with impressions but low conversions need clearer next steps. Wanted pages with none go back to Steps 1-2 and 7.
- **Best for:** all verified sites. **Currency:** current. **Sources:** Google blog 3 Jun 2026; AI optimization guide; claude-seo.

### T49. Search Console data caveats for AI analysis
- AI Overviews and AI Mode are counted in Performance totals (Web search type; AI Mode since June 2025), so classic and AI clicks can't be split from totals.
- Check the Data Anomalies page before diagnosing any drop or rise (Google: debugging traffic drops, 2025-12-10).
- Per claude-seo, impressions, CTR and position were unreliable 13 May 2025 - 27 Apr 2026 (clicks fine). This is not stated in the fetched Google docs: verify it on the Data Anomalies page before relying on it.
- **Best for:** all. **Currency:** current. **Sources:** Google docs: AI features, changelog, debugging traffic drops; claude-seo.

### T50. GA4: native AI channel plus custom regex
- Use the native AI-assistant channel where available, and keep the custom "AI traffic" channel (T40) for continuity and for sources the native one misses. Note that Google AI Overviews/AI Mode visits stay in Organic Search.
- Expect leakage into Direct (apps, copy-paste). Report the AI share of conversions, not just sessions.
- **Best for:** all with GA4. **Currency:** current (native channel per claude-seo, ~May 2026; not in Google Search docs). **Sources:** claude-seo; Ahrefs (9TpyYFcAhmk).

### T51. The visibility ladder and framing
- Record each run as: retrieved (read, not shown; only visible in logs or tooling) > cited (source link) > mentioned (named) > **recommended** (on the buyer's shortlist), plus the shadow rung **recommended-against**.
- Record framing: favourable, neutral, hedged, negative.
- A rising citation rate with a flat recommendation rate means the wider web doesn't yet back the claims. Fix that off-site (Steps 4 and 8), not with more own-site pages. Test: "If the model ignored our domain, would the rest of the web still shortlist us?"
- **Best for:** brands in competitive categories. **Currency:** current (practitioner framework). **Sources:** marketing-skills (citations-vs-recommendations).

### T55. Prompt-tracking hygiene
- Collapse wording variants into one core prompt per intent; spend the budget on repeat runs.
- Use a fresh session (logged out, or a new chat without memory) for each run. Report "k/n" with n.
- Noise rule: 4/5 to 3/5 is noise; 4/5 to 0/5 sustained over a month is signal.
- Keep only prompts that would change revenue.
- Diagnose each miss as technical, comprehension or trust (SKILL Step 6).
- **Best for:** anyone tracking AI visibility. **Currency:** current. **Sources:** marketing-skills (format-volatility, ai-seo).

### T61. Measurement triad and the attribution blind spot
- Combine three sources: prompt tracking, self-reported source (with a "What did you type?" follow-up that yields real prompts), and sales or enquiry notes.
- Watch branded-search lift (GSC brand queries, Google Trends) without a matching campaign as an AI-influence proxy.
- Claim (SimilarWeb via marketing-skills): after a ChatGPT recommendation, only ~9% of the next week's extra visits arrived as visible AI referrals; most came as branded search or direct.
- **Best for:** all. **Currency:** current. **Sources:** marketing-skills (citations-vs-recommendations, attribution).

### T63. Third-party tool claims are heuristics
- Google (5 Jun 2026): no third-party tool has access to Google's internal ranking or AI systems. Be wary of tools that promise ranking success or claim "internal" metrics. Search Console is the first-party source.
- Label every AI-visibility score, GEO score or tracker figure (including the SEO Auditor's) as a heuristic. Show the method and the n.
- **Best for:** all reporting. **Currency:** current. **Sources:** Google docs: AI optimization guide; changelog 5 Jun 2026 (third-party SEO guidance); claude-seo.

## 10. Added 2026-10: off-site, positioning and volatility (T52-T54, T56, T60, T62, T64, T66)

### T52. Self-promotional "best X" pages can feed competitors
- Claim (Lily Ray's 100-query B2B study, spring 2026, via marketing-skills): self-promotional listicles earned 323 AI Overview citations, but in 224 (69%) the answer recommended competitors. The model mines the page for category facts and builds the shortlist from consensus.
- Do instead: name the category leader honestly, say what it does well, then show the specific cases where you differ. Local businesses: don't publish "best <service> in <area>" with yourself #1.
- **Best for:** SaaS, e-commerce, local services. **Currency:** current (single study; claim). **Sources:** marketing-skills.

### T53. Format and source volatility; owned "official" pages as the hedge
- Claims (Peec AI data via Tomek Rudzki and Lily Ray, Aug 2026, through marketing-skills): after a ChatGPT model update, listicles fell from 15.77% to 7.80% of ChatGPT citations and comparison pages from 9.08% to 6.17%. Background fan-outs shifted toward `site:` and "official" searches. Other practitioner reports: Reddit nearly vanished as a ChatGPT source, and business-owned sites are ~60% of Gemini citations.
- Rule: keep owned official pages (service/product pages, facts page, pricing where verified, docs, original data) complete and current. Spread off-site work across source types. Re-read your own cited-URL logs monthly.
- **Best for:** all. **Currency:** snapshot (Aug-Oct 2026); expect further change. **Sources:** marketing-skills.

### T54. Observe ChatGPT's real fan-out queries
- Run a priority prompt with search on, open DevTools > Network, reload the conversation, open the conversation payload and search for `queries`. These are the literal background searches.
- Use them to plan sub-topic coverage and to spot `site:` targets: those domains' profiles become priority listings. Never publish a page per query (A9).
- **Best for:** brands with priority prompts. **Currency:** current (the interface may change). **Sources:** marketing-skills.

### T56. Map each assistant to its index and check presence
- Copilot answers from Bing: verify indexing in Bing Webmaster Tools and submit changes via IndexNow.
- Gemini/AI Mode/AIO: Google index plus Knowledge Graph.
- ChatGPT search: its own OAI-SearchBot index plus partners (marketing-skills reports Bing-based retrieval).
- Claude web search: reported to use Brave, so check `site:` on search.brave.com.
- Perplexity: its own index plus others.
- All mappings except Google's are vendor-reported or practitioner-reported. Recheck each quarter.
- **Best for:** all. **Currency:** current, volatile. **Sources:** marketing-skills (platform factors); claude-seo (seo-bing extension).

### T60. Positioning consensus and repositioning
- Fill every free third-party profile completely (what you do, for whom, which segments). Review text on those pages is read too.
- Repositioning, rebrands and mergers move slowly:
  1. Baseline prompts for the old and the new segment.
  2. Warn stakeholders of a possible dip.
  3. Move off-site signals first.
  4. Stage the on-site rewrite.
  5. Keep pages that still win old prompts until tracking shows the new association.
- Cons written by others: if a reviewer's con repeats a weakness models keep citing, you may ask them to pick another con that is also true. Never ask for negatives to be removed.
- Fixing a weakness models repeat: address it publicly with specifics from a real person, over months (practitioner anecdote).
- **Best for:** all brands. **Currency:** current. **Sources:** marketing-skills (positioning-and-consensus); Brian Dean (T21).

### T62. Entity mechanics
- Organization structured data with `sameAs` to official profiles, and Person markup for authors (ProfilePage with `mainEntity` for author pages), all matching visible text. These help Google understand the entity. Google says no special schema is needed for AI features.
- Claim and maintain the knowledge panel (verified representatives can suggest edits; use Feedback after at least a week since the markup was crawled) and the Business Profile (Google: establish business details).
- Check whether Google holds an entity (Knowledge Graph Search API; claude-seo).
- Wikipedia/Wikidata only where genuinely notable, and only under Wikipedia's conflict-of-interest rules (A20).
- **Best for:** all; brands with notable founders or authors. **Currency:** current. **Sources:** Google docs: establish business details, Organization and ProfilePage structured data (2026-09-08); claude-seo.

### T64. Preferred Sources (publishers)
- Users can choose preferred sources. The feature covers all Search languages (Apr 2026) and is rolling out to AI Overviews and AI Mode (27 May 2026). Sites can add Google's button, or since 20 Aug 2026 a custom interactive one, to invite readers.
- It is a per-user preference, not a site-wide ranking signal (claude-seo).
- **Best for:** news and content publishers. **Currency:** current. **Sources:** Google docs changelog (Apr, May, Aug 2026); claude-seo.

### T66. YouTube and LinkedIn text layers
- YouTube: models read transcripts, corrected captions, question-shaped titles, chapters named by sub-question, descriptions that restate key points, and pinned summary comments. Say entity names aloud. Detail: master-seo-youtube.
- LinkedIn (Ahrefs data pull, 2026-10-02, via marketing-skills): ChatGPT's citations of LinkedIn `/pulse/` articles fell ~86% May-Oct while `/posts/` rose ~74%. Perplexity cites company pages most. Publish on your own site first and adapt for LinkedIn.
- **Best for:** brands producing video or B2B content. **Currency:** snapshot (2026). **Sources:** marketing-skills (youtube- and linkedin-ai-citations); Ahrefs (T24).

## 11. Added 2026-10: crawlers, agents, rubric and content rules (T57-T59, T65, T67, T68)

### T57. Full AI crawler/user-agent table and per-purpose decisions
- See `ai-crawlers.md`. Default: allow search-index bots and Google/Bing; decide training bots as a business choice, recorded with a reason; remember user-triggered fetchers may ignore robots.txt (server-side controls only).
- Test each with curl and the bot's UA string. Verify real bots by reverse DNS, published IP ranges or Web Bot Auth (RFC 9421 `Signature-Agent`), where offered.
- claude-seo's geo table labels GPTBot as "ChatGPT search": wrong. OpenAI documents GPTBot as training and OAI-SearchBot as search (claude-seo's own technical table agrees).
- **Best for:** all. **Currency:** current (Oct 2026; tokens change, so recheck vendor pages quarterly). **Sources:** claude-seo, marketing-skills; Google crawler overview (2026-06-12).

### T58. Agent readiness for actions
- Google: browser agents may read screenshots, the DOM and the accessibility tree to complete tasks (booking, comparing). Review web.dev's agent-friendly site guidance; protocols like UCP are emerging.
- Checklist (claude-seo, marketing-skills): real buttons and links; labelled inputs; accessible names; targets at least 24x24 px; no transparent overlays; consistent action positions across templates; semantic landmarks; forms that don't depend on fragile JS-only steps; machine-readable confirmation. Lighthouse's agentic-browsing audits report a pass ratio where available.
- WebMCP and UCP are opportunities, never defects when absent. Detail: `agent-readiness.md`.
- **Best for:** sites with bookings, enquiries, checkout or sign-up. **Currency:** emerging (2026). **Sources:** Google AI optimization guide; claude-seo; marketing-skills; Google video (standards "unsettled", Jun 2026).

### T59. Machine-readable files: decide with a status table
- llms.txt, llms-full.txt, pricing.md, OKF bundles, Markdown via content negotiation, WebMCP, UCP: each has a default decision in `agent-readiness.md`. None helps Google Search.
- Google video (Mueller, 15 Jun 2026): don't publish parallel Markdown copies of an HTML site (they drift and lose navigation); developer docs are the exception, generated from one source.
- Any such file carries only owner-verified facts and stays in sync with the HTML.
- **Best for:** SaaS and developer docs (some value); others: usually skip. **Currency:** current. **Sources:** Google AI optimization guide; Google video; marketing-skills; claude-seo.

### T65. GEO readiness rubric (internal heuristic)
- claude-seo's page rubric, weights as published:
  - citability 25% (specific quotable sentences, direct answers, attributed claims, unique data);
  - structural readability 20% (clean headings, short paragraphs, tables, lists);
  - multimodal 15%;
  - authority and brand 20% (bylines, dates, primary sources, entity presence);
  - technical accessibility 20% (server-rendered, crawler access).
- Score boilerplate-stripped text only.
- Drop its passage-length targets (A15) and give llms.txt zero weight. Present the result as a heuristic (T63), never as a Google score.
- **Best for:** page reviews. **Currency:** current as a heuristic. **Sources:** claude-seo (seo-geo).

### T67. AI-generated content rules
- Google: generative AI can help with research and structure, but generating many pages without added value may be scaled content abuse.
- Fact-check all AI output, including titles, meta descriptions, structured data and alt text. Add context on how content was made where readers would expect it.
- The Search Quality Rater Guidelines sections on scaled content abuse (4.6.5) and low-effort content (4.6.6) are useful self-checks.
- Merchant Center: AI-generated images need IPTC `DigitalSourceType` `TrainedAlgorithmicMedia`, and AI-generated titles and descriptions must be labelled.
- **Best for:** all; e-commerce for the Merchant rules. **Currency:** current (2026-10-01). **Sources:** Google docs: using gen-AI content, spam policies; claude-seo.

### T68. AI licensing signals (RSL 1.0)
- Really Simple Licensing 1.0 (Dec 2025) states AI-use licensing terms in machine-readable form alongside robots.txt (claude-seo: backed by several large platforms and CDNs).
- Relevant to publishers deciding paid or blocked AI training. Low priority for local or small sites. It is an owner decision.
- **Best for:** publishers. **Currency:** emerging. **Sources:** claude-seo.


---

The Avoid / outdated list (A1-A25) is in `avoid.md`.

Techniques T69-T79 (second pass, Google video notes batches 8-33) are in `techniques-2.md`.
