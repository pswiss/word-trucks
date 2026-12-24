// Word set maker for Word Trucks. The same code runs on the public page (sets stay in the browser) and inside claude.ai (saved to an account, with ideas from Claude). lists.js is the game's own file, so words are accepted here exactly when the game accepts them.
// A set: {id, name, icon, items:[{w: word, e: emoji, p: photo}], at}. p is an uploaded asset's id, or a data: URL when saved on this device only.
{
const $=i=>document.getElementById(i),MAX=80,PUBLIC=!window.claude,HERE=PUBLIC?'Saved in this browser only':'Saved on this device only',ISSUES='https://github.com/pswiss/word-trucks/issues/new';
const DICT=Object.fromEntries(('pig🐷 hen🐔 cow🐄 dog🐶 cat🐱 ram🐏 duck🦆 goat🐐 chick🐥 sheep🐑 horse🐴 ox🐂 mouse🐭 turkey🦃 fox🦊 ape🦍 gorilla🦍 bat🦇 bear🐻 lion🦁 frog🐸 snake🐍 zebra🦓 tiger🐯 panda🐼 hippo🦛 camel🐫 monkey🐵 deer🦌 koala🐨 parrot🦜 bug🐛 bee🐝 ant🐜 web🕸️ leaf🍃 worm🪱 tree🌳 rose🌹 snail🐌 spider🕷️ flower🌸 fly🪰 cricket🦗 mushroom🍄 egg🥚 pie🥧 pea🫛 corn🌽 milk🥛 cake🍰 rice🍚 pear🍐 bread🍞 apple🍎 pizza🍕 lemon🍋 banana🍌 grapes🍇 carrot🥕 cookie🍪 hat👒 cap🧢 bag👜 sock🧦 boot👢 shoe👟 coat🧥 ring💍 dress👗 shirt👕 scarf🧣 glove🧤 pants👖 tie👔 shorts🩳 glasses👓 eye👁️ ear👂 leg🦵 arm💪 lips👄 hand✋ foot🦶 nose👃 bone🦴 face🙂 tooth🦷 brain🧠 heart❤️ beard🧔 tongue👅 bed🛏️ key🔑 cup☕ tub🛁 bath🛁 bell🔔 door🚪 book📖 soap🧼 chair🪑 clock⏰ spoon🥄 phone📱 broom🧹 box📦 pen🖊️ mirror🪞 jet✈️ plane✈️ bus🚌 cab🚕 taxi🚕 bike🚲 boat⛵ ship🚢 sled🛷 train🚂 canoe🛶 rocket🚀 scooter🛴 tram🚋 skates⛸️ ambulance🚑 truck🚚 lorry🚚 van🚐 car🚗 tractor🚜 crane🏗️ digger🚜 sun☀️ fog🌫️ ice🧊 moon🌙 star⭐ rain🌧️ snow❄️ wind💨 cloud☁️ storm⛈️ rainbow🌈 kite🪁 planet🪐 snowman⛄ crab🦀 fish🐟 seal🦭 shell🐚 shark🦈 whale🐳 squid🦑 wave🌊 sea🌊 turtle🐢 octopus🐙 dolphin🐬 shrimp🦐 lobster🦞 penguin🐧 '+
'hammer🔨 saw🪚 wrench🔧 bolt🔩 nut🥜 screw🪛 ladder🪜 bucket🪣 magnet🧲 tools🧰 wheel🛞 tire🛞 gas⛽ battery🔋 plug🔌 cog⚙️ gear⚙️ log🪵 wood🪵 brick🧱 rock🪨 fire🔥 man👨 woman👩 mom👩 dad👨 boy👦 girl👧 baby👶 cop👮 king🤴 queen👸 robot🤖 ghost👻 owl🦉 bird🐦 chicken🐔 rooster🐓 swan🦢 eagle🦅 rabbit🐰 bunny🐰 wolf🐺 rat🐀 squirrel🐿️ elephant🐘 giraffe🦒 rhino🦏 kangaroo🦘 sloth🦥 otter🦦 skunk🦨 beaver🦫 hedgehog🦔 lizard🦎 crocodile🐊 alligator🐊 dino🦕 dinosaur🦖 dragon🐉 unicorn🦄 ladybug🐞 butterfly🦋 pup🐶 kitten🐱 puppy🐶 paw🐾 nest🪺 plant🪴 cactus🌵 palm🌴 clover🍀 jam🍓 ham🍖 meat🍖 bun🍔 burger🍔 hotdog🌭 taco🌮 cheese🧀 butter🧈 honey🍯 soup🍲 salad🥗 egg🥚 nuts🥜 candy🍬 chocolate🍫 donut🍩 cupcake🧁 popcorn🍿 fries🍟 potato🥔 onion🧅 tomato🍅 cherry🍒 peach🍑 plum🟣 orange🍊 melon🍈 watermelon🍉 strawberry🍓 grape🍇 pineapple🍍 coconut🥥 juice🧃 tea🍵 water💧 ball⚽ bat🦇 drum🥁 guitar🎸 piano🎹 horn📯 doll🪆 teddy🧸 gift🎁 balloon🎈 flag🚩 crown👑 tent⛺ house🏠 home🏠 hut🛖 barn🛖 school🏫 castle🏰 road🛣️ bridge🌉 map🗺️ hill⛰️ mountain⛰️ island🏝️ beach🏖️ bag👜 bin🗑️ mop🧹 pot🍲 pan🍳 fork🍴 knife🔪 plate🍽️ lamp💡 light💡 candle🕯️ tv📺 radio📻 camera📷 net🥅 rod🎣 pin📌 pencil✏️ paint🎨 paper📄 scissors✂️ umbrella☂️ stop🛑 up⬆️ red🔴 blue🔵 green🟢 yellow🟡 ten🔟 run🏃 swim🏊 jump🤸 sing🎤 sleep😴 kiss😘 sad😢 mad😠 hot🥵 big🐘 helicopter🚁 submarine🤿 police🚓 firetruck🚒 motorcycle🏍️ wagon🛒 zoo🦁 farm🐮 sand🏖️ mud💩 bandage🩹 doctor🧑‍⚕️ farmer🧑‍🌾 pilot🧑‍✈️ wand🪄 witch🧙 pumpkin🎃 santa🎅 elf🧝 spade♠️ shovel⛏️ dig⛏️ map🗺️ bow🎀 bus🚌 toy🧸 yarn🧶 vest🦺 helmet⛑️').replace('mud💩 ','').replace('spade♠️ ','').replace('plum🟣 ','').replace('nut🥜 ','').split(' ').map(s=>{const m=s.match(/^([a-z]+)(.+)$/);return[m[1],m[2]]}));
const LIB=['Trucks and tools','Three letters','Four letters','Farm animals','Zoo animals','Bugs and garden','Food','Clothes','My body','At home','Things that go','Sky and weather','Sea animals'];
const EMO=/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u;
const guess=w=>{for(const x of w.split(' ')){if(/^(a|an|the|is|on|in|up|big|red|hot|can|has|sad|mad|run)$/.test(x)&&w.includes(' '))continue;const e=DICT[x]||(x.endsWith('s')&&DICT[x.slice(0,-1)]);if(e)return e}return''};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const fresh=()=>({id:uid(),name:'',icon:'',items:[],at:Date.now()});
const plain=s=>({id:s.id,name:s.name||'',icon:s.icon||'',items:(Array.isArray(s.items)?s.items:[]).map(x=>({w:String(x.w||''),e:String(x.e||''),p:String(x.p||'')})),at:+s.at||0});
const clone=s=>JSON.parse(JSON.stringify(s)),used=s=>!!(s.name.trim()||s.items.length);
let sets=[],cur=fresh(),past=[],edit=null,ready=false,cloud=null,assets=null,downloads=null,sample=null;
const byNew=()=>sets.sort((a,b)=>b.at-a.at||(a.id<b.id?1:-1));

// ---- saving: the viewer's private rows, or this browser if those can't be reached
let idb;const local={
  db:()=>idb||(idb=new Promise((ok,no)=>{const r=indexedDB.open('wordSetMaker',1);r.onupgradeneeded=()=>r.result.createObjectStore('sets',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})),
  run:async(m,f)=>{const d=await local.db();return new Promise((ok,no)=>{const t=d.transaction('sets',m),q=f(t.objectStore('sets'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})},
  all:()=>local.run('readonly',s=>s.getAll()),put:s=>local.run('readwrite',o=>o.put(s)),del:id=>local.run('readwrite',o=>o.delete(id))};
const pend=new Map();let working=false,tries=0;
const state=t=>$('state').textContent=t;
const store=(id,v)=>{pend.set(id,v&&clone(v));state('Saving…');clearTimeout(store.t);store.t=setTimeout(flush,500)};
async function flush(){
  if(working||!ready)return;working=true;clearTimeout(store.t);
  while(pend.size){const[id,v]=pend.entries().next().value;
    try{if(cloud)await(v?cloud.doc(id).set(plain(v)):cloud.doc(id).delete());else await(v?local.put(plain(v)):local.del(id));if(pend.get(id)===v)pend.delete(id);tries=0}
    catch{working=false;state('Not saved yet. Keep this page open.');if(tries++<6)store.t=setTimeout(flush,3000*tries);return}}
  working=false;state(cloud?'Saved':HERE);
}
const change=(f,keep)=>{if(!keep)past.push(clone(cur));if(past.length>40)past.shift();f();cur.at=Date.now();if(!sets.includes(cur))sets.unshift(cur);store(cur.id,cur);draw()};
addEventListener('visibilitychange',()=>{if(document.hidden)flush()});

// ---- pictures
const src=p=>p.startsWith('data:')?p:/^[\w-]+$/.test(p)?'/_blob/'+p:'';
const shown=(x,i)=>x.p&&src(x.p)||Lists.pic({e:x.e},i).img;
async function shrink(f){
  const u=URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();const k=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,im.naturalWidth*k|0);c.height=Math.max(1,im.naturalHeight*k|0);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}finally{URL.revokeObjectURL(u)}
}
const blobOf=d=>{const[h,b]=d.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:h.slice(5,h.indexOf(';'))})};
const keepPic=async d=>assets?(await assets.upload(blobOf(d))).id:d;
const asData=async p=>{if(p.startsWith('data:'))return p;const r=await fetch(src(p));if(!r.ok)throw 0;return shrink(await r.blob())};

