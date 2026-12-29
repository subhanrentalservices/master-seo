---
name: master-seo-links
description: "Run white-hat link building, digital PR and internal linking end to end, checked against Google's link and spam docs. Use when the user says \"backlinks\", \"link building\", \"outreach\", \"broken link building\", \"unlinked mentions\", \"link reclamation\", \"link gap\", \"digital PR\", \"press coverage\", \"internal linking\", \"orphan pages\", \"pillar/hub pages\", \"anchor text\", \"nofollow/sponsored\", \"toxic links\", \"disavow\", or asks whether a link deal, guest post or directory is safe. Local, SaaS, content, e-commerce, affiliate."
---

# Master SEO: links, digital PR and internal linking

## 1. What this skill is

An operating procedure Claude runs to earn editorial links and mentions, fix the links a site already owns, and wire internal links toward the pages that make money, without breaking Google's spam policies.

Sources, in order of authority:
1. **Google's documentation** (fetched 2026-10-26): link best practices, qualify outbound links, spam policies (updated 2026-08-28), spam updates, ranking systems guide, redirects and site moves, AI optimization guide, Search Status Dashboard. Summary with URLs and dates: `references/google.md`. **Google wins every conflict.**
2. **Google Search Central videos** (Search Relations team): internal linking, crawling, duplicates, redirects; second pass 2026-10-27 over video notes batches 8-32 (link weight, qualifying links, UGC, migrations, navigation, PDFs), credited inline as (Google video: speaker, year).
3. **Brian Dean (Backlinko) and Ahrefs YouTube videos**: 107 techniques, now 142 after the 2026-10-26 upgrade and the 2026-10-27 second pass (`references/techniques.md`).
4. **claude-seo** (MIT, agricidaniel): backlink data sources, confidence labels, profile scoring, toxic patterns, cluster link rules (`references/profile-audit.md`).
5. **marketing-skills** (MIT, Corey Haines): digital PR, directory checks, link-earning formats, loops (`references/digital-pr.md`).
Where Google is silent, take the more conservative, evidence-backed position and say so.

## 2. Operating procedure

Run in this order. Steps 1-4 cost nothing and usually beat new links. Outreach (Steps 7-9) only with the owner's approval.

### Step 0. Set up
- Find the project: `node <skills>/master-seo/scripts/seo-auditor.mjs projects`. If the SEO Auditor isn't running, say so and use the free fallbacks in section 6.
- Baseline: `seo-auditor.mjs report <id>` (health, Search Console quick wins, decay, lost pages, weak internal links). Without the tool: Search Console Performance (last 3 months) and Links report export.
- Read the site's own rules (business facts, approval tiers, deploy process) before changing anything.

