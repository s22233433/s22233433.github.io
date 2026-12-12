import {test} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {onRequest} from '../functions/_middleware.js';
const root=path.resolve(import.meta.dirname,'..');
const origin='https://zhenguocool.com';
const read=route=>fs.readFileSync(path.join(root,route,'index.html'),'utf8');
const slugs=['annual-marketing-budget','new-product-launch-plan','overseas-market-selection','overseas-market-entry-costs','ad-creative-fatigue','ecommerce-revenue-growth'];
const site=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const routes=Array.from(site.matchAll(/<loc>(.*?)<\/loc>/g),m=>new URL(m[1]).pathname);
const originURL=u=>new URL(u,origin);

test('Former quote paths redirect to a blank public tool and no legacy source is served',async()=>{
 for(const suffix of ['','/','/index.html','/V1/','/V1/index.html','/quote.mjs','/V1/quote.mjs','/screen.css']){
  const r=await onRequest({request:new Request(origin+'/mytools/quote-generator'+suffix),next:()=>new Response('public')});
  if(suffix.endsWith('.mjs')||suffix.endsWith('.css'))assert.equal(r.status,404);
  else{assert.equal(r.status,302);assert.equal(r.headers.get('location'),origin+'/tools/quotation-generator/')}
 }
});
test('All published pages keep internal links, fragment targets, localized contact links and case paths',()=>{
 const pages=new Map(routes.map(u=>[u,read(u)]));
 for(const [source,doc]of pages){
  const prefix=source.match(/^\/(en|zh-cn)\//)?.[0];
  for(const [,tag,href] of doc.matchAll(/(<a\b[^>]*?\bhref="([^"]+)"[^>]*>)/g)){
   const target=new URL(href.replaceAll('&amp;','&'),origin+source);
   if(target.origin!==origin)continue;
   if(target.pathname.endsWith('.csv')){assert.ok(fs.existsSync(path.join(root,target.pathname)));continue}
   const info=source+' → '+href;
   assert.ok(pages.has(target.pathname),info);
   if(target.hash)assert.ok(pages.get(target.pathname).includes('id="'+decodeURIComponent(target.hash.slice(1))+'"'),info);
   if(prefix&&['#contact-form','#lead-form','#cases'].includes(target.hash))assert.equal(target.pathname,prefix,info);
   if(prefix&&target.pathname.startsWith('/cases/')&&!tag.includes('data-lang-link'))assert.fail(info);
   if(tag.includes('data-track-location="guide-contact"'))assert.ok(tag.includes('data-track-event="article_cta_click"'),info);
  }
 }
});
test('Decision guides, templates and service paths are discoverable in both directions',()=>{
 const hub=read('/tools/brand-marketing/');
 for(const entry of ['/','/zh-tw/','/insights/','/tools/'])assert.ok(read(entry).includes('/tools/brand-marketing/'),entry);
 for(const slug of slugs){
  const u='/insights/'+slug+'/',guide=read(u);
  assert.ok(routes.includes(u)&&hub.includes(u)&&read('/insights/').includes(u),u);
  assert.ok(guide.includes('data-track-location="guide-action"'));
  assert.ok(guide.includes('data-track-location="guide-contact"'));
  assert.ok(guide.includes('href="/tools/brand-marketing/"'));
  assert.match(guide,/class="table-scroll"[^>]*tabindex="0"/);
 }
 for(const name of ['budget','brief','review','results'])assert.ok(hub.includes('/tw-campaign/'+name+'.csv'));
});

const modulePath=process.env.HOMEPAGE_PLAYWRIGHT;
test('390px with tracking blocked: real taps, localized market, preserved plan and filtered case', {skip: !modulePath,timeout:90000},async()=>{
 const {chromium}=await import(path.isAbsolute(modulePath)?pathToFileURL(modulePath).href:modulePath);
 const browser=await chromium.launch({headless:true,executablePath:process.env.HOMEPAGE_CHROMIUM_EXECUTABLE||undefined});
 try{
  const page=await browser.newPage({locale:'zh-TW',isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(6000);
  await page.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.origin!==origin||r.request().method()!=='GET'||u.pathname.startsWith('/api/'))return r.abort();
   const f=path.resolve(root,'.'+u.pathname+(u.pathname.endsWith('/')?'index.html':''));
   if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return r.abort();
   return r.fulfill({path:f});
  });
  const tap=async selector=>page.locator(selector).first().tap();
  const value=selector=>page.locator(selector).inputValue();
  for(const [source,selector,dest,market] of [
    ['/services/taiwan-drink-launch/','main a.tc-primary','/zh-tw/?industry=drink&goal=store#tw-plan','台灣'],
    ['/services/taiwan-gift-marketing/','a[href*="gift#contact-form"]','/zh-tw/?industry=gift#contact-form','台灣'],
    ['/services/japan-influencer-marketing/','.hero .primary','/zh-tw/?market=jp#contact-form','日本'],
    ['/zh-cn/services/korea-influencer-marketing/','.hero .primary','/zh-cn/?market=kr#contact-form','韓國'],
    ['/en/services/kol-marketing/','.hero .primary','/en/#contact-form',''],
    ['/insights/annual-marketing-budget/','[data-track-location="guide-contact"]','/zh-tw/#contact-form','台灣'],
    ['/tools/brand-marketing/','a[href$="#tw-health"]','/zh-tw/#tw-health','台灣']
  ]){
   await page.goto(origin+source);await tap(selector);await page.waitForURL(originURL(dest).href);await page.waitForLoadState('load');
   assert.equal(await value('[name=target_market]'),market,source);
   if(dest.endsWith('#tw-health'))assert.ok(await page.locator('#tc-n0').isVisible());
  }
  await page.goto(origin+'/');
  assert.equal(await page.locator('[data-case-tags]:visible').count(),3);
  await tap('.case-more');assert.equal(await page.locator('[data-case-tags]:visible').count(),15);
  await tap('[data-scene="beauty"]');await tap('.hero a[href="#cases"]');
  assert.equal(await page.locator('[data-case-filter][aria-pressed=true]').getAttribute('data-case-filter'),'beauty');
  assert.equal(await page.locator('[data-case-tags]:visible:not([data-case-tags~=beauty])').count(),0);
  await page.locator('[name=message]').fill('請保留原文');
  await page.locator('#tc-amount').fill('120000');await tap('#tc-plan');await tap('#tc-apply');
  await tap('.tc-case:visible');
  await tap('#tw-health summary');
  for (const [i,v]of ['10','30000','1500'].entries())await page.locator('#tc-n'+i).fill(v);
  await tap('#tc-health');await tap('#tc-health-apply');
  const msg=await value('[name=message]');
  for(const text of ['120,000','請保留原文','【案例詢問】','5.00%'])assert.ok(msg.includes(text),text);
  await page.locator('#tc-amount').fill('160000');await tap('#tc-plan');await tap('#tc-apply');
  const revised=await value('[name=message]');assert.ok(!revised.includes('120,000')&&revised.includes('160,000')&&revised.includes('【案例詢問】'));
  await page.getByRole('button',{name:'移除案例'}).tap();
  assert.ok(!(await value('[name=message]')).includes('【案例詢問】'));
  assert.ok((await value('[name=message]')).includes('5.00%'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
});
