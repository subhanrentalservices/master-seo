# What Google's documentation says (technical SEO)

Short paraphrases of Google's own pages, fetched 2026-10-26. "Updated" is the last-updated date shown on the page ("n/s" = not shown). This is the referee for every rule in the skill; if a later Google page changes something, the newer Google page wins. Crawling docs moved to developers.google.com/crawling on 20 Nov 2025 and Dec 2025 (old URLs redirect).

## Fundamentals
**Technical requirements** · https://developers.google.com/search/docs/essentials/technical · updated 2025-12-18
- Three minimums for eligibility: Googlebot not blocked, HTTP 200, indexable content (supported file type, no spam). Meeting them doesn't guarantee indexing. Check with Page indexing, Crawl stats and URL Inspection.

**How Search works** · https://developers.google.com/search/docs/fundamentals/how-search-works · updated 2025-12-18
- Crawling (discovery via links and sitemaps, polite rate based on server responses, rendering with recent Chrome) > indexing (canonical selection by clustering similar pages; not guaranteed) > serving (relevance by hundreds of factors incl. location, language, device). No payment for crawling or ranking.

**SEO starter guide** · https://developers.google.com/search/docs/fundamentals/seo-starter-guide · updated 2025-12-10
- Don't focus on: meta keywords, keyword stuffing, keywords in domain/URL (tiny effect), and other listed myths. Group topically related pages in directories.

## Crawlers and robots
**Overview of Google crawlers and fetchers** · https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers · updated 2026-06-12
- Three classes: common crawlers (always obey robots.txt for automatic crawls), special-case crawlers (e.g. AdsBot, ignore `*`), user-triggered fetchers (act for a user).
- Crawl mainly from US IPs; HTTP/1.1 default, HTTP/2 when efficient (no ranking benefit; 421 opts out); gzip, deflate, br.
- Default fetch limit 15 MB per file; Googlebot may use a smaller limit (e.g. 2 MB) and a larger one for PDFs (Googlebot page updated 3 Feb 2026 per changelog).
- HTTP caching: ETag/If-None-Match (preferred) and Last-Modified/If-Modified-Since; other cache directives unsupported.
- Verify by user agent, source IP and reverse DNS.

**Optimize your crawl budget** · https://developers.google.com/crawling/docs/crawl-budget · updated 2026-07-22
- For 1M+ pages changing weekly, 10k+ changing daily, or many "Discovered - currently not indexed"; numbers are rough. Otherwise a current sitemap and Page indexing checks suffice.
- Budget = capacity (server health, 5xx/429 lower it) x demand (inventory, popularity, staleness); per hostname; capacity shared by all Google crawlers.
- Manage inventory: consolidate duplicates; robots.txt for URLs you never want crawled; don't use noindex for this; don't use robots.txt to "reallocate" budget; 404/410 for removed pages; remove soft 404s; current sitemaps with lastmod; avoid long redirect chains; faster pages; 304 support.

