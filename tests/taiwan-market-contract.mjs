import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const slug = "taiwan-influencer-marketing";
const baseline = {
  "index.html": "8d6f41da18c6653576182c6533b02cb100913e9e9300f6c3ed83383ecb850cbe",
  "zh-tw/index.html": "465d4d1ca7582ae0ac4e2794e971979e884a7fc30bf3e3e504c7a72f451f5532",
  "zh-cn/index.html": "fee7812b164ee16a0a21e6c273d051dd6b0f921a4d1701a4d92b941abf896851",
  "en/index.html": "578f853d0c3eeb8a2601073d8c665400e5ffca51c45bce15df28eebfc6d6a29e"
};
// Approved V2 homepage hashes.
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
console.log("Taiwan market contract: pass (3 routes, 4 unchanged homepages, contextual links and real form anchors)");
