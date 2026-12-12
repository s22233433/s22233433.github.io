// Public scenarios only. No private creator identities, fees or account data.
export const sectors = {
  food: {
    name:'餐飲美食',slug:'food-influencer-marketing', title:'餐飲新品上市，從第一口拍到販售門市',
    story:'頂呱呱 POPOCHACHA', picture:'popochacha', label:'食品新品推廣',
    proof:'以韓式泡麵的吃法與口味切入，用生活情境帶出新品特色和活動資訊。',
    creator:'平常分享在地小吃、能把口感和點餐方式講清楚的美食創作者',
    ideas:['午休只有半小時，從排隊到第一口要多久？','同一份新品，獨享和兩人分食各怎麼點？','跟著下班路線找門市，拍出最後點餐時間和外帶方式。'],
    check:'確認販售分店、限定時段、套餐內容與供應數量。'
  },
  drink: {
    name:'手搖飲與咖啡',slug:'taiwan-drink-launch',title:'手搖飲新品行銷｜從試喝到分店導客',
    story:'頂呱呱 POPOCHACHA',picture:'popochacha',label:'相近案例 · 食品新品',
    proof:'以第一口的感受介紹新品。飲料檔期可以延伸為甜度、配料與門市限定喝法的比較。',
    creator:'擅長商圈探店、會交代甜度冰量的飲料與通勤生活創作者',
    ideas:['第一杯怎麼點？拍一支甜度與加料選擇指南。','從捷運站走到門市，沿途帶出限定飲品的取餐時段。','同事試喝兩種搭配，讓觀眾投票下一杯。'],
    check:'列出參與分店、上市區間、建議甜度冰量與售完替代方案。'
  },
  appliance: {
    name:'家電與生活',slug:'consumer-electronics-influencer-marketing',title:'家電門市合作，讓顧客知道到店要試什麼',
    story:'家電門市體驗',picture:'lg-store',label:'家電門市導流',
    proof:'由創作者走進門市操作家電，透過實際使用動作讓消費者理解功能。',
    creator:'會測量居家空間、能在門市說明操作差異的居家生活創作者',
    ideas:['搬家前先量哪三個尺寸？帶著尺寸到門市實際比對。','現場操作一次，把容易忽略的清潔步驟拍出來。','同一個家庭需求，比較兩種使用模式的操作差異。'],
    check:'核對型號、可拍攝的操作、現場展示機和門市預約方式。'
  },
  beauty: {
    name:'美妝與洗護',slug:'beauty-influencer-marketing',title:'美妝洗護實測，從使用情境帶到選購',
    story:'凱夢捲髮棒',picture:'camay',label:'美髮產品實測',
    proof:'從男性日常造型切入，示範髮根與瀏海整理步驟，呈現產品操作方式。',
    creator:'有實際使用情境、能清楚近拍操作流程的髮型師或生活創作者',
    ideas:['早上出門前，如何把產品放進原有的整理步驟？','從通勤回家開始拍，用特寫呈現用量和使用順序。','從藥妝店貨架找到指定品項，再到家中實際示範。'],
    check:'確認可用說法、使用步驟、通路品項與素材授權範圍。'
  },
  gift: {
    name:'伴手禮與節慶禮盒',slug:'taiwan-gift-marketing',title:'節慶禮盒行銷｜企業贈禮與返鄉送禮',
    story:'頂呱呱 POPOCHACHA',picture:'popochacha',label:'相近案例 · 食品開箱',
    proof:'從食品口味與食用情境切入。禮盒可延伸至送禮場合、分食人數與到貨時間。',
    creator:'會比較包裝、份量和送禮場合的選物與家庭生活創作者',
    ideas:['送一位客戶或整間辦公室，如何依分食人數選盒？','返鄉前問家人想吃哪一味，再到門市挑選。','直接開箱確認尺寸、提袋和卡片，示範企業客製詢問流程。'],
    check:'確認預購截止日、最後到貨日、企業訂購量與客製條件。'
  },
  game: {
    name:'遊戲與娛樂',slug:'gaming-influencer-marketing',title:'遊戲活動合作，讓新玩家看懂怎麼參加',
    story:'黎明再現 × 味全龍啦啦隊',picture:'game',label:'遊戲活動推廣',
    proof:'用啦啦隊與遊戲題材連結球迷和玩家，透過 Instagram 與社群素材呈現活動情境。',
    creator:'熟悉玩家社群、能拆解活動規則或實況帶玩的遊戲創作者',
    ideas:['新手第一次參加活動，從哪一個任務開始？','創作者發起一輪挑戰，邀請觀眾一起選擇下一步。','活動倒數前整理參加方式、獎勵與領取期限。'],
    check:'核對活動期間、參加資格、遊戲畫面使用許可及下載連結。'
  }
};
export const purposes={
 launch:{name:'新品上市',kpi:'觀察收藏與分享，再比較各創作者連結帶來的商品頁瀏覽。',action:'帶到購買或活動頁，清楚說明上市日期。',field:'曝光 / 新品上市'},
 store:{name:'門市導客',kpi:'追蹤地圖點擊和預約，另用現場核銷紀錄確認實際來客。',action:'拍出商圈路線、體驗方式與到店誘因，片尾附地圖。',field:'銷售 / 導流'},
 test:{name:'產品實測',kpi:'比較影片完播、具體產品提問與商品頁點擊。',action:'固定拍攝條件，把操作過程與適用限制一起拍清楚。',field:'口碑 / 品牌信任'},
 assets:{name:'廣告素材',kpi:'固定受眾與預算比較各版點擊率及有效詢問成本。',action:'準備兩種影片開場，分別確認剪輯、帳號及廣告投放權利。',field:'內容素材'}
};
export const strategies=[
 {name:'口碑擴散',hint:'分散到不同生活圈，收集多種體驗。',mix:[75,20,5],who:'以在地 KOC 為主，依商圈或使用情境分組。'},
 {name:'均衡搭配',hint:'主題影片搭配多角度的日常分享。',mix:[68,17,15],who:'用主題創作者說明賣點，再搭配生活類 KOC。'},
 {name:'重點曝光',hint:'集中拍攝主力內容，預留媒體預算。',mix:[60,15,25],who:'優先找能完整示範的主力創作者，選出適合加強曝光的影片。'}
];
export const channels=['Instagram Reels','Instagram ＋ Threads','TikTok','YouTube','跨平台'];
export const rights=['僅原帳號發布','廣告授權 1 個月','廣告授權 3 個月','廣告授權 6 個月'];
export const areas=['全台','台北／新北／基隆','桃竹苗','台中／彰化／南投','雲嘉南','高雄／屏東','宜花東／離島'];
export function allocate(total,style,license){
 if(!Number.isSafeInteger(total)||total<1||total>99999999||!strategies[style]||!rights[license])throw Error('請填入 1 到 99,999,999 之間的整數預算。');
 const [production,service,media]=strategies[style].mix;
 const lic=[0,8,14,20][license];
 const pct=[production-lic,service,lic,media];
 const raw=pct.map(p=>total*p/100),values=raw.map(Math.floor);
 const order=[0,1,2,3].sort((a,b)=>(raw[b]-values[b])-(raw[a]-values[a]));
 for(let i=0,n=total-values.reduce((s,v)=>s+v,0);i<n;i++)values[order[i]]++;
 return {values,pct};
}
export function budgetBand(total){return total<50000?0:total<150000?1:total<300000?2:3}
export function photo(s){return '/web-assets/'+(s.picture==='game'?'game-liming-cheer.webp':'home-case-'+s.picture+'.webp')}
