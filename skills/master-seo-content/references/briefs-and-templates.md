# Briefs and page-type templates

Working detail for SKILL.md steps 2-4 (techniques B1-B8, C6-C9, N1-N11). Sources: Brian Dean/Ahrefs videos, claude-seo (seo-content-brief, page-type-templates.md, seo-sxo), marketing-skills (content-strategy, copywriting), adapted to Google's documentation. Templates are starting orders, not quotas: drop sections the reader doesn't need; never add a section the business can't truthfully fill.

## 1. Brief template (fixed order)

```
Page: <URL or proposed slug>      Mode: improve | new      Site type: <type>
Target topic (parent keyword): <...>   Close variants: <5-8>   Broader concepts: <10-15>
Search intent: <3-4 lines: who searches, why, what satisfies them, page type and format the SERP rewards>
SERP page types: <counts per type, consensus %>   Features: <AIO, PAA, snippet, local pack, video, forums>
Search surface and success event: <surface> -> <measurable action, tracked? y/n>
Competitors (filtered): | URL | type | depth | format | SEO | UX | /40 | weakness |
Gaps: topic: <...> depth: <...> quality: <...>
Information gain (one line, mandatory): <what only this page adds>
Outline:
  H1: <...>   Slug: <new pages only>
  H2 <...> - format <list/table/steps/definition> - snippet target y/n - keyword <...>
  ...
Title options (5-10): <...>    Meta description draft: <...>
E-E-A-T needs: who (author/reviewer, real), how (method, sources, AI use), proof (photos, data, cases)
Facts needed from owner: [NEED: ...]
Internal links: in from <3-5 pages + anchors>; out to <3-5 pages + anchors>; hub/spoke role
CTA: <primary action and what happens after>
Improve mode only: keep | strengthen | add, per section
```
Client-facing version: drop tool names, framework names and competitor scores.

## 2. Rules that apply to every brief
- Website relevance: only subtopics the business offers or truly knows (N2).
- Hub coverage: hubs list and link every existing child page; invent none (N3).
- Competitor filter first (N4); take subtopics and vocabulary only.
- No word-count target. "Competitor average length" may be noted for orientation only (avoid.md L1).
- FAQs only from real questions (calls, emails, reviews, PAA wording that matches real customer questions); 40-60-word answers are a style choice, not a rule; no FAQPage markup for rich results.

## 3. SERP page-type taxonomy (N7, N8)
| Type | Signals |
|---|---|
| Tool | calculator, generator, checker, interactive input above the fold |
| Local | map pack, addresses, "near me", business listings, directions |
| Comparison | "vs", "best", tables of options, ratings |
| Product | price, add to cart, specs, variants, stock |
| Landing | single offer, form or CTA dominant, little navigation |
| Service | service description, process, contact/booking, area served |
| Hybrid | service page with substantial guide content |
| Blog post | article layout, byline/date, informational headings |
Consensus: >60% = build that type; 40-60% = mixed (match the leading type, borrow the second's strengths); <40% = fragmented (a better format can win). Mismatch severity: see N8.

## 4. Page-type section orders

**Service page** (Service + LocalBusiness/Organization markup where eligible)
1. What it is, in plain words (a short definition paragraph) and who it's for
2. How it works (numbered steps; what the customer does, what you do)
3. Cost: real range, a table, or "depends on X, Y, Z" with how to get a figure; never invented prices
4. Proof: genuine photos with consent, case notes, real reviews (disclosed if incentivised)
5. Why choose us: 3-5 true, specific differentiators from the facts file
6. FAQ from real questions
7. CTA that lowers risk (what happens after the call or form; only real guarantees)

**Case study** (Article)
Outcome first > situation > challenge > approach > result with real figures and timelines > takeaways > related service CTA. Only with genuine material and the customer's consent.

**Hub / category page** (BreadcrumbList; Service or CollectionPage as appropriate)
Scope > every child page as its own short section with a link > who it's for > process > FAQ > CTA.

**Landing page**
Hero offer + one CTA > problem > benefits > proof > 3-step "how it works" > objections answered > final CTA. Keep indexable landing pages substantive; paid-only variants can be noindexed.

**About page** (Organization; Person/ProfilePage per real team member)
Who we are > what we do in plain words > areas served, locations, hours and contact > founding story with the real date > team with real roles and photos > values > real awards or media only > CTA. Title it with the business or person's name, not "About us" alone (Google video notes, T9, T20).

**Homepage** (Organization + WebSite)
Value proposition > services linked > differentiators > proof > area served (one natural sentence, no suburb lists) > short FAQ from real questions > CTA. Write it for newcomers (personas and their common tasks); people who know what they want land on deep pages from search (T20).

**Help / knowledge-base article**
Title that says exactly what the page covers > short "in this situation? go here" routing list for mis-landed visitors > answer or steps (collapse only long procedures, with clear labels; nothing critical collapsed) > related broader and narrower pages > feedback widget ("was this helpful?") to catch wrong-audience traffic (T11, T14). Build the list of articles from real support questions.

**Product page** (Product markup where eligible)
Own description (never supplier text alone) > title that distinguishes similar items (brand, colour, key attributes) > every variant named in text or swatches with alt > price and stock (wrap volatile values in `data-nosnippet` if they make misleading snippets) > real reviews > buying help (T10, T19).

**Location page**: only for a real branch with its own address, staff or facilities. Never city-swap pages (avoid.md L8, L22).

**Listicle, step-by-step guide, definition, beginner's guide**: techniques C6-C9.

## 5. Persona check for pages that won't convert (optional, from claude-seo seo-sxo)
Derive 4-7 personas only from SERP evidence (PAA wording, ad themes, forum threads). Score each on relevance, clarity (answer within the first scroll), trust and action (25 each). Fix the weakest high-weight persona first; weight commercial personas more where the SERP shows many ads. Write the target outline mobile-first (375 px wide; the critical element within the first ~600 px) with concrete placeholders ("call button with hours under the hero"), not "add CTA".
