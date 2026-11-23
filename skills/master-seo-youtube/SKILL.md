---
name: master-seo-youtube
description: "YouTube and video SEO operating procedure: Google video results, key moments, VideoObject/Clip/BroadcastEvent markup, watch pages, video indexing fixes, YouTube topic research, scripting, titles, thumbnails, chapters, promotion and measurement. Use for: YouTube SEO, video SEO, rank my video, video keywords, grow my channel, video not indexed, video rich results, key moments, chapters, embed video on my site, VideoObject, video sitemap, live stream badge, repurpose posts into video, YouTube ads, video for AI answers."
---

# Master SEO: YouTube and video

## 1. What this is

An operating procedure Claude runs end to end to win traffic from YouTube search and suggested videos, Google video results (main results, Videos tab, Google Images, Discover, key moments, LIVE badge) and AI answers. Two halves: the **YouTube half** (topics, scripts, uploads, channel, promotion) and the **Google half** (watch pages, indexing, structured data, Search Console).

Sources, in order of authority:
1. **Google Search documentation** (fetched 2026-10-26): Video SEO best practices, Video structured data, URL Inspection, robots meta tag, mobile-first indexing, AI optimization guide, spam policies, docs changelog. Paraphrased with URLs and dates in `references/google.md`. **Google wins every conflict.**
2. **Google Search Central videos** (Trends for YouTube, page speed, key-moments markup).
3. **Brian Dean (Backlinko) and Ahrefs videos**: the YouTube-side method (`references/techniques.md` T1-T44).
4. **claude-seo** (MIT, agricidaniel): video markup family, video sitemaps, YouTube Data API, Search Console platform properties.
5. **marketing-skills** (MIT, Corey Haines): AI-citation text layer, distribution half-lives, production tooling.
Where Google is silent, take the more conservative, evidence-backed position and say so. YouTube-platform rules (tags, chapters, cards) come from YouTube Help, not from Google Search docs; treat them as "check current YouTube Help".

## 2. Operating procedure

Run the phases in order. Each phase ends with a written output in one plan file per video or batch. Never skip phase G (log) or H (measure).

### Phase A. Diagnose (what exists, what's broken)
1. Inventory: list the channel's videos (YouTube Studio > Content, or YouTube Data API `channels.list` + `search.list` with an API key; claude-seo `youtube_search.py channel`) and every site page that embeds a video (crawl or `grep -ril "youtube.com/embed\|<video" <site>`).
2. For each site page with video, classify it: **watch page** (main purpose is one video) or **supplementary** (blog post, product page, service page with a video beside text). Only videos on watch pages can be indexed for video features (Google docs: Video SEO best practices; URL Inspection help).
3. Google side, free checks:
   - Search Console > Video indexing report: indexed vs not indexed, with reasons.
   - Search Console > Enhancements > Videos (Video rich result report): VideoObject errors.
   - URL Inspection on each watch page: "Video indexing" section (indexed / not indexed and the reason). The live test only says a video was *detected*, not indexed.
   - Rich Results Test on each watch page (renders JS; shows VideoObject parse).
   - Performance report: Search type = **Video** (Videos tab traffic) and, separately, Search type = Web + Search appearance = **Videos** (video results in main search).
   - PageSpeed Insights on pages with embeds (LCP under 2.5 s, INP under 200 ms, CLS under 0.1: Google docs, Core Web Vitals).
4. With the SEO Auditor running:
   ```
   node <skills>/master-seo/scripts/seo-auditor.mjs projects
   node <skills>/master-seo/scripts/seo-auditor.mjs report <id>
   node <skills>/master-seo/scripts/seo-auditor.mjs issues <id>     # schema/VideoObject, embeds, CWV
   node <skills>/master-seo/scripts/seo-auditor.mjs align <id>      # informational queries video could serve
   node <skills>/master-seo/scripts/seo-auditor.mjs serp <id>       # pages stuck under video features
   ```
   If it isn't reachable, use the free checks above plus Bing Webmaster Tools (its own video/URL inspection) and say "auditor not run".
5. YouTube side: Studio > Analytics per video (impressions CTR, average view duration, average % viewed, traffic sources, "YouTube search" terms, subscribers by video). If there is no access, write "not measured".
6. Output: a table per video/page: type (watch/supplementary), Google video status + reason, markup status, CWV, YouTube metrics, top problem.

