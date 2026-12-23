// 22-events-fx.js: client-side effects (particles, pops, rumble) and onEv, which reacts to game events
// ============================================================ FX (client-side visuals)
let kickX=0,kickY=0;function rumble(id,st,ms){if(!navigator.getGamepads)return;const own=id===NET.myId?'p1':(typeof id==='string'&&id.startsWith(NET.myId+'~'))?+id.split('~')[1]:null;if(own==null)return;const hasP1=Object.values(PADS).includes('p1');for(const gp of navigator.getGamepads()){if(!gp)continue;const o=PADS[gp.index];if(own==='p1'?(o==='p1'||(!hasP1&&o===undefined)):o===own){try{gp.vibrationActuator&&gp.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:st,weakMagnitude:Math.min(1,st+.2)})}catch(_){}}}}
let parts=[],pops=[],rings=[],shake=0,zoom=1,zoomT=0,zx=CX,zy=CY,flash=0;const anim={};const bumpSq={};
function A_(id){return anim[id]||(anim[id]={walk:0,px:0,py:0,pvx:0,pvy:0,lvx:0,lvy:0,sq:0})}
// mineId: this player or one of my couch guests
function mineId(id){return id===NET.myId||(typeof id==='string'&&!!NET.myId&&id.startsWith(NET.myId+'~'))}
function vp(id){return V&&V.players.find(p=>p.id===id)}
function addPop(x,y,text,col,size,life,pr){if(document.hidden)return;size=size||34;pr=pr||1;if(size>=26){const big=pops.filter(q=>q.size>=26&&q.t<q.life-.12);if(big.some(q=>(q.pr||1)>pr))return;for(const q of big)q.life=q.t+.12}pops.push({x,y,text,col:col||'#fff',size,t:0,life:life||.9,rot:rnd(-.3,.3),pr});return;pops.push({x,y,text,col:col||'#fff',size:size||34,t:0,life:life||.9,rot:rnd(-.3,.3)})}
function burst(x,y,n,cols,spd,sz,grav){if(document.hidden){rings=[];return}for(let i=0;i<n;i++){const a=Math.random()*TAU,s=rnd(.3,1)*spd;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,z:0,vz:rnd(100,350)*(grav?1:0),t:0,life:rnd(.4,.9),sz:rnd(.5,1)*sz,col:pick(cols),g:grav?1:0})}}
function onEv(e){const p=e.id?vp(e.id):null;if(NET.myId&&(e.id===NET.myId||e.kid===NET.myId)){if(e.k==='hand')achEv('hand');else if(e.k==='flipped')achEv('stow');else if(e.k==='treasure')achEv('treasure');else if(e.k==='pzwin'){achEv('deep');achEv('treasure');if(e.t<120)achEv('deepfast')}else if(e.k==='slap'&&e.at)achEv('slap');else if(e.k==='burp')achEv('burp');else if(e.k==='emote'&&e.em===2){achEv('dance');danceChain()}else if(e.k==='quake'&&e.n>=3)achEv('quake3');else if(e.k==='goal')achEv('peach');else if(e.k==='gold'&&e.st)achEv('yoink');else if(e.k==='meme'&&e.kid&&/TRIPLE|RAMPAGE|UNSTOPPABLE/.test(e.t))achEv('triple')}if(NET.myId&&e.by===NET.myId){if(e.k==='holed')achEv('hole');else if(e.k==='domino'&&e.n>=2)achEv('chain')}const pitch=p?.8+((p.color*7)%8)/10:1;
 switch(e.k){
 case 'cakefull':if(p){const me_=mineId(e.id);if(me_)SFX.full();addPop(p.x,p.y-74,me_?'BOOTY FULL!':'UH OH',me_?'#ffd23f':'#ffe9a8',me_?30:20,1.1);A_(e.id).jvw=260;burst(p.x,p.y,12,['#ffd23f','#fff3b0','#ff9fc6'],220,5,0)}break;
 case 'sitwarn':SFX.whoosh(1);break;
 case 'sit':SFX.boom();shake=Math.max(shake,34);flash=Math.max(flash,.2);if(V)for(const q of V.players)squish(q.id,12);burst(e.x,e.y,50,['#fff','#ff9fc6','#ffd23f','#c98a4a'],720,10,1);for(const r of [150,230,310])rings.push({x:e.x,y:e.y,t:0,life:.55,r,col:'#fff'});addPop(e.x,e.y-150,pick(['THIS SEAT TAKEN?','SAT UPON!','OCCUPIED!','PLEASE BE SEATED','COMFY.']),'#ffd23f',50,1.4,3);break;
 case 'burst':SFX.whoosh(1);SFX.pop();if(p)addPop(e.x,e.y-70,pick(['PFFFFFFFT!','*POP*','TOO MUCH AIR!','WHEEEEEE!']),'#ff7ab8',38,1.1,2);squish(e.id,18);burst(e.x,e.y,24,['#fff','#ffd9e6','#ff9fc6'],520,8,0);break;
 case 'goosein':SFX.quack();addPop(e.x,e.y-70,'A GOOSE?!','#fff',40,1.3,2);burst(e.x,e.y,14,['#fff','#e9eef7'],240,6,0);break;
 case 'honk':SFX.quack();shake=Math.max(shake,7);addPop(e.x,e.y-60,pick(['HONK!!','YEETED THE GOOSE','BAD GOOSE!']),'#fff',36,1,2);burst(e.x,e.y,22,['#fff','#e9eef7'],420,6,1);break;
 case 'bite':SFX.quack();SFX.oof(pitch,.7);squish(e.id,16);shake=Math.max(shake,6);addPop(e.x,e.y-60,pick(['CHOMP!','RIGHT IN THE CAKE','IT BIT YOU','BUTT BITE!']),'#ff9f1c',36,1,2);burst(e.x,e.y,14,['#fff','#ff9fc6'],320,6,0);break;
 case 'goosegone':SFX.splash();burst(e.x,e.y,26,['#fff','#ff9fc6'],300,8,1);addPop(e.x,e.y-40,pick(["IT'LL BE BACK",'BYE GOOSE']),'#fff',28,1.1);break;
 case 'leap':SFX.whoosh(1);burst(e.x,e.y,16,['#fff','#ffe0ec'],260,8,0);rings.push({x:e.x,y:e.y,t:0,life:.3,r:60,col:'#fff'});break;
 case 'quake':SFX.boom();shake=Math.max(shake,e.w?14:30);if(!e.w)flash=Math.max(flash,.22);if(mineId(e.id))rumble(e.id,1,260);squish(e.id,15);if(V)for(const q of V.players)if(q.id!==e.id&&hyp(q.x-e.x,q.y-e.y)<QUAKE_R)squish(q.id,11);burst(e.x,e.y,e.w?18:46,['#fff','#ffd23f','#ff7ab8','#fff0f4'],620,9,1);for(const [r,l,c] of [[QUAKE_R,.5,'#fff'],[QUAKE_R*.75,.42,'#ff7ab8'],[QUAKE_R*.5,.34,'#ffd23f']])rings.push({x:e.x,y:e.y,t:e.w?.1:0,life:l,r,col:c});addPop(e.x,e.y-60,e.w?'AFTERSHOCK!':pick(['BOOTY QUAKE!','SEISMIC CHEEKS!','CAKE DROP!','EARTHQUAKE!']),e.w?'#ff9f1c':'#ffd23f',e.w?34:58,1.2,2);break;
 case 'cavein':SFX.splash();shake=Math.max(shake,12);burst(e.x,e.y,26,['#ff8fb4','#fff0f4','#c98a4a'],340,8,1);addPop(e.x,e.y-30,pick(['MIND THE GAP','NICE HOLE','STRUCTURAL DAMAGE']),'#fff',22,1);break;
 case 'slicewarn':SFX.tick();break;
 case 'slice':SFX.splash();shake=Math.max(shake,8);burst(e.x,e.y,26,['#fff','#ffd3e6','#ff7ab8'],360,8,1);addPop(e.x,e.y-20,pick(['SERVED!','NEXT SLICE!','NOM']),'#fff',30,.9);break;
 case 'stink':if(p)addPop(p.x,p.y-60,pick(['🤢','WHO DID THAT','*gag*']),'#c8f0a0',20,.8);break;
 case 'kick':SFX.bonk(e.s*.6);shake=Math.max(shake,3+e.s*8);burst(e.x,e.y,8+e.s*12,['#fff','#ffb347','#ff7ab8'],360,6,0);rings.push({x:e.x,y:e.y,t:0,life:.28,r:40+e.s*50,col:'#fff'});break;
 case 'goal':SFX.airhorn();SFX.boom();shake=Math.max(shake,18);flash=.2;for(let i=0;i<3;i++)burst(e.x,e.y,26,[TEAMS[e.t].c,'#fff','#ffd23f'],640,8,1);addPop(CX,CY-60,e.own?'OWN GOAL!':'GOOOAL!',TEAMS[e.t].c,86,1.5,3);break;
 case 'gold':SFX.pickup();if(p)addPop(p.x,p.y-70,e.st?pick(['YOINK!','CAKE THIEF!','MINE NOW']):'GOT THE CAKE!','#ffd23f',e.st?34:26,.9);break;
 case 'golddrop':SFX.pop();rings.push({x:e.x,y:e.y,t:0,life:.5,r:70,col:'#ffd23f'});break;
 case 'boss':SFX.horn();if(p){addPop(p.x,p.y-90,'BIG BOOTY BOSS!','#ffd23f',44,1.3,2);rings.push({x:p.x,y:p.y,t:0,life:.6,r:150,col:'#ffd23f'});A_(e.id).jvw=420}break;
 case 'domino':SFX.bonk(.5);squish(e.id,12);shake=Math.max(shake,8);burst(e.x,e.y,14,['#fff','#ffd23f','#ff9f1c'],420,6,0);addPop(e.x,e.y-34,e.n>1?'x'+(e.n+1)+' CHEEK CHAIN!':'DOMINO!',e.n>1?'#ff7ab8':'#ffd23f',28+Math.min(4,e.n)*6,.9);break;
 case 'holed':addPop(e.x,e.y-90,'HOLE IN ONE!','#ff7ab8',32,1.2,2);break;
 case 'dash':SFX.whoosh(e.c);burst(e.x,e.y,6+e.c*8,['#fff','#f0e0c0'],180,8,0);break;
 case 'bonk':{const hs=Math.min(1.5,.5+e.s);squish(e.id,11*hs);squish(e.by,8*hs);if(e.id)A_(e.id).sq=1;if(e.by)A_(e.by).sq=.6;rumble(e.id,Math.min(1,.35+e.s*.4),90+e.s*90);const vq=vp(e.id);if(vq){const l=hyp(vq.vx,vq.vy)||1;const k=Math.min(16,4+e.s*9);kickX+=vq.vx/l*k;kickY+=vq.vy/l*k}if(e.s>1.1)flash=Math.max(flash,.06+.05*e.s)}if(e.id===NET.myId&&navigator.vibrate)try{navigator.vibrate(e.s>1.2?[40,30,60]:35)}catch(_){}if(e.s>1.3&&Math.random()<.5)SFX.airhorn();if(e.perf)addPop(e.x,e.y-70,'PERFECT!','#ffd23f',30,.8);SFX.bonk(e.s);if(e.cork)SFX.slap();if(e.id)SFX.oof(pitch,e.s);shake=Math.max(shake,6+e.s*12);burst(e.x,e.y,14+e.s*10,['#fff','#ffd23f','#ff9f1c'],420+e.s*200,7,0);rings.push({x:e.x,y:e.y,t:0,life:.35,r:20+e.s*60,col:'#fff'});
  addPop(e.x,e.y-30,e.butt?pick(['BUTT BUMP!','FROM BEHIND!','REAR ENDED!']):e.cork?pick((UND[e.u|0]||UND[0]).say):e.keg?pick(['ROLLED!','WIPED OUT!','THREE-PLY\'D!']):(e.s>1.3?pick(['EMOTIONAL DAMAGE','YEET!','CRITICAL HIT','SENT TO THE SHADOW REALM','BONK!']):pick(['BONK!','WHAM!','OOF!','BLAM!','THWUMP!','BOOP!','SMACK!','bonk'])),pick(['#ffd23f','#fff','#ff9f1c']),26+e.s*22);if(e.s>1.05)flash=.12;
  if(e.id){const a=A_(e.id);a.pvx+=rnd(-300,300);a.pvy+=rnd(-300,300)}break;
 case 'clang':SFX.clang();if(V)for(const q of V.players)if(hyp(q.x-e.x,q.y-e.y)<90)squish(q.id,13);shake=Math.max(shake,14);burst(e.x,e.y,24,['#fff','#cfe8ff'],520,6,0);addPop(e.x,e.y-30,'CLANG!','#cfe8ff',48);rings.push({x:e.x,y:e.y,t:0,life:.4,r:90,col:'#cfe8ff'});break;
 case 'bump':SFX.bump();squish(e.id,6);squish(e.by,6);break;
 case 'hand':SFX.splash();SFX.choir();shake=Math.max(shake,10);burst(e.x,e.y+30,34,['#fff6e0','#ffe9a8','#fff'],320,9,1);rings.push({x:e.x,y:e.y,t:0,life:1,r:120,col:'#fff2a8'});addPop(e.x,e.y-110,'!?','#fff',54,1);break;
 case 'slap':SFX.slap();shake=Math.max(shake,26);S_hfx.push({x:e.x,y:e.y,a:e.a,t:0});burst(e.x,e.y,22,['#fff','#ffd23f','#f2c79b'],420,8,0);rings.push({x:e.x,y:e.y,t:0,life:.35,r:110,col:'#fff'});addPop(e.x,e.y-70,'SLAP!','#fff',56,.9);break;
 case 'pzin':SFX.choir();SFX.splash();shake=Math.max(shake,12);break;
 case 'pzcp':if(mineId(e.id))SFX.pop&&SFX.pop();if(p)addPop(e.x,e.y-60,'CHECKPOINT','#5ee07a',26,.9);break;
 case 'pzlv':if(mineId(e.id))SFX.choir();if(e.id===NET.myId)toast('🌊 Level '+(e.lv+1)+': '+PZL[e.lv].n,2.5);break;
 case 'pzfall':if(mineId(e.id))SFX.splash();burst(e.x,e.y,16,['#bfe6ff','#fff'],200,7,1);break;
 case 'pzwin':SFX.choir();SFX.airhorn&&SFX.airhorn();if(e.id===NET.myId){const b=+store.get('pzbest',0);if(!b||e.t<b)store.set('pzbest',e.t);lbPublish();toast('🏆 Deep End cleared in '+Math.floor(e.t/60)+':'+String(Math.floor(e.t%60)).padStart(2,'0')+' with '+e.d+' falls'+(!b||e.t<b?' · NEW BEST!':''),5)}break;
 case 'nut':burst(e.x,e.y,10,['#c98a4b','#8a5a2b','#fff6e0'],220,5);SFX.bonk&&SFX.bonk(.5);break;
 case 'nuthit':if(p)addPop(p.x,p.y-50,'🥜',null,28,.8);break;
 case 'nutq':SFX.whoosh&&SFX.whoosh(.3);break;
 case 'chat':{const lg=$('#clog');if(lg){const d=document.createElement('div');d.innerHTML='<b style="color:'+shade(COLORS[e.c]||'#2d1038',-.35)+'">'+esc(e.n)+'</b>'+lvB(clamp(e.lv|0,0,69))+'<b>:</b> '+esc(e.x);lg.appendChild(d);while(lg.children.length>30)lg.firstChild.remove();lg.scrollTop=lg.scrollHeight}if(p&&p.alive)addPop(p.x,p.y-60,e.x.length>22?e.x.slice(0,21)+'…':e.x,'#fff',18,2.2);SFX.pop&&SFX.pop();break}
 case 'treasure':SFX.pop&&SFX.pop();SFX.choir();burst(e.x,e.y,30,['#ffd23f','#fff','#ffe9a8'],320,8,0);break;
 case 'flipped':SFX.whoosh(.9);shake=Math.max(shake,10);break;
 case 'splash':if(e.id)rumble(e.id,.8,260);if(p)addBob(p,e.x,e.y);SFX.splash();if(e.self)setTimeout(()=>SFX.sad(),350);shake=Math.max(shake,8);burst(e.x,e.y,30,['#fff6e0','#ffe9a8','#f5a623','#fff'],260,9,1);rings.push({x:e.x,y:e.y,t:0,life:.8,r:80,col:'#fff6e0'});
  addPop(e.x,e.y-40,e.self?pick(['WHOOPS','SKILL ISSUE','???','WHY','TRIPPED ON NOTHING','MAIN CHARACTER MOMENT','IT WAS LAG']):pick(['SPLOOSH!','F IN CHAT','GLUG GLUG','BYE!','TOUCH GRASS','RATIO\'D','NOT LIKE THIS','CERTIFIED SOAKED','GG GO NEXT','BUTT UP!','FULL MOON','MOIST']),'#fff',36,1.1);break;
 case 'boing':SFX.boing();bumpSq[e.i]=1;addPop(e.x,e.y-40,'BOING!','#ff7eb6',32);break;
 case 'boom':SFX.boom();shake=30;flash=.35;burst(e.x,e.y,60,['#ff5a5f','#ffd23f','#ff9f1c','#fff','#444'],700,12,0);rings.push({x:e.x,y:e.y,t:0,life:.6,r:220,col:'#ffd23f'});addPop(e.x,e.y-40,'KABOOM!','#ff5a5f',64,1.3);break;
 case 'pass':SFX.pass();if(p)addPop(p.x,p.y-70,e.first?'HOT SHOT!':'TAG!','#ff5a5f',26);break;
 case 'hic':SFX.hic(pitch);if(p)addPop(p.x+rnd(-20,20),p.y-60,'*hic*','#fff',22);break;
 case 'emote':if(e.em===3)SFX.burp();else if(e.em===0)SFX.hic(pitch);else if(e.em===4)SFX.laugh(pitch);else if(e.em===7)SFX.ding(0);
  else if(e.em===5){SFX.sob(pitch);if(p)for(let i=0;i<10;i++)parts.push({x:p.x+(i%2?1:-1)*p.r*.35,y:p.y-p.r*.6,vx:(i%2?1:-1)*rnd(40,120),vy:rnd(-20,20),z:0,vz:rnd(120,260),t:-i*.08,life:rnd(.5,.8),sz:rnd(3,4.5),col:'#7fd0ff',g:1})}
  else if(e.em===6){SFX.clink();if(p)burst(p.x+p.r,p.y-p.r*1.2,10,['#fff6e0','#ffd23f','#fff'],160,5,1)}else SFX.babble(160*pitch,e.em===2?6:4);break;
 case 'say':say(e.text,e.force);break;
 case 'cd':SFX.ding(e.n);break;
 case 'go':SFX.horn();setTimeout(()=>SFX.cheer(),100);flash=.15;break;
 case 'final':zoom=1.55;zoomT=1.2;zx=e.x;zy=e.y;break;
 case 'win':if(e.id){SFX.fanfare();if(ambOn)SFX.crowd('cheer',2);else SFX.cheer()}else SFX.sad();break;
 case 'champ':for(let i=0;i<5;i++)burst(CX+(i-2)*210,CY+rnd(-60,60),26,['#ff5a5f','#3fa7ff','#ffd23f','#4cd964','#c77dff','#fff6e0'],520,7,1);SFX.fanfare();setTimeout(()=>{if(!ambOn)SFX.cheer();else if(!RPL.on)SFX.crowd('cheer',3)},400);setTimeout(()=>SFX.fanfare(),900);break;
 case 'full':if(e.id===NET.myId)SFX.full();break;
 case 'sudden':SFX.horn();flash=.2;if(e.w){shake=Math.max(shake,16);if(V)for(const q of mapWalls(V.map).segs)if(Math.random()<.4){const w=toWorld(q[0],q[1],V);burst(w[0],w[1],3,[(MAPS[V.map]||{}).wc||'#ff7ab8','#fff'],260,7,1)}}break;
 case 'glass':{const big=e.hp<=0&&!e.small;SFX.glass(e.hp<=0);shake=Math.max(shake,big?9:4);burst(e.x,e.y,big?26:8,['#d8f3ff','#ffffff','#a8dcf5'],big?420:200,big?6:4,1);addPop(e.x,e.y-30,big?pick(['SMASH!','SHATTER!','CRASH!']):'CRACK!',big?'#d8f3ff':'#fff',big?36:24);break}
 case 'crowd':SFX.crowd(e.c,e.v);break;
 case 'whoa':if(p){addPop(p.x,p.y-60,pick(['WHOA!','NOPE!','CLOSE ONE']),'#fff',20,.7);const a=A_(p.id);a.pvx+=200}break;
 case 'wavewarn':SFX.horn();break;
 case 'wave':SFX.splash();shake=Math.max(shake,22);surge=1;surgeA=e.a;burst(CX+Math.cos(e.a)*-300,CY+Math.sin(e.a)*-300,40,['#fff6e0','#ffe9a8','#fff'],500,10,1);addPop(CX,CY-120,'SLOOOSH!','#fff6e0',72,1.1);break;
 case 'pts':if(p)addPop(p.x,p.y-60,(e.v>0?'+':'')+e.v,e.v>0?'#5be37d':'#ff5a5f',34);break;
 case 'zone':SFX.ding(0);addPop(e.x,e.y-40,'NEW THRONE!','#ffd23f',30);rings.push({x:e.x,y:e.y,t:0,life:.6,r:110,col:'#ffd23f'});break;
 case 'chaos':SFX.horn();flash=.2;shake=Math.max(shake,8);break;
 case 'item':SFX.pop();rings.push({x:e.x,y:e.y,t:0,life:.5,r:60,col:'#fff'});break;
 case 'drink':SFX.pop();if(p)addPop(p.x,p.y-66,e.u===DIAPER?'DIRTY DIAPER!':(UND[e.u|0]||UND[0]).n+'!',e.u===DIAPER?'#c8f0a0':'#ffe9a8',e.u===DIAPER?28:20,.8);break;
 case 'dia':SFX.whoosh(1);if(p)squish(e.id,8);addPop(e.x,e.y-60,pick(['INCOMING!','CHANGE THIS!','LOADED!']),'#c8f0a0',36,.9,2);break;
 case 'splat':SFX.boom();SFX.splash();shake=Math.max(shake,24);if(mineId(e.id))rumble(e.id,.8,220);if(V)for(const q of V.players)if(hyp(q.x-e.x,q.y-e.y)<DIA_R)squish(q.id,11);burst(e.x,e.y,46,['#8a5a22','#a87432','#fff','#8fd14f'],600,10,1);for(const [r,l,c] of [[DIA_R,.5,'#a87432'],[DIA_R*.6,.36,'#c8f0a0']])rings.push({x:e.x,y:e.y,t:0,life:l,r,col:c});addPop(e.x,e.y-60,e.on?pick(['DIAPER BOMB!','BLOWOUT!','CODE BROWN!','CHANGING TIME!']):'WHAT A WASTE',e.on?'#ffd23f':'#fff',e.on?54:30,1.2,2);break;
 case 'chest':SFX.boing();squish(e.by,12);squish(e.id,10);shake=Math.max(shake,9);burst(e.x,e.y,14,['#fff','#ff9fc6','#ffd23f'],380,6,0);rings.push({x:e.x,y:e.y,t:0,life:.28,r:70,col:'#ff9fc6'});addPop(e.x,e.y-44,pick(['CHEST BUMP!','AIRBAGS DEPLOYED!','BOIOIOING!','EYES UP HERE!']),'#ff7ab8',32,.9);break;
 case 'imppop':SFX.pop();addPop(e.x,e.y-66,pick(['*PFFFT* DEFLATED','WARRANTY EXPIRED','POP! POP!']),'#ff9fc6',26,1);burst(e.x,e.y,16,['#ff4f8f','#fff'],300,6,0);break;
 case 'hover':SFX.whoosh(.4);if(p&&mineId(e.id))rings.push({x:p.x,y:p.y,t:0,life:.6,r:130,col:'#fff'});break;
 case 'dropin':SFX.bump();A_(e.id).land=gtime;squish(e.id,14);shake=Math.max(shake,7);burst(e.x,e.y,18,['#fff','#ffe0ec','#cfe8ff'],340,7,0);rings.push({x:e.x,y:e.y,t:0,life:.4,r:100,col:'#fff'});if(mineId(e.id)){rings.push({x:e.x,y:e.y,t:-.12,life:.6,r:190,col:'#ffd23f'});addPop(e.x,e.y-110,"I'M BACK!",'#ffd23f',34,1,2)}break;
 case 'nope':if(mineId(e.id)){SFX.tick();if(p)addPop(p.x,p.y-30,'NOT THERE!','#ff5a5f',24,.5)}break;
 case 'invhit':SFX.bump();rings.push({x:e.x,y:e.y,t:0,life:.3,r:70,col:'#bfe6ff'});addPop(e.x,e.y-34,pick(['BUBBLE!','NOT YET!','NICE TRY']),'#bfe6ff',24,.6);break;
 case 'wall':SFX.bump();if(e.id)squish(e.id,5+7*e.s);rings.push({x:e.x,y:e.y,t:0,life:.25,r:24+34*e.s,col:'#fff'});if(e.s>1)addPop(e.x,e.y-28,pick(['BOINK!','SAVED!','PADDED!']),'#fff',22,.6);break;
 case 'gimw':if(e.m==='truck')SFX.horn();else SFX.whoosh(.6);shake=Math.max(shake,5);break;
 case 'gim':if(e.m==='bertha'){SFX.burp();SFX.boom();shake=Math.max(shake,26);burst(e.x,e.y,50,['#8fd14f','#c8f0a0','#fff'],640,11,0);for(const r of [200,420])rings.push({x:e.x,y:e.y,t:0,life:.6,r,col:'#c8f0a0'});addPop(e.x,e.y-70,pick(['BRRRAAAPPP!','EXCUSE HER!','THUNDER DOWN UNDER!']),'#c8f0a0',58,1.4,3)}else if(e.m==='throne'){SFX.splash();shake=Math.max(shake,12);addPop(CX,CY-60,'FLUSSSSHHH!','#7fd3ff',58,1.4,3)}else{SFX.whoosh(1);shake=Math.max(shake,14);addPop(CX,CY-60,'DUMPING!','#ffd23f',58,1.4,3)}break;
 case 'parry':SFX.whoosh(e.dodge?.6:.2);if(p&&e.dodge)burst(p.x,p.y,8,['#fff','#e8f4ff'],160,6,0);if(p&&!e.dodge)rings.push({x:p.x,y:p.y-8,t:0,life:.22,r:55,col:'#ffd23f'});break;
 case 'catch':SFX.pickup();if(p)addPop(p.x,p.y-60,e.b?'WELCOME HOME!':'CAUGHT IT!','#5be37d',e.b?20:30);shake=Math.max(shake,5);break;
 case 'deflect':SFX.clang();addPop(e.x,e.y-30,e.bat?pick(['RETURN TO SENDER!','BOOTY SMASH!','HOME RUN!']):e.bump?pick(['CLENCHED!','NO U','NOT TODAY','DENIED']):'DEFLECTED!','#ffd23f',e.bump?36:30);burst(e.x,e.y,16,['#ffd23f','#fff'],380,5,0);shake=Math.max(shake,8);flash=.08;break;
 case 'burp':SFX.bonk(.2);tone('sawtooth',90,55,.35,.25);if(p){addPop(p.x,p.y-60,pick(['*BUUURP*','OVERCOOKED','HELD IT TOO LONG','excuse me','SKILL ISSUE']),'#9be37a',26,.9);burst(p.x,p.y-10,14,['#c8f0a0','#9be37a','#fff'],200,7,0)}break;
 case 'perfect':tone('square',880,1320,.12,.18);if(p)rings.push({x:p.x,y:p.y-8,t:0,life:.25,r:70,col:'#ffd23f'});break;
 case 'over':SFX.clang();shake=Math.max(shake,12);addPop(e.x,e.y-34,'OVERPOWERED!','#ff9f1c',36);burst(e.x,e.y,20,['#ff9f1c','#fff'],460,6,0);break;
 case 'lifelost':if(p&&e.n>0)addPop(p.x,p.y-70,e.n===1?'LAST LIFE!':e.n+' LIVES LEFT','#ff5a5f',24,1.1);else if(p)addPop(p.x,p.y-70,'OUT!','#ff5a5f',30,1.2);break;
 case 'meme':addPop(e.x,e.y-90,e.t,pick(['#ffd23f','#ff7eb6','#2bd2ff','#fff']),e.t.length>12?28:38,1.3,2);if(e.v)say(e.t.toLowerCase().replace(/!/g,''));shake=Math.max(shake,6);break;
 case 'whiff':tone('triangle',300,150,.15,.2);if(p)addPop(p.x,p.y-55,pick(['whiff','air ball','swing and a miss','clenched the air']),'#ccc',18,.6);break;
 case 'crate':SFX.pickup();burst(e.x,e.y,18,['#c98a4a','#8a5a2e','#ffd23f'],320,6,1);addPop(e.x,e.y-40,e.n,pick(['#ffd23f','#5be37d','#ff7eb6']),28,1.1);break;
 case 'corkup':SFX.pop();addPop(e.x,e.y-30,'+1 UNDIES','#ffe9a8',18,.6);break;
 case 'armor':SFX.clang();addPop(e.x,e.y-50,'ARMOR SAVED YOU!','#ffd23f',22);burst(e.x,e.y,16,['#ffd23f','#fff'],350,5,0);break;
 case 'pickup':SFX.pickup();addPop(e.x,e.y-40,'CORK BLASTER!','#ffd23f',26);break;
 case 'shot':SFX.whoosh(.5);shake=Math.max(shake,5);burst(e.x,e.y,10,['#fff','#ffe9a8','#fff6e0'],300,6,0);addPop(e.x,e.y-20,e.u===7?'EW!':e.u===1?'TWANG!':'YEET!','#fff',28,.6);break;
 }}

