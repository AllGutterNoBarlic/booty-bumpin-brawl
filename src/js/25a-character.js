// 25a-character.js: drawing a character (drawGuy): body, booty, trunks, face, arms. Hats, faces and back items are in 25-draw-things.js
// The body turns with the way it is looking: v is the visible facing. While charging or dashing the character turns around, because the booty leads.
const trunkTile={};
function trunkFill(c,i,t){i=TRUNKS[i]?i:0;if(!trunkTile[i]){const s=48,k=document.createElement('canvas');k.width=k.height=s;const g=k.getContext('2d'),dot=(x,y,r,cl)=>{g.fillStyle=cl;for(const ox of [-s,0,s])for(const oy of [-s,0,s]){g.beginPath();g.arc(x+ox,y+oy,r,0,TAU);g.fill()}},bg=cl=>{g.fillStyle=cl;g.fillRect(0,0,s,s)};
  const heart=(x,y,q,cl)=>{g.fillStyle=cl;g.beginPath();g.moveTo(x,y+q*.9);g.bezierCurveTo(x-q*1.6,y-q*.2,x-q*.7,y-q*1.3,x,y-q*.45);g.bezierCurveTo(x+q*.7,y-q*1.3,x+q*1.6,y-q*.2,x,y+q*.9);g.fill()};
  switch(TRUNKS[i]){
  case 'plain':bg('#fdfdff');g.strokeStyle='rgba(120,130,170,.18)';g.lineWidth=1;for(let x=0;x<s;x+=6){g.beginPath();g.moveTo(x+.5,0);g.lineTo(x+.5,s);g.stroke()}break;
  case 'dots':bg('#ff4f8f');dot(6,6,4,'#fff');dot(18,18,4,'#fff');dot(30,6,4,'#fff');dot(42,18,4,'#fff');dot(6,30,4,'#fff');dot(18,42,4,'#fff');dot(30,30,4,'#fff');dot(42,42,4,'#fff');break;
  case 'stripes':bg('#fff');g.fillStyle='#2b6fd6';for(let y=0;y<s;y+=12)g.fillRect(0,y,s,6);break;
  case 'hearts':bg('#fff5f8');for(const [x,y] of [[8,8],[32,8],[20,20],[44,20],[8,32],[32,32],[20,44],[44,44]])heart(x,y,4.4,'#ff2f62');break;
  case 'denim':bg('#4474b8');g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=1;for(let q=-s;q<s*2;q+=4){g.beginPath();g.moveTo(q,0);g.lineTo(q-s,s);g.stroke()}break;
  case 'camo':bg('#7c8f4e');dot(8,10,9,'#4f6233');dot(17,15,7,'#4f6233');dot(36,30,10,'#4f6233');dot(28,37,6,'#4f6233');dot(34,8,7,'#b3a86c');dot(10,36,8,'#b3a86c');dot(24,24,5,'#33401f');dot(44,18,5,'#33401f');break;
  case 'leopard':bg('#f0b24d');g.lineCap='round';for(let i=0;i<23;i++){const x=(i*19)%s,y=(i*i*7+i*11)%s,a=i*2.4;g.strokeStyle='#6b3c14';g.lineWidth=2.4;for(const ox of [-s,0,s])for(const oy of [-s,0,s]){g.beginPath();g.arc(x+ox,y+oy,2.7,a,a+3.7);g.stroke()}}break;
  case 'tutu':bg('#ff9fd2');g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;for(let x=0;x<s;x+=8){g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+4,s/2,x,s);g.stroke()}break;
  case 'flames':bg('#2a1030');for(const x of [0,16,32]){g.fillStyle='#ff5a1f';g.beginPath();g.moveTo(x,s);g.quadraticCurveTo(x-2,s*.45,x+8,s*.08);g.quadraticCurveTo(x+9,s*.45,x+16,s);g.fill();g.fillStyle='#ffd23f';g.beginPath();g.moveTo(x+3,s);g.quadraticCurveTo(x+4,s*.65,x+8,s*.42);g.quadraticCurveTo(x+11,s*.7,x+13,s);g.fill()}break;
  case 'galaxy':{bg('#2a1a66');dot(12,14,12,'rgba(190,70,220,.45)');dot(36,34,14,'rgba(40,150,230,.4)');for(const [x,y,q] of [[5,5,1.2],[22,9,1.7],[40,6,1],[14,26,1],[33,20,1.4],[44,30,1.1],[8,41,1.6],[27,43,1],[38,45,1.3]])dot(x,y,q,'#fff');break}
  case 'gold':{const l=g.createLinearGradient(0,0,s,s);l.addColorStop(0,'#ffd23f');l.addColorStop(.25,'#fff3b5');l.addColorStop(.5,'#ffc21a');l.addColorStop(.75,'#fff3b5');l.addColorStop(1,'#ffd23f');g.fillStyle=l;g.fillRect(0,0,s,s);break}
  case 'disco':{const cl=['#e9eef7','#b9c4d8','#ffb8e0','#a8dcff','#d8c0ff','#fff'];for(let y=0,n=0;y<s;y+=8)for(let x=0;x<s;x+=8,n++){g.fillStyle=cl[(n*5+y)%6];g.fillRect(x+.5,y+.5,7,7)}break}
  case 'peach':bg('#ffb27a');dot(10,12,14,'rgba(255,120,110,.35)');dot(36,34,13,'rgba(255,225,150,.5)');for(let q=0;q<26;q++)dot((q*17)%s,(q*29)%s,.8,'rgba(255,255,255,.8)');break;
  case 'holes':bg('#f1ecdf');g.strokeStyle='rgba(120,110,90,.22)';g.lineWidth=1;for(let q=0;q<s;q+=6){g.beginPath();g.moveTo(0,q+.5);g.lineTo(s,q+.5);g.stroke()}g.fillStyle='#8fb7e8';g.save();g.translate(30,6);g.rotate(.2);g.fillRect(0,0,13,11);g.strokeStyle='#fff';g.lineWidth=1.4;g.setLineDash([2.5,2]);g.strokeRect(1.5,1.5,10,8);g.restore();g.fillStyle='#4a1248';for(const [x,y,w,h,a] of [[7,12,5,1.8,.5],[17,25,4,1.5,-.4],[38,31,6,2,.3],[9,39,4,1.6,-.7],[27,42,3.4,1.4,.9]]){g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()}break}
  trunkTile[i]=c.createPattern(k,'repeat')}return trunkTile[i]}
