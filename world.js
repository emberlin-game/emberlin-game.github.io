// 걸을 수 있는 곳: 그림 좌표(0~1932). walk 다각형에서 block을 뺀다
const GEO={
 town:{walk:[[[880,430],[1055,430],[1062,740],[1130,830],[1215,890],[1330,930],[1480,945],[1655,960],[1650,1015],[1340,1045],[1235,1130],[1190,1195],[1075,1230],[1010,1290],[1045,1440],[1240,1445],[1400,1480],[1215,1570],[1080,1610],[965,1740],[985,1850],[880,1850],[870,1740],[790,1620],[770,1530],[735,1475],[620,1455],[640,1425],[720,1405],[800,1480],[900,1482],[955,1400],[960,1300],[860,1235],[745,1180],[655,1080],[560,1050],[275,1040],[285,965],[640,975],[680,915],[800,870],[865,740]]],
  block:[['e',965,1015,195,125]]},
 // 잎새 마을 (엘프): 도서관 나무가 길 위로 솟아 있어 그 뒤를 막는다
 get townE(){return{walk:this.town.walk,block:[...this.town.block,['p',[1262,950],[1700,950],[1700,1200],[1228,1200],[1228,1118]],['e',1140,775,98,92]]}},
 // 들녘 마을 (인간)
 townH:{walk:[[[905,430],[1015,430],[1020,560],[1032,610],[992,690],[1005,750],[1060,800],[1040,828],[1110,862],[1225,900],[1275,960],[1330,965],[1500,985],[1700,950],[1925,925],[1925,1010],[1700,1010],[1480,1030],[1330,1062],[1262,1130],[1190,1205],[1120,1235],[1022,1290],[1075,1345],[1050,1420],[1100,1458],[1240,1450],[1390,1475],[1270,1510],[1190,1535],[1110,1550],[1040,1605],[1015,1660],[1065,1740],[995,1805],[1010,1865],[800,1865],[868,1825],[795,1775],[830,1710],[815,1655],[842,1605],[770,1545],[735,1490],[625,1462],[640,1430],[715,1405],[790,1480],[880,1490],[948,1440],[920,1395],[965,1330],[895,1285],[750,1190],[655,1085],[640,1042],[420,1035],[150,1025],[10,1005],[10,960],[250,962],[540,985],[620,955],[645,900],[760,868],[870,850],[922,795],[930,730],[942,690],[912,610]]],
  block:[['e',967,1022,190,122]]},
 field:{walk:[[[700,1900],[640,1800],[740,1640],[600,1520],[430,1480],[300,1440],[270,1310],[100,1240],[25,1180],[30,1010],[90,905],[250,770],[330,700],[480,650],[480,575],[620,460],[760,440],[880,445],[880,405],[1040,405],[1060,450],[1220,470],[1390,555],[1560,600],[1560,690],[1720,840],[1870,880],[1895,1180],[1750,1270],[1660,1330],[1650,1420],[1480,1450],[1330,1530],[1240,1640],[1130,1690],[1200,1760],[1260,1830],[1180,1900]]],
  block:[['e',470,975,250,112],['e',190,830,130,85],['e',470,815,75,45],['p',[30,1050],[110,1020],[470,1150],[495,1230],[410,1295],[230,1230],[30,1190]],['e',660,1030,70,45],['e',310,1335,58,38],['e',1490,1090,95,45],['e',1700,965,130,85],['e',1220,1010,85,48],['e',1335,985,48,36],['e',1190,1160,120,48],['e',1650,1200,135,66],['e',1780,1130,40,22],['e',80,930,85,60]]},
 fieldB:{walk:[[[700,1900],[640,1800],[740,1640],[600,1520],[430,1480],[300,1440],[270,1310],[100,1240],[25,1180],[30,1010],[90,905],[250,770],[330,700],[480,650],[480,575],[620,460],[760,440],[880,445],[880,405],[1040,405],[1060,450],[1220,470],[1390,555],[1560,600],[1560,690],[1720,840],[1870,880],[1895,1180],[1750,1270],[1660,1330],[1650,1420],[1480,1450],[1330,1530],[1240,1640],[1130,1690],[1200,1760],[1260,1830],[1180,1900]]],
  block:[['e',470,975,250,112],['e',190,830,130,85],['e',470,815,75,45],['e',205,1140,150,95],['e',415,1190,85,45],['e',200,1225,55,28],['e',340,1237,34,20],['e',665,860,85,42],['e',790,975,85,42],['e',660,1030,70,45],['e',310,1335,58,38],['e',1490,1090,95,45],['e',1700,965,130,85],['e',1220,1010,85,48],['e',1335,985,48,36],['e',1190,1160,120,48],['e',1650,1200,135,66],['e',1780,1130,40,22],['e',80,930,85,60]]}
};
const INK='#1c2016',U=1932,CELL=42,M=12,MN=Math.ceil(U/M);
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const MAPS={
  town:{n:'시작마을',src:'img/town.webp',start:[965,1240],exit:p=>p.y<500,to:['field',960,1800],gate:[965,470],gl:'들판으로',glp:[965,560],
    build:[{k:'shop',n:'상점',box:[240,420,860,940],at:[700,925]},{k:'heal',n:'치료소',box:[1150,400,1700,920],at:[1240,920]},{k:'home',n:'조련사의 집',box:[270,1000,760,1450],at:[660,1445]},{k:'book',n:'도감관',box:[1100,960,1710,1440],at:[1240,1475]},{k:'altar',n:'잠든 제단',box:[790,890,1140,1125],at:[965,1175]}],
    glow:[[145,335,34],[182,435,26],[1815,335,34],[1780,445,26],[832,330,30],[1148,378,30],[225,692,40],[1718,700,40],[542,785,34],[1258,1282,34],[1405,1355,34],[752,1605,34],[868,1052,30],[1070,1052,30],[285,1775,40],[1165,1780,34]],top:[]},
  field:{n:'산들바람 들판',foes:3,src:'img/field.webp',start:[960,1800],exit:p=>p.y>1880,to:['town',965,560],gate:[950,1896],gl:'마을로',glp:[950,1850],build:[],
    glow:[[145,335,34],[182,435,26],[1815,335,34],[1450,495,44],[1820,790,50],[1315,980,42],[1735,1000,36],[1655,1175,50],[1270,1170,34],[1500,1130,70],[1420,1150,60],[1705,935,40],[165,1615,40],[1725,1565,50],[285,1775,42]],
    top:[{y:1100,p:[[1430,1105],[1470,1010],[1468,900],[1450,860],[1500,820],[1550,870],[1525,985],[1570,1105]]}]}
};
// 종족마다 시작 마을이 다르다.
const TOWNS={e:{n:'잎새 마을',src:'img/town_e.webp',geo:'townE',glow:[[145,335,34],[180,435,26],[1818,340,34],[1778,445,26],[280,262,40],[345,240,32],[542,128,40],[1505,165,40],[1710,255,40],[1755,313,40],[830,328,32],[1148,378,32],[225,692,40],[1720,700,40],[868,1050,30],[1066,1050,30],[1228,1115,38],[1450,1158,38],[1645,1130,38],[752,1605,34],[1385,1510,60],[285,1775,42],[1165,1780,34]]},d:{n:'뿌리 마을',src:'img/town_d.webp',glow:[[145,335,34],[180,435,26],[1815,340,34],[1778,445,26],[776,318,34],[1154,318,34],[225,692,40],[1718,700,40],[868,1050,30],[1066,1050,30],[960,980,36],[400,825,40],[752,1605,34],[1385,1510,60],[285,1775,42],[1165,1780,34],[85,515,34],[512,225,40],[520,455,50],[215,1190,60]]},b:{n:'그루터기 마을',src:'img/town_b.webp',glow:[[145,335,34],[180,435,26],[1815,340,34],[1778,445,26],[830,330,30],[1148,378,30],[225,692,40],[1718,705,40],[868,1050,30],[1066,1050,30],[752,1605,34],[1385,1510,60],[290,1775,42],[1165,1780,34]]},h:{n:'들녘 마을',src:'img/town_h.webp',geo:'townH',gate:[960,480],glp:[965,545],start:[965,1240],
  build:[{k:'shop',n:'상점',box:[250,410,870,950],at:[700,925]},{k:'heal',n:'치료소',box:[1090,400,1680,920],at:[1240,930]},{k:'home',n:'조련사의 집',box:[140,1000,770,1560],at:[665,1450]},{k:'book',n:'도감관',box:[1090,960,1720,1500],at:[1270,1480]},{k:'altar',n:'잠든 제단',box:[790,900,1145,1130],at:[965,1180]}],
  glow:[[542,785,34],[868,1052,30],[1066,1048,30],[78,838,40],[1162,1782,38],[1830,1458,30]]}};
