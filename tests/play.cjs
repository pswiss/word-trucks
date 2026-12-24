const {chromium}=require('playwright'),http=require('http'),fs=require('fs');
const T={html:'text/html',js:'text/javascript',jpg:'image/jpeg',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const f=__dirname+'/../game'+(q.url==='/'?'/index.html':q.url);try{let b=fs.readFileSync(f);if(f.endsWith('html'))b=b.toString().replace('--st:env(safe-area-inset-top,0px)','--st:44px');r.writeHead(200,{'content-type':T[f.split('.').pop()]||'application/json'});r.end(b)}catch{r.writeHead(404);r.end()}}).listen(8131);
eval(fs.readFileSync(__dirname+'/../game/words.js','utf8').replace('const WORDS','globalThis.WORDS'));const all=Object.keys(WORDS);
(async()=>{const b=await chromium.launch();const bad=[];
const open=async(init,w,h)=>{const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>bad.push(e.message));
 await p.addInitScript(i=>{if(!localStorage.truckWords)localStorage.truckWords=JSON.stringify({setup:1,tour:1,duo:1,stop:false,...i});const st=window.setTimeout;window.setTimeout=(f,ms,...a)=>st(f,ms/25,...a);window.LOG=[];HTMLMediaElement.prototype.play=function(){LOG.push(Object.keys(AUDIO).find(k=>AUDIO[k]===this.src));st(()=>this.dispatchEvent(new Event('ended')),3);return Promise.resolve()}},init);
 await p.goto('http://localhost:8131/');return p};
const st=p=>p.evaluate(()=>JSON.parse(localStorage.truckWords||'{}'));
const go=async p=>{await p.evaluate(()=>{LOG.length=0;document.getElementById('go').click()})};
// plays n rounds inside the page; miss(i) = how many wrong taps
const play=(p,n,miss)=>p.evaluate(async([n,m])=>{const out=[],wt=async f=>{for(let i=0;i<400;i++){if(f())return;await new Promise(r=>requestAnimationFrame(r))}throw Error('stuck '+f)};
 for(let i=0;i<n;i++){await wt(()=>win.hidden&&WORDS[LOG.at(-1)]&&trucks.children.length);const w=LOG.at(-1),o=[...trucks.children].map(x=>x.dataset.w);const f=[...trucks.children].filter(x=>{const t=x.querySelector('text').getBoundingClientRect(),r=x.querySelector('rect').getBoundingClientRect();return t.width>r.width*.95||x.getBoundingClientRect().right>innerWidth}).length;
  for(let k=0;k<(m[i%m.length]);k++){const c=LOG.length;[...trucks.children].find(x=>x.dataset.w!==w).click();await wt(()=>LOG.length>c+1&&!game.classList.contains('wait'))}
  [...trucks.children].find(x=>x.dataset.w===w).click();await wt(()=>!win.hidden&&next.style.visibility==='');
  const L=word.firstChild.getBoundingClientRect(),R=word.lastChild.getBoundingClientRect(),N=next.getBoundingClientRect();const over=R.right>N.left&&(R.bottom-parseFloat(getComputedStyle(word).fontSize)*.18)>N.top;
  out.push([w,o,JSON.parse(localStorage.truckWords).lvl,f,L.left<4||R.right>innerWidth-4||Math.abs(L.top-R.top)>L.height*.3||over]);LOG.push('x');win.click()}return out},[n,miss]);
const chk=(tag,o)=>{for(const[w,c,,f,x]of o)if(!c.includes(w)||new Set(c).size!==c.length||c.length<3||f||x)bad.push(tag+JSON.stringify([w,c,f,x]))};
await Promise.all([
 (async()=>{const p=await open(null,360,800);await go(p);let o=await play(p,34,[0]);chk('A',o);console.log('perfect: levels',o.map(x=>x[2]+1).join(''),'trucks',o.map(x=>x[1].length).join(''));o=await play(p,12,[2,0,1]);chk('A2',o);console.log('with misses: levels',o.map(x=>x[2]+1).join(''),'trucks',o.map(x=>x[1].length).join(''),o.map(x=>x[0]).join())})(),
 (async()=>{for(const [i,s] of [{s:{up:2},n:20,off:['in'],lv:'auto'},{s:{},n:3,g:{long:2},on:['short','long'],off:[],lv:'auto'},{s:{},n:0,on:['short'],off:[],lv:'hard'}].entries()){const p=await open(s,412,915);await go(p);chk('mig',await play(p,2,[0]));console.log('old save',i,JSON.stringify(await st(p)))}})(),
 ...[[360,800],[800,360],[820,1180],[1180,820]].map(async([w,h])=>{const seen=new Set();for(const l of[3,4,5,6]){const p=await open({v:2,s:Object.fromEntries(all.map(x=>[x,9])),mode:'me',ch:4,lens:[l],lv:'hard'},w,h);await go(p);const o=await play(p,l===3?36:14,[0]);chk(w+'x'+h,o);if(o.some(x=>x[1].length!==4))bad.push('not4');for(const x of o)x[1].forEach(y=>seen.add(y))}console.log(w,h,'words shown',seen.size)})]);
console.log('bad',bad.slice(0,8));await b.close();srv.close()})();
