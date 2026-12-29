---
name: master-seo-content
description: "Plan, write, edit, optimise and maintain pages that rank, get cited and convert, checked against Google's current documentation: intent and page type, briefs, templates, people-first quality (Who/How/Why, E-E-A-T), titles, meta descriptions, images, AI-assisted drafting, copy editing, SEO-safe CRO, refreshes, audits, cannibalisation, pruning and scaled-page gates. Use for \"write a blog post\", \"content brief\", \"optimise this page\", \"improve my title\", \"update old content\", \"content audit\", \"why won't this page rank\", \"programmatic pages\"."
---

# Master SEO: content and on-page

## 1. What this skill is

An operating procedure Claude runs end to end to create, fix and maintain pages: diagnose, decide, change, verify, log, measure. Sources, in order of authority:
1. **Google's documentation** (Search Central docs, fetched 2026-10-26; summaries with URLs and dates in `references/google.md`). **Google wins every conflict.**
2. **Google Search Central videos** (Search Relations team; notes batches 1-32 in the owner's learning folder; second pass merged 2026-10-27 as techniques T1-T23). Newer Google statements win over older ones.
3. **Brian Dean (Backlinko) and Ahrefs videos** (the original 95 techniques, `references/techniques.md`).
4. **claude-seo** (MIT, agricidaniel) and **marketing-skills** (MIT, Corey Haines), compared 2026-10-26; additions in `references/techniques-2026.md`.

Where Google is silent, take the more conservative, evidence-backed position and say so. Technique ids (A1, M3...) point into the references. Dated items to avoid: `references/avoid.md`.

## 2. Operating procedure

Run the steps in order. New page: steps 0-10. Existing page: step 0, then step 11, which sends you back into the right step. Whole site: step 12. Many similar pages: step 13 before anything is built.

### Step 0. Set up (every task)
- Identify the site type (local service, SaaS, content/blog, e-commerce, affiliate) and use its notes in section 3.
- Load the business facts: the verified-facts list and, if it exists, `.agents/product-marketing.md` (audience, objections, customer wording, proof). Facts not in either are unconfirmed: write `[NEED: ...]` and ask the owner.
- If the SEO Auditor runs (`node <skills>/master-seo/scripts/seo-auditor.mjs projects`), get the project id and run `report <id>`. If not, use the free fallbacks in section 6.

### Step 1. Decide whether the page should exist (A3, A5, A13, A14, M3, M4)
- Answer: who is this for, who would share, link to or cite it, and how will it rank? No answer, no page.
- Check for an existing page on the topic: `site:domain.com topic`, Search Console Pages report, auditor `align <id>` (merge candidates). If one exists, improve it (I4).
- One page per distinct intent. Google the sub-topic and the main keyword: mostly the same results = one page.
- Non-commodity test (Google AI guide, 2026): what can this page say that common knowledge or a generic AI answer can't (first-hand experience, own data, a real case, an expert's take)? If nothing, don't publish yet.
- Bulk publishing (scheduled or daily posts): run the auditor and read `article_no_first_hand`. If most articles have no line from the business's own work, slow the schedule and add real experience (interview the owner) before more posts go out; never invent it. During a core update rollout make no panic changes; judge after it completes (Nov 2026 core-update reel, claims.md).
- Interview first (Google's generative-AI guidance; heytony.agency carousel, 2026-10): don't prompt "write a blog about X". Ask the owner or expert 5-8 questions to pull out experience, expertise, opinions, examples and stories, then build the draft on their answers only; never invent experience. Before publishing: edit, fact-check, add what's missing, make it sound like them, and ask "would they send this page to their best client?" If not, hold it.
- Search-engine-first warning signs (Google): writing to a word count, entering a topic with no expertise for traffic, many pages on many topics hoping some rank, promising answers that don't exist. Any yes = stop and rethink.
- Over-served topic ("page 9,001")? Prefer an under-served angle nobody covers well; a Trends "Trending now" term only where the site has expertise, never a page per related term (T3; Google video: Gary Illyes and Martin Splitt, 2023; John Mueller, 2024).
- Ideas from the site's own data: queries you'd expect but don't get in Search Console, regional Trends queries with no traffic, demand that differs from your best-converting pages, seasonal peaks in 16 months of data (T15; auditor `report <id>` query gaps).
- Output: go/no-go, the one target topic (parent keyword) and the URL.

### Step 2. Read the SERP and the page type (A1, A2, N7, N8)
- Search logged out, in the target location. For the top 10 record the 3 Cs: content type, format, angle; plus features (AI Overview, featured snippet, People Also Ask, video, local pack, shopping, forums).
- Classify each result as landing, blog post, product, service, hybrid service+content, comparison, local or tool. >60% one type = build that type; 40-60% = mixed; <40% = fragmented, room for a different format (claude-seo heuristic).
- Mismatch check for existing pages: blog post in a product or local SERP is critical; blog vs comparison or product vs informational is high (N8).
- Name the search surface the page must win (organic result, AI answer, local pack, forum thread) and the business action it should lead to.
- Output: "Searchers want [type] in [format] from [angle]; success = [measurable action]".

### Step 3. Write the brief (B1-B8, N1-N6)
- Mode: **improve** (fetch the page; mark keep / strengthen / add; prefer targeted fixes) or **new**.
- Competitors: keep the 2-3 (up to 5) results that match the dominant intent; drop encyclopedias, forums, marketplaces, directories, news, aggregators, government and SEO-tool sites. Fewer than 3 real competitors left = say the field is thin.
- Outline from their shared H2/H3s, People Also Ask, autosuggest, related searches and the reader's next ~5 questions. Paid gap tools are optional; free route: GSC queries of a similar page, manual SERP reading, or give an LLM the competitor headings plus your outline and ask what's missing. Take subtopics and vocabulary only, never text.
- **Website relevance rule:** every heading, subtopic and FAQ must be something this business really does or knows. Never copy a competitor section for a service the business doesn't offer.
- **Hub rule:** a hub or "types of" page covers and links every relevant existing child page and invents none.
- **Information gain (mandatory):** state in one line what this page adds that no ranking page has. "More detail" or "better formatting" doesn't count.
- Per H2: format (list, table, steps, definition), which keyword or close variant fits the heading (not all of them), and whether it targets a snippet.
- Output (fixed): intent (3-4 lines) > competitor table > gaps > outline (H1, slug) > title and meta drafts > information gain > E-E-A-T needs (who, how, proof) > 3-5 internal links in and out with anchors > CTA. In client-facing briefs don't name tools or frameworks.

### Step 4. Pick the template (C6-C9, N9; detail in `references/briefs-and-templates.md`)
- Listicle, step-by-step guide, definition, beginner's guide (C6-C9); service page, case study, hub, landing page, about page, homepage, help article, product page (N9, T11, T19, T20).
- Templated outlines (same headings, unique body) are fine; spun or AI filler inside them is not (T4).
- Service page order: what it is > who it's for > how it works > cost (range or "depends on", only real figures) > proof > why choose us (3-5 true specifics) > FAQ from real customer questions > CTA that lowers risk.
- Recurring or seasonal topics: one evergreen URL updated each cycle (C10, C11).

### Step 5. Draft (C1-C4, D1-D11, J1-J2, M1-M9, T2-T8)
- Semantic or "NLP" term lists from Surfer, Frase, NeuronWriter or Rankability (Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng)): use the list to spot subtopics and questions the ranking pages cover that yours doesn't, then answer them in your own words. Google has no "LSI keywords" and counts no term quotas; stuffing a term list is keyword stuffing. AI drafting with such a list is fine only when an expert edits it (no scaled, unreviewed pages). Readability from the same video: short paragraphs, clear headings, skimmable lists, an image or table every few paragraphs where it helps.
- Decide the point first: a task the reader must do or a concept to understand; that sets the structure (T6; Google video: Lizzi Sassman, 2020).
- Say plainly what the business or product does, in the words customers search with; many pages never state it (T5; Google videos: John Mueller, 2023; Martin Splitt, 2019).
- Answer first: the direct answer in the first sentence or first viewport; stories and background optional after it (Google video: Danny Sullivan, 2023). Intro of about 5 short lines. Never invent a statistic for a hook.
- Each section opens with a one-line answer, then context and scope, and makes sense alone, because readers land mid-page from snippets and "Read more" links (T8). Google says you don't need to chunk or rewrite content for AI (C2 corrected, L15).
- Under every question heading the first sentence is the answer ("Yes, quotes are free.", "A few days to a few weeks."), or a table or list sits straight under it. A question H2 that goes straight into sub-headings or cards needs one summary sentence first. The SEO Auditor flags misses as "Question headings not answered straight away" (experimental). "Answer in the first 100-150 words of each section" is a creator's figure, not Google's (claims.md, batch 38, 2026-11-04).
- Important content in the main body: Google weights the page's "centerpiece" over sidebars and footers (T2).
- Cover every vital point, then stop; trimming can make a page more helpful, padding never does (C3, T4). Google: no ideal page length, word count is not a factor.
- Proof only you can give: own photos and screenshots, data, test notes, real case notes, named author or reviewer with real credentials (A7, A8, M2).
- **Who / How / Why** (Google, M1): byline where readers expect one, linking to an author page with real background; say how the content was made where readers would ask (testing method, data source, AI assistance); the reason it exists is to help the reader. Never fabricate profiles, names, headshots or credentials.
- YMYL-adjacent topics (money, health, safety, legal, insurance): state the jurisdiction, "general information, not advice", dated figures, "subject to assessment" for eligibility, and a named qualified reviewer (M9).
- AI drafting: a human writes the brief (perspective, story, steps, real facts); AI outlines, tightens and drafts short copy; a human finishes. Fact-check every claim, including title, meta description, alt text and structured data (Google gen-AI guidance, M7). LLMs repeat widely blogged SEO myths even with the source pasted in (T7). No AI-written about-us or marketing copy.
- Next step at the end: service or product page, related guide, or a content upgrade (D2, G3, G5).

