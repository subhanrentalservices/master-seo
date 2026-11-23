---
name: master-seo-strategy
description: "Run an SEO and content strategy end to end: decide if SEO fits, position, set realistic timelines, build a phased roadmap, plan content and channels, promote, grow owned audiences, respond to Google core and spam updates, and run the team, checked against Google's current docs. Use for \"SEO strategy\", \"SEO plan\", \"SEO roadmap\", \"is SEO worth it\", \"pick a niche\", \"how long to rank\", \"content plan\", \"promote my content\", \"traffic dropped after an update\", \"diversify traffic\", \"hire SEO writers\" or \"where should we focus\"."
---

# Master SEO strategy

## 1. What this skill is

An operating procedure Claude runs as the SEO strategist: gather evidence, decide, change, verify, log, measure. Sources, in order of authority:
1. **Google's documentation** (helpful content, ranking systems, core and spam updates, spam policies, AI optimisation guide, Search Status Dashboard), fetched 2026-10-26. Summary with URLs and dates: `references/google.md`. **Google wins every conflict.** Where Google is silent, take the more conservative, evidence-backed position and say so.
2. **Google Search Central videos** (Search Relations team; notes in the project's learning folder): batches 01-07 in T82 and T100-T102, batches 08-32 in T105-T114 and H31-H33 (credited inline as "Google video: speaker, year").
3. **Brian Dean (Backlinko) and Ahrefs videos** (545 videos): `references/techniques.md` entries 1-75 and H1-H18.
4. **claude-seo** (MIT, agricidaniel) and **marketing-skills** (MIT, Corey Haines): planning frameworks folded into techniques 76-104 and H19-H30.

T-numbers below point to `references/techniques.md`; H-numbers to its Avoid section. Figures are in `references/claims.md` and are claims, not forecasts. What changed in the 2026-10-26 audit and the 2026-10-27 second pass: `references/changelog.md`.

## 2. Operating procedure

Run the steps in order. Each ends with a written output; keep them together as the strategy document (or update the existing one). Steps marked **[owner]** stop for approval (Section 7).

Shorthand: `A` = `node <skills>/master-seo/scripts/seo-auditor.mjs` (needs the SEO Auditor running; `A projects` lists ids).

### Step 0: Collect evidence before opinions (T79, T81, T101)
- Auditor running: `A projects`, then `A gsc <id>` (refresh Search Console), `A report <id>` (health, top issues, quick wins, decay, query gaps, lost pages, weak links, trend drops), `A trends <id>`, `A changes <id>` (what was changed and when).
- Auditor not running (free fallbacks):
  - Search Console Performance: last 16 months; Compare (previous period and year over year); Branded vs Non-branded filter; tabs for queries, pages, countries, devices, search appearance; Search type Web/Image/Video/News. Generative AI performance report for AI Overviews/AI Mode impressions.
  - Search Console Page indexing, Crawl stats, Manual actions, Security issues; URL Inspection on key pages.
  - GA4 (or the site's analytics): leads, calls, sales, sign-ups by landing page and channel.
  - Google Trends (topics, 5 years, Rising vs Top, competitor and region compare); Google Keyword Planner ranges; autocomplete and People also ask; `site:` only as a rough check, never an index count.
  - Bing Webmaster Tools for a second index view; PageSpeed Insights for CWV field data.
  - Search Status Dashboard (subscribe to its RSS) for incidents and ranking updates in the period (T107).
- Write down your assumptions next to the evidence (homepage may not represent the site; low traffic isn't low value; old advice may be stale) (T81).
- **Output:** evidence sheet: organic share of leads/sales, top 20 pages and queries, branded vs non-branded split, indexed vs intended pages, known issues, assumptions.

### Step 1: Site type, fit and delivery model (T1, T85, T93, T19)
- Detect the type from the homepage: local, SaaS, e-commerce, publisher, agency, affiliate (T85). Ambiguous: present the top two with evidence and ask.
- Two-question test with data (T1): do buyers search for what is sold in the target country/area? If not, do they search for the problems it solves? Both "no" = SEO is a secondary channel; say so.
- Score marketing areas 0-5 (T93). If conversion is the weak point, fix conversion before buying more traffic (hand to marketing-skills `cro`).
- KPI = leads, customers, sales or sign-ups from organic, never traffic, post count or DA/DR (H19).
- Delivery model: agency, in-house/freelance, DIY; the owner should learn enough to judge the work. Appearing in Google costs nothing; distrust anyone selling guaranteed rankings or "internal Google data" (T69, T99). Ad spend and Google products don't lift organic results (H33).
- Hiring help: Google's checklist (T112): they ask about the business first; paid, prioritised audit with cost and impact before changes; top five issues with specs, not a 500-line export; read-only access; reject "#1" guarantees and one-size "X links/Y posts" packages. Hiring is **[owner]**.
- **Output:** site type, go/no-go, KPI with baseline, delivery model.

### Step 2: Position and choose the battlefield (T2, T3, T8-T10, T90, T94)
- Write or update the positioning context document (T90): one-liner and category, audience and jobs, pains, competitors (direct, alternative approach, "do nothing"), differentiators, objections, anti-personas, switching forces, customers' exact words, proof points. Verified business facts override it. Hand the full build to marketing-skills `product-marketing`.
- Run customer research (T94): reviews, calls, tickets, forums, 5-10 interviews; "How did you find us? Why us?".
- Fix a weak offer first; content can't rescue it (T8).
- New site or new section: score sub-topics on competition, commercial value and breadth, **only inside areas where the business has real expertise or first-hand experience** (T3, H24: Google lists entering a niche for traffic without expertise as a warning sign).
  - Winnability: low-competition queries where small sites rank with real traffic (keyword tool, or search the head terms and look for forums and thin pages in the top 10).
- List experience assets only this business has: data, photos, tests, case results, stories (T10). Google calls this non-commodity content.
- **Output:** context document (versioned), first sub-topic/cluster to own, experience-asset list.

### Step 3: Synthesise and prioritise (T12, T81, T82, T102)
- Locate the failing stage first (T105): discovery → crawl → render → index → serve. Indexed but not shown = other pages answer better (a quality and intent job, not a resubmission job); few pages indexed on a weak site = raise overall quality, don't add pages.
- For each finding: first principles (indexed? page type matches intent? what do Google's docs say?), connect related findings into one root cause, then a dependency graph: what unblocks most goes first, what runs in parallel.
- Default order: eligibility (crawl, index, render) → intent-matched people-first content with depth in the chosen topics → earned links and mentions → page experience (CWV are used in ranking; HTTPS, ad restraint, no intrusive interstitials help users but aren't direct boosts) (T12).
- Rate each item impact × effort; ship the high-impact/low-effort ones first; give developers the problem and its scale, not a prescribed fix (T82); send options with cost and time in one email (T112).
- Drop myths before ranking anything: meta keywords, H1 count, URL length or extensions, TLD, CMS choice, word count, keyword density, Lighthouse score, "200 factors", averages of the top results (H31, H32). Report them as information, never as issues; label third-party scores "not a Google metric" (T99).
- Validate each recommendation: does it hurt UX or brand voice? can this team actually do it? how would we know it failed? If it contradicts what ranks for the same intent, the SERP wins unless you can explain the exception.
- Weak sections (thin UGC, auto-translated pages) drag crawl and quality signals: improve, isolate or remove them (T102). Deleting pages is **[owner]**.
- **Output:** ranked action list with dependency, owner, effort, falsifiable success test.

### Step 4: Roadmap and timeline (T14, T15, T83)
- Phase it (T83): foundation (weeks 1-4), expansion (5-12), scale (13-24), authority (months 7-12). Give each phase success criteria.
- KPI table: baseline, 3-, 6- and 12-month targets for the business KPI; supporting indicators (non-branded clicks, impressions, top-10 queries, indexed vs intended pages, CWV pass, AI-feature impressions).
- Timeline in Google's words: some changes show in days, others take months; judge after a few weeks; site-wide quality reassessment can take months (google.md). Ahrefs reports few new pages reach the top 10 within a year: quote as a claim (claims.md). Never promise rankings or dates. There's no sandbox: a new site's early positions swing while Google learns where it belongs (T14).
- New or weak site: low-competition topics in its wheelhouse, 1-3 link strategies pointed at those pages and the homepage (T14); small sites follow evergreen content → the four basics (keywords, intent, links, structure) → repurposing (T15).
- **Output:** phased roadmap, KPI table, first 10-20 target topics.

### Step 5: Content portfolio (T16-T20, T24, T25, T35, T76, T77, T84, T91)
- Gate every idea with Google's people-first self-assessment (T76) and the effort/originality/skill/accuracy rubric (T77). Any warning sign (made for search visits, off-topic, trend-chasing, word-count writing, summarising others) = drop or rethink.
- Map the buyer journey (problem → comparisons/"best" → how-to → reviews/confirmation) and assign pieces to stages (T24).
- Score with CART (T25) and the weighted idea score (T91: customer impact 40, fit 30, search potential 20, resources 10). Mix searchable and shareable work; searchable first.
- Timing: seasonal and news hooks only when they serve the existing audience (H25); publish before the seasonal peak seen in Trends (T100).
- Established site: audit before writing. Split effort between new pieces and substantive refreshes. Refresh = real change; update the visible date only then (T20, H23). Small position drop on a performing page = leave it alone.
- Before adding a page, check cannibalisation in Search Console (Queries tab for the topic, then Pages: two of your URLs for the same query). Merge rather than duplicate. `A align <id>` lists top searches missing from a page's title/H1 and question searches no heading answers: improve the existing page first.
- Templated or location sets: run the scale guardrails (T84) and the programmatic-seo-gate skill. Real locations only; city pages that funnel to one page are doorways. Any set over 30 pages is **[owner]**.
- AI-assisted drafts: human research, fact-check everything incl. titles, descriptions, structured data and alt text; disclose how automation helped where readers would ask; real bylines only (T73).
- Free tool: only with genuine utility, explanatory text on the page, no link-required embeds (T35).
- No publishing quota as the goal (T18, H21).
- **Output:** prioritised plan (new + refresh + merge/prune candidates), each with intent, journey stage, conversion, evidence asset, owner.

### Step 6: Channels (T23, T26-T30, T86, T87, T97)
- Map where the audience searches and the job each platform does (curiosity, validation, comparison, confirmation): Google (web, images, video, Discover, local pack), AI features, YouTube, marketplaces, Reddit/forums, social (T26).
- AI features (T87): no special files, markup or chunking. Invest in first-hand content, accurate Business Profile and Merchant Center data, images and video. Track the Search Console Generative AI report plus conversions. No page per fan-out query (H26), no bought mentions (H27).
- Pick 2-3 channels where the audience already looks; master one before adding the next (T24). Repurpose by rewriting per platform (T27).
- PR only with a real story, a spokesperson and a destination page (T97). Outreach is **[owner]**.
- Paid search alongside SEO for commercial terms you can't rank for yet, to get revenue and conversion data (T28, T29). Any spend is **[owner]**; hand campaign build to marketing-skills `ads`.
- **Output:** channel list with each job, first channel to master, paid test plan with cap and stop rule.

### Step 7: Promote each important piece (T36-T45, T92, T104)
- Goal of promotion: links, mentions and rankings, not launch-day traffic (T38).
- Design distribution in before writing: standalone subheads, stats, quotes (T92). Route borrowed and rented audiences back to owned ones (site, email).
- Inside-out order (T37): own email and social → communities you belong to (rules read, affiliation disclosed) → notify everyone cited → outreach to linkers of similar pages → repurposed clips and posts (canonical or link back on full reposts) → podcast guesting and genuine expert quotes → small paid test.
- Link rule (T104): any link tied to money, product, a deal, a referral fee, a partner swap or a required embed carries rel="sponsored" or "nofollow". Swap audiences, not links (T49).
- Keep promoting until the page ranks; re-promote after a substantive update (T38).
- **Output:** promotion checklist per piece with owner and date.

### Step 8: Capture and own the audience (T49-T57)
- Homepage = one primary action above the fold (call/enquiry, trial, purchase, sign-up) (T56). Improve the top 5 landing pages by organic traffic first (T55).
- Pop-ups restrained and dismissible on mobile (Google page-experience question on intrusive interstitials) (T52).
- Owned list where it fits: named newsletter, fixed day, template, welcome email that confirms and asks for a reply, sign-up page in the nav; measure opens and replies, prune inactive subscribers after 3 months (T53, T54). Consent law applies. Hand email builds to marketing-skills `emails`.
- Partnerships easiest first: lead-magnet swaps → joint webinars → co-created content/tools → referral partners (T49, T50). Agreements and data sharing are **[owner]**.
- **Output:** conversion and capture plan, partner shortlist.

### Step 9: De-risk (T59-T64, T80, T95, T103, Section 5)
- Dependency: share of leads/revenue from Google organic. High (around 70%) = plan alternatives: email, direct and brand, referrals, phone, repeat customers, video, marketplaces (T59). Spread traffic across many pages.
- Spam-policy check of the plan and the live site (google.md): no doorways, scaled content, link spam, expired-domain reuse, hosted third-party sections that exploit the site's signals (T103), back-button hijacking from scripts or ad tags (H28), hidden text, keyword-stuffed location lists, near-duplicate sister domains or region sites (one site per genuinely different audience, T110).
- Update calendar (T80): keep Google's confirmed updates as annotations; remember smaller unannounced core updates.
- **Traffic drop procedure** (T60, T79, T107):
  0. Search Status Dashboard: an incident or ranking update in the window? Has it reached your language and country yet? Split lost queries into never-matched (a correct loss) and relevant (`A report <id>`, `A trends <id>`).
  1. Rule out tracking: Search Console Data anomalies page, analytics changes, `A changes <id>` for recent deploys.
  2. Rule out technical, security and manual actions: Page indexing, Crawl stats, Security issues, Manual actions; URL Inspection on samples. A manual action or security notice follows T108: fix every affected page, then one documented reconsideration request (**[owner]** approves the text). Mixed or adult content: check SafeSearch filtering (T107).
  3. Rule out demand: Trends for the top lost queries; year-over-year compare.
  4. Update-related: confirm the rollout finished on the Search Status Dashboard; wait a full week; compare the week after with the week before it started; split by search type.
  5. Small drop (e.g. position 2 → 4): no drastic action. Large drop (e.g. 4 → 29) across many terms: whole-site self-assessment with Google's questions, ideally by unaffiliated reviewers; compare your losers with the winners for intent fit and first-hand proof.
  6. Fix meaningfully (intent, evidence, UX); no "quick fix" removals; deletion is a last resort and **[owner]**. Expect weeks to months. Link-spam losses don't come back by cleanup.
- Reputation risk: severity tiers, first-hour checklist, owner as spokesperson (T95). Scraped copies and personal-data cases: Google's legal-removals process (T109); notices are **[owner]**.
- Tell the owner every update has losers and rankings move even when the site doesn't (T106); a drop isn't proof of targeting.
- Read Google statements and leaks critically; test, never manipulate clicks (T61, H9).
- **Output:** dependency figure, risk register (algorithmic, spam-policy, reputational, channel), drop playbook.

### Step 10: Operating system (T65-T74, T96, T99)
- Content assembly line: Kanban (brief → draft → edit → fact-check → review → publish), SOPs written after doing the task, 15-45 minute briefs, sized to editing capacity, not a quota (T67).
- Writers: auto-scored application, paid test on the same brief, paid beta pieces (T68). Contractors sign IP assignment (T6).
- Vendors and tools: re-check their data; plant known issues to test auditors; reject guaranteed rankings and link gigs; interpret tool reports against business goals (T69, T99). Every composite score is a heuristic.
- AI rules (T73): humans own research, strategy, facts and approval; AI drafts and spars; no AI bylines or invented experts.
- Change management (T111): one change at a time; URL-structure changes are site moves scheduled for a quiet period; keep theme, CMS and domain long term; don't remove working tech "to measure it"; hypothesis-driven debugging.
- Inside the business (T113): report in revenue and leads, short summary with drill-down, SEO champions, developers involved before fixes are proposed.
- Keeping up (T114): Search Central docs updates page, blog, Status Dashboard RSS, Help Community; videos and podcasts are background, the docs decide.
- Automation guardrails (T96): autonomous = read, analyse, score, draft, stage; gated = spend, send, publish, delete, change live settings; always escalate crisis mentions, legal or financial topics, mass contact, spend anomalies; keep a kill switch.
- **Output:** workflow board, SOP list, roles, AI and automation rules, change policy, monitoring sources.

### Step 11: Measure, log, iterate (T19, T57, T88, T101)
- Log every change the day it ships: `A log <id> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]` (kind: title, content, links, technical, schema, new-page, redirect, other). Without the auditor: a Search Console custom annotation plus a dated line in the strategy document.
- Verify after shipping: URL Inspection (live test), Rich Results Test for structured data changes, PageSpeed Insights for template changes.
- Measure after a few weeks (Google's guidance): compare before/after for the changed pages (`A changes <id>` shows each logged change's impact; `A trends <id>`, `A decay <id>`; or Search Console Compare filtered to the page).
- Monthly: business KPI, non-branded clicks, AI-feature impressions, at least one improvement test.
- Quarterly: refresh/merge/prune list, channel review (drop what brings no customers), dependency figure, update calendar, context document version.
- **Output:** monthly KPI line, change log, quarterly review note.

## 3. By site type

**Local service business**
- The two-question test is usually yes for service + area terms. Position with customers' words and the area actually served.
- Homepage action = call or enquiry above the fold. Evergreen answers to customer questions beat one-off social posts.
- Business Profile accuracy feeds both local results and AI answers (hand to master-seo-local). Reviews: ask every customer, never incentivise (H12).
- Location pages only for real branches; no suburb-swap or keyword-listed city pages (doorway and keyword-stuffing policies).
- Paid search on high-intent terms while organic builds. Communities and local groups under the real business name.
- Referral partners that meet the customer first; disclose fees; qualify any paid links (T50, T104).
- Email optional (reminders, seasonal tips) only if the cadence is sustainable.

**SaaS / software**
- Two-question test on product terms, then on problems solved. Product-led how-tos where the product is the star (CART relevance).
- Free tools tied to the product with explanatory page text (T35). Templated sets (integrations, templates, glossary) only with distinct data per page (T84; master-seo-saas).
- Promote by funnel stage; joint webinars and partner swaps; newsletter as weekly retargeting.
- KPI: trials, demos, sign-ups from organic, split branded vs non-branded.

**Global content site / blog**
- Narrow first inside a topic you know; broaden later. Fewer, better posts; refresh substantively.
- Effort weighted toward promotion (Brian Dean's ~20/80 is his claim) and owned list from day one.
- Monetise in stages: affiliate → display ads → own products → sponsorships; keep ads out of the way of main content (T58).
- Diversify hardest: publishers took the largest update losses (claims).

**Publisher / news**
- Bylines with real author pages, editorial and corrections policies, dates that reflect real updates.
- Discover rewards original, in-depth, timely content with topic-by-topic expertise and penalises clickbait (Feb 2026 Discover update). Preferred sources button where relevant.
- Hosted third-party sections (coupons, sponsored, partner) only when integrated and editorially owned; otherwise noindex (T103).
- KPIs: subscribers, newsletter sign-ups, revenue per visitor, alongside clicks.

**E-commerce**
- Search beyond Google (marketplaces, YouTube); Merchant Center data accurate (also feeds AI answers).
- Paid "ABC" (T29); send ads to helpful content that bridges to products; SEO and SEM together on commercial terms.
- Product and category pages need original information; AI product data and images labelled per Merchant Center policy (T73).
- Restrained capture (pop-ups, lead magnets); creator sponsorships disclosed and links qualified (T32).

**Affiliate**
- Only niches where you have expertise or will test first-hand (H24). Show how you tested (Google's "How").
- Original reviews, testing, comparisons and price information; no copied merchant text (thin affiliation). The reviews system can evaluate a whole review-heavy site.
- Affiliate links qualified; diversify revenue; treat pre-2023 income examples as method only (H18).
- Buying sites: verify traffic and revenue yourself; reuse an old domain only for a genuine continuation (T75, H10). Purchases are **[owner]**.

**Agency / consultancy**
- Services and industries pages, case studies with real results and client consent, team pages with real people.
- Public knowledge-sharing as the lead channel (T47); referral partners with complementary agencies (T50).
- Never place client links in paid or exchanged content without qualification.

## 4. Checklists

**Strategy kickoff**
- [ ] Evidence sheet done (Step 0); assumptions written down
- [ ] Site type detected; demand checked for the offer and the problems it solves
- [ ] KPI = leads/customers/sales from organic, with baseline; DA/DR not used as a goal
- [ ] Positioning context document written or updated; customer words captured
- [ ] Chosen topics are ones the business has real expertise or experience in
- [ ] Ranked action list with dependencies and falsifiable tests
- [ ] Phased roadmap and KPI table agreed; no ranking promises
- [ ] Organic dependency figure recorded

**Content plan**
- [ ] Every item passed Google's self-assessment (no warning signs)
- [ ] Mapped to a journey stage, a conversion and an evidence asset
- [ ] Refreshes are substantive; dates change only with them
- [ ] Cannibalisation checked; merge before adding
- [ ] Templated/location sets passed the scale gate and owner approval
- [ ] AI-assisted content fact-checked incl. metadata; real bylines

**Per-piece promotion**
- [ ] Email and own social; later reshare on a new angle
- [ ] Everyone cited notified; outreach list built
- [ ] Community answers within rules, affiliation disclosed
- [ ] Repurposed versions rewritten per platform; canonical/link back on full reposts
- [ ] Paid test with cap and stop rule (owner-approved)
- [ ] All sponsored/partner/creator links qualified

**Risk and process**
- [ ] Spam-policy sweep: doorways, scaled pages, link spam, third-party sections, back-button scripts, hidden text
- [ ] Google update dates annotated; Status Dashboard RSS subscribed; drop procedure written
- [ ] Manual actions and Security issues checked; no near-duplicate sister or region sites
- [ ] One change at a time; URL changes scheduled as site moves
- [ ] Reputation plan: tiers, first-hour checklist, spokesperson
- [ ] SOPs, briefs, Kanban; human approval before publish
- [ ] Automation tiers, escalation list and kill switch documented
- [ ] Change log current; monthly test logged; quarterly review booked


### Competitor page gap without a paid tool (2026-10-31)
- Read the competitor's public XML sitemap (robots.txt Sitemap: lines or /sitemap.xml), group its pages by folder, and list the topics none of your pages or H2/H3 sections cover. Set aside templated sections (one template with a suburb, brand or insurer swapped in): copying them creates doorway pages. Write your own page or section only for things you genuinely offer; never copy text. SEO Auditor: Competitors → "Pages a competitor has that you don't". Paid tools (Ahrefs Content Gap) add the keyword side.
- **Judge SEO work by outcomes:** in the AI-search era an agency (or this skill) needs technical hygiene, site structure and AI optimisation together, and should report growth in leads and revenue month by month, not article-level opinions.

## 5. Avoid / outdated

| Avoid | Why (date) | Do instead |
|---|---|---|
| PBNs, bought links, parasite pages on strong sites (H8) | Link spam; site reputation policy (Mar 2024, enforced 5 May 2024, clarified 19 Nov 2024, EEA change 30 Aug 2026) | Earned links and mentions (T37, T97) |
| Product or payment for a followed link; unqualified sponsor/partner links (H27) | Link spam policy | rel="sponsored"/"nofollow" (T104) |
| Scaled guest posting, link exchanges for SEO (H14, T49) | Link spam | Genuine guest pieces and podcasts for audience |
| Mass AI or templated pages, page per query/fan-out variation (H17, H26) | Scaled content abuse (Mar 2024; AI responses covered 15 May 2026) | Fewer, experience-led pages; scale gate (T84) |
| City/suburb pages funnelling to one page | Doorway abuse | Real branch pages only |
| Entering a niche for traffic without expertise (H24) | Google warning sign (creating-helpful-content, 2026-10-05) | Sub-topics inside real expertise |
| Trend-chasing for an audience you don't have (H25) | Google warning sign | Trends relevant to your audience |
| Date-bumping, mass add/remove to "look fresh" (H23) | Google warning sign; "No, it won't" | Substantive refreshes |
| Word-count targets; publishing quotas (H20, H21) | Google has no preferred length; quotas are a warning sign | Complete answers; plan-driven cadence |
| DA/DR as a KPI (H19) | Third-party scores don't match Google signals (Mar 2024) | Business outcomes, non-branded clicks |
| E-E-A-T, CTR, dwell or "page experience score" as the lever (H15, H30) | E-E-A-T not a ranking factor; no single page experience signal | Whole-site user value |
| Moving content to a subdomain to dodge a classifier (H16) | Policy circumvention; doesn't resolve manual actions (Nov 2024) | Fix the content |
| Repurposing expired domains (H10) | Expired domain abuse (Mar 2024) | Build on your own domain; continue bought sites genuinely |
| Inflating clicks, bots, rank-scraping Google without permission (H9) | Machine-generated traffic policy | Satisfy the click; Search Console for positions |
| Back-button hijacking incl. ad scripts (H28) | Malicious practices; enforced 15 Jun 2026 | Audit third-party scripts |
| llms.txt, AI text files, chunking, AI-only rewrites as Google levers (H22) | Google ignores them (AI optimization guide, 2026-07-10) | Crawlable, people-first pages |
| Buying "mentions" for AI answers (H27) | Inauthentic mentions don't help; spam systems apply | Real PR and reviews |
| FAQ/HowTo rich results as a CTR plan (H29) | HowTo gone 13 Sep 2023; FAQ not shown from 7 May 2026 | Useful on-page FAQs for readers |
| Giveaways tied to reviews or shares (H12) | Incentivised reviews prohibited (Maps policy) | Ask every customer; no incentives |
| Manufactured scarcity (H11) | Deceptive; consumer law | Real limits and deadlines (T98) |
| Quora, click-to-tweet, Pinterest group boards, HARO, Google+, SlideShare (H2, H3, H5, H7) | Closed or low value (HARO closed 2024) | Forums that rank now; journalist-request platforms used honestly |
| Full reposts without canonical (H6) | Duplicates can outrank the original | Excerpts with link back, or canonical |
| Old ad-platform specifics, 2018 virality formulas, pre-2023 affiliate income examples (H4, H13, H18) | Closed, changed or dated | Current platform docs; method only |
| Mobile-Friendly Test, Search Console Page Experience report | Retired Dec 2023 / removed 2023 (Google video notes) | Lighthouse, PageSpeed Insights, CWV report |
| Myth work: meta keywords, H1 count, URL length/extensions, TLD or EMD, CMS switch, 301 vs 302, AMP, shared-hosting fears, sandbox, social signals (H31) | Denied by Google (videos 2017-2025; starter guide) | Show as info, never as issues |
| "200 factors" checklists; averages of top results (H32) | No fixed list or weights; "the average page doesn't exist" (Google video: Danny Sullivan and John Mueller, 2026) | Intent study, broad quality |
| Ad spend, Google products or "insider access" for organic (H33) | Google doesn't accept payment to rank (how-search-works) | Public docs, earned results |
| Second domains or region sites with near-duplicate content (T110) | Doorway abuse (spam-policies) | One site per genuinely different audience |

## 6. Automation and hand-offs

**SEO Auditor bridge** (`A` = `node <skills>/master-seo/scripts/seo-auditor.mjs`; read-only except `audit`, `gsc`, `log`; never starts paid runs):
- `A projects` · `A report <id>` (Step 0, 3) · `A audit <id> --wait` then `A issues <id>` (Step 3, 9) · `A gsc <id>` (Step 0)
- `A decay <id>` (decaying pages and pages Google shows for nothing: refresh/prune list, Step 5) · `A trends <id>` (weekly clicks/impressions and detected drops, Step 9, 11) · `A lost <id>` (lost URLs worth redirecting, Step 9) · `A align <id>` (searches missing from titles/H1s, unanswered questions, Step 5) · `A serp <id>` (opportunities from the last paid SERP check; buys nothing, Step 4) · `A links <id>` (pages your strongest pages don't link to, Step 3) · `A changes <id>` (change log with measured impact, Step 9, 11)
- `A log <id> <date> <kind> "<summary>" <urls>` after every shipped change (Step 11).
- Auditor down: use the Step 0 fallbacks; paid DataForSEO keyword, backlink or AI-visibility runs are an owner decision in the app.

**Other master-seo skills:** keyword research and clustering → master-seo-keyword-research; page briefs, copy and on-page → master-seo-content; crawl/index/CWV/migrations → master-seo-technical; links and digital PR → master-seo-links; Business Profile and local pack → master-seo-local; reporting, attribution, drift → master-seo-measurement; AI visibility → master-seo-ai-search; SaaS, e-commerce, YouTube specifics → their skills.

**Optional helpers (never required):**
| Need | Hand to |
|---|---|
| Positioning document | marketing-skills `product-marketing` |
| Editorial calendar, pillars, distribution flywheel | marketing-skills `content-strategy` |
| Interviews, surveys, review mining | marketing-skills `customer-research` |
| Whole-business plan, budget, team model | marketing-skills `marketing-plan` |
| PR programme, crisis statements | marketing-skills `public-relations` |
| Recurring automated loops with guardrails | marketing-skills `marketing-loops` |
| Referral and partner programmes | marketing-skills `referrals`, `co-marketing` |
| Landing-page conversion, copy, offers | marketing-skills `cro`, `copywriting`, `offers` |
| Paid search/social, email builds | marketing-skills `ads`, `emails` |
| Tracking plan, attribution | marketing-skills `analytics`, `attribution` |
| Templated page sets | `programmatic-seo-gate`, claude-seo `seo-programmatic`, marketing-skills `programmatic-seo` |
| Phased plan from industry templates | claude-seo `seo-plan` (drop its DA KPI, word counts, llms.txt and suburb-page items) |
| Full parallel audit, FLOW prompts, SERP clusters | claude-seo `seo-audit`, `seo-flow`, `seo-cluster` |
| Baselines and regression checks after changes | claude-seo `seo-drift`, `seo-health-guard` |
| CrUX/GSC/GA4 API pulls | claude-seo `seo-google` |
| Page-type mismatch with the SERP | claude-seo `seo-sxo` |
| Maps grids, schema, hreflang | claude-seo `seo-maps`, `seo-schema`, `seo-hreflang` |

Where a helper disagrees with this skill or Google (DA targets, word counts, cadence quotas, llms.txt, suburb pages, review incentives, FAQ markup for rich results), this skill's Google-aligned rule applies.

## 7. Ask the owner

Stop and ask before: any spending (ads, tools, paid data runs, sponsorships, buying sites); outreach, PR pitches, partnership or referral agreements and fees; stating or changing business facts, credentials, prices, guarantees or claims; logins, new accounts and access grants; deleting, merging or noindexing pages, redirects of ranking URLs, migrations and redesigns; publishing cadence changes; location or templated page sets over 30 pages; public statements during a reputation incident; reconsideration requests and legal-removal notices; launching a second domain or region site.

## 8. Honesty rules

- Never fabricate data, rankings, traffic, reviews, testimonials, credentials, prices, backlinks, case results or AI-search results. Write "not measured" when there's no data.
- Attribute every figure: "Google states…" (with the page), "Ahrefs reports…", "Brian Dean says…", "claude-seo's heuristic…". Never present a figure as a forecast for this site.
- Presenters' own tools are promotional in their videos; name free alternatives (Search Console, Trends, Keyword Planner, Bing Webmaster Tools, PageSpeed Insights).
- Google's statements beat videos and tool vendors; when Google is silent, say so and choose the conservative option.
- Don't promise rankings, timelines or outcomes; give ranges and the conditions they depend on.
- Real bylines, real stories with consent, disclosed sponsorships and referral fees, qualified commercial links.

## 9. References

- `references/techniques.md`: 114 techniques (1-75 from the videos, currency-audited; 76-104 from Google docs, Google videos, claude-seo and marketing-skills; 105-114 from Google Search Central video notes, batches 08-32) and 33 avoid/outdated entries (H1-H33), each with steps, Best for, Currency and sources.
- `references/claims.md`: Google's own stated figures, then attributed video, claude-seo and marketing-skills figures, with conflicts side by side.
- `references/google.md`: what Google's documentation says on strategy, quality, updates, spam and AI search, with URLs and last-updated dates; plus what Google does not confirm.
- `references/changelog.md`: the 2026-10-26 upgrade and the 2026-10-27 second pass (Google video notes batches 08-32): added, corrected and moved-to-avoid items with counts.
