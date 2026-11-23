# AI search techniques, part 2 (T69-T79)

Continues `techniques.md` (T1-T68), which is near the 500-line limit. Added 2026-10-27 from the Google Search Central video notes, batches 8-33 (second pass). Google's documentation still wins over any video statement here; where a note-taker's comment was checked against the docs, the check is stated.

## 12. Crawling, discovery and parsing for AI systems

### T69. AI-built ("vibe-coded") sites
- Sites built with AI coding tools are normal websites to Google; frameworks leave recognisable patterns. Four basics: content that adds real value; a full, absolute, self-referencing `rel="canonical"` on every page; checked rendered output for JavaScript frameworks (URL Inspection or a headless render); the site added to Search Console. Most AI-built sites Google's team has looked at "just work".
- Results improve a lot when the prompt names the stack and the SEO requirements (server-rendered main content, canonicals, titles, sitemap, status codes) and when automated checks run on every build. CLI agents can read server logs and run audit tools, also over SSH. Bring in an expert for anything that stores user data.
- **Best for:** SaaS, small businesses building their own site. **Currency:** current (2026). **Sources:** Google video (John Mueller, Martin Splitt, 2026: "Vibe Coding - yay or nay?", "SEO for vibe-coded websites", Q1 '26 news).

### T70. Help non-Google crawlers find your pages
- AI crawlers have no submission console. Use the standard `/sitemap.xml` name, list it in robots.txt, and link an RSS/Atom feed in `<head>`; Google's John Mueller saw AI crawlers fetching his sitemap and feeds in his server logs. Check your own logs (`ai-crawlers.md` test commands) for the same.
- Bing (feeds Copilot): import the verified Search Console site into Bing Webmaster Tools, submit new URLs with IndexNow (or the URL Submission API), and use Crawl Control for crawl hours if load matters. Google has no general indexing API.
- **Best for:** all. **Currency:** current. **Sources:** Google video (John Mueller, 2026, "Do sitemaps still matter?"; Sandhya (Bing) with Martin Splitt, 2020).

### T71. Content must be real text in the HTML
- Simple HTML-to-text parsers, including ones that feed AI models, drop attributes such as class names and usually don't run scripts; text that exists only in attributes, CSS `content`, shadow roots or after client-side rendering can be invisible to non-Google crawlers even though Google renders it. Keep main content, prices/conditions and contact details as text in the server HTML (extends T32).
- Verify: `curl -s <url>` and look for the key sentences; compare with the rendered DOM.
- **Best for:** JS-heavy and component-based sites. **Currency:** current. **Sources:** Google video (Martin Splitt, John Mueller, 2025, "How does CSS affect SEO?"; Martin Splitt, 2021, web components and shadow DOM; Splitt with Bing, 2020).

### T72. PDFs are eligible too
- Google indexes and ranks PDFs "almost the same" as HTML, and they can appear in AI Overviews and AI Mode; Google doesn't track whether text came from a PDF or from JavaScript. Same rules: text-based (not scanned), a real title, links, an HTML page that links to it. "Good SEO is good GEO." Don't publish llms.txt as a PDF (A1).
- **Best for:** B2B, government, documentation-heavy sites. **Currency:** current (2026). **Sources:** Google video (John Mueller, Martin Splitt, 2026, "PDFs in Search: Indexing, AI & Pitfalls").

### T73. AI-use preference standards: watch, don't improvise
- robots.txt can only say crawl or don't crawl; it can't express "crawl but don't train". A made-up line such as `no-ai-training:` is discarded. To keep one AI crawler out, add a group naming its exact user-agent token with `Disallow`. Google-Extended opts out of Gemini training and grounding without affecting Search crawling (checked against Google's AI-features page and docs changelog); blocking Googlebot removes the site from Search.
- Google takes part in the IETF AI preferences (aipref) working group and wants opt-out controls agreed across AI companies and publishers rather than Google-only. Watch for a standard vocabulary; until then record decisions per token (T57).
- **Best for:** publishers deciding training policy. **Currency:** emerging. **Sources:** Google video (Gary Illyes, Cherry Prommawin, 2026, "What can you actually put in a robots.txt?"; Gary Illyes, 2025, "How are web standards made?"; Gary Illyes, 2023, year in review).

## 13. Content and entity signals

### T74. Rewording spec sheets is commodity content
- Restating manufacturer specs, feeds or press releases adds nothing an AI can't already say. Add what a chatbot can't: first-hand testing, measured results, real usage, opinions from use, photos you took. AI help for grammar, understanding data or studying competitors is fine; mass-generating pages is not. Pipelines that auto-write articles from Google Trends are spam (scaled content abuse).
- **Best for:** e-commerce, affiliates, SaaS feature pages. **Currency:** current. **Sources:** Google video (Martin Splitt, Nikola Todorovic, 2026; John Mueller, 2026); Google docs (spam policies; AI optimization guide: non-commodity content).

### T75. Authors and Search profiles
- Build real human voices into the strategy: bylined authors with genuine experience, author accounts added in Search Console and Search profiles where they are available (rolling out by country: US first, then Canada and India per the 2026 news). Only real people, with their consent.
- **Best for:** publishers, experts, SaaS with named practitioners. **Currency:** emerging (Q4 2026). **Sources:** Google video (John Mueller, 2026, Q4 '26 news).

### T76. Structured data feeds entity understanding, not a switch
- Google extracts relevant structured data at indexing to understand entities, beyond what rich results use, and assistants can use exposed facts (e.g. reading recipe steps). Still: no special schema is needed for AI features and it is no secret switch (AI optimization guide myth list). Mark up what is visible and true (T62).
- **Best for:** all. **Currency:** current. **Sources:** Google video (Gary Illyes, 2020; Martin Splitt, 2019; Danny Sullivan, 2025); Google docs (AI optimization guide, structured data guidelines).

## 14. Measurement and working practice

### T77. Merchant Center AI performance reports
- Merchant Center has AI performance reports for products in AI features (2026). Use them alongside the Search Console Generative AI report (T48) for e-commerce.
- **Best for:** e-commerce. **Currency:** emerging. **Sources:** Google video (John Mueller, 2026, Q4 '26 news).

### T78. Use LLMs in SEO work with checks
- LLM output repeats outdated SEO myths even when grounded in search results or given the source document, and can invent facts (one invented a Search Console launch). Use it for brainstorming and first drafts, then rewrite and fact-check; a wrong answer about your topic shows what your page needs to state clearly.
- Don't post LLM-generated answers in help forums or communities: the asker could have used the same tool. NotebookLM-style tools are useful for comparing your own documents (themes, inconsistencies, with citations).
- **Best for:** all. **Currency:** current. **Sources:** Google video (Gary Illyes, John Mueller, Lizzi Sassman, 2024; Ashish, 2024; Gary Illyes, Martin Splitt, 2024; Gary Illyes, 2023).

### T79. "Do we still need a website?" (stakeholder answer)
- Assistants mostly build answers from web content and cite or link it; Google's own researchers' AI journeys still ended on websites; the "web is dead" claim returns with every new interface. Social platforms now run their own search, so they are extra surfaces, not replacements. The site stays the source of truth (T25) and the place where conversions happen.
- **Best for:** owner conversations. **Currency:** current (opinion from Google staff). **Sources:** Google video (John Mueller, 2025; Gary Illyes, Martin Splitt, 2026, "Do You Still Need a Website in 2026?").
