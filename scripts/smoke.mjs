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

assert.equal(enSite.navigation.links.some((link) => link.href === "/zodiac"), true);
assert.equal(trSite.navigation.links.some((link) => link.href === "/burclar"), true);
assert.equal(enSite.navigation.links.some((link) => link.href === "/early-access"), true);
assert.equal(trSite.navigation.links.some((link) => link.href === "/erken-erisim"), true);
assert.equal(enSite.navigation.links.length, 5);
assert.equal(trSite.navigation.links.length, 5);

for (const route of [
  "app/[lang]/zodiac/page.js",
  "app/[lang]/burclar/page.js",
  "app/[lang]/daily-horoscope/page.js",
  "app/[lang]/gunluk-burc-yorumlari/page.js",
  "app/[lang]/compatibility/page.js",
  "app/[lang]/uyum/page.js",
  "app/[lang]/early-access/page.js",
  "app/[lang]/erken-erisim/page.js",
  "app/[lang]/zodiac/[sign]/page.js",
  "app/[lang]/burclar/[sign]/page.js",
  "app/[lang]/tools/[tool]/page.js",
  "app/[lang]/[slug]/page.js",
]) {
  assert.equal(exists(route), true, `${route} should exist`);
}
assert.equal(exists("components/email-signup.js"), true, "email signup should exist");

const zodiacSource = read("lib/zodiac.js");
assert.equal((zodiacSource.match(/key: "/g) || []).length, 12);
assert.match(zodiacSource, /routeSlugs/);

const toolSource = read("lib/tools.js");
for (const key of ["texting", "compatibility", "lucky-number"]) {
  assert.match(toolSource, new RegExp(`key: "${key}"`));
}

const sitemapSource = read("app/sitemap.js");
assert.match(sitemapSource, /dailyHub/);
assert.match(sitemapSource, /zodiacHub/);
assert.match(sitemapSource, /getAllGuideSitemapEntries/);
assert.equal(sitemapSource.includes('"/en/horoscopes"'), false);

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
assert.match(formsSource, /name="early-access" data-netlify="true"/);
assert.match(formsSource, /name="contact" data-netlify="true"/);
assert.match(read("components/email-signup.js"), /form-name": "early-access"/);
assert.match(read("components/contact-form.js"), /fetch\("\/__forms\.html"/);
assert.match(read("components/contact-form.js"), /\["account",/);
assert.equal(read("components/email-signup.js").includes("Do not fill this out"), false);
assert.equal(read("components/contact-form.js").includes("Do not fill this out"), false);
assert.equal(read("components/email-signup.js").includes("Website"), false);
assert.equal(read("components/contact-form.js").includes("Website"), false);
assert.match(read("components/honeypot-field.js"), /aria-hidden="true"/);

assert.match(read("app/[lang]/page.js"), /MobileStickyCta/);
assert.match(read("components/site-header.js"), /menuLabel/);
assert.match(read("scripts/preflight.mjs"), /Optional auth and profile storage are not configured/);

console.log("Smoke checks passed: Astrova routes, content structure, forms, and sitemap.");
