// ── 1장(인간): 덩굴뿔 바우를 되찾고 가시덩굴 앞까지. G.d.c1 = 0 시작, 1 바우 구출, 2 촌장과 이야기, 3 1장 끝 ──
const NIMG={};for(const k of['roan','moss','maru','dusk','moru','sia']){NIMG[k]=new Image;NIMG[k].src=`img/n_${k}.webp`}
const c1=()=>G.d.c1||0,human=()=>!G.d.hero||G.d.hero.r=='h',chap=()=>CHAP[G.d.hero?G.d.hero.r:'h'],teamLv=n=>G.party().length>=RULE.team&&G.party().every(m=>m.lv>=n);
const CH1=[
 {id:'lv10',ch:1,n:'엠버린 둘 모두 Lv.10 만들기',need:1,ring:10,at:()=>teamLv(10)?'ash':teamLv(6)?'grass':'rat',go:()=>huntTab(),h:()=>G.d.auto.on?'':!SH.open?'#nCatch':inS('사냥')?`[data-a="hunt"][data-v="${teamLv(10)?'ash':teamLv(6)?'grass':'rat'}"]`:'',pg:()=>lvN(G.party(),10),ok:()=>teamLv(10)||c1()>0,
  t:()=>`<div class="qst" style="background-image:url(img/s_h2.webp)"></div><p>바우의 발자국은 북쪽 <b>가시덩굴</b>로 이어져요.<br>엠버린 둘 다 <b>Lv.10</b>이면 맞설 수 있어요!</p>`,how:'<b>사냥</b> → 높은 풀숲이나 잿빛 바위틈'},
 {id:'boar',ch:1,n:'덩굴뿔 바우 되찾기',need:1,ring:20,gold:300,go:()=>goBoar(),ok:()=>c1()>=1,
  t:()=>`<div class="qim"><div style="width:190px"><div class="im" style="height:150px;background:linear-gradient(135deg,#a6d17c 50%,#d3ab78 50%)"><img src="${ART.boar1}" alt="덩굴뿔 바우"></div></div></div><p>덩굴을 떨쳐내 주세요! <b>봉인은 안 돼요.</b></p><table class="qt"><tr><th>속성</th><td>숲 + 땅</td></tr><tr><th>이끼거북</th><td>땅에 강해요</td></tr><tr><th>번개독사</th><td>땅에 약해요</td></tr><tr><th>체력 절반</th><td>더 사나워져요</td></tr></table>`,how:'바우와 싸우기. 져도 잃는 건 없어요'},
 {id:'maru',ch:1,n:'촌장 마루에게 자루 보여주기',need:1,gold:200,go:()=>goMaru(),ok:()=>c1()>=2,
  t:()=>`<div class="qim"><div><div class="im" style="background:#f3e7c6"><img src="${ART.handle}" alt="나무 자루"></div></div><div><div class="im" style="background:#e6cf8a"><img src="img/n_maru.webp" alt="촌장 마루"></div></div></div><p>바우가 판 자리에서 <b>썩지 않은 나무 자루</b>가 나왔어요.</p>`,how:'마을 제단 옆 <b>촌장 마루</b>를 만나요'},
 {id:'thorn',ch:1,n:'가시덩굴 앞으로 가기',need:1,ring:20,gold:500,go:()=>goThorn(),ok:()=>c1()>=3,
  t:()=>`<p><b>가시덩굴</b> 앞에 누군가 서 있어요.</p>`,get how(){return fName()+' 북쪽 끝 <b>가시덩굴</b>로 가요'}}];
