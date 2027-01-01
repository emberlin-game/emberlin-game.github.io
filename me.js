// ── 내 캐릭터: 스탯 나누기, 자리, 초기화. 기본 5·5·5·5 + 시작 10, 레벨업마다 3 (수치는 RULE.hero*) ──
let MS={d:[0,0,0,0],rs:0,note:''}; // d: 아직 확정하지 않은 스탯
const meLeft=()=>heroM().pt-MS.d.reduce((a,b)=>a+b,0);
function meTab(keep){const m=heroM(),new0=!hsSum(m);if(!keep||meLeft()<0)MS.d=[0,0,0,0];if(!keep)MS.rs=0;
  const L=meLeft(),gs=gSum(),used=MS.d.some(v=>v),s0=heroSt(m.sp),s1=heroSt(m.sp.map((v,i)=>v+MS.d[i])),c=m.lv*RULE.heroRe,b=(i,n,t,off)=>`<button data-a="mes" data-v="${i}:${n}" ${off?'disabled':''} aria-label="${SPN[i]} ${n>0?n+' 올리기':'내리기'}">${t}</button>`;
  sheet('내 캐릭터',`<div class="met">${MS.note?`<div class="men">${MS.note}</div>`:''}<div class="meh"><div class="im"><img src="${mePic()}" alt=""></div><div><h3>${SPEC.hero.n} Lv.${m.lv}</h3><div class="xb"><u style="width:${Math.min(100,m.xp/xpNeed(m.lv)*100)}%"></u><span>경험치 ${m.xp} / ${xpNeed(m.lv)}</span></div><div class="mes">${STN.map((n,i)=>{const A0=Math.max(0,s0[i]+gs[i]),B0=Math.max(0,s1[i]+gs[i]);return`<div><i>${n}</i><b class="${B0>A0?'up':''}">${B0>A0?`${A0} → ${B0}`:A0}</b></div>`}).join('')}</div><p class="mut">${raceOf().n} 특성: 팀 ${raceOf().bn} +5%</p></div></div>
  <div class="sum meb mep">${m.pt?`<div class="opt"><b>남은 스탯 <span class="evl">${L}</span></b><span class="spx">${[1,10].map(x=>`<button data-a="mex" data-v="${x}" class="${(MS.x||1)==x?'on':''}">${x}씩</button>`).join('')}</span></div>`:''}<div class="spg">${SPN.map((n,i)=>`<div class="${m.pt?'':'np'}"><p><b>${n}</b><span>${m.sp[i]}${MS.d[i]?`<em>+${MS.d[i]}</em>`:''}</span></p>${m.pt?b(i,-(MS.x||1),'−',!MS.d[i])+b(i,MS.x||1,'+',!L):''}</div>`).join('')}</div>${m.pt?`<div class="row"><button data-a="merec" ${L?'':'disabled'}>추천대로 나누기</button><button class="go" data-a="meok" ${used?'':'disabled'}>확정</button></div>`:''}</div>${gearRow()}<div class="sum meb"><p class="mut">레벨업마다 스탯 +${RULE.heroUp}</p><details class="mxd"><summary>하나 찍으면 이만큼 올라요</summary><table class="mxt"><tr><th></th>${S1.map(n=>`<th>${n}</th>`).join('')}</tr>${SPN.map((n,i)=>`<tr><th>${n}</th>${RULE.heroMx[i].map((v,j)=>`<td class="${i==j?'on':''}">${v?'+'+v:'-'}</td>`).join('')}</tr>`).join('')}</table><p class="mut">소수점은 쌓였다가 1이 되면 올라요</p></details>
  </div>
  ${new0?'':`<div class="row"><button data-a="mers" ${G.d.gold<c?'disabled':''}>${MS.rs?'정말 초기화할까요?':`스탯 초기화<small>${c.toLocaleString()}골드</small>`}</button></div>`}</div>`,1)}
const meDraw=()=>redraw(()=>meTab(1));
Object.assign(A,{me(){MS.note='';meTab()},
  mes(v){const[i,n]=v.split(':').map(Number),L=meLeft();MS.rs=0;MS.d[i]=n>0?MS.d[i]+Math.min(n,L):Math.max(0,MS.d[i]+n);meDraw()},
  mex(v){MS.x=+v;meDraw()},
  merec(){const m=heroM(),now=m.sp.map((v,i)=>v+MS.d[i]);hsRec(now,meLeft()).forEach((v,i)=>MS.d[i]+=v);meDraw()},
  meok(){const m=heroM();if(!MS.d.some(v=>v)||meLeft()<0)return;const d=MS.d;MS.d=[0,0,0,0];hsPut(d);MS.note='';sfx('up');toast('스탯을 올렸어요');G.save();if(MS.done){const f=MS.done;MS.done=0;sheet();f()}else meDraw()},
  mers(){const m=heroM(),c=m.lv*RULE.heroRe;if(G.d.gold<c)return;if(!MS.rs){MS.rs=1;return meDraw()}G.d.gold-=c;m.pt+=hsSum(m);m.sp=[0,0,0,0];hsSync(m);MS.d=[0,0,0,0];toast('스탯을 모두 돌려받았어요');redraw(()=>meTab())}});
// 처음 만들 때: 기본 스탯(RULE.hero0) 위에 heroPt를 나눈다. 그냥 닫으면 추천대로 나눈다
function meFirst(){return new Promise(res=>{G.busy=1;const end=()=>{clearInterval(t);MS.done=0;const m=heroM();if(!hsSum(m))hsPut(hsRec(m.sp,m.pt));m.hp=maxHp(m);G.busy=0;res()};MS.note=`<b>스탯 ${RULE.heroPt}</b>을 나눠 주세요!`;meTab();MS.done=end;const t=setInterval(()=>{if(!inS('내 캐릭터'))end()},200)})}
// 예전부터 하던 사람에게 한 번: 바뀐 팀과 스탯 안내
setInterval(()=>{const N=G.d.hsNew;if(!N||SH.open||B.on||G.busy||G.chat||!HS.img||!$('maker').classList.contains('hide')||!$('story').classList.contains('hide'))return;delete G.d.hsNew;const L=N.map(G.mon).filter(Boolean);
  MS.note=`<b>이제 캐릭터도 함께 싸워요!</b><br>팀은 <b>캐릭터 + 엠버린 2마리</b>예요.${L.length?`<br>${L.map(m=>`${NM(m)} Lv.${m.lv}`).join(', ')}은(는) 잠가서 보관함에 넣어뒀어요.`:''}<br>받은 <b>스탯 ${heroM().pt}</b>을 나눠 주세요.`;meTab();G.save()},600);
