// 13c-absurd.js: the really silly chaos rules, host side: the Big Sit (a giant booty sits on the table), Balloon Booties, the Loose Goose
const ABSURD=['sit','balloon','goose','gas','magnet','jelly','moon','cakeday','laundry','silicone']; // these get picked more often, see chooseMuts
const SIT_R=150,SIT_WARN=1.7,SIT_STAY=.9;
function resetAbsurd(){S.goose=null;S.gooseT=.6;S.sit=null;S.sitT=2}
function absurdStep(dt){const M=S.mut;
 // the Big Sit: a shadow follows someone, locks in place, then the booty lands on it
 if(M.includes('sit')){const q=S.sit;if(q){q.t+=dt;if(!q.hit){const v=P(q.id);if(v&&v.alive&&q.t<SIT_WARN-.6){q.x+=(v.x-q.x)*Math.min(1,dt*1.7);q.y+=(v.y-q.y)*Math.min(1,dt*1.7)}if(q.t>=SIT_WARN){q.hit=1;sitSlam(q)}}
   else if(q.t<SIT_WARN+SIT_STAY)for(const p of alive()){if(p.air>0||p.hand>0)continue;const dx=p.x-q.x,dy=p.y-q.y,d=hyp(dx,dy)||1,m=SIT_R*.8;if(d<m){p.x=q.x+dx/d*m;p.y=q.y+dy/d*m}}
   if(q.t>SIT_WARN+SIT_STAY+.6){S.sit=null;S.sitT=rnd(1.6,2.8)}}
  else if((S.sitT-=dt)<=0){const a=alive().filter(p=>!(p.air>0));if(a.length){const v=pick(a);S.sit={x:v.x,y:v.y,t:0,hit:0,id:v.id,f:ri(0,TRUNKS.length-1)};ev('sitwarn',{x:v.x|0,y:v.y|0})}}}
 else S.sit=null;
 // Balloon Booties: everybody inflates. Bumping lets air out. Full = you burst and fly around the room
 if(M.includes('balloon'))for(const p of S.players){if(!p.alive||p.hand>0||p.air>0){p.blow=0;continue}
  if(p.blow>0){p.blow-=dt;p.blA+=dt*11*p.blS;p.vx=Math.cos(p.blA)*520+Math.cos(p.blD)*170;p.vy=Math.sin(p.blA)*520+Math.sin(p.blD)*170;p.face=Math.atan2(p.vy,p.vx);p.dash=.08;p.dc=.55;p.dpow=.9;p.stun=0;p.charging=0;p.charge=0;p.cake=Math.max(0,p.cake-dt*105);if(p.blow<=0){p.blow=0;p.dash=0;p.cake=0;p.wob=.5}}
  else{p.cake=Math.min(100,(p.cake||0)+11*dt);if(p.cake>=100){p.blow=.95;p.blS=Math.random()<.5?1:-1;p.blA=Math.random()*TAU;p.blD=Math.atan2(CY-p.y,CX-p.x)+rnd(-.9,.9);ev('burst',{id:p.id,x:p.x|0,y:p.y|0})}}}
 // Loose Goose: chases the biggest booty and bites it. Bump it or clench and it goes flying
 if(M.includes('goose'))gooseStep(dt);else S.goose=null}
