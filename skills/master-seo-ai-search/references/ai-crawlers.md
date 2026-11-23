# AI crawlers and user agents (Oct 2026)

Compiled 2026-10-26 from claude-seo (ai-search and technical gap analyses), marketing-skills (ai-seo, technical gaps), Google's crawler documentation and the existing Ahrefs-based technique T31. Vendors rename and add tokens often, so check each vendor's bot page each quarter. Rows marked *verify* come from general vendor knowledge, not from the inputs above.

## Three kinds of bot
- **Training crawlers** collect content that may train models. Blocking them is a business choice (content licensing, brand exposure in model knowledge). Blocking doesn't remove you from live search answers.
- **Search-index crawlers** build the index an assistant retrieves from at answer time. Blocking them removes you from that assistant's cited answers.
- **User-triggered fetchers** fetch a page because a person asked: pasting a URL, adding a source, or an agent doing a task. Several vendors say robots.txt may not apply to them. Only server-side rules (WAF, auth) stop them.

## Table

| Token / UA | Owner | Kind | Robots.txt | What it affects | Default decision |
|---|---|---|---|---|---|
| Googlebot | Google | Search crawler | Obeys | Google Search **including AI Overviews and AI Mode** | Allow. Use snippet controls, not robots, to limit AI-feature use |
| Google-Extended | Google | Control token only (no separate crawler; fetches use Googlebot) | Obeys | Gemini Apps and Vertex AI training/grounding. **Not Search, not AI Overviews** (Google) | Business choice; record it |
| Google-CloudVertexBot | Google | Crawler on the site owner's request | Obeys | Vertex AI Agents built by the site owner | Allow only if you use it |
| GoogleOther (-Image, -Video) | Google | Generic crawler | Obeys | Internal R&D and one-off crawls (Google crawler docs) | Allow |
| Google-NotebookLM | Google | User-triggered fetcher | May ignore | URLs a user adds as NotebookLM sources | Allow |
| Google-Agent | Google | User-triggered agent | May ignore | Agentic browsing on a user's behalf (claude-seo; Web Bot Auth key directory `agent.bot.goog`) | Allow; make actions agent-friendly |
| Bingbot | Microsoft | Search crawler | Obeys | Bing index, which feeds **Copilot** answers | Allow; use IndexNow on publish |
| OAI-SearchBot | OpenAI | Search-index crawler | Obeys | ChatGPT search results and citations | Allow |
| GPTBot | OpenAI | Training crawler | Obeys | Model training (claude-seo's geo table wrongly calls it search) | Business choice |
| ChatGPT-User | OpenAI | User-triggered fetcher | OpenAI says robots.txt may not apply | Pages fetched during a user's chat or action | Allow; don't rely on robots to block |
| Claude-SearchBot | Anthropic | Search-index crawler | Obeys | Claude's web search result quality (marketing-skills) | Allow |
| ClaudeBot | Anthropic | Training crawler | Obeys | Model training (claude-seo lists it as general crawling for Claude) | Business choice |
| Claude-User | Anthropic | User-triggered fetcher | May not apply | Pages fetched when a Claude user asks | Allow |
| anthropic-ai | Anthropic | Legacy training token | Obeys | Older training opt-out token (claude-seo) | Mirror the ClaudeBot decision |
| PerplexityBot | Perplexity | Search-index crawler | Obeys | Perplexity answers and citations | Allow |
| Perplexity-User | Perplexity | User-triggered fetcher | Perplexity says robots.txt generally doesn't apply | Pages fetched for a user's query | Allow |
| CCBot | Common Crawl | Open crawl dataset | Obeys | Public dataset widely used to train models | Business choice |
| Bytespider | ByteDance | Training crawler | Reported to obey (claude-seo); compliance disputed by some practitioners | Model training | Business choice; enforce at WAF if blocking |
| cohere-ai | Cohere | Training token | Obeys | Cohere models | Business choice |
| Applebot | Apple | Search crawler | Obeys | Siri and Spotlight suggestions (*verify*) | Allow |
| Applebot-Extended | Apple | Control token | Obeys | Apple model training opt-out (*verify*) | Business choice |
| Meta-ExternalAgent | Meta | Training crawler | Obeys (*verify*) | Meta AI model training (*verify*) | Business choice |

Notes:
- Assistant backends (vendor- or practitioner-reported; recheck): Copilot = Bing. ChatGPT search = OAI-SearchBot index plus partners (marketing-skills reports Bing-based retrieval). Claude web search = Brave. Gemini/AI Mode = Google index and Knowledge Graph. Perplexity = own index plus others. Presence in the backend index matters as much as robots access.
- claude-seo reports ~3-5% of sites have AI-specific robots rules; Ahrefs reports 5.9% block GPTBot. Many such blocks are unintended (CDN defaults).

## robots.txt patterns

Allow search and retrieval, block one training crawler (example of a recorded business choice):
```
User-agent: GPTBot
Disallow: /

User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml
```
- A bot obeys only the most specific group that names it. A named group replaces `*` for that bot, so repeat any `Disallow` lines it still needs.
- Google supports only `user-agent`, `allow`, `disallow` and `sitemap`. Other rules (crawl-delay, noindex) are ignored by Google (Google video, robots.txt).
- `Google-Extended` in robots.txt has no effect on Search rankings or AI Overviews.

## Test commands

Status per bot (WAF/CDN check). Most WAF rules match the token, so a token-only UA is a quick first test. Use the vendor's full UA string for an exact test.
```
for ua in Googlebot Bingbot OAI-SearchBot GPTBot ChatGPT-User Claude-SearchBot ClaudeBot Claude-User PerplexityBot Perplexity-User CCBot; do
  printf "%-18s %s\n" "$ua" "$(curl -s -o /dev/null -w '%{http_code}' -A "Mozilla/5.0 (compatible; $ua)" https://example.com/)"
done
```
- Anything other than 200 on a public page needs a look at the WAF/CDN bot settings (e.g. Cloudflare's AI-bot setting or bot-fight mode).
- Googlebot can be blocked by geo rules. Google crawls mainly from US IPs, so test from a US location where possible.
- Raw-HTML check (no JS): `curl -s https://example.com/page | grep -c "<key phrase>"`.
- Log counts (Apache/LiteSpeed combined log): `grep -E "GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|CCBot|Bytespider" access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head`.
- Verify identity: real Googlebot by reverse DNS (`host <ip>` then forward-confirm) or Google's published IP ranges. Other vendors by their published IP lists, or Web Bot Auth (RFC 9421 HTTP message signatures, `Signature-Agent` header) where offered.
