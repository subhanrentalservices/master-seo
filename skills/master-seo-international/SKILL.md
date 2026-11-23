---
name: master-seo-international
description: "International and multilingual SEO, checked against Google's docs: choose ccTLD, subdomain or subfolder; hreflang (ISO codes, self-reference, return links, x-default, canonicals); HTML, HTTP header or sitemap setup; no auto-redirects; translation quality; local signals; Bing content-language; validation in Search Console. Use for \"hreflang\", \"international SEO\", \"multilingual site\", \"multi-regional\", \"translate my site\", \"ccTLD vs subfolder\", \"x-default\", \"wrong country version ranking\", \"language versions\"."
---

# Master SEO: International and multilingual

## 1. What this skill is

An operating procedure for sites that serve more than one language or more than one country: decide whether to expand, pick the URL structure, map every page to its language/region versions, annotate them with `hreflang`, keep canonicals consistent, route users without forced redirects, check translation quality and local signals, then verify and measure per market.

Sources, in order of authority: Google Search Central documentation (fetched 2026-10-26; see `references/google.md`) > Google Search Central videos (Search Relations team) > Brian Dean (Backlinko) and Ahrefs videos > claude-seo (`seo-hreflang`, MIT) and marketing-skills (`seo-audit` international reference, MIT). **Google's documentation wins** every conflict; where Google is silent, the more conservative, evidence-backed rule is used and labelled as practice, not as Google policy.

**When it does not apply.** A site in one language aimed at one country needs no hreflang and no international structure. Record "International: not applicable (one language, one market)" in the audit and do not flag missing hreflang. Re-open this skill only if the owner decides to add a language or a country.

Technique ids (A1, C3...) point to `references/techniques.md`. Copy-ready examples are in `references/implementation.md`.

## 2. Operating procedure

Run the steps in order. Each step says what to run, what to decide, what to change and how to verify. Log every deployed change (Step 11).

### Step 0. Applicability gate and baseline
1. Check what exists: `node <skills>/master-seo-international/scripts/hreflang-check.mjs https://www.example.com/` (prints hreflang set, canonical, `html lang`, content-language, auto-redirect test). For a site with a sitemap: add `--sitemap https://www.example.com/sitemap.xml --max 200`.
2. SEO Auditor running? `node <skills>/master-seo/scripts/seo-auditor.mjs projects`, then `report <id>` and `issues <id>` (look for "Hreflang issues"). Not running: Search Console Performance > filter by Country and by Page (URL contains `/de/` etc.), URL Inspection on one URL per locale, and `site:example.com/de/` as a rough index check (I4, I5).
3. Baseline per market: clicks, impressions, CTR by country for the last 3 and 12 months; indexed pages per locale folder; which URL ranks for the brand in each target country (I10).
4. Decide: single market (stop here, record N/A), existing international site (go to Step 4 audit), or planned expansion (Step 1).

### Step 1. Is expansion worth it? (A2, A4, F8)
- Evidence of demand per market: Search Console impressions from that country or language, Google Trends by country (use topics, not terms, to merge languages), Keyword Planner by location and language, sales/enquiry data, competitors' localised sections.
- Only plan locales the business can genuinely serve (shipping, support, pricing, legal) and keep up to date (Google video, 2024). One thin or stale locale creates work and weak pages for no gain.
- **Ask the owner**: which markets, languages and currencies; budget for translation and review; who maintains each locale; legal entity and contact details per country.
- Output: market list with the evidence and the owner's decision.

### Step 2. Multilingual, multi-regional or both? (A3)
- Multilingual = same audience split by language (e.g. English and French for one country). Multi-regional = different countries, possibly the same language (en-US, en-GB, en-AU). Many sites are both.
- Same-language regional versions only make sense when something real differs (prices, currency, shipping, legal text, products, spelling). Otherwise one generic language version (`en`) serves all those countries.

