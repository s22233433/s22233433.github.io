import {sectors,purposes,channels,rights,areas,photo} from '../web-assets/tw-campaign/catalog.js';

export const twCopy = {
 brandSmall:'台灣創作者行銷團隊',heroTitle:'在台灣推新品，找誰拍、怎麼拍？',heroTitleLineOne:'在台灣推新品，',heroTitleLineTwo:'找誰拍、怎麼拍？',
 heroBody:'榛菓幫台灣品牌找合適的 KOL、KOC，從選人、拍攝到上線追蹤。選一個目標，先看案例和預算怎麼分。',
 heroCta:'直接詢問合作',heroSecondary:'看同產業案例',navPain:'預算試算',navContact:'詢問合作',
 metricOneUnit:'在地選人',metricOne:'從門市商圈、生活習慣與受眾所在地找人。',
 signalTitle:'先看合作方向，再決定下一步',signalBody:'用你的檔期與預算，比較口碑擴散、均衡搭配和重點曝光三種做法。',
 painTitle:'找創作者合作，最常卡在哪裡？',painTwoBody:'商品到貨、門市拍攝和審稿時間沒對齊，容易錯過檔期。',
 solutionTitle:'從推薦人選到上線追蹤',solutionBody:'把每一步需要品牌確認的條件列清楚，讓行銷團隊可以安排時程、比價與驗收。',
 servicesTitle:'台灣品牌的網紅行銷服務',servicesBody:'新品上市、門市體驗或素材製作，從台灣受眾出發。需要跨市場合作，也能另外討論。',
 serviceOneTitle:'台灣 KOL／KOC 篩選',serviceOneBody:'依受眾所在區域、內容風格與過往作品，推薦合適的創作者。',serviceOneLi2:'全台及分區合作、商圈探店與跨市場企劃',
 serviceTwoTitle:'合作執行管理',serviceTwoBody:'協調創作者報價、檔期、寄樣、審稿和發布，追蹤每項交付。',
};
const options=items=>Object.entries(items).map(([k,v])=>`<option value="${k}">${v.name??v}</option>`).join('');
const choices=Object.entries(sectors);
const asset='/web-assets/tw-campaign/';
const target=(id,goal='launch')=>`/zh-tw/?industry=${id}&amp;goal=${goal}#tw-plan`;
const image=s=>`<img src="${photo(s)}" width="${s.picture==='game'?1776:930}" height="${s.picture==='game'?1340:600}" loading="lazy" alt="${s.story}">`;
const startGoal={appliance:'store',beauty:'test',drink:'store'};
const homeCases=`<div class="tc-picks" role="group" aria-label="選擇合作目標">
  <button type="button" data-scene="food" aria-pressed="true">新品上市</button>
  <button type="button" data-scene="appliance" aria-pressed="false">門市導客</button>
  <button type="button" data-scene="beauty" aria-pressed="false">產品實測</button></div>`;
