# Techniques: international and multilingual SEO

Every technique with steps, best fit, currency and sources. Source keys: **G-docs** = Google documentation (see `google.md` for URLs and dates); **G-video** = Google Search Central video notes; **AB** = Ahrefs/Backlinko video (id given); **CS** = claude-seo `seo-hreflang` (MIT); **MS** = marketing-skills `seo-audit` international reference (MIT). "Practice" = not stated by Google; the conservative rule is used. Written in my own words.

## A. Decide whether and where to expand

### A1. Record "not applicable" for single-market sites
- One language, one country: no hreflang, no international structure; write "International: N/A" in the audit so tools' missing-hreflang notices are not treated as faults.
- Best for: local businesses, single-country stores. Currency: current. Sources: MS; G-video (low priority for single-city businesses).

### A2. Prove demand per market before building
- Search Console Performance by country; Google Trends by country using topics (which merge languages); Keyword Planner by location and language; sales/enquiry data; competitors' localised sections.
- Under-served languages are an opening: Google says it has no language bias and keeps something like per-language quotas so smaller languages aren't swamped by English, while some languages and verticals (e.g. Southeast Asian) lack enough good content (G-video: Gary Illyes, Cherry Prommawin, 2021).
- Prioritise with data: Search Console Performance per country (top queries and pages), exported and joined with spend per market; markets with impressions but low CTR or position are candidates for localisation (G-video: Daniel Waisberg, 2020, 2023).
- Best for: SaaS, e-commerce, publishers. Currency: current. Sources: AB (I2_Rlwr8KB0, localisation for markets with demand); G-video (Trends topics cover all languages; batches 13, 25, 28).

### A3. Classify the site: multilingual, multi-regional or both
- Multilingual = language split for one audience; multi-regional = country split, possibly same language. Regional same-language versions only when something real differs (price, currency, shipping, law, product range, spelling).
- Currency: current. Sources: G-docs (multi-regional doc).

### A4. Launch only locales you can maintain
- Owner names a maintainer and review budget per locale; each locale needs support, pricing and legal coverage. Stale or thin locales are worse than none.
- Every language version and alternate URL uses crawl budget; build only versions that are meaningfully different and useful, not every combination hreflang allows (G-video: Gary Illyes, 2020; Illyes and Mueller, 2021).
- Currency: current. Sources: G-video (3 Tips for International Websites, 2024; batches 13, 18); MS (thin locale pages can drag a site; practice).

## B. URL structure

### B1. ccTLD per country
- Strongest, clearest country signal; server location irrelevant; easy separation. Costs: domains (sometimes unavailable or residency-restricted), infrastructure, authority split per domain, one country per domain.
- The ranking boost from a ccTLD is small and has weakened; its value is mostly user trust and marketing in that country. A ccTLD (e.g. `.fr`, `.com.au`) stays visible worldwide but can't be pointed at another country (G-video: Gary Illyes, 2024; John Mueller, 2022).
- Best for: established brands with separate country operations. Currency: current. Sources: G-docs; G-video (batches 10, 11, 27); AB (local ccTLD helps rank in less competitive markets; claim in master-seo-local A9).

### B2. Subdomains on a gTLD
- Easy, separate hosting possible; users can't tell if `de.` is language or country. Google says subfolders vs subdomains makes no difference for search; subfolders are simply more readily treated as part of the main site (G-video: Gary Illyes, 2024). This replaces the earlier practice note "treat subdomains as more separate than folders" (see claims.md, conflicts).
- Currency: current. Sources: G-docs; G-video (batch-11).

### B3. Subfolders on a gTLD (default)
- Easy, one host, low maintenance, shared authority; harder to split later; one server location (rarely matters with CDNs).
- Best for: most SaaS, stores, publishers. Currency: current. Sources: G-docs; MS (recommends locale subfolders).

### B4. Parameters (`?lang=`): don't
- Not recommended by Google; hard to segment and unclear to users.
- Currency: current. Sources: G-docs; MS.

