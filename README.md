<p align="center">
  <img src=".claude-plugin/icon.png" width="96" height="96" alt="Master SEO">
</p>

<h1 align="center">Master SEO</h1>

<p align="center">
  19 SEO skills and 7 specialist agents for AI assistants.<br>
  Each one is an operating procedure checked against Google's own documentation.
</p>

<p align="center">
  <a href="https://subhanrentalservices.github.io/master-seo/"><b>Website and full guide</b></a> ·
  <a href="#install">Install</a> ·
  <a href="#the-skills">Skills</a> ·
  <a href="#the-agents">Agents</a> ·
  <a href="LICENSE">MIT licence</a>
</p>

<p align="center">
  Made by <a href="https://subhanrentalservices.com/">Subhan Rental Services</a>, a car rental business in Melbourne. We use these skills on our own website.
</p>

---

Master SEO turns Claude, ChatGPT, Codex, Cursor, Gemini, Copilot and other AI tools into a working SEO. Ask in plain words ("why is this page not indexed?", "find keywords for my bakery", "write a post on X") and the assistant follows a tested procedure: it checks the data, decides, makes the change, verifies it live and tells you what to measure.

It works in any tool that reads the open [Agent Skills](https://agentskills.io) format.

## Install

Pick the line for your tool. Every method installs the same 19 skills.

| Tool | How |
|---|---|
| **Claude Code** (skills and agents) | `/plugin marketplace add subhanrentalservices/master-seo`<br>`/plugin install master-seo@master-seo` |
| **Codex, ChatGPT desktop, Cursor, Gemini CLI, GitHub Copilot, Windsurf, OpenCode, Goose, Kiro, Junie, Cline and 30+ more** | `npx skills add subhanrentalservices/master-seo -g` (choose your tools from the list) |
| **Claude.ai and Claude Desktop** | Download the skill ZIPs from [Releases](https://github.com/subhanrentalservices/master-seo/releases/latest), then **Customize > Skills > + > Create skill > Upload a skill**. Upload `master-seo.zip` first, then the ones you need. Code execution must be on (**Settings > Capabilities**). |
| **macOS or Linux, all tools at once** | `curl -fsSL https://raw.githubusercontent.com/subhanrentalservices/master-seo/main/install.sh \| bash` |
| **Windows, all tools at once** | `irm https://raw.githubusercontent.com/subhanrentalservices/master-seo/main/install.ps1 \| iex` |

The two scripts copy the skills to `~/.claude/skills` and `~/.agents/skills` and the agents to `~/.claude/agents`. They replace older copies of these skills and touch nothing else. Restart your tool afterwards.

**Manual install:** copy the folders in `skills/` into your tool's skills folder (`~/.claude/skills` for Claude Code, `~/.agents/skills` for most other tools) and the files in `agents/` into `~/.claude/agents`.

**Requirements:** none for the skills. The three bundled scripts need [Node.js](https://nodejs.org) 18 or later.

## Use it

You don't need to name a skill. Describe the job and the assistant picks the right one:

```text
Run a technical SEO audit of https://example.com and give me the three fixes to do first.
Find keywords for a dog grooming business in Leeds and map them to pages.
Rewrite /blog/old-post so it ranks again, and check it for AI wording.
Why did our traffic drop last week? Here is the Search Console export.
How do we get mentioned in ChatGPT and Google AI Overviews?
```

Start with `master-seo` when you are not sure: it diagnoses the problem and hands over to the right skill.

## The skills

| Skill | What it does |
|---|---|
| `master-seo` | Start here. Diagnoses the site, picks the right skill, makes the change, logs it and measures it. |
| `master-seo-strategy` | Decides whether SEO fits, sets realistic timelines, builds the roadmap and handles Google core updates. |
| `master-seo-keyword-research` | Finds keywords, reads intent from the live results page, judges difficulty and builds a page-by-page keyword map. |
| `master-seo-content` | Briefs, writes, edits and refreshes pages that rank, get cited and convert. Titles, meta, E-E-A-T, pruning and scaled pages. |
| `master-seo-ai-check` | Checks every text for the habits readers notice in unedited AI drafts, and rewrites until it passes. |
| `master-seo-technical` | Crawling, indexing, canonicals, redirects, sitemaps, JavaScript, Core Web Vitals, migrations and post-deploy checks. |
| `master-seo-structured-data` | Which schema types still earn rich results, the required properties, JSON-LD templates and validation. |
| `master-seo-links` | White-hat link building, digital PR, link reclamation and internal linking. Says which link deals are safe. |
| `master-seo-ai-search` | Gets a brand cited correctly in Google AI Overviews and AI Mode, ChatGPT, Perplexity, Gemini and Copilot. |
| `master-seo-measurement` | Search Console and GA4 setup, traffic-drop diagnosis, rank tracking, change impact and monthly reports. |
| `master-seo-local` | Google Business Profile, map pack, reviews, citations, LocalBusiness schema and location pages. |
| `master-seo-ecommerce` | Product and category pages, faceted navigation, merchant listings, Merchant Center and affiliate sites. |
| `master-seo-saas` | Comparison, alternatives and integration pages, free tools and other bottom-of-funnel content for software. |
| `master-seo-international` | ccTLD, subdomain or subfolder, hreflang, translation and local signals. Includes an hreflang checker. |
| `master-seo-youtube` | Video SEO: Google video results, key moments, VideoObject markup, watch pages and YouTube growth. |
| `master-seo-content-value` | Rates pages against Google's spam policies and rater guidelines: valuable, low value or at risk, with a score out of 10. |
| `master-seo-sxo` | Checks that a page is the right type of result for its searches and that people can finish the task on a phone. |
| `master-seo-aeo` | Writes answers that can be lifted into featured snippets, People Also Ask and AI answers, and checks the page is eligible. |
| `master-seo-geo` | Measures how often AI engines name, cite and describe a brand correctly, and what is proven to change it. |

Each skill has a `SKILL.md` (the procedure) and a `references/` folder with the techniques, sources and changelog it was built from.

## The agents

The agents are for Claude Code. Each one loads the right skills, works on its own and returns a short, ranked report. None of them spends money, publishes or contacts anyone.

| Agent | Uses | Returns |
|---|---|---|
| `seo-technical-auditor` | technical, structured-data | Findings ranked by impact, with the three fixes to do first |
| `seo-keyword-researcher` | keyword-research | A keyword map, one row per page |
| `seo-content-writer` | content, ai-check | The finished text, title, meta and internal links |
| `seo-link-builder` | links | Ranked prospects and draft emails (never sent) |
| `seo-ai-search-optimizer` | ai-search | AI visibility findings and the prompts to track |
| `seo-local-specialist` | local | Profile, review and citation fixes |
| `seo-strategist` | strategy, measurement | A diagnosis or plan in plain words |

Ask for one by name ("use the seo-technical-auditor agent on example.com") or let Claude choose.

## Bundled scripts

| Script | Does |
|---|---|
| `master-seo-content/scripts/ai-style-check.mjs <file\|URL>` | Scores a text for AI-draft habits and thin writing |
| `master-seo-international/scripts/hreflang-check.mjs <url>` | Checks hreflang tags, return links and x-default |
| `master-seo/scripts/seo-auditor.mjs` | Optional bridge to a local SEO Auditor app (not included). Without it the skills use Search Console, PageSpeed Insights and the Rich Results Test. |

## How the skills were built

- Google Search Central documentation comes first. Advice from videos and blogs is kept only where it agrees with Google, and conflicts are written down in each skill's `references/claims.md`.
- Facts that change are dated, so you can see how fresh each rule is.
- The assistant never invents data. If a number needs a tool you don't have, it tells you which tool to use.
- Anything that costs money, publishes or contacts someone waits for your approval.

## Contributing

Issues and pull requests are welcome. Please cite a primary source (ideally Google's documentation) for any change to a rule, and keep each `SKILL.md` within the [Agent Skills specification](https://agentskills.io/specification).

## Licence

[MIT](LICENSE). Made by [PictureToLink](https://picturetolink.com).
