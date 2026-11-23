# Scheduled SEO checks ("loops")

How each recurring check should behave when a scheduler or agent runs it. Sources: marketing-skills (marketing-loops, loop-catalog.md, loop-guardrails.md, loop-state.md; MIT, Corey Haines), claude-seo (drift, update list), Google docs (drop and core-update guidance). Authoring and scheduling the loops can be handed to `marketing-skills:marketing-loops`; this file sets the SEO rules.

## 1. Rules for every loop

1. **Trigger and cadence** written down (time-based, or event-based such as "after each deploy").
2. **Threshold** that makes an item worth reporting; below it the loop is silent.
3. **Self-check** before flagging: seasonality (YoY by month), data anomaly or preliminary data, tracking change, SERP layout change, update window, the impressions logging caveat (13 May 2025 - 27 Apr 2026).
4. **State** in durable storage (a JSON file or database, not memory): last run time, a watermark/cursor, a "handled" set so the same item is not re-flagged, and an append-only log. No raw personal data in state or logs.
5. **Bail-out**: log "no action" when nothing clears the threshold; halt and report when inputs are partial (e.g. API error, half the days missing).
6. **One output** per run (a short report, an alert, or a staged draft).
7. **Tiers**: autonomous = read, analyse, diff, score, draft, stage. Gated = spend money, publish, deploy, delete, send outreach, change live settings or business facts: needs the owner, or an explicit allowlist with caps.
8. **Kill switch** documented where the loops are scheduled (a pause flag the loop checks first).
9. **Escalation**: suspected algorithm hits, manual actions, security issues and broken lead tracking go to a human the same day; never mass-edit pages from an alert.

## 2. SEO loop catalogue

| Loop | Cadence | Input | Trigger condition | Output | Tier |
|---|---|---|---|---|---|
| Tracking QA | every deploy + weekly | key events, DebugView/Realtime | a key event missing, duplicated or zero for a day with traffic | alert (immediate for lead events) | autonomous; fix is gated |
| Drift check | every deploy | per-URL baseline (M69) | any Critical rule (noindex added, canonical changed, title/H1 removed, 4xx/5xx, schema removed) | alert + diff | autonomous; fix is gated |
| Analytics anomaly | daily | GSC clicks, GA4 key events | outside the normal band for that weekday (e.g. > 2 standard deviations or a set % drop) | silent in band; alert out of band | autonomous |
| Ranking/traffic drop watch | weekly | GSC page/query data, update table | sustained drop on top pages; overlaps an update window | triage draft (templates.md); escalate suspected algorithm hits | autonomous |
| Content decay | weekly read, monthly list | 28-day, 90-day and YoY page clicks | page loses clicks beyond threshold, not seasonal; cooldown after a refresh | decay list with cause and suggested action | autonomous; edits gated |
| Keyword gap / page-one push | weekly | GSC positions 5-20, rising queries with no page | new item clears the impressions floor | brief at most 3 items | autonomous (drafts) |
| Change-impact read | weekly | change log (M88) | a change reaches 14 or 28 days | ahead / in line / behind vs rest of site | autonomous |
| Indexing health | weekly | Page indexing, URL Inspection on key URLs | indexed count drop, error spike, key URL not indexed | alert + examples | autonomous |
| CWV trend | monthly | CrUX History / CWV report | metric degrading 3+ weeks or group turns Poor | note + suspected template | autonomous |
| Competitor watch | weekly | competitor sitemaps/RSS, snapshot diffs | new or substantially changed page (ignore cosmetic copy) | triage list: covered / needs update / real gap | autonomous |
| Brand and link mentions | weekly (daily if PR active) | alerts, GSC Links, mention index | new/lost referring domain; new mention; negative mention | list; negative mentions always to a human | autonomous |
| AI visibility | monthly | Generative AI report; fixed prompt set | change in presence, citation or share of voice | ladder table (M84); NOT MEASURED where no access | autonomous; paid runs gated |
| Google-side incident check | on any drop alert | Search Status Dashboard RSS/JSON; other properties' data | incident open in the window, or several properties drop the same day | note "probably Google-side" on the alert (M99) | autonomous |
| Crawl Stats / host status | weekly | Crawl Stats (UI) or server logs | host-status error in the last week; request drop or response-time rise beyond band | alert (M101) | autonomous; fix is gated |
| Correctness probe | daily or every deploy | key URLs fetched | status 200 but wrong content (expected title/canonical/key text missing), new 301s or 5xx, sitemap missing or empty (M104) | alert + diff | autonomous; fix is gated |
| Search Console access audit | quarterly + when an agency or staff member leaves | Users and permissions; verification tokens in HTML/DNS | unknown owner, leftover token, single verification method (M90) | list for the owner | autonomous; removals are gated |
| Validation follow-up | 2 weeks after Validate fix | Page indexing / enhancement report | validation failed or still pending | note with failing URL (M102) | autonomous |
| Paid data spend | every paid call | cost guard (M87) | call would exceed the cap | block and ask | gated |
| Monthly report | monthly | all of the above | always | one-page report (templates.md) | autonomous; sending it outside is gated |

## 3. State file shape (example)

```json
{ "loop": "content-decay", "lastRun": "2026-10-26T06:00:00Z", "watermark": "2026-10-23",
  "handled": { "/blog/example-page": { "flagged": "2026-10-12", "cooldownUntil": "2026-12-12" } } }
```
Plus `<loop>.log`, one line per run: date, items checked, items flagged, action taken or "no action".
