# Changelog: master-seo-keyword-research

## 2026-10-26: expert upgrade (currency audit against Google)

Inputs: Google Search documentation (91 pages fetched 2026-10-26), Google Search Central video notes (batches 1-7), gap analyses against claude-seo v2.2.5 and marketing-skills v2.11.17 (including SXO / page-type mismatch and SERP-overlap clustering from their new-topics files), the SEO Auditor bridge.

### Counts
| | Count |
|---|---|
| Original techniques (A1-I12) | 95 |
| Kept as they were (some now cite Google) | 77 |
| Corrected to match Google or current data | 18 |
| Added | 26 |
| New "avoid / outdated" entries (I13-I19) | 7 |
| Entries in techniques.md now | 128 |

SKILL.md rewritten as an operating procedure (diagnose, decide, change, verify, log, measure), 230 lines.

### Corrected (18)
1. **A16 pattern expansion**: research only; per-variant pages cite Google's scaled-content line on "every variation / fan-out queries".
2. **B3 tool queries**: "tools rarely trigger AIOs" now attributed to Ahrefs; Google counts tools as main content.
3. **B4 questions / FAQ**: FAQ rich results stopped 7 May 2026 for all sites (was "limited to most sites").
4. **C1 trend-led selection**: only trends your audience needs; Google lists trend-chasing as a warning sign.
5. **C3 Google Trends**: topics vs strings, Rising/Top/Breakout definitions, sampling; Trending now volume exception.
6. **D10 zero-link pages**: stay inside real expertise (Google warning sign about entering niches for traffic).
7. **E4 GSC impressions**: non-branded only, anonymised rows, AIO/AI Mode in totals, 2025-26 impressions anomaly flagged.
8. **E5 clicks and SERP features**: AIO effect now balanced with Google's statements.
9. **F1 3 Cs**: slug and meta description no longer treated as keyword levers (URL keywords "hardly any effect").
10. **F8 AI Overview filter -> weighting**: no automatic skip; downgrade only commodity facts with low business value.
11. **F10 freshness**: substantive updates only; date-bumping is a warning sign; Google's freshness systems cited.
12. **F11 YMYL**: Google's wording (E-E-A-T not a ranking factor; more weight on YMYL; accuracy and consensus).
13. **G3 KD**: local pack uses Google's relevance, distance, prominence (was presenters' "proximity, reviews, profile").
14. **G4 four questions**: DR replaced by "site strength"; Google uses site-wide signals but no DA metric.
15. **G8 ranking without links**: ccTLD is a low-impact, country-targeting-only signal.
16. **I1 ghost posts**: helpful content system is part of core ranking since March 2024.
17. **I9 FAQ/HowTo**: full timeline (2023 limits, 7 May 2026 end, June 2026 docs removal).
18. **I11 KD/DR**: Google's 2026 third-party-tool statement; site-wide-signal nuance.

### Added (26)
- Seeds: A18 novice/expert vocabulary (Google); A19 AI-assistant prompts as hints (marketing-skills); A20 call/ticket mapping (marketing-skills); A21 VOC evidence thresholds (marketing-skills); A22 minimum free expansion pass (claude-seo); A23 Search Console query mining incl. Insights query groups and branded filter (Google docs and videos); A24 Business Profile search terms (Google Business Profile help).
- Modifiers: B9 implementation-stage modifiers (marketing-skills).
- Trends: C6 Trends operators, YoY and market comparisons (Google videos); C7 seasonal timing from 16 months of Search Console (Google docs).
- Competitors: D12 search-competitor filter list (claude-seo); D13 DataForSEO endpoint map and cost control (marketing-skills, claude-seo).
- Metrics: E12 Keyword Planner field meanings (claude-seo); E13 Search Console data rules (Google, claude-seo); E14 Generative AI and multimodal reports (Google 2026); E15 weighted tie-breaker (marketing-skills); E16 value per visit (Google blog 2025).
- SXO: F14 page-type consensus; F15 mismatch severity; F16 SERP-signal user stories and ad-copy mining (all claude-seo seo-sxo); F17 high impressions / low CTR = mismatch (Google video).
- Planning: H9 SERP-overlap clustering thresholds (claude-seo); H10 hub-and-spoke link rules with Google-aligned anchors and schema (claude-seo, corrected); H11 data-defensibility test (marketing-skills); H12 evidence labels and measurement events (claude-seo FLOW); H13 cluster scorecard (claude-seo).

