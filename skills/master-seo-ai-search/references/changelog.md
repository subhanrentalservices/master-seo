# Changelog: master-seo-ai-search

## 2026-10-26: expert-level upgrade (REQ-044)

Inputs:
- Google Search documentation fetched 2026-10-26 (AI optimization guide, AI features, robots meta tag, gen-AI content, helpful content, spam policies, crawler overview, business details, traffic-drop debugging, docs changelog, four blog posts);
- Google Search Central video notes (batches 1-7);
- the gap analyses vs claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines), including both `_new-topics.md` files (agent readiness; the AI crawler table).

### Counts
| | Count |
|---|---|
| Techniques/avoid items kept (T1-T42, A1-A14 not materially changed) | 43 (31 techniques + 12 avoid items) |
| ...of which kept with a new Google citation | 8 (T1, T2, T9, T22, T28, T29, A1, A9) |
| Corrected to match Google or newer evidence | 13 (T4, T6, T15, T17, T27, T31, T32, T37, T40, T41, T42, A2, A8) |
| Added techniques | 26 (T43-T68) |
| Moved to Avoid / outdated (new avoid items) | 9 (A15-A23) |
| New reference files | 5 (`google.md`, `ai-crawlers.md`, `agent-readiness.md`, `avoid.md`, this changelog) |

### Corrected (what changed)
- **A2 / SKILL Avoid:** FAQ rich results are no longer "limited to a few authoritative sites". They stopped showing on 7 May 2026, and the docs were removed 15 Jun 2026.
- **T27:** BLUF and self-contained sections are reframed as reader-first writing. Google says there's no need to chunk or rewrite for AI. The "This/It opener" rule is labelled an Ahrefs heuristic.
- **T32:** Google processes JavaScript, so server-rendering is kept as a conservative rule for third-party AI crawlers only. "Slow pages dropped from retrieval" is labelled an Ahrefs claim. Structured data is "not required, no special schema" per Google.
- **T31 / T41:** the six-token bot list became a three-way taxonomy (training / search-index / user-triggered). ClaudeBot is now classed as training, with Claude-SearchBot and Claude-User added. Bot identity verification added.
- **T37:** AI-feature impressions now come from the Search Console Generative AI report. AI Mode/AIO are counted in Performance totals. Check Data Anomalies first; the claude-seo logging window (13 May 2025 - 27 Apr 2026) is flagged as not in Google's docs.
- **T40:** the GA4 native AI-assistant channel was added (it excludes AIO/AI Mode). The custom regex channel is kept for continuity.
- **T15 / T17:** authentic mentions only. Google lists inauthentic mentions as a myth, and spam policies cover AI responses (15 May 2026). "As many listicles as possible" was narrowed to genuine editorial inclusion.
- **T4 / T6:** platform preferences and Reddit/UGC reliance are marked as volatile snapshots (reported Aug 2026 ChatGPT source shifts). AIO and AI Mode are scored as separate surfaces.
- **T42:** the starter list now begins with the Google eligibility gate and the GSC Generative AI report.
- **A8:** spam policies explicitly cover generative AI responses; review snippet guideline on incentivised reviews added (Jul 2026).

### Added (highlights)
- Google eligibility gate including the Search Console "Search generative AI features" setting (T43), and preview controls for AI features (T44).
- Non-commodity content as Google's main lever (T45). Images, video and multimodal reporting (T46). Business Profile, Merchant Center and Business Agent as AI inputs (T47).
- GSC Generative AI report (T48) and data caveats (T49). GA4 native plus custom channel (T50). Visibility ladder with "recommended" and "recommended-against" (T51).
- Self-promotional listicle caution (T52). Format volatility (T53). ChatGPT fan-out extraction (T54). Prompt-tracking hygiene and noise rule (T55). Assistant-to-index mapping (T56).
- Full AI crawler table (T57, `ai-crawlers.md`). Agent readiness (T58). Machine-readable file status table (T59, `agent-readiness.md`).
- Positioning consensus and repositioning (T60). Measurement triad (T61). Entity mechanics (T62). Third-party-tool caveat (T63). Preferred Sources (T64).
- GEO rubric as a heuristic (T65). YouTube/LinkedIn text layers (T66). AI-generated content rules (T67). RSL licensing (T68).

### Moved to Avoid / outdated (new)
- A15: fixed passage lengths and answer blocks (claude-seo 134-167 words, marketing-skills 40-60): Google myth list.
- A16: FAQPage/HowTo markup for SERP or AI benefit (HowTo gone Sept 2023; FAQ gone 7 May 2026).
- A17: parallel Markdown copies of the site (Google video, 15 Jun 2026).
- A18: Princeton GEO stat-stuffing.
- A19: unsourced vendor numbers.
- A20: self-edited Wikipedia.
- A21: trend-reading GSC impressions without checking anomalies.
- A22: tools claiming Google-internal data.
- A23: SGE/Bard-era advice.

