// 02-rules.js: bot names, mutators (MUTS), maps (MAPS), modes, perks, teams, shape maths
const BOTNAMES=['Big Gary','Tiny Tim','Brenda','Sir Cheeks-a-Lot','Moist Dave','Karen II','Cheek Norris','Bun Solo','Rump Roast','Glute Newton','Peach Boy','Mr. Buns','Dump Truck Dan','Tush Limbo','Cakes McGee'];
const MUTS={
 none:{n:'Warm-Up Round',d:'Just booties.'},
 spill:{n:'Spilled Drinks',d:'Slippery!'},
 bumpers:{n:'Bar Stool Pinball',d:'Bouncy stools.'},
 kegs:{n:'Toilet Roll Stampede',d:'Giant. Three-ply. Unstoppable.'},
 sit:{n:'The Big Sit',d:'Something enormous wants to sit down. Watch the shadow.'},
 balloon:{n:'Balloon Booties',d:'You are inflating. Bump to let some out, or burst.'},
 goose:{n:'Loose Goose',d:'It bites the biggest booty.'},
 bomb:{n:'Hot Shot',d:'Bump to pass it. Don\'t hold it.'},
 tilt:{n:'Tipsy Table',d:'Everything slides.'},
 spin:{n:'Lazy Susan',d:'The table spins.'},
 shrink:{n:'Shrinkage',d:'The table shrinks.'},
 hic:{n:'The Hiccups',d:'*hic* random bumps *hic*'}, // retired: random dashes felt like a bug. Kept so an older host's rounds still show a name.
 big:{n:'Big Boned',d:'Everyone is huge.'},
 reverse:{n:'Mixed Up',d:'Controls reversed.'},
 goggles:{n:'Punch Goggles',d:'Double vision.'},
 slosh:{n:'Sloshing Bowl',d:'Waves! Lean into them.'},
 rails:{n:'Glass Railings',d:'Two hits smash them.'},
 nolegs:{n:'No Legs',d:'No walking. Bump to move.'},
 jelly:{n:'Jelly Booties',d:'Everyone bounces way harder.'},
 cakeday:{n:'Cake Day',d:'Free quakes for everybody.'},
 moon:{n:'Full Moon',d:'Low gravity. Floaty bumps.'},
 gas:{n:'Silent But Deadly',d:'Bumps leave a cloud. Don\'t breathe.'},
 magnet:{n:'Booty Magnet',d:'Booties attract.'},
 laundry:{n:'Laundry Day',d:'Endless undies. Fling them all.'},
 silicone:{n:'Silicone Valley',d:'Implants for everyone. Walk into people.'},
};
const MUT_POOL=['nolegs','rails','slosh','spill','bumpers','kegs','bomb','tilt','spin','shrink','big','reverse','goggles','jelly','cakeday','moon','gas','magnet','sit','balloon','goose','laundry','silicone'];
const CUPS=[];[1,-1].forEach(sg=>{[[390,-66],[390,0],[390,66],[328,-33],[328,33],[266,0]].forEach(([x,y])=>CUPS.push({t:'c',x:sg*x,y,r:30}))});
// n gaps in the wall, the first one centred at angle off, each hw radians to either side
const gapA=(n,off,hw)=>(x,y)=>{const s=TAU/n,a=((Math.atan2(y,x)-off)%s+s)%s;return Math.min(a,s-a)<hw};
const curveP=(a,c,b,n)=>Array.from({length:n},(_,i)=>{const t=(i+1)/n,u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
const PANTS=[[-430,-205],[430,-205],[448,-85],...curveP([448,-85],[170,-60],[125,215],9),[-125,215],...curveP([-125,215],[-170,-60],[-448,-85],9)];
const MAPS={
 round:{n:'The Round Table',solids:[{t:'c',x:0,y:0,r:290}],holes:[],ext:300,rim:'#4a2810',open:gapA(4,Math.PI/4,.34),wc:'#ff7ab8'},
 counter:{n:'The Bar Counter',solids:[{t:'s',x:0,y:0,w:920,h:280}],holes:[],ext:470,rim:'#d4a84a',noMut:['spin'],open:(x,y)=>Math.abs(x)>345||Math.abs(x)<60,wc:'#c0392b'},
 pong:{n:'Punch Pong',solids:[{t:'r',x:0,y:0,w:880,h:420}],holes:CUPS,ext:450,rim:'#f4efe4',noMut:['spin'],rare:1},
 coasters:{n:'Coaster Hop',solids:[{t:'c',x:0,y:0,r:182},{t:'c',x:-235,y:-120,r:138},{t:'c',x:235,y:-120,r:138},{t:'c',x:-235,y:120,r:138},{t:'c',x:235,y:120,r:138}],holes:[],ext:370,rim:'#8a5a2e',noMut:['rails'],open:(x,y)=>Math.abs(x)<100||Math.abs(x)>358,wc:'#e67e22'},
 donut:{n:'Jelly Donut',solids:[{t:'c',x:0,y:0,r:300}],holes:[],ext:310,rim:'#a8652a',bumps:[[0,0,50]],open:gapA(5,-Math.PI/2,.25),wc:'#a8652a'},
 pool:{n:'Pool Table',solids:[{t:'r',x:0,y:0,w:860,h:430}],holes:[[-430,-215],[0,-232],[430,-215],[-430,215],[0,232],[430,215]].map(q=>({t:'c',x:q[0],y:q[1],r:50})),ext:440,rim:'#5a2e12',noMut:['spin'],open:()=>false,wb:1.75,wc:'#2f9e5b'},
 dance:{n:'Dance Floor',solids:[{t:'r',x:0,y:0,w:760,h:250},{t:'r',x:0,y:0,w:270,h:560}],holes:[],ext:390,rim:'#2a1640',noMut:['rails'],open:(x,y)=>Math.abs(x)>372||(Math.abs(y)>272&&Math.abs(x)<75),wc:'#b14cff'},
 swiss:{n:'Swiss Cheese',solids:[{t:'c',x:0,y:0,r:300}],holes:[{t:'c',x:-140,y:-95,r:50},{t:'c',x:125,y:-140,r:40},{t:'c',x:160,y:105,r:56},{t:'c',x:-95,y:160,r:42},{t:'c',x:5,y:5,r:34},{t:'c',x:-215,y:60,r:30}],ext:310,rim:'#b98a1c',noMut:['spin'],rare:1},
 peach:{n:'The Big Peach',solids:[{t:'c',x:-122,y:8,r:205},{t:'c',x:122,y:8,r:205}],holes:[],ext:335,rim:'#b8452f',open:(x,y)=>Math.abs(x)>286||(y>0&&Math.abs(x)>60&&Math.abs(x)<150),inner:[[0,-148,0,-62],[0,68,0,160]],wc:'#ff8f6b'},
 cake:{n:'Layer Cake',solids:[{t:'c',x:0,y:0,r:300}],holes:[],ext:310,rim:'#fff6fa',noMut:['rails','shrink'],slices:8,core:122,wc:'#ff5fa8',open:(x,y)=>{const a=((Math.atan2(y,x)+TAU)%TAU)/TAU*8,f=a%1;return (a|0)%2===1||f<.09||f>.91}},
 bouncy:{n:'Bouncy House',solids:[{t:'r',x:0,y:0,w:800,h:430}],holes:[],ext:410,rim:'#2b6fd6',open:(x,y)=>Math.abs(x)>392?Math.abs(y)<80:Math.abs(x)<62,wb:2.05,wc:'#ffd23f',noMut:['spin','rails','bumpers'],bumps:[[-392,-207,36],[392,-207,36],[-392,207,36],[392,207,36],[-132,-215,30],[132,-215,30],[-132,215,30],[132,215,30],[0,0,34]]},
 pitch:{n:'The Pitch',solids:[{t:'r',x:0,y:0,w:900,h:430}],holes:[],ext:460,rim:'#ffffff',open:(x,y)=>Math.abs(x)>440&&Math.abs(y)<95,wc:'#f4f7ff',noMut:['spin','rails','tilt','shrink','bomb','kegs','slosh','goggles','reverse'],rare:1},
 hub:{n:'The Hub',solids:[{t:'r',x:0,y:0,w:1700,h:1000}],holes:[],ext:880,rim:'#4a2810',noMut:['rails'],rare:1,hub:1},
 donger:{n:'The Big Donger',solids:[{t:'c',x:-135,y:190,r:132},{t:'c',x:135,y:190,r:132},{t:'r',x:0,y:-55,w:210,h:470},{t:'c',x:0,y:-300,r:122}],holes:[],ext:430,rim:'#7a2f3f',noMut:['rails','spin'],rare:1},
 belt:{n:'The Keg Line',solids:[{t:'r',x:0,y:0,w:900,h:400}],holes:[],ext:460,rim:'#3a3f48',noMut:['spin','tilt'],open:(x,y)=>Math.abs(x)>442,wc:'#ffb400',belts:[{x:0,y:-112,w:900,h:150,vx:120},{x:0,y:112,w:900,h:150,vx:-120}]},
 ice:{n:'The Ice Bucket',solids:[{t:'c',x:0,y:0,r:300}],holes:[],ext:310,rim:'#7fb6d9',noMut:['spill'],ice:1,open:gapA(3,Math.PI/2,.4),wc:'#bfe6ff',grip:[{x:0,y:0,r:62},{x:-190,y:-120,r:44},{x:190,y:-120,r:44},{x:-190,y:125,r:44},{x:190,y:125,r:44}]},
 seesaw:{n:'The Seesaw',solids:[{t:'r',x:0,y:0,w:1000,h:240}],holes:[],ext:510,rim:'#5c3a1c',noMut:['spin','tilt','rails'],open:(x,y)=>Math.abs(x)>492||Math.abs(x)<70,wc:'#e0a458'},
 bridge:{n:'Two Tables',solids:[{t:'c',x:-280,y:0,r:175},{t:'c',x:280,y:0,r:175},{t:'s',x:0,y:0,w:420,h:130}],holes:[],ext:460,rim:'#4a2810',noMut:['rails','spin'],open:(x,y)=>Math.abs(x)>405||(Math.abs(x)<150&&Math.abs(y)>75),wc:'#ff7ab8'},
 truck:{n:'The Dump Truck',solids:[{t:'r',x:0,y:0,w:860,h:400}],holes:[],ext:440,rim:'#3a3f48',noMut:['spin','tilt'],open:(x,y)=>x>424||(x>-120&&x<30&&Math.abs(y)>190),wc:'#ffb400',pad:[150,0,0,0]},
 panties:{n:'Granny Panties',solids:[{t:'p',x:0,y:0,pts:PANTS}],holes:[],ext:455,rim:'#e7a6c4',noMut:['spin'],open:(x,y)=>y>-45&&y<140,wb:2,wc:'#ff9fc6'},
 bertha:{n:'Big Bertha',solids:[{t:'c',x:-155,y:50,r:190},{t:'c',x:155,y:50,r:190},{t:'r',x:0,y:-120,w:560,h:200}],holes:[],ext:360,rim:'#d98a68',noMut:['spin'],open:(x,y)=>y>85&&Math.abs(x)>70,wc:'#ffb99a'},
 throne:{n:'The Throne',solids:[{t:'p',x:0,y:0,pts:Array.from({length:44},(_,i)=>[Math.cos(i/44*TAU)*315,Math.sin(i/44*TAU)*235+15])},{t:'r',x:0,y:-215,w:440,h:110}],holes:[],ext:330,rim:'#9fb4c9',noMut:['spin','tilt'],open:(x,y)=>y>-120&&gapA(3,Math.PI/2,.36)(x,y),wc:'#dfe9f3'},
};
const MAP_TIPS={round:'',counter:'Long and skinny.',pong:'Mind the cups.',coasters:'Five coasters, one booty call.',donut:'The jelly bounces.',truck:'BEEP BEEP. Hang on.',panties:'Stretchy waistband. Mind the leg holes.',bertha:'She had beans.',throne:'Somebody will flush.',pool:'Sink them in the pockets.',dance:'Show off your moves.',bridge:'Fight for the plank.',donger:'Don\'t ask.',swiss:'Holey moley.',belt:'Mind the belts.',ice:'Only the coasters grip.',seesaw:'Too many on one end? Wheee.',peach:'Go through the crack.',cake:'Slices get served.',bouncy:'The walls bounce back.',pitch:'Bump the peach in the goal.'};
const MODES={
 classic:{n:'Last One Standing',d:'Two lives. Last booty on the table wins.'},
 teams:{n:'Tag Team 2v2',d:'2v2, two lives each. Friendly fire is on.'},
 happy:{n:'Happy Hour',d:'2:30 of respawns. +1 per KO.'},
 stock:{n:'Stock Brawl',d:'Lives each round. Last one left wins.'},
 draft:{n:'Sore Losers',d:'Lose a round, pick a power-up. They stack.'},
 koth:{n:'King of the Coaster',d:'Hold the gold coaster alone. First to 20.'},
 ball:{n:'Booty Ball',d:'Two teams. Bump the giant peach into the goal. First to 5.'},
 heist:{n:'Cake Heist',d:'Hold the golden cake to score. Bump the thief to steal it. First to 25.'},
 boss:{n:'Big Booty Boss',d:'Only the giant scores. Knock them in to become the giant. First to 20.'},
};
const PERKS={gut:['🍔','Heavy Bottom','Take less knockback'],punch:['💥','Haymaker','Bumps hit harder'],kicks:['👟','Fresh Kicks','Move faster'],quick:['⚡','Quick Charge','Charge faster'],ammo:['🩲','Spare Pair','+1 undies each life'],armor:['🛡️','Bouncer','Start rounds with a shield'],arm:['🎯','Rocket Arm','Faster throws'],
 martyr:['💣','Martyrdom','You explode when you fall'],wind:['👼','Second Wind','Saved from your first fall each round'],spite:['😤','Spite','Whoever KOs you gets stunned'],floaty:['🎈','Floaty','Hover over the edge before you fall'],iron:['🦾','Iron Stomach','Never burp from charging'],uno:['🔄','Uno Reverse','Parries launch them way harder'],last:['🩸','Last Stand','Stronger when 2 are left'],sugar:['🍰','Sugar Rush','Start every round with half a cake'],after:['🌋','Aftershock','Your quake hits twice'],steel:['🍑','Buns of Steel','Hits from behind bounce off you']};
const PKEYS=Object.keys(PERKS);function pk(p,k,m){const n=p&&p.pk&&p.pk[k];return n?Math.pow(m,n):1}
function givePerk(p,k){if(!PERKS[k])return;p.pk=p.pk||{};p.pk[k]=(p.pk[k]||0)+1;p.pks=(p.pks||'')+PERKS[k][0];if(S.offers)delete S.offers[p.id];ev('meme',{t:PERKS[k][0]+' '+PERKS[k][1].toUpperCase(),x:p.x|0,y:p.y|0})}
function draftDone(){const o=S.offers||{};for(const id in o){const p=P(id);if(!p){delete o[id];continue}if((p.bot&&S.pt>1.2+Math.random())||S.pt>=15)givePerk(p,pick(o[id]))}return Object.keys(o).length===0&&S.pt>3}
const TEAMS=[{n:'Team Peach',c:'#ffb14a'},{n:'Team Plum',c:'#a04be0'}];
function inShape(s,x,y){if(s.t==='p'){let q=false;const P=s.pts;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])q=!q}return q}const dx=x-s.x,dy=y-s.y;if(s.t==='c')return dx*dx+dy*dy<=s.r*s.r;if(s.t==='r')return Math.abs(dx)<=s.w/2&&Math.abs(dy)<=s.h/2;
 const hw=s.w/2-s.h/2,cx=clamp(dx,-hw,hw);return (dx-cx)*(dx-cx)+dy*dy<=(s.h/2)*(s.h/2)}
function toLocal(x,y,st){const sc=st.arenaR/BASE_R,c=Math.cos(-st.rot),sn=Math.sin(-st.rot),dx=x-CX,dy=y-CY;return [(dx*c-dy*sn)/sc,(dx*sn+dy*c)/sc]}
function toWorld(lx,ly,st){const sc=st.arenaR/BASE_R,c=Math.cos(st.rot),sn=Math.sin(st.rot);return [CX+(lx*c-ly*sn)*sc,CY+(lx*sn+ly*c)*sc]}
