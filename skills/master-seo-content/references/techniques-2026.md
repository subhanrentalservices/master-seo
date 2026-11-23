# Content techniques added 2026-10-26 and 2026-10-27 (sections M-T)

Added in the 2026-10-26 upgrade from four inputs: Google's documentation (fetched 2026-10-26; `google.md`), Google Search Central videos (Search Relations team), claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines). All written in our own words. Format: steps, **Best for**, **Currency**, **Sources**. Where a helper skill disagreed with Google, Google's position is used and the helper's version sits in `avoid.md`.

Sections: M Google quality framework · N Briefs, page types and templates · O Copy standards · P SEO-safe CRO · Q Programmatic gate · R Images · S Measurement and maintenance · T Google video notes, second pass (added 2026-10-27)

---

## M. Google quality framework

**M1. Who / How / Why gate (run before any E-E-A-T scoring)**
- Who: is it obvious who made the content; is there a byline where readers expect one; does it lead to an author page with background on the person and what they write about?
- How: where a reader might ask "how was this made?", say it (number of products tested, test method and results with photos, data source, how AI or automation was used and why).
- Why: the content exists to help people who'd find it useful if they came to the site directly. If the main reason is search traffic, stop.
- Weak answers on all three = the page is at risk under the helpfulness signals that have been part of core ranking since March 2024.
- Best for: all pages; essential on reviews, guides and YMYL topics. Currency: current. Sources: Google creating-helpful-content (2026-10-05); AI content blog (Feb 2023); claude-seo seo-content.

