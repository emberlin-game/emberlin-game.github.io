// ── 엠버린 메뉴에서 끌어다 놓기: 보관함 ↔ 진형, 진형 안에서 자리 바꾸기 ──
{const box=$('shB');let d=null,skip=false;
const at=e=>{if(!box.querySelector('.form'))return null;const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest('.cel');if(c)return{c,i:+c.dataset.c};const f=box.querySelector('.form').getBoundingClientRect(),b=box.getBoundingClientRect();return e.clientY>f.bottom&&e.clientX>b.left&&e.clientX<b.right?{store:true}:null};
const clear=()=>{box.querySelectorAll('.over').forEach(x=>x.classList.remove('over'))};
function start(){d.on=true;const g=d.g=document.createElement('img');g.src=ART[form(d.m)];g.id='ghost';if(d.m.rare)g.className='rareimg';document.body.append(g);d.el.classList.add('from');box.classList.add('drag');if(d.inP)box.classList.add('dragout');if(d.touch&&navigator.vibrate)navigator.vibrate(15);follow(d)}
function follow(e){d.g.style.left=e.x+'px';d.g.style.top=e.y+'px'}
function stop(){if(!d)return;clearTimeout(d.t);d.el.classList.remove('hold');if(d.g)d.g.remove();d.el.classList.remove('from');box.classList.remove('drag','dragout');clear();d=null}
box.addEventListener('pointerdown',e=>{skip=false;if(e.button||d||!box.querySelector('.form'))return;const el=e.target.closest('.cel,.mon');if(!el)return;const inP=el.classList.contains('cel'),m=G.mon(el.dataset.v);if(!m)return;
  d={m,el,inP,id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,touch:e.pointerType=='touch'};
  // 보관함 카드 위에서는 브라우저의 넘기기를 끄고(touch-action:none) 여기서 직접 나눈다.
  // 진형 칸은 언제나 꾹 눌러야 들린다. 보관함은 넘길 게 없으면 바로 들리고, 있으면 위아래로 빨리 밀 때만 넘기기, 옆으로 끌거나 잠깐 누르면 들린다
  cancelAnimationFrame(fly);if(d.touch){d.free=!inP&&box.scrollHeight<=box.clientHeight+90;d.top=box.scrollTop;d.v=0;d.ty=e.timeStamp;d.t=setTimeout(()=>{if(d&&!d.on&&!d.sc)start()},190);el.classList.add('hold')}});
let fly=0;const glide=v=>{const f=()=>{if(Math.abs(v)<.4)return;box.scrollTop-=v;v*=.95;fly=requestAnimationFrame(f)};fly=requestAnimationFrame(f)};
addEventListener('pointermove',e=>{if(!d||e.pointerId!=d.id)return;const py=d.y;d.x=e.clientX;d.y=e.clientY;if(d.sc){box.scrollTop=d.top-(d.y-d.sy);const k=Math.max(1,e.timeStamp-d.ty);d.v=d.v*.6+(d.y-py)/k*16*.4;d.ty=e.timeStamp;return}const far=Math.hypot(d.x-d.x0,d.y-d.y0);if(!d.on){if(far<(d.touch?9:7))return;if(d.touch&&!d.free&&(d.inP||Math.abs(d.y-d.y0)>Math.abs(d.x-d.x0))){d.sc=true;d.sy=d.y;d.ty=e.timeStamp;clearTimeout(d.t);d.el.classList.remove('hold');return}start()}follow(d);clear();const t=at(e);if(t&&t.c)t.c.classList.add('over')});
addEventListener('pointerup',e=>{if(!d||e.pointerId!=d.id)return;if(d.sc){const v=e.timeStamp-d.ty<60?d.v:0;skip=true;setTimeout(()=>skip=false,60);stop();glide(v);return}if(!d.on){stop();return}skip=true;setTimeout(()=>skip=false,60);const gone=!SH.open||!box.querySelector('.form'),t=gone?null:at(e),{m,inP}=d;stop();if(gone)return;if(t)drop(m,inP,t);redraw(monTab);G.save();hud()});
addEventListener('pointercancel',stop);addEventListener('blur',stop);
// 끄는 도중에 화면이 바뀌거나 버튼이 이미 떨어졌으면 바로 내려놓는다
addEventListener('pointermove',e=>{if(d&&(e.pointerType=='mouse'&&!e.buttons||d.on&&!box.querySelector('.form')))stop()},true);
addEventListener('touchmove',e=>{if(d&&(d.on||d.touch)&&e.cancelable)e.preventDefault()},{passive:false});
box.addEventListener('click',e=>{if(skip){e.stopImmediatePropagation();e.preventDefault();skip=false}},true);
box.addEventListener('dragstart',e=>e.preventDefault());box.addEventListener('contextmenu',e=>{if(e.target.closest('.cel,.mon'))e.preventDefault()});
function drop(m,inP,t){const P=G.d.party,o=t.c&&G.team().find(x=>x.pos==t.i);
  if(t.store){if(!inP)return;if(m.s=='hero')return toast('캐릭터는 언제나 함께 싸워요');if(P.length<2)return toast('팀에는 한 마리 이상 있어야 해요');P.splice(P.indexOf(m.id),1);return}
  if(o===m)return;if(inP){if(o)o.pos=m.pos;m.pos=t.i;return}
  if(o&&o.s=='hero')return toast('캐릭터 자리예요. 다른 칸에 놓아 주세요');
  if(o){P[P.indexOf(o.id)]=m.id;m.pos=t.i;m.hp=m.hp??maxHp(m);return}
  if(P.length>=RULE.team)return toast('엠버린은 2마리까지예요. 바꿀 엠버린 위에 놓아 주세요');P.push(m.id);m.pos=t.i}
}
