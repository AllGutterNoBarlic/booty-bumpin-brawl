// 13e-moves.js: the silly moves, host side: flinging undies, the Diaper Bomb, implants, bean burritos, and the drop-in after a fall
// ---- UNDIES. F pulls out a random pair, F again flings it. Every pair knocks people back, and each has one trick.
// sp = speed, hr = extra hit size, kb = knockback, wt = how often you get it. The kind travels as `u` on S.corks / S.loose and `uk` on players.
const UND=[{n:'GRANNY PANTIES',sp:.9,hr:16,kb:1,wt:3,say:['RIGHT ON THE FACE','LIGHTS OUT','IT SMELLS LIKE BINGO']},   // cover your face: slow for a moment
 {n:'G-STRING',sp:1.5,hr:4,kb:.8,wt:2,say:['TWANG!','FLOSSED!','SNAP!']},                                            // very fast, very small
 {n:'THONGERANG',sp:1.05,hr:9,kb:.85,wt:2,say:['THONGED!','AND BACK AGAIN','WHIPPED!']},                             // comes back to you
 {n:'SKID MARKS',sp:1,hr:9,kb:.9,wt:2,say:['UNWASHED!','IS THAT CHOCOLATE','EVIDENCE!']},                            // leaves a stink
 {n:'LUCKY BOXERS',sp:.95,hr:13,kb:1,wt:2,say:['BOXED!','LUCKY SHOT','LOVE HURTS']},                                 // wobbles all over the place
 {n:"GREAT GRANDMA'S BLOOMERS",sp:.7,hr:28,kb:1.2,wt:1,say:['ENGULFED!','PARACHUTED!','VINTAGE!']},                  // slow and enormous
 {n:'LONG JOHNS',sp:.95,hr:18,kb:.8,wt:1,say:['LONG JOHNED!','STRIKE!','NEXT!']},                                    // goes through people
 {n:'CRUSTY SOCK',sp:1.15,hr:8,kb:.85,wt:2,say:['IT CRUNCHED','SOCKED!','WHY IS IT STIFF']}];                        // bounces off walls
