// Word lists that a grown-up adds: from pasted text ("dog 🐶, cat 🐱") or from a list file (JSON).
// Saved on this device in IndexedDB. A list is {id, name, on, words:[{w, e, img, say, slow, sec, near}]}
const Lists=(()=>{
  const MAX=80,esc=s=>String(s).replace(/[<>&"']/g,'');
  // Short words that are safe to use as the "other" words
  const BANK=('at an as am ax ant ask and add if in is it on ox off up us bat cat fat hat mat pat rat sat bad dad had mad sad bag tag wag rag nap tap map cap lap zap gap can fan man pan ran tan van jam ham yam ram cab tab '+
    'bed red fed led hen men pen ten den bet get jet let met net pet set vet wet yes leg peg beg web gem hem bib rib big dig fig pig wig zig bin fin pin tin win dip hip lip rip sip tip zip bit fit hit kit pit sit wit fix mix six him rim hid kid lid rid '+
    'bog cog dog fog hog jog log cop hop mop pop top cot dot got hot lot not pot box fox job rob mob cob rod nod pod mom bug dug hug jug mug rug tug bun fun run sun bus cup pup cub hub rub tub cut hut nut gum hum mud bud cut '+
    'back pack sack duck luck tuck neck sock lock rock kick sick pick chip ship shop chop fish dish wish cash rush much such that this then them with bath path moth ring sing king long song hand sand band land lamp camp jump bump dump pump milk silk sink pink wink tank bank nest best west rest list fist mist lost cost dust just must frog flag flat clap clip club slip slam sled spin spot stop step star skip skin snap snip swim trip trap truck drum drop grab grin grass green black block brick brush crash crib plan plum plug plus glad glass class dress press '+
    'cake lake make take game name same gate late bike like hike time line nine five kite bite home bone cone nose rose rope hope mule cute tree feet seed need week moon soon food book look good cook boat coat goat road rain train tail mail sail day play say way cow how now farm barn car star bird girl corn fork horn '+
    'apple paper water tiger river letter rabbit kitten button basket monkey turtle yellow purple orange banana').split(' ');
  // pairs that sound alike must never be offered together
  const SAME='sun son|see sea|to two too|blue blew|red read|right write|tail tale|pear pair bear bare|flower flour|eye i|one won|four for|ate eight|meat meet|deer dear|hair hare|sail sale|week weak|be bee|road rode|plane plain|rain reign|nose knows|not knot|new knew|hole whole|our hour|toe tow|wheel weal|brake break|bore boar|heel heal|male mail|made maid|piece peace|steel steal|ant aunt|rose rows|by buy bye|no know|night knight|horse hoarse|bean been|cell sell|sent cent scent|wood would|pie pi|tea tee|key quay|lone loan|root route|some sum|main mane'.split('|').map(x=>x.split(' '));
  const alike=(a,b)=>a===b||SAME.some(s=>s.includes(a)&&s.includes(b));
  function near(w,more,n=4){
    const score=x=>{let n=x[0]===w[0]?2:0;for(let i=0;i<w.length;i++)if(x[i]===w[i])n+=1.5;else if(x.includes(w[i]))n+=.5;if(x.at(-1)===w.at(-1))n+=1;return n-Math.abs(x.length-w.length)*1.6};
    return [...new Set([...BANK,...more])].filter(x=>!alike(x,w)).map(x=>[score(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(a=>a[1]);
  }
  const okImg=s=>typeof s==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';
  const okSnd=s=>typeof s==='string'&&/^data:audio\/(mpeg|mp4|wav|ogg|webm)(;[\w=.-]+)?;base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';
  // one word, or a sentence of three to seven words for the train game
  const word=s=>{const w=String(s||'').trim().toLowerCase().replace(/[.!?]+$/,'').replace(/\s+/g,' ');return /^[a-z]{2,12}$/.test(w)||(/^[a-z]{1,10}( [a-z]{1,10}){2,6}$/.test(w)&&w.length<42)?w:''};
  // a file can hold one set, or several as {sets:[...]}
  function many(text){
    try{const j=JSON.parse(text);if(Array.isArray(j.sets))return j.sets.slice(0,60).map(x=>parse(JSON.stringify(x))).filter(x=>x.words.length)}catch{}
    const one=parse(text);return one.words.length?[one]:[];
  }
  // returns {name, icon, voices, words, bad:[items it could not use]}
  function parse(text){
    text=String(text||'').trim();const out={name:'',words:[],bad:[]},seen=new Set();
    const add=(w,o,raw)=>{w=word(w);if(!w){if(raw)out.bad.push(raw.slice(0,30));return}if(seen.has(w)||out.words.length>=MAX)return;seen.add(w);out.words.push({w,...o})};
    const a=text.indexOf('{'),b=text.lastIndexOf('}');
    if(a>=0&&b>a){try{const j=JSON.parse(text.slice(a,b+1));out.name=esc(j.name||'').slice(0,40);out.icon=esc(j.icon||'').slice(0,16);out.voices={};for(const[k,v]of Object.entries(j.voices||{}))if(/^[a-z]{1,12}$/.test(k)&&okSnd(v))out.voices[k]=v;
      for(const x of Array.isArray(j.words)?j.words:[]){const o=typeof x==='string'?{word:x}:x||{};
        add(o.word,{e:esc(o.emoji||'').slice(0,16),img:okImg(o.img),say:okSnd(o.say),slow:okSnd(o.slow),sec:+o.sec||0,near:(Array.isArray(o.near)?o.near:[]).map(word).filter(n=>n&&!alike(n,word(o.word)))},String(o.word||'?'))}
      return out}catch{}}
    for(let line of text.split(/\n+/)){
      line=line.replace(/[*_`]/g,'').trim();if(!line)continue;
      const h=line.match(/^#+\s*([^,:]+):?()()$/)||line.match(/^(?:#+\s*)?()([^,:]{2,40}):\s*(.*)$/);if(h&&h[2]&&/^\P{L}*$/u.test(h[3])&&h[3])h[2]='';
      if(h&&(h[1]||h[2])&&!out.words.length&&!out.name){out.name=esc(h[1]||h[2]).trim().slice(0,40);line=h[1]?'':h[3];if(!line)continue}
      if(/^[A-Za-z]/.test(line))line=line.replace(/(\p{Extended_Pictographic}\uFE0F?)\s+(?=[A-Za-z])/gu,'$1,');
      // bare words with no commas or little words, such as "cat dog pig", are a list and not a sentence
      if(/^[A-Za-z]+(\s+[A-Za-z]+){2,}$/.test(line)&&!/\b(a|an|the|is|are|am|was|can|has|in|on|i|my|we|it|and|to|at)\b/i.test(line))line=line.replace(/\s+/g,',');
      for(const it of line.split(/[,;]+/)){const s=it.replace(/^\s*(?:[-•]|\d+[.)])\s*/,'').replace(/\s+/g,' ').trim();if(!s)continue;
        const m=s.match(/^([A-Za-z]+(?: [A-Za-z]+)*)[\s:=.!?\-–—]*(\P{L}*)$/u)||(x=>x&&[0,x[2],x[1]])(s.match(/^(\P{L}+)\s*([A-Za-z]+(?: [A-Za-z]+)*)[.!?]?$/u));
        if(!m){out.bad.push(s.slice(0,30));continue}
        const e=(m[2]||'').trim();add(m[1],{e:/\p{Extended_Pictographic}/u.test(e)?esc(e).slice(0,16):''},s)}
    }
    return out;
  }
  // A picture for words that came with an emoji only, or with nothing at all
  const BG=['#ffc421','#8fc7e8','#8fd0a0','#f59b6a','#f3a6b8','#c3b1e8'];
  const pic=(x,i)=>{const bg=BG[i%BG.length];return{bg,img:'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><rect width="900" height="600" fill="${bg}"/>${x.e?`<text x="450" y="315" font-size="380" text-anchor="middle" dominant-baseline="central">${x.e}</text>`:`<g fill="#fff"><path d="M450 70l62 140 152 16-114 102 33 150-133-78-133 78 33-150-114-102 152-16z"/></g>`}</svg>`)}};
  // storage
  let db;const mem=[];
  const open=()=>db||(db=new Promise((ok,no)=>{const r=indexedDB.open('truckLists',1);r.onupgradeneeded=()=>r.result.createObjectStore('lists',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
  const run=async(mode,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('lists',mode),q=f(t.objectStore('lists'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
  return{parse,many,near,pic,alike,
    all:async()=>{try{return(await run('readonly',s=>s.getAll())).sort((a,b)=>b.id-a.id)}catch{return mem}},
    put:async l=>{try{await run('readwrite',s=>s.put(l));return true}catch{const i=mem.findIndex(x=>x.id===l.id);if(i<0)mem.unshift(l);else mem[i]=l;return false}},
    del:async id=>{try{await run('readwrite',s=>s.delete(id))}catch{}const i=mem.findIndex(x=>x.id===id);if(i>=0)mem.splice(i,1)}};
})();
