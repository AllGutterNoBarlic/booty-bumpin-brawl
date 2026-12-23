// 05-settings.js: saved settings (store / localStorage) and your profile
// ============================================================ settings (local)
const store={get(k,d){try{const v=localStorage.getItem('booty_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('booty_'+k,JSON.stringify(v))}catch(e){}}};
let me={name:store.get('name',pick(['Bodacious Bo','Cheeky Charlie','Wobbly Wes','Big Buns','Tushie Tina','Rumpelstiltskin'])),color:store.get('color',ri(0,7)),hat:store.get('hat',ri(0,7)),fc:store.get('fc',0),bk:store.get('bk',0),bt:store.get('bt',ri(0,3)),tag:cleanTag(store.get('tag','')),ic:store.get('ic',0)};
let muted=store.get('muted',false), voiceOn=store.get('voice',true), vol=store.get('vol',80), musVol=store.get('musvol',60);

