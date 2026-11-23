# master-seo-saas changelog

## 2026-10-26: upgrade to expert operating procedure (REQ-044)

Inputs: Google Search Central documentation (91 pages fetched 2026-10-26), Google Search Central video notes (batches 01-07), gap analyses against claude-seo v2.2.5 (MIT, agricidaniel) and marketing-skills v2.11.17 (MIT, Corey Haines), including the comparison-page, competitor-research, free-tool and lead-magnet topics from both `_new-topics.md` files.

### Counts
| | Count |
|---|---|
| Techniques kept as they were (T1-T38) | 24 |
| Techniques corrected to match Google or newer evidence | 14 (T4, T9, T10, T11, T12, T13, T17, T19, T20, T21, T24, T27, T33, T36) |
| Techniques added | 28 (T39-T66) |
| Avoid items corrected | 3 (A8, A11, A12) |
| Avoid items added (moved to avoid) | 12 (A13-A24) |
| New reference files | 4 (`google.md`, `changelog.md`, `comparison-pages.md`, `free-tools-lead-magnets.md`) |

### Corrected
- A8 / T20: FAQ rich results were described as "limited to authoritative government/health sites". Google retired them for all sites on 7 May 2026 and removed the docs in June 2026; HowTo was removed in Sept 2023.
- A12 / T59: llms.txt narrowed: Google Search ignores it (AI optimization guide, July 2026); acceptable for developer docs read by coding agents (Mueller 2026 video; claude-seo).
- T4 / A11: community presence must be genuine; Google says inauthentic mentions are not helpful and (since May 2026) spam policies cover attempts to manipulate AI responses.
- T9 / T10 / T19 / T36: scaled-page risk restated with Google's current scaled-content-abuse examples (generative AI, automated translation) and doorway definition; translation needs human review.
- T11: Google Trends gives relative interest, not search volume; compare like with like.
- T12 / T13: "comparison pages feed AI answers" downgraded to unproven; reviews-system standard added (Google evaluates head-to-head comparisons and ranked lists).
- T17: non-working tools are Google's "misleading functionality" spam; tools are main content.
- T21: "every sub-page links to all siblings" replaced by related-sibling linking (Google internal-linking video: overlinking hurts).
- T24: main answer stays ungated; no intrusive interstitials for mobile searchers.
- T27: Product Hunt "aim for #1" replaced by preparation and the no-upvote-asking rule.
- T33: free accounts for coverage: Google's link-spam policy names product-for-link exchanges; disclose and qualify links.

### Added
- Structure and schema: SaaS information architecture with clean URL patterns per section (T39); structured data by page type checked against Google's gallery of 2026-10-16 (T40).
- Comparison production: four formats, build spec, evidence discipline and fairness, centralised competitor data, competitive asset audit, competitor profiling, AI-answer realities, criteria-led ordering, reviews-system standard (T41-T48, T65; `comparison-pages.md`).
- Free tools and lead magnets: scorecard and economics, gating options and Search impact, MVP/accuracy/maintenance/security, lead magnets by stage, landing and thank-you pages (T49-T53; `free-tools-lead-magnets.md`).
- Scale: page types that can scale with value requirements, numeric screens and rollout (labelled as claude-seo heuristics), index management (T54-T56).
- Technical: JavaScript SEO for SaaS per Google's Dec 2025 clarifications, agent-friendly pricing/sign-up flows, llms.txt for docs only (T57-T59).
- Launch, directories, SXO page-type check, measurement by stage and surface (Generative AI performance report, Branded filter), segment pages, SEO tickets for dev teams (T60-T64, T66).
- SKILL.md rewritten as a 14-step operating procedure (Step 0-13) with SEO Auditor bridge commands, free fallbacks, verification and logging, owner-approval list, hand-offs.