### Step 3. Choose the URL structure (B1-B9)
| Option | Use when | Trade-offs (Google docs + practice) |
|---|---|---|
| ccTLD `example.de` | separate country businesses, strong local identity, budget for several domains | clearest country signal; one country per domain; costly, more infrastructure, separate authority; some ccTLDs have residency rules |
| Subdomain `de.example.com` | separate teams/hosting per market | easy to separate and host elsewhere; users can't tell whether `de` means language or country |
| Subfolder `example.com/de/` | default for most sites | easy, one host, shared authority, low maintenance; harder to separate later; one server location |
| Parameter `?lang=de` | never for new builds | Google: not recommended; hard to segment, unclear to users |
| One URL, content by cookie/IP/browser | never | Googlebot mostly crawls from US IPs with no `Accept-Language`, so other versions may never be seen (E6) |
- Subfolders vs subdomains: no ranking difference for Google; subfolders are just more readily seen as part of the main site. A ccTLD gives a small country boost that has weakened over time; buy one for marketing or local trust if affordable, not for SEO alone (Google video: Gary Illyes, 2024).
- One domain for a worldwide audience is normal. A second domain or TLD with the same content gains nothing: Google picks one canonical and shows it. Make each domain genuinely different or choose the canonical yourself with redirects or `rel="canonical"` (works across domains) (Google video, 2025; John Mueller, 2022).
- Default recommendation: **subfolders on the existing gTLD** unless the owner has separate country businesses or legal reasons for ccTLDs. Vanity ccTLDs such as `.io`, `.ai`, `.co`, `.me`, `.tv` and regional `.eu`, `.asia` are treated as generic, so they do not target a country (B7).
- Language-only folders use the language (`/fr/`); country folders use the locale (`/fr-ca/` or `/ca/fr/`). Pick one pattern and one case/trailing-slash convention for the whole site. The folder name itself is not used by Google to work out the audience; hreflang does that (C18).
- Use one URL pattern site-wide (`/de/`, `/en/`): mixed domains, localised folder names and legacy structures are where hreflang errors come from, because the tags can no longer be generated by pattern (Google video: Martin Splitt, Gary Illyes, 2024) (B9).
- Localised words in URLs and IDNs are fine; use UTF-8 and percent-encode non-ASCII characters in links and in robots.txt paths (B6).
- Changing structure on a live site is a site move: **ask the owner**, then follow the migration procedure in `master-seo-technical` and update all hreflang (J1). Merging several ccTLD sites into one domain: move them one at a time and let each settle (Google video: Gary Illyes, John Mueller, 2023) (J4).

### Step 4. Build the locale map (single source of truth) (D6)
- One table (CSV or CMS field) with a row per page and locale: `page_id, hreflang_code, absolute_url, canonical_url, status, translated (yes/partial/no), reviewed_by, last_synced`.
- Every URL in the map must return 200, be indexable (no noindex, not blocked in robots.txt) and be its own canonical (C12).
- Generate tags, headers or sitemap entries **from this table**, never by hand per page. A page missing in a locale is simply left out of that page's set (C15); do not point to the home page of that locale instead.
- Audit mode (existing site): fill the table from the crawl or `hreflang-check.mjs --sitemap ... --json`, then fix the gaps it shows.