const UND_T=6; // seconds until you find another pair
const DIAPER=8; // extra kind, only for drawing: the diaper that ends up on somebody's head
function rollU(p){let r=Math.random()*UND.reduce((a,u)=>a+u.wt,0),k=0;for(let i=0;i<UND.length;i++){r-=UND[i].wt;if(r<=0){k=i;break}}if(k===p.uk)k=(k+1+ri(0,UND.length-2))%UND.length;p.uk=k}
function takeU(p,u){if(!(p.gun>0))p.uk=u|0;p.gun=(p.gun||0)+1}
const undLife=c=>c.u===2?1.8:c.u===7?1.6:1.15;
function segCross(ax,ay,bx,by,w){const s=(x,y,x1,y1,x2,y2)=>(x2-x1)*(y-y1)-(y2-y1)*(x-x1);return s(ax,ay,w.ax,w.ay,w.bx,w.by)*s(bx,by,w.ax,w.ay,w.bx,w.by)<0&&s(w.ax,w.ay,ax,ay,bx,by)*s(w.bx,w.by,ax,ay,bx,by)<0}
function undieStep(dt){const WL=S.corks.length?worldWalls():[];
 for(const c of S.corks){if(c.dead)continue;const U=UND[c.u|0]||UND[0];c.t+=dt;const fr=Math.exp(-(c.u===5?.8:1.1)*dt);c.vx*=fr;c.vy*=fr;
  if(c.u===2&&c.t>.48){const o=P(c.o);if(o&&o.alive){const dx=o.x-c.x,dy=o.y-c.y,d=hyp(dx,dy)||1,k=Math.min(1,dt*7);c.vx+=(dx/d*860-c.vx)*k;c.vy+=(dy/d*860-c.vy)*k;if(d<o.r+18){c.dead=1;if((o.gun||0)<2)takeU(o,2);ev('catch',{id:o.id,x:c.x|0,y:c.y|0,b:1});continue}}}
  let wx=0,wy=0;if(c.u===4){const sp=hyp(c.vx,c.vy)||1,w=Math.cos(c.t*12)*340;wx=-c.vy/sp*w;wy=c.vx/sp*w}
  const px=c.px==null?c.x:c.px,py=c.py==null?c.y:c.py;c.x+=(c.vx+wx)*dt;c.y+=(c.vy+wy)*dt;
  for(const w of WL){const [d,qx,qy]=segDist(c.x,c.y,w);if(d>=14&&!segCross(px,py,c.x,c.y,w))continue;const [d0,ox,oy]=segDist(px,py,w),l=d0||1,nx=(px-ox)/l,ny=(py-oy)/l,vn=c.vx*nx+c.vy*ny;if(vn>=0&&d0>=14)continue;c.x=qx+nx*20;c.y=qy+ny*20;
   if(c.u===2){c.t=Math.max(c.t,.5);const v=hyp(c.vx,c.vy)*.4;c.vx=nx*v;c.vy=ny*v}
   else if(c.u===7&&(c.bn|0)<5){c.bn=(c.bn|0)+1;if(vn<0){c.vx-=2*vn*nx;c.vy-=2*vn*ny}ev('wall',{x:qx|0,y:qy|0,s:.5})}else{dropCork(c);c.dead=1}break}
  c.px=c.x;c.py=c.y;if(c.dead)continue;
  for(const q of S.players){if(c.dead)break;if(!q.alive||q.air>0||q.inv>0||q.hand>0||(q.id===c.o&&(c.t<.25||c.u===2))||(c.hit&&c.hit.includes(q.id)))continue;if(hyp(q.x-c.x,q.y-c.y)>=q.r+U.hr)continue;
   if(q.dash>0){const sp=hyp(q.vx,q.vy)||1,f=1250+(q.dc||0)*350;c.vx=q.vx/sp*f;c.vy=q.vy/sp*f;c.o=q.id;c.t=0;c.hit=null;c.x=q.x+q.vx/sp*(q.r+14);c.y=q.y+q.vy/sp*(q.r+14);ev('deflect',{x:c.x|0,y:c.y|0,bat:1});S.hs=.06;continue}
   if(q.parry>0){q.blocked=1;q.parries=(q.parries||0)+1;if(.22-q.parry<.1&&q.gun<2){takeU(q,c.u);c.dead=1;ev('catch',{id:q.id,x:c.x|0,y:c.y|0})}else{addCake(q,15);const o=P(c.o);let ax=-c.vx,ay=-c.vy;if(o&&o.alive){ax=o.x-c.x;ay=o.y-c.y}const l=hyp(ax,ay)||1,sp2=Math.max(750,hyp(c.vx,c.vy))*1.1;c.vx=ax/l*sp2;c.vy=ay/l*sp2;c.o=q.id;c.t=0;c.hit=null;ev('deflect',{x:c.x|0,y:c.y|0})}continue}
   const sp=hyp(c.vx,c.vy)||1,nx=c.vx/sp,ny=c.vy/sp,k=1330*U.kb*absorb(q)*slosh(q);
   q.vx=nx*k+q.vx*.2;q.vy=ny*k+q.vy*.2;q.stun=.6;q.rhit=1;q.taken=(q.taken||0)+1;S.hs=Math.max(S.hs||0,.1);{const th=P(c.o);if(th){th.glassed=(th.glassed||0)+1;addCake(th,14)}}addCake(q,8);dropGold(q);q.dm=0;q.dash=0;q.charging=0;q.charge=0;q.aiming=0;q.hitBy=c.o;q.hitT=S.t;q.hitST=S.t;q.hitC=1;q.hitB=0;q.uf=c.u===0?2.4:1.7;q.ufk=c.u|0;
   ev('bonk',{x:c.x|0,y:c.y|0,s:1.1,id:q.id,cork:1,u:c.u|0});if(c.u===3)stinkAt(c.x,c.y,3,0,c.o);if(c.u===6){(c.hit=c.hit||[]).push(q.id)}else c.dead=1}
  if(!c.dead)for(const b of S.bumpers)if(hyp(b.x-c.x,b.y-c.y)<b.r+8){const nx=c.x-b.x,ny=c.y-b.y,l=hyp(nx,ny)||1,d=(c.vx*nx+c.vy*ny)/l;c.vx-=2*d*nx/l;c.vy-=2*d*ny/l;ev('boing',{x:b.x|0,y:b.y|0,i:S.bumpers.indexOf(b)})}
  if(!c.dead&&c.t>=undLife(c)){c.dead=1;dropCork(c);if(c.u===3&&onArena(c.x,c.y))stinkAt(c.x,c.y,2,0,c.o)}}
 S.corks=S.corks.filter(c=>!c.dead)}
