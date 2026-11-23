# Technical SEO techniques (merged, currency-checked 2026-10-26)

Every technique the skill uses, one paragraph each: what to do (with values), Best for, Currency, Sources. Original entries A1-J1 come from 545 Brian Dean (Backlinko) and Ahrefs videos (YouTube ids). Entries added on 2026-10-26 come from Google's documentation (fetched 2026-10-26, see `google.md`), Google Search Central videos, claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines). Google's documentation wins every conflict. Status tags: **kept**, **corrected** (rewritten to match Google), **new**. Ahrefs Site Audit / AWT / Site Explorer are the presenter's own products: one option, never a requirement.

Contents: A Foundations · B Crawling and indexing · C Redirects, canonicals, URLs, moves · D HTTPS and integrity · E Structure · F Mobile and performance · G Rendering and HTML · H Structured data (pointer) · I Audits and tooling · J AI crawlers · K Crawler facts · L Sitemaps · M Images · N Architecture/IA · O Drift monitoring · P Page experience and security · Q AI features and agents · R Google tools and indexing workflow · Z Avoid / outdated

Part 2 (`techniques-2.md`, second pass 2026-10-27, Google video notes batches 8-32): S Reading Google's indexing signals · T Crawl traps, logs and crawl efficiency · U Rendering and JavaScript · V Launch, staging, moves and hosting · W Non-HTML files, images and video · X Indexing and removal controls · Y Performance practice.

## A. Foundations

**A1. Crawl > index > serve, in that order (kept).** Pages are discovered via links and sitemaps, crawled, rendered, clustered for duplicates, maybe indexed, then served. Diagnose visibility in that order; indexing is never guaranteed. *Best for:* all. *Currency:* current (Google docs: How Search Works, 2025-12-18). *Sources:* btwC4zmewss, 1BgBS-4CJd4, R-XxAk8-OXY, xsVTqzratPs; Google video "How does Search work?".

**A2. Technical prerequisites before chasing rankings (corrected).** Mobile-friendly, reasonably fast, HTTPS, clear navigation, no blocking errors, decent copy. Correction: only Core Web Vitals are used directly by ranking systems; HTTPS, mobile display, ads and interstitials "don't directly help" rank but support satisfaction (Google docs: page experience, 2026-09-22). *Best for:* all. *Sources:* FUYAe5ROeP0, 9HWna4hK47c.

**A3. Measurement at launch (kept).** GA4 + Search Console (verify every host variant you use) + Bing Webmaster Tools. *Currency:* current (UA sunset). *Sources:* cFI_jRVOQZk, H2a6H5vOKOk, 6Ba6PHW7zMM, jN_xx9jGDVc.

**A4. CMS control checklist (kept).** Before choosing/migrating a platform confirm you control titles, descriptions, URLs, canonicals, robots meta/X-Robots-Tag, robots.txt, redirects, sitemaps, hreflang, and that content and links are in server HTML. *Currency:* checklist current; 2019 Wix limits obsolete. *Sources:* VR9CUVXy_Eo.

**A5. Read source; script bulk edits carefully (kept).** Read raw and rendered HTML; script repetitive fixes; never let bulk generation become scaled content abuse. *Sources:* QMk2iaJGpSA; Google docs: spam policies.

## B. Crawling and indexing

**B1. robots.txt basics (kept, expanded in K12).** One file per protocol+host+port at the root; controls crawling, not indexing; block only no-value areas; add `Sitemap:` lines. *Sources:* _bewU9AvKwU, xsVTqzratPs, taU9P98zfjk, cFI_jRVOQZk; Google docs: robots.txt intro/create/spec.

**B2. Create and submit sitemaps (corrected).** CMS or script generates; reference in robots.txt; submit in GSC and Bing. Correction: Google says a well-linked site of about 500 pages or fewer may not need one (still harmless and useful for Bing/IndexNow); submission is a hint; don't expect 100% of submitted URLs indexed, only the canonical, important ones. Detail: L1-L8, `sitemaps.md`. *Sources:* _bewU9AvKwU, xsVTqzratPs, H2a6H5vOKOk, 6Ba6PHW7zMM, jN_xx9jGDVc; Google docs: sitemaps overview/build.

**B3. Keep the sitemap clean (kept).** Only 200, indexable, self-canonical, preferred-host URLs; no redirects, noindex, tag/author/attachment URLs. Check Page indexing filtered by sitemap. *Sources:* FXVEb_eklhk, jN_xx9jGDVc; Google docs: sitemaps build, Page indexing report.

**B4. Catch stray noindex/robots blocks after launches (kept).** After any deploy, redesign or staging push check meta robots, `X-Robots-Tag` headers and robots.txt. Google lists leftover migration `noindex`/robots blocks as the first site-move mistake. *Sources:* EJj4CpzawPI, iC95JElqP8A, qYE0AyBoCuY, RyJYGpVyl0o, _bewU9AvKwU, xDxNZPBTaVg, GywO1qN8J6Y; Google docs: site move.

**B5. "Page isn't showing" checklist (corrected).** Order: URL Inspection (indexed version, then live test) > noindex in source and headers > robots.txt > status code > canonical (user-declared vs Google-selected) > Manual actions/Security issues > internal links and sitemap inclusion > quality. Correction: for sites under ~500 pages Google itself suggests `site:` searches as a quick first look, but not for debugging; a new page can take "a week or so" to be crawled; judge rankings over weeks to months, not indexing. *Sources:* _TcURPdmTn8, _bewU9AvKwU, GywO1qN8J6Y, xsVTqzratPs; Google docs: Page indexing report; Google video "3 tips for debugging technical problems".

**B6. Request indexing sparingly (corrected).** URL Inspection > Request indexing for a few important new/changed pages; daily per-property quota; Google says ask only after an important change it hasn't noticed for a week or more. There is no whole-site reindex button: redirect moved URLs, 404/410 removed ones, link new pages from important pages, update sitemaps. Ahrefs' "indexed within hours" is a claim. *Sources:* zpV0_jdo0og, Ghtc28vjrys, zlNIHl92b3k, dHW-izBq2-I, xDxNZPBTaVg, H2a6H5vOKOk; Google docs: Page indexing, URL Inspection; Google video "Can my entire site be re-indexed".

**B7. site: is a spot check, not a measurement (corrected).** Fine for a small site's quick look (Google's Page indexing help), never for counts or debugging (Splitt: "not meant for debugging"). Use URL Inspection and Page indexing. *Sources:* H2a6H5vOKOk, 6Ba6PHW7zMM, vdFm0J-tizI, yWLD9139Ipc, 79NQlL6c8w8.

**B8. Keep junk URLs out of the index (corrected).** Find internal search, tag/author/date archives, sort/filter parameters, thin duplicates (`inurl:` operators, Page indexing, crawl). Correction: where crawl waste matters, block infinite spaces (internal search, sort/filter combinations, calendars) in robots.txt rather than noindex; Google says noindex still costs a crawl. If such URLs are already indexed, noindex first, wait for recrawl, then block. *Sources:* aZCIbskIFkk, yWLD9139Ipc, oJPGa0J6p5Q; Google docs: crawl budget, URL structure.

