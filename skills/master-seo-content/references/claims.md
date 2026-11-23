# Attributed claims (content and on-page)

Numbers below are what the presenters said in their videos (Brian Dean / Backlinko; Ahrefs: Tim Soulo, Sam Oh, Joshua Hardwick and others). They are claims, not verified facts: most are single-site case studies or correlation studies, often promoting the presenter's own tool or course. When you cite one, attribute it ("Ahrefs reports ..."). Google's own statements win where they disagree. Source ids are YouTube video ids.

Refreshed 2026-10-26: sections 7-8 add figures used by the helper skills (claude-seo, marketing-skills) and statements by Google staff in Search Central videos and docs. Helper-skill thresholds are their own heuristics, not research results and not Google rules. Google's documentation itself is summarised in `google.md`. Section 9 (2026-10-27) adds figures from the second pass of Google video notes and the conflicts resolved in it.

## 1. Conflicting or overlapping figures, side by side

### Content length
| Claim | Who | Source |
|---|---|---|
| Average first-page result has 1,890 words | Brian Dean (own Backlinko study) | B9x3IkU8eaw, EceSgY9bDnc |
| Top-10 pages averaged 2,000+ words (2012, correlation only) | serpIQ study, cited by Sam Oh | AYlL4ZN1zHA |
| Median #1 result is ~800 words | Ahrefs | ZWiNz-7gZ24 |
| Word count correlates 0.04 with AI Overview citation; 53.4% of cited pages are under 1,000 words | Ahrefs | 5OccF4g0UKI |
| Referring domains rise with word count to ~1,000 words, then correlate strongly negatively; organic traffic correlates moderately positively up to 2,000 words and moderately negatively beyond (900M-page study) | Ahrefs | EeocVsZQZ-M |
| "Long form" defined as 1,000-7,500 (HubSpot), 1,200+ (WordStream), 700-2,000 (MarketMuse) | quoted by Ahrefs | EeocVsZQZ-M |
| "Word count is not a ranking factor" | John Mueller, quoted by Sam Oh | AYlL4ZN1zHA |
| Short pages that rank: "how to turn off iPhone 12" #1 page 283 words (EJj4CpzawPI) vs 185 words (btwC4zmewss), measured at different times; Ahrefs' 628-word backlink-checker page ~130,000 visits/month; a 76-word image page 170,000+ (lu9-GvQGZAE) | Ahrefs | EJj4CpzawPI, btwC4zmewss, lu9-GvQGZAE |

| Word floors per page type: homepage 500, service 800, blog 1,500, product 400, location 500-600, FAQ page 800 ("coverage floors") | claude-seo quality-gates.md (heuristic) | - |
| "Ideal blog post length is 1,500-2,500 words" (example block) | marketing-skills ai-seo content-patterns | - |
| "No magical word count target, minimum or maximum"; "there's no ideal page length" | Google (starter guide 2025-12-10; AI guide 2026-07-10) | google.md |

Read: no length target. Google says length isn't a factor; the Backlinko and serpIQ averages are older correlation studies; helper-skill floors are heuristics Google contradicts (avoid.md L1).

### Featured snippets come from page one
| Claim | Who | Source |
|---|---|---|
| ~99% of snippets come from page-one results (2M snippets) | Brian Dean citing Ahrefs | fnjAr17WZC8 |
| You need a top-10 ranking to win one (2M snippets) | Ahrefs | IIU3GJi3kW4 |
| 99.58% of snippet pages rank top 10 | Ahrefs | -p0XyoO1WSA, JV5GQxLDZ70, WfxOZJ3wrGU |
| ~8-8.6% of clicks go to the featured snippet | Ahrefs | -p0XyoO1WSA, JV5GQxLDZ70, WfxOZJ3wrGU |

