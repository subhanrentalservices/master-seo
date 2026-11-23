// AI-style and depth check for any site's pages (master-seo-content, Step 12b). No dependencies.
//   node ai-style-check.mjs <file.md|file.html|https://url> ...   [--json]
// Style (100 = no AI-draft habits found; rewrite under 85): even sentence lengths, few short sentences, one word
// opening many sentences, "**Label:** text" bullets, three-item lists, stock phrases, repeated phrasing.
// Depth (heuristic; under 75 = describes but doesn't advise): recommendations, reasons, numbers with units, limits.
// It can't prove who wrote a text; read the page too. Calibrated on 26 picturetolink.com posts (Nov 2026): AI drafts
// 75.6 style, a surface rewrite 75.8, editor rewrites 100; depth 75+ on 4, 6 and 16 of 26.
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const JSON_OUT = args.includes('--json');
const targets = args.filter((a) => !a.startsWith('--'));

/** HTML to the Markdown-like text the measures read: main content only, lists and headings kept. Like the SEO Auditor,
 *  it reads the largest <article> when that holds 1,500+ characters, so FAQ blocks, related-post cards and link lists
 *  around the article don't count as the page's writing. */
function htmlToText(html) {
  const plain = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  const articles = [...html.matchAll(/<article[\s>][\s\S]*?<\/article>/gi)].map((m) => m[0]).sort((a, b) => plain(b) - plain(a));
  const main = articles.length && plain(articles[0]) >= 1500 ? articles[0]
    : (/<main[\s>][\s\S]*?<\/main>/i.exec(html) || /<body[\s>][\s\S]*?<\/body>/i.exec(html) || [html])[0];
  return main
    .replace(/<(script|style|noscript|svg|nav|header|footer|aside|table|form)[\s>][\s\S]*?<\/(?:script|style|noscript|svg|nav|header|footer|aside|table|form)>/gi, ' ')
    .replace(/<li[^>]*>\s*<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, '\n- **$1**')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<h([2-4])[^>]*>/gi, (_, n) => '\n\n' + '#'.repeat(+n) + ' ')
    .replace(/<\/(?:p|h[1-6]|ul|ol|div|section)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x?[0-9a-f]+;/gi, ' ')
    .replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*/g, '\n\n');
}

/** Markdown body: front matter, code and link targets removed. */
function mdToText(md) {
  const m = /^---\n[\s\S]*?\n---\n([\s\S]*)$/.exec(md.replace(/\r\n/g, '\n'));
  return (m ? m[1] : md).replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, 'CODE')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
}

async function load(t) {
  if (/^https?:\/\//.test(t)) { const r = await fetch(t, { headers: { 'user-agent': 'Mozilla/5.0 ai-style-check' } }); return htmlToText(await r.text()); }
  const raw = readFileSync(t, 'utf8');
  return /\.html?$/i.test(t) ? htmlToText(raw) : mdToText(raw);
}

// Phrases that machine drafts overuse. Each hit costs points; a few are fine in real writing.
const STOCK = [
  /\bit'?s important to\b/gi, /\bmake sure\b/gi, /\bkeep in mind\b/gi, /\bin other words\b/gi, /\bthe good news\b/gi,
  /\bthe catch is\b/gi, /\bthe trade-?off\b/gi, /\bthat said\b/gi, /\bin practice\b/gi, /\bin short\b/gi,
  /\boverall\b/gi, /\bessentially\b/gi, /\bgenerally\b/gi, /\btypically\b/gi, /\bvarious\b/gi, /\ba range of\b/gi,
  /\ballows? you to\b/gi, /\bhelps? you\b/gi, /\bwhich means\b/gi, /\bthis means\b/gi, /\bkey\b/gi, /\bessential\b/gi,
  /\bstraightforward\b/gi, /\bpeace of mind\b/gi, /\bon the other hand\b/gi, /\bfor example\b/gi,
];

function body(slug) {
  const file = path.join(DIR, `${slug}.md`).replace(/\\/g, '/');
  const raw = gitAt ? execFileSync('git', ['show', `${gitAt}:${file}`], { encoding: 'utf8' }) : readFileSync(file, 'utf8');
  const text = raw.replace(/\r\n/g, '\n');
  const m = /^---\n[\s\S]*?\n---\n([\s\S]*)$/.exec(text);
  return (m ? m[1] : text)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, 'CODE')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
}

