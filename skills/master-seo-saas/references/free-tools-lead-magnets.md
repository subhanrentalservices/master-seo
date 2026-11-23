# Free tools and lead magnets: evaluate, build, gate, maintain

Detail for SKILL.md Steps 7-8 and techniques T16-T25, T49-T53. Sources: marketing-skills (`free-tools`, `lead-magnets`; MIT, Corey Haines), Ahrefs/Backlinko videos, claude-seo, and Google's documentation (which wins). Written in our own words. Checked 2026-10-26.

## 1. What Google says that matters for tools

- Interactive features (calculators, online tools, search functionality) count as **main content**, and "functional page tools" are part of the talent/skill a page shows (Google docs: creating helpful content, updated 2026-10-05). A tool page does not need long text to be useful.
- **Misleading functionality** is spam: a site that claims to offer a function (a generator, PDF merge, countdown timer) but does not deliver it, or leads users to ads instead (Google docs: spam policies, updated 2026-08-28). A broken or fake tool is a policy problem, not just a UX problem.
- **Scaled content abuse** covers "many pages generated ... no matter how it's created", including automated translation and stitched content (spam policies). Hundreds of near-identical tool pages fall here.
- **Gated content** is not cloaking only if Google can see the full gated content like any entitled user, following Flexible Sampling (spam policies, cloaking section). Content Google cannot see cannot rank or be cited.
- **Intrusive interstitials** and pages where the main content is hard to tell apart from other content are page-experience negatives (Google docs: page experience, updated 2026-09-22).
- **Back button hijacking** (manipulating browser history so the back button does not return the user) is a spam policy since April 2026; never use it for "wait, before you go" captures.
- Core Web Vitals targets: LCP within 2.5 s, INP under 200 ms, CLS under 0.1 (Google docs: Core Web Vitals). INP matters most for tools: every input and calculate click is an interaction. INP replaced FID in March 2024.
- For topics that affect money, health or safety (YMYL), content "must be highly accurate"; that includes a finance or health calculator's formula and assumptions.

## 2. Evaluate before building (scorecard)

Score 1-5 each (marketing-skills): search demand; audience matches buyers; uniqueness against existing tools; natural path to the product; build feasibility; maintenance burden (5 = low); link potential; shareability. Total 25+ strong, 15-24 promising, under 15 reconsider.

Also check:
- Demand: tool-modifier keywords (calculator, checker, generator, converter, maker, template, planner, finder, tracker, estimator; for fun tools picker, wheel, roller, chooser with "random") from autocomplete, Keyword Planner, Search Console queries, or a paid tool (T16).
- SERP page type: if the top results are working tools, a tool is needed; an article will not compete (claude-seo SXO: landing page vs tool SERP = high-severity mismatch).
- Economics: expected leads x lead value must exceed build cost plus a year of maintenance. Vanity usage with no path to the product fails this (a coin-flip site with 250-350k visits/month earning $500-600, uMVuAejdIWs).
- Data: can it run on user input alone or on verified, dated data? If it needs prices, rates or eligibility rules nobody has verified, stop (A10).

## 3. Build (MVP first)

- One job, reliable, clear inputs, obvious output, works on mobile, result leads somewhere. Skip accounts, saved results and edge cases at first (marketing-skills).
- Test case: copy a leading tool's inputs and expected output, build (AI coding assistant, developer, or outsourced), test against the known answer, iterate (T17).
- Accessible and agent-usable: real `<button>` and `<a href>`, labelled inputs, no transparent overlays over controls, visible focus, targets at least 24x24 px (claude-seo agent-friendly checklist; Google's AI guide points to web.dev's agent-friendly site guidance).
- Crawlable landing copy: title, H1, description, how-to and FAQ text in the server HTML; the tool's result can render client-side. Check raw vs rendered HTML with URL Inspection (live test) or a headless render.
- State inputs, formula or method, data sources with dates, and limits under the tool ("Estimates only; subject to assessment" where true).
- No JavaScript console errors; good INP on a mid-range phone (PageSpeed Insights mobile, Lighthouse several runs, take the median).
- Security for tools that take input or call APIs: keys server-side only, input validation, rate limits, minimal personal data, no third-party processing of uploaded customer files unless the owner approved it.

## 4. Tool page pattern

Breadcrumbs; keyword H1; short original description; CTA that opens the tool with no sign-up; "how to do X" steps when the SERP is mixed; FAQ from People Also Ask, Search Console queries and real product questions (no FAQ rich result since 7 May 2026); related tools and related posts; next step after the result (sign-up, trial, enquiry form, email with a related resource). Copy differs per page; layout and CTA stay consistent (T20, VEED pattern).

## 5. Gating options

| Option | What the user gets free | Search impact | Use when |
|---|---|---|---|
| Ungated | everything | fully indexable and citable | default for SEO tools |
| Ungated + optional capture | result shown; "email me the full report / save results" | fully indexable | most cases |
| Partially gated | headline result shown; detailed report for email | indexable landing; gated part invisible to Google unless Flexible Sampling | detailed reports with real extra value |
| Fully gated | nothing until email | landing copy only; result never ranks | sales tools, not SEO assets |

Ask for the minimum (often email only); each extra field is claimed to cost ~5-10% of conversions (marketing-skills, unsourced benchmark). Show a preview of what they will get. Keep the main answer ungated (A3).

## 6. Maintenance

Owner of each tool, review date, data `as_of` dates on the page, a quarterly test against the known answer, error monitoring, and a retire/redirect plan. Tools with stale data become misleading. Log every tool change (`log <id> <date> content|technical "..." <url>`).

## 7. Promote

Read who links to similar tools and why; find more of the same with phrase footprints; pitch with a no-sell message; pitch "best X tools" lists with your unique feature; email authors of lists recommending discontinued tools (T22, T34). Outreach is an owner decision. Track monthly new referring domains against tool traffic.

## 8. Lead magnets by buyer stage

| Stage | Formats | Effort (marketing-skills estimate) |
|---|---|---|
| Awareness (problem) | checklist, short guide, cheat sheet | checklist 1-2 h; guide 1-2 days |
| Consideration (options) | comparison template, assessment or quiz, buyer's checklist | templates 2-8 h; quiz 1-2 weeks |
| Decision (choose / start) | implementation guide, calculator, trial, demo, onboarding plan | varies |

- Relevance beats size: the magnet continues the article's job (T24: "30 follow-up email templates" on a follow-up article).
- Placement: right under the article heading or inline at the point of need; banners that use a reasonable amount of space. No full-screen popups when a mobile searcher lands (Google: intrusive interstitials).
- Landing page: benefit headline, preview image of the real asset, 3-5 bullets of what's inside, real proof only, minimal form, short FAQ.
- Delivery: thank-you page with the download and one next step (relevant article, tool, trial or demo), plus a delivery email.
- New vs returning visitors: first visit offers something useful for an email; returning visitors can see a trial or demo CTA (T25).
- Claimed benchmarks (marketing-skills, unsourced; orientation only, never forecasts): landing conversion ~20-40% for warm traffic, 5-15% cold.

## 9. Local and service businesses

One or two genuinely useful tools (a checker, estimator or eligibility screener) built only on verified rules, ending in the existing enquiry form or phone number, with "subject to assessment" wording where outcomes are not guaranteed. No invented prices, no promised outcomes, minimal personal data.
