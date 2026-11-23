# Keyword research techniques (merged, de-duplicated)

Distilled 2026-10 from the Brian Dean (Backlinko) and Ahrefs YouTube channels; currency-audited and extended 2026-10-26 against Google's Search documentation (fetched 2026-10-26), Google Search Central videos, claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines). Each technique gives steps, **Best for**, **Currency** and **Sources** (YouTube video ids, or the Google doc / skill credited inline). Entries marked **[corrected 2026-10-26]** were changed to match Google; entries marked **[added 2026-10-26]** are new; **[added 2026-10-27]** and **[expanded 2026-10-27]** mark the second pass against Google Search Central video notes batches 8-32 (credited inline as "Google video: speaker, year"). Google's documentation wins every conflict.

Tool names (Keywords Explorer, Site Explorer, Content Explorer, KD, DR, Traffic potential, toolbar) are Ahrefs products and appear on Ahrefs' own channel, so treat them as promotional; the methods work in Semrush, DataForSEO, Moz or free tools unless noted. KD and DR are third-party metrics, not Google signals: "No third-party tool has access to our internal ranking or AI systems" (Google AI optimization guide, 2026-07-10).

Sections: A seed and idea discovery · B modifiers and long tail · C trends and seasonality · D competitor-led research · E demand, traffic and value metrics · F intent and SERP analysis (incl. SXO page-type checks) · G difficulty · H scoring, selection, clustering and planning · I avoid / outdated.

Counts: 95 original techniques (77 kept, 18 corrected), 26 added, 7 new avoid entries (I13-I19): 128 entries in total. Second pass 2026-10-27: 9 techniques added (A25, A26, C8, D14, E17, E18, F18, F19, H14) and 1 avoid entry (I20): 138 entries (118 techniques A-H, 20 avoid entries I1-I20).

---

## A. Seed and idea discovery

