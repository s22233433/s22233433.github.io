import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {test} from 'node:test';

const root = path.resolve(import.meta.dirname,'..');
const site = 'https://zhenguocool.com';
const files = fs.globSync('**/index.html',{cwd:root,exclude:['node_modules/**','artifacts/**','workers/**','tests/**','.wrangler/**']});
const pages = files.map(file=>({file,url:'/'+file.slice(0,-10),text:fs.readFileSync(path.join(root,file),'utf8')}));
const hreflangs = html => [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].filter(m=>m[1]!=='x-default').map(m=>new URL(m[2],site).pathname);
test('Published language options link to actual equivalents, with no translated-template leaks',()=>{
 const local = new Set(pages.map(p=>p.url));
 let menus=0;
 for (const {url,text} of pages) {
   if (/^\/(?:zh-tw\/)?services\//.test(url)) assert.doesNotMatch(text,/受众语境、近期内容与/,url);
   if (!text.includes('src="/web-assets/subpage-nav.js"')) continue;
   assert.ok(text.includes('href="/web-assets/subpage.css"'),url);
   const alternates=hreflangs(text);
   if (!alternates.length) continue;
   const controls=[...text.matchAll(/<a [^>]*?href="([^"]+)"[^>]*?data-lang-link=/g)].map(m=>new URL(m[1],site).pathname);
   assert.deepEqual([...controls].sort(),[...alternates].sort(),url);
   for(const href of controls)assert.ok(local.has(href),href);
   menus++;
 }
 assert.ok(menus>=89);
});
const pw=process.env.HOMEPAGE_PLAYWRIGHT;
test('Responsive menu, keyboard, locale links and screen-only quote preview', {skip:!pw,timeout:120000},async()=>{
 const {chromium}=await import(path.isAbsolute(pw)?pathToFileURL(pw).href:pw);
 const browser=await chromium.launch({headless:true,executablePath:process.env.HOMEPAGE_CHROMIUM_EXECUTABLE||undefined});
 const errors=[];
 try {
 const page=await browser.newPage({locale:'zh-TW',viewport:{width:320,height:780},reducedMotion:'reduce'});
 page.setDefaultTimeout(4200);
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{
  const req=route.request(),u=new URL(req.url());
  if(u.origin!==site||req.method()!=='GET'||u.pathname.startsWith('/api/'))return route.abort();
  const file=path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({path:file});
 });
 for(const url of ['/services/food-influencer-marketing/','/en/services/consumer-electronics-influencer-marketing/','/zh-cn/services/influencer-marketing-agency/','/ja/services/tiktok-influencer-marketing/','/en/cases/camay-curling-iron/','/careers/','/services/taiwan-drink-launch/','/zh-tw/thanks/']){
   await page.setViewportSize({width:320,height:780});
   await page.goto(site+url);
   const menu=page.locator('.sub-menu'),nav=page.locator('#sub-navigation');
   assert.ok(await menu.isVisible(),url);
   assert.equal(await nav.isVisible(),false,url);
   assert.ok((await page.locator('header').first().boundingBox()).height<=76,url);
   await menu.click(); assert.ok(await nav.isVisible(),url);
   assert.ok(await nav.locator('a').evaluateAll(links=>links.every(a=>a.getBoundingClientRect().right<=innerWidth&&a.getBoundingClientRect().width>=42&&a.getBoundingClientRect().height>=40)),url);
   await page.keyboard.press('Escape');assert.equal(await nav.isVisible(),false,url);
   assert.ok(await menu.evaluate(b=>b===document.activeElement),url);
   const picker=page.locator('.sub-languages summary');
   const targets=hreflangs(pages.find(p=>p.url===url).text).sort();
   if(targets.length){
     await picker.click();const languages=page.locator('header .language-links a:visible');
     assert.deepEqual((await languages.evaluateAll(links=>links.map(a=>new URL(a.href).pathname))).sort(),targets,url);
     assert.equal(await page.locator('header .language-links [aria-current]').count(),1,url);
     await page.keyboard.press('Escape');assert.equal(await languages.count(),0,url);
   }else assert.equal(await picker.count(),0,url);
   await page.setViewportSize({width:1440,height:870});
   assert.ok(await nav.isVisible(),url);
   assert.equal(await menu.isVisible(),false,url);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url);
 }
 for(const url of ['/mytools/quote-generator/','/mytools/quote-generator/V1/']){
  await page.setViewportSize({width:320,height:820});await page.goto(site+url);
  assert.ok(await page.locator('.paper').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.equal(await page.locator('.paper tbody tr').first().evaluate(el=>getComputedStyle(el).display),'grid');
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('.paper table').evaluate(el=>getComputedStyle(el).display),'table');
  assert.equal(await page.locator('.paper tbody tr').first().evaluate(el=>getComputedStyle(el).display),'table-row');
  await page.emulateMedia({media:'screen'});
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
});
