// 32-main.js: the main loop (logic, frame) and the title preview
// ============================================================ MAIN LOOP
let last=performance.now(),acc=0,sendAcc=0;const STEP=1/60;
let lastL=performance.now();
function logic(){const n_=performance.now();let dt=Math.min(.1,(n_-lastL)/1000);lastL=n_;
 gpNav(dt);if(NET.mode)sendInput(dt);
 if(NET.mode==='host'&&S){let sdt=dt;if(S.hs>0){S.hs-=dt;sdt*=.08}else if(S.slowT>0){S.slowT-=dt;sdt*=.3}acc+=sdt;let n=0;while(acc>=STEP&&n<6){markPrev();simStep(STEP);acc-=STEP;n++}if(n>=6)acc=0;
  sendAcc+=dt;if(sendAcc>=1/30){sendAcc=0;if(S.phase==='play'&&!S.hub)recFrame(unpackSnap(snapshot0()));if(NET.conns.size)broadcast();else S.evq=[]}V=S;Music.wob=Math.max(0,...S.players.map(p=>p.buzz))*.3}}
// The game runs at 60 steps a second, but screens can draw 120 or more. Draw everything a little ahead along its last step, so motion is smooth on any screen.
// Drawing only: the real positions are put back right after.
const movers=()=>{const L=S.players.concat(S.corks,S.kegs,S.dias);if(S.ball)L.push(S.ball);if(S.goose)L.push(S.goose);return L};
function markPrev(){for(const o of movers()){o.qx=o.x;o.qy=o.y}S.qrot=S.rot}
function drawAhead(draw){if(NET.mode!=='host'||!S||V!==S||S.qrot==null){draw();return}const a=clamp(acc/STEP,0,1),U=[],r0=S.rot,dr=(S.rot-S.qrot)*a;
 for(const o of movers()){if(o.qx==null)continue;const dx=(o.x-o.qx)*a,dy=(o.y-o.qy)*a;if((!dx&&!dy)||dx*dx+dy*dy>1600)continue;U.push(o,o.x,o.y);o.x+=dx;o.y+=dy}if(Math.abs(dr)<.1)S.rot+=dr;
 const s=S;try{draw()}finally{s.rot=r0;for(let i=0;i<U.length;i+=3){U[i].x=U[i+1];U[i].y=U[i+2]}}}
// A hidden tab only gets one timer tick a second, which made the whole room crawl when the host looked at another window. A worker's timer keeps full speed.
// A joined player keeps ticking too: a relay drops anyone it has not heard from for 15 seconds.
const hidTick=()=>{if(document.hidden&&(NET.mode==='host'||NET.mode==='client'))logic()};
try{const w=new Worker(URL.createObjectURL(new Blob(['let i=0;onmessage=e=>{clearInterval(i);if(e.data)i=setInterval(()=>postMessage(0),16)}'],{type:'text/javascript'})));w.onmessage=hidTick;const go=()=>w.postMessage(document.hidden?1:0);document.addEventListener('visibilitychange',go);go()}catch(e){setInterval(hidTick,16)}
// Slow computer? Draw at a lower resolution until it keeps up. If that does not help, go back.
let qF=[],qWas=0,qPrev=1,qStop=0;function tuneQ(fps){if(qStop)return;if(document.hidden||!V||V.att){qF=[];return}qF.push(fps);if(qF.length<3)return;const m=(qF[1]+qF[2])/2;qF=[];if(m>=50)return; // the first reading after a change is skipped
 if(qWas&&m<qWas*1.05){QL=qPrev;qStop=1}else if(QL<=.5){qStop=1;return}else{qWas=m;qPrev=QL;QL=Math.max(.5,QL*.7)}resize()}