// two cheeks as one shape: outline both, fill both, then the crack. dx/dy = half the distance between them
function drawCheeks(c,x,y,dx,dy,cr,fill,back,wob,q){q=q||0;const rx=cr*(1+q*.75),ry=cr*.96*(1-q);y+=cr*q*.35;dx*=1+q*.3;const P=[[x-dx,y-dy-wob],[x+dx,y+dy+wob]];c.fillStyle='#2d1038';for(const q of P){c.beginPath();c.ellipse(q[0],q[1],rx+3,ry+3,0,0,TAU);c.fill()}
 c.fillStyle=fill;for(const q of P){c.beginPath();c.ellipse(q[0],q[1],rx,ry,0,0,TAU);c.fill()}
 c.save();c.beginPath();for(const q of P){c.moveTo(q[0]+rx,q[1]);c.ellipse(q[0],q[1],rx,ry,0,0,TAU)}c.clip();
 c.fillStyle='rgba(45,16,56,.16)';for(const q of P){c.beginPath();c.ellipse(q[0],q[1]+cr*.95,cr*.95,cr*.5,0,0,TAU);c.fill()}
 c.fillStyle='rgba(255,255,255,.5)';for(const q of P){c.beginPath();c.ellipse(q[0]-cr*.36,q[1]-cr*.42,cr*.26,cr*.15,-.6,0,TAU);c.fill()}
 if(back>.12){c.strokeStyle='#2d1038';c.lineWidth=3;c.lineCap='round';c.globalAlpha=Math.min(1,back*1.6);c.beginPath();c.moveTo(x+dy*.4,y-cr*.78);c.quadraticCurveTo(x+wob*.9,y,x-dy*.4,y+cr*.7);c.stroke();c.globalAlpha=1}c.restore()}