### Step 1. Diagnose: are links the bottleneck for this page?
1. Pick the target page and its main query (business value + traffic potential + not already #1).
2. Compare referring domains and page strength of the top 10 with yours (any backlink tool or DataForSEO; free: Bing Webmaster Tools, free checkers showing ~100 links, `"<page title>" -site:theirdomain.com`). Paid data pulls are an owner decision.
3. Decide per page:
   - **Links**: pages above you have clearly more relevant referring domains to that page.
   - **Content/intent**: you have comparable or more quality links and still lose; or the top results have almost no links.
   - **Local pack**: for map-pack queries Business Profile, reviews and proximity lead; hand to `master-seo-local`.
4. Put your page next to the one directly above; sort its referring domains by strength; mark each as replicable (editorial, relevant) or not (sitewide, syndicated, paid, big-brand press).
5. Safety check while you're there: Search Console Manual Actions and Security Issues are empty; outbound paid/affiliate/UGC links are qualified (Step 4.8); no unknown outbound domains in your own pages (possible hacked-content injection).
6. Read link counts correctly: Search Console's Links report includes nofollow and disavowed links, and Google treats links from big social platforms as nofollow; split counts by `rel` and kind before comparing (techniques F12). Links are one signal among many and pages can rank without them (Google video: Martin Splitt, 2019; Gary Illyes, 2022), which is why this step exists.
- Output: one-line verdict per target page (links / content / intent / local) and a gap list of replicable link types.

### Step 2. Reclaim what the site already earned
1. **Broken backlinks**: `seo-auditor.mjs lost <id>` (lost pages with suggested redirect targets); or a backlink tool's broken-backlinks report (404, sorted by referring domains); free: Search Console Pages > Not found, cross-checked with Links > Top linked pages.
2. 301 (or 308) each to the closest relevant live page, or restore the content at the same URL. Google: many URLs redirected to one irrelevant page such as the homepage may be treated as soft 404s; consolidating several pages into one page that covers them is fine; permanent redirects don't lose PageRank; keep redirects at least a year; redirect straight to the final URL (Googlebot follows up to 10 hops; keep chains under 3-5). Include other sites' typo URLs and http/https and www variants. Redirects go in server config, never robots.txt. Truly removed pages return 404/410, not a 200 "not found" page. After a URL change also point internal links at the new URLs and ask owners of important external links to update theirs; on a domain move use redirects (or plain followed links), never a nofollowed "we've moved" link (techniques E6).
3. **Well-linked pages that rank for nothing** (`seo-auditor.mjs decay <id>` lists indexable pages Google shows for nothing): merge and 301 into the related page you want to rank, or add internal links from them to money pages.
4. **Lost links** (last 30 days, by linking-page traffic): confirm removal in the page source; ask for the link back (often a CMS change on their side).
5. **Unlinked mentions**: Google `("brand" OR "misspelling" OR "founder name") -site:yourdomain.com` (local: phone number and street address too). Thank the author; ask for a link or a corrected mention. Set Google Alerts for the same queries.
6. **Images**: reverse-image search original graphics; ask uncredited users to link the article.
7. Log each redirect: `seo-auditor.mjs log <id> <yyyy-mm-dd> redirect "<old> -> <new>" <urls>`.
- Deleting or redirecting live pages is an owner decision (section 7).

### Step 3. Verify existing links before counting them
- Keep a list of known linking URLs (Search Console Links export, sponsor, membership and partner pages, press). Fetch each politely (~1 request/second/domain); record present / removed / moved with anchor and `rel` read from the anchor in the page HTML (not from headers).
- A JavaScript-rendered link you can't see is "unverifiable", not "removed". Removed ones go back to Step 2.4. Never report a link as live or won until seen in the HTML.

### Step 4. Internal linking pass (fully in your control)
1. **Choose pages to boost**: `seo-auditor.mjs report <id>` quick wins (positions 4-20) or Search Console queries at average positions 2-20 (page-two pushes 8-30) with real impressions. Average position is an average, not a ranking. claude-seo reports Search Console impressions were unreliable 13 May 2025 - 27 Apr 2026 (not in Google's docs copy): check clicks too before comparing across that window.
2. **Find gaps**: `seo-auditor.mjs links <id>` (strongest pages, pages none of them link to, with suggested source pages; topic clusters with missing links). Without the tool: `site:yourdomain.com "target phrase"` (and `site:yourdomain.com/blog/ -inurl:target-slug "phrase"`), Ctrl+F, link where the phrase is unlinked; Ahrefs Webmaster Tools (free) internal-link opportunities; Screaming Frog (free to 500 URLs).
3. **Middleman method**: money pages rarely earn links, so link to them from informational pages that do have backlinks. Check first: the source has backlinks, the target matches intent, the SERP is winnable.
4. **Every page you care about** gets at least one internal link from another page (Google's floor). Heuristics on top (Google: "no magical ideal number"): important pages ≥ 3 contextual links in; each new page 2-5 links out to related pages you want to rank and ≥ 1 link in from an older, strong, related page; roughly 3-10 contextual links per 1,000 words (claude-seo 3-5, marketing-skills 5-10); use these only to spot pages with none or far too many.
5. **Hubs**: one pillar per broad topic linking to every tightly related subpage (often 5-20); each subpage links back to the pillar and to 2-3 close siblings; every spoke within 2 clicks of the pillar; main links in body copy, not only in related-post blocks; cross-cluster links only where a real bridge exists (claude-seo cluster rules). Verify by crawling and counting links to the hub. Don't force hubs on micro-niches. SERP-overlap clustering: `claude-seo:seo-cluster`.
6. **Homepage**: link directly to the most important money pages, and to seasonal pages before their season. Google: link important new pages from other important pages; pages recrawled often get changes noticed sooner. Link new pages from the home page or a hub instead of relying on Request Indexing; a "latest" block keeps new pages one click deep; give items reached only through pagination another path (Google video: John Mueller, 2021; Gary Illyes, 2024).
7. **Anchors (Google's rules)**: descriptive, reasonably concise, relevant to both pages; no "click here"/"read more"/"website"; read the anchor alone to test it; the words around the link matter, so don't chain links side by side; image links use the image `alt` as anchor; don't cram keywords (keyword stuffing is a spam violation). Heuristic: no single internal anchor for more than ~40% of links to a page (claude-seo).
8. **Crawlable and clean**: `<a href>` to a real URL (JS may insert it; no `<span>`/`<div>`/`<button>` click handlers, no `javascript:` URLs, no `#/` fragments that change content); link to the canonical, final URL, never through redirects (count sitewide header/footer redirects and fix the template); separate mobile HTML must carry all desktop links; never `nofollow` internal links (Google: robots.txt disallow to stop fetching, `noindex` to stop indexing); breadcrumbs on every page with BreadcrumbList markup; navigation in crawlable HTML; no tracking parameters on internal links (Google video: Gary Illyes, 2024); key links in the raw HTML, since rendered-only links are found later; language switchers as `<a href>`; no giant mega-menus (Google video: John Mueller, Martin Splitt, 2025). Check with `seo-auditor.mjs issues <id>` (links Google can't follow, links to redirects, `?parameter` copies, nofollowed internal links).
9. **Outbound links** while editing: cite trusted sources with plain links; `rel="sponsored"` for ads, paid placements and affiliate links; `rel="ugc"` (CMS-applied) for comments and forum posts; `nofollow` only where you don't trust the target. Affiliate links are never hidden behind JS redirects or cloaking; reciprocal arrangements and case-study or partner links are qualified; comment and forum areas get new-user link limits and anti-spam protection, and static sites need a shortcode to emit `rel` (techniques F10, F11).
10. **Orphans and under-linked pages**: `seo-auditor.mjs issues <id>` lists sitemap pages with no internal links, pages with one incoming link and pages over 3 clicks deep; or crawl, filter indexable 200 pages with few inbound internal links, sort by traffic, add links; Search Console's internal-links report sorted ascending shows the weakest (it can't show true orphans). Important pages bots never visit (server logs) are likely under-linked.
11. **Automated linking** only with a keyword-to-URL map, a cap per page and a human review of the first batch (Google video, Martin Splitt).
12. Apply, verify in the rendered HTML (URL Inspection live test for JS-built links), then log: `seo-auditor.mjs log <id> <yyyy-mm-dd> links "<summary>" <urls>`. Reassess after Google has recrawled (URL Inspection shows the crawl date) with `seo-auditor.mjs changes <id>`; internal links alone may not move a page.
- Output: a link list (source URL → target URL → anchor), applied, verified and logged.
- Topical support (Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng)): "a page performs as well as the related pages that support it". Consistent with Google's links docs (PageRank still uses links; internal links help Google find and understand pages): before or after publishing a target page, link to it from 3+ related pages with descriptive anchors. The video's "rank in 7 minutes / a day or two" example was a zero-competition informational query on an established site; don't promise it.

### Step 5. Decide what will earn links (linkable assets)
- People link to support a point (especially a statistic), to send readers elsewhere, to look good (awards, "best of", features) and through relationships. Commercial pages rarely earn links; informational assets do.
- Find link-intent topics: business seeds plus "stats, statistics, facts, data, report, calculator, checklist"; low volume is fine because the searchers are writers. Confirm: top results have many referring domains and keep gaining them.
- See what earns links in the niche: competitor "best by links", sorted by unique referring domains; tag each page type.
- Asset menu (only what the business can genuinely make): a "be the source" page per stat; a curated stats page built around the few stats that draw most links; original data (surveys, anonymised operational data) with each finding stated as a dated, citable one-liner on your own page (marketing-skills cites Foundation Inc., March 2026: stats roundups earned 4.25x the links their page share predicts; vendor data); a free tool or calculator; original charts licensed CC BY; a named method (only if real); a rolling update page on a fast-moving or regulated topic; a case study built around one headline result (real results only); PDFs and reports carrying a link back to the site near the top (techniques B13).
- Plan the linkable point and the promotion (email list, social, community, partners: Google's own list of legitimate promotion) before publishing. Every asset links on to the relevant money page (Step 4.3).
- Output: 1-3 asset briefs, each naming its linkable point, its prospect segment and its promotion plan.

### Step 6. Find prospects
- **Linkers of pages that already rank**: run each top-10 URL through a backlink tool; dofollow, one link per domain, editorial only; read anchor and surrounding text to learn why they linked.
- **Link gap**: sites linking to 2+ competitors but not you; report in three buckets (competitor-only = opportunities; both = relationships to keep; you-only = advantages).
  - Use the 3-5 competitors the results and AI assistants actually show for the money searches, not a list of 50-100. A site linking to all of them comes first. Sort each site: business listing (join it yourself), article or association (earn it), likely spam or link network (numbered "/detail/<id>/" directory networks, link-seller pages, paid guest posts on general blogs, bookmark/profile spam: leave it). SEO Auditor: Competitors → "Sites that link to your competitors but not to you" (paid, owner's button).
  - Never offer the gap list a link exchange or payment: Google's spam policies list "Excessive link exchanges ('Link to me and I'll link to you')" and paid links without rel="sponsored". Resold logins for paid tools aren't needed; the auditor's DataForSEO data gives the same list. "High-authority free link" lists (app stores, code hosts, blogging and pin sites) are profile links: mostly nofollow and irrelevant to a local business (batch 37, 2026-11-03).
  - For a local business, most "unlinked mentions" are directory and map-data listings; correcting wrong details there (hours, services, website) is the win, more than asking for a link.
- **"Why them, not me"**: competitor homepage in-content backlinks; ask why you weren't listed.
- **Broken link building**: competitor 404 pages that still have links; check archive.org for why they were linked; recreate only if you can match that reason.
- **Outdated resources**: pages citing an old stat, a dead tool, a closed business or an irrelevant redirect (moving man, irrelevant-301, dead-product replacement).
- **Resource pages**: `intitle:resources inurl:resources <topic>`, `<topic> "useful resources"`, `inurl:links <topic>`; keep live pages with several external links.
- **Fresh feeds**: new-backlink alerts on the top 3-5 competing URLs; mention alerts (brand, "+competitorA +competitorB -you", competitor reviews); free: Google Alerts.
- **Relationships**: organisations the business belongs to or sponsors (`rel="sponsored"` if paid), non-competing partners, podcasts, journalist-request services, "best <offering>" listicles with a real reason to be included.
- Run operator searches by hand or use a licensed data API: scraping Google results in bulk is "machine-generated traffic" under Google's spam policies.
- Keep a prospect sheet with state (contacted, date, outcome) so nobody is pitched twice; weekly loop design: `marketing-skills:marketing-loops`.
- Output: prospect sheet segmented by linkable point (one segment = one reason to contact).

### Step 7. Vet prospects
- Level 1, metrics: third-party strength scores as a first filter only (Google: no tool sees its ranking systems); organic traffic and its trend (a cliff = penalised site or link seller).
- Level 2, relevance: site and page on topic; local relevance for local businesses; drop other-language and off-topic pages.
- Level 3, pitch validity: the page still says what your pitch claims and returns 200 (crawl in list mode with a "contains" search, or open each page).
- Prefer new referring domains, editorial in-body placements, pages with traffic, pages with few outbound links.
- Drop link sellers (off-topic, "highly contextual", no traffic, spammy inbound links, price lists), sitewide/footer placements, repurposed expired domains (topic changed versus Wayback history), anyone demanding payment, swaps or a required followed link.
- Output: each row Ready / Disqualified with a reason.

### Step 8. Contact and pitch (owner approves before anything is sent)
- Contact the editor or the author who can change the page; then content manager; generic inbox last; small sites: the owner. Finder-tool addresses are guesses; verify before sending; for small local organisations the contact page or a phone call beats tools.
- Follow anti-spam law where you send (e.g. CAN-SPAM, GDPR/PECR, Australia's Spam Act 2003): identify the sender, keep it relevant and individually addressed, offer an opt-out.
- One template per segment, written first as a real email to one real person. Five parts: honest specific subject → why you're writing → why it helps their readers → the offer (your page in their anchor language; for broken links the exact location plus a screenshot) → one soft question. Give before asking; one follow-up at most, adding value; decline swaps and payment requests.
- Sniper (hand-picked, personal) for hard links and local campaigns; hybrid (personalised per segment) for scale; never shotgun or automated sequences.
- If AI drafts: encode the owner's voice and rules, preview every merge field, a human reads and sends every email.
- Output: draft batch for owner approval, then a sent log (segment, contact title, date, outcome).

### Step 9. Digital PR (press links and mentions)
Follow `references/digital-pr.md`: owned press page first; inbound press requests (reply under ~200 words, early, never demand a link); 20-40 scored journalists and a pitch quality bar; real data stories; podcast prep; press releases only for real news (Google names optimised anchors in distributed press releases as link spam). Every account, pitch and business fact needs owner approval. Full PR programmes: `marketing-skills:public-relations`.

### Step 10. Verify, log and measure
- When a link goes live, verify it (Step 3) and log it: `seo-auditor.mjs log <id> <yyyy-mm-dd> other "Link: <site> -> <page>" <target url>`.
- Outreach as experiments: ~50 emails per approach, measure link conversion, change one thing, send the next 50. Low opens → fix addresses and subjects; low clicks → vet better, state what's new; low replies → ask for an opinion, not a favour.
- Measure per target page: new referring domains (verified), position and clicks for its queries (Search Console, before/after windows of equal length), referral visits and enquiries (analytics), and for PR placements the branded-search change. Report AI citations only from real platform checks; otherwise "NOT MEASURED".
- Output: per-tactic conversion table, per-page results, next batch plan.

### Step 11. Monitor and keep the profile clean
- **Spam links nobody on the team built (2026-12-23):** they sit on other people's sites and can't be deleted from yours. Google's help page says to disavow only with a considerable number of spammy links *and* a manual action, or one that is likely. Check Manual actions; if it's clean, leave them. Before saying "the site is clean", search the live pages and the code for the domains, since people sometimes mean links on their own pages.
- Weekly: new and lost referring domains (verify before reporting); ask strong sites with brief mentions for a fuller mention.
- Monthly profile audit with `references/profile-audit.md`: label every metric with its source and confidence; give a health score only when 4 of 7 factors have data, else "INSUFFICIENT DATA (x/7)".
- Anchors: mostly brand, naked URL and titles is healthy. Review prompts (heuristics, not Google numbers): any single exact-match commercial anchor above ~20%, exact match above ~15% of the whole profile.
- Velocity red flags: 10x the normal weekly new links; 50%+ lost in a month; 3+ months with none; all new links from one TLD or country. Line them up with Google's spam and core updates (`google.md` section 6), Manual Actions and your change log.
- Outbound: broken targets, unknown domains (link injection or contributors selling links), unqualified paid or affiliate links.
- Disavow only after a manual action for unnatural links or for a scheme the site took part in; Google's systems remove the effect of spammy links, and after a link spam update the lost benefit doesn't return. Never disavow on a toxicity score. Disavowing is an owner decision.
- Keep earning links steadily to competitive pages; a launch spike followed by nothing tends to fade.
- Agencies: a "#1 on Google" promise or an "X links a month" package is a red flag (Google video: Google, 2020; Erika Varangouli et al., 2024); get the list of links built and audit it (techniques F4).

## 3. By site type

### Local service business
- Links are rarely the first lever for map-pack queries; do Steps 2-4 first and hand profile, reviews and citations to `master-seo-local`. Point each real link at the service page that should rank; don't chase DR or referring-domain counts (claude-seo's "< 20 RDs = critical" doesn't apply; judge per query).
- Best sources: unlinked mentions of name/phone/address; organisations the business belongs to or sponsors (`sponsored` if paid); non-competing local partners (genuine referrals, no swap pages); local "useful links" pages (council, community, safety, schools, clubs); local press via press requests and corrections; local podcasts/radio; "best <service> in <city>" listicles with a real reason to be included; link intersect against local competitors.
- Citations and social profiles prove the business is real to customers and Google, but count them as listings, not link value (Google: low-quality directory links are link spam; profile-page links don't signal importance).
- Assets: a genuinely useful checklist or guide, or a local facts page from official dated sources; never invented numbers.
- Internal: one service-topic hub with two-way links between guides and service pages; descriptive anchors; no cloned per-suburb pages (doorway abuse) and no exact-match anchor building.
- Link the website, Business Profile, review profiles and social pages to each other and list them in Organization `sameAs` (techniques C26).
- Outreach style: sniper, often by phone or the contact page.

### SaaS / software
- Strongest fits: original product/usage data and annual reports with a citable stats page; data studies with partners; free tools and listing pitches on "best X tools" pages; dead-tool replacement outreach; competitor-review and "intruder" alerts; partner prospecting from sites already linking to you; search ads to seed a stats page (measure cost per decent link).
- Free trials or accounts given to reviewers: no link condition, disclosed, links qualified (Google names product-for-link exchanges).
- Internal: blog and data pages link to feature, integration and pricing pages; `/vs` and `/alternatives` index pages link every comparison page and back (marketing-skills). Software directories and launch platforms: `marketing-skills:directory-submissions` (no DR-building tiers).
- At volume: the AI-assisted pipeline (prospect → vet → draft) with a human sending.

### Global content site / blog
- Strongest fits: stats and "be the source" pages, skyscraper (only clearly better, not just longer), broken link building, outdated-stat outreach segmented by stat, broadcasting each piece to an email list and social, podcasts and pre-outreach.
- Hubs: pillar + subpages with reciprocal links; curated "best posts" hub; power pages feeding new posts.
- Guest writing only for audience reach on closely related sites; branded or naked-URL self-links; accept the host's `rel`; never pay or trade.
- Syndication: publish first on your site; syndicate an excerpt or a copy with a canonical back.

### E-commerce
- Strongest fits: real customer-service stories and fast hands-on product testing that earn press naturally; listicle inclusion for products (no payment); original buying data or surveys; images licensed for attribution.
- Internal: breadcrumbs with BreadcrumbList; related/sibling blocks across categories; homepage links to priority and seasonal categories before the season; guides linking to category and product pages with descriptive (brand/model) anchors; faceted URLs not linked in crawlable form unless they should rank.
- Product samples to reviewers: no link condition, disclosed, links qualified.

### Affiliate
- Commercial roundups rarely earn links: use the middleman method from informational and data pages, and link priority roundups from the homepage.
- For competitive commercial topics the roundup itself needs links: make it clearly better (hands-on testing, video, original photos, expert input) and promote it.
- Qualify affiliate links (`rel="sponsored"`), including JS-inserted ones, and never hide them behind JS redirects or cloaking (Google video: John Mueller, 2021); Google accepts affiliate links "treated appropriately" and original added value.
- Highest-risk group for PBNs, bought links and redirected expired domains; affiliate sites have lost most of their income to link-spam updates (presenters' anecdotes). Don't.

## 4. Checklists

### Before building any link
- [ ] Target page chosen for business value + traffic potential, not already #1
- [ ] SERP link gap checked; verdict is "links", not "content/intent/local"
- [ ] Page is pitch-worthy (genuinely better, fresher or the original source)
- [ ] Internal links already point to it from strong related pages
- [ ] Broken, lost and unlinked links reclaimed first
- [ ] Manual Actions and Security Issues reports are clean

### Prospect row is Ready when
- [ ] Site and page are relevant (topic or location)
- [ ] Organic traffic exists and has no cliff drop; domain not repurposed
- [ ] Page still contains what the pitch refers to; returns 200
- [ ] Never linked to us before (new referring domain)
- [ ] Contact is the person who can edit the page; address verified
- [ ] No payment or product-for-link involved; a link swap or badge-for-link only with the owner's explicit yes (see Launch directories and swaps below)

### Outreach email
- [ ] Real reason to contact stated in line one; specific, honest subject
- [ ] Value to their readers, not to us; soft one-line question
- [ ] No invented results, flattery or "long-time reader" claims
- [ ] Merge fields previewed; owner approved the batch; a human sends
- [ ] Sender identified and opt-out offered as anti-spam law requires
- [ ] At most one follow-up, adding value
- [ ] Sent folder and the send log checked first, so nobody gets the same pitch twice; bounces logged and the address replaced

### Internal linking (per new or target page)
- [ ] At least one internal link in (Google's floor); important pages ≥ 3 (heuristic)
- [ ] 2-5 contextual links out to related pages we want to rank
- [ ] Linked from its hub and back to the hub; within 2 clicks of the pillar
- [ ] Descriptive, natural anchors; no "click here"; no keyword cramming
- [ ] `<a href>` to the canonical, final URL (no redirect, no fragment); present in rendered HTML
- [ ] Informational pages link on to the relevant money page
- [ ] Change logged and dated for review

### Monthly link hygiene
- [ ] New/lost referring domains reviewed and verified
- [ ] Broken backlinks redirected; broken outbound links fixed; no internal links to redirects
- [ ] Anchor mix reviewed against the heuristics
- [ ] Unknown outbound domains investigated; paid/affiliate/UGC links qualified
- [ ] Velocity red flags checked against Google's update dashboard
- [ ] Alerts (brand, competitors, topics) reviewed and acted on within days


### Launch directories and swaps (2026-11-23)
- Check the link yourself before submitting: open two or three product pages on the directory, find the product's own "Visit" link (it usually carries `?ref=<directory>` or `utm_source`) and read its `rel`. Directories' own "dofollow" claims and listicles are often wrong or paywalled.
- A listing counts only when the link is followed **and** the page it sits on can be indexed: read `rel` on the product's own link, then the robots meta and the `X-Robots-Tag` header. Many listing pages are noindex until launch day, so check that day and a month later.
- Choose the target page before submitting, because some directories lock the website address. A badge on every page is a site-wide followed link given in return: keep badges off, or on one page. Links that were paid for should carry `rel="sponsored"` or nofollow (Google's spam policies).
- Verified dofollow on product pages on 2026-11-23: Fazier, Uneed (keeps the link only with enough upvotes, per reports), LaunchIgniter, makers.page, StartupBase (mostly), LaunchVault, LaunchScaler (followed link from launch day once its badge is on the site; free launch needs the badge within 3 days). Mixed: DiscoverLaunches. Nofollow: DevHunt, Product Hunt, TinyLaunch, AlternativeTo. JavaScript-rendered, check in a browser: BetaList, Peerlist, Shipstry, LetsLaunch.
- A badge-for-link listing is a reciprocal link: fine in small numbers when the owner agrees. Put the badge in the footer as a lazy image with no script.
- Link swaps (owner allowed 2026-11-23 after hearing that Google lists excessive link exchanges as a link scheme): only a few, only on-topic sites, only pages whose outbound links are already dofollow, and our side goes into a post where their page helps the reader. Never a partner or links page. Reject programmatic tool farms and sites whose outbound links are mostly nofollow/sponsored.

### Statistics pages that earn citations (2026-10-31)
- Writers and AI assistants look for a fresh number to quote. Target "[topic] statistics [year]" searches, collect 50+ figures from original sources only (government reports, company filings, research; never other roundups), open with 10–12 one-line key stats, use question headings with one-line answers, give every stat its source (publisher, date, link) and refresh yearly with a visible updated date. Only publish figures verified at the source; this is a link-earning asset, not a place for estimates.

## 5. Avoid / outdated (with dates)

| Avoid | Why (date) | Do instead |
|---|---|---|
| Buying links, PBNs, paid placements that pass ranking credit, "link packages" | Link spam (Google spam policies, updated 2026-08-28) | Earned tactics; label paid placements `rel="sponsored"` |
| Optimised anchors in guest posts, articles or press releases on other sites; guestographics; "guest post updates"; upside-down guest posts | Named link spam in Google's current policy | Write for audience reach; branded anchors; accept host `rel` |
| Products, services or samples in exchange for a link | Named link spam | Give with no link condition; disclose; qualified links |
| Requiring a link for a badge, award, listing, sponsorship or in terms of service | Named link spam unless the other site may qualify it | Offer without a link condition; accept `sponsored` |
| Keyword-rich footer/template credits across sites; links in distributed widgets or embeds | Named link spam | Plain branded credit, qualifiable attribution |
| Paid link insertions / "niche edits" into existing indexed pages with real traffic, sold as "safest backlink, never penalised" (Instagram reel, 2026-11-06) | Google's link spam policy names "exchanging money for links, or posts that contain links" and paid articles whose links pass ranking credit; paid links are fine only with rel="sponsored"/"nofollow", which removes the ranking benefit. The traffic/indexed/authority checks in the reel are real quality signals for choosing a host, not a safe harbour | Ask, unpaid, to be added to existing pages where you genuinely belong (unlinked mentions, local resource pages, partners, "best <service> in <city>" lists with a real reason); accept the host's rel; paid placements as sponsored |
| Excessive link swaps, partner pages for cross-linking, "I'll link you from my guest posts" | Named link spam | Natural references; relationships without conditions |
| Low-quality directory, bookmark, article-directory and profile campaigns; DR targets for listings (marketing-skills tiers) | Named link spam; DR is third-party | Only directories customers use or that are edited |
| Buying expired or third-party domains to redirect their links | Expired domain abuse (policy since March 2024) | Reclaim and consolidate your own pages |
| Sponsored posts on news or authority sites to rank ("parasite SEO") | Site reputation policy (March 2024; clarified 19 Nov 2024; EEA enforcement changed 30 Aug 2026) | Be a journalist source; corrections and expertise |
| "Parasite SEO without touching your site" five-step reels (Instagram reel 2026-11-10): "best X 2027" pages before the year starts; a Gamma deck "for every search in your space" with your link inside | Google spam policies (checked 2026-11-10): third-party content breaks the site reputation policy "only ... if [it] is published on a host site mainly because of that host site's already-established ranking signals"; many pages made "for the primary purpose of manipulating search rankings" is scaled content abuse. A next-year title before the facts exist is fake freshness | Keep the reel's honest steps: answer-first articles on platforms you own (LinkedIn, Facebook page); one disclosed, helpful reply per real Reddit thread; one genuine dataset on Zenodo when you have real data (Step 8 in master-seo-ai-search). Refresh a year in a title only after re-checking the facts; the SEO Auditor's `title_year_ending` notice lists those titles every Nov-Dec |
| Bulk-scraping Google results (scraper extensions, scripts, automated rank checks) | "Machine-generated traffic" under Google's spam policies and ToS | Manual operator searches or licensed data APIs |
| Manufacturing mentions for AI answers (seeded posts, undisclosed paid listicles) | Google AI optimization guide (2026-07-10); spam policies apply to AI responses (May 2026) | Earned mentions and PR |
| Comment, forum, profile and Reddit link-dropping; self-placed platform links | Spam; optimised forum signatures are named link spam | Genuine participation for readers |
| Dropping your URLs on social sites "for SEO" | Google treats big social platforms' links as nofollow (Google video: Gary Illyes, 2021) | Share for the audience; earn links from real sites |
| Wikipedia link insertion | Wikipedia conflict-of-interest and spam rules | Become the source others cite |
| Copying every link of the #1 page | Mass profile copying becomes a scheme | Pursue only replicable, relevant editorial links |
| Exact-match anchor building or cloned per-area pages to "fix" rankings | Link spam / doorway abuse | Diagnose anchors; build only genuinely distinct pages |
| "No over-optimisation penalty for internal anchors" | Google: keyword stuffing in anchors violates spam policies | Descriptive, natural anchors |
| Nofollowing internal links ("PageRank sculpting") | Google: use robots.txt disallow or `noindex` for own pages | Link only where it helps readers |
| "302 redirects lose PageRank" | No redirect type loses PageRank (Google video: Google, 2023; John Mueller, 2022) | Choose 301/308 or 302/307 by meaning; fix chains |
| Redirecting many dead URLs to the homepage | Treated as soft 404s (Google site-move doc, 2026-08-20) | Closest relevant page, or 404/410 |
| "Nofollow passes nothing" / "nofollow is as good as followed" | Google's docs (2025-12-10): qualified links generally not followed; "hint" wording is from 2019 | Prefer followed editorial links; value nofollow for visits and mentions |
| Disavowing immediately, on a toxicity score or a ratio (claude-seo's 10% rule) | Google's systems remove spam links' effect (spam updates doc) | Disavow only after a manual action or a scheme you joined; owner decides |
| Waiting for a "Penguin refresh" | Penguin retired into core ranking in 2016; link-spam-update losses don't return | Check Manual Actions; earn real links; improve content |
| ".edu/.gov/.org links are extra powerful" (videos, claude-seo TLD scoring) | Myth; Google doesn't confirm | Judge on relevance, authority, placement |
| Treating DR/DA/UR or a "toxicity" score as a goal or a Google signal | Third-party estimates; no tool sees Google's systems (2026-06-05 guidance) | Aim real links at pages that should rank |
| Shotgun outreach and automated multi-step sequences | Spams people, burns domains, anti-spam law | Sniper or hybrid; one value-adding follow-up |
| HARO as it was | Original service closed Dec 2024; name later revived by another operator | Check which press-request services are active |
| Link roundups as a main tactic | Rare now (dated, not against guidance) | Listicle inclusion, pre-outreach |
| PageRank toolbar, DMOZ, Open Site Explorer, Clearbit Connect, "who tweeted", Google num=100 (removed 2025) | Retired or changed tools | Current backlink tools, Search Console, crawlers, manual operators |
| Scraping personal emails at scale via social footprints | Privacy and anti-spam risk | Contact pages and verified business addresses |

## 6. Automation and hand-offs

**SEO Auditor bridge** (optional; never required; it never starts paid backlink, keyword or AI-visibility runs):
- `node <skills>/master-seo/scripts/seo-auditor.mjs projects` · `report <id>` · `audit <id> --wait` · `gsc <id>` · `issues <id>` (broken internal links, redirect chains, links Google can't follow, links to redirects, sitemap orphans, one-link and over-3-click pages, `?parameter` copies, nofollowed internal links, articles with no money-page link)
- `offpage <gsc-links.csv> [--site host]`: free off-page audit. Search Console → Links → External links → Export ("Top linking sites" or "Latest links"); sorts linking sites into listings, likely link-network spam and editorial, and leads with the verdict (too few links vs bad links). Run it first when rankings stall: a local site with a handful of linking sites needs earned listings, partners and press, not a disavow (SS 2026-11-06: 2 linking sites vs competitors' 34-205).
- `links <id>` (strongest pages, unlinked targets with suggested sources, hub gaps) · `lost <id>` (redirect suggestions) · `decay <id>` (pages Google shows for nothing) · `changes <id>` (impact of logged changes)
- `log <id> <yyyy-mm-dd> <links|redirect|new-page|other> "<summary>" <url> [url...]`
- When a check here had to be done by hand because the tool lacks it (link verification, anchor-mix review, velocity flags, prospect state), note it as a feature idea for the tool. Open ideas from the Google video notes (2026-10-27): outbound comment/forum/affiliate links without `ugc`/`sponsored`/`nofollow` (raw and rendered DOM); generic anchors ("click here" in several languages); tracking parameters on internal links; important links present only after rendering; language switchers not built from `<a href>`; PDFs without a link back to the site; backlink exports split by `rel`; Organization `sameAs` versus the profiles the site links; anchor review of a domain before buying it.

**Free fallbacks when the tool isn't running**: Search Console (Links report, Performance, Pages > Not found, Manual Actions, Security Issues, URL Inspection live test for rendered links and crawl dates); Bing Webmaster Tools (backlinks); Ahrefs Webmaster Tools (free, own site); Screaming Frog (free to 500 URLs); Rich Results Test (BreadcrumbList); PageSpeed Insights only if link work touches templates; Google Alerts; Google operators by hand (`site:`, `intitle:`, `inurl:`, quotes, `-site:`); archive.org; Google Search Status Dashboard.

**Hand-offs** (optional helpers):
- `master-seo-local` (Business Profile, citations, reviews), `master-seo-content` (asset writing), `master-seo-keyword-research` (link-intent topics, clustering), `master-seo-technical` (redirect rules, crawlability), `master-seo-ai-search` (mentions and AI visibility), `master-seo-measurement` (change log, reporting).
- marketing-skills: `public-relations` (full PR, crisis, newsjacking), `directory-submissions` (software products only), `community-marketing`, `co-marketing` and `referrals` (partner programmes; owner approval), `marketing-loops` (recurring prospecting/mention loops), `copywriting` / `copy-editing` (asset and pitch copy), `free-tools` (calculators as link assets), `cro` (asset pages that should convert), `site-architecture` (navigation and breadcrumbs).
- claude-seo: `seo-backlinks` (free-source profile report with confidence labels), `seo-cluster` (hub-and-spoke link matrix), `seo-dataforseo` (paid backlink data; budget applies), `seo-drift` (catch template changes that drop links), `seo-local` / `seo-maps` (local link signals).
- Other installed: `internal-linking`, `link-prospecting`, `competitor-analysis`.

## 7. Ask the owner (never decide alone)

- Sending any outreach, pitch or press reply; creating accounts on directories, press platforms or outreach tools.
- Spending: paid backlink data, outreach tools, sponsorships, paid listings, search ads for link bait, sample products.
- Business facts used in pitches, press pages, case studies or data stories; customer names, photos or data (written consent needed).
- Deleting pages, merging pages, sitewide redirect changes, disavow files, buying domains.
- Partnerships, referral programmes, co-marketing and any reciprocal arrangement.

## 8. Honesty rules

- Never fabricate data, statistics, reviews, testimonials, credentials, prices, case-study results, coverage, backlinks or outreach results. Stats assets use real, sourced, dated figures only.
- Never claim a link exists or will be placed before it is verified live in the page HTML.
- Treat every figure from the videos and third-party skills as a claim: "Ahrefs reports...", "Brian Dean says...", "claude-seo cites...". Never present them as benchmarks.
- Ahrefs tools on the Ahrefs channel and Backlinko/Exploding Topics on Brian Dean's are the presenters' own products: treat their recommendations as promotional and name free alternatives. Third-party scores (DR, DA, toxicity, health) are estimates.
- Don't license, publish or pitch content the site doesn't own (e.g. customer photos) and don't share customer data with prospects.
- Report AI citations or visibility only from real platform evidence; otherwise "NOT MEASURED".

## 9. References

- `references/google.md`: what Google's documentation and Search Central videos say about links, with URLs and last-updated dates.
- `references/techniques.md`: all 142 techniques (A fundamentals, B assets, C prospecting, D vetting/outreach, E reclamation, F monitoring, G internal linking, H use with care, I avoid/outdated), each with steps, Best for, Currency and sources.
- `references/profile-audit.md`: backlink data sources and confidence, verification, health score gate, anchor and profile heuristics, toxic patterns, velocity flags, disavow rule.
- `references/digital-pr.md`: press page, press requests, journalist pitching, data stories, podcasts, PR measurement.
- `references/claims.md`: attributed numeric claims from videos and third-party skills, with Google checks.
- `references/changelog.md`: what changed in the 2026-10-26 upgrade and the 2026-10-27 second pass.
