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

assert.equal(enSite.navigation.links.some((link) => link.href === "/guides/weekly-horoscopes"), true);
assert.equal(trSite.navigation.links.some((link) => link.href === "/rehber/haftalik-burc-yorumlari"), true);
assert.equal(enSite.navigation.links.some((link) => link.href === "/deep-guide"), false);
assert.equal(trSite.navigation.links.some((link) => link.href === "/derin-rehber"), false);
assert.equal(enSite.navigation.links.some((link) => link.href === "/premium"), false);
assert.equal(trSite.navigation.links.some((link) => link.href === "/premium"), false);
assert.equal(enSite.navigation.links.length, 3);
assert.equal(trSite.navigation.links.length, 3);

for (const route of [
  "app/[lang]/deep-guide/page.js",
  "app/[lang]/derin-rehber/page.js",
  "app/[lang]/guides/[guide]/page.js",
  "app/[lang]/rehber/[guide]/page.js",
  "app/[lang]/premium/page.js",
  "app/[lang]/tools/[tool]/page.js",
  "app/[lang]/[slug]/page.js",
  "app/[lang]/horoscopes/page.js",
  "app/[lang]/login/page.js",
]) {
  assert.equal(exists(route), true, `${route} should exist`);
}
assert.equal(exists("components/value-ladder.js"), true, "value ladder should exist");

const zodiacSource = read("lib/zodiac.js");
assert.equal((zodiacSource.match(/key: "/g) || []).length, 12);

const toolSource = read("lib/tools.js");
for (const key of ["texting", "compatibility", "lucky-number"]) {
  assert.match(toolSource, new RegExp(`key: "${key}"`));
}

const sitemapSource = read("app/sitemap.js");
assert.match(sitemapSource, /getLocalizedStaticPath\(locale, "deepGuide"\)/);
assert.match(sitemapSource, /getAllGuideSitemapEntries/);
assert.equal(sitemapSource.includes('"premium"'), false);

const adSlotSource = read("components/ad-slot.js");
assert.match(adSlotSource, /NEXT_PUBLIC_ENABLE_AD_SLOTS/);
assert.match(adSlotSource, /return null/);
assert.equal(adSlotSource.includes("Reserved for"), false);

const toolPageSource = read("app/[lang]/tools/[tool]/page.js");
assert.match(toolPageSource, /buildFaqJsonLd/);
assert.match(toolPageSource, /buildWebApplicationJsonLd/);
assert.match(toolPageSource, /getToolPageContent/);
assert.match(toolPageSource, /GuideLinks/);

const guideSource = read("lib/guide-pages.js");
for (const key of [
  "weeklyHoroscopes",
  "monthlyHoroscopes",
  "zodiacTraits",
  "zodiacCompatibility",
  "astrologyBasics",
]) {
  assert.match(guideSource, new RegExp(`${key}`));
}

const formsSource = read("public/__forms.html");
assert.match(formsSource, /name="newsletter" data-netlify="true"/);
assert.match(formsSource, /name="contact" data-netlify="true"/);
assert.match(read("components/email-signup.js"), /fetch\("\/__forms\.html"/);
assert.match(read("components/contact-form.js"), /fetch\("\/__forms\.html"/);
assert.match(read("components/contact-form.js"), /\["account",/);
assert.equal(read("components/email-signup.js").includes("Do not fill this out"), false);
assert.equal(read("components/contact-form.js").includes("Do not fill this out"), false);
assert.equal(read("components/email-signup.js").includes("Website"), false);
assert.equal(read("components/contact-form.js").includes("Website"), false);
assert.match(read("components/honeypot-field.js"), /aria-hidden="true"/);

const loginPageSource = read("app/[lang]/login/page.js");
assert.match(loginPageSource, /getLoginCopy/);
assert.equal(loginPageSource.includes("Suspense"), false);
assert.match(read("components/login-panel.js"), /topic=account/);
assert.equal(read("components/sign-memory.js").includes("visit-streak"), false);

assert.match(toolPageSource, /ContextualLinks/);
assert.equal(toolPageSource.includes("Suspense"), false);
assert.equal(toolPageSource.includes("form becomes interactive"), false);
assert.match(read("lib/internal-links.js"), /getSignDiscoveryLinks/);

console.log("Smoke checks passed: localized routes, content structure, gated ads, tools, and sitemap.");
