---
name: master-seo-aeo
description: "Answer Engine Optimization: make each page's answers eligible, extractable and correctly quoted in featured snippets, People Also Ask, Google AI Overviews and AI Mode, Bing/Copilot answers, ChatGPT search and Perplexity, using only what the engines document (Google AI optimization guide and gen-AI controls, Search Console generative AI control of 31 Aug 2026, Bing's AI-answer guidance and AI Performance report, OpenAI and Perplexity crawler docs) plus 2026 citation research. Use for 'AEO', 'answer engine', 'featured snippet', 'People Also Ask', 'AI Overview citation', 'get quoted by ChatGPT', 'snippable content', 'answer box', 'zero-click'."
---

# Master SEO: answer engines (AEO)

## 1. What this skill is

AEO is about one unit: **an answer** (a fact, definition, number, step list, comparison) that an engine lifts from a page into a box or an AI reply, ideally with a link. The work has three gates, in order:
1. **Eligible**: the engine can crawl, index and quote the page.
2. **Retrieved**: the engine's own search (often many rewritten sub-queries, "query fan-out") finds the page for the question.
3. **Extracted and attributed**: the answer on the page is clear and self-contained enough to be lifted correctly, and the page is cited.

Google's position (AI optimization guide, read 19 Dec 2026): AI features "are rooted in our core Search ranking and quality systems"; normal SEO is what works; ignore AEO/GEO "hacks" (llms.txt and special markup, chunking content into tiny pieces, rewriting just for AI, inauthentic mentions, over-focusing on structured data). Bing (Oct 2025, Krishna Madhavan, Bing PM) gives more formatting advice for Copilot. Where they differ, this skill says so. Research findings are labelled **(study)** and are not engine rules.

## 2. Gate 1: eligibility checklist

| Check | Rule / source |
|---|---|
| Page indexed and eligible for a snippet | Required for Google AI features (AI optimization guide) |
| Search Console > Settings > **Search generative AI** = Include | Control rolled out to all sites 31 Aug 2026; default Include; "Exclude" removes links and grounding in AI Overviews, AI Mode, Discover AI (Search Console help 16908024). Owner checks this in Search Console. |
| No accidental `nosnippet`, low `max-snippet`, `data-nosnippet` on answers | These also limit AI Overviews/AI Mode (gen-AI controls doc). `nosnippet` beats `data-nosnippet`. |
| `Google-Extended` | Affects model training and non-Search grounding (Gemini app etc.), not Search AI features or ranking |
| robots.txt allows `OAI-SearchBot` (ChatGPT search), `PerplexityBot`, `Bingbot` (Copilot, and ChatGPT uses Bing-like retrieval), Claude's search crawler | OpenAI: opted-out sites "will not be shown in ChatGPT search answers"; ~24 h to update. Perplexity: allow PerplexityBot and its IP ranges; WAF/Cloudflare rules can block them silently. `GPTBot` is training only, separate. |
| Cloudflare/WAF bot rules don't challenge these bots | Perplexity doc gives a Cloudflare Skip rule. Any Cloudflare change needs the owner's OK. |
| Answer present in server HTML, not only after JS, not only in an image or PDF | Google renders JS but recommends normal JS SEO; Bing: avoid key info only in images, PDFs |
| Page in Bing index (Bing Webmaster Tools URL inspection) | Copilot and several assistants ground on Bing |

## 3. Gate 2: being retrieved for the question

- Match the **question** in the title, H1 and the paragraph that answers it, in plain words people use. (study) 2610.15033 (158,099 answers, 468,037 citations): within a site, pages whose title and paragraphs match the questions people ask are cited more; which pages the engine's own search retrieves explains far more of the variance (32%) than page properties (2.8%).
- Cover the likely **fan-out** sub-questions on the same page where they belong to the same need (e.g. a converter page also answers "does it keep quality", "file size after", "on iPhone"). Do **not** create a page per sub-question: Google calls that scaled content abuse.
- Normal ranking work (internal links, links, quality) is what gets retrieved. Bing: crawlability, metadata, internal linking and backlinks "remain essential".

## 4. Gate 3: extractable, quotable answers

Per question a page answers:
1. **Answer first**: a 1-2 sentence direct answer right under the heading that asks it (Bing: "concise answers"; QRG Know Simple). Then the detail.
2. **Self-contained**: the sentence makes sense when pulled out alone. Name the subject instead of "it/this"; include units and conditions ("Discord's upload limit for free accounts is 10 MB").
3. **Question-style headings** where a real question exists (Bing example: "What Makes This Dishwasher Quieter Than Most Models?" over "Learn More"). Don't force every H2 into a question.
4. **Lists, steps, tables** for procedures and comparisons (Bing); (study) 2604.25707: pages with high influence on answers are richer in definitions, numeric facts, comparisons and procedural steps.
5. **Anchored claims**: numbers with source and date instead of "fast", "best", "next-gen" (Bing). Your own measured data is the strongest anchor and is non-commodity (Google).
6. **Plain punctuation**: Bing warns against decorative symbols and em-dash-heavy sentences for parsing; one claim per sentence.
7. **Key answer visible**: Bing says don't hide key answers in tabs/expanders; Google says tabbed content counts as MC. Safe rule: the core answer in visible text, details may sit in accordions.
8. **Images/video** with descriptive alt text and captions (Google: AI features can show images and video).
9. **Structured data**: optional for AI features (Google: no special markup needed); use what earns rich results and matches visible content. (study) 2610.15033: FAQ blocks, structured data and summary boxes showed effects only across sites, not within a site.
10. **Accuracy and freshness**: Google asks to keep important info accurate "to make sure your content is represented accurately when it's linked in generative AI responses".

## 5. Featured snippets and PAA
- You can't mark a page as a featured snippet; Google chooses (featured-snippets doc). Clicking scrolls to the quoted section.
- Opt-out levers: `nosnippet` (all), lower `max-snippet` (featured only, not guaranteed), `data-nosnippet` on text.
- Use PAA questions from the live SERP and Search Console queries as the question list for a page.

## 6. Measurement
- Google Search Console: Generative AI performance report and Insights (query groups, impression share for AI Overviews and AI Mode).
- Bing Webmaster Tools: AI Performance (public preview Feb 2026; citations, cited pages, grounding queries), plus intents, topics and citation share (June 2026).
- Analytics: referrals from chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com.
- (study) 2604.07585: AI answers vary run to run; measure a question several times and report a rate, never one screenshot.

## 7. Page AEO score (0-10)
| Item | Points |
|---|---|
| Eligible on Google, Bing, ChatGPT, Perplexity (no blocking, indexed, snippet allowed) | 2 |
| Each main question answered in 1-2 self-contained sentences near its heading | 2 |
| Headings and title match real questions (Search Console/PAA) | 1 |
| Steps, lists, tables and definitions where the content is procedural or comparative | 1 |
| Claims anchored with numbers, sources, dates; own data where possible | 2 |
| Answers in visible HTML text (not image-only, PDF-only, JS-only, or hidden) | 1 |
| Accurate and current | 1 |

## 8. Don'ts (engine-documented)
llms.txt or "AI files" for Google (not used); text written for bots only (spam: manipulating generative AI responses); fake Q&A or FAQ that nobody asks; fabricated statistics (study 2611.01126 flagged every "Statistics Addition" rewrite for numerical faithfulness problems); pages per fan-out query; seeking inauthentic mentions.
