// ── 2장: 둘째 지역(메아리 고원, 안개 호수숲, 별빛 갱도, 달무리 고개)을 차례로 배우고 정령의 문 앞까지. G.d.c2 = 1 이면 2장 끝 ──
// 종족마다 장소와 엠버린 이름만 다르고 흐름은 같다. 둘째 지역이 생긴 종족(HIPS)에게만 이어진다
const hz=i=>({e:['ei1','ei2','ei3','ec1','ec2','ec3'],d:['di1','di2','di3','dc1','dc2','dc3'],b:['bi1','bi2','bi3','bc1','bc2','bc3']}[RC]||['hi1','hi2','hi3','cp1','cp2','cp3'])[i],gotI=s=>!!((G.d.book[s]||{}).i),kindN=()=>hip().filter(gotI).length,rkS=()=>hip().find(s=>SPEC[s].rk);
const nextKind=()=>{const L=hip().filter(s=>!gotI(s)&&!SPEC[s].rk),lv=teamAv();return L.find(s=>SPOT[SPOT[s].g].lv[0]<=lv)||L[0]||hip()[0]};
const HN=()=>MAPS.high?MAPS.high.n:'';
const winQ=(id,i,o)=>({id,ch:2,z:()=>hz(i),get n(){return SPOT[hz(i)].n+'에서 5번 이기기'},need:5,at:()=>hz(i),go:()=>huntTab(),h:()=>huntH(hz(i))(),ok:q=>q.c>=5,get how(){return`<b>사냥</b> → ${SPOT[hz(i)].n} <b>가기</b>`},...o});
const lvQ=(id,n,i,o)=>({id,ch:2,n:`엠버린 둘 모두 Lv.${n} 만들기`,need:1,at:()=>hz(i),go:()=>huntTab(),h:()=>huntH(hz(i))(),pg:()=>lvN(G.party(),n),ok:()=>teamLv(n),get how(){return`<b>사냥</b> → ${SPOT[hz(i)].n} <b>가기</b>`},...o});
const CH2=[
 {id:'in2',ch:2,get n(){return ro(HN())+' 들어가기'},need:1,ring:10,gold:300,go:()=>goHigh(),ok:()=>G.map=='high'||kindN()>0,talk:1,
  t:()=>`<div class="qst" style="background-image:url(${MAPS.high.bg});background-position:50% 12%"></div><p>덩굴이 걷힌 길 너머, <b>${HN()}</b>${iga(HN()).slice(-1)} 기다려요.</p>`,get how(){return fName()+' <b>북쪽 끝</b>으로 가요'}},
 {id:'one2',ch:2,get n(){return SPOT[hz(3)].n+'에서 Lv.1 봉인하기'},need:1,ring:15,gold:300,at:()=>hip()[0],go:()=>{F.seal=0;sealTab()},h:()=>sealH(()=>hip()[0])(),pg:()=>[Math.min(1,kindN()),1],ok:()=>kindN()>0,
  t:()=>`${imgs(hip()[0]+1,hip()[1]+1)}<p><b>Lv.1</b>은 <b>노란 이름</b>의 자리에서만 나와요.<br>함께 나오는 엠버린은 <b>Lv.${lvT(hz(3))}</b></p>`,get how(){return`<b>포획</b> → ${SPEC[hip()[0]].n} → <b>잡으러 가기</b>`}},
 winQ('win1',0,{ring:10,gold:500,t:()=>`${imgs(...SPOT[hz(0)].ps.map(s=>s+1))}<table class="qt"><tr><th>사냥터</th><td>경험치와 골드가 많아요</td></tr><tr><th>Lv.1 자리</th><td>새 엠버린을 잡아요</td></tr></table>`}),
 lvQ('lv15',20,0,{ring:20,gold:800,t:()=>`<p>다음은 <b>${SPOT[hz(1)].n}</b>이에요.<br>Lv.${lvT(hz(1))} 엠버린이 나와요.</p>`}),
 winQ('win2',1,{ring:15,gold:800,talk:1,t:()=>`${imgs(...SPOT[hz(1)].ps.map(s=>s+1))}<p>속성을 보고 팀을 바꾸면 훨씬 쉬워요.</p>`}),
 {id:'kind',ch:2,n:'새 엠버린 3종류 봉인하기',need:3,ring:20,scent:50,at:()=>nextKind(),go:()=>{F.seal=0;sealTab()},h:()=>sealH(nextKind)(),pg:()=>[Math.min(3,kindN()),3],ok:()=>kindN()>=3,
  t:()=>`${imgs(...hip().filter(s=>!SPEC[s].rk).slice(0,4).map(s=>s+1))}<p><b>Lv.1</b>로 잡은 것만 세요.<br>카드북이 차오를 거예요!</p>`,how:'<b>포획</b> → 아직 없는 엠버린 → <b>잡으러 가기</b>'},
 lvQ('lv25',25,1,{ring:20,gold:1500,t:()=>`<p>마지막 사냥터 <b>${SPOT[hz(2)].n}</b>에는<br>Lv.${lvT(hz(2))}이 나와요.</p>`}),
 winQ('win3',2,{ring:20,gold:1500,talk:1,t:()=>`${imgs(...SPOT[hz(2)].ps.map(s=>s+1),rkS()+1)}<p>아주 가끔 <b class="rkn">희귀 엠버린</b>이 섞여 나와요.</p>`}),
 {id:'door',ch:2,get n(){return heroM().lv>=30?'정령의 문 앞에 서기':'캐릭터 Lv.30 되기'},need:1,gold:3000,gc:3,at:()=>heroM().lv>=30?null:teamLv(24)?hz(2):hz(1),go:()=>heroM().lv>=30?goDoor():huntTab(),h:()=>heroM().lv>=30?'':huntH(hz(2))(),pg:()=>heroM().lv>=30?[0,1]:[heroM().lv,30],ok:()=>(G.d.c2||0)>=1,
  t:()=>`<div class="qst" style="background-image:url(${MAPS.high.bg});background-position:50% 12%"></div><p>${HN()} 끝에 <b>정령의 문</b>이 있어요.<br><b>내 캐릭터</b>가 Lv.30이면 문이 알아봐요.</p>`,get how(){return heroM().lv>=30?`${HN()} <b>맨 끝</b>으로 가요`:'캐릭터도 싸울 때마다 함께 자라요'}}];
