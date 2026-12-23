// Luke says the child's name, and the words a parent types in, in his own voice. The voice (Kokoro, Apache 2.0) runs on the phone itself, so the name never leaves it.
// The voice is a one-time download from the game's GitHub page. What it makes are short recordings, kept on the phone, so nobody waits for them during a game.
const Voice=(()=>{
  const VOCAB={"ˈ":156,"ˌ":157,"ə":83,"ɑ":69,"æ":72,"ʌ":138,"ɔ":76,"W":39,"I":25,"ɛ":86,"ɜ":87,"ɹ":123,"A":24,"ɪ":102,"i":51,"O":31,"Y":41,"ʊ":135,"u":63,"b":44,"ʧ":133,"d":46,"ð":81,"f":48,"ɡ":92,"h":50,"ʤ":82,"k":53,"l":54,"m":55,"n":56,"ŋ":112,"p":58,"s":61,"ʃ":131,"t":62,"θ":119,"v":64,"w":65,"j":52,"z":68,"ʒ":147," ":16,"!":5,",":3,".":4,"…":10},STORE='luke-voice-1',RATE=24000,UP=1.16,LAST=58;
  // ---- from letters to sounds. First a dictionary (CMUdict), then rules, so any spelling gives something to say ----
  let dict=null;
  const ODD={siobhan:'ʃəvˈɔn',saoirse:'sˈɜɹʃə',niamh:'nˈiv',aoife:'ˈifə',aarav:'ˈɑɹəv',ximena:'himˈAnə',camila:'kəmˈilə',xiomara:'siOmˈɑɹə',joaquin:'wɑkˈin'};
  const words=async()=>dict??=new Map([...(await(await fetch('voice/names.txt')).text()).split('\n').map(l=>l.split(' ')),...Object.entries(ODD)]);
  const V='AIOWYɑæʌɔɛɜɪiʊuə',RULES=[['leigh','li'],['eigh','A'],['augh','ɔ'],['ough','O'],['tch','ʧ'],['sch','ʃ'],['igh','I'],['eye','I'],['air','ɛɹ'],['ear','ɪɹ'],['eer','ɪɹ'],['sh','ʃ'],['ch','ʧ'],['th','θ'],['ph','f'],['wh','w'],['ck','k'],['ng','ŋ'],['zh','ʒ'],['kh','k'],['gh','ɡ'],['qu','kw'],
    ['ay','A'],['ai','A'],['ei','A'],['ee','i'],['ea','i'],['ie','i'],['oo','u'],['ou','u'],['ow','W'],['oh','O'],['oa','O'],['oe','O'],['oy','Y'],['oi','Y'],['aw','ɔ'],['au','ɔ'],['ah','ɑ'],['aa','ɑ'],['uh','ʌ'],['eh','ɛ'],['ih','ɪ'],['ue','u'],['ew','u'],['er','ɜɹ'],['ir','ɜɹ'],['ur','ɜɹ'],['ar','ɑɹ'],['or','ɔɹ'],
    ['b','b'],['d','d'],['f','f'],['h','h'],['j','ʤ'],['k','k'],['l','l'],['m','m'],['n','n'],['p','p'],['q','k'],['r','ɹ'],['s','s'],['t','t'],['v','v'],['w','w'],['z','z']];
  const SHORT={a:'æ',e:'ɛ',i:'ɪ',o:'ɑ',u:'ʌ',y:'ɪ'},LONG={a:'A',e:'i',i:'I',o:'O',u:'u',y:'I'},OPEN={a:'ɑ',e:'ɛ',i:'i',o:'O',u:'u',y:'i'};
  function spell(w){
    w=w.replace(/^kn/,'n').replace(/^wr/,'r').replace(/([bcdfgklmnprstvz])\1/g,'$1');const out=[];
    for(let i=0;i<w.length;){
      const r=w.slice(i),c=w[i];
      if(r==='ey'){out.push('i');break}
      if(/^[aeiouy][bcdfgklmnprstvz]e$/.test(r)){out.push(LONG[c],...spell(r[1]==='c'?'s':r[1]==='g'?'j':r[1]));break}
      const m=RULES.find(([g])=>r.startsWith(g)&&!(/^[eiou]r$|^ar$/.test(g)&&/^[aeiouy]/.test(r.slice(2))));if(m){out.push(m[1]);i+=m[0].length;continue}
      if(c==='c')out.push(/^c[eiy]/.test(r)?'s':'k');else if(c==='g')out.push(/^ge$/.test(r)?'ʤ':'ɡ');else if(c==='x')out.push(i?'ks':'z');
      else if(c==='y'&&/^y[aeiou]/.test(r))out.push('j');
      else if(SHORT[c]){if(r==='e'&&out.some(x=>V.includes(x[0]))){}else if(r==='a'&&out.some(x=>V.includes(x[0])))out.push('ə');else out.push(r.length===1||/^.[^aeiouy]?[aeiouy]/.test(r)&&!/^.[^aeiouy]{2}/.test(r)&&!/^[aeiouy]x/.test(r)?OPEN[c]:SHORT[c])}
      i++}
    return out}
  const stress=(p,on)=>{p=p.replace(/[ˈˌ]/g,'');const i=[...p].findIndex(c=>V.includes(c)&&c!=='ə'),j=i<0?[...p].findIndex(c=>V.includes(c)):i;return on&&j>=0?p.slice(0,j)+'ˈ'+p.slice(j):p};
  // "Zoe", "Mary Jane", or a spelling by sound such as "shi vawn" or "zay VEE er", where capitals carry the weight
  async function sounds(text){
    const D=await words(),raw=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z\s-]/g,'').trim().split(/[\s-]+/).filter(Boolean).slice(0,6);if(!raw.length)return'';
    const low=raw.map(x=>x.toLowerCase()),one=x=>D.get(x)||stress(spell(x).join(''),true);
    if(raw.length===1)return one(low[0]);
    if(low.every(x=>x.length>3&&D.has(x)))return low.map(one).join(' ');
    let hit=raw.findIndex(x=>x.length>1&&x===x.toUpperCase());if(hit<0||raw.every(x=>x===x.toUpperCase()))hit=0;
    return low.map((x,i)=>stress((x.length>1&&D.has(x)&&!/[^aeiou]e?[aeiouy]$/.test(x)?D.get(x):spell(x).join('')),i===hit)).join('')}
  // ---- the download, in parts, so a broken connection only costs one part ----
  let base='';const url=f=>base+f,box=()=>caches.open(STORE);
  const plan=async()=>{const c=await box(),h=await c.match('plan');return h?h.json():null};
  async function have(){try{const p=await plan();if(!p)return false;const c=await box();for(const x of p.parts)if(!await c.match(x.file))return false;return true}catch{return false}}
  async function get(tell){
    const c=await box(),p=await(await fetch(url('voice/index.json'),{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer'})).json(),all=p.parts.reduce((n,x)=>n+x.bytes,0);let done=0;
    if(!p.parts.every(x=>/^voice\/luke-\d+\.bin$/.test(x.file)))throw Error('list');
    for(const x of p.parts){
      if(!await c.match(x.file)){
        const r=await fetch(url(x.file),{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error(r.status);
        const rd=r.body.getReader(),bits=[];let n=0;for(;;){const{done:e,value}=await rd.read();if(e)break;bits.push(value);n+=value.length;tell(Math.min(1,(done+n)/all))}
        const b=await new Blob(bits).arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(v=>v.toString(16).padStart(2,'0')).join('');
        if(h!==x.sha256)throw Error('damaged');await c.put(x.file,new Response(b))}
      done+=x.bytes;tell(done/all)}
    await c.put('plan',new Response(JSON.stringify(p)))}
  const drop=()=>caches.delete(STORE);
  // ---- the voice itself, in a worker so the screen stays smooth. It stays loaded for a minute, for the next word ----
  const WORK=`let s;onmessage=async({data:d})=>{try{if(d.model){ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths={mjs:d.mjs};ort.env.wasm.wasmBinary=d.wasm;s=await ort.InferenceSession.create(d.model,{executionProviders:['wasm']});postMessage({a:1});return}
    const n=d.ids.length,r=await s.run({tokens:new ort.Tensor('int64',BigInt64Array.from([0,...d.ids,0].map(BigInt)),[1,n+2]),style:new ort.Tensor('float32',d.style,[1,256]),speed:new ort.Tensor('float32',[d.speed],[1])});
    postMessage({a:r.audio.data})}catch(e){postMessage({e:String(e)})}}`;
  let wk=null,style=null,off,line=Promise.resolve();
  const close=()=>{clearTimeout(off);wk?.terminate();wk=null};
  const ask=(m,move=[])=>new Promise((y,n)=>{const t=setTimeout(()=>{close();n(Error('slow'))},240000),w=wk;w.onmessage=e=>{clearTimeout(t);e.data.e?n(Error(e.data.e)):y(e.data.a)};w.onerror=e=>{clearTimeout(t);close();n(Error(e.message||'worker'))};w.postMessage(m,move)});
  async function open(){
    clearTimeout(off);if(wk)return;
    const c=await box(),P=await plan();if(!P)throw Error('no voice');const parts=[];for(const x of P.parts)parts.push(await(await c.match(x.file)).blob());
    const f=async(n,k)=>(await fetch('voice/'+n))[k]();
    const[o,mjs,wasm,st,model]=await Promise.all([f('ort.wasm.min.js','text'),f('ort-wasm-simd-threaded.mjs','text'),f('ort-wasm-simd-threaded.wasm','arrayBuffer'),f('luke.bin','arrayBuffer'),new Blob(parts).arrayBuffer()]);
    const U=[o+'\n;'+WORK,mjs.replace(/\(new URL\("[^"]+\.wasm",import\.meta\.url\)\)\.href/g,'"voice.wasm"')].map(x=>URL.createObjectURL(new Blob([x],{type:'text/javascript'})));style=st;wk=new Worker(U[0]);
    try{await ask({mjs:U[1],wasm,model},[wasm,model])}catch(e){close();throw e}finally{U.forEach(URL.revokeObjectURL)}}
  // Luke is pitched up by playing the sound faster, so it is spoken slower first. speed is how fast it should sound in the end
  async function run(ph,speed){
    const ids=[...ph].map(c=>VOCAB[c]).filter(x=>x!==undefined).slice(0,LAST);
    await open();try{return await ask({ids,style:new Float32Array(style,ids.length*1024,256),speed:speed/UP})}finally{off=setTimeout(close,60000)}}
  const trim=a=>{let i=a.findIndex(x=>Math.abs(x)>.012),j=a.length-1;while(j>0&&Math.abs(a[j])<=.012)j--;if(i<0)throw Error('silent');return a.subarray(Math.max(0,i-700),Math.min(a.length,j+2000))};
  // what follows the last pause: a word sounds better at the end of a sentence than alone
  function tail(a){const h=240,on=[];for(let i=0;i*h<a.length;i++){let m=0;for(let k=i*h;k<Math.min(a.length,i*h+h);k++)m=Math.max(m,Math.abs(a[k]));if(m>.015)on.push(i)}
    let g=0;for(let i=1;i<on.length;i++)if(on[i]-on[i-1]>=14)g=i;return g&&on.length-g>8?a.subarray(Math.max(0,on[g]*h-960)):null}
  // the same sound, twice as long at the same pitch: overlapping pieces, each placed where it fits the last one best
  function slow(a){
    const W=960,H=480,S=220,n=Math.floor(a.length*2/H)-2,o=new Float32Array(n*H+W),win=Float32Array.from({length:W},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/W));let at=0;
    for(let k=0;k<n;k++){
      const want=Math.min(a.length-W-1,Math.round(k*H/2));let best=want;
      if(k){let top=-1e9;const next=at+H;for(let d=-S;d<=S;d+=2){const q=want+d;if(q<0||q+W>=a.length)continue;let c=0;for(let i=0;i<H;i+=3)c+=(a[next+i]||0)*a[q+i];if(c>top){top=c;best=q}}}
      at=Math.max(0,best);for(let i=0;i<W;i++)o[k*H+i]+=(a[at+i]||0)*win[i]}
    return o}
  function wav(a){
    a=trim(a);let m=0;for(const x of a)m=Math.max(m,Math.abs(x));const pad=1200,b=new DataView(new ArrayBuffer(44+(a.length+2*pad)*2)),t=(o,s)=>[...s].forEach((c,k)=>b.setUint8(o+k,c.charCodeAt(0))),R=Math.round(RATE*UP);
    t(0,'RIFF');b.setUint32(4,b.byteLength-8,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,b.byteLength-44,true);
    for(let k=0;k<a.length;k++)b.setInt16(44+(k+pad)*2,a[k]/m*.85*32767,true);
    const u=new Uint8Array(b.buffer);let s='';for(let k=0;k<u.length;k+=8192)s+=String.fromCharCode(...u.subarray(k,k+8192));return'data:audio/wav;base64,'+btoa(s)}
  // one at a time
  const turn=f=>line=line.catch(()=>{}).then(f);
  const name=text=>turn(async()=>{const p=await sounds(text);if(!p)throw Error('no sounds');return wav(await run(`hˈI, ${p}!`,.95))});
  const word=text=>turn(async()=>{const p=await sounds(text);if(!p)throw Error('no sounds');let a=tail(await run(`ðə wˈɜɹd ɪz… ${p}.`,.8));a=trim(a||await run(p+'.',.75));return{say:wav(a),slow:wav(slow(a)),sec:Math.round(a.length*2/RATE/UP*100)/100}});
  const sentence=text=>turn(async()=>{const D=await words();return wav(await run(text.toLowerCase().split(' ').map(w=>D.get(w)||stress(spell(w).join(''),true)).join(' ')+'.',.8))});
  return{sounds,have,get,drop:()=>{close();return drop()},name,word,sentence,set base(v){base=v}}})();
