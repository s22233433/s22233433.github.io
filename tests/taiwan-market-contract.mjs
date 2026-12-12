import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const slug = "taiwan-influencer-marketing";
const baseline = {
  "index.html": "57af735bef1c7a54b83873fe76ca278549f16a3f965d27594f71f3f6a0580e99",
  "zh-tw/index.html": "c904806ed90ea0dabadec5c1585b59e039ad66deb7907bf7e9367c351b5cc351",
  "zh-cn/index.html": "073a0e2b546abf97a70a56df18f6efe5b764bdf66d2e18223436562a88424363",
  "en/index.html": "dd94a748fd278786433a578395e765d1c1db99f32caa21c971523bc50efa247b"
};
// Traditional Chinese acquisition pages, original Plan B pricing and unchanged EN/ZH-CN pages.
for (const [file, hash] of Object.entries(baseline)) {
  assert.equal(createHash("sha256").update(read(file)).digest("hex"), hash, `${file} must remain unchanged`);
}
for (const prefix of ["", "zh-cn/", "en/"]) {
  const url = `https://zhenguocool.com/${prefix}services/${slug}/`;
  const html = read(`${prefix}services/${slug}/index.html`);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
  assert.deepEqual(graph.find((node) => node["@type"] === "Service").areaServed, ["Taiwan"]);
  const questions = graph.find((node) => node["@type"] === "FAQPage").mainEntity;
  assert.equal(questions.length, 6);
  for (const question of questions) {
    assert.ok(html.includes(question.name), "Schema FAQ must be visible");
    assert.ok(html.includes(question.acceptedAnswer.text), "Schema answer must be visible");
  }
  assert.ok(html.includes(`rel="canonical" href="${url}"`));
  assert.ok(read("sitemap.xml").includes(`<loc>${url}</loc>`));
  const contact = `https://zhenguocool.com/${prefix || "zh-tw/"}#lead-form`;
  assert.equal(html.split(`href="${contact}"`).length - 1, 3);
  assert.match(read(`${prefix || "zh-tw/"}index.html`), /id="lead-form"/);
  assert.match(read(`${prefix || "zh-tw/"}index.html`), /name="messaging_id"/);
  for (const entry of ["china-brands-taiwan-influencer-marketing", "taiwan-kol-koc-selection-guide", "taiwan-influencer-campaign-brief-checklist", "taiwan-influencer-marketing-costs-2026"]) {
    assert.ok(read(`${prefix}insights/${entry}/index.html`).includes(`href="${url}"`));
  }
  assert.ok(read(`${prefix}services/influencer-marketing-agency/index.html`).includes(`href="${url}"`));
  for (const caseSlug of ["camay-curling-iron", "liming-weiquan-cheer"]) {
    assert.ok(html.includes(`href="https://zhenguocool.com/${prefix}cases/${caseSlug}/"`));
    assert.ok(read(`${prefix}cases/${caseSlug}/index.html`).includes(`href="${url}"`));
  }
  assert.ok(!html.includes("korea-kol-goodme"), "Do not present Korean audience work as Taiwan proof");
  assert.equal((html.match(/data-track-location="taiwan-service-case"/g) || []).length, 2);
}
console.log("Taiwan market contract: pass (3 routes, 4 pinned V2 homepages, contextual links and real form anchors)");