const TALK2={
 in2:()=>[['로안','늦었네. 나는 벌써 한 바퀴 돌았어.'],[ME,'…혼자서?'],['로안',RC=='b'?'응. 여긴 달이 지지 않아. 그림자가 자꾸 나보다 먼저 걷더라니까.':RC=='d'?'응. 땅속인데 별이 떠 있어. 천장 보고 걷다가 두 번 부딪혔다니까.':RC=='e'?'응. 여긴 숲이 아니라 안개가 주인이야. 발밑 조심해.':'응. 여긴 소리가 늦게 돌아와. 내 발소리에 내가 놀랐다니까.'],['로안',`처음부터 깊이 들어가진 마. 거기 녀석들, 우리보다 훨씬 커.`]],
 win2:()=>[['',RC=='d'?'돌무더기 뒤에서 로안이 절뚝이며 걸어 나왔다.':'풀숲이 흔들리더니 로안이 절뚝이며 걸어 나왔다.'],['로안','…못 본 걸로 해. 넘어진 거야.'],['','로안의 낡은 부적이 희미하게 빛났다. 내 카드와 같은 빛이다.'],[ME,'그거, 어디서 났어?'],['로안','아버지 거야. …돌아오시면 물어보려고.'],['','로안은 부적을 옷 속에 감추고 먼저 가 버렸다.']],
 win3:()=>RC=='b'?[['','바위굴 앞에서 지팡이 짚는 소리가 멎었다.'],['이끼 할멈','송곳니가 긴 불호랑이를 보았느냐.'],['이끼 할멈','불이 붉을 땐 도망칠 틈이라도 있지. 푸르게 변하거든 눈을 마주치지 말거라.'],[ME,'화가 많이 난 거예요?'],['이끼 할멈','…지키지 못한 것이 있는 게지. 너희 부족처럼.']]:RC=='d'?[['','수정이 우는 소리 사이로 지팡이 짚는 소리가 다가온다.'],['이끼 할멈','방패를 든 푸른 아이를 보았느냐.'],['이끼 할멈','그 아이는 먼저 때리는 법이 없단다. 등 뒤에 지킬 것이 있을 때만 일어서지.'],[ME,'지금은 뭘 지키고 있는데요?'],['이끼 할멈','…아무도 없는 자리를. 삼백 년째.']]:RC=='e'?[['','안개 너머에서 지팡이 짚는 소리가 다가온다.'],['이끼 할멈','물가에 서 있는 하얀 아이를 보았느냐.'],['이끼 할멈','쫓지 말고 기다리거라. 쫓으면 네가 길을 잃는다.'],[ME,'그 아이도 엠버린이에요?'],['이끼 할멈','…한때는 누군가의 이름이었지.']]:[['','바람 사이로 지팡이 짚는 소리가 다가온다.'],['이끼 할멈','벼락 맞은 언덕에서 하늘만 보는 늑대를 보았느냐.'],['이끼 할멈','그 녀석은 천둥이 칠 때만 내려온단다. 쫓지 말고 기다리거라.'],[ME,'누굴 기다리는 거예요?'],['이끼 할멈','…오지 않을 주인을 기다리지.']]};
