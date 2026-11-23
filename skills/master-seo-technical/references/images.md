# Images: technical delivery checklist

Scope: how images are discovered, indexed, delivered fast and kept stable. Alt-text wording and image content strategy belong to master-seo-content; ImageObject/primaryImageOfPage markup details to master-seo-structured-data. Sources: Google docs (image best practices 2026-03-02, mobile-first indexing, robots meta tag, favicons 2026-08-28, docs changelog), Google Search Central videos (4 tips for faster images 2024; 3 ways to improve page speed 2023; How to optimize images for your ecommerce website 2022; Specify image dimensions 2022; Are websites getting fat? 2026), claude-seo (seo-images), Ahrefs/Backlinko videos (BrY6a-lsLp8, cFI_jRVOQZk). Thresholds marked "heuristic" are not Google numbers.

## Discovery and indexing (Google)
- [ ] Content images use `<img src>` (inside `<picture>` is fine). CSS `background-image` is not indexed.
- [ ] Every `srcset`/`<picture>` has an `<img src>` fallback; Google uses the fallback.
- [ ] Format is BMP, GIF, JPEG, PNG, WebP, SVG or AVIF; file extension matches the type.
- [ ] Image URLs are stable and identical across pages and mobile/desktop (no per-load tokens); same URL reused everywhere it appears.
- [ ] Image files and their folders are not blocked in robots.txt (unless deliberately kept out of Images).
- [ ] Images sit near related text on a relevant, indexable page; captions where useful.
- [ ] Descriptive alt on meaningful images (`alt=""` on decorative ones); inline SVG uses `<title>`; linked images' alt acts as anchor text.
- [ ] Short descriptive hyphenated filenames (`blue-hatchback-rear-bumper.jpg`, not `IMG_0023.jpg`).
- [ ] Optional image sitemap for images Google can't otherwise find; CDN host verified in GSC (images on a CDN hostname are normal).
- [ ] Every image that should rank sits on a crawlable landing page; images meant to rank individually get their own page, not a `#` lightbox URL; important text isn't baked into images (Google videos: Illyes, 2022; Mueller, 2025).
- [ ] Don't mass-rename image files for SEO (images are recrawled rarely; a rename can mess up image search for months); if URLs must change, 301 the old image URLs. rel=canonical isn't supported for images; sizes and crops are grouped automatically (Google videos: Mueller, 2021 and 2022).
- [ ] Preferred preview image set via `og:image` or schema.org `primaryImageOfPage`/main-entity `image`: relevant, high resolution, not a logo, not text-heavy, no extreme aspect ratio.

## Speed and stability
- [ ] LCP image: not lazy, `fetchpriority="high"` (or preload), correctly sized, compressed.
- [ ] Below-the-fold images: `loading="lazy"`, `decoding="async"`; never lazy-load anything visible on first paint.
- [ ] `width` and `height` (or CSS `aspect-ratio`) on every `<img>` and `<iframe>` (CLS).
- [ ] Served no larger than displayed: `srcset` + `sizes` (e.g. 400w/800w/1200w) or CDN resizing.
- [ ] Photos in AVIF/WebP with JPEG fallback via `<picture>`, or `Accept`-header negotiation at the CDN; SVG for icons/logos; no JPEG XL by default (claude-seo).
- [ ] Byte budgets (heuristic, claude-seo): thumbnails < 50 KB (warn > 100, critical > 200); content images < 100 KB (warn > 200, critical > 500); hero < 200 KB (warn > 300, critical > 700). Google's own docs site lints images over 1 MB (Google video, 2026).
- [ ] Long cache lifetimes on images; new URL (fingerprint) when the file changes.
- [ ] No base64 data-URI photos in HTML (they count toward Googlebot's 2 MB HTML limit).
- [ ] Animated GIF loaders/large GIFs replaced with SVG/CSS or video.
- [ ] Before reporting "not lazy-loaded", check for JS lazy-loaders (`data-src`, lazysizes, plugin markers) and test the rendered DOM. A loader that keeps the real URL only in `data-src` can stop the image being indexed: Google takes `src` (Google video: Splitt and Mueller, 2025).
- [ ] `<picture>` fallbacks work: disable AVIF/WebP in DevTools Rendering and confirm the image still loads (Google video: Chrome team, 2021).

## Metadata and controls
- IPTC creator/credit/copyright may be displayed by Google Images; EXIF camera data and IPTC keywords are not used (claude-seo).
- AI-generated or AI-edited images: IPTC `DigitalSourceType` (`trainedAlgorithmicMedia`, `compositeSynthetic`, `algorithmicMedia`, `compositeWithTrainedAlgorithmicMedia`); C2PA Content Credentials can surface in Search (Google changelog 2024). WebP carries XMP, not IPTC. Never use AI images to depict real work, premises, staff or customers.
- Licensable badge: ImageObject `license` + `acquireLicensePage`, or IPTC licensor fields (master-seo-structured-data).
- Keep images out of Google: `noimageindex` on the page, `X-Robots-Tag: noindex` on image responses, or robots.txt disallow for the files. Inline-linking opt-out: answer Google-referrer image requests with 200/204 and no body (Google says not cloaking).

## Favicon (Google, 28 Aug 2026)
- `<link rel="icon" href="...">` (also `shortcut icon`, `apple-touch-icon`) on the home page; one favicon per hostname (not per subdirectory).
- Square, at least 8x8 px, recommended larger than 48x48 px; formats listed: BMP, GIF, ICO, PNG, JPEG, PPM, TIFF. SVG is not on the list, and Mueller (Google video, 2026) confirmed Search and Discover don't support SVG favicons: ship an ICO or PNG even if an SVG icon exists.
- Stable URL; Googlebot-Image may crawl it and Googlebot the home page.

## How to check
1. Lighthouse/PSI: "Largest Contentful Paint element", "Properly size images", "Serve images in next-gen formats", "Image elements do not have explicit width and height", "Defer offscreen images" (names vary by Lighthouse version).
2. DevTools Network filtered to Img: transfer size, format, cache headers, priority.
3. Crawl export: image URL, bytes, alt, width/height attributes, lazy attribute, page.
4. URL Inspection > View crawled page: confirm image URLs appear in the rendered HTML.

## Video files (technical)
- Video file and thumbnail fetchable by Googlebot (supported format, 200, not robots-blocked); a blocked thumbnail can drop the page from video features. Stable file URLs; if access control is needed, serve a stable `contentUrl` to verified Googlebot (Google video: Danielle Marshak, 2021).
- Each video on its own public, crawlable watch page, not loaded only after clicks, tabs or logins; list videos in a video sitemap (Google video: Danielle Marshak, 2021).
- Priority for alt-text work: join the crawl's image list (URL, alt, page) with Search Console impressions and fix the most visible pages first (Google video: Mueller and Sassman, 2022).
