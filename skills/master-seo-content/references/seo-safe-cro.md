# SEO-safe CRO for content and service pages

Working detail for SKILL.md step 9 (techniques G1-G5, P1-P5). This file holds only the SEO constraints and the minimum conversion checks a content page needs. The full conversion audit, form audit and test design go to `marketing-skills:cro` (with its form reference) and `marketing-skills:ab-testing`. Sources: Google page experience (2026-09-22), spam policies (2026-08-28), review snippet guideline (2026-07-24); marketing-skills cro, copywriting, lead-magnets, popups; Brian Dean/Ahrefs G1-G5.

## 1. SEO constraints (hard rules for every CRO change)
1. **Content stays crawlable.** Main text in the server HTML; not moved into images, canvas, iframes or click-to-load widgets; links stay `<a href>`. Accordions and tabs are fine for users (not hidden-text spam), but keep the key answer visible for "Read more" deep links.
2. **Relevance stays.** Title, main heading and opening still contain the target query's main words and answer it; a CTA block doesn't push the answer below the first viewport on mobile.
3. **Main content is distinguishable** from promos and ads (a Google page-experience question); no ad or promo stacking.
4. **No intrusive interstitials** on mobile (entry pop-ups covering content, exit-intent overlays). Use inline offers and a non-blocking sticky bar.
5. **No back-button hijacking** or history tricks that stop users returning to the results (spam policy, April 2026). No misleading tools.
6. **No invented proof, offers or urgency.** Counts, ratings, reviews, guarantees, response times and deadlines only if true and current; incentivised reviews disclosed (review snippet guideline, 24 Jul 2026).
7. **Speed and stability.** New widgets must not hurt LCP, INP or CLS (reserve space; load chat widgets late). Check with PageSpeed Insights before and after.
8. **One change at a time, logged.** Record date, URL, what changed and the baseline (conversion rate, clicks) with `seo-auditor.mjs log <id> <date> content "<change>" <url>` or the site's change log; review after 2-4 weeks.
9. **Tests don't cloak.** A/B variants show the same core content to users and Googlebot; use `rel=canonical` to the original on variant URLs, 302 (not 301) for redirect tests, and end tests promptly. This follows Google's website-testing guidance, which is not in the 2026-10-26 fetched doc set: re-check it before running a URL-based test.

## 2. Minimum conversion check for a content or service page
| Check | Pass when |
|---|---|
| 5-second clarity | What it is, who it's for and where, visible in the first viewport |
| Headline-query match | The headline answers the query that brings most visits (GSC Queries) |
| Primary CTA | One clear action above the fold on mobile; repeated at natural decision points |
| CTA copy | Verb + what they get ("Book an inspection", "Call our team"); written from the reader's side, not the seller's; says what happens next |
| Key content placement | Nothing important only in a carousel (rarely clicked through); accordions for long FAQs only; must-see facts visible (Google video: Rio Ichikawa, 2024) |
| Accessibility basics | Contrast readable, focus visible, Tab order follows reading order, skip link, labelled fields and toggles (techniques T16; good practice, not a ranking factor) |
| Trust next to action | Real reviews, photos, guarantee terms or credentials placed beside CTAs and after claims |
| Objections | Price, process, time, eligibility questions answered (honestly, "depends on" where it does) |
| Friction | Short form, phone alternative, working tap-to-call, fast load, no layout jumps |
| Blog posts | Contextual CTA at natural stopping points and at the end, matched to the topic; content upgrade specific to the post |
| After conversion | Thank-you state confirms next step and expected response (only if verified); one next step |

Output format when reporting: quick wins / high-impact changes / test ideas / 2-3 alternative headlines and CTAs. Then hand the full audit to `marketing-skills:cro`.

## 3. Forms (summary; detail in marketing-skills cro form reference)
- Ask only what's needed to help now; collect the rest later. marketing-skills claims ~3 fields as baseline, 4-6 fields cost ~10-25% of completions, 7+ cost 25-50% or more (their figures, not Google's).
- Labels above fields; single column; `type="email"`, `type="tel"`, autofill on; tap targets about 44 px+.
- Validate on leaving a field; specific error next to the field; never clear entered data; focus the first error on submit.
- Phone optional or explain why it's needed; privacy line, response expectation and phone alternative near the form.
- Long forms: multi-step with progress, easy questions first, back navigation, progress saved.
- Uploads (photos, documents): say what's needed, accepted formats and size limits; say how files are kept private.
- Measure: form start rate, completion rate, drop-off and errors by field, time to complete, device split.

## 4. Popups (only if the owner insists)
Non-blocking (small banner or slide-in that doesn't cover the main content on mobile), shown after engagement, easy to dismiss, never on entry from search on mobile, never blocking the back button. Hand design to `marketing-skills:popups` with these limits.
