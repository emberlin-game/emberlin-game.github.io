// ── 처음 하는 사람을 위한 퀘스트. 하나씩 해 보며 배운다. G.d.q={i:번호, c:횟수, s:안내를 봤는지} ──
const inS=t=>SH.open&&$('shT').textContent==t,own=s=>G.d.mons.find(m=>m.s==s&&!isWild(m)),inP=s=>G.party().find(m=>m.s==s),topLv=()=>Math.max(...G.d.mons.map(m=>m.lv));
const petAt=s=>Object.keys(SPOT).find(k=>SPOT[k].one&&SPOT[k].s==s);
const huntH=k=>()=>G.d.auto.on?'':!SH.open?'#nCatch':inS('사냥')?`[data-a="hunt"][data-v="${k}"]`:'';
const sealH=f=>()=>{const s=f();return G.d.auto.on?'':!SH.open?'#nSeal':inS('포획')?(F.seal==s?'#sbx [data-a="hunt"]':`.cg>[data-v="${s}"]`):''};
const lookH=f=>()=>Q.s.c>=1&&SH.open?'#shX':!SH.open?'#nMon':inS('엠버린')?`.cel.${f()}`:'',nT=()=>SPEC[pT()].n,nS=()=>SPEC[pS()].n;
const ELDER={h:{n:'촌장 마루',c:'촌장님',f:'img/f_maru.webp'},b:{n:'족장 어스름',c:'족장님',f:'img/f_dusk.webp'},d:{n:'대장장이 모루',c:'모루 아저씨',f:'img/f_moru.webp'},e:{n:'파수꾼 시아',c:'시아 님',f:'img/f_sia.webp'}},elder=()=>ELDER[G.d.hero?G.d.hero.r:'h']||ELDER.h;
const imgs=(...k)=>`<div class="qim">${k.map(x=>`<div>${pic(x)}</div>`).join('')}</div>`;
const QS=[
 {id:'fight',n:'싸우는 법 배우기',need:1,ring:5,go:()=>lesson(),h:()=>'',ok:q=>q.c>=1,
  t:()=>`<table class="qt"><tr><th>공격</th><td>엠버 0</td></tr><tr><th>기술</th><td>숫자만큼 엠버 사용</td></tr><tr><th>방어</th><td>피해 절반</td></tr><tr><th>봉인</th><td><b>캐릭터</b>만 할 수 있어요</td></tr></table>`,get how(){return jo(elder().c,'과','와')+' <b>연습 전투</b>'}},
 {id:'hunt',n:'찌토리를 3번 이기기',need:3,ring:5,at:()=>'rat',go:()=>huntTab(),h:huntH('rat'),ok:q=>q.c>=3||topLv()>=4,
  t:()=>`${imgs('rat1')}<p>가면 <b>알아서 싸워요.</b><br>이기면 경험치와 골드!</p>`,how:'<b>사냥</b> → 찌토리 굴 <b>가기</b>'},
 /* 다시 태어나기 연습: 찌토리는 언제나 무료. 여기서만 고른 뒤 원래 레벨로 돌려준다 (reBack) */
 {id:'re1',n:'찌토리 다시 태어나게 하기',need:1,ring:5,go:()=>{monTab()},pg:()=>{const r=own('rat');return[r&&r.rd?1:0,1]},
  h:()=>{const r=own('rat');return!r?'':!SH.open?'#nMon':inS('엠버린')?(inP('rat')?'.cel.rat':'.store .mon.rat'):inS(KN(r))&&reN(r)>0?'.reb [data-a="reroll"]':''},ok:()=>{const r=own('rat');return!r||!!r.rd||reN(r)<=0&&!(r.rh||[]).length},
  t:()=>`<p>성장이 마음에 안 들면 <b>처음부터 다시</b> 뽑을 수 있어요.<br><b>더 낮아질까 걱정 마세요!</b> 다섯 번을 다 쓴 다음, 나온 값 중에서 골라요.</p><table class="qt"><tr><th>급수</th><td><b class="g0">D</b> · <b class="g1">C</b> · <b class="g2">B</b> · <b class="g3">A</b> · <b class="g4">S</b> · <b class="g5">S+</b> 순서로 좋아요</td></tr><tr><th>성장</th><td><b>키워 봐야</b> 보여요. 많이 키운 뒤에 돌릴수록 정확해요</td></tr><tr><th>찌토리</th><td>다섯 번 모두 <b>무료</b></td></tr><tr><th>다른 엠버린</th><td><b>${RULE.reCost[0]}골드</b>부터, 할수록 비싸져요</td></tr><tr><th>레벨</th><td>다시 태어나면 <b>Lv.1</b>부터 키워요. <b>이번 연습만 특별히</b> 원래 레벨로 돌려줘요!</td></tr><tr><th>야생 엠버린</th><td>다시 뽑기 대신 <b>새로 잡아요</b></td></tr></table>`,how:'<b>엠버린</b> → <b>찌토리</b> → <b>다시 뽑기</b>'},
 {id:'heal',n:'치료소에 들르기',need:1,gold:30,go:()=>visit('heal'),ok:q=>q.c>=1,
  t:()=>`<p>모두 쓰러져도 <b>잃는 건 없어요.</b><br>치료소에서 바로 회복돼요.</p>`,how:'마을 <b>치료소</b> 들르기'},
 {id:'cap1',get n(){return nT()+' 봉인하기'},need:1,ring:5,get sp(){return pT()},at:()=>petAt(pT()),go:()=>{F.seal=0;sealTab()},h:sealH(pT),ok:()=>!!own(pT()),
  t:()=>`${imgs(pT()+1)}<p>카드에 봉인해 <b>팀</b>을 만들어요.<br><b>Lv.1</b>로 잡아야 크게 자라요!</p>`,get how(){return`<b>포획</b> → ${nT()} → <b>잡으러 가기</b>`}},
 {id:'team',get n(){return eul(nT())+' 팀에 넣기'},need:1,gold:50,go:()=>{monTab()},h:()=>!SH.open?'#nMon':inS('엠버린')?'.store .mon.'+pT():'[data-a="in"]',ok:()=>!!inP(pT()),
  t:()=>`<p>팀에 넣어야 함께 싸워요.<br><b>나 + 엠버린 2마리</b></p>`,get how(){return`<b>엠버린</b> → ${nT()} → <b>팀에 넣기</b>`}},
 {id:'cap2',get n(){return nS()+' 봉인하기'},need:1,ring:5,get sp(){return pS()},at:()=>petAt(pS()),go:()=>{F.seal=0;sealTab()},h:sealH(pS),ok:()=>!!own(pS()),
  t:()=>`${imgs(pS()+1)}<p>몸은 약하지만 <b>공격이 아주 강해요.</b></p>`,get how(){return`<b>포획</b> → ${nS()} → <b>잡으러 가기</b>`}},
 {id:'form',n:'잡은 엠버린 둘 다 팀에 넣기',need:1,gold:80,go:()=>{monTab()},h:()=>!SH.open?'#nMon':!inS('엠버린')?(inS(nT())&&!inP(pT())||inS(nS())&&!inP(pS())?(G.party().length<RULE.team?'[data-a="in"]':'[data-a="in"][data-o="rat"]'):'#shX'):!inP(pS())?'.store .mon.'+pS():'.store .mon.'+pT(),ok:()=>!!(inP(pT())&&inP(pS())),
  t:()=>`${imgs(pT()+1,pS()+1)}<p><b>찌토리</b> 대신 <b>${snT(inP(pS())?pT():pS())}</b>${eul(snT(inP(pS())?pT():pS())).slice(-1)} 팀에 넣어요.</p>`,get how(){return`<b>엠버린</b> → <b>${inP(pS())?nT():nS()}</b> → 찌토리와 <b>교체</b>`}},
 {id:'elem',n:'속성 상성 맞히기',need:1,ring:5,go:()=>quiz(),h:()=>'',ok:q=>q.c>=1,
  t:()=>`<div class="wh" style="width:min(100%,220px)">${wheelSvg(1)}</div><table class="qt"><tr><th>화살표 방향</th><td>피해 <b>125%</b></td></tr><tr><th>반대 방향</th><td>피해 <b>75%</b></td></tr></table>`,how:'<b>문제 하나</b> 맞히기'},
 {id:'stat',get n(){return nT()+' 능력치 살펴보기'},need:1,gold:50,go:()=>{monTab()},h:lookH(pT),ok:q=>q.c>=1&&!SH.open,
  t:()=>`<table class="qt"><tr><th>체력</th><td>버티는 힘</td></tr><tr><th>공격</th><td>때리는 힘</td></tr><tr><th>방어</th><td>피해 줄이기</td></tr><tr><th>순발력</th><td>선공 · 회피 · 명중</td></tr></table><p>${raceOf().n} 특성: <b>팀 ${raceOf().bn} +5%</b></p>`,get how(){return`<b>엠버린</b> → <b>${nT()}</b> 누르기`}},
 {id:'lv5',n:'잡은 엠버린 둘 다 Lv.5로 키우기',need:1,ring:5,at:()=>'rat',go:()=>huntTab(),h:huntH('rat'),pg:()=>lvN(G.d.mons.filter(m=>m.s!='rat'&&!isWild(m)),5),ok:()=>G.d.mons.filter(m=>m.s!='rat'&&!isWild(m)&&m.lv>=5).length>=2,
  t:()=>`<p>같은 엠버린도 <b>자라는 힘</b>이 달라요.<br>키워 봐야 알 수 있어요!</p>`,how:'<b>사냥</b> → 찌토리 굴 <b>가기</b>'},
 {id:'grade',n:'성장률과 급수 확인하기',need:1,gold:80,go:()=>{monTab()},h:lookH(pT),ok:q=>q.c>=1&&!SH.open,
  t:()=>`<p><b class="g0">D</b> · <b class="g1">C</b> · <b class="g2">B</b> · <b class="g3">A</b> · <b class="g4">S</b> · <b class="g5">S+</b> 순서로 좋아요</p><table class="qt"><tr><th>초기 급수</th><td>잡자마자 보여요</td></tr><tr><th>성장 급수</th><td><b>Lv.${RULE.knowLv}</b>에 확실해져요</td></tr><tr><th>S/A 라면</th><td>체력 <b class="g4">S</b> · 공방순 <b class="g3">A</b></td></tr></table>`,get how(){return`<b>엠버린</b> → ${nT()} 눌러 <b>총성장률</b> 보기`}},
 {id:'grass',get n(){return SPOT.grass.n+'에서 3번 이기기'},need:3,ring:10,at:()=>'grass',go:()=>huntTab(),h:huntH('grass'),ok:q=>q.c>=3,
  t:()=>`${imgs(pT()+1,pS()+1)}<p>Lv.5 ${jo(snT(pT()),'과','와')} ${snT(pS())}${iga(snT(pS())).slice(-1)} 나와요.<br>팀 <b>Lv.6</b>이면 넉넉해요.</p>`,get how(){return`<b>사냥</b> → ${SPOT.grass.n} <b>가기</b>`}},
 {id:'auto',n:'자동 포획으로 3마리 잡기',need:3,gold:200,ring:10,keep:1,at:()=>SPOT[G.d.auto.k].one?G.d.auto.k:petAt(pT()),go:()=>{F.seal=0;sealTab()},h:()=>G.d.auto.on&&SPOT[G.d.auto.k].one?'':!SH.open?'#nSeal':inS('포획')?(F.seal?'#sbx [data-a="hunt"]':'.cg>button'):'',ok:q=>q.c>=3,
  t:()=>`<p><b>끝없이 잡아서 S+급을 키워 봐요!</b></p><table class="qt"><tr><th>가득 차면</th><td><b>낮은 카드</b>부터 버리고 계속 잡아요</td></tr><tr><th>게임을 꺼도</th><td>${RULE.offMaxH}시간까지 대신 사냥</td></tr></table>`,how:'<b>포획</b> → 엠버린 → <b>잡으러 가기</b><br>보내 두면 알아서 잡아 와요'}];