### B5. One URL with content switched by cookie, IP or browser language: don't
- Googlebot mostly crawls from the US without `Accept-Language`, so other versions may never be crawled or indexed.
- Currency: current. Sources: G-docs (multi-regional doc; crawlers overview 2026-06-12); MS.

### B6. Localised slugs, IDNs, UTF-8
- Translated slugs are fine; percent-encode non-ASCII in `href`; IDNs are stored as Punycode. Pick one case and one trailing-slash convention site-wide.
- robots.txt: write non-ASCII paths (umlauts, Arabic, Hindi, CJK, emoji) as percent-encoded UTF-8 matching what the server expects; other crawlers may misread raw characters; user-agent tokens are ASCII only (G-video: Gary Illyes, Cherry Prommawin, 2026).
- Currency: current. Sources: G-docs (multi-regional doc; URL structure 2026-10-21); G-video (What can you put in a URL, 2026).

### B7. Know which TLDs are generic
- Vanity ccTLDs (.io, .ai, .co, .me, .tv and others) and regional .eu/.asia count as gTLDs: they do not target a country; use folders + hreflang to target.
- Currency: current (.ai added 2023-05-30). Sources: G-docs.

### B8. Server location is a weak signal
- Host for speed and reliability, not for SEO; CDNs make server location unreliable as a signal.
- Currency: current. Sources: G-docs.

### B9. Folder naming
- `/fr/` for language-only, `/fr-ca/` or `/ca/fr/` for locale; the name doesn't tell Google the audience (hreflang does), but it helps users and reporting (filter by folder in Search Console).
- One consistent pattern lets hreflang be generated by rule; most hreflang errors come from mixed domains, localised folder names and legacy structures (G-video: Martin Splitt, Gary Illyes, 2024).
- Currency: current. Sources: G-docs (hreflang doc example note); practice.

### B10. Second domains with the same content gain nothing
- Same content on another TLD: Google picks one canonical and shows only that. Either make each domain genuinely different (audience, angle, content) or choose the canonical with 301s or cross-domain `rel="canonical"` (which works between ccTLDs). New gTLDs are treated like `.com`; there's no `.com` bonus.
- Currency: current. Sources: G-video (Google, 2025; John Mueller, 2022, batches 25, 27).

## C. hreflang rules

### C1. Self-reference
- Each version lists itself plus all others. Currency: current. Sources: G-docs; G-video; CS; MS.

### C2. Return links (reciprocity)
- A→B requires B→A or the pair is ignored. Keep the identical set on every member. Severity: Critical. Sources: G-docs; CS; MS.

### C3. Valid language codes (ISO 639-1)
- Two-letter codes only: `ja` not `jp`, `de` not `ger`/`deu`, `he` not `iw` (practice: use current codes, not withdrawn ones), `nb`/`nn` or `no` for Norwegian.
- Sources: G-docs; CS.

### C4. Optional region (ISO 3166-1 alpha-2), never alone
- `en-GB` not `en-UK`; `EU`, `UN`, `UK` have no effect; a region-only value is read as a language (`be` = Belarusian). `es-419` and other numeric (UN M.49) regions are not supported.
- Correction: claude-seo lists `LA` as invalid; it is the assigned code for Laos, so `es-LA` is valid syntax that targets Laos, which is almost always a mistake for "Latin America". Use `es` (generic) or specific countries (`es-MX`, `es-AR`).
- Sources: G-docs (hreflang doc 2026-09-21); CS; MS.

### C5. Case and format
- Case-insensitive; write language lowercase, region uppercase (`pt-BR`); hyphen, not underscore (`en_GB` is wrong; practice, from the documented format).
- Sources: G-docs.

