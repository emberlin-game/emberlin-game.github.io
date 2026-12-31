// ── 진화 연출: 기운 모으기 → 빛기둥과 실루엣 → 폭발 → 성체 등장 ──
const EVO={root:{c:['#f2ffd8','#7ba032','#a8794a'],k:'leaf'},mill:{c:['#f2fdff','#6fd2f2','#c98a4a'],k:'spark'},bell:{c:['#fff1b0','#ff9a2e','#e0431c'],k:'spark'},frost:{c:['#ffffff','#a9e4f7','#5aa8d8'],k:'spark'},cog:{c:['#ffffff','#ffe45c','#d8a038'],k:'bolt'},quartz:{c:['#ffffff','#8fc8ff','#3a4aa8'],k:'spark'},spore:{c:['#f2ffd8','#5fc4a4','#ffc34a'],k:'leaf'},bee:{c:['#ffffff','#ffe45c','#a8dc5a'],k:'bolt'},slime:{c:['#eef2f6','#9aa6b4','#8fb04a'],k:'spark'},lamp:{c:['#fff1b0','#ff9a2e','#e0431c'],k:'spark'},drum:{c:['#ffffff','#ffe45c','#6f8fd8'],k:'bolt'},mist:{c:['#f2fdff','#8fe0f2','#b8a8f0'],k:'spark'},mole:{c:['#fff0c9','#c99a5e','#ffb84a'],k:'spark'},otter:{c:['#f2fdff','#6fd2f2','#3a78d8'],k:'spark'},cock:{c:['#fff1b0','#ff9a2e','#e0431c'],k:'spark'},deer:{c:['#f4ffe0','#8fd14a','#ffffff'],k:'leaf'},bear:{c:['#e6ffb0','#8fb04a','#ffb84a'],k:'leaf'},wolf:{c:['#ffffff','#ffe45c','#6f8fd8'],k:'bolt'},rat:{c:['#fff3c4','#ffd84a','#e0a33a'],k:'spark'},turtle:{c:['#e6ffb0','#8fd14a','#ffc34a'],k:'leaf'},snake:{c:['#ffffff','#ffe45c','#5fe0e6'],k:'bolt'},spike:{c:['#fff0c9','#d2a566','#8fb04a'],k:'spark'},dew:{c:['#f2fdff','#6fd2f2','#3a78d8'],k:'spark'},pine:{c:['#efffc9','#8fd14a','#c98a4a'],k:'leaf'},coal:{c:['#eafcff','#5cc8ff','#2c5ae0'],k:'spark'},golem:{c:['#ffffff','#ffe45c','#9db4c8'],k:'bolt'},tail:{c:['#fff1b0','#ff9a2e','#e0431c'],k:'spark'}};
function white(img,col){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);return c}
function evoScene(m,from,to,auto){return new Promise(res=>{
  const e=$('scene'),S=EVO[m.s],A=IMG[from],Z=IMG[to],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,T1=1.5,T2=3.6;
  e.innerHTML=`<canvas id="evc"></canvas><div id="evt"><h2>${iga(SPEC[m.s].n)}<br>${SPEC[m.s].en?ro(SPEC[m.s].en):'성체로'} 진화했다!</h2><p>능력치 ${RULE.evoPt}포인트를 직접 나눌 수 있어요</p></div>`;e.classList.remove('hide');
  const c=$('evc'),g=c.getContext('2d'),d=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight,cx=w/2,cy=h*.42,R=Math.min(w*.4,h*.24);c.width=w*d;c.height=h*d;
  const wa=white(A,'#fffbe8'),wz=white(Z,'#fffbe8'),P=[],r=rng(m.id%1e6|0);let t0=performance.now()-(calm?T2*1000:0),boom=false,over=false,last=t0;
  const draw=(img,s,al=1,hue)=>{const q=s*R*2/Math.max(img.width,img.height),W2=img.width*q,H2=img.height*q;g.globalAlpha=al;if(hue)g.filter='hue-rotate(150deg)';g.drawImage(img,cx-W2/2,cy+R*.95-H2,W2,H2);g.filter='none';g.globalAlpha=1};
  const part=(x,y,vx,vy,l,z)=>P.push({x,y,vx,vy,l,m:l,z,c:S.c[r()*3|0],a:r()*6.3,s:(r()-.5)*9});
  const bolt=(x0,y0,x1,y1,lw)=>{const n=9;for(const[q,col]of[[lw*3,S.c[1]+'55'],[lw,S.c[1]],[lw*.4,'#fff']]){g.strokeStyle=col;g.lineWidth=q;g.beginPath();g.moveTo(x0,y0);for(let i=1;i<=n;i++){const k=i/n,j=i<n?Math.sin(i*2.6+x0+Math.floor(performance.now()/90)*7.7)*(18+i%3*12):0;g.lineTo(x0+(x1-x0)*k+j,y0+(y1-y0)*k+j*.4)}g.stroke()}};
  const circle=(t,al)=>{g.save();g.translate(cx,cy+R*.95);g.scale(1,.3);g.globalAlpha=al;g.strokeStyle=S.c[1];for(const[q,n,v]of[[1.25,3,.7],[1.02,6,-1],[.6,3,1.6]]){g.lineWidth=q>1.2?5:3;g.beginPath();g.arc(0,0,R*q,0,7);g.stroke();g.beginPath();for(let i=0;i<=n;i++){const a=t*v+i*6.2832/n*(n==6?1:1);g.lineTo(Math.cos(a)*R*q,Math.sin(a)*R*q)}g.stroke()}g.restore();g.globalAlpha=1};
  sfx('charge');
  function frame(now){if(over)return;const t=(now-t0)/1000,dt=Math.min(.04,(now-last)/1000);last=now;g.setTransform(d,0,0,d,0,0);
    const sh=calm?0:t<T2?Math.max(0,t-T1)*2.2:Math.max(0,14-(t-T2)*24);g.fillStyle='#0b1713';g.fillRect(0,0,w,h);g.translate((r()-.5)*sh,(r()-.5)*sh);
    const after=t>=T2,u=after?t-T2:0;
    // 배경 빛살
    const ray=after?Math.min(1,u*2.5):Math.max(0,(t-T1)/(T2-T1))*.45;if(ray){g.save();g.translate(cx,cy);g.rotate(t*(after?.12:.5));for(let i=0;i<18;i++){g.rotate(6.2832/18);const q=g.createLinearGradient(0,0,0,-h);q.addColorStop(0,S.c[1]+'aa');q.addColorStop(1,S.c[1]+'00');g.fillStyle=q;g.globalAlpha=ray*(i%2?.55:.28);g.beginPath();g.moveTo(0,0);g.lineTo(-h*.075,-h);g.lineTo(h*.075,-h);g.fill()}g.restore();g.globalAlpha=1}
    circle(t,Math.min(1,t*1.5)*(after?Math.max(.35,1-u*.5):1));
    // 빛기둥
    const pil=after?Math.max(0,1-u*1.3):Math.max(0,(t-T1)/(T2-T1));if(pil){const W2=R*(.25+pil*.95);const q=g.createLinearGradient(cx-W2,0,cx+W2,0);q.addColorStop(0,S.c[1]+'00');q.addColorStop(.3,S.c[1]+'99');q.addColorStop(.5,'#ffffffee');q.addColorStop(.7,S.c[1]+'99');q.addColorStop(1,S.c[1]+'00');g.globalAlpha=pil*.85;g.fillStyle=q;g.fillRect(cx-W2,-20,W2*2,cy+R+20);g.globalAlpha=1}
    // 입자 만들기
    if(!after&&!calm)for(let i=0;i<(t<T1?3:5);i++){const a=r()*6.283,q=R*(1.7+r());part(cx+Math.cos(a)*q,cy+Math.sin(a)*q,-Math.cos(a)*q*1.1-Math.sin(a)*q*.9,-Math.sin(a)*q*1.1+Math.cos(a)*q*.9,.85,3+r()*5)}
    if(after&&!boom){boom=true;sfx('boom');vox({...m,ev:1},'cry',{at:.7,v:1.1});$('evt').classList.add('on');if(!calm)for(let i=0;i<170;i++){const a=r()*6.283,v=120+r()*620;part(cx,cy,Math.cos(a)*v,Math.sin(a)*v-80,.9+r()*1.5,4+r()*9)}if(auto)setTimeout(end,3800)}
    if(after&&!calm&&r()<.5)part(cx+(r()-.5)*w,-10,(r()-.5)*40,90+r()*90,3,3+r()*6);
    // 엠버린
    if(!after){const k=Math.min(1,t/T1);if(t<T1){draw(A,.62+.03*Math.sin(t*14)*k,1,m.rare);draw(wa,.62+.03*Math.sin(t*14)*k,k*.95)}else{const q=(t-T1)/(T2-T1),b=.5-.5*Math.cos((t-T1)*Math.PI*2.4),s=.62+q*.34;draw(wa,s,1-b*Math.min(1,q*1.6));draw(wz,s,b*Math.min(1,q*1.6))}}
    else{const s=u<.3?1.24-u*.8:1+.012*Math.sin(u*2.4);draw(Z,s,1,m.rare);if(u<.9)draw(wz,s,1-u/.9)}
    // 번개 / 고리
    if(S.k=='bolt'&&!calm&&((t>T1*.6&&!after)||(after&&u<1.1)))for(let i=0;i<(after?4:2);i++){const a=i*2.1+Math.floor(t*5)*1.7;bolt(cx+Math.cos(a)*w*.6,-10,cx+Math.cos(a*3)*R*.5,cy+R*.4,after?5:3)}
    if(after&&u<1.2)for(let i=0;i<3;i++){const q=u*1.25-i*.16;if(q<=0||q>=1)continue;g.globalAlpha=1-q;g.strokeStyle=S.c[i];g.lineWidth=14*(1-q)+2;g.beginPath();g.ellipse(cx,cy+R*.3,q*w*1.1,q*w*.75,0,0,7);g.stroke();g.globalAlpha=1}
    g.globalCompositeOperation='lighter';for(let i=P.length;i--;){const p=P[i];p.l-=dt;if(p.l<=0){P.splice(i,1);continue}if(after){p.vx*=.975;p.vy=p.vy*.975+(S.k=='leaf'?60:110)*dt}else{const a=2.6*dt,x=p.vx,y=p.vy;p.vx=x+(cx-p.x)*a;p.vy=y+(cy-p.y)*a}p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.s*dt;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.min(1,p.l/p.m*1.6);g.fillStyle=p.c;g.beginPath();if(S.k=='leaf'){g.ellipse(0,0,p.z*1.5,p.z*.6,0,0,7)}else for(let j=0;j<8;j++){const q=j%2?p.z*.35:p.z*1.3;g.lineTo(Math.cos(j*.7854)*q,Math.sin(j*.7854)*q)}g.fill();g.restore()}g.globalCompositeOperation='source-over';g.globalAlpha=1;
    if(after&&u<.55&&!calm){g.fillStyle='#fffdf0';g.globalAlpha=1-u/.55;g.fillRect(-20,-20,w+40,h+40);g.globalAlpha=1}
    requestAnimationFrame(frame)}
  function end(){if(over)return;over=true;e.classList.add('hide');e.onclick=null;e.innerHTML='';res()}
  e.onclick=()=>{const t=(performance.now()-t0)/1000;if(t<.4)return;if(t<T2)t0=performance.now()-T2*1000;else if(t>T2+.7)end()};
  requestAnimationFrame(frame)})}
