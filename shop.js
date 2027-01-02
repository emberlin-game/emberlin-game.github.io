// ── 골드 쓰는 곳: 카드, 향수, 넓히기. 자동사냥 1시간에 5천 골드 안팎을 기준으로 잡은 값 ──
const CARD={1:{n:'빈 카드',f:'ring',c:8,up:0,cap:.95,at:.4,d:'기본 카드'},2:{n:'은빛 카드',f:'ring2',c:30,up:.2,cap:.98,at:.6,d:'봉인 확률 +20%'},3:{n:'금빛 카드',f:'ring3',c:100,up:.45,cap:1,at:.9,d:'봉인 확률 +45%'}};
const PRICE={evst:100000,scent:[[50,500],[300,2700]],bag:[3000,8000,18000,35000,60000],wh:[4000,10000,22000,45000]};
const cardN=k=>G.d[CARD[k].f]||0,useCard=k=>{G.d[CARD[k].f]=cardN(k)-1};
// 자동으로 던질 카드: 고른 카드 → 없으면 아랫급. 희귀 색에는 가진 것 중 가장 좋은 카드
function pickCard(m){for(let k=m.rare?3:G.d.auto.ck||1;k>0;k--)if(cardN(k)>0)return k;return 0}
const bagMax=()=>RULE.bag+20*(G.d.bagU||0),whMax=()=>RULE.wh+50*(G.d.whU||0);
// 상점
function shopTab(){const D=G.d,t=F.sh=F.sh||'card',tab=(k,n)=>`<button data-a="shop" data-v="${k}" class="${t==k?'on':''}">${n}</button>`,buy=(a,v,n,c)=>`<button class="go" data-a="${a}" data-v="${v}" ${D.gold<c?'disabled':''}>${n}<small>${c}골드</small></button>`;let h='';
  if(t=='card')h=[1,2,3].map(k=>{const C=CARD[k];return`<div class="shp"><i class="cd c${k}"></i><div><h3>${C.n} <span class="mut">${cardN(k)}장 있음</span></h3><p class="mut">${C.d}</p><div class="row">${[1,10,50].map(n=>buy('buy',k+':'+n,n+'장',n*C.c)).join('')}</div></div></div>`}).join('')+'<p class="mut">자동으로 던질 카드는 <b>포획</b>에서 정해요.</p>';
  if(t=='gear')h=gearShop();
  if(t=='scent')h=`<div class="shp"><i class="cd sc"></i><div><h3>풀꽃 향수 <span class="mut">${D.scent?D.scent+'번 남음':'없음'}</span></h3><p class="mut">Lv.1 만날 확률 <b>2배</b> · 전투마다 1번 사용</p><div class="row">${PRICE.scent.map(([n,c],i)=>buy('scent',i,n+'번',c)).join('')}</div></div></div>`;
  if(t=='scent')h+=`<div class="shp"><i class="cd ev"></i><div><h3>진화억제제 <span class="mut">${D.evst||0}개 있음</span></h3><p class="mut">먹이면 Lv.${RULE.evoLv}이 넘어도 <b>어린 모습 그대로</b> 자라요.<br>진화 ${RULE.evoPt}포인트와 기술 +${pc(RULE.evoSk-1)}는 못 받아요.</p><div class="row">${buy('evbuy',1,'1개',PRICE.evst)}</div></div></div>`;
  if(t=='scent'&&dwOn())h=`<div class="shp"><i class="cd cc"></i><div><h3>수중공기소라 <span class="mut">${D.cch||0}판 남음</span></h3><p class="mut">하나로 <b>${CONCH.n}판</b> · 가라앉은 숲에서 싸울 때마다 1판</p><div class="row">${[1,5,10].map(n=>buy('cbuy',n,n+'개',n*CONCH.c)).join('')}</div><div class="opt" style="margin-top:8px">떨어지면 자동 구매<div class="seg">${[[1,'켬'],[0,'끔']].map(([v,n])=>`<button data-a="cauto" data-v="${v}" class="${(D.cab??1)==v?'on':''}">${n}</button>`).join('')}</div></div></div></div>`+h;
  if(t=='up'){const u=(k,n,now,add)=>{const l=D[k+'U']||0,c=PRICE[k][l];return`<div class="shp"><i class="cd ${k}"></i><div><h3>${n} <span class="mut">${now}칸</span></h3><p class="mut">${c?`${now}칸 → <b>${now+add}칸</b>`:'가장 크게 넓혔어요!'}</p>${c?`<div class="row">${buy('upg',k,'넓히기',c)}</div>`:''}</div></div>`};h=u('bag','카드 보관함',bagMax(),20)+u('wh','창고',whMax(),50)}
  sheet('상점',`<div class="shh"><b>골드 ${D.gold}</b><div class="seg">${tab('card','카드')}${tab('gear','장비')}${tab('scent','약')}${tab('up','넓히기')}</div></div>${h}`,'roomy')}
