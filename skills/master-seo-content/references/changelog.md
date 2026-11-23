# Changelog: master-seo-content

## 2026-11-19: Search intent gap (REQ-150, two owner reels)

- Step 11 point 4: intent first, title last (search, read the top 3 + AI Overview + PAA, add what's missing, then the title); navigational searches for another brand's site or phone number are not winnable.
- Step 11 point 5: re-search the query and compare today's results with when the page was written (intent moved = page moves); page 2 lifts most often, page 5 rarely by an update alone; link from pages Google already shows; check for a live page that already targets the sub-question before adding a section.
- Bridge (master-seo/scripts/seo-auditor.mjs): new `intent-gap <id>`. SEO Auditor: GET /api/projects/:id/intent-gap (commit public 451b1d3), decay CTR advice reordered, stemmer fix (take/takes). claims.md: verdicts for both reels.

## 2026-11-10: AI-style and depth measures (picturetolink.com blog rewrite)

- New `scripts/ai-style-check.mjs` (no dependencies; Markdown, HTML or URL): a style score for the habits of an unedited AI draft and a heuristic depth score. Same measures as the SEO Auditor checks `ai_style` and `thin_thinking` (seo-auditor commit 86d4242).
- Step 12b gains points 7-9: measure structure and depth; the editor standard v2; don't let writers game the checker.
- Evidence: 26 live posts on picturetolink.com. Originals 75.6 style; a banned-words rewrite 75.8; editor-standard rewrites 100. Depth 75+ on 4, 6 and 16 of 26.

## 2026-10-26: expert-level upgrade (REQ-044)

Inputs: Google Search Central documentation (91 pages fetched 2026-10-26), Google Search Central video notes (batches 01-07), gap analyses against claude-seo v2.2.5 and marketing-skills v2.11.17, the SEO Auditor bridge. Google's documentation was the referee.

### Counts
| | Count |
|---|---|
| Original techniques re-checked (A-K) | 81 |
| Kept as current (some gained a Google citation) | 66 |
| Corrected to match Google (marked **[corrected 2026-10-26]**) | 15 |
| Statements moved from techniques into avoid.md | 5 |
| Original avoid entries (L1-L14) kept; refreshed with Google sources and dates | 14 (L1, L6, L7 substantially rewritten) |
| New avoid entries (L15-L25) | 11 |
| New techniques added (M1-M10, N1-N11, O1-O4, P1-P5, Q1-Q4, R1-R5, S1-S10) | 49 |
| New reference files | 9 (techniques-2026, avoid, google, changelog, briefs-and-templates, copy-standards, seo-safe-cro, programmatic-gate, images; avoid replaces techniques section L) |

### Corrected (15)
- **B5** entity coverage: goal is completeness for readers; Google says capturing every wording variation is unnecessary.
- **C2** answer-first sections: kept for readers; dropped the "write liftable chunks for AI / LLMs weight starts and ends" rationale (Google: no chunking or AI rewrites needed).
- **D7** readability: grade and Flesch targets are internal heuristics; heading order irrelevant to Google; main content must be distinguishable.
- **D9** visuals: `<img>` not CSS backgrounds; alt in context; pointer to images.md.
- **E1** placement: main heading = most prominent, ideally first visible H1; multiple H1s allowed.
- **E3** URLs: hyphens not underscores, one letter case, few parameters; keyword-in-URL "incredibly small signal".
- **E4** titles: Google's title-link rules; no length limit (50-60 chars = display heuristic); boilerplate, brand, obsolete-year and rewrite sources.
- **E5** meta descriptions: no length limit; may list facts; programmatic generation fine; AI drafts fact-checked.
- **E7** on-page checklist: FAQ rich results retired 7 May 2026; HowTo deprecated Sept 2023; heading order for accessibility only; schema not needed for AI features.
- **G1** decision-order layout: FAQ rich results gone for all sites (was "most sites").
- **H4** YoY decliners: compare clicks; seasonality and search-type checks; GSC impressions caveat (13 May 2025 - 27 Apr 2026, per claude-seo, unverified in Google docs).
- **H6** refresh: Google warning signs on date changes and mass add/remove for freshness; consistent visible and structured dates.
- **I1** content audit: Google "deleting content is a last resort"; approval needed; URL-pattern quality.
- **I2** pruning: deletion last, after improve/merge/redirect/noindex.
- **K1** scaled content: governed by the new programmatic gate; generative AI and fan-out wording from 2024-2026 policies.

### Moved to avoid (5)
- C2's LLM-attention / AI-chunk framing → L15.
- E4's "about 50-60 characters" as a rule → L17 (kept as a preview heuristic).
- E5's "no more than 156 characters" prompt as a limit → L17.
- E7's "clear heading hierarchy (no skipped levels)" as an SEO rule → L18.
- D7's reading-grade targets as a quality measure → L18.

### Avoid list changes
- L1 now also covers helper-skill word floors (claude-seo) and "ideal 1,500-2,500 words" (marketing-skills).
- L6 rewritten around Google's "deleting content is a last resort".
- L7 updated: FAQ rich results retired for all sites 7 May 2026 (docs removed June 2026); 2025 retirements listed; schema not required for AI features.
- New L15 AI chunking/llms.txt/Markdown copies; L16 fan-out and variation pages; L17 hard title/description lengths; L18 readability, heading and E-E-A-T as ranking factors; L19 fabricated authors and AI bylines; L20 fake or undisclosed-incentive reviews (24 Jul 2026); L21 back-button hijacking and misleading tools (Apr 2026); L22 city/region lists; L23 site reputation abuse; L24 commodity content; L25 retired tools and labels.

### Added (49 techniques, by section)
- **M Google quality framework (10):** Who/How/Why gate; effort, originality, talent, accuracy; non-commodity test; search-engine-first warning signs; E-E-A-T checklists (trust first, internal score only); authorship and author markup; AI review and disclosure; dates; YMYL trust cues; Discover.
- **N Briefs and page types (11):** improve vs new modes; website relevance rule; hub coverage rule; competitor filtering and scoring; information gain line; per-section guidance; SERP page-type classification; mismatch severity; page-type templates; surface/outcome/three readers; context file and voice-of-customer evidence levels.
- **O Copy standards (4):** AI-tell list and swap test; seven editing sweeps; headline and CTA rules; claim verification pass.
- **P SEO-safe CRO (5):** SEO constraints; CRO audit order with hand-off; enquiry forms; thank-you pages and upgrades; honest persuasion.
- **Q Programmatic gate (4):** go/no-go; template and data quality; rollout and kill criteria; fan-out ban.
- **R Images (5):** discoverable `<img>` and formats; alt, filenames, placement; preferred image; genuine photos and labelled AI images; performance basics.
- **S Measurement and maintenance (10):** GSC content loop; core update protocol; Generative AI report; refresh cadence and refresh-vs-rewrite; GSC data caveat; snippet controls and read-more links; change log; quality per URL pattern; internal links per Google; semantic HTML.

### SKILL.md
- Rewritten as an operating procedure (steps 0-13: setup, decide, SERP and page type, brief, template, draft, edit and verify, on-page, images, CRO, publish/log/measure, improve, audit, programmatic gate), with SEO Auditor bridge commands, free fallbacks, hand-offs to marketing-skills and claude-seo, an "ask the owner" list, and a dated avoid table. 249 lines.

### Not placed / open
- GSC impressions logging window (13 May 2025 - 27 Apr 2026): from claude-seo; not found in the fetched Google docs. Kept as a caveat with "verify on the Data anomalies page".
- Google's website-testing guidance (canonical/302 for A/B tests) and intrusive-interstitials page: not in the fetched set; referenced with a "re-check" note.
- QRG January and September 2025 details (generative AI definition, YMYL civic expansion) come from claude-seo; Google's gen-AI page confirms only sections 4.6.5 and 4.6.6.
- Featured snippet techniques (F1-F3): no fetched Google doc covers featured snippets; currency left as "dated-to-current" from the videos.
- claude-seo nlp_analyze.py (Google Cloud NL entities) not added: needs billing, and claude-seo itself notes the scores aren't Google ranking or E-E-A-T signals; optional helper only.
- Image SERP research (DataForSEO) and agent-readiness checks belong to `claude-seo:seo-images` and `master-seo-ai-search`.

## 2026-10-27: second pass (Google video notes batches 8-32, REQ-044 stage 2)

Inputs: the content digests of Google Search Central video notes batches 8-33 (parts A-E, including the Whisper-transcribed set), checked against the fetched Google documentation (`googledocs`, 2026-10-26). Google's documentation won every conflict; newer Google statements won over older ones.

### Counts
| | Count |
|---|---|
| Digest items read | 220 (188 content items + 32 audit-tool ideas) |
| Skipped as already covered (incl. duplicates across parts; some gained a source) | 91 |
| Added (new technique, step, value or nuance; merged into T1-T23, SKILL.md, images.md, briefs-and-templates.md, seo-safe-cro.md, claims.md) | 86 |
| Conflicts resolved | 3 distinct conflicts from 4 items (heading order; canonical for archive posts; per-query title links) |
| Moved to avoid | 7 items, into new entries L26-L29 (L30-L31 added from the conflict and added items) |
| Audit-tool ideas | 32: about 9 already answered by bridge commands (`issues`, `align`, `decay`), now cited in SKILL.md; the rest listed as feature ideas in SKILL.md section 6 |
| Note-taker inferences verified | 1 (SafeSearch blurring of graphic crash/injury photos): not confirmed by Google's docs, which mention explicit content only; recorded as unverified in claims.md section 9 |

### Files changed
- `SKILL.md` (249 to 272 lines): steps 1, 4, 5, 6, 7, 8, 9, 11, 12, site types, on-page checklist, avoid table (5 rows), auditor bridge (commands that answer video checks; feature ideas), sources and references.
- `techniques-2026.md`: new section T (T1-T23).
- `avoid.md`: second-pass sources for L1-L3, L5, L6, L15, L16; new L26-L31.
- `claims.md`: new section 9 (figures, conflicts resolved, unverified inference).
- `google.md`: canonicalization (centerpiece), user-generated spam, SafeSearch in image/video docs, further changelog entries, list of second-pass videos.
- `images.md`: section 7 (image-led pages and media), two checklist items.
- `briefs-and-templates.md`: about page and homepage details; help article and product page templates.
- `seo-safe-cro.md`: CTA wording, carousel and accessibility rows.

### Conflicts resolved
- **Heading order:** videos (2022; 2025 replay) say keep levels in order; the SEO starter guide (2025-12-10) says order doesn't matter for Google. Kept as accessibility practice only; kept from the videos that visual prominence should match heading importance.
- **Canonical for archive posts:** a 2022 video suggests canonicalising old posts to the main version; canonical docs and a 2024 video limit canonical to equivalent pages. Banner or 301 instead (L30).
- **Title links per query:** a 2021 video says title links no longer vary by query; the title-link doc (2025-12-10) still frames rewrites around fit for the query. Check what Google shows for the main queries.

### Not placed
- Delight content (Google Doodles, 2024): not ranking advice. Inclusive-language separators kept to one line. Web Stories build steps not kept (dated).
- 2026-11-01 (REQ-075, owner Instagram carousel heytony.agency "Google just updated its AI content rules", 10 slides): added the interview-first drafting step and the "send it to your best client" publish test to Step 1; scaled-content and fact-check points were already covered (google.md, avoid.md L-scaled, K1).

## 2026-11-04: owner videos, batches 37-38 (REQ-086, REQ-090)
- SKILL.md Step 5: answer-first checked per question heading, with the SEO Auditor notice; "100-150 words" marked as a creator's figure.
- SKILL.md "Your page vs the page that ranks first": bridge `compare`; no content gap → authority problem; question search on the wrong page → short answer + link; Reddit/forum questions as topic source.
- claims.md: five claims from the two batches with verdicts against Google's "AI features and your website" and helpful-content docs.

## 2026-11-11: owner videos (REQ-127)
- Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng): claims and verdicts added (references/claims.md). New SEO Auditor command `keyword-fit` (keyword placement per page and the untapped-keyword SERP test; crawler keeps the opening paragraph and image alts).

## 2026-11-18: November core update reel (owner video)
- claims.md: six claims from "Google's November Core Update: 5 mistakes" with verdicts.
- SEO Auditor: new notice `article_no_first_hand` (articles of 300+ words with no line from the business's own work; seo-auditor 343ce39).
- SKILL.md: bulk-publishing check added to the non-commodity test.
