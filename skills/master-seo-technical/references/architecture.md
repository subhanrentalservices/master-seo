# Site architecture and information architecture (technical side)

What this file covers: page hierarchy, URL policy, navigation crawlability, breadcrumbs, pagination, orphan control and the per-site-type skeleton. Planning deliverables (visual sitemaps, nav specs, Mermaid diagrams) go to `marketing-skills:site-architecture`; internal-link campaigns to master-seo-links; new page decisions at scale to master-seo-strategy. Sources: Google docs (link best practices 2025-12-10, URL structure 2026-10-21, SEO starter guide, crawl budget, lazy-loading/infinite scroll, mobile-first indexing, docs changelog), Google Search Central videos (How Google Search crawls pages 2024; How to use internal linking 2024; What can you actually put in a URL? 2026), marketing-skills (site-architecture, seo-audit), claude-seo, Ahrefs/Backlinko videos (E1 ids in techniques.md).

## Rules
1. **Every important page is linked** from at least one other indexable page with an `<a href>` and descriptive anchor text, and is reachable from the home page through navigation (Google). Sitemaps don't replace links.
2. **Depth**: keep money and hub pages within about 3 clicks of the home page (practitioner heuristic, not a Google rule). Measure click depth in the crawl.
3. **Hubs**: category/hub pages that Google recrawls often should link new pages (Google: new URLs are mostly discovered from known pages).
4. **Topical directories**: group related content under one path segment (`/services/`, `/guides/`) so users and crawlers see sections (Google starter guide). Subdomain vs subfolder is an operational choice; prefer subfolders for shared navigation and simpler management, but don't claim a ranking rule (marketing-skills conflict resolved).
5. **Navigation is crawlable on mobile**: header/footer/menu links exist as `<a href>` in server HTML on the smartphone render; no links only inside JS click handlers; same links on mobile and desktop (Google mobile-first).
6. **Not too many links**: no magic number; "if you think it's too much, it probably is" (Google). Avoid chains of adjacent links with no context.
7. **Breadcrumbs** mirror the URL path and link each level; BreadcrumbList markup is optional (rich result desktop-only since Jan 2025).
8. **Pagination**: page 2+ crawlable, linked with `<a href>`, self-canonical; infinite scroll also available as paginated URLs; no `noindex` on deeper pages. Give important items other internal paths too, so they don't sit only on page 5 (Google video: Illyes, 2024).
9. **Faceted/filter URLs**: decide which few combinations deserve indexable pages; block the rest (robots.txt patterns or non-link controls); never internal nofollow (techniques B11).
10. **Home page and top hubs are recrawled most often** (every few days or more): link new or changed pages from them; changes deep in the site show up later. A home-page redesign that drops a "latest" feed changes crawl depth for the whole site: treat it like a small migration (Google videos: Google, 2018; Carter, 2022; Illyes, 2024).

## URL policy (testable)
| Rule | Source |
|---|---|
| Lowercase only; uppercase variants 301 to lowercase (URLs are case-sensitive) | Google URL structure; marketing-skills |
| Hyphens between words, no underscores (Google reads `a_b` as one word), no joined words | Google URL structure; Google video 2026 |
| One trailing-slash convention used identically in links, canonicals, sitemaps, hreflang | marketing-skills; claude-seo |
| Readable words, audience language, percent-encode non-ASCII in hrefs | Google URL structure |
| Parameters only with `=` and `&`; as few as possible; never for primary content; no session IDs | Google URL structure; claude-seo |
| No `#` fragments to load different content (History API instead) | Google URL structure, JS SEO |
| Root-relative or absolute internal links (parent-relative `../` can spawn infinite URLs) | Google URL structure |
| No dates in new blog paths (editorial preference: dated URLs are awkward to refresh; Google says dates don't affect crawling, indexing or ranking); flag URLs over ~100 characters (heuristic; length isn't a ranking factor, it only matters when Google picks among duplicates) | marketing-skills; claude-seo; Google videos 2021 |
| Local-language words, non-Latin characters and IDNs are fine; avoid spaces and commas; don't restructure existing URLs just for hyphens vs underscores or extensions | Google videos: Mueller, 2018 and 2021; Fox, 2022 |
| Case and trailing slash create different URLs: link one form, canonicalise it, write robots.txt rules for the exact case | Google video: Mueller, 2021 |
| User-relevant state lives in the URL: a findable tab or modal gets its own URL; infinite scroll updates the URL per page and loads that position directly | Google videos: Splitt, 2019 |
| Don't rename ranking URLs for keywords; 301 if unavoidable | Ahrefs (aUR1e8vO55A); Google video 2026 |

## Skeletons by site type (starting points, not templates to clone)
- **Local service business**: Home > Services (one page per real service) > About/Contact > Guides/blog. 1-2 levels. Location pages only for real, distinct locations; header with ~5 items and the call/booking action visible outside the mobile menu (marketing-skills nav guidance).
- **SaaS**: Home > Product/Features > Solutions (by use case or audience) > Pricing > Docs (own section or host, deliberate robots.txt) > Blog/Resources > Integrations. App/login areas outside the indexable tree.
- **Content/blog**: Home > Topic hubs (in nav) > Articles; author pages; tag archives off unless curated.
- **E-commerce**: Home > Category > Subcategory > Product; products reachable through category pages (not only search); filters per rule 9.
- **Affiliate**: Home > Category hubs > Reviews/Comparisons > Buying guides; disclose and qualify affiliate links (`rel="sponsored"`).

## Audit steps
1. Crawl from the home page with JS rendering matching the site; export depth, inlinks, outlinks, status, indexability.
2. Join with sitemap URLs and GSC pages with impressions: list orphans (known but not linked) and pages deeper than 3.
3. Check navigation in the mobile render (Lighthouse/DevTools device mode or URL Inspection rendered HTML).
4. Test the URL policy rules against the crawl list (regex for uppercase, underscores, params, double slashes, length).
5. For each fix, give the source page and anchor text to add; log it (`seo-auditor.mjs log <id> <date> links "..." <urls>`).
6. Restructures that change URLs or navigation are owner decisions: hand a plan (old URL > new URL map, nav before/after) to the owner first.
