# Changelog: master-seo-ecommerce

## 2026-10-26: expert upgrade (REQ-044)

Inputs: Google Search Central documentation fetched 2026-10-26 (merchant listing, product snippet, product intro, review snippet, reviews system, structured data guidelines, spam policies, qualify outbound links, URL structure, crawl budget, duplicates, canonicalization, images, Core Web Vitals, AI optimization guide, AI features, generative AI content, ranking systems guide, core updates, traffic drops, status dashboard, docs changelog); Google Search Central video notes (Alan Kent's Ecommerce Essentials, Martin Splitt, Gary Illyes); gap analyses against claude-seo (MIT, agricidaniel) and marketing-skills (MIT, Corey Haines).

### Counts

| Change | Count | Items |
|---|---|---|
| Techniques kept (re-checked, still current; some gained Google citations) | 45 | T1-T9, T11, T12, T14-T21, T24, T27, T28, T30-T35, T37-T53 |
| Techniques corrected | 8 | T10, T13, T22, T23, T25, T26, T29, T36 |
| Avoid entries corrected | 5 | X4 (site reputation policy renamed, EEA change Aug 2026), X6 (policy circumvention), X7 (Google: robots.txt for own-site links), X10 (embedded widgets), FAQ row now X16 (retired for all sites 7 May 2026) |
| Techniques added | 35 | T54-T88 (structured data and Merchant Center, images and performance, reviews and affiliate policy, facets/URLs/duplicates, store IA and measurement, Shopping intelligence, AI features and agents) |
| Moved to Avoid / outdated (new entries) | 20 | X15, X18-X29, X31-X37 (4 of them split out of techniques: X15 from T25, X18 and X19 from T23, X23 from T29) |
| Avoid rows carried from SKILL.md into techniques.md | 6 | X16, X17, X30, X38, X39, X40 |

Totals now: 88 techniques (T1-T88), 40 avoid items (X1-X40). SKILL.md rewritten as an operating procedure (228 lines). New reference files: `google.md`, `changelog.md`. `claims.md` and `templates.md` refreshed.

### Most important corrections

1. **FAQ rich results**: retired for all sites on 7 May 2026 (docs removed June 2026). The old text said "limited to government/health sites (2023)".
2. **Product markup on category pages**: the old rule "if you mark up products on a category page, mark up all of them" contradicts Google's merchant-listing and product-snippet docs (2026-09-08): product rich results support only pages about one product (or its variants), and Google recommends marking up product pages, not listing/category pages. Now X15; templates fixed.
3. **Faceted navigation**: the old step combined robots.txt disallow, canonical to the clean category and noindex. Google: robots.txt is not a canonicalisation tool and hides the canonical; noindex does not save crawl budget; internal links should be controlled with robots.txt, not nofollow. Now a one-mechanism-per-pattern decision tree (T72, X18, X19).
4. **Titles**: "add sale/deals magnet words" now excludes dynamic data. Alan Kent (Google) advises keeping price, sale and stock out of titles because title updates take days (T29, X23).
5. **Update recovery**: the "helpful content update" is part of core ranking since March 2024 and the reviews system updates continuously without announcements since November 2023. Recovery now follows Google's core-update guide, and moving content to a subdomain can count as policy circumvention (T10, X6, X29).

Also corrected: sending a product in exchange for a post with a link is listed as link spam unless the link is qualified (T36); keywords in URLs are "an incredibly small signal" (T22); review-snippet rules now include the July 2026 incentivised-review guideline (T26).

### Added (highlights)

- Merchant listing vs product snippet decision; full field list; Offer not AggregateOffer; price > 0; prices (strikethrough, member, unit, sale duration with ISO 8601 times); organisation-level shipping and returns with Google's precedence order; identifiers (SKU is not one); variants (ProductGroup); `category` with Google Product Taxonomy (Jul 2026); `hasAdultConsideration` (May 2026); `hasCertification` (Apr 2025); Product + Car co-typing; initial-HTML markup; Merchant Center feed, free listings, automatic item updates, local inventory; validation and monitoring with the Merchant listings and Product snippets reports.
- Product images (50,000+ pixels, three aspect ratios, 1200 px key images, IPTC labels for AI images) and template performance (CWV thresholds, hero image first).
- Editorial review markup (pros/cons), review-snippet rules, Google's thin-affiliation value list, site reputation policy for publishers, curated pages at scale.
- URL hygiene, duplicates, crawl budget, stock lifecycle, multi-currency stores, retired structured-data features.
- Store navigation and trust pages, GA4 e-commerce events and key events, attribution sanity (marketing-skills).
- Organic vs Shopping gap matrix, AI features eligibility and the Generative AI performance report, agentic commerce/UCP as emerging, product page scorecard as a heuristic, comparison evidence discipline, traffic-drop triage, checkout CRO hand-off.
- SEO Auditor bridge commands at each step, free fallbacks, owner-decision list, hand-offs to marketing-skills, claude-seo and the master-seo family.

### Not placed or only partly placed

- Search Console impressions anomaly window (13 May 2025 - 27 Apr 2026) reported by claude-seo: not found in the Google pages fetched; belongs to master-seo-measurement. This skill only says to check the Data Anomalies page.
- Google's faceted-navigation guide (Dec 2024) and "Write high quality reviews" page are linked from fetched pages but were not in the local copy; paraphrased conservatively and flagged "re-read before quoting".
- Content API for Shopping sunset (18 Aug 2026) and UCP version details come from claude-seo only; flagged as unverified against Search Central.
- I/O 2026 agentic checkout and "Universal Cart" details (third-party reported), WebMCP and Lighthouse agentic-browsing checks: left to master-seo-ai-search / master-seo-technical; T81 keeps only the store-specific part.
- claude-seo's post-edit hook `validate-schema.py` and Amazon on-platform ranking: tooling and marketplace SEO outside this skill's scope; not added.

## 2026-10-27: second pass (Google video notes batches 8-32)

Inputs: the e-commerce digests of Google Search Central video notes, batches 8-32 plus the Whisper-transcribed set (`gdigest/{A,B,C,D,E}/ecommerce.md`), checked against the local Google documentation copy (`googledocs/`). Currency notes written by the note-taker were only used where the documentation confirmed them (Mobile-Friendly Test retirement, no single page experience signal, Googlebot crawling from the US, sitemap limits, robots.txt cache, irrelevant redirects as soft 404s, multimodal reporting); the Content API retirement and Chrome's third-party cookie decision could not be confirmed there and are flagged as such.

### Counts

| Change | Count |
|---|---|
| Digest items read | 103 (plus 20 audit-tool ideas) |
| Skipped as already covered (or out of scope: a cart "NaN" bug, help-forum trivia, a "watch this series" pointer) | 35 |
| Added (new techniques, steps, values, statements or nuances) | 62 |
| Conflicts resolved (recorded in claims.md) | 4 (internal nofollow on facets; category redirects for discontinued products; crawl budget threshold; page experience as tie-breaker) |
| Moved to Avoid (dated) | 2 items (URL Parameters tool; third-party cookie end) |

New entries: T89-T101 and X41-X45 in `techniques-2.md` (new file; `techniques.md` was at its size limit). X42 (Mobile-Friendly Test) comes from an added item's currency note, X43 from conflict 4, X45 from an added reviews item. Corrected: T75 (no category redirects for discontinued products). SKILL.md: Steps 4, 5, 6 and 11, the store checklist and the Avoid table updated. `google.md` section 12 and a `claims.md` second-pass section added.

### Audit-tool ideas and the SEO Auditor bridge

Answerable with the bridge and now cited in the procedure: discontinued URLs worth a 301 (`lost`), products not linked from strong pages (`links`), near-duplicate variant pages (`align` merge candidates), redirect and broken-link findings (`issues`), drop segments after a release (`trends`). Not answerable by the bridge (crawler or manual check): parameter/facet URL counts vs robots.txt, crawlable add-to-cart links, price present only after rendering, page vs JSON-LD vs feed price comparison, manufacturer text reused on other domains, hreflang on regional stores, mobile/desktop parity, missing `autocomplete` on checkout inputs, dates without time zones. These are candidates for the SEO Auditor itself.