**B9. Leaked files (kept).** `site:domain filetype:pdf|doc|xls|csv`; remove private files (or password-protect), then GSC Removals for urgency; `X-Robots-Tag: noindex` for public non-HTML files you don't want indexed. *Sources:* oJPGa0J6p5Q, yWLD9139Ipc; Google docs: robots meta tag.

**B10. WordPress indexation settings (kept, partly dated).** Attachment pages redirected/noindexed; tags/formats noindex; author/date archives noindex on single-author blogs; keep paginated pages crawlable and self-canonical. *Sources:* du-NB9FqVis.

**B11. Faceted navigation and parameters (kept).** Canonicalise valueless facets to the category; block facet patterns in robots.txt or make them non-links; never internal nofollow as crawl control; keep the few valuable filtered pages indexable with unique content. *Sources:* GywO1qN8J6Y, oJPGa0J6p5Q, tDanA-9wi6Q; Google docs: faceted navigation (moved to developers.google.com/crawling Dec 2025), URL structure.

**B12. Tracking parameters canonicalise (kept).** gclid/utm URLs declare the clean canonical; internal links never carry tracking parameters. *Sources:* Uz2bGhdnJN0; Google docs: canonical URL methods.

**B13. Weekly GSC health checks (corrected).** Crawl stats (host status: robots.txt fetch, DNS, server connectivity; by response), Page indexing (errors with Source "Website" first), Manual actions, Security issues, CWV. Corrections: Page indexing lists only 404s seen in the past month and its examples cap at 1,000; validate fixes and allow up to about two weeks. *Sources:* B9x3IkU8eaw, SEQBi9LtZjQ, u3Q-_A5lT7c, BFiLXdwhi3o; Google docs: Page indexing report.

**B14. Brand search sanity check (kept).** Signed-out brand search should show the site first; if not, check indexing, manual actions, site name. *Sources:* vdFm0J-tizI.

## C. Redirects, canonicals, URLs and moves

**C1. Permanent redirects to the closest equivalent (corrected).** 301/308 server-side (strong canonical signal); instant meta refresh also counts as permanent; JavaScript redirects only as last resort (rendering may fail). 302/303/307 keep the source indexed (weak signal). 301s don't lose PageRank. Never mass-redirect unrelated URLs to the home page (soft 404); merged content may redirect to the merged page. Never in robots.txt. *Sources:* jMvnEGgSVXQ, eXQo1i0z190, qYE0AyBoCuY, t_838Dk966Y, 79NQlL6c8w8, wKSyYLPODx4, G_9-AkZch4k; Google docs: redirects, HTTP status codes, site move.

**C2. Consolidate duplicates: redirect first, canonical second (corrected).** Signals stack: redirect (strong), rel=canonical (strong), sitemap inclusion (weak); don't send conflicting signals; link internally to the canonical. Hop numbers per Google: Googlebot follows up to 10 hops; redirect straight to the final URL, otherwise keep chains to 3 or fewer and under 5. Canonical is a hint. *Sources:* _bewU9AvKwU, OJJXxc-9pBs, RFlpwKQ0bEs, chhuYT6jVPQ, xsVTqzratPs, uG1TG6z8Mz4; Google docs: canonical methods, site move; Google video "How to avoid duplicate content".

**C3. Reclaim backlinked 404s (kept).** Restore or 301 the closest live page, including other sites' typo'd URLs. *Sources:* x5hH_lt8Guw, IIU3GJi3kW4, jMvnEGgSVXQ, eXQo1i0z190.

**C4. Fix the 404s that matter (corrected).** Google: fix only 404s you link to yourself or list in a sitemap; 404/410 for removed pages without replacement is correct; Google keeps retrying known URLs at falling frequency. Then fix the internal links behind them. *Sources:* cFI_jRVOQZk, _oU8lclN114, tWNvAGwiVqo; Google docs: Page indexing report.

**C5. One canonical host and protocol (kept, expanded).** http/https x www/non-www for home and a deep URL all 301 in one hop; certificate matches every host variant; consider HSTS once stable; never HTTPS-to-HTTP redirects (makes Google prefer HTTP). *Sources:* oJPGa0J6p5Q, WTi8b01YJXE, vdFm0J-tizI, jN_xx9jGDVc, AB0VMbvEz7g; Google docs: canonical methods (HTTPS preference).

**C6. Trace duplicate variants to the link that made them (kept).** Slash, case, `index.html`, http, parameter variants returning 200: fix the internal link and canonical. URLs are case-sensitive to Google; normalise case server-side. *Sources:* G_9-AkZch4k, du-NB9FqVis, tDanA-9wi6Q; Google docs: URL structure.

**C7. URL structure (kept, expanded in N2).** Short readable hyphenated slugs; don't change ranking URLs to add keywords (Illyes 2026: URL keywords are "an incredibly small signal"); 301 if a change is unavoidable. *Sources:* jN_xx9jGDVc, ZWiNz-7gZ24, aUR1e8vO55A, tDanA-9wi6Q; Google video "What can you actually put in a URL?".

**C8. Redesign/migration crawl diff (kept).** Crawl before, recrawl after, diff status, redirects, noindex, canonicals, titles, internal links, structured data, head contents. *Sources:* qYE0AyBoCuY.

**C9. Plan domain/URL moves (kept).** Full old-to-new map, one hop, closest match; compare crawls and traffic. *Sources:* rjvIph3Sx4c, srAAwZiMsrQ.

**C10. Google's site-move procedure (new).** One change at a time (domain, then CMS, then design); small/medium sites move all URLs at once; verify every old and new variant in GSC; check a bought domain for manual actions and leftover removals; move images, PDFs and video URLs too; self-canonicals and hreflang on new URLs; update internal links; Change of Address for every old domain/subdomain variant (not needed for http>https or www switches); keep redirects at least 1 year (users: indefinitely); submit old and new sitemaps and watch old counts fall; expect weeks of fluctuation; expect extra crawl load. *Sources:* Google docs: site move (2026-08-20; domain-variant note added 17 Jun 2026).

**C11. Alternate names after moves (new).** Google may keep showing old URLs occasionally after a move; normal, fades on its own. *Sources:* Google docs: redirects.

## D. HTTPS, security and integrity

**D1. HTTPS everywhere (corrected).** Trusted certificate (free DV is fine), no mixed content, no internal http links, one-hop http>https. Correction: not a direct ranking lever per Google's 2026 page-experience doc; it matters because users and browsers expect it and because Google prefers HTTPS URLs as canonicals unless the cert is invalid, the page loads insecure dependencies, or it redirects/canonicalises to HTTP. *Sources:* AB0VMbvEz7g, Fx0ks8KDj2s, tDanA-9wi6Q; Google docs: page experience, canonical methods.

**D2. Hidden links and sitewide footer links (kept).** Remove CSS-hidden links; accordions, tabs, sliders and screen-reader text are allowed. *Sources:* WTi8b01YJXE; Google docs: spam policies (hidden text and link abuse).

