// ── 처음 하는 사람을 위한 퀘스트. 하나씩 해 보며 배운다. G.d.q={i:번호, c:횟수, s:안내를 봤는지} ──
const inS=t=>SH.open&&$('shT').textContent==t,own=s=>G.d.mons.find(m=>m.s==s&&!isWild(m)),inP=s=>G.party().find(m=>m.s==s),topLv=()=>Math.max(...G.d.mons.map(m=>m.lv));
const huntH=k=>()=>G.d.auto.on?'':!SH.open?'#nCatch':inS('사냥')?`[data-a="hunt"][data-v="${k}"]`:'';
const sealH=s=>()=>G.d.auto.on?'':!SH.open?'#nSeal':inS('포획')?(F.seal==s?'#sbx [data-a="hunt"]':`.cg>[data-v="${s}"]`):'';
const lookH=s=>()=>!SH.open?'#nMon':inS('엠버린')?(F.pos?'.row>.go[data-a="mon"]':`.cel.${s}`):'';
const imgs=(...k)=>`<div class="qim">${k.map(x=>`<div>${pic(x)}</div>`).join('')}</div>`;
const QS=[
 {id:'fight',n:'싸우는 법 배우기',need:1,ring:5,go:()=>lesson(),h:()=>'',ok:q=>q.c>=1,
  t:()=>`<table class="qt"><tr><th>공격</th><td>기본 공격. 엠버를 쓰지 않아요</td></tr><tr><th>고유 기술</th><td>엠버린마다 2개. ${ecB(2)}처럼 적힌 만큼 엠버를 써요</td></tr><tr><th>방어</th><td>다음 차례까지 피해가 절반</td></tr><tr><th>봉인</th><td>카드를 던져 잡아요. 적의 체력이 적을수록 잘 잡혀요</td></tr></table><p><b>엠버 게이지</b>는 차례마다 차고 <b>${RULE.egMax}칸</b>까지 모여요. 작은 기술을 자주 쓸지, 모아서 큰 기술을 쓸지 골라 보세요!</p>`,how:'촌장님과 <b>연습 전투</b>를 해 봐요. 시키는 대로 누르면 돼요'},
 {id:'hunt',n:'들쥐를 3번 이기기',need:3,ring:5,go:()=>huntTab(),h:huntH('rat'),ok:q=>q.c>=3||topLv()>=4,
  t:()=>imgs('rat1')+`<p>사냥터에 가면 엠버린이 <b>알아서 싸워요.</b> 이기면 경험치와 골드를 얻고 레벨이 올라요.</p><p>먼저 앞마당 입구의 <b>들쥐 굴</b>에서 몸을 풀어 봐요.</p>`,how:'<b>사냥</b> → 들쥐 굴 <b>가기</b>'},
 {id:'heal',n:'치료소에 들르기',need:1,gold:30,go:()=>visit('heal'),ok:q=>q.c>=1,
  t:()=>`<p>싸우다 팀이 <b>모두 쓰러지면</b> 자동으로 마을 치료소로 돌아와 전부 회복돼요. 경험치도 골드도 <b>잃지 않으니</b> 걱정하지 마세요.</p><p>마을에서 <b>치료소 건물</b>을 누르면 언제든 회복할 수 있어요.</p>`,how:'<b>하러 가기</b>를 누르면 치료소까지 걸어가요'},
 {id:'cap1',n:'이끼거북 봉인하기',need:1,ring:5,sp:'turtle',go:()=>{F.seal=0;sealTab()},h:sealH('turtle'),ok:()=>!!own('turtle'),
  t:()=>imgs('turtle1')+`<p>들쥐 혼자서는 멀리 갈 수 없어요. 야생 엠버린을 카드에 봉인해 <b>3마리 팀</b>을 만들어야 해요. 이 게임에서 가장 중요한 일이에요!</p><p><b>Lv.1</b>로 잡은 엠버린만 제대로 자라요. Lv.2 이상은 잡아도 약하게 자라니 Lv.1을 노리세요.</p>`,how:'<b>포획</b> → 이끼거북 → <b>잡으러 가기</b>. 체력이 줄면 알아서 카드를 던져요'},
 {id:'team',n:'이끼거북을 팀에 넣기',need:1,gold:50,go:()=>{F.pos=0;monTab()},h:()=>!SH.open?'#nMon':inS('엠버린')?'.store .mon.turtle':'[data-a="in"]',ok:()=>!!inP('turtle'),
  t:()=>`<p>잡은 엠버린은 <b>카드 보관함</b>에 들어가요. 팀에 넣어야 함께 싸워요. 팀은 <b>3마리</b>까지예요.</p>`,how:'<b>엠버린</b> → 보관함의 이끼거북 → <b>팀에 넣기</b>. 진형 칸으로 끌어다 놓아도 돼요'},
 {id:'cap2',n:'번개독사 봉인하기',need:1,ring:5,sp:'snake',go:()=>{F.seal=0;sealTab()},h:sealH('snake'),ok:()=>!!own('snake'),
  t:()=>imgs('snake1')+`<p>이제 한 마리만 더 있으면 팀 완성이에요. 번개독사는 몸은 약하지만 <b>공격이 아주 강해요.</b></p>`,how:'<b>포획</b> → 번개독사 → <b>잡으러 가기</b>'},
 {id:'form',n:'앞줄과 뒷줄 배치하기',need:1,gold:80,go:()=>{F.pos=0;monTab()},h:()=>!SH.open?'#nMon':!inS('엠버린')?'[data-a="in"]':!inP('snake')?'.store .mon.snake':!inP('turtle')?'.store .mon.turtle':inP('turtle').pos<3?(F.pos==inP('turtle').id?'.cel.no[data-v="3"],.cel.no[data-v="5"]':'.cel.turtle'):F.pos==inP('snake').id?'.cel.no[data-v="0"],.cel.no[data-v="2"],.cel.no[data-v="1"]':'.cel.snake',ok:()=>{const a=inP('turtle'),b=inP('snake');return a&&b&&a.pos>=3&&b.pos<3},
  t:()=>`<table class="qt"><tr><th>앞줄</th><td>적이 <b>3배 더 자주</b> 노려요<br>체력·방어 +5%</td></tr><tr><th>뒷줄</th><td>덜 맞아서 안전해요<br>공격·속도 +5%</td></tr></table><p>튼튼한 <b>이끼거북은 앞줄</b>에서 막고, 공격이 센 <b>번개독사는 뒷줄</b>에서 때리는 게 좋아요.</p>`,how:'<b>엠버린</b> → 이끼거북을 누르고 → <b>앞줄 빈칸</b>을 눌러요. 끌어다 놓아도 돼요'},
 {id:'elem',n:'속성 상성 맞히기',need:1,ring:5,go:()=>quiz(),h:()=>'',ok:q=>q.c>=1,
  t:()=>`<div class="wh" style="width:min(100%,220px)">${wheelSvg(1)}</div><p>속성은 톱니바퀴처럼 물고 물려요. <b>화살표가 향하는 쪽</b>에게 피해를 <b>125%</b> 주고, 거꾸로는 <b>75%</b>만 줘요.</p><p>들쥐처럼 속성이 없는 <b>무속성</b>은 다섯 속성에게 약해요.</p>`,how:'그림을 보고 <b>문제 하나</b>를 맞혀 보세요'},
 {id:'stat',n:'이끼거북 능력치 살펴보기',need:1,gold:50,go:()=>{F.pos=0;monTab()},h:lookH('turtle'),ok:q=>q.c>=1&&!SH.open,
  t:()=>{const R=raceOf();return`<table class="qt"><tr><th>체력</th><td>오래 버티는 힘</td></tr><tr><th>공격</th><td>높을수록 더 아프게 때려요</td></tr><tr><th>방어</th><td>받는 피해를 줄여요</td></tr><tr><th>속도</th><td>먼저 움직이고, 잘 피하고, 잘 맞혀요. 상대가 훨씬 빠르면 공격이 자주 빗나가요</td></tr></table><p><b>종족 특성</b>: 당신은 ${R.n}이라 팀의 엠버린 모두 <b>${R.bn} +5%</b>를 받고 싸워요.</p>`},how:'<b>엠버린</b> → 이끼거북 → <b>자세히 보기</b>. 다 보면 닫아 주세요'},
 {id:'lv5',n:'잡은 엠버린을 Lv.5로 키우기',need:1,ring:5,go:()=>huntTab(),h:huntH('rat'),ok:()=>G.d.mons.some(m=>m.s!='rat'&&!isWild(m)&&m.lv>=5),
  t:()=>`<p>같은 이끼거북이라도 <b>자라는 속도가 모두 달라요.</b> 레벨이 오를 때 능력치가 얼마나 오르는지를 <b>성장률</b>이라고 해요.</p><p>직접 키워 보면 이 녀석이 얼마나 대단한지 드러나요.</p>`,how:'<b>사냥</b> → 들쥐 굴 <b>가기</b>. 셋이 함께 싸우면 금방이에요'},
 {id:'grade',n:'성장률과 급수 확인하기',need:1,gold:80,go:()=>{F.pos=0;monTab()},h:lookH('turtle'),ok:q=>q.c>=1&&!SH.open,
  t:()=>`<p>급수는 <b class="g0">D</b> · <b class="g1">C</b> · <b class="g2">B</b> · <b class="g3">A</b> · <b class="g4">S</b> · <b class="g5">SS</b> 순서로 좋아요. 카드에는 두 개가 적혀 있어요.</p><table class="qt"><tr><th>초기 급수</th><td>잡았을 때의 능력치. 바로 알 수 있어요</td></tr><tr><th>성장 급수</th><td>레벨업으로 자라는 힘. <b>Lv.${RULE.knowLv}</b>쯤 되면 확실해져요</td></tr></table><p>초기 급수가 낮아도 성장이 SS일 수 있어요. 카드 <b>테두리</b>가 화려할수록 좋은 녀석이에요!</p>`,how:'<b>엠버린</b> → 이끼거북 → 자세히 보기에서 <b>총성장률</b>을 확인해요'},
 {id:'grass',n:'높은 풀숲에서 3번 이기기',need:3,ring:10,go:()=>huntTab(),h:huntH('grass'),ok:q=>q.c>=3,
  t:()=>imgs('turtle1','snake1')+`<p>팀이 셋이 됐으니 다음 사냥터에 갈 수 있어요! <b>높은 풀숲</b>에는 Lv.5 거북과 독사가 나와요.</p><p>자꾸 지면 들쥐 굴에서 레벨을 조금 더 올리고 다시 가면 돼요. 팀이 <b>Lv.6</b>쯤이면 넉넉해요.</p>`,how:'<b>사냥</b> → 높은 풀숲 <b>가기</b>'},
 {id:'auto',n:'자동 포획 켜 두기',need:1,gold:200,ring:10,keep:1,go:()=>{F.seal=0;sealTab()},h:()=>G.d.auto.on?'':!SH.open?'#nSeal':inS('포획')?(F.seal?'#sbx [data-a="hunt"]':'.cg>button'):'',ok:()=>G.d.auto.on&&SPOT[G.d.auto.k].one&&!G.task,
  t:()=>`<p>이제 진짜 목표예요. <b>끝없이 잡아서 SS급을 키워내는 것!</b></p><p>자동 포획을 켜 두면 계속 잡아요. 남길 급수는 처음엔 <b>전부</b>를 추천해요. 초기 급수가 낮아도 <b>성장 급수</b>가 높을 수 있거든요. 보관함이 자주 차면 그때 B+, A+로 올리면 돼요.</p><p>게임을 꺼 둬도 <b>최대 ${RULE.offMaxH}시간</b>, 절반의 속도로 계속 사냥해요.</p>`,how:'<b>포획</b> → 원하는 엠버린 → <b>잡으러 가기</b>'}];
