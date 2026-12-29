// ── 엠버린 메뉴에서 끌어다 놓기: 보관함 ↔ 진형, 진형 안에서 자리 바꾸기 ──
{const box=$('shB');let d=null,skip=false;
const at=e=>{if(!box.querySelector('.form'))return null;const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest('.cel');if(c)return{c,i:+c.dataset.v};const f=box.querySelector('.form').getBoundingClientRect(),b=box.getBoundingClientRect();return e.clientY>f.bottom&&e.clientX>b.left&&e.clientX<b.right?{store:true}:null};
const clear=()=>{box.querySelectorAll('.over').forEach(x=>x.classList.remove('over'))};
function start(){d.on=true;F.pos=0;const g=d.g=document.createElement('img');g.src=ART[form(d.m)];g.id='ghost';if(d.m.rare)g.className='rareimg';document.body.append(g);d.el.classList.add('from');box.classList.add('drag');if(d.inP)box.classList.add('dragout');if(d.touch&&navigator.vibrate)navigator.vibrate(15);follow(d)}
function follow(e){d.g.style.left=e.x+'px';d.g.style.top=e.y+'px'}
function stop(){if(!d)return;clearTimeout(d.t);if(d.g)d.g.remove();d.el.classList.remove('from');box.classList.remove('drag','dragout');clear();d=null}
box.addEventListener('pointerdown',e=>{skip=false;if(e.button||d||!box.querySelector('.form'))return;const el=e.target.closest('.cel,.mon');if(!el)return;const inP=el.classList.contains('cel'),m=inP?G.party().find(m=>m.pos==el.dataset.v):G.mon(el.dataset.v);if(!m)return;
  d={m,el,inP,id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,touch:e.pointerType=='touch'};
  // 손가락으로 보관함을 넘기는 동작과 겹치지 않게, 보관함 카드는 잠깐 눌러야 들린다
  if(d.touch&&!inP)d.t=setTimeout(()=>d&&!d.on&&start(),230)});
addEventListener('pointermove',e=>{if(!d||e.pointerId!=d.id)return;d.x=e.clientX;d.y=e.clientY;const far=Math.hypot(d.x-d.x0,d.y-d.y0);if(!d.on){if(d.touch&&!d.inP){if(far>10)stop();return}if(far<7)return;start()}follow(d);clear();const t=at(e);if(t&&t.c)t.c.classList.add('over')});
addEventListener('pointerup',e=>{if(!d||e.pointerId!=d.id)return;if(!d.on){stop();return}skip=true;setTimeout(()=>skip=false,60);const gone=!SH.open||!box.querySelector('.form'),t=gone?null:at(e),{m,inP}=d;stop();if(gone)return;if(t)drop(m,inP,t);redraw(monTab);G.save();hud()});
addEventListener('pointercancel',stop);addEventListener('blur',stop);
// 끄는 도중에 화면이 바뀌거나 버튼이 이미 떨어졌으면 바로 내려놓는다
addEventListener('pointermove',e=>{if(d&&(e.pointerType=='mouse'&&!e.buttons||d.on&&!box.querySelector('.form')))stop()},true);
addEventListener('touchmove',e=>{if(d&&d.on)e.preventDefault()},{passive:false});
box.addEventListener('click',e=>{if(skip){e.stopImmediatePropagation();e.preventDefault();skip=false}},true);
box.addEventListener('dragstart',e=>e.preventDefault());box.addEventListener('contextmenu',e=>{if(e.target.closest('.cel,.mon'))e.preventDefault()});
function drop(m,inP,t){const P=G.d.party,o=t.c&&G.party().find(x=>x.pos==t.i);
  if(t.store){if(!inP)return;if(P.length<2)return toast('팀에는 한 마리 이상 있어야 해요');P.splice(P.indexOf(m.id),1);return}
  if(o===m)return;if(inP){if(o)o.pos=m.pos;m.pos=t.i;return}
  if(o){P[P.indexOf(o.id)]=m.id;m.pos=t.i;m.hp=m.hp??maxHp(m);return}
  if(P.length>=3)return toast('팀은 3마리까지예요. 바꿀 엠버린 위에 놓아 주세요');P.push(m.id);m.pos=t.i}
}
