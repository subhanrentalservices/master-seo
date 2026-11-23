---
name: master-seo-saas
description: "Bottom-of-funnel and product-led SEO for SaaS and software, plus what transfers to other sites. Use for \"SaaS SEO\", \"comparison page\", \"X vs Y page\", \"alternatives page\", \"competitor pages\", \"BOFU content\", \"product-led content\", \"free tool\", \"calculator / checker / generator page\", \"tool hub\", \"lead magnet\", \"integration / template / glossary pages\", \"business potential score\", \"Product Hunt launch\", \"content that converts to trials\". Google's documentation wins over video advice."
---

# Master SEO: SaaS, product-led and bottom-of-funnel

## 1. What this skill is

An operating procedure Claude runs end to end to win searches that sell a product: score topics by how much the product helps, build the bottom-of-funnel (BOFU) pages buyers search (category, "vs", alternatives, pricing, integrations), use free tools as rankable, linkable entry points, capture readers who are not ready, and measure trials and enquiries rather than traffic.

Sources, in order of authority:
1. **Google's documentation** (Search Essentials, spam policies, helpful-content and AI optimization guides, structured data docs, docs changelog), fetched 2026-10-26. **Google wins** on any conflict. Summary: `references/google.md`.
2. **Google Search Central videos** (Search Relations team); second pass over batches 8-32 (2026-10-27) added T67-T78 and A25-A29 (rendering per product part, login pages, docs and help centres, deprecations, release safety, app responsiveness).
3. **Brian Dean (Backlinko) and Ahrefs videos** (545, distilled 2026-10): techniques T1-T38.
4. **claude-seo** (MIT, agricidaniel) and **marketing-skills** (MIT, Corey Haines): production specs, gates and scorecards, T39-T66.
When Google is silent, take the more conservative, evidence-backed position and say so.

## 2. Operating procedure

Run the steps in order. Each ends with an output, a verification and a log entry. "Ask the owner" items are never done without explicit approval.

### Step 0. Set up and guard
- Identify the site type (section 3) and the source of verified business facts (features, pricing, customers, integrations, claims). Anything not on that list is unconfirmed: never publish it.
- SEO Auditor (optional, local): `node <skills>/master-seo/scripts/seo-auditor.mjs projects` to get the project id; `gsc <id>` to refresh Search Console data; `report <id>` for the fix-first summary.
- Auditor not running: use Search Console (Performance, Page indexing, URL Inspection, Generative AI performance report), PageSpeed Insights, Rich Results Test, Schema Markup Validator, Bing Webmaster Tools, Google Trends, and search operators (`site:`, `intitle:`, `"phrase"`).
- Check the Google ranking-update dashboard (`references/google.md`, update history) before blaming or crediting any change.

### Step 1. Know the product and the buyer
- List every problem the product solves, who has it, and their words (support tickets, sales calls, review sites, forums).
- Journey: problem > how-to > "best X" / category > "X vs Y" / alternatives > reviews / "is [brand] worth it" > pricing > sign-up or enquiry (T3). Where each stage happens: Google, YouTube, forums, branded search, AI assistants (T4).
- Output: one-page journey map with stages, platforms, example queries.

