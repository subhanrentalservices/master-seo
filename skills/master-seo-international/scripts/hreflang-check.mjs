#!/usr/bin/env node
// hreflang checker for master-seo-international. No dependencies (Node 18+ fetch).
//   node hreflang-check.mjs <url> [more urls] [--sitemap <sitemap url>] [--max N] [--json]
// For each page: the hreflang set it declares (HTML <link> tags and HTTP Link headers), canonical, <html lang>,
// content-language meta, and the checks Google's localized-versions documentation implies:
//   valid codes (ISO 639-1 language, optional script, optional ISO 3166-1 alpha-2 region, no numeric regions such as
//   419, warning for -LA = Laos; x-default), absolute URLs,
//   self-reference, return links on every alternate, alternates answering 200 and canonical to themselves,
//   at most one x-default, hreflang/canonical placed before anything that closes <head> (including an iframe or img
//   inside a <noscript> in the head), <html lang> vs declared
//   code, identical body text across languages (untranslated), and redirects that change with Accept-Language.
// Exit code 1 when any error is found. Read-only: GET requests only, one at a time.
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const json = args.includes("--json");
const max = Number(opt("--max") || 50);
const urls = args.filter((a, i) => !a.startsWith("--") && !["--sitemap", "--max"].includes(args[i - 1]));

const UA = "Mozilla/5.0 (compatible; master-seo-hreflang-check/1.0)";
const cache = new Map();
async function get(url, headers = {}) {
  const key = url + JSON.stringify(headers);
  if (cache.has(key)) return cache.get(key);
  let r;
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA, ...headers }, redirect: "follow", signal: AbortSignal.timeout(20000) });
    r = { status: res.status, url: res.url, link: res.headers.get("link") || "", html: (res.headers.get("content-type") || "").includes("html") ? await res.text() : "" };
  } catch (e) { r = { status: 0, url, link: "", html: "", error: e.message }; }
  cache.set(key, r);
  return r;
}

// Codes: language (2-3 letters), optional script (4 letters), optional region (2 letters or 3 digits).
const CODE = /^([a-z]{2,3})(?:-([a-z]{4}))?(?:-([a-z]{2}|\d{3}))?$/i;
const NOT_REGIONS = { UK: "GB", EN: "GB or US", EU: "a country code (EU is not a country)" };
export function codeProblem(code) {
  if (/^x-default$/i.test(code)) return null;
  const m = CODE.exec(code);
  if (!m) return `"${code}" is not language[-Script][-REGION]`;
  if (m[3] && NOT_REGIONS[m[3].toUpperCase()]) return `"${code}": use ${NOT_REGIONS[m[3].toUpperCase()]} as the region`;
  // Google's hreflang doc: only ISO 3166-1 alpha-2 regions are supported; numeric UN M.49 regions such as 419 are not.
  if (m[3] && /^\d{3}$/.test(m[3])) return `"${code}": numeric regions are not supported by Google; use "${m[1]}" or specific countries (e.g. ${m[1]}-MX)`;
  return null;
}
/** Valid but probably not what was meant: LA is Laos, often written for "Latin America" (Google video, 2021). */
export function codeWarning(code) {
  const m = CODE.exec(code);
  if (m && m[3] && m[3].toUpperCase() === "LA" && m[1].toLowerCase() !== "lo") return `"${code}" targets Laos (LA); for Latin America use "${m[1]}" or specific countries`;
  return null;
}

