# What Google says about AI search (paraphrased)

Local copies were fetched 2026-10-26. "Updated" is the last-updated date shown on the page; blog posts show their publish date. These are short paraphrases; read the page before quoting it. Where Google's docs and any video, tool or study disagree, this file wins.

## Core pages

### Optimizing your website for generative AI features on Google Search
https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (updated 2026-07-10; published 15 May 2026)
- SEO best practices still apply, because AI Overviews and AI Mode are rooted in core ranking and quality systems.
- They use **RAG/grounding**: retrieving indexed pages and showing clickable supporting links.
- They also use **query fan-out**: concurrent related sub-queries.
- "AEO" and "GEO" are, from Google's view, still SEO. Evaluate third-party AEO/GEO advice against the official guidance.
- **Non-commodity content** is the most important factor long term: a unique point of view, first-hand experience, expert takes beyond common knowledge, content organised for readers, and high-quality images and video.
- Don't create separate content for every query variation or fan-out query to manipulate rankings or AI responses: that is **scaled content abuse**. AI-assisted content must meet Search Essentials and spam policies.
- Technical: a page must be indexed and snippet-eligible. A site must also be **included in Search generative AI features in Search Console**. Indexing isn't guaranteed. Other technical points:
  - follow crawling best practices (crawl budget only matters for very large sites);
  - semantic HTML is good but needn't be perfect;
  - follow JS SEO practices (Google processes JS if it isn't blocked);
  - provide a good page experience;
  - reduce duplicate content.
- Local and e-commerce: AI responses can include product listings and local business info. Merchant Center feeds and Business Profiles help. **Business Agent** is a conversational brand experience on Search.
- **Myths, ignore for Google Search:**
  - llms.txt and other AI files, markup or Markdown (fine for other systems; neither helps nor harms Google);
  - "chunking" content (no ideal page length);
  - rewriting content for AI (AI understands synonyms; no need for long-tail variants);
  - seeking inauthentic mentions;
  - overfocusing on structured data (not required; no special schema; still useful for rich results).
- Measure with the Search Console **Generative AI performance report**. No third-party tool has access to Google's internal ranking or AI systems.
- **Agents**: browser agents may use screenshots, the DOM and the accessibility tree to complete tasks. See web.dev's agent-friendly site guidance. Protocols like the Universal Commerce Protocol (UCP) are emerging.

### AI features and your website
https://developers.google.com/search/docs/appearance/ai-features (updated 2025-12-10)
- There are no additional requirements or special optimisations for AI Overviews or AI Mode. Eligibility = indexed + snippet-eligible (Search technical requirements).
- AI Overviews show only when additive to classic Search and "often don't trigger". AI Mode suits exploration and comparisons. The two may use different models and techniques, so their links differ.
- Best practices:
  - crawling allowed in robots.txt **and by any CDN or hosting infrastructure**;
  - internal links;
  - page experience;
  - important content in text;
  - images and video;
  - structured data that matches visible text;
  - up-to-date Merchant Center and Business Profile.
- No new machine-readable files, AI text files or special schema are needed.
- Measurement: AI-feature appearances are included in Search Console Performance (Web search type). Google says clicks from AI-Overview result pages are "higher quality" (users spend more time on the site).
- Control:
  - robots.txt for Googlebot governs Search crawling;
  - `nosnippet`, `data-nosnippet`, `max-snippet` and `noindex` limit what is shown;
  - Google-Extended limits training and grounding in some *other* Google systems.
- Troubleshooting: verify the control in URL Inspection, then allow days to months for recrawl.

### Robots meta tag, data-nosnippet and X-Robots-Tag
https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag (updated 2026-03-24)
- `nosnippet` applies to web search, Images, Discover, AI Overviews and AI Mode, and prevents use as a direct input to AIO/AI Mode.
- `max-snippet:[n]` also limits how much text can be used as AI input. It doesn't override separately granted permissions (structured data, licences).
- `data-nosnippet` works on `span`, `div` and `section`. Don't toggle it via JS after load.
- With conflicting rules, the more restrictive one applies.
- Structured data remains usable inside `data-nosnippet`.

### Using generative AI content on your website
https://developers.google.com/search/docs/fundamentals/using-gen-ai-content (updated 2026-10-01)
- Generative AI is fine for research and structure. Many pages without added value may be scaled content abuse.
- Fact-check everything, including titles, meta descriptions, structured data and alt text.
- Give context on how content was created.
- Merchant Center: AI images need IPTC `DigitalSourceType` `TrainedAlgorithmicMedia`, and AI-generated titles and descriptions must be labelled.
- The rater-guideline sections on scaled abuse (4.6.5) and low-effort content (4.6.6) are useful self-checks; raters don't directly affect ranking.

### Creating helpful, reliable, people-first content
https://developers.google.com/search/docs/fundamentals/creating-helpful-content (updated 2026-10-05)
- Self-assessment questions. Warning signs: writing to a word count ("No, we don't" have one), and changing dates to look fresh without substantial change.
- Who/How/Why: bylines where expected; disclose AI or automation where readers would ask; create primarily to help people.
- Effort means human work. Automatically generated text without oversight is "little to no effort".

### Spam policies
https://developers.google.com/search/docs/essentials/spam-policies (updated 2026-08-28)
- Spam includes attempts to manipulate generative AI responses in Google Search (clarified 15 May 2026).
- Scaled content abuse includes using generative AI to make many pages without value.
- The site reputation abuse policy changed in Aug 2026 (EEA enforcement approach).

## Blog posts

- **Top ways to ensure your content performs well in Google's AI experiences** (21 May 2025), https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search: unique non-commodity content; page experience; technical access (Googlebot not blocked, HTTP 200, indexable); preview controls; structured data matching visible content; multimodal (images, video, Merchant Center, Business Profile); value visits by conversions, not just clicks.
- **A new resource for optimizing for generative AI** (15 May 2026), https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing: announces the AI optimization guide (non-commodity content, local/shopping/image/video tips, AEO/GEO myths, AI agents).
- **Search Generative AI performance reports in Search Console** (3 Jun 2026), https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports: dedicated Search and Discover views of AI-feature **impressions** by pages, countries, devices and dates (hourly to monthly). The data also stays in overall Performance. **Rolled out to all sites 31 Aug 2026.**
- **Web multimodal search performance reporting** (24 Sep 2026), https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc: a new multimodal search-type filter (Lens, Circle to Search, image uploads, Chrome "Search this image") in Performance and the Generative AI report.

## Documentation changelog items relevant to AI search
https://developers.google.com/search/updates (updated 2026-10-23)
- 21 Oct 2026: the "control what you share" page now lists the robots meta tag, `data-nosnippet`, `X-Robots-Tag` and the **Search generative AI control**.
- 1 Oct 2026: the gen-AI content guide was updated with rater-guideline references.
- 20 Aug 2026: custom Preferred Sources button.
- 5 Jun 2026: guidance on third-party SEO tools, services and advice.
- 15 Jun 2026: llms.txt note added to the AI guide; FAQ rich result docs removed.
- 27 May 2026: Preferred Sources rolling out to AI Overviews and AI Mode.
- 15 May 2026: AI optimization guide added; spam policies clarified to cover generative AI responses.
- 8 May 2026: FAQ rich result deprecated; no longer shown from **7 May 2026**.
- 20 Apr 2026: "read more" deep-link best practices. Content should be visible without tabs or expanders, with no forced scroll and no stripping of hash fragments.
- Mar 2026: the outdated JS/accessibility section was removed; Google has rendered JS for years.
- Nov 2025: crawler docs moved to developers.google.com/crawling. Google-Pinpoint and Google-CWS were added as user-triggered fetchers (Google-NotebookLM in Oct 2025).
- June 2025: AI Mode counts toward Search Console Performance totals.
- May 2025: the AI features and gen-AI content pages were added.
- Google-Extended: added Sept 2023. Updates clarified that it covers Gemini Apps and Vertex AI and **doesn't affect Google Search**.
- Sept 2023: HowTo rich results removed; FAQ limited to authoritative government and health sites (then retired 2026).

## Crawlers and business details

- **Overview of Google crawlers and fetchers**, https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers (updated 2026-06-12):
  - common crawlers always respect robots.txt for automatic crawls;
  - special-case crawlers have agreements with sites;
  - user-triggered fetchers act on a user's request;
  - Google egresses mainly from US IP addresses.
- **Establish your business details with Google**, https://developers.google.com/search/docs/appearance/establish-business-details (updated 2025-12-10):
  - claim and verify the Business Profile;
  - verified representatives can update the knowledge panel;
  - use knowledge panel Feedback after at least a week since the markup was crawled;
  - test markup with the Rich Results Test.
- **Debugging Search traffic drops**, https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops (updated 2025-12-10): check the Search Console Data Anomalies page first; a drop can be a logging error.
- **Structured data general guidelines**, https://developers.google.com/search/docs/appearance/structured-data/sd-policies (updated 2026-07-10): markup must reflect visible content.

## Google Search Central videos (Search Relations team)

- **"Should I use markdown for my site?"** (Search Off the Record, 15 Jun 2026; Mueller, Splitt):
  - HTML pages are "basically the main thing" for search and AI discovery;
  - don't publish parallel Markdown copies; llms.txt for discovery "doesn't make any sense at all";
  - Markdown suits developer docs only, generated from one source;
  - agent standards (llms.txt, well-known files, WebMCP) are unsettled, with consolidation expected within about a year.
- **Snippet controls** (Search for Beginners): `nosnippet`, `max-snippet` and `data-nosnippet` shape snippets; later docs extend them to AI features.
- **Crawling infrastructure** (Illyes, 2026):
  - Googlebot is one client of a shared crawling service;
  - don't geo-block US IPs;
  - crawlers (batch) and fetchers (user-triggered) use different IP ranges;
  - verify Googlebot by reverse DNS.
- **Google I/O 2023 keynote** (currency note): SGE became AI Overviews (May 2024), Bard became Gemini (Feb 2024), and Google-Extended (Sept 2023) does not control AI Overviews.

- **Second pass, video notes batches 8-33 (2019-2026)**: "AEO/GEO is a subset of SEO, like local SEO" and "don't chunk or keep an LLM version" (Danny Sullivan, John Mueller, 2025-2026); fan-out runs on the normal ranking stack and AI Mode stays citation-based (Nikola Todorovic, Martin Splitt, 2026); llms.txt not used (Mueller, Splitt, 2026); PDFs eligible for AI features (2026); AI-built sites need four basics (Mueller, 2026); robots.txt can't express training preferences (Illyes, Prommawin, 2026); Google in the IETF aipref group (Illyes, 2025). Details: `techniques-2.md` T69-T79, `claims.md`.

## Not in Google's docs (don't attribute to Google)
- The GSC impressions logging window of 13 May 2025 - 27 Apr 2026 (claude-seo; check the Data Anomalies page).
- The GA4 native AI-assistant channel (claude-seo; a Google Analytics change, not Search docs).
- Any AI citation share, CTR loss or correlation figure (`claims.md`).
- I/O 2026 agentic features such as Information Agents, agentic checkout and booking (claude-seo).
