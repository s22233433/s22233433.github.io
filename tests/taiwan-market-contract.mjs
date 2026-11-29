import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const slug = "taiwan-influencer-marketing";
const baseline = {
  "index.html": "6b55060bf8d517f81921c6f24f7a56612860cf01018533c1ed70b6b9fc4d59db",
  "zh-tw/index.html": "3f62d703a5c598196f169162c2333140375ebb75f7f1927306f7720d6cbdccce",
  "zh-cn/index.html": "d6eb6162d33b805811400a3d30dd81bfe7c67ddb078ecbb4bdd05d31af9e14de",
  "en/index.html": "429639beaf483bffc340a9e8ea71fe23ee94b4bd465d99a54b0a397b3d2216d1"
};
// V2 homepage hashes after the A3-Part 1 source and generated output update.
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