### Moved to "avoid / outdated" (7 new entries)
- I13 keyword-rich domains and slugs (Google Starter Guide, EMD system, Gary Illyes 2026).
- I14 one page per query variation or fan-out query (Google AI optimization guide, Jul 2026).
- I15 text blocks listing cities/regions (Google spam policies: keyword stuffing and doorway examples).
- I16 parasite placement on strong third-party sites (site reputation abuse; EEA change 30 Aug 2026).
- I17 word-count targets for hubs and spokes (claude-seo figures rejected; Google has no preferred word count).
- I18 date-bumping without real change (split out of F10; Google warning sign).
- I19 intent from modifiers or API labels alone (claude-seo default rejected; SERP decides).

### Conflicts resolved
- claude-seo pillar/spoke word counts -> rejected (Google: no preferred word count).
- claude-seo "anchor must be the target keyword" -> descriptive, varied anchors (Google link best practices); 40% cap kept as a sanity check.
- claude-seo ItemList on pillar pages -> no Google rich result (carousels only for recipe, course, restaurant, movie).
- claude-seo intent-by-modifier -> pre-sort only; SERP decides.
- claude-seo quick wins at positions 4-10 vs earlier 3-5 / 8-20 -> the SEO Auditor's 4-20 non-brand, sorted by impressions.
- claude-seo 7+ shared URLs = merge -> adopted as the default line.
- marketing-skills location and persona playbooks -> only real locations and genuinely different audiences (Google doorway policy).
- marketing-skills unsourced conversion figures -> recorded in claims.md as unsourced; never used to forecast.
- Ahrefs AIO click losses vs Google's "higher quality clicks" -> weight, don't skip; judge by conversions (Google silent on click volume, so the conservative middle).

### Not placed here (belongs elsewhere)
- Persona scoring per page and IST/SOLL wireframes (claude-seo SXO): master-seo-content (existing-page review); this skill keeps page-type consensus, mismatch severity and user stories.
- Hub schema details and the structured-data status table: the structured-data owner skill.
- Search Console impressions anomaly (13 May 2025 - 27 Apr 2026): stated by claude-seo only; not in the fetched Google docs, so kept as a flagged caveat.

## 2026-10-27: second pass (Google video notes batches 8-32)

Input: `gdigest/{A,B,C,D,E}/keyword-research.md` (Google Search Central video notes, batches 08-33 including the Whisper set), checked against Google's documentation copy in `googledocs/` (docs win over videos; newer statements win over older ones). No bullet was labelled as a note-taker's comment or "not in video".

### Counts
| | Count |
|---|---|
| Items read | 80 (A 21, B 21, C 15, D 13, E 10), plus 15 audit-tool ideas |
| Skipped as already covered | 46 |
| Added (new technique, step, nuance or claim) | 32 |
| Conflicts resolved | 1: image file names "used by Google" (John Mueller, 2019) vs the image docs' "very light clues"; docs win, recorded in claims.md |
| Moved to avoid | 1: meta keywords tag (new I20; Avoid list line in SKILL.md, together with "restructuring URLs to add keywords") |
| Audit-tool ideas | 15: those the SEO Auditor answers are cited (`align <id>` for cannibalisation, missing exact names in title/H1, unanswered sub-questions, intent mix); the rest are listed as feature ideas in SKILL.md section 6 |

Entries: 128 → 138. Added A25 (exact words and names), A26 (literal, conceptual and visual queries), C8 (Trends filters and 2026 Explore), D14 (free opportunity sizing), E17 (bubble-chart triage), E18 (query segmentation), F18 (out-of-audience queries and loose matches), F19 (long and AI Mode queries), H14 (rebrands and brand names), I20 (meta keywords). Expanded C5 (countries and languages), E13 (voice, average-position caution, BigQuery anonymised rows), F2 (format shifts), H7 (local needs), I13 (don't restructure URLs).

Fixed: the earlier references line said "121 active techniques"; the real split was 109 techniques + 19 avoid entries = 128. Now 118 + 20 = 138.

SKILL.md: Step 0 (basics first; segment classes, voice, position caution), Step 1 (exact names; literal and conceptual wording), Step 2 (bubble chart; free sizing), Step 3 (out-of-audience queries), Step 5 (format shifts), Step 6 (conversational queries), Step 10 (rebrands), local and e-commerce lines, one Avoid line, fuller `align` description and open feature ideas in section 6.

Other files: google.md gained a second-pass video block; claims.md gained the image-filename conflict row, three Google video figures and a video source for the ~15% new-queries figure.

## 2026-11-11: owner videos (REQ-127)
- Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng): claims and verdicts added (references/claims.md). New SEO Auditor command `keyword-fit` (keyword placement per page and the untapped-keyword SERP test; crawler keeps the opening paragraph and image alts).
