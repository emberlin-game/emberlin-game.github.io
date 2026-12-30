// ── 장비: 아이콘, 장비 칸, 고르기, 상점. 수치는 data.js의 GEAR ──
const GCOL=[['#c49a63','#8a5f33'],['#c9d3d8','#7f8d96'],['#f3cf63','#b98a22']]; // 단계별 [밝은 색, 어두운 색]
const GSVG={
  bow:(a,b)=>`<path d="M15 4C38 11 38 37 15 44" fill="none" stroke="#1c2620" stroke-width="8"/><path d="M15 4C38 11 38 37 15 44" fill="none" stroke="${a}" stroke-width="4"/><path d="M15 4V44" stroke="#1c2620" stroke-width="1.6"/><rect x="29" y="19" width="7" height="10" rx="3" fill="${b}"/>`,
  spear:(a,b)=>`<path d="M9 41L33 15" stroke="#1c2620" stroke-width="7"/><path d="M9 41L33 15" stroke="#a8743f" stroke-width="3.4"/><path d="M43 4L38.500 19L28.500 10Z" fill="${a}"/><path d="M27 21l5 5" stroke="${b}" stroke-width="5"/>`,
  shield:(a,b)=>`<path d="M24 4L41 9V23C41 34 34 41 24 45C14 41 7 34 7 23V9Z" fill="${b}"/><path d="M24 9L36 12.500V23C36 31 31 36.500 24 39.500C17 36.500 12 31 12 23V12.500Z" fill="${a}" stroke-width="1.6"/><circle cx="24" cy="23" r="5" fill="#ffa81f"/>`,
  staff:(a,b)=>`<path d="M14 44L27 17" stroke="#1c2620" stroke-width="7"/><path d="M14 44L27 17" stroke="#8a5f33" stroke-width="3.4"/><path d="M22 17C17 7 27 1 34 5C42 10 38 21 30 20" fill="none" stroke="#1c2620" stroke-width="7"/><path d="M22 17C17 7 27 1 34 5C42 10 38 21 30 20" fill="none" stroke="${a}" stroke-width="3.6"/><circle cx="29.500" cy="12" r="4.600" fill="#c6f28a"/>`,
  hheavy:(a,b)=>`<path d="M8 27C8 11 40 11 40 27V37H31V28H27V41H21V28H17V37H8Z" fill="${a}"/><path d="M24 5V19" stroke="${b}" stroke-width="6"/><path d="M8 26H40" stroke-width="2"/>`,
  hlight:(a,b)=>`<path d="M9 30C9 13 39 13 39 30Z" fill="${a}"/><path d="M6 30H42V36H6Z" fill="${b}"/><path d="M36 17L44 8L41 23Z" fill="#f3e7c6"/>`,
  hrobe:(a,b)=>`<path d="M9 42C5 20 15 6 27 5C39 9 43 24 39 42C35 45 13 45 9 42Z" fill="${a}"/><path d="M15 40C13 27 18 18 24 17C31 18 35 27 33 40Z" fill="#2c2f3a"/>`,
  aheavy:(a,b)=>`<path d="M4 14L15 7H33L44 14L40 24L35 22V42H13V22L8 24Z" fill="${a}"/><path d="M24 8V41M13 29H35" stroke="${b}" stroke-width="3"/><circle cx="24" cy="19" r="3.600" fill="#ffa81f"/>`,
  alight:(a,b)=>`<path d="M12 7L19 10H29L36 7L39 17L35 20V41H13V20L9 17Z" fill="${a}"/><path d="M19 10L24 21L29 10M24 21V41" fill="none" stroke="${b}" stroke-width="3"/><path d="M13 32H35" stroke="#5f3a18" stroke-width="4"/>`,
  arobe:(a,b)=>`<path d="M16 6H32L42 27L36 30L33 24L38 44H10L15 24L12 30L6 27Z" fill="${a}"/><path d="M24 7V43" stroke="${b}" stroke-width="3.400"/><path d="M15 25H33" stroke="#ffa81f" stroke-width="3.400"/>`,
  ward:(a,b)=>`<path d="M14 4C14 12 34 12 34 4" fill="none" stroke-width="2.600"/><circle cx="24" cy="28" r="16" fill="${a}"/><path d="M24 18L32 21V28C32 33 28.500 36 24 38C19.500 36 16 33 16 28V21Z" fill="#8ec8ee" stroke-width="2"/>`,
  thorn:(a,b)=>`<path d="M14 4C14 12 34 12 34 4" fill="none" stroke-width="2.600"/><circle cx="24" cy="28" r="16" fill="${a}"/><path d="M24 15L27 24L37 23L29.500 29L33 38L24 33L15 38L18.500 29L11 23L21 24Z" fill="#e0533a" stroke-width="2"/>`};
