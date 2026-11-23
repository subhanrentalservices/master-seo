# What Google's documentation says about international and multilingual sites (the referee)

Short paraphrases in my own words of Google's pages, fetched 2026-10-26. Each row gives the doc and the "last updated" date shown on the page (support pages show none). Where this file and a video, claude-seo or marketing-skills disagree, this file wins. Google video notes (Search Relations team) are listed at the end and rank below the written docs.

Main docs:
- Managing multi-regional and multilingual sites, https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites (2025-12-10) = "multi-regional doc"
- Tell Google about localized versions of your page, https://developers.google.com/search/docs/specialty/international/localized-versions (2026-09-21) = "hreflang doc"

## 1. Definitions and language detection

| Google says | Source |
|---|---|
| Multilingual = content in more than one language; multi-regional = explicitly aimed at users in different countries. A site can be both. Search tries to match the searcher's language, and for multi-regional sites the right locale page. | multi-regional doc |
| Google works out a page's language from its visible content. It does not use code-level hints such as the `lang` attribute, nor the URL. | multi-regional doc |
| Google doesn't use `hreflang` or `lang` to detect language; hreflang only tells Google which pages are localized variants of each other. | hreflang doc |
| Use one language for content and navigation on a page; avoid side-by-side translations. | multi-regional doc |
| Translating only the template (navigation, footer) while the main text stays in one language, common with user-generated content, can show the same content several times in results with different boilerplate. | multi-regional doc |
| Localized pages count as duplicates only when the main content is left untranslated. | hreflang doc; canonicalization, https://developers.google.com/search/docs/crawling-indexing/canonicalization (2026-08-20) |
| Even without annotations Google may find the language versions, but explicitly marking them is usually best. Recommended cases: translated template only, small regional variations in one language, fully translated content. | hreflang doc |

## 2. URLs and structure

