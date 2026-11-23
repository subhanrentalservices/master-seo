# Avoid / outdated (content and on-page)

Moved here from `techniques.md` section L on 2026-10-26 and extended. Each entry: what to avoid, why (with the Google source and date where one exists), what to do instead, and source video ids or helper skill. L1-L14 are the original entries (wording refreshed against Google's docs); L15-L25 are new from the 2026-10-26 currency audit; L26-L31 come from the Google video notes second pass (2026-10-27). Google doc URLs and dates: `google.md`.

**L1. Word-count targets and word floors** (updated 2026-10-26)
"Average first-page result has 1,890 words", "3,000+ words", "1,000+ word product descriptions", serpIQ's 2,000+, "longer than anyone", averaging competitors' counts, and per-page-type minimums such as claude-seo's quality gates (homepage 500, service 800, blog 1,500, product 400, location 500-600, FAQ 800) or marketing-skills' "ideal blog post 1,500-2,500 words". Why: Google says there is "no magical word count target, minimum or maximum" (SEO starter guide, 2025-12-10), lists writing to a word count as a warning sign (creating-helpful-content, 2026-10-05) and says "there's no ideal page length" (AI optimization guide, 2026-07-10). Ahrefs finds word count correlates 0.04 with AI Overview citation and the median #1 page is ~800 words. Instead: C3 thoroughness. A very low word count may prompt a human review for thin content (I5), never a writing target. Sources: 9Cu4EgGHKEw, B9x3IkU8eaw, EceSgY9bDnc, P_hPlUpLD54, zYwRt8b7urw, SwksMt9mE6Y, 5OccF4g0UKI, AYlL4ZN1zHA, ZWiNz-7gZ24; claude-seo quality-gates.md; marketing-skills ai-seo content-patterns.

**L2. LSI keywords, keyword density, content scores, EMDs, social signals**
Google doesn't use latent semantic indexing; pages rank for hundreds of terms they never repeat (Healthline #1 for "diet plan" with one mention); content-optimisation scores, Yoast green lights and plugin "focus keyword" scores are third-party checklists (fine for training new writers) that don't measure what Google wants. Google's guidance on third-party SEO tools (June 2026) and the AI guide warn that no third-party tool has access to Google's internal signals, and "reputation" or "authority" scores don't come from Google (Mar 2024 blog). Exact-match domains get no bonus ("hardly any effect beyond appearing in breadcrumbs": starter guide); likes/shares aren't ranking factors. Density targets of 1-3% (claude-seo seo-page) are in this group. Instead: B5 topic coverage; priorities = technical health, quality unique content, earned links. Sources: AYlL4ZN1zHA, lu9-GvQGZAE, 5OUD5pXsOC4, LdBqRpN7bSk, EceSgY9bDnc, DvwS7cV9GmQ.

**L3. Placement rules presented as factors**
"Keyword in the first 100 words", "exact keyword 3-5 times", primary keyword "must appear" in meta description and image alt (claude-seo), "single H1 only", keyword-in-URL as a lever, Tim Soulo's acceptance of over-optimised pages "as long as it's relevant", and the belief that header text is weighted more than body text. Why: unconfirmed or contradicted (Ahrefs: ~85% of top-10 pages lack the exact keyword in H1; 75% don't contain the exact query anywhere; keywords in URL are "an incredibly small signal": Gary Illyes, Oct 2026; Google uses headings to pick the title link but multiple H1s are allowed; over-optimisation breaches the keyword-stuffing policy). Instead: E1 natural placement, then stop; alt text describes the image. Sources: n458LcMzqQg, aUR1e8vO55A, rVyU2KT3Dr0, ZWiNz-7gZ24, -bJtZPgsGyk, QbBHLuxwc4I.

**L4. Dwell time, pogo-sticking, bounce rate and CTR as direct ranking factors; click campaigns**
Brian says dwell time/pogo-sticking rank pages and "Google confirmed CTR as a factor"; Rand Fishkin's tweet-driven click test is cited as proof; marketing-skills seo-audit treats time on page and bounce rate as quality signals. Why: Google says bounce rate/dwell time are not direct factors; aggregated click data feeds some systems (e.g. NavBoost per 2023-24 trial evidence) but not as a simple lever; automated queries and organised click campaigns break the spam policies (machine-generated traffic). Instead: improve titles and content for users (E4, E6); time on page as a diagnostic only (H2). Sources: lyiikzjg9a0, 9qZcT9I8W4g, L_6zAGJ-JO4, cFI_jRVOQZk.

**L5. Date-only "freshening" and year-in-title without an update**
Why: Google names "changing the date of pages to make them seem fresh when the content has not substantially changed" as a warning sign (creating-helpful-content, 2026-10-05); byline dates must describe the real publish or update date, with no future dates (byline dates doc, 2025-12-10). Also covers marketing-skills' "Last updated: [date]" stamped on every refresh. Instead: H6/H7 real updates, then change the date; M8. Sources: bkI3zrNesBs, dHW-izBq2-I, chhuYT6jVPQ, 9HWna4hK47c, mz0NGqjkx7Y.

**L6. Blanket deletion and fixed-threshold audit spreadsheets** (updated 2026-10-26)
"Delete pages with no traffic" as a rule; the spreadsheet defaults (0 followed backlinks and under 365 organic visits and under 365 pageviews = delete; 1+ backlinks with 365 or fewer = 301/update; 365+ organic and 365+ total = keep; under 365 organic but over 365 total = manual review), built on Universal Analytics and the old GSC "Coverage" report (now "Page indexing"); pruning case studies presented as proof that deletion boosts rankings. Why: Google: "deleting content is a last resort" (core updates doc, 2025-12-10) and mass removal to seem fresh "won't" help (creating-helpful-content); fixed thresholds misjudge small sites and needed pages (policies, contact); Gary Illyes' "delete pages under 7 clicks" was a joke (2023). Usable part: import indexable URLs (sitemap, GSC export, CMS export or crawl), 12 months of organic data (exclude "?" URLs, keep seasonal pages) and link data, then judge each page with I1. Sources: tWNvAGwiVqo, aZCIbskIFkk, P_hPlUpLD54, SEQBi9LtZjQ.

**L7. Structured-data shortcuts** (updated 2026-10-26)
- FAQ rich results: limited to well-known government and health sites from August 2023, then **no longer shown for any site from 7 May 2026**; FAQPage documentation removed June 2026 (Google docs changelog). Existing markup does no harm; don't add it for SERP benefit.
- HowTo rich results: mobile dropped August 2023, desktop dropped 13 September 2023; deprecated.
- Retired in 2025: Book Actions, Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing (June 2025 blog); practice problem and dataset phased out from Search (Nov 2025; tooling removed Jan 2026).
- Self-serving LocalBusiness/Organization review stars: review snippets for these types only apply to sites that review other businesses (review snippet doc).
- Structured Data Markup Helper (legacy); schema as a ranking boost (Mueller: none) or as an AI-visibility requirement (Google AI guide: not required, no special markup).
Instead: E7, only eligible schema that matches visible content; visible FAQs from real questions are fine for users. Sources: xsVTqzratPs, gDYjjkvtOVo, cFI_jRVOQZk, IrFAeQgzE7w, Ag_-pPtJpuI.

**L8. Scaled, templated or disguised AI content**
Mass template filling with thin/near-duplicate pages, suburb-swap/location doorway pages, bulk-published generic AI articles, paraphrasing AI text with QuillBot to fool detectors, ad stacking, claude-seo's "location page to rank for [service] + [city]" template used without a real branch. Why: scaled content abuse (March 2024; now names generative AI and "synonymizing, translating, or other obfuscation"), doorway abuse (pages "targeted at specific regions or cities that funnel users to one page"), scraping policies (spam policies, 2026-08-28); detectors are irrelevant to Google, quality is. Instead: K1, Q1-Q4, A5, H14. Sources: lte-d42t8aQ, yoFF1YN6FcE, 883D0WEPrbY, e4uekSWTzFM, lEN3eApdPnA, nuME3i9BRMA, bZ7LEJQzfNM, DvwS7cV9GmQ, ejpbSZKj-pA.

**L9. Fixed CTR benchmarks**
~33% / 15% / 10% for positions 1-3. Why: dated; SERP features and AI Overviews lower them and they vary by query. Instead: compare a page against its own history and similar queries on your site (E6). Sources: ZWiNz-7gZ24, mz0NGqjkx7Y.

**L10. Outbound links to high-DR sites as a ranking tactic**
Ahrefs' "pages linking to DR70+ sites rank higher" is correlation; Reboot's test is one experiment. Google frames outbound citations as a trust aid for readers (link best practices). Instead: D10, link out for the reader. Sources: mz0NGqjkx7Y, ZWiNz-7gZ24, gVTxEmXH4hc.

**L11. Featured snippets as a primary traffic goal**
Why: snippets appear less often and AI Overviews often sit above or replace them. Instead: F1-F3 only where you already rank top 10; clear answer-first sections for readers (C2). Sources: -p0XyoO1WSA, JV5GQxLDZ70, nsxs1ExD8Lo, 8wjvguG27tg.

**L12. Fake urgency, invented stats, testimonials or credentials; keyword-only FAQ padding**
Includes helper-skill examples used as templates: "Join 10,000+ teams", "response within 2 hours", "results in 14 days", money-back guarantees or free trials that don't exist (marketing-skills copywriting/copy-editing). Why: consumer law, Google's helpful-content and spam guidance (scam and fraud: "intentionally displaying false information about a business"), trust. Instead: D6 with verified facts only; `[NEED: ...]` when a fact is missing; A3 drop FAQ padding. Sources: 9qZcT9I8W4g, KgAyQoLYUEo, q0Ujy3EN0lk.

**L13. Intrusive pop-ups and exit-intent overlays on mobile**
Includes marketing-skills' exit-intent and scroll popups for lead magnets. Why: conflicts with Google's intrusive-interstitial guidance and page-experience questions (page experience, 2026-09-22); hurts UX. Instead: inline content upgrades (G5) and a sticky, non-blocking CTA (G1). Sources: doZQ1CbmC50, Ag_-pPtJpuI.

**L14. Changing working URLs to exact-match slugs**
Why: not worth the redirect risk; keyword-in-URL is a tiny factor (starter guide; Gary Illyes, Oct 2026). Instead: E3 for new pages only. Sources: aUR1e8vO55A, OUqMSy_vNys, xsVTqzratPs.

---

## New entries (2026-10-26)

**L15. Chunking or rewriting content "for AI"; FAQ-for-GEO blocks; llms.txt or Markdown copies for Google**
Moved here: Ahrefs' framing in C2 that LLMs weight the start and end of sections, so sections should be written as liftable chunks for AI; claude-seo's "FAQ (for GEO)" on homepages. Why: Google says there's no requirement to break content into tiny pieces, no need to write in a special way for generative AI, and no need for llms.txt, AI text files, special markup or Markdown, which Google Search ignores (AI optimization guide, 2026-07-10; June 2026 changelog note on llms.txt). Parallel Markdown copies lose navigation and drift out of sync (John Mueller and Martin Splitt, Search Off the Record, June 2026). Instead: write answer-first sections for readers (C2); keep llms.txt only if another service uses it.

**L16. A page for every query variation or fan-out query**
Why: creating separate content for each way people might search, or for AI "fan-out" queries, primarily to manipulate rankings or AI responses violates the scaled content abuse policy and is "an ineffective long-term strategy" (AI optimization guide, 2026-07-10). Instead: one complete page per intent (Step 1, A14, B5).

**L17. Hard character rules for titles and meta descriptions**
Moved here: the "about 50-60 characters" title rule and LLM prompts like "no more than 156 characters" when used as limits; claude-seo's "never under 50, never over 60" titles and "never under 130, never over 150" descriptions; marketing-skills' 150-160-character descriptions with a mandatory keyword and CTA. Why: Google sets no length limit for either; both are truncated "as needed, typically to fit the device width" (title-link doc 2025-12-10; snippet doc 2026-04-20). Instead: concise, descriptive, key words early; preview the result; treat ~50-60 characters as a display heuristic. Real gotcha kept: escape double quotes inside the `content` attribute.

**L18. Readability scores, heading counts and order, semantic tags or E-E-A-T treated as ranking factors**
Moved here: "clear heading hierarchy (no skipped levels)" as an SEO rule (E7) and reading-grade targets as quality measures (D7). Why: Google: heading order "doesn't matter" for Search and there's "no magical, ideal amount of headings"; E-E-A-T "isn't a ranking factor" (SEO starter guide, 2025-12-10); semantic HTML "is not a ranking factor" (Ask Googlebot, 2023); Google doesn't use readability scores (Mueller, cited by claude-seo). Instead: use them as accessibility and writing-quality guides (D7, S10, M5).

**L19. Fabricated authors, AI headshots, invented credentials, AI as byline author**
Why: "Fabricating creator profiles (such as by using AI-generated headshots, made-up names, or false credentials ...) is a form of deception" that makes a page untrustworthy (creating-helpful-content, 2026-10-05); giving AI an author byline is "probably not the best way" to disclose AI use (AI content FAQ, Feb 2023). Instead: real named authors and reviewers with real background (M6); disclose AI where readers would ask (M7).

**L20. Fake or undisclosed-incentive reviews and testimonials, on the page or in markup**
Why: review snippet guideline added 24 July 2026: no fake or undisclosed incentivised reviews (money, discounts, vouchers, free products) on the page or in structured data. Google Maps policies also ban incentivised and fake reviews. Instead: real reviews with consent; disclose any incentive clearly and prominently; never ask selectively or reward reviews.

**L21. Back-button hijacking, exit traps and misleading functionality**
Why: manipulating browser history so users can't go straight back is a malicious practice under the spam policies (added April 2026); tools or calculators that don't do what they claim are "misleading functionality". Instead: honest CTAs and working tools (P1, P5).

**L22. Blocks of city, suburb or region names; lists of phone numbers**
Why: named examples of keyword stuffing (spam policies, 2026-08-28). Common on local service pages ("we serve: suburb, suburb, suburb..."). Instead: name the real service area once in natural language; a map or service-area statement; area pages only for real locations.

**L23. Hosting third-party content mainly to borrow the site's ranking signals**
Sponsored, partner, freelance or white-label pages (coupons, "best X" roundups, casino or loan content) that aren't integrated, authored or overseen by the host. Why: site reputation policy (effective May 2024; enforcement in the EEA changed Aug 2026: such sections may be ranked separately instead of a manual action). Instead: third-party content with clear authorship, editorial oversight, consistent presentation and disclosure; otherwise keep it out of Search.

**L24. Commodity content as a traffic plan**
"7 tips for X" written from common knowledge, summaries of other pages, AI rewrites of what already ranks. Why: Google contrasts commodity content with "non-commodity content" that adds expert or first-hand takes (AI optimization guide, 2026-07-10); "mainly summarizing what others have to say without adding much value" is a warning sign (creating-helpful-content). Instead: A6, A7, M3; information gain line in every brief (N5).

**L25. Retired tools and labels in instructions**
Mobile-Friendly Test (retired Dec 2023; use Lighthouse/PageSpeed Insights), Search Console Page Experience report (removed 2023), "Webmaster Guidelines" (now Search Essentials, 2022), "Google My Business" (now Business Profile, 2021), `site:` as an index count (use Page indexing), FID (replaced by INP as a Core Web Vital, March 2024), HTTP/2 server push for images (removed from Chrome 2022; use preload or `fetchpriority="high"`). Source: Google Search Central video notes with currency checks.

---

## New entries (2026-10-27, Google video notes batches 8-32)

Second-pass sources for existing entries: L1 word counts (Gary Illyes called his "3,000 words to rank" a deliberate made-up joke, 2020; Martin Splitt, 2020; John Mueller, 2019; Danny Sullivan, 2023); L2 keyword density (Gary Illyes, 2020); L3 "single H1" (John Mueller, 2017 and 2019: multiple H1s are fine); L5 "updated for 20XX" titles without real change read as clickbait (Lizzi Sassman and John Mueller, 2024); L6 deleting low-traffic pages (Gary Illyes and Martin Splitt, 2023: fix or remove only low-quality pages); L15 chunking for LLMs or LLM-only copies (Danny Sullivan, 2026); L16 a page per conversational query (Danny Sullivan and John Mueller, 2025).

**L26. Meta keywords, keyword-laden code and synonym lists**
The keywords meta tag (no search engine uses it; an old one left in place is harmless), keywords in CSS class names or HTML comments, and lists of every synonym or variant on a page. Why: Google's SEO starter guide (2025-12-10): Google Search doesn't use the keywords meta tag; Google videos: John Mueller, 2022 (restating 2009) and John Mueller and Martin Splitt, 2025 (class names, comments); John Mueller, 2021 (language understanding makes synonym lists pointless). Instead: title, meta description and robots meta; natural wording (T5).

**L27. Publishing for frequency, or a page for every trend**
"Post X times a week so Google sees an active site", a page for every related "Trending now" term. Why: a blog isn't a site-wide ranking factor and posts for frequency add nothing (Google video: Martin Splitt, 2020); Trends terms only where you add value and have expertise (Google video: John Mueller, 2024); chasing trends you wouldn't otherwise cover is a warning sign (creating-helpful-content). Instead: publish when there's something to add (T3); a cadence the team can keep at quality.

**L28. Add-ons treated as ranking levers**
Audio versions, "read aloud" widgets, extra formats or a blog section added to raise rankings. Why: they help readers but don't raise rankings by themselves (Google video: Office Hours, 2025). Instead: add them where readers benefit; measure use, not rank.

**L29. Web Stories as a Search investment** (dated)
Building Web Stories mainly for Search visibility (2020-2021 guidance). Why: Google scaled the features back: no Web Stories icon in Google Images and the grid became a carousel (docs changelog, February 2024); the video notes mark the format dated. Instead: check the current Web Stories feature-availability page before investing; normal HTML pages with good images and video.

**L30. `rel=canonical` from old archive posts to a newer "main version" that isn't equivalent**
A 2022 Search Off the Record note suggests canonicalising old but valid archive posts to the current version. Why: canonical is for duplicate or very similar pages (Google canonicalization and consolidate-duplicate-URLs docs); Lizzi Sassman and John Mueller (2024) say to use it only for truly equivalent pages. Google's docs and the newer statement win (claims.md section 9). Instead: keep the archive post indexed with a banner pointing to the current resource, or 301 it if it's replaced (T12).

**L31. Text Google can't use, and faked heading hierarchy**
Important text only in CSS `content` (`::before`/`::after`) or only inside images; big styled `<div>` text instead of real headings; extra H1s hidden as a trick; volatile prices in `<title>`. Why: CSS-generated and image-only text may not be indexed (Google, 2023; Martin Splitt, 2025; John Mueller, 2021); Google uses rendered styling to judge heading importance (Gary Illyes, 2020 and 2025); hidden text to manipulate is spam (spam policies, 2026-08-28); prices in titles go stale (Google, 2023). Instead: T9, T11.
