---
name: master-seo-ai-check
description: "Check and rewrite every text before it is published or sent so it doesn't read like an unedited AI draft. Use for all writing: web pages, blog posts, meta titles and descriptions, Google Business Profile, Facebook, LinkedIn and Reddit posts, outreach and client emails, documents and reports. Triggers: \"AI check\", \"remove AI wording\", \"sounds like AI\", \"humanize\", \"de-slop\", \"AI detector\", and automatically before any text leaves the session."
---

# Master SEO: AI-wording check

## 1. What this is

Every piece of text goes through this check before it is published, posted, sent or handed over, with no exceptions for short texts.

**What the check can and can't do:**
- No tool can prove who wrote a text.
- Google's guidance is that helpful content is fine however it was made. Scaled, unreviewed AI pages are spam.
- So the goal isn't to "beat a detector". It is to remove the habits readers notice in unedited AI drafts and to make the text specific, sourced and useful.

## 2. Procedure (every text)

1. **Write from facts.** Use only verified facts: the project's verified-facts list, a primary source or the owner's own words. Say something specific: a number, a place, a condition or a limit.
2. **Run the check.** The bundled checker needs only Node.js: `node <skills>/master-seo-content/scripts/ai-style-check.mjs <file.md|page.html|URL>` (style score and every hit). If the optional SEO Auditor app runs, `node <seo-auditor>/src/cli.mjs ai-check <file|url>` (or `-` for pasted text) adds the phrase list for short texts; exit code 1 means fail.
3. **Rewrite every hit** (see the table). Re-run until it says **PASS**. For 300+ words, also aim for an ai-style score of **85 or more**: 100 is the target for important pages.
   - **Optional model detector (SEO Auditor app only):** `node <seo-auditor>/src/cli.mjs ai-detect <url|file>` (or `ai-check --detect`) runs the SEO Auditor's local fine-tuned DeBERTa detector, GPTZero-style: page AI % and the most AI-like blocks. Pass = page under 20% and no block at 50%+. Since 15 Nov 2026 (v3) it is trained on 23 models (GPT, Claude, Gemini, Llama, Gemma, Qwen, DeepSeek, Grok, GLM, Nemotron) and catches 99% of held-out AI text; Claude's drafts score 82-100% (all 105 live pages on 19 Nov 2026); short texts rewritten sentence by sentence can pass, long fact-dense sections need a person's skeleton. Report the number honestly, never count a pass that robust_check marks FRAGILE, and never claim a text is human-written. It also flags some formal human prose (15% of Wikipedia passages). Details and limits: `<seo-auditor>/detector/README.md`.
4. **Read it aloud once.** Would a person at this business say it this way to a customer? Fix anything stiff.
5. **Record it.** For site pages, note "ai-check PASS (style N)" in the task log or commit message.

## 3. What the check flags, and the fix

| Flag | Example | Rewrite |
|---|---|---|
| em dash | "Repairs done right — every time." | A full stop or comma. Two sentences are fine. |
| it's not X, it's Y | "It's not just a repair, it's peace of mind." | State the real claim: "The repair has a lifetime paint warranty." |
| not just X but Y | "not only towing but also repairs" | "We arrange the tow and do the repair." |
| no X, no Y, no Z | "No stress, no paperwork, no waiting." | Say what actually happens, once. |
| stiff connector | "Moreover, ..." "Additionally, ..." | Drop it or use "Also" / "And". |
| stock opener | "When it comes to ...", "In today's world ..." | Start with the answer. |
| summary closer | "In conclusion", "Ultimately," | End on the last useful fact or the next step. |
| hype word | unlock, seamless, elevate, robust, delve, nestled, boasts | A plain verb and a fact. |
| stock phrase | "rest assured", "peace of mind", "a wide range of", "tailored to your needs" | Name the thing. |
| sentence lengths too even | every sentence 15-20 words | Vary them, but mostly by joining ideas into longer sentences (human web writing averages 20-25 words; very short fragments like "Twice." are a Claude habit, 14% of its sentences vs 7% for people). |
| one word opens many sentences | "We ... We ... We ..." | Change the subject: the car, the insurer, you, the cost. |
| "A, B and C" lists everywhere | "fuel, tolls and fines" | Keep lists of three only when there really are three. Otherwise split them ("Fuel and tolls are yours, and so is any fine"). |
| "Label: text" bullets | "**Speed:** fast" | Write the point as a sentence, or use a table. |
| repeated phrasing | the same 4-word run 2-3 times | Vary it: "their insurer", "the other driver's insurer". Say the address once. |
| questions as every heading | 8 of 8 H2s are questions | Keep questions for FAQ sections. |

## 4. By text type

- **Web pages and blog posts:** pass, and a style score of 85+ (target 100) on 300+ words. Keep facts, links and schema unchanged while rewriting. Never invent experience to sound human.
- **Titles, meta descriptions, GBP/Facebook/LinkedIn posts, Reddit replies:** a phrase-check pass. Keep within the length limits. No hype words.
- **Emails, outreach, owner reports and documents:** a phrase-check pass. Plain and specific. Never paste the check's own scores into customer-facing text.
- **Chat replies to the owner:** the same habits apply. Write plainly, with no em dashes and no "it's not X, it's Y".

## 5. Avoid

- "Humanizer" tools that swap synonyms or add typos. They make text worse, and the result can still be scaled content abuse. Tested 2026-11-12 with the best open model (jialinyyzz/humanizer, `<seo-auditor>/humanizer/`): detector scores fell only where the text got rough (stray HTML, "kinda stuff", changed meaning); after fixing grammar and meaning the scores went back to 38-100%. Not for publishing as is.
- Adding fake personal stories, fake experience or invented numbers to "sound human". That breaks the honesty rules and Google's spam policies.
- Rewriting quotes, legal wording, prices or verified facts just to change the score. Keep them exact, and change the wording around them.

## 6. Hand-offs

- **Text that must also pass a model detector** (a page flagged by `ai-detect`): this phrase check catches surface habits; the
  detector reads the shape of the writing. Tested 15 Nov 2026: a person's draft edited by Claude passes (0-18%), text
  Claude wrote from scratch does not, whatever the style. So the honest route is a human draft plus Claude's edit.

- Full blog rewrites: `master-seo-content` Step 12b.
- Site-wide scoring: the SEO Auditor `audit` checks `ai_style` and `thin_thinking`.
- Copy and editing craft: `marketing-skills:copy-editing` and `marketing-skills:copywriting`.

## 7. Changelog

- 2026-11-15: detector v3 (23 models); detector text updated with the finding that only a
  human skeleton edited by Claude passes.

- 2026-11-14: short-sentence advice reversed to match measured human writing; detector-level rewriting
  needs a human draft. ai-style.mjs now flags too many very short sentences instead of too few.
- 2026-11-12: model detector added (`ai-detect`, `ai-check --detect`): desklib DeBERTa-v3-large fine-tuned on unedited Claude drafts and ChatGPT text vs pre-2022 human articles; held-out test 481 passages, AUC 1.000, no human passage flagged. First scan: all 101 live picturetolink.com pages 87-100% AI-like. Humanizer model tested and not recommended (see Avoid).
- 2026-11-11: created. SEO Auditor `ai-check` command added (src/ai-check.mjs: phrase tells for any length, plus ai-style for 300+ words; tests in test/ai-check.test.mjs). First use: not-at-fault-claims-victoria.html went from style 70 to 80 to 100 (PASS).
