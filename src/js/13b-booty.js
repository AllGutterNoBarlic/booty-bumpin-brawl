// 13b-booty.js: the booty systems, host side: cake and the Booty Quake, butt-shaped holes, cake slices, gas, and the Booty Ball / Cake Heist / Big Booty Boss modes
// CAKE (0..100, field `cake`): every hit you give or take adds some, and your booty grows with it. At 100, a FULL-charge bump becomes a Booty Quake:
// leap in the direction you hold (or straight up), land butt first, shove everyone nearby, and leave a hole in the table. A clench (parry) blocks it.
const QUAKE_AIR=.62,QUAKE_R=250,DENT_T=1.1,DENT_MAX=3,DENT_LIFE=6;
const CONT={happy:{t:150},koth:{t:210,to:20},ball:{t:180,to:5},heist:{t:210,to:25},boss:{t:180,to:20}}; // modes with respawns: time limit, and the score that wins early
const isTeam=m=>m==='teams'||m==='ball';
const PITCH={hw:450,hh:215,gm:95}; // Booty Ball pitch in map units: half width, half height, half goal mouth
function baseR(p){return S.boss&&S.boss===p.id?46:S.mut.includes('big')?40:26}
function addCake(p,n){if(!p||p.pz||S.hub||(p.cake||0)>=100)return;p.cake=Math.min(100,(p.cake||0)+n);if(p.cake>=100&&!S.mut.includes('balloon'))ev('cakefull',{id:p.id})}
function resetExtras(){resetAbsurd();gimReset();S.dents=[];S.gone=null;S.sliceT=8;S.gas=[];S.dias=[];S.after=[];S.ball=null;S.gc=null;S.boss=null;S.goals=[0,0]}
function mapBumps(){const m=MAPS[S.map];return (m&&m.bumps||[]).map(q=>{const w=toWorld(q[0],q[1],S);return {lx:q[0],ly:q[1],x:w[0],y:w[1],r:q[2]||32}})}
// ---- quake
function startQuake(p){const l=hyp(p.inp.x,p.inp.y);let a=p.face,go=l>.2?1:0;if(p.inp.m&&typeof p.inp.a==='number'){a=p.inp.a;go=1}else if(go)a=Math.atan2(p.inp.y,p.inp.x);if(go&&S.mut.includes('reverse'))a+=Math.PI;
 p.vx=Math.cos(a)*420*go;p.vy=Math.sin(a)*420*go;p.face=a;p.air=QUAKE_AIR;p.cake=0;p.inv=0;p.dash=0;p.stun=0;ev('leap',{id:p.id,x:p.x|0,y:p.y|0})}
function quakeLand(p){p.vx*=.1;p.vy*=.1;p.lag=.4;p.air=0;if(!onArena(p.x,p.y))return;p.quakes=(p.quakes||0)+1;quakeWave(p,1);if(p.pk&&p.pk.after)S.after.push({t:.45,id:p.id,n:p.pk.after});
 if(S.phase==='play'&&!S.ball){const l=toLocal(p.x,p.y,S);S.dents.push([Math.round(l[0]),Math.round(l[1]),0,r2(-S.rot),p.id]);if(S.dents.length>DENT_MAX)S.dents.shift()}}
function quakeWave(p,k){let n=0;for(const q of S.players){if(q===p||!q.alive||q.air>0||q.hand>0||q.pz||q.inv>0)continue;const dx=q.x-p.x,dy=q.y-p.y,d=hyp(dx,dy)||1;if(d>QUAKE_R)continue;
  if(q.parry>0){q.blocked=1;q.parries=(q.parries||0)+1;q.pcd=0;addCake(q,25);ev('deflect',{x:q.x|0,y:q.y|0,bump:1,id:q.id});continue}
  const f=((1-d/QUAKE_R)*700+330)*k*absorb(q)*slosh(q)*(S.boss===q.id?.62:1);q.vx=dx/d*f;q.vy=dy/d*f;q.stun=.6;q.dash=0;q.charging=0;q.charge=0;q.full=0;q.aiming=0;q.dm=0;q.hitBy=p.id;q.hitT=q.hitST=S.t;q.hitC=0;q.hitB=1;q.rhit=1;q.taken=(q.taken||0)+1;p.hits=(p.hits||0)+1;addCake(q,10);dropGold(q);n++}
 if(S.ball&&!(S.ball.hold>0)){const b=S.ball,dx=b.x-p.x,dy=b.y-p.y,d=hyp(dx,dy)||1;if(d<QUAKE_R){b.vx+=dx/d*(1-d/QUAKE_R)*1100*k;b.vy+=dy/d*(1-d/QUAKE_R)*1100*k;b.last=p.id}}
 for(const r of S.rails)if(r.hp>0&&segDist(p.x,p.y,r)[0]<QUAKE_R*.7)dmgRail(r,2);
 S.hs=Math.max(S.hs||0,.11);ev('quake',{id:p.id,x:p.x|0,y:p.y|0,n,w:k<1?1:0});if(n>=3){ev('meme',{t:'🍑 TRIPLE CHEEKED',x:p.x|0,y:p.y|0,v:1});crowdEv('cheer',3)}}
