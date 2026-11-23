// Tests for hreflang-check.mjs (no network): node hreflang-check.test.mjs
import assert from "node:assert/strict";
import { codeProblem, codeWarning, parsePage } from "./hreflang-check.mjs";

assert.equal(codeProblem("en"), null);
assert.equal(codeProblem("en-GB"), null);
assert.equal(codeProblem("zh-Hant-TW"), null);
assert.match(codeProblem("es-419"), /numeric regions are not supported/, "Google's hreflang doc: es-419 isn't supported");
assert.equal(codeProblem("x-default"), null);
assert.equal(codeProblem("es-LA"), null, "LA (Laos) is a valid region");
assert.match(codeWarning("es-LA"), /Laos/);
assert.equal(codeWarning("lo-LA"), null, "Lao in Laos is fine");
assert.equal(codeWarning("es-MX"), null);
assert.match(codeProblem("en-UK"), /GB/);
assert.match(codeProblem("english"), /not language/);
assert.match(codeProblem("de-EU"), /EU is not a country/);

const html = `<!doctype html><html lang="en-GB"><head>
<link rel="canonical" href="https://www.example.com/en-gb/">
<link rel="alternate" hreflang="en-GB" href="https://www.example.com/en-gb/">
<link rel="alternate" hreflang="de" href="/de/">
<!-- <div>comment is not a head break</div> -->
<script>document.write("<div>")</script>
<link rel="alternate" hreflang="x-default" href="https://www.example.com/">
</head><body><p>Hello</p></body></html>`;
const p = parsePage(html, '<https://www.example.com/fr/>; rel="alternate"; hreflang="fr"', "https://www.example.com/en-gb/");
assert.deepEqual(p.alts.map((a) => [a.code, a.url, a.source]), [
  ["en-GB", "https://www.example.com/en-gb/", "html"], ["de", "https://www.example.com/de/", "html"],
  ["x-default", "https://www.example.com/", "html"], ["fr", "https://www.example.com/fr/", "header"]]);
assert.equal(p.canonical, "https://www.example.com/en-gb/");
assert.equal(p.lang, "en-GB");
assert.equal(p.lateHreflang, 0, "comments and script contents don't close the head");

const broken = `<html><head><title>x</title><img src="/pixel.gif"><link rel="canonical" href="https://www.example.com/a"><link rel="alternate" hreflang="en" href="https://www.example.com/a"></head><body></body></html>`;
const q = parsePage(broken, "", "https://www.example.com/a");
assert.equal(q.lateHreflang, 1);
assert.equal(q.canonicalAfterBreak, true);
assert.match(q.headBreak, /<img/);

// An iframe inside <noscript> in the head (tag-manager snippet) breaks the head; a noscript with only <link>/<style> doesn't.
const gtm = `<html><head><noscript><iframe src="https://www.googletagmanager.com/ns.html"></iframe></noscript><link rel="alternate" hreflang="de" href="https://www.example.com/de/"></head><body></body></html>`;
const g = parsePage(gtm, "", "https://www.example.com/de/");
assert.equal(g.lateHreflang, 1);
assert.match(g.headBreak, /<iframe/);
const okNoscript = `<html><head><noscript><link rel="stylesheet" href="/a.css"><style>p{}</style></noscript><link rel="alternate" hreflang="de" href="https://www.example.com/de/"></head><body></body></html>`;
assert.equal(parsePage(okNoscript, "", "https://www.example.com/de/").lateHreflang, 0);
console.log("hreflang-check tests passed");
