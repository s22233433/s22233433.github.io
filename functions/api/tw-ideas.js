import {sectors, purposes, areas, channels, strategies} from '../../web-assets/tw-campaign/catalog.js';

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
  const cacheKey=new Request(url.origin+'/api/tw-ideas?v=1&plan='+[sector,goal,area,channel,style,band].join('-'));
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
        {role:'system',content:'你是台灣短影音企劃。用繁體中文台灣用語寫三個不同、可拍攝的題材，分別採用場景、比較、近拍。每行一個題材，含具體開場動作和片尾引導，各 28 到 55 字。只輸出三行，不要前言、編號、標題、空行、網址、品牌、人名、金額、療效或成果保證。'},
        {role:'user',content:[sectors[sector].name,purposes[goal].name,areas[area],channels[channel],strategies[style].name,bands[band],purposes[goal].action].join('，')}
      ],max_tokens:375,temperature:0.55
    });
    const ideas=readIdeas(result);
    if(!ideas)return reply(502,{error:'format'});
    if(cache&&waitUntil)waitUntil(cache.put(cacheKey,Response.json({ideas},{headers:{'Cache-Control':'public,max-age=86400'}})).catch(()=>{}));
    return reply(200,{ideas});
  }catch{return reply(503,{error:'unavailable'})}
}
