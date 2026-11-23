---
name: master-seo-ai-search
description: "Get a brand cited, mentioned and described correctly in AI answers (Google AI Overviews and AI Mode, ChatGPT, Perplexity, Gemini, Copilot, Claude) on top of classic SEO, run to Google's AI optimization guide. Covers eligibility and snippet controls, AI crawlers, agent readiness, prompt tracking, mention gaps, non-commodity citable content, off-site mentions and AI traffic measurement. Use for 'AI search', 'AEO', 'GEO', 'AI Overviews', 'AI Mode', 'show up in ChatGPT', 'AI citations', 'AI visibility', 'llms.txt', 'AI crawlers', 'agent-ready'."
---

# Master SEO: AI search (AEO / GEO)

## 1. What this skill is

An operating procedure Claude runs end to end to get a brand retrieved, cited, mentioned and recommended in AI answers, and described accurately. Sources, in order of authority:
1. **Google Search documentation** (fetched 2026-10-26): the AI optimization guide, AI features page, robots meta tag spec, spam policies, helpful-content and gen-AI content guidance, Search Console help and the docs changelog. Summaries with URLs and dates: `references/google.md`.
2. **Google Search Central videos** (Search Relations team, 2022-2026).
3. **Brian Dean (Backlinko) and Ahrefs videos** (2018-2026): most of the off-site and measurement method.
4. **claude-seo** (MIT, agricidaniel) and **marketing-skills** (MIT, Corey Haines): gap analyses, Oct 2026.

**Google wins.** Where Google is silent, take the more conservative, evidence-backed position and say so. Google's frame (AI optimization guide, updated 2026-07-10): optimising for generative AI search *is* SEO. AI Overviews and AI Mode are built on core ranking, retrieval-augmented generation (grounding) and query fan-out. There are no extra technical requirements and no special markup or files. For Google surfaces, the strongest lever is unique, non-commodity, people-first content.

Working model (T1): AI answers come from (a) live retrieval of indexed, ranking pages and (b) what models learned from the web. So: classic SEO is the foundation; authentic third-party mentions shape what models "know" and recommend; your own site is the source of truth they check against. Non-Google assistants (ChatGPT, Perplexity, Copilot, Claude) run their own crawlers and indexes, so access and presence must be checked per platform.

## 2. Operating procedure

Steps 0-4 are a one-off setup, then a quarterly recheck. Steps 5-10 repeat monthly. T#/A# ids point to `references/techniques.md`. Log every change (Step 10).

### Step 0: Load context and tools
- Find the SEO Auditor project: `node <skills>/master-seo/scripts/seo-auditor.mjs projects`, then `report <id>` for the fix-first summary (health, top issues, GSC quick wins, decay, query gaps, lost pages, weak links, trend drops).
- **If the auditor isn't running:** Search Console (Performance, Generative AI performance report, Page indexing, URL Inspection), PageSpeed Insights, Rich Results Test, Bing Webmaster Tools, live Google searches with operators, curl. Record anything you could not check as NOT MEASURED.
- Optional paid helpers (DataForSEO AI-optimisation endpoints, OpenSEO AI-visibility runs, SE Ranking/Profound): **ask the owner** before any paid run and state the expected cost.

### Step 1: Google eligibility gate (T43, T44)
Diagnose:
- URL Inspection on each money page: indexed, crawl allowed, page fetch OK, Google-selected canonical = declared canonical. Live test shows the HTML Googlebot got.
- Check `<meta name="robots">`, `X-Robots-Tag` and `data-nosnippet` on pages you want cited: `curl -sI <url> | grep -i x-robots` and `curl -s <url> | grep -i -E 'robots|nosnippet|max-snippet'`.
- Search Console: confirm the property is **included in Search generative AI features** (the guide names this setting as an eligibility condition; the Oct 2026 "control what you share" page lists the Search generative AI control).

