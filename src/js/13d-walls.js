// 13d-walls.js: permanent walls (the padded edges) and the map tricks: the dump truck tips, the throne flushes, Big Bertha farts
// A map with `open:(x,y)=>bool` has a wall along its whole edge except where open() is true. `inner` adds walls inside the map: [x1,y1,x2,y2].
// `wb` is how hard a wall bounces you (1 = stop dead, 2 = straight back). Walls fall down in sudden death, so a round always ends.
const WALLC={};
function mapWalls(id){if(WALLC[id])return WALLC[id];const m=MAPS[id]||{},ch=[];
 if(m.open)for(const q of m.solids){const P=boundaryPts(q,0,22),N=P.length,ok=P.map(p=>onLocal(m,p[0]-p[2]*14,p[1]-p[3]*14)&&!onLocal(m,p[0]+p[2]*14,p[1]+p[3]*14)&&!m.open(p[0],p[1]));
  let st=ok.findIndex((v,i)=>v&&!ok[(i+N-1)%N]);const loop=st<0;if(loop){if(!ok[0])continue;st=0}let cur=null;const end=()=>{if(cur&&cur.length>1)ch.push(cur);cur=null};
  for(let k=0;k<N+(loop?1:0);k++){const i=(st+k)%N,p=P[i];if(!ok[i]){end();continue}(cur=cur||[]).push([p[0]-p[2]*9,p[1]-p[3]*9])}end()}
 for(const l of m.inner||[])ch.push([[l[0],l[1]],[l[2],l[3]]]);
 const segs=[];for(const c of ch)for(let i=1;i<c.length;i++)segs.push([c[i-1][0],c[i-1][1],c[i][0],c[i][1]]);return WALLC[id]={ch,segs}}
function wallsUp(st){const m=MAPS[st.map];return !!(m&&(m.open||m.inner)&&!st.sudden)}
// on the cake a wall falls off with its slice
const goneKey=st=>st.gone?st.gone.map(g=>g<0?1:0).join(''):'',wallGone=(st,p)=>{const m=MAPS[st.map];return !!(m&&m.slices&&st.gone&&st.gone[sliceAt(p[0],p[1],m)]<0)};
let wlK='',wlL=[];function worldWalls(st){st=st||S;if(!wallsUp(st))return [];const k=st.map+(+st.arenaR).toFixed(1)+'|'+(st.rot||0).toFixed(3)+goneKey(st);if(wlK!==k){wlK=k;wlL=mapWalls(st.map).segs.filter(q=>!wallGone(st,q)).map(q=>{const a=toWorld(q[0],q[1],st),b=toWorld(q[2],q[3],st);return {ax:a[0],ay:a[1],bx:b[0],by:b[1]}})}return wlL}
function nearInner(x,y,d){const m=MAPS[S.map];if(!m||!m.inner||S.sudden)return false;return m.inner.some(l=>{const a=toWorld(l[0],l[1],S),b=toWorld(l[2],l[3],S);return segDist(x,y,{ax:a[0],ay:a[1],bx:b[0],by:b[1]})[0]<d})}
function wallHit(p){const e=(MAPS[S.map]||{}).wb||1.5,WL=worldWalls(),ox=p.wx==null||hyp(p.x-p.wx,p.y-p.wy)>140?p.x:p.wx,oy=ox===p.x?p.y:p.wy;for(const w of WL){let [d0,qx,qy]=segDist(p.x,p.y,w);const rr=p.r+8,cr=(ox!==p.x||oy!==p.y)&&segCross(ox,oy,p.x,p.y,w);if(d0>=rr&&!cr)continue;let dx=p.x-qx,dy=p.y-qy,d=d0;if(cr){dx=-dx;dy=-dy}if(d<.01){dx=CX-p.x;dy=CY-p.y;d=hyp(dx,dy)||1}
  const nx=dx/d,ny=dy/d;p.x=qx+nx*rr;p.y=qy+ny*rr;const vn=p.vx*nx+p.vy*ny;if(vn>=0)continue;p.vx-=e*vn*nx;p.vy-=e*vn*ny;const imp=-vn;if(p.dash>0&&imp>240)p.dash=Math.min(p.dash,.05);
  if(imp>190&&S.t-(p.wlT||-9)>.14){p.wlT=S.t;ev('wall',{id:p.id,x:qx|0,y:qy|0,s:r2(Math.min(1.5,imp/650))})}}p.wx=p.x;p.wy=p.y}
// how long until sudden death, and how many lives a round gives you, by mode
const suddenT=st=>({stock:110})[st.mode]||80;
const nLives=st=>({stock:st.lives||3,classic:2,teams:2,draft:2})[st.mode]||1;
// ---- map tricks: a warning, then the trick. S.gw = warning time left, S.ga = trick time left
const GIM={truck:{ev:[7,10],w:1.6,a:2.3},throne:{ev:[7,10],w:1.4,a:1.9},bertha:{ev:[6,9],w:1.5,a:.5}};
function gimReset(){S.gt=rnd(5,7);S.gw=S.ga=0}
function gimStep(dt){const g=GIM[S.map];if(!g)return;
 if(S.ga>0){S.ga=Math.max(0,S.ga-dt);const u=Math.sin(Math.PI*clamp(1-S.ga/g.a,0,1));if(S.map==='truck')S.gx=1300*u;else if(S.map==='throne')S.rotV=1.7*u;if(S.ga<=0){S.gx=S.gy=0;S.rotV=0;S.gt=rnd(...g.ev)}}
 else if(S.gw>0){S.gw=Math.max(0,S.gw-dt);if(S.gw<=0){S.ga=g.a;const w=toWorld(0,150,S);ev('gim',{m:S.map,x:w[0]|0,y:w[1]|0});if(S.map==='bertha')berthaFart(w)}}
 else if((S.gt-=dt)<=0){S.gw=g.w;ev('gimw',{m:S.map})}}
function berthaFart(w){for(const p of alive()){if(p.air>0||p.hand>0||p.inv>0)continue;const dx=p.x-w[0],dy=p.y-w[1],d=hyp(dx,dy)||1;if(d>430)continue;const f=((1-d/430)*620+170)*slosh(p);p.vx+=dx/d*f;p.vy+=dy/d*f;p.stun=Math.max(p.stun,.22)}
 for(let i=0;i<6;i++)S.gas.push([w[0]+rnd(-75,75)|0,w[1]+rnd(-55,25)|0,-.6,50,null])}
