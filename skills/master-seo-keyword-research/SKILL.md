---
name: master-seo-keyword-research
description: "Keyword research run end to end: seeds, expansion, cleaning, business value, traffic potential, live-SERP intent and page type (SXO mismatch, AI Overviews), difficulty, SERP-overlap clustering into a page-level keyword map, then verify and measure. Google's docs override video advice. Use for \"keyword research\", \"find keywords\", \"what should I write about\", \"search intent\", \"keyword difficulty\", \"can I rank for\", \"content gap\", \"topic cluster\", \"cannibalisation\", \"keyword map\"."
---

# Master SEO: keyword research

## 1. What this is

An operating procedure Claude executes to turn a site into a prioritised, page-level keyword plan: which pages to build or improve, the query family each serves, the page type and format the SERP demands, why it is worth the effort, and how success will be measured. Upgraded 2026-10-26.

Sources, in order of authority:
1. **Google Search documentation** (fetched 2026-10-26; see references/google.md). Google wins every conflict.
2. **Google Search Central videos** (Search Relations team: Trends tutorials, Search Console training, How Search Works); second pass 2026-10-27 over video notes batches 8-32 (query matching, segmentation, bubble charts, audience fit), credited inline as (Google video: speaker, year).
3. **Brian Dean (Backlinko) and Ahrefs videos** (545 videos, distilled 2026-10): the method core.
4. **claude-seo** (MIT, agricidaniel): SERP-overlap clustering, hub-and-spoke rules, SXO page-type and user-story methods, API facts.
5. **marketing-skills** (MIT, Corey Haines): buyer-stage modifiers, VOC rigour, data-defensibility test, DataForSEO endpoint map.

Where Google is silent, take the more conservative, evidence-backed position and say so. KD, DR, "traffic potential" and any tool score are third-party estimates: "No third-party tool has access to our internal ranking or AI systems" (Google AI optimization guide, 2026-07-10).

Three Google facts shape everything below:
- Google matches meaning, not strings (BERT, RankBrain, neural matching). "Don't worry if you don't anticipate every variation" (SEO Starter Guide). So plan **one strong page per intent**, not one page per wording.
- Making separate pages for every query variation or AI fan-out query "primarily to manipulate rankings" violates the **scaled content abuse** policy (AI optimization guide; spam policies).
- Results depend on the searcher's location, language and device (How Search Works). Read SERPs from the target market.

## 2. Operating procedure

Run the steps in order. Carry every output in one keyword sheet (CSV or table). Mark anything unmeasured "no data".

### Step 0. Context, constraints and current demand (diagnose)
1. Write a context block: site type, how it makes money, "My customer is X", market (country/region/city), site strength (referring domains of its best pages; DR only as a rough proxy), tools and budget available. Keyword work comes after the basics (crawlable, indexable, useful pages): Google's Search Relations team calls it "next-level" (Google video: Gary Illyes, John Mueller, 2024).
2. Pull what the site already wins:
   - SEO Auditor running: `node <skills>/master-seo/scripts/seo-auditor.mjs projects`, then `gsc <id>` (refresh) and `report <id>` (quick wins at positions 4-20 non-brand, decay, query gaps, merge candidates).
   - Otherwise: Search Console > Performance > Search results, last 16 months, Queries and Pages tabs; Search Console Insights query groups (Top / Trending up / Trending down); a Generative AI performance report export (pages shown in AI Overviews/AI Mode; impressions only, no queries).
   - Optional MCP tools if connected: GSC `search_analytics`, `detect_quick_wins`; OpenSEO `get_ranked_keywords`, `get_search_console_performance`.
3. Apply the Search Console data rules before trusting any number (references/google.md, techniques E13):
   - Query rows omit anonymised low-volume queries: never sum query rows as a site total; take totals from the chart.
   - AI Overviews and AI Mode are counted inside Web totals (Google, 2024 and Jun 2025).
   - Split branded vs non-branded (Performance filter or a brand regex). Only non-branded demand is keyword-research demand.
   - For shops add brand / product-specific / category classes; topics searched together with your brand show where a loyal audience wants more (techniques E18). Voice queries are already in the data (no voice filter). Read average position cautiously when impressions are far below the tool's volume (Google videos, 2019-2023).
   - claude-seo reports impressions, CTR and position were mis-logged 13 May 2025 - 27 Apr 2026 (clicks fine). This is not in the fetched Google docs: check Search Console's data-anomalies notes before comparing impressions across that window.