const gSvg=(k,t,c='gi')=>GART[k+t]?`<img class="${c}" src="${GART[k+t]}" alt="">`:gSvg0(k,t,c),gSvg0=(k,t,c='gi')=>`<svg class="${c}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#1c2620" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${GSVG[k](...GCOL[t])}</svg>`;
// ── 무기를 든 모습. hero2 자세의 주먹 자리에 무기를 그린 뒤 주먹을 다시 덮어 쥔 것처럼 보이게 한다 ──
// 주먹 자리 [x, y, 반너비, 반높이] (그림 크기를 1로): 뒤쪽 손, 앞쪽 손
const FIST={hm:[[.217,.669,.058,.044],[.925,.638,.062,.042]],hf:[[.262,.684,.055,.044],[.925,.634,.062,.042]]},GIMG={};
// 활의 손잡이 자리와 세우는 각도 (받은 그림 / 임시 그림)
const BOWG=x=>GART[x.k+x.t]?[.68,.626,-.1]:[.7,.5,.5];
// 방패를 옆으로 돌린 그림: 먼 쪽(상대 쪽)이 작아지고 가까운 쪽에 두께가 보인다
const SHS={};function shieldSide(i,id){if(SHS[id])return SHS[id];const n=192,w=Math.round(n*.56),e=11,c=document.createElement('canvas');c.width=w+e;c.height=n;const g=c.getContext('2d'),face=(X,dim)=>{for(let x=0;x<w;x++){const u=x/w,h=n*(1-.2*u);g.drawImage(i,u*i.width,0,Math.max(1,i.width/w),i.height,X+x,(n-h)/2,1.6,h)}if(dim){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(40,24,14,.72)';g.fillRect(0,0,c.width,n);g.globalCompositeOperation='source-over'}};
  for(let k=0;k<e;k+=2)face(k);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(40,24,14,.72)';g.fillRect(0,0,c.width,n);g.globalCompositeOperation='source-over';face(e);const q=g.createLinearGradient(e,0,w+e,0);q.addColorStop(0,'rgba(20,12,6,0)');q.addColorStop(1,'rgba(20,12,6,.32)');g.globalCompositeOperation='source-atop';g.fillStyle=q;g.fillRect(e,0,w,n);return SHS[id]=c}
function gImg(x){const id=x.k+x.t;let i=GIMG[id];if(!i){i=GIMG[id]=new Image;i.src=GART[id]||'data:image/svg+xml,'+encodeURIComponent(gSvg0(x.k,x.t).replace('<svg ','<svg width="192" height="192" '))}return i.complete&&i.width?i:null}
// X,Y 발 자리, wd·ht 캐릭터 그림 크기, po 자세
function holdWeapon(f,X,Y,wd,ht,po,op=1){const x=gAt('w'),i=x&&gImg(x);if(!i)return;const q=po.sq,pt=(u,v)=>[(u-.5+po.sh*(1-v))*wd*(2-q),(v-1)*ht*q];f.save();f.globalAlpha=op;f.translate(X,Y);f.rotate(po.b);
  const hk=heroKey(G.d.hero),st=stance(),im=st?IMG[poseK()]:IMG.hero1,fist=([u,v,a,b])=>{const[px,py]=pt(u,v),W=wd*(2-q),H=ht*q;f.save();f.beginPath();f.ellipse(px,py,a*W,b*H,0,0,7);f.clip();f.drawImage(im,px-u*W,py-v*H,W,H);f.restore()};
  if(x.k=='bow'){const F=(FIST[hk]||FIST.hm)[1],[gx,gy,r]=BOWG(x),z=ht*.5,p=pt(F[0],F[1]);f.save();f.translate(...p);f.rotate(r+po.ph*2);f.drawImage(i,-gx*z,-gy*z,z,z);f.restore();fist(F);return f.restore()}
  if(!st){const z=ht*.42;f.translate((.35+po.pw)*wd,-.4*ht+po.ph*wd);f.drawImage(i,-z/2,-z/2,z,z);return f.restore()}
  const F=FIST[hk]||FIST.hm,A=pt(...F[0]),C=pt(...F[1]),draw=(px,py,r,z,sx=1)=>{f.save();f.translate(px,py);f.rotate(r);f.scale(sx,1);f.drawImage(i,-z/2,-z/2,z,z);f.restore()};
  if(x.k=='spear'){const r=Math.atan2(C[1]-A[1],C[0]-A[0]),sl=po.pw*wd*1.5,m=.62;draw(A[0]+(C[0]-A[0])*m+Math.cos(r)*sl,A[1]+(C[1]-A[1])*m+Math.sin(r)*sl,r+PI/4,ht*.63);fist(F[0])}
  if(x.k=='shield'){const c=pt(.93,.62),S=shieldSide(i,x.k+x.t),H=ht*.62,W=H*S.width/S.height;f.drawImage(S,c[0]+po.pw*wd*1.3-W/2,c[1]-H/2,W,H)}
  if(x.k=='staff'){const r=-.34+po.ph*2.4+po.pw*1.2,g=ht*.17;draw(A[0]+Math.cos(r)*g,A[1]+Math.sin(r)*g,r+PI/4,ht*.5);fist(F[0])}
  f.restore()}
function drawWeapon(f,u,X,Y,wd,ht,po){holdWeapon(f,X,Y,wd,ht,po,u.op)}
// 캐릭터 화면에 보여줄, 무기를 든 그림
let MPIC={};function mePic(){const x=gAt('w');if(!x||!HS.img)return ART.hero1;const id=x.k+x.t;if(MPIC.id==id&&MPIC.h==HS.img)return MPIC.u;if(!gImg(x)){setTimeout(()=>{if(inS('내 캐릭터')&&gImg(x))meDraw()},120);return ART.hero1}
  const im=stance()?IMG[poseK()]:IMG.hero1,W=im.width,H=im.height,c=document.createElement('canvas');c.width=Math.round(W*(x.k=='bow'?1.5:x.k=='spear'?1.75:1.5));c.height=Math.round(H*1.06);const g=c.getContext('2d'),X=c.width/2-(x.k=='spear'?W*.1:W*.12),Y=H*1.03;g.drawImage(im,X-W/2,Y-H,W,H);holdWeapon(g,X,Y,W,H,REST);MPIC={id,h:HS.img,u:c.toDataURL()};return MPIC.u}
const gStat=(x,cut)=>{const S=GEAR[x.k];return S.st?S.st[x.t].map((v,i)=>v?`<span class="${v>0?'up':'dn'}">${STN[i]} ${v>0?'+':''}${v}</span>`:'').filter(Boolean).join(' · ')+(x.eg?` · <span class="up">차례마다 엠버 +${x.eg}</span>`:''):`<span class="mut">엠버를 써서 거는 주술</span>`};
const gSkill=x=>{const s=gSk(x);return s?`<p class="mut">${ecB(s.c)}<b>${s.n}</b> ${skD(s)}</p>`:''};
const EMI={w:'spear',h:'hheavy',a:'aheavy',n:'ward',r:'thorn'};
const gearRow=()=>{const w=gAt('w');return`<div class="gsl">${Object.keys(SLOTN).map(s=>{const x=gAt(s);return`<button data-a="gslot" data-v="${s}" class="${x?'':'em'}">${gNewIn(s).length?'<span class="nw">!</span>':''}${gSvg(x?x.k:EMI[s],x?x.t:0)}<span>${x?gName(x).replace(' 투구',''):SLOTN[s]}</span></button>`}).join('')}</div><button class="bgb" data-a="bag">${gNew().length?'<span class="nw">!</span>':''}가방<small>장비 ${gInv().length}개 · 재료</small></button>${SPEC.hero.sk.length?`<div class="sum skb" style="display:block"><div class="opt"><span>무기 기술과 주술</span><span class="mut">차례마다 엠버 <b class="egn">+${SPEC.hero.eg}</b></span></div>${SPEC.hero.sk.map(s=>`<div class="sk1">${ecB(s.c)}<div><b>${s.n}</b> <span class="mut">${tier(s.c)}</span><p>${skD(s,1)}</p></div></div>`).join('')}${w?`<p class="mut">기본 공격: ${{bow:'제자리에서 쏴요',spear:'찔러요',shield:`밀치기 (공격 ${pc(GEAR.shield.push[0])} + 방어 ${pc(GEAR.shield.push[1])})`,staff:`준 피해의 ${pc(GEAR.staff.leech[w.t])}만큼 가장 다친 동료 회복`}[w.k]}</p>`:''}</div>`:''}`};
// 가진 장비 한 줄: 능력, 장착·벗기, 팔기, 분해
const gRow=(x,s)=>{const on=Object.keys(gEq()).find(k=>gEq()[k]==x.id),low=heroM().lv<GT[x.t].lv;return`<div class="gr1 ${on?'on':''}">${gSvg(x.k,x.t)}<div><h4>${gName(x)}${F.gn.has(x.id)?' <b class="gnb">새로 얻음</b>':''}</h4><p>${gStat(x)}</p>${gSkill(x)}</div><div class="bt">${on?`<button data-a="goff" data-v="${on}">벗기</button>`:`<button class="go" data-a="gon" data-v="${x.id}:${s}" ${low?'disabled':''}>${low?`Lv.${GT[x.t].lv}부터`:'장착'}</button><div class="bt2"><button data-a="gsell" data-v="${x.id}">${F.sl==x.id?'정말?':'팔기'}<small>${gPrice(x)}골드</small></button><button data-a="gsalv" data-v="${x.id}">${F.sl=='s'+x.id?'정말?':'분해'}<small>${MATS[MOF[x.k]].n}</small></button></div>`}</div></div>`},gBack=()=>redraw(()=>inS('가방')?bagTab():gearPick(F.gs));
// 칸을 누르면: 가진 장비 고르기
function gearPick(s){if(F.gs!=s||!inS(SLOTN[s]))F.gn=new Set(gNewIn(s));if(F.gn.size&&G.d.gnew){G.d.gnew=gNew().filter(id=>!F.gn.has(id))}F.gs=s;const L=gInv().filter(x=>GEAR[x.k].s==s[0]).sort((a,b)=>F.gn.has(b.id)-F.gn.has(a.id)||b.t-a.t||a.k.localeCompare(b.k));
  sheet(SLOTN[s],`<div class="gl"><div class="row"><button data-a="me">캐릭터로</button><button class="go" data-a="gshop" data-v="${s[0]}">상점에서 보기</button></div>${L.map(x=>gRow(x,s)).join('')||'<p class="mut">아직 가진 장비가 없어요.</p>'}</div>`,1)}
const gPrice=x=>Math.floor(GEAR[x.k].c[x.t]*.25);
function gWear(f){const m=heroM(),r=m.hp/maxHp(m);f();hsSync(m);m.hp=m.hp>0?Math.max(1,Math.round(maxHp(m)*Math.min(1,r))):0}
// 상점 장비 칸
function gearShop(){const t=F.gt??(F.gt=Math.max(0,GT.findLastIndex(g=>heroM().lv>=g.lv))),lv=heroM().lv,D=G.d,own=k=>gInv().filter(x=>x.k==k&&x.t==t).length;
  return`<div class="gl"><div class="seg">${GT.map((g,i)=>`<button data-a="gtier" data-v="${i}" class="${t==i?'on':''}">${g.n} Lv.${g.lv}</button>`).join('')}</div>${[['w','무기'],['h','투구'],['a','갑옷'],['n','목걸이'],['r','반지']].map(([s,n])=>`<h3 class="gh" id="gs-${s}">${n}</h3>${Object.keys(GEAR).filter(k=>GEAR[k].s==s).map(k=>{const x={k,t},c=GEAR[k].c[t],o=own(k),low=lv<GT[t].lv;return`<div class="gr1">${gSvg(k,t)}<div><h4>${gName(x)}${o?' <span class="mut">보유</span>':''}</h4><p>${gStat(x)}</p>${gSkill(x)}</div><div class="bt"><button class="go" data-a="gbuy" data-v="${k}" ${low||D.gold<c?'disabled':''}>${low?`Lv.${GT[t].lv}부터`:'사기'}<small>${c.toLocaleString()}골드</small></button></div></div>`}).join('')}`).join('')}<p class="mut">더 좋은 장비는 상점에서 팔지 않아요.</p></div>`}
Object.assign(A,{gslot:s=>{F.sl=0;gearPick(s)},gtier(t){F.gt=+t;redraw(shopTab)},gshop(s){F.sh='gear';F.gt=undefined;shopTab();const e=$('gs-'+s);if(e)e.scrollIntoView({block:'start'})},
  gbuy(k){const t=F.gt,c=GEAR[k].c[t];if(G.d.gold<c||heroM().lv<GT[t].lv)return;G.d.gold-=c;const x={id:'g'+(++uid),k,t},s=GEAR[k].s,E=gEq();gInv().push(x);const free=gAt(s)?0:s;if(free)gWear(()=>{E[free]=x.id});sfx('seal');toast(`${gName(x)}: ${free?'바로 장착했어요':'캐릭터에서 장착해요'}`);redraw(shopTab)},
  gon(v){const[id,s]=v.split(':'),x=gInv().find(o=>o.id==id),E=gEq();if(!x||heroM().lv<GT[x.t].lv||GEAR[x.k].s!=s[0])return;gWear(()=>{E[s]=x.id});F.bk=bagKey(x);sfx('up');gBack()},
  goff(s){const x=gAt(s);gWear(()=>{delete gEq()[s]});if(x)F.bk=bagKey(x);gBack()},
  gsell(id){const x=gInv().find(o=>o.id==id);if(!x||Object.values(gEq()).includes(id))return;if(F.sl!=id){F.sl=id;return gBack()}F.sl=0;G.d.inv=gInv().filter(o=>o!==x);G.d.gold+=gPrice(x);toast(`${gName(x)}: 골드 +${gPrice(x)}`);gBack()}});

// ── 가방: 가진 장비를 한눈에, 재료는 옆 칸(loot.js matTab) ──
const bagHead=t=>`<div class="row"><button data-a="me">캐릭터로</button></div><div class="seg bgt"><button data-a="bag" data-v="g" class="${t=='g'?'on':''}">장비</button><button data-a="bag" data-v="m" class="${t=='m'?'on':''}">재료</button></div>`;
const bagKey=x=>(gWorn(x)?'*':'')+x.k+x.t+(x.eg||'');
function bagTab(){if(!inS('가방')||F.bt!='g'){F.gn=new Set(gNew());F.bk=null;G.d.gnew=0}F.bt='g';
  const M=new Map,o='whanr';for(const x of gInv()){const k=bagKey(x);M.has(k)?M.get(k).push(x):M.set(k,[x])}
  const nw=L=>L.some(x=>F.gn.has(x.id)),L=[...M].sort(([a,A],[b,B])=>gWorn(B[0])-gWorn(A[0])||nw(B)-nw(A)||o.indexOf(GEAR[A[0].k].s)-o.indexOf(GEAR[B[0].k].s)||B[0].t-A[0].t||(a<b?-1:1)),s=M.get(F.bk);
  sheet('가방',`<div class="gl bgw">${bagHead('g')}${L.length?`<div class="bgs">${L.map(([k,X])=>`<button data-a="bagp" data-v="${k}" class="${F.bk==k?'on':''}">${nw(X)?'<span class="nw">!</span>':''}${gSvg(X[0].k,X[0].t)}<span>${gName(X[0])}</span>${gWorn(X[0])?'<i class="bw">장착 중</i>':X.length>1?`<i>${X.length}개</i>`:''}</button>`).join('')}</div>${s?`<div class="bagd">${gRow(s[0],GEAR[s[0].k].s)}</div>`:'<p class="mut">장비를 누르면 능력을 볼 수 있어요.</p>'}`:'<p class="mut">아직 가진 장비가 없어요.</p>'}</div>`,1)}
Object.assign(A,{bag(v){F.sl=0;SQ=-1;v=='m'?matTab():bagTab()},bagp(k){F.sl=0;F.bk=F.bk==k?null:k;redraw(bagTab)}});