**A1. Persona-first topic discovery**
- Write one line: "My customer is X." List what that person searches when NOT shopping for your product (an office-snack seller targets "employee wellness program ideas"; an SEO agency's buyers search "link building", "SEO tools").
- Find at least 5 places the persona hangs out (forums, Reddit, Pinterest, YouTube, industry blogs), expand each topic into keywords and build pages around them.
- Best for: all sites; especially service businesses whose buyers research before buying. Currency: current. Sources: TaOA_Zy2XUw, 9Cu4EgGHKEw, 263xIymvLl4.

**A2. Ask real customers how they found you and how they would search**
- Survey or interview customers: "How did you find us?" and "What did you do before deciding to buy?"; note unexpected paths (investors searching "alternative data").
- Scenario variant: write a short scenario ("you need X, what would you type into Google?"), send it to customers, collect their wording as seeds.
- Interview about problems and what they searched; turn notes into seeds (an LLM can help) and run them through Matching terms and Questions in a keyword tool. Feed results into the keyword map.
- Best for: any business with customer contact; cheap and high-signal for local services and new products with no brand demand. Currency: current. Sources: 5Z7Sz1Km7TY, u3Q-_A5lT7c, b5-GZwJgdrY, srAAwZiMsrQ, chhuYT6jVPQ.

**A3. Mine customer conversations with an LLM**
- Upload sales-call transcripts, support emails, live-chat logs or Reddit threads to an LLM; ask market-research questions (what customers care about, fears, uncertainties, doubts) to surface topics keyword tools miss. Remove personal data first.
- Best for: businesses with call/email volume, including local services. Currency: current. Sources: RwKKLnyXCig.

**A4. Community mining (forums, Reddit, groups, review sites, publications)**
- Search the niche on Reddit (subreddits), Quora, forums, Facebook/LinkedIn/Slack groups, review sites; browse each 10+ minutes noting problems, recurring themes, follow-up questions and the exact wording (it mirrors Google queries).
- Read the magazines/publications your audience reads: headlines that seem obvious to an expert can be big search topics.
- Keyworddit-type tools scrape keywords from a subreddit. Local: city subreddits, local groups and competitors' Google reviews show real customer questions.
- Validate each idea: is it searched, traffic potential, broader parent topic, how many sites link to the top pages. Aim for three validated ideas per source.
- Best for: all sites. Currency: current; Quora quality has dropped, Reddit is the modern substitute for forums. Sources: UpXzqN-oQZ4, P_hPlUpLD54, TaOA_Zy2XUw, SEQBi9LtZjQ, b5-GZwJgdrY, 9Cu4EgGHKEw, rpwD50v0Ubo, srAAwZiMsrQ, chhuYT6jVPQ, QLy5mVV__As.

**A5. Google autocomplete mining (and other suggest boxes)**
- Type a customer-style seed without pressing Enter; note suggestions; add a space before the keyword or step through letters after it; take long-tail versions ("X for men", "X for dry skin"); prioritise suggestions that look newly trending.
- Scale with Ubersuggest or an autosuggest scraper. Repeat in YouTube, Bing, Amazon, Etsy, Pinterest and Wikipedia suggest boxes for more specific ideas.
- Autocomplete shows no volume; check volume separately.
- Best for: all sites, especially new/low-authority ones. Currency: current. Sources: IkmPjeNKkBQ, bNjqgg72Gf0, TaOA_Zy2XUw, B9x3IkU8eaw, SEQBi9LtZjQ, b5-GZwJgdrY, zYwRt8b7urw, BwD5deAqW3Y.

**A6. Related searches, People Also Ask, "People also search for"**
- Search a broad term; at the bottom read "Related searches" (direct and tangential variants) and use them as long-tail targets and related terms for the page.
- Read People Also Ask for question ideas; use "people also search for" to spot a synonym with better volume.
- Best for: all sites. Currency: current (layout has changed since 2014). Sources: nP2CuwRmg_8, UpXzqN-oQZ4, zYwRt8b7urw, IkmPjeNKkBQ, TaOA_Zy2XUw, rpwD50v0Ubo, 8wNTbifE8QU, b5-GZwJgdrY, vtERvmC6O2k, BwD5deAqW3Y.

**A7. Wikipedia, Amazon books, Udemy and conference agendas**
- Wikipedia: take a broad topic's table-of-contents headings and link anchors as seeds. Amazon: "Look inside" a popular niche book; chapter titles are keyword ideas. Udemy best-sellers and conference agendas show topics people pay for. Check all in a keyword tool.
- Best for: publishers, blogs, info products; low fit for local services. Currency: current but niche-dependent. Sources: UpXzqN-oQZ4, P_hPlUpLD54, TaOA_Zy2XUw, SwksMt9mE6Y.

**A8. Question and comparison tools (AnswerThePublic etc.)**
- Enter a seed; turn the question list into long-tail keywords; use the data view for prepositions ("for teachers") as section headings.
- Use the comparisons section ("X vs Y"): comparison searchers are near buying and the terms are often low-competition.
- Always confirm demand: an AnswerThePublic-only test produced 10 posts with about 600 impressions in total.
- Best for: blogs, SaaS, services with comparison decisions. Currency: current (tool has changed/gone partly paid; verify). Sources: u3Q-_A5lT7c, b5-GZwJgdrY, rpwD50v0Ubo, chhuYT6jVPQ, Ghtc28vjrys, BwD5deAqW3Y.

**A9. Free keyword-research stack**
- Ideas: Google autocomplete and letter-stepping, PAA, related searches, AnswerThePublic, Ubersuggest, autosuggest miners with positive filters (best, top, year) and negative filters, Keyword Planner idea groups, free keyword generators (Questions tab), volume overlays in the browser.
- Validate: Google Search Console queries (best for small/local sites), Google Trends for relative demand, the live SERP for intent.
- Limits: the free stack does not tell you whether Google wants one page or many, how hard it is, or whether searchers click. Treat Keyword Planner volumes with suspicion (bucketed; singular/plural shown identical).
- Best for: low-budget, local and small sites. Currency: approach current; tool names, pricing and free tiers change (see I). Sources: chhuYT6jVPQ, Ghtc28vjrys, vtERvmC6O2k, Ml4mQJjgX6g, BAnEGLpxkYU, gDYjjkvtOVo, taU9P98zfjk, BwD5deAqW3Y, x5IJ0APR0EQ, mz0NGqjkx7Y.

**A10. Brainstorm in customer language, then adopt the ranking pages' "top keyword"**
- Write queries the way customers phrase them and enter them as-is, ignoring their own (often near-zero) volume.
- Open the SERP overview; read the top pages' total organic traffic and each page's "top keyword" (its biggest traffic driver). If that keyword has more volume than your phrasing, target it: one page ranks for both ("books like the lord of the rings", not "books similar to").
- Local: set the country to your market and use the parent topic to find the more common phrasing ("toronto wedding photographer" over "wedding photographer in toronto"); validate title/H1 wording with GSC queries.
- Best for: all sites. Currency: current. Sources: PPzSteaow00, 9fglNtHmc8I, jqEoZsIOrYw, H-B5oFJjL8I, GsW5GeDXNkU, DvwS7cV9GmQ.

**A11. Check demand before writing; frame around the reader's problem**
- Confirm the topic is searched (tool volume above zero, or GSC impressions for similar queries). Don't publish diary/news posts ("our new book") expecting search traffic.
- Frame topics around the reader's problem ("how to make X", not "my kids love X"). Brainstorm searches adjacent to what you sell (a fantasy author targets "books like harry potter").
- Best for: every blog, service and product site. Currency: current. Sources: ikUuEB7k5oE, -kOT39l0omU, wZZnxXyES80, 4XrtVkhOBfQ.

**A12. Problem queries from a verb seed**
- When nobody searches your product itself, list the jobs it does, search a verb seed ("sharpen"), open Matching terms > Questions and cherry-pick questions where your product/service is the natural recommendation.
- Best for: products/services with low direct demand; product-led content. Currency: current. Sources: -XYtBGifGxY, xOB-Pa2aERs.

**A13. Seed expansion reports in a keyword tool**
- Use 1-2 word seeds plus singular/plural and synonym variants (pet/pets/dog/dogs); up to 10 seeds at once. Narrow seeds return almost nothing once filtered.
- Reports: Phrase match (seed in order), Having same terms (any order), Also rank for (keywords the top-10 pages also rank for), Search suggestions (autocomplete with metrics), Newly discovered, Questions, All.
- Use Exclude to drop ambiguous matches ("ping" minus "pong"); Include "any" for spelling variants; filter word count (e.g. 4+) for long tails; switch the country for local data; refresh cached metrics.
- Filter in volume tiers (1,000+ first, then 500-999 ...) rather than only by low KD; set a minimum volume (e.g. 300/month for national sites, much lower for local).
- Save chosen keywords to named lists.
- Best for: all. Currency: current (UI names differ per tool). Sources: GsW5GeDXNkU, x5hH_lt8Guw, MmhN3laA2_g, -XYtBGifGxY, xOB-Pa2aERs, 8BdZ0dUu7VQ, 0R_3iarc8IA, OMJQPqG2Uas, -kOT39l0omU, 9fglNtHmc8I, xsVTqzratPs, DZE7FbMBuJY, BAnEGLpxkYU, b7PzHO40bOU, WfxOZJ3wrGU, EBgguPTAPkc, lWrbSPb0YoQ, x5IJ0APR0EQ, BwD5deAqW3Y.

**A14. "Relevant words" include filter to cut noise**
- Build a list of relevant words from your brainstorm, autosuggest, Related searches and the Search suggestions report; paste them comma-separated into the Include filter with "Any word" on the All-keywords report (one example cut 2.6M results to 188k).
- Best for: new sites, broad niches. Currency: current. Sources: x5IJ0APR0EQ.

**A15. AI-assisted seeds and modifiers, verified in a real tool**
- Do the research thinking first (collect audience clues from real Google results).
- Give the AI full context (site type, how it makes money, audience); ask for ~10 one-to-two-word seeds (or ~20) plus 5+ format modifiers that share no words with the seeds. Buying modifiers: best, top, versus, review, alternative; informational: how, what, why, guide.
- Unusual-seed variant for crowded niches: "Give me 20 words, phrases and/or acronyms related to <topic>, max 3 words"; ask for more; drop ambiguous ones.
- Paste seeds into Matching terms (or Questions) and add modifiers with Include (any) plus a KD filter; sift ~15 minutes.
- Never accept the AI's own keyword ideas, volumes or difficulty: it invents numbers and most suggestions have no search volume. Check in a keyword tool and Google Trends.
- Best for: all sites; new sites building a list fast. Currency: current. Sources: KjK5-L-wDVg, b8PyeJOE--Y, 58MR03s0ev8, uza9GX0E2mw, EJj4CpzawPI, DQdpW8AkSkU, qYE0AyBoCuY, 3n-24cTaE0Y, 883D0WEPrbY, bZ7LEJQzfNM, 59hsPSrYvmk, bDEO7SX1UTM, AVVuLprvmKg.

**A16. Pattern / footprint expansion** [corrected 2026-10-26]
- In low-KD results, Google Trends related queries or a niche forum's top pages, look for repeated patterns (numbers ending in 0 or 5, "what degree <club>", "how much house can I afford with <salary>", "first last weight loss", forum shorthand like "WITB").
- Search the pattern's head terms with Include wildcards (`*0, *5`, "Any word") or a variant list (wedge, iron, driver) plus a KD cap and word-count filter to pull hundreds of similar keywords. Paste loosely related words into Include (any) on All keywords and check intent.
- Weak forum threads ranking = the query is easy for a good page.
- Before planning any page per variant, run the data-defensibility test (H11). Google: creating "separate content for every possible variation of how people might search" primarily to manipulate rankings violates the scaled content abuse policy (AI optimization guide, 2026-07-10).
- Best for: content sites with repeating question families. Currency: current as research only; one page per variant is doorway/scaled-content abuse unless each page carries genuinely distinct data and value (I3, I14). Sources: 883D0WEPrbY, bZ7LEJQzfNM, b7PzHO40bOU; Google AI optimization guide.

**A17. Uncommon seeds by excluding your obvious seeds**
- In a competitor's Organic keywords report add "Doesn't contain" filters for your obvious seed words to reveal other seed terms it ranks for; run those through Phrase match.
- Best for: niches where your seed list is too narrow. Currency: current. Sources: mcTqV4cbgyg.

**A18. Novice and expert vocabulary** [added 2026-10-26]
- For each need, list the words a newcomer uses and the words an expert uses ("cheese board" vs "charcuterie"). Write for both naturally on one page; don't build one page per synonym. Google: "don't worry if you don't anticipate every variation"; its language systems relate pages to queries without exact terms.
- Best for: all, especially technical services and B2B. Currency: current. Sources: Google SEO Starter Guide (2025-12-10); Google video "How Google Search serves pages" (2024: synonym expansion such as car dealership ~ auto dealership).

**A19. Real AI-assistant prompts as phrasing hints** [added 2026-10-26]
- Collect literal fan-out queries an AI assistant runs (browser DevTools > Network > the conversation payload's query list) and add an optional "What did you type or ask?" field to the enquiry form when someone says an AI assistant sent them.
- Use as subtopic and wording hints for sections of existing pages; they carry no volume. Never build a page per fan-out query (I14).
- Best for: all. Currency: current, emerging (payload format changes). Sources: marketing-skills (ai-seo references); Google AI optimization guide on fan-out.

**A20. Map calls and tickets to content types** [added 2026-10-26]
- From call notes, tickets and chats: questions asked -> FAQ sections or posts; objections -> content that answers them before the call; competitor mentions -> "how to choose" or comparison content; exact phrases -> headings and titles. Remove personal data first.
- Best for: service businesses, SaaS. Currency: current. Sources: marketing-skills (content-strategy).

**A21. Evidence thresholds for qualitative sources** [added 2026-10-26]
- Label each voice-of-customer theme: High = 3+ independent, unprompted sources; Medium = 2 sources or prompted; Low = 1 source. Weight the last 12 months; want 5+ data points per segment before treating a theme as representative; a survey theme named by 30%+ of respondents is high priority.
- Know the bias: online reviews skew to strong opinions, support tickets to problems, Reddit to sceptical or technical users.
- Best for: all. Currency: current. Sources: marketing-skills (content-strategy, customer-research).

**A22. Minimum free expansion pass for one topic** [added 2026-10-26]
- Expand one seed to 30-50 variants from Related searches, "people also search for", PAA, modifiers (best, how to, vs, for beginners, tools, examples, guide, template, mistakes, checklist), question words and commercial modifiers (pricing, review, alternative, comparison, free, top). Under 30: run a second pass seeded with the top PAA questions. Lowercase, strip articles, de-duplicate.
- Best for: single-topic briefs without a paid tool. Currency: current. Sources: claude-seo (seo-cluster).

**A23. Search Console query mining** [added 2026-10-26]
- Performance > Queries (non-branded filter or brand regex): expected queries missing = content gap; Date > Compare (previous period or year over year) = queries growing in impressions you don't yet serve; queries with impressions for terms the page doesn't mention = cover them or tighten the page.
- Search Console Insights query groups (Top, Trending up, Trending down) cluster similar queries into themes; open a group to get its regex filter.
- Google's own gap check: compare top queries in your region (Trends) with the queries you get traffic from; for missing ones, check you have content and that it is crawled and indexed.
- Best for: every site with Search Console; essential for small and local sites. Currency: current (Insights query groups and branded filter, 2025). Sources: Google "Debugging drops in Search traffic" (2025-12-10); Google Search Central videos (Search Console training; "3 ways to improve your content", 2023; "Why should developers learn SEO", 2022).

**A24. Business Profile search terms (local)** [added 2026-10-26]
- In the Business Profile performance view, read the searches that showed the profile (where shown); add new wordings as seeds for service pages. Discovery terms only; no volumes for the website.
- Best for: local businesses. Currency: current; the metric's availability and thresholds vary. Sources: Google Business Profile help ("Tips to improve your local ranking" links the performance and insights page).

**A25. Use the exact words and names searchers type** [added 2026-10-27]
- Google expands queries at search time: it segments words (languages without spaces), adds synonyms, plurals and stems, drops stop words unless they belong to an entity ("Lord of the Rings", "The Rock") and matches accent variants (ü to u/ue). Synonyms are added to the query, not stored with your page, so never write variant lists (Google video: Gary Illyes, 2021; Paul Haahr, 2019).
- The words the searcher typed still weigh more than expanded synonyms, and synonyms Google is unsure of weigh less again ("purchase auto" counts less than "buy car"); buy and sell are only weak synonyms, so write the searcher's side of the transaction (Google video: Gary Illyes, 2021).
- Place names and fixed phrases match as units: a "New York hotels" page won't rank for "York hotels". Use the full names people search (suburb, model, product line), and title a person's page with their name when people search for them (Google video: Paul Haahr, 2019; Gary Illyes, John Mueller, 2021).
- Emoji and some symbols are searchable; if your audience searches with them, they can appear on the page (Google video: Paul Haahr, 2019).
- Best for: all; local pages (full suburb names) and product pages (exact model names) most. Currency: current. Sources: Google videos (batches 12, 26).

**A26. Literal, conceptual and visual queries** [added 2026-10-27]
- For images, stock, art and marketplace listings, decide first which searches and which users you want to be found by (Google video: John Mueller, 2020), then cover both literal wording ("skyscraper Warsaw") and conceptual wording ("corporate success"), plus seasonal wording (Google video: John Mueller, 2025).
- Use the visual query words in the page title and headings around the image (Google video: John Mueller, 2021). Image file names help too, but Google's image docs call them only "very light clues" (docs win over the video's stronger wording; see claims.md).
- Best for: photographers, e-commerce, stock and visual services. Currency: current. Sources: Google videos (batches 08, 28, 33); Google image best practices.

---

## B. Modifiers and long tail

**B1. Intent modifier lists**
- Informational: what, how, who, when, where, why, guide, tutorial, tips, ideas, list. Navigational: brand names. Commercial investigation: best, top, vs, review, the year. Transactional: buy, price, cheap, near me.
- Paste each list into Include (any word) on a broad-seed report; save each group as a named list. Modifiers are a hint; the SERP decides.
- Don't target only transactional terms: informational content reaches more people and can move readers to conversion via internal links or retargeting.
- Best for: all. Currency: current. Sources: OMJQPqG2Uas, qcpI17UI_YA, xsVTqzratPs, W-nbsnXtSZI, s5VZaXi7RF4, GsW5GeDXNkU, x5hH_lt8Guw.

**B2. Commercial and bottom-of-funnel modifiers**
- Include (any) with review, versus, example, worth it, alternative; "[product] for [user/need]" (Include "best" and "for" with All words); "vs" for branded comparisons; "review*" wildcard; locally "near me", "cost", "how long", "who pays", "hire" + service, "when to".
- Copy the top ~50; add modifiers you find on Reddit threads to seeds to find low-competition terms where weak sites rank with one link.
- Exclude "free"/"cheap" if not your market. Never invent prices to answer cost queries.
- Best for: commercial, affiliate, e-commerce, local service, SaaS, professional services. Currency: current. Sources: gwV2tCdKSjk, qYE0AyBoCuY, s5VZaXi7RF4, W-nbsnXtSZI, jqEoZsIOrYw, aQK1Vbgb-RY, WfxOZJ3wrGU.

**B3. Tool / action-query keywords** [corrected 2026-10-26]
- In Matching terms add calculator, checker, generator, converter, tool, template, finder, planner, maker (or set the intent filter to transactional).
- Ask: "Can an AI answer fully satisfy this?" If not and it has business value, target it with classic SEO. Ahrefs reports tool queries rarely trigger AI Overviews and earn links (Ahrefs data, not Google's).
- Classify them as "free tool landing page", not a blog post. Google counts interactive tools and calculators as main content (Creating helpful content, 2026-10-05).
- Best for: SaaS, publishers, any site able to build a genuinely useful simple tool (including local businesses, e.g. a cost or eligibility checker that routes to a real enquiry). Currency: current. Sources: b8PyeJOE--Y, KjK5-L-wDVg, Qs_p21vLp1A, 3n-24cTaE0Y, tiW6xRYSXmM.

**B4. Questions report for FAQ, Q&A and easy posts** [corrected 2026-10-26]
- Seed > Questions report with max KD ~5 (or 0 for questions rankable without links); then Phrase match with informational modifiers (how, what, tutorial, ideas, list); commercial: best, top, price, review. Alternatives: AnswerThePublic, Keyword Planner "contains who/what/how".
- Long questions are usually easier; weak top results (thin definition pages with no links) are openings. Open the SERP to confirm top pages get traffic with few backlinks.
- Use for FAQ sections, Q&A columns or posts.
- Best for: all, especially blogs, new sites and local service FAQs. Currency: current as research; FAQ rich results stopped appearing for all sites on 7 May 2026 and Google removed the FAQ documentation in June 2026 (Google docs changelog), so FAQ sections help users only. Sources: qcpI17UI_YA, vtERvmC6O2k, WfxOZJ3wrGU, O75u6p2tD9E, a6sqyOh0Njc, y-abxi0Pclc, BwD5deAqW3Y; Google "Latest documentation updates" (2026-10-23).

**B5. Long tail = low volume, not word count; broad vs topical long tails**
- Broad-topic long tails (variants Google folds into a parent; visible when top pages rank for thousands of keywords) get ONE page, never one post per variant.
- Topical long tails (their own small topic) deserve their own page; 20-50 such pages add up for new/weak sites.
- Find topical long tails: phrase match + a modifier in Include ("with", "in"); service + location phrases; Questions with max KD ~5. Open each SERP to confirm thin competitor content and few links.
- Best for: new or weak sites, local service, blogs. Currency: current; service + location phrases must not become suburb-swap pages for places without a real presence. Sources: a6sqyOh0Njc.

**B6. Long-tail first / ladder / compete in your weight class**
- New or small sites skip the obvious head term and target narrower versions ("for men", "for dry skin"); start with low-competition topics where you can be the authority; move up as links and traffic grow; target low-competition "best X" terms that fit your audience; make standout pieces for longer specific queries.
- Best for: new and small sites, local businesses. Currency: current. Sources: ihUS0gLttLQ, IkmPjeNKkBQ, KgAyQoLYUEo, DQdpW8AkSkU, iC95JElqP8A.

**B7. Narrow by geography to lower difficulty**
- Add region, then city, then neighbourhood to a broad term: difficulty drops and intent sharpens ("restaurants" vs "best Italian restaurants Boston" KD 10). Check DR of ranking sites (directory/aggregator types) and aim for top 10 rather than #1.
- Best for: local businesses, niche publishers. Currency: current; never build suburb-swap doorway pages. Sources: PTe1TAuTXHI.

**B8. SERP-changing modifiers (location, year) for research**
- If a competitor ranks for a location-specific informational term (e.g. a state's first-home-buyer programmes), paste a comma list of every location into Phrase match Include ("Any word") to see all variants.
- Best for: genuinely location-dependent topics (laws, programmes). Currency: research is fine; turning it into templated location-swap pages is against Google guidance. A single-location business uses location modifiers inside real content. Sources: mcTqV4cbgyg.

**B9. Implementation-stage (after purchase) modifiers** [added 2026-10-26]
- Add a fourth buyer stage after the decision: setup, how to use, template, example, tutorial; for services, "what happens next", "what to bring", "how long it takes", "who pays". These pages reduce support load, help retention and are often uncontested.
- Best for: SaaS, service businesses, e-commerce with setup needs. Currency: current. Sources: marketing-skills (content-strategy, buyer stages).

---

## C. Trends, seasonality, emerging demand

**C1. Trend-led selection ("ride the wave")** [corrected 2026-10-26]
- Browse a trend-discovery tool by category and time frame; pick rising topics before they get competitive; prefer keywords likely to grow over saturated ones (especially for low-authority sites).
- Use Google Trends to choose between wordings (Brian picked a rising newer term over an older term with 20x the volume). Trends only confirms trends you already know about.
- Only take trends your existing audience needs and you have real experience in. Google lists "writing about things simply because they seem trending and not because you'd write about them otherwise for your existing audience" as a search-engine-first warning sign (Creating helpful content, 2026-10-05).
- Best for: new/low-authority sites, publishers, SaaS; locally, comparing two wordings of a service. Currency: current with the audience-fit condition; Exploding Topics is Brian Dean's own company (promotional). Sources: 9Cu4EgGHKEw, llulQdW2ZXk, p6KTT217iI8, u3Q-_A5lT7c, TaOA_Zy2XUw, IkmPjeNKkBQ, rpwD50v0Ubo, nP2CuwRmg_8, 3o9ekkEBF0A.

**C2. Event-driven and seasonal keywords**
- Seed > Matching terms; scan sparkline/trend charts for recurring (seasonal) or one-off (event) spikes; check a page's traffic history to see whether an old post spiked from a trend.
- Seasonal discovery: products/services as seeds + Include (any) holiday names or recipient phrases ("for mom", "for dad"). Tool volumes are 12-month averages, so peak months are much higher.
- Publish strong content well before the wave (about a month before the yearly peak).
- Best for: e-commerce, publishers, affiliate, local services with seasonal demand (weather events, holiday travel). Currency: current. Sources: DQdpW8AkSkU, OJJXxc-9pBs, rUjZ0GRIx6M, wJxwrsBloho.

**C3. Google Trends checks before committing** [corrected 2026-10-26]
- Trends is a sampled, normalised index of relative interest (0-100: searches for the term divided by all searches in that time and place, peak = 100), not volume; it drops very low-volume terms. Pair it with a volume source. (Exception: the "Trending now" page shows approximate absolute search volume for trending terms.)
- Compare **topics** where Trends offers them, not raw strings; use 5-year, then 12-month views (never only 30 days) to spot fading fads and seasonality; set country/state/metro for local demand.
- Related queries/topics: Top = existing demand, Rising = growth versus the previous equal period ("Breakout" = over 5,000% growth); page through all rows. Type a brand, set Top to find competitor names, then check "X vs Y" terms; compare brands by region; switch the property to YouTube Search separately.
- Best for: all; seasonal and local businesses. Currency: current; method per Google's Trends tutorials (2024). Sources: wJxwrsBloho, BwD5deAqW3Y, rUjZ0GRIx6M; Google Search Central videos "Intro to Google Trends data", "Google Trends walkthrough", "Trending Now" (2024).

**C4. Spot emerging demand early**
- Use a "Newly discovered" keywords report (dates filter shows new keywords per month as a rough interest trend) and trend graphs, because annual averages hide declining demand. Watch for recurring patterns and whether a niche is growing.
- Best for: content sites, YouTube channels, fast-moving niches. Currency: current. Sources: DZE7FbMBuJY, kAuM2nQb_P8, WfxOZJ3wrGU.

**C5. Country breakdown and monthly pattern of volume**
- Set the country to your market; check the global/country split and drop keywords whose volume comes mostly from countries you don't serve. Read the monthly graph for seasonality and spikes the average hides.
- Compare the queries that win per country in Search Console to decide which content to expand or translate first (Google video: Daniel Waisberg and Cherry Prommawin, 2023). Some languages and verticals lack good content, so useful local-language pages have room to stand out (Google video: Cherry (Google), Gary Illyes, 2021); Google matches queries using language settings, location and query language (Google video: Google, 2023). Hand multi-language plans to master-seo-international [expanded 2026-10-27].
- Best for: all, especially non-US markets. Currency: current. Sources: 3zLBu_NfOaQ.

**C6. Google Trends precision tricks** [added 2026-10-26]
- Operators when no topic exists: `boat trip` (both words, any order), `"boat trip"` (exact phrase), `boat -trip` (exclude), `boat + trip` (either; always the broadest).
- Year over year without seasonality: add the identical term again, "Change filters", set the previous 12 months (up to five periods). Market comparison: the same term with a different location (up to five markets).
- Reverse discovery: leave the term empty, set only location, period and category to see the most common topics and queries there.
- Export CSV for the keyword sheet; share the URL to keep filters.
- Best for: seasonal, multi-market and local businesses. Currency: current (2024). Sources: Google Search Central videos "Google Trends Advanced Tips", "Google Trends walkthrough", "Google Trends for SEO" (2024).

**C7. Seasonal timing from Search Console history** [added 2026-10-26]
- Set Performance to 16 months; spot yearly peaks and dips per query or page; Date > Compare "last 3 months year over year" separates seasonality from real losses; check the query in Trends to see whether the change is web-wide.
- Refresh (substantively) seasonal pages a few weeks before the peak; publish new seasonal pages a little before the yearly rise.
- Best for: all with seasonal demand. Currency: current. Sources: Google "Debugging drops in Search traffic" (2025-12-10); Google video "Google Trends for SEO" (2024).

**C8. Google Trends filters and the 2026 Explore page** [added 2026-10-27]
- Filter by country and category and switch the search property (Web, Image, News, Shopping, YouTube) to see demand shifts and new competing products in each surface; Trends is a "largely unfiltered sample" of real searches, still relative interest, not volume (Google video: Daniel Waisberg, 2023).
- The 2026 Explore page suggests comparison terms with AI: treat them as seed ideas and check each in Trends and a volume source (Google video: John Mueller, 2026). "Trending now" spots emerging topics; act only where you add value and have expertise (Google video: John Mueller, 2024).
- Know the niche's seasonal queries (diets in January, turkey in November, champagne in December) before reading any traffic change as a loss, and add content that stays relevant all year (Google video: Daniel Waisberg, 2023; Aurora, 2021).
- Best for: all; e-commerce and publishers most. Currency: current (2026 Explore). Sources: Google videos (batches 08, 14, 15, 17).

---

## D. Competitor-led research

**D1. Find real search competitors**
- Google your main queries; note sites that keep ranking; leave out general sites (Wikipedia, big news, social) that rank for everything. These are search competitors, not necessarily business rivals.
- Enter your site in a Competing domains / Organic competitors report; read common vs unique keyword counts; pick ~10; record them in a sheet.
- Best for: all. Currency: current. Sources: 1J6qdRsRjg4, E5KVlNQ-H6k, n-kxOhnSH-Q, NDoQ20YOS9c.

**D2. Traffic share by domains, then Batch Analysis and top pages**
- Paste ~100 shortlisted keywords into the keyword tool and open "Traffic share by domains" to see who wins them (Reddit took ~32% in one set).
- Export domains to Batch Analysis (≤ 200 at a time), sort by DR ascending, pick low-DR sites with decent traffic that look like relevant niche sites; open each in Top pages to harvest topics that don't contain your seed words; repeat and re-run pattern searches.
- Best for: all; local businesses use local competitors' and help/guide sites' top pages. Currency: current. Sources: 883D0WEPrbY, GsW5GeDXNkU, gwV2tCdKSjk, qYE0AyBoCuY, -kOT39l0omU.

**D3. Competitor Top pages: proven topics, low links, loop through competing domains**
- Competitor domain > Top pages (all countries; keywords grouped by page). Read traffic and % share (one page with 30%+ of a site's traffic = concentrated, proven topic), value, keyword count, referring domains, top keyword and position.
- Filters: KD max ~20, or position 0-5 and traffic ≥ 500 (adjust); export, sort referring domains ascending: high traffic + few links (under ~10) = do first.
- Compare the URL slug with the page's top keyword to confirm targeting; expand to see total traffic; check Site structure / Top subfolders for which sections earn traffic.
- Sort a competitor's backlinks by linking-page traffic to find high-traffic topics without guessing seeds.
- Open Competing domains and repeat. Copy the topic, never the text; replicating the page is half the job, links are the other half.
- Best for: all, including local competitors' service/guide coverage. Currency: current method; UI names dated. Sources: mcTqV4cbgyg, chhuYT6jVPQ, srAAwZiMsrQ, l45QlTFNWaQ, NDoQ20YOS9c, b7PzHO40bOU, _oU8lclN114, xsVTqzratPs, Ml4mQJjgX6g, -kOT39l0omU, OMJQPqG2Uas, tnXEtam6ySw, tBjn5TlCZ4c, 1J6qdRsRjg4, E5KVlNQ-H6k, RNYp2byMdIY, xn2XCFqREbU, wKSyYLPODx4, B9x3IkU8eaw, b5-GZwJgdrY.

**D4. Rich / broad topics from a big site's Top pages by keyword count**
- Top pages, filter positions 1-3 (or top 5) and keyword volume over 1,000 (lower in small niches), sort by Keywords. Pages ranking for many keywords and earning far more traffic than their top keyword's volume implies = broad topics with high traffic potential.
- Open the top keyword to check KD, volume trend, intent, top-10 traffic and referring domains to estimate link needs. In small niches don't ignore pages with only 2-3 matching keywords.
- Best for: content sites, blogs, affiliate. Currency: current. Sources: tnXEtam6ySw, tBjn5TlCZ4c, a6sqyOh0Njc.

**D5. Competitor organic keywords: strategy patterns**
- Competitor > Organic keywords (sorted by traffic; re-sort by position/volume; set country). Look for patterns in what ranks (e.g. in-depth reviews of popular brands = a "review brands" strategy). Copy the strategy, not the content.
- Best for: all. Currency: current. Sources: cIPZ3-KnH9A.

**D6. Content gap / keyword gap**
- Organic Competitors > pick 2-3 (up to 10) relevant sites > Content Gap with your site as "doesn't rank for". Prefix mode for /blog/ sections, domain mode otherwise.
- Start narrow ("all of the below" + "at least one ranks top 10"), then widen ("at least 2", "any", untick top 10). Keywords every competitor ranks for show deliberate targeting; check each SERP. Simple definition: keywords where 2+ competitors rank top 20 and you don't. Quick audit: domain mode with volume ≥ 5,000 (lower for small niches).
- Best for: all. Currency: current. Sources: EJj4CpzawPI, 3n-24cTaE0Y, DQdpW8AkSkU, u3Q-_A5lT7c, cIPZ3-KnH9A, n-kxOhnSH-Q, vdFm0J-tizI.

**D7. Competitor blog, podcast and page scans**
- Browse a competitor blog for posts with many shares/comments; scan competitors' podcast episode lists; Wordtracker Scout-type extensions scan a competitor page for repeated keywords sorted by opportunity.
- Best for: all. Currency: current (extension availability varies). Sources: b5-GZwJgdrY, B9x3IkU8eaw, u3Q-_A5lT7c.

**D8. Competitor PPC research for high-intent terms**
- Competitor > Paid keywords (per country; ad position, copy, landing URL), Ads report (copy variants, target pages; open landing pages to see the offer), landing-pages report (keywords per page = where they invest). Terms advertisers keep paying for probably convert, so they are good SEO targets.
- Free alternative: Google Ads Transparency Center.
- Best for: all, local service included. Currency: current method, dated tool names. Sources: okVlUZ4flG4, ZWiNz-7gZ24.

**D9. Mine forums and big general sites for easy keywords**
- Put a niche forum or big general site into Top pages / Organic keywords; search your niche word; pages with few referring domains but high traffic point to easy keywords; exclude branded terms; add a featured-snippet filter for snippet queries.
- Best for: content/blog, affiliate. Currency: method works on any big site; Quora's value has fallen. Sources: JV5GQxLDZ70, -p0XyoO1WSA, b7PzHO40bOU.

**D10. Pages with traffic and zero (or few) links** [corrected 2026-10-26]
- Condition (Google): only keep topics inside your site's primary purpose and real expertise. "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?" is a warning sign (Creating helpful content, 2026-10-05).
- Content Explorer (or a competitor's Top pages): search a broad niche word in titles (or blank), filter referring domains 0 (or ≤ 5-10) and organic traffic ≥ 1,000 (or ≥ 500), optionally word count ≥ 500, live, English; sort by traffic.
- Open Details > Organic keywords to see what each page ranks for and reuse those as seeds (Phrase match, KD ≤ 20). Click a domain in results to see its other easy topics.
- Check the host's DR: a zero-link page on a DR 80 site is hard to beat from DR 60 or below. Split results by DR tiers (0-30, 31-60, 61+); the mid tier shows commercial long-tail templates ("best X under $50"). Cached numbers: confirm in Site Explorer.
- Best for: new/low-authority sites, blogs, content sites. Currency: current. Sources: s7hR-i6Go4c, x5hH_lt8Guw, chhuYT6jVPQ, LSeqUaPMTNE, _oU8lclN114, DZE7FbMBuJY, b7PzHO40bOU, gIg3nCMSvE8, Y0efU3BI4UI, JV5GQxLDZ70, NKurQTHDcDc, wKSyYLPODx4.

**D11. SEO toolbar SERP overlay for weak competitors**
- Install an SEO toolbar; set the overlay country; trim metrics to a few (organic traffic + DR); read inline volume and per-result links, referring domains, traffic and keyword count. Flag results with high traffic/keywords and near-zero referring domains. Watch for such pages while browsing any site. Standby mode saves credits.
- Best for: all. Currency: mostly current (free tier exists; presenter's own product). Sources: AyWi352p8NI.

**D12. Search-competitor filter list** [added 2026-10-26]
- When deciding who the real content competitors are, drop encyclopedias, social/UGC, marketplaces, big news, directories and review sites, comparison aggregators, job boards, SEO-tool sites, AI platforms and .gov/.edu (claude-seo keeps country lists, e.g. Australian aggregators and directories). Keep them on a separate list: they are mention and citation targets (master-seo-ai-search, master-seo-links), not pages to out-write.
- Best for: all. Currency: current. Sources: claude-seo (seo-content-brief excluded-domains).

**D13. DataForSEO route with cost control** [added 2026-10-26]
- Endpoint map: real search competitors `dataforseo_labs_google_competitors_domain`; their keywords and positions `ranked_keywords`; ideas for a domain `keywords_for_site`; shared keywords `domain_intersection` (2-20 domains); their top pages `relevant_pages`; overview `domain_rank_overview`; plus keyword ideas/suggestions/related, Google Ads search volume (batch keywords), bulk keyword difficulty, search intent, Trends explore.
- Cost rules: always set `location_code` (default is US 2840; Australia 2036, UK 2826) and language; batch volume lookups; `live_regular` instead of `live_advanced` when SERP features aren't needed; standard queue instead of live when time allows; `site:`/`filetype:` operators cost more; cache within a session. Check spend against the owner's cap before each call and log after; quick scan (overview + ranked keywords) by default, deep pulls for 3 or fewer competitors.
- Save each raw response as dated JSON (e.g. `raw/<competitor>/<yyyy-mm-dd>/<endpoint>.json`) so re-runs can be diffed without paying twice.
- Best for: any site using DataForSEO or OpenSEO (which wraps similar data). Currency: current; prices change, check the provider's price list. Sources: marketing-skills (competitor-profiling tool reference); claude-seo (seo-dataforseo, cost tiers).

**D14. Size the opportunity for free** [added 2026-10-27]
- Search your brand and your competitors in Google and Maps; look at competitors' social engagement and marketplace sales or review counts to judge how much demand and attention exists before buying data (Google video: Erika Varangouli et al., 2024).
- Check that you appear at all for the product, "near me" and "buy online" style queries customers would use (Google video: Google, 2019).
- Best for: small and local businesses, new products. Currency: current. Sources: Google videos (batches 15, 19).

---

## E. Demand, traffic and value metrics

**E1. Traffic potential over search volume**
- Open the SERP overview (refresh for a fresh SERP); read each top-10 page's organic traffic and keyword count. The #1 page's traffic is the topic's traffic potential; filter its keywords to positions 1-3 to see the synonyms it ranks for (and which trigger featured snippets).
- A page ranks for ~1,000 related terms on average, so traffic potential can be far above or below the head term's volume ("how to grill steak" 11k volume, 77k traffic potential). A deeper page (even a forum thread) can out-earn #1. Narrow variants can get much less than the head term.
- Topics searched in many phrasings beat single high-volume phrases. Tool traffic is all-country and third-party estimates run low; compare like with like. For local sites use GSC impressions.
- Best for: all, especially blogs and choosing between near-synonyms. Currency: current. Sources: H-B5oFJjL8I, GsW5GeDXNkU, srAAwZiMsrQ, chhuYT6jVPQ, HDFQlxIfgHY, 8BdZ0dUu7VQ, nFqHWjgM3_U, xsVTqzratPs, OcGODHvx_pA, tnXEtam6ySw, -kOT39l0omU, DZE7FbMBuJY, 4XrtVkhOBfQ, 9HWna4hK47c, AyWi352p8NI, 3zLBu_NfOaQ, a6sqyOh0Njc, O75u6p2tD9E, EBgguPTAPkc, x5IJ0APR0EQ, xn2XCFqREbU, EJj4CpzawPI.

**E2. Parent topic: target the broader term the #1 page actually wins**
- If the #1 page gets most traffic from a broader term, target that "parent topic" on one page; the long tail comes with it. Sort idea lists by Parent topic and group.
- If the parent differs from your keyword, check the parent's KD (it can be much harder). Even zero-volume queries are usable: read the top results' main keyword to find the real topic. Low KD often means the query belongs to a parent topic: add it to that page.
- Best for: all, especially blogs prone to near-duplicate posts. Currency: current. Sources: 3zLBu_NfOaQ, EBgguPTAPkc, x5IJ0APR0EQ, WfxOZJ3wrGU, OMJQPqG2Uas, PZHF_Yyohhw.

**E3. Measure by total traffic across all keywords, not the #1 spot**
- Don't chase #1 for one keyword; the #1 page gets the most traffic only about half the time. Prefer specific topics with clear intent over broad head terms (often less traffic than volume suggests, volatile SERPs). Judge a live page by all its GSC queries and clicks.
- Best for: all, including local sites with tiny per-keyword volumes. Currency: current. Sources: MAikiySP5Yc, PZHF_Yyohhw, tnXEtam6ySw.

**E4. Keyword Planner volumes are rough; use GSC impressions** [corrected 2026-10-26]
- Correction: use **non-branded** impressions only (branded filter or brand regex); never sum query rows (anonymised queries are missing); AI Overview and AI Mode impressions are included in Web totals; treat impressions from 13 May 2025 - 27 Apr 2026 as suspect (claude-seo reports a logging fault; not in the fetched Google docs, so check Search Console's data notes). Full rules in E13.
- Planner groups different-intent queries into one volume, rounds into buckets, shows ranges to non-advertisers and reports country-wide numbers for local queries (each city sees a different SERP).
- For queries you already rank top 10 for, GSC impressions are the most accurate demand signal; use Trends for relative demand; prefer traffic potential. Validation method: compare a month of GSC impressions (top-10 rankings) with the tool volume; within ±50% = "roughly accurate".
- Best for: all, especially local businesses (national volumes overstate what one location can win). Currency: current in principle (study data 2021; comparison favours the presenter's tool). Sources: HDFQlxIfgHY, BwD5deAqW3Y, xsVTqzratPs.

**E5. Clicks, clicks-per-search, paid share and SERP features**
- Compare clicks with volume: fact queries answered on the SERP send few clicks ("km to miles"); prefer queries that produce clicks. Clicks per search < 1 = SERP answers it; > 1 = people click several results, so positions 3-4 still pay (write an eye-catching snippet).
- Paid-click share shows commercial value ("car insurance" ~38% to ads). Treat CPC as approximate.
- Count what sits above the first organic result (ads, featured snippet, PAA, news, local pack, video, shopping, images, sitelinks, AI Overview); prefer SERPs where these don't push organic far down (a few ads are fine: they show commercial value). Estimate organic click share.
- Return rate (relative) shows repeat searching.
- Best for: all; local repair/service queries are dominated by local pack and ads, so organic CTR is low. Currency: concept current; clickstream UI changed [corrected 2026-10-26]: Ahrefs reports AI Overviews cut clicks (claims.md), while Google says AI Overviews show only when additive, "often don't trigger", and send "higher quality" clicks (AI features doc 2025-12-10; blog May 2025). Record AIO presence per query; judge by conversions. Sources: 3zLBu_NfOaQ, EBgguPTAPkc, lWrbSPb0YoQ, JV5GQxLDZ70, BwD5deAqW3Y, OUqMSy_vNys, zYwRt8b7urw, H-B5oFJjL8I; Google AI features doc.

**E6. Commercial intent from CPC and ads**
- Use Keyword Planner top-of-page bid (higher = more valuable; a narrow low-high gap means consistent spend) and the number of ads on the SERP as the intent signal. High-CPC keywords are worth it even at low volume (often less competitive than expected). Verify volume before chasing high-bid tiny terms.
- If a keyword already converts in your own Google Ads, give it an organic page or cluster (FreshBooks "invoice template").
- Best for: all commercial sites, local services included. Currency: current. Sources: TaOA_Zy2XUw, P_hPlUpLD54, p6KTT217iI8, UpXzqN-oQZ4, tKc0sqQycYg, y-abxi0Pclc.

**E7. Mine Google Ads search terms for SEO targets**
- Set up conversion tracking; sort the Search terms report by conversions/conversion rate; export converting terms; paste them (up to 10,000) into a keyword tool; target low-difficulty, high-converting ones with organic pages.
- Run looser match types long enough to discover new topics and long-tail wordings for titles (Google says ~15% of daily queries are new).
- Value a query organically: (clicks per conversion from ads) x (#1 page's organic traffic) x (value per conversion).
- Best for: any business running or willing to test ads; local services (calls, forms). Currency: partly dated (broad match modifier retired 2021; phrase/broad cover it). Sources: iZwr2mAmIxE, V2Kdl9Kuhio.

**E8. Google Keyword Planner techniques**
- Setup: ads.google.com, skip guided setup (expert mode), Tools > Keyword Planner.
- Ideas from a competitor URL ("page only") or domain; filter "Keyword text does not contain [brand]"; add "contains who/what/when/where/why/how" for questions (these are ideas, not the page's rankings).
- Commercial value: sort by top-of-page bid (high range).
- Local demand: set Locations to the city/areas you serve and read impressions and per-location share. Where demand is: clear locations, read Plan overview country ranking, drill to state/city.
- Device split from Plan overview; design for the dominant device.
- (Rough exact volume via max-CPC forecast impressions: see I.)
- Best for: local service (area-level demand, mobile split), any advertiser. Currency: interface details dated (2018); location and device ideas still apply. Sources: y-abxi0Pclc.

**E9. Business potential score (0-3)**
- 3 = searcher is ready to buy what you sell / your product is the near-irreplaceable solution ("buy used golf clubs"); 2 = your product fits naturally and helps a lot ("best golf clubs"); 1 = relevant audience, passing mention only ("what is a handicap"); 0 = no way to mention it (skip even if traffic is high).
- Ask "would searchers buy from me?" and "if I rank #1, does it help the business?" Prefer a lower-volume buyer query over a high-volume informational one (a 50-volume buyer keyword can beat a big informational one); skip "keyword unicorns" (big volume, no buyers, few clicks); reject keywords where the searcher isn't your customer even if you could rank.
- Check your own Top pages: do the highest-traffic posts convert? Favour buy/hire/rent modifiers but keep 2s if the article can persuade. Store the score in the keyword map / ideas sheet.
- Best for: all; essential for local service and SaaS. Currency: current. Sources: EJj4CpzawPI, KgAyQoLYUEo, KjK5-L-wDVg, b8PyeJOE--Y, iC95JElqP8A, H-B5oFJjL8I, xOB-Pa2aERs, chhuYT6jVPQ, _RVG1pJlGNE, xhM7xf8XscU, 9fglNtHmc8I, xsVTqzratPs, OMJQPqG2Uas, s5VZaXi7RF4, 2iESsDMsuQ4, mz0NGqjkx7Y, PUk60gYZ5bs, 8MpgS8HPMI4, JV5GQxLDZ70, TaOA_Zy2XUw.

**E10. Prioritise decision keywords over definition keywords**
- Split targets into low-intent definition/informational terms and decision terms (branded, commercial, comparison/evaluation). Deprioritise plain "what is X" topics that AI answers summarise; favour "why"/analysis topics needing human expertise. Measure conversions per keyword group (HubSpot's traffic fell while conversions held).
- Best for: all commercial sites, local services. Currency: current. Sources: UG4qqscHpfI, llulQdW2ZXk, iC95JElqP8A.

**E11. Keyword buckets judged by conversion, not traffic**
- Group targets by commercial intent (high-volume informational vs low-volume high-intent); measure conversion rate per bucket; put more effort behind the bucket closest to the paid service. Informational content can still feed the business but converts poorly.
- Best for: service businesses, SaaS, lead-gen. Currency: current. Sources: 3jdlguFTly0.

**E12. What Keyword Planner fields mean** [added 2026-10-26]
- Without active ad spend, volumes come back as ranges ("1K-10K"); exact numbers need a running campaign (claude-seo cites ~US$5-10/day; spending is an owner decision).
- `competition` / competition index (0-100) = advertiser competition, not organic difficulty.
- Low/high top-of-page bid ~ 20th and 80th percentile CPC: a commercial-value signal.
- 12 monthly volumes per keyword show seasonality; the forecast feature estimates clicks, impressions and cost for a keyword set.
- API access needs a Google Ads manager account, developer token and OAuth.
- Best for: all commercial sites. Currency: current. Sources: claude-seo (seo-google keyword-planner reference).

**E13. Search Console data rules for demand work** [added 2026-10-26]
- Lag and history: the newest data is preliminary (dotted line); hourly view only for the last 24 hours; ~16 months of history.
- Aggregation: chart totals aggregate by property; Pages and Search appearance tables aggregate by page, so totals differ (Google). Query tables omit anonymised low-volume queries: never sum query rows as a site total (claude-seo).
- Rows: UI export 1,000 rows; API 25,000 rows per request with pagination (claude-seo); Google's video cites up to 50,000 via the API or Looker Studio connector. Filters accept regex (RE2).
- AI Overviews and AI Mode count inside Web search type totals (Google docs changelog: AIO logging clarified 2024; AI Mode counted from June 2025).
- Branded/non-branded filter (rolled out 2025-2026; AI-classified; covers brand, domain, brand products, misspellings).
- "Even if a query appears in your list, you might not see your site" when you search it: results depend on time, place, device and history (Google).
- Voice-dictated queries already sit in the normal query data; there is no voice filter (Google video, 2019) [added 2026-10-27].
- Treat a query's average position with caution when its impressions are far below its search volume: the site was shown only briefly or partially (Google video: Google, 2021) [added 2026-10-27].
- BigQuery bulk export: filter out the anonymised-query rows before analysing queries (Google video: Daniel Waisberg, 2023) [added 2026-10-27].
- Impressions/CTR/position logging fault 13 May 2025 - 27 Apr 2026 (claude-seo; clicks unaffected; verify in Search Console's own notes, not in the fetched Google docs).
- Best for: all. Currency: current. Sources: Google Performance report help; Google docs changelog; Google video "Intro to Search Console APIs" (2023); claude-seo (search-console-api reference).

**E14. Generative AI and multimodal reports** [added 2026-10-26]
- Search Console's Generative AI performance report (all sites from 31 Aug 2026): impressions in AI Overviews, AI Mode and Discover AI features by page, country, device and date; no query dimension and no clicks. Use it to see which pages AI features already show, then compare those pages' query families.
- Web multimodal search type (Sep 2026): Lens, Circle to Search, image uploads and Chrome "Search this image" traffic. Check it for products and visual services.
- Best for: all; multimodal for e-commerce and visual services. Currency: new in 2026. Sources: Google blog posts (3 Jun 2026; 24 Sep 2026); Performance report help.

**E15. Weighted tie-breaker score** [added 2026-10-26]
- For "go" keywords when volume data is unreliable: score 1-10 on customer impact (how often it came up, share of customers affected, emotional charge) x 40%, content-market fit (leads to the offer, unique insight) x 30%, search potential x 20%, resources needed x 10%; sum.
- Use only to order the "go" list; the five-point check (H1) still decides go/skip.
- Best for: local, niche and new sites. Currency: current. Sources: marketing-skills (content-strategy).

**E16. Value per visit, not clicks** [added 2026-10-26]
- Google: clicks from results pages with AI Overviews are "higher quality" (people spend more time); "consider looking at various indicators of conversion... sales, signups, a more engaged audience, or information lookups about your business".
- Set a measurement event per planned page (enquiry, call, sign-up, sale) and judge keyword buckets by it.
- Best for: all. Currency: current. Sources: Google blog "Top ways to ensure your content performs well in Google's AI experiences" (21 May 2025).

**E17. Bubble-chart triage of existing queries** [added 2026-10-27]
- Do the basics first: Google's Search Relations team calls keyword research a "next-level" activity after crawlable, indexable, useful pages, and points to its Search Console bubble-chart analysis doc and Keyword Planner (Google video: Gary Illyes, John Mueller, 2024).
- Build the chart in Looker Studio from the Search Console connector: CTR against average position, bubble size = clicks, colour = device, log scales, reference lines at the site's averages, brand queries excluded, at least a few weeks of data (Google video: Daniel Waisberg, 2023; John Mueller, 2022).
- Read the quadrants: top position + high CTR = leave alone; lower position + high CTR = spend most effort here (people want it); low position + low CTR = check relevance and refocus or drop; top position + low CTR = check SERP features, rich results or queries answered on the results page.
- High impressions with low CTR also mark title and description rewrites, but only for queries the page really serves (F18).
- Best for: any site with a few months of Search Console data. Currency: current. Sources: Google videos (batches 09, 15, 22, 28); Google docs page "Improve SEO with a Search Console bubble chart" (listed in the docs changelog).

**E18. Segment queries before reading them** [added 2026-10-27]
- Split brand vs non-brand (brand regex with every spelling, or Search Console's AI-classified filter since 2026). Non-brand shows what people search without knowing you; topics searched together with your brand show where a loyal audience wants more content (Google video: Daniel Waisberg, 2020; Daniel Waisberg and Cherry Prommawin, 2023; John Mueller, 2021 and 2026).
- For shops and catalogues add a third class: brand, product-specific and category queries, to see how the store is actually found (Google video: Daniel Waisberg, 2020).
- Best for: all; e-commerce for the three-way split. Currency: current. Sources: Google videos (batches 14, 16, 17, 19, 28).

---


Sections F (intent and SERP analysis), G (difficulty), H (scoring and planning) and I (avoid / outdated) continue in techniques-2.md.
