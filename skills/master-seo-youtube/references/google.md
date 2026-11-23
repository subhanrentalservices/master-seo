# What Google's documentation says about video

Short paraphrases of Google Search documentation fetched 2026-10-26, with the page URL and its "last updated" date (support.google.com and blog pages show no last-updated date; the post date is given). This is the referee for every technique in this skill. Re-check the live page before acting on anything time-sensitive.

---

## 1. Video SEO best practices
https://developers.google.com/search/docs/appearance/video (last updated 2025-12-18; overhauled 2024-08-23)

- **Where videos appear**: main results, Video mode (Videos tab), Google Images, Discover.
- **Help Google find videos**: the normal technical requirements apply. Google finds videos in `<video>`, `<embed>`, `<iframe>` or `<object>`. Don't load videos via URL fragments. If JS injects the video, it must appear in the rendered HTML in URL Inspection. With a media API (e.g. Media Source API), still inject the video container if the API call fails. Don't rely on user actions (swipe, click, type) to load the video. Metadata via structured data, video sitemaps or Open Graph helps.
- **Indexing requirements**: the watch page must be indexed; the indexed watch page must be "performing well in Search" before its video is considered (an indexed page doesn't guarantee an indexed video); the video must be embedded on a watch page; not hidden behind other elements (use paywall structured data if gated); a valid thumbnail at a stable URL.
- **Supported video files**: 3GP, 3G2, ASF, AVI, DivX, M2V, M3U, M3U8, M4V, MKV, MOV, MP4, MPEG, OGV, QVT, RAM, RM, VOB, WebM, WMV, XAP. Data URLs not supported.
- **Stable URLs**: one unique stable thumbnail URL per video; stable video file URLs are needed for key moments and previews. You may serve `contentUrl` only to verified Googlebot.
- **Watch page**: a page whose main purpose is to show one video (video landing page, episode player, news video page, sports highlight, event clip). **Not** watch pages: a blog post reviewing an embedded video, a product page with a 360 video, a category page listing several equal videos, a movie review with a trailer. Each watch page needs a title and description unique to the video. The same video may also sit on non-watch pages; those can still appear as a text result and as a Google Images result with a video badge.
- **Third-party players (YouTube, Vimeo, Facebook)**: Google may index the video on your page and on the platform page; both can appear. Still add structured data to your watch page; it may go in a video sitemap; ask the host whether Google may fetch the file for more features.
- **Which URL is which**: watch page = sitemap `<loc>`; player URL = `embedUrl` / `<video:player_loc>` (usually the iframe `src`); file URL = `contentUrl` / `<video:content_loc>`.
- **Thumbnail**: if Google can fetch the file it may generate one; set your own via `<video poster>`, `<video:thumbnail_loc>` / `<media:thumbnail>`, `thumbnailUrl`, or `og:video:image`, using the same URL in all of them. Formats BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; minimum 60x30 px, larger preferred; crawlable by Googlebot and Googlebot-Image (not robots.txt-blocked, no login); at least 80% of pixels with alpha > 250.
- **Consistent, unique data**: structured data must match the video and other metadata; unique `thumbnailUrl`, `name`, `description` per video.
- **Features are not guaranteed** for any markup.
- **Video previews**: Google picks a few seconds if it can fetch the file; cap with `max-video-preview`.
- **Key moments**: Google auto-detects segments; it prioritises moments you set (structured data or YouTube description). Own player/platform: `Clip` (all languages) or `SeekToAction` (English, Spanish, Portuguese, Italian, Chinese, French, Japanese, German, Turkish, Korean, Dutch, Russian). YouTube-hosted: timestamps and labels in the YouTube description (all languages). Opt out completely with `nosnippet`.
- **LIVE badge**: `BroadcastEvent` structured data.
- **Allow fetching**: don't block the streaming/file URL with noindex or robots.txt; stable URL; provide `contentUrl`; both the page host and the streaming host need enough capacity and must meet technical requirements; verify CDN space in Search Console for crawl-error notices. Google never exposes the file directly; clicks land on your site.
- **Remove a video**: fastest = removal request for the watch page, which must then 404, be noindexed or require auth (each embedding page needs its own request). Or return 404 (HTML may still show), add `noindex`, or set an expiry (`expires`, `<video:expiration_date>`, `unavailable_after`). A past expiry removes the video result; the page may remain as a text result. Don't set expiry for videos that don't expire.
- **Restrict by country**: `regionsAllowed` or `ineligibleRegion` (ISO 3166-1 codes); sitemap `<video:restriction relationship="allow|deny">` (one per video).
- **SafeSearch**: label explicit content appropriately.
- **Monitor**: Video indexing report; Video rich result report; Performance report "Videos" search appearance filter.

## 2. Video structured data
https://developers.google.com/search/docs/appearance/structured-data/video (last updated 2026-09-24)

- Markup influences description, thumbnail, upload date and duration shown, and helps Google find the video. Features: LIVE badge (BroadcastEvent, any public live-streamed video; use the Indexing API) and key moments.
- **Steps**: add required properties; follow guidelines; Rich Results Test (fix critical errors); deploy a few pages and check with URL Inspection; request recrawl; submit a sitemap.
- **Guidelines**: Search Essentials, general structured data guidelines and video indexing requirements apply; markup outside guidelines can draw a manual action.
- **LIVE badge guidelines**: no vulgar language in markup; call the Indexing API when the video goes live, when it stops and the markup has `endDate`, and on any markup change. The Indexing API only supports livestream videos (for video).
- **YouTube timestamp best practices**: format `[hour]:[minute]:[second]` (hour optional); label on the same line; each timestamp on a new line; timestamp linked to that point; label at least one word; chronological. Google may enable key moments from the description automatically, but prefers explicit timestamps. YouTube Chapters have extra YouTube rules (support.google.com/youtube/answer/9884579).
- **Clip / SeekToAction guidelines**: the video must deep-link to a point other than the start (e.g. `?t=30`); VideoObject only on a page where users can watch the video; total duration at least 30 s; required VideoObject properties present; Clip: no two clips on the same video and page share a start time; SeekToAction: Google must be able to fetch the video files.
- **VideoObject required**: `name` (unique), `thumbnailUrl` (unique; thumbnail rules), `uploadDate` (ISO 8601; give a timezone or Googlebot's timezone is assumed).
- **VideoObject recommended**: `contentUrl` (preferred: most effective for fetching; must be the file bytes, not the page), `creator` or `author` (Person/Organization with `name` or `alternateName`, and `url`), `description` (unique; HTML ignored), `duration` (ISO 8601, e.g. `PT00H30M5S`), `embedUrl` (player URL, not the page; alternative when no `contentUrl`), `expires`, `hasPart` (Clip), `ineligibleRegion` or `regionsAllowed`, `interactionStatistic` (`InteractionCounter` with `WatchAction`, `LikeAction`, `CommentAction` or `ShareAction` and `userInteractionCount`; preferred over `interactionCount` since Oct 2019), `publication` (BroadcastEvent).
- **BroadcastEvent** (for the badge): `publication`, `publication.isLiveBroadcast: true`, `publication.startDate`, `publication.endDate` (required once the stream ends; give an approximate one in advance if unknown).
- **Clip**: required `name`, `startOffset` (seconds), `url` (same URL path as the video + time parameter); recommended `endOffset`.
- **SeekToAction**: `potentialAction` with `target` = page URL with `{seek_to_second_number}` placeholder and `startOffset-input` = `required name=seek_to_second_number`. Use Clip instead if you want to choose the moments yourself.
- **Monitor**: rich result status report after first deploy and after template changes (rising invalid items = broken template; falling valid items without rising invalid = markup removed); Performance report; Search Console API.

## 3. URL Inspection: video indexing
https://support.google.com/webmasters/answer/9012289 (support page; no date shown)

- Shows a "Video indexing" section when a video is detected. Only one video can be indexed per watch page. Statuses: Video indexed / Video not indexed. The live test reports only that a video is detected, not whether it's indexed.
- Reasons and fixes:

| Reason | Fix |
|---|---|
| Video isn't on a watch page | Make a dedicated watch page, or accept text/Images results. If the page really is about one video, confirm it's in the rendered HTML and move the container higher in the HTML; paywall markup if gated |
| Cannot determine video position and size | Load the player at its real size and position on page load, no click needed (click-to-play screenshots/facades cause this) |
| MRSS failure | Use schema.org markup instead |
| No thumbnail URL provided | Provide one via structured data, sitemap or mRSS; make sure no other HTML tag gives a different thumbnail; same title, thumbnail and video URL in every source |
| Unsupported thumbnail format / Invalid thumbnail size / Invalid thumbnail | Supported format and extension; >= 60x30 px; follow guidelines |
| Thumbnail blocked by robots.txt / could not be reached | Unblock or host elsewhere; no login; URL still live |
| Thumbnail is transparent | At least 80% of pixels with alpha above 250 |
| Thumbnail could not be crawled due to hostload | Server at Google's crawl capacity; see crawl budget |
| Video not processed / not processed yet | Use stable URLs; wait a few days if "yet" |
| Video not found on host service | Video missing or private on the host; fix the ID/URL |

## 4. Robots meta tag and snippet controls
https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag (last updated 2026-03-24)

- `nosnippet`: no text snippet or video preview (a static thumbnail may still show); applies to web search, Images, Discover, AI Overviews and AI Mode and stops the content being a direct AI input.
- `max-video-preview:[n]` seconds; `0` = static image at most; `-1` = no limit; applies to web, Images, Videos, Discover.
- `indexifembedded` with `noindex`: content may be indexed when embedded in another page via iframe (the Vimeo case study used this for player pages).
- `unavailable_after:[date]`: page drops from results after that date.
- Use `X-Robots-Tag` HTTP header for non-HTML files such as video files.

## 5. Mobile-first indexing: videos
https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing (last updated 2025-12-10)

- Don't use video URLs that change on every load; supported formats in supported tags; the same video structured data on mobile and desktop; place the video where it's easy to find on mobile ("it might harm the video's ranking if users need to scroll down too much"). Prioritise VideoObject among structured data types on mobile.

## 6. Search Console reporting
- Performance report (https://support.google.com/webmasters/answer/7576553): Search type filter = Web (text-based or multimodal), Image, **Video** (Videos tab traffic), News. The "Videos" **search appearance** filter measures video results (per Video SEO best practices).
- Generative AI performance reports (blog, 3 Jun 2026; all sites from 31 Aug 2026): impressions, pages, countries, devices, dates for AI Overviews, AI Mode and Discover AI features; this data is also inside the main Performance totals.
- Web multimodal search type (blog, 24 Sep 2026): traffic from Lens, Circle to Search, image uploads and Chrome "Search this image".
- Analyze social and video platform content in Search Console (docs changelog, 29 Jul 2026): new guide for creators on how their social/video platform content performs on Google Search. The guide page itself was not in the fetched set; claude-seo describes it as adding a verified YouTube channel as a Search Console property.
- Core updates / traffic-drop debugging pages: analyse Web, Images, Video and News search types separately when diagnosing drops (core-updates.md, last updated 2025-12-10; debugging-search-traffic-drops.md, 2025-12-10).

## 7. AI features
- AI optimization guide (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide, last updated 2026-07-10): support text with high-quality images and video; "if you're already following our image SEO best practices and video SEO documentation, you're already optimizing for generative AI search". Pages must be indexed and snippet-eligible, and the site included in Search generative AI features in Search Console. Myths to ignore for Google Search: llms.txt and other AI files or special markup, chunking, rewriting for AI, inauthentic mentions (blogs, videos, forums), over-focusing on structured data. Measure with the Generative AI performance report. Be wary of third-party tools claiming internal Google metrics.
- AI features and your website (https://developers.google.com/search/docs/appearance/ai-features, last updated 2025-12-10): support textual content with high-quality images and videos where applicable.
- Succeeding in AI search (blog, 21 May 2025): multimodal searches; support text with images and video.

## 8. Quality, spam and generative AI
- SEO Starter Guide (https://developers.google.com/search/docs/fundamentals/seo-starter-guide, last updated 2025-12-10): create high-quality video, embed it on a standalone page near relevant text, write descriptive titles and descriptions.
- Creating helpful content (last updated 2026-10-05): "well-produced video" is an example of talent/skill in main content.
- Spam policies (https://developers.google.com/search/docs/essentials/spam-policies, last updated 2026-08-28): scaled content abuse includes sites dedicated to embedding or compiling videos or other media from other sites without substantial added value.
- Using generative AI content (last updated 2026-10-01): allowed if it adds value; fact-check everything including metadata; give users context on how content was made; Merchant Center requires IPTC `TrainedAlgorithmicMedia` metadata on AI-generated product images.
- General structured data guidelines (last updated 2026-07-10): don't mark up content that isn't visible; link related items (e.g. a recipe and its video) with nesting or `@id` so Google knows they belong together; include the main type of the page as well as Video.
- Title links (last updated 2025-12-10): include words like "video" in the title only if the page really contains one.
- Core Web Vitals (last updated 2025-12-10): LCP within 2.5 s, INP under 200 ms, CLS under 0.1.
- Sitemaps overview (last updated 2025-12-10): sitemaps help with rich media; a video entry can give running time, rating and age rating; mRSS feeds can describe video.
- Site moves (last updated 2026-08-20): move embedded video URLs like other content.
- Google crawlers overview (changelog 16 May 2024): `GoogleOther-Video` fetches video bytes for research and development (not Search indexing).

## 9. Changelog entries about video (docs changelog, https://developers.google.com/search/updates, last updated 2026-10-23)

| Date | Change |
|---|---|
| 2026-09-24 | `creator` (or `author`) documented for VideoObject; `interactionStatistic` types listed |
| 2026-07-29 | Guide to analysing social and video platform content in Search Console |
| 2026-06-05 | Guidance on third-party SEO tools and advice |
| 2026-06-15 / 2026-05-08 | FAQ rich result docs removed / deprecated (no longer shown from 7 May 2026) |
| 2026-05-15 | AI optimization guide published (incl. video tips, AEO/GEO myths) |
| 2025-09-09 | Learning Video (and other retired types) docs removed; Search Console support ended |
| 2025-06-12 | Learning Video phased out of results (blog) |
| 2024-09-10 | VideoObject accepts `ineligibleRegion` |
| 2024-08-23 | Video SEO docs overhauled: indexing criteria, watch page section |
| 2024-05-16 | GoogleOther-Video crawler introduced |
| 2024-04-17 | Video carousel (limited access) docs removed; markup can stay |
| 2023 (Nov 1) | Recommend time + timezone in video dates |
| 2023 | `description` moved from required to recommended |
| 2023 (Jan 25) | Vimeo case study: `indexifembedded` + `noindex` |
| 2022 (May 22) | Thumbnail transparency rule (80% alpha > 250) |
| 2022 (May 6) | Deprecated video sitemap tags removed from docs |
| 2021 (Nov 2) | Recommend a dedicated page per video |
| 2021 | SeekToAction documented; key moments clarified (auto-detect, Clip, SeekToAction) |

## 10. Google Search Central videos (docs/learning/google notes)
- Google Trends for SEO (2024-09-25, Waisberg/Jacobi): switch the property to YouTube Search to plan video topics, titles and descriptions; YouTube demand can be the opposite of web demand; Trends is relative (0-100), pair it with a volume source.
- Google Trends brand monitoring (2024-10-10): repeat related-query checks with the YouTube Search property.
- Page speed quick wins (2023-11-29, Martin Splitt): for videos use `preload` settings and a poster image as placeholder; lazy-load off-screen iframes.
- Technical SEO for developers (2021-05-18, John Mueller): Clip markup (label, start time, timestamped URL) or SeekToAction for key moments; JSON-LD preferred.
- Search Console Performance training (2025-12-02/04): check the Video search type and Video tab separately from Web.

## 11. Second pass (checked 2026-10-27 against video notes batches 8-32)
- Video best practices: if you protect files against bad actors, verify Googlebot before serving the stable file URL (links to "Verifying Googlebot": reverse/forward DNS or published IP ranges). Watch-page criteria date from the 2024-08-23 overhaul; the dedicated-page recommendation from 2021-11-02. Google's fetched docs give no 2023 date for the "main content" rule.
- URL Inspection help: the current reason label is "Video isn't on a watch page" ("A watch page's main purpose is to show a user a single video").
- Video structured data: Clip and SeekToAction are the routes "if your video is embedded on your web page or you're running a video platform"; YouTube-hosted video uses the YouTube description.
- robots.txt introduction: robots.txt can keep image, video and audio files out of Google Search results (it doesn't stop others linking to them).
- Docs changelog: 17 Mar 2022, SafeSearch docs added "allow Google to fetch your video content files"; 19 Nov 2025, the website Follow (RSS) feature removed from Discover; 16 Sep 2026, guide to adding a Search profile badge to a website.
- Google Search Central videos used (2019-2026): Danielle Marshak "Cats, muffins and more: Videos in Search" (2022); Danielle "Video best practices" and "Video Key Moments" (2021); Lazy loading demystified (2025); John Mueller Search news Q4 '25, Q2 '26, Q4 '26 (platform properties, Search profiles, Discover); Gary Illyes on blocking content (2022). Details and credits in techniques-2.md.