function sitSlam(q){let n=0;for(const p of alive()){if(p.air>0||p.hand>0||p.inv>0)continue;const dx=p.x-q.x,dy=p.y-q.y,d=hyp(dx,dy)||1;if(d>SIT_R+p.r)continue;if(p.parry>0){p.blocked=1;p.pcd=0;p.parries=(p.parries||0)+1;addCake(p,25);ev('deflect',{x:p.x|0,y:p.y|0,bump:1,id:p.id});continue}
  const f=(520+(1-d/(SIT_R+p.r))*420)*slosh(p);p.vx=dx/d*f;p.vy=dy/d*f;p.stun=.65;p.dash=0;p.charging=0;p.charge=0;p.full=0;p.dm=0;addCake(p,12);dropGold(p);n++}
 if(S.ball&&!(S.ball.hold>0)){const b=S.ball,dx=b.x-q.x,dy=b.y-q.y,d=hyp(dx,dy)||1;if(d<SIT_R+b.r){b.vx=dx/d*950;b.vy=dy/d*950}}
 for(const r of S.rails)if(r.hp>0&&segDist(q.x,q.y,r)[0]<SIT_R)dmgRail(r,2);S.hs=Math.max(S.hs||0,.1);ev('sit',{x:q.x|0,y:q.y|0,n})}
function gooseStep(dt){let g=S.goose;if(!g){if((S.gooseT-=dt)<=0){const a=alive(),q=safePoints(1,45,a.map(p=>[p.x,p.y]),160,hazards(26))[0];g=S.goose={x:q[0],y:q[1],vx:0,vy:0,st:.9,fly:0,tg:null,rt:0};ev('goosein',{x:g.x|0,y:g.y|0})}return}
 g.st=Math.max(0,g.st-dt);g.rt-=dt;
 if(g.fly>0){g.fly-=dt;const f=Math.exp(-1.3*dt);g.vx*=f;g.vy*=f;g.x+=g.vx*dt;g.y+=g.vy*dt;if(!onArena(g.x,g.y)){ev('goosegone',{x:g.x|0,y:g.y|0});S.goose=null;S.gooseT=rnd(2.5,4)}return}
 const A=alive().filter(p=>!(p.air>0)&&!(p.hand>0));if(g.rt<=0||!A.some(p=>p.id===g.tg)){g.rt=.6;const b=A.slice().sort((p,q)=>(q.cake||0)-(p.cake||0))[0];g.tg=b?b.id:null}
 const v=P(g.tg);let ix=0,iy=0;if(v){const dx=v.x-g.x,dy=v.y-g.y,d=hyp(dx,dy)||1,s=(g.st>0?-70:205+Math.min(55,S.mutT*2.2));let a=Math.atan2(dy,dx);const sg=g.sd||1;for(const o of [0,.5,-.5,1,-1,1.5,-1.5,2,-2])if(onArena(g.x+Math.cos(a+o*sg)*38,g.y+Math.sin(a+o*sg)*38)){if(o)g.sd=o>0?sg:-sg;a+=o*sg;break}ix=Math.cos(a)*s;iy=Math.sin(a)*s}const k=Math.min(1,dt*5);g.vx+=(ix-g.vx)*k;g.vy+=(iy-g.vy)*k;
 const nx=g.x+g.vx*dt,ny=g.y+g.vy*dt;if(onArena(nx,ny)){g.x=nx;g.y=ny}else if(onArena(nx,g.y)){g.x=nx;g.vy*=-.3}else if(onArena(g.x,ny)){g.y=ny;g.vx*=-.3}else if(onArena(g.x,g.y)){g.vx*=-.5;g.vy*=-.5}else{g.fly=.5}
 for(const p of A){const dx=p.x-g.x,dy=p.y-g.y,d=hyp(dx,dy)||1;if(d>p.r+20)continue;
  if(p.dash>0||p.parry>0){if(p.parry>0){p.blocked=1;p.pcd=0}g.vx=-dx/d*820;g.vy=-dy/d*820;g.fly=.75;g.st=1.4;addCake(p,15);ev('honk',{x:g.x|0,y:g.y|0,id:p.id});break}
  if(g.st<=0&&!(p.inv>0)){const f=610*slosh(p);p.vx=dx/d*f;p.vy=dy/d*f;p.stun=.42;p.charging=0;p.charge=0;p.full=0;p.cake=Math.max(0,(p.cake||0)-30);dropGold(p);g.st=1.3;ev('bite',{id:p.id,x:p.x|0,y:p.y|0});break}}}
