// ── 일괄 놓아주기: 급수·레벨로 걸러서 한 번에. 팀과 잠근 카드는 절대 걸리지 않고, 이로치는 '넣기'를 골랐을 때만 나온다 ──
// 급수는 초기와 성장 가운데 높은 쪽으로 본다 (좋은 카드를 실수로 놓아주지 않게)
const FF={w:'mons',g:1,l:0,r:0,on:new Set,ok:0};
const freeG=m=>{const w=growth(m);return Math.max(isWild(m)?0:initG(m),w?w.g:0)};
const freeL=()=>G.d[FF.w].filter(m=>!m.lock&&(FF.r||!m.rare)&&!G.d.party.includes(m.id)&&(FF.g<0||freeG(m)<=FF.g)&&(!FF.l||m.lv<=FF.l));
function freeTab(){const L=freeL(),A0=G.d[FF.w],ex=[['팀',m=>G.d.party.includes(m.id)],['잠금',m=>m.lock],['이로치',m=>!FF.r&&m.rare]],seen=new Set,why=ex.map(([n,f])=>{const c=A0.filter(m=>!seen.has(m)&&f(m));c.forEach(m=>seen.add(m));return c.length?`${n} ${c.length}`:''}).filter(Boolean).join(' · '),go=L.filter(m=>FF.on.has(m.id)),bd=go.reduce((a,m)=>a+bondOf(m),0),seg=(k,o)=>`<div class="seg">${o.map(([v,n])=>`<button data-a="ff" data-v="${k}:${v}" class="${String(FF[k])==String(v)?'on':''}">${n}</button>`).join('')}</div>`;
  sheet('일괄 놓아주기',`<div class="whh ffh">${seg('w',[['mons','보관함'],['wh','창고']])}
  <div class="ffr"><b>급수</b>${seg('g',[[-1,'전체'],[0,'D'],[1,'C 이하'],[2,'B 이하'],[3,'A 이하']])}</div>
  <div class="ffr"><b>레벨</b>${seg('l',[[0,'전체'],[1,'1'],[5,'5 이하'],[10,'10 이하'],[20,'20 이하']])}</div>
  <div class="ffr"><b>이로치</b>${seg('r',[[0,'빼기'],[1,'넣기']])}</div>
  <div class="row"><button class="rd" data-a="ffgo" ${go.length?'':'disabled'}>${FF.ok&&go.length?`정말 ${go.length}장을 놓아줄까요?`:go.length?`${go.length}장 놓아주기<small>골드 +${go.length*3}${bd?` · 인연 +${bd}`:''}</small>`:'고른 카드가 없어요'}</button>${L.length?`<button data-a="ffall">${go.length==L.length?'모두 빼기':'모두 고르기'}</button>`:''}</div></div>
  <div class="sth2"><span class="mut">놓아줄 카드를 누르세요${why?`<br>제외: ${why}`:''}</span></div><div class="grid">${sorted(L).map(m=>mcard(m).replace('data-a="mon"',`data-a="ffsel" aria-pressed="${FF.on.has(m.id)}"`).replace('class="mon',`class="mon${FF.on.has(m.id)?' pick':''}`)).join('')||'<p class="mut" style="grid-column:1/-1">조건에 맞는 카드가 없어요.</p>'}</div>`,'wide')}
Object.assign(A,{freeTab(v){Object.assign(FF,{w:v||'mons',g:1,l:0,r:0,on:new Set,ok:0});freeTab()},
  ff(v){const[k,x]=v.split(':');FF[k]=k!='w'?+x:x;FF.on=new Set;FF.ok=0;redraw(freeTab)},
  ffsel(id){id=+id;FF.ok=0;FF.on.has(id)?FF.on.delete(id):FF.on.add(id);redraw(freeTab)},
  ffall(){FF.ok=0;const L=freeL();FF.on=L.every(m=>FF.on.has(m.id))?new Set:new Set(L.map(m=>m.id));redraw(freeTab)},
  ffgo(){const go=new Set(freeL().filter(m=>FF.on.has(m.id)));if(!go.size)return;if(!FF.ok){FF.ok=1;return redraw(freeTab)}FF.ok=0;const bd=[...go].reduce((a,m)=>a+bondOf(m),0);G.d[FF.w]=G.d[FF.w].filter(m=>!go.has(m));G.d.gold+=go.size*3;addBond(bd);FF.on=new Set;toast(`${go.size}장을 놓아줬어요. 골드 +${go.size*3}${bd?`, 인연 +${bd}`:''}`);redraw(freeTab)}});
