import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { policyVersion } from "../web-assets/recruitment/contract.mjs";
import { onRequest as middleware } from "../functions/_middleware.js";

// Set HOMEPAGE_PLAYWRIGHT to "playwright" or its installed entry point to run the browser checks.
const root = path.resolve(import.meta.dirname, "..");
const origin = "https://zhenguocool.com";
const homes = { "/": "zh-Hant", "/zh-tw/": "zh-Hant", "/en/": "en", "/zh-cn/": "zh-Hans" };
const pricingKeys = ["pricingBody", "priceOneRate", "priceTwoRate"];
const pricingCopy = {
  "zh-Hant": [
    "依合作密度拆成兩種常見方案；歡迎提供目標市場、合作人數與預算區間，我們會整理對應的完整報價與授權範圍。",
    "依創作者總報價比例計費",
    "專案管理費 + 依人數分級報價"
  ],
  "zh-Hans": [
    "依合作密度拆成两种常见方案；欢迎提供目标市场、合作人数与预算区间，我们会整理对应的完整报价与授权范围。",
    "依创作者总报价比例计费",
    "项目管理费 + 依人数分级报价"
  ],
  en: [
    "Two common models based on execution depth. Share your target market, creator count, and budget range, and we will prepare a clear quote and usage-rights scope.",
    "Percentage of total creator fees",
    "Project fee + tiered per-creator pricing"
  ]
};
const japanese = "/ja/tools/instagram-insights-passive/";
const recruit = "/tw-creator-recruitment/";
const insights = "/insights/";
const campaignRoutes = [
  "taiwan-kol-quote-budget-breakdown",
  "meta-partnership-ad-code-permissions",
  "japan-kol-contract-tax-workflow",
  "kol-brief-preproduction-delivery-review",
  "kol-koc-campaign-tiers-measurement",
  "influencer-content-license-expiry"
].map((slug) => insights + slug + "/");
const wave11Routes = [
  "kol-seeding-vs-paid-collaboration-guide",
  "short-video-reels-tiktok-youtube-shorts-compare",
  "influencer-campaign-close-report-kpi-guide"
].map((slug) => insights + slug + "/");
const brandRoutes = ["annual-marketing-budget", "new-product-launch-plan", "overseas-market-selection",
  "overseas-market-entry-costs", "ad-creative-fatigue", "ecommerce-revenue-growth"].map(slug=>insights + slug + "/");