const CH1B=[
 {...CH1[0],t:()=>`<div class="qst" style="background-image:url(img/s_b2.webp)"></div><p>검은빛은 북쪽 <b>가시덩굴</b>로 흘러가요.<br>엠버린 둘 다 <b>Lv.10</b>이면 맞설 수 있어요!</p>`},
 {...CH1[1],n:'큰뿔 마수 그믐 재우기',t:()=>`<div class="qim"><div style="width:210px"><div class="im" style="height:150px;background:linear-gradient(135deg,#d3ab78 50%,#b09bcf 50%)"><img src="${ART.grim1}" alt="큰뿔 마수 그믐"></div></div></div><p>몸을 파먹는 결정을 떼어 주세요! <b>봉인은 안 돼요.</b></p><table class="qt"><tr><th>속성</th><td>땅 + 어둠</td></tr><tr><th>돌송곳</th><td>앞줄에서 받은 피해를 되돌려줘요</td></tr><tr><th>불씨꼬리</th><td>꼬리를 숨기면 잘 피해요</td></tr><tr><th>체력 절반</th><td>더 사나워져요</td></tr></table>`,how:'그믐과 싸우기. 져도 잃는 건 없어요'},
 {...CH1[2],n:'족장 어스름에게 가죽 보여주기',t:()=>`<div class="qim"><div><div class="im" style="background:#f3e7c6"><img src="${ART.hide4}" alt="손자국 가죽"></div></div><div><div class="im" style="background:#e6cf8a"><img src="img/n_dusk.webp" alt="족장 어스름"></div></div></div><p>그믐이 지키던 자리에서 <b>손자국이 찍힌 가죽</b>이 나왔어요.</p>`,how:'마을 제단 옆 <b>족장 어스름</b>을 만나요'},
 CH1[3]];
const CH1E=[
 {...CH1[0],t:()=>`<div class="qst" style="background-image:url(img/s_e2.webp)"></div><p>끊긴 속삭임은 북쪽 <b>가시덩굴</b>에서 사라졌어요.<br>엠버린 둘 다 <b>Lv.10</b>이면 맞설 수 있어요!</p>`,how:'<b>사냥</b> → 은빛 풀숲이나 잿빛 바위틈'},
 {...CH1[1],n:'바람 정령 소소리 달래기',t:()=>`<div class="qim"><div style="width:240px"><div class="im" style="height:150px;background:linear-gradient(135deg,#b9d38f 50%,#f2df8a 50%)"><img src="${ART.gale1}" alt="바람 정령 소소리"></div></div></div><p>숲의 목소리를 되찾아 주세요! <b>봉인은 안 돼요.</b></p><table class="qt"><tr><th>속성</th><td>숲 + 번개</td></tr><tr><th>이슬방울이</th><td>이슬 막으로 버텨요. 번개에는 약해요</td></tr><tr><th>솔바람이</th><td>솔잎 베기가 제대로 들어가요</td></tr><tr><th>체력 절반</th><td>더 사나워져요</td></tr></table>`,how:'소소리와 싸우기. 져도 잃는 건 없어요'},
 {...CH1[2],n:'파수꾼 시아에게 은빛 끈 보여주기',t:()=>`<div class="qim"><div><div class="im" style="background:#dfe9d2"><img src="${ART.cord4}" alt="풀리지 않는 은빛 끈"></div></div><div><div class="im" style="background:#e6cf8a"><img src="img/n_sia.webp" alt="파수꾼 시아"></div></div></div><p>소소리의 부리를 묶고 있던 <b>풀리지 않는 은빛 끈</b>이 떨어졌어요.</p>`,how:'마을 제단 옆 <b>파수꾼 시아</b>를 만나요'},
 CH1[3]];
const CH1D=[
 {...CH1[0],t:()=>`<div class="qst" style="background-image:url(img/s_d2.webp)"></div><p>네모난 발자국은 북쪽 <b>가시덩굴</b>로 이어져요.<br>엠버린 둘 다 <b>Lv.10</b>이면 맞설 수 있어요!</p>`,how:'<b>사냥</b> → 푸른 버섯밭이나 잿빛 바위틈'},
 {...CH1[1],n:'망치 골렘 쿵쇠 멈추기',t:()=>`<div class="qim"><div style="width:210px"><div class="im" style="height:150px;background:linear-gradient(135deg,#d3ab78 50%,#f0a878 50%)"><img src="${ART.anvil1}" alt="망치 골렘 쿵쇠"></div></div></div><p>불씨를 되찾아 주세요! <b>봉인은 안 돼요.</b></p><table class="qt"><tr><th>속성</th><td>땅 + 불</td></tr><tr><th>찌르르골</th><td>공격을 끌어당겨 지켜줘요. 땅에는 약해요</td></tr><tr><th>숯불이</th><td>달군 주먹이 제대로 들어가요</td></tr><tr><th>체력 절반</th><td>더 사나워져요</td></tr></table>`,how:'쿵쇠와 싸우기. 져도 잃는 건 없어요'},
 {...CH1[2],n:'대장장이 모루에게 쇳조각 보여주기',t:()=>`<div class="qim"><div><div class="im" style="background:#f3e7c6"><img src="${ART.blade4}" alt="무뎌지지 않는 쇳조각"></div></div><div><div class="im" style="background:#e6cf8a"><img src="img/n_moru.webp" alt="대장장이 모루"></div></div></div><p>쿵쇠가 두드리던 자리에서 <b>무뎌지지 않는 쇳조각</b>이 나왔어요.</p>`,how:'마을 제단 옆 <b>대장장이 모루</b>를 만나요'},
 CH1[3]];
