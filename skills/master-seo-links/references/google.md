# What Google's documentation says about links (the referee)

Short paraphrases from Google's own pages, fetched 2026-10-26. Each line gives the doc URL and the "last updated" date shown on the page (support pages and blog posts show none; the post date is given). Where this file and a video or a third-party skill disagree, this file wins. Google video notes (Search Relations team) are listed separately at the end and rank below the written docs.

## 1. Links as a signal and for discovery

| Google says | Source (last updated) |
|---|---|
| Google uses links as a signal of relevance and to find new pages to crawl. | links-crawlable, https://developers.google.com/search/docs/crawling-indexing/links-crawlable (2025-12-10) |
| Most new pages Google finds every day are found through links; links also add value by connecting readers to a resource that corroborates what you say. | SEO Starter Guide, https://developers.google.com/search/docs/fundamentals/seo-starter-guide (2025-12-10) |
| Other sites linking to you happens naturally over time; you can encourage discovery by promoting the site (social, community engagement, word of mouth, offline material, newsletters with permission). Over-promotion can tire people and some practices can be seen as manipulation. | SEO Starter Guide, "Promote your website" (2025-12-10) |
| Google has "link analysis systems" that use how pages link to each other to work out what pages are about and which are most helpful. PageRank is one of them; it has evolved a lot and is still part of the core ranking systems. | Ranking systems guide, https://developers.google.com/search/docs/appearance/ranking-systems-guide (2025-12-10) |
| Ranking systems work at page level; site-wide signals and classifiers also contribute. Good site-wide signals don't guarantee every page ranks, and poor ones don't sink every page. | Ranking systems guide (2025-12-10) |
| Penguin (link spam system, 2012) was folded into the core ranking systems in 2016 and is listed as retired. | Ranking systems guide, "Retired systems" (2025-12-10) |
| 301 and other permanent redirects don't cause a loss in PageRank. | Site moves, https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes (2026-08-20) |
| No third-party tool has access to Google's internal ranking or AI systems; use tools if they help, but check their advice against official guidance. (So DR, DA, UR, "toxicity" and health scores are third-party estimates.) | AI optimization guide, https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (2026-07-10); changelog entry 2026-06-05 "Guidance on third-party SEO tools" |

## 2. Crawlable links and anchor text

| Google says | Source |
|---|---|
| Google can generally crawl a link only if it is an `<a>` element with an `href` that resolves to a real URL. `<a routerLink>`, `<span href>`, `<a onclick>` without href and `javascript:` URLs are not recommended. | links-crawlable (2025-12-10) |
| Links inserted with JavaScript are fine if they use that same `<a href>` markup; check the rendered HTML with URL Inspection. | links-crawlable; JavaScript SEO basics, https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics (2026-03-04) |
| Don't use URL fragments (`#/page`) to change content; Google generally doesn't support them. Use the History API. Prefer root-relative over parent-relative links (broken relative links create infinite URL spaces). | URL structure, https://developers.google.com/search/docs/crawling-indexing/url-structure (2026-10-21) |
| Anchor text should be descriptive, reasonably concise and relevant to both pages. "Click here", "read more", "website", "article" are too generic; a weirdly long anchor is also bad. Read the anchor on its own: if you can't tell what the target is about, rewrite it. | links-crawlable (2025-12-10) |
| Don't cram keywords into anchors: keyword stuffing violates the spam policies. If it feels forced, it's too much. | links-crawlable (2025-12-10) |
| Words around the link matter; don't chain several links next to each other. | links-crawlable (2025-12-10) |
| Empty anchors: Google may fall back to the `title` attribute. For image links, the image `alt` text is used as the anchor text. | links-crawlable (2025-12-10) |
| For large sites with separate mobile HTML, make sure the mobile version has all the links the desktop version has, or discovery slows down. | Changelog entry on crawl budget, https://developers.google.com/search/updates (2026-10-23) |

## 3. Internal links