### Moved to avoid (A13-A24)
Third-party/competitor ratings in markup; FAQPage/HowTo for SERP features; year-in-title and date-freshening; word-count targets; page quotas; non-working tools; entry popups and back-button hijacking; undisclosed incentivised reviews; JS-changed canonicals and raw-HTML noindex; retired testing tools (Mobile-Friendly Test, robots.txt Tester, FID); sitelinks search box expectation; tool scores treated as Google data.

### Conflicts resolved
- claude-seo AggregateRating on comparison pages vs Google review-snippet rules: Google wins (first-party ratings of your own product only).
- claude-seo "[year]" in every title and 1,500-word minimum vs Google on dates and word counts: Google wins.
- marketing-skills "you first" in plural alternatives vs its own ai-seo data and honesty: criteria-led or leader-first ordering.
- marketing-skills fully gated tools/magnets vs indexability: main result ungated.
- marketing-skills page quotas and review incentives: rejected / platform rules plus disclosure; never for Google reviews.
- claude-seo numeric uniqueness gates: kept as screens only; Google publishes no such numbers.

### Not placed or not verified
- claude-seo's Search Console impressions-unreliability window (13 May 2025 - 27 Apr 2026): not in the fetched Google docs; recorded in claims.md as unverified with the Data Anomalies check.
- Google's Software app structured data page was not in the local copy; T40 tells Claude to check its required properties live.
- Google's intrusive-interstitials and Flexible Sampling pages were not fetched; cited through the page-experience and spam-policy pages that link to them.

## 2026-10-27: second pass (Google video notes batches 8-32)

Inputs: the SaaS digests of Google Search Central video notes, batches 8-32 plus the Whisper-transcribed set (`gdigest/{A,B,C,D,E}/saas.md`), checked against the local Google documentation copy (`googledocs/`). The "PWAs and app stores (off-topic for SEO)" items were ignored except the one that touches search (a link beats an app install), which was merged. Currency notes were used only where the documentation confirmed them (Indexing API scope and spam detection, dynamic rendering revised, Mobile-Friendly Test retired, 401 for login pages, HTTP canonical for PDFs, fingerprinted assets); the Chrome third-party cookie decision, the `.ai` TLD treatment and AI Mode connected apps are not in the docs fetched and are flagged as video statements.

### Counts

| Change | Count |
|---|---|
| Digest items read | 96 (plus 21 audit-tool ideas) |
| Ignored as off-topic for SEO (Play Store TWA listing, Play Billing, ChromeOS apps) | 3 |
| Skipped as already covered (or out of scope: JS coding hygiene, CSS design, reliability engineering, native web APIs) | 28 |
| Added (new techniques, steps, values, statements or nuances) | 60 |
| Conflicts resolved (recorded in claims.md) | 2 (login page indexability; Indexing API for ordinary pages) |
| Moved to Avoid (myth/dated) | 3 (developer SEO myths; Indexing API for normal pages; third-party cookie end) |

New entries: T67-T78 (rendering model per product part, resilient rendering, readable head tags, hash-bang and JS redirects, login and gated content, docs and help centres, deprecations, release safety, app responsiveness, PDFs and pricing snippets, website-building products, domains and app surfaces) and A25-A29 (A28 and A29 derive from added items). SKILL.md: Steps 10 and 11, the SaaS site-type notes, the Avoid table and the references updated. `google.md` and `claims.md` gained second-pass sections.

### Audit-tool ideas and the SEO Auditor bridge

Answerable with the bridge and now cited: pages Google shows for nothing as a rendering hint (`decay`), merge candidates for thin help pages and duplicate getting-started guides (`align`), removed docs and feature pages worth a redirect (`lost`), post-release checks (`issues`, `changes`, `trends`) and release logging (`log`). Not answerable by the bridge: raw vs rendered HTML diffs, content only in web workers or shadow roots, robots.txt blocking JS/CSS/API resources, exposed secrets in bundles, open staging hosts, login-form pages and private paths blocked by robots.txt, subdomains missing from Search Console, `<head>` parsing errors, console errors during rendering, renders with permissions denied, old asset 404s in logs, PWA manifest checks. These are candidates for the SEO Auditor itself.
