# AI search: Avoid / outdated (A1-A25)

Split out of techniques.md on 2026-10-26 to keep files under 500 lines. Each item gives the reason, the date where known, what to do instead (T# in techniques.md) and sources. A1-A14 come from the Ahrefs/Backlinko videos (A2 and A8 were corrected 2026-10). A15-A23 were added 2026-10 from Google docs, Google videos, claude-seo and marketing-skills; A24-A25 on 2026-10-27 from the second pass of Google video notes.


### A1. llms.txt as an AI lever
- Harmless to add, but Google Search ignores it, no major provider officially uses it, and it was not shown to change AI recommendations. Instead: earn third-party mentions (T15-T21). If one is published, serve it as plain text or Markdown, never as a PDF (Google video: Mueller and Splitt, 2026).
- Google-confirmed: "You don't need to create new machine readable files, AI text files, markup, or Markdown"; llms.txt "will neither harm nor help" Google visibility (AI optimization guide; note added 15 Jun 2026). Mueller (Search Off the Record, 15 Jun 2026): optimising llms.txt for discovery "doesn't make any sense at all". Supporting evidence (claude-seo, third-party): 1 of the 50 most AI-cited domains had one (SE Ranking), and ~0.1% of AI-bot requests hit `/llms.txt` (OtterlyAI). Where it can help: developer docs read by coding agents (T59). **Sources:** RyJYGpVyl0o, uza9GX0E2mw, kHYVfexiaSg, mz4pMCwIfNs, v3fL5UAK-bU.

### A2. AEO gimmicks: FAQ schema, "answer blocks", entity buzzwords, fixed 42-word answers, content "chunking", new AI markup
- None are proven levers. [Corrected 2026-10] FAQ rich results are no longer "limited to a few authoritative sites": they stopped showing in Google Search on **7 May 2026**, and the documentation was removed 15 Jun 2026 (Google docs changelog). Google's myth list (May 2026) names chunking, rewriting for AI, special markup and over-focusing on structured data. Instead: write clear self-contained sections (T27) and keep ranking. **Sources:** mz4pMCwIfNs, v3fL5UAK-bU, kHYVfexiaSg.

### A3. Unmeasurable AI goals, and strategies whose success means users never visit
- Be wary of them. Instead: measure share of voice, referrals and conversions (T34, T40). **Sources:** mz4pMCwIfNs.

### A4. Padding content for length
- Word count barely correlates with citation. Instead: answer directly (T28). **Sources:** 5OccF4g0UKI, JMh3A6bEvzQ, Qorc_Et1Mys.

### A5. Choppy FAQ-blurb pages written "for AI"
- No special AI format exists. Instead: write for humans with BLUF sections (T27). **Sources:** uza9GX0E2mw, gReszNnykpg.

### A6. Date-only "refreshes"
- Google can tell; it is not an update. Instead: real content changes (T29). **Sources:** 5OccF4g0UKI, JMh3A6bEvzQ.

### A7. Using visible fan-out queries as a keyword list
- They are synthetic, inconsistent and mostly zero-volume. Instead: use them as subtopic hints (T2). **Sources:** 58MR03s0ev8, RwKKLnyXCig.

### A8. Paying for, faking or planting mentions, reviews or third-party "sources"; spam in Reddit/forums; undisclosed free products
- Deceptive, against platform rules and Google's spam policies; AI repeats planted claims, so it also harms trust. Instead: genuine, disclosed participation and qualified links (T15-T17, T26).
- [Corrected 2026-10] Since 15 May 2026, Google's spam policies explicitly cover "attempting to manipulate generative AI responses in Google Search", and Google lists inauthentic mentions as not helpful. Since 24 Jul 2026, the review snippet guidelines also address fake and undisclosed incentivised reviews (Google docs changelog). **Sources:** 58MR03s0ev8, 6NFei1FbytM, tiW6xRYSXmM, XLLG-wwv5ok, hIE9ckHT2NE.

### A9. A thin or near-duplicate page for every fan-out sub-question or location
- Doorway/scaled-content abuse risk. Instead: cover sub-questions on one strong page or a real cluster (T2). Google now names this directly in the AI optimization guide (May 2026): separate content for fan-out queries, done to manipulate AI responses, violates the scaled content abuse policy. **Sources:** n97sCCcoCvs, RrXRe0Mof_8.

### A10. Chasing backlinks alone for AI visibility
- Ahrefs' data ties AI visibility more to brand mentions than links. Instead: mention-led PR (T19). **Sources:** LIP9f_VI6qE, SIXVq28jTc4.

### A11. Old CTR curves and rules of thumb (#1 ~30%, #2 ~15%, #3 ~10%; 2019 curves)
- AI Overviews and SERP features cut organic CTR. Instead: T38. **Sources:** nFqHWjgM3_U, 73lj6m6Xulc, FXVEb_eklhk.

### A12. Treating featured snippet wins as worth what they used to be
- Snippets now share space with AIOs. Instead: count AIO mentions/citations too (T36, T37). **Sources:** IIU3GJi3kW4.

### A13. Trusting chatbot-generated search volumes, difficulty or intent labels
- Invented or wrong. Instead: real tools, GSC and the live SERP (T14). **Sources:** 59hsPSrYvmk, bZ7LEJQzfNM, WLVMVCwWJxk.

### A14. Blocking Google-Extended to "protect" Search, or blocking AI bots by accident
- Google-Extended does not affect Search or AIOs; accidental CDN/robots blocks remove you from AI answers. Instead: decide per bot deliberately (T31). **Sources:** _f8cZib2Sc8, RyJYGpVyl0o, 58MR03s0ev8.

### A15. Fixed passage lengths and "answer blocks" (added 2026-10)
- claude-seo recommends 134-167-word answer blocks; marketing-skills recommends 40-60-word passages and 50-100-word FAQ answers. Google's myth list (May 2026) says chunking isn't needed, there's no ideal length, and you don't need to rewrite for AI. Instead: lead sections with the direct answer (T27) and let the topic set the length. A 40-60-word definition is fine only as a featured-snippet-style heuristic. **Sources:** Google AI optimization guide; claude-seo; marketing-skills.

### A16. FAQPage or HowTo markup for SERP or AI benefit (added 2026-10)
- HowTo rich results were removed in Sept 2023. FAQ rich results were limited to authoritative government and health sites in Aug 2023, stopped showing for everyone on **7 May 2026**, and the docs were removed 15 Jun 2026. marketing-skills' "FAQPage/HowTo schema for AI" and its "30-40% higher AI visibility" figure contradict Google, which says no special schema is needed for AI features. Genuine FAQ content is fine. **Sources:** Google docs changelog; Google blog Aug 2023; marketing-skills (conflict).

### A17. Parallel Markdown copies of the site for LLMs (added 2026-10)
- Two versions double the upkeep, and the machine-only copy breaks without anyone noticing (it loses navigation and drifts). Google Search sees and uses the HTML. Exception: developer/API docs, generated from one source. **Sources:** Google video (Search Off the Record, 15 Jun 2026); Google AI optimization guide.

### A18. "GEO method tables" and stat-stuffing (added 2026-10)
- The Princeton GEO study (2023: "+40% cite sources, +37% statistics") measured a lab benchmark, not live engines. Adding statistics to "boost" a page, or inventing them, is manipulation. Instead: add real, sourced, dated facts because readers need them. **Sources:** marketing-skills (conflict); Google spam policies.

### A19. Quoting unsourced vendor numbers (added 2026-10)
- Examples: "single H1 gives 2.8x citations", "87% of ChatGPT-cited pages use one H1", "AI traffic converts 6-27x", "1,500-2,500 words is optimal", "60% of searches end without a click". None has a traceable method, and the word-count line contradicts Google. Never reuse them. **Sources:** marketing-skills (directory-submissions, content-patterns).

### A20. Creating or editing your own Wikipedia article (added 2026-10)
- This breaks Wikipedia's conflict-of-interest rules, and most small businesses don't meet notability. Instead: suggest corrections on the talk page with disclosure, and build notability through genuine coverage. **Sources:** marketing-skills (conflict); claude-seo (only where genuinely notable).

### A21. Trend-reading GSC impressions without checking anomalies (added 2026-10)
- Per claude-seo, impressions, CTR and position were unreliable 13 May 2025 - 27 Apr 2026. "Impressions up, clicks down" readings spanning that window are contaminated. Google's general rule: check the Data Anomalies page first. Instead: compare clicks across the window, and use the Generative AI report (T48) for AI impressions. **Sources:** claude-seo; Google debugging traffic drops.

### A22. Trusting tools that claim Google-internal data or guaranteed AI rankings (added 2026-10)
- Google (5 Jun 2026; AI optimization guide): no third-party tool has access to Google's internal ranking or AI systems. Instead: T63. **Sources:** Google docs.

### A23. SGE- and Bard-era advice (added 2026-10)
- SGE (2023 preview) became AI Overviews in May 2024; Bard was renamed Gemini in Feb 2024; AI Mode arrived in 2025. Advice tied to SGE screens, or Google-Extended as an "SGE opt-out", is outdated. Google-Extended never controlled AI Overviews. **Sources:** Google video notes (I/O 2023 keynote currency note); Google docs changelog.

### A24. Invented robots.txt directives for AI (added 2026-10-27)
- robots.txt only says crawl or don't crawl. Lines such as `no-ai-training:` or `Disallow-AI:` are discarded by parsers, and Google supports only `user-agent`, `allow`, `disallow` and `sitemap`. Instead: a group naming the exact bot token with `Disallow` (T57, T73), or Google-Extended for Gemini training/grounding. **Sources:** Google video (Gary Illyes, Cherry Prommawin, 2026, "What can you actually put in a robots.txt?").

### A25. Proprietary scores and "average of the top results" formulas as Google signals (added 2026-10-27)
- Google has no domain score; formulas that average the top-ranking pages (word counts, keyword counts) and AI-visibility scores are vendor constructs. Before buying AEO/GEO services, ask the vendor where Google says it, and read Google's guidance on third-party tools and hiring an SEO. Extends A22. **Sources:** Google video (Danny Sullivan, John Mueller, 2026, "SEO, AIO, GEO, your site, & third-party support"; John Mueller, 2026, Q2 '26 news); Google docs (third-party SEO guidance, 5 Jun 2026).
