#!/usr/bin/env node
// master-seo → SEO Auditor bridge (optional local audit app, not part of this package). Talks to a running SEO Auditor over
// its local HTTP API and prints compact, plain-text findings an AI agent can act on. Read-only, except: `audit` starts
// a crawl, `gsc` refreshes Search Console data (free API), `log` records a change in the change log. It never starts
// anything paid (DataForSEO keyword, backlink or AI-visibility runs stay a human decision in the app).
//
//   node seo-auditor.mjs projects                      list projects (id, name, URL, last audit)
//   node seo-auditor.mjs report <projectId>            fix-first summary: health, top issues, GSC quick wins, decay,
//                                                      query gaps, lost pages, weak internal links, trend drops
//   node seo-auditor.mjs audit <projectId> [--wait]    start an audit (and wait for it)
//   node seo-auditor.mjs gsc <projectId>               refresh Search Console data
//   node seo-auditor.mjs issues <projectId>            issues of the latest audit, grouped, with fixes
//   node seo-auditor.mjs decay|align|intent-gap|lost|trends|serp|links|changes <projectId>   one report in detail
//   node seo-auditor.mjs compare <projectId> <yourUrl> <theirUrl> "<search>"   your page vs the one ranking first
//                                                      (fetches both pages once; free)
//   node seo-auditor.mjs gaps <projectId> <domain>[,domain...]   topics in a competitor's sitemap you have no page for
//   node seo-auditor.mjs aio-gap <projectId> <yourUrl> "<search>" [citedUrl...] [--brief]   your page vs the Google AI Overview, every page it cites, the top results and "People also ask"
//                                                      (reads up to 3 sitemaps once; free; templated sections set aside)
//   node seo-auditor.mjs log <projectId> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]
//        kind: title|content|links|technical|schema|new-page|redirect|other
// Options: --json (raw JSON), env SEO_AUDITOR_URL (default http://localhost:4560).
const BASE = (process.env.SEO_AUDITOR_URL || "http://localhost:4560").replace(/\/$/, "");
const args = process.argv.slice(2), flags = new Set(args.filter((a) => a.startsWith("--"))), pos = args.filter((a) => !a.startsWith("--"));
const [cmd, ...rest] = pos;
const json = flags.has("--json");

