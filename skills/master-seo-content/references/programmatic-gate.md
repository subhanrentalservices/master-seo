# Programmatic and scaled-page quality gate

Working detail for SKILL.md step 13 (techniques K1, Q1-Q4). Use before building any set of similar pages from a template or data source (locations, integrations, glossaries, product variants, "X for Y" pages, AI-drafted series). If the installed `programmatic-seo-gate` skill is available, run it as well; `claude-seo:seo-programmatic` and `marketing-skills:programmatic-seo` help with design after the gate passes. Building the set is an **owner-approval** decision.

Google basis: scaled content abuse ("many pages ... generated for the primary purpose of manipulating search rankings and not helping users ... no matter how it's created", including generative AI, scraping, synonymising and translating), doorway abuse (pages for regions or cities that funnel to one page; near-duplicate pages closer to search results than a browsable hierarchy), keyword stuffing (city lists), thin affiliation (spam policies, 2026-08-28); the AI guide's warning against pages for every query variation or fan-out query (2026-07-10). Numeric thresholds below are claude-seo or marketing-skills heuristics; passing them doesn't make a set compliant.

## 1. Go / no-go (all must be yes)
- [ ] **Real demand per page:** each page answers a distinct search intent with real searches or a real audience (not just keyword permutations).
- [ ] **Distinct data per page:** each record has enough unique, accurate attributes to make a page worth reading on its own (claude-seo flags records with >80% field overlap).
- [ ] **Real-world basis:** location pages only for real branches or real service delivery facts; integration pages only with real integrations and docs; product pages with real specs.
- [ ] **Standalone value test:** a visitor landing on any single page from search gets a complete, useful answer without going elsewhere.
- [ ] **Not a variation farm:** no pages for phrasing variants, synonyms, fan-out queries or city swaps.
- [ ] **Maintainable:** someone owns the data and its freshness (stale data = stale pages).
- [ ] **Owner approval** recorded.

Data defensibility (marketing-skills): proprietary > product-derived > user-generated > licensed > public. Sets built only on public data need extra original analysis to add value.

## 2. Template design
- Static blocks (shared explanation) kept short; dynamic blocks carry the value.
- Conditional sections hide when data is missing; no "N/A" walls, no placeholder text.
- Supplementary content per page: related items from shared attributes (3-5 links), tips, FAQs from real questions, genuine UGC or reviews where they exist.
- Unique title and meta description generated from the page's own attributes, readable and varied, without gaps when data is missing (Google title-link and snippet docs).
- Uniqueness heuristic (claude-seo): words unique to the page / total words, excluding nav and footer; flag <40%, consider stopping <30%; flag pages under ~300 words for human review (review prompt, not a word target).
- AI-drafted text in templates: fact-checked, reviewed by a human, disclosed where readers would ask (M7).

## 3. URLs, linking, indexing
- URL pattern: lowercase, hyphenated, from data, unique, short, no parameters (e.g. `/integrations/<name>`, `/glossary/<term>`); consistent trailing slash.
- Hub page per category linking every child; breadcrumbs with BreadcrumbList; descriptive, varied anchors.
- Self-referencing canonical; a hand-made page wins over a generated duplicate; failing pages `noindex` and left out of sitemaps.
- Separate XML sitemap per page type; `lastmod` = real data update time.

## 4. Rollout and kill criteria
1. Build 10-20 pages; human review of every one; fix the template.
2. Publish a first batch (claude-seo: 50-100); human-review a 5-10% sample of each later batch.
3. Watch 2-4 weeks per batch: indexed vs submitted (Page indexing report per sitemap), "Crawled - currently not indexed" share, impressions and clicks per page, conversions.
4. Warning thresholds (claude-seo heuristics): 100+ pages without content review = pause; 500+ without written justification = stop.
5. Kill criteria set before launch, e.g. after 8-12 weeks: most pages not indexed, or no impressions, or no conversions. Then noindex or consolidate the set and log the change.
6. Monthly: intended vs indexed count; data freshness; pages that dropped out.

## 5. Safe vs risky set types (claude-seo, marketing-skills)
- Usually safe when done well: integrations with real docs; tools and templates with real downloads; glossary entries with substantive explanations; products with unique specs; data pages with original numbers.
- Risky: city or suburb swaps; "best X for [industry]" with no industry-specific value; "[competitor] alternative" without a real comparison; unreviewed AI pages; sets with >60% shared boilerplate; translated copies without human review.