const attr = (tag, name) => (tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i")) || []).slice(2).find((x) => x !== undefined) ?? null;

/** Parse one page: alternates from <link> tags and the HTTP Link header, canonical, lang, content-language, and
 *  where the head breaks (the first element that doesn't belong in <head>). */
export function parsePage(html, linkHeader, base) {
  const alts = [], abs = (h) => { try { return new URL(h, base).href; } catch { return null; } };
  const headEnd = (() => { const i = html.search(/<\/head\s*>|<body[\s>]/i); return i < 0 ? html.length : i; })();
  const BAD = /<(div|p|span|img|iframe|a|section|header|nav|h[1-6]|ul|table|form|button|input|video|picture)\b/i;
  // A <noscript> in <head> may hold only link/meta/style; an <iframe> or <img> inside it (e.g. a tag-manager snippet
  // pasted into the head) closes the head for a parser without scripting, so those are kept and reported as the break
  // (real case: Google video "Hunting a heinous hreflang headache", 2022).
  const head = html.slice(0, headEnd).replace(/<!--[\s\S]*?-->/g, (c) => " ".repeat(c.length))
    .replace(/<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, (c) => " ".repeat(c.length))
    .replace(/<noscript\b[\s\S]*?<\/noscript\s*>/gi, (c) => (BAD.test(c.replace(/^<noscript\b[^>]*>/i, "")) ? c : " ".repeat(c.length)));
  const bad = head.search(BAD);
  const breakAt = bad < 0 ? Infinity : bad;
  let canonical = null, canonicalAfterBreak = false, lateHreflang = 0;
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0], rel = (attr(tag, "rel") || "").toLowerCase(), href = attr(tag, "href");
    if (rel === "alternate" && attr(tag, "hreflang")) {
      alts.push({ code: attr(tag, "hreflang"), href, url: abs(href), source: "html" });
      if (m.index >= breakAt) lateHreflang++;
    }
    if (rel === "canonical" && !canonical) { canonical = abs(href); canonicalAfterBreak = m.index >= breakAt; }
  }
  for (const part of linkHeader.split(/,(?=\s*<)/)) {
    const m = part.match(/<([^>]+)>\s*;(.*)/);
    if (!m) continue;
    const rel = (m[2].match(/rel="?([^";]+)"?/i) || [])[1] || "", hl = (m[2].match(/hreflang="?([^";]+)"?/i) || [])[1];
    if (/alternate/i.test(rel) && hl) alts.push({ code: hl, href: m[1], url: abs(m[1]), source: "header" });
    if (/canonical/i.test(rel) && !canonical) canonical = abs(m[1]);
  }
  const lang = (html.match(/<html\b[^>]*\blang\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || null;
  const contentLanguage = (html.match(/<meta\b[^>]*http-equiv\s*=\s*["']?content-language[^>]*content\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || null;
  const text = html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 4000);
  return { alts, canonical, canonicalAfterBreak, lateHreflang, headBreak: Number.isFinite(breakAt) ? head.slice(breakAt, breakAt + 40).split(">")[0] + ">" : null, lang, contentLanguage, text };
}

const norm = (u) => (u || "").replace(/#.*$/, "").replace(/\/$/, "");

async function checkPage(url) {
  const r = await get(url), out = { url, status: r.status, errors: [], warnings: [] };
  if (r.status !== 200) { out.errors.push(`answers HTTP ${r.status || "no response"}${r.error ? ` (${r.error})` : ""}`); return out; }
  const p = parsePage(r.html, r.link, r.url);
  Object.assign(out, { canonical: p.canonical, lang: p.lang, contentLanguage: p.contentLanguage, hreflang: p.alts.map((a) => `${a.code} ${a.url}`) });
  if (!p.alts.length) { out.warnings.push("no hreflang on this page"); return out; }
  for (const a of p.alts) {
    const c = codeProblem(a.code); if (c) out.errors.push(c);
    const w = codeWarning(a.code); if (w) out.warnings.push(w);
    if (!/^https?:\/\//i.test(a.href)) out.errors.push(`relative hreflang URL: ${a.href} (use absolute URLs)`);
  }
  const xd = p.alts.filter((a) => /^x-default$/i.test(a.code));
  if (xd.length > 1) out.errors.push(`${xd.length} x-default entries (use one)`);
  const self = p.alts.find((a) => norm(a.url) === norm(r.url));
  if (!self) out.errors.push("no self-referencing hreflang");
  if (p.canonical && norm(p.canonical) !== norm(r.url)) out.errors.push(`canonical points elsewhere (${p.canonical}): hreflang only works between self-canonical pages`);
  if (p.lateHreflang || p.canonicalAfterBreak) out.errors.push(`${p.lateHreflang} hreflang tag(s)${p.canonicalAfterBreak ? " and the canonical" : ""} come after ${p.headBreak}, which closes <head>: Google ignores them there`);
  if (self && p.lang && !/^x-default$/i.test(self.code) && p.lang.toLowerCase().split("-")[0] !== self.code.toLowerCase().split("-")[0])
    out.warnings.push(`<html lang="${p.lang}"> differs from its hreflang "${self.code}"`);
  // Return links and alternates' own state.
  for (const a of p.alts) {
    if (!a.url || norm(a.url) === norm(r.url)) continue;
    const t = await get(a.url);
    if (t.status !== 200) { out.errors.push(`alternate ${a.code} ${a.url} answers HTTP ${t.status || "no response"}`); continue; }
    if (norm(t.url) !== norm(a.url)) out.errors.push(`alternate ${a.code} ${a.url} redirects to ${t.url}: list the final URL`);
    const q = parsePage(t.html, t.link, t.url);
    if (!q.alts.some((b) => norm(b.url) === norm(r.url))) out.errors.push(`no return link: ${a.url} (${a.code}) doesn't list this page`);
    if (q.canonical && norm(q.canonical) !== norm(t.url)) out.errors.push(`alternate ${a.code} is canonicalised to ${q.canonical}`);
    if (!/^x-default$/i.test(a.code) && self && a.code.split("-")[0].toLowerCase() !== self.code.split("-")[0].toLowerCase() && q.text && q.text === p.text)
      out.warnings.push(`alternate ${a.code} has the same text as this page (untranslated?)`);
  }
  // Redirects that depend on the browser language (Google crawls without Accept-Language; don't force redirects).
  const en = await get(url, { "Accept-Language": "en-US,en;q=0.9" }), de = await get(url, { "Accept-Language": "de-DE,de;q=0.9" });
  if (en.url !== de.url) out.warnings.push(`redirects by browser language (${en.url} vs ${de.url}): offer a banner or switcher instead`);
  return out;
}

async function sitemapUrls(sm) {
  const r = await get(sm), found = [];
  for (const m of r.html.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) found.push(m[1].replace(/&amp;/g, "&"));
  if (!found.length) {
    const res = await fetch(sm, { headers: { "User-Agent": UA } }).catch(() => null);
    const body = res ? await res.text() : "";
    for (const m of body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) found.push(m[1].replace(/&amp;/g, "&"));
  }
  return found.filter((u) => !/\.xml(\.gz)?$/i.test(u));
}

async function main() {
  const list = [...urls];
  const sm = opt("--sitemap");
  if (sm) list.push(...(await sitemapUrls(sm)));
  const todo = [...new Set(list)].slice(0, max);
  if (!todo.length) { console.log("Usage: node hreflang-check.mjs <url> [more urls] [--sitemap <url>] [--max N] [--json]"); process.exit(2); }
  const results = [];
  for (const u of todo) results.push(await checkPage(u));
  const errors = results.reduce((n, r) => n + r.errors.length, 0);
  if (json) console.log(JSON.stringify({ checked: results.length, errors, results }, null, 1));
  else {
    for (const r of results) {
      console.log(`\n${r.url}  [HTTP ${r.status}]${r.lang ? `  lang=${r.lang}` : ""}${r.contentLanguage ? `  content-language=${r.contentLanguage}` : ""}`);
      for (const h of r.hreflang || []) console.log(`  hreflang ${h}`);
      for (const e of r.errors) console.log(`  ERROR   ${e}`);
      for (const w of r.warnings) console.log(`  warning ${w}`);
    }
    console.log(`\n${results.length} page(s) checked, ${errors} error(s).`);
  }
  process.exit(errors ? 1 : 0);
}

if (process.argv[1] && process.argv[1].endsWith("hreflang-check.mjs")) main();