// a point inside an open butt-shaped hole? Map units. st is S on the host and V on a joined player
function inDent(lx,ly,st){for(const d of st.dents||[]){if(d[2]<DENT_T)continue;const c=Math.cos(d[3])*24,s=Math.sin(d[3])*24;if(hyp(lx-d[0]-c,ly-d[1]-s)<33||hyp(lx-d[0]+c,ly-d[1]+s)<33)return true}return false}
function sliceAt(lx,ly,m){return Math.floor(((Math.atan2(ly,lx)+TAU)%TAU)/(TAU/m.slices))%m.slices}
// about to disappear (cracked spot or a slice being served)? Bots steer clear of these
function doomed(x,y){if(S.sit&&!S.sit.hit&&hyp(x-S.sit.x,y-S.sit.y)<SIT_R+24)return true;for(const d of S.dias)if(hyp(d.x+d.vx*(DIA_T-d.t)-x,d.y+d.vy*(DIA_T-d.t)-y)<DIA_R*.8)return true;const l=toLocal(x,y,S),m=MAPS[S.map];for(const d of S.dents)if(d[2]<DENT_T&&hyp(l[0]-d[0],l[1]-d[1])<60)return true;return !!(m&&m.slices&&S.gone&&S.gone[sliceAt(l[0],l[1],m)]>0&&hyp(l[0],l[1])>m.core-10)}
// ---- dominoes: someone who was just launched knocks over whoever they fly into, and the original bumper gets the credit
function flying(p){return p.stun>0&&S.t-p.hitT<1.3&&hyp(p.vx,p.vy)>300}
function domino(F,T,sx,sy,vrel,x,y){if(T.inv>0){F.vx=-sx*300;F.vy=-sy*300;return}if(T.parry>0){T.blocked=1;F.vx=-sx*420;F.vy=-sy*420;ev('deflect',{x,y,bump:1,id:T.id});return}
 const f=Math.min(880,vrel*.9+190)*absorb(T)*slosh(T)*(S.boss===T.id?.62:1),by=F.hitBy&&F.hitBy!==T.id?F.hitBy:F.id;T.vx=sx*f+T.vx*.2;T.vy=sy*f+T.vy*.2;T.stun=.4;T.dash=0;T.charging=0;T.charge=0;T.full=0;T.dm=(F.dm||0)+1;T.hitBy=by;T.hitT=T.hitST=S.t;T.hitC=0;T.hitB=0;T.rhit=1;F.vx*=.5;F.vy*=.5;dropGold(T);
 addCake(P(by),10);ev('domino',{id:T.id,x,y,n:T.dm,by})}