let fpsN=0,fpsT=0,FPS=60;function frame(now_){let dt=clamp((now_-last)/1000,0,.1);last=now_;gtime+=dt;fpsN++;fpsT+=dt;if(fpsT>=2){FPS=Math.round(fpsN/fpsT);fpsN=0;fpsT=0;tuneQ(FPS)}
 if(toastT>0){toastT-=dt;if(toastT<=0)$('#toast').classList.remove('on')}
 logic();
 if(NET.mode==='client'&&V){const L=Math.min(.45,(NET.rtt||.08)/2+(NET.relay?.06:.03));for(const p of V.players){const d=disp[p.id];if(!d)continue;
  if(p.id===NET.myId&&p.alive&&V.phase!=='intro'&&V.phase!=='results'&&V.phase!=='over'){const inp=lastInp||{x:0,y:0};let ix=inp.x||0,iy=inp.y||0;if(V.mut&&V.mut.includes('nolegs')&&V.phase==='play'){ix=0;iy=0}if(V.mut&&V.mut.includes('reverse')){ix=-ix;iy=-iy}
   const free=p.stun<=0&&p.dash<=0&&!(p.air>0)&&!(p.fall>0&&!p.alive);if(d.pvx==null){d.pvx=p.vx;d.pvy=p.vy}
   if(free){const sp=(p.charge>0?105:255)*(p.beans>0?1.35:1)*(p.aiming?.5:1)*(p.wob>0?.35:1)*(p.parry>0?.3:1)*(p.r>30?.9:1)*(V.gc&&V.gc.h===p.id?.88:1),f=1-Math.exp(-7*dt);d.pvx+=(ix*sp-d.pvx)*f;d.pvy+=(iy*sp-d.pvy)*f}else{d.pvx=p.vx;d.pvy=p.vy}
   d.x+=d.pvx*dt;d.y+=d.pvy*dt;d.age+=dt;const tx=d.tx+d.vx*(L-Math.min(d.age,L)*0),ty=d.ty+d.vy*L,cr=free?4:14;d.x+=(d.tx+d.vx*L-d.x)*Math.min(1,dt*cr);d.y+=(ty-d.y)*Math.min(1,dt*cr);if(free&&!p.pzv)for(const w of worldWalls(V)){const [q,qx,qy]=segDist(d.x,d.y,w),rr=p.r+8;if(q<rr&&q>.01){d.x=qx+(d.x-qx)/q*rr;d.y=qy+(d.y-qy)/q*rr}}p.x=d.x;p.y=d.y;continue}
  d.age+=dt;if(d.age<.15){d.tx+=d.vx*dt;d.ty+=d.vy*dt}d.x+=(d.tx-d.x)*Math.min(1,dt*16);d.y+=(d.ty-d.y)*Math.min(1,dt*16);p.x=d.x;p.y=d.y}
  for(const k of V.kegs)if(k.warn<=0){k.x+=k.vx*dt;k.y+=k.vy*dt}for(const c of V.corks)c.x+=c.vx*dt,c.y+=c.vy*dt;for(const d of V.dias||[]){d.x+=d.vx*dt;d.y+=d.vy*dt;d.t+=dt}if(V.goose){V.goose.x+=V.goose.vx*dt;V.goose.y+=V.goose.vy*dt}if(V.sit)V.sit.t+=dt;if(V.ball&&!(V.ball.hold>0)){V.ball.x+=V.ball.vx*dt;V.ball.y+=V.ball.vy*dt}if(V.phase==='play'){V.matchT+=dt;V.mutT+=dt}if(V.bomb&&V.phase==='play')V.bomb.fuse=Math.max(0,V.bomb.fuse-dt);V.pt+=dt;}
 replayTick(dt);if(attRun(dt))attSwap(()=>{updateFX(dt);render(dt)});else drawAhead(()=>{updateFX(dt);if(RPL.on&&RPL.v){const live=V;V=RPL.v;try{render(dt)}finally{V=live}}else render(dt)});syncUI();
 if(IS_TOUCH&&V){const mp=V.players.find(q=>q.id===NET.myId);$('#tThrow').classList.toggle('has',!!(mp&&(mp.gun>0||mp.cake>=100)));const tb=$('#tThrow b'),tx=mp&&mp.cake>=100?'💩':'🩲';if(tb.textContent!==tx)tb.textContent=tx}
 if(curScreen==='title')drawPreview(pvc,200);if($('#ward').classList.contains('on'))drawPreview(wpc,240);
 requestAnimationFrame(frame)}
const pvc=$('#pv').getContext('2d');
const wpc=$('#wpv').getContext('2d');function drawPreview(pvc,sz){pvc=pvc||window.pvc0;sz=sz||200;pvc.setTransform(1,0,0,1,0,0);pvc.clearRect(0,0,sz,sz);pvc.setTransform(1.8*sz/200,0,0,1.8*sz/200,sz/2,148*sz/200);
 const a=A_('pv');a.walk=0;a.k=Math.max(0,(a.k||0)-.03);a.sq=a.k*.9+.25+Math.sin(gtime*2.2)*.25;a.px=Math.sin(gtime*.7)*1.5;a.py=0;const back=a.flip||(a.bk||0)>gtime;jiggle(a,{r:26},a.kick||0,0,.016);a.kick=0;{const wn=$('#wname');if(wn){const ln=$('#lnm'),s=dispName({ic:me.ic|0,tag:me.tag,name:(ln&&ln.value)||me.name});const hs=esc(s)+lvB(myLv());if(wn.innerHTML!==hs)wn.innerHTML=hs;wn.style.color=COLORS[me.color]}}drawGuy(pvc,{x:0,y:0,vx:0,vy:0,gun:1,face:Math.PI/2+Math.sin(gtime*.5)*.12,r:26,alive:true,fall:1,charge:0,dash:0,stun:0,buzz:1,teeter:0,color:me.color,hat:me.hat,fc:me.fc,bk:me.bk,bt:me.bt,ph:0},a,gtime,{noTag:1,turn:back?-Math.PI/2+Math.sin(gtime*2)*.3:Math.PI/2+Math.sin(gtime*.8)*1.15})}
requestAnimationFrame(frame);
window.__dbg={get S(){return S},get V(){return V},NET,hostStart,joinStart,startMatch,addBot};