**HTTP status codes** · https://developers.google.com/crawling/docs/troubleshooting/http-status-codes · updated 2026-02-04
- 2xx may be indexed (error-like content = soft 404); up to 10 redirect hops; 301/308 strong, 302/303/307 weak signals; 4xx (except 429) not indexed and indexed URLs removed, no crawl-rate effect (don't use 401/403 for rate); 429 and 5xx slow crawling, persistent errors drop URLs.

**DNS and network errors** · https://developers.google.com/crawling/docs/troubleshooting/dns-network-errors · updated 2025-12-18
- Treated like 5xx; unreachable indexed URLs removed within days. Check firewalls (allow Google IPs, UDP and TCP for DNS), A/CNAME/NS records, 72 h propagation.

**robots.txt intro / create / spec** · https://developers.google.com/search/docs/crawling-indexing/robots/intro (2025-12-10) · https://developers.google.com/crawling/docs/robots-txt/create-robots-txt (2025-11-21) · https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec (2026-10-23)
- Manages crawling, not indexing; blocked URLs can still be indexed without a snippet; use noindex or auth to keep pages out.
- Root of each protocol+host+port; UTF-8; 500 KiB limit; fields user-agent, allow, disallow, sitemap only; `*` excludes AdsBot; case-sensitive paths; `*` and `$` wildcards; longest matching rule wins, ties to least restrictive; most specific user-agent group applies, groups for the same agent merge.
- Status handling: 3xx followed (at least 5 hops, then 404); 4xx except 429 = no restrictions; 5xx = crawling stops 12 h, then last good copy up to 30 days, then no restrictions if the site is otherwise available; cache up to 24 h. Test with the GSC robots.txt report or Google's open-source parser.

**Block indexing with noindex** · https://developers.google.com/search/docs/crawling-indexing/block-indexing · updated 2025-12-10
- Meta robots or `X-Robots-Tag` (for non-HTML); not in robots.txt; page must be crawlable; may take months to drop for rarely crawled pages; verify in URL Inspection.

**Robots meta tag, data-nosnippet, X-Robots-Tag** · https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag · updated 2026-03-24
- Rules: noindex, nofollow, none, nosnippet (also blocks use as direct input to AI Overviews/AI Mode), indexifembedded, max-snippet, max-image-preview, max-video-preview, notranslate, noimageindex, unavailable_after. `noarchive`, `nocache`, `nositelinkssearchbox` ignored.
- Google honours robots meta outside the head (note added Mar 2026). Conflicts: most restrictive wins; negative rules across tags add up. `data-nosnippet` only on span/div/section; don't toggle it with JS.

## Canonicals, redirects, URLs, moves
**What is canonicalization** · https://developers.google.com/search/docs/crawling-indexing/canonicalization · updated 2026-08-20
- Duplicates are normal (not spam); Google clusters by main content and picks the most complete, useful URL; preferences are hints.

**Specify a canonical** · https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls · updated 2026-07-10
- Signal strength: redirects and rel=canonical strong, sitemap weak; they stack. Self-canonical recommended; absolute URLs; one method for the link (HTML or header). rel=canonical accepted only in a valid `<head>`. Don't use robots.txt, the Removals tool or noindex for canonicalization; no fragments; link internally to the canonical. JS: same canonical as the HTML, or set only by JS. Google prefers HTTPS unless cert invalid, insecure dependencies, HTTPS-to-HTTP redirect or canonical to HTTP; HSTS helps.

**Redirects** · https://developers.google.com/search/docs/crawling-indexing/301-redirects · updated 2026-04-14
- Permanent: 301, 308, instant meta refresh, JS location (last resort), crypto redirect (last resort). Temporary: 302, 303, 307, delayed meta refresh. Server-side is interpreted most reliably. Old URLs may still appear as "alternate names" after moves.

**URL structure** · https://developers.google.com/search/docs/crawling-indexing/url-structure · updated 2026-10-21
- STD 66 URLs, percent-encoding; no fragments for content; `=`/`&` parameters; descriptive words; hyphens not underscores; few parameters; case-sensitive; avoid additive filters, session IDs, infinite calendars, parent-relative links; block problem URL spaces in robots.txt.

**Site move with URL changes** · https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes · updated 2026-08-20
- One change at a time; small/medium sites move at once; verify all variants; clean bought domains (manual actions, removals); map every URL incl. images/PDFs; self-canonicals; update links; server-side permanent redirects, no chains (ideally <= 3, < 5); no irrelevant redirects to the home page; Change of Address for all old domain variants; keep redirects at least 1 year; 301s don't lose PageRank; submit both sitemaps; expect weeks of fluctuation and heavier crawling.

## Rendering, mobile, links
**JavaScript SEO basics** · https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics · updated 2026-03-04
- Crawl > render queue (evergreen Chromium) > index. Non-200 pages may skip rendering; noindex may skip rendering (don't rely on JS to remove it); canonical consistency rule; SPA soft-404 fixes; History API not fragments; content-hashed filenames (renderer caches aggressively); JSON-LD may be generated with JS (test it); web components flattened; SSR/pre-rendering still recommended because not all bots run JS.

**Mobile-first indexing** · https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing · updated 2025-12-10
- Smartphone render is indexed; mobile version very strongly recommended, responsive preferred; same robots meta, content, headings, structured data, titles/descriptions, alt text, image URLs; no content behind interaction; don't block resources; m-dot rules (canonical to desktop, rel=alternate, hreflang per version, same error status).

**Link best practices** · https://developers.google.com/search/docs/crawling-indexing/links-crawlable · updated 2025-12-10
- Crawlable links are `<a href>` with a resolvable URL; descriptive, concise anchor text; every page you care about linked from at least one page; nofollow only for untrusted sources; sponsored/ugc for paid and user links.

**Qualify outbound links** · https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links · updated 2025-12-10
- `sponsored` (nofollow still accepted), `ugc`, `nofollow`; for your own pages use robots.txt, not nofollow.

## Sitemaps
**Sitemaps overview** · https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview · updated 2025-12-10 — needed for large/new/media sites; maybe not for well-linked sites of ~500 pages or fewer.
**Build and submit a sitemap** · https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap · updated 2026-07-08 — 50,000 URLs / 50 MB; UTF-8; absolute canonical URLs; lastmod only if accurate (significant changes); priority/changefreq ignored; submit via GSC, API, robots.txt or WebSub; cross-site options.

## Performance and page experience
**Page experience** · https://developers.google.com/search/docs/appearance/page-experience · updated 2026-09-22
- No single page-experience signal; Core Web Vitals are used by ranking systems; other aspects (HTTPS, mobile display, ads, interstitials, distinguishable main content) don't directly help rank but align with what ranking rewards; mostly page-level with some site-wide assessments; relevance can outweigh poor experience.

**Core Web Vitals** · https://developers.google.com/search/docs/appearance/core-web-vitals · updated 2025-12-10 — LCP within 2.5 s, INP under 200 ms, CLS under 0.1.

**GSC Core Web Vitals report** · https://support.google.com/webmasters/answer/9205520 · n/s — field data from CrUX, 28 days, 75th percentile; Good/Needs improvement/Poor bands (LCP 2.5/4 s, INP 200/500 ms, CLS 0.1/0.25); URL groups; status = worst metric; needs data for LCP and CLS; origin fallback; PSI strips parameters.

## Search Console tools
**Page indexing report** · https://support.google.com/webmasters/answer/7440203 · n/s
- Small sites (< 500 pages) can start with `site:` searches; report isn't for single URLs; don't expect 100% indexed; reasons, Source "Website" vs "Google"; validation typically up to ~2 weeks; issue lifetime 90 days; 404 list shows last month only; examples capped at 1,000; fix only 404s you link to or list.

**URL Inspection** · https://support.google.com/webmasters/answer/9012289 · n/s
- Indexed view vs live test; Google-selected canonical only in indexed view; "URL is on Google" = eligible, not guaranteed; live test follows redirects silently, doesn't test duplicates/canonical/sitemap/manual actions; daily inspection and live-test limits; screenshot only in live test.

**Debugging search traffic drops** · https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops · updated 2025-12-10
- Causes: algorithmic update, technical issues, security, spam/manual actions, seasonality, site moves. Use 16 months of Performance data, Trends, Crawl stats, Page indexing; small position drops need no radical change.

## Images and favicons
**Image SEO best practices** · https://developers.google.com/search/docs/appearance/google-images · updated 2026-03-02 — `img src` only (no CSS images); `src` fallback for srcset/picture; formats BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; data URIs inflate pages; preferred image via primaryImageOfPage or og:image; descriptive filenames and alt text; consistent image URLs; inline-linking opt-out.
**Favicons** · https://developers.google.com/search/docs/appearance/favicon-in-search · updated 2026-08-28 — one per hostname; square >= 8x8 (recommend > 48x48); BMP, GIF, ICO, PNG, JPEG, PPM, TIFF; stable URL; crawlable.

## Policies with technical triggers
**Spam policies** · https://developers.google.com/search/docs/essentials/spam-policies · updated 2026-08-28 — cloaking, hacked content (code/page/content injection, conditional redirects), hidden text/links (accordions OK), malicious practices incl. back-button hijacking, sneaky redirects (legit redirects listed), scaled content abuse; policies also apply to generative AI responses (15 May 2026).
**Back button hijacking** · https://developers.google.com/search/blog/2026/04/back-button-hijacking · 13 Apr 2026 — explicit violation; enforcement from 15 Jun 2026; check libraries and ad platforms.

## AI features
**AI features and your website** · https://developers.google.com/search/docs/appearance/ai-features · updated 2025-12-10 — supporting links need indexed, snippet-eligible pages; no extra requirements; Googlebot robots.txt rules and nosnippet/data-nosnippet/max-snippet/noindex control AI features; Google-Extended governs other Google systems.
**Optimizing for generative AI features** · https://developers.google.com/search/docs/fundamentals/ai-optimization-guide · updated 2026-07-10 — technical SEO basics still apply; site must be included in Search generative AI features (GSC); semantic HTML helpful but perfection not required; llms.txt and special files/markup not used by Google Search (fine for other services); no chunking needed; structured data not required; agents read screenshots, DOM and the accessibility tree.

## Changelog entries that changed technical practice
https://developers.google.com/search/updates · updated 2026-10-23
- 23 Oct 2026 URL hyphen/underscore clarification · 16 Oct 2026 Indexing API quota page · 1 Jul 2026 AMP users sent to publisher AMP hosts · 10 Jul 2026 canonical re-evaluation time clarified · 17 Jun 2026 Change of Address for all variants · 15 Jun 2026 llms.txt note; FAQ docs removed · 7-8 May 2026 FAQ rich results end · 13 Apr 2026 back-button hijacking policy · 24 Mar 2026 robots meta outside head · 4 Mar 2026 JS "accessibility" section removed (JS isn't "harder" for Search) · 2 Mar 2026 preferred image metadata · 3 Feb 2026 Googlebot file-size limits clarified · 18/17/15 Dec 2025 JS: non-200 rendering, canonical, noindex · 20 Nov 2025 crawling docs moved · Nov 2025 new user-triggered fetchers (Google-Pinpoint, Google-CWS; Google-NotebookLM Oct 2025) · Jan 2025 Breadcrumb rich result desktop-only · Dec 2024 faceted navigation doc, crawler cache-control doc · Nov 2024 sitelinks search box removed · Oct 2024 robots.txt unsupported fields clarified, noarchive retired, favicon size rules · Sep 2024 cache: operator removed, Indexing API spam detection · Aug 2024 AVIF supported · Mar 2024 INP replaces FID.

## Second-pass verification notes (2026-10-27)
Video-note comments checked against this local copy while merging Google video notes batches 8-32:
- **Google-Extended** doesn't affect Google Search: confirmed (docs changelog entry on the Gemini Apps rename; AI features page points to it for "other systems").
- **URL Inspection and redirects**: the indexed view reports the tested URL, not the target; the live test follows redirects without saying so (URL Inspection help). A 2019 video describing the opposite is dated.
- **HTTPS as a ranking boost**: the page-experience page (2026-09-22) says aspects beyond Core Web Vitals "don't directly help your website rank higher"; video statements about a small HTTPS boost are history.
- **Crawl-rate setting**: Google videos say the Search Console limiter was removed on 8 Jan 2024; the site-move page in this copy still tells you to set it, and the crawler overview now links a "reduce crawl rate" page. Treat the site-move line as stale.
- **Not found in this copy** (kept as attributed video statements, re-check before relying on them): sitemap ping retirement (2023), "mobile-inaccessible sites no longer indexed since July 2024", current syndication/cross-domain canonical guidance, Change of Address 180-day window, Googlebot and HTTP/3.
