# Backlink profile audit: data sources, scoring, red flags

How to measure a site's link profile honestly. Mostly from claude-seo (`seo-backlinks`, `backlink-quality.md`, `free-backlink-sources.md`, `verify_backlinks.py`), checked against Google's documentation. Every number here is a third-party heuristic: Google states none of them, and Google says no third-party tool sees its internal ranking systems (AI optimization guide, 2026-07-10). Use them to decide where to look, never as targets and never as a reason to disavow.

## 1. Data sources and how far to trust each

| Source | Access | What it gives | Confidence label (claude-seo) |
|---|---|---|---|
| Google Search Console > Links | free, own verified site | Top linked pages, top linking sites, top anchor text (sampled; Google's own view) | primary for your own site |
| Bing Webmaster Tools (UI or API) | free, own verified site | Inbound links with anchors; compare two properties in one account | 0.70 |
| DataForSEO / Ahrefs / Semrush / Moz paid indexes | paid | Full profiles, new/lost history, anchors, intersections | DataForSEO 1.00 (claude-seo's weight); others not weighted |
| Moz Links API | free key (card on file, not charged), about 2,500 rows a month, 1 request per 10 s | DA/PA, Spam Score, linking root domains, anchors, top pages; ~3-day lag | 0.85 |
| Verification fetch of a known linking page | free | Is the link still there, its anchor and `rel` | 0.95 |
| Common Crawl web graph | free, quarterly | Domain-level rank and host counts only; no anchors | 0.50 (never enough for a score on its own) |
| Ahrefs Webmaster Tools, free backlink checkers | free (own site / top ~100 links) | Samples | label as sample |

Rules (claude-seo):
- Label every metric with its source and confidence ("Moz (0.85)"). If two tools disagree, report both; prefer whichever index actually contains the verified link (resolution of the claude-seo vs master-seo conflict on "trust Ahrefs over Moz").
- Free data together catches a minority of raw links but most of the valuable ones, because strong links show up in samples; for small sites (under ~500 backlinks) free sources can show half or more of the meaningful profile (claude-seo estimates).
- Five biases in free data: popular sites are crawled more; row caps (100-1,000); own-site-only sources; no quality metrics in raw graphs; freshness lag.
- Referring domains matter more than raw link counts; the top 50-100 referring domains carry most of the weight (claude-seo).
- The SEO Auditor bridge never starts paid backlink runs; a DataForSEO backlink pull is a human decision in the app and counts against any paid-data budget (ask the owner).

## 2. Verify before you report

- Take a list of known linking URLs (GSC Links export, sponsor and membership pages, past press) and fetch each politely (1 request per second per domain). Report present / removed / moved, with anchor and `rel`. (claude-seo `verify_backlinks.py`)
- A link rendered only by JavaScript is "unverifiable", never "removed". "Not found" must say whether the page wasn't crawled, was below a threshold, or errored.
- Summary counts must match the verified list. Never report a link as live, or as won, until you have seen it in the page's HTML.
- Read `rel` from the anchor in the page body, not from HTTP headers (marketing-skills directory checks; its `curl -sIL | grep rel` shortcut reads only headers).

## 3. Profile health score (only with enough data)

claude-seo's seven factors and weights: referring-domain count 20%, domain quality spread 20%, anchor naturalness 15%, toxic share 20%, velocity trend 10%, follow/nofollow ratio 5%, geographic relevance 10%.
- Produce a number only when at least 4 of the 7 factors have data; otherwise print "INSUFFICIENT DATA (x/7)" and list the factors that do have data. A score built on thin data reads as poor health when it is really missing data.
- Report the score as a heuristic, next to the per-query verdict from SKILL.md Step 1, which decides what to do.

## 4. Profile-shape benchmarks (heuristics, review prompts only)

| Measure | claude-seo bands | How to use it here |
|---|---|---|
| Referring domains | > 100 good, 20-100 warning, < 20 critical | Ignore for local service sites and small niches: judge link need per query against the actual top 10 (SKILL.md Step 1). |
| Followed share | > 60% good, 40-60% warning, < 40% critical | Context only. Citations, social profiles and sponsorships are nofollow/sponsored by design; never ask anyone to drop `rel="sponsored"`. |
| Concentration | no domain > 5% of links (warning > 10%, critical > 25%); > 50 links from one domain = check for sitewide links | Sitewide footer/template links from unrelated sites are named link spam (Google). |
| Trend | decline > 20% per quarter = critical | Investigate lost links (Step 2 reclamation). |
| Country mix | should match the market; 80%+ from irrelevant countries suggests a network | Investigate; don't disavow on this alone. |

Anchor mix by site type, claude-seo's ranges (branded / naked URL / generic / exact match / partial match):
- Local service 45-60 / 10-15 / 15-20 / 5-10 / 5-10
- SaaS 40-55 / 15-20 / 10-15 / 3-8 / 10-15
- E-commerce 35-45 / 15-25 / 10-15 / 5-10 / 10-20
- Publisher 30-40 / 20-30 / 10-15 / 3-8 / 10-20
- Agency 40-50 / 15-20 / 10-15 / 5-10 / 10-15
- Generic flags: exact match above 15% of the whole profile, partial above 25%, branded below 15%.
Combined rule used in this skill: flag (a) any single exact-match commercial anchor above ~20% (Ahrefs videos) and (b) exact match above ~15% of the whole profile (claude-seo). Both are review prompts; the fix is never to build anchors.

## 5. Toxic-pattern catalogue (for diagnosis, not routine disavow)

Use when auditing an agency's past work, a sudden spike, or a site you might buy (claude-seo, aligned with Google's link-spam and hidden-link examples):
- **Definite spam**: pages with 10,000+ outbound links; domains with no indexed pages; domains under 30 days old with 100+ outbound links; the same exact-match anchor from 5+ unrelated domains; doorway pages; hacked-site injections (pharma, casino); known link networks/PBNs; sitewide footer or sidebar links from unrelated domains; spun auto-generated articles; domains with manual actions.
- **Likely spam (check by hand)**: sites where over 90% of links point out; foreign-language pages linking to your pages for no reason; expired or auctioned domains repurposed on a new topic; pages with 50+ outbound links; parked domains; reciprocal patterns across 10+ domains; thin Web 2.0 properties; article directories; guest-post networks; unrelated niches.
- **Monitor**: social bookmarking at scale; forum profiles; press-release syndication; coupon aggregators; generic directories; hidden anchors; cloaked pages; thin affiliate sites; comment links; nofollow-only domains.
- Repurposed domains: compare a prospect's registration age and history (Wayback) with its current topic; a sudden topic change is a red flag (claude-seo `domain_history.py`; Google's expired domain abuse policy).

