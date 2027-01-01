// ── 다시 태어나기: Lv.1로 돌아가며 초기치와 성장률을 새로 뽑는다. 필드에서 잡을 수 없는 엠버린만(시작·룰렛·퓨전 등). 한 마리에 5번, 갈수록 비싸진다. 되돌릴 수 없다 ──
// 필드에서도 나오는 종류를 룰렛 따위로 줄 때는 m.sp=1을 달아 두면 된다
const canRe=m=>!isWild(m)&&(m.sp||!(GET[m.s]||[]).some(r=>r.t=='zone')),reN=m=>RULE.reCost.length-(m.rr||0);
function reBox(m){if(!canRe(m)||Q.s.i<QS.length)return'';const n=reN(m),c=RULE.reCost[m.rr||0];
  const H=m.rh||[],open=!n&&H.length&&!m.rd,row=(h,i)=>{const last=i==H.length-1,k=F.rk&&F.rk.id==m.id&&F.rk.i==i;return`<div class="rhr ${last?'now':''}"><b>${h.n?h.n+'번째':'처음'}${last?'<small>지금</small>':''}</b><span>${gb(initG({...m,i0:h.i0}))}</span><span>${gg2({h:gradeH(m.s,h.g),g:gradeA(m.s,h.g),sure:1})}</span>${open?`<button class="${k?'go':''}" data-a="repick" data-v="${m.id}:${i}">${k?last||m.lv==1?'정말요?':'Lv.1로! 정말요?':last?'그대로':'고르기'}</button>`:''}</div>`};
  return`<div class="reb"><div class="opt"><b>다시 태어나기</b><span class="rep" aria-label="${n}번 남음">${RULE.reCost.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span></div>${n?`<span class="mut">Lv.1로 돌아가고 초기치와 성장률을 새로 받아요<br>다섯 번을 다 쓰면 나온 값 중에서 하나를 고를 수 있어요</span><button class="go" data-a="reroll" data-v="${m.id}" ${G.d.gold<c?'disabled':''}>${F.re==m.id?m.lv>1?`Lv.${m.lv} → Lv.1! 정말 뽑을까요?`:'새로 뽑을까요?':`초기치·성장률 다시 뽑기<small>${c.toLocaleString()}골드${G.d.gold<c?' · 골드 부족':''}</small>`}</button>`:open?'<span class="mut"><b>이 중에서 하나를 고르세요!</b> 딱 한 번만 고를 수 있어요</span>':'<span class="mut">다섯 번을 모두 썼어요</span>'}${H.length?`<div class="rh ${open?'op':''}"><div class="rhr rhh"><b></b><span>초기</span><span>성장</span>${open?'<i></i>':''}</div>${H.map(row).join('')}</div>`:''}</div>`}
Object.assign(A,{repick(v){const[id,x]=String(v).split(':'),m=G.mon(id),i=+x,h=m&&m.rh&&m.rh[i];if(!h||m.rd||reN(m))return;if(!F.rk||F.rk.id!=m.id||F.rk.i!=i){F.rk={id:m.id,i};return redraw(()=>detail(m))}F.rk=0;
  if(i<m.rh.length-1)reborn(m,h);m.rd=1;delete m.rh;sfx('evo');toast(`초기 ${GR[initG(m)]}급으로 정했어요!`);G.save();redraw(()=>detail(m))},
 reroll(id){const m=G.mon(id),c=RULE.reCost[m&&m.rr||0];if(!m||!canRe(m)||!c||G.d.gold<c)return;if(F.re!=m.id){F.re=m.id;return redraw(()=>detail(m))}F.re=0;
  const og=initG(m),ot=t3(m.i0),ig=roll(m.rare?RULE.rareI:RULE.reP),gg=roll(m.rare?RULE.rareG[GR[ig]]:RULE.growP[GR[ig]]),n=newMon(m.s,1,ig,gg,!!m.rare);G.d.gold-=c;if(!(m.rh||[]).length)reRec(m);
  // 새로 태어난 셈: 레벨, 경험치, 진화, 초기치, 성장률을 모두 처음부터. 색과 잠금, 팀 자리는 그대로
  reborn(m,n);m.rr=(m.rr||0)+1;reRec(m);const g=initG(m),b=rec(m.s);b.i|=1<<g;
  sfx(g>=3?'evo':g>og?'seal':'throw');toast(`초기 ${GR[og]} → ${GR[g]}급 (공방속 ${ot} → ${t3(m.i0)})`);redraw(()=>detail(m));const t=$('shB').querySelector('.it');if(t)t.classList.add('flash');
  if(g>=4)scene({img:form(m),rare:m.rare,t:`초기 ${GR[g]}급!`,s:`${NM(m)} · 초기 공방속 ${t3(m.i0)}`,auto:false})}});
