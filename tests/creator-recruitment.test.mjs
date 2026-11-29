import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';
import {DatabaseSync} from 'node:sqlite';
import {createHmac} from 'node:crypto';
import worker,{csvCell,purgeExpired} from '../workers/creator-recruitment/index.mjs';
import {validate,fields,policyVersion} from '../web-assets/recruitment/contract.mjs';
import {onRequest as gateway} from '../functions/api/creator-recruitment/[[path]].js';
import {fixture} from './recruitment-fixture.mjs';
import {recruitment} from '../tools/recruitment-config.mjs';
const f=await fixture(),{env,sqlite}=f;
const config=()=>new Request('https://recruitment.internal/public/config');
const pub=(body,ip='1.2.3.4',origin='https://zhenguocool.com')=>new Request('https://recruitment.internal/public/submit',{method:'POST',headers:{origin,'content-type':'application/json','CF-Connecting-IP':ip},body:JSON.stringify(body)});
const admin=async(path,method='GET',body,claims={})=>new Request('https://staff.zhenguocool.com/creator-recruitment/api/'+path,{method,headers:{origin:'https://staff.zhenguocool.com','content-type':'application/json','Cf-Access-Jwt-Assertion':await f.jwt(claims)},...(body?{body:JSON.stringify(body)}:{})});
try{
 const sample=f.sample();assert.deepEqual(validate(sample).errors,{});
 for(const phone of ['0912-345-678','+886 912 345 678','(02) 2345-6789','+886 (2) 2345 6789','089-123456','234-5678',''])assert.equal(validate({...sample,phone}).errors.phone,undefined,phone);
 for(const phone of ['+() --','12-3456','09+12 345 678','123CALL'])assert.ok(validate({...sample,phone}).errors.phone,phone);
 const migration=fs.readFileSync('migrations/0002_creator_recruitment.sql','utf8');
 assert.equal(migration,fs.readFileSync('workers/creator-recruitment/schema.sql','utf8'));
 const freshDb=new DatabaseSync(':memory:');
 try{
  const freshEnv={...env,DB:{prepare(sql){
   const statement=freshDb.prepare(sql);
   const bind=(...values)=>({
    first:async()=>statement.get(...values),
    run:async()=>({meta:statement.run(...values)})
   });
   return {...bind(),bind};
  }}};
  const freshConfig=()=>worker.fetch(config(),freshEnv);
  const assertClosed=async(label)=>{
   const response=await freshConfig();
   assert.equal(response.status,503,label);
   assert.deepEqual(await response.json(),{ok:false,enabled:false,message:'招募表單尚未就緒，請稍後再試。'},label);
   const submit=await worker.fetch(pub(f.sample()),freshEnv);
   assert.equal(submit.status,503,label);
   assert.deepEqual(await submit.json(),{ok:false,message:'招募表單尚未就緒，請稍後再試。'},label);
  };
  freshDb.exec(fs.readFileSync('migrations/0001_form_submissions.sql','utf8'));
  await assertClosed('missing recruitment schema');
  freshDb.exec(migration);
  freshDb.exec(migration);
  const available=await freshConfig();
  assert.equal(available.status,200);
  assert.equal((await available.json()).enabled,true);
  const faults=[
   ...['creator_applications','creator_rate_limits','creator_audit'].map(table=>'DROP TABLE '+table),
   ...['creator_status_audit','creator_delete_audit'].map(trigger=>'DROP TRIGGER '+trigger),
   'ALTER TABLE creator_audit RENAME COLUMN actor TO legacy_actor'
  ];
  for(const fault of faults){
   freshDb.exec('SAVEPOINT partial_schema');
   try{
    freshDb.exec(fault);
    await assertClosed(fault);
    for(const table of ['creator_applications','creator_rate_limits','creator_audit']){
     if(fault!=='DROP TABLE '+table)assert.equal(freshDb.prepare('SELECT COUNT(*) AS n FROM '+table).get().n,0,fault);
    }
   }finally{freshDb.exec('ROLLBACK TO partial_schema; RELEASE partial_schema');}
  }
  assert.equal((await worker.fetch(pub(f.sample()),freshEnv)).status,201);
 }finally{freshDb.close();}
 for(const bad of [{age:'17'},{age:''},{age:'18.5'},{age:121},{email:'111@111'},{region:'unknown'},{privacy_consent:false},{partner_sharing_consent:true},{policy_version:'old'},{social_urls:['javascript:alert(1)']},{social_urls:['https://user:pass@example.com']},{platforms:['尚未經營','Instagram']},{notes:'x'.repeat(2001)},{passport:'not-allowed'},{guild_history:''},{days_per_week:8}])assert.ok(Object.keys(validate({...sample,...bad}).errors).length,JSON.stringify(bad));
 for(const e of [{ENABLED:'false'},{RATE_SALT:''},{APPROVED_POLICY_VERSION:''},{RETENTION_DAYS:'0'},{TURNSTILE_SECRET:''}])assert.equal((await worker.fetch(pub(sample),{...env,...e})).status,503);
 assert.equal((await worker.fetch(pub(sample,'1','https://evil.example'),env)).status,403);
 assert.equal((await worker.fetch(pub({...sample,website:'bot'}),env)).status,422);
 assert.equal((await worker.fetch(pub({...sample,started:f.start(String(Date.now()))}),env)).status,422);
 assert.equal((await worker.fetch(pub({...sample,started:'forged'}),env)).status,422);
 assert.equal((await worker.fetch(pub({...sample,turnstile_token:'bad'}),env)).status,403);
 let r=await worker.fetch(pub(sample),env);assert.equal(r.status,201);const {receipt}=await r.json();
 const row=sqlite.prepare('SELECT * FROM creator_applications WHERE id=?').get(receipt);assert.equal(row.privacy_consent,1);assert.equal(row.partner_sharing_consent,0);assert.equal(row.policy_version,policyVersion);assert.equal(row.source_page,'https://zhenguocool.com/tw-creator-recruitment/');assert.equal(row.consent_at,row.submitted_at);assert.equal(Date.parse(row.expires_at)-Date.parse(row.submitted_at),180*86400000);
 assert.equal((await worker.fetch(pub(sample),env)).status,200);assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_applications').get().n,1);
 for(let i=0;i<20;i++)await worker.fetch(pub({...f.sample(),turnstile_token:'bad'},'rate-test'),env);
 const expiredStart=f.start(String(Date.now()-7201000));
 assert.equal((await worker.fetch(pub({...f.sample(),started:expiredStart},'rate-test'),env)).status,422);
 assert.equal((await worker.fetch(pub(f.sample(),'rate-test'),env)).status,429);
 const replay=await worker.fetch(pub({...sample,started:expiredStart,turnstile_token:'spent'},'rate-test'),env);
 assert.equal(replay.status,200);
 assert.deepEqual(await replay.json(),{ok:true,receipt,replayed:true});
 assert.equal((await worker.fetch(pub({...sample,name:'changed',started:expiredStart},'rate-test'),env)).status,409);
 assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_applications').get().n,1);
 sqlite.exec('SAVEPOINT legacy_phone');
 try{
  const legacy={...sample,phone:'------'};
  const legacyHash=createHmac('sha256',env.RATE_SALT).update(JSON.stringify({data:validate(legacy).data,policyVersion,privacy:true,sharing:false})).digest('hex');
  sqlite.prepare('UPDATE creator_applications SET request_hash=? WHERE id=?').run(legacyHash,receipt);
  const legacyReplay=await worker.fetch(pub(legacy),env);
  assert.equal(legacyReplay.status,200);
  assert.equal((await legacyReplay.json()).receipt,receipt);
  assert.equal((await worker.fetch(pub({...legacy,request_id:crypto.randomUUID()}),env)).status,422);
 }finally{sqlite.exec('ROLLBACK TO legacy_phone; RELEASE legacy_phone');}
 assert.equal((await worker.fetch(pub({...sample,name:'changed'}),env)).status,409);
 assert.equal((await worker.fetch(pub({...sample,request_id:crypto.randomUUID()}),env)).status,409);
 const other={...f.sample(),email:'parallel@example.com'};const results=await Promise.all([worker.fetch(pub(other,'2'),env),worker.fetch(pub(other,'2'),env)]);assert.ok(results.every(r=>[200,201].includes(r.status)));assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_applications WHERE email=?').get(other.email).n,1);
 assert.equal((await worker.fetch(new Request('https://staff.zhenguocool.com/creator-recruitment/'),env)).status,403);
 assert.equal((await worker.fetch(await admin('applications','GET',null,{email:'not-owner@example.com'}),env)).status,403);
 assert.equal((await worker.fetch(await admin('applications','GET',null,{aud:['wrong']}),env)).status,403);
 assert.equal((await worker.fetch(await admin('applications','GET',null,{exp:0}),env)).status,403);
 const forged=await admin('applications');forged.headers.set('Cf-Access-Jwt-Assertion','forged');assert.equal((await worker.fetch(forged,env)).status,403);
 r=await worker.fetch(await admin('applications?region='+encodeURIComponent('臺北市')+'&from=2020-01-01&to=2099-01-01'),env);const list=await r.json();assert.equal(list.items.length,2);assert.ok(!('email_key' in list.items[0]));assert.equal((await worker.fetch(await admin('applications?from=2026-02-31'),env)).status,422);
 const patch={revision:0,status:'面談中',internal_notes:'內部測試備註 <img onerror=alert(1)>'};assert.equal((await worker.fetch(await admin('applications/'+receipt,'PATCH',patch),env)).status,200);assert.equal((await worker.fetch(await admin('applications/'+receipt,'PATCH',patch),env)).status,409);assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_audit').get().n,1);
 const csrf=await admin('applications/'+receipt,'DELETE',{revision:1,confirm:receipt});csrf.headers.set('origin','https://evil.example');assert.equal((await worker.fetch(csrf,env)).status,403);
 assert.equal((await worker.fetch(await admin('export'),{...env,CSV_ENABLED:'false'})).status,403);r=await worker.fetch(await admin('export'),env);assert.equal(r.status,200);assert.match(await r.text(),/本機測試申請/);
 for(const value of ['=SUM(A1)','+1','-cmd','@cmd',' \t=1','\n=1'])assert.ok(csvCell(value).startsWith('"\''),value);assert.equal(csvCell('a"b'),'"a""b"');
 assert.equal((await worker.fetch(await admin('applications/'+receipt,'DELETE',{revision:1,confirm:'wrong'}),env)).status,422);
 assert.equal((await worker.fetch(await admin('applications/'+receipt,'DELETE',{revision:1,confirm:receipt}),env)).status,200);assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_audit').get().n,0);
 sqlite.prepare('UPDATE creator_applications SET expires_at=?').run('2000-01-01T00:00:00.000Z');assert.equal((await(await worker.fetch(await admin('applications'),env)).json()).items.length,0);assert.equal(await purgeExpired(env),1);assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_applications').get().n,0);
 for(const email of ['renew@example.com','expired@example.com'])assert.equal((await worker.fetch(pub({...f.sample(),email},'expiry-test'),env)).status,201);
 sqlite.prepare('UPDATE creator_applications SET expires_at=?').run('2000-01-01T00:00:00.000Z');
 sqlite.prepare('INSERT INTO creator_rate_limits (key,count,expires_at) VALUES(?,?,?)').run('expired-key',1,0);
 assert.equal((await worker.fetch(pub({...f.sample(),email:'renew@example.com'},'expiry-test'),env)).status,201);
 assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_applications').get().n,2);
 assert.ok(sqlite.prepare('SELECT key FROM creator_rate_limits WHERE key=?').get('expired-key'));
 await worker.scheduled({},env);
 assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM creator_applications').get().n,1);
 assert.equal(sqlite.prepare('SELECT key FROM creator_rate_limits WHERE key=?').get('expired-key'),undefined);
 const failedDb={prepare(){throw Error('db_unavailable');}};assert.equal((await worker.fetch(pub(f.sample()),{...env,DB:failedDb})).status,503);
 const gatewayConfig=service=>gateway({request:new Request('https://zhenguocool.com/api/creator-recruitment/config'),env:{CREATOR_RECRUITMENT:service},params:{path:['config']}});
 for(const [service,status] of [[undefined,503],[{fetch:async()=>{throw Error('upstream down');}},502],[{fetch:async()=>new Response('<html>Unavailable</html>',{status:503})},502],[{fetch:async()=>Response.json({ok:false},{status:503})},502]]){
  const response=await gatewayConfig(service);
  assert.equal(response.status,status);
  assert.match(response.headers.get('content-type'),/^application\/json/);
  const body=await response.json();
  assert.equal(body.ok,false);assert.equal(body.enabled,false);assert.ok(body.message);
 }
 const propagated=await gatewayConfig({fetch:()=>worker.fetch(config(),{...env,DB:failedDb})});
 assert.equal(propagated.status,503);
 assert.deepEqual(await propagated.json(),{ok:false,enabled:false,message:'招募表單尚未就緒，請稍後再試。'});
 for(const enabled of [undefined,true,'false']){
  const message='上游暫停收件';
  const response=await gatewayConfig({fetch:()=>Response.json({ok:false,enabled,message},{status:503})});
  assert.equal(response.status,503);
  assert.deepEqual(await response.json(),{ok:false,enabled:false,message});
 }
 const malformedSuccess=await gatewayConfig({fetch:()=>Response.json({ok:true,enabled:false})});
 assert.equal(malformedSuccess.status,502);
 assert.deepEqual(await malformedSuccess.json(),{ok:false,enabled:false,message:'招募表單服務暫時無法連線，請稍後再試。'});
 const configWrongMethod=await gateway({request:new Request('https://zhenguocool.com/api/creator-recruitment/config',{method:'POST'}),env:{},params:{path:['config']}});
 assert.equal(configWrongMethod.status,405);
 assert.deepEqual(await configWrongMethod.json(),{ok:false,enabled:false,message:'不支援的招募表單請求。'});
 assert.equal((await gateway({request:new Request('https://zhenguocool.com/api/creator-recruitment/applications'),env:{},params:{path:['applications']}})).status,405);
 const bridged=await gateway({request:new Request('https://zhenguocool.com/api/creator-recruitment/submit',{method:'POST',headers:{origin:'https://zhenguocool.com','content-type':'application/json','CF-Connecting-IP':'bridge-test'},body:JSON.stringify({...f.sample(),email:'bridge@example.com'})}),params:{path:['submit']},env:{CREATOR_RECRUITMENT:{fetch:r=>worker.fetch(r,env)}}});assert.equal(bridged.status,201,'real streamed Pages-to-Worker bridge');
 const html=fs.readFileSync('tw-creator-recruitment/index.html','utf8');assert.match(html,/index,follow,max-image-preview:large/);assert.doesNotMatch(html,/noindex/);assert.equal((html.match(/<h1[> ]/g)||[]).length,1);assert.match(html,/Douyin ≠ 國際版 TikTok/);for(const [key] of fields)assert.ok(html.includes('name="'+key+'"'),key);assert.match(html,/name="partner_sharing_consent" disabled/);assert.doesNotMatch(html,/name="privacy_consent"[^>]*checked/);assert.doesNotMatch(html,/JobPosting|5000名|四星公會/);assert.ok(fs.readFileSync('sitemap.xml','utf8').includes('/tw-creator-recruitment/'));
 assert.doesNotMatch(fs.readFileSync('web-assets/recruitment/form.mjs','utf8'),/localStorage|sessionStorage|generate_lead/);
 assert.equal(recruitment.privacyController,'榛菓行銷有限公司');
 const guideRoute='/insights/taiwan-livestream-creator-guide/';
 const guide=fs.readFileSync('.'+guideRoute+'index.html','utf8');
 const canonical='https://zhenguocool.com'+guideRoute;
 const sitemap=fs.readFileSync('sitemap.xml','utf8');
 assert.equal(sitemap.split('<loc>'+canonical+'</loc>').length,2);
 assert.ok(guide.includes('rel="canonical" href="'+canonical+'"'));
 assert.doesNotMatch(guide,/hreflang=|noindex|JobPosting/);
 assert.match(guide,/href="\/tw-creator-recruitment\/"/);
 assert.ok(html.includes('href="'+guideRoute+'"'));
 for(const page of ['insights/index.html','insights/tiktok-search-topic-workshop/index.html']){
  assert.ok(fs.readFileSync(page,'utf8').includes('href="'+guideRoute+'"'),page+' guide discovery');
 }

 const restricted=new RegExp(['WJ'+' STARS','無界星'+'馳','wj-'+'stars','studio-'+'scenario','tier-badge','25,000','45%','50%','草案','尚未公開招募','待審核'].join('|'));
 assert.doesNotMatch(html,restricted);
 assert.match(html,/180 天/);assert.match(html,/每日排程/);assert.match(html,/直播新手/);assert.match(html,/申請編號/);
 assert.match(html,/<dt>匯出 CSV 副本<\/dt><dd>[^<]*限制存取[^<]*期限屆滿[^<]*撤回申請[^<]*刪除/);
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 assert.equal(schemas.length,1);const graph=schemas[0]['@graph'];assert.ok(graph.find(s=>s['@type']==='WebPage').url.endsWith('/tw-creator-recruitment/'));assert.equal(graph.find(s=>s['@type']==='FAQPage').mainEntity.length,9);
 for(const file of ['index.html','zh-tw/index.html','zh-cn/index.html','en/index.html','careers/index.html'])assert.ok(fs.readFileSync(file,'utf8').includes('/tw-creator-recruitment/'),file+' registration link');
 for(const file of ['functions/_lib/form.js','functions/api/careers.js','functions/api/contact.js'])assert.equal(fs.readFileSync(file,'utf8'),execFileSync('git',['show','HEAD:'+file],{encoding:'utf8'}),file+' unchanged');
 console.log('PASS: GET config and POST submit returned 503 for missing tables, triggers and required columns, with zero writes; complete schema returned 201; migration and receipt replay verified');
 console.log('PASS: Pages gateway normalized every config error to ok:false, enabled:false and message; supported Taiwan phone formats and CSV copy notice verified');
 console.log('PASS: validation, real SQLite persistence, consent, replay/concurrency, duplicates, rate limits, fail-closed, JWT/owner/CSRF, filters, revision, CSV safety, deletion/expiry, public SEO, partner-material exclusion and existing-form preservation');
}finally{f.close();}
