import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';
import {publicTools,toolReleaseDate,toolVersion} from '../tools/build-public-tools.mjs';
const root=path.resolve(import.meta.dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),base='8a592deca4477920850d6bd732172a19c67bba25',old=f=>execFileSync('git',['show',`${base}:${f}`],{cwd:root,encoding:'utf8'});
assert.equal(publicTools.length,6);const paths=[];
for(const t of publicTools){for(const suffix of ['', 'updates/']){const route=`tools/${t.slug}/${suffix}`,h=read(route+'index.html');paths.push('https://zhenguocool.com/'+route);assert.equal((h.match(/<h1[ >]/g)||[]).length,1);assert.ok(h.includes('rel="canonical" href="https://zhenguocool.com/'+route+'"'));assert.ok(h.includes('content="index,follow"'));assert.equal((h.match(/src="\/web-assets\/analytics.js\?/g)||[]).length,1);assert.ok(h.includes(t.releaseDate||toolReleaseDate));for(const s of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(s[1]);if(!suffix){assert.ok(h.includes('id="tool-feedback-form"'));assert.ok(h.includes(`src="${t.script}?`));assert.doesNotMatch(h,/收款帳號：[^<]*\d{6,}|統編\s*\d{8}|付款二.*48/);assert.ok(!h.includes('cf-turnstile-response'),'Turnstile initializes only when feedback is opened');}for(const m of h.matchAll(/(?:src|href)="(\/[^"?#]*)/g)){const f=m[1].slice(1)+(m[1].endsWith('/')?'index.html':'');assert.ok(fs.existsSync(path.join(root,f)),f);}}}
paths.push('https://zhenguocool.com/privacy/tools/');const current=read('sitemap.xml'),before=old('sitemap.xml');const urls=s=>[...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);assert.deepEqual(urls(current).filter(x=>urls(before).includes(x)),urls(before));for(const url of paths)assert.ok(urls(current).includes(url),url);assert.equal(new Set(urls(current)).size,urls(current).length);
for(const f of ['web-assets/analytics-config.js','mytools/quote-generator/quote.mjs','functions/_lib/form.js','functions/api/contact.js','functions/api/careers.js'])assert.equal(read(f),old(f),f+' frozen');
for (const folder of ['mytools/quote-generator/','mytools/quote-generator/V1/']) {
 const file=folder+'index.html';
 const added='  <link rel="stylesheet" href="/mytools/quote-generator/screen.css" media="screen">\n';
 assert.ok(read(file).includes(added));
 assert.doesNotMatch(read(file),/收款帳號：[^<]*\d{6,}|統編\s*\d{8}|name="ourContact" value="[^"]+"/);
 assert.match(read(file),/name="serviceRate"[^>]+value="0"/);
 assert.ok(read('.assetsignore').includes('mytools/quote-generator/'));
 assert.ok(read('_config.yml').includes('  - mytools/quote-generator'));
 assert.ok(!read('mytools/index.html').includes('/mytools/quote-generator/'));
 assert.ok(read('mytools/index.html').includes('/tools/quotation-generator/'));
 assert.equal(read(folder+'quote.mjs'),old(folder+'quote.mjs'));
}
const hub=read('tools/index.html');assert.equal((hub.match(/class="web-tool-card"/g)||[]).length,6);assert.equal((hub.match(/data-product-card=/g)||[]).length,2);assert.match(read('web-assets/public-tools/common.mjs'),/const formats=new Set/);assert.ok(!read('web-assets/public-tools/common.mjs').includes('...details'));assert.ok(read('workers/tool-feedback/wrangler.jsonc').includes('"workers_dev": false'));
console.log('PASS: six tools + six update pages + privacy, schema, internal quote privacy and unchanged forms/GA config, controlled sitemap and feedback boundary');
