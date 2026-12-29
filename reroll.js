// ── 초기치 다시 뽑기: 필드에서 잡을 수 없는 엠버린만(시작·룰렛·퓨전 등). 한 마리에 5번, 갈수록 비싸진다. 값은 바로 바뀌고 되돌릴 수 없다 ──
// 필드에서도 나오는 종류를 룰렛 따위로 줄 때는 m.sp=1을 달아 두면 된다
const canRe=m=>!isWild(m)&&(m.sp||!(GET[m.s]||[]).some(r=>r.t=='zone')),reN=m=>RULE.reCost.length-(m.rr||0);
function reBox(m){if(!canRe(m)||Q.s.i<QS.length)return'';const n=reN(m),c=RULE.reCost[m.rr||0];
  return`<div class="reb"><div class="opt"><b>초기치 다시 뽑기</b><span class="rep" aria-label="${n}번 남음">${RULE.reCost.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span></div>${n?`<button class="go" data-a="reroll" data-v="${m.id}" ${G.d.gold<c?'disabled':''}>${F.re==m.id?'지금 값은 사라져요. 뽑을까요?':`다시 뽑기<small>${c.toLocaleString()}골드${G.d.gold<c?' · 골드 부족':''}</small>`}</button>`:'<span class="mut">다섯 번을 모두 썼어요</span>'}</div>`}
Object.assign(A,{reroll(id){const m=G.mon(id),c=RULE.reCost[m&&m.rr||0];if(!m||!canRe(m)||!c||G.d.gold<c)return;if(F.re!=m.id){F.re=m.id;return redraw(()=>detail(m))}F.re=0;
  const o=m.i0,og=initG(m),hp=m.hp/maxHp(m),i0=rollInit(m.s,roll(m.rare?RULE.rareI:RULE.initP));G.d.gold-=c;m.rr=(m.rr||0)+1;
  for(let i=0;i<4;i++){m.st[i]+=i0[i]-o[i];m.c0[i]+=i0[i]-o[i]}m.i0=i0;m.hp=Math.max(m.hp>0?1:0,Math.round(maxHp(m)*hp));const g=initG(m),b=rec(m.s);b.i|=1<<g;
  sfx(g>=3?'evo':g>og?'seal':'throw');toast(`초기 ${GR[og]} → ${GR[g]}급 (총합 ${n2(tot(o))} → ${n2(tot(i0))})`);redraw(()=>detail(m));const t=$('shB').querySelector('.it');if(t)t.classList.add('flash');
  if(g>=4)scene({img:form(m),rare:m.rare,t:`초기 ${GR[g]}급!`,s:`${SPEC[m.s].n} · 초기 총합 ${n2(tot(i0))}`,auto:false})}});