// 한 줄씩 눌러서 넘기는 대화
function chat(L){return new Promise(res=>{G.busy=1;G.p.path=[];TQ=[];clearTimeout(TT);let i=0;const e=$('talk'),nx=()=>{if(++i>=L.length){e.classList.add('hide');e.classList.remove('ct');e.onclick=talkNext;G.chat=null;G.busy=0;res()}else talkShow(L[i])};e.classList.add('ct');e.onclick=nx;G.chat=nx;talkShow(L[0])})}
// ── 종족별 1장 글. 장면(이동·전투·대화 순서)은 아래에서 같이 쓴다 ──
const CHAP={
 h:{Q:CH1,boss:'boar',npc:'maru',ready:[['촌장 마루','제법이구나. 녀석들이 널 믿고 따르는 게 보인다.'],[ME,'촌장님, 이제 바우를 찾으러 가도 돼요?'],['촌장 마루','그래. 헌데 북쪽 가시덩굴은 만만치 않다. 둘 다 Lv.10까지 키워서 가거라.']],
  idle:['바우가 없으니 아침이 너무 조용하구나.','잘 데려왔다. 정말 잘했어.','바우 녀석, 오늘 아침에도 코를 어찌나 골던지. 허허.'],
  meet:[[ME,'바우야, 나야. …나를 못 알아보는구나.'],['','덩굴이 바우의 뿔을 더 세게 조인다. 붉은 눈이 이쪽을 노려본다.'],[ME,'조금만 참아. 내가 꼭 풀어 줄게!']],
  lost:[['촌장 마루','다친 데는 없고? 국 끓여 놨다. 바우도 분명 널 기다릴 게다.'],[ME,'레벨을 조금 더 올리고, 이끼거북을 앞줄에 세워 보자.']],run:[[ME,'일단 물러나자. 다시 올게, 바우야.']],
  win:[['','뿔에 감긴 덩굴이 툭, 하고 끊어졌다. 붉은빛이 눈에서 천천히 걷힌다.'],['바우','…꿀? 꾸울!'],[ME,'그래, 나야! 이제 집에 가자, 바우.']],
  item:{img:'handle',t:'나무 자루를 얻었다',s:'바우가 파헤친 자리에 묻혀 있었다.<br>아주 오래된 것 같은데 하나도 썩지 않았다.'},
  elder:[['촌장 마루','바우! 이 녀석, 얼마나 걱정했는지 아느냐. 우리도 고쳐 놨다.'],[ME,'촌장님, 바우가 땅을 파다가 이걸 찾았어요.'],['촌장 마루','그건…'],['','촌장의 웃음이 잠깐 사라졌다.'],['촌장 마루','아니다. 잘 가지고 있거라. 잃어버리면 안 된다.'],['','자루를 본 바우가 처음으로 뒷걸음질 쳤다.']],
  thorn:[['로안','산돼지 한 마리 때문에 여기까지 왔다고?'],['로안','…나쁘지 않네. 난 로안. 이 덩굴은 내가 먼저 넘을 거야.'],['이끼 할멈','둘 다 물러서거라. 이 덩굴은 아무나 넘으라고 친 게 아니야.'],[ME,'할머니가 길을 막은 거예요?'],['이끼 할멈','막은 게 아니라 지킨 게지. 저 너머엔 잠 못 이루는 것들뿐이란다.'],['이끼 할멈','헌데 식구를 데리러 온 아이는 오랜만이구나. 네 카드를 보여다오.'],['','할멈의 호박색 눈이 카드에 닿자, 덩굴무늬가 희미하게 빛났다.'],['이끼 할멈','이 문양은…'],['이끼 할멈','아니다. 늙으면 헛것이 보이는 법이지.'],['로안','…잠깐. 그 무늬, 어디서 봤더라.'],['','로안이 목에 건 낡은 부적을 꽉 쥐었다.'],['이끼 할멈','가거라. 네 카드가 길 잃은 계절을 부르고 있구나.']],
  end:`<div class="qp"><div class="qst" style="background-image:url(img/s_c3.webp)"></div><h3>돌아온 바우</h3><p>바우는 집으로 돌아왔고, 손에는 정체 모를 나무 자루가 남았다.</p><p>촌장은 왜 웃음을 거뒀을까. 할멈은 카드에서 무엇을 보았을까.</p><div class="sum" style="display:block">덩굴이 물러나며 <b>메아리 고원</b>으로 가는 길이 열렸어요!<br>새 엠버린 여섯 마리가 기다려요.</div></div>`},
 e:{Q:CH1E,boss:'gale',npc:'sia',ready:[['파수꾼 시아','제법이네. 숲이 널 다시 보기 시작했어.'],[ME,'시아 님, 이제 끊긴 속삭임을 쫓아가 볼래요.'],['파수꾼 시아','북쪽 가시덩굴이야. 거긴 바람도 다쳐. 둘 다 Lv.10이 되면 가.']],
  idle:['…바람 소리가 다시 들려. 그걸로 됐어.','숲은 잊지 않아. 우리가 잊었을 뿐이지.','그 끈은 풀려고 하지 마. 아직은.'],
  meet:[['','바람 한 점 없는 숲. 거대한 새가 부리를 꼭 다문 채 떨고 있다.'],[ME,'네가 숲의 목소리를 다 삼키고 있었구나. 무슨 말이길래.'],['소소리','…! …!!'],[ME,'괜찮아. 혼자 삼키지 않아도 돼. 내가 들을게.']],
  lost:[['파수꾼 시아','잎이 져도 가지는 남아. 숨부터 골라.'],[ME,'레벨을 조금 더 올리고, 이슬방울이를 앞줄에 세워 보자.']],run:[[ME,'지금은 물러나자. 조금 더 강해져서 들으러 올게.']],
  win:[['','부리를 묶은 은빛 끈이 스르르 풀렸다. 삼켰던 속삭임이 한꺼번에 숲으로 쏟아져 나온다.'],['소소리','…나무는… 화내지… 않았어…'],[ME,'그 말을 전하려고, 지금까지 혼자 품고 있었구나.']],
  item:{img:'cord4',t:'풀리지 않는 은빛 끈을 얻었다',s:'소소리의 부리를 묶고 있던 끈이다.<br>매듭이 노래처럼 이어져 있다.'},
  elder:[[ME,'시아 님, 숲이 다시 속삭여요. 들리세요?'],['파수꾼 시아','…응. 들려. 정말 오랜만이야.'],[ME,'소소리가 그랬어요. 나무는 화내지 않았다고.'],['','시아가 먼 곳을 보던 눈을 처음으로 내게 돌렸다.'],[ME,'그리고 은빛 끈이에요. 매듭이 노래처럼 이어져 있어요.'],['파수꾼 시아','그 매듭은… 우리가 영원히 묶지 않기로 한 거야.'],[ME,'왜요?'],['파수꾼 시아','…바람이 차다. 들어가자.']],
  thorn:[['로안','발소리도 없이 오지 마. 심장 떨어질 뻔했잖아.'],[ME,'네가 너무 시끄러운 거야. 숲에서는 다들 조용히 걸어.'],['로안','…난 로안. 이 덩굴은 내가 먼저 넘을 거야.'],['이끼 할멈','둘 다 물러서거라. 이 덩굴은 아무나 넘으라고 친 게 아니야.'],['이끼 할멈','바람이 다시 부는구나. 네가 말을 들어 준 게야.'],[ME,'할머니도 숲의 말을 들으세요?'],['이끼 할멈','그보다 네 카드를 보여다오.'],['','할멈의 호박색 눈이 카드에 닿자, 덩굴무늬가 희미하게 빛났다.'],['이끼 할멈','그 카드도 할 말이 많아 보이는데… 아직은 때가 아니지.'],['로안','…잠깐. 그 무늬, 어디서 봤더라.'],['','로안이 목에 건 낡은 부적을 꽉 쥐었다.'],['이끼 할멈','가거라. 네 카드가 길 잃은 계절을 부르고 있구나.']],
  end:`<div class="qp"><div class="qst" style="background-image:url(img/s_e1.webp)"></div><h3>돌아온 속삭임</h3><p>숲이 다시 속삭이기 시작했고, 소소리는 가장 높은 가지에서 처음으로 노래했다.</p><p>그런데 귀를 기울이니, 모든 목소리가 내 카드를 부르고 있었다.</p><div class="sum" style="display:block">덩굴이 물러나며 <b>안개 호수숲</b>으로 가는 길이 열렸어요!<br>새 엠버린 여섯 마리가 기다려요.</div></div>`},
 d:{Q:CH1D,boss:'anvil',npc:'moru',ready:[['대장장이 모루','손이 야물어졌군. …뭐, 봐줄 만해.'],[ME,'이제 불씨를 찾으러 갈게요. 발자국이 북쪽으로 났어요.'],['대장장이 모루','북쪽 가시덩굴이다. 덜 달군 쇠는 부러져. 둘 다 Lv.10까지 두드리고 가라.']],
  idle:['화로가 식으니 손이 다 굳는군. 할 말 없으면 가 봐.','불씨가 돌아왔다. …고맙다. 두 번은 말 안 해.','쇳조각은 넣어 둬라. 꺼내 보이지 말고.'],
  meet:[['','쿵, 쿵, 쿵. 커다란 골렘이 쇳덩이 하나를 쉬지 않고 두드린다.'],[ME,'불씨를 품고 있어. 훔친 게 아니라… 일하고 있잖아.'],['쿵쇠','…끝내야… 한다… 끝내야…'],[ME,'삼백 년이야. 이제 그만해도 돼!']],
  lost:[['대장장이 모루','깨졌으면 다시 두드려. 쇠도 그렇게 강해진다.'],[ME,'레벨을 조금 더 올리고, 찌르르골을 앞줄에 세워 보자.']],run:[[ME,'일단 물러나자. 망치질은… 멈출 생각이 없네.']],
  win:[['','망치가 허공에서 멈췄다. 품고 있던 불씨가 이쪽으로 천천히 건네진다.'],['쿵쇠','…끝났…나…'],[ME,'그만 쉬어도 돼. 네 몫까지 우리가 두드릴게.']],
  item:{img:'blade4',t:'무뎌지지 않는 쇳조각을 얻었다',s:'쿵쇠가 두드리던 쇳덩이 밑에 깔려 있었다.<br>아주 오래된 것 같은데 날이 그대로다.'},
  elder:[[ME,'모루 아저씨, 불씨 찾아왔어요.'],['대장장이 모루','…살아 있군. 불씨도, 너도.'],['','모루가 등을 돌리고 한참 동안 화로를 들여다보았다.'],[ME,'그리고 이 쇳조각이요. 날이 그대로예요. 우리 마을 솜씨 같은데.'],['대장장이 모루','…어디서 났지?'],['','망치를 쥔 손이 멈췄다. 모루의 손이 떨리는 건 처음 보았다.'],['대장장이 모루','아니, 됐다. 아무한테도 보이지 마라.']],
  thorn:[['로안','드워프가 땅 위로 나왔네. 눈부시지 않아?'],[ME,'눈부신 건 화로로 충분해. 너야말로 길 한가운데서 뭐 해?'],['로안','…말은 잘하네. 난 로안. 이 덩굴은 내가 먼저 넘을 거야.'],['이끼 할멈','둘 다 물러서거라. 이 덩굴은 아무나 넘으라고 친 게 아니야.'],['이끼 할멈','그 고집스러운 눈, 쇠를 두드리던 옛사람과 똑같구나.'],[ME,'우리 마을 사람을 알아요?'],['이끼 할멈','그보다 네 카드를 보여다오.'],['','할멈의 호박색 눈이 카드에 닿자, 덩굴무늬가 희미하게 빛났다.'],['이끼 할멈','한데 카드의 문양은… 드워프의 것이 아니로군.'],['로안','…잠깐. 그 무늬, 어디서 봤더라.'],['','로안이 목에 건 낡은 부적을 꽉 쥐었다.'],['이끼 할멈','가거라. 네 카드가 길 잃은 계절을 부르고 있구나.']],
  end:`<div class="qp"><div class="qst" style="background-image:url(img/s_d1.webp)"></div><h3>다시 타오른 화로</h3><p>큰 화로에 불이 돌아왔고, 쿵쇠는 삼백 년 만에 망치를 내려놓았다.</p><p>그런데 쿵쇠가 두드리던 쇠에는, 내 카드와 똑같은 문양이 있었다.</p><div class="sum" style="display:block">덩굴이 물러나며 <b>별빛 갱도</b>로 가는 길이 열렸어요!<br>새 엠버린 여섯 마리가 기다려요.</div></div>`},
 b:{Q:CH1B,boss:'grim',npc:'dusk',ready:[['족장 어스름','…많이 컸구나. 녀석들도, 너도.'],[ME,'족장님, 저 검은빛을 따라가 볼게요.'],['족장 어스름','말려도 가겠지. 북쪽 가시덩굴이다. 둘 다 Lv.10이 되기 전엔 발도 들이지 마라.']],
  idle:['그 소리는 잊어라. 못 들은 걸로 해라.','그믐이… 쉬고 있다고? 그래. 다행이구나.','가죽은 잘 숨겨 두었느냐. 아무에게나 보이지 마라.'],
  meet:[[ME,'결정이 몸을 파먹고 있어. 저 소리, 네 심장이었구나.'],['','쿵, 쿵. 그믐의 가슴에서 결정이 뛴다. 검은빛이 발밑으로 흘러내린다.'],[ME,'조금만 참아. 내가 떼어 줄게!']],
  lost:[['족장 어스름','이를 악문다고 이기는 게 아니다. 숨부터 쉬어라.'],[ME,'레벨을 조금 더 올리고, 돌송곳을 앞줄에 세워 보자.']],run:[[ME,'일단 물러나자. 저 눈… 또 혼자 버티려는 거야.']],
  win:[['','몸을 덮은 결정이 쩍, 갈라져 떨어졌다. 검은빛이 땅속으로 스며든다.'],['그믐','…크르르.'],[ME,'혼자 버텼네, 이 오랜 시간을. 이제 됐어.']],
  item:{img:'hide4',t:'손자국 가죽을 얻었다',s:'그믐이 깔고 앉아 지키던 자리에 있었다.<br>크기가 다른 손자국 넷이 찍혀 있다.'},
  elder:[[ME,'족장님, 그믐이 지키던 자리에 이게 있었어요.'],[ME,'손자국이 넷인데 크기가 다 달라요. 하나는 우리 거예요.'],['족장 어스름','…그걸 어디서 찾았나. 내 할아버지가 태웠다고 했는데.'],['','족장의 귀가 뒤로 접혔다. 처음 보는 얼굴이었다.'],[ME,'나머지 셋은 누구 손이에요?'],['족장 어스름','묻지 마라. 아직은… 네가 들고 있거라.']],
  thorn:[['로안','그 발톱 치워. 나 지금 싸울 기분 아니거든.'],[ME,'나도 아니야. 길을 막은 건 네 쪽이고.'],['로안','…말은 잘하네. 난 로안. 이 덩굴은 내가 먼저 넘을 거야.'],['이끼 할멈','둘 다 물러서거라. 이 덩굴은 아무나 넘으라고 친 게 아니야.'],['이끼 할멈','그루터기 아이로구나. 너희는 지키지 못한 게 아니다. 내가 거기 있었느니.'],[ME,'…거기서 뭘 봤는데요?'],['이끼 할멈','그보다 네 카드를 보여다오.'],['','할멈의 호박색 눈이 카드에 닿자, 덩굴무늬가 희미하게 빛났다.'],['이끼 할멈','그 카드를 여기서 다시 볼 줄이야. …묻지는 말거라.'],['로안','…잠깐. 그 무늬, 어디서 봤더라.'],['','로안이 목에 건 낡은 부적을 꽉 쥐었다.'],['이끼 할멈','가거라. 네 카드가 길 잃은 계절을 부르고 있구나.']],
  end:`<div class="qp"><div class="qst" style="background-image:url(img/s_b2.webp)"></div><h3>멈추지 않는 심장</h3><p>그믐은 마침내 잠들었다. 그런데 그날 밤에도, 심장 소리는 멈추지 않았다.</p><p>네 손자국은 누구의 것일까. 할멈은 그날 무엇을 보았을까.</p><div class="sum" style="display:block">덩굴이 물러나며 <b>달무리 고개</b>로 가는 길이 열렸어요!<br>새 엠버린 여섯 마리가 기다려요.</div></div>`}};