const shortcuts=`<a class="button primary" href="#tw-plan" data-track-event="tw_planner_click" data-track-location="hero">試算行銷預算 ↓</a>`;
const plan=`<section id="tw-plan" class="tc" aria-labelledby="tc-title">
<div class="wrap">
 <div class="tc-intro"><div><div class="tc-eyebrow">01　/　CAMPAIGN PLANNER</div><h2 id="tc-title">這筆預算，怎麼分？</h2></div>
 <p>調整合作條件，免費比較三種配置。金額為規劃示例，實際人選、授權與費用依正式報價確認。</p></div>
 <div class="tc-work">
 <div class="tc-inputs">
 <label class="tc-wide">想推廣什麼？<textarea id="tc-brief" maxlength="300" rows="2" placeholder="例如：台中手搖飲推出草莓新品，預算 12 萬，想讓更多人來店。"></textarea></label>
 <button id="tc-extract" type="button" class="tc-under tc-wide">用這段描述帶入條件 ↓</button>
 <label>產業<select id="tc-sector">${options(sectors)}</select></label>
 <label>目標<select id="tc-goal">${options(purposes)}</select></label>
 <label>台灣地區<select id="tc-area">${options(areas)}</select></label>
 <label>主要平台<select id="tc-channel">${options(channels)}</select></label>
 <label>總預算（新台幣）<input type="number" inputmode="numeric" id="tc-amount" required min="1" max="99999999" step="1" value="150000"></label>
 <label>素材使用<select id="tc-rights">${options(rights)}</select></label>
 <p class="tc-wide tc-small" id="tc-note" role="status">預設以 15 萬元示範，可直接修改。描述僅在本機分析，送出詢問前請勿填入機密資料。</p>
 </div>
 <div class="tc-result">
 <div class="tc-summary"><span id="tc-summary"></span><strong id="tc-total"></strong></div>
 <div role="group" aria-label="選擇配置" class="tc-modes"><button type="button" aria-pressed="false">口碑擴散</button><button type="button" aria-pressed="true">均衡搭配</button><button type="button" aria-pressed="false">重點曝光</button></div>
 <div id="tc-split" aria-live="polite"></div>
 <details class="tc-help"><summary>這些金額怎麼算？</summary><p>依所選配置分配總預算。若要投廣，授權 1、3、6 個月分別示範從製作預算移出 8%、14%、20% 的總額。媒體預留可用於品牌自製素材，使用創作者內容投廣須另有授權。比例不是榛菓費率，未估算稅額、交通或寄樣費，也不保證曝光或合作人數。</p></details>
 <button type="button" class="tc-primary" id="tc-plan">看初步提案與三個題材 <span>→</span></button>
 </div></div>
 <section class="tc-output" id="tc-proposal" aria-labelledby="tc-result-title" tabindex="-1" hidden>
 <div class="tc-proposal-head"><div><div class="tc-eyebrow">企劃草案　/　台灣市場</div><h3 id="tc-result-title"></h3></div><button type="button" id="tc-download" class="tc-under">下載企劃摘要 ↓</button></div>
 <div class="tc-columns"><div id="tc-flow"></div><div><h4>三個內容題材</h4><ol id="tc-ideas"></ol><button type="button" id="tc-ai" class="tc-secondary">用 AI 另想三個題材</button><p id="tc-ai-state" class="tc-small" role="status">僅傳送選單條件與預算級距給 Cloudflare Workers AI，不傳描述原文、品牌或聯絡資料。</p></div></div>
 <button type="button" class="tc-primary" id="tc-apply">帶入這份企劃，詢問人選與報價 <span>↓</span></button>
 </section>
 <div id="tc-industries"><h3>看同產業怎麼做</h3><div class="tc-links">${choices.map(([,s])=>`<a href="/services/${s.slug}/" data-track-event="tw_industry_click" data-track-location="planner">${s.name} <span>↗</span></a>`).join('')}</div></div>
</div></section>`;
const resources=`<section class="tc" id="tw-resources"><div class="wrap">
<div class="tc-intro"><div><div class="tc-eyebrow">02　/　BRAND RESOURCES</div><h2>品牌行銷工具箱</h2></div><p>準備找創作者合作？用自己的帳號數據做初步檢查，或下載範本，整理團隊討論需要的資訊。<a class="tc-hub" href="/tools/brand-marketing/" data-track-event="product_click" data-track-location="home-toolkit">查看品牌採購指南與工具 →</a></p></div>
<details id="tw-health"><summary>免費 Instagram 社群健檢</summary>
<p>取同一期間、同類型的近期貼文，填寫下列數據。無須登入或連接帳號，資料只在瀏覽器計算。</p>
<div class="tc-check">${['貼文篇數','總觸及次數','總互動次數','前期每篇平均觸及（選填）'].map((label,i)=>`<label>${label}<input id="tc-n${i}" type="number" min="${i<2?1:0}" max="999999999" step="1" inputmode="numeric" placeholder="${['12','36000','1800','2800'][i]}"></label>`).join('')}</div>
<p class="tc-small">總互動包含按讚、留言、分享與收藏。總觸及請加總各篇數值，可能含重複受眾。</p>
<button type="button" class="tc-primary" id="tc-health">查看健檢與改善建議 <span>→</span></button><p id="tc-health-result" role="status"></p><button id="tc-health-apply" class="tc-under" hidden type="button">帶著健檢結果詢問合作 ↓</button></details>
<h3>免費下載專案範本</h3><p class="tc-small">CSV 格式，可用試算表開啟。內附虛構示例。</p><div class="tc-files">${[['brief','合作需求簡報'],['budget','預算拆分表'],['review','短影音審稿與授權'],['results','成效回收表']].map(([id,n])=>`<a href="${asset}${id}.csv" download="榛菓行銷-${n}.csv" data-file="${id}">${n} <span>↓</span></a>`).join('')}</div></div></section>`;

