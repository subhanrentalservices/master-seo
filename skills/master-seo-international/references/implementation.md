# Implementation examples (minimal, own examples on example.com)

All examples use a site with three versions of a "pricing" page: generic English, UK English and German, plus a language selector at the root as the fallback. Adapt URLs from the locale map; never hand-type sets per page.

## 1. Locale map (single source of truth)

```csv
page_id,hreflang,url,canonical,status,translated,reviewed_by,last_synced
pricing,en,https://example.com/en/pricing/,https://example.com/en/pricing/,200,source,,2026-10-01
pricing,en-GB,https://example.com/en-gb/pricing/,https://example.com/en-gb/pricing/,200,yes,editor-uk,2026-10-03
pricing,de,https://example.com/de/preise/,https://example.com/de/preise/,200,yes,editor-de,2026-10-04
pricing,x-default,https://example.com/,https://example.com/,200,n/a,,
```

Rules: `url` = `canonical` for every row; status 200; a page missing in a locale has no row (it is left out of the set, not pointed at the locale's home page).

## 2. HTML (same block on all three pages)

```html
<head>
  <meta charset="utf-8">
  <title>Pricing</title>
  <link rel="canonical" href="https://example.com/de/preise/"><!-- self, differs per page -->
  <link rel="alternate" hreflang="en" href="https://example.com/en/pricing/">
  <link rel="alternate" hreflang="en-GB" href="https://example.com/en-gb/pricing/">
  <link rel="alternate" hreflang="de" href="https://example.com/de/preise/">
  <link rel="alternate" hreflang="x-default" href="https://example.com/">
  <!-- scripts after this point -->
</head>
```

Only the canonical line changes per page; the alternate block is identical. Put it before any script or tag-manager snippet that could inject an element and close the `<head>` early.

Set the document language and (for Bing) content-language per page:

```html
<html lang="de">
<meta http-equiv="content-language" content="de">
```

## 3. HTTP header (for a PDF in two languages)

```http
Link: <https://example.com/en/guide.pdf>; rel="alternate"; hreflang="en", <https://example.com/de/leitfaden.pdf>; rel="alternate"; hreflang="de"
```

Both PDFs return this same header. Check with `curl -sI https://example.com/de/leitfaden.pdf`.

## 4. XML sitemap (each version gets its own `<url>`, each lists all versions)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://example.com/en/pricing/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://example.com/en/pricing/"/>
    <xhtml:link rel="alternate" hreflang="en-GB" href="https://example.com/en-gb/pricing/"/>
    <xhtml:link rel="alternate" hreflang="de" href="https://example.com/de/preise/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://example.com/"/>
  </url>
  <!-- repeat the <url> block for /en-gb/pricing/ and /de/preise/ with the same four links -->
</urlset>
```

Large sites: one sitemap per locale (or section) plus a sitemap index; keep each file well under 50 MB uncompressed (alternates count toward size, not toward the 50,000-URL limit). The sitemap file must sit at or above the folders it lists.

## 5. Generating tags from the map (Node, no dependencies)

```js
// rows: parsed locale-map rows for one page_id
function hreflangTags(rows) {
  return rows.map(r => `<link rel="alternate" hreflang="${r.hreflang}" href="${r.url}">`).join("\n");
}
```

Run `scripts/hreflang-check.mjs` on the output pages before deploy.

## 6. Suggestion banner instead of a redirect

```html
<div id="locale-hint" hidden>
  <a id="locale-hint-link" href="https://example.com/de/preise/">Diese Seite auf Deutsch ansehen</a>
  <button type="button" id="locale-hint-close" aria-label="Close">×</button>
</div>
<script>
  // Suggest, never redirect. Equivalent URLs come from the page's own hreflang tags.
  (function () {
    try { if (localStorage.getItem("localeHintDismissed")) return; } catch (e) {}
    var want = (navigator.language || "").toLowerCase().slice(0, 2);
    var here = document.documentElement.lang.toLowerCase().slice(0, 2);
    if (!want || want === here) return;
    var alt = document.querySelector('link[rel="alternate"][hreflang^="' + want + '"]');
    if (!alt) return;
    var box = document.getElementById("locale-hint");
    document.getElementById("locale-hint-link").href = alt.href;
    box.hidden = false;
    document.getElementById("locale-hint-close").onclick = function () {
      box.hidden = true;
      try { localStorage.setItem("localeHintDismissed", "1"); } catch (e) {}
    };
  })();
</script>
```

The banner text should be in the suggested language; the content of the current page stays visible and unchanged.

## 7. Crawlable switcher

```html
<nav aria-label="Language">
  <a href="https://example.com/en/pricing/" hreflang="en" lang="en">English</a>
  <a href="https://example.com/en-gb/pricing/" hreflang="en-GB" lang="en-GB">English (UK)</a>
  <a href="https://example.com/de/preise/" hreflang="de" lang="de">Deutsch</a>
</nav>
```

Links go to the equivalent page, not the locale's home page. Language names in their own language; flags only for countries, not languages.

## 8. Structured data per locale (fragment)

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "url": "https://example.com/de/preise/",
  "inLanguage": "de",
  "name": "Preise"
}
```

Products: `offers.priceCurrency` as ISO 4217 (`EUR`, `GBP`). Organization/LocalBusiness: `address.addressCountry` as ISO 3166-1 alpha-2 and telephone with country code, only for real, owner-confirmed locations.

## 9. Quick manual checks

```sh
# Does the URL change with browser language? (should not redirect differently)
curl -sI https://example.com/ | grep -i -E "^(HTTP|location)"
curl -sI -H "Accept-Language: de-DE,de;q=0.9" https://example.com/ | grep -i -E "^(HTTP|location)"
# hreflang in the raw HTML
curl -s https://example.com/de/preise/ | grep -i -o '<link[^>]*hreflang[^>]*>'
```