**M2. Main-content attributes: effort, originality, talent or skill, accuracy**
- Effort: human work in the content or the system behind it (original analysis, a custom tool). Bulk AI text without oversight or curation = little or no effort; "attribution ... doesn't replace the need for original effort".
- Originality: information or perspectives not already available elsewhere.
- Talent or skill: clear writing, well-produced media, working tools; not every topic needs a specialist, but it must be done well.
- Accuracy: factually correct; for YMYL, highly accurate and consistent with expert consensus.
- Main content includes text and media, interactive tools, UGC that serves the page's purpose, content in tabs or expanders, and the titles and headings.
- Also run Google's self-assessment questions (original info, complete description, insight beyond the obvious, descriptive non-shocking title, would you bookmark or recommend it, no easily verified errors, no spelling or style issues, not mass-produced). Ask someone unaffiliated with the site for an honest read.
- Best for: all. Currency: current (section added to creating-helpful-content in 2026; QRG sections 4.6.5 and 4.6.6 cited by Google's gen-AI page, 2026-10-01). Sources: Google docs above.

**M3. Non-commodity test**
- Commodity content: built from common knowledge anyone could write ("7 tips for first-time homebuyers"). Non-commodity: expert or first-hand takes beyond the ordinary (Google's example: why we waived the inspection and what the sewer line showed).
- For each page name the non-commodity element: first-hand experience, own data, real case, expert input, a tool. None = don't publish yet or merge into a page that has one.
- Best for: all, especially sites competing with AI answers. Currency: current. Sources: Google AI optimization guide (2026-07-10); Brian Dean/Ahrefs A6-A7.

**M4. Search-engine-first warning signs (self-check)**
- Made mainly to attract search visits; many topics hoping some rank; heavy automation across many topics; mainly summarising others; chasing trends you wouldn't otherwise cover; readers have to search again; writing to a word count; entering a niche without expertise for traffic; promising an answer that doesn't exist (unconfirmed release dates); changing dates without substantial change; adding or removing lots of content to look fresh.
- Any yes: rework the plan before writing.
- Best for: content planning and audits. Currency: current. Sources: Google creating-helpful-content (2026-10-05).

**M5. E-E-A-T checklists (internal, trust first)**
- Experience: original photos, screenshots or data; specific case studies; process notes; real before/after outcomes.
- Expertise: relevant credentials in the bio; accurate, sourced claims; correct terminology; current with the field; visible byline.
- Authoritativeness: cited or mentioned by others; real awards, accreditations or memberships (only if true); consistent publishing history.
- Trust (most important per Google): address, phone, email; privacy and terms pages; HTTPS; who writes and why; real reviews; visible corrections or update history; no deceptive ads or clickbait; clear refund or warranty terms where relevant.
- Google: E-E-A-T itself isn't a ranking factor; systems use a mix of signals that align with it, weighted more for YMYL topics. Raters don't affect rankings directly.
- claude-seo scores Trust 30, Expertise 25, Authoritativeness 25, Experience 20 (bands 90-100 to 0-29) on boilerplate-stripped main content. Use only as an internal heuristic; never present a score as Google's.
- Best for: all; YMYL highest bar. Currency: current. Sources: Google creating-helpful-content and SEO starter guide; claude-seo eeat-framework.md.

**M6. Authorship, author pages and author markup**
- Accurate bylines wherever readers would ask "who wrote this?" (required in practice for news publishers).
- Author page per person: real name, role, relevant background, photo of the real person, links (`sameAs`) to real profiles. Mark it up with ProfilePage where appropriate.
- Article/BlogPosting `author`: one entry per author; `@type` Person or Organization; `url` or `sameAs` to the author page; only the name in `author.name` (job title in `jobTitle`, publisher in `publisher`, no "posted by").
- Never invent people, credentials or headshots (avoid.md L19). Reviewer sign-off: name the reviewer only if that person actually reviewed and approved the page.
- Best for: blogs, publishers, YMYL guides, local businesses with a named owner or expert. Currency: current. Sources: Google Article structured data (2026-09-08); creating-helpful-content; AI content FAQ (Feb 2023).

**M7. AI-assisted content: review, disclose, keep humans accountable**
- Google: AI is useful for research and structure; AI content isn't against the guidelines unless used to manipulate rankings; "Using AI doesn't give content any special gains".
- Fact-check everything AI produced, including `<title>`, meta descriptions, structured data and alt text, because generative models "predict a likely sequence of words" and hallucinate.
- Disclose AI or automation where readers would reasonably ask how the content was made; don't list AI as the author. AI images carry IPTC `DigitalSourceType` metadata (required by Merchant Center for AI product images; recommended by Google for context).
- Best for: all. Currency: current. Sources: Google using-gen-ai-content (2026-10-01); AI content blog and FAQ (Feb 2023).

**M8. Dates that Google can trust**
- Show a visible, labelled date ("Published", "Last updated") prominently; add `datePublished`/`dateModified` in Article/BlogPosting markup; keep visible and structured dates consistent (timezone optional, correct if given).
- No future dates; the date is the page's publish/update date, not the date of an event on the page (use Event markup for that). Minimise other dates near the top if Google picks the wrong one.
- Change the update date only after a substantive change (avoid.md L5).
- Best for: articles, guides, roundups; any page where recency matters. Currency: current. Sources: Google byline dates doc (2025-12-10); Article doc (2026-09-08); Gary Illyes (byline dates are Google's estimate), 2024.

**M9. YMYL-adjacent trust cues**
- Money, insurance, legal, health, safety: name the jurisdiction (country/state) and the regulator or scheme where relevant; "general information, not advice"; date every figure; a named, qualified reviewer and a "last reviewed" date; link primary sources (the law, the regulator).
- Eligibility or outcomes: "subject to assessment"; never promise outcomes, universal eligibility, approved status or "no cost" unless verified.
- Best for: insurance, finance, legal, health, automotive safety, any service with claims or eligibility. Currency: current (Google weights E-E-A-T-aligned signals more on YMYL; QRG Sept 2025 also added civic topics per claude-seo). Sources: Google creating-helpful-content; marketing-skills ai-seo content-patterns; claude-seo eeat-framework.

**M10. Discover-friendly content**
- Discover rewards in-depth, original, timely content from sites with expertise in that topic (judged topic by topic) and shows less sensational content and clickbait; locally relevant sites gain in their own country (February 2026 Discover core update; English/US first, then expanding).
- Use a large, representative preferred image (R3); honest, non-sensational titles.
- Best for: publishers, blogs, local news-style content. Currency: current. Sources: Google Discover core update blog (2026-02-05).

## N. Briefs, page types and templates (detail: `briefs-and-templates.md`)

**N1. Two brief modes.** Improve (fetch the page; mark keep / strengthen / add; targeted fixes beat full rewrites when they'll win) vs new page. Best for: all. Currency: current. Sources: claude-seo seo-content-brief.

**N2. Website relevance rule.** Every heading, subtopic, keyword and FAQ must be something this business credibly offers or knows; read the homepage, sitemap and facts file first; never borrow competitor sections for services the business doesn't offer. Best for: business sites. Currency: current; aligns with Google's "primary purpose" and people-first questions. Sources: claude-seo.

**N3. Hub coverage rule.** A hub, category or "types of" page has a section and link for every relevant existing child page and invents no categories. Best for: service hubs, categories, guides. Sources: claude-seo.

**N4. Competitor filtering.** Before outlining or scoring, drop encyclopedias, social/UGC platforms, marketplaces, news, directories and review sites, comparison aggregators, job boards, SEO-tool sites, AI platforms, .gov/.edu, and tag/author/category/login/cart/policy URLs. Under 3 real competitors left = say the field is thin. Score the rest 1-10 on depth, formatting, SEO, UX; classify gaps as topic, depth or quality; prioritise by impact x advantage / effort. Sources: claude-seo; complements B1, B8.

**N5. Information gain line (mandatory).** One sentence: what this page adds that no ranking page has (own data, real case, expert input, original framework). "More detail" or "better formatting" doesn't count. Sources: claude-seo; Google M3.

**N6. Per-section guidance and keyword sets.** For each H2: format (list, table, steps, definition box), whether it targets a snippet, and which keyword (primary or a close secondary) belongs in that heading. Keep 5-8 close terms and 10-15 broader concepts as a coverage checklist; the primary keyword doesn't go in every heading. Sources: claude-seo; Google: no need to capture every variation.

**N7. SERP page-type classification.** Classify each top-10 result as tool, local, comparison, product, landing, service, hybrid service+content or blog post (that priority order when signals overlap). Consensus >60% one type = strong; 40-60% mixed; <40% fragmented. Record feature types, PAA wording and ad copy themes. Best for: any page that won't rank despite good content. Currency: heuristic thresholds (claude-seo seo-sxo). Sources: claude-seo; A1.

**N8. Page-type mismatch severity.** Critical: blog post in a product SERP; "[service] in [city]" blog post in a local SERP. High: blog vs comparison SERP; product page vs informational SERP; landing page vs tool SERP. Medium: service page vs local results. Fix critical and high by changing page type on the same URL (H2). Sources: claude-seo seo-sxo.

**N9. Page-type templates.** Service, case study, hub, landing, about and homepage section orders (detail file). Location template only for real branches. FAQs from real questions only. Sources: claude-seo page-type-templates.md, adapted to Google's rules.

**N10. Surface, outcome and three readers.** Before writing, name the search surface (organic, AI answer, local pack, forum, paid landing) and the measurable business event; if the event isn't tracked, add tracking first. Review the finished page for three readers: the buyer, the search engine, and an AI agent that might summarise or compare the business. Sources: claude-seo seo-flow (FLOW prompts, CC BY 4.0, used for structure only).

**N11. Context file and voice-of-customer evidence.** Read `.agents/product-marketing.md` (audience, pains, objections, customer words to use and avoid, proof) alongside the verified-facts list; it never overrides the facts list. Label voice-of-customer themes: High = 3+ independent unprompted sources; Medium = 2 or prompted only; Low = 1. Weight the last 12 months; note sample bias (reviews skew to extremes). Sources: marketing-skills product-marketing, customer-research.

## O. Copy standards (detail: `copy-standards.md`)

**O1. AI-tell control.** Ban contrast reveals ("it's not X, it's Y"), negation lists ("no X, no Y, no Z"), trailing comma pile-ons, self-answered questions and colon reveals, stock openers; replace filler vocabulary (delve, leverage, utilise, robust, seamless, streamline, comprehensive, cutting-edge, pivotal, crucial) with the fact it stands for; cap em dashes; run the swap test; write `[NEED: ...]` instead of inventing. Synonym-swapping creates new tells: rewrite from the underlying fact. Sources: marketing-skills copywriting/copy-editing; claude-seo content_humanize.py; extends J2.

**O2. Seven editing sweeps.** Clarity > voice and tone > so-what (feature to benefit) > prove it > specificity > emotion (felt, never manipulated) > zero risk (objections and next step near every CTA). Quick rules: most sentences under ~25 words, web paragraphs 2-4 sentences, active voice, cut very/really/just/in order to. Optional for money pages: 3-5 expert personas score 1-10, revise until each is at least 7 and the average at least 8 (marketing-skills heuristic). Sources: marketing-skills copy-editing; extends D8.

**O3. Headlines and CTAs on the page.** 10 headline options before drafting important pages; families: outcome, problem, audience, differentiation, proof (always true specifics). "Now you can..." test for the hero. CTA = action verb + what they get (+ qualifier); avoid "Submit", "Learn more", "Click here"; say what happens after the click. Sources: marketing-skills copywriting; complements E4 (title tags) and D3.

**O4. Claim verification pass.** Extract every percentage, quantity, money figure, "according to", dated claim and comparative; each needs a source within the same paragraph (link, named source, citation) or must be in the verified-facts list; otherwise cut or flag. Sources: claude-seo content_verify.py (pattern used as a manual pass); Google accuracy attribute (M2).

## P. SEO-safe CRO (detail: `seo-safe-cro.md`)

**P1. SEO constraints on any conversion change.** Content stays in server HTML and crawlable (no content moved into images, iframes or click-to-load); title, H1 and intro keep the target query; the main content stays easy to tell apart from promos; no intrusive mobile interstitials; no back-button hijacking; no invented proof, offers or urgency; one change at a time, logged with date and baseline. Sources: Google page experience (2026-09-22), spam policies (2026-08-28); marketing-skills cro.

**P2. CRO audit order for content and service pages (then hand off).** Value proposition clear in ~5 seconds > headline matches the query > one primary CTA above the fold and repeated at decision points > scannable hierarchy > trust signals next to CTAs and after claims > objections answered > friction removed (fields, unclear next step, speed, mobile). Blog posts: contextual CTAs at natural stopping points. Full audit: `marketing-skills:cro`. Sources: marketing-skills cro.

**P3. Enquiry-form basics.** Only fields needed before you can help; visible labels above fields; single column; correct mobile keyboards and autofill; validate on leaving a field with specific messages; never clear entered data; button says what they get; success state states the next step and expected response (only if verified); privacy line and phone alternative near the form; 5-6+ fields = multi-step with progress. Measure start rate, completion, drop-off and errors by field. marketing-skills claims 4-6 fields cost ~10-25% of completions and 7+ cost 25-50%+ (claim, not Google). Sources: marketing-skills cro/references/form.md.

**P4. Thank-you page and next step.** After a conversion: confirm what happens next, offer one next step, link related help. Content upgrades specific to the post, inline and at the end (marketing-skills claims 2-5x generic sidebar CTAs). Sources: marketing-skills lead-magnets; G5.

**P5. Honest persuasion only.** Urgency, scarcity and guarantees only when real; disclosed incentives; testimonials real and consented; no misleading tools. Sources: Google spam policies (misleading functionality, scam and fraud), review snippet guideline (2026-07-24); D6.

## Q. Programmatic gate (detail: `programmatic-gate.md`)

**Q1. Go/no-go before building.** Each page needs distinct real data and its own search intent; the set serves a defined audience; no swapped-variable, city-swap or fan-out variant pages; owner approval. Sources: Google spam policies (scaled content, doorways), AI guide (fan-out); marketing-skills programmatic-seo; claude-seo seo-programmatic.

**Q2. Template and data quality.** Conditional sections that hide when data is missing; supplementary content per page (related items, tips, real UGC); data defensibility ranked proprietary > product-derived > user-generated > licensed > public; flag records with >80% field overlap; uniqueness heuristics (claude-seo: flag <40% unique, consider stopping <30%) never prove compliance. Sources: claude-seo, marketing-skills.

**Q3. Rollout and monitoring.** Human review of a 5-10% sample; publish in batches (claude-seo: 50-100) and watch 2-4 weeks; separate sitemap per page type; indexed vs intended count monthly; noindex and drop from sitemaps pages that fail; pre-set kill criteria. claude-seo's thresholds (warning at 100+ pages without review, hard stop at 500+) are heuristics. Sources: claude-seo; marketing-skills.

**Q4. Fan-out and variation ban.** Don't create pages for every phrasing or AI fan-out query; Google calls this scaled content abuse and ineffective. Sources: Google AI optimization guide (2026-07-10).

## R. Images (detail: `images.md`)

**R1. Discoverable images.** `<img src>` (also inside `<picture>`), not CSS backgrounds; supported formats BMP, GIF, JPEG, PNG, WebP, SVG, AVIF with matching extensions; `srcset`/`<picture>` with an `src` fallback; consistent URL per image across pages; image sitemap for images Google can't otherwise find. Sources: Google image SEO (2026-03-02).

**R2. Alt text, file names, placement.** Alt text describes the image in the page's context, no keyword lists (stuffing is spam); decorative images `alt=""`; short descriptive file names; images near relevant text, captions help; alt text acts as anchor text on image links. claude-seo's 10-125 characters is a heuristic. Sources: Google image SEO; link best practices; claude-seo seo-images.

**R3. Preferred image.** `og:image` or schema.org `primaryImageOfPage` (or `image` on the main entity): relevant, representative, high resolution, not the logo, no text-heavy image, no extreme aspect ratio. Sources: Google image SEO (section added March 2026).

**R4. Genuine photos; labelled AI images.** Real work, premises, staff and customers only in genuine photos (customer consent). AI images only as labelled illustrations with IPTC `DigitalSourceType` (`trainedAlgorithmicMedia`); never present them as real. Sources: Google gen-AI guidance (2026-10-01); claude-seo seo-image-gen (honesty limits ours).

**R5. Performance basics (hand off detail to master-seo-technical).** Width and height on every image; hero/LCP image never lazy-loaded (preload or `fetchpriority="high"`); lazy-load below the fold; serve sized, compressed WebP/AVIF. claude-seo size heuristics: thumbnails <50 KB, content <100 KB, hero <200 KB. Sources: Google Search Central videos (image dimensions, 2022; Alan Kent's six image tips, 2022); claude-seo.

## S. Measurement and maintenance

**S1. Search Console content loop.** Performance > Pages > sort by clicks; find pages with high impressions and low clicks; open Queries for that page; reword or restructure to answer those queries directly; request recrawl; compare dates before vs after. For new content ideas, compare query impressions period over period and cover rising queries you don't serve. Sources: Martin Splitt, "3 ways to improve your content" (Google, 2023).

**S2. Core update protocol.** Check the Search Status Dashboard; wait until rollout ends plus a full week; compare a week after with a week before; small drops (2 to 4) need no drastic change (don't touch pages performing well); large drops (4 to 29) get the site-wide self-assessment; avoid quick fixes; improvements can be rewarded by smaller unannounced core updates without waiting months. Sources: Google core updates doc (2025-12-10, smaller-updates section added Dec 2025); debugging traffic drops.

**S3. Generative AI performance report.** Search Console report (launched 3 June 2026; all sites from 31 Aug 2026) with impressions in AI Overviews/AI Mode and Discover AI features by page, country, device, date. AI feature traffic is also inside the normal Web totals. Use it to check refreshed pages; value AI-referred visits by conversions, not just clicks (Google says these clicks are "higher quality"; Google's claim). Sources: Google blog (2026-06-03); ai-features doc.

**S4. Refresh cadence and refresh vs rewrite.** Service, product and pricing pages each quarter or when facts change; high-traffic posts about every 6 months; comparison pages every 3-6 months; evergreen guides yearly; low-traffic pages when data shows an opportunity; news within hours or days. Rewrite when angle, audience or SERP format changed; refresh when the core holds. Six refresh passes: freshness, accuracy, voice, SEO (intent shift, new questions), proof, structure. Sources: marketing-skills copy-editing content-refresh; claude-seo quality-gates (heuristic cadences).

**S5. Search Console data caveat.** claude-seo reports impressions, CTR and average position were unreliable 13 May 2025 - 27 Apr 2026 (clicks unaffected; no backfill). Not confirmed in the fetched Google docs; Google says to check the Data anomalies page. Compare clicks across that window. Sources: claude-seo; Google debugging traffic drops.

**S6. Snippet controls and "Read more" deep links.** Snippets come mainly from visible text and vary by query; `nosnippet`, `max-snippet`, `data-nosnippet` limit what's shown (also in AI features). For deep links: content visible, not behind tabs; no forced scroll; keep the hash. Sources: Google snippet doc (2026-04-20); ai-features doc; Gary Illyes, "Anatomy of a search result" (2024).

**S7. Change log with before/after.** Log every content, title, link, schema or redirect change with date and URL (`seo-auditor.mjs log ...`); compare 2-4 weeks and 3 months later against the pre-change baseline; credit no ranking change without it. Sources: SEO Auditor bridge; claude-seo seo-drift (deploy regressions).

**S8. Quality per URL pattern.** Google learns quality and change frequency per section; weak sections (thin tags, low-quality UGC) can lose crawl priority; isolate them in their own path, improve or noindex; early pages on a new site set expectations. Sources: Gary Illyes, "The effect of quality on Search", Search Off the Record (2023).

**S9. Internal links and anchors (Google rules).** Every page you care about linked from at least one other page; descriptive, concise anchors that make sense out of context; context words around the link; no chained adjacent links; real `<a href>`; "no magical ideal number" of links (claude-seo's 3-5 per 1,000 words is a heuristic). Sources: Google link best practices (2025-12-10); Martin Splitt internal linking video (2024).

**S10. Semantic HTML for understanding, not ranking.** Real heading elements, `<table>` for tabular data, `<a href>` links, images next to their text; section/article/div treated about the same; perfect validity not needed. Sources: Ask Googlebot (2023); AI optimization guide (2026-07-10).

## T. Google video notes, second pass (batches 8-32, added 2026-10-27)

From Google Search Central video notes (Search Off the Record, Search Central Live, SEO Mythbusting, Search Console Training, Office Hours, Sustainable Monetized Websites, Google I/O). Checked against `google.md`; where a video disagreed with Google's documentation the documentation was used and the conflict logged in `claims.md` section 9. Older videos were kept only where the advice is still current.

**T1. Site-quality check when pages aren't indexed or don't show**
- Many URLs in "Crawled/Discovered - currently not indexed" with no technical cause: read the site as an outsider. Is it unique and valuable, could anyone (or an AI) have written it, is there plenty of equal content elsewhere? Google crawls and indexes less when it has significant concerns about overall quality (Google video: Martin Splitt and John Mueller, 2026). Judge the whole page: heavy ads, interstitials, moving elements, resource-hungry pages and long preambles before the main content count too.
- Indexed but not shown: check that the page truly answers the target queries and that people actually search them; pages tried and then dropped from the index need better content (Google video: Martin Splitt, 2025).
- More indexed pages come from a better site, not from adding many low-value pages (Google video: John Mueller, 2021).
- Technical causes first: `master-seo-technical`. Auditor: `issues <id>` (thin and duplicate pages), `decay <id>` (pages shown for nothing).
- Best for: sites with indexing gaps. Currency: current. Sources: Google videos above; spam policies; creating-helpful-content.

**T2. Main content in the centrepiece; boilerplate in proportion**
- Google identifies a page's central part (the "centerpiece") and weights it above sidebars and footers (Google video: Gary Illyes, 2020-2021; also the canonicalization doc). Put the content that matters in the main body; footers are low value.
- Pages whose main content is near-identical are clustered and only the canonical is shown, so unique text elsewhere on a duplicate may not be indexed (Google video: Martin Splitt, 2020).
- Repeated boilerplate (footers, disclaimers, manufacturer text) isn't penalised; it becomes a problem only when most pages are mostly boilerplate (Google video: Gary Illyes, 2024).
- Pages that only embed other people's videos or images, or scraped, lightly reworded or synonym-spun text, add nothing; expand near-duplicates of your own so each is distinct, or merge them (Google video: Aurora, Google Policy Education, 2021).
- Best for: templated sites, e-commerce, local service pages. Currency: current. Sources: as cited.

**T3. Under-served topics and honest content**
- Before writing, ask whether page 9,001 on an over-served topic adds anything; to break into a niche cover what nobody has covered well (Google video: Gary Illyes and Martin Splitt, 2023).
- Readers spot "SEO content": long preambles, filler, "top 5 products where ours is number 1". An honest deep post about your own product, including its limits, can be more useful (Google video: Danny Sullivan, 2023). Rewording a spec sheet adds nothing; saying how it worked in your use case does (Google video: Martin Splitt and Nikola Todorovic, 2026).
- Trends "Trending now": publish only where you add value and have expertise, never a page per related term (Google video: John Mueller, 2024).
- Best for: blogs, SaaS, affiliates. Currency: current. Sources: as cited; M3.

**T4. Trim, don't pad**
- Cutting long content can make it more helpful; after a quality hit, don't reflexively delete or lengthen pages: trim to what users need and link out to depth (Google video: Lizzi Sassman and guests, 2024). Google's own SEO Starter Guide went from about 8,500 to about 3,000 words and performed better (claims.md section 9).
- Templated outlines (same heading structure, unique body) are fine for users and writers; filling them with spun or AI filler is not (Google video: John Mueller, 2022).
- Best for: archives, guides. Currency: current. Sources: as cited; C3.

**T5. Say what you do, in the searcher's words**
- State plainly who you are, where, what you offer and how it solves the visitor's need ("I'm a house painter", not "innovative pigmented liquid solutions"); many sites never say it. Tip: say it out loud, then write that down (Google videos: Lizzi Sassman, 2021; Martin Splitt, 2019; John Mueller, 2023).
- Describe products and services in the words customers use and answer the questions they ask; missing answers matter more than code (Google video: John Mueller and Martin Splitt, 2025). Name products in the audience's words and reject keyword suggestions that misdescribe what you offer (Google videos: Search Central team, 2021; Vanessa Fox, 2022).
- Natural text includes the synonyms people use; don't list every variant (Google video: John Mueller, 2021). Prefer inclusive or gender-neutral terms where the language allows; Google requires no particular separator in gendered languages (Google video: Zineb Ait Bahajji, 2021).
- Best for: all, especially local services and B2B. Currency: current. Sources: as cited; B5.

**T6. Decide the point, then draft**
- First decide whether the reader must do a task or understand a concept; that sets the structure. Beat the blank page by talking the topic through, then draft headings with notes; before publishing ask "will this help anyone?" (Google video: Lizzi Sassman, 2020).
- Working process: outline points, add placeholder subheadings as they emerge, look at the whole (print it) to move sections, edit, leave it overnight, expand thin sections, grammar check last; write analysis (why it matters, how to act), not just a report (Google video: Jennifer Slegg, guest, 2022).
- Build help content from the questions customers keep sending (Google video: Vanessa Fox, 2022; claims.md section 9).
- Best for: all writing. Currency: current. Sources: as cited; D8.

**T7. AI as a brainstorming partner, never the fact source**
- Use LLMs to brainstorm ("top 5 things people would ask about this"), get past a blank page, check grammar or study data; then write and fact-check yourself. Grounding doesn't guarantee accuracy: widely blogged myths come back out even when you paste the source document into the prompt (Google videos: Gary Illyes, John Mueller and Lizzi Sassman, 2024; Gary Illyes, 2023).
- No AI-written "about us" or marketing copy (it can't know the business); pipelines like "read Google Trends, auto-write articles" are spam (Google video: John Mueller, 2026).
- Best for: all. Currency: current. Sources: as cited; M7, J1-J2.

**T8. Sections that stand alone (for readers)**
- Snippets change by query: Google picks the part of the page that matches. Users also land mid-page, so each section should make sense on its own with a clear answer (Google videos: Google engineer, 2019; Gary Illyes, 2022). This is for readers and "Read more" deep links; Google says no chunking for AI is needed (avoid.md L15).
- Real `<table>` and list markup shape table and list previews; pages that state key facts about an entity plainly can get fact previews (Google video: Google engineer, 2019).
- Best for: guides, help docs, product pages. Currency: current. Sources: as cited; C2, S6, S10.

**T9. Titles and headings: second-pass details**
- Title and H1 can differ but should be related (Google video: Gary Illyes, 2023). Give every templated page its own descriptive H1: near-identical pages were indexed only once each H1 named its specific subject (Google video: John Mueller, 2022).
- Keep fast-changing prices out of `<title>`; titles go stale (Google, 2023). Symbols in titles are allowed but misleading ones may not be shown (Google video: John Mueller, 2019).
- Name a page after what people search: an about or author page titled with the person's or business's name, not "About me" (Google video: Gary Illyes and John Mueller, 2021).
- If the server sends a generic title and JavaScript sets the real one, Google may use the H1 instead. Compare the raw HTML title, the rendered title and the title shown in a `site:` search (Google video: Luke Davis and Martin Splitt, 2022).
- Make visual size follow heading importance (don't style an H3 bigger than the H1, don't fake headings with big styled text, don't hide extra H1s): Google uses rendered styling to judge which headings matter (Google videos: Gary Illyes, 2020 and 2025). Order is for accessibility, not for Google (conflict resolved: claims.md section 9).
- Best for: all, essential on templates and JS sites. Currency: current. Sources: as cited; E1, E4; title-link doc.

**T10. Keep volatile text out of snippets**
- Wrap prices, stock counts, dates and out-of-context boilerplate in `data-nosnippet` where they would make a misleading snippet (Google video: Search Relations, 2021). The snippet isn't a ranking factor but drives clicks: review snippets for click appeal.
- Best for: e-commerce, listings, pages with live data. Currency: current. Sources: as cited; snippet doc; S6.

**T11. Text Google can read**
- Text you want indexed goes in the HTML, never only in CSS `content` (`::before`/`::after`) (Google, 2023; Google video: Martin Splitt, 2025). Headings, menu items and key facts never only inside images (Google video: John Mueller, 2021). Keywords in CSS class names or HTML comments do nothing.
- Help and knowledge-base pages: titles say exactly what the page covers; route mis-landed visitors early with a short "in this situation? go here" list; avoid top banners (ignored like ads); collapse only long procedures, with clear expand labels and an obvious icon; never hide critical information in collapsed sections (in-page find may miss it) (Google video: Josh Cohen and Lizzi Sassman, 2023).
- Best for: all; help centres. Currency: current. Sources: as cited.

**T12. Content lifecycle: decay is a strategy question**
- A gradual fall in clicks isn't a penalty for old pages: ask whether you still want to be found for it and whether it's still accurate; age alone isn't a quality problem (Google video: Lizzi Sassman and John Mueller, 2024).
- Time-bound content (posts, announcements) keeps its original date as a historical record; don't mass-replace old product names or screenshots; do fix broken links. Add "this is old, links and screenshots may be stale" banners after a manual review, not by age rule, with a pointer to the current resource.
- Significant update: a visible dated note ("Updated 17 March 2026: ...") and keep the publish date; no date change for typos or link fixes; no "updated for 20XX" in titles unless it really changed.
- A post that became evergreen documentation: 301 the old URL to the new one; `rel=canonical` only between truly equivalent pages; an on-page notice linking to the new page only when no redirect is possible.
- Removed product or feature: keep a short "this no longer exists, here's what to use" page for an interim period (Google used about six months), then redirect to the changelog or explanation; give deprecation notices titles people will search; keep case studies until the feature goes; archive old event microsites (about two years).
- Stagger review reminders so a whole "spring clean" doesn't fall due at once.
- Best for: blogs, SaaS docs, any archive. Currency: current. Sources: as cited; H6, M8, I1.

**T13. Consolidation patterns**
- Merge overlapping pages (often from different departments) into one and redirect the rest; cut what is automatic now or covered in depth elsewhere and link to it; accept losing rankings for removed words (Google videos: Lizzi Sassman and Gary Illyes, 2024; Martin Splitt, 2020).
- Group very short help or FAQ pages (one or two sentences) into denser pages by product or topic (Google video: Martin Splitt, 2020).
- Update an old piece when something significant changes; otherwise write a new piece and link the older one where it helps (Google video: Martin Splitt, 2020).
- Ongoing stories: one updated page or several is equally fine; if several, interlink them with timestamps and add a hub page; if one, update only with significant information (Google video: Daniel Waisberg and Cherry Prommawin, 2023).
- Merging or redirecting = ask the owner (SKILL.md section 7). Auditor: `align <id>` lists merge candidates.
- Best for: content-heavy sites. Currency: current. Sources: as cited; I3, I4.

**T14. De-SEO pages that attract the wrong audience**
- Signals: on-page "was this helpful" feedback and comments showing mismatch, queries in Search Console outside the page's audience, clicks with no on-site action.
- Fix: search the generic queries yourself, rewrite the title and body in the real audience's wording, make the page more specific, split topics across pages, and give new articles differentiated titles so they don't compete with similar pages for other audiences.
- Judge success by task completion, satisfaction and support load, not impressions: a fall in clicks can be the goal (Google videos: Lizzi Sassman, Martin Splitt and Gary Illyes, 2022; Search Off the Record, 2025).
- Before rewriting after negative feedback, check whether people dislike the content or the process behind it (Google video: Lizzi Sassman, 2024).
- Auditor: `align <id>` (intent mix, top queries per page). Best for: help content, SaaS, publishers. Currency: current.

**T15. Content gaps from your own data**
- Queries you'd expect but don't receive in Search Console, and top regional queries in Google Trends you get no traffic from, point to missing content; create or fix it and confirm it's crawled and indexed (Google video: Daniel Waisberg, 2020).
- If the most-searched topic differs from your best-converting pages, add content or services where the demand is (Google video: Site Kit team, 2022).
- Plan seasonal content ahead from 16 months of Search Console data and Google Trends; compare device patterns (long reads vs on-the-go) and Search vs News or Discover where you have them (Google video: Daniel Waisberg and Cherry Prommawin, 2023).
- Best for: all. Currency: current. Sources: as cited; S1. Auditor: `report <id>` (query gaps), `trends <id>`.

**T16. UX and accessibility basics (good practice, not ranking factors)**
- Define the conversion point per page type and put the primary action first (Google video: Rio Ichikawa, Lizzi Sassman and John Mueller, 2024). Write CTAs from the reader's side ("Buy this Ford", not "I'm selling my Ford") (Google video: Gary Illyes, 2021).
- Keep important content out of carousels (rarely clicked through); accordions suit long FAQs but not must-see information; prefer a pausable video to a GIF in instructions (Google video: Rio Ichikawa, 2024).
- Short sentences you could say in one breath, one idea per sentence; show broader and narrower related pages for lost visitors; descriptive link text in every language (Lighthouse only catches English "click here") (Google video: Gary Illyes and Lizzi Sassman, 2022).
- Accessibility first steps: colour contrast (no light grey, no text over photos without backing), short paragraphs and lists, keyboard test with Tab (logical focus order, visible focus), "skip to main content" as the first tab stop, try a screen reader you already have (ChromeVox, TalkBack, VoiceOver, NVDA) (Google video: Lookout team, 2022).
- Cheap UX research: start from a visible problem and data you have; follow category conventions; cognitive walkthrough (list tasks, step through screens asking "will they do this?", 1-2 days); heuristic evaluation against established usability principles; short user conversations or on-site surveys (Google videos: Eva, Google UX researcher, 2024; Martin Splitt, 2020).
- Ship a first version that serves its purpose and improve the copy later (Google video: Search Off the Record, 2021). Best for: all. Currency: current.

**T17. User-generated content is your content**
- Google may not separate UGC from your content: comments, forums, uploads and profiles count for ranking. Moderate actively, publish a content policy, give trust levels (new users text only, no links or images), add report flags and CAPTCHA, `rel="ugc"` or `nofollow` on user links; if you can't moderate, move comments to a separate page (Google videos: Martin Splitt and Aurora, 2021; Duy, 2021).
- Keep new UGC pages `noindex` until they meet your quality bar (for example community votes) (Google video, 2020). Very explicit comments can trigger SafeSearch filtering of the page (Google video: Gary Illyes, 2020).
- Comments you don't need to rank can load in a client-side widget. Best for: forums, blogs with comments, marketplaces. Currency: current (spam policies cover UGC spam; site reputation policy for hosted third-party content).

**T18. Only publish what you have the right to use**
- Crediting the source doesn't make copying non-infringing. If your content is copied: ask the site owner, then (as rights holder or agent) file a complete notice through Google's legal troubleshooter; removed pages are notified in Search Console and can be counter-noticed; sites with many valid notices may rank lower; ownership disputes belong to the courts, not Search (Google videos: Aurora, 2021; Gary Illyes and Martin Splitt, 2024).
- Best for: publishers, photographers, e-commerce. Currency: current. Not legal advice.

**T19. Commerce and affiliate details**
- Write your own product descriptions, not supplier text; where a description must match a manufacturer's, add substantial unique content (Google videos: Alan Kent, 2022; Search Central Live, 2021). Product titles distinguish similar items (brand, colour, key attributes). The canonical variant names every option in text ("available in green and blue") or shows swatches with alt text. Cover each buying stage (gift searches, category pages, guides, reviews) (Google video: Alan Kent, 2022).
- Affiliates: ask "why would a user come here before the merchant?"; add original reviews, ratings, comparisons or price information; don't make affiliate links the centre of the page; disclose per local law (Google videos: Aurora, 2021; John Mueller, 2021).
- Best for: e-commerce, affiliate. Currency: current (thin affiliation policy). Sources: as cited.

**T20. Business and proof pages**
- Put useful business details on the site (range, real prices, location, hours) and a detailed About page: contact, what you do, areas or countries served, locations and hours (Google video: Search for Beginners, 2020).
- Proof that answers pre-purchase questions (are clients happy, credentials, how many jobs): genuine photos with real customers (consent), a service-area map, short how-to videos, sample work, educational articles (Google video: Maile Ohye, 2014; method still current; never invented).
- Homepage for newcomers built from personas and common tasks; people who know what they want land on deep pages (Google video: Search Central team, 2021).
- Login page you must keep indexable: add a short description of the service; one login page per service (Google video: John Mueller, 2025). Keep sign-up-only features out of search; index the public, useful page (Google video: Martin Splitt, 2019).
- Two similar domains only make sense with genuinely different content for different audiences (Google video: Office Hours, 2025).
- Best for: local services, SaaS, B2B. Currency: current.

**T21. Formats: PDF, audio, video, language**
- Same content as HTML and PDF is fine; choose by audience (HTML for phone reading such as a menu, PDF for printable forms and long formatted documents) and put a link back to your site in each PDF. Image-only PDFs can't be read; split very long documents so sections can rank (Google videos: John Mueller, 2023; John Mueller and Martin Splitt, 2026).
- Audio versions and similar extras are for readers; they don't raise rankings by themselves (Google video: Office Hours, 2025).
- Video: make spoken words useful and add clear on-screen section headings (Google transcribes and reads them for key moments); add short clips beside long videos and text; support each video with a descriptive title, headings, captions near it and links from other pages (Google videos: Danielle Marshak, 2021-2022). Detail: `master-seo-youtube`, `master-seo-technical`.
- One dominant language per page; other languages on their own URLs (Google video: John Mueller, 2022). Detail: `master-seo-international`.
- Best for: all. Currency: current.

**T22. Self-assessment, honest mistakes and outside feedback**
- Use Google's helpful-content questions as prompts, not a box-ticking list on every page; after a drop, re-read the guidance for the system involved (for reviews: real use and original evidence) (Google video: Danny Sullivan, 2023).
- Google's systems try to ignore honest mistakes or bad advice and rank the good parts: clean up, don't panic (Google video: "Honest mistakes and manual actions", 2022).
- Get honest outside feedback (user studies, peers in the Search Central help community) and keep acting on your own users' feedback (Google videos: John Mueller, 2019 and 2021).
- Match the trust bar to the stakes: health, finance and safety need the most; E-E-A-T is a rater mnemonic with no one-to-one ranking signal (Google video: Elizabeth Tucker, 2024).
- When writing guides, think before listing anti-patterns: they can plant new worries (Google video: Lizzi Sassman and Gary Illyes, 2024).
- Best for: audits, recoveries. Currency: current. Sources: as cited; M2, S2.

**T23. Authored voices and Search profiles**
- Build authored content with real human voices into the plan for AI search (Google video: John Mueller, 2026). Google added a "Search profile badge" guide in September 2026 (docs changelog); before linking authors or the business to a Search profile, read that page, since the feature is new and may not be available everywhere.
- Best for: publishers, experts, businesses with a named owner. Currency: new (2026); check availability.