// 진화억제제: 아직 진화하지 않은 엠버린에게 먹인다. 언제든 그만두고 진화할 수 있고, 진화 포인트는 그때 받는다
const nsM=m=>m.ns&&m.lv>=RULE.evoLv?'<span class="ns" aria-label="진화억제제">어린</span>':'';
function nsBox(m){if(m.ev||SPEC[m.s].noev)return'';const n=G.d.evst||0;if(m.ns)return`<div class="sum"><span><b>진화억제제를 먹었어요</b><br><span class="mut">어린 모습 그대로 자라요. 진화하면 ${RULE.evoPt}포인트를 받아요.</span></span><button data-a="evoff" data-v="${m.id}">${m.lv>=RULE.evoLv?'지금 진화하기':'약효 없애기'}</button></div>`;
  return n&&!isWild(m)?`<div class="sum"><span><b>진화억제제 ${n}개</b><br><span class="mut">먹이면 진화하지 않고 어린 모습으로 자라요</span></span><button data-a="evon" data-v="${m.id}">먹이기</button></div>`:''}
const SHOP_A={cbuy(n){n=+n;if(G.d.gold<n*CONCH.c)return;G.d.gold-=n*CONCH.c;G.d.cch=(G.d.cch||0)+n*CONCH.n;sfx('seal');redraw(shopTab)},cauto(v){G.d.cab=+v;redraw(shopTab)},evbuy(){if(G.d.gold<PRICE.evst)return;G.d.gold-=PRICE.evst;G.d.evst=(G.d.evst||0)+1;sfx('seal');redraw(shopTab)},
  evon(id,e){const m=G.mon(id);if(!m||m.ev||m.ns||SPEC[m.s].noev||!(G.d.evst>0))return;if(!e.dataset.ok){e.dataset.ok=1;e.textContent='정말 먹일까요?';return}G.d.evst--;m.ns=1;sfx('heal');toast(`${iga(NM(m))} 진화억제제를 먹었어요`);redraw(()=>detail(m))},
  async evoff(id,e){const m=G.mon(id);if(!m||!m.ns)return;if(!e.dataset.ok){e.dataset.ok=1;e.textContent=m.lv>=RULE.evoLv?'정말 진화할까요?':'정말 없앨까요?';return}delete m.ns;if(m.lv<RULE.evoLv){toast('약효가 사라졌어요');return redraw(()=>detail(m))}sheet();G.busy=1;await evolve(m);G.busy=0;G.save();hud()},
  shop(v){F.sh=v;shopTab()},buy(v){const[k,n]=v.split(':').map(Number),c=n*CARD[k].c;if(G.d.gold<c)return;G.d.gold-=c;G.d[CARD[k].f]=cardN(k)+n;sfx('seal');redraw(shopTab)},
  scent(i){const[n,c]=PRICE.scent[i];if(G.d.gold<c)return;G.d.gold-=c;G.d.scent=(G.d.scent||0)+n;sfx('heal');redraw(shopTab)},
  upg(k){const l=G.d[k+'U']||0,c=PRICE[k][l];if(!c||G.d.gold<c)return;G.d.gold-=c;G.d[k+'U']=l+1;sfx('evo');toast(`${k=='bag'?'카드 보관함':'창고'}이 ${k=='bag'?bagMax():whMax()}칸이 됐어요`);redraw(shopTab)}};