const QL=()=>typeof chap=='function'&&typeof CHAP=='object'&&chap()?[...QS,...chap().Q,...typeof CH2=='object'&&hip().length?CH2:[],...typeof CH3=='object'&&hip().length?CH3:[],...typeof CH4=='object'&&hip().length?[...CH4,...CH5]:[]]:QS;
const qNo=()=>{const i=Q.s.i,q=Q.cur();return q.ch==5?['5장',i-QS.length-chap().Q.length-CH2.length-CH3.length-CH4.length+1,CH5.length]:q.ch==4?['4장',i-QS.length-chap().Q.length-CH2.length-CH3.length+1,CH4.length]:q.ch==3?['3장',i-QS.length-chap().Q.length-CH2.length+1,CH3.length]:q.ch==2?['2장',i-QS.length-chap().Q.length+1,CH2.length]:q.ch?[`${q.ch}장`,i-QS.length+1,chap().Q.length]:['퀘스트',i+1,QS.length]};
const Q={get s(){return G.d.q||(G.d.q=G.party().length>=RULE.team&&topLv()>=10?{i:QS.length,c:0,s:1}:{i:0,c:0,s:0})},cur(){return QL()[Q.s.i]},is(id){const q=Q.cur();return!!q&&q.id==id}};
// 배우는 동안: 잡을 차례에는 Lv.1 한 마리만, 확실하게 봉인된다
const qFoes=k=>{const q=Q.cur();return q&&q.sp==k&&!own(k)?[Object.assign(newMon(k,1),{rare:false})]:null};
const qEasy=e=>{const q=Q.cur();return!!q&&q.sp==e.m.s&&e.m.lv==1&&e.m.hp/e.mx<.65};
// 팀을 다 짜기 전에는 한 마리씩, 우리보다 센 상대는 나오지 않는다
// 첫 봉인부터 팀을 다 짤 때까지는 싸움이 끝날 때마다 모두 회복한다 (갓 잡은 엠버린은 체력이 거의 없다)
const qRest=()=>{const i=Q.s.i,a=QS.findIndex(q=>q.id=='cap1'),b=QS.findIndex(q=>q.id=='form');return i>=a&&i<=b};
const qSoft=L=>{if(G.party().length>=RULE.team&&Q.s.i>QS.findIndex(q=>q.id=='form'))return Q.s.i<=QS.findIndex(q=>q.id=='grass')?L.slice(0,3):L; /* 배우는 동안은 떼로 나오지 않는다 */const t=Math.max(2,Math.max(...G.party().map(m=>m.lv)));return L.slice(0,1).map(f=>f.lv>t?newMon(f.s,t):f)};
function qev(k,at){const q=Q.cur();if(!q)return;
  if(q.id=='kind'&&k=='got'&&Q.s.a&&G.d.auto.on&&G.d.auto.k==Q.s.a&&gotI(Q.s.a)&&!q.ok()){const n=Q.s.a=nextKind();setTimeout(()=>{if(G.d.auto.on&&!B.on)startAuto(n)},700)} /* 퀘스트로 떠난 포획은 다음 종류로 이어진다 */
  if(q.id=='door'&&k=='win'&&heroM().lv>=30&&!Q.s.up){Q.s.up=1;toast('캐릭터 Lv.30! 이제 정령의 문으로 가 봐요')}
  if(k=='win'&&q.z&&q.z()==at||k=='win'&&(q.id=='hunt'||q.id=='grass'&&G.d.auto.k=='grass')||k=='heal'&&q.id=='heal'||k=='detail'&&(q.id=='stat'||q.id=='grade')&&Q.s.s||k=='quiz'&&q.id=='elem'||k=='got'&&q.id=='auto'){Q.s.c++;G.save()}}
