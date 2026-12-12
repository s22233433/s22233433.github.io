import fs from 'node:fs';
import path from 'node:path';
import {subpageAssets} from './subpage-layout.mjs';

export const resourcePath = '/tools/brand-marketing/';
const site = 'https://zhenguocool.com';
const toolsTitle = '品牌行銷工具箱';
const title = '品牌行銷工具箱｜KOL 預算試算、採購與合作範本';
const description = '為品牌行銷與採購團隊整理 KOL 合作流程。比較三種預算配置，下載 Brief、預算、短影音審稿授權與成效回收表，並依需求查看真實案例與合作方式。';
const stages = [
 ['budget','先抓預算','把能動用的錢和已承諾的成本分開。詢價時，分列製作、授權、專案管理和媒體費，避免重複計算。',
  [['年度行銷預算分配','annual-marketing-budget'],['KOL 報價拆解與比價','taiwan-kol-quote-budget-breakdown']], 'budget','預算拆分表'],
 ['brief','寫出合作需求','寫清楚誰會使用產品、想拍什麼情境，以及觀眾看完要做什麼。附上檔期、必拍內容和一位能決定修改的窗口。',
  [['新品上市倒數四週','new-product-launch-plan'],['可複製的合作 Brief','taiwan-influencer-campaign-brief-checklist']], 'brief','合作需求簡報'],
 ['rights','確認使用權','核對原貼文、品牌轉貼、付費投放與改剪各自的使用範圍。把地區、帳號、起訖日及到期處理列入交付清單。',
  [['授權到期與續約清單','influencer-content-license-expiry'],['廣告素材疲乏診斷','ad-creative-fatigue']], 'review','短影音審稿與授權表'],
 ['results','驗收與複盤','逐筆核對上刊網址和素材版本。把平台互動、到站、有效詢價及完成付款分開記錄，沒有回傳的數字先留空。',
  [['結案報告驗收清單','influencer-campaign-close-report-kpi-guide'],['電商營收成長分析','ecommerce-revenue-growth']], 'results','成效回收表']
];
const guideLink = ([label,slug]) => `<a href="/insights/${slug}/" data-track-event="article_index_click" data-track-location="toolkit-guide">${label} ↗</a>`;
export function buildResources(root,version,header) {
 const loc = site+resourcePath;
 const links = [...stages.flatMap(s=>s[3]),['出海先選哪個市場','overseas-market-selection'],['海外市場進入成本','overseas-market-entry-costs']];
 const schema = {'@context':'https://schema.org','@graph':[
  {'@type':'CollectionPage',name:title,description,url:loc,inLanguage:'zh-TW',hasPart:links.map(([name,slug])=>({'@type':'Article',name,url:site+'/insights/'+slug+'/'}))},
  {'@type':'BreadcrumbList',itemListElement:[['榛菓行銷','/zh-tw/'],['工具','/tools/'],[toolsTitle,resourcePath]].map(([name,route],i)=>({'@type':'ListItem',name,position:i+1,item:site+route}))}
 ]};
 const dir=path.join(root,resourcePath);
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}｜榛菓行銷</title><meta name="description" content="${description}"><meta name="robots" content="index, follow"><link rel="canonical" href="${loc}">
<meta property="og:type" content="website"><meta property="og:url" content="${loc}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${site}/web-assets/og-zhenguocool-project-board.webp">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script src="/web-assets/analytics-config.js?v=${version}" defer></script><script src="/web-assets/analytics.js?v=${version}" defer></script>
${subpageAssets}<link rel="stylesheet" href="/web-assets/brand-resources.css"></head>
<body><a class="skip" href="#main">跳至工具箱</a>${header}
<main id="main">
<section class="hero"><div class="wrap resource-intro"><div><div class="eyebrow">BRAND RESOURCES　/　01—04</div>
<h1>品牌行銷工具箱</h1><p>要找創作者，先把預算和交付說清楚。從一份試算開始，或下載採購、審稿和結案用的表格。</p>
<div class="actions"><a class="button primary" href="/zh-tw/#tw-plan" data-track-event="tw_planner_click" data-track-location="toolkit-hero">免費試算合作預算 →</a><a class="button" href="/zh-tw/#tw-health" data-track-event="product_click" data-track-location="toolkit-health">Instagram 社群健檢</a></div></div>
<nav aria-label="採購進度">${stages.map(([id,name],i)=>`<a href="#${id}"><span>0${i+1}</span>${name}<b aria-hidden="true">↓</b></a>`).join('')}</nav></div></section>
<section class="wrap workbook"><div class="book-head"><h2>四份合作範本</h2><p>CSV 格式，可用試算表開啟。每份均附虛構示例，請替換為專案資料。</p></div>
${stages.map(([id,heading,intro,related,file,download],i)=>`<article id="${id}"><span class="num">0${i+1}</span><div><h3>${heading}</h3><p>${intro}</p><div class="reading-links">${related.map(guideLink).join('')}</div></div>
<a class="download" href="/web-assets/tw-campaign/${file}.csv" download="榛菓行銷-${download}.csv" data-track-event="tw_template_download" data-track-location="toolkit-${file}">${download}<span>CSV ↓</span></a></article>`).join('')}
</section>
<section class="wrap abroad"><h2>準備到海外上市？</h2><p>先確認當地能否接單、配送與回覆客服，再決定創作者合作規模。</p><div class="reading-links">${links.slice(-2).map(guideLink).join('')}<a href="/services/overseas-influencer-marketing/">海外行銷服務 ↗</a></div></section>
<section class="talk"><div class="wrap"><h2>帶著專案來討論</h2><p>告訴我們目標市場、檔期和預算範圍。尚未確認的欄位可以先留白。</p><div class="actions"><a class="button primary" href="/zh-tw/#contact-form" data-track-event="quote_request_click" data-track-location="toolkit-contact">詢問人選與報價 →</a><a class="button" href="/zh-tw/#cases" data-track-event="case_study_click" data-track-location="toolkit-cases">看合作案例</a></div></div></section>
</main><footer class="wrap">© 2026 榛菓行銷　<a href="/tools/">全部工具</a>　<a href="/insights/">榛菓筆記</a></footer></body></html>\n`);
 return {loc,priority:'0.85',lastmod:'2026-12-13',alternates:[],noAlternatePadding:true};
}