### Conflicts resolved
- Passage length (claude-seo, marketing-skills) vs Google: Google wins (A15).
- FAQ sections: genuine FAQ content is fine; no FAQ markup for benefit (A16).
- GPTBot = training (OpenAI; claude-seo's geo table is wrong).
- JS rendering: Google renders; some third-party crawlers reportedly don't, so server-render key content (conservative).
- AIO coverage figures: quoted only as dated vendor claims; check the live SERP.
- GA4: native channel plus custom regex.
- Mentions vs links: mention-led PR, keep links for classic SEO, never inauthentic.
- Wikipedia: COI rules apply.
- Reddit "favoured" vs "nearly removed": both are snapshots; read your own cited-URL logs.
- The claude-seo statement that the AI guide was updated 29 Jun 2026 was superseded: the fetched page shows 2026-07-10.

### Structure
- SKILL.md rewritten as an operating procedure (Steps 0-10) with SEO Auditor bridge commands, free fallbacks, an ask-the-owner list, site types, checklists, a dated Avoid list, hand-offs and honesty rules.
- `techniques.md` keeps T1-T68. The Avoid list moved to `avoid.md` to keep files under 500 lines.

## 2026-10-27: second pass (Google video notes batches 8-32, plus batch 33 and the Whisper set)

Read the five digest parts (A-E) for this skill: 67 items plus 19 audit-tool ideas. Note-taker comments were checked against `googledocs/` before use (see claims.md, "Conflicts and checks resolved").

| Count | |
|---|---|
| Items read | 67 (+19 audit-tool ideas) |
| Skipped as covered (or out of scope) | 44 (43 already covered, several now with an extra Google video source; 1 out of scope: "AI agents will congest the web") |
| Added | 17 (techniques T69-T79 in the new `techniques-2.md`; SKILL.md Steps 2, 4, 6, 7, 8, 9 and site types; claims) |
| Conflicts resolved | 3 (Generative AI report rollout date: docs win; "no separate assistant report" now dated; `max-image-preview` wrongly listed as an AI-feature control in a note) |
| Moved to Avoid | 3 (A24 invented robots.txt AI directives; A25 proprietary scores and "average of top results" formulas; llms.txt as a PDF, added to A1) |

New file: `references/techniques-2.md` (techniques.md was at 491 lines).

Audit-tool ideas the bridge already answers: `align <id>` (question searches not answered, a proxy for fan-out sub-questions and conversational queries), `issues <id>` (indexability), `report <id>`. Not answerable yet (SEO Auditor feature ideas): robots.txt report per AI token with invented-directive warnings, nosnippet/data-nosnippet/max-snippet page report, sitemap-at-standard-path and feed-link check, render-only/shadow-DOM content flag, Search Console Generative AI report import, GSC x GA4 key events per landing page, llms.txt content-type check, spec-copy duplication flag.

## 2026-11-04: owner video batch 38 and the SS AI-visibility audit (REQ-085, REQ-090)
- SKILL.md Step 7: per-section answer check with the two new SEO Auditor notices; short labelled sections count as list-like.
- SKILL.md Step 10: failed checks are NOT MEASURED; compare only prompts run on both runs; small-sample variance; local misses usually trace to the Business Profile and cited directories.
- claims.md: batch 38 verdict against Google's "AI features and your website".

## 2026-11-05: owner reel batch 40, AI Overview gap (REQ-095)
- SKILL.md Step 6: AI Overview gap procedure with `aio-gap` (stored AI Overview + every cited page vs your page), checklist rules, directory-only citations mean listings.
- master-seo SKILL.md bridge table: `aio-gap`.
- claims.md: batch 40 verdict against Google's "AI features and your website".
- SEO Auditor (public 77882a8): Competitors → "Your page vs the AI Overview and the pages it cites"; page compare no longer flags LocalBusiness as missing on pages marked up with a LocalBusiness subtype (AutoRepair etc.).
- Same day, owner: "open all pages showing for your keyword search": `aio-gap` now also reads the top-ranked results (up to 5) and lists People-also-ask questions your page doesn't answer; Google's own pages (Maps, search viewer) and social posts are skipped (public bad7123).
- Same day, owner: "you are not following his methods" / "open all tabs for every keyword": Step 6 live AI Overview check over the whole target list (26 SS searches), sorting Maps-list vs web-cited answers, reading every cited page fully, verifying official facts on the primary source. SEO Auditor: `aio-gap --brief` (Claude reads the AI answer + every page + yours), full AI Overview text kept (8000 chars), pasted pages keep the stored answer (public: brief 17263f8, fix after).

## 2026-11-10: owner reel "parasite SEO" (REQ-122)
- Step 8 Tier 3: answer-first LinkedIn/Facebook-page articles with UTM links. New "open data" bullet: one genuine dataset on Zenodo with a DOI, never marketing copies. The full verdicts are in master-seo-links section 5 and claims.md.
