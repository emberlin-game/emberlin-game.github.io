// ── 연습 전투: 직접 눌러 보며 싸우는 법을 배운다 (첫 퀘스트, 도움말에서 다시 하기) ──
const LES={on:0,s:0};
const lesSk=a=>{const S=SPEC[a.m.s].sk;return S[0].c<=S[1].c?0:1}; // 싼 기술로 배운다
// 누를 것: next(다음 단추) / 0 공격 / sk 기술 / def 방어 / auto 자동
const LESSON=[
  {k:'next',t:()=>'<b>번갈아</b> 싸워요. <b>순발력</b>이 빠르면 먼저!'},
  {k:'next',h:'eg',t:()=>`이게 <b>엠버 게이지</b>예요. 차례마다 <b>${RULE.eg}칸</b>씩 차요.`},
  {k:'atk',t:()=>'<b>공격</b>을 눌러 보세요. 엠버는 <b>0</b>!'},
  {k:'sk',t:a=>{const s=SPEC[a.m.s].sk[lesSk(a)];return`엠버 <b>${a.eg}칸</b>! 숫자만큼 써서 <b>기술</b>을 써요.<br>${ecB(s.c)}<b>${s.n}</b>${eul(s.n).slice(s.n.length)} 눌러 보세요.`}},
  {k:'def',t:()=>'적의 게이지가 찼어요! <b>방어</b>하면 피해가 <b>절반</b>.'},
  {k:'auto',t:()=>'잘했어요! 이제 <b>자동</b>으로 끝내 봐요.'}];
function lesDraw(a){const e=$('les');for(const x of document.querySelectorAll('.lh'))x.classList.remove('lh');if(!LES.on)return e.classList.add('hide');const L=LESSON[LES.s],b=[...$('acts').children],S=SPEC[a.m.s].sk;
  e.innerHTML=`<div class="f" style="background-image:url(${elder().f})"></div><b>${elder().n} <small>${LES.s+1}/${LESSON.length}</small></b><span>${L.t(a)}</span>${L.k=='next'?'<button class="go" id="lesN">다음</button>':''}`;e.classList.remove('hide');
  const on={atk:b[0],sk:b[1+lesSk(a)],def:b[1+S.length],auto:$('bauto')}[L.k];b.forEach(x=>x.disabled=x!==on);$('bauto').disabled=L.k!='auto';
  if(on)on.classList.add('lh');if(L.h=='eg')a.pl.querySelector('.eg').classList.add('lh');if(L.k=='next')$('lesN').onclick=()=>{LES.s++;lesDraw(a)}}
// 차례에 고른 행동이 끝나면 다음 단계로
function lesNext(){if(LES.on&&LES.s<LESSON.length-1)LES.s++;$('les').classList.add('hide')}
function lesEnd(){if(LES.on&&B.on){B.spd=2;ui()}LES.on=0;$('bauto').disabled=false;$('les').classList.add('hide');for(const x of document.querySelectorAll('.lh'))x.classList.remove('lh')}
async function lesson(){if(G.busy||B.on)return;if(G.d.auto.on)stopAuto();const real=Q.is('fight'),a=G.party()[0],sp=B.spd;G.busy=1;sheet();TQ=[];$('talk').classList.add('hide');heal();
  const f=newMon('rat',2);f.rare=false;f.calm=1;const d=stat(a,1)**2/(stat(a,1)+stat(f,2)*RULE.defK)*RULE.dmgK;f.st[0]=Math.ceil(d*3.6);f.st[1]=Math.max(2,Math.round(maxHp(a)*.05)); /* 네 번쯤 맞으면 쓰러지고 약하게 때린다 */
  LES.on=1;LES.s=0;B.spd=1;const ps=a.pos;a.pos=3; /* 말풍선에 가리지 않게 윗칸에 세운다 */const r=await battle([f],{auto:false,team:[a]});a.pos=ps;lesEnd();B.spd=sp;heal();if(real){await settle(r);Q.s.c++}G.busy=0;G.rest=performance.now()+900;G.save();hud()}