**D3. Hack and template-error sweep (kept).** `site:` for spam pages, wrong-brand titles, "lorem ipsum", default CMS pages; plus GSC Security issues; hacks often cloak or redirect only visitors from Google (test with a Google-referrer click and a mobile UA). *Sources:* oJPGa0J6p5Q; Google docs: spam policies (hacked content).

**D4. Detect copied content (kept).** Quoted-sentence searches, Copyscape, syndication credit. *Sources:* yWLD9139Ipc, vdFm0J-tizI.

## E. Structure

**E1. Shallow logical hierarchy; no orphans (corrected).** Google's rule: every page you care about has a link from at least one other page, reachable from the home page through navigation. "Within ~3 clicks" is a practitioner heuristic, not a Google rule. Detail: N1-N7, `architecture.md`. *Sources:* _eAdV6FuHrs, OFk8HvCr_pY, YHqtNdbAkfY, RFlpwKQ0bEs, ZkCuOP6-iJQ, 3tbDkc3k48E, CF3Uk2jc_ig, R-XxAk8-OXY, xsVTqzratPs; Google docs: link best practices, Page indexing report.

## F. Mobile and performance

**F1. Mobile-first parity (corrected).** Google indexes the smartphone render. A mobile version is "very strongly recommended", not required; responsive design is Google's recommendation. Parity: same primary content, headings, links, structured data, title/description, robots meta, alt text, image URLs; no primary content that loads only on swipe/click/typing; resources not blocked. *Sources:* R-XxAk8-OXY, tBjn5TlCZ4c, 9JOSAqmbrtc, taU9P98zfjk, pQSVsHvpTTA, jN_xx9jGDVc, y-abxi0Pclc; Google docs: mobile-first indexing.

**F2. Measure CWV correctly (kept, expanded).** Field data (CrUX, 28 days, 75th percentile, mobile and desktop separately) decides; lab data (Lighthouse/DevTools) debugs. Bands: LCP <=2.5 s good, <=4 s needs improvement, >4 s poor; INP <=200 / <=500 / >500 ms; CLS <=0.1 / <=0.25 / >0.25. GSC groups similar URLs; group status = worst metric; groups need data for both LCP and CLS. *Sources:* LCZzLmIp0H0, Fx0ks8KDj2s; Google docs: CWV, GSC CWV report.

**F3. Fix LCP (kept, expanded).** Identify the element; `fetchpriority="high"`/preload on the hero, never lazy-load it; compress/resize; trim render-blocking CSS/JS (`async`/`defer`); fix TTFB (page caching, CDN). Preload only truly critical resources; too many preloads slow the page. *Sources:* LCZzLmIp0H0, BrY6a-lsLp8, du-NB9FqVis; Google video "How to improve LCP".

**F4. Fix CLS (kept).** width/height or aspect-ratio on media; reserve space for embeds, ads, banners, late content; fonts: preload essential, `font-display: optional` for nice-to-have, metric-matched fallbacks; shifts within 500 ms of input don't count; worst session window is reported. *Sources:* LCZzLmIp0H0; Google video "How to improve CLS".

**F5. Fix INP (kept).** Break up long tasks (< 50 ms), cut/defer third-party JS, move work to workers; TBT is the lab proxy. FID retired March 2024. *Sources:* LCZzLmIp0H0; Google video "Page performance after load".

**F6. Page speed workflow (kept).** Benchmark traffic-earning inner templates; images first, then page weight, third-party scripts, caching/CDN, render-blocking code; retest after each change. *Sources:* B9x3IkU8eaw, aZCIbskIFkk, EceSgY9bDnc, SEQBi9LtZjQ, zpV0_jdo0og, LCZzLmIp0H0, RFlpwKQ0bEs, Fx0ks8KDj2s, BrY6a-lsLp8, cFI_jRVOQZk, 73lj6m6Xulc, xsVTqzratPs, taU9P98zfjk, R-XxAk8-OXY, ZWiNz-7gZ24, du-NB9FqVis, mz0NGqjkx7Y, jN_xx9jGDVc, vdFm0J-tizI; Google videos "3 ways to improve page speed", "How to make your website faster".

**F7. Speed is a tie-breaker and a conversion lever (kept).** Google: CWV are used by ranking systems but good scores don't guarantee top rankings; chasing a perfect score "just for SEO" may not be the best use of time. *Sources:* zpV0_jdo0og, LCZzLmIp0H0, RFlpwKQ0bEs, Fx0ks8KDj2s; Google docs: page experience.

**F8. WordPress plugin stack (kept, partly dated).** SEO plugin, image optimiser, cache/CDN; no lazy-load plugin needed. *Sources:* cFI_jRVOQZk, xsVTqzratPs, ZWiNz-7gZ24.

**F9. LCP subparts (new).** LCP = TTFB + resource load delay + load duration + render delay (in CrUX since early 2025); fix the slowest phase (late discovery > preload/fetchpriority; render delay > render-blocking code or client rendering). *Sources:* claude-seo (cwv-thresholds, lcp_subparts).

**F10. bfcache and Speculation Rules (new, optional).** Avoid `Cache-Control: no-store` on HTML and `unload` listeners (bfcache blockers); `<script type="speculationrules">` can prerender likely next pages; `rel=prerender` is deprecated. User-speed gain only. *Sources:* claude-seo (preload_check).

**F11. Real-user measurement (new).** Send LCP/INP/CLS from real visits (web-vitals library) to analytics for daily feedback instead of waiting 28 days; run Lighthouse several times and use the median. *Sources:* Google videos "How to improve LCP", "Product page performance problems".