### C6. Script subtags
- `zh-Hans`, `zh-Hant`, `zh-Hans-US` (ISO 15924); `zh-TW`/`zh-HK` imply Traditional, `zh-CN` Simplified. Use script codes for Serbian (`sr-Latn`/`sr-Cyrl`) where both exist.
- Sources: G-docs; CS.

### C7. One code, one URL within a set
- Never map the same code to two URLs; one URL may carry several codes (e.g. `en` and `x-default`, or `en-IE` and `en-GB` if they really share a page). Practice (conflicts are unpredictable).

### C8. x-default
- Fallback for unmatched languages; designed for selector pages; recommended, not mandatory. One per set (practice); it must be in every member's set like any other code.
- Correction: marketing-skills' "x-default on every variant" is stricter than Google; treat a missing x-default as Low.
- Nuance: x-default also works as a canonical-selection hint ("if unsure, show this one") and can point to any helpful page, e.g. a selector or the English page; it need not be the canonical (G-video: Allan Scott, Gary Illyes, 2024).
- Sources: G-docs; CS; MS.

### C9. Generic-language fallback next to regional codes
- `en-GB`, `en-AU`, `en-IE` + `en` for everyone else who reads English; can be one of the regional pages.
- Sources: G-docs.

### C10. Absolute HTTPS URLs
- Full URL with protocol; no `//host/path` or `/path`; HTTPS only after migration; exact match to the canonical (host, case, slash).
- Sources: G-docs; CS; MS.

### C11. Cross-domain sets
- Allowed (ccTLDs, subdomains). Each domain's pages must carry the full set (or each domain's sitemap); verify every property in Search Console.
- Sources: G-docs; CS (sitemap method convenient).

### C12. Only indexable, 200, canonical URLs in sets
- No redirects, 404s, noindexed or robots-blocked URLs. Severity: High. Sources: CS; practice consistent with G-docs (canonical in the same language).

### C13. Canonical per locale; no cross-language canonicals
- Each locale self-canonicalises. Same-language regional duplicates: keep self-canonicals and hreflang (Google: use both). marketing-skills' "canonical wins when they conflict" and claude-seo's "hreflang on a non-canonical page is ignored" are practitioner observations consistent with Google; Google's doc wording is "specify a canonical in the same language".
- Sources: G-docs (consolidate 2026-07-10; canonicalization 2026-08-20); CS; MS.

### C14. hreflang clusters help canonical selection
- Google prefers URLs that are part of reciprocal hreflang clusters when choosing canonicals; a regional page left out of the cluster can lose to its siblings. Fully translated pages stay separate clusters; boilerplate-only translations and price/currency-only regional pages get folded together, and hreflang lets Google still show the right local URL (G-video: Allan Scott, 2024; Allan, 2019; Gary Illyes, 2021).
- Sources: G-docs (consolidate doc); G-video (batches 9, 12, 18, 21, 23).

### C15. Partial sets and priorities
- If a full mesh is impractical, keep the pairs that matter: every new locale linked both ways with the original/dominant version. Pages that don't exist in a locale are left out (never point to that locale's home page).
- Sources: G-docs.

### C16. Tags in `<head>`, one attribute set per `<link>`
- No `media` + `hreflang` in one tag (clarified 2024-06-12). Keep hreflang, canonical and robots tags early in `<head>`, before scripts that could inject a body element; check the rendered DOM.
- Real case: an `<iframe>` inside a `<noscript>` in the head (a tag-manager snippet) closed the head early; hreflang was ignored and the wrong country site ranked; visible recovery about a week after the fix. hreflang-check.mjs flags non-head elements inside a head `<noscript>` (G-video: Bastian Grimm, Martin Splitt, 2022).
- Sources: G-docs; G-video (How Browsers Really Parse HTML, 2026).

### C17. Separate mobile URLs
- m-dot pages list m-dot alternates; desktop lists desktop. Keep hreflang parity between them.
- Sources: G-docs (mobile-first 2025-12-10); G-video (2026-03-30).