const traditionalRoutes = [...campaignRoutes, ...wave11Routes, ...brandRoutes];
const marketGroups = [
  "taiwan-kol-quote-budget-breakdown",
  "meta-partnership-ads-creator-licensing"
].map((slug, index) => ({
  "zh-Hant": campaignRoutes[index], en: `/en/insights/${slug}/`, ja: `/ja/insights/${slug}/`, "x-default": campaignRoutes[index]
}));
const standaloneJapanGuide = "/insights/japan-kol-contract-tax-workflow/";
const englishTaiwanContract = "/en/insights/taiwan-creator-contract-tax-workflow/";
marketGroups.push({
  en: englishTaiwanContract, ja: "/ja/insights/taiwan-creator-contract-tax-workflow/", "x-default": englishTaiwanContract
});
const localizedRoutes = marketGroups.flatMap(({ en, ja }) => [en, ja]);
const allCampaignRoutes = [...traditionalRoutes, ...localizedRoutes];
const routes = [...Object.keys(homes), japanese, ...allCampaignRoutes, recruit];
const indexAlternates = {
  "zh-TW": insights, "zh-CN": "/zh-cn/insights/", en: "/en/insights/", ja: "/ja/insights/", "x-default": insights
};
const tiktokRoutes = ["/", "/zh-tw/", "/zh-cn/", "/en/", "/ja/"].map((prefix) => prefix + "services/tiktok-influencer-marketing/");
const [tiktokRoot, tiktokTraditional, tiktokSimplified, tiktokEnglish, tiktokJapanese] = tiktokRoutes;
const tiktokAlternates = { "zh-Hant": tiktokTraditional, "zh-Hans": tiktokSimplified, en: tiktokEnglish, ja: tiktokJapanese, "x-default": tiktokRoot };
const homeAlternates = { "zh-Hant": "/zh-tw/", "zh-Hans": "/zh-cn/", en: "/en/", "x-default": "/" };
const toolAlternates = {
  "zh-Hant": "/tools/instagram-insights-passive/", "zh-Hans": "/zh-cn/tools/instagram-insights-passive/",
  en: "/en/tools/instagram-insights-passive/", ja: japanese, "x-default": "/tools/instagram-insights-passive/"
};
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const unescape = (value) => value.replace(/&(?:amp|quot|lt|gt|#39);/g, (entity) => ({
  "&amp;": "&", "&quot;": '"', "&lt;": "<", "&gt;": ">", "&#39;": "'"
})[entity]);
const plain = (value) => unescape(value.replace(/<[^>]*>/g, "")).trim();
const tags = (html) => Array.from(
  html.replace(/(<(?:script|style)\b[^>]*>)[\s\S]*?<\/(?:script|style)>/gi, "$1")
    .matchAll(/<([a-z][\w:-]*)(\s+(?:[^>"']|"[^"]*"|'[^']*')*)?\/?>/gi),
  ([, tag, attrs]) => ({
    tag,
    ...Object.fromEntries(Array.from((attrs || "").matchAll(/([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g),
      ([, key, double, single]) => [key, unescape(double ?? single ?? "")]))
  })
);
const localFile = (url) => {
  const file = path.join(root, decodeURIComponent(url.pathname));
  return fs.existsSync(file) && fs.statSync(file).isDirectory() ? path.join(file, "index.html") : file;
};
const pageHTML = (route) => fs.readFileSync(localFile(new URL(route, origin)), "utf8");
const sitemap = read("sitemap.xml");
const blocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)];
const entries = new Map(blocks.map(([, block]) => [
  block.match(/<loc>([^<]+)<\/loc>/)?.[1],
  tags(block).filter((node) => node.tag === "xhtml:link")
]));
const altMap = (nodes) => Object.fromEntries(nodes.map((n) => [n.hreflang, n.href]));
const absolute = (map) => Object.fromEntries(Object.entries(map).map(([lang, route]) => [lang, origin + route]));
const restricted = new RegExp([["WJ", "STARS"].join("[\\s_.-]*"), "無界星" + "馳", "无界星" + "驰", "studio-" + "scenario"].join("|"), "iu");

function verifyReference(ref, base) {
  const url = new URL(ref, base);
  if (url.origin !== origin) {
    assert.ok(["https:", "mailto:", "tel:", "data:"].includes(url.protocol), `${base}: unsupported URL`);
    return;
  }
  const file = localFile(url);
  assert.ok(fs.existsSync(file) && fs.statSync(file).isFile(), `${base}: missing ${ref}`);
  if (url.hash && file.endsWith(".html")) {
    const fragment = decodeURIComponent(url.hash.slice(1));
    assert.ok(tags(fs.readFileSync(file, "utf8")).some((node) => node.id === fragment || node.tag === "a" && node.name === fragment),
      `${base}: missing fragment ${ref}`);
  }
}

test("sitemap routes, hreflang targets and robots", () => {
  assert.match(sitemap, /^<\?xml[^>]+\?>\s*<urlset\s[\s\S]+<\/urlset>\s*$/);
  assert.ok(blocks.length > 0);
  assert.equal(blocks.length, [...sitemap.matchAll(/<loc>/g)].length);
  assert.equal(entries.size, blocks.length, "Duplicate sitemap entries");
  for (const [loc, elements] of entries) {
    assert.equal(new URL(loc).origin, origin);
    assert.equal(new Set(elements.map((node) => node.hreflang)).size, elements.length, loc);
    const html = pageHTML(loc);
    assert.ok(!restricted.test(html), `${loc}: restricted content`);
    const page = tags(html);
    assert.deepEqual(page.filter((node) => node.rel === "canonical").map((node) => node.href), [loc]);
    assert.doesNotMatch(page.find((node) => node.name === "robots")?.content || "", /noindex/i, loc);
  }
  for (const [loc, alternates] of entries) {
    for (const { href } of alternates) assert.ok(entries.has(href), `${loc}: missing sitemap alternate ${href}`);
  }
  const indexable = [];
  for (const file of fs.globSync("**/index.html", { cwd: root, exclude: ["artifacts/**", "node_modules/**"] })) {
    const url = origin + "/" + file.slice(0, -"index.html".length);
    const nodes = tags(read(file));
    if (!nodes.some((node) => node.rel === "canonical" && node.href === url)) continue;
    if (nodes.some((node) => node.name === "robots" && /noindex/i.test(node.content))) continue;
    indexable.push(url);
  }
  assert.deepEqual(indexable.sort(), [...entries.keys()].sort(), "All self-canonical indexable pages are in the sitemap");
  assert.match(read("robots.txt"), /^User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/zhenguocool\.com\/sitemap\.xml\n$/);
  console.log(`${entries.size} unique sitemap URLs resolve to local indexable pages with matching canonicals`);
});

test("Pages middleware permits the sitemap and public tool assets and blocks internal files", async () => {
  const downstream = new Response("Public file");
  const request = (route) => middleware({ request: new Request(new URL(route, origin)), next: () => downstream });
  const publicUrls = [...entries.keys(), "/tools/extensions.css"];
  for (const route of publicUrls) {
    assert.ok(fs.statSync(localFile(new URL(route, origin))).isFile(), route);
    assert.equal(await request(route), downstream, route);
  }
  const protectedFiles = fs.globSync([
    "tests/**/*", "tools/*.mjs", "docs/**/*", "workers/**/*", "migrations/**/*", "artifacts/**/*", "wrangler.toml"
  ], { cwd: root }).filter((file) => fs.statSync(path.join(root, file)).isFile());
  for (const file of protectedFiles) {
    const response = await request("/" + file.split("/").map(encodeURIComponent).join("/"));
    assert.equal(response.status, 404, file);
    assert.equal(await response.text(), "Not Found", file);
  }
  console.log(`${entries.size} sitemap URLs + /tools/extensions.css passed through; ${protectedFiles.length} internal files returned 404`);
});

test("All site HTML pages have unique language controls and at most one current page", () => {
  const pages = fs.globSync("**/*.html", { cwd: root, exclude: ["artifacts/**", "node_modules/**"] });
  assert.ok(pages.length >= 217, "Full site HTML inventory");
  for (const file of pages) {
    const nodes = tags(read(file));
    const locales = nodes.filter((node) => "data-lang-link" in node)
      .map((node) => node["data-lang-link"].toLowerCase().replace(/^zh-(tw|hant)$/, "zh-hant").replace(/^zh-(cn|hans)$/, "zh-hans"));
    assert.equal(new Set(locales).size, locales.length, file + " duplicate language control");
    assert.ok(nodes.filter((node) => node["aria-current"] === "page").length <= 1, file + " multiple current pages");
  }
  for (const prefix of ["/", "/zh-tw/", "/zh-cn/", "/en/"]) {
    const html = pageHTML(prefix + "careers/");
    assert.equal([...html.matchAll(/>繁中<\/a>/g)].length, 1, prefix + "careers/");
  }
  console.log(`${pages.length} HTML pages verified for duplicate language controls and multiple aria-current="page"`);
});

test("page metadata, structured data, links, images, accessibility and disclosure", () => {
  const titles = new Set();
  const descriptions = new Set();
  let links = 0;
  let images = 0;
  for (const route of routes) {
    const isCampaignGuide = allCampaignRoutes.includes(route);
    const url = origin + route;
    const html = pageHTML(route);
    const nodes = tags(html);
    const select = (name) => nodes.filter((node) => node.tag === name);
    const meta = (name) => {
      const matches = select("meta").filter((node) => node.property === name || node.name === name);
      assert.equal(matches.length, 1, `${route}: expected one ${name}`);
      assert.ok(matches[0].content.trim(), `${route}: empty ${name}`);
      return matches[0].content;
    };
    const title = plain(html.match(/<title>([^<]+)<\/title>/)[1]);
    const description = meta("description");
    const lang = homes[route] ?? (route.startsWith("/ja/") ? "ja" : route.startsWith("/en/") ? "en" : "zh-TW");
    const articleLanguage = route === standaloneJapanGuide ? "zh-Hant" : lang;
    const index = lang === "zh-TW" ? insights : `/${lang}/insights/`;
    assert.equal(select("html")[0].lang, articleLanguage);
    assert.ok(!titles.has(title) && !descriptions.has(description), `${route}: duplicate snippet metadata`);
    // Editorial budgets for these pages. Search engines truncate by rendered width.
    assert.ok([...title].length >= 15 && [...title].length <= 75, route);
    assert.ok([...description].length >= 45 && [...description].length <= 160, route);
    titles.add(title);
    descriptions.add(description);
    assert.ok(entries.has(url), `${route}: missing from sitemap`);
    assert.deepEqual(select("link").filter((node) => node.rel === "canonical").map((node) => node.href), [url]);
    assert.equal(meta("og:type"), isCampaignGuide ? "article" : "website");
    assert.equal(meta("og:url"), url);
    assert.equal(meta("twitter:card"), "summary_large_image");
    assert.equal(meta("twitter:image"), meta("og:image"));
    verifyReference(meta("og:image"), url);
    for (const prefix of ["og", "twitter"]) {
      const socialTitle = meta(`${prefix}:title`);
      const socialDescription = meta(`${prefix}:description`);
      if (route !== japanese) {
        assert.deepEqual([socialTitle, socialDescription],
          [isCampaignGuide ? plain(html.match(/<h1>([\s\S]*?)<\/h1>/)[1]) : title, description], route);
      }
    }

    const alternates = route in homes ? homeAlternates : route === japanese ? toolAlternates :
      marketGroups.find((group) => Object.values(group).includes(route)) ?? {};
    if (wave11Routes.includes(route) || (isCampaignGuide && Object.keys(alternates).length)) {
      assert.equal(meta("og:image"), origin + "/web-assets/og-zhenguocool-project-board.webp", route);
    }
    for (const target of new Set([route, ...Object.values(alternates)])) {
      const refs = tags(pageHTML(target)).filter((node) => node.tag === "link" && node.rel === "alternate" && node.hreflang);
      assert.equal(refs.length, Object.keys(alternates).length, target);
      assert.deepEqual(altMap(refs), absolute(alternates), target);
      assert.deepEqual(altMap(entries.get(origin + target)), absolute(alternates), target);
    }

    const ids = nodes.filter((node) => node.id).map((node) => node.id);
    assert.equal(new Set(ids).size, ids.length, `${route}: duplicate IDs`);
    const headings = nodes.filter(({ tag }) => /^h[1-6]$/.test(tag)).map(({ tag }) => Number(tag[1]));
    assert.equal(headings[0], 1, route);
    assert.equal(headings.filter((level) => level === 1).length, 1, route);
    assert.ok(headings.every((level, index) => !index || level <= headings[index - 1] + 1), `${route}: skipped heading level`);
    assert.equal(select("main").length, 1, route);
    for (const node of nodes) {
      for (const ref of [node.href, node.src, node.poster].filter(Boolean)) {
        verifyReference(ref, url);
        links++;
      }
      if (node.srcset) {
        for (const item of node.srcset.split(",")) verifyReference(item.trim().split(/\s+/)[0], url);
      }
      for (const attr of ["aria-controls", "aria-labelledby", "aria-describedby"]) {
        for (const id of node[attr]?.split(/\s+/) || []) assert.ok(ids.includes(id), `${route}: ${attr} => ${id}`);
      }
    }
    for (const img of select("img")) {
      assert.ok(Number(img.width) > 0 && Number(img.height) > 0 && "alt" in img, `${route}: ${img.src}`);
      if (!img.alt) {
        assert.match(html, /<a class="home-hero-case"[^>]*>\s*<img[^>]*alt=""[^>]*>\s*<div class="home-hero-caption">\s*<strong[^>]*>[^<]+<\/strong>/, route);
        assert.match(img.src, /home-modern-liming-1200\.webp$/);
      }
      images++;
    }

    const scripts = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    assert.ok(scripts.length, route);
    const graph = scripts.flatMap(([, body]) => {
      const schema = JSON.parse(body);
      assert.equal(schema["@context"], "https://schema.org");
      return schema["@graph"] ?? [schema];
    });
    assert.ok(graph.every((node) => node["@type"]), route);
    const faq = graph.find((node) => node["@type"] === "FAQPage");
    const questions = [...html.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g)].map(([, q]) => plain(q));
    if (route === japanese) assert.equal(faq, undefined, "FAQ schema needs visible corresponding content");
    else if (!isCampaignGuide) assert.ok(faq?.mainEntity.length && faq.mainEntity.every((q) =>
      q["@type"] === "Question" && questions.includes(q.name) &&
      q.acceptedAnswer?.["@type"] === "Answer" && html.includes(q.acceptedAnswer.text)), route);
    const breadcrumbs = graph.find((node) => node["@type"] === "BreadcrumbList");
    if (route in homes) {
      const dictionaries = JSON.parse(html.match(/const translations = (\{[\s\S]*?^\});/m)[1]);
      for (const [locale, expected] of Object.entries(pricingCopy)) {
        assert.deepEqual(pricingKeys.map((key) => dictionaries[locale][key]), expected, `${route}: ${locale} pricing dictionary`);
      }
      const pricing = html.match(/<section id="pricing">([\s\S]*?)<\/section>/)[1];
      const visiblePricing = pricingKeys.map((key) => plain(pricing.match(new RegExp(`data-i18n="${key}">([^<]+)`))[1]));
      assert.deepEqual(visiblePricing, pricingCopy[lang], `${route}: static pricing`);
      const answers = html.match(/<section id="answers"[^>]*>([\s\S]*?)<\/section>/)[1];
      assert.doesNotMatch(plain(answers) + JSON.stringify(faq), /NT\$\s*(?:3,600|400\b)|15\s*[%％]/, `${route}: FAQ pricing`);
      const website = graph.find((node) => node["@type"] === "WebSite");
      const service = graph.find((node) => node["@type"] === "Service");
      const business = graph.find((node) => node["@type"]?.includes("Organization"));
      assert.equal(website?.url, origin + "/");
      assert.equal(website.publisher["@id"], business?.["@id"]);
      assert.equal(service.provider["@id"], business["@id"]);
      verifyReference(business.logo, url);
      assert.equal(faq.url, url);
      assert.equal(faq.isPartOf["@id"], website["@id"]);
      assert.equal(faq.about["@id"], service["@id"]);
      assert.equal(breadcrumbs, undefined);
      assert.match(html, /href="#contact-form"[^>]*data-track-location="hero"/);
      assert.match(html, /href="\/tw-creator-recruitment\/" hreflang="zh-TW"/);
      assert.match(html, /href="mailto:contact@zhenguocool\.com"/);
      assert.match(html, /<button[^>]+data-step-index="0"[^>]+aria-controls="process-detail"/);
      assert.ok(select("strong").some((node) => node["data-i18n"] === "youtubeSample"));
      assert.match(html, /data-i18n="youtubeSample">[^<]*(?:範例數據|示例数据|sample data)/i);
      assert.ok(!/data-count-to="/.test(html), `${route}: unreviewed KPI counter`);
      verifyReference(route + "thanks/", url);
    } else {
      assert.ok(breadcrumbs?.itemListElement.length >= 2, route);
      breadcrumbs.itemListElement.forEach((item, index) => {
        assert.equal(item["@type"], "ListItem");
        assert.equal(item.position, index + 1);
        assert.ok(item.name);
        if (item.item) verifyReference(item.item, url);
      });
      if (route === recruit) {
        assert.match(html, /href="#application"[^>]*data-track-location="hero"/);
        assert.match(html, /榛菓行銷有限公司/);
        assert.match(html, /不保證權限或收入/);
        assert.match(html, /name="privacy_consent"[^>]*required/);
        assert.ok(select("input").filter(({ name }) => name === "partner_sharing_consent")
          .every((input) => "disabled" in input), "Partner sharing must stay disabled");
      } else if (isCampaignGuide) {
        assert.equal(meta("og:locale"), { "zh-TW": "zh_TW", en: "en_US", ja: "ja_JP" }[lang], route);
        assert.equal(graph.filter((node) => node["@type"] === "BreadcrumbList").length, 1, route);
        assert.deepEqual(breadcrumbs.itemListElement.slice(1).map((item) => item.item), [origin + index, url], route);
        const articles = graph.filter((node) => node["@type"] === "Article");
        assert.equal(articles.length, 1, route);
        const [article] = articles;
        const [, heading] = html.match(/<h1>([\s\S]*?)<\/h1>/);
        const date = select("time")[0]?.datetime;
        const changed = traditionalRoutes.includes(route) ? "2026-12-13" : date;
        assert.equal(date,brandRoutes.includes(route) ? "2026-12-13" : "2026-11-29",route);
        assert.equal(select("time").at(-1).datetime, changed, route);
        assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(blocks.some(([, block]) => block.includes(`<loc>${url}</loc>`) &&
          block.includes(`<lastmod>${changed}</lastmod>`)), route);
        assert.deepEqual(
          [article.url, article.mainEntityOfPage, article.headline, article.description, article.image,
            article.inLanguage, article.datePublished, article.dateModified, article.author?.["@type"], article.publisher?.["@type"]],
          [url, url, plain(heading), description, meta("og:image"), articleLanguage, date, changed, "Organization", "Organization"], route
        );
        assert.equal(graph.filter((node) => node["@type"] === "FAQPage").length, 1, route);
        assert.equal(faq.url, url, route);
        const visibleFaq = [...html.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)]
          .map(([, question, answer]) => ({
            "@type": "Question", name: plain(question), acceptedAnswer: { "@type": "Answer", text: plain(answer) }
          }));
        assert.ok(visibleFaq.length >= 3, route);
        assert.equal(new Set(visibleFaq.map((item) => item.name)).size, visibleFaq.length, route);
        assert.deepEqual(faq.mainEntity, visibleFaq, route);
        const hrefs = select("a").map((node) => node.href);
        const companyHome = lang === "zh-TW" ? "/" : "/en/";
        const formPath=lang === "zh-TW" ? "/zh-tw/" + (route===standaloneJapanGuide ? "?market=jp" : route.startsWith("/insights/overseas-") ? "?market=global" : "") : companyHome;
        assert.match(html,/data-track-event="article_cta_click" data-track-location="guide-contact"/);
        for (const required of [companyHome, formPath + "#contact-form", index]) {
          assert.ok(hrefs.includes(required), `${route}: ${required}`);
        }
        assert.ok(hrefs.some((href) => href?.startsWith(companyHome + "services/")), route);
        assert.ok(hrefs.some((href) => href?.startsWith(index) && href !== index && href !== route), route);
        const languageLinks = select("a").filter((node) => node["data-lang-link"]);
        const alternateLinks = Object.entries(alternates).filter(([lang, href]) => lang !== "x-default" && href !== route);
        assert.deepEqual(languageLinks.map((node) => [node.lang, node.href]), alternateLinks, route);
        const currentLanguage = select("span").filter((node) => node["aria-current"] === "page" && node.lang);
        assert.deepEqual(currentLanguage.map((node) => node.lang),
          Object.entries(alternates).filter(([lang, href]) => lang !== "x-default" && href === route).map(([lang]) => lang), route);
        if (route === standaloneJapanGuide) assert.doesNotMatch(html, /class="blog-language"/);
        if (route === campaignRoutes[4]) assert.ok(hrefs.includes(recruit), route);
        for (const node of nodes) {
          const resource = node.src || (node.rel === "stylesheet" && node.href);
          if (resource) assert.equal(new URL(resource, url).origin, origin, `${route}: external asset ${resource}`);
        }
        const bodyText = [...html.matchAll(/<section\b[^>]*class="chapter"[^>]*>([\s\S]*?)<\/section>/g)]
          .map(([, chapter]) => plain(chapter)).join(" ");
        const characterPattern = lang === "ja" ? /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu : /\p{Script=Han}/gu;
        const length = lang === "en" ? bodyText.split(/\s+/).length : bodyText.match(characterPattern)?.length || 0;
        const minimum = wave11Routes.includes(route) ? 1100 : { "zh-TW": 800, en: 350, ja: 650 }[lang];
        assert.ok(length >= minimum, `${route}: ${length} characters or words, expected at least ${minimum}`);
        if (lang === "en") assert.ok(title.length <= 60 && description.length >= 110, route);
        if (lang === "ja") assert.ok(title.length <= 34 && description.length <= 85, route);
        console.log(`${route} ${length} ${lang === "en" ? "words" : "CJK characters"} in chapters and FAQ, ${visibleFaq.length} matching FAQ entries`);
      } else assert.equal(graph.find((node) => node["@type"] === "SoftwareApplication")?.url, url);
    }
    assert.ok(!restricted.test(html), `${route}: restricted content`);
    console.log(`${route} ${lang} title=${[...title].length}, description=${[...description].length}, images=${select("img").length}`);
  }
  for (const file of fs.globSync("web-assets/**/*", { cwd: root })) {
    const stat = fs.statSync(path.join(root, file));
    if (!stat.isFile()) continue;
    assert.ok(stat.size > 0 && !restricted.test(file), "Empty asset or restricted filename");
    if (/\.(?:css|m?js|svg|txt|webmanifest)$/i.test(file)) assert.ok(!restricted.test(read(file)), "Restricted public asset content");
    if (/(?:^web-assets\/(?:home-[^/]+|recruitment\/[^/]+)\.css$)/.test(file)) {
      for (const [, ref] of read(file).matchAll(/\burl\(\s*["']?([^"')]+)["']?\s*\)/g)) verifyReference(ref.trim(), origin + "/" + file);
    }
  }
  const manifest = JSON.parse(read("web-assets/site.webmanifest"));
  verifyReference(manifest.start_url, origin + "/web-assets/site.webmanifest");
  for (const icon of manifest.icons) verifyReference(icon.src, origin + "/web-assets/site.webmanifest");
  console.log(`${links} HTML URL references examined and ${images} images have alternative text and dimensions`);
});

test("campaign guides are discoverable, reciprocal and unique across language editions", () => {
  const sitemapMetadata = [...entries.keys()].map((url) => {
    const html = pageHTML(url);
    return { url, title: plain(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || ""),
      description: tags(html).find((node) => node.name === "description")?.content };
  });
  for (const [lang, index] of Object.entries(indexAlternates)) {
    if (lang === "x-default") continue;
    const html = pageHTML(index);
    const guides = tags(html.match(/<section class="guide-index"[^>]*>([\s\S]*?)<\/section>/)[1])
      .filter((node) => node.tag === "a");
    const collection = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"]
      .find((node) => node["@type"] === "CollectionPage");
    assert.equal(collection.inLanguage, lang);
    assert.equal(collection.url, origin + index);
    const expected = lang === "zh-TW" ? traditionalRoutes : localizedRoutes.filter((route) => route.startsWith(index));
    const articles = collection.hasPart.filter((part) => part["@type"] === "Article");
    assert.deepEqual(articles.map((part) => part.url), expected.map((route) => origin + route));
    const alternates = tags(html).filter((node) => node.rel === "alternate" && node.hreflang);
    assert.equal(alternates.length, Object.keys(indexAlternates).length, index);
    assert.deepEqual(altMap(alternates), absolute(indexAlternates), index);
    assert.deepEqual(altMap(entries.get(origin + index)), absolute(indexAlternates), index);
    for (const route of expected) assert.equal(guides.filter((node) => node.href === route).length, 1, route);
    console.log(`${index} ${expected.length} campaign guides linked and indexed in CollectionPage schema`);
  }
  assert.doesNotMatch(sitemap, restricted);
  for (const route of allCampaignRoutes) {
    const page = sitemapMetadata.find(({ url }) => url === origin + route);
    assert.equal(sitemapMetadata.filter(({ title }) => title === page.title).length, 1, route);
    assert.equal(sitemapMetadata.filter(({ description }) => description === page.description).length, 1, route);
  }
  console.log("Two zh-Hant/en/ja clusters with zh-Hant fallback, one en/ja cluster with English fallback, and one standalone zh-Hant Japan contract guide");
});

test("TikTok service pages share reciprocal alternates and four official resources, with Japanese navigation and Taiwan eligibility", () => {
  const expected = [
    "placements-available-locations", "spark-ads?lang=en", "tiktok-one-policies?lang=en",
    "tiktok-ads-policy-ad-format-and-functionality?lang=zh-Hant-TW"
  ].map((slug) => "https://ads.tiktok.com/resources/help/article/" + slug);
  for (const route of tiktokRoutes) {
    const html = pageHTML(route);
    assert.ok(tags(html).some(({ property, content }) => property === "og:image" &&
      content === origin + "/web-assets/og-zhenguocool-project-board.webp"), route);
    const section = html.match(/<section id="official-tiktok-resources">([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, route);
    assert.deepEqual(tags(section).filter((node) => node.tag === "a").map((node) => node.href), expected, route);
    const variants = tags(html).filter(({ tag, rel, hreflang }) => tag === "link" && rel === "alternate" && hreflang);
    assert.equal(variants.length, Object.keys(tiktokAlternates).length, route);
    assert.deepEqual(altMap(variants), absolute(tiktokAlternates), route);
    assert.deepEqual(altMap(entries.get(origin + route)), absolute(tiktokAlternates), route);
  }
  const ja = pageHTML(tiktokJapanese);
  const nodes = tags(ja);
  const url = origin + tiktokJapanese;
  assert.equal(nodes.find(({ tag }) => tag === "html").lang, "ja");
  assert.equal(nodes.filter(({ tag }) => tag === "h1").length, 1);
  assert.ok(nodes.some(({ property, content }) => property === "og:url" && content === url));
  for (const node of nodes) {
    for (const ref of [node.href, node.src].filter(Boolean)) verifyReference(ref, url);
  }
  const links = nodes.filter(({ tag }) => tag === "a").map(({ href }) => href);
  for (const required of [indexAlternates.ja, japanese, "/en/#contact-form"]) assert.ok(links.includes(required), required);
  assert.ok(tags(pageHTML(indexAlternates.ja)).some(({ tag, href }) => tag === "a" && href === tiktokJapanese));
  const graph = JSON.parse(ja.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  const service = graph.find((node) => node["@type"] === "Service");
  assert.equal(service.url, url);
  assert.deepEqual(service.areaServed, ["Taiwan"]);
  const breadcrumbs = graph.find((node) => node["@type"] === "BreadcrumbList");
  assert.deepEqual(breadcrumbs.itemListElement.map(({ item }) => item), [origin + "/en/", origin + "/en/#services", url]);
  const faq = graph.find((node) => node["@type"] === "FAQPage");
  const visibleFaq = ja.match(/<section class="faq">([\s\S]*?)<\/section>/)[1];
  assert.equal(faq.mainEntity.length, 4);
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    assert.ok(visibleFaq.includes(name) && visibleFaq.includes(acceptedAnswer.text));
  }
  assert.match(visibleFaq, /台湾はTikTok Business Centerのセルフサービス作成対象ですが、Business Center内で広告アカウントをセルフサービス作成できる国・地域の公式一覧には掲載されていません/);
  console.log(`${tiktokRoutes.length} TikTok URLs share reciprocal HTML/sitemap alternates and expose ${expected.length} verified official links each`);
  console.log("Japanese service has matching structured FAQ, a Japanese guide entry and a working English form anchor");
});

test("full build reproduces workspace output in an isolated copy", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "homepage-v2-build-"));
  try {
    for (const entry of fs.readdirSync(root)) {
      if ([".git", ".agents", ".codex", ".aws", "artifacts", "node_modules"].includes(entry)) continue;
      fs.cpSync(path.join(root, entry), path.join(temp, entry), { recursive: true });
    }
    const inventory = () => fs.globSync("**/*", { cwd: temp, exclude: ["docs/**", "tests/**"] })
      .filter((file) => fs.statSync(path.join(temp, file)).isFile()).sort();
    const before = inventory();
    console.log(execFileSync(process.execPath, ["tools/build-locales.mjs"], { cwd: temp, encoding: "utf8" }).trim());
    assert.deepEqual(inventory(), before, "Build output inventory");
    for (const file of before) assert.ok(fs.readFileSync(path.join(temp, file)).equals(fs.readFileSync(path.join(root, file))), `Stale build output: ${file}`);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

const browserModule = process.env.HOMEPAGE_PLAYWRIGHT;
test("Chromium at 320px and 390px: rendered assets, menus, denied storage and simulated form responses", {
  skip: browserModule ? false : "Set HOMEPAGE_PLAYWRIGHT to run the browser regression",
  timeout: 120000
}, async () => {
  const { chromium } = await import(path.isAbsolute(browserModule) ? pathToFileURL(browserModule).href : browserModule);
  const executablePath = process.env.HOMEPAGE_CHROMIUM_EXECUTABLE;
  const browser = await chromium.launch(executablePath ? {
    executablePath, args: ["--single-process", "--disable-gpu"]
  } : {});
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: "zh-TW", reducedMotion: "reduce"
    });
    let contactPosts = 0;
    let acknowledge = false;
    const recruitmentPosts = [];
    let stallNextConfig = false;
    let stalledConfig;
    const missing = [];
    await context.addInitScript(() => {
      const setItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === "zg_pending_generate_lead") throw new DOMException("Storage unavailable", "QuotaExceededError");
        return setItem.call(this, key, value);
      };
    });
    await context.addInitScript(() => {
      window.deniedSessionOperations = [];
      Object.defineProperty(window, "sessionStorage", {
        value: {
          getItem() {
            window.deniedSessionOperations.push("read");
            throw new DOMException("Access denied", "SecurityError");
          },
          setItem() {
            window.deniedSessionOperations.push("write");
            throw new DOMException("Access denied", "SecurityError");
          }
        }
      });
      if (new URLSearchParams(location.search).get("ga_internal") === "1") {
        window.deniedLocalOperations = [];
        Object.defineProperty(window, "localStorage", {
          value: {
            getItem(key) {
              if (key === "zg_internal_traffic") window.deniedLocalOperations.push("read");
              throw new DOMException("Access denied", "SecurityError");
            },
            setItem(key) {
              if (key === "zg_internal_traffic") window.deniedLocalOperations.push("write");
              throw new DOMException("Access denied", "SecurityError");
            }
          }
        });
      }
      if (location.pathname === "/tw-creator-recruitment/") {
        const timeout = AbortSignal.timeout.bind(AbortSignal);
        let shortenFirstConfigTimeout = innerWidth === 320;
        AbortSignal.timeout = (duration) => {
          if (shortenFirstConfigTimeout && duration === 10000) {
            shortenFirstConfigTimeout = false;
            return timeout(300);
          }
          return timeout(duration);
        };
        const randomUUID = crypto.randomUUID.bind(crypto);
        window.recruitmentIds = [];
        crypto.randomUUID = () => {
          const id = randomUUID();
          window.recruitmentIds.push(id);
          return id;
        };
      }
    });
    // Fulfil all site requests from disk and FormData/Turnstile responses from local mocks.
    await context.route("**/*", async (request) => {
      const url = new URL(request.request().url());
      if (url.hostname === "challenges.cloudflare.com") {
        return request.fulfill({ contentType: "text/javascript", body: `
          function fixtureWidget(target, compact = false) {
            const iframe = document.createElement("iframe");
            iframe.title = "Local security verification fixture";
            iframe.style.cssText = "display:block;border:0;" + (compact ? "width:150px;height:140px" : "width:300px;height:65px");
            target.append(iframe);
          }
          let verifyRecruitment;
          window.turnstile = {
            reset() { setTimeout(verifyRecruitment, 0); },
            render(selector, options) {
              fixtureWidget(document.querySelector(selector), options.size === "compact");
              verifyRecruitment = () => options.callback("local-fixture");
              verifyRecruitment();
              return "fixture";
            }
          };
          function mountImplicitWidget() {
            const widget = document.querySelector(".cf-turnstile");
            if (widget) fixtureWidget(widget);
          }
          if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountImplicitWidget, { once: true });
          else mountImplicitWidget();
          window.onRecruitTurnstile?.();
        ` });
      }
      if (url.origin !== origin) return request.abort();
      if (url.pathname === "/api/contact" && request.request().method() === "POST") {
        contactPosts++;
        return request.fulfill({ json: { ok: acknowledge } });
      }
      if (url.pathname === "/api/creator-recruitment/config") {
        if (stallNextConfig) {
          stallNextConfig = false;
          stalledConfig = request;
          return;
        }
        return request.fulfill({ json: { enabled: true, policy_version: policyVersion, sitekey: "fixture", started: "fixture" } });
      }
      if (url.pathname === "/api/creator-recruitment/submit") {
        const body = request.request().postDataJSON();
        recruitmentPosts.push(body);
        assert.equal(body.privacy_consent, true);
        assert.equal(body.partner_sharing_consent, false);
        if (recruitmentPosts.length === 1) return request.abort("timedout");
        return request.fulfill({ status: 200, json: { ok: true, receipt: "LOCAL-FIXTURE" } });
      }
      const file = localFile(url);
      if (!fs.existsSync(file)) {
        missing.push(url.pathname);
        return request.fulfill({ status: 404 });
      }
      return request.fulfill(file.endsWith(".mjs") ? { path: file, contentType: "text/javascript" } : { path: file });
    });

    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    const viewport = () => page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth
    }));
    console.log(`Chromium ${browser.version()}, headless, viewport 390 × 844`);
    for (const route of [...routes.slice(0, -1), ...new Set(Object.values(indexAlternates)), ...tiktokRoutes, recruit]) {
      assert.equal((await page.goto(origin + route)).status(), 200, route);
      await page.evaluate(async () => {
        for (const img of document.images) img.loading = "eager";
        await Promise.all([...document.images].map((img) => img.decode()));
      });
      assert.deepEqual(await viewport(), { width: 390, scrollWidth: 390, bodyWidth: 390 }, route);
      const badImages = await page.evaluate(() => [...document.images]
        .filter((img) => Math.abs(Number(img.getAttribute("width")) / Number(img.getAttribute("height")) /
          (img.naturalWidth / img.naturalHeight) - 1) > 0.02).map((img) => img.getAttribute("src")));
      assert.deepEqual(badImages, [], route + " intrinsic aspect ratios");
      if (route in homes) {
        assert.deepEqual(await page.locator(pricingKeys.map((key) => `#pricing [data-i18n="${key}"]`).join(", ")).allTextContents(),
          pricingCopy[homes[route]], route + " rendered pricing");
        const menu = page.locator(".home-menu");
        await menu.click();
        assert.equal(await menu.getAttribute("aria-expanded"), "true");
        assert.equal(await page.locator("#home-navigation [data-lang-link]:visible").count(), 3);
        const activeLocales = await page.locator('#home-navigation [data-lang-link][aria-current="page"]').evaluateAll(
          (links) => links.map((link) => new URL(link.href).pathname));
        assert.deepEqual(activeLocales, route === "/" ? [] : [route]);
        assert.deepEqual(await viewport(), { width: 390, scrollWidth: 390, bodyWidth: 390 }, route + " expanded menu");
        await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
        assert.equal(await menu.evaluate((el) => document.activeElement === el), true);
        const step = page.locator('[data-step-index="1"]');
        await step.focus();
        await page.keyboard.press("Space");
        assert.equal(await step.getAttribute("aria-current"), "step");
        assert.equal(await page.locator("[data-step-detail-title]").textContent(), await step.locator("strong").textContent());
        await page.locator('.hero a[href="#contact-form"]').click();
        assert.equal(new URL(page.url()).hash, "#contact-form");
        await page.locator(".cf-turnstile iframe").waitFor();
        assert.ok(await page.locator(".cf-turnstile").evaluate((el) =>
          el.querySelector("iframe").getBoundingClientRect().right <= el.getBoundingClientRect().right + 1));
      }
      if (allCampaignRoutes.includes(route)) {
        const faq = page.locator("#faq details").first();
        await faq.locator("summary").click();
        assert.equal(await faq.locator("p").isVisible(), true, route);
        assert.deepEqual(await viewport(), { width: 390, scrollWidth: 390, bodyWidth: 390 }, route + " expanded FAQ");
      }
      if (localizedRoutes.includes(route) || wave11Routes.includes(route) || tiktokRoutes.includes(route)) {
        const shareImage = await page.evaluate(async () => {
          const image = new Image();
          image.src = document.querySelector('meta[property="og:image"]').content;
          await image.decode();
          return [image.naturalWidth, image.naturalHeight];
        });
        assert.deepEqual(shareImage, [1200, 630], route + " share image");
      }
      if ([insights, indexAlternates.en, indexAlternates.ja].includes(route)) {
        if (route !== indexAlternates.ja) await page.locator('[data-category="guides"]').click();
        const articles = route === insights ? traditionalRoutes : localizedRoutes.filter((article) => article.startsWith(route));
        for (const articleRoute of articles) {
          assert.equal(await page.locator(`#guides a[href="${articleRoute}"]`).isVisible(), true, articleRoute);
        }
      }
      console.log(`${route} 390px / document 390px / body 390px, assets decoded`);
    }

    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      stallNextConfig = width === 320;
      await page.goto(origin + recruit);
      const applicant = page.locator("#creator-form");
      const apply = applicant.locator("button[type=submit]");
      const name = applicant.locator('[name="name"]');
      await name.fill("本機測試");
      if (width === 320) {
        const retry = page.locator("#retry-config");
        await retry.waitFor({ state: "visible" });
        assert.match(await page.locator("#form-status").textContent(), /逾時/);
        assert.equal(await apply.isDisabled(), true);
        assert.ok(stalledConfig, "The first config request stalled");
        await stalledConfig.abort().catch(() => {});
        await retry.click();
        await retry.waitFor({ state: "hidden" });
        assert.equal(await name.inputValue(), "本機測試");
      }

      const recruitMenu = page.locator("#recruit-menu");
      await recruitMenu.click();
      assert.equal(await recruitMenu.getAttribute("aria-expanded"), "true");
      assert.deepEqual(await viewport(), { width, scrollWidth: width, bodyWidth: width }, "Recruitment expanded menu");
      await page.locator("#recruit-nav a").first().focus();
      await page.keyboard.press("Escape");
      assert.equal(await recruitMenu.getAttribute("aria-expanded"), "false");
      assert.equal(await recruitMenu.evaluate((el) => document.activeElement === el), true);
      await page.locator('.recruit-hero a[href="#application"]').click();
      assert.equal(new URL(page.url()).hash, "#application");
      await page.locator("#recruit-turnstile iframe").waitFor();
      assert.ok(await page.locator("#recruit-turnstile").evaluate((el) => {
        const container = el.getBoundingClientRect();
        const widget = el.querySelector("iframe").getBoundingClientRect();
        return widget.left >= container.left && widget.right <= container.right + 1;
      }));
      assert.deepEqual(await viewport(), { width, scrollWidth: width, bodyWidth: width }, "Recruitment with verification widget");
      assert.deepEqual(await page.evaluate(() => window.deniedSessionOperations), ["read"]);
      assert.equal(await page.evaluate(() => typeof window.zgTrack), "function");
      assert.deepEqual(pageErrors, []);

      if (width === 320) {
        await apply.click();
        await page.locator("#form-errors").waitFor();
        assert.equal(recruitmentPosts.length, 0);
        for (const [field, value] of Object.entries({
          age: "22", email: "test@example.com", social_urls: "https://example.com/creator"
        })) await applicant.locator(`[name="${field}"]`).fill(value);
        for (const [field, label] of Object.entries({
          region: "臺北市", live_experience: "沒有", guild_history: "沒有", current_contract: "沒有"
        })) await applicant.locator(`[name="${field}"]`).selectOption({ label });
        await applicant.locator('[name="platforms"]').first().check();
        await applicant.locator('[name="platforms"][value="尚未經營"]').check();
        await applicant.locator("#add-social").click();
        await applicant.locator("#social_urls-2").fill("http://example.com/insecure");
        await apply.click();
        for (const id of ["platforms", "social_urls-2"]) {
          await page.locator(`#form-errors a[href="#${id}"]`).press("Enter");
          assert.equal(await page.evaluate(() => document.activeElement.id), id);
        }
        await applicant.locator('[name="platforms"][value="尚未經營"]').uncheck();
        await applicant.locator("#social_urls-2").fill("");
        await apply.click();
        assert.equal(recruitmentPosts.length, 0);
        await applicant.locator('[name="privacy_consent"]').check();
        await apply.click();
        await page.waitForFunction(() => document.querySelector("#form-status").textContent.includes("尚未確認收件"));
        assert.equal(await name.inputValue(), "本機測試");
        await apply.click();
        await page.locator("#form-success").waitFor();
        assert.match(await page.locator("#receipt").textContent(), /LOCAL-FIXTURE/);
        assert.deepEqual(await page.evaluate(() => window.recruitmentIds), [recruitmentPosts[0].request_id]);
        assert.equal(recruitmentPosts.length, 2);
        assert.deepEqual(recruitmentPosts[0], recruitmentPosts[1]);
        assert.equal(recruitmentPosts[0].name, "本機測試");
      }
      console.log(`Recruitment ${width}px / document ${width}px / body ${width}px, Turnstile fits, denied sessionStorage raised no page errors`);
    }

    const googleAnalyticsRequests = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (/(^|\.)(googletagmanager|google-analytics)\.com$/.test(url.hostname)) googleAnalyticsRequests.push(url.href);
    });
    await page.goto(origin + "/?ga_debug=1");
    assert.deepEqual(await page.evaluate(() => window.deniedSessionOperations), ["write"]);
    assert.equal(await page.evaluate(() => typeof window.zgTrack), "function");
    assert.ok(googleAnalyticsRequests.some((url) => url.includes("/gtag/js")), "Ordinary traffic requests the GA script");
    console.log("Analytics initialized after sessionStorage write raised SecurityError");

    for (const [route, deniedSessionOperation] of [["/", "write"], [recruit, "read"]]) {
      googleAnalyticsRequests.length = 0;
      await page.goto(origin + route + "?ga_internal=1&ga_debug=1");
      const state = await page.evaluate(async () => {
        await window.zgTrack("acceptance_probe");
        return {
          measurementConfigured: Boolean(window.ZG_GA_MEASUREMENT_ID),
          gtag: typeof window.gtag,
          events: window.dataLayer.filter((event) => ["page_view", "acceptance_probe"].includes(event.event))
            .map((event) => [event.event, event.traffic_type]),
          deniedSessionOperations: window.deniedSessionOperations,
          deniedLocalOperations: window.deniedLocalOperations
        };
      });
      assert.deepEqual(state, {
        measurementConfigured: true,
        gtag: "undefined",
        events: [["page_view", "internal"], ["acceptance_probe", "internal"]],
        deniedSessionOperations: [deniedSessionOperation],
        deniedLocalOperations: ["write"]
      }, route);
      assert.deepEqual(googleAnalyticsRequests, [], route + " internal traffic must not request GA");
      if (route === recruit) assert.equal(new URL(page.url()).search, "", "Recruitment still strips the query");
      console.log(`${route} ga_internal=1 with denied sessionStorage ${deniedSessionOperation} and localStorage write: 0 Google Analytics requests`);
    }

    await page.goto(origin + indexAlternates.ja);
    await page.locator(`main a[href="${tiktokJapanese}"]`).click();
    await page.waitForURL(origin + tiktokJapanese);
    await page.locator('.hero a[href="/en/#contact-form"]').click();
    await page.waitForURL(origin + "/en/#contact-form");
    console.log("Japanese guide index → TikTok service → English inquiry form navigation verified");

    for (const route of Object.keys(homes)) {
      acknowledge = false;
      await page.goto(origin + route);
      const lead = page.locator("#lead-form");
      const submit = lead.locator("[type=submit]");
      const brandName = lead.locator('[name="brand_name"]');
      const email = lead.locator('[name="email"]');
      const target = lead.locator('[name="target_market"]');
      await brandName.fill("   ");
      assert.equal(await brandName.evaluate((el) => el.validity.patternMismatch), true);
      await brandName.fill("Local test");
      await email.fill("invalid@example");
      assert.equal(await email.evaluate((el) => el.validity.patternMismatch), true);
      await email.fill("test@example.com");
      if (route === "/" || route === "/zh-tw/") {
        assert.equal(await target.inputValue(), "台灣");
        await target.selectOption({index:0});
      }
      assert.equal(await target.evaluate((el) => el.validity.valueMissing), true);
      const before = contactPosts;
      await submit.click();
      assert.equal(contactPosts, before);
      await target.selectOption({ index: 1 });
      await submit.click();
      await page.waitForFunction(() => document.querySelector("[data-form-error]").textContent.length > 0);
      assert.equal(contactPosts, before + 1);
      assert.equal(await submit.isEnabled(), true);
      acknowledge = true;
      await submit.click();
      await page.waitForURL(origin + route + "thanks/");
      assert.equal(contactPosts, before + 2);
    }
    console.log("4 contact routes validated required fields, rejected an unacknowledged response and reached the locale thank-you despite denied storage");
    console.log("Recruitment kept inputs and ID through a config timeout and a lost submit response, focused precise error targets, and displayed a simulated replay receipt");
    assert.deepEqual(pageErrors, [], "Uncaught browser errors");
    assert.deepEqual(missing, [], "Local browser requests with missing assets");
  } finally {
    await browser.close();
  }
});
