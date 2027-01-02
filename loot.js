// ── 드랍, 분해, 재료. 앞마당과 고원은 낡은 장비, 해안과 난파선은 튼튼한 장비, 사막, 바닷속, 서리 등줄기, 속 빈 줄기, 시든 잎의 숲, 별 걸린 우듬지는 튼튼한 장비에 가끔 정교한 장비(up). 다른 사냥터가 생기면 DROP에 지도 이름으로 더한다 ──
const DROP={field:{t:0,p:.05,rare:.5,acc:.06}};DROP.high=DROP.field;DROP.c=DROP.cs={...DROP.field,t:1};DROP.ds=DROP.dw=DROP.ic=DROP.ho=DROP.wi=DROP.sk={...DROP.c,up:.1}; // acc 떨어진 장비가 목걸이·반지일 확률, t 장비 단계, p 이긴 싸움마다 확률, rare 이로치를 쓰러뜨릴 때마다 확률
// 재료: r 분해해서 얻는 것, n 100개를 모아 만드는 것
const MATS={cloth:{r:'낡은 원단',n:'원단'},iron:{r:'부식된 철',n:'철'},leather:{r:'찢어진 가죽',n:'가죽'},wood:{r:'갈라진 나무',n:'나무'},ember:{r:'엠버가루',n:'엠버조각'}};
const MOF={bow:'wood',staff:'wood',spear:'iron',shield:'wood',hheavy:'iron',aheavy:'iron',hlight:'leather',alight:'leather',hrobe:'cloth',arobe:'cloth',ward:'ember',thorn:'ember'};
const SALV=[[1,3],[10,14],[30,40]],MATN=100; // 단계별로 나오는 재료 수, 합치는 데 드는 수
const gMat=()=>G.d.mat||(G.d.mat={}),matAdd=(k,n)=>{const M=gMat();M[k]=(M[k]||0)+n;return n},salvOne=x=>matAdd(MOF[x.k],ri(...SALV[x.t]));
const asal=()=>G.d.asal??0,gWorn=x=>Object.values(gEq()).includes(x.id);
// 재료가 고르게 모이도록 재료 종류를 먼저 고르고 그 안에서 장비를 고른다
const dropK=acc=>{const m=Math.random()<acc?'ember':pick(Object.keys(MATS).filter(k=>k!='ember'));return pick(Object.keys(MOF).filter(k=>MOF[k]==m))};
// 떨어진 장비 한 개 처리: 자동분해 등급이면 재료로. 가진 것보다 나은 점이 하나라도 있으면 남긴다
function lootTake(x){if(x.t<=asal()&&gInv().some(o=>o.k==x.k&&(o.t>x.t||o.t==x.t&&gSt(o).every((v,i)=>v>=gSt(x)[i]))))return{x,m:MOF[x.k],n:salvOne(x)};const N=gNew();gInv().push(x);G.d.gnew=[...N,x.id];return{x}}
// 쓰러뜨린 상대에게서만 나온다 (봉인한 상대는 빼고 센다)
function lootRoll(down,map=G.map){const D=DROP[map];if(!D||!down.length)return[];let n=Math.random()<D.p?1:0;for(const f of down)if(f.rare&&Math.random()<D.rare)n++;return Array.from({length:n},()=>lootTake(gRoll({id:'g'+(++uid),k:dropK(D.acc),t:D.t+(Math.random()<(D.up||0)?1:0)})))}
function lootWin(r){const L=lootRoll(r.beat.filter(m=>!r.got.includes(m)));for(const o of L){if(o.n)G.gain&&G.gain.s.push(`${MATS[o.m].r} +${o.n}`);else{sfx('seal');toast(`${gName(o.x)}${gBest(o.x)?' 최상':''}: 얻었어요!`)}}return L}
// ── 재료 화면 ──
const MSVG={cloth:c=>`<path d="M10 13L32 7L41 14L40 35L19 42L9 35Z" fill="${c[0]}"/><path d="M10 13L19 20L41 14M19 20V42" fill="none"/><path d="M24 24l11-3M24 30l11-3" stroke="${c[1]}"/>`,iron:c=>`<path d="M4 34L11 20H37L44 34Z" fill="${c[1]}"/><path d="M11 20L15 13H33L37 20Z" fill="${c[0]}"/><path d="M4 34H44V39H4Z" fill="${c[1]}"/>`,leather:c=>`<path d="M14 5L20 10H28L34 5L36 14L44 18L38 26L41 40L31 37L24 43L17 37L7 40L10 26L4 18L12 14Z" fill="${c[0]}"/><path d="M18 18L30 30M30 18L20 28" stroke="${c[1]}" fill="none"/>`,ember:c=>c[2]?`<path d="M24 4L36 17L31 42L17 43L11 19Z" fill="${c[0]}"/><path d="M24 4L22 20L17 43M22 20L36 17M22 20L11 19" fill="none" stroke="${c[1]}"/>`:`<path d="M5 38C9 27 17 20 24 20C31 20 39 27 43 38C36 43 12 43 5 38Z" fill="${c[0]}"/><path d="M15 32h1M24 27h1M32 33h1M22 36h1M12 15l3 3M34 10l-2 4M24 8v3" stroke="${c[1]}" stroke-width="3"/>`,wood:c=>`<path d="M7 27L31 10L41 20L17 39Z" fill="${c[0]}"/><ellipse cx="12" cy="33" rx="7.500" ry="8" transform="rotate(-38 12 33)" fill="${c[1]}"/><path d="M22 23l11-8M26 28l9-7" fill="none"/>`};
const MC={cloth:[['#b8a27a','#8a744c'],['#4f9a92','#2f6a66']],iron:[['#a88a74','#7d5b48'],['#cfd8dd','#8f9ca5']],leather:[['#a5714a','#74492b'],['#c98146','#8a4f24']],ember:[['#f0a83a','#fff0b8'],['#ffb02e','#fff0b8',1]],wood:[['#a48863','#7a6040'],['#c98f50','#e7bf86']]};
const mSvg=(k,n)=>`<img class="gi" src="${MART[k+n]}" alt="">`,mSvg0=(k,n)=>`<svg class="gi" viewBox="0 0 48 48" fill="none" stroke="#1c2620" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${MSVG[k](MC[k][n])}</svg>`;
let SQ=-1; // 한꺼번에 분해하기: 한 번 더 누르면 실행
const salvL=t=>gInv().filter(x=>x.t<=t&&!gWorn(x)&&!gBest(x));
// 가방 장비 칸에 들어가는 자동분해와 한꺼번에 분해
const tnS=['낡은','튼튼한 이하','정교한 이하'],autoBox=()=>{const a=asal(),tn=tnS;return`<div class="sum" style="display:block"><b>떨어진 장비 자동분해</b><div class="seg" style="margin-top:7px">${[[-1,'끔'],[0,tn[0]],[1,tn[1]],[2,tn[2]]].map(([v,n])=>`<button data-a="asal" data-v="${v}" class="${a==v?'on':''}">${n}</button>`).join('')}</div><p class="mut">처음 얻거나 가진 것보다 나으면 남겨요.</p></div>`},salvBox=()=>{const tn=tnS;return`<h3 class="gh">가진 장비 분해</h3><div class="row">${[0,1,2].map(t=>{const n=salvL(t).length;return`<button class="rd" data-a="salvAll" data-v="${t}" ${n?'':'disabled'}>${SQ==t?`정말 ${n}개?`:tn[t]}<small>${n}개</small></button>`}).join('')}</div><p class="mut">끼고 있는 장비와 최상은 빼고 분해해요.</p>`};
function matTab(){const M=gMat();
  F.bt='m';sheet('가방',`<div class="gl bgw">${bagHead('m')}
  <h3 class="gh">재료 합치기</h3>${Object.keys(MATS).map(k=>{const r=M[k]||0,n=M[k+'2']||0,c=Math.floor(r/MATN);return`<div class="gr1 mt1">${mSvg(k,0)}<div><h4>${MATS[k].r} <span class="mut">${r.toLocaleString()} / ${MATN}</span></h4><div class="hp"><u style="width:${Math.min(100,r/MATN*100)}%"></u></div><p>${mSvg(k,1)}<b>${MATS[k].n} ${n.toLocaleString()}</b></p></div><div class="bt"><button class="go" data-a="craft" data-v="${k}" ${c?'':'disabled'}>합치기<small>${c>1?`${MATS[k].n} ${c}개`:`${MATN}개 → 1개`}</small></button></div></div>`}).join('')}<p class="mut">재료는 나중에 제작에 써요.</p></div>`,1)}
Object.assign(A,{asal(v){G.d.asal=+v;redraw(bagTab)},
  craft(k){const M=gMat(),c=Math.floor((M[k]||0)/MATN);if(!c)return;M[k]-=c*MATN;matAdd(k+'2',c);sfx('up');toast(`${MATS[k].n} ${c}개를 만들었어요`);redraw(matTab)},
  salvAll(t){t=+t;const L=salvL(t);if(!L.length)return;if(SQ!=t){SQ=t;return redraw(bagTab)}SQ=-1;const g={};for(const x of L)g[MOF[x.k]]=(g[MOF[x.k]]||0)+salvOne(x);G.d.inv=gInv().filter(x=>!L.includes(x));sfx('throw');toast(Object.entries(g).map(([k,n])=>`${MATS[k].r} +${n}`).join(', '));redraw(bagTab)},
  gsalv(id){const x=gInv().find(o=>o.id==id);if(!x||gWorn(x))return;if(F.sl!='s'+id){F.sl='s'+id;return gBack()}F.sl=0;const n=salvOne(x);G.d.inv=gInv().filter(o=>o!==x);sfx('throw');toast(`${MATS[MOF[x.k]].r} +${n}`);gBack()}});