TOWNS.b={...MAPS.town,...TOWNS.b};TOWNS.d={...MAPS.town,...TOWNS.d};TOWNS.e={...MAPS.town,...TOWNS.e};TOWNS.h={...MAPS.town,...TOWNS.h};
const FIELDS={h:MAPS.field,b:{...MAPS.field,src:'img/field_b.webp',geo:'fieldB',glow:[[145,335,34],[182,435,26],[1815,340,34],[1775,445,26],[1450,495,44],[1822,790,50],[1315,980,42],[1735,1000,36],[1655,1175,50],[1270,1165,30],[1500,1130,70],[1420,1150,60],[1590,1045,30],[1373,1055,22],[165,1615,40],[1725,1565,50],[285,1775,42]]}};
FIELDS.d={...FIELDS.b,src:'img/field_d.webp'};
FIELDS.e={...FIELDS.b,src:'img/field_e.webp',glow:FIELDS.b.glow.filter(g=>g[0]!=1500&&g[0]!=1420),top:[{y:1100,p:[[1500,615],[1545,730],[1605,850],[1640,1000],[1525,1005],[1560,1112],[1450,1112],[1480,1005],[1355,990],[1400,850],[1455,730]]}]};
function mapMask(m,G0){const c=document.createElement('canvas');c.width=c.height=MN;const g=c.getContext('2d',{willReadFrequently:true});g.scale(1/M,1/M);
  const poly=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()};g.fillStyle='#fff';G0.walk.forEach(poly);g.fillStyle='#000';for(const b of G0.block)if(b[0]=='e'){g.beginPath();g.ellipse(b[1],b[2],b[3],b[4],0,0,7);g.fill()}else poly(b.slice(1));
  const d=g.getImageData(0,0,MN,MN).data;m.w=new Uint8Array(MN*MN);for(let i=0;i<MN*MN;i++)m.w[i]=d[i*4]>140&&d[i*4+3]>140?1:0;
  // 시작점에서 못 가는 조각은 막기
  const s=flood(m,...m.start);for(let i=0;i<m.w.length;i++)if(s[i]<0)m.w[i]=0}