// ---- things that run every step
function bootyStep(dt,playing){const m=MAPS[S.map]||{},cont=isCont();
 for(const d of S.dents){const t0=d[2];d[2]+=dt;if(t0<DENT_T&&d[2]>=DENT_T){const w=toWorld(d[0],d[1],S);ev('cavein',{x:w[0]|0,y:w[1]|0})}}
 if(S.dents.some(d=>d[2]>DENT_LIFE))S.dents=S.dents.filter(d=>d[2]<=DENT_LIFE); // the table heals, so holes never pile up
 for(const a of S.after){a.t-=dt;if(a.t<=0){const p=P(a.id);if(p&&p.alive&&!(p.air>0))quakeWave(p,.6);a.n--;a.t=.45}}S.after=S.after.filter(a=>a.n>0);
 for(const g of S.gas){g[2]+=dt;for(const q of S.players)if(q.alive&&g[2]>-1&&q.id!==g[4]&&!(q.air>0)&&!(q.inv>0)&&hyp(q.x-g[0],q.y-g[1])<g[3]+q.r*.4){if(!(q.wob>0)&&S.t-(q.gasT||-9)>1.6){q.gasT=S.t;ev('stink',{id:q.id})}q.wob=Math.max(q.wob||0,.3)}}
 S.gas=S.gas.filter(g=>g[2]<2.6);
 if(!playing)return;absurdStep(dt);gimStep(dt);
 if(S.mut.includes('laundry'))for(const p of S.players){if(!p.alive||p.gun>0){p.lnT=.8;continue}p.lnT=(p.lnT==null?.8:p.lnT)-dt;if(p.lnT<=0){rollU(p);p.gun=1}}
 if(S.mut.includes('silicone'))for(const p of S.players)if(p.alive)p.imp=Math.max(p.imp||0,3);
 if(S.mut.includes('cakeday'))for(const p of S.players)if(p.alive)addCake(p,13*dt);
 if(S.mut.includes('gas'))for(const p of S.players){if(p.alive&&p.dash>0){p.gsT=(p.gsT||0)-dt;if(p.gsT<=0){p.gsT=.09;S.gas.push([p.x|0,p.y|0,0,30,p.id]);if(S.gas.length>40)S.gas.shift()}}else p.gsT=0}
 if(S.mut.includes('magnet')){const A=S.players.filter(p=>p.alive&&!(p.air>0));for(const a of A)for(const b of A){if(a===b)continue;const dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy)||1;if(d>a.r+b.r+6&&d<420){const f=330*(1-d/470);a.vx+=dx/d*f*dt;a.vy+=dy/d*f*dt}}}
 if(m.slices){if(!S.gone)S.gone=new Array(m.slices).fill(0);S.sliceT-=dt;const G=S.gone;
  for(let i=0;i<G.length;i++){if(G[i]>0){G[i]-=dt;if(G[i]<=0){G[i]=-.001;const a=(i+.5)/G.length*TAU,w=toWorld(Math.cos(a)*200,Math.sin(a)*200,S);ev('slice',{x:w[0]|0,y:w[1]|0})}}else if(G[i]<0){G[i]-=dt;if(G[i]<-7)G[i]=0}}
  if(S.sliceT<=0){S.sliceT=8;const ok=G.map((g,i)=>i).filter(i=>G[i]===0);if(ok.length>2){const i=pick(ok);G[i]=2.3;ev('slicewarn',{i})}}}
 const md=S.settings.mode;if(md==='ball')ballStep(dt);else if(md==='heist')heistStep(dt);else if(md==='boss')bossStep()}
// ---- Booty Ball: two teams, one giant peach. Team 0 shoots right, team 1 shoots left
function newBall(){return {x:CX,y:CY,vx:0,vy:0,r:36,a:0,hold:1.1,last:null}}
function ballStep(dt){const b=S.ball||(S.ball=newBall()),sc=S.arenaR/BASE_R,hw=PITCH.hw*sc,hh=PITCH.hh*sc,gm=PITCH.gm*sc;if(b.hold>0){b.hold-=dt;b.vx=b.vy=0;return}
 const f=Math.exp(-(S.mut.includes('spill')?.35:.85)*dt);b.vx*=f;b.vy*=f;const sp=hyp(b.vx,b.vy);if(sp>1500){b.vx*=1500/sp;b.vy*=1500/sp}b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/b.r;
 for(const p of S.players){if(!p.alive||p.air>0||p.hand>0)continue;const dx=b.x-p.x,dy=b.y-p.y,d=hyp(dx,dy)||1,rr=b.r+p.r;if(d>=rr)continue;const nx=dx/d,ny=dy/d,vr=(p.vx-b.vx)*nx+(p.vy-b.vy)*ny;b.x=p.x+nx*rr;b.y=p.y+ny*rr;if(vr<=0)continue;
  if(p.dash>0){const dc=p.dc||0,k=430+780*dc;b.vx=nx*k+p.vx*.25;b.vy=ny*k+p.vy*.25;p.vx*=.45;p.vy*=.45;p.dash=Math.min(p.dash,.06);p.hits=(p.hits||0)+1;addCake(p,5+8*dc);b.last=p.id;S.hs=Math.max(S.hs||0,.03+.04*dc);ev('kick',{x:(p.x+nx*p.r)|0,y:(p.y+ny*p.r)|0,s:r2(dc)})}
  else if(hyp(b.vx,b.vy)>620&&p.parry<=0&&p.stun<=0){p.vx+=b.vx*.62;p.vy+=b.vy*.62;p.stun=.35;p.charging=0;p.charge=0;p.hitBy=b.last&&b.last!==p.id?b.last:null;p.hitT=S.t;b.vx*=-.3;b.vy*=-.3;ev('bonk',{x:p.x|0,y:p.y|0,s:.7,id:p.id,ball:1})}
  else{b.vx+=nx*(vr*(p.parry>0?2.4:1.15)+30);b.vy+=ny*(vr*(p.parry>0?2.4:1.15)+30);b.last=p.id;if(vr>130)ev('bump',{x:b.x|0,y:b.y|0})}}
 for(const q of S.bumpers){const dx=b.x-q.x,dy=b.y-q.y,d=hyp(dx,dy)||1;if(d<b.r+q.r){const nx=dx/d,ny=dy/d,v=Math.max(hyp(b.vx,b.vy),520);b.x=q.x+nx*(b.r+q.r);b.y=q.y+ny*(b.r+q.r);b.vx=nx*v;b.vy=ny*v;ev('boing',{x:q.x|0,y:q.y|0,i:S.bumpers.indexOf(q)})}}
 const mouth=Math.abs(b.y-CY)<gm-b.r*.35,bang=v=>{if(Math.abs(v)>170)ev('bump',{x:b.x|0,y:b.y|0})};
 if(b.y<CY-hh+b.r){b.y=CY-hh+b.r;bang(b.vy);b.vy=Math.abs(b.vy)*.82}if(b.y>CY+hh-b.r){b.y=CY+hh-b.r;bang(b.vy);b.vy=-Math.abs(b.vy)*.82}
 if(mouth){if(Math.abs(b.x-CX)>hw+b.r*.6)goal(b.x>CX?0:1)}
 else{if(b.x<CX-hw+b.r){b.x=CX-hw+b.r;bang(b.vx);b.vx=Math.abs(b.vx)*.82}if(b.x>CX+hw-b.r){b.x=CX+hw-b.r;bang(b.vx);b.vx=-Math.abs(b.vx)*.82}}}