### Step 2. Diagnose the current footprint
- `report <id>`, then `align <id>` (queries landing on the wrong stage's page), `decay <id>` (losing pages; pages Google shows for nothing), `serp <id>`, `links <id>` (weak internal links), `trends <id>`.
- Free route: Search Console > Pages and Queries (last 3 vs previous 3 months; Branded filter for "[brand] review/pricing/worth it").
- Traffic concentration: one page near all clicks = unhedged (T5). Stage coverage: at least one page each for discovery, comparison, action (T3). High-traffic, zero-conversion posts (T6, A7).
- Output: stage-coverage table (stage, URL or "missing", clicks, conversions).

### Step 3. Build the keyword list by stage
- Problem topics: seeds > questions; free: autocomplete, People Also Ask, Search Console queries, Keyword Planner.
- Comparison terms: Google Trends brand comparison (relative interest only; Related queries Top) to find competitor names; "[brand] vs", "[brand] alternative(s)", "best [category] for [user]", "[A] vs [B] pricing", "is [A] better than [B]" (T11).
- Tool terms: seeds + calculator, checker, generator, converter, maker, template, planner, finder, tracker, estimator (T16).
- Scalable types: integrations, templates, glossary, use cases, industries you really serve (T54, T64).
- Paid-proven terms: what you and competitors keep paying for (Ads Transparency Center, Meta Ad Library) (T38, T9).
- Paid keyword or backlink pulls (DataForSEO, Ahrefs, Semrush): **ask the owner** (cost).
- Output: sheet with keyword, stage, intent modifier, volume (or "low/unknown"), SERP strength, intended page type.

### Step 4. Score, check the SERP, pick
- Business potential 0-3 (3 near-irreplaceable, 2 helps a lot, 1 passing, 0 drop) (T6). Favour 2s and 3s even at 20-50 searches/month for BOFU (T1).
- Page-type check: classify the top 10; >60% one type = build that type; a blog post against a tool or product SERP is a critical mismatch (T62).
- Feasibility: weak or forum results in the top 10 = a good page can rank.
- Output: prioritised list (3s first, BOFU 2s, then tools with demand), each with its page type.

### Step 5. Build BOFU pages (comparison detail: `references/comparison-pages.md`)
- Category page per "[category] software/tools" query with demand: how options work, where the product fits (T13).
- Comparison pages in four formats: singular alternative, plural alternatives, you vs competitor, competitor vs competitor (T41). One page per competitor buyers really compare you with; audience-specific versions only where searched (T12).
- Evidence (T43): every competitor fact sourced and dated ("as of [month year]"); "not listed on their pricing page (as of date)" unless confirmed absent; observed vs inferred kept apart; their real strengths and who they suit; say which product is yours; no implied endorsement.
- Build spec (T42): verdict + CTA above the fold; matrix by category with descriptive cells; total-cost example with hidden costs; migration section; methodology ("how we compared": plan, dates, trials); named author; visible "Last updated"; CTA after the table and at the end, none inside the competitor's section.
- Write to the reviews-system standard: evidence of real use, pros and cons for each, who each suits (T65).
- Data: one file per competitor feeding every page (T44). Plural alternatives ordered by stated criteria or leader first (T48).
- Schema: BreadcrumbList; Article with author/dateModified optional; never competitor or third-party ratings in markup; no FAQPage expectation (T40, A13, A14).
- **Ask the owner** before publishing any page naming a competitor, and for any claim with legal risk.
- Output: published pages, each with one primary CTA, linked from `/vs/` or `/alternatives/` hubs.

### Step 6. Product-led content for discovery
- Answer first, then show the product solving it (screenshots, steps) with one button; no hard sell (T7). Tutorials may use the product throughout.
- Add proprietary product data to pages already earning traffic (T8): original information is what Google's helpful-content and AI guides reward.
- Non-commodity angle: first-hand experience, real numbers, real examples; never a rewrite of the top results.
- Output: articles linked to the matching BOFU page and tool.

### Step 7. Free tools (detail: `references/free-tools-lead-magnets.md`)
- Score the idea (T49): 8 criteria x 1-5; 25+ build, 15-24 maybe, <15 drop; leads x lead value > build + a year of maintenance.
- Build an MVP (T17, T51): one job, tested against a known answer, no console errors, INP < 200 ms on mobile, real buttons and labelled inputs, method and dated data sources shown, YMYL formulas highly accurate, keys server-side, input validated.
- Page (T20): breadcrumbs, keyword H1, short original description, tool opens without sign-up, how-to steps on mixed SERPs, FAQ from real questions, next step after the result.
- A tool that doesn't work is Google's "misleading functionality" spam (A18). Invented data is out (A10).
- Interlink hub, related siblings and related posts (T21; not every page to every page).
- Paid build or outsourcing: **ask the owner**.
- Output: working tool pages in the hub, each with an owner and review date.

### Step 8. Capture readers who are not ready
- Lead magnet matched to stage (T52) under the heading or at the point of need; landing and thank-you pages (T53).
- Main answer always ungated (A3). Gating choice per tool (T50); gated content is invisible to Google.
- No full-screen popups for mobile searchers; no back-button hijacking (A19). New visitors: email offer; returning: trial or demo (T25).
- Output: CTA plan per page type.

### Step 9. Scaled page types (only with real data)
- Integrations, templates, glossary, examples, industry pages: each must pass the value requirements (T54) and the standalone test: worth publishing if no sibling existed?
- Gates (T55, claude-seo screens, not Google numbers): review at 100+ pages, stop at 500+ without justification, flag <40% unique text or <300 words, sample 5-10% by hand, batches of 50-100 watched 2-4 weeks.
- Index management (T56): sitemap per page type, indexed vs intended count monthly, failures noindexed and dropped from sitemaps.
- **Ask the owner** before any bulk publish, mass noindex or deletion. Use the `programmatic-seo-gate` skill for the go/no-go.

### Step 10. SaaS technical checks
- Raw vs rendered HTML for templates (URL Inspection live test): links are `<a href>`, canonical identical in raw and rendered HTML, no `noindex` in raw HTML on indexable pages, main copy and JSON-LD in server HTML, real 404s (T57).
- App, login and dashboard hosts kept out of the index deliberately (T39).
- Pricing, sign-up and demo flows agent-friendly: real controls, labels, no overlays, visible pricing in HTML (T58).
- Developer docs only: llms.txt / Markdown generated from the same source if coding agents use them; never as a Google lever (T59, A12).
- Rendering model per part of the product (T67): static or SSR for anything that should rank, CSR only for app views; check what Google already indexes before demanding a rebuild. Resilient rendering (T68): partial API failures still render main content, no blocked API/JS in robots.txt, no content only after scroll, click or a permission prompt. Head tags readable (T69): absolute self-canonical, title and robots in server HTML, nothing that injects body elements into `<head>`, widgets never rewrite `<title>`.
- Login and private URLs (T71): unauthenticated private URLs redirect to a public service page with a sign-in link; login pages carry a short service description; private areas kept out with authentication (401) or `noindex`, never robots.txt; no emails or usernames in URLs; gated content you want indexed follows the paywall model. Self-check with a private-window brand search.
- Docs and help centre (T72, T73): built around top support questions, thin help pages merged (`align <id>` merge candidates), docs search pages blocked, removed features redirected to a changelog with a notice page; success = task completion. Whitepaper PDFs canonicalised with an HTTP `Link` header; pricing or legal text in `data-nosnippet` if unwanted in snippets (T76).
- Hand deep work to master-seo-technical.

### Step 11. Verify and log every change
- Before publish: Rich Results Test (markup valid, no errors), URL Inspection live test (indexable, rendered content present), PageSpeed Insights mobile (LCP < 2.5 s, INP < 200 ms, CLS < 0.1, median of several runs), console clean, links resolve, facts checked against the verified list and competitor data dates.
- After publish: submit the URL (URL Inspection > Request indexing; IndexNow for Bing where set up); `audit <id> --wait` then `issues <id>` to confirm no new errors. Never the Indexing API for ordinary pages (A26).
- Releases (T74, T75): staging password-protected and crawled before launch; pre-deploy checks (content returned, JS/CSS allowed, no secrets in bundles); check URLs a new plugin or feature generates; theme or template switches treated as SEO changes; previous JS bundles kept online after deploys; INP checked on real interactions; real-user Web Vitals tagged with the release version.
- Log: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> new-page "vs page: [product] vs [competitor]" <url>` (kinds: title, content, links, technical, schema, new-page, redirect, other). Without the auditor, add a Search Console annotation and a line in the site's change log.

### Step 12. Distribute and earn links (all outreach: ask the owner)
- Broadcast each article through product channels, email, social (T29); videos from top posts (T30).
- Tool links: study who links to similar tools, find more with phrase footprints, no-sell pitches; lists recommending dead tools (T22, T34).
- Product mentions: pages listing competitors but not you; disclose any free account and qualify resulting links `rel="sponsored"` (T33, A5).
- Partnerships easiest first (T31, T32). Launches: readiness checklist, Product Hunt prep, feedback not upvotes (T27, T60). Directories and review platforms by their rules; no incentives for Google reviews (T61, A20).
- Output: outreach list with status, launch calendar.

### Step 13. Measure, re-verify, expand
- Monthly: conversions by page type and business-potential score; organic sessions to pricing; comparison rankings and CTR; tool referring domains; branded vs non-branded clicks; Google AI visibility in the Generative AI performance report (T63). Other AI assistants: "not measured" unless real platform evidence exists.
- `changes <id>` to read logged changes against results; compare 28 days before vs after, same weekdays, excluding confirmed update windows.
- Quarterly: competitive asset audit (T45); re-verify every comparison page; retest every tool against its known answer.
- Expand: more tools when traffic is flat (T19); localise top pages only for real demand with human review (T36); sponsorships are awareness, not attribution (T35).
- Output: monthly report by stage and page type, with what changed and why.

## 3. By site type

### SaaS / software (primary)
- Full procedure. Levers in order: BOFU pages (category, comparisons, pricing), free tools or a usable free slice of the product (T14), integrations and templates with real substance (T54), product-led content.
- Structure per T39; schema per T40 (Organization, SoftwareApplication with first-party ratings only, BreadcrumbList, Article, ProfilePage).
- Developer docs: TechArticle-style docs, llms.txt only for agents (T59); docs and help-centre procedure T72-T73 (a low indexed share can be healthy if every important page is indexed).
- Products that build websites (CMS, site builders, plugins, themes): T77 (SEO fields, Search Console verification and data in the product, plugin speed and `rel="ugc"` defaults).

### Local service business
- Use: business-potential scoring (T6); an honest "how to choose a [service] provider" guide instead of pages naming local rivals; one or two genuinely useful tools (checker, estimator, eligibility screener) built on verified rules that route to the existing enquiry form or phone, with "subject to assessment" wording where outcomes are not guaranteed; answer-first content with a call/book button (T7).
- Skip: verb/template pages at scale, suburb-swap or city pages funnelling to one page (doorway abuse), comparison pages naming local competitors, Product Hunt, software directories.

### Global content / blog
- Use: topics scored by what the site sells; tool hubs as link magnets (T16-T22); lead magnets under headings (T24, T52); traffic-concentration check (T5); comparisons and "best X" lists only with first-hand testing (T65).
- Watch: huge-traffic tools that earn little (claims.md); tie tools to revenue.

### E-commerce
- Use: product-led how-to content (T7); calculators that funnel into listings (T18); brand-vs-brand comparisons of your own products; localisation for real demand (T36); competitor paid-landing-page study (T38). Product and merchant markup: hand off to master-seo-ecommerce.

### Affiliate
- Use: "X vs Y" and "best [product] for [need]" with weak rankers (T11); format gaps; reviews to the reviews-system standard (T65).
- Required: first-hand evaluation, honest pros and cons, disclosed affiliate links qualified `rel="sponsored"`; never merchant copy (thin affiliation).

## 4. Checklists

### BOFU coverage
- [ ] Category page for each "[category] software/tool" query with demand
- [ ] One comparison page per competitor buyers really compare with, in the right format
- [ ] `/vs/` and `/alternatives/` hubs with last-updated dates
- [ ] Pricing page with visible prices in HTML; proof page; at least one real, consented case study
- [ ] "[brand] review / pricing / worth it" answered honestly on owned pages

### Comparison page, before publishing
- [ ] Every competitor fact sourced, dated, re-checked this month
- [ ] "Not listed (as of date)" wording where absence is unconfirmed
- [ ] Competitor strengths and "who should choose them" stated
- [ ] Your product identified as yours; no logos or implied endorsement
- [ ] Methodology, named author, visible last-updated date, real review cycle
- [ ] Total-cost example and hidden costs
- [ ] CTAs above fold, after table, at end; none in the competitor's section
- [ ] No third-party or competitor ratings in markup; markup matches visible content
- [ ] Owner approved; change logged

### Free tool
- [ ] Scorecard 15+ (ideally 25+) and economics positive
- [ ] SERP shows tools for the target query
- [ ] Tested against a known answer; no console errors; INP < 200 ms on mobile
- [ ] Method, assumptions and dated sources shown; no invented data
- [ ] Real buttons, labelled inputs, works without sign-up
- [ ] Next step after the result; hub and related links
- [ ] Owner and review date recorded

### Lead magnet
- [ ] Matches the article's stage and job
- [ ] Main answer ungated; no entry popup for mobile searchers
- [ ] Landing: benefit headline, real preview, 3-5 bullets, minimal form
- [ ] Thank-you page with one next step; delivery email

### Scaled set
- [ ] Each record has enough unique data for a distinct page
- [ ] Standalone value test passed on a 5-10% hand sample
- [ ] Batch of 50-100 first; indexing watched 2-4 weeks
- [ ] Separate sitemap; indexed vs intended tracked
- [ ] Owner approved

### Launch
- [ ] Readiness: public product, pricing, privacy/terms, real screenshots, demo video, destination pages live
- [ ] Three emails: pre-launch, launch, last chance; any deadline real
- [ ] Ask for feedback, never upvotes; owner runs the accounts

## 5. Avoid / outdated

| Avoid | Why (with date) | Do instead |
|---|---|---|
| Templated pages differing only by keyword, competitor, city or language; one page per fan-out query | Google scaled content abuse (Mar 2024; AI wording 2026) and doorway abuse; AI optimization guide (2026) | Distinct data or working feature per page; gates T55 |
| Misrepresenting competitors | Defamation, consumer law, trust | Evidence discipline T43 |
| Gating the main answer | Gated text is invisible to Google (Flexible Sampling aside) | Ungated answer, optional capture |
| Fake launch scarcity | Deceptive; consumer-law risk | Real limits only |
| Free accounts for coverage without disclosure; paid links without `rel="sponsored"` | Google link-spam policy | Disclose; qualify links |
| Mass cold outreach from a shield subdomain | Spam grey area | Small personalised pitches, owner-approved |
| FAQ or HowTo markup for rich results | HowTo removed Sept 2023; FAQ retired for all sites 7 May 2026 | Visible FAQs for users only |
| Third-party or competitor ratings in your markup; ratings on list pages | Google review-snippet guidelines | Cite ratings as linked text |
| Undisclosed incentivised reviews; any incentive for Google reviews | Google review guideline (July 2026); Business Profile policy | Ethical, disclosed requests |
| Non-working or ad-funnel tools; invented data | Google misleading functionality spam | Tested MVP with stated method |
| Entry popups for mobile searchers; back-button hijacking | Intrusive interstitials; back button hijacking policy (Apr 2026) | Inline or banner capture |
| Year in titles without updates; refreshing dates only | Google: date-freshening is a search-engine-first warning sign | Dates only with substantial updates |
| Word-count or page-count quotas | Google: no preferred word count; quotas create thin pages | Completeness decides length |
| llms.txt as an AI/Google lever on marketing pages | Google Search ignores it (AI guide, July 2026) | HTML pages; llms.txt only for dev docs |
| Planted forum mentions | Google: inauthentic mentions not helpful; spam policies cover AI answers (May 2026) | Genuine, disclosed participation |
| JS-changed canonicals; `noindex` in raw HTML on indexable pages | Google JS docs (Dec 2025) | Canonical in server HTML |
| Mobile-Friendly Test, robots.txt Tester, FID | Retired late 2023; INP replaced FID Mar 2024 | Lighthouse/PSI, URL Inspection, robots.txt report |
| Sitelinks search box from SearchAction | Not in Google's gallery (Oct 2026) | WebSite markup for site name only |
| Tool scores (including AI-visibility scores) treated as Google data | Google third-party tools guidance (June 2026) | Report as heuristics |
| Developer SEO myths: valid-HTML or "SEO theme" boosts, keywords in code, chasing tiny CWV gains (A25) | Google video (Mueller, Splitt, 2025) | Rendered content, readable head |
| Indexing API for ordinary pages (A26) | Livestream (and jobs) only; spam detection | Sitemaps, links, URL Inspection |
| AJAX crawling scheme / `_escaped_fragment_`; dynamic rendering as the plan (A28) | No longer needed; workaround only | History API, SSR or static |
| robots.txt to hide private app URLs (A29); third-party cookie end as an SEO task (A27) | Blocked URLs indexed without content; not a ranking topic | Auth (401) or noindex; product check only |
| Traffic-led vanity posts; guest posts for links | No business value; link-scheme risk | Score topics; partner content for audience |

## 6. Automation and hand-offs

SEO Auditor bridge (optional; `node <skills>/master-seo/scripts/seo-auditor.mjs`): `projects`, `report <id>`, `audit <id> --wait`, `gsc <id>`, `issues <id>`, `decay|align|lost|trends|serp|links|changes <id>`, `log <id> <date> <kind> "<summary>" <urls>`. It never starts paid runs; paid keyword, backlink or AI-visibility pulls are owner decisions in the app.

Hand off (optional helpers, never required):
- marketing-skills: `competitors` (building comparison pages, asset audit), `competitor-profiling` (dossiers), `free-tools`, `lead-magnets`, `programmatic-seo`, `launch`, `directory-submissions` (software only), `pricing`, `signup`, `onboarding`, `cro` and `copywriting` (conversion and copy on BOFU pages), `ab-testing`, `analytics`, `ads`, `sales-enablement` (battle cards from the same competitor data).
- claude-seo: `seo-competitor-pages` (matrix and schema drafts), `seo-programmatic` (scaled-set assessment), `seo-sxo` (page-type mismatch), `seo-schema` (JSON-LD), `seo-hreflang` (localised versions), `seo-drift` (regressions after deploys), `seo-google` (CrUX, GSC, GA4 data).
- Installed: `programmatic-seo-gate` (go/no-go for scaled sets), `schema-audit`, `seo-health-guard`.
- master-seo family: technical (JS, crawling, CWV), content (writing and briefs), links (outreach method), measurement (reporting, competitor research method), ai-search (assistant visibility), ecommerce, youtube (tutorial videos), strategy (roadmap).

Ask the owner: spending (tools, ads, outsourced builds, paid data), outreach and partnerships, launch and directory accounts, business facts (pricing, features, customers, logos, case studies), pages naming competitors and legally risky claims, logins, bulk publishing, mass noindex, deleting or redirecting pages.

## 7. Honesty rules

- Never fabricate data, reviews, ratings, testimonials, customer logos, case studies, credentials, prices, backlinks, rankings, screenshots or results. Real customers with consent only.
- Competitor facts: sourced, dated, re-verified; "not observed" is never "doesn't have".
- Tools compute from user input or verified, dated data; state the method and limits.
- Label video and vendor figures as claims ("Ahrefs reports...", "marketing-skills cites..."); never forecasts for another site. Ahrefs examples promote Ahrefs; Exploding Topics and Backlinko examples promote Brian Dean's businesses; give a free route for every paid tool.
- Never promise rankings, traffic, AI citations or conversions. Report "not measured" where there is no access.
- Every composite score (including the SEO Auditor's) is a heuristic, not Google data.

## 8. References

- `references/techniques.md`: T1-T78 with steps, sources and status (kept / corrected / added), and Avoid / outdated A1-A29 (T67-T78 and A25-A29 from the 2026-10-27 second pass).
- `references/comparison-pages.md`: four formats, evidence discipline, layout, schema, competitor data files, asset audit, competitor research, AI-answer realities.
- `references/free-tools-lead-magnets.md`: Google rules for tools, scorecard, build, page pattern, gating, maintenance, lead magnets by stage.
- `references/google.md`: what Google's documentation and Search Central videos say on these topics, with URLs and last-updated dates.
- `references/claims.md`: attributed figures from videos, claude-seo and marketing-skills; conflicts side by side.
- `references/changelog.md`: what changed in the 2026-10-26 upgrade and the 2026-10-27 second pass.