| Google says | Source |
|---|---|
| Every page you care about should have a link from at least one other page on your site. Link related resources in context. | links-crawlable (2025-12-10) |
| There is no magic ideal number of links per page; if you think it's too many, it probably is. | links-crawlable (2025-12-10) |
| Link to the canonical URL, not a duplicate; consistent internal linking helps Google understand your preference. | Consolidate duplicate URLs, https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls (2026-07-10) |
| Pages Google can't find must be linked from a known page or listed in a sitemap; starting from the homepage, Google should reach all pages through proper site navigation. | Page indexing report, https://support.google.com/webmasters/answer/7440203 (not shown) |
| Use `robots.txt` disallow, not `nofollow`, if you need to stop Google fetching a link to a page on your own site; to keep a page out of the index, allow crawling and use `noindex`. | Qualify outbound links, https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links (2025-12-10) |
| BreadcrumbList markup is still a supported rich result; a breadcrumb trail shows the page's place in the hierarchy. | Breadcrumb, https://developers.google.com/search/docs/appearance/structured-data/breadcrumb (2026-09-08); search gallery (2026-10-16) |

## 4. Outbound links and `rel` values

| Google says | Source |
|---|---|
| Regular links need no `rel`. Link out when it makes sense (citing sources can build trust). | links-crawlable; Qualify outbound links (2025-12-10) |
| `rel="sponsored"`: ads and paid placements. `nofollow` is still acceptable for these, but `sponsored` is preferred. | Qualify outbound links (2025-12-10) |
| `rel="ugc"`: comments and forum posts; you may drop it for contributors with a long record of quality. CMSs should add `nofollow`/`ugc` to user links automatically. | Qualify outbound links; SEO Starter Guide |
| `rel="nofollow"`: when the other values don't apply and you don't want to be associated with, or crawl, the target. Use it only when you don't trust the source, not on every external link. | Qualify outbound links; links-crawlable |
| Links with these attributes "will generally not be followed"; the target can still be found other ways (sitemaps, other links). Values can be combined (`ugc nofollow`). | Qualify outbound links (2025-12-10) |
| If you were paid in any way for a link, qualify it (`sponsored` or `nofollow`). Affiliate links "treated appropriately" are fine. | links-crawlable; Spam policies, site reputation section |

Note: the 2019 "nofollow is a hint" announcement is a Google blog post, not in the current docs copy. The current docs only say qualified links are "generally not followed". Treat them as giving little or no ranking credit, with real value for referral visits, discovery and brand mentions.

## 5. Link spam (spam policies, https://developers.google.com/search/docs/essentials/spam-policies, updated 2026-08-28)

Link spam = creating links to or from a site mainly to manipulate rankings. Google's examples:
- Buying or selling links for ranking: money for links or for posts with links; goods or services for links; sending a product in exchange for a write-up that includes a link.
- Excessive link exchanges, or partner pages that exist only to cross-link.
- Automated programs or services that create links.
- Requiring a link in terms of service, a contract or similar without letting the other site qualify the link.
- Text ads or text links that don't block ranking credit.
- Advertorials/native ads where payment buys articles with links that pass ranking credit, or links with optimised anchor text in articles, guest posts or press releases distributed on other sites.
- Low-quality directory or bookmark-site links.
- Keyword-rich, hidden or low-quality links in widgets distributed across sites.
- Widely distributed links in the footers or templates of various sites.
- Forum comments with optimised links in the post or signature.
- Creating low-value content mainly to manipulate linking and ranking signals.
Buying and selling links for advertising and sponsorship is normal and allowed when the links are qualified with `nofollow` or `sponsored`.