async function api(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(BASE + path, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error(`SEO Auditor not reachable at ${BASE}. Start it (npm start in the seo-auditor folder, or the desktop app) and try again.`);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${path}: ${data.error || res.status}`);
  return data;
}
const short = (u, base) => (base && u ? u.replace(new URL(base).origin, "") || "/" : u);
const n = (x) => (x === null || x === undefined ? "–" : typeof x === "number" ? (Number.isInteger(x) ? x.toLocaleString("en") : x.toFixed(1)) : String(x));
const out = (...l) => console.log(...l);
const project = async (id) => { if (!id) throw new Error("Give a project id (run: projects)"); return api(`/api/projects/${id}`); };
const lastAudit = (p) => (p.history || []).find((a) => a.status === "done");
const safe = async (p) => { try { return await p; } catch (e) { return { __error: e.message }; } };

const R = {
  async projects() {
    const ps = await api("/api/projects");
    if (json) return out(JSON.stringify(ps, null, 1));
    for (const p of ps) out(`${p.id}\t${p.name}\t${p.start_url}\tlast audit: ${p.last ? `#${p.last.id} ${p.last.status} health ${p.last.health}` : "none"}`);
  },

  async audit(id) {
    const r = await api(`/api/projects/${id}/audits`, { method: "POST", body: {} });
    out(`Audit #${r.auditId} started.`);
    if (!flags.has("--wait")) return;
    for (;;) {
      await new Promise((ok) => setTimeout(ok, 5000));
      // A big crawl can keep the server too busy to answer one poll; retry instead of giving up.
      const p = await project(id).catch(() => null);
      if (!p) continue;
      const a = p.history.find((x) => x.id === r.auditId);
      if (a && !["running", "queued"].includes(a.status)) return out(`Audit #${a.id} ${a.status}: ${a.pages_crawled} pages, health ${a.health}, ${a.errors} errors, ${a.warnings} warnings, ${a.notices} notices.`);
    }
  },

  async gsc(id) {
    const r = await api(`/api/projects/${id}/gsc`, { method: "POST", body: {} });
    out(`Search Console refreshed: ${r.property}, ${r.pages} pages, ${r.queries} query rows, ${r.days} days.`);
  },

  async issues(id) {
    const p = await project(id), a = lastAudit(p);
    if (!a) return out("No finished audit yet: run `audit <id> --wait` first.");
    const pr = await api(`/api/audits/${a.id}/priorities`);
    if (json) return out(JSON.stringify(pr, null, 1));
    out(`Audit #${a.id} (${a.finished_at}): ${a.pages_crawled} pages, health ${a.health}.`);
    for (const x of pr) out(`- [${x.severity}] ${x.title}: ${x.pages} page(s)${x.impressions ? `, ${n(x.impressions)} impressions` : ""}. Fix: ${x.fix}`);
  },

  async decay(id) {
    const d = await api(`/api/projects/${id}/decay`), base = (await project(id)).start_url;
    if (json) return out(JSON.stringify(d, null, 1));
    out(`Content decay (${d.prevWindow || "no comparison window yet"}${d.yoyWindow ? `; year-ago ${d.yoyWindow}` : ""}):`);
    for (const r of d.decaying.slice(0, 20)) out(`- ${short(r.url, base)}: ${r.cause}, lost ${r.lost} clicks. ${r.advice}`);
    if (!d.decaying.length) out("- none");
    out(`Indexable pages Google shows for nothing: ${d.invisible.map((r) => short(r.url, base) + (r.isNew ? " (new)" : "")).join(", ") || "none"}`);
  },

  async align(id) {
    const d = await api(`/api/projects/${id}/query-alignment`), base = (await project(id)).start_url;
    if (json) return out(JSON.stringify(d, null, 1));
    out("Top search missing from the title/H1 (answer it on the page; never stuff keywords):");
    for (const g of d.titleGaps.slice(0, 20)) out(`- ${short(g.url, base)}: "${g.query}" (${g.impressions} impr, pos ${n(g.position)}) missing: ${g.missing.join(", ")} | title: ${g.title}`);
    out("Question searches no heading answers:");
    for (const q of d.questions.slice(0, 15)) out(`- ${short(q.url, base)}: "${q.query}" (${q.impressions} impr)`);
    if (!d.questions.length) out("- none");
    out(`Intent mix: ${d.intents.map((b) => `${b.intent} ${n(b.impressions)} impr / ${n(b.clicks)} clicks`).join("; ")}`);
    out(`Merge candidates: ${d.pairs.map((p) => `${short(p.other.url, base)} → ${short(p.keeper.url, base)} (${Math.round(p.share * 100)}% shared)`).join("; ") || "none"}`);
  },

  async "intent-gap"(id) {
    const d = await api(`/api/projects/${id}/intent-gap`), base = (await project(id)).start_url;
    if (json) return out(JSON.stringify(d, null, 1));
    if (!d.connected) return out("Search Console not connected.");
    out("Search intent gap (good impressions, low CTR). Order: search it, read the top 3 and the AI Overview (aio-gap), add what's missing, title last:");
    for (const g of d.pages.slice(0, 12)) {
      out(`- ${short(g.url, base)} [${g.band}] ${g.impressions} impr, CTR ${(g.ctr * 100).toFixed(1)}%, pos ${n(g.position)}; main "${g.mainQuery}" (${g.intent})`);
      out(`    ${g.note}`);
      if (g.unanswered?.length) out(`    no heading answers: ${g.unanswered.slice(0, 5).map((q) => `"${q}"`).join(", ")}`);
      if (g.linkFrom.length) out(`    link from (Google already shows these): ${g.linkFrom.map((s) => `${short(s.url, base)} (${s.clicks} clicks)`).join(", ")}`);
    }
    if (!d.pages.length) out("- none");
  },

  async lost(id) {
    const d = await api(`/api/projects/${id}/lost-urls`), base = (await project(id)).start_url;
    if (json) return out(JSON.stringify(d, null, 1));
    out(`Lost pages worth redirecting: ${d.lost.length}`);
    for (const r of d.lost) out(`- ${short(r.url, base)} (${r.status}) → ${r.suggestion ? short(r.suggestion.url, base) : "no good target"}${r.line ? `\n    ${r.line}` : ""}`);
    out(`Could not be checked (re-crawl): ${d.unchecked.length}`);
  },

  async links(id) {
    const p = await project(id), a = lastAudit(p);
    if (!a) return out("No finished audit yet.");
    const d = await api(`/api/audits/${a.id}/link-graph`), base = p.start_url;
    if (json) return out(JSON.stringify(d, null, 1));
    out(`Strongest pages (text links): ${d.strong.map((u) => short(u, base)).join(", ")}`);
    out("Pages none of them link to from the text:");
    for (const t of d.targets.filter((x) => x.flagged)) out(`- ${short(t.url, base)}${t.candidates?.length ? ` ← add a link from: ${t.candidates.map((c) => short(c.url || c.from || c, base)).join(", ")}` : ""}`);
    const hubs = (d.hubs || []).filter((h) => h.notLinkedCount || h.noLinkBackCount);
    out(`Topic clusters with gaps: ${hubs.map((h) => `${short(h.url || h.hub, base)} (${h.notLinkedCount} not linked, ${h.noLinkBackCount} no link back)`).join("; ") || "none"}`);
  },

  async trends(id) {
    const d = await api(`/api/projects/${id}/trends`);
    if (json) return out(JSON.stringify(d, null, 1));
    const w = d.weekly?.all || [];
    out(`Search trend ${d.startDate || "?"} → ${d.endDate || "?"} (${d.days || 0} days). Last 8 weeks clicks/impressions: ${w.slice(-8).map((x) => `${x.clicks}/${x.impressions}`).join(" ")}`);
    for (const x of d.drops || []) out(`- drop ${x.start || x.date}: ${x.label || x.kind} ${x.segment ? `(driven by ${x.segment})` : ""}`);
    if (!(d.drops || []).length) out("- no significant drops");
  },

  async serp(id) {
    const d = await api(`/api/projects/${id}/serp-features`);
    if (json) return out(JSON.stringify(d, null, 1));
    const ops = d.opportunities || [];
    out(`Search-results opportunities (from the last paid Google check; nothing new is bought): ${ops.length}`);
    for (const o of ops.slice(0, 25)) out(`- "${o.prompt}": ${o.kind || o.type} ${o.detail ? `— ${o.detail}` : ""}`);
  },

  async changes(id) {
    const d = await api(`/api/projects/${id}/changes`);
    if (json) return out(JSON.stringify(d, null, 1));
    for (const c of d.changes || d) out(`- ${c.date} [${c.kind}] ${c.summary} :: ${JSON.stringify(c.impact?.total || c.impact || "too early")}`);
  },

  async log(id, date, kind, summary, ...urls) {
    if (!id || !date || !kind || !summary || !urls.length) throw new Error('Usage: log <projectId> <yyyy-mm-dd> <kind> "<summary>" <url> [url...]');
    const r = await api(`/api/projects/${id}/changes`, { method: "POST", body: { date, kind, summary, urls } });
    out(`Change logged (#${r.id ?? "?"}).`);
  },

  async compare(id, mine, theirs, ...kw) {
    if (!id || !mine || !theirs || !kw.length) throw new Error('Usage: compare <projectId> <yourUrl> <theirUrl> "<search>"');
    const r = await api(`/api/projects/${id}/page-compare`, { method: "POST", body: { mine, theirs, keyword: kw.join(" ") } });
    if (json) return out(JSON.stringify(r, null, 1));
    for (const x of [r.mine, r.theirs]) if (x.error) return out(`${x.url}: ${x.error}`);
    const row = (label, f) => out(`- ${label}: yours ${f(r.mine)} | theirs ${f(r.theirs)}`);
    out(`# "${r.keyword}": ${r.mine.url} vs ${r.theirs.url}`);
    row("words", (x) => n(x.words)); row("question headings", (x) => n(x.questionHeadings)); row("headings using the search", (x) => `${x.headingsUsing}/${x.headings}`);
    row("links in text own/other", (x) => `${x.contentLinksInternal}/${x.contentLinksExternal}`); row("structured data", (x) => (x.schemaTypes || []).join(", ") || "none");
    row("date · author", (x) => `${x.dated ? "yes" : "no"} · ${x.author ? "yes" : "no"}`);
    out(r.gaps.length ? `What theirs does that yours doesn't:\n${r.gaps.map(([, t]) => `- ${t}`).join("\n")}` : "Yours already does everything theirs does for this search.");
    out("Word counts are context, never a target. Add only what is true for your page, in your own words.");
  },

  async "aio-gap"(id, mine, ...rest) {
    const sources = rest.filter((x) => /^https?:\/\//i.test(x)), kw = rest.filter((x) => !/^https?:\/\//i.test(x)).join(" ");
    if (!id || !mine || !kw) throw new Error('Usage: aio-gap <projectId> <yourUrl> "<search>" [citedUrl...]  (no URLs: uses the AI Overview stored by the last AI visibility run)');
    const r = await api(`/api/projects/${id}/aio-gap`, { method: "POST", body: { mine, keyword: kw, sources } });
    if (json) return out(JSON.stringify(r, null, 1));
    if (flags.has("--brief")) return out(r.brief);   // the reel's method: Claude reads this and does the gap analysis
    out(`# "${r.keyword}": ${r.mine.url} vs ${r.aio === false ? "the ranked results (no AI Overview showed)" : "the AI Overview, its cited pages and the top results"} (${r.from})${r.ownPos ? `; your site ranks #${r.ownPos}` : ""}${r.youCited ? "; YOUR SITE IS ALREADY CITED" : ""}`);
    for (const s of r.sources) out(`  read: ${s.url} (${s.role})${s.error ? ` FAILED ${s.error}` : ""}`);
    out(`What the AI answer says that your page doesn't (${r.answerGaps.length}):`); for (const x of r.answerGaps) out(`- ${x}`);
    out(`"People also ask" questions your page doesn't answer (${(r.questionGaps || []).length}):`); for (const x of r.questionGaps || []) out(`- ${x}`);
    out(`Sections the other pages have that yours doesn't (${r.topicGaps.length}):`); for (const t of r.topicGaps) out(`- ${t.topic} (${t.pages.length}: ${t.pages.join(", ")})`);
    out(`What most of these pages do that yours doesn't (${r.structure.length}):`); for (const x of r.structure) out(`- ${x.text} (${x.pages} of ${x.of})`);
    out("A checklist, not a template: add only what is true, in your own words; never copy their text.");
  },

  async gaps(id, ...domains) {
    if (!id || !domains.length) throw new Error("Usage: gaps <projectId> <domain>[,domain...]");
    const r = await api(`/api/projects/${id}/competitor-pages`, { method: "POST", body: { domains: domains.join(",") } });
    if (json) return out(JSON.stringify(r, null, 1));
    for (const s of r.sites) {
      if (s.error) { out(`${s.site}: ${s.error}`); continue; }
      out(`# ${s.site}: ${s.pages} pages, ${s.covered} topics you cover, ${s.skipped} set aside (templated), ${s.gapCount} you don't have`);
      for (const g of s.gaps.slice(0, 25)) out(`- ${g.topic}  ${g.url}`);
    }
    out("Templated suburb/brand/insurer sections are set aside on purpose (doorway pattern). Write only for services you genuinely offer; never copy their text.");
  },

  async report(id) {
    const p = await project(id), a = lastAudit(p), base = p.start_url;
    const [pr, g, d, al, lost] = await Promise.all([a ? safe(api(`/api/audits/${a.id}/priorities`)) : null, safe(api(`/api/projects/${id}/gsc`)), safe(api(`/api/projects/${id}/decay`)),
      safe(api(`/api/projects/${id}/query-alignment`)), safe(api(`/api/projects/${id}/lost-urls`))]);
    if (json) return out(JSON.stringify({ project: { id: p.id, name: p.name, start_url: base }, audit: a || null, priorities: pr, gsc: g, decay: d, alignment: al, lost }, null, 1));
    out(`# ${p.name} (${base})`);
    out(a ? `Latest audit #${a.id}: ${a.pages_crawled} pages, health ${a.health}, ${a.errors} errors, ${a.warnings} warnings, ${a.notices} notices.` : "No finished audit: run `audit <id> --wait`.");
    if (Array.isArray(pr)) { out("\n## Fix first (audit)"); for (const x of pr.slice(0, 8)) out(`- [${x.severity}] ${x.title} (${x.pages} pages). ${x.fix}`); }
    if (g?.connected) {
      out(`\n## Search Console ${g.startDate} → ${g.endDate}: ${n(g.totals.clicks)} clicks, ${n(g.totals.impressions)} impressions, avg position ${n(g.totals.position)}; ${Math.round((g.ctr?.deepShare || 0) * 100)}% of impressions at position 21+.`);
      out("Quick wins (positions 4-20, non-brand):"); for (const q of g.quickWins.filter((x) => !x.brand).slice(0, 8)) out(`- "${q.query}" pos ${n(q.position)}, ${q.impressions} impr → ${short(q.page, base)}`);
    } else out("\nSearch Console not connected (run `gsc <id>` once the service account has access).");
    if (d?.decaying) out(`\n## Decay: ${d.decaying.filter((r) => !r.seasonal).length} page(s) losing clicks; ${d.invisible.length} indexable page(s) with no impressions.`);
    if (al?.titleGaps) out(`## Query alignment: ${al.titleGaps.length} page(s) whose top search is missing from the title/H1; ${al.questions.length} unanswered question searches; ${al.pairs.length} merge candidates.`);
    if (lost?.lost) out(`## Lost pages worth a 301: ${lost.lost.length}.`);
    out("\nDetail: node seo-auditor.mjs decay|align|lost|links|trends|serp|changes <id>");
  },
};

try {
  if (!R[cmd]) { out(String(require_usage())); process.exit(cmd ? 1 : 0); }
  await R[cmd](...rest);
} catch (e) { console.error(e.message); process.exit(1); }
function require_usage() { return "Usage: node seo-auditor.mjs projects | report <id> | audit <id> [--wait] | gsc <id> | issues <id> | decay|align|intent-gap|lost|links|trends|serp|changes <id> | compare <id> <yourUrl> <theirUrl> \"<search>\" | gaps <id> <domains> | aio-gap <id> <yourUrl> \"<search>\" [citedUrl...] | log <id> <date> <kind> \"<summary>\" <url>...  [--json]"; }
