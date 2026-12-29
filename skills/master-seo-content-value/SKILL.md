---
name: master-seo-content-value
description: "Classify every page as valuable, low-value (Low/Medium) or spam (Lowest) the way Google's systems and quality raters do, and list what pulls each page down. Built on Google's spam policies, helpful-content guidance, gen-AI content guidance, ranking-systems guide, core-update guide and the Search Quality Rater Guidelines of 10 Dec 2026 (all read 19 Dec 2026). Use for 'is this content valuable', 'thin content', 'low quality', 'spam', 'scaled content', 'helpful content', 'E-E-A-T', 'core update drop', 'content audit', 'site audit score', 'AI content risk', 'programmatic pages risk'."
---

# Master SEO: content value (valuable, low-value, spam)

## 1. What this skill is

A procedure to judge a page, a template or a whole site the way Google says it judges content, and to output (a) a rating per page on the rater scale, (b) the exact lines and elements that pull the rating down, (c) a site score out of 10 with the reasons.

Sources, in order of authority (summaries, URLs and dates in `references/sources.md`):
1. Google Search spam policies (read 19 Dec 2026). Spam now explicitly includes "attempting to manipulate generative AI responses in Google Search".
2. Creating helpful, reliable, people-first content (read 19 Dec 2026), including the new "Main content" section: Effort, Originality, Talent or skill, Accuracy.
3. Google's guidance on generative AI content, the ranking-systems guide, the core-updates guide, page experience (read 19 Dec 2026).
4. Search Quality Rater Guidelines, version of **10 Dec 2026** (189 pages; previous version 11 Sep 2025). New in this version: outdated content and fake dates (9.4), mildly misleading content rated Low (5.2.3), multi-part queries (12.7.6), Highly Meets+ (13.2.3). Raters don't rank pages; Google says their criteria mirror what the systems try to reward.

Google wins every conflict with third-party advice. Never invent a "Google factor" that isn't in these sources; if a check below is a heuristic rather than a Google statement, it is marked **(heuristic)**.

## 2. The three classes

