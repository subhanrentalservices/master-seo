# Marketing terms: what they mean, where they're measured, when they apply

Source of the list: Instagram reel by Ghulam Ali (@ghulam_ali_seo), 17 Oct 2026, "How not to fail in digital marketing" (first 12 s; the rest asks viewers to comment for a cheat sheet). The reel gives only the names; the definitions below come from Google's own help pages where Google defines the term (read 2026-11-04) and are labelled otherwise.

| Term | What it is | Where to measure | Applies to |
|---|---|---|---|
| CTR (click-through rate) | Clicks ÷ impressions. | Search Console (organic, per query and page); Google Ads (paid). | Every site. Organic CTR depends heavily on position and on brand searches the Business Profile answers; compare like with like (same position band, same query type). |
| CPC (cost per click) | Ad cost ÷ clicks. | Google Ads; GA4 only when Ads is linked. | Only with paid ads. |
| CAC (customer acquisition cost) | Marketing and sales spend ÷ new customers in the same period. Not a Google metric: needs the owner's spend and customer counts. | Owner's books + GA4 key events (leads) + the job list or CRM. | Every business that spends on marketing; for SEO, use cost per lead (spend ÷ key events) until customers can be matched. |
| Attribution | How credit for a key event is shared between channels. GA4 offers data-driven (default), paid and organic last click, and Google paid channels last click; first click, linear, time decay and position-based were removed in November 2023 (GA4 Help, "Get started with attribution"). | GA4 Advertising → Attribution; the SEO Auditor's key events per channel. | Every site with key events. Read Direct and AI-assistant visits as partly hidden (no referrer). |
| MMM (marketing mix modelling) | A statistical model of how each channel's spend drives sales over time. Google's open-source MMM is Meridian (developers.google.com/meridian). | Meridian or a vendor; needs a long history of weekly spend and sales by channel. | Large multi-channel advertisers. Not useful for a small local business. |
| Brand Lift | Google Ads survey study: people who saw a video ad vs a control group, measuring recall, awareness and consideration (Google Ads Help, "Set up Brand Lift"). | Google Ads video (YouTube) campaigns that meet the spend threshold. | Only with YouTube ad campaigns. |
| SOV (share of voice) | Your share of visibility in a market: organic (share of impressions or positions for a keyword set) or in AI answers (share of answers that cite your domain). | SEO Auditor AI visibility ("Share of voice"), rank tracking. | Every site. Report it against the 3-5 real competitors on a fixed query set. |
| VTC (view-through conversion) | A conversion after someone saw an ad but didn't click it, within the view-through window (Google Ads, Display and Video campaigns). | Google Ads. | Only with display or video ads. Not comparable with click conversions. |
| Incrementality | The extra results a channel causes, measured against a holdout that didn't get it (Google Ads Conversion Lift, geo experiments, Meridian GeoX). | Google Ads experiments; for SEO, changed pages vs a control group of unchanged pages (SEO Auditor change log: impact vs the rest of the site). | Paid: needs spend and volume. SEO: the change log is the practical version. |
| Bounce rate | GA4: "the percentage of sessions that were not engaged"; an engaged session lasts longer than 10 seconds, has a key event, or has 2 or more page views (GA4 Help, "Engagement rate and bounce rate"). Bounce rate = 100% − engagement rate. | GA4; SEO Auditor Analytics → All channels. | Every site. Compare channels and page types; a contact or click-to-call page can "bounce" after a successful call. |

## Using them on a site
1. Read all channels first (SEO Auditor Analytics → All channels): sessions, engagement and bounce rate, key events per channel.
2. If google / cpc sessions arrive with a placeholder campaign ("(not set)", "(organic)"), Google Ads isn't linked to GA4 (or auto-tagging is off). Owner action: GA4 Admin → Product links → Google Ads links, and import the GA4 key events as Ads conversions. Until then CPC, cost per lead and CAC are NOT MEASURED.
3. Organic CTR from Search Console per page and query; separate brand from non-brand queries before judging a snippet.
4. Share of voice from the AI visibility run, against the same competitors each month; only prompts that ran on both runs count.
5. CAC needs spend and customer counts from the owner. Never estimate them.
