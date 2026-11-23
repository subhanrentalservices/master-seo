# Images for content pages

Working detail for SKILL.md step 8 (techniques D9, R1-R5). Content-side image SEO from Google's image SEO best practices (updated 2026-03-02), the SEO starter guide, link best practices and gen-AI guidance, plus Google Search Central videos and claude-seo seo-images. Speed and Core Web Vitals detail (formats pipeline, CDN, caching, LCP tuning) belongs to `master-seo-technical`; image SERP research and file conversion can go to `claude-seo:seo-images`.

## 1. Discoverability (Google)
- Embed with `<img src="...">`, also when inside `<picture>`; Google doesn't index CSS background images. Important images must not be CSS backgrounds.
- Supported formats: BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; extension should match the file type.
- Responsive: `srcset` + `sizes`, or `<picture>` with `<source>` elements, always with an `<img src>` fallback.
- Same image, same URL everywhere on the site (lets Google cache it).
- Image sitemap only for images Google can't find otherwise; it may list CDN URLs (verify the CDN domain in Search Console).
- Inline data URIs only for tiny images (they bloat the HTML).

## 2. Describe the image (Google)
- **Alt text**: describe what the image shows in the context of the page ("Dalmatian puppy playing fetch", not "puppy dog pups puppies"). Keywords only where they truly describe it; keyword lists are stuffing. Decorative images `alt=""`. For inline SVG use `<title>`. Alt text on a linked image works as its anchor text, so never leave linked images without alt.
- claude-seo heuristic: 10-125 characters.
- **File names**: short and descriptive (`blue-ceramic-teapot-side.jpg`, not `IMG00023.JPG`); lowercase, hyphens.
- **Placement**: next to the text it illustrates; captions and nearby text help Google understand it.
- Quality: sharp, clear photos; Google says high-quality images appeal more in thumbnails and Discover.

## 3. Preferred preview image (Google, section added March 2026)
- Set `og:image`, or schema.org `primaryImageOfPage` on WebPage, or `image` on the main entity (Article, Product).
- Choose an image that represents the page; not the logo; not an image with lots of text; no extreme aspect ratio; high resolution.
- Discover needs large images (see Google's Discover documentation; master-seo-measurement for Discover reporting).
- Add `og:image:alt`, and width and height where the platform uses them.

## 4. Honesty rules
- Real work, premises, products, staff and customers are shown only in genuine photos, with customer consent where people or their property appear.
- Stock photos never presented as your own work.
- AI-generated or AI-edited images only as clearly labelled illustrations, with IPTC `DigitalSourceType` set (`trainedAlgorithmicMedia` for fully generated; `compositeWithTrainedAlgorithmicMedia` for edits). Merchant Center requires this metadata for AI product images. Never generate "before/after" or "our team" images.
- IPTC creator, credit and copyright fields can be shown by Google Images; EXIF camera data and IPTC keywords are not used for ranking (claude-seo). WebP carries XMP rather than IPTC blocks.
- For licensable images: ImageObject `license` and `acquireLicensePage`, or IPTC licensor fields.

## 5. Performance basics (check, then hand off)
- `width` and `height` attributes (or CSS `aspect-ratio`) on every image to prevent layout shift (Google video, 2022).
- The hero/LCP image is never `loading="lazy"`; give it `fetchpriority="high"` or preload. Lazy-load below-the-fold images (`loading="lazy"`, `decoding="async"`). Don't flag JS lazy-loaders that remove `loading` on purpose as missing.
- Serve sized images (not 3000 px photos in 400 px slots) in WebP or AVIF with a JPEG fallback if needed; test quality settings visually.
- claude-seo size heuristics: thumbnails <50 KB (warn >100), content images <100 KB (warn >200), hero <200 KB (warn >300).
- Check with PageSpeed Insights ("properly size images", "efficient encoding", "defer offscreen images", LCP element) and field data (CrUX) before and after.

## 6. Checklist per page
- [ ] Every meaningful image is an `<img>` with descriptive alt; decorative ones `alt=""`
- [ ] Descriptive file names; images beside the relevant text
- [ ] `og:image` set to a representative, non-logo image
- [ ] Genuine photos for real work; AI illustrations labelled with IPTC metadata
- [ ] width/height set; hero not lazy-loaded; below-fold lazy-loaded; sizes reasonable
- [ ] No key text (headings, facts, menu items) only inside images; image-led pages have real text
- [ ] On accident, injury or medical topics, no graphic photo as the lead or preferred image

## 7. Image-led pages and media (Google video notes, second pass, 2026-10-27)
- **Decide first whether image search fits.** Do people search visually for what you offer, and which image per page represents it? Generic clip art brings no useful traffic. Make the page behind the image useful for the task (Google videos: John Mueller, 2020-2021; Francois Spies, 2019).
- **Image-led pages need text.** Comics, galleries and portfolios get a descriptive title, context (subject, location, conditions) and possibly a transcript, or they won't rank for niche searches (Google videos: John Mueller, 2022 and 2025).
- **Context.** The most important image near the top and tied to the main topic; captions and nearby text in the searcher's words; Google uses page content for image snippets and weighs page quality when ranking images; most image searches are on mobile (Google video: John Mueller, 2021).
- **Readable images.** Sharp, high resolution, no large logos or watermarks that make them hard to read; alt never empty on informative images and never junk words (Google videos: John Mueller, 2021; news-site training, 2023).
- **Stock photos** used as content are still content images, but won't outrank the original in Image Search (Google video: Martin Splitt and John Mueller, 2025). Never present them as your own work (section 4).
- **Roll out fixes on a sample first.** Change images on a sample of pages per section, check the result, then go site-wide (Google video: John Mueller, 2021).
- **Video beside text.** Spoken words useful, clear on-screen section headings, short clips next to long videos; a descriptive title, headings and captions near the video, and links to it from other pages; don't push the video far down behind a large ad on mobile (Google videos: Danielle Marshak, 2021-2022; mobile-first indexing, 2020). Video SEO detail: `master-seo-youtube`.
- **SafeSearch.** Sites mixing explicit and safe content label explicit pages (`<meta name="rating" content="adult">`) and keep them in a separate folder or subdomain, or the whole site may be filtered (Google video: Danny Weinberg and Emma Higham, 2023; Google's image doc links to the SafeSearch labelling page). Whether graphic but non-explicit photos (crashes, injuries) are blurred is not confirmed in Google's docs (claims.md section 9): avoid them as lead images anyway.
