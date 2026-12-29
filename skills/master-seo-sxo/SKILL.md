---
name: master-seo-sxo
description: "Search Experience Optimization: check that each page is the right kind of result for the searches it gets and that a searcher can finish their task on it fast, judged with Google's Needs Met scale and user-intent types (Search Quality Rater Guidelines 10 Dec 2026), page-experience and interstitial guidance, and the site's own Search Console queries. Use for 'SXO', 'search experience', 'intent mismatch', 'page type mismatch', 'ranks but no clicks', 'high bounce from Google', 'users don't use the tool', 'why does this page rank badly', 'Needs Met'."
---

# Master SEO: search experience (SXO)

## 1. What this skill is

SEO gets a page shown; SXO makes sure the person who clicks gets what they searched for, quickly, on a phone. Google measures the second part through its quality raters' **Needs Met** rating, which is separate from Page Quality: "useless is useless" even on a high-quality page (QRG 14.0). A page can be well written and still lose because it is the wrong type of result, buries the answer, or blocks the task.

Sources (details in `master-seo-content-value/references/sources.md`): QRG 10 Dec 2026 sections 12-18 (queries, intents, multi-part queries, Needs Met scale, helpful result variety, freshness), Google's page-experience, intrusive-interstitials and title-link docs, the AI optimization guide (Search Console generative-AI reports), and Search Console data. SERP observation is a method, not a Google statement; it is marked **(method)**.

Data rule: free data first (Search Console, Bing Webmaster Tools, Google autosuggest, the live SERP viewed in a browser). Any paid SERP API only with the owner's approval.

## 2. Concepts to apply

**Intent types (QRG 12.7):** Know (learn), **Know Simple** (one fact; answer fits in 1-2 sentences), **Do** (complete an action: "what is my bmi" and "online personality test" are Do, so calculators and tools are Do pages), Website (find a specific site/page), Visit-in-Person. Queries often carry several intents; an intent is "reasonable" if results for it deserve a clear spot on page 1.

**Multi-part queries (12.7.6, new Dec 2026):** a query with several connected conditions has one intent; a result must satisfy every part ("convert heic to jpg on iphone without app" = format + device + constraint).

**Needs Met scale (13):** FullyM (only for a dominant interpretation + a specific result all or most people want), HM+ (new: one of two strong intents served exactly), HM (very helpful, covers all stated key needs, has an outstanding aspect), MM, SM, FailsM. HM is "not appropriate if a page is untrustworthy or has ... outdated or inaccurate information".

**Freshness (18.0):** queries needing recent info only reward up-to-date pages; outdated info can make a result FailsM.

**Variety (16.0):** different formats (text, video, image), depths and perspectives can all be helpful; first-hand experience counts.

## 3. Procedure

### 3.1 Map pages to their real searches
1. Search Console, last 28 days and last 3 months: for each page, its top queries by impressions; position, CTR, clicks. Also the Generative AI performance and Insights reports for query groups that show the site in AI Overviews/AI Mode.
2. Classify each query: intent type, Know Simple or not, multi-part parts, freshness need, device (mobile share).
3. Flag pages whose queries span different intents (e.g. a blog post getting "X converter" Do queries; a tool page getting "what is X" Know queries).

### 3.2 Read the SERP backwards (method)
For each money page's main query (and each flagged page): look at the live mobile SERP for the target country.
- Dominant result type in the top 10 (tool, calculator, guide, list, video, forum, official doc) and its share: >60% strong consensus, 40-60% mixed, <40% fragmented.
- SERP features: AI Overview (which source types it cites), featured snippet type, People Also Ask questions, videos, images, forums.
- Page type mismatch = the page is a different type from a strong consensus. A mismatched page rarely ranks well however good it is: fix by changing the page type, splitting, or targeting the query where the page type matches.

### 3.3 Task-completion test (on a real phone viewport, 360-412 px)
For each page and its main query:
1. **Time to answer/tool**: is the answer or the tool input visible in the first screen without scrolling or closing anything? Count what sits above it (filler, hero text, banners).
2. **Steps to finish**: count taps from landing to result (upload, convert, copy link, download). Every extra step, modal or required option is a drag.
3. **Know Simple**: the fact must be in one sentence near the top, in text (not only an image or tab).
4. **Do**: the input works with paste, drag, keyboard and touch; sensible defaults; result copyable/shareable; errors explain what to do; Cancel, Retry, Reset exist; results survive Back.
5. **Multi-part**: every part of the query is satisfied on this page.
6. **Interstitials and consent** (interstitials doc): nothing covers the MC on load except legally required dialogs that are small and easy to dismiss.
7. **Next step**: after the task, a clear related next action (the likely next search) without pushing the user off the page.
8. **Tool and calculator pages** have their own list: `references/tool-pages.md` (answer above the boxes, honest rounding, sharing, search inside the tool list).
9. **Less text on phones, same facts.** If a phone page feels crowded, shorten there and keep the full wording on desktop. Google indexes the mobile version, so anything that has to rank stays in the mobile HTML and visible or one tap away.
Record each failure with the exact element and screenshot reference.

### 3.4 Snippet promise vs page delivery
- Title link and meta description (title-link and snippet docs): do they promise exactly what the first screen delivers? Mismatch causes pogo-sticking **(method)** and low CTR.
- High impressions + position 1-5 + low CTR: snippet doesn't match intent, or an AI Overview/feature answers it. Position 5-15 + decent CTR: page fits; work on quality/links.
- Year, counts, "free", "no sign-up" claims must be true on the page.

### 3.5 Behaviour data (supporting, not proof)
GA4 or the site's own analytics: engagement time, tool-use events (e.g. calculator compute, upload start/finish), exit after landing. Google says it doesn't use these analytics directly; use them to find pages where searchers don't do the task.

## 4. Per-page SXO score (0-10)

| Dimension | Points |
|---|---|
| Page type matches the SERP consensus for its main queries | 2 |
| Answer/tool in the first mobile screen, no filler or overlay before it | 2 |
| Task finished in the fewest reasonable steps; all obvious controls present | 2 |
| Covers all parts of multi-part/related intents seen in Search Console | 1 |
| Snippet promise = first-screen delivery; CTR in line with position | 1 |
| Fresh where the query needs fresh; accurate | 1 |
| Page experience: CWV good, no intrusive interstitials, readable on mobile | 1 |

Site SXO score = impressions-weighted average of page scores (show top pages individually).

## 5. Output
Table per page: main queries (intent), SERP consensus, page type, first-screen check, steps to finish, issues (element, why it fails the searcher, source section), fix, expected effect. No changes during an audit unless asked.

## 6. Don'ts
- Don't treat bounce rate or dwell time as Google ranking factors.
- Don't create a page per query variation (scaled content abuse, see `master-seo-content-value`).
- Don't add filler to "match competitors' length"; Google has no preferred word count.
- Don't hide the core answer in an accordion only because a competitor does; put it in text.
