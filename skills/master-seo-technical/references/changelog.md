# Changelog: master-seo-technical

## 2026-11-23: trust and readiness checklist, performance lessons

A LaunchScaler readiness scan of picturetolink.com found 19 items this skill and the SEO Auditor missed (mail DNS, DNSSEC, CAA, privacy reply time, accessibility statement, consent defaults, cookie banner over controls, render-blocking CSS, TTFB, caching) plus a Cloudflare Browser Integrity Check blocking marketplace image fetchers. Added a Trust and readiness checklist and four performance lessons to section 5; the SEO Auditor gained matching trust checks (trust-checks.mjs).

## 2026-10-26: expert upgrade (REQ-044)

Inputs: Google Search Central documentation fetched 2026-10-26 (about 35 pages read for this skill, summarised in `google.md`), Google Search Central video notes batches 1-7, gap analyses against claude-seo v2.2.5 and marketing-skills v2.11.17 (technical file and both `_new-topics.md`), the previous skill (57 techniques from 545 Brian Dean/Ahrefs videos).

### Counts
| | Count | Ids |
|---|---|---|
| Techniques kept (substance unchanged; some expanded with Google values or citations) | 40 | A1, A3-A5, B1, B3, B4, B9-B12, B14, C3, C5-C9, D2-D4, F2-F8, G2, G3, H2, H3 (H2/H3 now a pointer to master-seo-structured-data), I1-I5, I7-I9 |
| Techniques corrected to match Google | 17 | A2, B2, B5, B6, B7, B8, B13, C1, C2, C4, D1, E1, F1, G1, H1, I6, J1 |
| Techniques added | 76 | C10-C11, F9-F13, G4-G12, K1-K12, L1-L8, M1-M11, N1-N7, O1-O4, P1-P7, Q1-Q4, R1-R7 |
| Statements moved to Avoid | 4 | HTTPS as a ranking signal (D1, claims); "FAQ rich results shown for very few sites" (H1); noindex/robots.txt as crawl-budget tools (B8); `site:`/cache as debugging tools (B5, B7, I6) |
| Avoid table | 22 original items kept (some merged) + 16 new entries = 29 rows | techniques.md section Z |

### The corrections
1. **Page experience (A2, D1, F7):** Google's page-experience doc (2026-09-22) says only Core Web Vitals are used directly by ranking systems; HTTPS, mobile display, ads and interstitials "don't directly help" rank. The old "HTTPS is a light ranking signal" framing is now history; HTTPS still matters for users and canonical selection.
2. **Structured data (H1):** FAQ rich results stopped for all sites on 7 May 2026 and the docs were removed 15 Jun 2026 (old text: "shown for very few sites"); HowTo gone since Sept 2023; sitelinks search box gone Nov 2024. Schema decisions moved to master-seo-structured-data.
3. **JavaScript (G1 + G4-G12):** Google renders JS (and in Mar 2026 dropped the idea that JS makes things "harder"), but noindex in raw HTML may stop rendering, JS must not change the canonical, non-200 pages may not render, and Googlebot keeps no cookies or service workers. Old text only said "content in HTML; ChatGPT doesn't render".
4. **Redirects and moves (C1, C2, C10):** Googlebot follows up to 10 hops; Google advises redirecting straight to the target, otherwise 3 or fewer and under 5; 301s lose no PageRank; keep redirects at least 1 year; Change of Address for every old domain variant (17 Jun 2026). Old text said "max 1 hop" as if it were Google's rule.
5. **Crawl waste and indexing checks (B5, B6, B7, B8, K6):** don't noindex to save crawl budget (Google still crawls noindexed pages); block infinite spaces in robots.txt; crawl budget work only at Google's thresholds (1M+/weekly, 10k+/daily, or many "Discovered - currently not indexed"); `site:` is acceptable as a small-site quick look but never for debugging; request indexing only after a change Google hasn't noticed for a week.

Other corrections: sitemaps optional for well-linked sites of ~500 pages or fewer (B2); fix only 404s you link to or list (C4); "3 clicks" is a heuristic, Google's rule is "linked from at least one page" (E1); mobile version "very strongly recommended", not required (F1); `cache:` removed 2024 (I6); user-triggered fetchers ignore robots.txt and Google-Extended doesn't touch Search (J1); 404 list in Page indexing covers the past month only (B13).