### C18. hreflang is a hint, not language detection
- Google detects language from visible text; hreflang maps variants. It does not raise rankings; it swaps in the right version where a page already ranks.
- Sources: G-docs; CS ("hreflang is a hint").

### C19. Update hreflang on every URL change
- Site moves, slug changes, removed locales: regenerate from the locale map; old URLs must leave every set.
- Sources: G-docs (site moves 2026-08-20).

### C20. noindex inside a cluster
- With hreflang clusters (or cross-language duplicates Google has detected), a noindex on one member can affect the others. Only noindex pages you want gone and remove them from every set.
- Currency: current. Sources: G-video (Gary Illyes, 2022, batch-10).

### C21. Prioritise where hreflang matters
- Most value: same-language regional variants and related languages. Unrelated languages/scripts (German vs Chinese): low priority unless Google shows the wrong version, which can happen for brand names, product names and loanwords (e.g. Japanese katakana).
- Currency: current. Sources: G-video (Gary Illyes, John Mueller, 2021, batch-18).

### C22. Don't remove working hreflang to test it
- A large company removed hreflang to measure its effect and its international rankings dropped. Test on a small section, or not at all.
- Currency: current. Sources: G-video (Search Central LIVE Q&A, 2021, batch-18).

## D. Implementation methods

### D1. HTML link tags
- Good for small sets and templates; grows page weight with many locales.
- Sources: G-docs; CS (under ~50 variants, practice).

### D2. HTTP Link header
- For PDFs and non-HTML; full set including the requested URL; identical on every version.
- Sources: G-docs.

### D3. XML sitemap with `xhtml:link`
- Namespace `xmlns:xhtml="http://www.w3.org/1999/xhtml"`; one `<url>` per version, each listing all versions incl. itself; sitemap covers only URLs below its folder; alternates don't count toward 50,000 URLs but do count toward 50 MB.
- Timing: HTML and header annotations are processed with the page; sitemap annotations go through a slower feeds pipeline. Use the sitemap when HTML weight matters (very large sets) and expect changes to show later (G-video: Gary Illyes, 2024).
- Sources: G-docs; CS; MS.

### D4. One method only
- Google: equivalent methods; using several gives no benefit. If two co-exist (e.g. a plugin adds tags and the sitemap also has them), they must agree exactly, or remove one. Severity of "both but consistent": Low (CS).
- Correction: marketing-skills "prefer sitemap for 10+ locales" is a maintenance preference, not a Google rule.

### D5. Keep sitemap files manageable
- Estimate per `<url>`: ~120 bytes + ~110 bytes per alternate (varies with URL length). 30 locales ≈ 3.4 KB per entry ≈ 15,000 entries per 50 MB; stay well under (practice: ~50-70% of the limit), split by locale or section, and use a sitemap index. marketing-skills' "2,000-5,000 URLs per file" is a rule of thumb for very large locale counts; calculate instead.
- Sources: G-docs (sitemap limits); MS; practice.

### D6. Generate from one locale map
- A table of page id × locale × URL × canonical × status × translation state drives tags, sitemaps and the switcher. Never hand-edit per page.
- Sources: CS (generation steps); practice.

### D7. CMS and framework checks
- Confirm the platform can output hreflang (or a sitemap extension), edit `<head>`, set `html lang` per locale and render tags server-side. Some frameworks omit the self-reference or emit relative URLs: test output, don't trust defaults (MS mentions a framework self-reference caveat).
- Sources: AB (CMS checklist, master-seo-technical); MS.

## E. Users, redirects and crawling

### E1. No automatic redirects by IP or browser language
- Google warns this hides versions from users and crawlers. Severity: Critical when no other path exists.
- Sources: G-docs; G-video; MS.

### E2. Suggestion banner instead
- Detect locale client-side, show a dismissible banner linking to the equivalent page; don't block content; remember dismissal.
- Sources: G-docs (links to other versions); practice.