// 지도 그림은 한 장에 메모리를 17MB씩 쓴다. 지금 종족의 두 장만 들고 나머지는 놓아준다 (폰에서 꺼지는 것 막기)
const NOIMG=new Image;
function loadMap(m,k){m.k=k;m.img=NOIMG;mapMask(m,GEO[m.geo||k])}
function mapImgs(...on){for(const m of[...Object.values(TOWNS),...Object.values(FIELDS)]){if(on.includes(m)){if(m.img===NOIMG){m.img=new Image;m.img.src=m.src}}else if(m.img&&m.img!==NOIMG){m.img.src='data:image/gif;base64,R0lGODlhAQABAAAAACw=';m.img=NOIMG}}}
loadMap(MAPS.field,'field');
function useTown(){setRace(G.d.hero?G.d.hero.r:'h');setBg(G.d.hero?G.d.hero.r:'h');const t=TOWNS[G.d.hero?G.d.hero.r:'h']||TOWNS.b;if(!t.w)loadMap(t,'town');const f=FIELDS[G.d.hero?G.d.hero.r:'h']||FIELDS.h;if(!f.w)loadMap(f,'field');f.n=fName();t.gl=jo(f.n,'으로','로');MAPS.field=f;if(G.d.hero)mapImgs(t,f);if(MAPS.town===t)return false;MAPS.town=t;return true}
function flood(m,x,y){const d=new Int32Array(MN*MN).fill(-1),q=[(y/M|0)*MN+(x/M|0)];d[q[0]]=0;for(let h=0;h<q.length;h++){const c=q[h],X=c%MN,Y=c/MN|0;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=X+i,b=Y+j;if(a<0||b<0||a>=MN||b>=MN)continue;const k=b*MN+a;if(m.w[k]&&d[k]<0&&(!i||!j||(m.w[Y*MN+a]&&m.w[b*MN+X]))){d[k]=d[c]+1;q.push(k)}}}return d}
const free=(m,x,y)=>x>=0&&y>=0&&x<U&&y<U&&m.w[(y/M|0)*MN+(x/M|0)]==1;
function near(m,x,y){if(free(m,x,y))return[x,y];let b=1e9,B=m.start;for(let i=0;i<m.w.length;i++)if(m.w[i]){const a=(i%MN+.5)*M,c=((i/MN|0)+.5)*M,d=Math.hypot(a-x,c-y);if(d<b){b=d;B=[a,c]}}return B}
function sight(m,a,b){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6);for(let i=1;i<=n;i++)if(!free(m,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true}
function route(m,x,y,tx,ty){const s=near(m,x,y),t=near(m,tx,ty);if(sight(m,s,t))return[t];const d=flood(m,...t);let k=(s[1]/M|0)*MN+(s[0]/M|0);if(d[k]<0)return[];const p=[s];while(d[k]>0){const X=k%MN,Y=k/MN|0;let b=k;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const q=(Y+j)*MN+X+i;if(d[q]>=0&&d[q]<d[b]&&(!i||!j||(m.w[Y*MN+X+i]&&m.w[(Y+j)*MN+X])))b=q}if(b==k)break;k=b;p.push([(k%MN+.5)*M,((k/MN|0)+.5)*M])}p.push(t);
  const o=[];let i=0;while(i<p.length-1){let j=p.length-1;while(j>i+1&&!sight(m,p[i],p[j]))j--;o.push(p[j]);i=j}return o}
