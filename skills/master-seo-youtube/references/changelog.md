# Changelog: master-seo-youtube

## 2026-10-27: second pass (Google video notes batches 8-32)

Inputs: Google Search Central video notes batches 8-32 plus the Whisper-transcribed set, sorted into gdigest parts A-E (youtube.md). Items labelled as a note-taker's comment or currency check (e.g. "only indexes a video when it is the main content", "since 2023") were checked against the fetched docs (video best practices, video structured data, URL Inspection help, robots.txt introduction, docs changelog) before use.

### Counts
| | Count |
|---|---|
| Items read (51 notes + 12 audit-tool ideas) | 63 |
| Skipped as covered (incl. 1 hypothetical anecdote not used) | 38 |
| Added | 20, in new techniques-2.md (T63-T68, T69 notes on T45/T47/T50/T52/T53) and SKILL.md Phases B, C, E, F, H |
| Conflicts resolved | 4 items on 3 points (the "2023" date of the main-content rule, the old Search Console label, poster/on-demand loading on watch pages); docs win; recorded in claims.md |
| Moved to Avoid | 1 (GIFs for demos: techniques.md item 33); plus a SKILL.md row against the "2023"/old-label wording |
| New reference file | techniques-2.md (techniques.md was at 481 lines) |

### Most valuable additions
1. How Google reads a video (speech transcription, OCR, visuals, but page text and markup first) and the on-screen section-heading tactic for key moments (T63).
2. Two-fetch stability test for `contentUrl`/thumbnail/`src`, plus verified-Googlebot serving for protected files (T64, Phase B).
3. Consent or click gates on watch pages treated like facades (conservative), keeping on-demand loading for supplementary pages (T64).
4. Creator surfaces: Search Console platform properties beyond YouTube, Search profiles, social content in Discover, with the dated website Follow feature separated (T68).
5. Short clips and Shorts at crawlable URLs beside long videos, and the own-site-as-home rule (T65, T66).

## 2026-10-26: expert upgrade (REQ-044)

Inputs: Google Search documentation fetched 2026-10-26 (Video SEO best practices, Video structured data, URL Inspection help, robots meta tag, mobile-first indexing, AI optimization guide, AI features, spam policies, generative AI content, general structured data guidelines, Core Web Vitals, Performance report help, docs changelog, 2025-2026 blog posts); Google Search Central video notes (batches 1-7); gap analyses against claude-seo v2.2.5 and marketing-skills v2.11.17; the existing T1-T44 from Brian Dean and Ahrefs videos.

### Counts
| | Count |
|---|---|
| Techniques kept (T1-T43, some with added Google citations or notes) | 38 |
| Techniques corrected to match Google | 5 (T8, T21, T24, T36, T43) |
| Techniques added | 18 (T45-T62) |
| Items moved to Avoid | 1 (click-to-load facade on watch pages, from old Step 8 / T36) |
| New Avoid items from Google docs and gap sources | 13 (T44 items 20-32) |
| Avoid list total | 32 items in techniques.md §H; 24 rows in SKILL.md §5 |

### Corrected (old statement > new statement)
1. **Watch pages** (T36, old Step 8): "Google shows video results mainly for watch-type pages" > only videos on a watch page are eligible for video indexing; supplementary pages can still be text results and Google Images results with a video badge; one video indexed per watch page; the watch page must be indexed and performing well first.
2. **Lazy-load / facade embeds** (old Step 8): "Lazy-load embeds (facade)" for every page > on watch pages load the real player at its size on page load (facades cause "Cannot determine video position and size"); facades only on supplementary pages.
3. **VideoObject properties** (old Step 8, T36): "name, description, thumbnailUrl, uploadDate" as core > required = name, thumbnailUrl, uploadDate (with timezone); description recommended since 2023; contentUrl preferred over embedUrl; creator/author documented 24 Sep 2026; unique values per video and the same thumbnail URL across all metadata.
4. **Key moments** (T21): generic "timestamps with descriptive labels; now on desktop too" > Google's exact timestamp format, Google prefers your labels over auto-detection, YouTube chapter rules flagged as YouTube Help, Clip/SeekToAction for own players (>= 30 s, deep-linkable), `nosnippet` as the only opt-out; the unverified desktop detail removed.
5. **Measurement** (T43): "Search appearance Videos/video features" > Search type Video (Videos tab) vs Search appearance Videos (main results) kept separate; Video rich result report, URL Inspection video section, Generative AI report (all sites 31 Aug 2026), multimodal search type (24 Sep 2026) and the YouTube platform property (29 Jul 2026) added.
6. **AI answers** (T8): Ahrefs "YouTube is the most cited domain" presented as method > labelled as correlational claims; Google's rule added (video SEO docs = gen-AI optimisation; no special files or markup; measure with the Generative AI report).
7. **Thumbnails** (T24): design rules only > Google's technical thumbnail requirements added (formats, 60x30 px minimum, transparency, stable URL, crawlable).

