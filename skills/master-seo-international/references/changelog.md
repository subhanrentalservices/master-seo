# Changelog: master-seo-international

## 2026-10-27: first version (REQ-044)
New skill. Before this, international and multilingual SEO had no home in master-seo (only scattered hreflang mentions in the technical skill).

Built from:
- Google's documentation on multi-regional and multilingual sites and on localized versions (hreflang), fetched 2026-10-26 (paraphrased in `google.md`).
- The international/hreflang sections of the gap analyses of claude-seo (seo-hreflang) and marketing-skills, credited inline.
- International points in the Google Search Central video notes (e.g. hreflang in HTML or HTTP headers is processed faster than in sitemaps; same-language alternates may show as "not indexed"; don't force redirects by location or language) and in the earlier master-seo skills.

Contents: an operating procedure (diagnose → choose URL structure → map locales → implement hreflang one way → localise content and signals → verify → log → measure), sections by site type, checklists, Avoid list, honesty rules; references for techniques, implementation examples (example.com only), claims and Google's position.

Script: `scripts/hreflang-check.mjs` (no dependencies) with `scripts/hreflang-check.test.mjs`. It checks language/region codes (e.g. en-UK → en-GB, EU is not a country), absolute URLs, self-reference, return links, alternates answering 200 and self-canonical, one x-default, hreflang/canonical placed before anything that closes `<head>`, `<html lang>` vs the declared code, untranslated duplicates, and redirects that change with Accept-Language.

Note: the first two writing attempts stopped before finishing; the script and this changelog were completed separately and tested.

## 2026-10-27: second pass (Google video notes batches 8-32, plus batch 33 and the Whisper set)
Read the five digest parts (A-E) for this skill: 77 items plus 20 audit-tool ideas.

| Count | |
|---|---|
| Items read | 77 (+20 audit-tool ideas) |
| Skipped as covered (or out of scope) | 35 (32 already covered; 3 out of scope: right-to-be-forgotten delisting, Public Alerts feeds, Web Stories availability) |
| Added | 36 (SKILL.md procedure points, techniques B10, C20-C22, E8, E9, F11, G8-G10, H4, I11-I13, J4, J5, nuances to A2, A4, B1, B6, B9, C8, C14, C16, D3, F6; claims; the EEA site-reputation note in google.md) |
| Conflicts resolved | 3 (server location: docs win; subdomain "more separate" practice replaced by the 2024 statement in B2; Content-Language for PDFs: docs win, also counted under Avoid) plus 1 script/doc mismatch fixed (es-419) |
| Moved to Avoid | 4 (second TLD with the same content; removing hreflang to test it; Content-Language for PDFs; ".com ranks better than new gTLDs") |

Script: `hreflang-check.mjs` now reports an `<iframe>`/`<img>` inside a head `<noscript>` as a head break (real case from a 2022 video), reports numeric regions such as `es-419` as errors (hreflang doc), and warns on `-LA` (Laos, often meant as Latin America). `hreflang-check.test.mjs` extended; passes.

Audit-tool ideas the bridge already answers: `issues <id>` (basic hreflang), `trends <id>` (which segment drove a drop). Not answerable yet (ideas for the SEO Auditor): multi-geo fetch diff, hreflang reciprocity and ISO validation, per-country Search Console table, raw non-ASCII in robots.txt, sister domains without a canonical choice, `lang` vs detected language.