Fix order: video indexing errors on watch pages > markup errors > missing watch pages for videos that deserve a Google video result > YouTube metadata of under-performing videos > new videos.

### Phase B. Fix Google video indexing (watch pages)
For every "Video not indexed" reason, apply the fix (full table in `references/google.md` §3):
- **Video isn't on a watch page**: either accept it (supplementary pages can still rank as a text result and appear in Google Images with a video badge) or build a dedicated watch page: one video as the main content, high in the HTML and near the top on mobile, unique `<title>` and meta description for that video, supporting text (summary, chapters, transcript).
- **Cannot determine video position and size**: the player isn't present on load (usually a click-to-play image/facade). On watch pages load the real player at its actual size on page load, with no user action.
- **Thumbnail problems**: supported format (BMP, GIF, JPEG, PNG, WebP, SVG, AVIF), at least 60x30 px (larger preferred), not robots.txt-blocked or behind login, at least 80% of pixels with alpha above 250, one stable URL per video, the same thumbnail URL in every metadata source.
- **Video not processed / not found on host service**: stable video and thumbnail URLs (no expiring CDN links), the video still public on the host, correct video ID. Test: fetch the page twice; `contentUrl`, `thumbnailUrl` and `<video src>` must not change (Google video: Danielle Marshak, 2022). Protected files: serve them only to Googlebot verified by reverse/forward DNS or Google's IP ranges (techniques T64).
- **Consent or click gates**: a player that loads only after a consent or play click is a user action; on a watch page that blocks indexing (conservative reading; T64). Facade/poster loading belongs on supplementary pages only.
- Other discoverability rules: use `<video>`, `<embed>`, `<iframe>` or `<object>`; no fragment identifiers (`#`) to load the video; no data URLs; if JS injects the player, confirm it appears in the rendered HTML in URL Inspection; with a Media Source API, inject the container even if the API call fails; same video and markup on mobile and desktop.
- Remember: the watch page must itself be indexed and "performing well in Search" before Google considers indexing its video; only one video is indexed per watch page.
- Output: list of pages changed, before/after status.

### Phase C. Markup (VideoObject family)
Add JSON-LD to each watch page (and optionally to supplementary pages that show the video). Prefer server-rendered JSON-LD; JS-generated markup works if tested (Google docs: JavaScript SEO basics).
- **Required**: `name` (unique per video), `thumbnailUrl` (unique, follows thumbnail rules), `uploadDate` (ISO 8601 **with timezone**, e.g. `2026-10-26T09:00:00+11:00`).
- **Recommended**: `description` (unique; no longer required since 2023), `duration` (ISO 8601, `PT4M12S`), `contentUrl` (the file bytes; the most effective way for Google to fetch the video) or else `embedUrl` (the player URL, e.g. `https://www.youtube.com/embed/<id>`; never the watch page URL), `creator`/`author` (Person or Organization with `name` and `url`; documented 24 Sep 2026), `interactionStatistic` (`WatchAction`, `LikeAction`, `CommentAction`, `ShareAction`; use real counts or omit), `expires` (only if the video really expires), `regionsAllowed` or `ineligibleRegion` (only if restricted), `hasPart` (Clip), `publication` (BroadcastEvent).
- **Key moments**: Google auto-detects segments; your own labels win.
  - YouTube-hosted: timestamps in the YouTube description (Phase E).
  - Your own player: `Clip` (`name`, `startOffset`, `url` with `?t=<seconds>` on the same URL path; `endOffset` recommended; no two clips with the same start) or `SeekToAction` (`target` with `{seek_to_second_number}`, `startOffset-input: "required name=seek_to_second_number"`; needs Google to fetch the video file; limited languages incl. English). Both need a video of at least 30 s and a page that can deep-link to a time.
  - For a YouTube embed on your page, use Clip only if your page itself seeks to `?t=`; otherwise rely on the YouTube description timestamps. Clip/SeekToAction and file-fetch rules cover your own pages; video platforms implement them on theirs (T69).
