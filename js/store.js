/* MarTune kayıt katmanı: IndexedDB, olmazsa localStorage. Sunucu yok. */
(function(g){
const DEF={inst:'gitar',klShow:'yazili',udOff:0,snap:true,a4:440,zoom:1,speed:18,udTune:['C#2','F#2','B2','E3','A3','D4'],bpm:90,usul:'4/4',v1:false,lastBackup:0};
const db={songs:{},prefs:{},sets:{},set:{...DEF}};let idb=null,mode='yok',ch=null;const LP='mt2:';
const KIND=['songs','prefs','sets'];
const req=r=>new Promise((a,b)=>{r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)});
const LS={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{localStorage.setItem(k,v)},del:k=>localStorage.removeItem(k)};
async function open(){const r=indexedDB.open('martune2',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');return req(r)}
async function load(){for(const k of KIND)db[k]={};db.set={...DEF};const put=(k,v)=>{if(k=='set')db.set={...DEF,...v};else{const i=k.indexOf('/');if(KIND.includes(k.slice(0,i)))db[k.slice(0,i)][k.slice(i+1)]=v}};
 if(idb){const s=idb.transaction('kv').objectStore('kv'),[ks,vs]=await Promise.all([req(s.getAllKeys()),req(s.getAll())]);ks.forEach((k,i)=>put(k,vs[i]))}
 else if(mode=='localStorage')for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(LP))try{put(k.slice(LP.length),JSON.parse(LS.get(k)))}catch{}}}
async function init(onChange){try{idb=await Promise.race([open(),new Promise((_,b)=>setTimeout(()=>b(Error('zaman')),4000))]);mode='IndexedDB'}catch{idb=null;try{LS.set('mt2?','1');LS.del('mt2?');mode='localStorage'}catch{mode='yok'}}
 await load();try{ch=new BroadcastChannel('martune');ch.onmessage=async()=>{await load();onChange?.()}}catch{}
 try{navigator.storage?.persist?.()}catch{}
 if(!db.set.v1){const o=LS.get('ak-d');let n=0;if(o)try{const r=fromV1(JSON.parse(o));n=(await importData(r,'ustune')).songs+Object.keys(r.sets).length}catch{}const i=LS.get('ak-i');if(i)try{const v=JSON.parse(i);if(['gitar','klarnet','ud'].includes(v))db.set.inst=v}catch{}db.set.v1=true;await save('set');return{v1:n}}return{v1:0}}
/* Yazma hatası yutulmaz: çağıran kullanıcıya gösterir. */
async function write(ops){if(mode=='yok')throw Error('Bu tarayıcıda kalıcı kayıt kapalı.');
 if(idb){const t=idb.transaction('kv','readwrite'),s=t.objectStore('kv');for(const[k,v]of ops)v===undefined?s.delete(k):s.put(JSON.parse(JSON.stringify(v)),k);await new Promise((a,b)=>{t.oncomplete=a;t.onerror=t.onabort=()=>b(t.error||Error('kayıt'))})}
 else for(const[k,v]of ops)v===undefined?LS.del(LP+k):LS.set(LP+k,JSON.stringify(v));ch?.postMessage(1)}
const save=(k,id)=>write([k=='set'?['set',db.set]:[k+'/'+id,db[k][id]]]);
async function put(k,id,v){const o=db[k][id];db[k][id]=v;try{await save(k,id)}catch(e){o===undefined?delete db[k][id]:db[k][id]=o;throw e}}
async function del(k,id){const o=db[k][id];delete db[k][id];try{await write([[k+'/'+id,undefined]])}catch(e){db[k][id]=o;throw e}}
/* ---- doğrulama ---- */
const str=(v,n=200)=>typeof v=='string'?v.slice(0,n):typeof v=='number'?String(v):'',num=(v,a,b,d=0)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d},okId=i=>/^[\w-]{1,90}$/.test(i)&&i!='__proto__';
const url=u=>/^https?:\/\/\S+$/.test(u||'')?String(u).slice(0,500):'';
const cleanSong=s=>({t:str(s.t)||'Adsız',a:str(s.a),cats:(Array.isArray(s.cats)?s.cats:[]).filter(c=>g.Catalog.CATS[c]),key:g.Music.keyParse(s.key)?g.Music.fix(s.key):'',makam:str(s.makam,60),bpm:num(s.bpm,0,300),ritim:str(s.ritim,60),diff:Math.round(num(s.diff,0,3)),cp:str(s.cp,200000),tab:{gitar:str(s.tab?.gitar,200000),ud:str(s.tab?.ud,200000)},tabTon:str(s.tabTon,8),mel:str(s.mel,50000),melOff:num(s.melOff,0,11),src:str(s.src,300),url:url(s.url),ver:s.ver=='onayli'?'onayli':'bekliyor',verAt:num(s.verAt,0,1e15),arr:str(s.arr,20000),min:num(s.min,0,60,4)});
const ST=['calisilacak','calisiliyor','hazir'];
const cleanSet=s=>({name:str(s.name,80)||'Repertuar',note:str(s.note,5000),at:num(s.at,0,1e15),items:(Array.isArray(s.items)?s.items:[]).slice(0,500).filter(i=>i&&okId(i.song)).map((i,k)=>({id:okId(i.id)?i.id:'i'+k+Math.random().toString(36).slice(2,8),song:i.song,tr:Math.round(num(i.tr,-11,11)),capo:Math.round(num(i.capo,0,11)),st:ST.includes(i.st)?i.st:'calisilacak',note:str(i.note,5000),arr:str(i.arr,20000),min:num(i.min,0,60,4)}))});
const exportAll=()=>({app:'MarTune',tur:'yedek',surum:2,tarih:new Date().toISOString(),songs:db.songs,prefs:db.prefs,sets:db.sets,set:db.set});
const exportSet=id=>{const s=db.sets[id],songs={};for(const i of s.items)if(db.songs[i.song])songs[i.song]=db.songs[i.song];return{app:'MarTune',tur:'repertuar',surum:2,tarih:new Date().toISOString(),songs,prefs:{},sets:{[id]:s}}};
function fromV1(d){const cat={yeni:'y20',pop:'y00',tsm:'tsm',rock:'rock'},songs={},sets={},C=g.Catalog;
 for(const[id,s]of Object.entries(d.songs||{})){const b=C.by[id],sec=Array.isArray(s.sec)?s.sec:[];let cp=sec.map(x=>`{start_of_grid: ${x.n}}\n${(x.l||[]).map(l=>'| '+l+' |').join('\n')}\n{end_of_grid}`).join('\n');if(b?.cats.includes('tsm')&&!s.user)cp='';if(s.lyr)cp+=(cp?'\n':'')+s.lyr;
  songs[id]={...(b||{}),t:s.t,a:s.a,cats:b?b.cats:[cat[s.cat]||'y00'],key:(s.key||'')+(s.mode=='major'||s.mode=='hicaz'?'':'m'),makam:{nihavend:'Nihavend',hicaz:'Hicaz',kurdi:'Kürdi'}[s.mode]||b?.makam||'',cp,tab:{gitar:s.tab||''},ver:s.ok&&cp?'onayli':'bekliyor',src:s.user?'V1: grup girişi':b?.src||''}}
 const nm={ana:{name:'Ana repertuar'},...(d.lists||{})};for(const[l,v]of Object.entries(nm)){const it=Object.entries(d.items||{}).filter(([,i])=>i.list==l).sort((a,b)=>a[1].pos-b[1].pos);if(it.length||l!='ana')sets['v1-'+l]={name:v.name,items:it.map(([id,i])=>({id,song:i.song,tr:i.tr,note:i.note,min:i.min}))}}
 return{app:'MarTune',tur:'yedek',surum:2,songs,prefs:{},sets}}