### Exact keyword on the page
| Claim | Who | Source |
|---|---|---|
| 75% of top-10 pages don't contain the exact query anywhere (2M queries) | Ahrefs | -bJtZPgsGyk |
| ~85% of top-10 pages lack the exact keyword in the H1 | Ahrefs | ZWiNz-7gZ24 |
| Only a small correlation for exact-match keyword placement | Ahrefs | gDYjjkvtOVo, taU9P98zfjk |
| Keyword-in-URL showed a slight negative correlation | Ahrefs | ZWiNz-7gZ24 |
| Healthline ranks #1 for "diet plan" with one mention | Ahrefs | lu9-GvQGZAE |
| Over-optimised pages still rank "as long as it's relevant" (contradicts Google spam policies) | Tim Soulo | n458LcMzqQg |
| Google weights header text slightly more than body text (personal belief, unconfirmed) | human contestant in an Ahrefs video | QbBHLuxwc4I |

### URL length
| Claim | Who | Source |
|---|---|---|
| Short URLs correlate with better rankings | Ahrefs | gDYjjkvtOVo, taU9P98zfjk |
| Median top-ranking URL ~17 characters | Ahrefs | ZWiNz-7gZ24 |

### Meta description rewrites
| Claim | Who | Source |
|---|---|---|
| Google rewrote meta descriptions ~63% of the time (192,000 pages) | Ahrefs | IrFAeQgzE7w, xsVTqzratPs |
| Google sets no length limit on titles or meta descriptions; both truncate to device width; snippets come mainly from page content | Google (title-link 2025-12-10; snippet 2026-04-20) | google.md |
| Titles 50-60 chars "never under/over"; descriptions 130-150 (brief) or 120-160 (quality gates) | claude-seo (heuristics, contradicted as hard rules) | avoid.md L17 |
| Meta description 150-160 characters with keyword and CTA | marketing-skills seo-audit (heuristic) | avoid.md L17 |

### Deleting or pruning content
| Claim | Who | Source |
|---|---|---|
| Ahrefs deleted nearly half its old posts/articles with no traffic loss | Tim Soulo | chhuYT6jVPQ, uG1TG6z8Mz4 |
| A content audit deleting 31.7% of pages gave +7.5% traffic | Ahrefs | 73lj6m6Xulc |
| Ahrefs deleted 200+ low-quality blog pages and organic traffic increased | Joshua Hardwick | vdFm0J-tizI |
| Deleted 74% of a bought blog's pages, then 80%+ more organic traffic (not attributable to the audit alone) | Sam Oh | tWNvAGwiVqo, 73lj6m6Xulc |
| Siege Media ~+50% after pruning ~15%; Robbie Richards +79% | cited by Ahrefs | tWNvAGwiVqo, 73lj6m6Xulc |
| Proven.com cut ~50,000 to ~4,000 indexed pages: organic +50% in 21 days, +88.3% after three more weeks | Brian Dean | aZCIbskIFkk |
| Proven.com deleted 10,000 pages and traffic rose within six weeks (figure garbled in the video) | Brian Dean | P_hPlUpLD54 |
| iRunFar: organic +249% and revenue per buyer's guide +140% after cutting ~25 guides and scheduled updates | Ahrefs | Sk8MAbD39Qw |

Read: Google says "deleting content is a last resort" (core updates doc, 2025-12-10) and that removing lots of older content to seem fresh won't help (creating-helpful-content, 2026-10-05). These case studies don't isolate deletion from other changes. The Proven.com figures differ between two Brian Dean videos (~46,000 removed vs 10,000).