| Google says | Source |
|---|---|
| Give each language version its own URL instead of switching language by cookies or browser settings. | multi-regional doc |
| If content is switched or users rerouted by language settings, Google may not find all variants: Googlebot usually crawls from the US and sends no `Accept-Language` header. | multi-regional doc |
| Structure options: ccTLD (clear targeting, server location irrelevant, easy separation; but expensive, more infrastructure, sometimes strict requirements, one country only); subdomain on a gTLD (easy, different server locations possible; users can't tell language from country); subdirectory on a gTLD (easy, low maintenance; single server location, harder to separate); URL parameters (not recommended). | multi-regional doc |
| For multi-regional sites, a URL structure that makes geotargeting easy is recommended, e.g. `example.de` or `example.com/de/`. | URL structure, https://developers.google.com/search/docs/crawling-indexing/url-structure (2026-10-21) |
| Localized words in URLs and internationalized domain names are fine; use UTF-8 and escape URLs properly in links. Non-ASCII characters in `href` values should be percent-encoded. | multi-regional doc; URL structure doc |
| Language or country subdomain/folder names (`en`, `en-gb`, `de`) are not used by Google to decide the audience; the audience must be mapped explicitly. | hreflang doc (example notes) |

## 3. Geotargeting and locale signals

| Google says | Source |
|---|---|
| You can target a site or section at one country; this can help in that country at the expense of other locales. Methods: locale-specific URLs (site or page level) and hreflang or sitemaps (page level). | multi-regional doc |
| Geotargeting is not exact: allow for users on the "wrong" version, e.g. links on every page to choose region/language. | multi-regional doc |
| Don't adapt content by IP analysis: it is unreliable and Google may not crawl the variants. Most crawling comes from the US and Google doesn't vary the crawler location to find variants. Use explicit methods (hreflang, alternate URLs, links). | multi-regional doc |
| Signals for a page's audience: ccTLDs; hreflang (tags, headers or sitemaps); server location (not definitive, CDNs); other signals such as local addresses and phone numbers, local language and currency, links from local sites, and Business Profile signals. | multi-regional doc |
| Google ignores locational meta tags (e.g. `geo.position`, `distribution`) and geotargeting HTML attributes. | multi-regional doc |
| Some ccTLDs are treated as generic: .ad .ai .as .bz .cc .cd .co .dj .fm .io .la .me .ms .nu .sc .sr .su .tv .tk .ws (list may change). Regional .eu and .asia are generic too. Any TLD not listed by ICANN/IANA as a ccTLD is a gTLD. | multi-regional doc; `.ai` added to the list 2023-05-30 (docs changelog) |
| Some countries restrict who may register their ccTLD; research first. | multi-regional doc |
| Google's crawlers egress mainly from US IP addresses; if a site blocks US requests Google may try crawling from other countries. | Google crawlers overview, https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers (2026-06-12) |

## 4. Duplicates and canonicals

| Google says | Source |
|---|---|
| Same-language content on different URLs for different regions (e.g. German on `example.de/` and `example.com/de/`): choose a preferred version and use `rel="canonical"` together with hreflang so the right regional URL is served. | multi-regional doc |
| For regional variants in one language, use both canonicalization and hreflang. | canonicalization doc (2026-08-20) |
| When using hreflang, specify a canonical in the same language, or the best substitute language if none exists. | Consolidate duplicate URLs, https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls (2026-07-10) |
| `rel="canonical"` links carrying `hreflang`, `lang`, `media` or `type` attributes are not used for canonicalization; use `rel="alternate" hreflang` for language/country versions. | consolidate doc |
| For canonical selection Google prefers URLs that are part of hreflang clusters (pages that point to each other reciprocally win over a variant outside the cluster). | consolidate doc |
| Don't list HTTP versions in sitemaps or hreflang when HTTPS exists. | consolidate doc |
| Search Console Page indexing: "Alternate page with proper canonical tag" covers AMP/mobile/desktop alternates; alternate language pages are not detected by Search Console. | Page indexing report help, https://support.google.com/webmasters/answer/7440203 (no date) |

## 5. hreflang rules

| Google says | Source |
|---|---|
| Three equivalent methods: HTML, HTTP headers, sitemap. Using all three gives no Search benefit and is harder to manage; pick one. | hreflang doc |
| Each version must list itself and all other versions. | hreflang doc |
| Alternate URLs must be fully qualified including protocol; they may be on other domains. | hreflang doc |
| If two pages don't both point to each other, the annotations are ignored (so outsiders can't claim to be your alternate). | hreflang doc |
| If a full bidirectional mesh is hard to keep, some languages can be omitted on some pages; Google still uses the pairs that point to each other. Prioritise linking new locales both ways to the original/dominant version over linking new locales to each other. | hreflang doc |
| With several regional URLs for one language, also provide a catch-all for that language (e.g. `en` besides `en-IE`, `en-CA`, `en-AU`); it may be one of the regional pages. | hreflang doc |
| `x-default` marks the fallback for unmatched languages; designed for language selector pages and works best there; recommended, especially on selectors and auto-redirecting home pages. No language code needed for it. | hreflang doc |
| HTML: `<link rel="alternate" hreflang="code" href="url">` in a well-formed `<head>`, one per variant including itself; the set is identical on every version. Don't combine hreflang with other attributes such as `media` in one `<link>`. | hreflang doc; clarified in the docs changelog 2024-06-12 |
| HTTP: a `Link:` header listing every version including the requested one, identical on each version; useful for PDFs and other non-HTML files. | hreflang doc |
| Sitemap: `xmlns:xhtml` namespace; one `<url>` per URL with `<loc>`; each `<url>` lists every version including itself via `<xhtml:link rel="alternate" hreflang>`; order doesn't matter; child elements don't count toward the URL limit; a sitemap only covers URLs under its own directory; general sitemap rules apply. | hreflang doc; child-element note added 2022-11-08 (changelog) |
| Sitemap limits: 50 MB uncompressed or 50,000 URLs per file; split larger sets and optionally use a sitemap index. | Build a sitemap, https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap (2026-07-08) |
| Codes: language in ISO 639-1, optional region in ISO 3166-1 alpha-2. Codes outside those lists, such as `es-419`, are not supported. Values are case-insensitive; uppercase regions follow the ISO convention. | hreflang doc |
| A country code alone can't be used; the first code is always the language (`be` is Belarusian). | hreflang doc |
| Script variants: derived from the region (`zh-TW` = Traditional) or set with ISO 15924 (`zh-Hant`, `zh-Hans`, `zh-Hans-US`). | hreflang doc |
| Common mistakes: missing return links; incorrect language codes; region codes that are reserved or not officially assigned (`EU`, `UN`, `UK`) have no effect. | hreflang doc |
| Third-party debugging tools (not maintained by Google): a hreflang tag generator and a single-page hreflang testing tool. | hreflang doc; list refreshed 2021-01-05 (changelog) |