const DOOR2=()=>[['','문 앞에 서자 카드가 뜨거워졌다.'],['정령의 문','…오랜만이구나.'],[ME,'나를… 알아요?'],['정령의 문','네가 아니라, 네 손에 든 것을 안다.'],['','푸른 막 너머로 다섯 개의 그림자가 고개를 돌렸다.'],['정령의 문','아직이다. 그들이 너를 볼 준비가 되지 않았다.'],['','빛이 가라앉는다. 문틈에서 누군가 문을 두드렸다. 안쪽에서.']];
const END2=()=>`<div class="qp"><div class="qst" style="background-image:url(${MAPS.high.bg});background-position:50% 12%"></div><h3>문이 대답했다</h3><p>정령의 문은 내 카드를 기억하고 있었다.</p><p>안쪽에서 문을 두드린 것은 누구였을까.</p><div class="sum" style="display:block"><b>3장 정령왕의 시험</b>이 기다려요.</div></div>`;
const goHigh=()=>{if(G.d.auto.on)stopAuto();goTo('high',MAPS.high.start[0],MAPS.high.start[1]-60)},goDoor=()=>{if(G.d.auto.on)stopAuto();goTo('high',...MAPS.high.doorAt,doorScene)};
async function doorScene(){if(G.busy||B.on)return;if(!Q.is('door')||heroM().lv<30){TQ=[];talkShow(['정령의 문',G.d.c2?'…아직이다. 그들이 너를 볼 준비가 되지 않았다.':'…아직 때가 아니다.']);TT=setTimeout(talkNext,5000);return}
  G.p.up=true;sfx('charge');await chat(DOOR2());sfx('boom');G.d.c2=1;G.save();sheet('2장 끝',END2())}
// 로안은 부적 이야기를 하기 전까지 둘째 지역 입구에 서 있다
const roanAt=()=>{const i=CH2.findIndex(q=>q.id=='win2'),n=QS.length+chap().Q.length;return Q.s.i<=n+i},goRoan=()=>{const[x,y]=MAPS.high.start;goTo('high',x-20,y-70,()=>{TQ=[];talkShow(['로안',pickR(['먼저 가. 난 좀 쉬었다 갈 거야.','노란 이름이 붙은 자리에 어린 녀석들이 나와.','레벨 안 보고 덤비다간 나처럼… 아니, 아무것도 아니야.'])]);TT=setTimeout(talkNext,5000)})},pickR=L=>L[Math.random()*L.length|0];
// 퀘스트 뒤에 이어지는 짧은 대화
async function talk2(){const L=talks().splice(0);G.save();for(const k of L)if(k=='_end')await endTalk();else if(typeof TALK3=='object'&&TALK3[k])await chat(TALK3[k]());else if(TALK2[k])await chat(TALK2[k]());hud()}