4. Output: context block; list of live pages with their top non-branded queries, clicks, impressions, position.

### Step 1. Seeds in customer language (no tool needed)
- Interview or survey customers ("How did you find us?", "What would you type into Google if X happened?"). Ask the owner before contacting customers.
- Mine calls, emails, chats, reviews (yours and competitors') and communities (Reddit, forums, groups). Strip personal data before any LLM sees it. Map outputs: questions to FAQ sections or posts; objections to pages that answer them; competitor mentions to "how to choose" or comparison content; exact phrases to headings (marketing-skills).
- Rate each theme: High = 3+ independent unprompted sources, Medium = 2 sources or prompted, Low = 1 source; weight the last 12 months; reviews skew to strong opinions, tickets to problems, Reddit to sceptics (marketing-skills).
- Capture novice and expert vocabulary for the same need ("charcuterie" vs "cheese board"; Google SEO Starter Guide).
- Write down exact names: full place names, product models, people's names. Google matches place names and fixed phrases as units and weighs the words the searcher typed above synonyms (techniques A25). For visual, stock and marketplace offers cover literal and conceptual wording (A26).
- Extra real-phrasing sources: an optional "what did you type or ask?" field on the enquiry form; AI-assistant fan-out queries seen in browser DevTools. Subtopic hints only, never volumes (marketing-skills).
- AI may suggest 10-20 one-to-two-word seeds plus modifiers from the full context; never accept its volumes, difficulty or "keywords".
- Output: 10-30 broad seeds (singular/plural, synonyms) and a modifier list.

### Step 2. Expand into ideas
- **Paid tool or API** (Ahrefs, Semrush, DataForSEO, OpenSEO `research_keywords`): up to 10 seeds; phrase match, same terms, also-rank-for, suggestions, questions, newly discovered; Include "any word" with modifiers; Exclude homonyms; set the country. Ask the owner before any paid batch beyond the agreed budget.
- **Modifier families** (a hint; the SERP decides):
  - informational: how, what, why, guide, tips
  - commercial: best, top, vs, review, alternative, "[X] for [user]"
  - transactional/local: buy, price, cost, hire, near me, how long, who pays
  - action/tool: calculator, checker, template, planner
  - implementation (after purchase): setup, how to use, what happens next, what to bring (marketing-skills)
- **Competitor route**: identify search competitors per query family (filter out encyclopedias, social/UGC, marketplaces, news, directories, review/comparison aggregators, job boards, .gov/.edu; claude-seo). Mine their top pages (high traffic, few referring domains first), organic keywords ("doesn't contain" your seeds), keyword gap (2+ competitors rank, you don't) and paid keywords. DataForSEO map: `competitors_domain`, `ranked_keywords`, `keywords_for_site`, `domain_intersection`, `relevant_pages`, `domain_rank_overview`; save raw JSON by date; set `location_code` to the market.
- **Free route**: Google autocomplete (letters before/after), People Also Ask, Related searches, YouTube/Bing/Amazon suggest, Keyword Planner ideas (seed or competitor URL), Bing Webmaster Tools keyword research, Ads Transparency Center, Google Trends related queries (Top and Rising), Search Console queries. Minimum single-topic pass: 30-50 variants from these plus question words; if under 30, rerun seeded with the top PAA questions (claude-seo).
- **Google's own gap checks** (Debugging traffic drops doc): compare top queries in your region (Trends) with queries you get traffic from; missing ones = check you have content and it is indexed. Use Search Console Date > Compare to find queries growing in impressions that you don't yet serve (Google video). Bubble-chart triage of existing queries shows where demand already exists (techniques E17); size the opportunity for free by searching your brand and competitors in Google and Maps (D14).
- Repeating families (numbers, "[thing] for [user]", places): record the pattern; never plan one page per variant until it passes the data-defensibility test in Step 9.
- Output: raw idea list with volume, KD, CPC, parent topic where available.

### Step 3. Clean
- Remove homonyms (AI may pre-filter; review removals), other brands' navigational queries, single-destination SERPs ("[brand] login"), countries you don't serve, local terms if you aren't local, zero-demand ideas.
- Demand check: tool volumes are 12-month averages. Keyword Planner shows ranges unless the account has active spend, groups close variants and measures advertiser competition, not organic difficulty. For queries already in the top 10, non-branded Search Console impressions are the best demand signal. Use Trends for direction: compare topics (not strings) over 5 years, then 12 months; set the region; Trends is relative interest 0-100, never a volume.
- Queries the site already gets from outside its audience: rewrite pages in the audience's words rather than chase them; check odd spikes for unintended matches; if a target never shows, check it is actually searched (techniques F18).
- Output: 50-500 candidates.

### Step 4. Business potential (0-3)
- 3 = searcher is ready to buy what you sell; 2 = your offer fits naturally and helps a lot; 1 = passing mention only; 0 = cannot mention it: drop.
- Prefer decision queries (comparison, cost, hire) over commodity definitions. Google calls generic common-knowledge pages "commodity content" and asks for non-commodity, first-hand, expert content (AI optimization guide).
- Converting Google Ads search terms (if the site runs ads) get organic pages first.
- Drop any keyword whose honest answer needs facts the business has not confirmed (prices, guarantees, credentials, turnaround times) until the owner confirms them.

### Step 5. Traffic potential and SERP features
- Open the SERP overview (or live SERP plus a traffic estimate): the #1 page's total organic traffic and keyword count = the topic's traffic potential. If #1 earns most traffic from a broader parent topic, target the parent on one page and check the parent's own difficulty.
- Record what sits above the first organic result: ads, local pack, AI Overview, PAA, shopping, video, images. Google says AI Overviews show only when additive and "often don't trigger" (AI features doc). Formats can change: Google learns from Images/Videos tab clicks that a query deserves those results (Google video: Gary Illyes, 2021).
- **AI Overview weighting (corrected)**: Ahrefs reports large click losses when AIOs appear (claims.md); Google says clicks from AIO pages are "higher quality" (blog, May 2025). Do not auto-skip. Downgrade a keyword when the AIO fully answers a commodity fact AND business potential is 0-1; keep it when you can add first-hand value, a tool, or the query leads to a decision. Measure by conversions, not clicks.
- Output: traffic-potential, parent-topic and SERP-feature columns.

### Step 6. Intent, page type and SXO (read the live SERP)
1. Search signed out in a private window from the target location and device (VPN, location-set rank tracker, OpenSEO `get_serp_results`, or DataForSEO SERP with `location_code`).
2. Record the 3 Cs: content type, format (how-to, list, review, comparison, tool), angle (only when top pages share one).
3. **Classify each top-10 organic result into one page type**: tool, local result, comparison, product/category, landing, service, hybrid (service + guide), blog post (claude-seo priority order). Consensus: >60% one type = strong, build that type; 40-60% = mixed, build the dominant type or a second page for the minor intent; <40% = fragmented, an opening to differentiate.
4. **Mismatch severity** for an existing page (claude-seo): blog post on a product, or "[service] in [city]" blog post on a local SERP = Critical; blog vs comparison, product vs informational, landing vs tool = High; service page vs local results = Medium. A Critical mismatch means change the page type, not the copy.
5. **Read the whole SERP into user stories** (3-5, each citing its evidence): "As a [persona], I want [goal], because [driver], but I'm blocked by [barrier]". Signals: PAA themes (definitional = awareness, evaluative = consideration, comparative = decision); ad copy themes (price anchors = cost barrier, "trusted by" = trust barrier, "today" = urgency); related searches ("alternatives" = dissatisfaction, "vs" = active comparison, "reviews" = trust seeking); snippet shape (paragraph, list, table, video). No ads = probably low commercial intent. Any promise competitors make in ads is a hypothesis to check with the owner, never copy to reuse. Long, conversational and AI Mode queries (often 10-20+ words) point to the task behind them: answer its sub-questions as sections of the one page, not one page per wording (techniques F19).
6. Stability: 12-month position history of the top 5 (stable = settled intent; volatile = opening but hard to hold). Freshness: Google runs "query deserves freshness" systems; if top titles carry the year, plan substantive updates.
7. YMYL (money, health, safety, legal, insurance): Google gives "even more weight" to strong E-E-A-T signals there; plan a named, qualified author or reviewer. E-E-A-T is not itself a ranking factor (Google).
8. Output per keyword: page type, consensus %, format, angle, user stories, stability, YMYL flag.

### Step 7. Difficulty (shortlist by number, decide by hand)
- Shortlist: KD <= 20 (<= 10 for very new sites) or "lowest DR in top 5 <= your DR + 10"; calibrate against the referring domains your own best pages earned.
- Decide with four questions (more yeses = go): (1) do some top results miss the intent or the exact query? (2) can you earn more quality referring domains than the top pages? (3) is your site in the same strength range as at least one top result? (4) are you as topically focused as the ranking sites? Household-name brands = take the long tail.
- Google has no "domain authority" metric but does use site-wide signals alongside page-level ones (ranking systems guide): weak or off-topic sites start behind.
- Local-pack queries: Google ranks local results on relevance, distance and prominence (reviews, links, how well-known the business is). KD/DR barely apply; hand to master-seo-local.
- Free route: a free backlink checker plus a SERP read of domain types.
- Output: difficulty verdict and estimated link need.
- Untapped-keyword SERP test (Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng)): in the top 5, look for a forum/social site or directory, an off-topic result (title shares half or fewer of the query's words) and a low-authority site; add the allintitle count (under 50 in one video, under 300 in the other) and a young site if you can see it. Two or more signals = thin competition worth a page now. Run it with `seo-auditor keyword-fit <id> "<kw>" --serp results.json [--allintitle N --limit 50|300]`. These are practitioner heuristics, not Google measures: allintitle counts are rough estimates and no Google doc uses them; the test says where competition looks thin, not that a page will rank. Start with Search Console queries already at positions 5-20.

### Step 8. Decide
- Five-point check: demand, traffic potential, business potential, can match the page type, can rank. No formula is correct.
- Verdict per keyword: go / maybe / no data / skip; hard but valuable = "later".
- Tie-break within "go" when volumes are unreliable (local, niche): customer impact 40%, content-market fit 30%, search potential 20%, resources 10%, each scored 1-10 (marketing-skills).

### Step 9. Cluster into pages (SERP overlap, not text similarity)
1. Remove navigational keywords. Pre-group by intent and head term.
2. For keyword pairs inside each group, compare the top-10 **organic** URLs (normalise: no protocol, no trailing slash, drop tracking parameters; ignore ads, PAA, snippets). Remove ubiquitous domains (Wikipedia, Reddit, the most common few) or weight niche results higher. Cache each SERP once per session; use a stable SERP source; with live web search, repeat and take the most common set (claude-seo).
3. Shared URLs: **7-10 = same page** (higher-value keyword is primary); **4-6 = same cluster**, one page unless a 10x volume gap or a different page type; **2-3 = separate pages that interlink**; **0-1 = separate clusters**. A local pack on one keyword and a featured snippet on the other = different page types even at moderate overlap. Cost control: N keywords = N(N-1)/2 comparisons; compare within groups, cross-check boundary keywords, spot-check ~20% of skipped pairs.
4. Assign every cluster to an existing URL ("improve") or "new". One primary keyword per page; never two pages for one intent. Google generally shows at most two results per site in the top results (site diversity system), so a second page for the same intent rarely adds a slot.
5. **Pattern families** (places, products, "[X] for [user]"): before planning pages, answer what unique data fills each page and where it comes from (proprietary > product-derived > user-generated > licensed > public), how it stays updated, and how demand spreads across the family. If the only difference is the swapped word, cover the family on one page. Location pages only where the business genuinely operates (doorway policy). Route any scaled set through `programmatic-seo-gate`.
6. **Hub and spoke**: hub = the broadest keyword with the most overlap; 2-5 clusters per hub, 2-4 spokes per cluster, 5-21 pages total; cap a plan at ~15-20 clusters. Every spoke links to the hub in body copy; the hub links to every spoke; 2-3 sibling links per spoke; each page gets 3+ incoming internal links; every spoke within 2 clicks of the hub. Descriptive, varied anchors (Google link best practices); no single anchor over ~40% of links to a page (claude-seo sanity check). Pages differ by scope, never by a word-count target.
7. Linkable assets: high-KD topics that attract links (tools, original data, real case studies) that pass authority internally to money pages. Outreach for them is an owner decision.
8. Output: the keyword map, one row per page: URL (existing/new), primary keyword, secondary keywords, page type, format, intent, user story, business potential, traffic potential, difficulty, links in/out, priority, measurement event (what counts as success), and evidence for each decision labelled observation / assumption / needs verification (claude-seo FLOW).

### Step 10. Change, verify, log, measure
1. **Change**: hand each "new" row to master-seo-content (brief and writing) and each "improve" row to retargeting: title/H1 and intro aligned to the primary query's wording, sections for the secondary queries and PAA themes, internal links per the map. Merges and redirects of existing pages need owner approval (deleting pages is owner-only).
2. **Verify**: page renders, is indexable and is the canonical (URL Inspection > live test); the internal links exist; no two pages now share a primary keyword (`seo-auditor.mjs align <id>` merge candidates). Request indexing for changed key pages.
3. **Log** every change the day it ships: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]` (kind: title, content, links, new-page, redirect, other). Without the auditor: a dated row in the project's change log and a Search Console annotation where available.
4. **Measure** after 4-8 weeks (not days): total clicks across all of a page's non-branded queries, conversions per keyword bucket, appearance in the Generative AI report. Compare before/after with Search Console Date > Compare on the page filter. `seo-auditor.mjs changes <id>` shows the logged change and its impact. Seasonal topics: compare year over year.
5. **Schedule**: high business potential + winnable first; seasonal pages substantively refreshed a few weeks before the yearly peak (Google Trends 5-year view); re-check intent and page type for top money keywords quarterly and after core updates. Rebrands: expect old-name clicks to fall and confirm in Trends and Keyword Planner that demand isn't moving to another wording (techniques H14).

## 3. By site type

**Local service business**
- Each service gets its own research; customer wording first; parent topic to find the common phrasing ("[city] [service]" vs "[service] in [city]").
- Demand: non-branded Search Console impressions, Keyword Planner with locations set to the service area, Trends by metro/state; national volumes overstate local demand.
- Score "hire / cost / near me / how long / who pays" and situation-specific queries highest; general tips score 1.
- Target local needs (the area's specific problems) rather than generic topics that attract people who will never be customers (Google video: Danny Sullivan, 2026); use full suburb and place names, since Google matches place names as units (A25).
- Local-pack SERPs need a strong service page plus the Business Profile (relevance, distance, prominence; hand to master-seo-local). Informational SERPs need guides.
- Narrow by situation and real service areas; never suburb-swap clones or text blocks listing suburbs (keyword-stuffing example in Google's spam policies).
- FAQ sections only to help users: FAQ rich results stopped showing on 7 May 2026.
- Useful tools (cost or eligibility checkers that route to a real enquiry) suit action queries AI can't fully answer.

**SaaS / software**
- Job and problem queries (verb seeds), "X vs Y", "X alternative", "best X for Y", templates and tools; implementation-stage queries ("how to set up", "template") support retention.
- Converting Ads terms first. Comparison pages only with real, current evidence (hand to marketing-skills `competitors`).
- "What is X" definitions are commodity content; keep analysis and in-product how-to topics.

**Global content / blog**
- Traffic potential and parent topics drive selection; low-link pages with traffic reveal winnable topics, but only inside the site's real expertise. Google lists "entering a niche without real expertise mainly for traffic" and "writing about trends you wouldn't otherwise cover" as warning signs (Creating helpful content).
- Pattern families scale research, not page counts.

**E-commerce**
- Category/product SERPs need category/product pages; "best X" SERPs need comparison listicles. Multimodal (Lens) queries now have their own Search Console filter (Sep 2026): check it for visual-intent products.
- Seasonal discovery with holiday and recipient modifiers; read monthly graphs. Linkable guides and tools pass authority to categories.
- Split queries into brand, product-specific and category (E18); for visual products plan literal, conceptual and image-search wording (A26).

**Affiliate**
- Commercial modifiers, traffic share by domain (who owns the clicks), review-led strategies.
- Google's reviews system rewards first-hand testing; Google's spam policy calls pages that copy merchant descriptions without added value "thin affiliation". Only target review keywords you can test hands-on and show how you tested.

## 4. Checklists

**Inputs**
- [ ] Context block and one-line persona written
- [ ] Search Console: non-branded queries per page, 16 months, anomaly window checked
- [ ] Customer wording with High/Medium/Low evidence labels
- [ ] Search competitors (not just business rivals), excluded-domain filter applied

**Per keyword**
- [ ] Demand confirmed (tool, non-branded impressions or Trends) in the right country
- [ ] Business potential 0-3; no unconfirmed facts needed to answer it
- [ ] Traffic potential from the #1 page; parent topic noted
- [ ] SERP read signed out from the target location/device
- [ ] Page-type consensus %, 3 Cs, user stories with evidence
- [ ] AI Overview present? Weighted, not auto-skipped
- [ ] Stability, freshness and YMYL flags
- [ ] Difficulty: four questions; link quality viewed
- [ ] Verdict: go / maybe / no data / skip

**Plan**
- [ ] Clusters by SERP overlap (7+ merge, 4-6 cluster, 2-3 interlink)
- [ ] One primary keyword per page; existing pages reused first
- [ ] Pattern families passed the data-defensibility test or stay on one page
- [ ] Hub/spoke links planned (hub both ways, 3+ incoming per page, within 2 clicks)
- [ ] Each page has a measurement event and evidence labels
- [ ] Changes logged; review date set (4-8 weeks)


### Search Console methods worth running every month (practitioner videos, 2026-10-31, checked against Google's docs)
- **Real questions people type:** Performance → Add filter → Query → Custom (regex) `^(how|what|why|when|where|who|is|can|does|do|which|should)\b` (RE2). Each question with impressions is a section, FAQ answer or post to write; answer it on the page that already shows for it before making a new page. SEO Auditor: Link ideas → questions with no heading (queries.mjs).
- **0 clicks at positions 5–20:** last 28 days, sort by impressions, keep rows with 0 clicks at position 5–20, open the ranking page and Ctrl+F the exact search. If the page never answers it, add a heading in the searcher's words and a direct 40–60 word answer; adjust the title only if it stays accurate. Wait 1–2 months before judging. Exact wording is a prioritising aid, not a Google requirement. Never paste place or brand combinations you don't genuinely serve (keyword stuffing, doorway pattern). SEO Auditor: Link ideas → "Near page 1, never clicked" (heading / exact / words / scattered / missing).

## 5. Avoid / outdated (with dates)

- **One page per keyword variant, location or AI fan-out query**: scaled content abuse and doorway abuse (spam policies, updated 2026-08-28; AI optimization guide, 2026-07-10). Cover variants on one page.
- **Text blocks listing cities/regions to rank there**: a named keyword-stuffing example (spam policies).
- **Keyword-rich domains or URL slugs as a ranking lever**: keywords in domain/path have "hardly any effect" (SEO Starter Guide); Google's exact-match-domain system limits the credit; Gary Illyes (2026): "an incredibly small signal". Use short, descriptive, hyphenated slugs for users.
- **Meta keywords lists; restructuring URLs to add keywords**: Google doesn't use the keywords meta tag (SEO Starter Guide; John Mueller, 2022) and URL keywords are a very small factor (John Mueller, 2019).
- **Publishing on a strong third-party site to rank keywords your own site can't** ("parasite SEO"): site reputation abuse (spam policy since Mar 2024; manual actions no longer applied to EEA users from 30 Aug 2026, unchanged elsewhere).
- **Bumping dates or the year in titles without substantive change**: a search-engine-first warning sign (Creating helpful content, 2026-10-05).
- **Chasing trends or niches outside your audience or expertise for traffic**: same warning list.
- **FAQ or HowTo sections for rich results**: HowTo rich results gone (removed Sept 2023); FAQ rich results stopped showing 7 May 2026 and docs were removed in June 2026. ItemList on a hub page gives no Google feature (carousels only for recipe, course, restaurant, movie).
- **Word-count targets for hubs or spokes** (e.g. claude-seo's 2,500-4,000 / 1,200-1,800): Google has no preferred word count.
- **llms.txt or "chunking" for AI Overviews**: Google Search ignores llms.txt and needs no chunking (AI optimization guide, Jun 2026 note).
- **Intent from modifiers or API labels alone**: pre-sort only; the SERP decides.
- **"Ghost post" tests**: thin unfinished pages; the helpful content system became part of core ranking in March 2024.
- **Beating a Reddit thread at #1 with a blog post** (Ahrefs test stalled near position 21): pick SERPs where weak non-forum pages rank.
- **LSI keywords; dwell time/CTR as confirmed ranking factors; fixed CTR-by-position figures**: unconfirmed or dated.
- **KD/DR as Google metrics; AI-invented volumes; one "correct" priority formula; keyword unicorns**: shortlist aids and myths only.
- **Retired tools and tricks**: Keyword Planner max-CPC forecast trick (2018 UI), broad match modifier (2021), Google Correlate (2019), Yahoo Answers (2021), free Keywords Everywhere, Search Console International Targeting report (2022), Mobile-Friendly Test and robots.txt Tester (Dec/Nov 2023).

## 6. Automation and hand-offs

SEO Auditor bridge (optional; never required): `node <skills>/master-seo/scripts/seo-auditor.mjs <cmd> <projectId>`
- `report`: quick wins (positions 4-20 non-brand), decay, query gaps, merge candidates. Start of every session.
- `align`: pages whose top query is missing from the title/H1 (with the missing words, e.g. part of a multi-word place name), unanswered question searches (sub-questions no heading answers), intent mix, merge candidates (several URLs sharing one query: cannibalisation).
- `decay`: pages losing clicks and indexable pages Google shows for nothing (retarget or merge).
- `trends`: weekly clicks/impressions and drops. `serp`: opportunities from the last paid SERP check (buys nothing new).
- `links`: topic clusters with missing hub/spoke links. `gsc`: refresh Search Console. `log` / `changes`: change log and impact.
- Paid DataForSEO keyword runs stay a human decision in the app.
- Feature ideas not yet in the tool (from the Google video notes, 2026-10-27): expected keywords or Trends rising queries with no impressions; trends per segment (brand / non-brand / product / category); an expected-CTR-by-position rewrite list; a 16-month seasonality detector; bubble-chart quadrants; topic-level clicks over time; out-of-audience query flags; a low-confidence flag when impressions are tiny against volume; Business Profile description vs targeted service + town terms. Note any of these done by hand as a tool idea.

If the auditor isn't running: Search Console (Performance with regex and branded filters, Insights query groups, Generative AI report, URL Inspection), Google Trends, Keyword Planner, Bing Webmaster Tools, signed-out SERPs, operators (`site:`, `intitle:`, `inurl:`, quotes).

Hand-offs (optional helpers):
- `claude-seo:seo-cluster`: automated SERP-overlap clustering and a cluster map; apply this skill's thresholds and honesty rules to its output.
- `claude-seo:seo-sxo`: deeper persona scoring and wireframes for a page that won't rank.
- `claude-seo:seo-dataforseo` or `seo-google` scripts: API pulls (Keyword Planner, GSC) with cost checks.
- `marketing-skills:customer-research` (VOC work), `content-strategy` (editorial calendar), `competitor-profiling` (dossiers), `competitors` (vs/alternative pages), `programmatic-seo` plus `programmatic-seo-gate` (only after the data-defensibility test), `copywriting` / `cro` (pages that rank but don't convert).
- Sibling skills: master-seo-content (briefs, writing), master-seo-local (map pack), master-seo-links (linkable assets), master-seo-measurement (reporting), master-seo-ai-search (AI visibility).

**Ask the owner** before: paid tools or API spend above the agreed cap; running ads to unlock exact volumes; contacting customers; outreach for linkable assets; merging, redirecting or deleting pages; any page that states prices, guarantees, credentials, turnaround times or locations not confirmed; new location pages; cadence changes.

## 7. Honesty rules

- Never fabricate volumes, rankings, traffic, reviews, testimonials, credentials, prices or results. Unknown = "no data" or "not measured".
- Label every figure with its source and year ("Ahrefs reports (2023)...", "Google says..."); see references/claims.md. Tool vendors' figures about their own tools are promotional.
- Separate observations (seen on the SERP or in data), assumptions and claims needing verification in every deliverable.
- Every keyword decision traces to a data source or SERP observation; show inputs.
- Search Console impressions inside the 13 May 2025 - 27 Apr 2026 window are flagged as unreliable (claude-seo) until checked.

## 8. References

- references/techniques.md (A-E) and references/techniques-2.md (F-I): all 138 entries (118 techniques A-H, plus avoid/outdated I1-I20 with dates) with steps, Best for, Currency and sources.
- references/google.md: what Google's documentation and Search Central videos say on keyword research, with URLs and last-updated dates.
- references/claims.md: attributed figures, including conflicting ones side by side.
- references/changelog.md: what the 2026-10-26 upgrade and the 2026-10-27 second pass added, corrected and moved to avoid.