### Step 5. Write hreflang correctly (C1-C19)
Hard rules (Google docs):
1. **Self-reference**: every version lists itself as well as all other versions (C1).
2. **Return links**: if A lists B, B must list A, or Google ignores that pair (C2). Keep the set identical on every member.
3. **Codes**: language in ISO 639-1 (`de`, `ja`, never `jp` or `ger`), optionally `-` region in ISO 3166-1 alpha-2 (`en-GB`, `de-CH`). A region alone is invalid (`be` means Belarusian, not Belgium). `en-UK`, `EU`, `UN` regions are ignored; `es-419` and other numeric regions are not supported (C3-C5). Case does not matter; uppercase regions are the convention.
4. **Scripts**: `zh-Hans`, `zh-Hant`, `zh-Hans-US` are valid (ISO 15924); `zh-TW` implies Traditional (C6).
5. **Fallbacks**: with several regional versions of one language, also offer a generic language code (`en`) for the rest of that language's speakers; it may be one of the regional pages (C9). Add `x-default` for users whose language you don't serve, best pointed at a language/country selector or the main version (C8). Use only one `x-default` per set (practice).
6. **Absolute URLs with protocol** (`https://...`), HTTPS versions only; alternates may be on other domains (C10, C11).
7. **Canonical alignment**: each locale page canonicalises to itself; never canonicalise one language to another. Use hreflang only between canonical URLs (C13; Google: canonical should be in the same language).
8. **Placement**: `<link>` tags inside a well-formed `<head>`; one `hreflang` per `<link>`, not mixed with `media`; nothing that closes the head early (an `img`, `iframe`, `div` or stray text injected by a script) may come before them (C16).
9. Separate mobile URLs (m-dot): mobile pages point to mobile alternates, desktop to desktop (C17).
- Partial sets: if a full mesh is impossible, at minimum link every new locale both ways with the original/dominant version (C15).
- Hreflang is a hint. Google detects a page's language from its visible content, not from `hreflang` or the `lang` attribute (C18).
- `x-default` also acts as a canonical hint ("if unsure, this one"); it need not be the canonical page itself (Google video: Allan Scott, 2024) (C8).
- **noindex inside a cluster**: a noindex on one member can affect how the others are handled; put noindex only on pages you really want removed, and take them out of every set (Google video: Gary Illyes, 2022) (C20).
- **Where hreflang pays off**: same-language regional variants (needed so Google can swap in the right URL) and closely related languages. Between unrelated languages and scripts (German vs Chinese) it is usually low priority unless Google shows the wrong version, which happens with brand names, product names and loanwords (Google video: Gary Illyes, John Mueller, 2021) (C21). Never remove working hreflang "to test its effect" (C22).

### Step 6. Pick the implementation method (D1-D5)
| Method | Best for | Watch out |
|---|---|---|
| HTML `<link rel="alternate" hreflang>` | small sets, templated sites | adds weight to every page with many locales; must be in `<head>` of the server HTML |
| HTTP `Link:` header | PDFs and other non-HTML files | identical header on every version, including the requested one |
| XML sitemap `<xhtml:link>` | many locales, cross-domain sets, CMSs that can't edit `<head>` | `xmlns:xhtml` namespace; a `<url>` per version, each listing all versions incl. itself |
- HTML tags and HTTP headers are processed together with the page, so changes are picked up sooner; sitemap annotations go through a slower pipeline but keep the HTML small on very large sites (Google video: Gary Illyes, 2024).
- Google treats the three as equivalent; using more than one brings no benefit and doubles the maintenance. Use one. If two exist, they must say exactly the same thing (D4).
- Keep sitemap files manageable (D5): alternates don't count toward the 50,000-URL limit but do count toward 50 MB uncompressed. Estimate bytes per `<url>` ≈ 120 + 110 × number of locales, divide 50 MB by that, keep well under the result, split per locale or section, and list the files in a sitemap index. Submit in Search Console and Bing Webmaster Tools.
- Examples: `references/implementation.md`.

### Step 7. Route users without forcing them (E1-E7)
- **No automatic redirects** by IP or browser language, and no content swapping on one URL. Google warns this can hide versions from users and crawlers.
- Instead: a dismissible banner ("Looks like you're in Canada. Go to the Canadian site?") that links to the matching version, plus a visible language/country switcher with ordinary crawlable `<a href>` links on every page, each linking to the equivalent page (not the home page).
- If a root URL must choose (e.g. `example.com/`), make it a selector page or the main version and mark it `x-default`. Remembering the user's own choice in a cookie is fine; never block Googlebot or users who decline geolocation from any version.
- Can't serve a country? Show the page with a "we can't ship to you" note rather than blocking or redirecting by IP. Content withheld from some countries for legal reasons while US-based Googlebot sees it is technically cloaking but very unlikely to be acted on (Google video: John Mueller, 2022; Gary Illyes, 2022) (E8).
- Several regional versions inside one country (state or city prices): Googlebot crawls from one location, so anything swapped by geolocation is indexed in one version only; use separate crawlable URLs that are genuinely different (doorway risk otherwise) (Google video: John Mueller, 2022).
- Geo-personalised blocks (stock, prices, nearby stores) need a sensible default when the location is unknown, or pages can look empty to Googlebot and turn into soft 404s (Google video, SEO Fairy Tales).

