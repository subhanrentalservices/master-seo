# Copy standards (AI-tell control, editing passes, claim check)

Working detail for SKILL.md step 6 (techniques O1-O4, D7, D8, J2). Sources: marketing-skills (copywriting AI-tells, copy-editing Seven Sweeps), claude-seo (content_humanize.py, content_verify.py, content_quality.py), Brian Dean/Ahrefs (D8, J2), Google (accuracy, effort, spelling and style questions). Written in our own words. These are writing standards, not Google ranking rules: Google judges helpfulness and accuracy, not whether text "sounds like AI".

## 1. AI tells to remove

**Sentence shapes**
- Contrast reveals: "It's not X, it's Y", "This isn't about X. It's about Y", "not because X, but because Y".
- Negation lists: "No setup. No waiting. No fees." / "no X, no Y, no Z".
- Trailing pile-ons: a finished claim followed by comma clauses that restate it ("..., making it easier, faster and more reliable").
- Self-answered questions and colon reveals: "The result? ...", "The best part: ...", "Here's the thing: ...".
- Stock openers and closers: "In today's fast-paced world", "Whether you're X or Y", "Unlock the power of", "Let's dive in", "In conclusion", "At the end of the day".
- Rule-of-three everywhere; every paragraph the same length; every section ending with a one-line moral.

**Caps**
- No em dashes in titles, H1/H2, CTAs, meta descriptions and short copy; at most 1-2 per page in long copy (prefer commas, colons or full stops).
- At most one sentence fragment and one list of three per section. Vary sentence length on purpose.
- Exclamation marks: rarely, never in headings.

**Vocabulary: replace with the fact it stands for**
delve, leverage, utilise, robust, seamless, streamline, comprehensive, cutting-edge, pivotal, crucial, game-changer, elevate, empower, navigate (figurative), landscape, realm, tapestry, testament, holistic, synergy, unlock, supercharge, "plays a vital role", "it's worth noting", "in order to", "a wide range of".

**Tests**
- Swap test: if a sentence would work unchanged on a competitor's page, rewrite it with a specific fact or flag `[NEED: differentiator]`.
- Synonym test: swapping "leverage" for "use" isn't enough if the sentence says nothing; rewrite from the underlying fact or cut it.
- Missing fact: write `[NEED: <what>]` for the owner. Never fill the gap with a plausible number, name, time frame or guarantee.

## 2. The seven editing sweeps (each sweep re-checks the earlier ones)
1. **Clarity**: one idea per sentence; the reader knows what the page is and who it's for within ~5 seconds.
2. **Voice and tone**: matches the brand voice in the context file; consistent person (we/you).
3. **So what?**: every feature bridged to what it means for the reader.
4. **Prove it**: every claim has evidence nearby (photo, source, case, review) or is softened or cut.
5. **Specificity**: numbers, timeframes and examples, but only verified ones; otherwise `[NEED: ...]`.
6. **Emotion**: the reader's real situation and relief, described honestly; no manufactured fear or urgency.
7. **Zero risk**: objections answered; next step and what happens after it clear near every CTA; only real guarantees with their conditions.

Quick-pass rules (marketing-skills heuristics): most sentences under ~25 words; web paragraphs 2-4 sentences (Backlinko: 1-3 lines); no more than three conjunctions per sentence; active voice; cut very/really/just/actually/in order to.

Process (D8): outline approved > draft in sprints > break > the sweeps > read aloud > second person reviews and fact-checks > final read. Money pages optionally get an expert-persona panel (conversion copywriter, UX writer, sceptical customer, SEO): each scores 1-10; revise until each is at least 7 and the average at least 8 (marketing-skills heuristic).

## 3. Claim verification pass (O4)
1. Extract: percentages, counts, money amounts, durations and turnaround times, ratings, "according to / studies show", years and "in 2025"-style dated claims, comparatives ("faster", "cheapest", "#1", "3x").
2. For each: source within the same paragraph (link to the primary source, named source, or citation) or present in the verified-facts list.
3. Otherwise: cut it, soften it to what is known, or flag `[NEED: source]` for the owner.
4. Business claims (prices, guarantees, credentials, memberships, approvals, response times, years in business, eligibility) only from the verified-facts list.
5. Re-run on the title, meta description, alt text and structured data (Google: AI review applies to metadata too).

## 4. Low-quality signals to self-check (from Google's QRG themes via claude-seo; advisory)
Generic phrasing with no original insight; no first-hand signals; factual errors; identical structure repeated across many pages; no author attribution; filler (padding, generic transitions, restating the obvious); main content mostly copied, paraphrased or AI-generated with little effort. Any of these on a page = rework before publishing. This is a quality check, not an "is it AI?" verdict.

## 5. Hand-off
Full editing of money pages or brand-voice work: `marketing-skills:copy-editing` (sweeps, AI-tell check) and `marketing-skills:copywriting` (new copy). This skill keeps the SEO constraints (intent, target query in title/H1/intro, facts only, no stuffing).
