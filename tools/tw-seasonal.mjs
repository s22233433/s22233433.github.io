import {sectors} from '../web-assets/tw-campaign/catalog.js';
import {serviceModule} from './tw-campaign.mjs';
const angles = {
 drink:{
   intro:'想把新品試喝變成實際來店？從參與分店和檔期出發，安排在地創作者拍攝點餐、取餐與第一口的真實體驗。',
   steps:[['先選門市，再看人選','把參與的店按商圈分組。辦公區看午休取餐與團購，學區看放學動線，觀光區看交通與散步路線。確認創作者平常真的在這裡活動。'],
   ['把試喝拍成選擇指南','為每位創作者安排不同問題，例如第一次喝要點幾分糖、限定配料怎麼選、哪家門市有供應。上線前逐項確認品項、售價、優惠和供應時間。'],
   ['區分討論、到店與回購','為各商圈準備不同連結或店內兌換碼。分開整理影片觀看、地圖點擊和門市核銷，避免將線上瀏覽當成來客。']],
   ask:'先提供品項、分店清單、可試喝日期與期望上線日。若部分門市可能提前售完，請附替代方案。',related:'/insights/beverage-kol-marketing-guide/',text:'飲料品牌合作指南'
 },
 gift:{
   intro:'同一款禮盒，企業採購在意交期與客製，返鄉送禮的人在意口味和份量。分開安排創作者和詢問入口，讓兩種客戶都能找到下單資訊。',
   steps:[['企業採購先確認時程','從最晚到貨日倒推客製打樣、審核、寄樣和拍攝。內容拍出禮盒尺寸、實際分量、附卡與配送選項，連結指向企業洽詢窗口。'],
   ['家庭送禮重視開盒體驗','以三代同桌、拜訪親友等情境呈現包裝與分食方式。由創作者說明適合的收禮對象，帶到預購、宅配或門市取貨頁。'],
   ['用兩組結果檢視檔期','企業端追蹤有效詢價、預計盒數和交期；消費端分開看商品頁點擊、折扣碼及訂單。沒有銷售回傳時只報可核對的數據。'.replace('；','。')]],
   ask:'請先準備主推盒型、企業客製條件、可配送地區與最後接單日。若還沒確定走企業或家庭客群，可以先比較兩版內容方向。',related:'/insights/taiwan-influencer-campaign-brief-checklist/',text:'品牌需求準備清單'
 }
};
export function writeSeasonal(fs,path,root,version){
 return Object.entries(angles).map(([id,a])=>{
 const s=sectors[id],loc=`https://zhenguocool.com/services/${s.slug}/`;
 const dir=path.join(root,'services',s.slug);
 const schema={'@context':'https://schema.org','@type':'Service',name:s.title,url:loc,areaServed:'Taiwan',description:a.intro,provider:{'@type':'Organization',name:'榛菓行銷',url:'https://zhenguocool.com/'}};
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.title}｜榛菓行銷</title><meta name="description" content="${a.intro}"><meta name="robots" content="index, follow"><link rel="canonical" href="${loc}">
<meta property="og:title" content="${s.title}｜榛菓行銷"><meta property="og:description" content="${a.intro}"><meta property="og:type" content="website"><meta property="og:url" content="${loc}"><meta property="og:image" content="https://zhenguocool.com/web-assets/og-zhenguocool-campaign-plan.webp">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link rel="stylesheet" href="/web-assets/tw-campaign/planner.css">
<script src="/web-assets/analytics-config.js?v=${version}" defer></script><script src="/web-assets/analytics.js?v=${version}" defer></script></head>
<body class="tc-season"><header><nav class="wrap"><a href="/zh-tw/">榛菓行銷</a><a href="/zh-tw/#contact-form" data-track-event="service_cta_click" data-track-location="nav">詢問合作 ↗</a></nav></header>
<main><section class="tc-cover"><div class="wrap"><div class="tc-eyebrow">TAIWAN　/　${s.name}</div><h1>${s.title}</h1><p>${a.intro}</p><a class="tc-primary" href="/zh-tw/?industry=${id}&amp;goal=${id==='drink'?'store':'launch'}#tw-plan" data-track-event="tw_planner_click" data-track-location="hero">規劃我的合作預算 →</a></div></section>
<section class="wrap tc-steps"><h2>合作如何安排？</h2>${a.steps.map(([title,body],i)=>`<article><h3>0${i+1}　${title}</h3><p>${body}</p></article>`).join('')}</section>
${serviceModule(s.slug)}
<section class="wrap tc-steps"><h2>開始前要準備什麼？</h2><p>${a.ask}</p><a class="tc-primary" href="/zh-tw/?industry=${id}#contact-form" data-track-event="service_cta_click" data-track-location="final">詢問合作時程 →</a><p><a href="${a.related}">${a.text}</a>　·　<a href="/services/food-influencer-marketing/">食品行銷服務</a></p></section></main>
<footer class="wrap">© 榛菓行銷有限公司　ZhenguoCool</footer></body></html>`);
 return {loc,priority:'0.78',alternates:[]};
 });
}