// ---- drawing the page
const el=(t,o={},...k)=>{const e=Object.assign(document.createElement(t),o);e.append(...k);return e};
const say=(id,t)=>{$(id).textContent=t;$(id).hidden=!t};
const total=a=>{const p=a.filter(x=>x.w.includes(' ')).length,w=a.length-p,n=(k,t)=>k?[k+' '+t+(k===1?'':'s')]:[];return[...n(w,'word'),...n(p,'phrase')].join(', ')||'Your words'};
function draw(){
  $('tabs').replaceChildren(...sets.map(s=>{const b=el('button',{},el('span',{textContent:[s.icon||s.items.find(x=>x.e)?.e,s.name||'No name yet'].filter(Boolean).join(' ')}));b.setAttribute('aria-pressed',s===cur);b.onclick=()=>pick(s);return b}),
    ...(sets.length?[(()=>{const b=el('button',{textContent:'+ New set'});b.onclick=()=>pick(fresh());b.setAttribute('aria-pressed',!sets.includes(cur));return b})()]:[]));
  if(document.activeElement!==$('name'))$('name').value=cur.name;if(document.activeElement!==$('icon'))$('icon').value=cur.icon;
  const n=cur.name.trim().toLowerCase();
  say('nwarn',!n?'':sets.some(s=>s!==cur&&s.name.trim().toLowerCase()===n)?'Another of your sets has this name. In the game, the second one you load would replace the first.':LIB.some(x=>x.toLowerCase()===n.replace(/ [12]$/,''))?'The game already has a set with this name. Pick another name, such as "My '+n+'", so the two don\'t get mixed up.':'');
  $('count').textContent=total(cur.items);$('none').hidden=!!cur.items.length;$('undo').hidden=!past.length;$('del').hidden=!sets.includes(cur);
  $('items').replaceChildren(...cur.items.map((x,i)=>{
    const b=el('button',{className:'w'},el('img',{src:shown(x,i),alt:'',loading:'lazy'}),el('b',{textContent:x.w,className:x.w.includes(' ')?'ph':''}));b.setAttribute('aria-label','Edit '+x.w);b.onclick=()=>openEdit(x);
    const r=el('button',{className:'x'},el('i',{textContent:'×'}));r.setAttribute('aria-label','Remove '+x.w);r.onclick=()=>change(()=>cur.items=cur.items.filter(y=>y.w!==x.w));return el('li',{},b,r)}));
  const m=cur.items.filter(x=>!x.e&&!x.p).length;$('miss').hidden=!m;$('misst').textContent=m===1?'1 has no picture, so the game shows a star.':m+' have no picture, so the game shows a star.';$('fill').hidden=!sample;
  if(PUBLIC){const ok=cur.items.length;$('send').href=ISSUES+(ok?'?title='+encodeURIComponent('New word set: '+(cur.name.trim()||'no name'))+'&body='+encodeURIComponent('I made this word set and would like to share it.\n\n'+asText(cur)+'\n'):'')}
  $('save').disabled=$('copy').disabled=!cur.items.length;$('all').hidden=sets.filter(s=>s.items.length).length<2;
}
const pick=s=>{cur=s;past=[];say('msg','');$('del').textContent='Delete this set';delete $('del').dataset.sure;draw()};

