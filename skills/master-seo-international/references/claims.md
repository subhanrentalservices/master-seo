# Attributed claims and heuristics: international SEO

Figures and judgements that are NOT Google documentation. Quote them as claims or heuristics with their source, never as facts or targets. Google statements are in `google.md`.

## From Ahrefs / Backlinko videos

| Claim | Source | Note |
|---|---|---|
| Shopify's organic growth came largely from localising content for other countries. | Ahrefs video I2_Rlwr8KB0 (via master-seo-saas T36) | One company's story, no figures given here; demand must be proven per market. |
| A local ccTLD plus location relevance lets pages rank in less competitive markets with few links (example: a UK law firm's .co.uk page). | Ahrefs video gIg3nCMSvE8 (via master-seo-local A9) | Anecdote; Google confirms ccTLDs are a country signal, not that they replace links. |
| Paid clicks are far cheaper in some countries (e.g. ~US$0.15 in India vs ~US$6 in the US). | Ahrefs video I2_Rlwr8KB0 (via master-seo-saas T37) | Paid search, not SEO; prices change constantly. |
| A planted wrong hreflang (Spanish/Afghanistan on English content) went unnoticed by a cheap paid audit. | Ahrefs video xDxNZPBTaVg (via master-seo-technical I8) | Use as a test idea for audit vendors. |

## From Google Search Central videos (statements, not docs)

| Statement | Source |
|---|---|
| ccTLDs, subdomains and subdirectories are the common approaches; forced redirects are discouraged; only launch locales you can properly support. | Martin Splitt, "3 Tips for International Websites", 2024-10-15 |
| Google ignored hreflang tags that ended up in the `<body>` because an element in the head closed it early (a real case). | Splitt and Illyes, "How Browsers Really Parse HTML", 2026-02-26 |
| Many m-dot sites lacked hreflang and metadata compared with desktop during the mobile-first switch. | Gary Illyes, 2026-03-30 |
| A geo-personalised car inventory site saw soft 404s when Googlebot crawled from a location with no local stock. | SEO Fairy Tales (Splitt with Mike King), 2022-12-13 |
| About 9% of home pages carried hreflang (HTTP Archive Web Almanac 2022). | Gary Illyes, Martin Splitt, Search Off the Record, 2024 |
| A large company removed hreflang to measure its effect and its international rankings dropped. | Search Central LIVE Q&A, 2021 |
| Google has no language bias and uses something like per-language quotas so smaller languages aren't swamped by English; some languages/verticals (e.g. Southeast Asian) lack enough quality content. | Gary Illyes, Cherry Prommawin, 2021 |
| An iframe inside a head `<noscript>` broke hreflang; the wrong country site ranked; recovery showed about a week after the fix. | Bastian Grimm and Martin Splitt, "Hunting a heinous hreflang headache", 2022 (one case) |
| Japanese users engaged more with image-heavy content in one test. | Rio Ichikawa, 2024; anecdote, not a rule |
| Help-forum questions differ by market (Indonesia: sitemaps; Japan: canonicals on large stores); the forums run in 17 languages. | Search Central Product Experts episode, 2024 |
| Content shown only in some countries for legal reasons while US Googlebot crawls is technically cloaking but very unlikely to be penalised. | Gary Illyes, John Mueller, 2022 |

## From claude-seo (`seo-hreflang`, MIT) - heuristics

| Heuristic | Status |
|---|---|
| Severity table: missing self-reference/return tags Critical; invalid codes or hreflang on non-canonical High; missing x-default, protocol or slash mismatch Medium; two methods, missing region Low. | Adopted with changes: missing x-default moved to Low (Google: recommended, optional); identical untranslated alternates and forced redirects added as Critical. |
| Content parity score out of 100: existence 30, SEO elements 30, structure 25 (H2/H3 count within 1, FAQ items within 2), freshness 15. | Heuristic for finding gaps; no Google basis for the weights. |
| Freshness bands after a source update: fresh up to 7 days, aging 8-30, stale 31-90, outdated over 90. | Heuristic; pick the window per site with the owner. |
| Expected text length vs English: German 1.25-1.35x, French/Spanish 1.15-1.25x, Japanese 0.75-0.90x, Chinese 0.70-0.80x; outside about ±30% suggests missing or padded content. | Heuristic; length varies with style and content type. |
| Locale signal order ccTLD > hreflang > server location > address/language/currency/Business Profile. | claude-seo itself labels it unconfirmed; Google lists these signals without ranking them. |
| HTML method for sets under ~50 variants. | Practice; Google sets no limit. |
| "LA" is an invalid region code. | Corrected: LA is Laos (assigned). Google names EU, UN, UK as ignored. |
| Unreviewed MT at scale counts as scaled content abuse (Quality Rater Guidelines Jan 2025; spam policy wording names "translating"). | Consistent with Google's spam policies (2026-08-28). QRG section number not verified here. |

## From marketing-skills (`seo-audit` international reference, MIT)

| Claim | Status |
|---|---|
| Include x-default on every variant. | Corrected: Google recommends x-default as a fallback, mainly for selectors; optional. |
| Canonical wins when canonical and hreflang conflict; canonical must be inside the set or hreflang is ignored. | Practitioner observation; consistent with Google's "canonical in the same language" but not stated in those words. |
| For 10+ locales prefer the sitemap method; plan roughly 2,000-5,000 URLs per sitemap file with full alternates. | Corrected to a calculation (bytes per entry vs 50 MB); Google says the methods are equivalent. |
| Bing treats hreflang weakly; add `html lang` and content-language. | Bing-side claim, not checked against Bing's docs here; adding the tags is harmless. |
| Thin locale pages can drag down a whole site. | Plausible (site-wide quality signals exist) but not quantified; treat as a reason to launch fewer, better locales. |
| A JavaScript framework can drop the self-referencing hreflang. | Framework-specific; test the rendered output. |

## Conflicts resolved (second pass, video notes batches 8-33)

| Conflict | Resolution |
|---|---|
| Video (2022, "How does the geographic location of a web server affect SEO?"): server location isn't used for geotargeting. Google docs (multi-regional doc, 2025-12-10): server location "can be a signal" but isn't definitive. | Docs win: keep "weak, not definitive signal; host for speed". Practically the same advice: never buy local hosting for SEO. |
| Skill B2 practice note: treat subdomains as more separate than folders. Video (Gary Illyes, 2024): subfolders vs subdomains make no difference for search. | Newer Google statement wins over practice; B2 updated. Docs list both options without a ranking difference, so no doc conflict. |
| Gemini output in a 2024 video episode: Content-Language "does the trick" for PDFs. Hreflang doc: use the HTTP `Link` header for non-HTML files; Google ignores Content-Language for language. | Docs win; moved to Avoid. (Verified against `googledocs/hreflang-localized-versions.md`.) |
| Checker accepted `es-419` as valid syntax although the skill's own rule (hreflang doc 2026-09-21) says numeric regions aren't supported. | Script fixed: numeric regions are errors; test updated. |
