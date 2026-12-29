// ── 골드 쓰는 곳: 카드, 향수, 감정, 넓히기, 먹이. 자동사냥 1시간에 5천 골드 안팎을 기준으로 잡은 값 ──
const CARD={1:{n:'빈 카드',f:'ring',c:8,up:0,cap:.95,at:.4,d:'가장 기본이 되는 카드'},2:{n:'은빛 카드',f:'ring2',c:30,up:.2,cap:.98,at:.6,d:'봉인 확률 +20%'},3:{n:'금빛 카드',f:'ring3',c:100,up:.45,cap:1,at:.9,d:'봉인 확률 +45%. 거의 놓치지 않아요'}};
const PRICE={ap:60,food:3,scent:[[50,100],[300,500]],bag:[3000,8000,18000,35000,60000],wh:[4000,10000,22000,45000]}; // food: 1골드에 경험치 3
const cardN=k=>G.d[CARD[k].f]||0,useCard=k=>{G.d[CARD[k].f]=cardN(k)-1};
// 자동으로 던질 카드: 고른 카드 → 없으면 아랫급. 희귀 색에는 가진 것 중 가장 좋은 카드
function pickCard(m){for(let k=m.rare?3:G.d.auto.ck||1;k>0;k--)if(cardN(k)>0)return k;return 0}
const bagMax=()=>RULE.bag+20*(G.d.bagU||0),whMax=()=>RULE.wh+50*(G.d.whU||0);
// 감정: 숨은 성장률의 기운을 세 단계로만 알려준다 (★★★ = A급 이상)
const canAp=m=>!isWild(m)&&!m.ap&&m.lv<RULE.knowLv;
function apOf(m){const q=clamp(5-Math.round((tot(SPEC[m.s].gr)-(m.g[0]/4+m.g[1]+m.g[2]+m.g[3]))/RULE.gap),0,5);return q>2?3:q==2?2:1}
const apStar=m=>m.ap&&m.lv<RULE.knowLv?`<span class="ap a${m.ap}">${'★'.repeat(m.ap)}</span>`:'';
const AP=['','잔잔한 기운','제법 좋은 기운','강한 기운! A급 이상'];
async function appraise(m,quiet){if(!canAp(m)||G.d.gold<PRICE.ap)return false;G.d.gold-=PRICE.ap;m.ap=apOf(m);if(quiet)return true;G.save();if(m.ap==3){sfx('evo');const b=G.busy;G.busy=1;await scene({img:form(m),rare:m.rare,t:'강한 기운이 느껴진다!',s:`성장 급수가 <b>A급 이상</b>이에요.<br>S일지 SS일지는 키워 봐야 알 수 있어요.`});G.busy=b}else{sfx('seal');toast(`${SPEC[m.s].n}: ${AP[m.ap]}`)}return true}
// 먹이: 가진 엠버린 가운데 가장 높은 레벨까지만 따라잡을 수 있다
const foodCap=m=>Math.min(RULE.maxLv,Math.max(...G.d.mons.map(o=>o.lv))),foodCost=(m,n=1)=>{let c=0;for(let i=0;i<n;i++)c+=Math.ceil((xpNeed(m.lv+i)-(i?0:Math.min(m.xp,xpNeed(m.lv)-1)))/PRICE.food);return c};
function growBox(m){const cap=foodCap(m),left=cap-m.lv,n=Math.min(5,left),b=k=>`<button class="go" data-a="feed" data-v="${m.id}:${k}" ${G.d.gold<foodCost(m,k)?'disabled':''}>먹이 Lv.+${k}<small>${foodCost(m,k)}골드</small></button>`;
  return `<div class="sum gbx" style="display:block"><div class="opt"><span>키우기</span><span class="mut">가진 골드 ${G.d.gold}</span></div><div class="row">${left>0?b(1)+(n>1?b(n):''):''}${canAp(m)?`<button class="tl" data-a="ap1" data-v="${m.id}" ${G.d.gold<PRICE.ap?'disabled':''}>기운 감정<small>${PRICE.ap}골드</small></button>`:''}</div>${m.ap&&m.lv<RULE.knowLv?`<p class="mut">감정 결과 ${apStar(m)} ${AP[m.ap]}</p>`:''}<p class="mut">${left>0?`먹이로는 가장 높은 엠버린의 레벨(Lv.${cap})까지 따라잡을 수 있어요.`:'지금 가장 높은 레벨이라 먹이 대신 사냥으로 키워야 해요.'}</p></div>`}
