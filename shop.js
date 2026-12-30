// ── 골드 쓰는 곳: 카드, 향수, 넓히기. 자동사냥 1시간에 5천 골드 안팎을 기준으로 잡은 값 ──
const CARD={1:{n:'빈 카드',f:'ring',c:8,up:0,cap:.95,at:.4,d:'기본 카드'},2:{n:'은빛 카드',f:'ring2',c:30,up:.2,cap:.98,at:.6,d:'봉인 확률 +20%'},3:{n:'금빛 카드',f:'ring3',c:100,up:.45,cap:1,at:.9,d:'봉인 확률 +45%'}};
const PRICE={scent:[[50,500],[300,2700]],bag:[3000,8000,18000,35000,60000],wh:[4000,10000,22000,45000]};
const cardN=k=>G.d[CARD[k].f]||0,useCard=k=>{G.d[CARD[k].f]=cardN(k)-1};
// 자동으로 던질 카드: 고른 카드 → 없으면 아랫급. 희귀 색에는 가진 것 중 가장 좋은 카드
function pickCard(m){for(let k=m.rare?3:G.d.auto.ck||1;k>0;k--)if(cardN(k)>0)return k;return 0}
const bagMax=()=>RULE.bag+20*(G.d.bagU||0),whMax=()=>RULE.wh+50*(G.d.whU||0);
// 상점
function shopTab(){const D=G.d,t=F.sh=F.sh||'card',tab=(k,n)=>`<button data-a="shop" data-v="${k}" class="${t==k?'on':''}">${n}</button>`,buy=(a,v,n,c)=>`<button class="go" data-a="${a}" data-v="${v}" ${D.gold<c?'disabled':''}>${n}<small>${c}골드</small></button>`;let h='';
  if(t=='card')h=[1,2,3].map(k=>{const C=CARD[k];return`<div class="shp"><i class="cd c${k}"></i><div><h3>${C.n} <span class="mut">${cardN(k)}장 있음</span></h3><p class="mut">${C.d}</p><div class="row">${[1,10,50].map(n=>buy('buy',k+':'+n,n+'장',n*C.c)).join('')}</div></div></div>`}).join('')+'<p class="mut">자동으로 던질 카드는 <b>포획</b>에서 정해요.</p>';
  if(t=='gear')h=gearShop();
  if(t=='scent')h=`<div class="shp"><i class="cd sc"></i><div><h3>풀꽃 향수 <span class="mut">${D.scent?D.scent+'번 남음':'없음'}</span></h3><p class="mut">Lv.1 만날 확률 <b>2배</b> · 전투마다 1번 사용</p><div class="row">${PRICE.scent.map(([n,c],i)=>buy('scent',i,n+'번',c)).join('')}</div></div></div>`;
  if(t=='up'){const u=(k,n,now,add)=>{const l=D[k+'U']||0,c=PRICE[k][l];return`<div class="shp"><i class="cd ${k}"></i><div><h3>${n} <span class="mut">${now}칸</span></h3><p class="mut">${c?`${now}칸 → <b>${now+add}칸</b>`:'가장 크게 넓혔어요!'}</p>${c?`<div class="row">${buy('upg',k,'넓히기',c)}</div>`:''}</div></div>`};h=u('bag','카드 보관함',bagMax(),20)+u('wh','창고',whMax(),50)}
  sheet('상점',`<div class="shh"><b>골드 ${D.gold}</b><div class="seg">${tab('card','카드')}${tab('gear','장비')}${tab('scent','향수')}${tab('up','넓히기')}</div></div>${h}`,'roomy')}
const SHOP_A={shop(v){F.sh=v;shopTab()},buy(v){const[k,n]=v.split(':').map(Number),c=n*CARD[k].c;if(G.d.gold<c)return;G.d.gold-=c;G.d[CARD[k].f]=cardN(k)+n;sfx('seal');redraw(shopTab)},
  scent(i){const[n,c]=PRICE.scent[i];if(G.d.gold<c)return;G.d.gold-=c;G.d.scent=(G.d.scent||0)+n;sfx('heal');redraw(shopTab)},
  upg(k){const l=G.d[k+'U']||0,c=PRICE[k][l];if(!c||G.d.gold<c)return;G.d.gold-=c;G.d[k+'U']=l+1;sfx('evo');toast(`${k=='bag'?'카드 보관함':'창고'}이 ${k=='bag'?bagMax():whMax()}칸이 됐어요`);redraw(shopTab)}};