- **Live**: `publication` = `BroadcastEvent` (`isLiveBroadcast: true`, `startDate`, `endDate`; set `endDate` once the stream ends) and notify Google with the Indexing API when it goes live, when it ends and on markup changes (the Indexing API supports only livestream video, plus job postings).
- When a page has a main item (recipe, product, article) plus its video, nest the video or link them with `@id` so Google knows the video is about that item (Google docs: general structured data guidelines).
- Markup must describe the video that is visible on the page and match all other metadata (sitemap, OGP `og:video:image`, `<video poster>`).
- Validate: Rich Results Test (no critical errors), URL Inspection, then Request indexing. Watch the Video rich result report for rising invalid items after template changes.
- Drafting help: `marketing-skills:schema`, `claude-seo:seo-schema` (templates for VideoObject/Clip/SeekToAction/BroadcastEvent). Templates also in `references/techniques.md` T46-T47.

### Phase D. Choose and qualify topics (YouTube half)
1. Audience and objective: from real customers (calls, enquiries, surveys). One objective per video: Brand awareness, Education (default for business sites), Entertainment. Keep a narrow channel theme.
2. Candidates from: YouTube autocomplete (`seed *`, `* seed`); Studio "YouTube search" terms; Google Trends with property = **YouTube Search** (relative interest only, can be the opposite of web demand: Google Search Central video, 2024); competitor channels your size (Videos > Popular); your Search Console how-to queries (`align`/`decay` in the auditor); questions where AI answers cite videos; optional paid: Ahrefs YouTube-mode keywords, DataForSEO YouTube SERP (owner approves spend).
3. Qualify each topic:
   - Google it logged out. Video results/carousel/YouTube links = "double dip" (Google + YouTube). Articles only = YouTube-only value.
   - A video above the posts = make both a post and a video.
   - Search YouTube privately: format, typical length, ambiguous meanings.
   - Top 3 videos: views, title targeting, channel size and topical focus (YouTube Data API `videos.list`/`channels.list` gives stats, captions flag, top comments; DataForSEO subtitles give competitors' transcripts).
   - Prefer steady "search hits" over viral spikes.
4. Output: ranked shortlist with format, length range, angle, and whether a watch page on the site is planned.

### Phase E. Script, produce, upload
- **Key moments from the video itself** (T63): Google transcribes speech and reads on-screen text, so name each section aloud and show an on-screen heading at each section (Google video: Danielle Marshak, 2022).
- **Script** (T11-T15): hook in 10-15 s (Preview-Proof-Preview or Problem-Solution-Proof); say the target phrase and entity names aloud early; show each item on screen as you say it; each step an action-verb command with matching b-roll; speak each key answer as one complete statement (helps viewers and AI transcripts); match the ranking length, never pad; end with one specific comment question and a next-video pointer.
- **Produce** (T16-T17, T67): phone footage is fine; clean audio first; cut gaps; fresh-eyes pass; readable title cards; subtitles in the audience's languages; looping video with pause controls instead of GIFs for demos. Real footage of real work only, with consent from anyone shown. AI-made visuals are labelled illustrations.
- **Upload** (T18-T26):
  - Title: the searcher's phrase near the front, about 60 characters or fewer, one honest benefit; year only if current.
  - Thumbnail: custom, contrasting with the surrounding UI and with the thumbnails beside target suggested videos, big text of about 30 characters or fewer that doesn't repeat the title, no more than 3 focal points, true to the content.
  - Description: 1-2 opening sentences that summarise with the phrase; a short bullet list of what's covered; 100-200+ words; links to the matching page.
  - Timestamps in the description, Google format: `[h:]mm:ss Label` one per line, label on the same line with at least one word, chronological, each linked. YouTube chapters additionally need (per YouTube Help, check current rules) the first stamp at 0:00, at least 3 stamps and segments of at least 10 s. Phrase labels as the sub-questions people ask.
  - Corrected captions (upload the script; fix names auto-captions mangle).
  - Tags: phrase + 2-3 variants/misspellings; minimal effect, spend no time.
  - Cards mid-video, a 10-20 s end screen, a 4-5 video outcome playlist; pin a comment with the core answer as numbered steps.
- Output: completed upload checklist (§4).

### Phase F. Put the video to work on the site and promote it
- Decide per video: **watch page** (if a Google video result for this query matters) and/or **embed on the matching post/service/product page** (for users). Google allows the same video on both.
- Watch page build: video first in the main content (visible without scrolling on mobile), real player loaded on page load, poster/thumbnail at a stable URL, reserved width/height (CLS), unique title and meta description, summary + chapters + transcript text, VideoObject (Phase C), links to/from the related service or guide page.
- Supplementary embeds: a lightweight facade (thumbnail that loads the player on click) is acceptable here for speed, because these pages are not eligible for video indexing anyway; reserve the player's space; `loading="lazy"` on below-the-fold iframes; use `preload` and `poster` for self-hosted `<video>` (Google Search Central video, 2023). Re-check LCP/INP/CLS after embedding.
- Own site as home, platforms for reach (T66): platforms recompress and mix your work with unrelated posts; watch pages on your site control context and quality. Offer short clips beside long videos and text for how-to and product topics; Shorts can appear in Search at crawlable URLs (T65).
- Video sitemap (optional, less important now that Google finds media on pages; Google video: John Mueller, 2026): useful for self-hosted video or watch pages Google is slow to find. Each `<video:video>` needs `thumbnail_loc`, `title`, `description` and `content_loc` or `player_loc`; `<loc>` is the watch page. Drop deprecated tags (removed from Google's docs May 2022). mRSS also works; if Google reports "MRSS failure", switch to schema.org markup. `claude-seo:seo-sitemap` validates.
- Controls: `max-video-preview:<seconds>` (0 = static image, -1 = no limit) to cap previews; `nosnippet` opts out of previews, key moments and AI Overviews/AI Mode inputs (use sparingly); a separate player page can use `noindex` + `indexifembedded`; `X-Robots-Tag` for video files.
- Promote within 24-48 h: email, social, Community post, embed; reply to every comment; genuine full answers on forums where the topic has steady Google traffic (never bare links). Keep promoting across the format's half-life (YouTube videos: months to years; Shorts: days to weeks): 3-5 standalone posts, 2-4 clips, one email per flagship video (marketing-skills).
- Ask the owner before: collaborations, link-credit requests to sites that embed your videos, forum posting from brand accounts, any paid promotion.
- After publishing or changing site pages, submit the URLs (IndexNow for Bing etc.; URL Inspection > Request indexing for key watch pages).

### Phase G. Log every change
Record each change the day it goes live:
```
node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> schema "VideoObject + Clip on watch page" <url>
node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> new-page "Watch page for <video title>" <url>
node <skills>/master-seo/scripts/seo-auditor.mjs log <id> <yyyy-mm-dd> content "Embedded <video> on guide" <url>
```
Without the auditor, append the same line (date, kind, summary, URLs) to the project's change log file. YouTube-side changes (title/thumbnail swaps) go in the plan file with the date, because they move CTR.

### Phase H. Measure and iterate
- At 2-4 weeks and monthly per video: impressions CTR, average view duration, average % viewed, traffic source split (search vs suggested vs external), subscribers gained, top YouTube search terms.
- Google: Video indexing report trend; Performance with Search appearance = Videos and Search type = Video; the **Generative AI performance report** (impressions only in AI Overviews/AI Mode/Discover AI; all sites since 31 Aug 2026); the multimodal search type (Lens/Circle to Search, from 24 Sep 2026); a verified YouTube channel (and Instagram, TikTok or X profiles) can be added to Search Console as a platform property to see Google Search performance (guide added 29 Jul 2026; Google video: John Mueller, 2026). Creator Search profiles and social content in Discover: T68 (limited availability; check first).
- Auditor: `changes <id>` (before/after for logged changes), `trends <id>`, `decay <id>`, `gsc <id>` to refresh data first.
- Caveat: claude-seo reports Search Console impressions/position were unreliable from 13 May 2025 to 27 Apr 2026; this is not in Google's docs copy, so mark trends spanning that window "verify".
- Retention graph: copy what made peaks into new intros; cut what caused drop-offs. Re-optimise under-performers (title, thumbnail, description, cards; tags last). Sequel technique for popular niche videos. Feature "hidden gems" (long view duration, few views).
- Output: one row per video per month and the next 3 actions.

### Phase I. Paid amplification (optional; owner approves budget first)
Promote only videos with proven organic retention. In-feed/search placements (Demand Gen), intent keywords and relevant placements, Display Network off, small daily cap. KPI = engaged/earned views and real conversions; for local ads, a personal hook + one exact ask + a unique code per variant. Hand creative to `marketing-skills:ads` / `ad-creative`.

## 3. By site type

**Local service business.** Topics: real customer questions with informational intent where Google shows video; double-dip topics first. Film genuine work, premises and staff with consent; never stage or AI-generate "real job" footage. Embed on the matching service page or guide; build a watch page only when a Google video result for that question matters. Videos and photos also go on the Business Profile (Google: Business Profile local ranking tips); hand GBP work to `master-seo-local`. No suburb-swapped video pages (scaled content).

**SaaS / software.** Screencast tutorials of real product jobs, one watch page per tutorial in a help/learn hub with Clip markup if your player supports `?t=`; series and playlists; repurpose top how-to posts; measure sign-ups/trials, not views. Hand to `master-seo-saas` for product-led content.

**Content / blog.** Repurpose posts with video in the SERP into videos and back; teasers from top posts; series to raise session watch time. Keep the post as the article; give the video its own watch page if it should win the video result.

**E-commerce.** Product demos and how-to-use videos. A product page with a video is not a watch page (Google's own example), so it earns text/merchant results, not a video result; build watch pages for key demos and link them. Nest VideoObject in Product (or link with `@id`). Merchant Center `video_link` for product videos became serving-eligible in shopping experiences (claude-seo, 30 Jun 2026; verify in Merchant Center Help). Hand to `master-seo-ecommerce`.

**Affiliate.** "Tested" videos only for products actually tested on camera; disclose relationships; mark affiliate links `rel="sponsored"`. Pages that only compile other people's embedded videos without added value are scaled content abuse (Google spam policies).

**New or weak domains.** A genuine YouTube video can rank where the domain can't yet; link the description to the matching page. Description links are not a link-building tactic.

## 4. Checklists

**Google video eligibility (per watch page)**
- [ ] Page indexed; one main video; player high in HTML and visible on mobile without much scrolling
- [ ] Player present on load (no click-to-load facade), supported element, no `#` fragment, no data URL
- [ ] Thumbnail: supported format, >= 60x30 px, stable URL, crawlable, < 20% transparent pixels, same URL everywhere
- [ ] VideoObject: name, thumbnailUrl, uploadDate with timezone; description, duration, contentUrl or embedUrl, creator
- [ ] Unique title, meta description, name, description, thumbnail per video
- [ ] Key moments: YouTube description stamps, or Clip/SeekToAction (video >= 30 s, deep-linkable)
- [ ] Rich Results Test clean; URL Inspection "Video indexed"; change logged

**Topic qualification**
- [ ] YouTube demand seen (autocomplete, Studio terms, Trends YouTube Search or YouTube-mode tool)
- [ ] Google SERP shows video (double dip) or YouTube demand alone justifies it
- [ ] Format, length and top-3 channel strength noted; angle chosen; seasonality noted

**Script**
- [ ] Hook <= 15 s with proof; phrase and entities spoken early and shown on screen
- [ ] Each key answer spoken as one complete statement; steps as action verbs + visuals
- [ ] No padding; specific comment question; next-video pointer

**Upload**
- [ ] File named for the topic; title phrase-first, ~60 chars, honest
- [ ] Custom contrasting thumbnail, <= ~30 chars, not repeating the title
- [ ] Description: summary, bullet list, 100-200+ words, link to the matching page
- [ ] Timestamps in Google/YouTube format; corrected captions; pinned answer comment
- [ ] Cards, end screen, playlist; tags minimal

**For AI answers (Google says no special markup or writing is needed; these help people and other assistants)**
- [ ] Title shaped as the viewer's task or question; chapter labels as sub-questions
- [ ] Names spoken aloud and spelled right in captions; public, not gated
- [ ] Watch page text (summary, transcript) on an indexable page, snippet-eligible

**After publishing**
- [ ] Promotion within 24-48 h; every comment answered; forum answers genuine
- [ ] Embedded where useful; CWV unchanged (LCP < 2.5 s, INP < 200 ms, CLS < 0.1)
- [ ] URLs submitted; change logged; 2-4 week review booked

**Channel**
- [ ] Narrow theme; About section with positioning first; icon, banner, trailer; playlists on the channel page
- [ ] Channel linked from the website and profiles; channel verified as a Search Console platform property (owner login)

## 5. Avoid / outdated

| Avoid | Why (date) | Do instead |
|---|---|---|
| Click-to-load facade on a **watch page** | Google can't find the player's position/size, so the video isn't indexed; "don't rely on user actions to load the video" (Google docs, Video SEO best practices, updated 2025-12-18) | Real player on load on watch pages; facades only on supplementary pages |
| Expecting a video result for a page where the video is secondary | Only videos on watch pages are eligible for video indexing (Google docs; overhaul 23 Aug 2024) | Dedicated watch page if the result matters |
| `LearningVideo` markup | Rich result phased out 12 Jun 2025; Search Console/Rich Results Test support removed 9 Sep 2025 | Plain VideoObject (+ Clip) |
| `HowTo` markup on tutorial pages | HowTo rich results removed (Sept 2023); docs removed | Clear steps in text + VideoObject with Clip |
| `FAQPage` markup for a SERP benefit on video pages | FAQ rich results stopped showing 7 May 2026; docs removed 15 Jun 2026 | Visible Q&A text; no markup benefit |
| Video carousel (limited-access) markup expecting a carousel | Docs removed 17 Apr 2024 ("not useful at scale"); harmless to leave | ItemList only where it describes the page |
| `interactionCount` | Superseded by `interactionStatistic` (Oct 2019) | `interactionStatistic` with real counts |
| Deprecated video sitemap tags (`category`, `gallery_loc`, `price`, `tvshow`, player `allow_embed`/`autoplay`) | Removed from Google's docs 6 May 2022 | Required tags only |
| Indexing API for ordinary video pages | Supports only livestream (BroadcastEvent) pages and job postings | Sitemaps + Request indexing |
| Expiring CDN thumbnail/video URLs, `#` fragments, data URLs, transparent thumbnails | Block indexing (Google docs) | Stable URLs, supported formats |
| llms.txt, "AI text files", chunked transcripts made for AI | Google Search ignores them (AI optimization guide, 2026-07-10) | Normal video SEO = gen-AI optimization |
| Seeking inauthentic "mentions" in videos/forums | Not helpful; spam systems apply (AI optimization guide) | Genuine videos and answers |
| Compilation pages of other people's embedded videos | Scaled content abuse (spam policies, 2026-08-28) | Original videos with added value |
| FID as the responsiveness metric | Replaced by INP (Mar 2024) | INP < 200 ms |
| Tag formulas/stuffing; copying popular videos' tags | Minimal role in discovery (YouTube) | Title, spoken phrase, description, thumbnail, retention |
| "Longer videos rank better", fixed 8-15 min | Presenter correlations; YouTube optimises for satisfaction | Match ranking length; never pad |
| Embeds, bounce, dwell time, CTR as confirmed Google ranking factors | Correlations/assertions; unconfirmed | Embed for users |
| Clickbait titles/thumbnails; "emotional score" targets | Viewers leave; analyzer unreliable | Promise only what's delivered |
| vidIQ/TubeBuddy volumes, Google volumes or view counts as YouTube demand | Far off; views include ads | YouTube autocomplete, Studio terms, Trends YouTube Search |
| US "best publishing hours"; annotations; old card types; "Discovery ads"; Display Network on; Facebook Audience Insights | Old/removed/renamed (annotations 2019; Audience Insights 2021; Demand Gen 2023-24) | Own audience data; end screens; Demand Gen intent targeting |
| Description links or forum link drops as link building | Nofollow; link-scheme/spam risk | Earn links to pages |
| Scraping 100 results per Google page | `num=100` removed (practitioner report; Google silent) | Tool SERP data or manual checks |
| Re-targeting an old video to a phrase it never says | Rarely works | New video that says and shows it |
| AI-generated people/work/premises presented as real | Misleading; Google asks for context on how content was made | Real footage; label illustrations |
| Animated GIFs for demos/how-to steps | Can't be paused; accessibility problems (Google video, 2024) | Short looping video with pause controls |
| Dating the "main content only" video rule to 2023 or citing the old "video isn't the main content" label | Google's docs: watch-page criteria in the 2024-08-23 overhaul; current URL Inspection reason "Video isn't on a watch page" | Quote the docs' wording and dates |

Full list with sources: `references/techniques.md` §H (items 1-33) and `references/changelog.md`.

## 6. Automation and hand-offs

**SEO Auditor bridge** (`node <skills>/master-seo/scripts/seo-auditor.mjs`, read-only except `audit`, `gsc`, `log`; never starts paid runs): `projects`, `report <id>`, `audit <id> --wait`, `gsc <id>`, `issues <id>`, `align|serp|decay|lost|trends|links|changes <id>`, `log <id> <date> <kind> "<summary>" <urls>`. Use `issues` for VideoObject/embed/CWV problems, `align`/`serp` for topics, `links` for who links to video pages, `changes` to measure logged changes. Video-specific gaps (video indexing status, YouTube metrics) are not in the auditor yet: get them from Search Console and YouTube Studio, and if the project rule requires it, build them into the auditor with tests.

**Free fallbacks**: Search Console (Video indexing, Video rich results, Performance, URL Inspection, Generative AI report), Rich Results Test, PageSpeed Insights, Bing Webmaster Tools, Google Trends (YouTube Search), YouTube Studio, YouTube Data API v3 (free API key, 10,000 units/day per claude-seo; `search.list` 100 units, `videos.list`/`channels.list`/`commentThreads.list` 1 unit), operators (`site:youtube.com <topic>`, `site:reddit.com <topic>`, the Videos tab).

**Hand-offs (optional helpers, never required)**
- `marketing-skills:video` (production, editing, programmatic/labelled AI video), `social` (Shorts/Reels clipping), `copywriting` (titles, descriptions, page copy), `ads` and `ad-creative` (paid video), `ai-seo` (YouTube AI-citation text layer), `public-relations` (podcast guesting), `content-strategy` (distribution), `schema` (JSON-LD drafting).
- `claude-seo:seo-schema` (VideoObject/Clip/SeekToAction/BroadcastEvent templates and validation), `seo-sitemap` (video sitemaps), `seo-google` (YouTube Data API `youtube_search.py`, Search Console, Indexing API for livestreams), `seo-dataforseo` (YouTube SERP, video info, comments, subtitles; paid), `seo-drift` (catch markup/embeds removed by a deploy), `seo-images` (thumbnail files, OG images 1200x630).
- Sibling skills: `master-seo-technical` (rendering, CWV), `master-seo-measurement` (Search Console/GA4), `master-seo-ai-search`, `master-seo-local`, `master-seo-ecommerce`, `master-seo-content`.

**Ask the owner** before: any spend (ads, sponsorships, creator deals, paid tools, DataForSEO above the agreed cap), outreach (collaborations, link-credit requests, forum posts from brand accounts), filming or naming customers and staff, any business fact said in a video or description, logins and new accounts (YouTube channel, Search Console platform property, Indexing API service account), deleting/unlisting videos or removing watch pages.

## 7. Honesty rules

- Never fabricate views, rankings, reviews, testimonials, credentials, prices, backlinks, footage of work or results.
- Mark up only what the page shows; `interactionStatistic` only with real counts; `expires` only for real expiry.
- Report video figures as claims with the speaker ("Ahrefs reports..."); they are self-reported or correlational (`references/claims.md`). Every composite score from any tool, the SEO Auditor included, is a heuristic (Google, third-party tools guidance, 5 Jun 2026).
- Ahrefs tools on the Ahrefs channel and Backlinko/Exploding Topics on Brian Dean's are promotional; always give a free route.
- Real people, work and customers only with permission; AI-made visuals labelled as illustrations.
- If a check couldn't run, write "not measured". Never promise a video result, key moments or a LIVE badge: Google doesn't guarantee features.

## 8. References

- `references/techniques.md`: T1-T44 (YouTube method, refreshed for currency) and T45-T62 (Google video, markup, Search Console, AI text layer, distribution, live, e-commerce); §H avoid list.
- `references/techniques-2.md`: T63-T69 (second pass, Google video notes batches 8-32): how Google understands video, fetching and protection, formats, own site as home, accessibility, creator surfaces, notes on T45-T53.
- `references/google.md`: what Google's documentation says on video, paraphrased with URL and last-updated date, including the video-indexing error table.
- `references/claims.md`: attributed figures from the videos and gap sources; conflicts side by side.
- `references/changelog.md`: the 2026-10-26 upgrade and the 2026-10-27 second pass (added / corrected / moved to avoid, with counts).
- Not covered in depth by the inputs: YouTube Shorts ranking, YouTube Live beyond the Google LIVE badge, podcasts on YouTube. Check YouTube Help before advising on them.