// ---- adding
function take(words,o={}){
  const have=new Set(cur.items.map(x=>x.w)),add=[];let dup=0,full=0;
  for(const x of words){if(have.has(x.w)){dup++;continue}if(have.size>=MAX){full++;continue}have.add(x.w);add.push({w:x.w,e:x.e||guess(x.w),p:x.p||''})}
  if(add.length||(o.name&&!cur.name)||(o.icon&&!cur.icon))change(()=>{cur.items.push(...add);if(!cur.name&&o.name)cur.name=o.name;if(!cur.icon&&o.icon)cur.icon=o.icon});
  return{n:add.length,dup,full}}
const told=(r,bad)=>[bad.length?'Left out: '+bad.slice(0,6).join(', ')+'. Each one must be a word of 2 to 12 letters or a phrase of 3 to 7 words, with letters only.':'',r.dup?(r.dup===1?'1 was':r.dup+' were')+' already in the set.':'',r.full?'A set holds '+MAX+' at most, so '+r.full+' didn\'t fit.':''].filter(Boolean).join(' ');
// the one-line box would join pasted lines, so give the parser commas instead
$('txt').onpaste=e=>{const t=e.clipboardData?.getData('text/plain')||'';if(!/\n/.test(t.trim()))return;e.preventDefault();const i=$('txt'),v=t.trim().replace(/:\s*\n/g,': ').replace(/\s*[\r\n]+\s*/g,', ');i.setRangeText(v,i.selectionStart,i.selectionEnd,'end')};
$('addf').onsubmit=e=>{e.preventDefault();const d=Lists.parse($('txt').value);if(!$('txt').value.trim())return;const r=take(d.words,{name:d.name,icon:d.icon});say('msg',told(r,d.bad)||(r.n?'':'I found no words in that.'));if(r.n||r.dup)$('txt').value='';$('txt').focus()};
$('name').onfocus=$('icon').onfocus=()=>past.push(clone(cur));
$('name').oninput=()=>change(()=>cur.name=$('name').value.replace(/[<>&"]/g,''),1);
$('icon').oninput=()=>{const v=$('icon').value.trim();if(v&&!EMO.test(v))return;change(()=>cur.icon=lastEmoji(v),1)};$('icon').onblur=()=>$('icon').value=cur.icon;$('name').onblur=()=>$('name').value=cur.name;
const lastEmoji=v=>{const a=window.Intl?.Segmenter?[...new Intl.Segmenter().segment(v)].map(x=>x.segment):[v];return(a.filter(x=>EMO.test(x)).pop()||'').slice(0,16)};
$('undo').onclick=()=>{let p=past.pop();while(p&&sets.includes(cur)&&JSON.stringify({...p,at:0})===JSON.stringify({...cur,at:0}))p=past.pop();if(!p)return draw();document.activeElement?.blur();
  const i=sets.findIndex(s=>s.id===p.id);if(used(p)){if(i<0)sets.unshift(p);else sets[i]=p;store(p.id,p)}else if(i>=0){sets.splice(i,1);store(p.id,null)}cur=p;say('msg','');draw()};
$('del').onclick=()=>{const b=$('del');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to delete it';setTimeout(()=>{delete b.dataset.sure;b.textContent='Delete this set'},4000);return}
  delete b.dataset.sure;b.textContent='Delete this set';const old=clone(cur);sets=sets.filter(s=>s!==cur);store(old.id,null);pick(fresh());past=[old];say('msg','Deleted. Undo brings it back.');draw()};

// ---- one word
const mine=()=>cur.items.find(x=>x.w===edit);
function openEdit(x){edit=x.w;$('ew').value=x.w;$('es').value='';say('em2','');look();$('dlg').showModal();$('dlg').scrollTop=0}
function look(){const x=mine();if(!x)return;$('big').src=shown(x,cur.items.indexOf(x));$('noph').hidden=!x.p;const q=$('es').value.trim().toLowerCase();
  const all=Object.entries(DICT),hit=EMO.test(q)?[]:q?all.filter(a=>a[0].includes(q)).sort((a,b)=>a[0].indexOf(q)-b[0].indexOf(q)):all;
  $('em').replaceChildren(...[...new Map(hit.map(a=>[a[1],a[0]]))].map(([e,w])=>{const b=el('button',{textContent:e,title:w});b.setAttribute('aria-label',w);b.onclick=()=>{setE(e)};return b}));$('em').hidden=!hit.length;
  if(q&&!hit.length&&!EMO.test(q))$('em').hidden=true,say('em2','No emoji found for that. You can type one from your keyboard.');else say('em2','')}
const setE=e=>{const x=mine();if(!x)return;change(()=>{const y=mine();y.e=e;y.p=''});look()};
$('es').oninput=()=>{const e=lastEmoji($('es').value);if(e)setE(e);else look()};
$('es').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};
function rename(){const v=Lists.parse(JSON.stringify({words:[$('ew').value]})).words[0]?.w,x=mine();if(!x||v===x.w)return true;
  if(!v){say('em2','Use one word of 2 to 12 letters, or a phrase of 3 to 7 words, with letters only.');return false}
  if(cur.items.some(y=>y.w===v)){say('em2','That one is already in the set.');return false}
  change(()=>{const y=mine();y.w=v;if(!y.e&&!y.p)y.e=guess(v)});edit=v;$('ew').value=v;look();return true}
$('ew').onchange=rename;$('ew').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(rename())$('dlg').close()}};
$('eok').onclick=()=>{if(rename())$('dlg').close()};$('erm').onclick=()=>{const w=edit;$('dlg').close();change(()=>cur.items=cur.items.filter(x=>x.w!==w))};
$('dlg').onclick=e=>{if(e.target===$('dlg')&&rename())$('dlg').close()};$('noph').onclick=()=>{change(()=>mine().p='');look()};
async function photo(f){if(!f)return;const at=cur.id,w=edit;say('em2','Adding the photo…');let p;
  try{p=await shrink(f)}catch{return say('em2','I can\'t read that picture. Try a JPEG or PNG.')}
  try{p=await keepPic(p)}catch{return say('em2','The photo could not be saved. Try again in a moment.')}
  if(cur.id!==at||!cur.items.some(x=>x.w===w))return;change(()=>cur.items.find(x=>x.w===w).p=p);if($('dlg').open&&edit===w)look()}