function drawGuy(c,p,a,t,opts){opts=opts||{};const r=p.r,col=COLORS[p.color]||'#fff',dark=shade(col,-.45),light=shade(col,.45),ck=clamp((p.cake||0)/100,0,1),ready=p.alive&&ck>=1;
 const sp=hyp(p.vx,p.vy),air=p.alive&&p.air>0?p.air:0,flail=!air&&(p.stun>0||p.teeter||!p.alive||p.wob>0),charging=p.charge>0,em=(p.alive&&p.emoteT>0&&!flail)?p.emote:-1,dance=em===2,taunt=em===1||em===4||em===6;
 const au=air?1-air/QUAKE_AIR:0,az=air?Math.sin(Math.PI*Math.min(1,au*1.04))*r*4.4:0;
 // which way the body is turned (screen space). fy>0 = toward the camera
 let v=p.face;if(charging||p.dash>0||air)v=p.face+Math.PI;if(dance)v=-Math.PI/2+Math.sin(t*3)*.35;else if(air)v=-Math.PI/2;if(opts.turn!=null)v=opts.turn;const fx=Math.cos(v),fy=Math.sin(v),away=fy<-.3;
 c.save();c.translate(p.x,p.y);
 let sc=1;if(!p.alive){sc=Math.max(0,p.fall);c.globalAlpha=clamp(p.fall*1.5,0,1);c.translate(0,(1-p.fall)*20)}
 if(p.alive&&!opts.noShadow){const s=air?1.1+.7*(1-az/(r*4.4)):1;c.fillStyle='rgba(45,10,40,'+(air?.42:.3)+')';c.beginPath();if(air){c.ellipse(-r*.75*s,r*.72,r*1.05*s,r*.6*s,0,0,TAU);c.ellipse(r*.75*s,r*.72,r*1.05*s,r*.6*s,0,0,TAU)}else c.ellipse(0,r*.72,r*(.98+.5*ck)*s,r*.36*s,0,0,TAU);c.fill()}
 c.scale(sc,sc);if(air){c.translate(0,-az);const q=au>.8?1.22:1+au*.14;c.scale(q,q)}
 if(p.stun>0&&p.alive){if(sp>430){c.translate(0,-r*.3);c.rotate(t*15*(p.vx<0?-1:1));c.translate(0,r*.3)}else c.rotate(Math.sin(t*14)*.25)}
 if(dance)c.translate(Math.sin(t*7)*5,-Math.abs(Math.cos(t*14))*3);else if(taunt){c.translate(0,-Math.abs(Math.sin(t*15))*5);c.rotate(Math.sin(t*7.5)*.1)}
 if(charging)c.translate(rnd(-1,1)*p.charge*3,rnd(-1,1)*p.charge*3);
 const st=air?0:clamp(sp/1100,0,.3),va=Math.atan2(p.vy,p.vx);c.rotate(va);c.scale(1+st,1-st*.6);c.rotate(-va);
 const sq=charging?1-p.charge*.18:1+a.sq*.15;c.scale(2-sq,sq);
 const wk=Math.sin(a.walk),bob=Math.abs(wk)*3*clamp(sp/200,0,1);c.translate(0,-bob);
 // feet
 c.fillStyle=dark;c.strokeStyle='#2d1038';c.lineWidth=3;[-1,1].forEach(s=>{c.beginPath();c.ellipse(s*r*.36+fx*r*.12,r*.66+(s*wk*4*clamp(sp/150,0,1))-(air?r*.25:0),r*.27,r*.18,0,0,TAU);c.fill();c.stroke()});
 // booty numbers: it sits behind the body, opposite the way the body faces
 const grow=1+1.2*Math.pow(ck,1.35)+(charging?.2*p.charge:0)+(air?1.7*Math.sin(Math.PI*Math.min(1,au*1.1+.05)):0)+(opts.big||0),cr=r*.53*grow,hw=walkHip(wk,sp,r),shk=dance?Math.sin(t*16)*r*.17:charging?Math.sin(t*34)*r*.05*p.charge:0;
 const bx=-fx*r*(.6+.18*ck)+hw+(a.jx||0),by=r*.2-fy*r*(fy<0?.3:.02)+(a.jy||0)-cr*.1,dx=r*(.12+(fy>0?.44:.36)*Math.abs(fy))*grow,dy=fx*r*.09*(fy<0?-1:1),wob=shk+(a.jw||0)*Math.abs(fy);const fill=trunkFill(c,p.bt|0,t);
 const booty=()=>{if(ready){const g=1+Math.sin(t*8)*.08,R=cr*2.3*g,gr=c.createRadialGradient(bx,by,cr*.5,bx,by,R);gr.addColorStop(0,'rgba(255,225,90,.75)');gr.addColorStop(1,'rgba(255,190,40,0)');c.fillStyle=gr;c.beginPath();c.arc(bx,by,R,0,TAU);c.fill()}
  drawCheeks(c,bx,by,dx,dy,cr,fill,away?Math.abs(fy):0,wob,a.jq||0);if(TRUNKS[p.bt|0]==='tutu'){c.fillStyle='rgba(255,190,228,.85)';c.strokeStyle='#2d1038';c.lineWidth=2;c.beginPath();const y0=by-cr*.62,w=cr*1.25+dx;for(let i=0;i<=12;i++){const u=i/12*2-1;c.lineTo(bx+u*w,y0+(i%2?cr*.42:cr*.12)-Math.abs(u)*cr*.12)}for(let i=12;i>=0;i--){const u=i/12*2-1;c.lineTo(bx+u*w*.6,y0-cr*.24)}c.closePath();c.fill();c.stroke()}
  if(ready)for(let i=0;i<3;i++){const q=t*2.2+i*2.1;drawStar(c,bx+Math.cos(q)*cr*1.9,by+Math.sin(q*1.3)*cr*1.2,3+Math.sin(t*7+i)*1.6,'#fff3b0')}};
 if(p.bk&&!away)drawBack(c,p.bk,r,t,p.vx||0,p.vy||0,col,dark,sp);
 if(!away)booty();
 // arms
 const armA=s=>flail?(-Math.PI/2+s*.6+Math.sin(t*22+s)*.7):air?(-Math.PI/2+s*.35):dance?(Math.PI/2-s*.5+Math.sin(t*14)*.18):taunt?(-.35+Math.sin(t*15+s*.4)*.6):(Math.PI/2-s*.9+(s*wk*.6));
 c.lineCap='round';
 [-1,1].forEach(s=>{const shx=s*r*.7,shy=-r*.38,aa=armA(s),len=r*.8;const hx=shx+Math.cos(aa)*len*s*(flail?.6:.7)+s*r*.15,hy=shy+Math.sin(aa)*len;
  c.strokeStyle='#2d1038';c.lineWidth=r*.27+4;c.beginPath();c.moveTo(shx,shy);c.quadraticCurveTo(shx+s*r*.4,(shy+hy)/2,hx,hy);c.stroke();
  c.strokeStyle=col;c.lineWidth=r*.27;c.beginPath();c.moveTo(shx,shy);c.quadraticCurveTo(shx+s*r*.4,(shy+hy)/2,hx,hy);c.stroke();
  if(s>0&&(p.gun==null||p.gun>0)){c.save();c.translate(hx,hy);c.rotate(flail?Math.sin(t*20)*.8:.2);drawCup(c);c.restore()}else{c.fillStyle=col;c.strokeStyle='#2d1038';c.beginPath();c.arc(hx,hy,r*.19,0,TAU);c.fill();c.lineWidth=2.5;c.stroke()}});
 // body: a pear in trunks
 const body=()=>{c.beginPath();c.moveTo(0,-r*1.3);c.bezierCurveTo(r*.66,-r*1.3,r*.8,-r*.72,r*.8,-r*.3);c.bezierCurveTo(r*.84,r*.2,r*.62,r*.56,0,r*.56);c.bezierCurveTo(-r*.62,r*.56,-r*.84,r*.2,-r*.8,-r*.3);c.bezierCurveTo(-r*.8,-r*.72,-r*.66,-r*1.3,0,-r*1.3);c.closePath()};
 c.fillStyle=col;body();c.fill();c.save();body();c.clip();
 if(!away){c.fillStyle=light;c.beginPath();c.ellipse(fx*r*.16,-r*.02,r*.46,r*.46,0,0,TAU);c.fill();c.strokeStyle='rgba(45,16,56,.35)';c.lineWidth=2;c.beginPath();c.arc(fx*r*.2,-r*.02,r*.05,0,TAU);c.stroke()}
 c.fillStyle=fill;c.beginPath();c.moveTo(-r,r*.14);c.quadraticCurveTo(0,r*.3,r,r*.14);c.lineTo(r,r);c.lineTo(-r,r);c.closePath();c.fill();c.strokeStyle='#2d1038';c.lineWidth=2.5;c.beginPath();c.moveTo(-r,r*.14);c.quadraticCurveTo(0,r*.3,r,r*.14);c.stroke();
 c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-r*.42,-r*.82,r*.14,r*.26,-.5,0,TAU);c.fill();c.restore();
 c.strokeStyle='#2d1038';c.lineWidth=3.5;c.lineJoin='round';body();c.stroke();
 // face. Turned away: it peeks back over one shoulder
 const sg=fx>=0?1:-1,ex=away?sg*r*.24:fx*r*.26,ey=away?-r*.84:-r*.72+fy*r*.08,er=r*(away?.23:.26),gap=away?.25:.31,lx=away?(charging||p.dash>0||air?Math.cos(p.face):sg*.4):fx,ly=away?(charging||p.dash>0||air?Math.sin(p.face):.5):fy;
 c.fillStyle='rgba(255,80,120,'+clamp(.18+p.buzz*.12,0,.75)+')';[-1,1].forEach(s=>{c.beginPath();c.ellipse(ex+s*r*gap*1.6,ey+r*.36,r*.15,r*.1,0,0,TAU);c.fill()});
 [-1,1].forEach(s=>{const x=ex+s*r*gap;c.fillStyle='#fff';c.strokeStyle='#2d1038';c.lineWidth=2.5;c.beginPath();c.arc(x,ey,er*(s>0?1.05:.95),0,TAU);c.fill();c.stroke();const px=x+clamp(a.px+lx*er*.4,-er*.5,er*.5),py=ey+clamp(a.py+ly*er*.4,-er*.5,er*.5);
  c.fillStyle='#111';c.beginPath();c.arc(px,py,er*.45,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(px-er*.15,py-er*.15,er*.13,0,TAU);c.fill()});
 if(p.buzz>=2||away&&!flail){c.fillStyle=col;c.strokeStyle='#2d1038';c.lineWidth=2.5;[-1,1].forEach(s=>{const x=ex+s*r*gap;c.beginPath();c.arc(x,ey,er*1.05,Math.PI*1.08,Math.PI*1.92);c.closePath();c.fill();c.stroke()})}
 const my=ey+r*.43;c.strokeStyle='#2d1038';c.lineWidth=3;c.fillStyle='#5a1020';
 if(flail){c.beginPath();c.ellipse(ex,my+2,r*.16,r*.2,0,0,TAU);c.fill();c.stroke()}
 else if(p.dash>0||charging||air){c.beginPath();c.moveTo(ex-r*.27,my-2);c.quadraticCurveTo(ex,my+r*.33,ex+r*.27,my-2);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(ex-r*.18,my-1,r*.36,r*.08)}
 else if(away){c.beginPath();c.moveTo(ex-sg*r*.12,my);c.quadraticCurveTo(ex+sg*r*.08,my+r*.12,ex+sg*r*.22,my-r*.08);c.stroke()}
 else{c.beginPath();c.arc(ex,my-r*.08,r*.21,.2,Math.PI-.2);c.stroke()}
 if(p.fc)drawFace(c,p.fc,ex,ey,er,r,my,t,col);
 // hat
 c.save();c.translate(ex*.4,-r*1.16);c.rotate(Math.sin(t*3+p.ph)*.06+(flail?Math.sin(t*15)*.2:0));drawHat(c,p.hat,r*.94,t);c.restore();
 if(p.bk&&away)drawBack(c,p.bk,r*.9,t,p.vx||0,p.vy||0,col,dark,sp);
 if(away)booty();
 c.restore();
 if(!p.alive||air)return;
 // charge ring
 if(charging){c.save();c.translate(p.x,p.y);const over=(p.fullT||0)>.9,gold=ready&&p.charge>=1;c.strokeStyle=p.charge>=1?(over?(Math.floor(t*20)%2?'#9be37a':'#ff5a5f'):gold?(Math.floor(t*12)%2?'#ffd23f':'#fff'):(Math.floor(t*12)%2?'#fff':'#ff5a5f')):ready?'#ffd23f':'#fff';c.lineWidth=ready?7:5;c.beginPath();c.arc(0,-r*.2,r+14,-Math.PI/2,-Math.PI/2+TAU*p.charge);c.stroke();
  c.fillStyle='rgba(255,255,255,'+(p.charge*.2)+')';c.beginPath();c.arc(0,-r*.2,r+14,0,TAU);c.fill();
  c.rotate(p.face);c.globalAlpha=.55+.45*p.charge;c.fillStyle=p.charge>=1?(ready?'#ffd23f':'#ff5a5f'):'#fff';c.strokeStyle='#2d1038';c.lineWidth=3;const ar=r+24+p.charge*10+cr*.3;c.beginPath();c.moveTo(ar+16,0);c.lineTo(ar,-9);c.lineTo(ar,9);c.closePath();c.fill();c.stroke();c.restore()}
 if(p.dash>0){c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.vy,p.vx));c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;for(let i=0;i<4;i++){const y=(i-1.5)*r*.45;c.beginPath();c.moveTo(-r-10-rnd(0,20),y);c.lineTo(-r-40-rnd(0,40),y);c.stroke()}c.restore()}
 if(p.stun>0){for(let i=0;i<3;i++){const aa=t*6+i/3*TAU;drawStar(c,p.x+Math.cos(aa)*r*.9,p.y-r*1.9+Math.sin(aa)*r*.3,7,'#ffd23f')}}
 if(p.teeter&&!opts.noTag){c.fillStyle='#fff';c.font='22px '+FONT;c.textAlign='center';c.fillText('!!',p.x+Math.sin(t*20)*3,p.y-r*2.5)}}