const goBoar=()=>{if(G.d.auto.on)stopAuto();goTo('field',965,600,boarScene)},goMaru=()=>{if(G.d.auto.on)stopAuto();goTo('town',875,1262,maruScene)},goThorn=()=>{if(G.d.auto.on)stopAuto();goTo('field',965,560,thornScene)};
function makeBoar(){const k=chap().boss,m=newMon(k,12);m.st=[...SPEC[k].st];m.rare=false;return m}
async function boarScene(){if(G.busy||B.on)return;if(c1()>0||!Q.is('boar'))return;G.p.up=true;const C=chap();
  await chat(C.meet);
  G.busy=1;heal();const r=await battle([makeBoar()],{auto:true});await settle(r);G.busy=0;G.rest=performance.now()+600;
  if(!r.win){heal();if(r.lost)setPos('town',1240,930);G.save();hud();await chat(r.lost?C.lost:C.run);return}
  G.d.c1=1;heal();G.save();sfx('boom');vox({s:C.boss},'cry',{r:1.2,v:.7,at:1.2});
  await chat(C.win);
  G.busy=1;sfx('evo');await scene(C.item);G.busy=0;G.save()}
async function maruScene(){if(G.busy||B.on)return;const C=chap();if(!Q.is('maru')){TQ=[];talkShow([elder().n,C.idle[c1()>=3?2:c1()?1:0]]);TT=setTimeout(talkNext,5000);return}
  await chat(C.elder);G.d.c1=2;G.save()}
