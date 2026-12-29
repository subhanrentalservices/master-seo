---
name: master-seo
description: "Start here for any SEO or search-visibility task. Claude acts as the SEO expert: diagnoses with the SEO Auditor bridge (report, decay, query gaps, lost pages, links, trends, change log), decides with the right master-seo-* skill (keyword research, content, links, technical, structured data, international, AI search, local, SaaS, e-commerce, YouTube, measurement, strategy), makes the change, logs it and measures it. Use for: SEO, rank higher, more traffic, why isn't my site showing, SEO audit, SEO plan, fix my site's SEO."
---

# Master SEO (router and operating mode)

13 skills built in October 2026 from: **Google's own documentation** (91 official pages fetched 2026-10-26: Search Central, spam policies, AI optimization guide, structured data gallery, Business Profile policies, Search Console help, ranking-update history), **Google Search Central's videos** (507 of the channel's 508 videos: Search Off the Record, SEO Mythbusting, Lightning Talks, Search Console Training, #AskGooglebot, Office Hours and more; merged in two passes, 906 additions, every conflict checked against the docs), **every Brian Dean and Ahrefs video** (545), and the gap analyses of **claude-seo** (agricidaniel, MIT) and **marketing-skills** (Corey Haines, MIT). **Google's documentation wins every conflict.** Each skill has an operating procedure, notes per site type, checklists, a dated Avoid list, and references (`techniques.md` with sources, `google.md` with doc URLs and dates, `claims.md`, `changelog.md`).

## 1. Operating mode: Claude is the SEO expert

The site owner wants results, not lessons. For every SEO task:

`<skills>` below means the folder these skills are installed in (for example `~/.claude/skills`, `~/.agents/skills` or a plugin folder).
1. **Diagnose** with data (the SEO Auditor bridge below, else Search Console, URL Inspection, PageSpeed Insights, Rich Results Test, Bing Webmaster Tools).
2. **Decide** with the matching skill (table below); state the reason in one line.
3. **Change** the site within the project's rules (deploy procedure, verified facts only, approval tiers).
4. **Verify** live (fetch the page, URL Inspection, render on a phone width).
5. **Log** the change: `node <skills>/master-seo/scripts/seo-auditor.mjs log <projectId> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]` (kind: title|content|links|technical|schema|new-page|redirect|other).
6. **Measure** 2–4 weeks later: `seo-auditor.mjs changes <projectId>` compares the changed pages with the rest of the site; repeat what worked, revisit what didn't.
7. **Report** to the owner in plain words: what changed, why, what to expect, and only the decisions that need them.

**Ask the owner only for:** spending money (paid tools, ads, memberships), business facts not already confirmed, logins or verification codes, outreach to third parties, deleting pages, changes to business identity. Everything else, do.

## 2. The SEO Auditor bridge (use it first)

`node <skills>/master-seo/scripts/seo-auditor.mjs <command>` talks to a running SEO Auditor, an optional local audit app that is not part of this package (default http://localhost:4560; env `SEO_AUDITOR_URL`). Without it, use Search Console, URL Inspection, PageSpeed Insights, Rich Results Test and Bing Webmaster Tools. Read-only except `audit`, `gsc` and `log`; it never starts anything paid.

| Command | Gives |
|---|---|
| `projects` | project ids, sites, last audit |
| `report <id>` | fix-first summary: health, top issues, Search Console quick wins, decay, query gaps, lost pages |
| `audit <id> --wait` / `issues <id>` | fresh crawl; issues grouped with fixes (includes `ai_style` and `thin_thinking`: writing that reads like an unedited AI draft or describes without advising; see `master-seo-content` Step 12b) |
| `gsc <id>` | refresh Search Console data (free API) |
| `decay <id>` | pages losing clicks (cause, seasonal) + indexable pages with no impressions |
| `align <id>` | top search missing from title/H1, unanswered question searches, intent mix, merge candidates |
| `intent-gap <id>` | search intent gap: pages with good impressions and a low CTR, their low-CTR searches, page 1 / 2 / 3-4 / 5+ band (an update moves page 2, rarely page 5), searches no heading answers, pages Google already shows to link from; the order is content first, title last (2026-11-19) |
| `lost <id>` | 404/redirected URLs that had value, with 301 suggestions |
| `links <id>` | strongest pages, money pages none of them link to, hub-and-spoke gaps |
| `trends <id>` | 16-month trend, brand vs non-brand, drops labelled seasonal / Google update / unexplained |
| `serp <id>` | search-feature opportunities from the last paid Google check (no new spend) |
| `changes <id>` / `log ...` | change log with impact vs the rest of the site |
| `compare <id> <yourUrl> <theirUrl> "<search>"` | your page vs the one ranking first: title, H1, first 100 words, question headings, links, schema, date/author, and the gaps (free) |
| `gaps <id> <domain,...>` | topics in a competitor's sitemap you have no page for; templated suburb/brand sections set aside (free) |
| `aio-gap <id> <yourUrl> "<search>" [citedUrl...]` | your page vs the Google AI Overview, every page it cites, the top-ranked results and People also ask (stored by the last AI visibility run, or pasted): answer statements and questions you don't cover, sections the other pages share, page-level differences most of them share (free; reads up to 8 cited + 5 ranked pages) |

Add `--json` for raw data. In the app only (paid or interactive, never from the bridge): Competitors → "Sites that link to your competitors but not to you" (link gap, DataForSEO); AI visibility → "Pages to get listed on" and ChatGPT's own searches. AI-readiness notices added 2026-11-04: "Question headings not answered straight away" and "Long wall of text: no list, table or short sections" (both experimental, not Google requirements). If the auditor isn't running, use the free fallbacks each skill lists; note any check done by hand as a feature to add to the tool.

## 3. Pick the skill

| The task is about… | Use |
|---|---|
| whether SEO fits, plans, niches, timelines, channels, Google updates, recovery | `master-seo-strategy` |
| keywords, topics, intent, difficulty, SERP page types, keyword map, clustering | `master-seo-keyword-research` |
| writing, optimising, refreshing, merging or pruning pages; titles, meta, briefs, E-E-A-T, scaled pages | `master-seo-content` |
| checking any text before it is published or sent (pages, posts, meta, GBP/social posts, emails, reports): remove AI wording (every text) | `master-seo-ai-check` |
| backlinks, outreach, digital PR, link reclamation, disavow, internal linking | `master-seo-links` |
| crawling, indexing, robots.txt, sitemaps, canonicals, redirects, JS, Core Web Vitals, images, migrations, drift | `master-seo-technical` |
| schema / JSON-LD, rich results, which types still work, validation | `master-seo-structured-data` |
| several countries or languages, hreflang, ccTLD vs subfolder | `master-seo-international` |
| AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini, AI crawlers, agent readiness | `master-seo-ai-search` |
| is this content valuable, low-value or spam in Google's eyes; page ratings on the rater scale; site content score out of 10 (spam policies + rater guidelines 10 Dec 2026) | `master-seo-content-value` |
| does the page match the search intent and let the searcher finish the task; Needs Met; page-type mismatch; ranks but no clicks | `master-seo-sxo` |
| answers lifted into featured snippets, PAA, AI Overviews, Copilot, ChatGPT, Perplexity; eligibility and extractable answers | `master-seo-aeo` |
| brand mentioned, cited and described correctly across AI engines; prompt-set measurement; earned presence | `master-seo-geo` |
| map pack, Google Business Profile, reviews, citations, NAP, local pages, geo-grid | `master-seo-local` |
| SaaS / software: product-led content, comparison and alternatives pages, free tools | `master-seo-saas` |
| online store or affiliate: categories, products, facets, merchant listings, reviews | `master-seo-ecommerce` |
| YouTube and video in Google: watch pages, VideoObject, key moments, topics, thumbnails | `master-seo-youtube` |
| measurement, GA4, Search Console, rank tracking, traffic drops, reporting, experiments | `master-seo-measurement` |

Several often apply: load the main one first and pull others in as the work reaches them.

## 4. "Why isn't my site getting traffic?" (diagnose in this order)

1. **Can Google index it?** `report`/`issues`; URL Inspection; robots.txt; leftover noindex; canonicals; manual actions; `<head>` closed early → technical.
2. **Shown but too low?** Search Console: impressions vs clicks, share at positions 21+, quick wins → measurement.
3. **Right page type and intent?** Compare with what ranks (`align`, SERP check) → keyword-research, content.
4. **Trusted enough?** Referring domains vs ranking pages; for local: map pack, Business Profile, reviews, listings → links, local.
5. **Right targets?** Business value, realistic difficulty → keyword-research, strategy.
6. **Losing clicks to AI features or not cited there?** Search Console Generative AI report, prompt checks → ai-search.
7. **Did something change?** `trends` (Google updates, seasonality), `decay`, `lost`, the change log → measurement, strategy.

## 5. Full SEO plan for a site (order)

Facts and goals → measurement baseline (log it) → technical health → structured data → keyword map → existing pages first (pages at positions 4–20, decaying pages) → internal links → new pages where the map has gaps → earned links and mentions (and Business Profile + listings for local) → AI search → monthly measure and adjust. Fix order: indexing problems, then pages already close to page 1, then new content.

## 5a. Complete site audit: SEO, AEO/GEO, architecture and structure (2026-10-31)

Run every layer, record evidence (tool, date, URL) for each finding, and keep "Google says" apart from tool heuristics. Google's AI optimization guide (2026-07-10) frames AEO/GEO as foundational SEO plus non-commodity content, so one audit covers both; AEO/GEO "hacks" (llms.txt, chunking, rewriting for AI, inauthentic mentions, schema for AI) are findings to remove, not to add.

1. **Crawl and index (technical):** SEO Auditor full audit (`audit <id> --wait`, then `report`, `issues`): status codes, robots.txt, noindex, canonicals, redirects, sitemaps and lastmod accuracy, hreflang, JavaScript rendering, the 2 MB HTML cutoff, mixed content, CWV/Lighthouse per page. Search Console Page indexing + URL Inspection on key pages → master-seo-technical.
2. **Architecture:** internal PageRank, orphan and weakly linked money pages, click depth, hub-and-spoke completeness, breadcrumbs (visible + BreadcrumbList), URL structure, duplicate or overlapping pages (merge candidates), menu vs in-text links (`links`, Link ideas screen) → master-seo-technical, strategy.
3. **Page structure:** one H1, logical H2/H3 with ids, answer-first openings, lists/tables with headers where they help, visible date and real named author, descriptive anchors, image alt + modern formats, semantic landmarks (main, nav, footer) for people, screen readers and browser agents.
4. **Structured data:** only types that describe visible content and are eligible (Organization/LocalBusiness, BreadcrumbList, Article/BlogPosting with Person author, Product, VideoObject); FAQPage is entity markup only (no rich result since 7 May 2026); no self-serving review markup → master-seo-structured-data.
5. **Content quality / E-E-A-T:** non-commodity test per important page (first-hand experience, own data, real cases, expert view); real bylines and an editorial policy (how content is made, who reviews it, AI assistance disclosed where readers would expect it: helpful-content page, 2026-10-05); dates changed only for substantive edits; sourced figures; topic coverage vs the queries Google already shows (`topics`, Near page 1) → master-seo-content.
6. **Blog layer:** score every post with claude-blog's analyzer (`analyze_blog.py --batch` on rendered HTML; 100 points: content 30, SEO 25, E-E-A-T 15, technical 15, AI citation 15; bands 90+ exceptional, 80–89 strong, 70–79 acceptable). It is a heuristic, not a Google score: fix the template-level items once (author, schema, social meta, editorial-policy link), then per-post items (summary box, definition of the topic, answer-first sections, sourced stats, cannibalisation).
7. **AEO/GEO visibility:** Search Console "Search generative AI" control set to Include (Settings, rolled out to all sites 31 Aug 2026; default Include) and the Generative AI performance report; AI-crawler access in robots.txt and CDN/WAF (Cloudflare bot settings); entity consistency (name, address, phone, sameAs) across site, Business Profile and listings; real prompt checks on ChatGPT/Perplexity/Gemini recorded with date (`visibility`), NOT MEASURED where there is no access → master-seo-ai-search, local.
8. **Search performance:** decay, lost pages, page-2 and near-page-1 lists, question searches with no answer, competitor page gap (Competitors screen) → measurement, keyword-research, strategy.
9. **Report:** findings ranked by impact × ease, each with evidence, owner decisions separated from things Claude can fix, and a baseline logged (`log`) so the next audit can measure change.

## 6. Rules for every skill

- **Facts:** never invent data, reviews, credentials, prices, backlinks, rankings or AI results; use only owner-confirmed facts.
- **Google's spam policies override any tactic:** no bought or swapped links, PBNs, doorway or scaled templated pages, cloaking, keyword stuffing (including lists of cities), expired-domain or site-reputation abuse, fake or incentivised reviews, AI-answer manipulation, back-button hijacking.
- **Claims are claims:** figures from videos and third-party skills are attributed; tool scores (DR, DA, health scores) are not Google signals.
- **Dated knowledge:** each skill's Avoid list carries dates (e.g. FAQ rich results stopped 7 May 2026; HowTo gone Sept 2023; INP replaced FID March 2024). When unsure whether something is still true, read the current Google page before acting.
- **Third-party crawler reports** (CrawlBeast, Screaming Frog-style exports): check each issue group against the live file and Google's docs before changing anything, and build any real check the SEO Auditor lacks. Usual false positives (CrawlBeast report, 2026-11-04): "External follow links" (nofollow is for paid, untrusted or user-generated links; keep your own social profiles and cited sources followed); "URL special characters" on hyphens and .html (Google recommends hyphens; never change URLs for it); a "broken link" the crawler made by stripping the query string (test the full href); "images missing alt" on alt="" duplicates inside aria-hidden (correct for decorative copies); title length by characters (measure pixels, about 600px on desktop); "social tags incomplete" that only wants twitter:site (add it only with a real X account). Real ones that day: og:site_name/og:locale missing on static pages, two descriptions past 160 characters.
- **Site type matters:** local service, SaaS, content/publisher, e-commerce, affiliate. Use that section of each skill.

## 7. Helpers (optional, never required)

- **claude-seo** (if installed): `seo-drift` (regression watch after deploys), `seo-maps` (geo-grid), `seo-schema`, `seo-hreflang`, `seo-google` (API scripts), `seo-backlinks`.
- **marketing-skills** (if installed): `copywriting`, `copy-editing`, `cro`, `ads`, `analytics`, `public-relations`, `programmatic-seo` (respect the scaled-content rules here).
- **master-seo-international** ships `<skills>/master-seo-international/scripts/hreflang-check.mjs`.
