# Drift monitoring after deploys

Purpose: catch SEO regressions introduced by deploys, CMS edits, plugin updates, tag managers and CDN/WAF changes before Google does. If the site already has a deploy health gate, compare its checks with this list and add what is missing rather than running a second system. The automated, scheduled side (alerts, dashboards) lives in master-seo-measurement; this file is the rule list. Sources: claude-seo (seo-drift: 17 comparison rules, URL normalisation), Google Search Central videos (Resolving rogue robots directives 2023; How Google Search indexes pages 2024; How Browsers Really Parse HTML 2026; Figuring out finicky 404s 2022), Google docs (robots.txt spec, crawler overview, canonical methods, Page indexing report, ranking updates dashboard, docs changelog Jul 2026), Ahrefs (qYE0AyBoCuY).

## 1. What to baseline (per key URL, one or two per template)
- HTTP status and final URL after redirects; redirect hop count.
- Response headers: `X-Robots-Tag`, `Link: rel=canonical`, `Content-Type`, cache headers.
- Raw HTML: `<title>`, meta description, meta robots (anywhere in the document), canonical, hreflang set, H1, H2 list, Open Graph tags, JSON-LD blocks (type list + hash), main-content hash (nav/footer excluded), HTML byte size.
- Parsed head: the list of elements that end up inside `<head>` after HTML5 parsing (detects head-closing).
- Rendered DOM (if the site uses JS): same fields, to catch JS that rewrites canonical/robots or removes content.
- Site-level: robots.txt body (from more than one edge/location if behind a CDN), sitemap URL list and count, favicon URL, the response to a random non-existent URL.
- Content correctness: for each key URL, one or two pieces of text that must be present (a 200 can still be broken).
- Performance: field CWV p75 per template (CrUX/PSI) and a Lighthouse median of 3-5 runs.
- Normalise URLs before matching: lowercase scheme/host, drop default ports, drop UTM/gclid, sort parameters, consistent trailing slash.

## 2. Rules
| Level | Change | Action |
|---|---|---|
| Critical | `noindex` added (meta, body meta, or header) on an indexable page | Revert now; URL Inspection live test |
| Critical | Status 2xx became 3xx/4xx/5xx, or redirect now chains/loops | Fix route/redirect; recrawl |
| Critical | Canonical removed or pointing to another URL | Restore self-canonical |
| Critical | Canonical/hreflang/meta now outside the parsed head (head closed early by an injected element) | Move tags to top of head; remove the injected element from head |
| Critical | robots.txt adds a disallow covering key paths, returns 5xx, or serves HTML | Revert; check GSC robots.txt report |
| Critical | Title or H1 removed; all JSON-LD removed | Restore template |
| Critical | Raw-HTML canonical differs from rendered canonical | Make JS leave the canonical alone (Google Dec 2025) |
| Critical | Canonical href empty, holds an unevaluated template variable (`$var`), or points every page at the home page | Fix the template; an empty href resolves to the site root (Google video: Allan Scott, 2024) |
| Critical | Random non-existent URL now returns 200, or error/maintenance views return 200 | Restore real 404/503 (soft errors cluster and are rarely recrawled) |
| Critical | Googlebot-UA fetch gets a challenge/captcha page, 403 or 4xx while browsers get 200 | Allow verified Googlebot at the CDN/WAF; blocking should be 503 (Google video: Splitt and Mueller, 2026) |
| Warning | robots.txt differs between CDN edges, or unknown directives/BOM appear | Purge and align edges; check the robots.txt report fetch time |
| Warning | Old fingerprinted JS/CSS URLs 404 within days of a deploy | Keep them until logs show Googlebot stopped requesting them (Google video: Splitt, 2020) |
| Warning | Rendered `<title>` differs from the server title (widget or script rewrites it) | Set titles server-side; load such widgets after interaction |
| Warning | Content-correctness probe fails (expected key text missing on a 200 page) | Treat as an incident: roll back first, then find the cause (Google video: Search SRE, 2024) |
| Warning | Title or description text changed; H1 more than 50% different | Confirm intended; log it |
| Warning | JSON-LD content changed; Open Graph removed | Validate in Rich Results Test; restore |
| Warning | HTML size grew past 2 MB, or main content/JSON-LD moved late in a large document | Trim inline CSS/JS/base64 |
| Warning | Field CWV p75 > 20% worse, or Lighthouse performance down 10+ points | Profile the release diff |
| Warning | Sitemap lost URLs, gained non-200/noindex URLs, or all lastmod values reset | Regenerate correctly |
| Warning | New third-party script touching `history.pushState`/`replaceState` | Check for back-button hijacking (spam policy, enforced 15 Jun 2026) |
| Info | New JSON-LD type added; H2 set changed; body hash changed | Note in the change log |

## 3. When to run
- After every deploy that touches templates, routing, headers, robots.txt, sitemaps, tag manager or CDN/WAF rules.
- Weekly on a schedule even without deploys (plugins, CMS users and ad scripts change things silently).
- Immediately when GSC shows: Crawl stats falling, Page indexing error spike, "No information is available for this page" snippets, or Security issues.

## 4. How long to wait before judging a fix
- Canonical changes: up to about two weeks for re-evaluation (Google clarified re-evaluation timing in its canonicalization troubleshooting guide, Jul 2026; claude-seo).
- GSC Validate fix: typically up to about two weeks.
- Removed `noindex`: until the page is recrawled (request indexing for key pages).
- Site moves: weeks for small/medium sites, longer for large ones.
- Ranking effects: compare 2+ weeks; check the Search Status Dashboard for a core/spam update rollout first and wait for it to finish.

## 5. Implementation options
- SEO Auditor: `node <skills>/master-seo/scripts/seo-auditor.mjs audit <id> --wait`, then `issues <id>` and `changes <id>`; log each deploy with `log <id> <yyyy-mm-dd> technical "<summary>" <urls>`.
- claude-seo `seo-drift` (baseline / compare / history; SQLite) as an optional helper.
- No tools: a script that fetches the URL list with curl, saves headers + HTML, parses with an HTML5 parser (not regex) and diffs fields; robots.txt diff with any change monitor.
- Every Critical finding goes to the owner/developer with: URL, before, after, deploy time, and the one-line fix.