// 전투가 끝나자마자 완료한다: 다음 싸움이 시작되기 전에
const qFin=()=>{const q=Q.cur();if(q&&!G.chat&&!$('ghost')&&q.ok(Q.s))qDone()};
// Lv.1만 세는 봉인 퀘스트에서 Lv.2 이상을 잡았을 때
const qNeed1=m=>{const q=Q.cur();return!!q&&isWild(m)&&!q.ok(Q.s)&&(q.sp?q.sp==m.s:['one2','kind','one4','one5'].includes(q.id))};
const gift=q=>q.gf?q.gf:[q.ring?`빈 카드 ${q.ring}장`:'',q.gold?`골드 ${q.gold.toLocaleString()}`:'',q.gc?`금빛 카드 ${q.gc}장`:'',q.scent?`향수 ${q.scent}번`:''].filter(Boolean).join(', ');
// 화면 왼쪽에 띄우는 진행도 [지금, 목표]. 레벨 퀘스트는 목표 레벨이 된 엠버린 수
const qPg=q=>q.pg?q.pg():[q.ok(Q.s)?q.need:Math.min(Q.s.c,q.need),q.need],lvN=(L,n)=>[Math.min(2,L.filter(m=>m.lv>=n).length),2];
function questPage(){const s=Q.s,q=Q.cur();if(!q)return;s.s=1;G.save();sheet('퀘스트',`<div class="qp"><span class="qn">${q.ch?`${qNo()[0]} · `:''}${qNo()[1]} / ${qNo()[2]}</span><h3>${q.n}</h3>${q.t()}<div class="sum" style="display:block"><b>할 일</b>${q.need>1?` (${Math.min(s.c,q.need)}/${q.need})`:''}<br>${q.how}</div><p class="mut">보상: ${gift(q)}</p><div class="row"><button class="go" data-a="qgo">하러 가기</button></div></div>`);hud()}
const QZ=()=>({땅:['번개',['숲','번개','물']],번개:['물',['땅','불','물']],물:['불',['숲','불','땅']]})[SPEC[pT()].el]||['땅',['불','땅','물']]; // [정답, 보기]
function quiz(no){sheet('퀘스트',`<div class="qp"><div class="wh" style="width:min(100%,240px)">${wheelSvg(1)}</div><h3>${SPEC[pT()].el} 속성 ${jo(nT(),'은','는')}<br>누구에게 강할까요?</h3>${no?'<p style="color:var(--red)">아쉬워요! 화살표를 따라가 보세요.</p>':''}<div class="row">${QZ()[1].map(e=>`<button data-a="qans" data-v="${e}" style="background:${EC[e][1]};color:#fff">${e}</button>`).join('')}</div></div>`)}
function qDone(){const s=Q.s,q=Q.cur(),D=G.d;D.ring+=q.ring||0;D.gold+=q.gold||0;D.ring3=(D.ring3||0)+(q.gc||0);D.scent=(D.scent||0)+(q.scent||0);D.q={i:s.i+1,c:0,s:0};while(Q.cur()&&Q.cur().cave&&Q.cur().ok())D.q.i++; /* 먼저 점령해 둔 동굴은 건너뛴다 */if(q.talk)talks().push(q.id);sfx('evo');toast(q.cave?'퀘스트 완료!':`퀘스트 완료! ${gift(q)}`);if(D.auto.on&&!q.keep&&s.i<QS.length)stopAuto(); /* 배우기가 끝난 뒤에는 자동사냥·포획을 멈추지 않는다 */G.save();if(SH.open&&(s.i<QS.length||inS('퀘스트'))){const t=$('shT').textContent;const shut=()=>{if(t.endsWith('장 끝'))return;if($('ghost'))return setTimeout(shut,200);if(SH.open&&$('shT').textContent==t)sheet()};setTimeout(shut,800)}
  if(D.q.i==QS.length)talks().push('_end');hud()}