### E3. Crawlable language/country switcher
- Plain `<a href>` to the equivalent page in each locale, on every page; label languages in their own language; avoid flags for languages (practice).
- Sources: G-docs; G-video.

### E4. Remember the user's choice, not their IP
- A cookie for an explicit choice is fine; never deny Googlebot or cookieless users access to any version.
- Sources: practice consistent with G-docs.

### E5. Default content for geo-personalised blocks
- Unknown or declined location → national/general content for everyone (users and Googlebot alike), never an empty page.
- Sources: G-video (Figuring out finicky 404s, 2022).

### E6. Know where Googlebot crawls from
- Mainly US IPs, no `Accept-Language`; may switch country if US is blocked. Check logs with reverse DNS if a locale behaves oddly.
- Sources: G-docs (crawlers overview 2026-06-12; multi-regional doc); G-video.

### E7. Root URL as selector or default
- If `example.com/` chooses between locales, make it a real page (selector or main version) and mark it `x-default`.
- Sources: G-docs.

### E8. Countries you can't serve, legal restrictions, CDN rules
- Don't geo-block or geo-redirect indexable pages; show the page with a "can't ship to you" note or a country banner. Content hidden from some countries for legal reasons (while US Googlebot sees it) is technically cloaking but very unlikely to be acted on. Check CDN/firewall geo rules that send US traffic or Googlebot to a holding page.
- Several regions inside one country: separate crawlable URLs, genuinely distinct (doorway risk), expert help for complex cases.
- Currency: current. Sources: G-video (John Mueller, 2022, batches 24, 28; Gary Illyes, 2022, batch-10; Bastian Grimm, 2022).

### E9. Query language comes mostly from settings
- Google infers the searcher's language mainly from browser and search settings (Accept-Language) unless the query is clearly in another language; it segments languages without spaces (Thai, Chinese) and expands accented letters (ü to u or ue). Keyword research should use the spellings real searchers type.
- Currency: current. Sources: G-video (Gary Illyes, 2021, batch-26; Google, 2023, batch-15).

## F. Translation and localisation quality

### F1. One language per page
- Content and navigation in the same language; no side-by-side text. Sources: G-docs.

### F2. Translate the main content and metadata
- Body, title, description, headings, alt text, buttons, schema text. Template-only translation = duplicates. Sources: G-docs; MS; CS.

### F3. Human review of machine translation
- MT as a draft only; fluent reviewer signs off each page; unreviewed MT at scale is scaled content abuse (spam policies name translating). Record reviewer and date.
- Sources: G-docs (spam policies 2026-08-28); G-video (2023, 2024); CS.

### F4. Handle weak auto-translated pages without robots.txt
- Improve or `noindex` them (robots.txt blocking advice removed 2025-06-11); a blocked URL can still be indexed without content.
- Sources: G-docs (changelog); CS.

### F5. Content parity audit
- Per set: every declared version exists; SEO elements localised; same sections, FAQs, images (localised alt); synced after source updates. claude-seo scoring (existence 30, SEO elements 30, structure 25, freshness 15; freshness bands 7/30/90 days; length-ratio bands per language) is a heuristic.
- Sources: CS.

### F6. Localise formats
- Currency and price display, decimal and thousands separators, dates, units, sizes, address and phone formats, time zones. USD prices on a euro page = High (CS).
- Cultural context: a topic basic for locals may only interest foreigners; engagement with formats differs by market (one test saw Japanese users engage more with image-heavy pages; anecdote, claims.md).
- Sources: CS; G-docs (local language and currency are signals); G-video (Kenichi Suzuki, 2022; Rio Ichikawa, 2024).

### F7. Local legal and trust pages
- Privacy notice for that jurisdiction, imprint/legal notice where required (e.g. German-speaking countries), local consumer terms; no other-country law cited as if it applied.
- Sources: CS (jurisdiction checks); practice. Ask the owner or a lawyer; don't draft legal text as fact.