Decide and change:
- A page must be indexed and snippet-eligible to appear as a supporting link in AI Overviews or AI Mode. Remove `nosnippet` or `max-snippet:0` from pages you want cited. Use `data-nosnippet` only on passages you must not have quoted (volatile prices, legal small print).
- Opt-out is a business decision (**ask the owner**). The controls are `nosnippet`, `max-snippet`, `data-nosnippet` and `noindex`. Google-Extended does **not** control Search or AI Overviews.

Verify: URL Inspection live test shows the corrected HTML; request indexing. Recrawl can take days to months (Google).

### Step 2: Crawler access and retrieval-friendliness (T31, T32, T41, T56, T57)
Diagnose:
- `curl -s <site>/robots.txt`, then list every group that names an AI token or `*`. Use the full table in `references/ai-crawlers.md` (training vs search-index vs user-triggered).
- Test the CDN/WAF per bot: `curl -s -o /dev/null -w "%{http_code}" -A "<UA string>" <url>` for Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, Claude-SearchBot, ClaudeBot, PerplexityBot. Anything except 200 on a public page is a finding. Remember that Cloudflare-style AI-bot settings can write robots rules or return 403.
- Test JS dependence: fetch the raw HTML (`curl -s <url>`) and confirm the main content, prices or conditions, and contact details are in it. Google renders JS, but several third-party AI crawlers are reported not to (Ahrefs).
- Logs (if available): count hits per AI bot per URL. Verify claimed Googlebot hits by reverse DNS.
- Discovery for non-Google crawlers (T70): there is no submission console, so keep the standard `/sitemap.xml` listed in robots.txt and an RSS/Atom feed linked in `<head>` (Google video: John Mueller saw AI crawlers fetching both in his logs, 2026). Bing: import the verified Search Console site into Bing Webmaster Tools.
- Text, not attributes (T71): simple parsers feeding AI models drop attributes and don't run scripts, so content held in attributes, CSS `content`, shadow roots or client-only rendering may be invisible outside Google (Google videos, 2021-2025).
- Index presence per assistant: Google (`site:` and URL Inspection); Bing, which feeds Copilot (Bing Webmaster Tools URL inspection; submit via IndexNow); Brave, reported as Claude's web search backend (`site:` on search.brave.com). Treat the backend mapping as vendor-reported and recheck it.

Decide:
- Allow search/retrieval bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot) unless the owner says otherwise. Decide each training bot (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended and others) on purpose and record why. Blocking a training bot is a business choice; blocking a retrieval bot removes you from that assistant's live answers.
- User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User, Google-NotebookLM, Google-Agent) may ignore robots.txt. Only server-side controls stop them.
- robots.txt can't say "crawl but don't train"; invented lines such as `no-ai-training:` are discarded. Block one bot with its own group and exact token (Google video: Gary Illyes, 2026) (T73).

Change, verify, log: edit robots.txt and the WAF rules, re-run the curl matrix, then `log <id> <date> technical "AI crawler access: <decision>" <url>`.

### Step 3: Measurement setup (T40, T48, T49, T50, T61)
- **Search Console:** Open the Generative AI performance report (Search and Discover views; rolled out to all sites 31 Aug 2026). It shows impressions only, by page, country, device and date. AI Mode and AI Overview activity also count inside the normal Performance totals (Web search type), so classic and AI clicks can't be separated there. Add the **multimodal** search-type filter (Lens, Circle to Search, image uploads; Sept 2026) for image-led sites.
- **GA4:** Use the native AI-assistant channel where the property has it (claude-seo: ~May 2026; covers ChatGPT, Gemini, Claude, Copilot, DeepSeek, Grok, but not Google AI Overviews/AI Mode; check Perplexity). Keep a custom "AI traffic" channel for history: copy the default channel group, then source regex `chatgpt\.com|chat\.openai\.com|perplexity|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek\.com`, placed above Referral. Both undercount, because many AI sessions arrive as Direct.
- Report AI sessions **and their conversion rate** apart from organic. Judge by leads and sign-ups. Google itself says clicks from AI Overview results are "higher quality".
- **Self-report:** add "How did you hear about us?" with ChatGPT, Perplexity, Gemini/AI Mode, Google AI Overview and Other AI options. If an AI option is picked, ask "What did you type?" to collect real prompts. Form changes on a live site follow that site's change rules.
- **Hallucinated URLs:** find AI-referred sessions that land on a 404, then 301 each to the closest real page (T33).
- Output: AI channel, self-report field, 404 redirect list, GSC gen-AI baseline export.

