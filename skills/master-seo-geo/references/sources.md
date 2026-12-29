# GEO / AEO sources (read 19 Dec 2026)

## Engine documentation
- Google, Optimizing your website for generative AI features: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (RAG/grounding, query fan-out, non-commodity content, mythbusting: llms.txt, chunking, rewriting for AI, inauthentic mentions, over-focus on structured data; Search Console Generative AI performance + Insights reports; agentic experiences, UCP).
- Google, Control how your content is used for generative AI: https://developers.google.com/search/docs/fundamentals/gen-ai-controls (Search generative AI control, Google-Extended, GoogleOther, snippet controls, noindex; shared training-preference signal planned early 2027).
- Search Console help, Search generative AI control: https://support.google.com/webmasters/answer/16908024 (all sites since 31 Aug 2026; default Include; exclusion takes 1-2+ days; not a ranking signal).
- Google, Featured snippets: https://developers.google.com/search/docs/appearance/featured-snippets ; Snippets/meta descriptions: https://developers.google.com/search/docs/appearance/snippet
- Google spam policies (manipulating generative AI responses is spam): https://developers.google.com/search/docs/essentials/spam-policies
- Microsoft/Bing, "Optimizing Your Content for Inclusion in AI Search Answers", K. Madhavan, 8 Oct 2025: https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers (parsing into pieces; title/description/H1 alignment; question headings; Q&A; lists/tables; schema; avoid walls of text, key answers in tabs, PDFs, image-only info; anchored claims; simple punctuation; snippable self-contained sentences).
- Bing Webmaster Tools AI Performance (public preview 10-11 Feb 2026) and AI visibility insights: intents, topics, citation share, compare (June 2026): https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/
- OpenAI crawlers: https://developers.openai.com/api/docs/bots (OAI-SearchBot for ChatGPT search, ~24 h robots update; GPTBot training; ChatGPT-User user actions; OAI-AdsBot).
- Perplexity crawlers: https://docs.perplexity.ai/guides/bots (PerplexityBot search, not training; Perplexity-User generally ignores robots.txt; WAF/Cloudflare allow rule).
- Anthropic crawlers: https://support.claude.com/en/articles/8896518 (ClaudeBot training; Claude-User user requests; Claude-SearchBot search quality).

## Research (arXiv)
- 2311.09735 Aggarwal et al., GEO (KDD 2024): GEO-bench; up to 40% visibility gain in controlled setting; domain-dependent.
- 2509.08919 Chen et al. (Sep 2025): AI search biased to earned media vs Google; engines differ in diversity, freshness, phrasing sensitivity; big-brand bias.
- 2603.09296 (Mar 2026): citation failure taxonomy; targeted repairs (AgentGEO) +15-40% citation, editing ~5% of content; generic optimisation can harm long-tail content.
- 2603.29979 (Mar 2026): structural features (macro/meso/micro) +17.3% citation in experiments.
- 2604.07585 (Apr 2026): measure repeatedly; visibility is a distribution.
- 2604.25707 (Apr 2026): citation selection vs absorption; ChatGPT cites fewer sources with higher influence; high-influence pages richer in definitions, numbers, comparisons, steps.
- 2606.20065 (Jun 2026): 100K+ responses, 100+ brands: 73% / 44% / 11% first-run visibility by brand stature; ~78% of citations to corporate sites; YouTube > Reddit > editorial > Wikipedia among others; best-of listicles ~21% of citations; sentiment unstable.
- 2607.14035 (Jul 2026): critical survey of 45 studies; pipeline model; relevance and context position most reproducible; no technique with stable longitudinal cross-platform causal effect on discoverability.
- 2610.15033 (Oct 2026): 158,099 answers / 468,037 citations; retrieval explains 32% vs page properties 2.8%; title/paragraph-question match helps within site; FAQ blocks, structured data, summary boxes, speed effective only across sites; model brand knowledge shapes searches and rankings.
- 2610.24081 (Oct 2026): 31,200 answers; ChatGPT follows declared location, Gemini follows network country.
- 2611.01126 (Oct 2026): LIVE-GEO; gains vary by engine, ChatGPT sensitive to URL order; statistics-addition rewrites all flagged for numerical faithfulness.
Full abstracts of 40 GEO papers were pulled from the arXiv API on 19 Dec 2026.
