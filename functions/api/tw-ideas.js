import {sectors, purposes, areas, channels, strategies} from '../../web-assets/tw-campaign/catalog.js';

// Pair each generated voice-over with a concrete shot instead of asking the
// model to improvise verifiable product facts, pricing or campaign promises.
const shots={
 food:['拿起第一口，收進咬下去的原音','兩個同事拆開同一份餐點，把份量分到兩個盤子','從公司門口按下計時器，一路拍到餐點上桌'],
 drink:['在櫃檯拍下點單手勢和第一口反應','把不同甜度的兩杯遮住標籤，請朋友盲喝','從門口招牌一路拍到取餐台，最後拉近杯身'],
 appliance:['先用捲尺量出家裡的空位，再比對展示機','同一個家務動作，請兩位家人輪流操作','單手取下常清洗的零件，拍清楚裝回去的步驟'],
 beauty:['從出門前照鏡子的困擾切入','把一次的用量放在指尖，近拍實際操作順序','從門市貨架的產品包裝切換到家裡的梳妝台'],
 gift:['兩手提著禮盒走進玄關，拍下家人第一個伸手拿的口味','打開整盒逐一分給同桌同事，讓鏡頭拍出份數','用俯拍把外盒、提袋和卡片依大小排開'],
 game:['計時拍下新玩家完成第一個任務的過程','在關鍵選擇前停格，邀觀眾先猜結果','剪進兩位朋友遇到同一關卡時的真實反應']
};
const endings={launch:'最後標出上市日與購買入口。',store:'片尾接上最近分店的地圖。',test:'結尾保留完整操作與使用限制。',assets:'另留乾淨畫面，供授權範圍內剪輯。'};
const bands=['小額試拍','小規模合作','多位創作者合作','整合企劃'];
const reply=(status,data)=>Response.json(data,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
const enumIndex=(a,i)=>Number.isInteger(i)&&i>=0&&i<a.length;
const valid=o=>o&&typeof o.sector==='string'&&Object.hasOwn(sectors,o.sector)&&typeof o.goal==='string'&&Object.hasOwn(purposes,o.goal)&&
  enumIndex(areas,o.area)&&enumIndex(channels,o.channel)&&enumIndex(strategies,o.style)&&enumIndex(bands,o.band)&&Object.keys(o).length===6;
export function readIdeas(output){
  const text=(output?.response??output?.choices?.[0]?.message?.content??'');
  if(typeof text!=='string')return null;
  const list=text.split(/\n+/).map(s=>s.replace(/^[\s\d•.、\-＊*①②③()（）]+/,'').trim()).filter(x=>x.length>=9&&x.length<=130);
  if(list.length!==3||new Set(list).size!==3||list.some(s=>!/[一-龥]/.test(s)||/https?:|www\.|[<>@]|保證|治癒|NT\$|百分之百|必定|療效|根治/.test(s)))return null;
  return list;
}
export const quotaSql="INSERT INTO tw_idea_allowance(day,calls) VALUES(date('now'),1) ON CONFLICT(day) DO UPDATE SET calls=calls+1 WHERE calls<32 RETURNING calls";
export async function onRequest({request,env,waitUntil}){
  const url=new URL(request.url);
  if(request.method!=='POST')return reply(405,{error:'method'});
  if(request.headers.get('origin')!==url.origin)return reply(403,{error:'origin'});
  if(!/^application\/json\b/i.test(request.headers.get('content-type')||'')||Number(request.headers.get('content-length'))>480)return reply(400,{error:'input'});
  let o;
  try{const raw=await request.text(); if(raw.length>480)throw Error();o=JSON.parse(raw)}catch{return reply(400,{error:'input'})}
  if(!valid(o))return reply(400,{error:'input'});
  const {sector,goal,area,channel,style,band}=o;
  const cacheKey=new Request(url.origin+'/api/tw-ideas?v=2&plan='+[sector,goal,area,channel,style,band].join('-'));
  const cache=globalThis.caches?.default;
  try{
    const hit=await cache?.match(cacheKey);if(hit)return reply(200,await hit.json());
  }catch{}
  if(!env.AI||!env.FORM_DB)return reply(503,{error:'unavailable'});
  try{
    const used=await env.FORM_DB.prepare(quotaSql).first();
    if(!used)return reply(429,{error:'daily_limit'});
    const result=await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast',{
      messages:[
        {role:'system',content:'你是台灣創作者。替三個分鏡各寫一句自然、讓人想繼續看的第一人稱開場口白。繁體中文，台灣生活用語。每句 12 至 28 字。可對朋友發問，例如「午休剩二十分鐘，這一趟來得及嗎？」。不照抄分鏡，不介紹行銷策略，不用品牌、人名、價格、網址、功效宣稱。每行只有一句口白，三行，不編號。'},
        {role:'user',content:[sectors[sector].name,purposes[goal].name,areas[area],channels[channel],strategies[style].name,bands[band]].join('／')+'\n'+shots[sector].join('\n')}
      ],max_tokens:300,temperature:0.7
    });
    const lines=readIdeas(result);
    if(!lines)return reply(502,{error:'format'});
    const ideas=lines.map((line,i)=>shots[sector][i]+'。開場口白「'+line.replace(/^[「『“"]|[」』”"]$/g,'')+'」'+(i===2?endings[goal]:''));
    if(cache&&waitUntil)waitUntil(cache.put(cacheKey,Response.json({ideas},{headers:{'Cache-Control':'public,max-age=86400'}})).catch(()=>{}));
    return reply(200,{ideas});
  }catch{return reply(503,{error:'unavailable'})}
}