// 퀘스트 뒤에 할 이야기. 자동사냥 중에는 쌓아 두고, 왼쪽 알림을 누르거나 자동이 끝나면 들려준다
const talks=()=>{const D=G.d,q=Q.s;D.tks=D.tks||[];if(q.end){delete q.end;D.tks.push('_end')}if(q.tk){D.tks.push(q.tk);delete q.tk}return D.tks},qBusy=()=>G.d.auto.on&&Q.s.i>=QS.length,qNew=()=>!!Q.cur()&&Q.s.i>=QS.length&&(!Q.s.s||talks().length>0||Q.s.up>0);
// 배우기를 마치면 마을 어른이 칭찬과 다음 할 일을 한 번에 말한다. 1장 창은 저절로 띄우지 않고, 켜 둔 자동 포획은 이어서 한다
async function endTalk(){if(Q.s.i==QS.length)Q.s.s=1;G.save();const L=chap().ready;await chat(teamLv(10)?L.slice(0,-1):L);if(G.task)plan();hud()}
const helpTab=()=>sheet('도움말',QS.map(q=>`<details class="hz qh"><summary>${q.n}</summary><div class="qp">${q.t()}<p class="mut">${q.how}</p>${q.id=='fight'?'<div class="row"><button class="go" data-a="lesson">연습 전투 하기</button></div>':''}</div></details>`).join('')+`<details class="hz qh"><summary>엠버 게이지</summary><div class="qp"><table class="qt"><tr><th>일반 엠버린</th><td>차례마다 +${RULE.eg}</td></tr><tr><th>${GEM.replace('<svg','<svg class="gmi"')}희귀 엠버린</th><td>차례마다 +3</td></tr><tr><th>초급 기술</th><td>${ecB(1)}${ecB(2)}${ecB(3)}</td></tr><tr><th>중급 기술</th><td>${ecB(4)} 이상</td></tr></table></div></details><details class="hz qh"><summary>진화와 카드북</summary><div class="qp"><table class="qt"><tr><th>Lv.${RULE.evoLv}</th><td>성장 급수가 확실해지고<br>웅장한 성체로 진화해요</td></tr><tr><th>카드북</th><td>만난 엠버린을 모두 채워 봐요</td></tr></table></div></details><details class="hz qh"><summary>장비와 재료</summary><div class="qp"><table class="qt"><tr><th>얻기</th><td>싸워서 쓰러뜨리면 가끔 · 이로치는 더 잘</td></tr><tr><th>분해</th><td>장비 → 재료 (캐릭터 → 가방)</td></tr><tr><th>합치기</th><td>재료 100개 → 좋은 재료 1개</td></tr></table></div></details><details class="hz qh"><summary>골드 쓰는 법</summary><div class="qp"><table class="qt"><tr><th>카드</th><td>비쌀수록 잘 잡혀요</td></tr><tr><th>향수</th><td>Lv.1 확률 2배</td></tr><tr><th>넓히기</th><td>보관함·창고 자리</td></tr></table></div></details>`+'<details class="hz qh"><summary>속성 상성표</summary><div class="row"><button data-a="wheelp">상성표 보기</button></div></details>');
// 자꾸 지면 멈추고 무엇을 하면 좋은지 알려준다
function lostHelp(){const n=G.party().length,k=G.d.auto.k;if(n>=RULE.team&&(SPOT[k].m=='high'||SPOT[k].co)){const e=easyAt();stopAuto();G.loss=0;return sheet('잠깐!',`<div class="qp"><h3>여기는 아직 벅차요</h3><table class="qt"><tr><th>${SPOT[k].n}</th><td>권장 Lv.${recOf(k)}</td></tr><tr><th>우리 팀</th><td>평균 Lv.${teamAv()}</td></tr></table><p><b>${SPOT[e].n}</b>에서 레벨을 올리고 다시 와요.</p><div class="row"><button class="go" data-a="hunt" data-v="${e}">${ro(SPOT[e].n)} 가기</button><button data-a="hunt" data-v="${k}">그래도 다시</button></div></div>`)}stopAuto();G.loss=0;const cap=n<RULE.team;sheet('잠깐!',`<div class="qp"><h3>여기는 아직 벅차요</h3><p>${cap?`<b>엠버린 2마리</b>를 데려가면 훨씬 쉬워요.`:'<b>찌토리 굴</b>에서 레벨을 올리고 다시 와요.'}</p><div class="row"><button class="go" data-a="${cap?'toSeal':'hunt'}" data-v="rat">${cap?'포획하러 가기':'찌토리 굴로 가기'}</button><button data-a="hunt" data-v="${k}">그래도 다시</button></div></div>`)}
Object.assign(A,{qgo(){sheet();Q.cur()&&Q.cur().go()},qans(v){if(v==QZ()[0])qev('quiz');else quiz(1)},toSeal(){F.seal=0;sealTab()},help:helpTab,wheelp(){wheelTab()}});
// 왼쪽 진행도를 누르면 바로 하러 간다. 사냥터로 가는 퀘스트는 at에 자리 이름을 적어 두면 창 없이 떠나고, 나머지는 go를 한다. 이미 하는 중이면 내용을 보여준다
async function qRun(){const q=Q.cur(),a=G.d.auto;if(!q||G.busy||B.on||G.chat)return;if(qBusy()&&qNew()&&!(Q.s.up>0)){/* 반짝일 때: 밀린 이야기와 새 퀘스트를 보여주고, 닫으면 하던 자동을 이어 간다 */if(talks().length)await talk2();return questPage()}if(Q.s.up>0)Q.s.up=-1;const k=q.at&&q.at();if(k&&a.on&&a.k==k)return questPage();Q.s.s=1;if(k){if(q.id=='kind')Q.s.a=k;return A.hunt(k)}if(a.on)stopAuto();q.go()}
$('qbar').onclick=qRun;
// 사냥 중 새 퀘스트 알림: 싸우는 화면 왼쪽 아래에서 반짝인다. 누르면 하던 싸움을 마친 뒤 내용을 보여주고, 닫으면 자동사냥을 이어 간다
let QN=0;$('qnb').onclick=()=>{QN=QN?0:1};
function qnTick(free){const on=B.on&&G.d.auto.on&&qNew(),e=$('qnb'),t=QN?'이 싸움이 끝나면 보여줄게요':'✦ 새로운 퀘스트가 열렸어요!';e.classList.toggle('hide',!on);e.classList.toggle('ok',!!QN);if(e.textContent!=t)e.textContent=t;
  if(!QN)return;if(!qNew()){QN=0;return}if(free&&!SH.open&&$('talk').classList.contains('hide')&&!TQ.length){QN=0;qOpen()}}