| Class | Rater scale | What makes a page land here (Google's words, condensed) |
|---|---|---|
| **Spam** | Lowest | Any spam technique (section 4); no MC, gibberish MC, or MC that fails any purpose; all or almost all MC copied, paraphrased, embedded, auto/AI-generated or reposted with little to no effort, originality or added value, even if credited; deceptive purpose, design, authorship or business info; harmful or harmfully misleading; YMYL or sensitive-data pages with no information about who runs the site. |
| **Low value** | Low | MC lacks adequate effort, originality, talent or skill for its purpose; much of it repackaged with low added value; large or prominent **filler** before the helpful part; title slightly misleading, shocking or exaggerated; mildly misleading MC (e.g. exaggerated product claims); ads or SC that significantly distract; unsatisfying info about who runs the site or wrote the content for the purpose; mildly negative reputation; exaggerated claims of experience or expertise; inadequate E-E-A-T for the purpose; mild inaccuracies on an informational page. **One Low attribute is enough for Low.** |
| **Ordinary** | Medium | "Nothing wrong, but nothing special", or mixed: some High signs plus one mild Low sign. Typical and average pages on a topic are Medium, not High. |
| **Valuable** | High / Highest | Satisfying MC with clear evidence of effort, originality, talent or skill; accurate and consistent with expert consensus where it exists; positive (or simply no negative) reputation; E-E-A-T fitting the purpose. Highest = among the most outstanding content on the topic available online (original research or reporting, very high effort/skill). |

Ratings are per page and ignore the query (Page Quality). Whether a page answers a search is Needs Met, handled by `master-seo-sxo`.

## 3. Procedure

### 3.1 Scope and inventory
1. List every indexable URL (sitemap + internal crawl). Group by template: home, tool, calculator, hub, blog post, legal/info, user-content pages (must be noindex), error pages.
2. For each page record: purpose (one sentence), page type, YMYL? (health, money, safety, civic: any page whose mistakes could hurt someone), whether it handles personal data or payments, author/byline, dates shown, word count of MC, monetisation present.
3. Read the page as a person who wants what the page promises. For tools and calculators **use them** (QRG 3.2 says raters must use the calculator, play the game, test the cart). A broken or misleading tool is Low or Lowest regardless of the text around it.

### 3.2 Spam screen (any hit = Lowest for that page; site-wide patterns = site problem)
Check each policy in `references/checklist.md` section A. The ones most likely on a content or tool site:
- **Scaled content abuse**: many pages generated mainly to rank, little value per page "no matter how it's created". Signals: same template with swapped nouns, paragraphs that read the same across pages, pages for every query variation or fan-out query (Google names this explicitly in the AI optimization guide), content that makes little sense but holds keywords. Count near-duplicate paragraphs across the site (shingle overlap) before judging. **Functional effort counts**: QRG says effort includes "building custom page functionality"; a set of calculators that each compute something different is not scaled abuse just because the templates match; a set whose text differs only by nouns, with no extra function, is at risk.
- **Doorway abuse**: substantially similar pages "closer to search results than a clearly defined, browseable hierarchy"; pages that funnel to one usable page.
- **Link spam**: paid or exchanged links passing credit; excessive "link to me and I'll link to you"; **"widely distributed links in the footers or templates of various sites"**; low-quality directory links; links required by terms; optimised-anchor guest posts. Check outbound too: footer badges given in exchange for listings are link exchanges unless `rel="nofollow"` or `sponsored`.
- **Keyword stuffing**, **hidden text/links**, **cloaking**, **sneaky redirects**, **misleading functionality** (a tool that doesn't do what it says), **back-button hijacking** (now named in policy), **thin affiliation**, **scraping**, **site reputation abuse** (third-party content hosted for the host's signals), **expired domain abuse**, **UGC spam** (public upload pages must not become spam hosts), **hacked content**.

### 3.3 Main-content value (the core of the rating)
Score each page 0-2 on each attribute (0 = absent, 1 = adequate, 2 = clear evidence), with the line or element that justifies the score:
- **Effort**: human work in the text or in the function. Evidence: original measurements, tested steps, custom tool, curated tables built for this page. Counter-evidence: summary of what others say, filler, boilerplate repeated across pages.
- **Originality**: information or perspective not available elsewhere. Evidence: own data, own screenshots, own test results, a position based on first-hand use. Counter-evidence: commodity content ("common knowledge which could originate from anyone", Google's AI guide) and anything "a generative AI model could easily produce".
- **Talent or skill**: clear writing, working tool, well-made media.
- **Accuracy**: every factual claim correct today; YMYL must match expert consensus. Flag every number, limit, price, policy and date that has no source or check date.
Then check:
- **Filler (QRG 5.2.2)**: is the most helpful MC at the top? Mark every block above the answer/tool that doesn't serve the purpose (generic intros, "what is X" for an obvious X, history, restated title).
- **Title and H1 (QRG 5.2)**: descriptive; not exaggerated, shocking or promising what the page doesn't deliver ("best", "ultimate", "free forever", "100% accurate", "every", "instant" must be literally true).
- **Mildly misleading MC (5.2.3, new)**: overclaims about the site's own tool count as Low.
- **Who / How / Why** (helpful-content page): byline where expected, byline leads to an author page, accurate (fabricated authors or credentials are deception = Lowest); "how it was made" shown where a reader would ask (testing method, data source, AI use where substantial); the "why" is helping visitors, not search traffic.
- **Dates (QRG 9.4, new)**: a page that shows "updated" without substantive change, or a fake date, is Low or Lowest; old content must say it's old. Google: changing dates to look fresh is a warning sign.

### 3.4 Site-level signals
- **Who runs the site** (QRG 2.5.2-2.5.3, 4.5.1, 5.5): about page, contact, responsible entity. Any site that handles personal data (uploads, accounts) needs extensive contact info.
- **Reputation** (3.3): search the brand and authors on independent sources; lack of reputation for a small site is normal and not Low.
- **Search-engine-first warning signs** (helpful-content page): lots of topics hoping some rank; extensive automation; writing to a word count; entering a niche without expertise; mass adding/removing content to look fresh; promising answers that don't exist.
- **Ads and SC (5.3, page experience)**: ads or interstitials that make the MC hard to use; consent banners must be easy to close.
- **Page experience**: Core Web Vitals (used in ranking), HTTPS, mobile, no intrusive interstitials, MC easy to tell from the rest.
- **Site-wide classifiers exist**: Google says ranking is page-level but "site-wide signals and classifiers are also used". A large block of low-value pages can weigh on the good ones; deleting is a last resort and only for content that can't be saved (core-updates guide).

### 3.4b Getting a small site through an ad-network review (AdSense)
What Google's AdSense pages say (read 25 Dec 2026, answers 10015918, 81904, 9724): enough unique content to tell what the site is about; "substantial value and originality when compared to other sites covering similar subjects"; similar pages expanded or merged; sufficient text, because pages of mostly images or video may be refused; easy navigation with no links to missing pages; regular updates. They give no word count, post count or minimum traffic.
Work in this order: (1) list near-duplicate and overlapping posts and merge or rewrite them; (2) give each guide one thing only this site has: a test it ran, a number it measured, a screenshot of the result; (3) check every published number against the script that produced it; (4) read each guide against its own test data, because a new test often proves an old sentence wrong.
An AI assistant asked for "what each post needs" returns good test ideas mixed with opinions stated as rules. Mark each point as Google's document or opinion, do the tests you can really run, and say which ones you couldn't.

### 3.5 Output
For each page: class, rater rating, the 0-2 scores, and an issue list where every issue has: page URL, the exact line or element, the rule it breaks (with source section), severity (Lowest trigger / Low trigger / Medium drag / polish), and the fix. Then the site score (section 4). Write issue lists as tables; no fix is applied during an audit unless the owner asks.

## 4. Site score out of 10

Score each dimension 0-10, weight, sum, round to one decimal. Show the arithmetic.

| Dimension | Weight | 10 means | 0 means |
|---|---|---|---|
| Spam-policy compliance | 20% | no technique present anywhere | any confirmed violation (cap the whole site score at 4) |
| MC value: effort + originality | 20% | most pages show own data, tests or tools | mostly commodity or repackaged |
| Accuracy and sourcing | 15% | every changing fact sourced and dated | unsourced or wrong facts on key pages |
| Purpose-first layout, no filler | 10% | answer/tool first on every page | filler above the MC on most pages |
| Titles honest and descriptive | 5% | no overclaims | exaggerated or misleading titles |
| Who/How/Why transparency | 10% | bylines, author pages, methods, contact | anonymous, no method |
| Scaled/duplicate risk | 10% | every page has distinct value | many near-duplicate pages |
| Page experience | 5% | good CWV, no intrusive interstitials | poor CWV, blocking overlays |
| Freshness honesty | 5% | dates match real changes | fake or meaningless dates |

A single confirmed Lowest trigger on a template caps that template's pages at 2/10 in the per-page view.

## 5. Things that are NOT problems (don't flag them)
- AI used to help write, if a human checked facts and the page adds value (gen-AI guidance; QRG 4.6.6 "the use of Generative AI tools alone does not determine the level of effort").
- No word count target: Google has no preferred word count.
- Short pages for Know-Simple purposes; no reputation info for a small site; accordions, tabs and screen-reader-only text (not hidden-text spam); affiliate links that are qualified; legitimate redirects.
- Third-party embedded content when the page adds original value around it.

## 6. Related skills
`master-seo-sxo` (does the page match the search), `master-seo-aeo` (answer extraction), `master-seo-geo` (AI-engine citation), `master-seo-content` (writing and fixing pages), `master-seo-ai-check` (AI wording), `master-seo-links` (link building without link spam).
