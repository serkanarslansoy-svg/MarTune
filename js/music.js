/* MarTune müzik motoru: arayüzden bağımsız, Node ile test edilir. */
(function(g){
const SH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],FL=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const LET='CDEFGAB',LPC=[0,2,4,5,7,9,11],TRN={C:'Do',D:'Re',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
const mod=(n,m=12)=>((n%m)+m)%m,fix=s=>String(s).replace(/♯/g,'#').replace(/♭/g,'b');
const pc=n=>mod(LPC[LET.indexOf(n[0])]+(n[1]=='#'?1:n[1]=='b'?-1:0));
const pretty=s=>String(s).replace(/([A-G])#/g,'$1♯').replace(/([A-G])b/g,'$1♭');
const tr=n=>TRN[n[0]]+(n[1]=='#'?'♯':n[1]=='b'?'♭':'');
/* ---- akor ---- [yarım ses, harf adımı]; o: atlanabilir aralıklar */
const Q={'':{i:[[0,0],[4,2],[7,4]]},m:{i:[[0,0],[3,2],[7,4]]},7:{i:[[0,0],[4,2],[7,4],[10,6]],o:[7]},m7:{i:[[0,0],[3,2],[7,4],[10,6]],o:[7]},maj7:{i:[[0,0],[4,2],[7,4],[11,6]],o:[7]},mMaj7:{i:[[0,0],[3,2],[7,4],[11,6]],o:[7]},
6:{i:[[0,0],[4,2],[7,4],[9,5]],o:[7]},m6:{i:[[0,0],[3,2],[7,4],[9,5]],o:[7]},'6/9':{i:[[0,0],[4,2],[7,4],[9,5],[2,1]],o:[7]},9:{i:[[0,0],[4,2],[7,4],[10,6],[2,1]],o:[7]},m9:{i:[[0,0],[3,2],[7,4],[10,6],[2,1]],o:[7]},maj9:{i:[[0,0],[4,2],[7,4],[11,6],[2,1]],o:[7]},
add9:{i:[[0,0],[4,2],[7,4],[2,1]]},madd9:{i:[[0,0],[3,2],[7,4],[2,1]]},sus2:{i:[[0,0],[2,1],[7,4]]},sus4:{i:[[0,0],[5,3],[7,4]]},'7sus4':{i:[[0,0],[5,3],[7,4],[10,6]],o:[7]},
dim:{i:[[0,0],[3,2],[6,4]]},dim7:{i:[[0,0],[3,2],[6,4],[9,6]]},m7b5:{i:[[0,0],[3,2],[6,4],[10,6]]},aug:{i:[[0,0],[4,2],[8,4]]},aug7:{i:[[0,0],[4,2],[8,4],[10,6]]},'7b5':{i:[[0,0],[4,2],[6,4],[10,6]]},'7b9':{i:[[0,0],[4,2],[7,4],[10,6],[1,1]],o:[7]},'7#9':{i:[[0,0],[4,2],[7,4],[10,6],[3,1]],o:[7]},
5:{i:[[0,0],[7,4]]},11:{i:[[0,0],[4,2],[7,4],[10,6],[2,1],[5,3]],o:[4,7,2]},m11:{i:[[0,0],[3,2],[7,4],[10,6],[2,1],[5,3]],o:[7,2]},13:{i:[[0,0],[4,2],[7,4],[10,6],[2,1],[9,5]],o:[7,2]}};
const AL={M:'',maj:'',min:'m',mi:'m','-':'m',M7:'maj7',Maj7:'maj7','Δ':'maj7','Δ7':'maj7',ma7:'maj7',min7:'m7',mi7:'m7','-7':'m7',dom7:'7','m(maj7)':'mMaj7',mM7:'mMaj7',mmaj7:'mMaj7',min6:'m6',min9:'m9',M9:'maj9','7sus':'7sus4',sus:'sus4',add2:'add9','m(add9)':'madd9','°':'dim',o:'dim','°7':'dim7',o7:'dim7','ø':'m7b5','ø7':'m7b5','m7-5':'m7b5','m7(b5)':'m7b5',min7b5:'m7b5','+':'aug','(#5)':'aug','+7':'aug7','7#5':'aug7','7+':'aug7','7(#5)':'aug7','7(b9)':'7b9','7-9':'7b9','7(#9)':'7#9','7+9':'7#9','7(b5)':'7b5','7-5':'7b5','(add9)':'add9','69':'6/9'};
function parse(c){c=fix(c).trim();const m=/^([A-G])([#b]?)((?:6\/9)|[^\/\s]*)(?:\/([A-G])([#b]?))?$/.exec(c);if(!m)return null;
 const raw=m[3],q=raw in Q?raw:raw in AL?AL[raw]:null;
 if(q===null&&!/^(?:m|maj|min|M|dim|aug|sus|add|alt|no|omit|[\d#b+\-°øΔ(),])+$/.test(raw))return null;
 return{root:m[1]+m[2],raw,q,bass:m[4]?m[4]+(m[5]||''):null}}
const isChord=c=>!!parse(c);
const flatKey=k=>{const m=/^([A-G][#b]?)(m?)/.exec(fix(k||'C'));if(!m)return false;return[5,10,3,8,1].includes(mod(pc(m[1])+(m[2]?3:0)))};
const name=(p,f)=>(f?FL:SH)[mod(p)];
function transpose(c,n,flat){const x=parse(c);if(!x)return c;if(!mod(n)&&flat===undefined)return fix(c);return name(pc(x.root)+n,flat)+x.raw+(x.bass?'/'+name(pc(x.bass)+n,flat):'')}
const keyParse=k=>{const m=/^([A-G][#b]?)(m?)$/.exec(fix(k||'').trim());return m?{root:m[1],minor:!!m[2]}:null};
function keyMove(k,n){const x=keyParse(k);if(!x)return'';const p=mod(pc(x.root)+n),f=[5,10,3,8,1].includes(mod(p+(x.minor?3:0)));return name(p,f)+(x.minor?'m':'')}
/* Tona göre yazım: kök harfi, tonun kaydığı harf kadar kayar; Bb hep Bb mantığıyla kalır. */
function moveIn(c,n,key){const x=parse(c);if(!x)return c;if(!mod(n))return fix(c);const k=keyParse(key),to=k&&keyParse(keyMove(key,n)),fl=to&&flatKey(keyMove(key,n));if(!to)return transpose(c,n,[1,3,5,8,10].includes(mod(n)));
 const st=mod(LET.indexOf(to.root[0])-LET.indexOf(k.root[0]),7),one=r=>{const p=mod(pc(r)+n),L=(LET.indexOf(r[0])+st)%7;let d=mod(p-LPC[L]);if(d>6)d-=12;const s=LET[L]+(d==1?'#':d==-1?'b':'');return Math.abs(d)>1||['E#','B#','Cb','Fb'].includes(s)?name(p,fl):s};return one(x.root)+x.raw+(x.bass?'/'+one(x.bass):'')}
function spell(root,iv){const l=LET.indexOf(root[0]),b=pc(root);return iv.map(([s,st])=>{const L=(l+st)%7;let d=mod(b+s-LPC[L]);if(d>6)d-=12;return LET[L]+(d>0?'#'.repeat(d):'b'.repeat(-d))})}
const trLong=n=>TRN[n[0]]+n.slice(1).replace(/#/g,'♯').replace(/b/g,'♭');
function tones(c){const x=parse(c);if(!x||x.q===null)return null;const t=spell(x.root,Q[x.q].i);if(x.bass&&!t.some(n=>pc2(n)==pc(x.bass)))t.unshift(x.bass);return t}
const pc2=n=>mod(LPC[LET.indexOf(n[0])]+(n.match(/#/g)||[]).length-(n.slice(1).match(/b/g)||[]).length);
/* ---- gitar basışları: her basış seslerinden doğrulanır ---- */
const GT=[40,45,50,55,59,64];
const STD={C:'x32010',D:'xx0232',E:'022100',F:'133211',G:'320003',A:'x02220',B:'x24442',Am:'x02210',Bm:'x24432',Cm:'x35543',Dm:'xx0231',Em:'022000',Fm:'133111',Gm:'355333','F#':'244322','F#m':'244222','C#m':'x46654','G#m':'466444',Bb:'x13331',Eb:'x68886',Ab:'466544',Db:'x46664',C7:'x32310',D7:'xx0212',E7:'020100',F7:'131211',G7:'320001',A7:'x02020',B7:'x21202',Am7:'x02010',Bm7:'x24232',Dm7:'xx0211',Em7:'022030',Cmaj7:'x32000',Dmaj7:'xx0222',Emaj7:'021100',Fmaj7:'xx3210',Gmaj7:'320002',Amaj7:'x02120',Dsus4:'xx0233',Dsus2:'xx0230',Asus4:'x02230',Asus2:'x02200',Esus4:'022200',Gsus4:'320013','G/B':'x20003','C/E':'032010','C/G':'332010','D/F#':'200232','Am/G':'302210','Am/E':'002210','A/C#':'x42220','E/G#':'422100','F/A':'x03211','F/C':'x33211','Em/D':'xx0000','G/D':'xx0003'};
const ST=Object.fromEntries(Object.entries(STD).map(([k,v])=>{const x=parse(k);return[pc(x.root)+'|'+x.q+'|'+(x.bass?pc(x.bass):''),[...v].map(f=>f=='x'?-1:+f)]}));
const soundOf=(f,capo=0)=>f.map((v,i)=>v<0?null:GT[i]+v+capo).filter(v=>v!==null);
function verify(c,f){const x=parse(c);if(!x||x.q===null)return false;const r=pc(x.root),all=Q[x.q].i.map(([s])=>mod(r+s)),opt=(Q[x.q].o||[]).map(s=>mod(r+s)),b=x.bass?pc(x.bass):r,s=soundOf(f);if(s.length<3)return false;
 const set=new Set(s.map(v=>mod(v)));if(mod(s[0])!=b||Math.min(...s)!=s[0])return false;for(const p of set)if(!all.includes(p)&&p!=b)return false;return all.every(p=>set.has(p)||opt.includes(p))}
function fingers(f){const on=f.filter(v=>v>0);if(!on.length)return{n:0,bar:0};const lo=Math.min(...on),idx=f.map((v,i)=>v==lo?i:-1).filter(i=>i>=0);
 if(idx.length>1&&on.length>3){const a=idx[0],z=5;if(!f.slice(a,z+1).some(v=>v==0))return{n:1+on.filter(v=>v>lo).length,bar:lo,from:a};
  const e=idx.at(-1);if(idx.length>1&&!f.slice(a,e+1).some(v=>v==0)&&e-a<=2&&on.length>4)return{n:1+on.filter(v=>v>lo).length,bar:lo,from:a,to:e}}return{n:on.length,bar:0}}
const cache={};
function voicings(c){const x=parse(c);if(!x||x.q===null)return[];const r=pc(x.root),key=r+'|'+x.q+'|'+(x.bass?pc(x.bass):'');if(cache[key])return cache[key];
 const all=Q[x.q].i.map(([s])=>mod(r+s)),b=x.bass?pc(x.bass):r,ok=new Set([...all,b]),seen=new Set,out=[],cn=name(r)+(x.raw===undefined?'':x.q)+(x.bass?'/'+name(b):'');
 const push=(f,std)=>{const k=f.join();if(seen.has(k))return;seen.add(k);if(!verify(cn,f))return;const fg=fingers(f);if(fg.n>4)return;const on=f.filter(v=>v>0),hi=Math.max(0,...on),lo=on.length?Math.min(...on):0,a=f.findIndex(v=>v>=0),z=f.length-1-[...f].reverse().findIndex(v=>v>=0),inn=f.slice(a,z+1).filter(v=>v<0).length,mu=f.filter(v=>v<0).length;
  if(inn>1||(!std&&mu>2&&x.q!='5'&&all.length>3)||(!std&&mu>3)||(!std&&f.length-mu<4&&x.q!='5'))return;
  out.push({f,bar:fg.bar,from:fg.from,to:fg.to??5,n:fg.n,cost:fg.n+(fg.bar?2.5:0)+hi*.35+inn*3+mu*.7+(hi-lo)*.5-f.filter(v=>v==0).length*.3-(std?20:0),std:!!std})};
 if(ST[key])push(ST[key],true);
 for(let p=1;p<=10;p++){const o=GT.map(s=>{const a=[-1];if(ok.has(mod(s)))a.push(0);for(let k=p;k<p+4;k++)if(ok.has(mod(s+k)))a.push(k);return a});
  const rec=(i,f)=>{if(i==6){push(f.slice());return}for(const v of o[i]){if(v>=0&&f.every(q=>q<0)&&mod(GT[i]+v)!=b)continue;f.push(v);rec(i+1,f);f.pop()}};rec(0,[])}
 out.sort((a,b)=>a.cost-b.cost);return cache[key]=out.slice(0,6)}
const hard=c=>{const v=voicings(c)[0];if(!v)return 3;return v.bar?1.6+(v.bar>4?.3:0):v.n>3||Math.max(...v.f)>4?.5:0};
function bestCapo(chords,shift){const u=[...new Set(chords)];if(!u.length)return 0;let best=[1e9,0];for(let c=0;c<=7;c++){const s=u.reduce((a,x)=>a+hard(transpose(x,shift-c,false)),0)+c*.12;if(s<best[0]-1e-9)best=[s,c]}return best[1]}
const difficulty=chords=>{const u=[...new Set(chords)];if(!u.length)return 0;const b=u.filter(c=>hard(c)>=1.5).length,x=u.filter(c=>{const p=parse(c);return p&&!['','m','7'].includes(p.q)}).length;return b==0&&x<2&&u.length<6?1:b<=2&&x<5?2:3};
/* ---- ChordPro ---- */
const SEC={chorus:'Nakarat',verse:'Kıta',bridge:'Köprü',grid:'',tab:'TAB'};
function parsePro(t){const meta={},sec=[];let cur=null;const open=(type,n)=>{cur={type,n,lines:[]};sec.push(cur)},need=()=>cur||open('verse','');
 for(const raw of String(t||'').replace(/\r/g,'').split('\n')){const d=/^\s*\{\s*([a-zA-Z_]+)\s*(?:[:\s]\s*(.*?))?\s*\}\s*$/.exec(raw);
  if(d){const k=d[1].toLowerCase(),v=(d[2]||'').replace(/^label="?(.*?)"?$/,'$1');let m;
   if(m=/^(?:start_of_|so)(chorus|verse|bridge|grid|tab|c|v|b|g|t)$/.exec(k)){const ty={c:'chorus',v:'verse',b:'bridge',g:'grid',t:'tab'}[m[1]]||m[1];open(ty,v||SEC[ty])}
   else if(/^(end_of_|eo)/.test(k))cur=null;
   else if(['c','comment','ci','comment_italic','cb','comment_box'].includes(k)){if(cur&&cur.type!='grid'&&cur.lines.length)need(),cur.lines.push({note:v});else open('verse',v)}
   else meta[{t:'title',st:'subtitle',su:'subtitle'}[k]||k]=v;continue}
  if(/^\s*#/.test(raw)&&cur?.type!='tab')continue;
  const h=/^\s*\[([^\]]+)\]\s*:?\s*$/.exec(raw);
  if(h&&!isChord(h[1])&&cur?.type!='tab'){open('verse',h[1]);continue}
  if(!raw.trim()){if(cur?.bare&&!cur.lines.length)cur=null;else if(cur&&cur.type=='tab')cur.lines.push({raw});else if(cur&&cur.lines.length)cur.lines.push({gap:1});continue}
  const bh=/^\s*(nakarat|giriş|intro|solo|ara solo|ara|köprü|kıta|outro|bitiş|refrain)(?:\s+\d)?\s*:?\s*(\(?(?:x\s?\d+|\d+\s?(?:x|kez))\)?)?\s*$/i.exec(raw);
  if(bh&&cur?.type!='tab'&&cur?.type!='grid'){open(/^(nakarat|refrain)/i.test(raw.trim())?'chorus':'verse',raw.trim().replace(/\s*:\s*/,' ').replace(/\s+/g,' ').trim());cur.bare=true;continue}
  need();if(cur.type=='tab')cur.lines.push({raw});
  else if(cur.type=='grid'||/^\s*\|.*\|\s*$/.test(raw))cur.lines.push({bars:raw.trim().replace(/^\|+:?|:?\|+$/g,'').split('|').map(b=>b.trim().split(/\s+/).filter(x=>x&&x!='.'))});
  else cur.lines.push({seg:looseLine(raw)||segs(raw)})}
 for(const s of sec)while(s.lines.at(-1)?.gap)s.lines.pop();return{meta,sec:sec.filter(s=>s.lines.length||s.n)}}
/* Köşeli parantezsiz kalmış akor satırı: en az iki akor ya da akor + tekrar işareti */
function looseLine(l){if(l.includes('['))return null;const t=l.trim().split(/\s+/),c=t.filter(isChord).length,r=t.filter(x=>/^(\(?(x\d+|\d+x)\)?|N\.|\||-)$/i.test(x)).length;return c&&c+r==t.length&&t.length>1?t.map((x,i)=>isChord(x)?[x,' ']:['',x+' ']):null}
/* Yaklaşık hizalı kaynak: kelime ortasına düşen akoru o kelimenin başına alır (yalnızca gösterim). */
function snap(sg){const o=sg.map(x=>x.slice());for(let i=1;i<o.length;i++){if(!o[i][0])continue;const ld=/^\s+(?=\S)/.exec(o[i][1]);if(ld){o[i-1][1]+=ld[0];o[i][1]=o[i][1].slice(ld[0].length);continue}if(!/^\S/.test(o[i][1]))continue;const m=/\S+$/.exec(o[i-1][1]);if(m){o[i-1][1]=o[i-1][1].slice(0,m.index);o[i][1]=m[0]+o[i][1]}}return o}
const isMid=p=>p.sec.some(s=>s.lines.some(l=>l.seg&&l.seg.some(([c,t],i)=>c&&i&&/^\S/.test(t)&&/\S$/.test(l.seg[i-1][1]))));
function segs(l){const o=[];let i=0,ch='';const re=/\[([^\]]*)\]/g;let m;while(m=re.exec(l)){if(m.index>i||ch)o.push([ch,l.slice(i,m.index)]);ch=m[1];i=re.lastIndex}if(i<l.length||ch)o.push([ch,l.slice(i)]);return o}
const chordsOf=p=>{const o=[];for(const s of p.sec)for(const l of s.lines){if(l.bars)l.bars.flat().forEach(c=>isChord(c)&&o.push(c));if(l.seg)l.seg.forEach(([c])=>c&&isChord(c)&&o.push(c))}return o};
const badChords=p=>{const o=[];for(const s of p.sec)for(const l of s.lines){if(l.bars)l.bars.flat().forEach(c=>isChord(c)||/^(x\d+|%|-|N\.?C\.?|\d+x|:)$/i.test(c)||o.push(c));if(l.seg)l.seg.forEach(([c])=>c&&!isChord(c)&&!/^(N\.?C\.?|\*.*)$/i.test(c)&&o.push(c))}return[...new Set(o)]};
const hasLyrics=p=>p.sec.some(s=>s.lines.some(l=>l.seg&&l.seg.some(([,t])=>/[a-zçğıöşü]/i.test(t))));
const isChordLine=l=>{const t=l.trim().split(/\s+/).filter(Boolean);return t.length>0&&t.every(c=>isChord(c.replace(/^[(|]|[)|,]$/g,''))||/^(\||x\d|-)$/.test(c))&&t.some(c=>isChord(c.replace(/^[(|]|[)|,]$/g,'')))};
function fromOver(t){const L=String(t).replace(/\r/g,'').replace(/\t/g,'    ').split('\n'),o=[];for(let i=0;i<L.length;i++){const l=L[i];if(/^\s*[\[{]/.test(l)||!isChordLine(l)){o.push(l);continue}
  const n=L[i+1],cs=[...l.matchAll(/\S+/g)].map(m=>[m.index,m[0].replace(/^[(|]|[)|,]$/g,'')]).filter(([,c])=>isChord(c));
  if(n===undefined||!n.trim()||isChordLine(n)||/^\s*[\[{]/.test(n)){o.push(cs.map(([,c])=>`[${c}]`).join(' '));continue}
  let r='',p=0;const w=n.padEnd(cs.at(-1)[0]);for(const[x,c]of cs){r+=w.slice(p,x)+`[${c}]`;p=x}o.push(r+w.slice(p));i++}return o.join('\n')}
function guessKey(ch){if(!ch.length)return'';const cnt={};ch.forEach((c,i)=>{const x=parse(c);if(!x||x.q===null)return;const mn=/^(m|m7|m6|m9|mMaj7|madd9)$/.test(x.q),mj=/^(|maj7|6|add9)$/.test(x.q);if(!mn&&!mj)return;const k=x.root+(mn?'m':'');cnt[k]=(cnt[k]||0)+1+(i==0?1.5:0)+(i==ch.length-1?2:0)});return Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]?.[0]||''}
/* ---- melodi: 53 koma düzeni ---- */
const NC=[0,9,18,22,31,40,49],STEP=[[0,0],[1,4],[1,9],[2,13],[2,18],[3,22],[3,27],[4,31],[5,35],[5,40],[6,44],[6,49]];
const NRE=/^(do|re|mi|fa|sol|la|si|[A-G])((?:#|b)(?:[1-9])?)?([',]*)$/i,TL={do:0,re:1,mi:2,fa:3,sol:4,la:5,si:6};
function parseMel(t){return fix(t||'').split('\n').map(l=>l.trim().split(/\s+/).filter(Boolean).map(w=>{const m=NRE.exec(w.replace(/’/g,"'"));if(!m)return{txt:w};const k=m[1].toLowerCase(),L=k in TL?TL[k]:LET.indexOf(m[1].toUpperCase());let a=0,km=false;if(m[2]){const d=m[2][1];km=!!d&&!(d=='5'||d=='4')||false;a=(m[2][0]=='#'?1:-1)*(d?+d:5);if(d)km=true}
 return{L,o:(m[3].match(/'/g)||[]).length-(m[3].match(/,/g)||[]).length,a,km,w:!m[2]||!m[2][1]}}))}
const melHasKoma=M=>M.some(l=>l.some(n=>n.km));
/* semitone n: komalı ezgide yalnızca tam aralıklar (2,5,7,10) güvenle taşınır */
function melMove(M,n){const s=mod(n);if(melHasKoma(M)&&![0,2,5,7,10].includes(s))return null;const oct=Math.floor(n/12),[st,cm]=STEP[s];
 return M.map(l=>l.map(x=>{if('txt'in x)return x;let L=x.L+st,o=x.o+oct;if(L>6){L-=7;o++}
  if(x.w&&!melHasKoma(M)){const p=mod(LPC[x.L]+(x.a>0?1:x.a<0?-1:0)+s),f=x.a<0||(x.a==0&&[3,5,8,10].includes(s));let nm=name(p,f),L2=LET.indexOf(nm[0]),abs=LPC[x.L]+(x.a>0?1:x.a<0?-1:0)+12*x.o+n,o2=Math.floor((abs-(LPC[L2]+(nm[1]=='#'?1:nm[1]=='b'?-1:0)))/12+1e-9);return{L:L2,o:o2,a:nm[1]=='#'?5:nm[1]=='b'?-5:0,km:false,w:true}}
  let a=mod(NC[x.L]+cm,53)+x.a-NC[L];if(a>26)a-=53;if(a<-26)a+=53;return{L,o,a,km:x.km,w:false}}))}
const melStr=x=>'txt'in x?x.txt:TRN[LET[x.L]]+(x.a?(x.a>0?'♯':'♭')+(x.w||Math.abs(x.a)==5?'':Math.abs(x.a)):'')+(x.o>0?"'".repeat(x.o):','.repeat(-x.o));
/* ---- makam başvurusu: Türk müziği notasıyla (Arel-Ezgi-Uzdilek), sayı = koma ---- */
const MAKAM={Rast:['Sol La Si♭1 Do Re Mi Fa♯4 Sol','Rast',1],Nihavend:['Sol La Si♭ Do Re Mi♭ Fa Sol','Rast',0],Mahur:['Sol La Si Do Re Mi Fa♯ Sol','Rast',0],Kürdilihicazkâr:['Sol La♭ Si♭ Do Re Mi♭ Fa Sol','Rast',0],Hicazkâr:['Sol La♭4 Si Do Re Mi♭4 Fa♯4 Sol','Rast',1],Suzinak:['Sol La Si♭1 Do Re Mi♭4 Fa♯4 Sol','Rast',1],Hicaz:['La Si♭4 Do♯4 Re Mi Fa Sol La','Dügâh',1],Kürdi:['La Si♭ Do Re Mi Fa Sol La','Dügâh',0],Buselik:['La Si Do Re Mi Fa Sol La','Dügâh',0],Uşşak:['La Si♭1 Do Re Mi Fa Sol La','Dügâh',1],Hüseyni:['La Si♭1 Do Re Mi Fa♯4 Sol La','Dügâh',1],Segâh:['Si♭1 Do Re Mi♭1 Fa♯4 Sol La♯4 Si♭1','Segâh',1],Hüzzam:['Si♭1 Do Re Mi♭4 Fa♯4 Sol La Si♭1','Segâh',1]};
const USUL={'2/4':[1,0],'3/4':[1,0,0],'4/4':[1,0,0,0],'6/8':[1,0,0,1,0,0],'5/8 (2+3)':[1,0,1,0,0],'5/8 (3+2)':[1,0,0,1,0],'7/8 (2+2+3)':[1,0,1,0,1,0,0],'7/8 (3+2+2)':[1,0,0,1,0,1,0],'9/8 aksak (2+2+2+3)':[1,0,1,0,1,0,1,0,0],'9/8 (3+3+3)':[1,0,0,1,0,0,1,0,0],'10/8 curcuna (3+2+2+3)':[1,0,0,1,0,1,0,1,0,0],'8/8 düyek (1+2+1+2+2)':[1,1,0,1,1,0,1,0]};
/* ---- akort: YIN ---- */
function pitch(b,sr,fmin=55,fmax=1300){const N=b.length,W=N>>1,t0=Math.floor(sr/fmax),t1=Math.min(W-1,Math.ceil(sr/fmin));let e=0;for(let i=0;i<N;i++)e+=b[i]*b[i];if(Math.sqrt(e/N)<.006)return null;
 const d=new Float32Array(t1+2);let sum=0;d[0]=1;for(let t=1;t<=t1+1;t++){let s=0;for(let i=0;i<W;i++){const x=b[i]-b[i+t];s+=x*x}sum+=s;d[t]=sum?s*t/sum:1}
 let t=t0;for(;t<=t1;t++)if(d[t]<.15){while(t+1<=t1&&d[t+1]<d[t])t++;break}if(t>t1)return null;const a=d[t-1],c=d[t+1],k=a+c-2*d[t],x=k?t+(a-c)/(2*k):t;return{f:sr/x,q:1-d[t]}}
const noteOf=(f,a4=440)=>{const m=69+12*Math.log2(f/a4),r=Math.round(m);return{midi:r,name:SH[mod(r)],oct:Math.floor(r/12)-1,cents:Math.round((m-r)*100)}};
const freq=(m,a4=440)=>a4*2**((m-69)/12);
const midi=s=>{const m=/^([A-G])([#b]?)(-?\d)$/.exec(fix(s).trim());return m?pc(m[1]+m[2])+12*(+m[3]+1)+(m[1]+m[2]=='Cb'?-12:m[1]+m[2]=='B#'?12:0):null};
/* aynı/benzer ton: aynı, ilgili majör-minör, dörtlü ve beşli komşular, paralel */
function related(k){const x=keyParse(k);if(!x)return[];const p=pc(x.root),rel=x.minor?p+3:p-3,n=(q,m)=>mod(q)+(m?'m':'');return[...new Set([n(p,x.minor),n(rel,!x.minor),n(p+7,x.minor),n(p+5,x.minor),n(rel+7,!x.minor),n(rel+5,!x.minor),n(p,!x.minor)])]}
const keyId=k=>{const x=keyParse(k);return x?pc(x.root)+(x.minor?'m':''):''};
const M={SH,FL,Q,mod,fix,pc,pc2,pretty,tr,trLong,parse,isChord,flatKey,name,transpose,moveIn,keyParse,keyMove,tones,GT,verify,voicings,soundOf,bestCapo,difficulty,parsePro,chordsOf,badChords,hasLyrics,snap,isMid,fromOver,guessKey,parseMel,melMove,melStr,melHasKoma,MAKAM,USUL,pitch,noteOf,freq,midi,related,keyId,KL:5};
if(typeof module!='undefined')module.exports=M;else g.Music=M;
})(typeof self!='undefined'?self:this);