### Refreshing / republishing content
| Claim | Who | Source |
|---|---|---|
| Updating ~40 posts lifted traffic 25.71% (~410,322 more visitors/year); one post +85.2% | Brian Dean | bkI3zrNesBs |
| Updating posts lifted site organic traffic 24.6% (~249,000 visits/year); only ~20 of 70 posts needed it | Brian Dean | SEQBi9LtZjQ |
| An overhaul lifted a page 250%+ | Brian Dean | 8wNTbifE8QU |
| A refresh gave 50.95% more traffic in seven days; a relaunch brought almost 5,000 visitors in one day | Brian Dean | IkgLUo82eWg |
| A refreshed post moved 16 to 4 within a day and doubled to 20,000+ monthly Google visits | Ahrefs | Ghtc28vjrys |
| 61 of its 250 posts were republished and nearly all gained traffic over 3 years | Ahrefs | 9HWna4hK47c |
| Gap-filled post reached #1 in New York and all 50 US states within a day | Ahrefs | puoIIsszZdw |
| Almost tripled organic traffic in a few months without building links | Sam Oh | jSOq3ysvBk8 |

### Intent rewrites
| Claim | Who | Source |
|---|---|---|
| Intent rewrite lifted a post's organic traffic 70.4% | Brian Dean | OUqMSy_vNys |
| Intent rewrite took "SEO campaign" to #1 within weeks | Brian Dean | p6KTT217iI8 |
| On-page SEO data study rewritten as a guide: ~40 to 6 in 4 days | Sam Oh | Rm1MbJneLSI, PZHF_Yyohhw, tBjn5TlCZ4c, oRGUdHlOqI0 |
| Mis-ranked page averaged 1 min 12 s vs ~3-minute site average; fell 6 to 33 for the wrong term while reaching #1 for the right one | Brian Dean | lyiikzjg9a0 |

### Click-through rate
| Claim | Who | Source |
|---|---|---|
| CTR ~33% at #1, 15% at #2, 10% at #3 (dated benchmark) | Ahrefs | ZWiNz-7gZ24, mz0NGqjkx7Y |
| Moving from under 1% to 2% CTR more than doubles a keyword's traffic | Sam Oh | jqEoZsIOrYw |
| New title/description raised Proven.com CTR 64.1%; intro/layout changes raised dwell time ~12% | Brian Dean | aZCIbskIFkk |
| "Google Analytics" results clicked 5% vs 51% for "how to use Google Analytics" | Ahrefs | JV5GQxLDZ70 |
| Rand Fishkin's tweet-driven click test moved a result 7 to 1 in ~3 hours; Brian's list-building post moved 12 to 5 after a title change (while also building links) | Brian Dean | L_6zAGJ-JO4 |
| Numbered headlines +36% clicks (Conductor); brackets +38% CTR (HubSpot/Outbrain) | cited by Brian Dean | EceSgY9bDnc, SwksMt9mE6Y |

Read: click tests do not prove CTR is a direct ranking factor (see techniques.md L4).

### Reading level targets (guideline figures that differ)
| Figure | Source |
|---|---|
| Grade 6-8 in Hemingway | q0Ujy3EN0lk, IrFAeQgzE7w, 8BdZ0dUu7VQ, chhuYT6jVPQ |
| About grade 5-6 | xsVTqzratPs, gDYjjkvtOVo, taU9P98zfjk |
| Grade 5-9 | mz0NGqjkx7Y, ZWiNz-7gZ24 |
| 50% of the US population reads below an 8th-grade level (Sam Oh) | taU9P98zfjk |
| Users read 20-28% of words (Nielsen Norman, quoted by Ahrefs) | ZWiNz-7gZ24 |
| Flesch Reading Ease 60-70, average sentence 15-20 words, paragraphs 2-4 sentences | claude-seo (heuristic) |
| Sentences under ~25 words, paragraphs 2-4 sentences, max three conjunctions | marketing-skills copy-editing (heuristic) |

Read: all reading-level targets are writing heuristics. Google doesn't use readability scores (Mueller, as cited by claude-seo); Google's own questions are whether content is easy to read, well organised and free of spelling and style issues.

