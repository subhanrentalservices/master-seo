# XML sitemaps: rules and audit steps

Sources: Google docs (sitemaps overview 2025-12-10, build and submit a sitemap 2026-07-08, Page indexing report, canonical methods 2026-07-10, robots.txt spec 2026-10-23, image best practices 2026-03-02, video best practices 2025-12-18), claude-seo (seo-sitemap, sitemap_discovery), marketing-skills (programmatic-seo). Google wins conflicts. Items marked "(claude-seo)" were not in the local Google copy; re-check Google's image/video/news sitemap pages before relying on them.

## Do you need one?
- Needed: large sites, new sites with few external links, lots of video/images you want in Search, Google News content.
- Optional: well-linked sites of about 500 indexable pages or fewer (Google). Still cheap to keep; Bing and IndexNow users benefit.
- A sitemap is a hint: no guarantee of crawling or indexing. It can't block crawling either, and leaving a URL out doesn't stop it being crawled (use 404/robots.txt to stop crawling, noindex or login to stop indexing). An HTML sitemap is a user aid and doesn't replace the XML one (Google videos: Waisberg, 2020; Mueller and Splitt, 2026).
- Keep the CMS-generated sitemap on; there is no downside. Natural links still beat sitemaps for discovery and scheduling (a link adds context; a sitemap only says a URL exists) (Google videos: Mueller, 2026; Illyes, 2024).

## Hard rules (Google)
| Rule | Value |
|---|---|
| Size per file | 50,000 URLs or 50 MB uncompressed, whichever first (gzip allowed; the limit applies uncompressed); split and use a sitemap index. Index files can't nest, but you can submit several index files |
| Encoding | UTF-8, XML entity-escaped values |
| URLs | Absolute, exactly as Google should crawl them (protocol, host, slash) |
| Location | Root covers the whole host; a sitemap in /dir/ covers only /dir/ unless submitted in GSC |
| What to list | Canonical URLs you want in results; one version of m-dot/desktop pairs (or annotate both) |
| `<lastmod>` | Used only if consistently and verifiably accurate; last significant change (main content, structured data, links), not copyright/footer |
| `<priority>`, `<changefreq>` | Ignored by Google |
| Order of URLs | Irrelevant |
| Formats | XML (most versatile), RSS 2.0/Atom 1.0 (recent URLs only; video via mRSS), text (one URL per line, `.txt`) |
| Cross-site | One sitemap may list several verified hosts (GSC route), or host each site's sitemap elsewhere and reference it from that site's robots.txt |

## Submit
1. GSC > Sitemaps (or Search Console API). Shows last read and processing errors. Submit every sitemap or index there even if robots.txt lists it: the report only shows submitted ones (Google video: Waisberg, 2020). The old ping endpoint was retired in 2023 (Google video: Mueller, 2023).
2. robots.txt: `Sitemap: https://host/path.xml` anywhere in the file, any number of lines, any host.
3. Feeds: offer an RSS/Atom feed of recent changes, submit it as a sitemap, link it in `<head>` with `<link rel="alternate" type="application/rss+xml" title="...">`, and use WebSub to push updates (Google videos: Mueller, 2021 and 2026).
4. Bing Webmaster Tools; IndexNow (key file `/<key>.txt`, POST changed URLs) for Bing, Yandex, Naver, Seznam, Yep. Google does not use IndexNow (claude-seo).
5. After a site move: submit both the old-URL and new-URL sitemaps; old indexed count should fall to zero, new rises (redirect warnings on the old one are expected).

## Audit steps
1. Discover: every `Sitemap:` line in robots.txt plus `/sitemap.xml`, `/sitemap_index.xml`; report declared-but-failing sitemaps separately (claude-seo).
2. Fetch each listed URL: flag non-200, redirects, noindex (meta or header), canonical pointing elsewhere, http or non-preferred host, parameters/UTM, fragments.
3. Compare with the crawl: indexable pages missing from the sitemap; sitemap URLs with zero internal links (orphans).
4. lastmod sanity: all identical, newer than the visible content, or changing on every build = flag (Google stops trusting it).
5. GSC: Page indexing filtered by "All submitted pages" and by each sitemap; read reasons, not totals. URL Inspection is the truth for single URLs (the Sitemaps report only shows counts).
6. "Couldn't fetch" isn't always technical: it can mean Google had no crawl capacity or little crawl demand for the host, which often reflects perceived quality (Google video: Mueller, 2026). A file with errors may still be partly read.
7. Large or templated sites (and even small ones with distinct sections): one sitemap per page type/template so indexation can be read per template (marketing-skills); small "key pages" sitemap to speed validation of fixes (Google Page indexing tip).

## Extensions
- **Image**: `<image:image><image:loc>`; image URLs may be on other hosts (CDN; verify the CDN host in GSC). Only `image:loc` remains supported; caption/title/geo_location/license tags stopped being used in August 2022 (confirmed by Google videos: Mueller, 2022; Mueller and Illyes, 2022; max 1,000 images per page entry per claude-seo). Where the same data exists in on-page structured data, prefer that: sitemaps are generated offline and go stale. Image/video sitemaps matter less now that Google finds media on pages more easily (Google video: Mueller, 2026).
- **Video**: watch-page `<loc>`, thumbnail, title, description, and content or player location; only videos on watch pages are indexed; keep video and thumbnail URLs stable. claude-seo: category, gallery_loc, price, tvshow and similar tags are dead.
- **News**: up to 1,000 `<news:news>` entries per file, only articles from the last 2 days (confirmed by Google video: Illyes, 2022), publication name/language, publication date, title.
- **hreflang** alternates in sitemaps: see master-seo-international.

## Common findings and fixes
| Finding | Fix |
|---|---|
| Redirected/404/noindex URLs listed | Regenerate from the list of live canonical URLs |
| Sitemap URL blocked by robots.txt or returns HTML error | Unblock; serve valid XML with 200 |
| lastmod = build time on every URL | Store real content-change dates |
| Canonical in sitemap differs from rel=canonical | Make them agree (Google: don't mix signals) |
| Thousands of thin template URLs listed | Remove from sitemap and decide index policy first (master-seo-strategy guardrails) |
| Verification file or cart/filter URLs listed | Remove; list only canonical, indexable URLs (Google video: Splitt, 2023) |
| Retiring a sitemap | Delete the file so it returns 404/410 (Google stops after some attempts) or use "Remove sitemap"; neither stops crawling of its URLs, and a remaining `Sitemap:` line keeps it discoverable (Google videos: Waisberg, 2020; Mueller, 2021) |
| lastmod bumped on every build | Google's crawl scheduling learns to ignore it (not spam, just ignored); store real content-change dates; Mueller (2026) supersedes Illyes' 2022 "lastmod isn't used" |