// 상점
function shopTab(){const D=G.d,t=F.sh=F.sh||'card',tab=(k,n)=>`<button data-a="shop" data-v="${k}" class="${t==k?'on':''}">${n}</button>`,buy=(a,v,n,c)=>`<button class="go" data-a="${a}" data-v="${v}" ${D.gold<c?'disabled':''}>${n}<small>${c}골드</small></button>`;let h='';
  if(t=='card')h=[1,2,3].map(k=>{const C=CARD[k];return`<div class="shp"><i class="cd c${k}"></i><div><h3>${C.n} <span class="mut">${cardN(k)}장 있음</span></h3><p class="mut">${C.d}</p><div class="row">${[1,10,50].map(n=>buy('buy',k+':'+n,n+'장',n*C.c)).join('')}</div></div></div>`}).join('')+'<p class="mut">자동으로 던질 카드는 <b>포획</b> → 엠버린을 고르면 나오는 칸에서 정해요. 색이 다른 희귀 엠버린에게는 언제나 가진 것 중 가장 좋은 카드를 던져요.</p>';
  if(t=='scent')h=`<div class="shp"><i class="cd sc"></i><div><h3>풀꽃 향수 <span class="mut">${D.scent?D.scent+'번 남음':'없음'}</span></h3><p class="mut">Lv.1 엠버린을 만날 확률이 <b>두 배</b>가 돼요. Lv.1이 나오는 곳에서 싸울 때마다 한 번씩 줄고, 게임을 꺼 둔 동안에도 쓰여요.</p><div class="row">${PRICE.scent.map(([n,c],i)=>buy('scent',i,n+'번',c)).join('')}</div></div></div>`;
  if(t=='ap'){const L=D.mons.filter(m=>canAp(m)||F.apd&&F.apd.has(m.id)),c=L.filter(canAp),n=Math.min(c.length,Math.floor(D.gold/PRICE.ap));h=`<p class="mut">자라는 힘을 <b>세 가지 기운</b>으로 알려줘요. ${['★ 잔잔함 (C 이하)','★★ 제법 좋음 (B)','★★★ 강함 (A 이상)'].map((x,i)=>`<span class="ap a${i+1}">${x}</span>`).join(' ')}<br>한 마리에 ${PRICE.ap}골드. S인지 SS인지는 키워 봐야 알 수 있어요.</p><div class="row"><button class="go" data-a="apall" ${n?'':'disabled'}>${c.length?n?`${n}마리 한꺼번에 감정<small>${n*PRICE.ap}골드</small>`:'골드가 부족해요':'감정할 엠버린이 없어요'}</button></div><div class="grid">${sorted(L).map(m=>mcard(m).replace('data-a="mon"',canAp(m)?'data-a="apc"':'data-a="mon"')).join('')}</div>`}
  if(t=='up'){const u=(k,n,now,add)=>{const l=D[k+'U']||0,c=PRICE[k][l];return`<div class="shp"><i class="cd ${k}"></i><div><h3>${n} <span class="mut">${now}칸</span></h3><p class="mut">${c?`${now}칸 → <b>${now+add}칸</b>`:'가장 크게 넓혔어요!'}</p>${c?`<div class="row">${buy('upg',k,'넓히기',c)}</div>`:''}</div></div>`};h=u('bag','카드 보관함',bagMax(),20)+u('wh','창고',whMax(),50)+'<p class="mut">카드 보관함은 들고 다니는 자리, 창고는 조련사의 집에 맡기는 자리예요.</p>'}
  sheet('상점',`<div class="shh"><b>골드 ${D.gold}</b><div class="seg">${tab('card','카드')}${tab('scent','향수')}${tab('ap','감정')}${tab('up','넓히기')}</div></div>${h}`,'roomy')}
const SHOP_A={shop(v){F.sh=v;F.apd=null;shopTab()},buy(v){const[k,n]=v.split(':').map(Number),c=n*CARD[k].c;if(G.d.gold<c)return;G.d.gold-=c;G.d[CARD[k].f]=cardN(k)+n;sfx('seal');redraw(shopTab)},
  scent(i){const[n,c]=PRICE.scent[i];if(G.d.gold<c)return;G.d.gold-=c;G.d.scent=(G.d.scent||0)+n;sfx('heal');redraw(shopTab)},
  upg(k){const l=G.d[k+'U']||0,c=PRICE[k][l];if(!c||G.d.gold<c)return;G.d.gold-=c;G.d[k+'U']=l+1;sfx('evo');toast(`${k=='bag'?'카드 보관함':'창고'}이 ${k=='bag'?bagMax():whMax()}칸이 됐어요`);redraw(shopTab)},
  async apc(id){const m=G.mon(id);(F.apd=F.apd||new Set).add(m.id);await appraise(m);redraw(shopTab)},async ap1(id){const m=G.mon(id);await appraise(m);redraw(()=>detail(m))},
  apall(){F.apd=F.apd||new Set;const r=[0,0,0,0];for(const m of sorted(G.d.mons.filter(canAp))){if(!appraiseOne(m))break;F.apd.add(m.id);r[m.ap]++}sfx(r[3]?'evo':'seal');toast(r[3]?`★★★ 강한 기운 ${r[3]}마리 발견!`:`${r[1]+r[2]}마리 감정. 이번엔 강한 기운이 없었어요`);redraw(shopTab)},
  async feed(v){const[id,n]=v.split(':').map(Number),m=G.mon(id);for(let i=0;i<n;i++){const c=foodCost(m);if(G.d.gold<c||m.lv>=foodCap(m))break;G.d.gold-=c;m.xp=0;levelUp(m);m.fd=(m.fd||0)+1}m.hp=maxHp(m);noteGrow(m);sfx('up');if(m.lv>=RULE.evoLv&&!m.ev){sheet();G.busy=1;await evolve(m);G.busy=0;return detail(m)}redraw(()=>detail(m))},
  wap(){F.wf=0;const D=G.d,L=F.wt=='out'?D.wh:D.mons.filter(m=>!D.party.includes(m.id));F.ws=new Set(L.filter(m=>!m.lock&&!m.rare&&m.ap==1&&m.lv<RULE.knowLv).map(m=>m.id));if(!F.ws.size)toast('기운 ★로 감정된 카드가 없어요');redraw(whTab)}};
function appraiseOne(m){if(!canAp(m)||G.d.gold<PRICE.ap)return false;G.d.gold-=PRICE.ap;m.ap=apOf(m);return true}