Related policies:
- **Hidden text and link abuse**: links hidden with CSS, off-screen, zero font/opacity, or a link on one small character.
- **Hacked content**: content injection includes hidden links added by attackers.
- **Expired domain abuse** (March 2024): buying an expired domain and repurposing it mainly to rank low-value content. Using an old domain for a new, original, people-first site is fine (blog 2024-03-05, https://developers.google.com/search/blog/2024/03/core-update-spam-policies).
- **Site reputation policy** (launched March 2024 as "site reputation abuse"; clarified 2024-11-19 that first-party involvement doesn't change the third-party nature of content; renamed and EEA enforcement changed from 2026-08-30): third-party content placed on a host mainly to exploit the host's ranking signals. Not violations: wire and press-release services, syndicated news, UGC sites, editorial columns and opinion pieces, advertorials whose purpose is to reach readers, properly qualified affiliate links. Outside the EEA the affected pages may get a manual action; inside the EEA they may be ranked separately from the main domain instead. (https://developers.google.com/search/blog/2024/11/site-reputation-abuse; https://developers.google.com/search/blog/2026/08/update-site-reputation-policy)
- **Machine-generated traffic**: automated queries to Google, including scraping results for rank checking, without permission, violate the spam policies and Terms of Service.
- **Spam policies apply to Google's generative AI responses too** (changelog, May 2026).
- **Spam reports may lead to manual actions** (changelog, 2026-04-14 and 2026-04-23).

## 6. Spam updates, link spam updates and recovery

| Google says | Source |
|---|---|
| After a spam update, review the spam policies; changes may help over a period of months once systems learn the site complies. | Spam updates, https://developers.google.com/search/docs/appearance/spam-updates (2025-12-10) |
| After a link spam update, changes may not bring improvement: when systems remove the effect of spammy links, any benefit they gave is lost and cannot be regained. | Spam updates (2025-12-10) |
| Check Search Console's Manual Actions and Security Issues reports when traffic drops; spam violations can rank lower or vanish. | Debugging traffic drops, https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops (2025-12-10) |
| Confirmed spam updates 2023-2026 (US/Pacific): Oct 2023 (4-19 Oct), Mar 2024 (5-20 Mar), Jun 2024 (20-27 Jun), Dec 2024 (19-26 Dec), Aug 2025 (26 Aug-22 Sep), Mar 2026 (24-25 Mar), Jun 2026 (24-26 Jun), Aug 2026 (18-21 Aug), Sep 2026 (24 Sep-8 Oct). Core updates: Mar 2025, Jun 2025, Dec 2025, Mar 2026, May 2026 (plus earlier). | Search Status Dashboard, https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history (latest incident ended 2026-10-08) |

## 7. Redirects and reclaiming links

| Google says | Source |
|---|---|
| Use server-side permanent redirects (301/308) when a move is permanent; temporary (302/307) keep the old URL in results. | Redirects, https://developers.google.com/search/docs/crawling-indexing/301-redirects (2026-04-14) |
| Don't redirect many old URLs to one irrelevant page such as the homepage: it can be treated as a soft 404. Redirecting several old pages to one page that consolidates their content is fine. | Site moves (2026-08-20) |
| Avoid redirect chains: Googlebot follows up to 10 hops, but redirect straight to the final URL; if not possible keep chains short (ideally no more than 3, fewer than 5). | Site moves (2026-08-20) |
| Keep redirects as long as possible, generally at least 1 year, so signals (including links from other sites) transfer. | Site moves (2026-08-20) |
| On a domain move, re-upload any disavow file in the new property and submit Change of Address for every verified variant (www, non-www, subdomains). Check a bought domain for old manual actions and URL removals. | Site moves (2026-08-20); changelog 2026-06-17 |
| Return a real 404/410 for removed pages; a friendly "not found" page with 200 is a soft 404. | HTTP status codes, https://developers.google.com/search/docs/crawling-indexing/http-network-errors (2026-02-04); Page indexing report |

## 8. Mentions, PR and AI features

| Google says | Source |
|---|---|
| AI features can show what is said about products and services across the web (blogs, videos, forums), but seeking inauthentic mentions "isn't as helpful as it might seem"; core systems reward quality and spam systems block manipulation. Ignore "AEO/GEO hacks" such as chunking, llms.txt files or inauthentic mentions. | AI optimization guide (2026-07-10) |
| AI Overviews and AI Mode retrieve pages via the core ranking systems (grounding), so normal SEO, including earning genuine links and mentions, still applies. | AI optimization guide (2026-07-10) |
| Original content systems try to show the original source ahead of pages that merely cite it; use canonical markup when your content is duplicated elsewhere. | Ranking systems guide (2025-12-10) |
| Exact-match domains get no outsized credit. | Ranking systems guide (2025-12-10) |

## 9. Google Search Central videos (Search Relations team; below the written docs)

- Internal linking (Martin Splitt, 2024, vc3uGc6TSH0): links show users the next logical step and let Googlebot find pages and understand relationships; use `<a href>`, descriptive anchors, "not too little, not too many"; don't link everything from everywhere; same principles for outbound links.
- Quality and crawling (Gary Illyes, 2023, 6JdbDdjnbkg): earn mentions and links from normal sites, not profile pages or "weird places"; they help Google judge a page's importance for crawling and indexing. Established sites with many natural links are less hurt by old weaker content.
- Re-indexing (2024, 2uIMWzZMrjA): link important new pages from other important pages; redirect changed URLs; return 404/410 for removed pages.
- Duplicate content (2026, batch 03): when Google picks a different canonical, change internal links that point at the non-preferred URL; 301 non-canonical URLs that other sites link to.
- Page speed (batch 03): update internal links to point straight at final URLs instead of through redirects.
- SEOs and developers (2022, -Ysi6Y1BkqM): one sitewide footer link that 302-redirects becomes hundreds of thousands of redirecting links; count it to get it fixed; prefer 301 for permanent moves.
- SEO documentation (Martin Splitt with Mike King, 2022, Lp2wAqWeOgw): automate internal linking only with guardrails (keyword-to-URL map plus a cap on links per page).

### Second pass: video notes batches 8-32 (added 2026-10-27)

- Discovery: one link is enough for Google to discover a site; a link says a URL exists and gives context, a sitemap only says it exists; unpaid links help keep content indexed (Gary Illyes, 2023, 2024).
- Weight: links are one signal among many and you can rank without them (Martin Splitt, 2019; Gary Illyes, 2022); link weight will probably fall over time but links stay important for discovery, and link-scheme penalties are algorithmic (John Mueller, 2022). PageRank is still used in an evolved form (Gary Illyes, 2020, 2021), including through internal links as a canonical-selection signal (Gary Illyes, 2020).
- Third-party authority scores and ".edu/.gov link juice" play no part (Gary Illyes, John Mueller, 2023; Duy, 2021; John Mueller, 2023).
- Qualifying: `sponsored` for paid and affiliate links, `ugc` for user content, `nofollow` acceptable for both; existing `nofollow` needn't be changed (Gary Illyes, 2020; Google, 2019). Affiliate links never hidden with JS redirects or cloaking (John Mueller, 2021). Reciprocal deals get `nofollow` (John Mueller, 2019). Google's docs team qualifies case-study links (Lizzi Sassman, 2022). Where these videos call qualified links a "hint" or say they "pass nothing", or call `sponsored`/`ugc` optional, the docs above win (`claims.md`).
- Social platforms: Google treats their links as nofollow internally, even when followed in the HTML (Gary Illyes, 2021).
- Links report: shows nofollow links and links you disavowed (John Mueller, 2019).
- Redirects: no redirect type loses PageRank (Google, 2023; John Mueller, 2022); keep domain-move 301s at least a year (2024); after a move use redirects or followed links, not a nofollowed "we moved" link (Gary Illyes, 2020); after URL changes update internal links and ask important linkers to update (John Mueller, 2020).
- Internal: no tracking parameters on internal links (Gary Illyes, 2024); footers are recognised as low-value boilerplate (Gary Illyes, 2020); avoid giant mega-menus (John Mueller, Martin Splitt, 2025; John Mueller, 2026); link new content from the home page and frequently crawled pages and give paginated items other paths (Gary Illyes, 2024); raw-HTML links are found before rendered ones (2019, 2021); language switchers as `<a href>` (Lizzi Sassman, 2022); link new pages instead of relying on Request Indexing (John Mueller, 2020, 2021).
- Manual actions: link-based ones on a used domain are hard to clear (Gary Illyes, 2023); after one is lifted there's no lasting penalty but the links' advantage is gone (2017); anyone can report a PBN (2024).
- UGC: restrict new users' links and use CAPTCHA or anti-spam plugins (Aurora, 2021; Duy, 2021).
- PDFs: links inside PDFs work; put a link back to your site near the top (Martin Splitt, John Mueller, 2026).
- Video: referring links from other pages help Google understand a video (Danielle, 2021).
- Agencies: "#1 on Google" promises and "X links a month" packages are warning signs (Google, 2020; Erika Varangouli et al., 2024).