**F12. Lab-tool caveats (new).** Lighthouse 13 (Oct 2025) uses insight audits; mobile lab throttling changed 5 Dec 2024 (don't compare TBT across it); CrUX Dashboard closed Nov 2025 (use CrUX Vis/API); CrUX 404 = not enough traffic; CrUX History API gives 25 weekly points for trends; SPA soft navigations aren't measured in field CWV yet; Unlighthouse runs Lighthouse across a whole site for free. *Sources:* claude-seo (pagespeed-crux-api, unlighthouse_run), unverified against Google docs.

**F13. Resource hints are for users (new).** preconnect/dns-prefetch/preload help real users; Googlebot fetches and caches resources in batches and doesn't need them. *Sources:* Google video "How Browsers Really Parse HTML" (2026).

## G. Rendering and HTML

**G1. Main content and links in server HTML (corrected).** Google renders JavaScript with evergreen Chromium (since March 2026 Google no longer calls JS "harder for Search"), but rendering is queued and not guaranteed, and other bots may not render (Ahrefs: ChatGPT's crawler doesn't). Rule: title, description, canonical, robots meta, main content, links and structured data in the initial HTML; SSR, static or pre-rendering preferred. *Sources:* RyJYGpVyl0o, uza9GX0E2mw, VR9CUVXy_Eo, G_9-AkZch4k; Google docs: JavaScript SEO basics.

**G2. Semantic HTML (kept).** Real headings, lists, tables, `<a href>`. Google: helps understanding, not a ranking factor; section/article/div treated about the same; multiple H1s fine. *Sources:* RyJYGpVyl0o, uza9GX0E2mw, gReszNnykpg; Google videos "Does semantic HTML help", "How Browsers Really Parse HTML".

**G3. Titles, descriptions, H1s at scale (kept).** Missing and duplicate first, then length (pixel-based, soft); `og:title` is also a title-link source. *Sources:* vdFm0J-tizI, G_9-AkZch4k; Google docs changelog (Aug 2024).

**G4. Canonical: same in raw and rendered, or JS only (new).** Never let JS change the HTML canonical; if you can't set it in HTML, omit it there and set it once with JS. *Sources:* Google docs: JS SEO basics, canonical methods (Dec 2025).

**G5. noindex in raw HTML wins (new).** Google may skip rendering when it sees noindex, so JS that removes it may never run; serve the right robots meta in the initial response. *Sources:* Google docs: JS SEO basics (15 Dec 2025).

**G6. Non-200 pages may not be rendered (new).** JS-injected content on 404/5xx pages is invisible. SPA soft-404 fix: JS redirect to a URL that returns 404, or add `noindex` via JS on error views. *Sources:* Google docs: JS SEO basics (18 Dec 2025).

**G7. No content behind interaction (new).** Google doesn't click, swipe or type; lazy-load with IntersectionObserver/native loading; infinite scroll must also exist as paginated URLs. *Sources:* Google docs: mobile-first indexing, lazy-loading (Sep 2024).

**G8. No dependence on service workers or cookies (new).** Googlebot doesn't register service workers, treats every visit as first-time and keeps no cookies; content for a URL must depend on the URL (path/parameters), not stored state. *Sources:* Google videos "Service worker sorcery", "How Alamy's website migrated to React".

**G9. Crawlable links and routing (new).** `<a href>` with a resolvable URL; History API, not `#/` fragments; root-relative links avoid infinite relative paths. *Sources:* Google docs: link best practices, JS SEO basics, URL structure.

**G10. Parity checks instead of dynamic rendering (new).** Dynamic rendering is a workaround Google doesn't recommend; if any bot-specific rendering exists, fetch once as a browser and once as Googlebot and compare (big differences = cloaking risk). *Sources:* Google video "How Alamy's website migrated" (currency note); claude-seo (dynamic-rendering detection).

**G11. Fingerprinted asset URLs (new).** Google's renderer caches aggressively and may ignore cache headers; use content-hashed filenames (`main.2bb8.js`) so updates are seen. *Sources:* Google docs: JS SEO basics.

**G12. Web components (new).** Google flattens shadow and light DOM; content must appear in the rendered HTML (check URL Inspection). *Sources:* Google docs: JS SEO basics.

## H. Structured data (pointer)

**H1-H3 (corrected, moved).** Eligibility, deprecations (FAQ rich results gone for all sites from 7 May 2026, docs removed 15 Jun 2026; HowTo gone Sept 2023; sitelinks search box gone Nov 2024), validation and templates now live in **master-seo-structured-data**. Technical rules kept here: markup must describe visible, true content; put time-sensitive JSON-LD (Product, Article) in server HTML; never report "no schema" from an unrendered fetch (check rendered DOM or Rich Results Test); keep structured data identical on mobile and desktop. *Sources:* RyJYGpVyl0o, uza9GX0E2mw, lgUrHqaPrhU, vdFm0J-tizI, tDanA-9wi6Q, pQSVsHvpTTA, 59hsPSrYvmk; Google docs changelog; marketing-skills (schema detection limitation).

## I. Audits and tooling

**I1. Scheduled crawls (kept).** Weekly/monthly crawl; new/persisting/fixed lists. *Sources:* aZCIbskIFkk, u3Q-_A5lT7c, BFiLXdwhi3o, EJj4CpzawPI, RFlpwKQ0bEs, x5hH_lt8Guw, BAnEGLpxkYU, ipTk-qGrNlc, xsVTqzratPs, _oU8lclN114, oJPGa0J6p5Q, taU9P98zfjk.

**I2. Crawl setup (kept).** Scope, 200 start URL, seeds in scope, JS rendering for JS sites, external link checks; polite defaults (claude-seo: 500 pages, 3 redirect hops followed, 30 s timeout, 5 concurrent, 1 s delay). *Sources:* G_9-AkZch4k, vdFm0J-tizI, du-NB9FqVis, tDanA-9wi6Q; claude-seo.

**I3. Prioritise (kept).** Indexing blockers > errors > warnings > notices; 404s by linking domains; traffic-earning pages first. Finding format: Issue / Impact / Evidence / Fix / Priority (marketing-skills); SLA: Critical now, High 1 week, Medium 1 month, Low backlog (claude-seo). *Sources:* G_9-AkZch4k, vdFm0J-tizI, du-NB9FqVis, RFlpwKQ0bEs, x5hH_lt8Guw, ipTk-qGrNlc.

**I4. Broken outbound links (kept).** *Sources:* k_0jmRvK4gs, RFlpwKQ0bEs.

**I5. Custom text-search crawl (kept).** Find pages containing/lacking a phrase; free alternative: fetch + regex script. *Sources:* 5-gNWLhOAhQ, 9-o5te5lt0w.

**I6. Search operators for quick checks (corrected).** `site:`, `inurl:`, `filetype:`, `-inurl:https` for discovery only; counts incomplete; `cache:` removed (Sept 2024) and the cache link gone (Feb 2024). *Sources:* AB0VMbvEz7g, 3tbDkc3k48E, KGm17ERgqTw, oJPGa0J6p5Q, yWLD9139Ipc; Google docs changelog; Google video "How does Google see my content?".

**I7. Browser spot checks (kept).** DevTools Network (status, headers, redirects), Elements (head contents after parsing), Lighthouse. *Sources:* BAnEGLpxkYU, 9JOSAqmbrtc.

**I8. Test auditors with planted traps (kept).** *Sources:* xDxNZPBTaVg.

**I9. Quick full-site audit (kept, modernised).** *Sources:* vdFm0J-tizI.

## J. AI crawlers

**J1. AI crawler access, decided per purpose (corrected).** Read robots.txt and CDN/WAF bot settings (Ahrefs: Cloudflare's AI-bot blocking on by default; ~5.9% of sites block ChatGPT by accident). Google: AI Overviews/AI Mode use Googlebot; `Google-Extended` only governs Gemini/other-product training and grounding, not Search. Search discovery: OAI-SearchBot, Claude-SearchBot, PerplexityBot. Training: GPTBot, ClaudeBot. User-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User, Google-NotebookLM, Google-Agent and other Google user-triggered fetchers) may ignore robots.txt; only server-side access control stops them. Re-verify names on each vendor's page before editing; the block/allow choice is the owner's. *Sources:* _f8cZib2Sc8, EJj4CpzawPI, iC95JElqP8A, RyJYGpVyl0o, uza9GX0E2mw; Google docs: AI features, crawler overview; claude-seo; marketing-skills.

## K. Crawler facts (new)

**K1. Byte limits.** Googlebot (Search) processes the first 2 MB of an HTML/text file and 64 MB of a PDF, uncompressed; Google's crawler infrastructure default is 15 MB; each referenced resource is fetched separately with its own limit. Keep main content, links, canonical and JSON-LD early; no base64 images or huge inline CSS/JS in HTML. Older videos (2022-2023) quote 15 MB for Googlebot; that is now the infrastructure default, superseded for Search HTML by the 2 MB figure (Mueller, 2026, agrees); giant inline menus are the usual way pages exceed it. *Sources:* Google docs: crawler overview (2026-06-12) and Googlebot doc (updated 3 Feb 2026, per changelog); Google videos "Google crawlers behind the scenes", "Are websites getting fat?"; claude-seo.

**K2. Head-closing rule.** A non-metadata element in `<head>` (text, `<p>`, `<div>`, `<img>`, `<iframe>`, or a script that injects one) makes parsers close the head early; every later `<link rel=canonical>`, hreflang and meta lands in `<body>`. Google accepts rel=canonical only in the head and ignores hreflang in the body. Exception: robots meta in the body is still honoured (so a stray body noindex still bites). Place canonical, robots, hreflang near the top of head, before third-party scripts; check the parsed DOM. Validator perfection is otherwise not a ranking factor. *Sources:* Google docs: canonical methods, robots meta tag (note added 24 Mar 2026); Google videos "How Google Search indexes pages" (2024), "How Browsers Really Parse HTML" (2026).

**K3. Protocols and compression.** HTTP/1.1 default, HTTP/2 when efficient (no ranking boost; opt out with 421); gzip, deflate, br supported. *Sources:* Google docs: crawler overview.

**K4. HTTP caching.** Google's crawlers support ETag/If-None-Match (preferred) and Last-Modified/If-Modified-Since; serve 304 for unchanged pages; other cache directives unsupported. *Sources:* Google docs: crawler overview, crawl budget.

**K5. Status codes as Google reads them.** 2xx: content may be indexed (empty/error-like 200 = soft 404). 3xx: up to 10 hops; 301/308 strong, 302/307 weak. 4xx (except 429): not indexed, indexed URLs dropped, no effect on crawl rate. 429/5xx: crawl slows; persistent errors drop URLs. Network/DNS errors act like 5xx and drop unreachable URLs "within days". Use 401 for login pages, 404/410 for removed. *Sources:* Google docs: HTTP status codes, DNS/network errors, JS SEO basics.

**K6. Crawl budget only for big sites.** Google's rough lines: 1M+ pages changing weekly, 10k+ changing daily, or a large share "Discovered - currently not indexed". Otherwise keep sitemaps current and read Page indexing. Levers: consolidate duplicates, robots.txt for infinite spaces, 404/410 removed pages, no soft 404s, short redirect chains, fast responses, 304s. Don't use noindex or temporary robots.txt blocks to "save budget". Crawl budget is per hostname. *Sources:* Google docs: crawl budget (2026-07-22).

**K7. Slowing Googlebot in an emergency.** Return 503 (or 429) briefly; Google slows on 5xx/429 and rising response times; never 401/403 for rate control. A 5xx on robots.txt stops crawling for 12 hours, then uses the cached copy up to 30 days. The GSC crawl-rate limiter was removed on 8 Jan 2024 (Google video: Google Search News Dec 2023; Mueller, 2023); Google's site-move page still mentions the old setting. Detail: T11. *Sources:* Google docs: HTTP status codes, robots.txt spec; Google video "Google crawlers behind the scenes".

**K8. Verify Googlebot.** User agent + Google's published IP ranges + reverse DNS; many "Googlebot" hits are fakes; crawlers and user-triggered fetchers use different IP lists; IP files moved to developers.google.com/crawling (claude-seo: `googlebot.json` renamed `common-crawlers.json`). Emerging: Web Bot Auth (RFC 9421 signed requests, `Signature-Agent` header) lets bots prove identity to WAFs; reverse DNS stays the fallback (claude-seo). *Sources:* Google docs: crawler overview; Google video "3 Tips for Crawling Errors".

**K9. Don't geo-block Google.** Google crawls mainly from US IPs; WAF geo rules cause 403s/timeouts. Geo-personalised pages need a sensible default for unknown locations, shown to everyone (not cloaking). *Sources:* Google docs: crawler overview; Google videos "Google crawlers behind the scenes", "Figuring out finicky 404s".

**K10. Crawler classes.** Common crawlers always obey robots.txt; special-case crawlers (AdsBot) ignore `User-agent: *` and must be named; user-triggered fetchers may ignore robots.txt. Robots meta `noindex` targets search crawlers; AdsBot needs its own meta. *Sources:* Google docs: crawler overview, robots.txt create, robots meta tag.

**K11. robots.txt specifics.** UTF-8, max 500 KiB; fields: user-agent, allow, disallow, sitemap only (crawl-delay, noindex, host ignored); paths case-sensitive; `*` and `$` wildcards; most specific (longest) rule wins, ties go to the least restrictive; one group per crawler (most specific UA), same-UA groups merged; status: 2xx parsed, 3xx followed 5+ hops, 4xx = no restrictions, 5xx = see K7; cached up to 24 h; test in GSC robots.txt report or Google's open-source parser. *Sources:* Google docs: robots.txt spec (2026-10-23), create; Google video "Analysing robots.txt at scale".

**K12. robots.txt change monitoring.** Store and diff robots.txt on every run; alert on new `Disallow: /` for `*`/Googlebot; symptom of a site-wide block: "No information is available for this page" snippets and Crawl stats falling to zero. *Sources:* Google video "Resolving rogue robots directives".

## L. Sitemaps (new; detail in `sitemaps.md`)

**L1. Need test.** Needed for large sites, new sites with few links, rich media/news; optional for well-linked sites of about 500 pages or fewer. *Sources:* Google docs: sitemaps overview.

**L2. Limits and format.** 50,000 URLs or 50 MB uncompressed per file; sitemap index above that; UTF-8; entity-escaped; absolute URLs; root location covers the whole host; XML, RSS/Atom (recent URLs only) or text. *Sources:* Google docs: build sitemap.

**L3. lastmod honesty.** Google uses `<lastmod>` only if consistently, verifiably accurate: last significant change (main content, structured data, links), not copyright/footer edits; `priority` and `changefreq` are ignored. Flag identical lastmod everywhere. *Sources:* Google docs: build sitemap; claude-seo.

**L4. Submission routes.** GSC Sitemaps report or API, any number of `Sitemap:` lines in robots.txt (cross-host allowed), WebSub for feeds; Bing Webmaster Tools; IndexNow for Bing, Yandex, Naver, Seznam, Yep (Google doesn't use IndexNow). *Sources:* Google docs: build sitemap, robots.txt spec; claude-seo.

**L5. Per-type sitemaps for diagnosis.** Separate sitemaps per page type/template so Page indexing (filter by sitemap) shows indexation per template; submit a small "key pages" sitemap to speed fix validation. *Sources:* Google docs: Page indexing report; marketing-skills.

**L6. Image, video, news extensions.** Image `<image:loc>` may point to CDN hosts; video entries need thumbnail, title, description and content or player URL; news sitemaps hold recent articles only. Details and deprecations in `sitemaps.md`. *Sources:* Google docs: images, video; claude-seo.

**L7. Sitemap vs canonical consistency.** List only the canonical URL; don't name one canonical in the sitemap and another in rel=canonical; for m-dot sites list one version or annotate both. *Sources:* Google docs: canonical methods, build sitemap.

**L8. Discovery audit.** Read every `Sitemap:` line, report declared-but-failing sitemaps, compare crawled indexable pages vs sitemap entries both ways. *Sources:* claude-seo (sitemap_discovery).

## M. Images, technical side (new; detail in `images.md`)

**M1. Use `<img src>`.** Google indexes images from `img src` (also inside `<picture>`), not CSS backgrounds; always give `srcset`/`picture` an `img src` fallback (Google uses it). *Sources:* Google docs: image best practices; Google video "4 tips for faster images".

**M2. Formats.** Indexable: BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; extension should match type; AVIF/WebP for photos, SVG for icons. *Sources:* Google docs: image best practices (AVIF added Aug 2024).

**M3. Weight and size.** Resize to display size, compress, serve responsive sizes; claude-seo budgets (heuristic): content images < 100 KB (warn 200, critical 500), hero < 200 KB (warn 300, critical 700), thumbnails < 50 KB; Google's own docs site lints images over 1 MB. *Sources:* claude-seo; Google video "Are websites getting fat?".

**M4. Loading order.** LCP image: `fetchpriority="high"`, never lazy; above-fold images eager; below-fold `loading="lazy"` (+ `decoding="async"`); width/height on every image; recognise JS lazy-loaders (`data-src`) before flagging. *Sources:* Google videos "How to optimize images for your ecommerce website", "How to improve LCP"; claude-seo.

**M5. Stable, consistent URLs.** One URL per image across pages and devices; no per-load changing URLs; verify CDN host in GSC. *Sources:* Google docs: image best practices, mobile-first indexing.

**M6. Preferred preview image.** `primaryImageOfPage`/main-entity `image` in schema.org or `og:image`; relevant, high-resolution, not a logo, not text-heavy, no extreme aspect ratio. *Sources:* Google docs: image best practices (2 Mar 2026).

**M7. Alt text, filenames, context.** Descriptive alt (also anchor text for image links), short descriptive hyphenated filenames, images near relevant text; inline SVG via `<title>`; no keyword stuffing. Content wording belongs to master-seo-content. *Sources:* Google docs: image best practices, link best practices.

**M8. Data URIs bloat HTML.** Inline base64 images count toward the HTML byte limit (K1). *Sources:* Google docs: image best practices; Google video "Are websites getting fat?".

**M9. Provenance metadata.** IPTC creator/credit/copyright can be shown; AI-made images: IPTC DigitalSourceType (e.g. `trainedAlgorithmicMedia`, `compositeWithTrainedAlgorithmicMedia`); C2PA metadata can appear in Search; WebP carries XMP not IPTC. Never present AI images as real work. *Sources:* Google docs changelog (Jul and Nov 2024); claude-seo.

**M10. Image controls.** `noimageindex`, `X-Robots-Tag: noindex` on image files, robots.txt for media files; inline-linking opt-out by Google referrer (not cloaking). *Sources:* Google docs: robots meta tag, robots.txt intro, image best practices.

**M11. Favicon.** `<link rel="icon">` on the home page; one per hostname; square, at least 8x8 (recommend > 48x48); formats listed by Google (28 Aug 2026): BMP, GIF, ICO, PNG, JPEG, PPM, TIFF (SVG not listed, and Mueller (2026) confirmed Search and Discover don't support SVG favicons, so ship ICO/PNG); stable URL; crawlable by Googlebot-Image. *Sources:* Google docs: favicons.

## N. Architecture / IA (new; detail in `architecture.md`)

**N1. Linked, not just listed.** Every important page linked from at least one indexable page with descriptive anchor text; hubs/categories that Google recrawls often link new pages; orphans fixed. *Sources:* Google docs: link best practices; Google videos "How Google Search crawls pages", "How to use internal linking for SEO".

**N2. URL policy.** Lowercase (uppercase 301s to lowercase), hyphens not underscores (Google reads underscore-joined words as one), one trailing-slash convention everywhere (links, canonicals, sitemaps, hreflang), few parameters with `=`/`&`, no session IDs, no fragments for content, percent-encode non-ASCII, readable words. *Sources:* Google docs: URL structure (2026-10-21); marketing-skills; claude-seo.

**N3. Crawlable navigation.** Nav and footer links are `<a href>` in server HTML on mobile too; mobile menus keep the same links. *Sources:* Google docs: link best practices, crawl budget changelog (Nov 2024 mobile links note).

**N4. Breadcrumbs mirror the path.** Visible trail matches the URL hierarchy; BreadcrumbList markup (rich result shows on desktop only since Jan 2025). *Sources:* Google docs changelog; marketing-skills.

**N5. Pagination and infinite scroll.** Paginated pages crawlable, linked with `<a href>`, self-canonical; infinite scroll backed by paginated URLs. *Sources:* Google docs: lazy-loading/infinite scroll; du-NB9FqVis.

**N6. Topical directories.** Group related pages in directories so humans and crawlers see sections; subdomain vs subfolder is an operational choice, not a Google ranking rule. *Sources:* Google docs: SEO starter guide; marketing-skills (conflict resolved).

**N7. Site-type skeletons.** Local: flat, 1-2 levels, one page per real service/location; SaaS: product/features/solutions/docs/blog; content: hubs > articles; store: home > category > subcategory > product. Full IA deliverables via marketing-skills:site-architecture. *Sources:* marketing-skills; Ahrefs/Backlinko videos (E1).

## O. Drift monitoring after deploys (new; detail in `drift-monitoring.md`)

**O1. Baseline per template.** Store status, title, description, canonical, robots meta + X-Robots-Tag, H1, hreflang, JSON-LD hash, OG tags, head-element order, HTML bytes, CWV; normalise URLs (lowercase host, drop default port and UTM, sort params). *Sources:* claude-seo (seo-drift).

**O2. Severity rules.** Critical: noindex added, canonical changed/removed, status 2xx > 4xx/5xx, title or H1 removed, all JSON-LD removed, robots.txt new disallow on key paths, canonical/hreflang pushed out of head. Warning: title/description changed, H1 > 50% different, JSON-LD changed, OG removed, CWV p75 > 20% worse, Lighthouse -10, HTML > 2 MB. Info: schema added, H2s changed, body changed. *Sources:* claude-seo; Google video (head rule); K1, K12.

**O3. Recheck windows.** Canonical re-evaluation can take up to about two weeks (Google clarified re-evaluation timing, Jul 2026; claude-seo); GSC fix validation up to about two weeks; site moves weeks. Don't re-change before the window ends. *Sources:* Google docs changelog, Page indexing report.

**O4. Update-aware analysis.** Check the Search Status Dashboard before blaming a deploy; wait for a rollout to finish (core updates ~2 weeks) before judging. *Sources:* Google docs: ranking updates dashboard, debugging traffic drops; Google video "Figuring out finicky 404s".

## P. Page experience and security (new)

**P1. Page-experience self-assessment.** Good CWV, HTTPS, mobile display, no excessive ads, no intrusive interstitials, main content clearly distinguishable; only CWV feed ranking directly; mostly page-level with some site-wide assessments. *Sources:* Google docs: page experience (2026-09-22).

**P2. Interstitials and ad density.** Flag full-page interstitials and dialogs that block content on load, ads pushing content below the fold on mobile (Better Ads Standard); cookie/legal notices, login walls on login-only content and paywalls are acceptable. *Sources:* Google docs: page experience, mobile-first indexing; Google video "First steps to a great Page Experience".

**P3. Back-button hijacking.** Spam policy since 13 Apr 2026, enforced from 15 Jun 2026 (manual actions or demotions); audit own and third-party/ad scripts for `history.pushState`/`replaceState` traps. *Sources:* Google docs: spam policies, blog 2026-04.

**P4. Security issues.** GSC Security issues report; malware/unwanted software downloads; hacked content (code, page, content injection; conditional redirects by referrer/UA/device). *Sources:* Google docs: spam policies, debugging traffic drops.

**P5. Security headers as hygiene.** HSTS (helps Google keep HTTPS canonical), CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy; trust/safety, not ranking. *Sources:* claude-seo; Google docs: canonical methods (HSTS).

**P6. Cloaking and sneaky-redirect boundaries.** Same content to Google and users; locale/device adaptation and paywalls following flexible sampling are fine; mobile-only redirects to other domains are spam. *Sources:* Google docs: spam policies; Google video "Figuring out finicky 404s".

**P7. Mobile usability heuristics.** Viewport meta, no horizontal scroll, readable base font (claude-seo: 16 px), tap targets (claude-seo 48x48 px with 8 px spacing; marketing-skills ~44 px CTAs). Heuristics, not Google thresholds (Mobile Usability report retired Dec 2023). *Sources:* claude-seo; marketing-skills.

## Q. AI features and agents, technical side (new)

**Q1. AI features eligibility and controls.** AI Overviews/AI Mode need an indexed, snippet-eligible page; no extra markup; site must be included in Search generative AI features (GSC setting); limit with `nosnippet`, `data-nosnippet`, `max-snippet`, `noindex`; `Google-Extended` doesn't affect Search. *Sources:* Google docs: AI features, AI optimization guide, robots meta tag.

**Q2. llms.txt and Markdown copies.** Not used by Google Search (neither helps nor hurts); parallel Markdown copies lose navigation and drift; acceptable for developer docs generated from one source. *Sources:* Google docs: AI optimization guide (15 Jun 2026 note); Google video "Should I use markdown for my site?".

**Q3. Agent-friendly pages (low priority).** Agents read screenshots, DOM and the accessibility tree: real buttons/links, labelled inputs, targets >= 24x24 px, no invisible overlays, stable layout, landmarks; WebMCP/UCP emerging, never a defect. Lighthouse "Agentic Browsing" figures are claude-seo-reported. *Sources:* Google docs: AI optimization guide; claude-seo; marketing-skills.

**Q4. Bing index matters beyond Bing.** Copilot uses Bing; vendors report ChatGPT search uses a Bing-based index and Claude uses Brave: keep Bing Webmaster Tools + IndexNow healthy; spot-check search.brave.com. Vendor claims, re-check. *Sources:* marketing-skills; claude-seo.

## R. Google tools and indexing workflow (new)

**R1. Read URL Inspection fully.** Indexed view: discovery (sitemap/referring page), last crawl, crawled as, crawl allowed, page fetch, indexing allowed (always "Yes" if robots-blocked), user-declared vs Google-selected canonical. View crawled page: rendered HTML (search it for a unique sentence), HTTP headers, page resources (blocked/failed), JS console. Live test: follows redirects silently, can't test canonical selection or sitemap membership, screenshot only in live test (cropped near phone height; judge from rendered HTML), results vary (re-run a one-off failure). For a redirected URL the indexed view reports the tested URL (e.g. "Page with redirect"); check the hop itself with `curl -sI`. The URL Inspection API gives index status and Google-selected canonical at scale (daily quota). *Sources:* Google docs: URL Inspection; Google video "Getting the most out of the URL inspection tool".

**R2. Page indexing reasons to actions.** Server error > host/firewall; Redirect error > chains/loops; Blocked by robots.txt > intended?; noindex > intended?; Soft 404 > real 404 or more content; 401/403 > Googlebot is getting auth/forbidden; Crawled/Discovered - not indexed > quality, internal links, server capacity; Duplicate without user-selected canonical / Google chose different > declare canonical, align links, or make pages distinct; Indexed though blocked > remove block + noindex if unwanted. *Sources:* Google docs: Page indexing report; Google videos "Help! Google Search isn't indexing my pages", "How to avoid duplicate content".

**R3. Validate fixes.** Fix all instances, Validate fix once, wait (up to ~2 weeks), restart only after it ends; issues close 90 days after the last instance. *Sources:* Google docs: Page indexing report.

**R4. Indexing API is not for normal pages.** Only JobPosting and BroadcastEvent-in-VideoObject pages; submissions face spam detection; quota page updated 16 Oct 2026. Use sitemaps and URL Inspection. *Sources:* Google docs changelog (Sep 2024, Oct 2026); claude-seo.

**R5. Removals tool is temporary.** Hides URLs; never for canonicalization (hides all versions); permanent removal = 404/410, noindex or auth. *Sources:* Google docs: canonical methods, Page indexing report.

**R6. Traffic-drop triage.** 16-month Performance view; position change size (small = leave it; large = whole-site quality review); technical (Crawl stats, Page indexing spikes), security, manual actions, seasonality (Trends), site moves; check Search Console data anomalies first. *Sources:* Google docs: debugging traffic drops.

**R7. Crawl stats.** Host status (robots.txt fetch, DNS, server connectivity), by response, by file type, by Googlebot type, average response time; spikes in 5xx or response time precede crawl drops. *Sources:* Google docs: technical requirements, Page indexing report; Google video "3 Tips for Crawling Errors".

## Z. Avoid / outdated

| Item | Why | Do instead | Sources |
|---|---|---|---|
| FID (< 100 ms) | Replaced by INP March 2024 | INP <= 200 ms | LCZzLmIp0H0 |
| Mobile-Friendly Test, Mobile Usability report | Retired Dec 2023 | Lighthouse, PSI, DevTools device mode | B9x3IkU8eaw, pQSVsHvpTTA |
| GSC robots.txt Tester | Replaced by robots.txt report (Nov 2023) | robots.txt report, Google's open-source parser | Google video notes |
| Page Experience report | Removed 2023 | CWV and HTTPS reports | Google video notes |
| Fetch as Google, public URL-submit pages | Removed (2018) | URL Inspection, sitemaps, IndexNow for Bing | H2a6H5vOKOk |
| Structured Data Testing Tool, Markup Helper | Retired | Rich Results Test + Schema Markup Validator | vdFm0J-tizI |
| `cache:` operator, cache link, `noarchive`, `nositelinkssearchbox` | Removed 2024; rules ignored | URL Inspection | Google docs changelog, robots meta tag |
| FAQ markup for rich results | FAQ rich results gone for all sites 7 May 2026 (docs removed 15 Jun 2026); HowTo gone Sept 2023 | master-seo-structured-data | lgUrHqaPrhU; Google docs changelog |
| HTTPS/mobile/interstitial fixes sold as ranking boosts | Only CWV feed ranking directly (2026-09-22) | Sell them as UX/trust; CWV as tie-breaker | Google docs: page experience |
| site: counts or cache as debugging tools | Not debugging tools | URL Inspection, Page indexing | Google videos |
| noindex (or temporary robots.txt blocks) to save crawl budget | Noindexed pages are still crawled; budget isn't reallocated | Consolidate, robots.txt for infinite spaces, 404/410 | Google docs: crawl budget |
| robots.txt to deindex; `noindex`/`crawl-delay` in robots.txt | Blocks crawling only; unsupported fields | Crawlable page + noindex, or auth, or 404/410 | Google docs: robots.txt |
| 401/403 to slow Googlebot | No effect on rate | Temporary 503/429 | Google docs: HTTP status codes |
| Internal nofollow for crawl control | Google: use robots.txt for own links | robots.txt, non-link facets, canonicals | tDanA-9wi6Q; Google docs |
| rel prev/next; noindexing paginated pages | Ignored; hides deeper items | Crawlable self-canonical pages | du-NB9FqVis |
| Redirects "in robots.txt"; mass 301s to home; 302 for permanent moves | Impossible / soft 404 / keeps old URL | 301/308 to closest equivalent | 79NQlL6c8w8, t_838Dk966Y, jMvnEGgSVXQ |
| Combining CSS/JS files; HTTP/2 server push | Little gain on HTTP/2/3; push removed from Chrome 2022 | Remove unused code, defer, preload/fetchpriority | BrY6a-lsLp8; Google video notes |
| Lazy-loading the hero/LCP image; lazy-load plugins | Delays LCP; native loading exists | Lazy-load below the fold only | BrY6a-lsLp8, cFI_jRVOQZk |
| Dynamic rendering as the fix for JS | Google calls it a workaround | SSR/static rendering/hydration | Google video notes |
| AMP Cache/signed exchanges upkeep | Google links to publisher AMP hosts since 1 Jul 2026; no ranking edge | Maintain canonical pages | Google docs changelog |
| Indexing API for ordinary pages | Only JobPosting/BroadcastEvent | Sitemaps, URL Inspection | Google docs changelog; claude-seo |
| llms.txt / Markdown copies for Google | Google Search ignores them | Crawlable HTML | Google docs: AI optimization guide |
| Self-serving review stars; markup for invisible facts | Ineligible; policy risk | master-seo-structured-data | cFI_jRVOQZk |
| Multiple H1s or invalid HTML flagged as errors; keyword density targets | Not ranking factors (except head-closing breakage) | Style notes; fix only breaking markup | vdFm0J-tizI; Google video notes; claude-seo conflict |
| Keyword-stuffed URLs or exact-match domains; changing ranking URLs for keywords | "Incredibly small signal" | Readable URLs; leave ranking URLs alone | aUR1e8vO55A; Google video notes |
| Speed as a major ranking lever; "Google punishes slow sites more" | Opinion; CWV are one signal among many | Basics, then content and links | zpV0_jdo0og, B9x3IkU8eaw |
| Geo-blocking non-local traffic | Google crawls from US IPs | Allow Googlebot; geo fallback content | Google video notes |
| "Duplicate content penalty" | Myth; duplicates only split signals and crawl | Canonicals, redirects, merges | Google video "How to avoid duplicate content" |
| Fabricated CWV/indexing thresholds ("LCP 2.0 s", "CWV 2.0", "VSI") | Not Google metrics | Google's published bands (F2) | claude-seo |
| Low "indexed vs not indexed" ratio as a quality problem | Google's own docs property has ~5% indexed; no target ratio | Check that every important URL is indexed under the right URL | Google video: Splitt and Mueller, 2026 |
| Deleting old pages to "free index quota"; a fixed per-site index limit | No per-site quota; selection follows value | Improve or consolidate low-value sections | Google videos: Illyes, 2023; Mueller, 2021 |
| Boilerplate (footers, disclaimers, manufacturer text) causing a duplicate penalty | Detected and ignored for ranking | Add unique content where pages are mostly boilerplate | Google video: Illyes, 2024 |
| "302s / JS redirects / meta refresh lose PageRank" | Redirect type only signals permanent vs temporary | Choose by meaning; server-side 301/308 for permanent moves | Google videos: Illyes, 2023 and 2025; Mueller, 2022 |
| Pushing for more crawling; crawl frequency as a quality signal | Google never raises crawling on request; crawling doesn't raise rankings | Fix quality and server speed | Google videos: Illyes, 2022 and 2024; Splitt, 2020 |
| GSC crawl-rate setting | Removed 8 Jan 2024 | Brief 503/429; "report a crawl issue" form to reduce | Google video: Google Search News Dec 2023 |
| Sitemap ping endpoint; URL Parameters tool | Ping retired 2023; parameters tool retired 2022 | GSC Sitemaps report, robots.txt `Sitemap:` line; robots.txt for parameters | Google videos: Mueller, 2022 and 2023 |
| "Two waves of indexing"; Chrome 41 polyfills | Retired model; renderer is evergreen | Crawl > render > index; ship modern JS | Google videos: Clifford, 2024; Splitt, 2019-2021 |
| Keywords in CSS classes, IDs or HTML comments; `rel=author`; meta-tag-generator tags | Ignored | Visible content and supported tags only | Google videos: Mueller and Splitt, 2025; Mueller, 2022 |
| `index, follow` robots meta on every page | Defaults already apply | Robots meta only to change defaults | Google video: Search Advocate, 2022 |
| Absolute URLs, short URLs, URL dates or extensions as ranking factors; restructuring URLs for them | No ranking effect (length only matters when picking among duplicates) | Keep stable URLs; change only inside a planned migration | Google videos: Mueller, 2018-2021; Google, 2021 |
| Google tech (Analytics, Ads, Angular) or a particular CMS/host as a ranking advantage; shared-hosting "bad neighbourhood" | Google sees only output, speed and availability | Judge platforms by output HTML and performance | Google videos: Mueller and Splitt, 2025; Mueller, 2021 and 2022 |
| Lighthouse score or small CWV gains (85 to 87) for rankings | Lighthouse score unused; pages bucketed roughly | Fix real field problems; use Lighthouse audits for diagnosis | Google videos: Splitt, 2020; Mueller, 2023 and 2025 |
| Universal Analytics; Wix "can't do SEO" (2019); bulk code-generated pages | Sunset / obsolete / scaled content abuse | GA4; A4 checklist; real pages only | vdFm0J-tizI, VR9CUVXy_Eo, QMk2iaJGpSA |