async function qOpen(){if(talks().length)await talk2();if(Q.s.up>0)Q.s.up=-1;if(Q.cur())questPage()}
let qT=0,qEl=null;function qTick(now){if(now-qT<140||$('ghost'))return;qT=now;const q=Q.cur(),hid=k=>$(k).classList.contains('hide'),free=!B.on&&!G.busy&&hid('story')&&hid('maker')&&hid('scene'),bar=$('qbar');
  bar.classList.toggle('hide',!q);document.documentElement.style.setProperty('--bot',document.querySelector('#hud .bot').offsetHeight+'px');
  qnTick(free);
  {const w=qNew();if(bar.classList.contains('qnew')!=w)bar.classList.toggle('qnew',w)}
  if(talks().length&&free&&!qBusy()){if(!SH.open&&hid('talk'))talk2();return}
  if(q){const[n,t]=qPg(q),h=`<span>${qNew()?'새 퀘스트!':'퀘스트 진행'}</span><b>${q.n}</b><i>( ${n} / ${t} )</i>`;if(bar.dataset.h!=h){bar.dataset.h=h;bar.innerHTML=h}}
  let el=null;if(q&&free){const s=Q.s;if(q.ok(s)){qDone();return} /* 혼잣말이 떠 있어도 기다리지 않는다 */if(!s.s&&!SH.open&&hid('talk')&&!qBusy()){questPage();return}
    if(s.s&&q.h&&!inS('퀘스트')){const c=q.h();if(c)el=[...document.querySelectorAll(c)].find(e=>e.offsetWidth)||null}}
  if(el!==qEl){if(qEl)qEl.classList.remove('hint');if(el)el.classList.add('hint');qEl=el}
  const a=$('qarrow');a.classList.toggle('hide',!el);if(el){const r=el.getBoundingClientRect(),up=r.top<70;a.style.left=r.left+r.width/2+'px';a.style.top=(up?r.bottom+8:r.top-40)+'px';a.classList.toggle('up',up);if(SH.open){const b=$('shB').getBoundingClientRect();if(r.bottom>b.bottom+4||r.top<b.top-4)el.scrollIntoView({block:'center'})}}}