### Step 6. Edit and verify (O1-O4; `references/copy-standards.md`)
- Run the editing passes: clarity > voice > so-what > prove it > specificity > emotion (felt, never manipulated) > zero risk (objections answered, next step clear).
- Remove AI tells (contrast reveals, negation lists, trailing comma pile-ons, stock openers, self-answered questions, filler vocabulary). Swap test: a sentence that would fit a competitor's page unchanged gets rewritten or flagged `[NEED: differentiator]`.
- **Claim check:** list every number, money figure, percentage, dated claim, comparative and "studies show". Each needs a source next to it or must be in the verified-facts list; otherwise cut it or flag it for the owner.
- Google self-assessment (M2, `references/google.md`): original, substantial, beyond the obvious, descriptive non-exaggerated heading, no easily verified errors, no spelling issues, effort and accuracy visible. Use the questions as prompts, not a box-ticking list (T22).
- Full editing work on money pages can go to `marketing-skills:copy-editing`.

### Step 7. On-page elements (E1-E7, S9, S10)
- Keyword or its main words in the title (near the start), the main heading, a short hyphenated lowercase slug (new pages only) and the opening paragraph. Then stop. No density, no counts, no city lists (E1-E3; keyword stuffing policy names blocks of city and region lists).
- Placement check (Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng)): the videos' list is title, meta description, H1, one H2, the first paragraph and an image alt, plus internal links, at least one external link, a video and schema. Use it as a gap check (`seo-auditor keyword-fit <id> "<kw>" --url <page>`), not a quota: put the words where they read naturally; an image alt must describe the image (never add a suburb or keyword the photo doesn't show); add a video and VideoObject only for a real video; Google needs none of these slots to rank a page.
- Title (Google title-link doc): unique, descriptive, concise; no length limit but it truncates to device width, so keep the key words early (about 50-60 characters is a display heuristic only); brand once with a delimiter; no boilerplate repeated across pages; year only if the page is current; nothing exaggerated. Write at least 5 options (10 for important pages) and pick the most accurate (E4, D3).
- Title details (T9): no fast-changing prices in the title; symbols allowed but misleading ones may be dropped; about and author pages titled with the real name; title and H1 may differ but stay related.
- Make the main heading the most prominent text, ideally the first visible `<h1>`. Multiple H1s are allowed; one clear main heading is good practice. Every templated page gets its own descriptive H1. Visual size follows heading importance (Google judges headings from rendered styling); no big styled divs posing as headings, no hidden extra H1s (T9, L31).
- Text Google can use: nothing important only in CSS `content` or inside images; no meta keywords tag work (T11, L26). Volatile prices, stock or dates that would make a misleading snippet go in `data-nosnippet` (T10).
- Meta description (Google snippet doc): unique per page, a specific summary or pitch; facts like price, author, date or hours can be listed; no length limit (truncated to fit); generate programmatically from page data on large sites. Google mostly builds snippets from page content, so the visible copy matters more (E5).
- Internal links: every page you care about gets at least one contextual link; descriptive anchors that make sense alone; don't chain links side by side; no magic number (S9).
- Semantic HTML: real heading elements, real `<table>` for tables, `<a href>` links. It helps understanding; it is not a ranking factor; heading order doesn't matter to Google, keep it logical for accessibility (S10).
- Dates (M8): visible, labelled ("Published", "Last updated"), matching `datePublished`/`dateModified`; change only after a substantive update; no future dates.
- Structured data only where it matches visible content and is eligible: Article/BlogPosting with author markup, BreadcrumbList, Product, LocalBusiness, Organization, VideoObject, ProfilePage. No FAQPage for rich results (retired 7 May 2026), no HowTo (deprecated Sept 2023), no self-serving review stars. Detail goes to `claude-seo:seo-schema` or `marketing-skills:schema`.
- Long pages: a TOC with jump links; keep the linked content visible (not in collapsed tabs), and don't strip the URL hash or force scroll on load, so "Read more" deep links can work (S6).
- Verify: view-source for `<title`, `<h1`, meta description, canonical, robots; render at phone width. On JavaScript sites compare the raw HTML title, the rendered title and the title in a `site:` search: a generic server title can make Google use the H1 (T9). Auditor: `issues <id>` flags missing or duplicate titles, descriptions, headings and alt text.

