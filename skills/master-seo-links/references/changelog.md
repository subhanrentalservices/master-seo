# Changelog: master-seo-links upgrade (REQ-044, 2026-10-26)

## 2026-11-23: launch directories, swaps, send log

Verified which launch directories give followed links on product pages (method and list in section 4). The owner allowed a few on-topic dofollow swaps and badge-for-link listings, so the Ready rule no longer bans them outright; it needs the owner's yes. Outreach checklist: check the Sent folder and send log first (a pitch to Replug had already gone on 7 Nov and was nearly sent again), log bounces.


Audit of every technique, rule, number and claim against Google's documentation (fetched 2026-10-26), Google Search Central video notes (batches 01-07), and the gap analyses against claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines).

## Counts

| | Count |
|---|---|
| Techniques before | 107 |
| Kept (unchanged or with small expansions; 6 expanded: C5, C23, F3, G1, I2, I13) | 83 |
| Corrected to match Google (marked `[corrected 2026-10-26]`) | 24: A1, A2, A3, A4, A13, C3, C13, C24, C26, E1, F1, F2, F5, G4, G5, G7, G8, H1, H4, H5, I3, I4, I12, I14 |
| Added techniques | 20: A14, A15, B12, C28-C32, E5, F6-F9, G10-G15, H6 |
| Added Avoid entries | 7: I18, I19, I20, I23, I24, I25, I26 |
| Moved to Avoid from existing techniques | 2: I21 (bulk-scraping Google results, from C3/C13), I22 ("no internal-anchor penalty", from G7) |
| Techniques after | 136 |
| Claims checked against Google (claims.md table) | 7 (1 confirmed, 4 contradicted or outdated, 2 relabelled as heuristics) |
| Claims added from claude-seo / marketing-skills | 15 bullet groups, all labelled as third-party |

## New files
- `google.md`: Google's position on links in 9 sections, with doc URLs and last-updated dates.
- `profile-audit.md`: claude-seo's data sources and confidence weights, verification rules, 4-of-7 score gate, profile and anchor heuristics, toxic catalogue, velocity flags, three-bucket gap output, disavow rule.
- `digital-pr.md`: marketing-skills' PR method (press page, press requests, journalist scoring, pitch bar, data stories, podcast prep, metrics) under Google's spam rules and owner approval.
- `changelog.md`: this file.

## SKILL.md
- Rewritten as an operating procedure (Steps 0-11): set-up with the SEO Auditor, diagnosis with a safety check, reclamation, link verification, internal linking with Google's rules, assets, prospecting, vetting, outreach (owner-approved), digital PR, verify-log-measure, monitoring.
- Added: exact SEO Auditor bridge commands (`report`, `links`, `lost`, `decay`, `issues`, `changes`, `log ... links|redirect|other`), free fallbacks, hand-off list, "Ask the owner" list, Avoid table with dates.
- Description rewritten (quoted, 517 characters) with PR, anchor, nofollow/sponsored, toxic-link and disavow triggers.