const mean = (a) => a.reduce((s, x) => s + x, 0) / (a.length || 1);
const sd = (a) => { const m = mean(a); return Math.sqrt(mean(a.map((x) => (x - m) ** 2))); };

function measure(md) {
  // Typographic apostrophes (can’t, it’s) count the same as straight ones, or every contraction check misses them.
  md = md.replace(/[‘’]/g, "'");
  const lines = md.split('\n');
  const tableLines = lines.filter((l) => /^\s*\|/.test(l)).length;
  const bulletLines = lines.filter((l) => /^\s*([-*]|\d+\.)\s/.test(l));
  const labelBullets = bulletLines.filter((l) => /^\s*([-*]|\d+\.)\s+\*\*[^*]{1,60}[:.]\*\*/.test(l) || /^\s*([-*]|\d+\.)\s+\*\*[^*]{1,60}\*\*:/.test(l)).length;
  const headings = lines.filter((l) => /^#{2,4}\s/.test(l));
  const prose = lines.filter((l) => l.trim() && !/^\s*(\||#|[-*]\s|\d+\.\s|>)/.test(l)).join(' ');
  const sentences = prose.split(/(?<=[.?!])\s+(?=[A-Z0-9"(])/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 3);
  const lens = sentences.map((s) => s.split(/\s+/).length);
  const words = md.split(/\s+/).filter(Boolean).length;
  const per1k = (n) => (n * 1000) / Math.max(words, 1);

  const openers = new Map();
  for (const s of sentences) { const w = s.split(/\s+/)[0].toLowerCase().replace(/[^a-z']/g, ''); openers.set(w, (openers.get(w) || 0) + 1); }
  const topOpener = [...openers.entries()].sort((a, b) => b[1] - a[1])[0] || ['', 0];

  const paras = md.split(/\n\s*\n/).filter((p) => p.trim() && !/^\s*(\||#|[-*]\s|\d+\.\s)/.test(p));
  const paraSent = paras.map((p) => p.split(/(?<=[.?!])\s+/).length);

  // Only real three-item lists of short items ("speed, privacy and cost"), not any clause with a comma and an "and".
  const triplets = (prose.match(/(?:^|[\s(])[\w'-]+(?: [\w'-]+)?, [\w'-]+(?: [\w'-]+)?,? (?:and|or) [\w'-]+(?: [\w'-]+)?(?=[\s.,;:)]|$)/g) || []).length;
  const stock = STOCK.reduce((n, re) => n + ((prose.match(re) || []).length), 0);
  const colonsInProse = (prose.match(/:\s/g) || []).length;

  const toks = prose.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(Boolean);
  const grams = new Map();
  for (let i = 0; i + 3 < toks.length; i++) { const g = toks.slice(i, i + 4).join(' '); grams.set(g, (grams.get(g) || 0) + 1); }
  const repeated = [...grams.values()].filter((n) => n > 1).reduce((s, n) => s + n - 1, 0);

  const sig = {
    words,
    sentenceLenCV: +(sd(lens) / (mean(lens) || 1)).toFixed(2),          // low = every sentence the same length
    shortSentShare: +(lens.filter((l) => l <= 8).length / (lens.length || 1)).toFixed(2), // humans mix in short ones
    topOpenerShare: +(topOpener[1] / (sentences.length || 1)).toFixed(2), // e.g. "The", "If", "You" starting too many
    topOpener: topOpener[0],
    paraLenSD: +sd(paraSent).toFixed(2),                                 // low = every paragraph the same size
    tripletsPer1k: +per1k(triplets).toFixed(1),                          // "A, B and C" everywhere
    labelBulletShare: +(labelBullets / (bulletLines.length || 1)).toFixed(2), // "- **Thing:** text" lists
    bulletShare: +(bulletLines.length / Math.max(lines.filter((l) => l.trim()).length, 1)).toFixed(2),
    stockPer1k: +per1k(stock).toFixed(1),
    colonsPer1k: +per1k(colonsInProse).toFixed(1),
    repeated4gramPer1k: +per1k(repeated).toFixed(1),                     // the same phrase said again
    questionHeadingShare: +(headings.filter((h) => /\?\s*$/.test(h)).length / (headings.length || 1)).toFixed(2),
    tableLines,
  };

  // Points off for each signal past what careful human editors usually produce. 100 = no AI tells found.
  const pen = [];
  const add = (cond, pts, why) => { if (cond) pen.push([pts, why]); };
  add(sig.sentenceLenCV < 0.42, 15, `sentence lengths too even (CV ${sig.sentenceLenCV}, want 0.42+)`);
  add(sig.shortSentShare < 0.12, 10, `too few short sentences (${Math.round(sig.shortSentShare * 100)}%, want 12%+)`);
  add(sig.topOpenerShare > 0.12, 10, `too many sentences start with "${sig.topOpener}" (${Math.round(sig.topOpenerShare * 100)}%)`);
  add(sig.paraLenSD < 0.8 && paras.length > 6, 10, `paragraphs all the same size (SD ${sig.paraLenSD})`);
  add(sig.tripletsPer1k > 6, 10, `too many "A, B and C" lists (${sig.tripletsPer1k} per 1,000 words)`);
  add(sig.labelBulletShare > 0.35 && labelBullets >= 4, 15, `"**Label:** text" bullets (${labelBullets})`);
  add(sig.stockPer1k > 5, 10, `stock phrases (${sig.stockPer1k} per 1,000 words)`);
  add(sig.colonsPer1k > 9, 5, `colon-heavy prose (${sig.colonsPer1k} per 1,000 words)`);
  add(sig.repeated4gramPer1k > 14, 10, `repeated phrasing (${sig.repeated4gramPer1k} repeated 4-word runs per 1,000 words)`);
  add(sig.questionHeadingShare > 0.85 && headings.length >= 6, 5, 'nearly every heading is a question');
  const score = Math.max(0, 100 - pen.reduce((s, [p]) => s + p, 0));
  return { score, problems: pen.map(([, w]) => w), sig, depth: depthOf(prose, words) };
}

// Depth: does the text think, or only describe? Heuristic signs of an expert writer: a clear recommendation, reasons
// ("because", "which is why"), real numbers with units, and honest limits ("but", "unless", "won't"). They can't judge
// whether the thinking is right; they flag text that has none of it.
function depthOf(prose, words) {
  const per1k = (re) => ((prose.match(re) || []).length * 1000) / Math.max(words, 1);
  const d = {
    verdictsPer1k: +per1k(/\b(?:if|when|for)\b[^.?!]{3,140}?\b(?:use|choose|pick|go with|upload|convert|resize|compress|send|skip|keep|switch|attach|host|don'?t|do not|stick with|expect|leave|buy|delete|shoot|enter|add|avoid|turn)\b|\bI'?d\b|\b(?:my advice|I recommend|best bet)\b|\bthe (?:right|best|safe|simple) (?:choice|answer|move|option)\b/gi).toFixed(1),
    reasonsPer1k: +per1k(/\b(?:because|since|so that|which is why|that'?s why|the reason|this is why)\b/gi).toFixed(1),
    numbersPer1k: +per1k(/\b\d[\d,.]*\s?(?:%|KB|MB|GB|TB|px|pixels?|seconds?|ms|×|MP|megapixels?|kbps|Mbps|cm|mm|inches|in|DPI|PPI|fps|bytes?)(?![a-z])/gi).toFixed(1),
    limitsPer1k: +per1k(/\b(?:but|however|though|unless|except|the downside|the cost|won'?t|can'?t|doesn'?t|isn'?t|not always|instead|trade-?off)\b/gi).toFixed(1),
  };
  const pen = [];
  const add = (cond, why) => { if (cond) pen.push(why); };
  add(d.verdictsPer1k < 1, `no clear recommendations (${d.verdictsPer1k} per 1,000 words): say what to do and when`);
  add(d.reasonsPer1k < 1.5, `few reasons given (${d.reasonsPer1k} "because"-type links per 1,000 words): explain why`);
  add(d.numbersPer1k < 7, `few real numbers with units (${d.numbersPer1k} per 1,000 words): work an example`);
  add(d.limitsPer1k < 4, `few limits or trade-offs (${d.limitsPer1k} per 1,000 words): say where advice stops working`);
  return { score: 100 - pen.length * 25, problems: pen, sig: d };
}


const rows = [];
for (const t of targets) rows.push({ target: t, ...measure(await load(t)) });
if (JSON_OUT) console.log(JSON.stringify(rows, null, 1));
else for (const r of rows) {
  const p = [...r.problems, ...r.depth.problems.map((x) => `depth: ${x}`)];
  console.log(`${String(r.score).padStart(3)} ${r.target}  (depth ${r.depth.score})${p.length ? '\n      ' + p.join('\n      ') : ''}`);
}