### Step 8. Translation and localisation quality (F1-F10)
- One language per page for main content and navigation; no side-by-side translations (Google docs).
- Translate the main content, `<title>`, meta description, headings, image alt text, button text and structured-data text. If only the template is translated, Google treats the pages as duplicates (F2).
- Machine translation: allowed as a draft; a fluent human reviews every page before it goes live. Publishing unreviewed automatic translations at scale is scaled content abuse under Google's spam policies (F3). Mark the reviewer and date in the locale map.
- Low-value auto-translated pages already live: improve them or `noindex` them; don't block them in robots.txt (Google removed that advice on 2025-06-11) (F4).
- Content parity check per page set (F5): every declared version exists; titles, descriptions and schema localised; same sections, FAQs and images; updated within an agreed window after the source changes. claude-seo's 0-100 score and length-ratio bands (e.g. German text often 1.25-1.35x English) are heuristics for spotting gaps, not Google rules.
- Localise, don't just translate (F6, F7): currency and prices, date/number formats, units, phone numbers with country code, address format, sizes, payment and shipping terms, local laws (privacy, imprint/legal notice pages where required), examples and statistics relevant to that market. Research keywords per market in the local language; translate intent, not words (F8).
- Write source text for translation: short one-idea sentences translate better (translations run longer); regional UI habits differ (menu icons, dense layouts on Chinese and Japanese sites), so test navigation with local users; gendered languages have no required inclusive-writing separator (Google videos, 2021-2022) (F11).
- After any bulk edit or CMS migration, QA every language version (Google's own docs once had localised titles overwritten with English in one sweep) and keep each localised URL mapped to its source page so the switcher keeps working (Google video: Lizzi Sassman, 2022) (J5).
- Copywriting for a locale: hand off to `marketing-skills:copywriting` with a native reviewer; cultural tone (formal "Sie"/"vous", etc.) is the reviewer's call.

### Step 9. Local signals and other search engines (G1-G7, H1-H3)
- Ranking effect in one line: "language demotion, country promotion": pages in a language other than the searcher's are pushed down, locally relevant pages get a slight boost, and targeting works per page, so a few English pages in a German section are fine (Google video: Gary Illyes, 2024; 2020) (G8).
- Signals Google lists for a page's target audience: ccTLD, hreflang, server location (weak; CDNs blur it; a 2022 video said it isn't used at all, the docs still list it: see claims.md), plus local address and phone, local language and currency, links from local sites, and Business Profile where it exists. Google ignores `geo.position`, `distribution` and similar geo meta tags.
- Structured data per locale: `inLanguage` where the type supports it, `priceCurrency` in ISO 4217, `addressCountry` in ISO 3166-1 alpha-2, phone with country and area code (Google docs). Only real addresses: no virtual offices or invented branches per country.
- Local links: earn mentions from local press, partners and directories in each market (`master-seo-links`), with owner approval for outreach.
- **Bing**: set `<html lang="xx-YY">` and `<meta http-equiv="content-language" content="xx-YY">` (or the HTTP header) on every locale page in addition to hreflang; Bing has historically leaned on these more than on hreflang (marketing-skills; Bing statement, not a Google rule). Google ignores both for language detection, so they cost nothing there.
- Product structured data can't hold different prices per region for one item; use shipping/tax fields or separate product pages (Google video: John Mueller, 2025).
- Yandex, Baidu, Naver: not covered here; check their own webmaster guidelines before a launch in Russia, China or Korea.