(Items 6-7 are counted within the five corrected techniques: T8 and T24.)

### Added techniques
T45 watch page per video · T46 complete VideoObject (with template) · T47 Clip / SeekToAction · T48 discoverable and fetchable video · T49 embed performance without breaking indexing · T50 video sitemaps and mRSS · T51 preview and snippet controls · T52 remove, expire, restrict · T53 live streams (BroadcastEvent + Indexing API) · T54 Search Console monitoring loop · T55 text layer for AI answers · T56 competitor research by YouTube Data API / DataForSEO · T57 distribution half-lives · T58 Shorts, podcasts, sponsored creator video · T59 production tooling and labelled AI video · T60 e-commerce product video · T61 Business Profile video · T62 Search Console platform property for a YouTube channel.

### SKILL.md restructure
- Rewritten from a 10-step creator workflow into an operating procedure: A diagnose (with free checks and SEO Auditor commands), B fix video indexing, C markup, D topics, E script/produce/upload, F site work and promotion, G log changes, H measure, I paid (owner-approved).
- New sections: Google video eligibility checklist, "for AI answers" checklist, automation and hand-offs, "ask the owner" list.
- Avoid table expanded with dates (24 rows).

### Moved to Avoid
- Click-to-load facade on watch pages (Google: video best practices 2025-12-18; URL Inspection help).

### New Avoid items
LearningVideo markup (12 Jun 2025 / 9 Sep 2025) · HowTo markup (Sept 2023) · FAQPage for SERP benefit (7 May 2026; docs removed 15 Jun 2026) · video carousel markup (docs removed 17 Apr 2024) · `interactionCount` (Oct 2019) · deprecated video sitemap tags (6 May 2022) · Indexing API for non-live video · expiring CDN URLs / fragments / data URLs / transparent thumbnails · llms.txt and AI text files (AI guide 2026-07-10) · compilation pages of embedded videos (scaled content abuse) · FID (INP since Mar 2024) · unlabelled AI footage presented as real · tool composite scores treated as Google's view (5 Jun 2026).

### Not placed or unverified
- Search Console impressions/position bug window (13 May 2025 - 27 Apr 2026): from claude-seo; not in the fetched Google docs. Kept as "verify" only.
- Merchant Center `video_link` (30 Jun 2026): from claude-seo; Merchant Center Help not fetched.
- Indexing API quota "200/day": from claude-seo; Google updated the quota page 16 Oct 2026 (not fetched).
- Video sitemap documentation page and the "analyze social and video platform content" guide: not in the fetched set; described from the changelog and claude-seo.
- claude-seo's "Dec 2025 note that JS-injected structured data is processed late": not found in the fetched docs; Google's JS SEO page says JS-generated JSON-LD works if tested. Kept as "prefer server-rendered, JS is acceptable".
- YouTube chapter rules (0:00 start, 3+ stamps, 10 s segments): YouTube Help, not Google Search docs; flagged "re-check".
- claude-seo `validate-schema.py` hook (blocks JSON-LD with placeholders/deprecated types): a Claude Code hook, not a skill step; mentioned only via the `claude-seo:seo-schema` hand-off.
- YouTube ranking specifics (Shorts ranking, YouTube Live beyond the Google LIVE badge): no authoritative input; left as "check YouTube Help".

## 2026-10 (initial)
- Distilled T1-T44 and claims from 545 Brian Dean and Ahrefs videos.