## 6. Users, redirects and translation

| Google says | Source |
|---|---|
| Don't automatically redirect users from one language version to another based on a guess about their language; it can stop users and search engines seeing all versions. Consider links to the other language versions. | multi-regional doc |
| Scaled content abuse includes generating many pages through automated transformations such as translating, where little value is added. | Spam policies, https://developers.google.com/search/docs/essentials/spam-policies (2026-08-28) |
| Effort counts in quality: e.g. translating a poem by hand is high effort; auto-generating pages is low. | Creating helpful content, https://developers.google.com/search/docs/fundamentals/creating-helpful-content (2026-10-05) |
| A section about using robots.txt to block automatically translated pages was removed from the multilingual doc. | Docs changelog 2025-06-11 |
| `notranslate` (robots meta) stops Google offering a translated title/snippet for results in another language; otherwise Google may translate them and serve the page via Google Translate. | Robots meta tag, https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag (2026-03-24) |

## 7. Related rules from other docs

| Google says | Source |
|---|---|
| Separate mobile URLs: mobile hreflang points to mobile URLs, desktop hreflang to desktop URLs. | Mobile-first indexing, https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing (2025-12-10) |
| Site moves: update hreflang annotations to the new URLs. | Site moves with URL changes, https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes (2026-08-20) |
| Structured data: `addressCountry` uses ISO 3166-1 alpha-2; phone numbers should include country and area code; `priceCurrency` uses ISO 4217. | Organization / LocalBusiness / Event structured data docs |
| Regional differences in Search features (aggregator units, supplier units, carousels available only in some countries) are now documented. | Docs changelog 2026-09-08 (page not fetched; check before promising a feature in a market) |
| The International Targeting report in Search Console is deprecated; references were removed, the rest of the international guidance still applies. | Docs changelog 2022-08-24 |
| Search Console Performance can be grouped and filtered by country. | Performance report help, https://support.google.com/webmasters/answer/7576553 |
| From 2026-08-30, site reputation abuse manual actions don't apply to searches inside the EEA (the affected section may instead be separated to rank on its own over time); outside the EEA they still demote the affected section. Sites serving the EEA should read the update. | Search Central blog, "Update to the site reputation policy", 2026-08 (`googledocs/blog-2026-08-update-site-reputation-policy.md`) |

## 8. Google Search Central videos (rank below the docs)

- "3 Tips for International Websites" (Martin Splitt, 2024-10-15): pick ccTLD, subdomain or subfolder; hreflang via HTML, headers or sitemap; valid codes; return links; self-reference; visible switcher links; no forced redirects; only launch locales you'll properly support, not weak machine translations.
- "How Browsers Really Parse HTML" (Splitt and Illyes, 2026-02-26): any non-metadata element in the `<head>` (image, iframe, text, a script that injects one) closes the head early; hreflang and canonical tags after it land in the body and Google ignores them. Put critical tags early and check the rendered DOM.
- "Figuring out finicky 404s" (SEO Fairy Tales, 2022-12-13): geo-personalised pages that were empty for the crawler's location became soft 404s; a default (national) fallback for everyone fixed it.
- "The effect of quality on Search" (Search Off the Record, 2023-09-19): have humans review machine translations before publishing.
- "What can you actually put in a URL?" (2026-10-14): IDNs are allowed (stored as Punycode); UTF-8 paths work but show percent-encoded when shared.
- "Are websites getting fat?" (2026-03-30): during the mobile-first switch Google saw many m-dot sites missing hreflang and other metadata compared with desktop; keep parity.
- Second pass (video notes batches 8-33, 2019-2026): x-default is also a canonical hint (Allan Scott, 2024); HTML/header hreflang is processed sooner than sitemap hreflang, Google ignores `lang` and Content-Language, "language demotion, country promotion" and subfolders vs subdomains make no difference (Gary Illyes, 2024); hreflang between unrelated languages is low priority (Illyes and Mueller, 2021); a head `<noscript>` iframe broke hreflang (Grimm and Splitt, 2022); a second TLD with the same content gains nothing (2025); don't geo-redirect or geo-block (Mueller, 2022, 2024). Details and ids in `techniques.md`.
