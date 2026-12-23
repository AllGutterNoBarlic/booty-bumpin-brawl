// 31c-attract.js: the bot brawl behind the title screen. It is a real match run by the normal simulation, but silent and never sent to anyone.
// While it steps or draws, S and V point at its own state (attSwap) and are put back right after, so the rest of the game never sees it.
const ATT={s:null,t:0,acc:0,n:ri(0,4),off:0},ATT_MODES=['happy','heist','ball','boss','koth'],ATT_T=40;
const ATT_SKIP=new Set(['say','crowd','chat','champ','win','go','cd','final','chaos','sudden']);
function attSwap(fn){const s=S,v=V,ac=AC;S=V=ATT.s;AC=null;try{fn()}finally{S=s;V=v;AC=ac}}
function attEv(e){if(ATT_SKIP.has(e.k))return;if(e.k==='splash')e.self=0;if(e.k==='meme')e.v=0;onEv(e);shake=Math.min(shake,5);flash=0}
function attNew(){ATT.t=0;ATT.acc=0;ATT.s=newState('ATT');attSwap(()=>{const md=ATT_MODES[ATT.n++%ATT_MODES.length];S.att=1;S.settings.mode=md;S.settings.map=md==='ball'?'pitch':pick(Object.keys(MAPS).filter(k=>!MAPS[k].rare&&!MAPS[k].hub));
 for(let i=0;i<(md==='ball'?4:5);i++)addBot();startMatch();S.phase='play';S.disco=S.hydro=false;S.players.forEach(p=>{p.cake=rnd(20,90);p.inv=0})})}
function attStop(){ATT.s=null;parts=[];pops=[];rings=[];bobs=[];shake=0}
// one frame of it. False when a real game is on (or when it broke: the title must always work)
function attRun(dt){if(ATT.off||NET.mode||S||V){if(ATT.s)attStop();return false}
 try{if(!ATT.s||ATT.t>ATT_T||ATT.s.phase!=='play'){if(ATT.s)attStop();attNew()}ATT.t+=dt;ATT.acc=Math.min(.05,ATT.acc+(ATT.s.hs>0?(ATT.s.hs-=dt,dt*.08):dt));attSwap(()=>{while(ATT.acc>=STEP&&S.phase==='play'){simStep(STEP);ATT.acc-=STEP}});return true}
 catch(e){console.error('title brawl stopped',e);ATT.off=1;attStop();return false}}