function stinkAt(x,y,n,t0,by){for(let i=0;i<n;i++){const a=i/n*TAU+x,r=n>4?(i?88:0):26;S.gas.push([x+Math.cos(a)*r|0,y+Math.sin(a)*r*.8|0,t0,n>4?56:34,by])}while(S.gas.length>60)S.gas.shift()}
// ---- DIAPER BOMB. With a full booty, F pulls out a diaper instead. It is lobbed over walls and heads, lands about 330 away and bursts.
const DIA_T=.85,DIA_R=190,DIA_D=330;
function flingDiaper(p,dx,dy){const v=DIA_D/DIA_T;S.dias.push({x:p.x+dx*p.r,y:p.y+dy*p.r,vx:dx*v,vy:dy*v,t:0,o:p.id});p.cake=0;p.dia=0;p.inv=0;p.vx-=dx*190;p.vy-=dy*190;p.quakes=(p.quakes||0)+1;ev('dia',{id:p.id,x:p.x|0,y:p.y|0})}
function diaStep(dt){for(const d of S.dias){d.t+=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.t>=DIA_T){d.dead=1;diaSplat(d)}}if(S.dias.some(d=>d.dead))S.dias=S.dias.filter(d=>!d.dead)}
function diaSplat(D){const own=P(D.o),on=onArena(D.x,D.y);let n=0;for(const q of alive()){if(q.id===D.o||q.air>0||q.hand>0||q.pz||q.inv>0)continue;const dx=q.x-D.x,dy=q.y-D.y,d=hyp(dx,dy)||1;if(d>DIA_R)continue;
  if(q.parry>0){q.blocked=1;q.parries=(q.parries||0)+1;q.pcd=0;addCake(q,25);ev('deflect',{x:q.x|0,y:q.y|0,bump:1,id:q.id});continue}
  const f=((1-d/DIA_R)*560+330)*absorb(q)*slosh(q)*(S.boss===q.id?.62:1);q.vx=dx/d*f;q.vy=dy/d*f;q.stun=.6;q.dash=0;q.charging=0;q.charge=0;q.full=0;q.aiming=0;q.dm=0;q.hitBy=D.o;q.hitT=q.hitST=S.t;q.hitC=0;q.hitB=1;q.rhit=1;q.taken=(q.taken||0)+1;if(own)own.hits=(own.hits||0)+1;if(d<90){q.uf=2.8;q.ufk=DIAPER}addCake(q,8);dropGold(q);n++}
 if(S.ball&&!(S.ball.hold>0)){const b=S.ball,dx=b.x-D.x,dy=b.y-D.y,d=hyp(dx,dy)||1;if(d<DIA_R){b.vx+=dx/d*950;b.vy+=dy/d*950;b.last=D.o}}
 for(const r of S.rails)if(r.hp>0&&segDist(D.x,D.y,r)[0]<90)dmgRail(r,2);
 if(on)stinkAt(D.x,D.y,7,-1.2,D.o);S.hs=Math.max(S.hs||0,.09);ev('splat',{x:D.x|0,y:D.y|0,n,id:D.o,on:on?1:0})}
// ---- IMPLANTS (crate). Two enormous balloons in a bikini top. Walk into people to knock them flying, and hits on you land softer.
const IMP_T=11,BEAN_T=6;
function chestStep(dt){for(const p of S.players){if(p.uf>0)p.uf=Math.max(0,p.uf-dt);if(p.alive&&!(p.gun>0)&&!p.pz){p.unT=(p.unT==null?UND_T:p.unT)-dt;if(p.unT<=0){p.unT=null;rollU(p);p.gun=1}}else p.unT=null;if(p.uf>1.2&&p.ufk===0&&p.alive)p.wob=Math.max(p.wob||0,.1);if(!p.alive)continue;
  if(p.beans>0){p.beans=Math.max(0,p.beans-dt);p.bnT=(p.bnT||0)-dt;if(p.bnT<=0&&hyp(p.vx,p.vy)>90){p.bnT=.15;const v=hyp(p.vx,p.vy)||1;S.gas.push([p.x-p.vx/v*p.r|0,p.y-p.vy/v*p.r|0,.5,26,p.id]);if(S.gas.length>60)S.gas.shift()}}
  if(!(p.imp>0))continue;p.imp-=dt;if(p.imp<=0){p.imp=0;ev('imppop',{id:p.id,x:p.x|0,y:p.y|0});continue}
  if(p.air>0||p.hand>0||p.stun>0||p.pz)continue;const fx=Math.cos(p.face),fy=Math.sin(p.face);
  for(const q of S.players){if(q===p||!q.alive||q.air>0||q.hand>0||q.pz||q.inv>0||S.t<(p.imT||0)||(isTeam(S.settings.mode)&&q.team===p.team&&S.phase!=='lobby'))continue;const dx=q.x-p.x,dy=q.y-p.y,d=hyp(dx,dy)||1;if(d>p.r+q.r+13||(dx*fx+dy*fy)/d<.3)continue;p.imT=S.t+.3;const nx=dx/d,ny=dy/d;
   if(q.parry>0){q.blocked=1;q.parries=(q.parries||0)+1;q.pcd=0;p.vx=-nx*620;p.vy=-ny*620;p.stun=.35;p.dash=0;p.hitBy=q.id;p.hitT=S.t;ev('deflect',{x:q.x|0,y:q.y|0,bump:1,id:q.id});break}
   if(p.dash>0)continue;const f=760*slosh(q);q.vx=nx*f;q.vy=ny*f;q.stun=.38;q.dash=0;q.charging=0;q.charge=0;q.full=0;q.dm=0;q.hitBy=p.id;q.hitT=q.hitST=S.t;q.hitC=0;q.hitB=0;q.rhit=1;p.vx-=nx*150;p.vy-=ny*150;p.hits=(p.hits||0)+1;addCake(p,7);addCake(q,6);dropGold(q);ev('chest',{x:(p.x+q.x)/2|0,y:(p.y+q.y)/2|0,id:q.id,by:p.id})}}}