### Step 10. Verify before and after deploy (I1-I9)
1. `node <skills>/master-seo-international/scripts/hreflang-check.mjs <url> [more urls] [--sitemap <url>] [--max N]` checks codes (numeric regions such as `es-419` are errors; `-LA` = Laos gets a warning), self-reference, return links, absolute HTTPS URLs, alternates returning 200 and self-canonical, tags after `</head>` or after head-breaking elements (including an `<iframe>`/`<img>` inside a `<noscript>` in the head), `x-default` count, identical text across languages (untranslated), `html lang` vs declared code, and redirects that change with `Accept-Language`. Exit code 1 means errors.
2. Severity (claude-seo table, adjusted to Google's docs):
| Severity | Finding |
|---|---|
| Critical | missing return link; missing self-reference; alternates with identical untranslated main content; auto-redirect by IP/language with no other path to a version |
| High | invalid language or region code; region-only code; hreflang pointing at a redirect, 404, noindexed or non-canonical URL; cross-language canonical; tags in `<body>` |
| Medium | relative or protocol-less URLs; HTTP URLs on an HTTPS site; trailing-slash or case mismatch with the canonical; no generic-language fallback where several regions exist; `html lang` contradicting the code |
| Low | no `x-default` (optional); two methods used but consistent; missing content-language for Bing |
3. Rendered check: URL Inspection > View crawled page for one URL per locale: confirm the tags are in the rendered `<head>` and the Google-selected canonical is the page itself.
4. SEO Auditor: `audit <id> --wait`, then `issues <id>`. Its hreflang check is basic (code pattern and self-reference only), so the script above is needed for return links and code validity.
5. Third-party validators (not maintained by Google): a hreflang tag generator and a single-page hreflang tester are listed in Google's docs; a crawler such as Screaming Frog reports return-link and code errors site-wide.
6. Measurement setup: a Domain property covers every subdomain and protocol (useful for country subdomains); the Performance report can filter several countries and devices at once; apply the same country filter in GA4; export the country table and join it with spend per market to find markets with impressions but low CTR or position (Google videos: Daniel Waisberg, 2020-2025; John Mueller, 2026) (I11).
7. Search Console does not report alternate-language pages in Page indexing ("Alternate page with proper canonical tag" is for mobile/AMP alternates). Same-language regional pages may show "Duplicate, Google chose different canonical than user": acceptable only if the right regional URL still shows in each country (check Performance by country and page).

### Step 11. Deploy, log, measure
- Deploy through the site's normal, reversible process. Large changes (new locale, structure change, sitewide hreflang) = **ask the owner** and back up first.
- Log: `node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> technical "hreflang: added de, fr; x-default to selector" <url> [url...]` (or `new-page` for a new locale). No auditor: write the same line in the site's change log.
- Submit new locale URLs: sitemap in Search Console and Bing Webmaster Tools; IndexNow for Bing where available.
- Measure 4 and 12 weeks after: per-country clicks and impressions for the locale folder, the URL shown for brand and top queries in each country, pages indexed per locale, enquiries/sales by market. Compare against the Step 0 baseline, not against the whole site.

### Diagnose: "the wrong country/language version ranks"
1. Run the checker on both URLs: missing return link or invalid code is the usual cause.
2. Canonicals: does one version canonicalise to the other, or did Google pick another canonical (URL Inspection)? Same-language versions that are near-identical get folded together; add real local differences (currency, shipping, contacts) and keep hreflang.
3. Internal links: does the switcher link to the equivalent page? Do internal links inside a locale stay in that locale?
4. Are there auto-redirects or IP-based content? Test with `curl -sI -H "Accept-Language: de-DE" <url>` versus no header.
5. Is the locale thin, half-translated or stale? Fix content before signals.
6. Head parsing: an `<iframe>` or `<img>` in a `<noscript>` inside `<head>` (a pasted tag-manager snippet) ended the head early in a real case, so hreflang was ignored and the wrong country site ranked; recovery showed about a week after the fix. The checker flags this (Google video: Bastian Grimm, Martin Splitt, 2022).
7. CDN or firewall geo rules: rule out a CDN redirecting US/Googlebot traffic to a holding page. After a URL change, if Google keeps the old URL as canonical, check that hreflang points at the new URLs.
8. Process: turn "we rank in the wrong country" into specific countries, domains and business impact; confirm in two sources (a visibility tool and Search Console impressions per country and domain, overlaid); verify "nothing changed" claims yourself; a country-suggestion banner is a stopgap while the fix is crawled (Google video: Bastian Grimm, 2022).
9. Before blaming an update: features and ranking updates often launch in one language or country first (often en-US) and spread later; segment traffic by country and language before attributing a change (`seo-auditor.mjs trends <id>` shows which segment drove a drop) (Google videos, 2022).

## 3. By site type

- **Local service business (one city/country):** normally not applicable; record N/A. A second language for local customers (e.g. a community language) is a multilingual case: subfolder, hreflang language-only codes (`vi`, `zh-Hans`), the same verified address and phone on every version, human-reviewed translation, and no "branch" pages for places without an office. Business Profile stays one listing per real location.
- **SaaS:** subfolders; localise top product, pricing (currency, tax wording) and help pages first where demand exists (Ahrefs: localisation drove much of Shopify's growth, a presenter's claim). Keep docs in one language unless they're maintained in sync. `x-default` to the English version or a selector. Hand off pricing-page copy to `marketing-skills:pricing`.
- **Content / publisher:** translate only articles with demand in that language; keep author and date info per version; a translated article is a new version, not a duplicate, once the body is translated. Don't auto-translate the archive (scaled content abuse).
- **E-commerce:** country versions when prices, currency, stock, shipping or returns differ; `priceCurrency`, shipping and return policy per country in structured data and Merchant Center; no IP-based price swapping on one URL; category and product pages in the locale map; faceted URLs stay out of hreflang sets. See `master-seo-ecommerce`.
- **Affiliate:** only localise when the affiliate programmes, products and prices exist in that market; disclosures follow local law; never clone pages with swapped country names (doorway risk).

## 4. Checklists

**Before launching a locale**
- [ ] Owner approved market, language, budget, maintainer
- [ ] Demand evidence recorded
- [ ] URL pattern chosen and documented; one case and slash convention
- [ ] Locale map filled; every URL 200, indexable, self-canonical
- [ ] Main content, title, description, alt text, schema text translated and human-reviewed
- [ ] Local currency, formats, contact details, legal pages done
- [ ] hreflang generated from the map (self, return links, valid codes, fallback, `x-default` decided)
- [ ] Switcher with crawlable links to equivalent pages; banner instead of redirects
- [ ] `html lang` and content-language set
- [ ] Checker run with 0 errors; URL Inspection on samples
- [ ] Sitemap submitted (Google, Bing); change logged; baseline saved

**Monthly (international sites)**
- [ ] Checker over the sitemap; new pages added to the map
- [ ] Parity: locales updated after source changes; untranslated or stale pages listed
- [ ] Performance by country vs baseline; wrong-version rankings checked
- [ ] Redirect, 404 and noindex URLs removed from sets

## 5. Avoid / outdated

| Avoid | Why / date |
|---|---|
| Search Console International Targeting report and country-target setting | retired; references removed from Google's docs 2022-08-24 |
| Blocking auto-translated pages with robots.txt | advice removed from Google's multilingual doc 2025-06-11; improve or `noindex` instead |
| Geo meta tags (`geo.position`, `ICBM`, `distribution`) | Google ignores them (docs, current) |
| `en-UK`, `EU`, `UN` regions; `es-419` and other numeric regions | ignored / unsupported (hreflang doc, updated 2026-09-21); the checker reports numeric regions as errors. Note `LA` is Laos, a valid code, so `es-LA` targets Laos, not Latin America (a mistake Google's own help centre once made; the checker warns) |
| Country-only codes (`hreflang="de"` meaning Germany for all languages) | the first code is always a language |
| Relying on `lang` or hreflang to tell Google the language | Google detects language from visible content |
| Auto-redirects by IP or `Accept-Language`; one URL with swapped content | Google docs: versions may not be crawled; users can't reach other versions |
| Cross-language canonicals; hreflang to redirected/noindexed URLs | breaks the set |
| Combining `hreflang` with `media` in one `<link>` | documented as not allowed 2024-06-12 |
| Using HTML, headers and sitemap all at once | no benefit, harder to keep consistent (Google docs) |
| Unreviewed machine translation at scale | scaled content abuse (spam policies, updated 2026-08-28) |
| Buying local hosting just for SEO | server location is a weak signal; CDNs blur it (Google docs) |
| "Include x-default on every set" as a hard rule | Google recommends it as a fallback, mainly for selectors; optional |
| Duplicate country sites with only the country name swapped | doorway / scaled content risk |
| Launching the same content on a second TLD to "rank twice" | Google picks one canonical and shows only it (Google video, 2025) |
| Removing hreflang to measure its effect | a large company did and its international rankings dropped (Google video, 2021) |
| "Content-Language is enough for PDFs" | Google ignores Content-Language; use hreflang in the HTTP `Link` header (Google video, 2024; hreflang doc) |
| "`.com` ranks better than new gTLDs" | new gTLDs are treated like `.com` (Google video: John Mueller, 2022) |

## 5b. Ask the owner

Markets and languages; buying domains (ccTLDs); translation budget and reviewers; legal entities, addresses, phone numbers and currencies per country; structure changes or migrations; removing or `noindex`ing a locale; outreach in a new market; any new account (Bing Webmaster Tools, Merchant Center per country).

## 6. Automation and hand-offs

- **This skill's script:** `scripts/hreflang-check.mjs` (no dependencies, Node 18+). `--json` for machine output. Test: `node scripts/hreflang-check.test.mjs`.
- **SEO Auditor** (if running at http://localhost:4560): `report <id>`, `audit <id> --wait`, `issues <id>`, `log <id> <date> <kind> "<summary>" <urls>`. Its hreflang check misses return links and ISO validation; note such gaps as feature ideas for the tool.
- **Free fallbacks:** Search Console (Performance by country/page, URL Inspection, sitemaps), Bing Webmaster Tools, Google Trends by country, Keyword Planner by location/language, `curl -I` with and without `Accept-Language`, a crawler's hreflang report.
- **Hand-offs (optional):** `claude-seo:seo-hreflang` (second-opinion validation and tag generation); `marketing-skills:seo-audit` international reference (edge cases); `master-seo-technical` (migrations, canonicals, sitemaps); `master-seo-keyword-research` (per-market keywords); `master-seo-content` (page quality); `master-seo-ecommerce` (currency, Merchant Center); `master-seo-local` (Business Profile per real location); `marketing-skills:copywriting` and `copy-editing` (localised copy with a native reviewer); `marketing-skills:site-architecture` (navigation and switcher design).

## 7. Honesty rules

- State a version "targets" a country only when hreflang, content and contacts support it; never claim a ranking effect for hreflang (it picks among your versions, it doesn't raise rankings).
- No invented addresses, phone numbers, prices, currencies, reviews or local credentials per country. Use only owner-confirmed facts.
- Say "machine-translated, not yet reviewed" when that is the state; don't publish such pages as finished.
- Figures from videos and third-party skills are attributed claims or heuristics (`references/claims.md`), not Google facts.
- Never report hreflang as missing or broken from an unrendered fetch alone when the site injects it with JavaScript; confirm with URL Inspection.

## 8. References

- `references/google.md`: what Google's documentation says (paraphrased, with URLs and last-updated dates)
- `references/techniques.md`: every technique (A-J ids), with sources and currency
- `references/implementation.md`: minimal examples (HTML, HTTP header, sitemap, banner, switcher, locale map)
- `references/claims.md`: attributed figures and heuristics
- `references/changelog.md`: what this version added, corrected and moved to Avoid
