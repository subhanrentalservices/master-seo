# Agent readiness and machine-readable files (Oct 2026)

Sources: Google AI optimization guide ("Explore agentic experiences", updated 2026-07-10); Google Search Central video "Should I use markdown for my site?" (15 Jun 2026); claude-seo (agent-friendly-pages, seo-geo, UCP reference, Lighthouse agentic-browsing notes); marketing-skills (agent-readiness, okf, ai-seo). Google treats this as an emerging area to explore "if relevant ... and you have extra time". Nothing here is a ranking factor. Label every item "emerging, unproven for rankings".

## Why it matters
- AI agents act for people: booking, enquiring, comparing specs, checking out. Google says browser agents may read screenshots, the DOM and the accessibility tree, and points to web.dev's agent-friendly site guidance. Protocols like UCP (Universal Commerce Protocol) are emerging so Search agents can do more.
- claude-seo reports Google I/O 2026 features (Information Agents, agentic checkout, agentic booking and calling for some US local categories). These are not in Google's Search docs, so treat them as reported.
- Google's Search Relations team (Jun 2026) calls agent standards (llms.txt, well-known files, WebMCP) unsettled and expects consolidation within about a year. So build on ordinary good HTML and accessibility first.

## Checklist: agent-friendly actions
Run on the pages where the key action happens (enquiry or quote form, booking, checkout, sign-up, phone/email links).

1. **Real controls.** Actions are `<button>` or `<a href>`, not clickable `<div>`s. Every control has an accessible name (visible text or `aria-label`).
2. **Labelled inputs.** Each field has a `<label for>`, a sensible `name`, a correct `type` (`tel`, `email`, `date`) and `autocomplete` where it applies. Required fields are marked in HTML (`required`), not only by colour.
3. **Accessibility tree.** Chrome DevTools > Elements > Accessibility pane (or the full-page accessibility tree) shows landmarks (`header`, `nav`, `main`, `footer`), headings and named controls. Nothing important is `aria-hidden`.
4. **Stable layout.** No transparent overlays or late-loading banners covering actions. Consistent action positions across templates. Targets at least 24x24 px (claude-seo). `cursor: pointer` on clickable elements.
5. **No fragile flows.** The form submits with standard HTTP semantics, or at least without multi-step JS-only widgets that break without a mouse. Error messages are text tied to the field. Uploads have a plain file input fallback.
6. **Machine-readable confirmation.** After submit, a confirmation page or state with clear text ("Request received; reference ...") and an HTTP 200, not just a toast that disappears.
7. **Contact actions.** `tel:` and `mailto:` links with the visible number and address in text. Opening hours in visible text (and in structured data matching it).
8. **Facts in HTML.** Prices, conditions, service areas and eligibility rules an agent would compare are in the server-rendered HTML, and only if owner-verified.
9. **Measure.** Lighthouse's agentic-browsing audits where your Lighthouse/PSI version has them (claude-seo: version 13.2+; pass ratio, not a score), plus an accessibility audit. Optional: claude-seo `agent_ux_check.py` or `render_page.py --a11y-tree`.
10. **Bots.** Don't block user-triggered agent fetchers (Google-Agent, ChatGPT-User, Claude-User, Perplexity-User) on public pages unless the owner decides to (see `ai-crawlers.md`).

## Status table: machine-readable files and protocols

| Item | What it is | Evidence / status (Oct 2026) | Default decision |
|---|---|---|---|
| `llms.txt` | Markdown signpost listing key pages | Google Search ignores it, neither helping nor harming (Google guide, 15 Jun 2026 note). Mueller: pointless for discovery. 1 of the 50 most AI-cited domains had one (SE Ranking); ~0.1% of AI-bot requests hit it (OtterlyAI). Lighthouse agentic audits check for its presence, so clients may ask | Optional, low priority. Useful for developer docs. If added: owner-verified facts only, kept in sync, never a ranking promise |
| `llms-full.txt` | Whole-site content in one file | Emerging; some agent-readiness checkers score it as a bonus | Skip for small sites; consider for developer docs |
| `/pricing.md` | Machine-readable price list for agent buyers | SaaS pattern (marketing-skills) | Only with verified, current prices. Skip where prices aren't confirmed |
| OKF bundle (`/okf/`) | Google Cloud's v0.1 Markdown knowledge format (June 2026), repurposed for sites | No search engine or assistant is known to read it; built for data catalogues (marketing-skills) | Skip under ~10 pages or without upkeep time |
| Markdown via `Accept: text/markdown` or a `Link` header | Same URL serves Markdown to agents | Emerging. Google video: avoid parallel versions (drift, lost navigation) | Skip, except developer docs generated from one source |
| Parallel `.md` copies of HTML pages | Separate Markdown site for LLMs | Google (Jun 2026): don't; HTML is the main thing | Avoid (avoid.md A17) |
| WebMCP | Page declares forms/CTAs as callable tools (`toolname`, `tooldescription`) | Proposed; Chrome early preview Feb 2026 (claude-seo); not a signal | Watch. Meanwhile make forms agent-friendly (checklist). Absence is never a defect |
| UCP (`/.well-known/ucp`) | Universal Commerce Protocol profile for agentic checkout | Named by Google as emerging; Merchant Center is the prerequisite (claude-seo) | E-commerce only: evaluate with the owner; hand off to master-seo-ecommerce |
| Business Agent | Google's conversational brand chat on Search | Google guide: "depending on your business type and goals" | Consider for merchants; owner decision (account/eligibility) |
| RSL 1.0 | Machine-readable AI licensing terms (Dec 2025) | Backed by several large platforms and CDNs (claude-seo) | Publishers only; owner decision |
| Organization / LocalBusiness / Product structured data | Entity and offer facts in JSON-LD | Not required for AI features; useful for rich results and understanding; must match visible text (Google) | Keep accurate; no "AI-only" markup |

## Reporting
- Report agent readiness as a checklist pass/fail with evidence (screenshot or accessibility-tree excerpt), never as a ranking factor.
- Record any file decision ("no llms.txt: no evidence of benefit; revisit Q2") in the change log with `log <id> <date> technical "<decision>" <url>`.