### F8. Keyword research per market
- Research in the local language and country; translate intent, not words; check that the SERP intent matches.
- Sources: AB (keyword-research skill); practice.

### F9. Translated results and `notranslate`
- Google may show translated titles/snippets for results in another language; `notranslate` opts out. Usually leave it on for sites without that language.
- Sources: G-docs (robots meta 2026-03-24; translated-results languages expanded 2023-05-17 and 2024-07-10).

### F10. UGC with translated templates
- Forums whose posts stay in one language but templates are translated: annotate alternates or keep one template language to avoid repeated results.
- Sources: G-docs.

### F11. Write and design for translation
- Short one-idea sentences translate better (translations run longer); regional UI patterns differ (menu icons, dense Chinese/Japanese layouts), so make controls obvious for that audience; gendered languages have no required inclusive-writing separator and Google's handling of such forms is undocumented.
- Currency: current. Sources: G-video (Gary Illyes, Lizzi Sassman, 2022; Zineb Ait Bahajji, John Mueller, 2021).

## G. Local signals

### G1. ccTLD (strongest country signal). Sources: G-docs.
### G2. Real local address and phone with country code on the locale's contact page and schema. Sources: G-docs; never invent addresses (honesty rule).
### G3. Local currency and prices. Sources: G-docs.
### G4. Links from local sites (press, partners, associations in that country). Sources: G-docs; hand-off to `master-seo-links`.
### G5. Business Profile only for real locations in that country. Sources: G-docs (Business Profile signals); `master-seo-local`.
### G6. Structured data per locale: `inLanguage`, `priceCurrency` (ISO 4217), `addressCountry` (ISO 3166-1 alpha-2), telephone with country code. Sources: G-docs (structured data docs); CS (`inLanguage` missing = Medium).
### G7. Geo meta tags are ignored. Sources: G-docs.
### G8. Language demotion, country promotion. Pages in a language other than the searcher's are demoted; locally relevant pages (by ccTLD, locale signals) get a slight boost; targeting is per page, so a few other-language pages in a section are fine. Sources: G-video (Gary Illyes, 2024, batch-11; 2020, batch-22).
### G9. Per-region prices in structured data. Product markup can't hold different prices per region for one item; use shipping/tax fields or separate products. Sources: G-video (John Mueller, 2025, batch-23); `master-seo-ecommerce`.
### G10. Site names show in all languages (since 2023); keep the `WebSite` name consistent per locale. Sources: G-video (Google Search News, Oct 2023).

## H. Bing and other engines