function walkHip(wk,sp,r){return wk*r*.1*clamp(sp/200,0,1)}
function drawCup(c){c.strokeStyle='#2d1038';c.lineWidth=2.5;c.fillStyle='#ff4d6d';c.beginPath();c.moveTo(-8,-9);c.lineTo(8,-9);c.lineTo(6,9);c.lineTo(-6,9);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(-7,-9,14,4);c.strokeRect(-8,-10,16,5);c.strokeStyle='#ffd23f';c.lineWidth=2.5;c.beginPath();c.moveTo(2,-9);c.lineTo(6,-18);c.stroke()}
// springs that make the cheeks lag behind the body (called from updateFX for every player)
function squish(id,v){if(id==null)return;const a=A_(id);a.jqv=(a.jqv||0)+v;a.jvw=(a.jvw||0)+v*22}
function jiggle(a,p,ax,ay,dt){a.jq=a.jq||0;a.jqv=a.jqv||0;{const st=Math.floor(a.walk/Math.PI);if(a.stp!=null&&st!==a.stp&&p.alive&&!(p.air>0)&&!(p.dash>0)){const s=clamp(hyp(p.vx,p.vy)/255,0,1);a.jqv+=4.6*s;a.jvy=(a.jvy||0)+60*s}a.stp=st}a.jx=a.jx||0;a.jy=a.jy||0;a.jw=a.jw||0;a.jvx=(a.jvx||0)-ax*.32;a.jvy=(a.jvy||0)-ay*.32;a.jvw=(a.jvw||0)+(ax+ay)*.22;const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){a.jqv+=(-a.jq*430-a.jqv*8)*h;a.jq+=a.jqv*h;a.jvx+=(-a.jx*210-a.jvx*7)*h;a.jvy+=(-a.jy*210-a.jvy*7)*h;a.jvw+=(-a.jw*330-a.jvw*6)*h;a.jx+=a.jvx*h;a.jy+=a.jvy*h;a.jw+=a.jvw*h}
 const m=p.r*(.32+.35*(p.cake||0)/100);a.jx=clamp(a.jx,-m,m);a.jy=clamp(a.jy,-m,m);a.jw=clamp(a.jw,-m*.7,m*.7);a.jq=clamp(a.jq,-.28,.38)}