## 6. Velocity red flags (claude-seo)

- New links at 10x the normal weekly rate: inspect the sources and anchors (possible negative SEO, a viral piece, or someone building links in your name).
- 50%+ of links lost in a month: check Manual Actions, a site removal, or a migration that broke URLs (Step 2).
- No new links for 3+ months: content is not attracting links; revisit Step 4.
- All new links from one TLD or one country at once: coordinated network activity.
- Line up spikes and drops with Google's confirmed spam and core updates (google.md section 6), the change log (`seo-auditor.mjs changes <id>`) and Search Console Manual Actions.
- claude-seo quotes 5-10 quality local links a month as a small-business consensus figure; it is not a Google number and not a target.

## 7. Competitor gap output (three buckets)

From any link-intersect tool or backlink API subtraction (claude-seo): domains linking to competitors but not you = opportunities (top 20 by relevance first, then authority); domains linking to both = existing relationships to keep warm; domains linking only to you = advantages to protect. From the competitor's top pages: 404 pages that still have backlinks (broken-link building, C14) and pages with zero backlinks that rank anyway (signals that links aren't the blocker for that query).

## 8. Disavow: when, and only when

- Google's position (spam updates doc): its systems remove the effect of spammy links. Most sites never need to act.
- Use the disavow tool only (a) after a manual action for unnatural links, or (b) for a link scheme the site itself took part in (paid or swapped links, a PBN, an agency's spam). claude-seo's "toxic links over 10% of the profile" and "evidence of negative SEO" triggers are prompts to investigate, not to disavow.
- Disavowing is an owner decision: explain what is being disavowed and why, keep the file in version control, and re-upload it to the new property after a domain move (Google docs: site moves, 2026-08-20).
- Never add a disavow file "just in case".