const QL=()=>human()?[...QS,...CH1]:QS;
const qNo=()=>{const i=Q.s.i,q=Q.cur();return q.ch?[`${q.ch}장`,i-QS.length+1,CH1.length]:['퀘스트',i+1,QS.length]};
const Q={get s(){return G.d.q||(G.d.q=G.party().length>2&&topLv()>=10?{i:QS.length,c:0,s:1}:{i:0,c:0,s:0})},cur(){return QL()[Q.s.i]},is(id){const q=Q.cur();return!!q&&q.id==id}};
// 배우는 동안: 잡을 차례에는 Lv.1 한 마리만, 확실하게 봉인된다
const qFoes=k=>{const q=Q.cur();return q&&q.sp==k&&!own(k)?[Object.assign(newMon(k,1),{rare:false})]:null};
const qEasy=e=>{const q=Q.cur();return!!q&&q.sp==e.m.s&&e.m.lv==1&&e.m.hp/e.mx<.65};
// 팀이 셋이 되기 전에는 한 마리씩, 우리보다 센 상대는 나오지 않는다
const qSoft=L=>{if(G.party().length>2)return L;const t=Math.max(2,Math.max(...G.party().map(m=>m.lv)));return L.slice(0,1).map(f=>f.lv>t?newMon(f.s,t):f)};
function qev(k){const q=Q.cur();if(!q)return;if(k=='win'&&(q.id=='hunt'||q.id=='grass'&&G.d.auto.k=='grass')||k=='heal'&&q.id=='heal'||k=='detail'&&(q.id=='stat'||q.id=='grade')&&Q.s.s||k=='quiz'&&q.id=='elem'){Q.s.c++;G.save()}}
const gift=q=>[q.ring?`빈 카드 ${q.ring}장`:'',q.gold?`골드 ${q.gold}`:''].filter(Boolean).join(', ');
function questPage(){const s=Q.s,q=Q.cur();if(!q)return;s.s=1;G.save();sheet('퀘스트',`<div class="qp"><span class="qn">${q.ch?`${qNo()[0]} · `:''}${qNo()[1]} / ${qNo()[2]}</span><h3>${q.n}</h3>${q.t()}<div class="sum" style="display:block"><b>할 일</b>${q.need>1?` (${Math.min(s.c,q.need)}/${q.need})`:''}<br>${q.how}</div><p class="mut">보상: ${gift(q)}</p><div class="row"><button class="go" data-a="qgo">하러 가기</button></div></div>`);hud()}
function quiz(no){sheet('퀘스트',`<div class="qp"><div class="wh" style="width:min(100%,240px)">${wheelSvg(1)}</div><h3>숲 속성 이끼거북은<br>누구에게 강할까요?</h3>${no?'<p style="color:var(--red)">아쉬워요! 숲에서 나가는 화살표를 따라가 보세요.</p>':''}<div class="row">${['불','땅','물'].map(e=>`<button data-a="qans" data-v="${e}" style="background:${EC[e][1]};color:#fff">${e}</button>`).join('')}</div></div>`)}
function qDone(){const s=Q.s,q=Q.cur(),D=G.d;D.ring+=q.ring||0;D.gold+=q.gold||0;D.q={i:s.i+1,c:0,s:0};sfx('evo');toast(`퀘스트 완료! ${gift(q)}`);if(D.auto.on&&!q.keep)stopAuto();G.save();if(SH.open){const t=$('shT').textContent;const shut=()=>{if(t.endsWith('장 끝'))return;if($('ghost'))return setTimeout(shut,200);if(SH.open&&$('shT').textContent==t)sheet()};setTimeout(shut,800)}
  if(D.q.i==QS.length)D.q.end=1;hud()}