### Step 4: Positioning and source of truth (T21, T25, T60, T62)
- Write one positioning line: what the brand is, who it serves, what makes it different. Pick the 2-5 concepts the brand should own. If you can't write the line, narrow the niche.
- Publish or repair one official facts page and the core service/product pages. State what you do, who it suits, who it doesn't, real conditions, dates and numbers. Use **only facts the owner has verified**. Gaps get filled by other people's specifics, so close them with true ones.
- Real authors (T75): bylines for people with genuine experience; add author accounts in Search Console and use Search profiles where available (Google video: John Mueller, 2026). Structured data helps Google understand entities, but it is not a switch for AI features (T76).
- Make the entity explicit: Organization (and Person for authors) structured data with `sameAs` to official profiles, matching visible text. Claim the knowledge panel and the Business Profile/Merchant Center where relevant (Google: business details). These aid understanding; Google says no special schema is needed for AI features.
- Fill every free third-party profile completely, with identical facts. List contradictions for correction.
- Output: positioning line, facts page diff, profile-correction list. **Ask the owner** to confirm any fact you are not sure is verified.

### Step 5: Prompt set and baseline (T34, T35, T51, T55, T11)
- Build 20-50 prompts from real customer language: calls, emails, reviews, GSC queries, People Also Ask, self-report "What did you type?". Collapse wording variants of one intent into one prompt and spend the budget on repeat runs. Keep only prompts that would change revenue. Mix category ("best X for Y"), comparison/alternatives, problem ("how do I...") and branded prompts.
- Run each prompt **3-5 times per platform, fresh session each run**: Google AI Overview, AI Mode, ChatGPT, Perplexity, Gemini, Copilot, Claude. Treat AIO and AI Mode as separate surfaces (Ahrefs: 13.7% URL overlap).
- Record a **ladder state** for each run: retrieved (if visible), cited with link, mentioned, **recommended** (on the shortlist), or recommended-against. Also record framing (favourable/neutral/hedged/negative), competitors named, cited URLs and accuracy notes. Report as rates with n ("3/5, n=5").
- Noise rule (marketing-skills): 4/5 to 3/5 is noise; 4/5 to 0/5 sustained for a month is signal.
- Optional: see ChatGPT's literal fan-out searches (DevTools > Network > conversation payload > search `queries`, T54). Use them as subtopic hints, never as a page list.
- Output: baseline sheet (prompt, platform, date, n, cited k, mentioned k, recommended k, framing, competitors, cited URLs, accuracy).