// The root file is also the input to the locale generator. Drop only our generated
// fragments on the next build, leaving the original templates for other locales.
const mark=text=>'<!--tw:start-->'+text+'<!--tw:end-->';
const legacyHero = `<a class="home-hero-case" href="cases/liming-weiquan-cheer/" data-track-event="case_study_click" data-track-location="hero-featured-case">
          <img src="web-assets/home-modern-liming-1200.webp"
               srcset="web-assets/home-modern-liming-640.webp 640w, web-assets/home-modern-liming-1200.webp 1200w"
               sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 1440px) 44vw, 600px"
               width="1200" height="906" fetchpriority="high" decoding="async" alt="">
          <div class="home-hero-caption">
            <strong data-i18n="gameCaseOneTitle">黎明再現 x 味全龍啦啦隊</strong>
            <span data-i18n="gameCaseOneMeta">台灣市場｜遊戲活動推廣｜Instagram + 社群素材</span>
          </div>
        </a>`;
export const stripTw=html=>html.replace(/<a class="home-hero-case"[^>]*data-tw-featured[\s\S]*?<\/a>/,()=>legacyHero).replace('href="#tw-plan" data-i18n="navPain"', 'href="#pain" data-i18n="navPain"').replace(/<!--tw:start-->[\s\S]*?<!--tw:end-->/g,'');
export function decorateHome(html) {
 const insert=(needle,fragment)=>{if(!html.includes(needle))throw Error('missing homepage slot '+needle);html=html.replace(needle,()=>mark(fragment)+needle)};
 const hero=html.match(/<a class="home-hero-case"[\s\S]*?<\/a>/)?.[0];
 if(!hero)throw Error('Missing hero template');
 html=html.replace(hero,`<a class="home-hero-case" data-tw-featured href="/services/food-influencer-marketing/" data-track-event="case_study_click" data-track-location="hero-featured-case">
          <img src="/web-assets/home-case-popochacha.webp" width="930" height="600" fetchpriority="high" decoding="async" alt="頂呱呱 POPOCHACHA 新品短影音">
          <div class="home-hero-caption"><strong>${sectors.food.story}</strong><span>${sectors.food.proof}</span></div>
        </a>`);
 insert('</head>',`<link rel="stylesheet" href="${asset}planner.css"><script type="module" src="${asset}planner.js?v=20261213-1"></script>`);
 insert('<a href="/tools/" data-track-event="product_click" data-track-location="nav"', '<a href="/tools/brand-marketing/" data-track-event="product_click" data-track-location="home-resources">品牌工具箱</a>');
 insert('<h1>', '<div class="tc-eyebrow">TAIWAN　/　KOL &amp; KOC</div>');
 insert('<div class="hero-actions">',homeCases);
 insert('<a class="button primary" href="#contact-form" data-track-event="quote_request_click" data-track-location="hero"',shortcuts);
 insert('<section id="pain"',plan);
 insert('<section id="pricing">',resources);
 insert('<div class="case-filters"',`<div class="tc-find"><label>搜尋案例 <input type="search" id="tc-find" placeholder="例如：頂呱呱、門市、短影音" maxlength="60"></label><span id="tc-count" role="status"></span></div>`);
 return html.replace('href="#pain" data-i18n="navPain"','href="#tw-plan" data-i18n="navPain"');
}
export const campaignServices={...Object.fromEntries(choices.map(([k,s])=>[s.slug,k])),'taiwan-influencer-marketing':'food','influencer-marketing-agency':'food','influencer-marketing-costs':'food','taiwan-influencer-marketing-costs-2026':'food'};
export function serviceModule(slug){
 const id=campaignServices[slug]; if(!id)return '';
 const s=sectors[id],generic=slug!==s.slug;
 return `<section class="tc-service"><div class="wrap"><div class="tc-example"><div>${image(s)}<p>${s.label}　·　${s.story}</p></div><div><div class="tc-eyebrow">台灣合作案例</div><h2>${generic?'用你的預算規劃台灣創作者合作':s.title}</h2><p>${s.proof}</p><p><strong>拍攝方向示例</strong>　${s.ideas[0]}</p><a href="${generic?'/zh-tw/#tw-plan':target(id,startGoal[id])}" class="tc-primary" data-track-event="tw_planner_click" data-track-location="service">試算預算與規劃題材 →</a></div></div></div></section>`;
}
export function addService(html,slug,locale){
 if(locale.key!=='zh-Hant'||!campaignServices[slug])return html;
 return html.replace('<link rel="stylesheet" href="/web-assets/subpage.css">',m=>`<link rel="stylesheet" href="${asset}planner.css">`+m).replace(/(<section class="hero">[\s\S]*?<\/section>)/,m=>m+serviceModule(slug));
}