const isV1=d=>d&&!d.app&&d.songs&&d.items&&d.lists;
/* how: birlestir (çakışmada benimki), ustune (çakışmada gelen), degistir (hepsini sil, yedeği yükle) */
async function importData(d,how){if(isV1(d))d=fromV1(d);if(!d||d.app!='MarTune'||typeof d.songs!='object'||typeof d.sets!='object')throw Error('Bu dosya bir MarTune yedeği ya da repertuarı değil.');
 if(d.surum>2)throw Error('Bu dosya daha yeni bir MarTune sürümünden.');const ops=[],r={songs:0,sets:0,skip:0};
 if(how=='degistir')for(const k of KIND)for(const id in db[k])ops.push([k+'/'+id,undefined]);const have=(k,id)=>how!='degistir'&&db[k][id];
 const C=g.Catalog,icerik=d.tur=='icerik',mp={};r.match=0;
 for(const[i0,s]of Object.entries(d.songs||{})){if(!okId(i0)||!s)continue;let id=i0;const v=cleanSong(s);
  if(icerik){v.t=C.cleanT(v.t);if(!C.by[id])id=C.match(v.t,v.a)||id;const b=C.by[id];if(mp[id]){r.skip++;continue}mp[id]=1;if(b){r.match++;v.t=b.t;v.a=b.a||v.a;v.cats=[...new Set([...b.cats,...v.cats])];if(!v.makam)v.makam=b.makam}if(!v.cats.length)v.cats=[C.CATS.arsiv?'arsiv':Object.keys(C.CATS)[0]];const nk=C.slug(v.t)+'|'+C.slug(v.a);if(mp['#'+nk])v.t+=' (2. sürüm)';mp['#'+nk]=1}if(have('songs',id)&&how=='birlestir'){if(JSON.stringify(have('songs',id))!=JSON.stringify(v))r.skip++;continue}ops.push(['songs/'+id,v]);r.songs++}
 for(const[id,s]of Object.entries(d.sets||{})){if(!okId(id)||!s)continue;const v=cleanSet(s);let k=id;if(have('sets',id)&&how=='birlestir'){if(JSON.stringify(db.sets[id])==JSON.stringify(v))continue;k=id.slice(0,60)+'-'+Date.now().toString(36);v.name=(v.name+' (gelen)').slice(0,80)}ops.push(['sets/'+k,v]);r.sets++}
 for(const[id,p]of Object.entries(d.prefs||{}))if(okId(id)&&p&&!(have('prefs',id)&&how=='birlestir'))ops.push(['prefs/'+id,{tr:Math.round(num(p.tr,-11,11)),capo:Math.round(num(p.capo,0,11))}]);
 if(how=='degistir'&&d.set){const q=d.set,n={...DEF,...db.set};if(['gitar','klarnet','ud'].includes(q.inst))n.inst=q.inst;n.udOff=Math.round(num(q.udOff,0,11));n.a4=num(q.a4,415,466,440);if(Array.isArray(q.udTune)&&q.udTune.length==6&&q.udTune.every(x=>g.Music.midi(x)))n.udTune=q.udTune;ops.push(['set',n])}
 await write(ops);await load();return r}
g.Store={db,init,save,put,del,exportAll,exportSet,importData,fromV1,isV1,cleanSong,cleanSet,get mode(){return mode}};
})(self);