### Step 6: Gap analysis and targeting (T7, T8, T10, T12, T13, T39)
- Mention-gap shortlist: prompts naming a competitor but not you, especially best/top/vs/compare/review/alternative/worth.
- Diagnose each miss as **technical** (can't be crawled or parsed: Steps 1-2), **comprehension** (described wrongly or vaguely: Step 4), or **trust** (understood but not selected: Steps 7-8).
- Bucket gaps: visibility, narrative, topic, format, web mentions, demand. Label each fix / build / influence. Rank by demand x credibility x citation odds, quick wins first.
- `node <skills>/master-seo/scripts/seo-auditor.mjs align <id>` lists question-style searches the site doesn't answer yet: a free source of real sub-questions and long conversational queries (Google: AI Mode queries run about three times longer, claims.md).
- Google every target query. If the AI Overview fully answers it, target a mention, not clicks. Target action queries (transactional, "near me", tools, decision queries) for clicks with classic SEO. Free route: autosuggest with modifiers, plus GSC.
- AI Overview gap (owner reel, 2026-11-05): for each target search where an AI Overview shows and you aren't cited, run `seo-auditor.mjs aio-gap <id> <yourUrl> "<search>"` (or the Competitors screen card). It uses the Google result stored by the last AI visibility run: the AI Overview (answer + cited pages), the top-ranked pages for the search (owner, 2026-11-05: open every page showing for the keyword, not only the cited ones) and "People also ask". It lists: statements in the answer your page doesn't cover, People-also-ask questions it doesn't answer, sections the other pages have that yours doesn't (shared ones first), and page-level differences most of them share. Without an AI Overview it still compares against the ranked pages. Treat it as a coverage checklist: add only what is true for the business, in your own words, and check whether an existing page already covers it before adding (link to it instead). If the cited pages are mostly directories (Yellow Pages, Yelp, MapQuest), the fix is the listings, not the page. Google: no special optimisation is needed for AI features; the page must be indexed and eligible for a snippet (claims.md, batch 40).
- Live AI Overview check (owner, 2026-11-05: "open all pages for every keyword"): for the whole target list, not two or three searches, type each search into Google in the owner's browser, expand the AI Overview, open every cited page and the top results in tabs, and read them fully (the `aio-gap --brief` text, read by Claude, not just the word-overlap lists). Sort each search first: (1) **Maps-list answers** (Google lists 3 businesses from Maps, chosen mostly by rating and review count, but name, category and distance also count): no page change moves these; the fix is the Business Profile and genuine reviews; (2) **web-cited answers**: apply the gap method; (3) answers about a different business type (e.g. lawyers): not the site's search. Verify every legal or official fact on the primary source before it goes on a page (a competitor's or an analysis agent's summary can be wrong: on 2026-11-05 a live SS post had the High Court's hire-car ruling backwards). Record the table in seo/reports.
- Output: ranked gap list with action and owner.

### Step 7: Make pages worth citing (T45, T27, T28, T29, T30, T46, T2)
Google's test first (T45, T74): is the page **non-commodity**? Reworded spec sheets, feeds or press releases are not (Google video, 2026). It needs a unique point of view, first-hand experience, original data or expert judgement, beyond what an AI model could restate. Apply Who/How/Why: clear authorship, honest "how it was made" (disclose automation where readers would ask), made to help people.

Then, as reader-first writing that also helps extraction:
- Put the direct answer early on the page and at the start of key sections, then the context. Name entities, numbers, conditions and scope (who it does and doesn't apply to).
- Cover the sub-questions a full answer needs on one strong page or a genuine linked cluster. Google: creating content for every fan-out or query variant to manipulate AI responses violates the **scaled content abuse** policy.
- Use real tables for comparisons and lists for steps. Add high-quality, relevant images and video (Google: AI features can show them; multimodal search). Follow image and video best practices.
- Check it per section, not only per page: the SEO Auditor's experimental notices "Question headings not answered straight away" and "Long wall of text: no list, table or short sections" list the pages (2026-11-04). A run of short labelled sections (a heading over one or two sentences, or numbered step headings) already reads like a list; don't convert it for the sake of markup.
- No padding (Google: no preferred word count). No chunking into tiny pieces and no rewriting "for AI" (Google myth list). There are no fixed passage lengths (A15).
- PDFs follow the same rules and can be cited in AI Overviews and AI Mode; keep them text-based with real titles (T72).
- Refresh the top 5-10 pages on a cycle with real changes. Change the visible date only for substantial changes (Google).
- Keep "read more" deep-link friendliness: content visible without clicking tabs, no forced scroll, no stripping of hash fragments.
- Verify: re-read each section out of context. Optional: score with the GEO rubric (T65) as an internal heuristic only.
- Log: `log <id> <date> content "<what changed and why>" <url>`.

### Step 8: Earn authentic mentions off-site (T15-T24, T52, T53)
- Find what AI cites for your prompts (Step 5 cited URLs, cited-domain reports). Free route: `intitle:best <topic> -<brand>`, `intitle:vs <topic>`, `<topic> alternatives`, `site:reddit.com <topic>`, `site:quora.com <topic>`.
- Tier 1, editorial: pitch the authors of genuine lists, comparisons and reviews, plus relevant publishers. Unlinked mentions count. Disclose any free product, and mark resulting links `rel="sponsored"` or `nofollow`.
- Tier 2, community: answer as the brand, disclosed, only where you truly fit. Never paste LLM-generated answers into forums (Google video, 2024; T78).
- Tier 3, owned: YouTube (hand off to master-seo-youtube), podcast, LinkedIn. LinkedIn or Facebook-page articles: answer the question in the first sentence, keep them short, and link to the full page with UTM tags (owner reel 2026-11-10).
- Open data: when you have a real finding from your own product data (a test with method, files and limits), publish it once as a Zenodo dataset (free, CERN-run, permanent DOI) and cite the DOI from your write-up. Never upload marketing copies; Zenodo is for research outputs, and its records are public and permanent (owner reel 2026-11-10).
- Listings: Business Profile, Bing Places, Apple Business Connect, plus the niche directories customers really use, all with identical facts. Google says Business Profile and Merchant Center data can appear in AI responses.
- Don't build a self-ranked "best X" page with yourself #1 (T52: the AI often mines it and recommends competitors). Name the category leader honestly and show where you differ.
- Sources and formats change overnight (T53: e.g. reported ChatGPT shifts in Aug 2026). Owned "official" pages are the hedge. Don't concentrate on one third-party surface.
- Google: seeking **inauthentic** mentions isn't helpful, and spam policies apply to generative AI responses (15 May 2026).
- **Ask the owner** before any outreach, account creation, sample, sponsorship or paid placement.
- Output: 10 mention targets with status.

### Step 9: Agent readiness (T58, T59; `references/agent-readiness.md`)
- If agents could act on the site (booking, enquiry, checkout, sign-up), run the checklist: real `<button>`/`<a>` elements, labelled inputs, accessible names, stable layout, no overlays blocking actions, forms that work without fragile JS-only flows, and a machine-readable confirmation state. Google points to web.dev's agent-friendly site guidance.
- Check the accessibility tree (Chrome DevTools > Accessibility, or Lighthouse's agentic-browsing audits where available).
- Machine-readable files (llms.txt, llms-full.txt, pricing.md, OKF, Markdown negotiation, WebMCP, UCP): apply the default decisions in the status table. UCP: watch, no need to adopt yet (Google video, 2026). AI-use preferences: watch the IETF aipref work rather than inventing directives (T73). None helps Google Search. Never publish unverified facts or prices in them.

### Step 10: Monitor, correct, log, report (T26, T36, T37, T42, T48, T49, T61)
- Monthly: rerun the prompt set; compare ladder rates and share of voice with 2+ competitors; note new citing domains, closed topic gaps, and framing/accuracy changes. Run a deeper competitor review quarterly.
- Before calling a drop: compare only prompts that ran on both runs. Failed checks (provider errors, "Payment Required", timeouts, guest caps) are NOT MEASURED, never "not visible". With 30-40 prompts a move of 2-3 is within run-to-run variance. For local businesses, misses usually trace to the Business Profile (primary category, review count) and the directory pages AI cites, not to page wording (SS audit, 2026-11-03).
- Search Console: export the Generative AI report (impressions by page). Compare classic Performance by query class (action vs informational).
- Before reading "impressions up, clicks down" as AI click loss: check the Data Anomalies page. Per claude-seo, impressions/position were unreliable 13 May 2025 - 27 Apr 2026 (not stated in the fetched Google docs). Don't trend across that window.
- Accuracy: if an AI states a wrong fact, correct your own page first, ask the third-party source to fix theirs, then send feedback on the answer (Google: the feedback link; knowledge panel feedback after a week).
- Attribution: watch branded-search lift without a matching campaign, plus self-report answers. AI influence mostly arrives as branded/direct visits (claim, T61).
- Log every change: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> <kind> "<summary>" <url...>` (kinds: title, content, links, technical, schema, new-page, redirect, other). Then `changes <id>` and `trends <id>` at the next review show the effect.
- Report: ladder rates and share of voice, GSC gen-AI impressions, AI sessions and conversions, accuracy issues, NOT MEASURED list, next 3-5 actions (fix/build/influence).

**Ask the owner** (never decide alone): spending (paid tools, ads, sponsorships), outreach and new accounts, any business fact or claim, opting out of AI features or blocking bots, deleting or merging pages, logins and Search Console/GA4 settings changes, publishing comparisons that name competitors.

## 3. By site type

**Local service business**
- Money queries are often action queries ("<service> near me", urgent needs), where the Business Profile and classic local SEO win. Keep Business Profile categories, hours and services current: Google lists it as an AI input.
- Cover practical sub-questions (cost basis, timing, who pays, documents, next steps) with real conditions on service pages. Use one page per real service, not per suburb or prompt (A9).
- Make enquiry and booking forms agent-friendly (Step 9). Don't publish prices in machine files unless verified.
- Earn mentions from genuine local lists, community groups and directories customers use, and from honest reviews requested without incentives. Use video only with genuine footage.

**SaaS / software**
- Win comparison, "alternatives" and "best X for Y" mentions on third-party roundups and review sites. Publish honest comparisons that name the leader fairly (T52).
- Free tools keep earning clicks. Name genuinely proprietary methods after the brand (T30).
- Developer docs are the one place Markdown copies and llms.txt make sense (Google video, 2026). Generate HTML and Markdown from one source.
- Site built with AI coding tools? Check the four basics: valuable content, absolute self-referencing canonicals, rendered output verified, Search Console added; put SEO requirements in the build prompt and automate checks (T69).
- Measure AI referrals by sign-up rate. Consider pricing.md only with verified, current prices.

**Content / publisher**
- Informational queries lose the most clicks to AI Overviews. Shift toward non-commodity work: first-hand testing, original data, analysis, video.
- Use the GSC Generative AI report (Search and Discover) and Preferred Sources (T64: now in AI Overviews/AI Mode; custom button Aug 2026).
- Decide training-bot and licensing policy (RSL, T68) with the owner. Build a returning audience (email, community).

**E-commerce**
- Keep Merchant Center feeds complete and accurate: Google names them as AI-response inputs. Product structured data must match the page. Check Merchant Center's AI performance reports next to the GSC Generative AI report (T77).
- Rewritten manufacturer descriptions are commodity content; add first-hand testing, real photos and usage notes (T74).
- Label AI-generated product images and text per Merchant Center rules: IPTC `DigitalSourceType` = `TrainedAlgorithmicMedia` (T67).
- "Best X" AI Overviews name few products, and product names link to new searches. Track branded/product search volume and get onto genuine reviews (disclosed samples).
- Watch agentic checkout (UCP) as an opportunity, not a defect.

**Affiliate**
- Compete on first-hand testing and original data. Thin roundups are commodity content by Google's definition.
- Expect fewer clicks where the AI names the products. Track AIO mentions and sources as well as rankings.
- Disclose affiliate relationships and qualify links (`rel="sponsored"`).

## 4. Checklists

**Eligibility and access (setup, then quarterly)**
- [ ] Money pages indexed, snippet-eligible, canonical as declared (URL Inspection)
- [ ] No unintended `nosnippet` / `max-snippet:0` / `noindex`; `data-nosnippet` only where deliberate
- [ ] Search Console: site included in Search generative AI features
- [ ] robots.txt decision recorded per AI token; WAF returns 200 to retrieval bots
- [ ] Key content, prices/conditions and contacts present in raw HTML
- [ ] Indexed in Bing (Copilot) and checked in Brave; IndexNow on publish
- [ ] AI-referrer 404s redirected

**Measurement**
- [ ] GSC Generative AI report baseline exported; multimodal filter checked
- [ ] GA4 AI channel (native + custom regex) above Referral; AI conversion rate reported separately
- [ ] "How did you hear about us?" with AI options, plus "What did you type?"
- [ ] Prompt set 20-50, 3-5 fresh runs per platform, ladder states and n recorded
- [ ] Share of voice vs 2+ competitors; NOT MEASURED listed

**Page (per money page)**
- [ ] Non-commodity: first-hand experience, original data or expert view present
- [ ] Clear authorship; "how made" disclosed where readers would ask
- [ ] Direct answer early; sections readable out of context; scope and conditions stated
- [ ] Sub-questions covered on this page or a real cluster page (no per-variant pages)
- [ ] Relevant images/video with alt text; structured data matches visible text
- [ ] Facts identical to the facts page, Business Profile/Merchant Center and listings
- [ ] Real update since last review; date changed only for substantial changes

**Off-site (monthly)**
- [ ] 10 genuine mention targets; outreach approved by the owner and logged
- [ ] Disclosed community participation only where relevant
- [ ] Listings consistent; wrong third-party descriptions flagged
- [ ] No self-ranked "best X" pages; no paid or planted mentions

**Agent readiness (setup, then on redesigns)**
- [ ] Key actions use real buttons/links with accessible names; inputs labelled
- [ ] Forms complete without fragile JS-only steps; confirmation state machine-readable
- [ ] Machine-readable files: decision recorded per the status table

## 5. Avoid / outdated (dated)

- **llms.txt, AI text files, Markdown copies or "special" markup to rank in Google.** Google Search ignores them: AI optimization guide (May 2026), llms.txt note added 15 Jun 2026, and Mueller on Search Off the Record, 15 Jun 2026. Harmless for other systems. Only developer docs justify Markdown copies. (A1, A17)
- **FAQPage markup for rich results or "for AI".** FAQ rich results stopped showing on 7 May 2026, and the docs were removed 15 Jun 2026. HowTo rich results have been gone since Sept 2023. Genuine FAQs answering real questions are fine as content. (A2, A16)
- **"Chunking", fixed answer lengths (40-60, 134-167 words), "answer blocks", rewriting for AI.** These are on Google's myth list (May 2026). (A2, A15)
- **Pages for every fan-out query, prompt variant or suburb.** Google names this scaled content abuse in the AI optimization guide. (A9)
- **Inauthentic, paid or planted mentions, reviews or sources; Reddit/forum spam; undisclosed samples.** Spam policies explicitly cover generative AI responses (15 May 2026). (A8)
- **Treating any tool's "AI visibility score" as Google data.** Google's third-party SEO guidance (5 Jun 2026): no tool has access to Google's internal systems. (A22)
- **Blocking Google-Extended to "protect" Search, or using it to leave AI Overviews.** It doesn't affect Search. Use the snippet controls instead. (A14)
- **Reading GSC impression/position trends across 13 May 2025 - 27 Apr 2026** without checking Data Anomalies (claude-seo). (A21)
- **SGE / Bard-era advice.** SGE became AI Overviews (May 2024) and Bard became Gemini (Feb 2024). (A23)
- **Padding for length; date-only refreshes.** Google has no preferred word count and warns against faking freshness. (A4, A6)
- **Fan-out queries used as a keyword list.** They are synthetic and mostly zero-volume. (A7)
- **Backlinks alone for AI visibility; old CTR curves (#1 ~30%); full value for featured snippets.** (A10-A12)
- **Chatbot-invented search volumes or difficulty; single-run "we rank in ChatGPT" claims.** (A3, A13)
- **Stat-stuffing (the Princeton GEO table) and unsourced vendor stats** ("2.8x citations for one H1", "1,500-2,500 words optimal"). (A18, A19)
- **Invented robots.txt AI directives** (`no-ai-training:`, `Disallow-AI`): parsers discard them; use per-token groups (Google video, 2026). (A24)
- **Buying AEO/GEO services or tools on proprietary scores:** "domain scores", "average of the top results" formulas and AI-visibility scores are not Google signals; ask where Google says it (Google videos, 2026; third-party tools guidance, 5 Jun 2026). (A25)
- **"Reddit recommendations" pages on your own site** (URL/title/H1 say "Reddit" so ChatGPT's `<query> reddit` fan-outs pick the page up and repeat it as "Reddit users recommend"). The trend is real: ChatGPT fan-outs containing "reddit" rose from ~0.15% to ~3.68% between January and May 2026 (Peec AI fan-out data, via secondary coverage). The tactic misattributes your own claims to real users, which is the inauthentic-mention pattern above and "displaying false information" under Google's spam policies. A business recommending itself under Reddit's name is a fabricated review. Honest version: earn real mentions in the forums people use (disclosed, as yourself, helping), and publish pages that answer the questions people actually ask there, with their sources (owner reel 2026-11-05, SS REQ-100). (A8)
- **Creating or editing your own Wikipedia article.** It breaks Wikipedia's conflict-of-interest rules; suggest corrections on the talk page, with disclosure. (A20)

## 6. Automation and hand-offs

SEO Auditor bridge (`node <skills>/master-seo/scripts/seo-auditor.mjs`; read-only except `audit`, `gsc` and `log`; never starts paid runs):
- `report <id>`: Step 0 triage. `issues <id>`: Steps 1-2 crawl and indexability problems.
- `gsc <id>`: refresh Search Console. `decay <id>`: Step 7 refresh list and "pages Google shows for nothing". `align <id>`: Step 6 query-page fit. `serp <id>`: SERP features. `trends <id>`, `lost <id>`: Step 10.
- `links <id>`: internal links to pages bots never hit. `log ...` / `changes <id>`: Step 10 change log.
- `align <id>`: question searches the site doesn't answer (Step 6 sub-questions). The bridge has no AI-prompt tracking or crawler-matrix command. Do those by hand (Steps 2, 5) and note them as candidate auditor features.

Optional helpers (never required):
- claude-seo: `seo-geo` for a page GEO readiness pass (treat its score as a heuristic and drop its passage-length rule); `seo-technical` for the crawler/robots audit; `seo-schema` for Organization/Person markup; `seo-google` for GSC/GA4/CrUX pulls; `seo-drift` to catch regressions after deploys; `seo-dataforseo` for paid LLM-mention data (owner approval).
- marketing-skills: `ai-seo` (current per-platform snapshots: format volatility, LinkedIn, platform factors); `customer-research` (real prompt wording); `competitor-profiling` (dossiers for the mention gap); `copywriting`/`copy-editing` (page rewrites); `public-relations` (pitches, podcasts); `analytics`/`attribution` (tracking plans); `cro` (AI-referred visitors who don't convert).
- Sibling skills: `master-seo-technical` (robots, rendering, CWV), `master-seo-content` (briefs, E-E-A-T), `master-seo-local` (Business Profile), `master-seo-youtube` (video text layers), `master-seo-links` (digital PR), `master-seo-measurement` (dashboards).

## 7. Honesty rules

- Never fabricate AI-visibility results, rankings, reviews, testimonials, credentials, prices, backlinks or outcomes. Unchecked platforms are NOT MEASURED.
- Report AI visibility as rates with n and run dates, never as a "rank". Label every vendor or video figure as a claim, with its source (`references/claims.md`). Most are correlations.
- Composite scores (the auditor's, claude-seo's GEO score, any tracker's) are heuristics, not Google data (Google, 5 Jun 2026).
- Put only owner-verified facts on facts pages, profiles and machine-readable files.
- Disclose relationships behind any mention. Never ask for incentivised or selective reviews.
- Presenters' own tools are promotional (Ahrefs Brand Radar/Site Explorer; Backlinko/Exploding Topics). Always give a free route.

## 8. References

- `references/techniques.md`: techniques T1-T68 with steps, best-for, currency and sources; `references/techniques-2.md`: T69-T79 (second pass, Google video notes batches 8-33).
- `references/avoid.md`: Avoid / outdated items A1-A25, with reasons, dates and what to do instead.
- `references/claims.md`: attributed figures, including conflicting figures side by side.
- `references/google.md`: what Google's documentation and videos say on AI search, with URLs and last-updated dates.
- `references/ai-crawlers.md`: AI crawler and user-agent table with a default decision for each, plus test commands.
- `references/agent-readiness.md`: agent-friendly page checklist and the machine-readable files status table.
- `references/changelog.md`: what this upgrade added, corrected and moved to Avoid.
