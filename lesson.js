// ── 연습 전투: 직접 눌러 보며 싸우는 법을 배운다 (첫 퀘스트, 도움말에서 다시 하기) ──
const LES={on:0,s:0};
const lesSk=a=>{const S=SPEC[a.m.s].sk;return S[0].c<=S[1].c?0:1}; // 싼 기술로 배운다
// 누를 것: next(다음 단추) / 0 공격 / sk 기술 / def 방어 / auto 자동
const LESSON=[
  {k:'next',t:()=>'<b>번갈아</b> 싸우고, <b>속도</b>가 빠르면 먼저 움직이고 잘 피해요. 적의 체력을 0으로 만들면 이겨요.'},
  {k:'next',h:'eg',t:()=>`체력 아래 10칸이 <b>엠버 게이지</b>예요. 차례마다 <b>${RULE.eg}칸</b>씩 차고, 기술을 쓸 때 들어요.`},
  {k:'atk',t:()=>'먼저 <b>공격</b>을 눌러 보세요. 기본 공격은 엠버를 <b>쓰지 않아요.</b>'},
  {k:'sk',t:a=>{const s=SPEC[a.m.s].sk[lesSk(a)];return`엠버가 <b>${a.eg}칸</b> 모였네요! 숫자만큼 엠버를 쓰는 <b>고유 기술</b>이에요. ${ecB(s.c)}<b>${s.n}</b>${eul(s.n).slice(s.n.length)} 눌러 보세요.`}},
  {k:'def',t:()=>'적의 게이지가 많이 찼다면 <b>큰 기술</b>을 조심하세요. <b>방어</b>하면 피해가 <b>절반</b>이에요.'},
  {k:'auto',t:()=>'잘했어요! 왼쪽 위 <b>자동</b>을 누르면 알아서 싸워요. 오른쪽 위에서는 <b>빠르기</b>를 바꿔요.'}];
function lesDraw(a){const e=$('les');for(const x of document.querySelectorAll('.lh'))x.classList.remove('lh');if(!LES.on)return e.classList.add('hide');const L=LESSON[LES.s],b=[...$('acts').children],S=SPEC[a.m.s].sk;
  e.innerHTML=`<div class="f"></div><b>촌장 마루 <small>${LES.s+1}/${LESSON.length}</small></b><span>${L.t(a)}</span>${L.k=='next'?'<button class="go" id="lesN">다음</button>':''}`;e.classList.remove('hide');
  const on={atk:b[0],sk:b[1+lesSk(a)],def:b[1+S.length],auto:$('bauto')}[L.k];b.forEach(x=>x.disabled=x!==on);$('bauto').disabled=L.k!='auto';
  if(on)on.classList.add('lh');if(L.h=='eg')a.pl.querySelector('.eg').classList.add('lh');if(L.k=='next')$('lesN').onclick=()=>{LES.s++;lesDraw(a)}}
// 차례에 고른 행동이 끝나면 다음 단계로
function lesNext(){if(LES.on&&LES.s<LESSON.length-1)LES.s++;$('les').classList.add('hide')}
function lesEnd(){if(LES.on&&B.on){B.spd=2;ui()}LES.on=0;$('bauto').disabled=false;$('les').classList.add('hide');for(const x of document.querySelectorAll('.lh'))x.classList.remove('lh')}
async function lesson(){if(G.busy||B.on)return;if(G.d.auto.on)stopAuto();const real=Q.is('fight'),a=G.party()[0],sp=B.spd;G.busy=1;sheet();TQ=[];$('talk').classList.add('hide');heal();
  const f=newMon('rat',2);f.rare=false;f.calm=1;const d=stat(a,1)**2/(stat(a,1)+stat(f,2))*1.8;f.st[0]=Math.ceil(d*3.6);f.st[1]=Math.max(2,Math.round(maxHp(a)*.05)); /* 네 번쯤 맞으면 쓰러지고 약하게 때린다 */
  LES.on=1;LES.s=0;B.spd=1;const ps=a.pos;a.pos=3; /* 말풍선에 가리지 않게 윗칸에 세운다 */const r=await battle([f],{auto:false,team:[a]});a.pos=ps;lesEnd();B.spd=sp;heal();if(real){await settle(r);Q.s.c++}G.busy=0;G.rest=performance.now()+900;G.save();hud()}