async function thornScene(){if(G.busy||B.on)return;if(!Q.is('thorn')){TQ=[];talkShow(['이끼 할멈',highOn()?'길은 열렸다. 그 끝의 문이 너를 알아볼지는… 가 보면 알겠지.':'길은 열릴 게다. 조금만 더 기다리거라.']);TT=setTimeout(talkNext,5000);return}
  G.p.up=true;await chat(chap().thorn);
  G.d.c1=3;G.save();sheet('1장 끝',chap().end)}
// 지도에 서 있는 인물
function npcList(){const L=isCo(G.map)?npcList4():G.map=='s'?npcList3():RL!=RC&&G.map!='town'?[]:npcList0();if(mapS()<1)for(const o of L)o.h*=mapS()+.06;return L}
function npcList0(){const C=chap();if(!C)return[];const L=[];if(G.map=='town')L.push({k:'maru',n:elder().n,img:NIMG[C.npc],x:832,y:1268,h:({dusk:134,moru:104,sia:140})[C.npc]||114,go:goMaru});
  else if(G.map=='high'){if(typeof CH2=='object'&&roanAt()){const[x,y]=MAPS.high.start;L.push({k:'roan',n:'로안',img:NIMG.roan,x:x-95,y:y-85,h:122,go:goRoan})}}
  else if(G.map=='field'){if(c1()==0&&Q.is('boar'))L.push({k:'boar',n:SPEC[C.boss].n,img:IMG[C.boss+1],x:965,y:488,h:178,red:1,go:goBoar});if(c1()>=2){const o=highOn()?70:0; /* 길이 열리면 양옆으로 비켜선다 */L.push({k:'roan',n:'로안',img:NIMG.roan,x:900-o,y:478,h:112,go:goThorn},{k:'moss',n:'이끼 할멈',img:NIMG.moss,x:1032+o,y:484,h:112,go:goThorn})}}return L}
function npcDraw(g,o,t){if(o.kg)return kingDraw(g,o,t);if(o.sp)return sparkDraw(g,o,t);const i=o.img;if(!i.width)return;const w=o.h*i.width/i.height;shadow(g,o.x,o.y-3,w*.36);g.save();g.translate(o.x,o.y);g.scale(o.face&&G.p.x<o.x?-1:1,1+.012*Math.sin(t*2.1+o.x));if(o.al!=null)g.globalAlpha=o.al;g.drawImage(i,-w/2,-o.h,w,o.h);g.restore()}
const npcAt=(x,y)=>npcList().reverse().find(o=>{const w=o.img.width?o.h*o.img.width/o.img.height:80;return Math.abs(x-o.x)<w/2+8&&y>o.y-o.h-8&&y<o.y+12});
