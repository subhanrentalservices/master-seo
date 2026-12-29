# Content value: line-by-line checklist

Use with SKILL.md. Each item: what to look for, the rule, severity if found.
Severity: **L0** = Lowest trigger (spam/deception/harm), **L1** = Low trigger, **M** = Medium drag (keeps a page from High), **P** = polish.

## A. Spam screen (Google spam policies, QRG 4.6)

| # | Check | How to test | Severity |
|---|---|---|---|
| A1 | Cloaking | Fetch as Googlebot UA and as a browser; compare main text | L0 |
| A2 | Doorway pages | Group pages by template; read 3 side by side; are they near-identical funnels? | L0 |
| A3 | Scaled content | Shingle overlap of paragraphs across pages of one template; >40% shared non-boilerplate text, or pages per query variation, is a risk **(heuristic threshold)**; then read them | L0 if confirmed |
| A4 | Fan-out/variation pages | Separate pages for wordings of one need ("X to Y" and "Y from X") with the same MC | L0/L1 |
| A5 | Hidden text/links | CSS: off-screen, font-size 0, opacity 0, same colour as background, one-character links | L0 |
| A6 | Keyword stuffing | Term repeated unnaturally; lists of cities/terms; repeated anchor text blocks | L0/L1 |
| A7 | Link spam (outbound) | Footer/template links to sites that listed you (badges, "featured on") without nofollow/sponsored; partner pages for cross-linking | L1 site-wide (L0 if paid) |
| A8 | Link spam (inbound) | Paid or exchanged dofollow links, PBNs, optimised-anchor guest posts, low-quality directories | L0 if paid/scheme |
| A9 | Misleading functionality | Use every tool: does it do what the title says? Any bait to ads? | L0 |
| A10 | Sneaky redirects / back-button hijacking | Check history manipulation, redirects by device or referrer | L0 |
| A11 | Scraping / copied MC | Search 2-3 exact sentences in quotes (QRG 4.6.7) | L0 if all/most copied |
| A12 | Site reputation abuse | Third-party content hosted for the host's signals, not integrated | L0 |
| A13 | UGC spam | Public uploads/comments: spam files, spam pages indexable? | L0 |
| A14 | Thin affiliation | Merchant copy + affiliate links, no added value | L0 |
| A15 | Manipulating AI responses | Hidden prompts, text aimed at LLMs, fake "AI summary" blocks for bots | L0 |
| A16 | Hacked content | Unknown pages in index (site: search), injected scripts | L0 |

## B. Main content (QRG 3.2, 5.2, 7.1; helpful-content "Main content")

| # | Check | Severity |
|---|---|---|
| B1 | Purpose stated and achieved in the first screen | L1 if not achieved |
| B2 | Filler above the MC: generic intros, definitions of the obvious, restated title, history, "in today's world" | L1 if large/prominent, M otherwise |
| B3 | Effort evidence: own tests, measurements, screenshots, worked examples, custom tool | M if absent |
| B4 | Originality: anything here not on the top 10 results? If no, commodity | M (L1 if mostly repackaged) |
| B5 | Talent/skill: clear writing, no errors; tool works on mobile and keyboard | L1 if prevents purpose |
| B6 | Accuracy: every number, limit, price, policy, date has a source or check date and is still true | L1 (L0 if harmful/YMYL) |
| B7 | Expert consensus for YMYL (health, money, safety) | L0 if contradicts |
| B8 | Mildly misleading claims about the site's own product ("instant", "100%", "unlimited", "no quality loss") not literally true | L1 |
| B9 | Paraphrase signals: only common knowledge, high overlap with Wikipedia/reference pages, AI-tell phrases | L1 |
| B10 | Sloppy production: spelling, broken formatting, broken images, placeholder text | M/L1 |
| B11 | Would someone bookmark/share this? Need to search again after reading? | M |

## C. Title, headings, meta (QRG 5.2; helpful-content)

| # | Check | Severity |
|---|---|---|
| C1 | Title/H1 describe the content accurately | L1 if misleading |
| C2 | No exaggeration or shock ("ultimate", "best ever", "!!!", fake urgency) | L1 |
| C3 | Promise kept: year in title matches content date; "free" is free; counts ("7 hosts") match | L1 |
| C4 | Meta description and alt text checked like body text (gen-AI guidance) | M |

## D. Who / How / Why (helpful-content; QRG 2.5.2, 3.4, 5.5, 5.6)

| # | Check | Severity |
|---|---|---|
| D1 | Byline where readers expect one; links to author page with real background | M (L1 on YMYL) |
| D2 | No fabricated authors, AI headshots, invented credentials, fake reviews or testimonials | L0 |
| D3 | Experience/expertise claims not exaggerated | L1 |
| D4 | Method shown where readers would ask (tests, data source, sample size) | M |
| D5 | AI/automation disclosure where readers would reasonably expect it | M |
| D6 | About page, contact, responsible entity; more detail for sites handling uploads/personal data | L1 if unsatisfying, L0 if none with sensitive data |

## E. Dates and freshness (QRG 9.4, 18.0; helpful-content)

| # | Check | Severity |
|---|---|---|
| E1 | Shown dates match real changes (git history / CMS) | L1 (L0 if deliberately fake) |
| E2 | Old content labelled as such; no stale "this year" or "currently" lines | L1 |
| E3 | Time-sensitive facts (limits, prices, policies) carry a check date | M |
| E4 | No mass date bumps or mass add/delete "to look fresh" | L1 site-wide |

## F. Page experience and ads (QRG 5.3; page-experience doc; interstitials doc)

| # | Check | Severity |
|---|---|---|
| F1 | CWV good (LCP < 2.5 s, INP < 200 ms, CLS < 0.1) on mobile | M |
| F2 | Interstitials/consent dialogs easy to close, not covering MC on load | L1 if blocking |
| F3 | Ads/SC don't push MC below the fold or interrupt use | L1 |
| F4 | MC visually distinct from nav, ads, related blocks | M |
| F5 | HTTPS, mobile layout | M |

## G. Site-level

| # | Check | Severity |
|---|---|---|
| G1 | Clear primary purpose/focus of the site | M |
| G2 | Share of indexed pages that are Low or Lowest (site-wide classifier risk) | site |
| G3 | Topics far from the site's focus added for traffic ("entering a niche without expertise") | L1 per page, site risk |
| G4 | Private/user content and tokens noindexed and out of sitemaps | L0 if exposed |
| G5 | Reputation: independent mentions, reviews, complaints | context |