## Most important corrections
1. **Link attributes.** "nofollow/ugc/sponsored are hints since 2019" replaced with Google's current wording: qualified links "will generally not be followed"; `sponsored` preferred for paid links, `nofollow` still accepted; `nofollow` only for untrusted targets, never on every external link. Value nofollow links for visits and mentions, not ranking.
2. **Link-spam definitions.** Old "large-scale guest posting with keyword-rich anchors" and "contributed links should be nofollow" replaced with Google's current list (2026-08-28): optimised anchors in articles, guest posts or press releases; goods, services or products for links; links required by contracts or terms without qualification; widget and distributed footer/template links; low-quality directory and bookmark links. New Avoid entries I18, I19, I23.
3. **Site reputation policy.** "Site reputation abuse (2024)" updated: clarified 19 Nov 2024 (first-party involvement doesn't help), renamed and enforcement changed 30 Aug 2026 (inside the EEA pages are ranked separately instead of manual actions; outside the EEA manual actions still apply); list of what is not a violation added.
4. **Internal anchors and counts.** The presenters' "no internal-anchor over-optimisation penalty" moved to Avoid (Google: keyword stuffing in anchors is a violation). Google's floor (every page you care about needs at least one internal link; no magic number) added; all internal-link numbers (2-5 out, ≥ 3 in, 5-20 spokes, per-1,000-word densities, 40% anchor cap) now labelled heuristics. Added: never `nofollow` internal links; link to canonical final URLs; crawlable `<a href>` rules.
5. **Prospecting by scraping Google.** Bulk scraping of Google results (scraper extensions, scripts, automated rank checks) moved to Avoid: Google's spam policies call it machine-generated traffic.

Other corrections: disavow rule tied to Google's spam-updates doc (systems remove spam links' effect; link-spam-update losses don't return) and Penguin listed as retired (2016); citations and social profiles reframed as listings, not link value (Gary Illyes video, low-quality directory policy); redirect rules given Google's numbers (homepage redirects = soft 404 risk, chains, keep 1+ year, 301/308 keep PageRank); HARO status updated; PageRank claim now cited to Google.

## Conflicts resolved
- claude-seo disavow triggers (toxic > 10%, negative-SEO evidence) → Google's position wins (I24).
- claude-seo ".edu/.gov/.org = high authority" → myth (I13).
- claude-seo anchor threshold (15% of profile) vs master-seo (~20% single anchor) → both kept as review prompts.
- claude-seo "< 20 referring domains = critical" → not used for local sites; judge per query.
- claude-seo "followed share < 40% = critical" → context only; never ask sponsors to drop `sponsored`.
- claude-seo "trust Ahrefs over Moz" → report both with labels; prefer the index holding the verified link.
- marketing-skills directory DR targets and DR-building tiers → rejected (I23).
- marketing-skills "dofollow is the success test" → record `rel`, count mentions and referral visits too.
- marketing-skills cross-posting for dofollow links → only with canonical back or as excerpt (H6).
- marketing-skills incentivised software reviews → not adopted here; review rules belong to master-seo-local and Google/ACCC/FTC rules.

## Could not verify against Google's docs (labelled in place)
- Search Console impressions/position unreliable 13 May 2025 - 27 Apr 2026 (claude-seo): not in the fetched Google docs; kept as an unverified caveat in G1 and Step 4.
- Removal of Google's `num=100` parameter (2025): industry report, not in Google's docs.
- HARO's revival under another operator: general knowledge, not from the inputs; the skill says to check any service is active.

## Second pass (Google video notes batches 8-32), 2026-10-27

Input: `gdigest/{A,B,C,D,E}/links.md` (notes from Google Search Central videos, batches 08-33 including the Whisper set), checked against Google's documentation copy in `googledocs/` (docs win over videos; newer statements win over older ones). No bullet was labelled as a note-taker's comment or "not in video".

| | Count |
|---|---|
| Items read | 79 (A 22, B 18, C 14, D 15, E 10), plus 24 audit-tool ideas |
| Skipped as already covered | 40 (one dated Web Stories item among them, out of scope) |
| Added (new technique, step, nuance or claim) | 34 |
| Conflicts resolved | 2: "qualified links are hints / pass nothing" (videos 2019-2020) vs the docs' "generally not followed"; "`sponsored`/`ugc` are optional" vs the docs' preferred/recommended. Docs win; recorded in `claims.md`. |
| Moved to Avoid | 3 items: the "302s lose PageRank" myth (2 items, new I27 and an Avoid-table row) and "posting URLs on social sites is SEO" (I5 expanded, Avoid-table row) |
| Audit-tool ideas | 24: those the SEO Auditor answers are cited in place (`issues <id>`, `links <id>`, `lost <id>`); the rest are listed as feature ideas in SKILL.md section 6 |

Techniques: 136 → 142. Added B13 (PDFs as link carriers), E6 (links through URL changes and site moves), F10 (protecting UGC areas), F11 (qualifying relationship links), F12 (reading link counts), I27 (302 myth). Expanded A14, B9, C26, F3, F4, G4, G6, G8, G10, G11, G12, I5.

SKILL.md: Step 1 item 6 (reading link counts); Step 2 migration rule; Step 4 homepage, crawlability (tracking parameters, raw-HTML links, language switchers, mega-menus), outbound (affiliate, reciprocal, case-study, UGC protection) and orphan items with `issues <id>`; Step 5 PDFs; Step 11 agency red flags; local and affiliate site-type lines; two Avoid rows; fuller `issues` description and open feature ideas in section 6.

Other files: `google.md` section 9 gained a second-pass block; `claims.md` gained 3 rows in the Google check table and a section of figures spoken in Google videos.

Note for the SEO Auditor (not changed here, read-only): its `temporary_redirect` check says temporary redirects "may not pass signals to the target"; Google's videos say no redirect type loses PageRank, and the real difference is which URL Google keeps showing.

## 2026-11-04: owner video batch 37 (REQ-086)
- SKILL.md Step 6 link gap: competitors = the 3-5 the results and AI show; all-competitor sites first; listing / earn / spam buckets with named spam patterns; no link exchanges or payment (Google spam policies quote); no resold tool logins; profile-link lists rejected; local unlinked mentions = fix listing details. Built into the SEO Auditor as the Competitors link-gap card (public commit "Link gap: sites that link to 2+ competitors but not to you").

## 2026-11-10: owner reel "parasite SEO" (REQ-122)
- Section 5 avoid table: new row for the five-step "parasite SEO" reel. Rejected: next-year titles before the facts exist, and a Gamma deck per search. Kept: owned-platform answer-first articles, disclosed Reddit replies and genuine Zenodo datasets. Google spam-policy wording quoted (checked 2026-11-10).
- SEO Auditor: new notice `title_year_ending` (Nov-Dec: a title or H1 naming the current year, so it is re-checked before 1 January; public commit 77a551d).
- claims.md: the reel's five claims with verdicts.

## 2026-11-11: owner videos (REQ-127)
- Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng): claims and verdicts added (references/claims.md). New SEO Auditor command `keyword-fit` (keyword placement per page and the untapped-keyword SERP test; crawler keeps the opening paragraph and image alts).
