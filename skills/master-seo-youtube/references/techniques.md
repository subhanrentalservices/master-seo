# YouTube and video SEO techniques (merged, de-duplicated, currency-checked)

T1-T44 were distilled 2026-10 from the Brian Dean (Backlinko) and Ahrefs YouTube channels and re-checked on 2026-10-26 against Google's Search documentation (`google.md`). T45-T62 were added in the same upgrade from Google's documentation, Google Search Central videos, claude-seo (MIT) and marketing-skills (MIT). Each technique lists steps, Best for, Currency and sources. Ahrefs tools on the Ahrefs channel and vidIQ/TubeBuddy/Exploding Topics mentions are partly promotional; free alternatives are given. Google's documentation wins every conflict; YouTube-platform rules come from YouTube Help (check it is current).

Currency labels: **current** (consistent with Google's docs or Google is silent and the method is sound) · **corrected 2026-10-26** (rewritten to match Google) · **dated** (see §H).

Video source ids are YouTube ids from the Backlinko/Ahrefs channels unless marked otherwise.

Continued in `techniques-2.md`: T63-T69 (second pass, Google video notes batches 8-32, 2026-10-27).

---

## A. Choosing topics and video keywords

### T1. Find "video keywords" that also rank in Google ("double dipping")
- Google the keyword (logged out / incognito). Video results, a video carousel or YouTube links mean a video can rank in Google too; an articles-only SERP means expect YouTube-only traffic.
- Scale it with a tool: Site Explorer on `www.youtube.com/watch` (prefix) > Organic keywords > positions 1-3 > Include filter with niche words; or a content index `site:youtube.com inurl:watch title:<topic>` sorted by organic traffic; prefer steady 3-year traffic graphs over spikes. Free: Search Console queries + manual SERP checks; DataForSEO SERP items show video features per keyword (paid).
- Prefer "search hits" (steady demand) over "viral hits".
- Use it where your page sits under a video feature: a video (on YouTube or your own watch page) can take that visual slot.
- Best for: any site making video; local businesses explaining informational topics.
- Currency: current. YouTube watch pages are watch pages in Google's sense, so YouTube videos are eligible for Google video results (Google docs: Video SEO best practices). "Scraping 100 results per page no longer works (`num=100` removed)" is a practitioner report; Google's docs are silent.
- Sources: 3o9ekkEBF0A, P_hPlUpLD54, csvZOsLNovc, _b_cTpLHMTM, lgUrHqaPrhU, W6ofmUbVr6M, 58MR03s0ev8, p6KTT217iI8, BObU_VCwnvY, NY3y0V9UDwM, kAuM2nQb_P8, jrI6t4Y-9GY, TyafwIednkU, KZGcMKuVWb0

### T2. Make a video (and a post) where a video already ranks above posts
- If a video ranks above blog posts for your keyword, or rank tracking shows video features growing on your tracked keywords, make both the post and the video to hold two SERP spots.
- Invest in video where a real person testing or doing the thing beats generic text (Google's AI guide values first-hand, non-commodity content).
- Best for: all site types. Currency: current.
- Sources: zXPZ0L2cOw4, 8wjvguG27tg, zojOvpZ83gE

### T3. YouTube keyword research from YouTube data (not Google volumes)
- Brainstorm from YouTube autocomplete; add `*` before/after the seed; scrapers can collect thousands of suggestions.
- Compare candidates in Google Trends with the property set to **YouTube Search** (relative popularity 0-100 only; it can be the opposite of web demand, e.g. Google's example of recipes leading on web and sandwiches on YouTube). Time seasonal topics before the yearly peak; check for decline; repeat brand checks with the YouTube Search property (Google Search Central videos, 2024-09-25 and 2024-10-10).
- With a YouTube-mode keyword tool: country volume, Matching terms / Phrase match, "Include any" modifiers ("how to", "tutorial", "beginners"), minimum volume ~500, 2-5 words.
- Spy on competitor channels your size or slightly bigger: Videos > Popular; note keywords in top titles/descriptions.
- Mine YouTube Studio > Analytics > Reach > Traffic source: YouTube search for terms you rank for unintentionally; add them to that video or make a dedicated video.
- Competitor tags give long-tail ideas only (weak).
- Don't use Google volumes or a video's view count as YouTube demand (views may come from ads).
- Draw a topic hierarchy (e.g. unboxing > phones/consoles > brands > models); avoid vague head terms; re-seed with a winning topic; use "newly discovered" keyword lists to get in early.
- Best for: any channel.
- Currency: current (Trends-for-YouTube confirmed by Google Search Central). Tool features change; vendor comparisons on the Ahrefs channel favour Ahrefs.
- Sources: 3o9ekkEBF0A, c_eRcdE8NKA, IqiVfHWgLEE, b0fJuFdl6nM, csvZOsLNovc, Nh0mDbfEdVA, 0R_3iarc8IA, YShyWxW2iB4, kAuM2nQb_P8, NY3y0V9UDwM, TyafwIednkU, NR_V2nGSp98, iwkUlTl2Iow, wZZnxXyES80, 4XrtVkhOBfQ, xn2XCFqREbU, BwD5deAqW3Y, wJxwrsBloho; Google Search Central 63WH3rLuq2k, HzHd2vusBRg

### T4. Match the format that already ranks
- Search the keyword on YouTube and Google (private window) before scripting; note the dominant format (tutorial, listicle, demo, unboxing) and typical length; match it with denser content. Google: search features follow query intent, so match the format the query triggers (Google Search Central, 2024-04-09).
- Watch for different meanings of the same word.
- Best for: all videos. Currency: current.
- Sources: _b_cTpLHMTM, lgUrHqaPrhU, Nh0mDbfEdVA, NR_V2nGSp98, kAuM2nQb_P8, NY3y0V9UDwM; Google Search Central lgQazesEjO4

### T5. Check whether the topic is winnable
- For the top 3 (up to 10) videos: (1) good views, (2) titles actually target the query, (3) channel authority: subscribers, average views of the last 5-10 uploads, topical focus.
- Free automation: YouTube Data API `videos.list` and `channels.list` (1 quota unit each) return views, likes, comments, duration, caption flag, topic categories, subscribers (claude-seo). DataForSEO YouTube endpoints add SERP positions and subtitles (paid).
- If big, topically focused channels own it, narrow the angle or choose another topic.
- Best for: YouTube channels, especially small ones. Currency: current.
- Sources: Nh0mDbfEdVA, NR_V2nGSp98, kAuM2nQb_P8, NY3y0V9UDwM; claude-seo youtube-api.md

### T6. Evergreen, search-driven tutorial topics
- Choose topics from problems people already type (how-to / problem queries), not trends; evergreen topics compound. Plain tutorials can rank as video results in Google as well as YouTube.
- Best for: all; local businesses with short genuine explainers. Currency: current.
- Sources: -_g6Qobe2bI, 3o9ekkEBF0A

### T7. Alternative topic angles: "main topic + main attractor" and series
- Popular niche topic + an angle nobody covers, for CTR and watch time.
- Series (courses, case studies, building in public) watched in order raise watch time; launch with several episodes ready.
- Best for: any channel. Currency: current.
- Sources: 0R_3iarc8IA, Nh0mDbfEdVA, NY3y0V9UDwM

### T8. Make videos on topics where AI answers already cite video
- Ahrefs reports YouTube as the most cited domain in AI Overviews/AI Mode and YouTube mentions as the strongest correlate of AI visibility (Ahrefs Dec 2025 brand study, ~0.737; correlational). In Ahrefs Brand Radar: topic or big channel > Topics report > cited domain = youtube.com (paid).
- Free route: run the questions in Google (AI Overview/AI Mode), ChatGPT, Perplexity; note which cite videos, with date and platform; "not measured" where you have no access.
- Google's position: generative AI features can bring in relevant video; following Google's video SEO docs already optimises for them; no special markup or files are needed (AI optimization guide, 2026-07-10). Measure Google AI visibility with the Search Console Generative AI performance report (impressions only).
- Best for: brands able to make video.
- Currency: **corrected 2026-10-26**: Ahrefs figures re-labelled as correlational claims; Google's guidance added as the operating rule.
- Sources: _b_cTpLHMTM, lgUrHqaPrhU, 58MR03s0ev8, Qmi_oR2-YiE; claude-seo seo-geo; Google AI optimization guide

### T9. Narrow theme and consistent format
- Pick a narrow theme; broaden later. Stick with a working format; off-theme formats can earn zero net subscribers; unlist failures. Suggested views arrive once you have a related library.
- Best for: channels. Currency: current in principle.
- Sources: NR_V2nGSp98, iwkUlTl2Iow

### T10. Video marketing plan: audience, objective (BEE), structure
- Audience from existing customers (surveys, calls).
- One objective: Brand awareness (15 s to a couple of minutes), Education (5-120 min; Ahrefs aims for 7-20), Entertainment (10-180 min).
- Structure: problem > tease that a solution exists > solution (education) or story (entertainment).
- Stay with your audience.
- On social, test full videos vs teasers linking to YouTube.
- Best for: any business considering video.
- Currency: partly dated: Facebook Audience Insights retired 2021; stats from 2017-2019.
- Sources: QCgDIhvFkCM, 4XrtVkhOBfQ

---

## B. Scripting, hooks and retention

### T11. Hook in the first 10-15 seconds
- PPP (Brian Dean): Preview, Proof, Preview again. PSP (Ahrefs): Problem, Solution, Proof.
- Promise the result fast, show proof, cut fluffy intros; find early drop-offs in Audience retention.
- Best for: all videos. Currency: current.
- Sources: aJFK9k5i1ew, 2bMbdWn1x-U, c_eRcdE8NKA, Nh0mDbfEdVA, BObU_VCwnvY, NY3y0V9UDwM, NR_V2nGSp98, iwkUlTl2Iow, G9UqlJ9LFKs, fEaoxnf9KNE

### T12. Script (don't freestyle) and deliver the title's promise
- Word-for-word script or tight outline; deliver the title's promise from the start; stay on topic.
- Say the keyword and related entities naturally; matching visuals; open loops; genuine engagement asks.
- Step-by-step: each step a short action-verb command; b-roll matched; no tangents.
- Short outro recommending a related video.
- Best for: tutorials. Currency: current.
- Sources: 2bMbdWn1x-U, h-3eJn89StI, Nh0mDbfEdVA, BObU_VCwnvY, NY3y0V9UDwM, NR_V2nGSp98, iwkUlTl2Iow

### T13. Pattern interrupts and "repeat your peaks"
- Vary angles, b-roll, on-screen text, props, stories, music.
- In Audience retention find peaks in your best video and repeat their cause early in new videos; find drop-offs and cut those patterns.
- Best for: channels. Currency: current.
- Sources: 2bMbdWn1x-U, h-3eJn89StI, b0fJuFdl6nM, oR3DQRDoTVI, c_eRcdE8NKA, 3TMjE4XFTa8

### T14. Say and show the keyword
- State the topic aloud near the start, name related subtopics, show each item on screen as you say it.
- Re-targeting an old video to a keyword it never says rarely works: make a new video.
- Best for: all video publishers.
- Currency: current. Google says its indexing analyses the text, images and video files on a page (How Search Works, 2025-12-18); Liz Reid (quoted by Ahrefs) says Google understands audio/video far better than before. The ranking effect is not quantified; Brian Dean's "YouTube understands 90-95% of spoken words" is his claim.
- Sources: 2bMbdWn1x-U, aJFK9k5i1ew, _b_cTpLHMTM, lgUrHqaPrhU, 58MR03s0ev8, Nh0mDbfEdVA, BObU_VCwnvY, tG7U5s_t7FM

### T15. Length: complete, not padded
- At the same retention percentage a longer complete video accumulates more watch time. Make a sequel slightly longer than the original. Never pad.
- Currency: the "longer ranks better / 8-15 minutes" rule is dated (§H). Google says there is no ideal page length for AI or Search (AI optimization guide); YouTube says it optimises for viewer satisfaction. Match the SERP's length (T4).
- Sources: aJFK9k5i1ew, 3TMjE4XFTa8, oR3DQRDoTVI, 2bMbdWn1x-U

### T16. Editing for retention
- Project bins and a reusable assets folder; clean audio (noise reduction, EQ, limiter; Audacity is free); cut mistakes and breaths; "close the gaps" with text, b-roll, zooms; fresh-eyes final review.
- Edit anatomy (marketing-skills): break a reference edit into a beat sheet of cuts, captions and on-screen text, then apply the grammar to your own footage without copying it.
- Best for: explainer/tutorial channels. Currency: current as craft.
- Sources: j5EOWffq-gk, NY3y0V9UDwM; marketing-skills video/references/edit-anatomy.md

### T17. Sustainable, low-budget production
- Start with a phone; raise production gradually; cover nerves with b-roll and a teleprompter; outsource your weakest tasks; quality over frequency; switch to a simpler format rather than quit.
- Formats: 16:9 for YouTube and site embeds, 9:16 for Shorts/Reels, 1:1 for feeds (marketing-skills).
- Best for: all; small businesses (phone clips of real work are fine). Currency: current.
- Sources: 3TMjE4XFTa8, h-3eJn89StI, 70vt1Vwz5Io, aZsK0c1lk18, gPxjn5b7kUE, QCgDIhvFkCM; marketing-skills video

---

## C. On-upload optimisation

### T18. Rename the video file to the keyword
- e.g. `youtube-seo.mp4`. Minor. For self-hosted files Google's URL guidance also favours descriptive names.
- Currency: current (minor). Sources: Nh0mDbfEdVA

### T19. Titles: exact phrase first, clarity over cleverness
- Exact search phrase near the front; about 60 characters or fewer; curiosity or benefit; honest; optional bracketed teaser; year only if current.
- Title carries the keyword; creativity goes in the thumbnail.
- On your own watch page, the `<title>` and VideoObject `name` must be unique to that video; avoid boilerplate; say "video" only if the page really has one (Google docs: title links; video best practices).
- Best for: all videos. Currency: current.
- Sources: oR3DQRDoTVI, aJFK9k5i1ew, c_eRcdE8NKA, b0fJuFdl6nM, _b_cTpLHMTM, lgUrHqaPrhU, csvZOsLNovc, 2bMbdWn1x-U, Nh0mDbfEdVA, NY3y0V9UDwM, BObU_VCwnvY, NR_V2nGSp98, iwkUlTl2Iow, SOg1Nkq1CRA

### T20. Descriptions that genuinely summarise
- 1-2 opening sentences with the phrase (not a link); then a bullet list of what's covered (marketing-skills); 100-200+ words; phrase 2-4 times with related wording, never stuffed; link the matching page and profiles.
- Watch page: unique meta description and VideoObject `description` per video.
- Best for: all videos. Currency: current.
- Sources: b0fJuFdl6nM, oR3DQRDoTVI, aJFK9k5i1ew, c_eRcdE8NKA, _b_cTpLHMTM, lgUrHqaPrhU, 2bMbdWn1x-U, 3TMjE4XFTa8, Nh0mDbfEdVA, NY3y0V9UDwM, BObU_VCwnvY, NR_V2nGSp98, iwkUlTl2Iow; marketing-skills ai-seo/references/youtube-ai-citations.md

### T21. Timestamps / chapters (Google key moments)
- Google auto-detects key moments but prefers the ones you set. For YouTube-hosted video, put timestamps in the YouTube description in Google's format: `[hour]:[minute]:[second]` (hour optional), label on the same line with at least one word, one timestamp per line, each linked to that point, chronological (Google docs: Video structured data).
- YouTube chapters need YouTube's own rules too (YouTube Help 9884579; at the time of writing: first stamp 0:00, at least three stamps, each segment at least 10 s; re-check).
- Phrase labels as the sub-questions people ask (marketing-skills).
- For video on your own player use Clip or SeekToAction (T47).
- Opt out of key moments only with `nosnippet` (also removes previews and AI inputs).
- Best for: tutorials, explainers.
- Currency: **corrected 2026-10-26**: exact Google format added; the videos' "now on desktop too" detail removed (not in Google's docs).
- Sources: _b_cTpLHMTM, lgUrHqaPrhU, 58MR03s0ev8, Nh0mDbfEdVA, BObU_VCwnvY, NY3y0V9UDwM, N8MvgpFf_-k; Google sd-video

### T22. Captions
- Upload your own captions or correct auto-captions (paste the script); fix brand, product and place names.
- Best for: all. Currency: current.
- Sources: Nh0mDbfEdVA, BObU_VCwnvY, NY3y0V9UDwM; marketing-skills youtube-ai-citations.md

### T23. Tags (low value; hygiene only)
- Target phrase, 2-3 close variants/misspellings, 1-3 broad tags; never unrelated tags.
- Currency: low value: YouTube says tags play a minimal role in discovery. See §H.
- Sources: b0fJuFdl6nM, oR3DQRDoTVI, c_eRcdE8NKA, 2bMbdWn1x-U, 3o9ekkEBF0A, Nh0mDbfEdVA, NY3y0V9UDwM, BObU_VCwnvY, NR_V2nGSp98, iwkUlTl2Iow

### T24. High-CTR thumbnails without clickbait
- YouTube design: custom thumbnail; colours that contrast with the red/black/white UI; big text of about 30 characters or fewer that doesn't repeat the title; no more than three focal points; expressive face or pointing where natural; matches the content. For suggested clicks, contrast with the thumbnails in the target video's sidebar. Check CTR in Analytics.
- Google technical spec for thumbnails on your own pages (separate from design): BMP, GIF, JPEG, PNG, WebP, SVG or AVIF; at least 60x30 px, larger preferred; crawlable (no robots.txt block, no login); at least 80% of pixels with alpha > 250; one stable URL per video; the same URL in `thumbnailUrl`, sitemap, `poster` and `og:video:image` (Google docs: Video SEO best practices).
- File hygiene (claude-seo): keep on-site thumbnails small (under ~100 KB) in WebP/AVIF, descriptive file names and alt text; OG image 1200x630 with width/height/alt.
- Best for: all channels and watch pages.
- Currency: **corrected 2026-10-26**: Google's thumbnail requirements added; CTR is one YouTube input among satisfaction signals, not a confirmed Google factor.
- Sources: 3TMjE4XFTa8, IqiVfHWgLEE, oR3DQRDoTVI, 2bMbdWn1x-U, aJFK9k5i1ew, W6ofmUbVr6M, NY3y0V9UDwM, BObU_VCwnvY, NR_V2nGSp98, iwkUlTl2Iow, Nh0mDbfEdVA, SOg1Nkq1CRA, yWLD9139Ipc; Google video best practices; claude-seo seo-images

### T25. AI-assisted thumbnail concepts
- A prompt/app takes a working title, a short description and an optional presenter photo, guided by a best-practice summary, and returns three 16:9 mock-ups with rationale; a human designer finishes.
- Currency: current. AI images of people, staff, premises or finished work must not imply real work that didn't happen; Google asks publishers to give context on how content was made (Using generative AI content, 2026-10-01).
- Sources: W6ofmUbVr6M, jlNIu1mANHc

### T26. Cards, end screens and playlists for session watch time
- Cards mid-video to related videos; a 10-20 s end screen with subscribe + the logical next video.
- "Power playlists" of 4-5 videos around an outcome with a keyword title/description; feature series starters on the channel page.
- Videos with long view duration but few views get cards from popular videos and a channel feature.
- Keep viewers on YouTube mid-video.
- Pinned comment with the core answer as numbered steps plus links (marketing-skills).
- Currency: current; some card types and series-playlist settings changed (check Studio).
- Sources: 3o9ekkEBF0A, c_eRcdE8NKA, csvZOsLNovc, Nh0mDbfEdVA, NY3y0V9UDwM, iwkUlTl2Iow, NR_V2nGSp98, h-3eJn89StI; marketing-skills youtube-ai-citations.md

---

## D. Channel growth and engagement

### T27. Comment engagement
- End with a specific multiple-choice question; pin a question comment; reply to every comment, especially in the first 24-48 h; heart good comments.
- Currency: current; "comments correlate with rankings" is Brian Dean's own correlation study.
- Sources: b0fJuFdl6nM, c_eRcdE8NKA, csvZOsLNovc, h-3eJn89StI, oR3DQRDoTVI, aJFK9k5i1ew, NR_V2nGSp98, iwkUlTl2Iow

### T28. Subscriber mechanics
- Ask with a reason; pause to ask; button-style watermark; end-screen subscribe element (small effect overall).
- Trailer TOP: Target audience in 10 s, Origin, Pitch; feature "winner" videos (Subscribers by watch page).
- Link the channel from the website, social, podcasts.
- Currency: mostly current (annotations removed 2019; check trailer display in the current layout).
- Sources: h-3eJn89StI, b0fJuFdl6nM, c_eRcdE8NKA, IqiVfHWgLEE, aJFK9k5i1ew, NR_V2nGSp98, iwkUlTl2Iow

### T29. Channel page optimisation (PAS)
- Playlists on the channel page; About: positioning first sentence, what's different, topics, a few natural keywords, CTA; clear icon, banner, trailer; one consistent look.
- Currency: current. Sources: c_eRcdE8NKA, csvZOsLNovc, h-3eJn89StI, 3TMjE4XFTa8, IqiVfHWgLEE

### T30. Use YouTube Analytics to double down and re-optimise
- Compare traffic sources; re-optimise older videos (title, description, cards, end screens, thumbnail; tags last); check CTR and average view duration; repeat what worked. Log each re-optimisation with the date.
- Currency: current. Sources: 2bMbdWn1x-U, c_eRcdE8NKA, IqiVfHWgLEE, b0fJuFdl6nM, 3TMjE4XFTa8

### T31. Sequel technique (suggested-video optimisation)
- Find a popular niche video, work out why; make a better, deeper, more current, slightly longer version with a stronger hook; reuse its keyword in your title and key description terms; contrasting thumbnail.
- Currency: partly dated (tag reuse is weak); the rest current.
- Sources: 2bMbdWn1x-U, 3TMjE4XFTa8, IqiVfHWgLEE, csvZOsLNovc, b0fJuFdl6nM, oR3DQRDoTVI

### T32. Find collaboration partners and competitor sponsorships
- Partners: `site:youtube.com inurl:channel title:<topic>` in a content index (traffic as audience proxy); free: YouTube search filtered to channels + subscribers and recent average views.
- Competitor sponsorships: Site Explorer on `www.youtube.com/redirect` > Internal backlinks > anchors with the competitor's domain.
- Pitch specifically. Outreach needs the owner's approval.
- Currency: depends on Ahrefs coverage. Sources: jrI6t4Y-9GY, zEgOI1rNlyc, IqiVfHWgLEE

---

## E. Promotion and distribution

### T33. Promote every upload in the first 24-48 hours
- With an audience: email first; social and Community posts; in-app alert; embed in relevant posts.
- Without: genuinely helpful forum/Reddit/Quora answers with the video as extra detail, never a bare link; find threads with steady Google traffic (`site:quora.com <topic>`, `site:reddit.com <topic>`).
- Sponsor relevant newsletters; collaborations (T32); search ads (T34) - owner approves spend.
- Currency: mostly current; forum links are nofollow and self-promotion can get accounts banned; Google's AI guide says seeking inauthentic mentions isn't helpful.
- Sources: IqiVfHWgLEE, b0fJuFdl6nM, csvZOsLNovc, 3TMjE4XFTa8, Nh0mDbfEdVA, NY3y0V9UDwM, iwkUlTl2Iow

### T34. YouTube ads for engaged views (intent targeting)
- In-feed / search placements (formerly Discovery, now Demand Gen), not in-stream, for channel growth. Engaged paid view = watch time similar to organic; KPI = earned views + retention, not raw views.
- Pick videos by Average percentage viewed and Average view duration, or high watch time from YouTube search.
- Target intent only: keywords and placements; separate campaigns; Display Network off; audience segments of relevant channel subscribers; retarget landing-page visitors.
- Presenters ran ~$5-15/day.
- Currency: method sound; product names and menus dated (§H). Owner approves budget.
- Sources: YShyWxW2iB4, Nh0mDbfEdVA, iwkUlTl2Iow, NY3y0V9UDwM, QCgDIhvFkCM, PoVYweKH4ck

### T35. Skippable YouTube ad structure and attribution (local/brand ads)
- First 5 s: personalised hook ("if you're in <city>"), the offer, a reason to keep listening; then an "alibi" for the offer; then one exact ask (time, place, code).
- Variants with unique codes; measure real-world action, not view-through rate.
- Billing ("view" at 30 s in the presenters' era) has changed over time: check current Google Ads Help.
- Presenter's conclusion: creator sponsorships beat paid ads for them.
- Currency: anecdotal one-city experiment. Sources: 3d1osGr0hkc, iwkUlTl2Iow

### T36. Embed videos on your own pages (and know what Google indexes)
- Embed the matching video on high-traffic posts/service/product pages where it explains a step: good for users and views.
- Google only indexes videos for video features on **watch pages** (one video as the main content). A blog post, product page or service page with a supplementary video is not a watch page: it can still be a text result and a Google Images result with a video badge, but not a video result. The same video may sit on both a watch page and supplementary pages (Google docs: Video SEO best practices; URL Inspection help).
- On a watch page, load the real player at its size on page load; click-to-load facades cause "Cannot determine video position and size" and block indexing. On supplementary pages a facade is fine for speed.
- Place the watch-page video near the top on mobile (scrolling far "might harm the video's ranking": mobile-first indexing docs). Only one video per watch page is indexed.
- Markup per T46.
- Currency: **corrected 2026-10-26**: "Google shows video thumbnails mainly for watch pages" tightened to Google's rule; facade advice split by page type. "Embeds are a YouTube ranking factor" (78% more embeds) is a third-party correlation; "video lowers bounce so pages rank" is not confirmed.
- Sources: b0fJuFdl6nM, p6KTT217iI8, I2_Rlwr8KB0, lgUrHqaPrhU, iwkUlTl2Iow, QCgDIhvFkCM, 73lj6m6Xulc, NR_V2nGSp98, Nh0mDbfEdVA; Google video best practices, gsc-url-inspection, mobile-first-indexing

### T37. Repurpose blog topics into video where Google shows video
- Content Gap (your blog vs `www.youtube.com/watch`, intersections = 2), filter to keywords where YouTube ranks top 10 and your blog ranks; check traffic share by domain; make a matching video.
- Free: export Search Console queries for how-to pages (or `align`/`decay` in the SEO Auditor), Google each top query logged out and note those with video results.
- Pick topics with demand on both; give the video its own angle; skip dry topics.
- Currency: current. Sources: IIU3GJi3kW4, x5hH_lt8Guw, _RVG1pJlGNE, chhuYT6jVPQ, 73lj6m6Xulc, wjO-zxl_jos, i3nLJfZ8ZU4, b0fJuFdl6nM

### T38. Repurpose in both directions and respect platform intent
- Articles into videos; videos into posts, slides, infographics. Rewrite per platform (YouTube = learning/entertainment, Google = answers, Pinterest = visual ideas, X = snackable tips); add chapters.
- Currency: current. Sources: N8MvgpFf_-k, JV5GQxLDZ70, rE8j6zFjKac, IkgLUo82eWg, xn2XCFqREbU

### T39. Teaser videos from top posts
- Top posts by page views (last 3 months) into 30-60 s teasers that link back; embed, email, upload, post on social.
- Currency: current in idea (2018 tools changed). Sources: xn2XCFqREbU

### T40. Publish on YouTube to rank where your domain is weak
- A genuine video on a strong platform can rank for queries your site can't yet win; Google may index a video both on your page and on the platform's page (Google docs: third-party embedded players).
- Currency: current for genuine videos. Description links as link building: §H.
- Sources: WikWn29F0sI, 8WzTO3RBBoI

### T41. Use your embedded videos as link prospects
- Run your video and embed URLs through a backlink tool; ask sites that embedded them to credit the matching page. Outreach needs the owner's approval.
- Currency: current. Sources: AXFBvxYACjE, fNUxzKZE6K8

---

## F. Tool-specific research tricks

### T42. TubeBuddy / vidIQ tricks
- Ignore their volumes and competition scores; Rank Tracker, "Most Used Tags", competitor "Trending" (views per hour) can help; steady views on old videos signal search/suggested traffic.
- Currency: dated in detail. Sources: TyafwIednkU, Nh0mDbfEdVA, 3o9ekkEBF0A, IqiVfHWgLEE

---

## G. Measurement

### T43. Measure what matters per goal
- YouTube: impressions CTR, average view duration, average % viewed, traffic source split, subscribers by video, returning viewers.
- Google, in Search Console: Search type = **Video** (Videos tab); Search type = Web with Search appearance = **Videos** (video results in main search); Video indexing report; Video rich result report; URL Inspection video section; Generative AI performance report (AI Overviews/AI Mode/Discover AI impressions; all sites since 31 Aug 2026); multimodal search type (Lens, Circle to Search; since 24 Sep 2026); a verified YouTube channel as a platform property (guide 29 Jul 2026).
- Analyse search types separately when debugging drops (Google docs: debugging traffic drops).
- Ads: earned views/actions, retention, unique codes (T34, T35).
- Mark trends spanning 13 May 2025 - 27 Apr 2026 "verify" (claude-seo reports unreliable impressions/position then; not in Google's docs copy).
- Currency: **corrected 2026-10-26**: the Search-type vs Search-appearance distinction, the Video rich result report and the 2026 reports added.
- Sources: 2bMbdWn1x-U, c_eRcdE8NKA, IqiVfHWgLEE, YShyWxW2iB4, 3d1osGr0hkc; Google video best practices, Performance report help, blog 2026-06 and 2026-09

---

## G2. Google video search (added 2026-10-26)

### T45. Dedicated watch page per important video
- When a Google video result matters, build a page whose main purpose is one video: player first in the main content, real player on load, unique `<title>` and meta description, a short summary, chapters and transcript as visible text, links to and from the related service/guide/product page, VideoObject markup.
- The watch page must be indexed and doing well in Search before Google considers the video; check with URL Inspection.
- Don't make watch pages that are thin shells or swap one word per page (scaled content abuse).
- Best for: all site types; SaaS help hubs; local "how it works" explainers; e-commerce key demos.
- Currency: current (Google docs: Video SEO best practices, overhaul 2024-08-23; recommendation since 2021-11-02).
- Sources: Google video-best-practices, seo-starter-guide, gsc-url-inspection

### T46. Complete, consistent VideoObject markup
- Required: `name`, `thumbnailUrl`, `uploadDate` (with timezone). Recommended: `description`, `duration`, `contentUrl` (preferred) or `embedUrl`, `creator`/`author`, `interactionStatistic` (real counts), `expires`/`regionsAllowed`/`ineligibleRegion` only when true, `hasPart`, `publication`.
- Unique name/description/thumbnail per video; same title, thumbnail and video URL across structured data, sitemap, OGP and HTML.
- Link to the page's main item with nesting or `@id`.
- Template for a YouTube video embedded on your watch page:
  ```json
  {"@context":"https://schema.org","@type":"VideoObject",
   "name":"<unique title>","description":"<unique summary>",
   "thumbnailUrl":["https://example.com/thumbs/<slug>-16x9.jpg"],
   "uploadDate":"2026-10-26T09:00:00+11:00","duration":"PT4M12S",
   "embedUrl":"https://www.youtube.com/embed/<id>",
   "creator":{"@type":"Organization","name":"<publisher>","url":"https://example.com/"}}
  ```
  (A self-hosted video uses `contentUrl` with the file URL instead of, or as well as, `embedUrl`.)
- Validate with the Rich Results Test and URL Inspection; monitor the Video rich result report after template changes.
- Best for: every page that shows a video. Currency: current (sd-video, 2026-09-24).
- Sources: Google sd-video, sd-general-guidelines; claude-seo schema/templates.json

### T47. Key moments on your own player: Clip or SeekToAction
- Clip: `hasPart` array of `{"@type":"Clip","name":"<label>","startOffset":<s>,"endOffset":<s>,"url":"<page>?t=<s>"}`; URL on the same path with a time parameter; unique start times.
- SeekToAction: `"potentialAction":{"@type":"SeekToAction","target":"<page>?t={seek_to_second_number}","startOffset-input":"required name=seek_to_second_number"}`; Google must be able to fetch the file; supported languages only.
- Both: video >= 30 s; page can deep-link to a time; users can watch the video on that page.
- YouTube embeds: use the YouTube description (T21) unless your page itself seeks to `?t=`. Check Google's doc before marking the same video both ways.
- Best for: SaaS tutorials, long explainers, self-hosted video. Currency: current.
- Sources: Google sd-video; Google Search Central VRmDxNBhzow (2021); claude-seo

### T48. Make videos discoverable and fetchable
- `<video>`, `<embed>`, `<iframe>` or `<object>`; no `#` fragments; no data URLs; JS-injected players visible in rendered HTML; Media Source API containers injected even on failure; no user action required to load.
- Stable thumbnail and file URLs (no expiring CDN tokens); allow Google to fetch the file (not blocked by robots.txt/noindex) for previews and key moments; enough capacity on page and streaming hosts; verify the CDN space in Search Console to get crawl-error notices.
- Same video and markup on mobile and desktop.
- Currency: current (video best practices; mobile-first indexing).
- Sources: Google video-best-practices, mobile-first-indexing

### T49. Embed performance without breaking indexing
- Watch pages: real player on load; reserve width/height (CLS); poster image; don't lazy-load the main player.
- Supplementary pages: facade or `loading="lazy"` for below-the-fold iframes; `preload` + `poster` on self-hosted `<video>` (Google Search Central, 2023-11-29); defer non-critical player scripts.
- Re-check LCP < 2.5 s, INP < 200 ms, CLS < 0.1 with PageSpeed Insights and the Core Web Vitals report.
- Currency: current. Sources: Google core-web-vitals, gsc-url-inspection; Google Search Central dNKAgBuXLoA, 480m72yjZv8

### T50. Video sitemaps and mRSS
- Use when you self-host or Google is slow to find watch pages. `<loc>` = watch page; each `<video:video>` needs `thumbnail_loc`, `title`, `description`, and `content_loc` or `player_loc`; optional `duration`, `expiration_date`, `restriction` (one per video), etc.
- Don't use the deprecated tags removed from Google's docs on 6 May 2022 (claude-seo lists `category`, `gallery_loc`, `price`, `tvshow`, player `allow_embed`/`autoplay`).
- Same thumbnail URL as the markup. If Search Console says "MRSS failure", use schema.org markup.
- Currency: current. The video-sitemap page itself was not in the fetched docs; re-check it before building one.
- Sources: Google video-best-practices, sitemaps-overview, sitemaps-build, docs changelog; claude-seo seo-sitemap

### T51. Preview, snippet and indexing controls
- `max-video-preview:<s>` (0 static, -1 unlimited); `nosnippet` removes text/video previews, key moments and AI Overview/AI Mode input; `noindex` + `indexifembedded` for standalone player pages you only want indexed when embedded; `X-Robots-Tag` for video files; `unavailable_after` for pages that expire.
- Currency: current (robots meta tag, 2026-03-24). Sources: Google robots-meta-tag; Vimeo case study (changelog 2023-01-25)

### T52. Remove, expire or restrict videos
- Fast removal: Search Console removal request for each embedding page, then keep it 404/noindex/auth-gated. Otherwise 404, `noindex`, or an expiry date (`expires`, `<video:expiration_date>`, `unavailable_after`). Double-check expiry dates: a past date silently removes the video result.
- Country limits: `regionsAllowed` or `ineligibleRegion`; sitemap `<video:restriction>`.
- Deleting or unlisting videos/pages needs the owner's approval.
- Currency: current. Sources: Google video-best-practices, sd-video

### T53. Live streams: LIVE badge
- VideoObject with `publication` BroadcastEvent (`isLiveBroadcast`, `startDate`, `endDate`); call the Indexing API at go-live, at end (with `endDate` updated) and on markup changes; no vulgar language. Check the current Indexing API quota page (updated 16 Oct 2026).
- Indexing API service account setup needs the owner (Search Console owner access).
- Best for: brands that broadcast events. Currency: current.
- Sources: Google sd-video; claude-seo indexing-api.md

### T54. Search Console monitoring loop for video
- After deploy: Rich Results Test > URL Inspection > Request indexing > Video rich result report (valid up, invalid flat) > Video indexing report (indexed share, reasons) > Performance (Videos appearance, Video search type) at 2-4 weeks.
- Log every change (SEO Auditor `log`) so `changes` can compare before/after.
- Currency: current. Sources: Google sd-video, video-best-practices

## G3. AI answers, distribution and formats (added 2026-10-26)

### T55. The text layer AI systems read
- Speak each key answer as one complete statement; say entity names aloud; corrected captions; task- or question-shaped title; chapter labels as sub-questions; description = summary + bullet list + links; pinned comment with numbered steps; demos public, not gated.
- Google says you don't need to write specially for its AI features; these steps are kept because they help viewers and other assistants (ChatGPT, Perplexity) that read transcripts. Don't claim a Google AI ranking effect.
- Field note (marketing-skills, single observation, Sep 2026): an 8-day-old video with under 100 views was the first source in an AI Overview for a head term: worth testing, not a rule.
- Currency: current (practitioner). Sources: marketing-skills ai-seo/references/youtube-ai-citations.md (credited there to Ross Simmonds / Foundation); Google AI optimization guide

### T56. Competitor video research by API
- YouTube Data API v3 (free API key; 10,000 units/day; `search.list` 100 units, `videos.list`/`channels.list`/`commentThreads.list` 1 unit): titles, descriptions, tags, duration, caption flag, topic categories, views, likes, comments, top comments, channel stats. Mine top comments for follow-up topics and objections.
- DataForSEO YouTube endpoints (paid, about US$0.002 per SERP call per claude-seo): YouTube SERP, video info, comments, subtitles (competitor transcripts show which subtopics and phrases they say). Owner approves spend; set the real market location.
- Currency: current (claude-seo, read 2026-10-26; quotas can change).
- Sources: claude-seo youtube-api.md, youtube_search.py, seo-dataforseo

### T57. Distribution half-lives and atomisation
- Rough shelf lives: X posts minutes-hours; Instagram/Facebook/LinkedIn about a day; Shorts/Reels/TikTok days-weeks with resurfacing; YouTube videos months-years; blog posts years.
- Per flagship video: 3-5 standalone posts, one carousel/thread, 2-4 short clips, 1-2 quote/stat graphics, one email, and a reshare schedule across the half-life.
- Currency: practitioner estimates. Sources: marketing-skills content-strategy/references/content-distribution.md

### T58. Shorts, podcasts and sponsored creator video
- Shorts/Reels: reach and resurfacing; adapt honest hooks (curiosity, value, warning) from `marketing-skills:social`; check YouTube Help for Shorts specifics.
- Podcasts: transcripts and show notes get indexed and cited; prep guest spots by mapping real stories to the show's recurring threads (`marketing-skills:public-relations`).
- Sponsored creator videos: practitioners quote roughly US$20-40K each with weak attribution; budget only with a self-reported-source field, disclosure and owner approval.
- Currency: limited evidence. Sources: marketing-skills social, public-relations, ai-seo field notes

### T59. Production tooling and labelled AI video
- Programmatic video (HTML/CSS or React-based renderers), caption tools, AI video models and avatars exist (`marketing-skills:video`).
- Use AI only for labelled illustrations, never as footage of real work, staff, customers or premises. Google: give users context on how content was made; scaled AI output without value can be spam (Using generative AI content, 2026-10-01).
- Currency: current. Sources: marketing-skills video; Google using-gen-ai-content

### T60. E-commerce product video
- Product page + video = not a watch page (Google's example); it earns product/text results. Build watch pages for key demos; nest VideoObject in Product or link with `@id`.
- Merchant Center `video_link` attribute became serving-eligible for shopping experiences on 30 Jun 2026 (claude-seo; verify in Merchant Center Help).
- AI-generated product images need IPTC `TrainedAlgorithmicMedia` metadata in Merchant Center.
- Currency: current. Sources: Google video-best-practices, sd-general-guidelines, using-gen-ai-content; claude-seo google-updates.json

### T61. Business Profile video (local)
- Add genuine photos and videos to the Business Profile; Google lists this among local ranking tips; all profile content must follow the prohibited and restricted content policy (no one's face without consent, no misleading content).
- Hand to `master-seo-local`.
- Currency: current. Sources: Google gbp-local-ranking, gbp-policies-overview, maps-ugc-prohibited-restricted

### T62. Search Console platform property for a YouTube channel
- Verify the YouTube channel as its own Search Console property to see its Google Search performance (not a replacement for YouTube Analytics). Needs the owner's login.
- Currency: current (Google changelog 2026-07-29 "analyze social and video platform content"; setup details from claude-seo; the guide page itself was not fetched).
- Sources: Google docs changelog; claude-seo search-console-api.md

---

## H. Avoid / outdated

### T44. Dated or against-guidance tactics
Each item: what was said, why it's out, what to do instead.

From the videos:
1. **Tag formulas, tag stuffing, reusing a popular video's tags** (b0fJuFdl6nM, oR3DQRDoTVI, c_eRcdE8NKA, 2bMbdWn1x-U, 3o9ekkEBF0A, 3TMjE4XFTa8): minimal role per YouTube. Instead: title, description, spoken phrase, thumbnail, retention.
2. **"Emotional score 25%+"** (oR3DQRDoTVI, aJFK9k5i1ew): unreliable analyzer. Instead: clear phrase-first title + one honest hook.
3. **"Longer videos rank better / 8-15 minutes / 14:50 average"** (aJFK9k5i1ew, 3TMjE4XFTa8, oR3DQRDoTVI, 2bMbdWn1x-U, c_eRcdE8NKA): presenter correlations; no ideal length per Google; YouTube optimises for satisfaction. Instead: match the SERP, don't pad.
4. **US publishing-time study** (csvZOsLNovc): old, US-only. Instead: your "When your viewers are on YouTube" data.
5. **30-90 s Facebook clip with "full video in the comments"** (csvZOsLNovc): platform changed. Instead: test full vs teaser.
6. **Annotations** (h-3eJn89StI): removed 2019. Instead: end screens, cards.
7. **"Discovery ads", old menus, Display Network defaults** (YShyWxW2iB4, iwkUlTl2Iow, NY3y0V9UDwM, QCgDIhvFkCM): renamed (Demand Gen 2023-24). Keep T34's intent logic.
8. **Official series playlists, some card types** (NY3y0V9UDwM, iwkUlTl2Iow, NR_V2nGSp98): changed/removed. Instead: ordinary playlists, end screens, current cards.
9. **TubeBuddy/vidIQ volumes and scores** (TyafwIednkU, Nh0mDbfEdVA, 3o9ekkEBF0A): unreliable. Instead: autocomplete, Trends YouTube Search, Studio terms.
10. **Google volumes or view counts as YouTube demand** (kAuM2nQb_P8, TyafwIednkU): platforms differ; ads inflate views.
11. **Scraping 100 Google results per page** (BObU_VCwnvY etc.): `num=100` removed (practitioner report). Instead: tool SERP data or manual checks.
12. **Facebook Audience Insights** (QCgDIhvFkCM): retired 2021. Instead: customer research, YouTube audience data.
13. **Video descriptions as link building** (WikWn29F0sI, 8WzTO3RBBoI): nofollow; link-scheme risk. Instead: earn links to pages (T41).
14. **Bare link drops on Reddit/Quora/forums** (IqiVfHWgLEE, iwkUlTl2Iow, NY3y0V9UDwM): spam, bans; inauthentic mentions don't help (Google AI guide). Instead: full genuine answers.
15. **Clickbait titles/thumbnails** (3TMjE4XFTa8, NY3y0V9UDwM, BObU_VCwnvY): viewers leave; YouTube buries it.
16. **Embeds / bounce / dwell time / CTR as confirmed Google ranking factors** (b0fJuFdl6nM, p6KTT217iI8, lgUrHqaPrhU): correlations or assertions. Instead: embed for users.
17. **Re-targeting an old video to a phrase it never says** (2bMbdWn1x-U): rarely works.
18. **Off-theme formats on a focused channel** (NR_V2nGSp98, iwkUlTl2Iow): zero net subscribers. Instead: stay on theme.

Moved here in the 2026-10-26 upgrade (from the old Step 8 / T36):
19. **Click-to-load facade on a watch page**: Google reports "Cannot determine video position and size" and doesn't index the video; "don't rely on user actions to load the video" (video best practices 2025-12-18; URL Inspection help). Instead: real player on load on watch pages; facades only on supplementary pages.

Added from Google's documentation and the gap sources (2026-10-26):
20. **LearningVideo markup**: phased out 12 Jun 2025; Search Console/Rich Results Test support removed 9 Sep 2025. Instead: VideoObject (+ Clip).
21. **HowTo markup on tutorial video pages**: HowTo rich results removed Sept 2023; docs removed. Instead: visible steps + VideoObject with Clip.
22. **FAQPage markup for a SERP benefit**: FAQ rich results stopped 7 May 2026; docs removed 15 Jun 2026.
23. **Video carousel (limited access) markup expecting a carousel**: docs removed 17 Apr 2024; leaving it is harmless.
24. **`interactionCount`**: superseded by `interactionStatistic` (Oct 2019).
25. **Deprecated video sitemap tags**: removed from docs 6 May 2022.
26. **Indexing API for ordinary video pages**: only livestream (BroadcastEvent) and job posting pages.
27. **Expiring CDN URLs, `#` fragment loading, data URLs, transparent thumbnails**: block video indexing.
28. **llms.txt / AI text files / chunked transcripts made for AI**: Google Search ignores them (AI optimization guide 2026-07-10).
29. **Compilation pages of other people's embedded videos**: scaled content abuse (spam policies 2026-08-28).
30. **FID as the responsiveness metric**: replaced by INP (March 2024).
31. **Unlabelled AI footage presented as real work**: misleading; Google asks for context on how content was made (2026-10-01).
32. **Treating any tool's composite video/SEO score as Google's view**: no third-party tool has Google's internal data (Google third-party tools guidance, 5 Jun 2026; AI optimization guide).

Added in the second pass (2026-10-27):
33. **Animated GIFs for demos and how-to steps**: can't be paused, distract, accessibility problems (Google video: Lizzi Sassman, 2024). Instead: a short looping video with pause controls (T67).