### Added topics
- Crawler facts (K): 2 MB HTML / 64 MB PDF / 15 MB default limits, head-closing rule (with Google's exception that body robots meta is honoured), status-code handling, robots.txt parsing and failure behaviour, caching (ETag/304), crawl budget thresholds, emergency slow-down, Googlebot verification, geo-blocking, crawler classes, robots.txt change monitoring.
- Sitemaps (L, `sitemaps.md`), images technical side (M, `images.md`, incl. favicon formats), architecture/IA and URL policy (N, `architecture.md`), drift monitoring after deploys (O, `drift-monitoring.md`), page experience and security incl. back-button hijacking (P), AI features controls, llms.txt status and agent-friendly pages (Q), Google tool workflow incl. URL Inspection fields, Page indexing reason-to-action map, validation, Indexing API limits, traffic-drop triage (R).
- SKILL.md rewritten as an operating procedure (Steps 0-14 + migrations) with commands, SEO Auditor bridge calls, free fallbacks, owner-decision list, hand-offs, honesty rules.
- `google.md` (Google's position per page, with URL and date) and this changelog.

### Moved out
- hreflang/international rules > master-seo-international (pointer only here).
- Schema eligibility, deprecations and templates > master-seo-structured-data (technical checks kept in Step 11).

### Conflicts resolved
- claude-seo "rel=next/prev for pagination", "exactly one H1", "keyword density 1-3%", fixed title/description character counts: rejected or demoted to soft flags (Google).
- claude-seo "redirect chains max 1 hop": kept as the target, but Google's own numbers (10 followed, <= 3 advised) are stated.
- claude-seo "AI crawlers don't execute JS" vs Ahrefs "ChatGPT doesn't, Gemini/Copilot do": no Google doc settles it; practical rule is server HTML for all key content.
- claude-seo "crawl budget matters above 10k pages": replaced by Google's thresholds.
- marketing-skills "subfolders consolidate authority": kept as an operational preference, not a ranking rule.
- Google video (head rule: meta in body ignored) vs Google robots meta doc (robots meta in body honoured, Mar 2026): docs win; canonical and hreflang must be in the head, robots meta is read anywhere.

### Not verifiable from the local Google copy (kept, labelled)
- Googlebot's exact 2 MB/64 MB limits (Googlebot page not in the copy; crawler overview + changelog + Illyes video + claude-seo agree).
- Removal of the GSC crawl-rate limiter (claude-seo; Google's site-move page still mentions the setting).
- Image/video/news sitemap tag deprecations, Lighthouse/CrUX tooling dates, Agentic Browsing category, Web Bot Auth (claude-seo).

## 2026-10-27: second pass (Google video notes batches 8-32)

Inputs: the technical digests of Google Search Central video notes batches 8-32 plus the Whisper-transcribed set (`gdigest/A-E/technical.md`, about 34k words), checked against the local Google documentation copy and this skill. Google's docs won every conflict; newer Google statements beat older ones. Bullets marked as note-taker comments were verified against the docs copy (results in `google.md`, "Second-pass verification notes").

### Counts
| | Count | Where |
|---|---|---|
| Items read | 677 bullets: 595 statements + 82 audit-tool ideas (part A 170, B 131, C 176, D 123, E 77) | |
| Skipped as already covered | 283 | |
| Added (new technique, value, statement or nuance) | 279, merged into 60 entries S1-Y5 | new `techniques-2.md`; SKILL.md Steps 0, 2, 3, 4, 5, 8, 9, 10, new "Launch, staging and outages", migrations, Sections 4, 6, 7, 9; `sitemaps.md`, `images.md`, `architecture.md`, `drift-monitoring.md`; K1, K7, R1, M11 in `techniques.md`; 27 attributed figures in `claims.md` |
| Conflicts resolved | 11 items on 10 topics | `claims.md`, "Conflicts resolved in the second pass" |
| Moved to Avoid | 22 items | 13 new rows in `techniques.md` section Z; one consolidated bullet in SKILL.md Section 6 |
| Audit-tool ideas | 82 read: 6 kinds mapped to existing bridge commands (`lost`, `links`, `trends`, `decay`, `align`, `issues`); the rest consolidated into 10 candidate Auditor features (SKILL.md Section 7) and 7 new drift rules | |

### Conflicts (docs or newer statement wins)
15 MB vs 2 MB HTML limit (2 MB for Search) · sitemap lastmod "not used" (2022) vs used when accurate · noindex to focus crawling vs robots.txt · "let the old domain go" vs keep redirects 1 year · web workers "fine" (2019) vs not reliably awaited (2021) · dates in URLs (no ranking effect; "no dates" kept only as editorial preference) · nofollow on facet links vs robots.txt · HTTPS "small boost" vs page-experience doc · crawl budget at "a few thousand" pages vs Google's thresholds · URL Inspection redirect behaviour (2019 video vs current help page).

### Verified or labelled
Confirmed in the docs copy: Google-Extended doesn't affect Search; URL Inspection indexed view vs live test on redirects. Confirmed only by Google videos (site-move page still stale): crawl-rate limiter removed 8 Jan 2024. Not in the docs copy, kept as labelled claims: sitemap ping retirement, mobile-inaccessible sites dropped since July 2024, syndication canonical advice, Change of Address 180 days, Googlebot and HTTP/3.

## 2026-11-04: third-party crawler report triage (SS, REQ-092)
- master-seo SKILL.md section 6: rule for third-party crawler reports with the usual false positives (follow links, hyphens/.html, query-stripped broken links, alt="" in aria-hidden, character-count titles, twitter:site) and the real ones.
- SEO Auditor: new notice "Open Graph tags incomplete" (og:description, og:type, og:url, og:site_name or twitter:card missing when og:title and og:image exist; twitter:site and twitter:title/description/image not required). Public commit 2b74eca.

## 2026-11-11: owner videos (REQ-127)
- Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng): claims and verdicts added (references/claims.md). New SEO Auditor command `keyword-fit` (keyword placement per page and the untapped-keyword SERP test; crawler keeps the opening paragraph and image alts).