function goal(t){const b=S.ball,k=P(b.last),own=k&&k.team!==t;S.goals[t]++;S.players.forEach(p=>{if(p.team===t){p.score++;if(p.score>=CONT.ball.to)p.wins=1}});if(k&&!own)k.goals=(k.goals||0)+1;
 const over=S.goals[t]>=CONT.ball.to||S.matchT>=CONT.ball.t;ev('goal',{t,x:b.x|0,y:b.y|0,id:k&&!own?k.id:null,own:own?1:0});ev('say',{text:own?k.name+' scored an own goal!':(k?k.name+' scores':'Goal')+' for '+TEAMS[t].n+'!',force:1});crowdEv('cheer',2);if(over)ev('final',{x:b.x|0,y:b.y|0});S.slowT=.5;S.ball=newBall();if(over)endMatchCont()}
// ---- Cake Heist: carry the golden cake to score, get bumped and lose it
function goldAt(x,y){if(!onArena(x,y)||S.bumpers.some(b=>hyp(x-b.x,y-b.y)<b.r+44)){const q=safePoints(1,60,[],160,hazards(26))[0];x=q[0];y=q[1]}S.gc={h:null,x:x|0,y:y|0,cd:.35}}
function dropGold(p){if(S.gc&&S.gc.h===p.id){goldAt(p.sx||p.x,p.sy||p.y);ev('golddrop',{x:S.gc.x,y:S.gc.y})}}
function stealGold(from,to){if(S.gc&&S.gc.h===from.id&&to.alive){S.gc.h=to.id;S.gc.cd=.7;ev('gold',{id:to.id,st:1})}}
function heistStep(dt){if(!S.gc)goldAt(CX,CY);const g=S.gc;g.cd=Math.max(0,g.cd-dt);const h=g.h&&P(g.h);if(g.h&&(!h||!h.alive)){goldAt(h?h.sx:CX,h?h.sy:CY);return}
 if(h){g.x=h.x|0;g.y=h.y|0;h.score+=dt;return}if(!onArena(g.x,g.y)){goldAt(CX,CY);return}if(g.cd<=0)for(const p of alive())if(!(p.air>0)&&hyp(p.x-g.x,p.y-g.y)<p.r+24){g.h=p.id;g.cd=.7;ev('gold',{id:p.id});break}}
// ---- Big Booty Boss: one giant. Only the giant scores. Knock them in and you are the giant
function crownBoss(p,why){S.boss=p?p.id:null;S.players.forEach(q=>{if(!(q.gulp>0))q.r=baseR(q)});if(p){ev('boss',{id:p.id,why:why||0});ev('say',{text:p.name+' is the big booty boss!',force:1})}}
function bossStep(){const b=S.boss&&P(S.boss);if(b&&(b.alive||b.hand>0))return;const a=alive().filter(p=>!(p.air>0));if(a.length)crownBoss(pick(a))}
function bossKO(p,killer){if(S.settings.mode!=='boss'||S.phase!=='play')return;if(S.boss===p.id){if(killer&&killer.alive){killer.score+=2;ev('pts',{id:killer.id,v:2});crownBoss(killer,1)}else S.boss=null}else if(killer&&killer.id===S.boss){killer.score++;ev('pts',{id:killer.id,v:1})}}