$('ph').onchange=e=>{photo(e.target.files[0]);e.target.value=''};
addEventListener('paste',e=>{const f=[...e.clipboardData?.files||[]].find(f=>f.type.startsWith('image/'));if(f&&$('dlg').open){e.preventDefault();photo(f)}});
$('dlg').ondragover=e=>e.preventDefault();$('dlg').ondrop=e=>{e.preventDefault();photo([...e.dataTransfer.files].find(f=>f.type.startsWith('image/')))};

// ---- ideas from Claude
const LV=['Every single word has exactly three letters and is sounded out letter by letter (pig, sun, net).','Single words are short and easy to sound out, 3 to 5 letters, one syllable (frog, ship, moon).','Single words can be longer, up to 10 letters (tractor, banana), mixed with short ones.'];
const broke=e=>e?.code==='not_granted'?'Claude isn\'t allowed on this page yet. Allow it when asked, then try again.':e?.code==='rate_limited'?'Claude is busy right now. Try again in a few minutes.':'That didn\'t work. Try again.';
$('ask').onclick=async()=>{
  const theme=$('theme').value.trim()||cur.name.trim();if(!theme){$('theme').focus();return say('askm','Say what the words should be about first.')}
  const[nw,np]=$('kind').value.split(',').map(Number),b=$('ask'),at=cur.id;b.disabled=true;b.textContent='Thinking…';say('askm','This takes a few seconds.');
  try{
    const j=await sample.json(`Suggest words for a reading game for a child of about four who knows the letter sounds. The theme, written by a parent: ${JSON.stringify(theme)}.
Give ${nw} single words and ${np} phrases.
- ${LV[$('lvl').value]}
- Single words: real things a small child knows and can see in a picture, US English, lowercase letters a to z only, 2 to 12 letters, no proper names or brand names. No two that sound the same (sun and son).
- Phrases: 3 to 7 words, under 40 characters, lowercase letters only, no punctuation, very easy words, true or gently silly, such as "the pig is wet" or "a big red bus". Each names something that can be seen in a picture.
- Give each one the single emoji that shows it best. If no emoji truly shows it, use "". Prefer things that have one.
- Not these, they are already there: ${cur.items.map(x=>x.w).join(', ')||'none'}.
Answer with JSON only: {"name": a set name of one to three words, "icon": one emoji, "words": [{"word": "pig", "emoji": "🐷"}]}`);
    if(cur.id!==at)return say('askm','You switched sets, so nothing was added.');
    const d=Lists.parse(JSON.stringify({name:j?.name,icon:j?.icon,words:Array.isArray(j?.words)?j.words:[]})),lim=$('lvl').value==='0'?3:12;
    const r=take(d.words.filter(x=>x.w.includes(' ')||x.w.length<=lim).map(x=>({w:x.w,e:EMO.test(x.e)?x.e:''})),{name:d.name,icon:EMO.test(d.icon||'')?d.icon:''});
    say('askm',r.n?`Added ${r.n}. Remove any you don't like, or ask again for more.`:'No new ideas this time. Try a different theme.');
  }catch(e){say('askm',broke(e))}finally{b.disabled=false;b.textContent='Add ideas'}};