const IMG={};for(const k in ART){IMG[k]=new Image;IMG[k].src=ART[k]}
const W={c:document.getElementById('world'),z:1,cam:[0,0]};W.g=W.c.getContext('2d');
const GLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,214,110,.75)');r.addColorStop(.4,'rgba(255,180,60,.28)');r.addColorStop(1,'rgba(255,160,40,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c})();
function shadow(g,x,y,w){g.fillStyle='#1c201655';g.beginPath();g.ellipse(x,y,w,w*.32,0,0,7);g.fill()}
// 앞마당에서는 캐릭터를 작게 그려 땅을 넓게 쓴다
const mapS=()=>G.map=='field'?.72:1;
function drawTamer(g,p,mv,t){const i=HS.img;if(!i)return;const fw=i.width/6,H=raceOf().H*mapS(),w=H*fw/i.height,ph=t*(mv?7:0),st=Math.floor(ph)%4,f=p.up?(mv?[3,4,3,5][st]:3):(mv?[0,1,0,2][st]:0),b=mv?Math.abs(Math.sin(ph*Math.PI/2))*4:Math.sin(t*2.2)*.8;shadow(g,p.x,p.y-2,26*mapS());g.save();g.translate(p.x,p.y-b);if(p.dir<0)g.scale(-1,1);if(!mv)g.scale(1,1+.008*Math.sin(t*2.2));g.drawImage(i,f*fw,0,fw,i.height,-w/2,-H,w,H);g.restore()}
function drawWorld(G,t){const c=W.c,d=Math.min(devicePixelRatio||1,2),vw=innerWidth,vh=innerHeight;if(c.width!=Math.round(vw*d)||c.height!=Math.round(vh*d)){c.width=Math.round(vw*d);c.height=Math.round(vh*d)}
  const g=W.g,m=MAPS[G.map],p=G.p,z=W.z=Math.max((vw>700?.92:.8)*(mapS()<1?1.12:1),vw/U,vh/U),cx=clamp(p.x-vw/2/z,0,U-vw/z),cy=clamp(p.y-50-vh/2/z,0,U-vh/z);W.cam=[cx,cy];
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#2c4222';g.fillRect(0,0,c.width,c.height);g.setTransform(d*z,0,0,d*z,-cx*d*z,-cy*d*z);if(m.img.width)g.drawImage(m.img,0,0,U,U);
  const glow=()=>{g.globalCompositeOperation='lighter';m.glow.forEach(([x,y,r],i)=>{const k=r*(1.7+.35*Math.sin(t*1.7+i*2.1));g.globalAlpha=.55+.25*Math.sin(t*2.3+i);g.drawImage(GLOW,x-k,y-k,k*2,k*2)});g.globalAlpha=1;g.globalCompositeOperation='source-over'};glow();
  if(m.k=='field')for(const k in SPOT){const s=SPOT[k];if(!s.x)continue;g.setLineDash([16,13]);g.lineDashOffset=-t*8;g.lineWidth=4;g.strokeStyle=k=='snake'?'#ffd84acc':k=='turtle'?'#d9f0a0cc':'#fff4d055';g.beginPath();g.ellipse(s.x,s.y,s.r,s.r*.82,0,0,7);g.stroke();g.setLineDash([])}
  if(p.path.length&&!G.d.auto.on){const[e,f]=p.path[p.path.length-1];g.strokeStyle='#fff4d0';g.lineWidth=4;g.beginPath();g.ellipse(e,f,18+3*Math.sin(t*6),8,0,0,7);g.stroke()}
  const L=[{y:p.y,f:()=>drawTamer(g,p,p.mv,t)}],lead=G.lead();if(lead)L.push({y:p.ly-1,f(){const i=IMG[form(lead)];if(!i.width)return;const w=(lead.ev?150:lead.s=='rat'?62:84)*({pine2:.92}[form(lead)]||{golem:.7,coal:.38,dew:.62,pine:.66}[lead.s]||1)*mapS(),h=w*i.height/i.width,hop=p.mv?Math.abs(Math.sin(t*8))*4:0;shadow(g,p.lx,p.ly-2,w*.36);g.save();g.translate(p.lx,p.ly);if(p.ldir<0)g.scale(-1,1);if(drawPet(g,lead,p,w,t)){g.restore();return}g.translate(0,-hop);g.scale(1,1+.02*Math.sin(t*3));if(lead.rare)g.filter='hue-rotate(150deg)';g.drawImage(i,-w/2,-h,w,h);g.restore()}});
  for(const o of m.top)L.push({y:o.y,f(){if(!(Math.abs(p.x-1500)<170||Math.abs(p.lx-1500)<200))return;g.save();g.beginPath();o.p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.clip();g.drawImage(m.img,0,0,U,U);glow();g.restore()}});
  const NP=typeof npcList=='function'?npcList():[];for(const o of NP)L.push({y:o.y,f:()=>npcDraw(g,o,t)});
  L.sort((a,b)=>a.y-b.y);for(const e of L)e.f();
  g.textAlign='center';g.font=`800 ${15/z*(FONTS[FNT].s||1)}px ${FB()}`;const lab=(s,x,y,c)=>{const w=(g.measureText(s).width)+18/z;g.fillStyle='#143733e8';g.beginPath();g.roundRect(x-w/2,y-20/z,w,27/z,8/z);g.fill();g.fillStyle=c||'#f3e7c6';g.fillText(s,x,y-1/z)};
  for(const b of m.build)lab(b.n,(b.box[0]+b.box[2])/2,b.k=='altar'?b.box[1]-6:b.box[1]+(b.k=='book'||b.k=='home'?30:10));
  if(m.k=='field'){for(const k of['snake','turtle'])lab(`${SPEC[SPOT[k].s].n} Lv.1 (${cell(SPOT[k].x)}, ${cell(SPOT[k].y)})`,SPOT[k].x,SPOT[k].y-SPOT[k].r*.82-12,'#ffd84a');for(const k in SPOT)if(SPOT[k].x&&!SPOT[k].one)lab(`${SPOT[k].n} Lv.${lvT(k)}`,SPOT[k].x,SPOT[k].y+(k=='grass'?1:-1)*SPOT[k].r*.82-8);if(!NP.length)lab('가시덩굴에 막힌 길',965,300)}
  for(const o of NP)lab(o.n,o.x,o.y-o.h-10,o.red?'#ff9a7a':'#ffe9a8');
  lab(m.gl,...m.glp);
  // 싸움이 끝난 뒤 얻은 경험치와 골드가 머리 위로 떠올랐다 사라진다
  const gn=G.gain,ga=gn?(performance.now()-gn.t)/2300:1;if(ga<1){g.save();g.globalAlpha=ga<.1?ga*10:ga>.65?(1-ga)/.35:1;g.lineJoin='round';gn.s.forEach((s,i)=>{g.font=`700 ${(i?20:25)/z}px ${FB()}`;const y=p.y-150*mapS()-ga*36+i*26/z;g.lineWidth=6/z;g.strokeStyle='#1c2016';g.strokeText(s,p.x,y);g.fillStyle=i?'#fff4d0':'#ffe37a';g.fillText(s,p.x,y)});g.restore()}
}
const cell=v=>Math.floor(v/CELL);
function drawMini(G){const c=document.getElementById('mini'),m=MAPS[G.map],k=92;if(c.m!==m&&m.img.complete&&m.img.width){c.m=m;c.width=c.height=k*2;c.b=document.createElement('canvas');c.b.width=c.b.height=k*2;const g=c.b.getContext('2d');g.drawImage(m.img,0,0,k*2,k*2)}if(!c.b)return;const g=c.getContext('2d'),q=k*2/U;g.drawImage(c.b,0,0);if(m.k=='field')for(const k in SPOT)if(SPOT[k].x&&!SPOT[k].one){g.fillStyle='#fff4d0';g.beginPath();g.arc(SPOT[k].x*q,SPOT[k].y*q,4,0,7);g.fill()}if(m.k=='field')for(const s of['snake','turtle']){g.strokeStyle='#ffd84a';g.lineWidth=3;g.beginPath();g.arc(SPOT[s].x*q,SPOT[s].y*q,SPOT[s].r*q,0,7);g.stroke()}g.fillStyle='#d1432b';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(G.p.x*q,G.p.y*q,8,0,7);g.fill();g.stroke()}