// ---- DROP-IN. After a fall you come back on a flying toilet, steer it where you like, and drop. You can't be hurt for a moment after that.
const DROP_T=3.4,DROP_INV=2.2;
function dropReset(p){p.drop=0;p.wx=null;p.uf=0;p.imp=0;p.beans=0;p.dia=0;p.dhold=0;p.dtg=null}
function startDrop(p){placeRandom(p);p.fall=0;if(S.hub){landDrop(p);return}p.drop=DROP_T;p.dpd=1;p.dtg=null;p.vx=p.vy=0;p.stun=0;p.dash=0;p.emoteT=0;ev('hover',{id:p.id})}
function dropOK(x,y){const l=toLocal(x,y,S);return clearAt(x,y,22,S)&&!nearInner(x,y,36)&&!inDent(l[0],l[1],S)&&!doomed(x,y)&&!S.bumpers.some(b=>hyp(x-b.x,y-b.y)<b.r+30)}
function nearSafe(x,y){const m=MAPS[S.map]||MAPS.round;let b=null,bd=1e9;for(let i=0;i<320;i++){const w=toWorld(rnd(-m.ext,m.ext),rnd(-m.ext,m.ext),S),d=hyp(w[0]-x,w[1]-y);if(d<bd&&dropOK(w[0],w[1])){bd=d;b=w}}return b}
function dropStep(p,dt,act){p.drop-=dt;const i=p.inp||{};let ix=i.x||0,iy=i.y||0,want=!!((i.d||i.p)&&!p.dpd);p.dpd=i.d||i.p;
 if(p.bot){if(!p.dtg){const q=safePoints(1,60,alive().map(q=>[q.x,q.y]),160,hazards(26),0,1)[0];p.dtg=[q[0],q[1],rnd(.6,1.7)]}const dx=p.dtg[0]-p.x,dy=p.dtg[1]-p.y,d=hyp(dx,dy);p.dtg[2]-=dt;ix=dx/70;iy=dy/70;want=p.dtg[2]<=0&&d<26}
 const l=hyp(ix,iy);if(l>1){ix/=l;iy/=l}const k=Math.min(1,dt*9);p.vx+=(ix*470-p.vx)*k;p.vy+=(iy*470-p.vy)*k;p.x+=p.vx*dt;p.y+=p.vy*dt;
 const bb=mapBB(S.map),sc=S.arenaR/BASE_R,e=Math.max(bb[1],-bb[0],S.rot?Math.max(bb[3],-bb[2]):0)*sc,f=Math.max(bb[3],-bb[2],S.rot?e/sc:0)*sc;p.x=clamp(p.x,CX-e-10,CX+e+10);p.y=clamp(p.y,CY-f-10,CY+f+10);
 if(!want&&p.drop>0&&act)return;
 if(dropOK(p.x,p.y)){landDrop(p);return}
 if(p.drop>0&&act&&!p.bot){if(S.t-(p.nopT||-9)>.5){p.nopT=S.t;ev('nope',{id:p.id})}return}
 const q=nearSafe(p.x,p.y);if(q){p.x=q[0];p.y=q[1]}else placeRandom(p);landDrop(p)}
function landDrop(p){dropReset(p);p.alive=true;p.fall=0;p.vx=p.vy=0;p.sx=p.x;p.sy=p.y;p.stun=0;p.dash=0;p.charge=0;p.charging=0;p.full=0;p.parry=0;p.wob=0;p.inv=S.phase==='lobby'?1:DROP_INV;p.hitBy=null;p.gun=1+((p.pk&&p.pk.ammo)|0);rollU(p);p.aiming=0;p.slosh=0;p.r=baseR(p);p.dhold=1;p.ppd=1;p.pf=1;if(S.hub)return;
 for(const q of alive()){if(q===p||q.air>0||q.inv>0||q.pz)continue;const dx=q.x-p.x,dy=q.y-p.y,d=hyp(dx,dy)||1;if(d<105){q.vx+=dx/d*300;q.vy+=dy/d*300}}ev('dropin',{id:p.id,x:p.x|0,y:p.y|0})}