### Step 8. Images (R1-R5; `references/images.md`)
- Use `<img src>` (Google doesn't index CSS background images); supported formats BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; `srcset`/`<picture>` always with an `src` fallback.
- Alt text describes the image in context; no keyword lists. Short descriptive file names. Place images next to the text they illustrate.
- Set the preferred preview image with `og:image` or `primaryImageOfPage`: representative, high resolution, not the logo, no heavy text, no extreme aspect ratio.
- Real work shown only with genuine photos (and customer consent). AI images only as labelled illustrations, with IPTC `DigitalSourceType` metadata.
- Width/height on every image; never lazy-load the hero/LCP image. Performance detail: `master-seo-technical`.
- Decide first whether image search fits the page's goal; image-led pages (galleries, portfolios) still need a title, context and text; key text never only inside an image; roll image fixes out on a sample of pages first. On accident, injury or medical topics, no graphic photo as the lead image (SafeSearch blurring of graphic images is unconfirmed; `images.md` section 7).

### Step 9. Conversion without hurting SEO (P1-P5; `references/seo-safe-cro.md`)
- One primary action visible in the first viewport and repeated at decision points; trust signals next to CTAs; objections answered; forms short with visible labels. CTAs worded from the reader's side; nothing important only in a carousel; accessibility basics (contrast, visible focus, skip link, labelled fields) (T16).
- SEO constraints on every CRO change: content stays in the HTML and crawlable; title, H1 and intro keep the target query; no intrusive mobile interstitials; no back-button hijacking (spam policy, Apr 2026); no fake urgency, offers or proof; one change at a time, logged with a baseline.
- The full conversion audit goes to `marketing-skills:cro` (forms: its form reference; tests: `marketing-skills:ab-testing`).

### Step 10. Publish, log, measure
- Request indexing in URL Inspection for important pages; add links from relevant strong pages; submit IndexNow where the site uses it.
- Log the change: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> new-page "<summary>" <url>` (kinds: title, content, links, technical, schema, new-page, redirect, other). No auditor: add a dated row to the site's change log.
- Measure after a few weeks (Google: some changes take hours, others months), then monthly: clicks, impressions, CTR, queries for the URL, plus the business action. Generative AI performance report for AI Overview/AI Mode impressions (S3). Give new pages 6-12 months before a rewrite.
- GSC caveat: claude-seo reports impressions, CTR and position were unreliable 13 May 2025 - 27 Apr 2026 (clicks unaffected). Not in the fetched Google docs; check Search Console's Data anomalies page. Use clicks for comparisons across that window (S5).

### Step 11. Improve an existing page (H1-H14, I4, S1, S2)
Work in this order and stop at the first real cause:
1. **Eligible?** URL Inspection: indexed, no noindex, not blocked, canonical as declared, no manual action (H1). Many pages crawled or discovered but not indexed with no technical cause = judge overall site quality as an outsider (T1). Indexed but never shown = does it answer the queries, and are they actually searched?
2. **Cannibalisation** (I4): two or more of your URLs get impressions for one query and the ranking URL switches (auditor `align <id>`). Keep the stronger page, merge the useful parts, 301 the weaker, fix internal links.
3. **Intent mismatch** (H2, N8): wrong page type for the SERP = rewrite on the same URL, keeping facts others cite (H7).
4. **High impressions, low clicks** (S1, E6; auditor `intent-gap <id>`): GSC Pages > page > Queries. Compare CTR with your own pages at similar positions (no fixed benchmarks). **Intent first, title last** (2026-11-19): search the query, read the top 3 results, the AI Overview and People also ask (`aio-gap`), list what they cover that the page doesn't, add it to the page, and only then rework the title, description and opening. A title tweak alone rarely earns the click, and a new title on a page that doesn't answer the search is a promise the page breaks. Check the SERP for features taking the click. Searches for another brand's site or phone number ("youi.insurance", "1300 ...") are navigational: no content change wins them. If the queries belong to another audience (on-page feedback, comments, clicks with no action), de-SEO instead: rewrite in the real audience's words, make the page more specific or split it, and judge by task completion, not clicks (T14; auditor `align <id>` intent mix).
5. **Striking distance** (H13): queries at ~3-5 and 8-20 with impressions (no volume floor on small sites). Query words in title, H1 and intro; add missing subtopics and internal links (auditor `report`, Page 2 > page 1). Before updating, search the query again and compare today's results with what ranked when the page was written: different page types or angles mean the intent moved, and the page has to move with it. Page 2 is where an update most often lifts a page to page 1; from page 5 an update alone rarely does. Link to it from pages Google already shows (impressions and clicks in GSC, so its crawler visits them often) on the same topic (`intent-gap` lists them). Before adding a section, check the site has no live page that already targets that sub-question; link to it instead (cannibalisation, point 2).
6. **Unanswered queries** (H10-H12): queries the page gets impressions for but never answers; page-level gap vs pages above you; add one angle nobody covers.
   - Before adding an answer, search the page's own text and Q&A for it, and the rest of the site. Add it to the page Google already shows for the query; make a new page only when no existing page fits the intent. Drop brand, off-topic and one-impression noise. (2026-12-23)
   - Two checks can pull against each other: a phrase the page must contain and a limit on repeating it. After trimming repeats, run the "is every target phrase still used" check again.
7. **Decay** (H4, H5, S2, T12, auditor `decay <id>`): a strategy question, not an age penalty: do you still want to be found for it, and is it still accurate? Qualify before rewriting (links competitive, clear historic loss, real content problem). After a core update: wait until it finishes plus a week, compare a week before with a week after; a small drop (2 to 4) needs no action; a large drop (4 to 29) gets the self-assessment (Google core-updates doc).
8. **Refresh rules** (H3, H6, H8, S4): not if already top 3 (small edits only); at least 6-12 months old; real updates only (new data, current examples, stale items removed); change visible date and `dateModified` only then, with a visible dated note for significant updates; never for typos or link fixes; re-promote. Rewrite instead of refresh when the angle, audience or SERP format changed.
9. **Stuck despite good content** (H1): compare referring domains with the top 10; if yours are weaker it's links (`master-seo-links`).
- Log every change (`log <id> ... content|title "<what changed>" <url>`) and re-check after 2-4 weeks, then at 3 months.

### Step 11a. Tool and calculator pages: searched numbers, proof, no repeats (2026-12-29)
- **Searched numbers.** Pull the queries each page is shown for (Search Console, 90 days, no clicks needed) and check that the page has the exact number people typed: "1 hour of 4K", "25 MP", "150 cm". Add missing variants as rows of one table or as presets on the same URL, never as a page per number. Then add the searched question with its answer in the first sentence. Keep the Q&A to 6-8 entries.
- **Pages missing from Search Console's list.** Sort by impressions before calling a page unindexed: a page with impressions and no clicks drops off the first rows. Head terms on page 3-6 are an authority problem (links); long questions are the ones text can win.
- **First-hand proof.** Show what was really tested: known-answer cases the reader can repeat, and a fault you found in your own tool with its date and the fix. Take it from the test suite and the commit log; never write a story that didn't happen.
- **No sentence on two pages.** The usual sources are shared parts, not articles: card blurbs copied from descriptions, notes under a tool, the same privacy answer. Cards show titles only; a shared rule stands once and is linked. Form labels, legal notices, bylines and code samples may repeat. This is a quality rule, not a Google penalty: Google says duplicate text within a site isn't a violation by itself.

### Step 12. Site content audit (yearly; I1-I5, S8)
- Inventory indexable URLs (sitemap, GSC export, crawl). For each: 12 months of clicks and impressions, referring domains, topic fit, non-search value (auditor `decay <id>` lists "pages Google shows for nothing"; `lost <id>` lists removed pages worth redirecting).
- Decide per page: update / merge / re-target / keep / delete. Google: deleting is a last resort for content that can't be salvaged; adding or removing lots of content to look fresh doesn't help. Never delete contact, about, policy or utility pages for low traffic.
- Group by URL pattern: a weak section (thin tags, low-quality UGC) can drag crawling of that pattern; improve, consolidate or noindex it (Google video).
- Lifecycle rules (T12, T13): time-bound posts keep their original date as a record (fix broken links; "may be out of date" banner only after a manual review); a post replaced by evergreen docs gets a 301, `rel=canonical` only between truly equivalent pages (L30); retired products or features get a short explanation page, then a redirect; merge overlapping pages from different teams; group one- or two-sentence help pages into denser ones; stagger review dates.
- User-generated content counts as the site's own: moderation, trust levels, `rel="ugc"` on user links, new UGC pages `noindex` until they meet the quality bar (T17).
- Deleting, merging or redirecting pages = **ask the owner**. Afterwards fix internal links and log the redirects.

### Step 12a. Posting pace (2026-12-25)
- Google gives no number, and posting often isn't a ranking factor (references/avoid.md). Set the pace by how many posts a week can be checked properly: own test or data, facts read on the source page, pictures, links.
- Default for a small site: **two posts a week on fixed days**. Posts on the site's main topic go first, side topics later.
- Before a post goes out, read it against Step 11 again. If it isn't ready, move it; don't publish to keep the rhythm. Improving a page that already gets impressions counts as that slot's work.
- Review after about 5 weeks in Search Console: new posts indexed? any impressions? If most get none, slow down and improve existing pages before adding more. Changing the pace = ask the owner.

### Step 12b. Rewrite a whole blog that "reads as AI" (2026-11-09)
Owners usually mean sameness, not banned words. Measure before rewriting: auditor `templated <id>` lists headings stamped across most pages of a section (e.g. "Key Takeaways" on 100% of posts). SEO Machine's content scorer (github.com/TheCraigHewitt/seomachine, MIT) can rate such posts 90+ on "humanity" because it checks phrases, not sameness or experience.
1. **Snapshot every link first** (internal and external, per post) and fail any rewrite that loses one; anchor text may change, hrefs may not.
2. **Interview in batches, in publish order.** Before about 5–10 posts, ask the owner 2–3 short questions per post: what they see most, the usual mistake, one real job with no names or plates. Answers by text or voice note go into the post in their words. Never invent experience; leave a slot empty rather than fake it.
3. **Write context files once:** brand voice (who is talking; "we" for the business, "I" only for the named author's real experience), a style guide that replaces the fixed template (structure chosen by intent: steps, rule then exceptions, comparison, checklist, story), the banned-pattern list, verified facts and an internal-links map.
4. **Don't bulk-publish rewrites.** Keep the posting cadence, rewrite next-due first, and pause a post that isn't rewritten in time. Live posts keep URL and date; set `dateModified` only for real changes.
5. **Ignore scorer advice that fights Google:** "expand to 2,000 words" (no preferred length) and "exact keyword in the H1" when it reads unnaturally.
6. **Be honest about authorship.** Don't run tools whose purpose is hiding AI involvement (watermark or "make it look human" scrubbers). Keep the editorial policy true about how AI tools are used, and put the named author's real review and experience behind the byline.
7. **Measure structure and depth, not just phrases (2026-11-10).** `node <skills>/master-seo-content/scripts/ai-style-check.mjs <post.md|page.html|URL>` gives a style score (100 = none of the draft habits; rewrite under 85) and a depth score (heuristic; under 75 = describes but doesn't advise). The SEO Auditor raises the same as `ai_style` and `thin_thinking` notices in `issues`. On one site, a first rewrite that only removed banned words and repetition scored 75.8 against the originals' 75.6: the structure ("**Label:** text" bullets, sentences all one length, "The" opening a sixth of sentences, three-item lists everywhere) was untouched. URLs score depth a little lower than the source file because sidebars and link blocks count as text.
8. **The standard that moved the score (editor standard v2):** no "**Label:** text" lists (prose or plain bullets); at least one sentence in seven of 8 words or fewer; no word opening more than one sentence in ten; fewer three-item lists; paragraphs of mixed size. And the thinking: a verdict ("if X, do Y"), the mechanism (why it works), one misconception corrected from the post's own sources, a worked example with real numbers, honest trade-offs including where the owner's product isn't the best choice, and nothing that would fit another topic unchanged. Pilot it on the two worst posts and read them before rolling out; on picturetolink.com those went from 50 to 100 and read like an editor's work.
9. **Don't let writers game the checker.** Splitting sentences or breaking a real list just to pass is worse than a 90. Numbers added to raise depth must come from the page's sources or the site's own measured data; check every ratio and sum the writer adds (agents produced a wrong 5:2 ratio and advice that contradicted a stated platform minimum). Fact errors found during rewrites go on a dated fact-check list, verified on the official page, not "fixed" from memory.

### Step 13. Scaled or programmatic pages (Q1-Q4; `references/programmatic-gate.md`)
- Before building any set of similar pages: each page needs its own real data and its own intent; no swapped-variable pages, no city-swap pages without a real location, no pages for every fan-out variation.
- Gate: sample pages reviewed by a human, uniqueness and usefulness checked, owner approval, publish in batches, track indexed vs intended per sitemap, kill criteria set in advance. Route the decision through the `programmatic-seo-gate` skill if installed.

## 3. By site type

**Local service business**
- One page per real service; service and place named naturally in title, H1 and first line. No suburb-swap pages, no blocks of suburb names (doorway and keyword-stuffing policies). Area pages only for real locations.
- First viewport: what you do, where, the call or booking action. Then what happens next, what to bring, real proof (genuine job photos with consent, named reviewer, case notes).
- Guides answer real customer problems and end at the service or enquiry page. Service pages reviewed each quarter or when facts change (S4).
- YMYL-adjacent services (insurance, legal, health): jurisdiction, general-information note, "subject to assessment", no promised outcomes (M9).
- Small sites: no volume floors, no fixed-threshold audits; featured snippets low priority.
- About page with what you do, areas served, locations, hours and contact; proof that answers pre-purchase questions (genuine photos, a service-area map, short how-to videos) (T20).

**SaaS / software**
- Problem-led content that brings the product in only where it truly helps; free tools where the SERP rewards tools; content upgrades on posts that rank.
- Programmatic sets (integrations, templates, glossary) only through the gate (step 13). Judge content by trials and customers.
- Help docs built from real support questions, judged by task completion and support load; changelog-style handling of retired features (T6, T12, T14). A login page that must stay indexable gets a short description of the service (T20).
- Comparison pages: real, dated, verifiable comparisons (`master-seo-saas`).

**Content / blog / publisher**
- Keystone pages by traffic potential; templates by SERP format; bylines, author pages and a visible date on every article (M6, M8).
- Discover rewards in-depth, original, timely content and expertise judged topic by topic; no clickbait (Google, Feb 2026).
- Third-party, sponsored or freelance content must be integrated, authored and overseen; content hosted mainly to borrow the site's ranking signals breaks the site reputation policy.
- Archive work matters most: refresh, consolidate, audit (steps 11-12).
- Ongoing stories: one updated page or several interlinked, timestamped pages plus a hub; one clear visible date per article (T13, M8). Comments and forums held to the site's own standard (T17).

**E-commerce**
- Transactional queries rank product and category pages, not long articles. Decision-order layout: images, price, options, stock, comparisons near the top.
- Unique titles and descriptions per product, generated from real attributes without gaps or duplication (Google title-link doc). AI-generated product images need IPTC metadata (Merchant Center policy).
- Own product descriptions, not supplier text; titles that distinguish similar items; every variant named in text on the canonical page; content for each buying stage (T19).
- Evergreen seasonal URLs; prune with care; noindex internal search results. Detail: `master-seo-ecommerce`.

**Affiliate / review**
- Real testing is the page: say how many products, how tested, results, with photos (Google reviews system and "How"). Lead with verdict, pros/cons, price.
- Copied merchant descriptions with links = thin affiliation. Test: why would a user come here before the merchant? Affiliate links never the centre of the page (T19). Mark them `sponsored` or `nofollow`; disclose per local law.
- Inventory you can keep current; update schedule by competitiveness and season (H9).

## 4. Checklists

**Before writing**
- [ ] Passes the share/link/rank test and the non-commodity test; no existing URL covers it
- [ ] SERP page type and 3 Cs recorded; the page will be that type
- [ ] Brief done: relevance rule, hub rule, information gain line, internal links, CTA
- [ ] Facts loaded; gaps marked `[NEED: ...]`

**Draft and edit**
- [ ] Direct answer in the first sentence or viewport; intro about 5 short lines
- [ ] Every section starts with its answer; no padding; FAQs only from real questions
- [ ] Who / How / Why visible: byline and author page where expected, method stated, real purpose
- [ ] Editing passes run; AI tells removed; swap test passed
- [ ] Every claim sourced or in the verified-facts list; no invented numbers, quotes, testimonials, credentials or urgency

**On-page**
- [ ] Keyword or close variant in title, main heading, slug (new pages), intro; no stuffing or city lists
- [ ] Unique, accurate title with key words early; 5+ options considered; brand once
- [ ] Unique meta description with a specific reason to click
- [ ] Distinct H1 on every templated page; visual size follows heading importance; no key text only in images or CSS `content`
- [ ] Visible labelled date matching structured data; changed only for real updates
- [ ] Contextual internal links in and out with descriptive anchors; TOC on long pages
- [ ] Eligible structured data that matches visible content; no FAQPage/HowTo for rich results
- [ ] Images: `<img>`, descriptive alt, real photos, width/height, hero not lazy-loaded, og:image set
- [ ] One clear CTA; no intrusive interstitial or back-button tricks; checked at phone width

**After publishing / existing page**
- [ ] Indexing requested; change logged with date and URL
- [ ] No other URL competes for the main query
- [ ] CTR in line with similar positions on the site
- [ ] Decay qualified before rewriting; post-core-update drops judged small vs large
- [ ] Cited facts kept; redirects and internal links fixed after any merge


### Your page vs the page that ranks first (2026-10-31)
- Bridge: `compare <id> <yourUrl> <theirUrl> "<search>"`. If the comparison shows no content gap, the gap is authority (links, Business Profile category, reviews): don't edit the page for the sake of it (batch 37, 2026-11-03).
- A question search that lands on page A while page B already answers it under the exact heading (`align <id>`): give A a two-sentence answer that links to B, not a second full answer, so the two pages don't compete (batch 38, 2026-11-04).
- Topic ideas from real questions: search Reddit and forums for the customer's problem in that market, check each question against live and queued posts, and write only the uncovered ones from primary sources. Question-collector sites that want an email aren't needed (batch 37, 2026-11-03).
- For a target search, compare your page with the current #1 side by side: title, H1, first 100 words, headings that use the search, question headings, length, links to sources, structured data, visible date and named author. Close the gaps that serve the reader in your own words. Word count is not a ranking factor (Google), so never pad to match; never copy; add markup, dates or claims only when true for your page. SEO Auditor: Competitors → "Your page vs theirs, for one search".
- New-site checklist that holds up: Search Console + sitemap on day 1, one pillar page per topic with supporting posts, check the top 10 for intent before writing, answer in the first two lines then FAQ, link every new post to older ones, accurate titles that state the benefit (a number only when true), and work on positions 11–20 first.

## 5. Avoid / outdated (full list with sources and dates: `references/avoid.md`)

| Avoid | Why (date) | Do instead |
|---|---|---|
| Word-count targets or per-page-type word floors | Google: no preferred word count, no ideal length (creating-helpful-content, updated 2026-10-05; AI guide 2026-07-10) | Cover the topic, then stop (C3) |
| LSI keywords, density, content scores as goals | Not Google signals; Google's third-party tools guidance (Jun 2026) | Cover subtopics readers need (B5) |
| Exact-keyword counts, "first 100 words", keyword-rich URLs or domains | Google: keywords in URL/domain have hardly any effect (starter guide; Gary Illyes video, Oct 2026) | Natural placement, then stop (E1) |
| Hard character rules for titles (50-60) or descriptions (130-160) | Google: no length limit; truncation by device width (title-link 2025-12-10; snippet 2026-04-20) | Key words early; check the preview |
| FAQPage markup for rich results; "FAQ for AI" blocks | FAQ rich results stopped 7 May 2026, docs removed Jun 2026 | FAQs only from real customer questions |
| HowTo markup | Deprecated Sept 2023 | Clear numbered steps in HTML |
| Chunking or rewriting pages "for AI"; llms.txt or Markdown copies for Google | Google AI guide (2026-07-10): not needed, ignored by Google Search | Write for people; normal HTML |
| A page for every query variation or fan-out query | Scaled content abuse (AI guide 2026; spam policy) | One complete page per intent |
| Scaled, templated, city-swap or bulk AI pages; blocks of city names | Scaled content abuse (Mar 2024), doorway, keyword stuffing policies | Programmatic gate (step 13) |
| Changing dates without real updates; mass add/remove content to look fresh | Google warning signs (creating-helpful-content) | Substantive update, then date |
| Blanket deletion or fixed-threshold pruning | Google: deleting is a last resort (core-updates doc) | Update / merge / delete case by case |
| Fake, undisclosed-incentive testimonials or review markup; self-serving stars | Review snippet guideline added 24 Jul 2026; self-serving reviews ineligible | Real, consented, disclosed reviews |
| Fabricated authors, AI headshots, AI as byline author | Deception per creating-helpful-content; AI FAQ (Feb 2023) | Real named people; disclose AI use |
| E-E-A-T, readability score or semantic tags treated as ranking factors | Starter guide: E-E-A-T isn't a ranking factor; heading order irrelevant to Google | Use them as quality and accessibility guides |
| Dwell time, bounce rate, CTR as direct factors; click campaigns | Not direct factors; manipulation is spam | Better titles and content (E4, E6) |
| Fixed CTR benchmarks (33/15/10%) | Vary by SERP features and AI Overviews | Compare with your own pages |
| Intrusive interstitials, exit-intent overlays on mobile, back-button hijacking | Page experience guidance; back-button spam policy (Apr 2026) | Inline upgrades, non-blocking sticky CTA |
| Hosting third-party content to borrow ranking | Site reputation policy (May 2024; EEA change Aug 2026) | Integrated, authored, overseen content |
| Featured snippets as the main goal | Fewer snippets; AI Overviews above | Answer blocks for readers (F1-F3) |
| Changing working URLs to keyword slugs | Tiny factor; redirect risk | Short slugs on new pages only (E3) |
| Meta keywords tag; keywords in CSS classes or HTML comments; synonym lists | Starter guide: Google doesn't use meta keywords; Google videos 2021-2025 | Natural wording (T5) |
| Posting for frequency; a page per trending term | Blog isn't a site-wide factor (Google video, 2020); chasing trends is a warning sign | Publish when there's something to add (T3) |
| Audio versions or extra formats as ranking levers; Web Stories for Search | No ranking gain by themselves (Google, 2025); Web Stories scaled back (changelog Feb 2024) | Add formats for readers only |
| `rel=canonical` from old archive posts to a non-equivalent newer page | Canonical is for duplicate or very similar pages (canonicalization docs; Google video 2024) | Banner and link, or 301 when replaced (T12) |
| Key text only in CSS `content` or images; styled divs as headings; hidden extra H1s | Not reliably indexed; Google judges headings from rendering; hidden text is spam | Real text and real headings (T9, T11) |

## 6. Automation and hand-offs

**SEO Auditor bridge** (optional; `node <skills>/master-seo/scripts/seo-auditor.mjs <cmd> <projectId>`):
- `report`: fix-first summary (health, top issues, quick wins, decay, query gaps, lost pages, weak links). Start here.
- `issues`: on-page problems (titles, descriptions, headings, alt text, thin or duplicate pages) with fixes; `audit <id> --wait` first if stale. Includes `ai_style` (habits of an unedited AI draft, score under 85) and `thin_thinking` (article text with few recommendations, reasons, numbers or limits) since 2026-11-10; the standalone `scripts/ai-style-check.mjs` in this skill gives the same scores for drafts that aren't live yet.
- `align`: top query missing from title/H1, unanswered questions, intent mix, merge candidates (steps 7, 11.2, 11.6).
- `decay`: decaying pages and pages Google shows for nothing (11.7, 12). `lost`: removed pages worth redirecting. `links`: strongest pages and hub gaps (internal links). `trends`: weekly clicks/impressions. `serp`: opportunities from the last paid check (buys nothing). `changes`: the change log. `gsc`: refresh Search Console data (free).
- `log <id> <yyyy-mm-dd> <kind> "<summary>" <url...>` after every change.
- The bridge never starts paid DataForSEO runs; those stay a human decision. When a check had to be done by hand (claim verification, AI-tell scan, page-type classification, date consistency), note it as a feature idea for the tool.
- Checks from the Google video notes the bridge already answers: missing or duplicate titles, descriptions and H1s, missing alt, thin or duplicate pages (`issues`); cannibalisation and top query missing from title/H1 (`align`); out-of-audience traffic, partly (`align` intent mix); year-on-year decline and pages shown for nothing (`decay`).
- Feature ideas still done by hand (second pass, 2026-10-27): near-duplicate clusters by text similarity (city or name swaps, yearly copies, very short help pages); identical H1s across templated pages; volatile prices or stock in the likely snippet area without `data-nosnippet`; raw vs rendered vs Google-shown title; titles with prices or "updated for 20XX"; text only in CSS `content` or images; generic link text in several languages; long preamble before the first answer; supplier or merchant text found on other domains; affiliate pages dominated by outbound links; article pages with no byline or several competing dates; UGC links without `rel="ugc"`/`nofollow`; accessibility basics (contrast, skip link, `outline:none`, unlabelled fields and toggles); key content only in carousels or collapsed elements; PDFs without a link back; pages with no dominant language; about pages titled "About us" without a name.

**Free fallbacks when the auditor isn't running:** Search Console (Performance with Pages/Queries and date compare, Page indexing, URL Inspection, Generative AI report), Rich Results Test and Schema Markup Validator, PageSpeed Insights, Bing Webmaster Tools, Google operators (`site:`, `intitle:`, quoted phrases with `-site:` for copies), view-source and DevTools at phone width.

**Hand-offs (optional helpers, never required):**
- `marketing-skills:copywriting` (page copy, headlines, CTAs once intent, outline and facts are set); `copy-editing` (sweeps, AI-tell clean-up); `cro` (conversion audit, forms); `ab-testing`; `customer-research` (voice of customer); `product-marketing` (the context file); `content-strategy` (what to write); `programmatic-seo` (playbooks, after the gate); `schema`.
- `claude-seo:seo-content` (E-E-A-T and thin-content review), `seo-content-brief`, `seo-sxo` (page-type mismatch, personas), `seo-schema`, `seo-images`, `seo-drift` (did a deploy change titles, H1s, schema), `seo-programmatic`, `seo-page`.
- Other master-seo skills: keyword map (`master-seo-keyword-research`), links (`master-seo-links`), speed and indexing (`master-seo-technical`), AI search (`master-seo-ai-search`), local (`master-seo-local`), reporting (`master-seo-measurement`).
- Where a helper's rule conflicts with this skill (word floors, single-H1 rule, keyword-in-first-100-words, fixed meta lengths, location templates, FAQ for GEO), this skill's Google-aligned rule applies.

## 7. Honesty rules

- Never fabricate data, statistics, reviews, testimonials, quotes, credentials, author profiles, photos of work, prices, offers, guarantees, turnaround times, backlinks, rankings or results. Unconfirmed = `[NEED: ...]` for the owner.
- Attribute every number from videos and helper skills ("Ahrefs reports...", "claude-seo uses..."). Google's own statements are cited with the doc and date. Composite scores (including the auditor's) are heuristics, not Google signals.
- Presenters promote their products (Ahrefs tools; Backlinko and Exploding Topics); name free alternatives.
- Customer photos, stories and reviews only with consent; incentives disclosed. Promise only outcomes the business can deliver; no universal eligibility or guaranteed results.
- Don't credit a ranking change to your own work without before/after data and the change log.
- **Ask the owner:** business facts and claims, new offers or guarantees, author and reviewer names, deleting, merging or redirecting pages, publishing cadence changes, spending (paid tools, DataForSEO), outreach, new accounts and logins, case studies using customer material.

## 8. References

- `references/techniques.md`: original techniques A-K (81) with steps, best for, currency (updated 2026-10-26) and source video ids.
- `references/techniques-2026.md`: techniques added in the 2026-10-26 upgrade, M-S (Google quality framework, briefs and page types, copy standards, SEO-safe CRO, programmatic gate, images, measurement and maintenance), and T1-T23 from the Google video notes second pass (2026-10-27: site quality, centrepiece, plain words, AI as brainstorm, titles and headings, snippets, lifecycle, consolidation, de-SEO, data gaps, UX and accessibility, UGC, copyright, commerce, proof pages, formats).
- `references/avoid.md`: every avoid/outdated item (L1-L31) with reason, date and replacement.
- `references/google.md`: what Google's documentation says on this topic, with URLs and last-updated dates.
- `references/claims.md`: attributed numeric claims, conflicting figures, and video-vs-documentation conflicts resolved (section 9).
- `references/briefs-and-templates.md`, `copy-standards.md`, `seo-safe-cro.md`, `programmatic-gate.md`, `images.md`: working detail for steps 3-4, 6, 9, 13 and 8.
- `references/changelog.md`: what changed in each upgrade.
