// 05b-options.js: player options (screen shake, flashes, colour-blind shapes, key bindings). The Settings panel that edits them is 31b-options.js.
const SHK=[0,.4,1];let shakeLv=store.get('shake',matchMedia('(prefers-reduced-motion: reduce)').matches?1:2),flashOn=store.get('flash',true)?1:0,cbOn=store.get('cb',false)?1:0;
let ringOn=store.get('ring',false)?1:0,ringAll=store.get('ringAll',false)?1:0,glowOn=store.get('glow',false)?1:0,arrowOn=store.get('arrow',false)?1:0; // finding yourself: all off by default
const CBS=['●','■','▲','◆','★','✚','♥','⬟']; // colour-blind mode: one shape per player colour, shown before the name
// Keyboard bindings. The old extra keys (arrows, J/K/L, Enter, right Shift) still work unless one is rebound as a main key.
const KEYDEF={up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',bump:'Space',parry:'ShiftLeft',throw:'KeyF'};
const keyName=c=>c.replace(/^Key|^Digit/,'').replace(/^(Shift|Control|Alt|Meta)(Left|Right)$/,(m,a,b)=>(b==='Right'?'Right ':'')+a).replace(/^Arrow/,'Arrow ');
let KB=Object.assign({},KEYDEF,store.get('keys',{})),KBU=new Set(Object.values(KB));const altKey=c=>!KBU.has(c)&&keys[c];
