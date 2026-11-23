# YouTube and video SEO techniques, part 2 (second pass, 2026-10-27)

Continues `techniques.md` (T1-T62, avoid list T44). Added from Google Search Central video notes batches 8-32 (plus the Whisper-transcribed set), each checked against Google's documentation (`google.md`). Google's documentation wins every conflict; conflicts found are in `claims.md` ("Second pass"). Credits: (Google video: speaker, year).

---

### T63. How Google understands a video, and how to help key moments
- Google transcribes the spoken audio and splits it into topical chunks, reads on-screen text with OCR and increasingly uses the visuals, but still leans on the page text and structured data (Google video: Danielle Marshak, 2022; Gary Illyes, 2020: video understanding is much harder than images, so give metadata).
- Make the spoken words useful: name each section aloud ("Now we'll cover X") and show a clear on-screen heading at each section, so automatic key moments find the segments (Google video: Danielle Marshak, 2022; Danielle, 2021). Your own Clip markup or YouTube description timestamps still win over auto-detection (Google docs: video structured data).
- Best for: tutorials, explainers, product demos. Currency: current.

### T64. Fetching, protection and delivery (extends T48)
- Know how the host delivers the video: a streamed manifest (e.g. M3U8, a supported format) or a static file; `contentUrl` must point to the actual bytes or manifest, never the page (Google video: Gary Illyes and Martin Splitt, 2025; Google docs).
- Anti-piracy protection: serve the stable file URL only to verified Googlebot, verified by reverse then forward DNS or Google's published IP ranges (Google docs: video best practices, verifying Googlebot; Google video: Danielle Marshak and Gary Illyes, 2022).
- Letting Google fetch the file also lets SafeSearch classify the video correctly (Google docs changelog, 17 Mar 2022; Google video, 2023).
- Stability test: fetch the watch page twice and compare the `contentUrl`, `thumbnailUrl` and `<video src>`; any change between fetches (cache-busting tokens, signed URLs) breaks previews and indexing (Google video: Danielle Marshak, 2022). Not in the SEO Auditor yet; check with two `curl` fetches or URL Inspection.
- Poster image plus load-on-demand player (Google video: Martin Splitt and John Mueller, 2025, "Lazy loading demystified") is right for supplementary pages only; on watch pages Google's docs say not to rely on user actions to load the video (T49, Avoid item 19). A consent banner that must be clicked before a third-party player loads has the same effect on a watch page (conservative reading of "don't rely on user actions"; Google is silent on consent tools): self-host or accept text-result-only for that page.
- Currency: current.

### T65. Formats beside the long video
- Short vertical videos (usually under a minute) can appear in Search if they live at a crawlable URL; many app-first platforms also publish web pages for them (Google video: Danielle Marshak, 2022).
- For how-to and product topics, offer short clips (e.g. the product in use) alongside the long video and the text, because Google wants to show each format where it fits (same video). Feeds T58 (Shorts) and T60 (product video).
- Whether a query shows video results changes as Google learns from what people choose; have good video ready where people want it (Google video: Gary Illyes, 2021). Check with the double-dip test (T1).

### T66. Own site as home, platforms for reach
- Creators on video platforms are exposed to rule and algorithm changes; keep your own site as home and publish part of the work on platforms to be found (Google video: Alan Kent, 2022).
- Platforms recompress video and images and mix your work with unrelated posts; your own watch pages control context, order and quality (Google video: John Mueller, 2025).
- Link the channel from the site and list it in Organization `sameAs` (with the other real profiles).

### T67. Accessibility and evergreen production
- Title cards, episode numbers and other "decorative" graphics need readable size and contrast (Google video, 2022).
- For demos in documentation use a short looping video with pause controls instead of a GIF: GIFs can't be paused, distract and cause accessibility problems (Google video: Lizzi Sassman, 2024). See Avoid item 33.
- Evergreen explainers: pick formats that rarely need updating (animation suits stable topics, not fast-changing news), schedule reviews for accuracy, language, visuals and voice-over, and subtitle in the languages your audience uses (Google video: Cherry, 2021).
- List the questions each video answers in its description, so people with the same question find it (Google video, 2024); same idea as question-shaped chapter labels (T21).

### T68. Creator surfaces in Google Search
- Search Console platform properties: besides a YouTube channel (T62), Instagram, TikTok and X profiles can be added to see how that content performs in Google Search (Google video: John Mueller, 2026; Google docs changelog 29 Jul 2026). Owner login needed.
- Search profiles: creators (US first, then Canada and India, per the video) can have a Google Search profile that gathers content from several platforms and gains followers; Google documents a Search profile badge for websites (Google docs changelog, 16 Sep 2026; Google video: John Mueller, 2026). Availability is limited: check before advising.
- Timely, high-quality social content can appear in Discover with the creator's profile and a follow button (Google video: John Mueller, 2025). Not the same as the old website Follow (RSS) feature, which Google removed from Discover in Nov 2025 (Google docs changelog, 19 Nov 2025).

### T69. Second-pass notes on existing techniques
- **T47 (Clip/SeekToAction):** the markup and file-fetch rules apply to video on your own pages; a video platform implements them on its own pages (Google docs: key moments "if your video is embedded on your web page or you're running a video platform"; Google video: Danielle, 2021).
- **T50 (video sitemaps):** useful but less important now that Google finds media on pages more easily (Google video: John Mueller, 2026); the `video:category` tag stopped being used in 2022.
- **T52 (remove/restrict):** robots.txt reliably keeps video, image and audio files out of Search, because Google has nothing to show for an uncrawled file; never block files you want indexed (Google docs: robots.txt introduction; Google video: Gary Illyes, 2022).
- **T53 (live):** pre-record the main talk to avoid connection failures and add a live Q&A (Google video: Gary Illyes, 2020); the LIVE badge rules still apply to the live part.
- **T45 (watch page):** a page where the video is the main content can get a prominent video preview; supportive videos get a smaller treatment or none (Google video, 2019; Danielle, 2021), consistent with Google's watch-page rule.
