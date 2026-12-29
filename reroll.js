// ── 다시 태어나기: Lv.1로 돌아가며 초기치와 성장률을 새로 뽑는다. 필드에서 잡을 수 없는 엠버린만(시작·룰렛·퓨전 등). 한 마리에 5번, 갈수록 비싸진다. 되돌릴 수 없다 ──
// 필드에서도 나오는 종류를 룰렛 따위로 줄 때는 m.sp=1을 달아 두면 된다
const canRe=m=>!isWild(m)&&(m.sp||!(GET[m.s]||[]).some(r=>r.t=='zone')),reN=m=>RULE.reCost.length-(m.rr||0);
function reBox(m){if(!canRe(m)||Q.s.i<QS.length)return'';const n=reN(m),c=RULE.reCost[m.rr||0];
  return`<div class="reb"><div class="opt"><b>다시 태어나기</b><span class="rep" aria-label="${n}번 남음">${RULE.reCost.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span></div>${n?`<span class="mut">Lv.1로 돌아가고 초기치와 성장률을 새로 받아요</span><button class="go" data-a="reroll" data-v="${m.id}" ${G.d.gold<c?'disabled':''}>${F.re==m.id?m.lv>1?`Lv.${m.lv} → Lv.1! 정말 뽑을까요?`:'지금 값은 사라져요. 뽑을까요?':`초기치·성장률 다시 뽑기<small>${c.toLocaleString()}골드${G.d.gold<c?' · 골드 부족':''}</small>`}</button>`:'<span class="mut">다섯 번을 모두 썼어요</span>'}</div>`}
Object.assign(A,{reroll(id){const m=G.mon(id),c=RULE.reCost[m&&m.rr||0];if(!m||!canRe(m)||!c||G.d.gold<c)return;if(F.re!=m.id){F.re=m.id;return redraw(()=>detail(m))}F.re=0;
  const og=initG(m),ot=tot(m.i0),ig=roll(m.rare?RULE.rareI:RULE.initP),gg=roll(m.rare?RULE.rareG[GR[ig]]:RULE.growP[GR[ig]]),n=newMon(m.s,1,ig,gg);G.d.gold-=c;
  // 새로 태어난 셈: 레벨, 경험치, 진화, 초기치, 성장률을 모두 처음부터. 색과 잠금, 팀 자리는 그대로
  Object.assign(m,{lv:1,cl:1,xp:0,ev:0,i0:n.i0,g:n.g,st:n.st,c0:n.c0,bt:n.bt,btS:0,evp:0,nd:[0,0,0,0],rr:(m.rr||0)+1});delete m.fd;m.hp=maxHp(m);const g=initG(m),b=rec(m.s);b.i|=1<<g;
  sfx(g>=3?'evo':g>og?'seal':'throw');toast(`초기 ${GR[og]} → ${GR[g]}급 (총합 ${n2(ot)} → ${n2(tot(m.i0))})`);redraw(()=>detail(m));const t=$('shB').querySelector('.it');if(t)t.classList.add('flash');
  if(g>=4)scene({img:form(m),rare:m.rare,t:`초기 ${GR[g]}급!`,s:`${SPEC[m.s].n} · 초기 총합 ${n2(tot(m.i0))}`,auto:false})}});