## 2. Featured snippets: results
- Snippet bait took Brian Dean from ~5 to 200+ featured snippets (Ahrefs data); one snippet brings 10,000+ visits a month; one page reached 23,500 organic visits a month (fnjAr17WZC8).
- Ahrefs' blog ranks for 1,000+ featured snippets bringing 25,000+ monthly US visits (nsxs1ExD8Lo).
- Ahrefs' LLM snippet rewrites won 3 of 9 snippets ("SEO vs SEM", "keyword cannibalization", "marketing funnel", "PageRank" among the targets), outranked Wikipedia, held "SEO vs SEM" #1 for over a month, gained ~10,000+ monthly visits across 9 URLs, and lost snippets within hours of reverting (single uncontrolled test on a DR91 site) (dHW-izBq2-I).
- Heading rewrite: "blogging tips" post went 7 to #1 on mobile within ~3 hours (desktop to 6) and held the snippet in all 50 US state capitals five days later (Sam Oh, zlNIHl92b3k).

## 3. Rankings, traffic and page outcomes
- The average #1 page also ranks for nearly 1,000 other top-10 keywords (Ahrefs, EJj4CpzawPI).
- Ahrefs' "website traffic" article ranked #5 yet got ~6,000 US visits from 600+ keywords (Tim Soulo, 9LF3NGKJsD8).
- 91% of content gets no Google traffic; a ~1-billion-page study found 90%+ get zero search traffic and 4.5% get 1-10 visits/month (Ahrefs, DvwS7cV9GmQ, xn2XCFqREbU).
- Only 5.7% of new pages reach the top 10 within a year (Tim Soulo, chhuYT6jVPQ).
- Only 22% of top-10 pages were under a year old (2M-keyword study) (Ahrefs, _TcURPdmTn8).
- Ahrefs gets ~4,000 image-search visits per 28 days vs ~500K monthly organic blog visits (IrFAeQgzE7w).
- A 5-year-old Backlinko post still gets 12,000+ Google visits a month; Backlinko reached 426,496 visits a month (Brian Dean, SwksMt9mE6Y).
- One reader case study drew 13,486 visitors in its first month (Brian Dean, bkI3zrNesBs).
- Fiverr test: publishing a second page on the same topic knocked the original out of the top 100; consolidating brought it back in four days (Ahrefs, xDxNZPBTaVg).
- That Fit Friend fell from ~145,000 to ~900 visits after the helpful-content update and later nearly doubled its old peak after a UX and first-hand rebuild (Ahrefs, YHqtNdbAkfY).
- ~90% of Exploding Topics traffic came from about four templates (Brian Dean, lte-d42t8aQ).
- One AI-improved list page brings thousands of visitors a month and significant MRR (Brian Dean, e4uekSWTzFM).
- An acquired site filled with AI content and ads disappeared from Google (the owner's account in an Ahrefs video, lEN3eApdPnA).

## 4. Engagement, sharing and conversion
- Long headlines +76% shares, long-form +77% shares (BuzzSumo); an image = 94% more views/traffic (Skyword); short sentences are easier to understand (American Press Institute); testimonials lift sales up to 62% (BigCommerce) — all cited by Brian Dean (EceSgY9bDnc, SwksMt9mE6Y, 263xIymvLl4, zYwRt8b7urw, 9qZcT9I8W4g).
- Home-page and content-upgrade changes lift opt-in from 1-2% to 8-10% for sites with a few thousand monthly visits (Bryan Harris, doZQ1CbmC50).
- Ahrefs' survey-based guest-blogging post earned 100+ links from 60 sites and ~10,000 visits (Tim Soulo, Q3deuXtXsrw).
- Pages linking out to DR70+ sites rank higher (Ahrefs, correlation only) (mz0NGqjkx7Y).

## 5. AI-assisted writing
- AI-drafted posts were rated ~60% publish-ready; the tasks took ~1 week by hand vs ~3 minutes with AI (Ahrefs, 3iNJeArrUu4).
- Blind writer test: $0.02/word writer 1,596 words ($31.92, 1 day); $0.15 writer 952 words ($142.80, 4 days); $0.40 writer 837 words ($334.80, 6 days); the three reviewers each picked a different favourite (Sam Oh, LCmcW2kpLjg).

## 6. Statements attributed to Google staff (via the videos)
- "There's no such thing as LSI keywords", "Word count is not a ranking factor", "There's no magic EMD bonus" (John Mueller, quoted by Sam Oh, AYlL4ZN1zHA).
- Structured data gives no generic ranking boost (Mueller, quoted in gDYjjkvtOVo).
- Keywords in URLs are a very small factor (Mueller, quoted in ZWiNz-7gZ24).

Opinion-type figure (not data): Tim Soulo calls intent "roughly 80%" of on-page optimisation, by his own admission an arbitrary number (-bJtZPgsGyk).

## 7. Figures used by the helper skills (heuristics, added 2026-10-26)
Use these as internal rules of thumb only; say whose they are. None is a Google rule.

| Figure | Who | Where used |
|---|---|---|
| E-E-A-T weights Trust 30, Expertise 25, Authoritativeness 25, Experience 20; bands 90-100 / 70-89 / 50-69 / 30-49 / 0-29 | claude-seo eeat-framework.md | M5 (internal only) |
| Internal links 3-5 per 1,000 words; 5-10 in a 1,500-word post; 3-5 on service pages; 2-4 on product pages | claude-seo seo-content, quality-gates.md | S9 (Google: "no magical ideal number") |
| Alt text 10-125 characters | claude-seo seo-images | R2 |
| Image size targets: thumbnails <50 KB (warn >100, critical >200); content <100 KB (warn >200, critical >500); hero <200 KB (warn >300, critical >700) | claude-seo seo-images | R5 |
| Programmatic gates: warn at 100+ pages without review, stop at 500+ without justification; flag <40% unique content, consider stopping <30%; flag <300 words; review 5-10% sample; batches of 50-100, watch 2-4 weeks; >80% field overlap = near-duplicate records | claude-seo seo-programmatic, quality-gates.md | Q2-Q3 |
| SERP page-type consensus >60% strong, 40-60% mixed, <40% fragmented; SXO score page type 15, depth 15, UX 15, schema 15, media 15, authority 15, freshness 10 | claude-seo seo-sxo | N7 |
| Personas scored on relevance, clarity, trust, action (25 each); 4-7 personas | claude-seo seo-sxo | briefs-and-templates.md |
| Form fields: ~3 baseline; 4-6 fields cost ~10-25% of completions; 7+ cost 25-50%+ | marketing-skills cro form.md | P3 |
| Post-specific content upgrades convert 2-5x generic sidebar CTAs | marketing-skills lead-magnets | P4 |
| Expert-panel gate: every persona at least 7/10, average at least 8 | marketing-skills copy-editing | O2 |
| Voice-of-customer confidence: High = 3+ independent unprompted sources; Medium = 2 or prompted; Low = 1; at least 5 data points per segment | marketing-skills customer-research | N11 |
| Refresh cadence: pricing/product/service pages quarterly; high-traffic posts ~6 months; comparison pages 3-6 months; evergreen guides yearly | marketing-skills content-refresh; claude-seo quality-gates.md | S4 |
| ~45% less low-quality, unoriginal content in results after the March 2024 enforcement | Google's public figure as reported by claude-seo (not in the fetched docs) | context only |

## 8. Statements by Google staff and Google pages (added 2026-10-26)
- "There's no magical word count target, minimum or maximum"; E-E-A-T is not a ranking factor; heading order doesn't matter for Search; keywords in domain or URL have "hardly any effect" (SEO starter guide, 2025-12-10).
- Keywords in domains or URL paths are "an incredibly small signal" that matters only for an empty new page; underscores join words into one (Gary Illyes, "What can you actually put in a URL?", Oct 2026).
- Semantic HTML "is not a ranking factor"; section, article and div are treated about the same (Ask Googlebot, 2023).
- Duplicate content doesn't affect perceived site quality; canonicals are hints (Martin Splitt, 2024).
- High impressions with few clicks can mean content doesn't match expectations (Martin Splitt, 2023).
- Quality affects crawling, indexing and ranking and is learned per URL pattern; moving low-quality UGC off the main site reportedly improved crawling (Gary Illyes, 2023; anecdotal). "Delete pages under 7 clicks" was a joke.
- Normal HTML pages are "basically the main thing" for search and AI discovery; optimising llms.txt for discovery "doesn't make any sense at all" (John Mueller, June 2026).
- Clicks from results pages with AI Overviews are "higher quality" (Google ai-features doc and May 2025 blog; Google's own claim, no data published).
- "Using AI doesn't give content any special gains. It's just content." (Google AI content FAQ, Feb 2023).

## 9. Google video notes, second pass (batches 8-32, added 2026-10-27)

### Figures and anecdotes from Google staff (single cases; attribute when citing)
| Claim | Who |
|---|---|
| Google merged 7-8 getting-started guides into one SEO Starter Guide, cut from about 8,500 to about 3,000 words; it became Search Central's top page with a 91% "helpful" rating vs a 75% baseline | Lizzi Sassman and Gary Illyes, 2024 |
| Help content built from the most common support emails cut support contacts by about 80% | Vanessa Fox (guest), 2022 |
| After de-SEOing, a help page's organic share fell from about 40% to 20% and consumer support requests dropped (fewer clicks was the goal) | Lizzi Sassman, 2022 |
| An agency client removed keyword stuffing: conversions rose and rankings didn't drop | Rio Ichikawa, 2024 (anecdote) |
| Near-identical templated pages were indexed only after each H1 named its specific subject | Miriam and John Mueller, 2022 (single case) |
| "3,000 words to rank" was a made-up joke | Gary Illyes, 2020 |
| Removed-feature pages kept as an interim answer for about six months, then redirected; event microsites archived after about two years | Lizzi Sassman and John Mueller, 2024 (Google's own practice, not a rule) |
| John Mueller's blog points links in posts older than about five years to the Wayback Machine | Lizzi Sassman and John Mueller, 2022 (one site's practice) |
| After a copyright counter-notice, the claimant has 10 business days to show legal action | Aurora, 2021 (check the current legal help page before relying on it) |
| 160 characters for meta descriptions is only an industry convention; Google has no fixed limit | John Mueller, 2019; Aleyda Solis (guest), 2021 (agrees with the snippet doc) |

### Conflicts resolved (Google's documentation and newer statements win)
| Topic | Video statement | Google's documentation / newer statement | Resolution in this skill |
|---|---|---|---|
| Heading order | Keep heading levels in order (Miriam and John Mueller, 2022); use H1-H6 in logical order (Gary Illyes, replayed 2025) | "From Google Search perspective, it doesn't matter if you're using them out of order"; semantic order is "fantastic for screen readers" (SEO starter guide, 2025-12-10) | Logical order for accessibility, never presented as an SEO rule (L18). Kept from the videos: visual prominence should match heading importance, since Google uses rendered styling (T9) |
| Canonical for old archive posts | Keep old posts indexed and use `rel=canonical` to the main version (Search Off the Record, 2022) | Canonical is for duplicate or very similar pages (canonicalization docs); "rel=canonical only for truly equivalent pages" (Lizzi Sassman and John Mueller, 2024) | Banner plus link, or 301 when replaced; canonical only for equivalents (L30, T12) |
| Title links per query | After the late-2021 fix the title link no longer varies per query (John Mueller, 2021) | The title-link doc (2025-12-10) lists the cases where Google rewrites titles and tells owners whose titles were changed to "consider whether the title link ... is a better fit for the query" | Don't assume one fixed title link everywhere: check what Google shows for the main queries (`site:` and real searches) and fix the causes the doc lists (E4, T9) |

### Unverified note-taker inference
- "Graphic images (crash or injury photos) may be blurred or filtered by SafeSearch" was the note-taker's inference from a 2023 SafeSearch video, not a statement in it. Google's image and video best-practice docs (2026) say SafeSearch can show, blur or block **explicit** images, videos and sites, and don't mention graphic accident photos. Treat it as possible, unconfirmed: on pages about accidents or injuries, don't use a graphic photo as the lead or preferred image; prefer non-graphic images.

## Instagram reels, batches 37-38 (2026-11-03/04)

| Claim | Verdict |
|---|---|
| "Google just told us how to rank on AI" (8 tips: answer-first, query headings, tables/lists, proof, no thin content, clusters, schema, freshness) | Overstated. Google's "AI features and your website" (updated 2025-12-10): no specific optimisation is required, no extra technical requirements; normal SEO fundamentals apply. Tips 4-8 match Google's general guidance; tips 1-3 are good reader-first writing, not Google rules. |
| "The answer to each heading must be in its first 100-150 words because citations come from the top of every section" | Creator's figure; not in Google's docs. Use: short direct answer first under each question heading. |
| "Headings must match the search word for word" | Not a Google rule; useful where it reads naturally. Never repeat a phrase unnaturally (keyword stuffing). |
| Word count and keyword count of the #1 page (pageaudit-type tools) | Context only. Google: "Are you writing to a particular word count ... (No, we don't.)" |
| FAQ schema for AI Overviews | FAQ rich results ended 7 May 2026; FAQPage markup is still valid when the Q&A is visible, but earns no special result. |

## Owner videos 2026-11-11 ("How to Never Fail in SEO" youtu.be/kKPez3ASelk; "Instant Google Ranking Process" youtu.be/AKGWhzYtSng)
- "Never fail": consistent monitoring and updating until results come. Fine; measure with Search Console and the change log.
- Keyword test: allintitle under 50 (video 1) or under 300 (video 2), a low-DR site, a forum/social site and an off-topic result in the top 5, a site about a year old. Heuristics only (allintitle counts are estimates; DR is a third-party metric). Now `seo-auditor keyword-fit`.
- "Buy Ahrefs cheap from a seller": shared or resold logins break the tool's terms. Use the free tools or the owner's own account.
- Website structure = URL hierarchy and keyword mapping by topic; avoid cannibalisation. Matches Google's site-structure guidance.
- Semantic content with NLP terms from Surfer/Frase/NeuronWriter/Rankability; AI writing with Claude plus the term list and prompts. Google: no LSI; helpful, people-first content; AI is fine if not scaled abuse.
- On-page slots: title, meta description, H1, H2, first paragraph, image alt, internal links, an external link, video, schema. Useful gap check; none is required by Google.
- Technical: under 2 s load, SSL, not hacked, no 404s, mobile-friendly, few redirects, few thin pages, no cannibalisation, correct canonicals, valid schema. Matches Google's technical docs (Core Web Vitals use LCP 2.5 s, not "2 s").
- Off-page is more than backlinks (brand searches, engagement, social); quality over quantity; Google says PageRank is still a core ranking system. Become a data source: original research attracts links. Fine.
- Link tactics listed: broken link building and resource links (fine, earned); Web 2.0, forum links, profile links, guest posts with optimised anchors and paid niche edits (link spam under Google's spam policies; rejected).
- "Rank on Google in 7 minutes, #1 in a day or two": one example on a low-competition informational query (300 searches/month); not a general promise.

## 2026-11-18: "Google's November Core Update: 5 mistakes" (Digital Fortuners reel, 77 s, owner video, transcribed in full + every second viewed)
| Claim | Verdict against Google's docs |
|---|---|
| Low-value AI content published in bulk, without originality and useful information, can affect site quality | Matches. Helpful-content questions (first-hand expertise, original information) and the scaled content abuse policy (Mar 2024): the problem is mass content made for rankings, not AI as such. Measure with auditor check `article_no_first_hand`. |
| Copy-paste / template AI websites give no unique value | Matches the helpful-content "original information, reporting, research or analysis" question; not a separate policy. |
| Search intent mismatch: user wants a calculator, page shows long paragraphs | Matches Google's "satisfying experience" question and the SERP-format lesson (check what Google ranks before writing). |
| Irrelevant topics (crypto on a plumbing site) only for topical authority | Matches the site reputation and helpful-content guidance (entering topics without expertise for traffic); "topical authority" is not a Google term. |
| Doorway pages: near-identical page per city or keyword with no unique local information | Matches the doorway policy word for word. Auditor `near_duplicate` and `similar <project>`. |
| Core update rolls out globally over up to 2 weeks; don't make panic changes; analyse Search Console after it completes | Matches the core-updates doc (wait until complete, then compare a week before vs a week after). |

## 2026-11-19: two owner reels, REQ-150 (frames at 1 fps viewed 0:00-1:04 and 0:00-1:05; Hindi/English audio transcribed in 8 s overlapping windows and matched to the frames)
Reel 1, "Search Intent Gap Optimization" (Mayank Sahu, Df33BSLRlEO, 64.9 s). Reel 2, "update old pages" (Ghulam Ali, Df11Mudzgx4, 66.3 s).
| Claim | Verdict against Google's docs |
|---|---|
| Export top queries from Search Console; pick ones with good impressions but low CTR (on screen: impressions > 5K, CTR < 2%) | Sound as a triage method: the Performance report is Google's own tool for this. The 5K/2% cut-offs are the presenter's; small sites need lower floors (auditor `intent-gap` defaults to 100 page impressions, 10 per search, CTR < 2%). |
| Don't change the title first; "title tweak alone ≠ more clicks". Intent first, title last | Matches. Google rewrites title links that don't describe the page ("Influencing title links"), and helpful-content guidance asks whether the page satisfies the search; a title can't fix a page that doesn't. |
| Search the keyword, study the top 3, find what they missed and what users still ask, upgrade the article, then refresh the title | Matches the helpful-content questions (substantial, complete, more value than other results). Write your own answer from your own facts; never copy theirs (scraped / rewritten content policy). |
| Intent match 48% → 94%; CTR 1.1% → 4.2%; clicks +186% after the update | Illustrative animation, no site or data shown. Do not cite as evidence. |
| Don't only publish new posts; old content is already indexed, has impressions and wins faster ("your best rankings are already published") | Consistent with Google's advice to keep content accurate and helpful; Google doesn't reward publishing volume. The "faster" part is the presenter's experience. |
| "Updating" is not changing the title; re-search the keyword and check whether the results (the intent) changed since the page was made; if they did, change the page | Matches Google's view that ranking reflects what is most helpful for the query today; SERP format and page type are the evidence (same as the 2026-11-18 intent-mismatch point). |
| An updated page stuck on page 2 can reach page 1; from page 5 it won't jump ahead on its own | Presenter's experience, no data. Reasonable triage; Google gives no position guarantees. Auditor `intent-gap` bands: page 1, 2, 3-4, 5+. |
| Add internal links from pages the crawler already visits (pages with impressions and clicks) to the target | Matches Google's link guidance (crawlable links help discovery and understanding; descriptive anchor text). "Crawler visits pages with impressions more" is the presenter's inference; linking from relevant, well-visited pages is sound either way. |
| Structured data and "technical this and that" come after this | Opinion. Structured data doesn't improve rankings by itself (Google), so the order is sensible when the technical basics already work. |
| Applied on a client site 2026-11-19: a post with many impressions at position 12 and a very low CTR got the missing sections searchers asked about, a third-party FAQ and a short paragraph that links to the dedicated post instead of competing with it; title refreshed last; links added from related guides. | Re-measure in Search Console after two weeks (clicks, CTR, position for the page). |
