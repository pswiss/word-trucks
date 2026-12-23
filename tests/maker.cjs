// The word set maker: makes a set, saves it, and loads the file in the game
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),T={html:'text/html',js:'text/javascript',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0].replace(/\/$/,'/index.html');try{const b=fs.readFileSync(root+u);r.writeHead(200,{'content-type':T[u.split('.').pop()]||'text/plain'});r.end(b)}catch{r.writeHead(404);r.end()}}).listen(8141);
let bad=0;const t=(n,v)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n)};
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:360,height:800}}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('response',r=>r.status()>399&&!/favicon/.test(r.url())&&er.push(r.url()));
 await p.goto('http://localhost:8141/maker/');await p.waitForTimeout(500);
 await p.fill('#txt','Pets & pals: dog, cat 🐱, zzz, the cat is on the mat');await p.click('#addf button');
 await p.click('[aria-label="Edit zzz"]');await p.setInputFiles('#ph',root+'/game/img/mud.jpg');await p.waitForFunction(()=>!noph.hidden);await p.click('#eok');
 t('no ideas box, share box shown',!await p.isVisible('#ideas')&&await p.isVisible('#share'));
 const h=new URL(await p.getAttribute('#send','href'));t('contact link '+h.searchParams.get('title'),h.pathname==='/pswiss/word-trucks/issues/new'&&/cat 🐱/.test(h.searchParams.get('body')));
 await p.waitForTimeout(800);await p.reload();await p.waitForTimeout(500);t('kept after reload: '+await p.textContent('#state'),await p.locator('#items li').count()===4);
 const[d]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);const f=await d.path();t('file '+d.suggestedFilename(),/\.json$/.test(d.suggestedFilename()));
 t('fits the screen',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(process.env.SHOT)await p.screenshot({path:process.env.SHOT,fullPage:true});
 const g=await c.newPage();g.on('pageerror',e=>er.push('game '+e.message));await g.addInitScript(()=>{if(!localStorage.truckWords)localStorage.truckWords='{"setup":1,"tour":1,"duo":1,"vask":1}'});await g.goto('http://localhost:8141/game/');await g.waitForTimeout(500);
 await g.setInputFiles('#file',{name:'x.json',mimeType:'application/json',buffer:fs.readFileSync(f)});await g.waitForTimeout(500);
 const w=await g.evaluate(async()=>(await Lists.all())[0].words.map(x=>[x.w,!!x.img]));t('the game has it '+JSON.stringify(w),w.length===4&&w.some(x=>x[0]==='zzz'&&x[1]));
 t('no errors '+er.join(' '),!er.length);await b.close();srv.close();process.exit(bad?1:0)})();
