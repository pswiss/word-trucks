const {chromium}=require('playwright'),http=require('http'),fs=require('fs');
const T={html:'text/html',js:'text/javascript',jpg:'image/jpeg',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const f=__dirname+'/../game'+(q.url==='/'?'/index.html':q.url);try{const b=fs.readFileSync(f);r.writeHead(200,{'content-type':T[f.split('.').pop()]||'application/json'});r.end(b)}catch{r.writeHead(404);r.end()}}).listen(8140);
(async()=>{const b=await chromium.launch();
await Promise.all([['ph',360,800,1],['la',800,360,1],['ip',1180,820,0],['pp',820,1180,0]].map(async([n,w,h,nat])=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});const p=await c.newPage(),er=[],ok=[];const t=(x,y)=>(y?ok:er).push(x);p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>{er.push('dialog');d.dismiss()});
 await p.addInitScript(nat=>{if(!localStorage.truckWords)localStorage.truckWords='{"setup":1,"tour":1,"duo":1,"vask":1}';window.LOG=[];window.SPOKE=[];const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){LOG.push(Object.keys(AUDIO).find(k=>AUDIO[k]===this.src));return o.call(this)};
  if(nat)window.Native={wide(){},hush(){},say:(w,r,pi,id)=>{SPOKE.push(w+r);LOG.push(w);setTimeout(()=>nativeSpoken(id),r<.6?900:400)},voice:()=>true,keys:on=>window.KEYS=on,copy:t=>window.COPIED=t,shared:()=>{const s=window.SH||'';window.SH='';return s}};
  else{window.speechSynthesis.speak=u=>{SPOKE.push(u.text+u.rate);LOG.push(u.text);setTimeout(()=>u.onend(),u.rate<.6?900:400)}}},nat);
 await p.goto('http://localhost:8140/');await p.waitForTimeout(200);await p.screenshot({path:`/tmp/x_${n}_0.png`});
 // settings: a quick tap must not open them
 await p.click('#hubgo');await p.click('#more');t('quick tap keeps settings shut',await p.evaluate(()=>!dlg.open));await p.click('#hback');
 // say it game
 await p.click('#go2');await p.waitForTimeout(500);await p.screenshot({path:`/tmp/x_${n}_1.png`});
 await p.click('#wall');await p.click('#wall');await p.mouse.click(w*.5,h*.3);if(nat){t('keys off while shut',await p.evaluate(()=>!window.KEYS));await p.evaluate(()=>{nativeKey('up');nativeKey('up');nativeKey('up')})}
 await p.waitForTimeout(200);t('stays shut for the child',await p.evaluate(()=>!!document.getElementById('wall')));
 const cdp=await c.newCDPSession(p);const tl=(a)=>cdp.send('Input.dispatchTouchEvent',a);
 const u=await p.locator('#unl').boundingBox();await p.mouse.move(u.x+20,u.y+20);await p.mouse.down();await p.waitForTimeout(2200);await p.mouse.up();await p.click('#gstart');
 await p.waitForFunction(()=>document.querySelector('.sayit .truck'),null,{timeout:6000});await p.waitForTimeout(1000);await p.screenshot({path:`/tmp/x_${n}_2.png`});
 const w1=await p.evaluate(()=>document.querySelector('.truck').dataset.w);await p.click('.truck');await p.waitForTimeout(300);t('a tap does not advance',await p.evaluate(w=>win.hidden&&document.querySelector('.truck').dataset.w===w,w1));
 const sig=async k=>{if(nat)return p.evaluate(k=>nativeKey(k),k);await tl({type:'touchStart',touchPoints:[k==='up'?{x:w-20,y:20,id:1}:{x:20,y:h-20,id:1}]});await p.waitForTimeout(600);await tl({type:'touchEnd',touchPoints:[]})};
 await sig('down');await p.waitForTimeout(500);await p.screenshot({path:`/tmp/x_${n}_3.png`});await p.waitForTimeout(2600);t('help 1: the sounds '+await p.evaluate(()=>LOG.slice(-3).join()),await p.evaluate(()=>/^[sy]_/.test(LOG.at(-1))&&win.hidden));
 await sig('down');await p.waitForTimeout(3200);t('help 2: the slow word',await p.evaluate(w=>LOG.at(-1)===w+'_slow',w1));await sig('down');await p.waitForTimeout(2000);t('help 3: the word',await p.evaluate(w=>LOG.at(-1)===w&&win.hidden,w1));
 await sig('up');await p.waitForFunction(()=>!win.hidden&&next.style.visibility==='',null,{timeout:9000});t('up shows picture',true);await sig('up');await p.waitForTimeout(1200);const w2=await p.evaluate(()=>win.hidden&&document.querySelector('.truck')?.dataset.w);t('next word '+w1+'>'+w2,w2&&w2!==w1);
 await p.click('#home');if(nat)t('keys off',await p.evaluate(()=>KEYS===false));
 // lists
 await p.evaluate(()=>hubgo.click());const bx=await p.locator('#more').boundingBox();await p.mouse.move(bx.x+9,bx.y+9);await p.mouse.down();await p.waitForTimeout(1000);await p.mouse.up();t('hold opens settings',await p.evaluate(()=>dlg.open));await p.screenshot({path:`/tmp/x_${n}_4.png`});
 if(nat){await p.evaluate(()=>{ok.click();SH='Farm animals: pig 🐷, hen 🐔, cow 🐄, dog 🐶, <img src=x onerror=alert(1)>, sheep 🐑, up';nativeShared()})}else{await p.click('[data-t=lists]');await p.click('#own>summary');await p.fill('#txt','Farm animals: pig 🐷, hen 🐔, cow 🐄, dog 🐶, sheep 🐑, up');await p.click('#check')}
 await p.waitForTimeout(150);await p.screenshot({path:`/tmp/x_${n}_5.png`});await p.click('#add');await p.waitForTimeout(300);
 await p.setInputFiles('#file',{name:'l.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({name:'Two',words:[{word:'bee',emoji:'🐝'},{word:'duck',img:'data:image/svg+xml,x'}]}))});await p.waitForFunction(()=>/Two/.test(msg.textContent),null,{timeout:9000});t('file added '+await p.textContent('#msg'),/Added "Two"/.test(await p.textContent('#msg')));await p.waitForTimeout(300);
 await p.click('#mine .set:has-text("Two") >> summary');await p.waitForTimeout(150);
 await p.setInputFiles('#mine .set:has-text("Two") >> .w input >> nth=0',__dirname+'/../game/img/mud.jpg');await p.waitForTimeout(500);await p.screenshot({path:`/tmp/x_${n}_6.png`});
 if(n==='ph'){await p.click('#copy');t('copy',await p.evaluate(()=>/farm animals/.test(COPIED)))}
 for(const q of['kid','games','lists','play','sayt','about']){await p.evaluate(q=>document.querySelector(`[data-t=${q}]`).click(),q);t(q+' no side scroll',await p.evaluate(()=>scr.scrollWidth<=scr.clientWidth));if(n==='ph')await p.screenshot({path:`/tmp/x_ph_${q}.png`})}
 await p.reload();await p.waitForTimeout(400);t('lists kept '+await p.evaluate(()=>Object.keys(WORDS).length),await p.evaluate(()=>'pig' in WORDS&&'bee' in WORDS&&/jpeg/.test(WORDS.bee.img)));
 await p.click('#go');const seen=[];for(let i=0;i<4;i++){await p.waitForFunction(()=>win.hidden&&document.querySelectorAll('.truck').length>2&&WORDS[LOG.at(-1)],null,{timeout:8000});const x=await p.evaluate(()=>LOG.at(-1));seen.push(x+'<'+await p.$$eval('.truck',e=>e.map(y=>y.dataset.w).join('/')));await p.waitForTimeout(500);await p.click(`.truck[data-w="${x}"]`);await p.waitForFunction(()=>!win.hidden&&next.style.visibility==='',null,{timeout:9000});if(['pig','hen','cow','dog'].includes(x))await p.screenshot({path:`/tmp/x_${n}_7.png`});await p.evaluate(()=>{LOG.push('-');win.click()})}
 console.log(n,'OK',ok.length,ok.filter(x=>/help|next|file|kept/.test(x)).join('; '),'| seen',seen.join(' '),'| spoke',await p.evaluate(()=>SPOKE.slice(-3).join()),'| BAD',er)}).map(x=>x.catch(e=>console.log('FAIL',e.message.slice(0,300)))));await b.close();srv.close()})();