$('fill').onclick=async()=>{const b=$('fill'),at=cur.id,ws=cur.items.filter(x=>!x.e&&!x.p).map(x=>x.w);b.disabled=true;b.textContent='Looking…';
  try{const j=await sample.json(`For each of these words or phrases from a small child's reading game, give the single emoji that shows it best, or "" if none truly does: ${JSON.stringify(ws)}. Answer with JSON only, an object from each word or phrase to its emoji.`);
    if(cur.id===at){const got=ws.filter(w=>typeof j?.[w]==='string'&&lastEmoji(j[w]));if(got.length)change(()=>cur.items.forEach(x=>{if(got.includes(x.w)&&!x.e&&!x.p)x.e=lastEmoji(j[x.w])}));say('msg',got.length<ws.length?'No good emoji for: '+ws.filter(w=>!got.includes(w)).join(', ')+'. Tap one to add a photo.':'')}
  }catch(e){say('msg',broke(e))}finally{b.disabled=false;b.textContent='Find emojis'}};

// ---- out to the game, and back in
let lost=0;
const pack=async s=>({name:s.name.trim()||'New set',icon:s.icon||s.items.find(x=>x.e)?.e||'',words:await Promise.all(s.items.map(async x=>{const o={word:x.w};if(x.e)o.emoji=x.e;if(x.p)try{o.img=await asData(x.p)}catch{lost++}return o}))});
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'word-set';
async function out(btn,make,file){btn.disabled=true;lost=0;
  try{const j=await make(),data=JSON.stringify(j);
    if(PUBLIC){const a=el('a',{href:URL.createObjectURL(new Blob([data],{type:'application/json'})),download:file+'.json'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return say('savem',`Saved ${file}.json. Keep it, because clearing your browser also clears the sets on this page.`)}
    if(!downloads)return say('savem','Files can\'t be saved from here. Use "Copy as text", or open this page in a browser.');
    await downloads.save({filename:file+'.json',data});say('savem',`Saved ${file}.json.`+(lost?` ${lost} photo${lost>1?'s':''} could not be read, so the emoji is used instead.`:''))}
  catch(e){say('savem',{declined:'Not saved.',host_unavailable:'This app can\'t save files. Open this page in your phone\'s browser, or use "Copy as text".',rate_limited:'Wait a moment, then try again.',too_large:'The file is too big. Take out a few photos.'}[e?.code]||'The file could not be saved. Try again, or use "Copy as text".')}
  finally{btn.disabled=false}}
$('save').onclick=()=>out($('save'),()=>pack(cur),slug(cur.name));
$('all').onclick=()=>out($('all'),async()=>({sets:await Promise.all(sets.filter(s=>s.items.length).map(pack))}),'my-word-sets');
const asText=s=>(s.name.trim().replace(/[,:;]/g,'')||'New set')+': '+s.items.map(x=>(x.w+' '+x.e).trim()).join(', ');
$('copy').onclick=async()=>{const t=asText(cur);try{await navigator.clipboard.writeText(t);say('savem','Copied. Paste it into Make your own set in the game.')}catch{const a=el('textarea',{value:t,readOnly:true});a.style.cssText='width:100%;height:120px;font:inherit';$('savem').replaceChildren('Copy this text:',a);$('savem').hidden=false;a.select()}};
$('open').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const a=Lists.many(await f.text());if(!a.length)return say('savem','I found no words in that file. Pick a set file, which ends in .json.');
  say('savem','Opening…');let miss=0;
  for(const d of a.reverse()){const s={...fresh(),name:d.name,icon:d.icon||''};for(const x of d.words){let p='';if(x.img)try{p=await keepPic(x.img)}catch{miss++}s.items.push({w:x.w,e:x.e,p})}sets.unshift(s);store(s.id,s);pick(s)}
  say('savem',`Opened ${a.length===1?'"'+(a[0].name||'New set')+'"':a.length+' sets'}.`+(miss?` ${miss} pictures could not be saved.`:''))};

// ---- start
async function start(was){
  const soon=(p,ms)=>Promise.race([Promise.resolve(p).catch(()=>null),new Promise(r=>setTimeout(r,ms,null))]),use=n=>window.claude?.use?claude.use(n):null;
  $('share').hidden=!PUBLIC;draw();state('Opening your sets…');
  Promise.resolve(use('sample')).then(s=>{sample=s;$('ideas').hidden=!s;draw()}).catch(()=>{});Promise.resolve(use('downloads')).then(d=>downloads=d).catch(()=>{});
  if(was?.txt)$('txt').value=was.txt;if(was?.theme)$('theme').value=was.theme;
  const[db,user,as]=await Promise.all([soon(use('db'),9000),soon(use('user'),9000),soon(use('assets'),9000)]),id=user&&await soon(user.id(),5000);
  let first=null;
  if(db&&id&&as){const c=db.collection('data/users/'+id);
    first=await new Promise(ok=>{const t=setTimeout(ok,10000,null);let open=false;
      c.onSnapshot(sn=>{const l=sn.docs.map(d=>plain({...d.data(),id:d.id}));if(!open){if(sn.metadata?.fromCache&&!l.length)return;open=true;clearTimeout(t);return ok(l)}if(cloud&&!sn.metadata?.fromCache)merge(l)},()=>{clearTimeout(t);ok(null)})});
    if(first){cloud=c;assets=as}}
  let here=[];try{here=(await local.all()).map(plain)}catch{}
  const typed=sets;                                     // anything made while the page was opening
  if(cloud){sets=[...typed,...first.filter(s=>!typed.some(t=>t.id===s.id))];
    // sets kept on this device while the account was out of reach move over
    for(const s of here){if(!sets.some(x=>x.id===s.id)){try{for(const x of s.items)if(x.p.startsWith('data:'))x.p=await keepPic(x.p);await cloud.doc(s.id).set(s);sets.push(s)}catch{continue}}local.del(s.id).catch(()=>{})}
  }else sets=[...typed,...here];
  byNew();ready=true;
  if(!used(cur)&&$('dlg').open===false){const s=sets.find(x=>x.id===was?.cur)||sets[0];if(s&&!was?.fresh)cur=s}
  state(cloud?'':HERE);draw();if(pend.size)flush();
}
// changes made on another device
function merge(l){const m=new Map(sets.map(s=>[s.id,s]));
  const nx=l.map(s=>{const o=m.get(s.id);return o&&(pend.has(s.id)||o.at>=s.at)?o:s}).filter(s=>!(pend.has(s.id)&&!pend.get(s.id)));for(const s of sets)if(!nx.some(x=>x.id===s.id)&&pend.has(s.id))nx.push(s);
  const now=nx.find(s=>s.id===cur.id);if(nx.length===sets.length&&nx.every(s=>sets.includes(s)))return;sets=nx;byNew();if(now&&now!==cur){cur=now;past=[]}else if(!now&&!past.some(p=>p.id===cur.id)&&m.has(cur.id)){cur=sets[0]||fresh();past=[]}draw()}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({cur:cur.id,fresh:!used(cur),txt:$('txt').value,theme:$('theme').value}));
hot?.ready?hot.ready(start):start(hot?.data);
}