### H1. `content-language` and `html lang`
- Set `<html lang>` and `<meta http-equiv="content-language">` (or the HTTP header) per locale; Bing has said it relies on these more than hreflang (MS; Bing-side statement, not verified against Bing's docs here). No downside for Google.
- Sources: MS.

### H2. Bing Webmaster Tools
- Verify, submit locale sitemaps, use IndexNow where supported. Sources: master-seo router; practice.

### H3. Other engines
- Yandex, Baidu, Naver have their own rules (Baidu historically favours mainland hosting and Simplified Chinese); check their docs before launching there. Sources: practice; not covered by Google docs.

### H4. Help in other languages
- Google's Search Central help community runs in many languages (17 in 2024); non-English owners can ask there. The Search Status Dashboard is English only. Sources: G-video (2024, 2022).

## I. Validation and monitoring

### I1. hreflang-check.mjs (this skill)
- Codes (numeric regions such as `es-419` = error; `-LA` = Laos = warning), self-reference, return links, status/canonical of alternates, head placement (including iframes/images inside a head `<noscript>`), untranslated duplicates, `html lang` mismatch, Accept-Language redirects. Sources: built for this skill from G-docs rules and the G-video audit idea.

### I2. SEO Auditor
- `issues <id>` shows "Hreflang issues" (pattern-only codes and self-reference). Missing: reciprocity, ISO list validation (accepts `en-UK`, `es-419`) and script subtags (`zh-Hans` is flagged by its regex): feature ideas for the tool.

### I3. URL Inspection per locale
- Rendered HTML has the tags in `<head>`; Google-selected canonical = the page itself. Sources: G-docs.

### I4. Performance by country and folder
- Filter Country + Page contains `/de/`; compare 28-day and 3-month windows; watch impressions and the URL shown per country. Sources: G-docs (Performance report).

### I5. Page indexing caveats
- Search Console does not detect alternate-language pages as alternates; "Duplicate, Google chose different canonical" on same-language regional pages needs a check of which URL is shown per country. Sources: G-docs; G-video (similar language versions can show this).

### I6. Third-party validators
- Hreflang generator and single-page tester (listed by Google, not maintained by it); crawler hreflang reports for site-wide reciprocity. Sources: G-docs.

### I7. International Targeting report: retired
- Removed 2022; don't recommend. Sources: G-docs (changelog 2022-08-24); CS; MS.

### I8. Rendered vs raw HTML
- If hreflang is injected with JavaScript, confirm in the rendered DOM; prefer server-side output. Sources: G-video (2026); G-docs (JS SEO basics).

### I9. Log checks
- Confirm Googlebot fetches each locale; reverse-DNS check of crawler IPs. Sources: G-video (2022).

### I10. Check results per country by hand
- Search Console's country view first; for a quick look use a VPN or the country/language settings in Google search (practice; results are personalised, so treat as indicative).
- Sources: practice.

### I11. Measurement setup for several markets
- Domain property (all subdomains and protocols); Performance filtered by several countries and devices at once (2026); the same country filter in GA4 or a Looker Studio report (sessions, returning users, clicks, CTR and change); export the country table and join with spend per market. Sources: G-video (Daniel Waisberg, 2020, 2023, 2025; John Mueller, 2020, 2026).

### I12. Check rollout per market before reacting
- Search features and ranking updates often launch in en-US or one country/language first and expand later (AI and Shopping features in particular). Segment by country and language before attributing a change; the SEO Auditor's `trends <id>` names the segment driving a drop. Regional differences in features are documented by Google (changelog 2026-09-08). Sources: G-video (Kenichi Suzuki, 2022; Google, 2022, batch-31; Irina, 2024; John Mueller, 2026).

### I13. Wrong-country debugging method
- Turn the complaint into specific countries, domains and business impact; confirm in two sources (visibility tool and Search Console impressions per country and domain, overlaid); verify "nothing changed" claims yourself (head parsing, CDN rules, canonicals); a country banner is a stopgap. After URL changes, if Google keeps an old URL as canonical, check hreflang points at the new URLs. Sources: G-video (Bastian Grimm, Martin Splitt, 2022; John Mueller, 2020).

## J. Changes over time

### J1. Structure change = site move
- Owner approval, URL map, 301s, update hreflang and sitemaps, monitor per locale. Sources: G-docs (site moves); `master-seo-technical`.

### J2. Adding a locale
- Add rows to the locale map, publish reviewed pages, regenerate sets for all existing members, submit sitemap, log. Sources: practice.

### J3. Removing a locale
- Owner approval; remove from every set first, then 301 to the closest equivalent or return 404/410; update sitemaps and switcher. Sources: practice consistent with G-docs.

### J4. Merging ccTLD sites
- Move one country site at a time (e.g. `.fr` first, wait, then `.ch`), each as a full site move with hreflang updated. Sources: G-video (Gary Illyes, John Mueller, 2023, batch-11).

### J5. Bulk edits and multilingual migrations
- Map each localised URL to its source-language parent so the switcher keeps working; decide what happens to pages with no source; re-sync translations after restructuring; give every version unique titles and descriptions; QA every language after a bulk edit (one sweep replaced localised titles with English on Google's own docs). Sources: G-video (Lizzi Sassman, 2022, batch-19; Search Central team, 2021, batch-22).
