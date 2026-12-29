---
name: master-seo-geo
description: "Generative Engine Optimization: grow and measure how often AI engines (ChatGPT, Gemini/AI Mode, AI Overviews, Copilot, Perplexity, Claude) mention, cite, recommend and correctly describe a brand and its pages, built on the GEO research record to Dec 2026 (Aggarwal et al. KDD 2024 to the 2026 critical survey, LIVE-GEO, citation-driver and location studies) and the engines' own docs. Separates what is proven (retrieval, relevance, earned mentions, brand knowledge) from folklore. Use for 'GEO', 'AI visibility', 'brand in ChatGPT', 'AI recommends competitors', 'AI share of voice', 'AI describes us wrongly', 'LLM visibility', 'AI citations strategy'."
---

# Master SEO: generative engines (GEO)

## 1. What this skill is

`master-seo-aeo` works page by page on answers. GEO works on the **brand and site as a whole**: will an AI engine retrieve us, cite us, name us when it recommends tools, and say true things about us? The 2026 critical survey (arXiv 2607.14035, 45 studies, Nov 2023-Jul 2026) frames GEO as a pipeline: search activation > crawling/indexing > retrieval > reranking and context allocation > citation > prominence > factual absorption > fidelity > user behaviour. Each stage needs its own check and metric.

What the evidence supports, in order of strength (all **(study)** unless an engine doc is named):
1. **Retrieval decides most of it.** Every page ChatGPT cites was retrieved by its own search, for sub-queries it rewrites each time; retrieval explained ~32% of citation variance vs 2.8% for page properties (2610.15033). Google: AI features retrieve from the core Search index via RAG and query fan-out (AI optimization guide).
2. **Topical relevance and position in the engine's context** are the most reproducible levers; generic rewrite tricks transfer poorly, competitors' optimisation can cancel gains, and citation-oriented rewrites can hurt retrieval (2607.14035).
3. **Model knowledge of the brand matters.** ChatGPT writes brands it knows into its searches, prefers sites it knows, and names brands without a supporting page; brand names reorder rankings of products with identical facts (2610.15033). Household names appear in 73% of relevant answers on first run, mid-market 44%, niche brands 11% (2606.20065, 100K+ responses).
4. **Earned media beats owned content** in AI search more than in Google's results (2509.08919); among non-corporate cited sources YouTube leads, then Reddit, editorial media, Wikipedia; ranked "best-of" listicles are the most-cited format at ~21% of citations (2606.20065).
5. **Answers vary**: run-to-run, by wording, by engine, and by **location** (ChatGPT follows the declared app location down to city; Gemini follows network country, 2610.24081). Measure distributions (2604.07585), never single screenshots.
6. Lab gains of up to 40% (2311.09735) hold only when the page is already in the engine's context; no reviewed technique shows a stable cross-platform causal effect on organic discoverability (2607.14035).

Engine positions: Google says no special GEO work beyond SEO and non-commodity content; "seeking inauthentic mentions" doesn't help, and manipulating AI responses is now spam. Bing gives structure guidance (see AEO). OpenAI/Perplexity/Anthropic document crawler access only.

## 2. Procedure

### 2.1 Access and index (stage: crawling/indexing)
Run the AEO eligibility table (Google, Search Console generative AI control, Bing index, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Claude-User, WAF rules). Training bots (`GPTBot`, `ClaudeBot`, `Google-Extended`) are a separate business choice: blocking them can reduce future model knowledge of the brand (point 3) but doesn't block search citation.

### 2.2 Prompt set
Build 30-100 prompts real users would ask, in the user's words, grouped by intent: category ("free image to link tool"), problem ("how to share a photo without account"), comparison ("imgur alternatives"), brand ("is [brand] safe"), and calculators/tools by task. Source them from Search Console queries, PAA, Reddit questions, autosuggest. Include multi-part prompts.

### 2.3 Measure the baseline (stages: citation, prominence, absorption, fidelity)
For each engine available, each prompt, **at least 3 runs**, fixed location (state it) and a logged-out or clean profile:
- **Mentioned?** brand named (yes/no), position in list.
- **Cited?** a link to our domain; which URL.
- **Absorbed?** did facts/wording from our page shape the answer (citation depth, 2604.25707).
- **Fidelity**: is what it says about us true (features, limits, price, safety)? Record every error.
- **Competitors** named and cited; **sources** cited instead of us (this is the earned-media target list).
- Report rates (e.g. "mentioned in 4/9 runs") and the spread.
Use only free access unless the owner approves a paid tracker. Search Console's Generative AI report and Bing's AI Performance report give Google/Bing citation data for free.

### 2.4 Fix by stage
| Stage failing | What to do (evidence) |
|---|---|
| Not retrieved for prompts in our topic | Classic SEO for those questions: page whose title and paragraphs match the question (2610.15033), internal links, links, quality; Bing index coverage |
| Retrieved but not cited | AEO extraction fixes on that page: direct self-contained answers, numbers with sources, tables, steps (2604.25707); diagnose why per document (2603.09296: targeted repairs beat generic rewrites; generic optimisation can harm long-tail content) |
| Brand not named in recommendations | Build **real** earned presence: get listed and reviewed on the pages the engines cite (best-of lists, comparison articles, Reddit/YouTube where genuinely useful, Wikipedia only if notable). Honest outreach only; no paid placements passing link credit without `sponsored` (link spam) and no fake reviews or sock-puppet posts (spam/deception) |
| Named but described wrongly | Fix the facts at source: our About/FAQ/feature pages state facts plainly and consistently; consistent name, logo, `sameAs` profiles; correct third-party listings |
| Varies by location | Measure in the owner's key markets separately; localised pages only where content differs (no doorway pages) |
| Engine-specific gap | Check that engine's crawler access and index first (Bing for Copilot/ChatGPT-style retrieval; Google index for Gemini/AI Mode) |

### 2.5 Non-commodity assets (the durable lever)
Google's guide and the absorption study agree on what gets used: original data, first-hand tests, unique tools, clear definitions and numbers. Inventory the site's own data (benchmarks, measurements, test results, tool outputs) and make each one a citable page with method and date. This is the only GEO move that is also good SEO and safe under every policy.

## 3. GEO score (0-10)
| Dimension | Points |
|---|---|
| Access: all search/answer crawlers allowed, indexed on Google and Bing, AI control = Include | 2 |
| Measured baseline exists (prompt set, 3+ runs, per engine, location stated) | 1 |
| Mention rate on category/problem prompts (0 = never; 2 = in most runs) | 2 |
| Citation rate to own pages on topic prompts | 1 |
| Fidelity: no false statements about the brand in sampled answers | 1 |
| Earned presence on the sources engines cite for the category (lists, reviews, forums, video) | 2 |
| Non-commodity citable assets (own data/tests) with method and dates | 1 |

If no measurement has been done, score the measured dimensions as "unknown" and say so; don't guess.

## 4. Don'ts
- Text aimed at LLMs only, hidden prompts, "AI summary" blocks for bots: spam (manipulating generative AI responses).
- Inventing statistics to look citable (2611.01126 flagged all "statistics addition" rewrites for numerical faithfulness).
- Mass pages per prompt or fan-out query (scaled content abuse).
- Paid or fake mentions, reviews, Reddit astroturfing (Google: inauthentic mentions don't help; also deception).
- Reporting one screenshot as "our AI ranking".

## 5. Sources
See `references/sources.md`.
