import {sectors,purposes,channels,rights,areas,strategies,allocate,budgetBand,photo} from './catalog.js';
const $=id=>document.getElementById(id);
const select=sel=>document.querySelector(sel);
const track=(name,data={})=>window.zgTrack?.(name,data);
const cash=n=>'NT$'+n.toLocaleString('en-US');
const controls=['sector','goal','amount','area','channel','rights','brief'];
const el=Object.fromEntries(controls.map(id=>[id,$('tc-'+id)]));
const browserParams=new URLSearchParams(location.search);
const modes=[...document.querySelectorAll('.tc-modes button')];
const picks=[...document.querySelectorAll('[data-scene]')];
const names=['創作與發布','專案執行','素材授權','媒體預留'];

const scenarios=['launch','store','test'];
const key=(table,x,fallback)=>Object.hasOwn(table,x)?x:fallback;
const scroll=node=>node.scrollIntoView({block:'start',behavior:'instant'});
let mode=1, aiCopy='', requestId=0, lastTopic='', health='';
const make=(tag,value,cls)=>{const x=document.createElement(tag);if(value!=null)x.textContent=value;if(cls)x.className=cls;return x};
function snapshot(){
 const sector=el.sector.value, goal=el.goal.value,amount=el.amount.valueAsNumber,license=+el.rights.value;
 return {sector,goal,amount,license,channel:+el.channel.value,area:+el.area.value,style:mode,
   s:sectors[sector],g:purposes[goal],mix:strategies[mode],...allocate(amount,mode,license)};
}
function changeStory(id){
 select('.hero [data-i18n="heroSecondary"]').textContent=id==='gift'?'查看精選案例':id==='drink'?'看餐飲案例':'看同產業案例';
 const s=sectors[id], card=select('.home-hero-case'), img=card.querySelector('img');
 img.removeAttribute('srcset');img.removeAttribute('sizes');img.width=s.picture==='game'?1776:930;img.height=s.picture==='game'?1340:600;img.src=photo(s);img.alt=s.story;
 card.href='/services/'+s.slug+'/';card.querySelector('strong').textContent=s.story;
 card.querySelector('.home-hero-caption span').textContent=s.proof;
 picks.forEach((p,i)=>p.setAttribute('aria-pressed',String(scenarios[i]===el.goal.value)));
 select('h1 span').textContent=({launch:'在台灣推新品，',store:'想讓客人進店，',test:'想拍產品實測，',assets:'想做廣告素材，'})[el.goal.value];
}
function update(){
 requestId++; aiCopy='';$('tc-proposal').hidden=true;$('tc-ai').disabled=false;
 modes.forEach((m,i)=>m.setAttribute('aria-pressed',String(mode===i)));
 const box=$('tc-split');box.replaceChildren();
 if(!el.amount.checkValidity()){
   $('tc-total').textContent='—';$('tc-summary').textContent='請輸入預算';box.textContent='請輸入 1 至 99,999,999 元的整數。';$('tc-plan').disabled=true;return
 }
 const d=snapshot();$('tc-plan').disabled=false;
 $('tc-summary').textContent=d.s.name+' · '+d.g.name;$('tc-total').textContent=cash(d.amount);
 const chart=make('div',null,'tc-chart');chart.setAttribute('aria-hidden','true');
 d.pct.forEach(p=>{const x=make('i');x.style.width=p+'%';chart.append(x)});
 box.append(make('p',d.mix.hint),chart);
 names.forEach((label,i)=>{
  const row=make('div',null,'tc-line');row.append(make('span',label),make('span',d.pct[i]+'%'),make('b',cash(d.values[i])));box.append(row);
 });
 const note=d.amount<30000?'小額預算建議先確認單一創作者的可行範圍。':'';
 box.append(make('p',note+d.mix.who+(d.license?'':' 媒體預留僅用於自有素材。'),'tc-small'));
}
function readText(){
 const t=el.brief.value.normalize('NFKC').replace(/(\d),(?=\d{3}(?:[^0-9]|$))/g,'$1').trim();
 if(!t){el.brief.focus();$('tc-note').textContent='可直接選擇下方條件，或先寫一句想推廣的內容。';return}
 const changed=[];
 function assign(k,rules){
  const found=rules.find(([pattern])=>pattern.test(t));
  if(found){el[k].value=found[1];changed.push(el[k].selectedOptions[0].textContent)}
 }
 assign('sector',[[/禮盒|伴手禮|年節|送禮/,'gift'],[/茶飲|手搖|飲料|飲品|咖啡|奶茶/,'drink'],[/美妝|洗護|洗髮|髮型|保養|彩妝|頭皮/,'beauty'],[/家電|冰箱|電視|空氣清淨機|吹風機/,'appliance'],[/遊戲|電競|手遊/,'game'],[/餐|美食|食品|小吃|麵|炸雞/,'food']]);
 assign('goal',[[/來客|到店|來店|客流|探店|門市導流|導客/,'store'],[/實測|開箱|試用/,'test'],[/廣告素材|投廣|投流/,'assets'],[/新品|上市|曝光/,'launch']]);
 assign('area',[[/全台|全臺/,0],[/[台臺]北|新北|基隆/,1],[/新竹|桃園|苗栗/,2],[/[台臺]中|彰化|南投/,3],[/雲林|嘉義|[台臺]南/,4],[/高雄|屏東/,5],[/宜蘭|花蓮|[台臺]東|澎湖|金門/,6]]);
 assign('channel',[[/threads/i,1],[/tiktok|抖音/i,2],[/youtube|\byt\b/i,3],[/reels|instagram|\big\b/i,0]]);
 const m=t.match(/(?:預算|金額|NT\$|新台幣)\s*(?:約|為|是|抓|有|大約|[:：])?\s*([0-9]+(?:\.\d+)?)\s*([萬万千]?)/i)||t.match(/(\d+(?:\.\d+)?)\s*([萬万千])(?:元|預算|塊)/);
 if(m){const n=Math.round(+m[1]*({萬:10000,万:10000,千:1000}[m[2]]||1));if(n>0&&n<1e8){el.amount.value=n;changed.push(cash(n))}}
 $('tc-note').textContent=changed.length?'已帶入 '+changed.join('、')+'。其餘沿用目前選項，請確認。':'沒有辨識到可套用的條件，請手動選擇。';
 changeStory(el.sector.value);update();track('tw_brief_match');
}
function ideas(values){$('tc-ideas').replaceChildren(...values.map(v=>make('li',v)))}
function proposal(){
 const d=snapshot();aiCopy='';requestId++;$('tc-ai').disabled=false;
 $('tc-result-title').textContent=areas[d.area]+'｜'+d.s.name+' · '+d.g.name;
 const rows=[['合作對象',d.s.creator+'。'+d.mix.who],['拍攝與發布',channels[d.channel]+'。'+d.g.action+' '+rights[d.license]+'。'],['建議節奏','上線前 3–4 週確認人選和條件，前 2 週寄樣或拍攝，前 1 週審稿。發布後第 7 天整理首輪數據，依實際檔期調整。'],['成效與準備',d.g.kpi+d.s.check]];
 $('tc-flow').replaceChildren(...rows.flatMap(([title,p])=>[make('h4',title),make('p',p)]));
 ideas(d.s.ideas);$('tc-ai-state').textContent=aiNotice;$('tc-proposal').hidden=false;
 $('tc-proposal').focus({preventScroll:true});scroll($('tc-proposal'));
 track('tw_proposal_view',{industry:d.sector,campaign_goal:d.goal,plan_type:mode});
}
const aiNotice=$('tc-ai-state').textContent;
async function generate(){
 const d=snapshot(),rid=++requestId;
 $('tc-ai').disabled=true;$('tc-ai-state').textContent='正在依選項撰寫題材，現有企劃仍可使用。';
 try{
  const res=await fetch('/api/tw-ideas',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(26000),
    body:JSON.stringify({sector:d.sector,goal:d.goal,area:d.area,channel:d.channel,style:mode,band:budgetBand(d.amount)})});
  if(!res.ok)throw Error();
  const result=await res.json();if(rid!==requestId)return;
  if(!Array.isArray(result.ideas)||result.ideas.length!==3)throw Error();
  ideas(result.ideas);aiCopy='AI 題材建議';$('tc-ai-state').textContent='AI 產生的拍攝建議，請在定稿前確認賣點、檔期和授權。';
  track('tw_ideas_ready',{industry:d.sector,campaign_goal:d.goal});
 }catch{
  if(rid!==requestId)return;
  $('tc-ai-state').textContent='AI 暫時無法提供新題材。你仍可以使用上方原有的三個題材。';$('tc-ai').disabled=false;
 }
}
function brief(){
 const d=snapshot();
 return ['【台灣合作企劃】'+d.s.name+'｜'+d.g.name+'｜'+areas[d.area],el.brief.value.trim(),channels[d.channel]+' · '+rights[d.license],
  d.mix.name+'，示意預算 '+cash(d.amount)+'（非報價）',names.map((k,i)=>k+' '+cash(d.values[i])).join(' ／ '),
  ...Array.from($('tc-flow').children,n=>n.textContent),aiCopy||'拍攝題材示例',...Array.from($('tc-ideas').children,(n,i)=>(i+1)+'. '+n.textContent)].filter(Boolean).join('\n');
}
const form=$('lead-form'),field=k=>form.elements.namedItem(k);
const optional=make('details',null,'tc-more');optional.append(make('summary','補充聯絡方式、產品、預算與檔期（選填）'));
const grid=make('div',null,'form-grid');
for(const k of ['contact_name','messaging_id','product_category','budget_range','launch_timing','cooperation_goal'])grid.append(field(k).closest('label'));
optional.append(grid);field('message').closest('label').before(optional);
if(!field('target_market').value)field('target_market').value='台灣';
const applied=make('p',null,'tc-attached');applied.hidden=true;form.querySelector('h3').after(applied);
const attachments=new Map();
const namesByType={plan:'企劃',case:'案例',health:'健檢'};
const attachedControls=make('div',null,'tc-remove');
field('message').closest('label').after(attachedControls);
function syncAttachments(){
 const input=field('message');
 attachedControls.replaceChildren();
 for(const [kind,fragment] of attachments){
  if(!input.value.includes(fragment)){attachments.delete(kind);continue}
  const remove=make('button','移除'+namesByType[kind]);
  remove.type='button';
  remove.onclick=()=>{
   input.value=input.value.replace(fragment,'').trim();
   attachments.delete(kind);
   syncAttachments();
   applied.textContent='已移除'+namesByType[kind]+'摘要，請確認補充需求及預算欄位。';
   input.focus();
  };
  attachedControls.append(remove);
 }
}
field('message').addEventListener('input',syncAttachments);
function attach(text,kind){
 const input=field('message'),existing=input.value;
 // Replace only an intact summary of the same type. Keep hand edits and other attachments.
 const previous=attachments.get(kind);
 const before=previous?existing.replace(previous,'').trim():existing.trim();
 const value=[text,before].filter(Boolean).join('\n\n');
 if(value.length>input.maxLength){applied.textContent='合併後超過 4,000 字，請先精簡補充需求。原文已保留。';applied.hidden=false;scroll(form);return}
 input.value=value;attachments.set(kind,text);syncAttachments();
 if(kind==='plan'){
  const d=snapshot();const category=field('product_category');if(!category.value||category.value===lastTopic){category.value=d.s.name;lastTopic=d.s.name}
  field('cooperation_goal').value=d.g.field;field('budget_range').selectedIndex=budgetBand(d.amount)+1;
  if (!field('target_market').value) field('target_market').value='台灣';
 }
 applied.textContent='已帶入'+(kind==='plan'?'台灣企劃與預算':kind==='case'?'參考案例':'健檢結果')+'，可在下方修改。填寫品牌名稱和工作 Email 後再送出。';applied.hidden=false;
 track('tw_attach',{brief_type:kind});location.hash='contact-form';scroll($('contact-form'));
}
function healthCheck(){
 health='';$('tc-health-apply').hidden=true;
 const num=[0,1,2,3].map(i=>$('tc-n'+i));const [n,reach,inter,base]=num.map(x=>x.valueAsNumber);
 if(num.some(x=>!x.validity.valid)||![n,reach,inter].every(Number.isFinite)){$('tc-health-result').textContent='請輸入完整的前三項整數，篇數和總觸及須大於零。';return}
 const avg=reach/n,delta=base>0?(avg/base-1)*100:null;
 health='【IG 社群健檢】'+n+' 篇，每篇平均觸及 '+Math.round(avg).toLocaleString('en-US')+'，總互動 ÷ 總觸及為 '+(100*inter/reach).toFixed(2)+'%。'+(delta==null?'補上前期平均觸及，可比較相同類型貼文的變化。':'平均觸及較前期'+(delta>=0?'增加':'減少')+Math.abs(delta).toFixed(1)+'%。')+(delta<0?'建議同一題材比較兩種影片開場，先看前段留存。':'可將高收藏題材延伸成實測短片，追蹤商品頁點擊。');
 $('tc-health-result').textContent=health;$('tc-health-apply').hidden=false;track('tw_health_view');
}
function cases(){
 const cards=document.querySelectorAll('[data-case-tags]');
 for(const c of cards){
  const title=c.querySelector('h3')?.textContent?.trim()||'';
  const b=make('button','我想做類似的合作 →','tc-case');
  b.type='button';b.onclick=()=>attach('【案例詢問】想了解「'+title+'」的合作方式，請協助評估人選、檔期與預算。','case');
  (c.querySelector('.featured-copy')||c.querySelector('dl')?.parentElement||c).append(b);
 }
}
picks.forEach((p,i)=>p.addEventListener('click',()=>{el.sector.value=p.dataset.scene;el.goal.value=scenarios[i];changeStory(el.sector.value);update();track('tw_goal_select',{campaign_goal:scenarios[i]})}));
modes.forEach((m,i)=>m.onclick=()=>{mode=i;update();track('tw_budget_compare',{plan_type:mode})});
controls.forEach(k=>el[k].addEventListener('input',()=>{if(k==='sector'||k==='goal')changeStory(el.sector.value);update();if(k!=='brief')$('tc-note').textContent='以上為試算條件，金額與人選以後續確認為準。'}));
for(const input of document.querySelectorAll('.tc-check input'))input.oninput=()=>{$('tc-health-result').textContent='';$('tc-health-apply').hidden=true;health=''};
$('tc-health').onclick=healthCheck;$('tc-health-apply').onclick=()=>{if(health)attach(health,'health')};
$('tc-plan').onclick=proposal;$('tc-apply').onclick=()=>attach(brief(),'plan');$('tc-ai').onclick=generate;$('tc-extract').onclick=readText;
$('tc-download').onclick=()=>{const url=URL.createObjectURL(new Blob(['\ufeff',brief()],{type:'text/plain;charset=utf-8'}));const a=make('a');a.href=url;a.download='榛菓行銷-台灣合作企劃.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);track('tw_brief_download')};
document.querySelectorAll('[data-file]').forEach(a=>a.addEventListener('click',()=>track('tw_template_download',{resource:a.dataset.file})));
el.sector.value=key(sectors,browserParams.get('industry'),'food');el.goal.value=key(purposes,browserParams.get('goal'),'launch');
if(browserParams.has('industry')&&!field('product_category').value){lastTopic=el.sector.selectedOptions[0].textContent;field('product_category').value=lastTopic}
function openHealth(){
 if(location.hash==='#tw-health'){
  $('tw-health').open=true;
  scroll($('tw-health'));
 }
}
window.addEventListener('hashchange',openHealth);
changeStory(el.sector.value);update();cases();openHealth();
