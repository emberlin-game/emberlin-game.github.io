// ── 일괄 놓아주기: 급수·레벨·종류로 걸러서 한 번에. 팀, 잠근 카드, 색이 다른 희귀 카드는 절대 걸리지 않는다 ──
// 급수는 초기와 성장 가운데 높은 쪽으로 본다 (좋은 카드를 실수로 놓아주지 않게)
const FF={w:'mons',g:1,l:0,s:'',off:new Set,ok:0};
const freeG=m=>{const w=growth(m);return Math.max(isWild(m)?0:initG(m),w?w.g:0)};
const freeL=()=>G.d[FF.w].filter(m=>!m.lock&&!m.rare&&!G.d.party.includes(m.id)&&(FF.g<0||freeG(m)<=FF.g)&&(!FF.l||m.lv<=FF.l)&&(!FF.s||m.s==FF.s));
function freeTab(){const L=freeL(),go=L.filter(m=>!FF.off.has(m.id)),bd=go.reduce((a,m)=>a+bondOf(m),0),seg=(k,o)=>`<div class="seg">${o.map(([v,n])=>`<button data-a="ff" data-v="${k}:${v}" class="${String(FF[k])==String(v)?'on':''}">${n}</button>`).join('')}</div>`,kinds=[...new Set(G.d[FF.w].map(m=>m.s))];
  sheet('일괄 놓아주기',`<div class="whh ffh">${seg('w',[['mons','보관함'],['wh','창고']])}
  <div class="ffr"><b>급수</b>${seg('g',[[-1,'전체'],[0,'D'],[1,'C 이하'],[2,'B 이하'],[3,'A 이하']])}</div>
  <div class="ffr"><b>레벨</b>${seg('l',[[0,'전체'],[1,'1'],[5,'5 이하'],[10,'10 이하'],[20,'20 이하']])}</div>
  ${kinds.length>1?`<div class="ffr"><b>종류</b>${seg('s',[['','전체'],...kinds.map(s=>[s,SPEC[s].n])])}</div>`:''}
  <div class="row"><button class="rd" data-a="ffgo" ${go.length?'':'disabled'}>${FF.ok&&go.length?`정말 ${go.length}장을 놓아줄까요?`:go.length?`${go.length}장 놓아주기<small>골드 +${go.length*3}${bd?` · 인연 +${bd}`:''}</small>`:'고른 카드가 없어요'}</button>${L.length?`<button data-a="ffall">${go.length?'모두 빼기':'모두 고르기'}</button>`:''}</div></div>
  <div class="sth2"><span class="mut">누르면 빼거나 넣어요 · 팀, 잠금, 희귀는 제외</span></div><div class="grid">${sorted(L).map(m=>mcard(m).replace('data-a="mon"',`data-a="ffsel" aria-pressed="${!FF.off.has(m.id)}"`).replace('class="mon',`class="mon${FF.off.has(m.id)?'':' pick'}`)).join('')||'<p class="mut" style="grid-column:1/-1">조건에 맞는 카드가 없어요.</p>'}</div>`,'wide')}
Object.assign(A,{freeTab(v){Object.assign(FF,{w:v||'mons',g:1,l:0,s:'',off:new Set,ok:0});freeTab()},
  ff(v){const[k,x]=v.split(':');FF[k]=k=='g'||k=='l'?+x:x;if(k=='w')FF.s='';FF.off=new Set;FF.ok=0;redraw(freeTab)},
  ffsel(id){id=+id;FF.ok=0;FF.off.has(id)?FF.off.delete(id):FF.off.add(id);redraw(freeTab)},
  ffall(){FF.ok=0;const L=freeL();FF.off=L.every(m=>FF.off.has(m.id))?new Set:new Set(L.map(m=>m.id));redraw(freeTab)},
  ffgo(){const go=new Set(freeL().filter(m=>!FF.off.has(m.id)));if(!go.size)return;if(!FF.ok){FF.ok=1;return redraw(freeTab)}FF.ok=0;const bd=[...go].reduce((a,m)=>a+bondOf(m),0);G.d[FF.w]=G.d[FF.w].filter(m=>!go.has(m));G.d.gold+=go.size*3;addBond(bd);FF.off=new Set;toast(`${go.size}장을 놓아줬어요. 골드 +${go.size*3}${bd?`, 인연 +${bd}`:''}`);redraw(freeTab)}});
