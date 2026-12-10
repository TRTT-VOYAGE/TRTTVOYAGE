import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { access } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../assets/css/site.css", import.meta.url), "utf8");
const js = await readFile(new URL("../assets/js/site.js", import.meta.url), "utf8");

test("Hub document exposes an English page title and accessible landmarks", () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<a class="skip-link" href="#main">/);
  assert.match(html, /<header class="site-header">/);
  assert.match(html, /<main id="main">/);
  assert.match(html, /<footer class="site-footer">/);
});

test("Hub loads its local stylesheet and script", async () => {
  assert.match(html, /href="assets\/css\/site\.css"/);
  assert.match(html, /src="assets\/js\/site\.js"/);
  await access(new URL("../assets/css/site.css", import.meta.url));
  await access(new URL("../assets/js/site.js", import.meta.url));
});

test("external navigation links use HTTPS and safe new-tab rel values", () => {
  const anchors = [...html.matchAll(/<a\b([^>]*)>/g)].map((match) => match[1]);
  const external = anchors.filter((attrs) => /target="_blank"/.test(attrs));
  assert.ok(external.length >= 1, "expected external destination links");
  for (const attrs of external) {
    assert.match(attrs, /href="https:\/\//);
    assert.match(attrs, /rel="[^"]*noopener[^"]*"/);
    assert.match(attrs, /rel="[^"]*noreferrer[^"]*"/);
  }
  for (const attrs of anchors) {
    const href = attrs.match(/href="([^"]+)"/)?.[1];
    if (href?.startsWith("http")) assert.match(href, /^https:\/\//);
  }
});

test("mobile navigation has keyboard and assistive-technology state", () => {
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /aria-controls="primary-nav"/);
  assert.match(html, /aria-label="Main navigation"/);
  assert.match(js, /event\.key === "Escape"/);
  assert.match(js, /menuButton\.focus\(\)/);
  assert.match(js, /aria-expanded/);
});

test("responsive and reduced-motion styles are present", () => {
  for (const width of ["640px", "900px"]) assert.ok(css.includes(width));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
});
