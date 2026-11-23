# Analytics hygiene and attribution (for SEO reporting)

Only what SEO reporting needs. Deeper implementation goes to `marketing-skills:analytics`; model choice, reconciliation and incrementality to `marketing-skills:attribution`. Sources: marketing-skills (analytics, attribution; MIT, Corey Haines), claude-seo (ga4-data-api.md, dma-consent-mode-v2.md; MIT, agricidaniel), Google docs where noted. GA4 Help was not in the fetched Google set: verify each setting in the property before stating it as fact.

## 1. GA4 hygiene checklist (M73)

| Setting | Do | Why |
|---|---|---|
| Data retention | Admin > Data collection > Data retention: 14 months (standard properties) | Default is short (marketing-skills: 2 months); YoY Explorations fail otherwise |
| Internal traffic | Define office/developer IPs, then activate the filter (it starts in Testing) | Staff visits inflate engagement and key events |
| Test hosts | Exclude staging/preview hostnames (filter or separate stream) | Test submissions look like leads |
| Unwanted referrals | List payment gateways, OAuth and booking-tool domains | Otherwise they steal the session source |
| Cross-domain | Configure when a form, booking or checkout step is on another domain | Keeps the organic source through the conversion |
| Enhanced measurement | Keep scroll, outbound clicks, file downloads, site search (set the query parameter); disable what nobody uses | Clean event list |
| Key events | Mark real outcomes only: form submitted, phone/email click, booking, sign-up/trial, purchase | "Conversions" are now key events (2024) |
| Counting | Lead key events once per session; purchases every event | Avoids double-counted leads |
| Consent | Consent mode configured; Google Signals only with consent | Legal and data quality |
| PII | No emails, names, phone numbers in event parameters or URLs | Policy and privacy |
| Annotations | Note launches, tracking changes and migrations where the property supports it; always also in the change log | Context for anomalies |

GA4 stores no IP addresses: there is no IP-anonymisation step. GA4's bounce rate = 1 - engagement rate; prefer engagement rate.

## 2. Tracking plan (M74)

| Event | Description | Parameters | Trigger | Key event? | Owner |
|---|---|---|---|---|---|
| form_started | first field focused | form_name, form_location | focus | no | |
| form_error | validation error shown | form_name, field | error render | no | |
| form_submitted | server accepted the form | form_name, form_location | success response | yes (once per session) | |
| click_to_call | tel: link clicked | link_location | click | yes | |
| click_email | mailto: link clicked | link_location | click | optional | |

Rules: object_action, lowercase, underscores, specific; context in parameters; start from the decision the number informs; document each decision; no PII.

## 3. Validation after every deploy that touches templates or scripts (M76)

- [ ] Each key event fires once on the real trigger (DebugView with `?debug_mode=true`; Realtime within ~30 minutes)
- [ ] Parameters populate; custom dimensions appear after 24-48 h
- [ ] No duplicates (two tags/containers, double triggers)
- [ ] Mobile and two major browsers checked
- [ ] Consent banner: tags wait for consent where required; nothing fires before it
- [ ] No PII in URLs or parameters
- [ ] A broken lead event is escalated the same day

## 4. Consent and undercounting (M80)

- When tags load only after consent, GA4 sees consenting visitors only; EU/EEA data under Consent Mode v2 (since 7 Mar 2024) is lower and not comparable across that date (claude-seo).
- Volume: use Search Console clicks (and any cookieless first-party page-view count the site keeps). Rates, paths and key-event ratios: GA4. Never compare GA4 sessions with Search Console clicks as if they were the same unit: a click is a logged search-result click, a session is a consented clickstream visit (Google video).

## 5. Attribution readout (M77)

1. Question being answered (e.g. "did organic produce more leads this quarter?").
2. Source of truth for the count (lead inbox, CRM, booking or order system).
3. Per-source table, not summed: GA4 (last click / data-driven), Search Console clicks, self-reported source, platform claims.
4. Model note: GA4 offers data-driven and last-click; data-driven needs volume (marketing-skills cites ~200 conversions and 2,000 ad interactions in 30 days), else it acts like last-click. For long cycles show first-touch next to last-touch.
5. Blind spots named: Direct (stripped referrers, apps, AI assistants, dark social), branded search hiding upstream causes, AI Overview clicks inside google / organic.
6. Confidence (high/medium/low) and the gap ("platforms claim N, we can verify M").
7. Recommendation and what would change it.

Paradigm by size: small budget, short cycle = clean UTMs + last non-direct + survey; incrementality (geo or on/off holdout) when stakes justify; media mix modelling only with material spend and 2-3 years of weekly data.

## 6. UTM register (M75)

| Link | utm_source | utm_medium | utm_campaign | utm_content | Date added |
|---|---|---|---|---|---|
| Business Profile website button | google | organic-gbp | gbp | gbp_website_button | |
| Newsletter link | newsletter | email | <issue> | <placement> | |

Lowercase; one separator style; never tag internal links.

## 7. Self-reported source (M78)

Ask at the conversion moment; pick-list (templates.md) + free text; "What did you ask it?" when an AI assistant is picked; store on the lead record; recall shares show awareness, not credit.

## 8. Conversions completed on another domain (M79)

Only for hosted booking/checkout: pass the anonymous analytics client ID through the vendor's metadata at click time; fire the key event from the vendor webhook; never pass anything containing "@"; exclude payment/OAuth referrers.

## 9. Search Console vs GA4: when the numbers disagree (M105)

Source: Google video (Daniel Waisberg, Cherry Prommawin, 2025). Search Console is the source of truth for Google organic search; GA4 for on-site behaviour and key events. Link the two (GA4 Admin > Product links > Search Console) to see Search Console queries and landing pages inside GA4. Ignore small gaps. For a large gap, check in this order:

| Cause | What to check |
|---|---|
| Consent | Visitors who decline analytics never reach GA4 (M80) |
| Missing tag | Landing pages without the GA4 tag (templates, landing-page builders, error pages) |
| Time zone | GA4's is settable; Search Console's is fixed (Pacific Time) |
| Attribution | GA4 credits sessions by its model; Search Console counts every click |
| Canonical | Search Console reports only the Google-selected canonical URL; GA4 the URL visited |
| Search type | Search Console splits Web, Image, Video, News and Discover; GA4 lumps them in google / organic |
| Non-HTML files | PDFs and other files earn Search Console clicks but run no GA4 tag |
| Bots | GA4 filters known bots automatically; Search Console doesn't necessarily |
| Redirects | A redirect that drops the session or a cross-domain step breaks the source (section 1) |

Per top landing page: many Search Console clicks but almost no google / organic sessions = missing tag, consent loss or a redirect/canonical mismatch. Report that trends move together, never that totals match.

## 10. Real-user Web Vitals events (M111)

Event per metric (LCP, INP, CLS) with parameters: `metric_value`, `metric_rating` (good / needs-improvement / poor), `debug_target` (CSS selector of the LCP element, largest shifting element or interaction target), `page_template`, `site_version`. Verify in Realtime after each deploy. For analysis link GA4 to BigQuery and query p75 per metric, per template and per debug target, mobile first. No personal data in any parameter.
