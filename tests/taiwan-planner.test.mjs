import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {onRequest,quotaSql,readIdeas} from '../functions/api/tw-ideas.js';
import {allocate,budgetBand,sectors} from '../web-assets/tw-campaign/catalog.js';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('four categories add up to the full NT$ budget after rounding',()=>{
 for(const n of [1,99,49999,50000,120000,150000,300000,99999999])for(const i of [0,1,2])for(const j of [0,1,2,3]){
  const {values,pct}=allocate(n,i,j);assert.equal(values.reduce((a,b)=>a+b),n);assert.equal(pct.reduce((a,b)=>a+b),100);assert.ok(values.every(x=>Number.isInteger(x)&&x>=0));
  if(!j)assert.equal(values[2],0)
 }
 for(const invalid of [NaN,-1,0,1.2,1e8])assert.throws(()=>allocate(invalid,1,1));
 assert.deepEqual([49999,50000,150000,300000].map(budgetBand),[0,1,2,3]);
});
test('bounded non-personalized AI requests and daily allowance',async()=>{
 const db=new DatabaseSync(':memory:');db.exec(read('migrations/0003_tw_idea_allowance.sql'));
 const response='走到捷運站出口，帶觀眾走進巷子內的店。\n選兩種配料實際比較口感，片尾附分店位置。\n近拍飲料的層次與取餐方式，再帶出地圖。';
 let calls=0;
 const env={FORM_DB:{prepare(sql){assert.equal(sql,quotaSql);return {first:()=>db.prepare(sql).get()}}},AI:{run:async(m,p)=>{calls++;assert.ok(!JSON.stringify(p).includes('example.com'));return {response}}}};
 const valid={sector:'drink',goal:'store',area:3,channel:0,band:1,style:0},origin='https://zhenguocool.com';
 const post=(data,from=origin)=>onRequest({request:new Request(origin+'/api/tw-ideas',{method:'POST',headers:{origin:from,'content-type':'application/json'},body:JSON.stringify(data)}),env});
 assert.equal((await post(valid,'https://example.com')).status,403);
 for(const bad of [{email:'a@example.com'},{sector:'__proto__'},{area:98},{goal:'anything'},{style:-1},{area:[]},{channel:'0'}])assert.equal((await post({...valid,...bad})).status,400);
 assert.equal(calls,0);
 for(let i=1;i<=32;i++){
  const ideas=(await (await post(valid)).json()).ideas;
  assert.equal(ideas.length,3);
  assert.match(ideas[0],/在櫃檯.*開場口白/);
  assert.match(ideas[2],/最近分店的地圖/);
 }
 assert.equal((await post(valid)).status,429);assert.equal(calls,32);
 assert.equal(readIdeas({response:'<script>bad</script>'}),null);
 db.close()
});
test('public assets and all industry entry points exist',()=>{
 const root=read('index.html');
 for(const f of ['index.html','zh-tw/index.html']){
  const h=read(f);assert.equal(h.split('id="tw-plan"').length,2);assert.equal(h.split('id="lead-form"').length,2);
  assert.match(h,/在台灣推新品/);assert.match(h,/id="tw-health"/);assert.match(h,/id="tc-find"/);
 }
 for(const s of Object.values(sectors)){
  assert.ok(root.includes('/services/'+s.slug+'/'));
  const page=read('services/'+s.slug+'/index.html');assert.ok(page.includes('#tw-plan'));assert.ok(page.includes(s.story));
 }
 for(const f of ['brief','review','results','budget'])assert.match(read('web-assets/tw-campaign/'+f+'.csv'),/^\ufeff資料標記/);
});
