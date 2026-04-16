import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

import enSite from "../content/en/site.js";
import trSite from "../content/tr/site.js";

const root = fileURLToPath(new URL("..", import.meta.url));

function read(relativePath) {
  return readFileSync(join(root, relativePath), "utf8");
}

function exists(relativePath) {
  return existsSync(join(root, relativePath));
}

assert.equal(enSite.navigation.links.some((link) => link.href === "/deep-guide"), true);
assert.equal(trSite.navigation.links.some((link) => link.href === "/derin-rehber"), true);
assert.equal(enSite.navigation.links.some((link) => link.href === "/premium"), false);
assert.equal(trSite.navigation.links.some((link) => link.href === "/premium"), false);

for (const route of [
  "app/[lang]/deep-guide/page.js",
  "app/[lang]/derin-rehber/page.js",
  "app/[lang]/premium/page.js",
  "app/[lang]/tools/[tool]/page.js",
  "app/[lang]/[slug]/page.js",
  "app/[lang]/horoscopes/page.js",
]) {
  assert.equal(exists(route), true, `${route} should exist`);
}

const zodiacSource = read("lib/zodiac.js");
assert.equal((zodiacSource.match(/key: "/g) || []).length, 12);

const toolSource = read("lib/tools.js");
for (const key of ["texting", "compatibility", "lucky-number"]) {
  assert.match(toolSource, new RegExp(`key: "${key}"`));
}

const sitemapSource = read("app/sitemap.js");
assert.match(sitemapSource, /getLocalizedStaticPath\(locale, "deepGuide"\)/);
assert.equal(sitemapSource.includes('"premium"'), false);

const adSlotSource = read("components/ad-slot.js");
assert.match(adSlotSource, /NEXT_PUBLIC_ENABLE_AD_SLOTS/);
assert.match(adSlotSource, /return null/);
assert.equal(adSlotSource.includes("Reserved for"), false);

const toolPageSource = read("app/[lang]/tools/[tool]/page.js");
assert.match(toolPageSource, /buildFaqJsonLd/);
assert.match(toolPageSource, /buildWebApplicationJsonLd/);
assert.match(toolPageSource, /getToolPageContent/);

const formsSource = read("public/__forms.html");
assert.match(formsSource, /name="newsletter" data-netlify="true"/);
assert.match(formsSource, /name="contact" data-netlify="true"/);
assert.match(read("components/email-signup.js"), /fetch\("\/__forms\.html"/);
assert.match(read("components/contact-form.js"), /fetch\("\/__forms\.html"/);

console.log("Smoke checks passed: localized routes, content structure, gated ads, tools, and sitemap.");