function endPage(){Q.s.end=0;G.save();sheet('배우기 끝!',`<div class="qp"><h3>이제 어엿한 조련사예요</h3><table class="qt"><tr><th>Lv.${RULE.knowLv}</th><td>성장 급수가 확실해져요</td></tr><tr><th>Lv.${RULE.evoLv}</th><td>웅장한 성체로 진화해요</td></tr><tr><th>카드북</th><td>만난 엠버린을 모두 채워 봐요</td></tr></table><p class="mut">배운 내용은 오른쪽 위 톱니바퀴 → 도움말에서 다시 볼 수 있어요.</p></div>`)}
const helpTab=()=>sheet('도움말',QS.map(q=>`<details class="hz qh"><summary>${q.n}</summary><div class="qp">${q.t()}<p class="mut">${q.how}</p>${q.id=='fight'?'<div class="row"><button class="go" data-a="lesson">연습 전투 하기</button></div>':''}</div></details>`).join('')+`<details class="hz qh"><summary>골드 쓰는 법</summary><div class="qp"><table class="qt"><tr><th>카드</th><td>은빛, 금빛 카드는 봉인이 더 잘돼요</td></tr><tr><th>향수</th><td>Lv.1을 두 배 자주 만나요</td></tr><tr><th>넓히기</th><td>보관함과 창고 자리를 늘려요</td></tr></table><p class="mut">마을의 상점 건물을 누르면 살 수 있어요.</p></div></details>`+`<details class="hz qh"><summary>엠버 게이지</summary><div class="qp"><p>싸울 때 엠버린마다 자기 차례가 올 때 게이지가 최대 <b>${RULE.egMax}</b>까지 쌓여요. 흔한 엠버린은 <b>${RULE.eg}</b>씩, 귀한 엠버린과 우두머리는 <b>3</b>씩이에요.</p><table class="qt"><tr><th>공격, 방어</th><td>게이지를 쓰지 않아요</td></tr><tr><th>고유 기술</th><td>이름 앞의 숫자만큼 써요. 센 기술일수록 많이 들어요</td></tr><tr><th>초급 기술</th><td>${ecB(1)}${ecB(2)}${ecB(3)}</td></tr><tr><th>중급 기술</th><td>${ecB(4)} 이상. 더 귀한 엠버린이 써요</td></tr></table></div></details>`+'<details class="hz qh"><summary>속성 상성표</summary><div class="row"><button data-a="wheelp">상성표 보기</button></div></details>');
// 자꾸 지면 멈추고 무엇을 하면 좋은지 알려준다
function lostHelp(){const n=G.party().length,k=G.d.auto.k;stopAuto();G.loss=0;const cap=n<3;sheet('잠깐!',`<div class="qp"><h3>여기는 아직 벅차요</h3><p>${cap?`지금 팀이 <b>${n}마리</b>뿐이에요. 엠버린을 봉인해 <b>3마리 팀</b>을 만들면 훨씬 쉬워져요.`:'<b>들쥐 굴</b>에서 레벨을 조금 더 올리고 다시 도전해 봐요. 튼튼한 엠버린을 앞줄에 두는 것도 도움이 돼요.'}</p><div class="row"><button class="go" data-a="${cap?'toSeal':'hunt'}" data-v="rat">${cap?'포획하러 가기':'들쥐 굴로 가기'}</button><button data-a="hunt" data-v="${k}">그래도 다시</button></div></div>`)}
Object.assign(A,{qgo(){sheet();Q.cur()&&Q.cur().go()},qans(v){if(v=='땅')qev('quiz');else quiz(1)},toSeal(){F.seal=0;sealTab()},help:helpTab,wheelp(){wheelTab()}});
$('qbar').onclick=()=>{if(!G.busy&&!B.on)questPage()};
let qT=0,qEl=null;function qTick(now){if(now-qT<140||$('ghost'))return;qT=now;const q=Q.cur(),hid=k=>$(k).classList.contains('hide'),free=!B.on&&!G.busy&&hid('story')&&hid('maker')&&hid('scene'),bar=$('qbar');
  bar.classList.toggle('hide',!q);document.documentElement.style.setProperty('--bot',$('qbar').parentElement.offsetHeight+'px');
  if(Q.s.end&&free&&!SH.open&&hid('talk'))return endPage();
  let el=null;if(q&&free){const s=Q.s;if(q.ok(s)&&hid('talk')||q.ok(s)&&SH.open&&q.need){qDone();return}if(!s.s&&!SH.open&&hid('talk')){questPage();return}
    const h=`<span>${qNo()[0]} ${qNo()[1]}/${qNo()[2]}</span><b>${q.n}</b><i>${q.need>1?`${Math.min(s.c,q.need)}/${q.need}`:'보기'}</i>`;if(bar.dataset.h!=h){bar.dataset.h=h;bar.innerHTML=h}
    if(s.s&&q.h&&!inS('퀘스트')){const c=q.h();if(c)el=[...document.querySelectorAll(c)].find(e=>e.offsetWidth)||null}}
  if(el!==qEl){if(qEl)qEl.classList.remove('hint');if(el)el.classList.add('hint');qEl=el}
  const a=$('qarrow');a.classList.toggle('hide',!el);if(el){const r=el.getBoundingClientRect(),up=r.top<70;a.style.left=r.left+r.width/2+'px';a.style.top=(up?r.bottom+8:r.top-40)+'px';a.classList.toggle('up',up);if(SH.open){const b=$('shB').getBoundingClientRect();if(r.bottom>b.bottom+4||r.top<b.top-4)el.scrollIntoView({block:'center'})}}}
