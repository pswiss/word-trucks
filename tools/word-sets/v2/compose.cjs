// Puts a phrase's picture together: what is on, in, or held by what
module.exports=({put,CUT,SCENE,BGF,h})=>{
const {at,em,rd,land,water,P,C,Q,E,l,L,drop,zoom,arrow,mud,splat,pick,dump,box,van,flat,car,bus,I,R,Y,B,N,O,WD,GL,G,D,cloud,sky,st,plain}=h,{hill2,road,sun,face,burst,FACE,T,hutb,BG}=SCENE,S=SCENE.h;
const set=s=>new Set(s.split(' '));
const VEH=set('truck pickup van car racecar bus cab jet tractor firetruck motorbike trolley subway helicopter ambulance bike scooter train tram boat ship canoe jeep tanker mixer digger bulldozer crane forklift camper tricycle rocket ferry sailboat');
const TINY=set('bug bee ant fly spider beetle mosquito butterfly snail worm key ring button nut tooth pearl strawberry cherry pin thread candy drip moth hedgehog');
const SMALL=set('egg plum pear kiwi bun jam cookie cup mug book pen phone mushroom tag shell star juice tea spoon rose flower tulip clam sock boot shoe sneaker slipper apple peach carrot lemon taco cake bird chick duckling mouse rat frog crow gull crab fish goldfish shrimp starfish lizard squirrel bell lamp bow crown scarf hat cap wig glasses sunglasses radio plant beetle coconut bone hammer drill wrench bolt nail doll teddy flag tire');
const sz=n=>TINY.has(n)?.62:SMALL.has(n)?.82:1;
const bgv=n=>VEH.has(n)&&!['boat','ship','canoe','sailboat','ferry'].includes(n);
const fc=n=>CUT['f_'+n]?'f_'+n:n;
// where the head is on animals drawn whole: x and eye height as shares of the picture
const HX={goat:.24,ram:.24,sheep:.24,dog:.25,cat:.25,crab:.5,octopus:.5,squid:.62,clam:.5,lobster:.5,shark:.3,whale:.3,turtle:.16,snail:.14,spider:.5,bee:.3,ant:.2,cactus:.5,skull:.5,robot:.5,snowman:.5,owl:.5,onion:.5,pumpkin:.5,scarecrow:.5,mole:.5,lizard:.2,giraffe:.22,elephant:.35,crocodile:.2,turkey:.17,duck:.25,baby:.5,seahorse:.4,sun:.5,moon:.5,fish:.3,king:.5,man:.5,dolphin:.3,kangaroo:.3};
const HAT=set('hat cap wig crown helmet'),EYE=set('glasses goggles sunglasses mask'),NECK=set('scarf bib tie necklace medal ribbon bow sweater beard');
const ground=(n,th)=>VEH.has(n)&&!['boat','ship','canoe','sailboat','ferry','raft'].includes(n)?BGF['trucks-and-tools']():BGF[th]();
const sea=()=>land()+water(560);
const arc=(col,y=520)=>`<ellipse cx="600" cy="${y+620}" rx="900" ry="620" fill="${col}" ${st}/>`;
const wetd=()=>[[220,200],[330,420],[960,230],[880,450],[600,110],[450,150],[760,130],[1030,520],[170,560]].map(([x,y])=>drop(x,y,1.7)).join('');
const steam=(x,y)=>[-90,0,90].map(d=>l(`M${x+d} ${y}q-40-50 0-100t0-100`,'#fff',20)).join('');
const nap=(n,bg)=>bg+at(610,745,1.5,T.bed)+put(fc(n),330,575,270,250,{rot:-12}).svg+at(610,745,1.5,Q(-125,-160,415,100,B))+em('💤',660,400,260);
function wear(n,it,bg){
  const f=n==='king'?'dadhead':n==='moon'?'moonface':FACE[n]?'f_'+n:n,hx=FACE[n]?.5:HX[n]??.25;
  if(n==='snowman'&&it==='hat'){const a=put('snowman',560,785,700,660);return bg+a.svg+at(820,a.y0+90,1,arrow(0,0,90))}
  if(it==='wig'){const full=FACE[n]||hx===.5,a=put(f,600,full?770:765,620,full?500:520),fw=full?a.w*(n==='pumpkin'?.8:.95):a.w*.3,W=fw*1.5,H=W*.76,x=a.x0+a.w*hx,t=full?a.y0:a.topAt(hx);return bg+a.svg+put('wig',x,t+fw*(full?.12:.1)+H*.5,W,H*1.2).svg}
  if(HAT.has(it)){const a=put(f,600,765,640,470),x=a.x0+a.w*hx,top=a.topAt(hx),w=Math.min(a.w*(hx===.5?.62:.42),330);
    const o=put(it,x,top+(it==='wig'?w*.42:w*.12)+(FACE[n]?14:0),it==='wig'?w*1.25:w,300);return bg+a.svg+o.svg}
  if(EYE.has(it)){const a=put(f,600,745,700,560),x=a.x0+a.w*(hx===.25?.22:hx),y=a.y0+a.h*(FACE[n]?.5:{fish:.5,goat:.28,crab:.38,sun:.5}[n]??.35),w=a.w*(FACE[n]?.74:n==='sun'?.62:n==='crab'?.5:.36);const o=put(it,x,0,w,w);return bg+a.svg+at(0,y+o.h/2,1,o.svg)}
  if(n==='penguin'){const a=put('penguin',600,770,640,620);return bg+a.svg+put('scarf',a.x0+a.w*.45,a.y0+a.h*.72,230,230).svg}
  const a=put(f,600,FACE[n]?560:745,640,FACE[n]?450:560),big=a.w*(FACE[n]?.62:n==='man'||n==='king'?.34:.46),p={goat:[.3,.62],sheep:[.3,.72],giraffe:[.3,.52],snowman:[.5,.6],penguin:[.5,1],king:[.5,.9],man:[.5,.85]}[n]||[.5,1.0];
  const o=put(it,a.x0+a.w*(FACE[n]?.5:p[0]),0,it==='sweater'?430:big,it==='sweater'?380:big);const yy=a.y0+a.h*(FACE[n]?.93:p[1]);
  return bg+(it==='sweater'?at(0,yy+o.h-20,1,o.svg)+a.svg:a.svg+at(0,FACE[n]?yy+o.h-10:yy+o.h/2,1,o.svg))}
function has(n,it,th,p){
  let bg=ground(n,th);
  if(it==='nap')return nap(n,bg);
  if(p==='the man has a beard'){const a=put('man',600,770,640,620);return bg+a.svg+put('beard',600,765,250,200).svg}
  if(n==='doctor'||n==='astronaut'&&it==='cat'){const a=put(n,420,775,560,570);return bg+a.svg+put(it,880,770,330,310).svg}
  if(['octopus','squid','whale','shark','turtle','lobster','clam','crab','seahorse','fish','seal','dolphin','mermaid','otter','gull'].includes(n)&&!HAT.has(it)&&!EYE.has(it)){const a=put(n,430,740,560,480);return bg+a.svg+put(it,910,720,300,280).svg}
  if(HAT.has(it)||EYE.has(it)||NECK.has(it))return wear(n,it,bg);
  if(n==='pickup')return rd()+at(600,735,1.2,pick(B,at(-190,-235,.95,`<g transform="translate(-600 -745)">${put('log',600,745,360,230).svg}</g>`)));
  if(n==='forklift')return rd()+CUT.forklift+put('box',870,668,250,230).svg;
  if(n==='firetruck')return rd()+put(n,470,745,700,520).svg+L('M760 560q90-160 230-130l110-10',Y,24)+P('M1090 398l70-16 12 60-74 18z',G);
  if(n==='ship')return sea()+put(n,560,720,760,560).svg+put('flag',760,330,200,230).svg+water(690,'#36a0cc');
  if(n==='horse'){const a=put('horse',600,765,720,620);return bg+a.svg+put('saddle',a.x0+a.w*.56,a.topAt(.56)+70,210,150).svg}
  if(n==='magnet')return rd()+put('magnet',470,740,480,470).svg+put('nail',910,640,140,260,{rot:70}).svg+l('M700 480h70M700 560h60','#ffe27a',14);
  if(it==='umbrella')return bg+put(n,470,770,460,430).svg+put('umbrella',760,560,470,470).svg;
  if(it==='balloon')return bg+put(n,430,770,500,440).svg+put('balloon',850,570,360,470).svg;
  if(it==='skis')return BGF.snow()+put(n,440,760,460,460).svg+put('skis',860,750,380,380).svg;
  const tall=set('mop broom vacuum fan flag').has(it);
  const a=put(n,410,770,560,500),b=put(it,870,765,350,tall?470:TINY.has(it)?190:300);
  return bg+a.svg+b.svg}
// things that sit on top of something
const FLAT=set('mud jam ring bandage soap web drip');
function on(a,b,th,p){
  const fa=n=>['cat','dog','pig','cow','hen','fox','bear','frog','lion','penguin','monkey','goat'].includes(n)?n:n;
  const s=sz(a);
  // whole scenes
  if(b==='hill')return a==='rainbow'?BG.day+put(a,600,620,1000,560).svg+hill2():BG.day+'<path d="M-50 800Q600 180 1250 800z" fill="#7cbd6b"/>'+put(a,600,505,460,400).svg;
  if(b==='mountain')return BG.day+P('M120 800L600 330l480 470z','#8a97a3')+P('M600 330l-130 127 60 40 70-50 70 60 65-45z','#fff')+put(a,600,345,320,280).svg;
  if(b==='moon')return BG.sky.replace(/<path d="M0 [\s\S]*$/,'')+`<rect width="1200" height="800" fill="#34609d"/>`+[[120,140],[300,90],[1040,120],[930,260],[170,360]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')+arc('#e6e3d3',540)+[[300,690,70],[820,660,90],[560,740,50],[1050,740,60]].map(q=>E(q[0],q[1],q[2],q[2]*.35,'#cfcab5')).join('')+em('🌍',1010,260,170)+put(a,600,580,480,430).svg;
  if(b==='planet')return BG.sky+put('planet',600,780,900,560).svg+put(a,600,400,330,300).svg;
  if(b==='cloud')return BG.day+cloud(330,620,3)+put(a,600,560,520,a==='bird'?300:380).svg;
  if(b==='lake'||b==='pond')return land()+`<ellipse cx="600" cy="640" rx="560" ry="150" fill="#36a0cc" stroke="#6fae5a" stroke-width="16"/>`+l('M200 640q50-20 100 0M900 690q50-20 100 0','#8fd9f0',9)+put(a,600,690,500,430*(s<1?.75:1)).svg+l('M340 700q60-24 120 0t120 0 120 0 120 0','#8fd9f0',12);
  if(b==='road')return rd()+put(a,600,755,520,430).svg;
  if(b==='bridge')return S.bridge(put(a,600,474,520,330).svg);
  if(b==='ice')return BG.sea+P('M180 800l60-230 720-20 80 250z','#e6f6fd')+put(a,600,590,520,430).svg;
  if(b==='nest'){return BGF[th]()+put('hen',600,600,480,440).svg+put('nest',600,765,640,330).svg}
  // faces and body parts, large
  if(b==='face'||b==='head'||b==='hair'||b==='toe'||b==='shoulder'||b==='neck'||b==='chin'){
    if(b==='toe'){const q=put('foot',620,760,760,600);return BGF[th]()+q.svg+put(a,q.x0+q.w*.85,q.topAt(.85)+20,210,180).svg}
    if(b==='shoulder')return BG.room+CUT.shoulder+put(a,790,365,240,210).svg;
    if(b==='neck')return BG.room+em('🦒',560,800,760)+[0,1].map(i=>drop(560+i*40,420+i*80,2.4)).join('')+arrow(760,0,0).replace(/^/,'');
    if(b==='head'){const q=at(600,1250,1.55,'');return BG.room+`<g transform="translate(600 1390) scale(1.6)">${`<g transform="translate(-600 -1420) scale(1)">`}</g></g>`+`<g transform="translate(600 800) scale(.8) translate(-600 -765)">${CUT.head}</g>`+put(a,600,a==='wig'?655:HAT.has(a)?470:440,a==='wig'?560:360,a==='wig'?520:300).svg}
    if(b==='chin')return BG.room+CUT.head+put('jam',1010,770,220,220).svg+`<path transform="translate(0 34)" d="M530 575q70 50 140 0l-20 46q-50 34-100 0z" fill="#d6223a" stroke="${I}" stroke-width="6"/>`;
    return BG.room+CUT.face+(a==='mud'?[[430,480,1],[760,520,.9],[640,310,.7]].map(q=>`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]*.32})">${mud(0,0,300)}</g>`).join('')+splat(500,740):put(a,770,550,170,150).svg)}
  if(['nose','ear','finger','leg','foot','hand','arm','lip'].includes(b)){
    const q=put(b,600,770,820,b==='finger'?500:set('bug bee fly butterfly').has(a)?530:620),sv=BGF[th]()+q.svg,cx=600;
    if(a==='mud')return sv+`<g transform="translate(${cx} 560) scale(.55)">${mud(0,0,300)}${splat(0,-60)}</g>`;
    if(a==='jam')return sv+`<path d="${b==='lip'?'M480 600q120 70 240 0l-20 60q-30 50-60 0-40 70-80 0-30 20-60-60z':'M540 250q60-70 120 0l10 60q-20 60-46 0-20 70-44 0-24 40-44-10z'}" fill="#d6223a" stroke="${I}" stroke-width="6"/>`+put('jam',1040,770,220,220).svg;
    if(a==='soap')return sv+put(a,610,590,260,220).svg+[[430,420,26],[780,480,34],[720,330,22],[480,600,20]].map(z=>`<circle cx="${z[0]}" cy="${z[1]}" r="${z[2]}" fill="#fff" opacity=".85" stroke="#8fc7e8" stroke-width="5"/>`).join('');
    if(a==='bandage')return sv+put(a,600,b==='nose'?600:560,300,240).svg;
    if(a==='ring')return sv+(b==='finger'?`<ellipse cx="${q.x0+q.w*.36}" cy="${q.y0+q.h*.3}" rx="62" ry="20" fill="none" stroke="${I}" stroke-width="34"/><ellipse cx="${q.x0+q.w*.36}" cy="${q.y0+q.h*.3}" rx="62" ry="20" fill="none" stroke="${Y}" stroke-width="20"/>`:'')+put('ring',b==='finger'?930:600,b==='finger'?600:560,b==='finger'?260:190,240).svg;
    if(a==='sock')return BGF[th]()+put('foot',400,765,480,460).svg+put('sock',850,765,430,470).svg;
    const fx={nose:.5,ear:.45,finger:.36,leg:.35,foot:.6,hand:.5,arm:.3}[b];return sv+put(a,q.x0+q.w*fx,q.topAt(fx)+14,260*(TINY.has(a)?.9:1),220).svg}
  if(b==='glasses')return BGF[th]()+put('glasses',600,740,820,420).svg+put(a,410,500,190,170).svg;
  // stuck to the front
  if(b==='wall')return h.plain('#cfe4f2')+[...Array(8)].map((_,j)=>[...Array(12)].map((_,i)=>Q(i*110-(j%2)*55,j*84,110,84,'#c9543a')).join('')).join('')+Q(-20,640,1240,180,'#b9c2c9')+put(a,600,480,a==='plug'?260:300,300).svg;
  if(b==='door')return BGF[th]()+put('door',600,790,560,760).svg+put(a,600,400,190,190).svg;
  if(a==='tag'||a==='dot'||a==='heart'&&b!=='box'||a==='flag'&&b==='jeep'||b==='flag'){
    const q=put(b==='flag'?'blueflag':b,600,b==='flag'?780:750,860,640),x=b==='flag'?q.x0+q.w*.58:600,y=q.y0+q.h*(b==='flag'?.42:b==='lid'?.28:.66);
    if(a==='flag')return ground(b,th)+q.svg+put('flag',560,q.topAt(.45)+20,260,300).svg;
    return ground(b,th)+q.svg+(a==='dot'?C(x,y,46,'#8a4bd0'):put(a,x,y+(a==='tag'?110:95),a==='tag'?250:230,b==='flag'?190:180).svg)}
  if(a==='web')return BGF[th]()+put('gate',600,765,900,600).svg+put('web',600,640,400,380).svg+put('spider',700,520,110,100).svg;
  if(b==='leaf'){return BGF[th]()+P('M160 640Q420 380 1060 560 760 840 160 640z',N)+l('M160 640q420-70 880-76M420 610l90-90M600 588l100-80M480 612l90 90M680 590l110 90','#1b6332',10)+put(a,620,600,380*s,340*s).svg}
  if(b==='rug'||b==='mat')return BG.room+put(b,600,775,960,320).svg+put(a,600,690,460*s,400*s).svg;
  if(b==='drum'||b==='table'||b==='desk'||b==='bed'||b==='sofa'||b==='box'||b==='book'){
    const W={drum:[620,440],table:[900,400],desk:[900,400],bed:[960,430],sofa:[860,480],box:[600,420],book:[560,400]}[b],q=put(b==='book'?'crate':b,600,770,...W);
    if(b==='book'){const bk=Q(260,620,680,130,R,16)+Q(290,640,650,90,'#fff',6)+l('M300 665h630M300 690h630M300 712h630',D,5)+Q(250,600,690,40,R,14);return BGF[th]()+bk+put(a,600,606,480,360*s).svg}
    const fr={bed:.62,table:.5,sofa:.5}[b]??.5,y=b==='sofa'?q.y0+q.h*.66:b==='drum'?q.topAt(.5)+50:q.topAt(fr)+(b==='bed'?14:6);
    if(a==='sit')return BG.room+q.svg+put('teddy',650,y,360,340).svg;
    if(b==='bed'&&set('vest skirt pants pajamas').has(a))return BGF[th]()+q.svg+put(a,q.x0+q.w*fr,y+40,380,350).svg;
    return BGF[th]()+q.svg+put(a,q.x0+q.w*fr,y,430*s,340*(s<.7?.75:s)).svg}
  if(b==='chair'){const q=put('chair',600,775,520,620);return BG.room+q.svg+put(a,600,q.y0+q.h*.62,320,290).svg}
  if(b==='stairs')return BG.room+at(600,765,1.6,T.steps)+put(a,730,475,300,260).svg;
  if(b==='plate')return BG.room+E(600,640,430,120,'#fff')+E(600,630,300,76,'#dff1fa')+put(a,600,660,400,300).svg;
  if(b==='pillow'){const q=put('pillow',600,770,820,420);return BG.room+q.svg+put(a,600,q.topAt(.5)+80,250,220).svg}
  if(b==='shell')return BG.sea+put('shell',650,770,520,420).svg+put(a,560,430,300,330).svg;
  if(b==='parachute')return BG.day+put('parachute',600,760,700,700).svg.replace(/$/,'')+put(a,600,770,330,280).svg;
  if(b==='plane')return BG.day+put('plane',600,760,700,480).svg+put(a,560,470,320,280).svg;
  if(b==='rocket')return BG.sky+put('rocket',560,790,640,560).svg+put(a,600,400,300,260).svg;
  if(b==='truck'){if(a==='log')return rd()+at(610,745,1.15,flat(R))+put('log',450,575,480,320).svg;const cx=a==='elephant'?450:450;return rd()+at(610,745,1.15,flat([R,B,N,O][a.length%4]))+put(a,cx,575,540,390*(s<.8?.8:1)).svg}
  if(['bus','train','tram','trolley','van','car','tractor','tank','forklift','jeep','ferry','sub','raft','ship','boat','sailboat','sled','wagon','bike','motorbike','scooter','skateboard','tricycle'].includes(b)){
    const wat=set('ferry sub raft ship boat sailboat').has(b),W={skateboard:[820,300],sled:[760,360],wagon:[780,400],raft:[820,240],scooter:[560,520],bike:[640,440],tricycle:[620,420]}[b]||[780,430];
    const q=put(b,600,wat?720:760,...W),fr={tractor:.42,forklift:.3,scooter:.35,bike:.42,motorbike:.45,tricycle:.35,ship:.4,boat:.5,sailboat:.7,train:.5,sub:.62,tank:.4,sled:.45,ferry:.5,car:.45,jeep:.5,trolley:.5,wagon:.38}[b]??.5;
    let y=b==='wagon'?q.y0+q.h*.42:b==='scooter'?q.y0+q.h*.82:b==='sailboat'?q.y0+q.h*.85:q.topAt(fr)+(set('bike motorbike tricycle').has(b)?24:10);
    if(b==='forklift')y=q.y0+16;if(b==='trolley')y=q.y0+q.h*.3;
    const bg=wat?sea():set('sled').has(b)?BGF.snow():rd(),A=put(a,q.x0+q.w*(b==='scooter'?.55:fr),y,420*Math.max(s,.75),Math.min(330,y-20)*Math.max(s,.75));
    const front=wat?water(700,'#36a0cc'):'';
    if(a==='snow')return BGF.snow()+at(600,745,1.7,van(R))+P('M230 285q40-70 200-60t240-10q120-20 150 70 20 50-30 40-40 40-80 0-40 40-90 0-60 50-110 0-50 40-100 0-60 40-110-4-100 20-70-36z','#fff')+[...Array(18)].map((_,i)=>C(60+i*66,60+(i*137)%400,10,'#fff').replace(/ stroke[^/]*/,'')).join('');
    return b==='scooter'||b==='bike'||b==='tricycle'||b==='motorbike'?bg+q.svg+A.svg:bg+q.svg+A.svg+front}
  if(b==='cat'||b==='cub'||b==='vet'){
    if(b==='vet')return rd()+put('doctor',600,785,560,560).svg+put('wig',600,475,480,440).svg;
    return wear(b==='cub'?'bear':'cat',a,ground(b,th))}
  if(b==='cap'||b==='hat'){
    if(a==='rain'||a==='star'&&0)return BG.day+cloud(420,190,2,'#c3ccd8')+put('hat',600,770,560,360).svg+[300,430,560,700,830].map((x,i)=>drop(x,330+(i%2)*60,1.8)).join('');
    const q=put(b,600,770,680,430);return BGF[th]()+q.svg+put(a,600,q.topAt(.5)+14,a==='rainbow'?500:300,a==='feather'?300:270).svg}
  if(b==='snowman'){const q=put('snowman',600,780,620,620);return BGF.snow()+q.svg+(a==='hat'?at(840,q.y0+80,1,arrow(0,0,90)):put(a,600,q.topAt(.5)+14,190,160).svg)}
  if(b==='scarecrow')return BG.grass+`<g transform="translate(600 780) scale(.95) translate(-600 -745)">${CUT.scarecrow}</g>`+put(a,820,430,240,200).svg+put(a,600,175,220,180).svg;
  if(b==='cake'&&a==='candle')return BG.room+put('table',600,790,1000,200).svg+put('cake',600,610,520,430).svg+put('candle',600,250,120,190).svg;
  if(b==='corn')return BGF[th]()+put('corn',600,770,640,520).svg+put(a,620,470,230,200).svg;
  if(b==='anchor')return BG.sea+put('anchor',600,775,560,560).svg+put(a,600,270,300,250).svg;
  if(b==='ladder'){const q=put('ladder',600,780,420,560);return BGF[th]()+q.svg+put(a,600,q.y0+30,300,230).svg}
  if(b==='lamp'){const q=put('lamp',600,775,520,480);return BGF[th]()+q.svg+put(a,600,q.topAt(.5)+10,300,250).svg}
  if(b==='gate'||b==='fence'){const q=b==='gate'?put('gate',600,775,900,470):null,y=q?q.y0+50:420;return BGF[th]()+(q?q.svg:CUT.fence)+put(a,600,y,360,320).svg}
  if(b==='log')return land()+at(600,765,1.5,P('M-300-150h560a75 75 0 0 1 0 150h-560z','#a5714a')+E(-300,-75,52,75,'#e7bd8b'))+put(a,610,548,440*Math.max(s,.7),380*Math.max(s,.7)).svg;
  if(b==='rock'){const bg=['sea-animals'].includes(th)?BGF.beach():land(),q=put('rock',600,775,780,360);return bg+at(600,775,1.35,T.rock)+put(a,600,410+(s<1?6:0),420*s,370*s).svg}
  if(b==='hut'||b==='barn'||b==='lighthouse'||b==='mailbox'||b==='television'||b==='bell'||b==='hay'||b==='pumpkin'||b==='mushroom'||b==='bucket'||b==='bread'||b==='bun'||b==='cake'||b==='elephant'||b==='rhino'||b==='whale'||b==='gorilla'||b==='rose'||b==='tulip'||b==='jug'||b==='lid'){
    let vv=0;const T1={barn:[800,480],hut:[780,460],hay:[820,360],elephant:[720,480],rhino:[760,460],whale:[820,440],bread:[620,430],bun:[620,340],rose:[520,540],tulip:[520,520],gorilla:[640,560]}[b]||[620,470],fr={elephant:.55,rhino:.5,whale:.35,gorilla:.3,rose:.5,tulip:.45}[b]??.5;
    const q=put(b,600,775,...T1);let y=q.topAt(fr)+16;const bg=BGF[th]();
    if(a==='jam')return bg+q.svg+`<path d="M${600-150} ${y+40}q150-80 300 0l-14 60q-30 50-60 0-40 90-80 6-50 60-84-6-40 40-62-60z" fill="#d6223a" stroke="${I}" stroke-width="8"/>`+put('jam',1040,775,230,240).svg;
    return bg+q.svg+put(a,q.x0+q.w*fr,y,330*Math.max(s,.65),Math.min(330,y-10)*Math.max(s,.65)).svg}
  throw Error('on '+b)}
const LOW=new Set();
function inn(a,b,th,p){
  const s=sz(a),bg0=BGF[th]();
  // places
  if(b==='mud'||b==='puddle'){const v=VEH.has(a),col=b==='mud';const blob=(x,y,w)=>col?mud(x,y,w):`<ellipse cx="${x}" cy="${y+30}" rx="${w}" ry="70" fill="#36a0cc" stroke="#8fd9f0" stroke-width="10"/>`;
    const f=col?(x,y)=>splat(x,y):(x,y)=>splat(x,y,'#36a0cc');
    if(a==='hand'||a==='footprint')return land()+(col?mud(600,480,560)+`<rect y="560" width="1200" height="240" fill="#6b4226"/>`:'')+`<g style="filter:brightness(.25) sepia(1) opacity(.8)">${em(a==='hand'?'✋':'👣',600,730,430)}</g>`+f(260,500)+f(960,500);
    return land()+(v?road.replace(/#55616c/,'#7a5a3c').replace(/<path d="M20 772[^>]*>/,''):'')+blob(600,680,560)+put(a,600,728,v?720:520*Math.max(s,.8),v?460:470*Math.max(s,.8),{rot:v?-3:0}).svg+(col?mud(600,735,v?470:360):`<path d="M330 720q270 60 540 0l-20 50H350z" fill="#36a0cc"/>`)+f(250,560)+f(980,590)}
  if(b==='rain'||b==='storm'){const w=a==='boat';return sky(b==='storm'?'#5f7488':'#a9c4d6')+(w?water(560,'#2f7fa5'):hill2('#86a98c')+(VEH.has(a)&&a!=='helicopter'?road:''))+cloud(150,150,1.6,'#dfe6ec')+cloud(720,130,1.7,b==='storm'?'#9aa7b2':'#dfe6ec')+put(a,600,a==='helicopter'?660:w?720:760,w?640:620,430).svg+(w?water(700,'#2f7fa5'):'')+(b==='storm'?em('⚡',930,440,260)+em('⚡',230,470,220):'')+[...Array(20)].map((_,i)=>drop(50+i*60,250+(i*173)%480,1.1)).join('')}
  if(b==='snow'){const sm=set('mitten boot').has(a);return BGF.snow()+put(a,600,755,VEH.has(a)?760:520,sm?400:480).svg+'<path d="M200 740q200-70 400-10t420-6v80H200z" fill="#fff"/>'+[...Array(22)].map((_,i)=>`<circle cx="${40+i*54}" cy="${40+(i*191)%620}" r="${9+i%3*3}" fill="#fff" stroke="#a9c4d6" stroke-width="3"/>`).join('')}
  if(b==='fog')return sky('#c3ccd3')+hill2('#9fb0a4')+(VEH.has(a)?road:'')+put(a,600,755,720,520).svg+[180,310,440,570,690].map((y,i)=>`<rect x="${-60+i%2*160}" y="${y}" width="1000" height="56" rx="28" fill="#fff" opacity=".66"/>`).join('');
  if(b==='wind'){const f=set('hat kite coat').has(a);return BG.day+[[60,180,520],[640,130,460],[40,420,300],[840,400,320],[120,640,420],[700,660,440]].map(([x,y,w])=>l(`M${x} ${y}h${w}q70-6 60-60t-70-30`,'#fff',16)).join('')+put(a,600,f?620:760,480,f?430:470,{rot:f?16:8}).svg}
  if(b==='tornado')return sky('#a9b8c4')+hill2('#86a98c')+put('tornado',600,790,820,760).svg+put(a,560,470,360,300,{rot:-22}).svg;
  if(b==='sand'){if(a==='footprint')return BGF.beach()+`<g style="filter:brightness(.5) sepia(1) opacity(.7)">${em('👣',600,770,400)}</g>`;return BGF.beach()+put(a,600,745,520*Math.max(s,.85),430*Math.max(s,.85)).svg+'<path d="M260 740q170-60 340-14t350-8q40 90-60 90H300q-90-10-40-68z" fill="#e6c27c"/>'}
  if(b==='pond')return land()+`<ellipse cx="600" cy="620" rx="570" ry="170" fill="#36a0cc" stroke="#6fae5a" stroke-width="16"/>`+put(a,600,720,620,470).svg+`<path d="M190 660q410 40 820 0-60 130-410 130T190 660z" fill="#36a0cc"/>`+l('M300 690q60-24 120 0t120 0 120 0 120 0 120 0','#8fd9f0',12);
  if(b==='tree'){const up=a==='nest'?410:430;return land()+at(600,785,1.35,treeb())+put(a,600,up,a==='nest'?300:330,a==='nest'?230:310).svg}
  if(b==='bush')return bg0+put('f_cat',600,560,360,340).svg+put('bush',600,775,900,440).svg;
  if(b==='gap')return`<rect width="1200" height="800" fill="#8fd3f2"/>`+P('M-20 420h360v400H-20z','#a5714a')+P('M860 420h360v400H860z','#a5714a')+Q(-20,400,370,40,'#55616c')+Q(850,400,370,40,'#55616c')+put(a,600,740,480,330,{rot:14}).svg;
  if(b==='pit')return land('#8fd3f2','#d9a86c')+E(600,620,520,140,'#4a2a16')+L('M480 720L760 250',D,30)+'<path d="M80 620q40 180 520 180t520-180q-60 120-520 120T80 620z" fill="#8a5a36"/>';
  if(b==='tunnel')return S.tunnel(put(a,600,735,520,330).svg);
  if(b==='garage')return S.garage(put(a,600,722,560,310).svg);
  if(b==='barn'){if(a==='nail')return land()+Q(100,120,1000,600,R)+[250,400,550,700,850,1000].map(x=>l(`M${x} 125v590`,'#a3222a',10)).join('')+`<g transform="translate(600 420) rotate(-90)">${`<g transform="translate(0 200) scale(1.1)">${T.nail}</g>`}</g>`;
    return land()+at(600,765,1.75,T.barn.replace(/<rect x="-90" y="-182"[^>]*>/,'<rect x="-90" y="-182" width="180" height="182" fill="#4a2a16"/>').replace(/<path d="M-90-182L[^>]*>/,''))+put(a,600,765,300,270).svg}
  if(b==='hut')return bg0+at(600,770,1.35,hutb)+put(a,600,770,300,a==='rake'?270:250).svg;
  if(b==='tent')return land()+at(600,765,1.55,T.tent)+put(a,600,770,330,300).svg;
  if(b==='shower')return BG.room+[...Array(9)].map((_,j)=>l(`M0 ${j*72}h1200`,'#b9d5e8',5)).join('')+em('🚿',470,420,380)+put(a,600,780,430,350).svg+[...Array(9)].map((_,i)=>drop(430+(i%4)*90,440+(i*61)%200,1.1)).join('');
  if(b==='window')return BG.room+Q(290,120,620,480,'#8fd3f2',10)+put('f_cat',600,560,360,340).svg+l('M600 120v480M290 350h620','#fff',22)+`<rect x="290" y="120" width="620" height="480" rx="10" fill="none" stroke="#fff" stroke-width="40"/><rect x="268" y="98" width="664" height="524" rx="14" fill="none" stroke="${I}" stroke-width="10"/>`+Q(250,600,700,44,'#fff',8);
  if(b==='fridge')return BG.room+Q(330,60,540,700,'#eef4f8',26)+Q(370,100,460,620,'#cfe4f2',14)+[300,510].map(y=>Q(370,y,460,16,D)).join('')+em('🍎',470,300,130)+em('🧀',700,300,140)+put(a,600,a==='milk'?512:712,330,a==='milk'?190:a==='penguin'?400:190).svg+(a==='penguin'?'':em('🥕',500,715,150)+em('🥚',700,715,130))+P('M870 60l210 50v690l-210-40z','#dfe8ee');
  if(b==='spaceship')return BG.sky+E(600,360,230,200,'#c5ecf7')+put(a,600,470,330,300).svg+E(600,500,480,120,D)+E(600,470,380,60,G)+[-300,-150,0,150,300].map(x=>C(600+x,545-Math.abs(x)*.06,24,Y)).join('');
  if(b==='balloon')return BG.day+at(600,810,1.55,P('M0-520q190 0 190 170 0 110-120 170h-140q-120-60-120-170 0-170 190-170z',R)+P('M0-520q70 60 70 170 0 110-40 170h-60q-40-60-40-170 0-110 70-170z',Y)+l('M-66-182l-20 90M66-182l20 90',I,8))+put(a,600,760,230,220).svg+at(600,810,1.55,Q(-95,-75,190,75,WD,10));
  if(b==='bed')return BG.room+at(610,745,1.6,T.bed)+put(a,350,560,240,240).svg+at(610,745,1.6,Q(-125,-160,415,100,B));
  if(b==='crib'||b==='cot'){if(b==='cot')return rd()+at(600,755,1.45,T.cot)+put('f_bear',340,500,300,270,{rot:-10}).svg+at(600,755,1.45,P('M-60-240h380q12 0 12 50h-400z',B));
    return (th==='four-letters'?rd():BG.room)+Q(210,560,790,90,'#fff')+put(a,600,600,420,330).svg+at(600,755,1.55,P('M-280-330h30V0h-30zM250-330h30V0h-30z',WD)+Q(-280,-320,560,30,WD,8)+Q(-280,-90,560,30,WD,8)+[-200,-133,-66,0,66,133,200].map(x=>Q(x-7,-290,14,200,WD)).join(''))}
  if(b==='hair')return BG.room+CUT.head+put('bug',620,330,230,200).svg;
  if(b==='rug')return rd()+put('rug',600,775,960,330).svg+put('pin',640,680,300,360).svg;
  if(b==='clam')return BG.sea+CUT.pearl;
  if(b==='net')return (a==='hen'?rd():BG.sea)+put(a,470,600,330,270).svg+at(620,775,1.55,T.net.replace(/<g transform="translate\(-115[\s\S]*$/,'').replace('.55','.16').replaceAll('M60-190L280-10','M20-300L230-20'));
  if(b==='van'){const f=a in {robot:1}?a:CUT['f_'+a]?'f_'+a:a;return rd()+at(600,745,2.05,van([R,B,N,O][a.length%4]).replace(/<rect x="-240"[\s\S]*?\/><rect x="-90"[^>]*>/,'<rect x="-255" y="-245" width="290" height="125" rx="14" fill="#c5ecf7" stroke="#1f2b36" stroke-width="10"/>').replace('M60-250v200',''))+(set('robot sheep zebra snowman').has(a)?put(f,375,495,400,235):put(f,375,490,400,215)).svg}
  if(b==='truck')return rd()+put(a,400,560,400,340).svg+at(610,745,1.2,pick(R));
  if(b==='cup'||b==='jug'){const j=b==='jug',X=600,g=set('tea ice juice fish goldfish').has(a);
    const glass=P('M340 210h520l-60 500q-8 60-70 60H470q-62 0-70-60z','#c5ecf7','fill-opacity=".5"')+l('M420 280l34 330','#fff',18);
    if(g||j){const col=a==='tea'?'#a5673a':'#6fc3e8';return bg0+`<path d="M356 330h488l-44 380q-8 56-70 56H470q-62 0-70-56z" fill="${col}"/>`+(a==='tea'?steam(600,190):a==='ice'?put('ice',520,560,170,170).svg+put('ice',680,640,180,180).svg+put('ice',660,440,150,150).svg:put(a,600,620,330,250).svg)+glass+(j?l('M850 320q140 0 130 150t-160 130',I,40)+l('M850 320q140 0 130 150t-160 130','#c5ecf7',22):'')}
    const q=put('cup',600,775,480,430),t=a==='toothbrush';return bg0+put(a,600,q.y0+(t?120:90),t?300:300*Math.max(s,.8),t?430:270).svg+`<g>${q.svg.replace(/<ellipse[^>]*>/,'')}</g>`}
  if(b==='bowl'||b==='soup'){const q=E(600,440,350,90,'#247d40')+E(600,446,310,68,b==='soup'||a==='soup'?'#f26b21':'#fbe0ac');const front=P('M250 440h700q0 320-220 320H470q-220 0-220-320z',N).replace('M250 440h700','M250 440q350 180 700 0');
    return bg0+q+(a==='soup'?em('🥕',500,470,90)+em('🫛',690,480,100)+steam(600,360):a==='noodles'?[...Array(9)].map((_,i)=>l(`M${330+i*58} 455q30-90 60 0t50-10`,'#ffd76a',18)).join('')+L('M640 440L860 170M700 440L930 200',WD,14)+steam(500,360):put(a,600,480,230,210).svg)+front}
  if(b==='pan'){const q=put('pan',600,775,1000,330);return bg0+q.svg+put(a,520,q.y0+q.h*.42+40,380*Math.max(s,.75),320*Math.max(s,.75)).svg}
  if(b==='cake'||b==='pie'){const q=put(b,600,775,640,480);return bg0+`<g transform="translate(760 ${q.y0-120+(b==='pie'?60:0)}) rotate(195)">${T.fork}</g>`+q.svg}
  if(b==='suitcase'||b==='shoe'||b==='boot'||b==='sock'||b==='nest'||b==='hat'||b==='sink'||b==='bath'){
    if(b==='hat'){if(a==='man')return rd()+put('man',600,790,640,560).svg.replace('👷‍♂️','👨')+put('hat',600,400,420,330).svg;return bg0+put(a,600,480,360,400).svg+`<g transform="translate(600 400) scale(1.25 1.25)">${P('M-150 0l24 290h252l24-290z',I)+P('M-146 40h292l4-50h-300z',R)+E(0,0,260,40,'#2b3742')}</g>`.replace(/<ellipse[^>]*>/,'')+P('M275 400q0 50 325 50t325-50q0 90-325 90T275 400z','#2b3742')}
    if(b==='bath'||b==='sink'){const q=put(b==='bath'?'tub':'sink',600,775,900,430);return (th==='four-letters'?rd():bg0)+put(a,b==='sink'?480:600,q.y0+150,420,360).svg+(b==='sink'?q.svg:q.svg)+(b==='sink'?'':[[380,20],[470,30],[760,24],[850,30]].map(z=>`<circle cx="${z[0]}" cy="${q.y0-8}" r="${z[1]}" fill="#fff" stroke="#8fc7e8" stroke-width="5"/>`).join(''))}
    if(b==='nest')return bg0+put('egg',600,560,210,230).svg+put('nest',600,775,720,330).svg;
    if(b==='sock'){return bg0+put(a,470,270,250,220).svg+P('M360 230h230v270l210 110q90 60 30 130-40 40-120 30L400 690q-40-20-40-70z',R)+P('M345 190h260v80H345z','#fff')+l('M362 340h226M362 420h226','#fff',22)}
    if(b==='boot')return bg0+put(a,480,340,320,290).svg+P('M330 230h300v280l240 70q70 30 70 130H330z','#8a4b26')+P('M310 700h640v60H310z',I)+P('M315 200h330v70H315z','#c98046')+l('M560 330h70M560 400h70M560 470h80','#ffe59a',14);
    if(b==='shoe')return bg0+put(a,450,560,330,300).svg+put('shoe',600,775,900,440).svg;
    const q=put('suitcase',600,775,640,430);return bg0+put(a,600,480,440,360).svg+Q(260,440,680,320,B,30)+l('M300 520h600M300 690h600','#7fc0f0',10)+Q(400,425,60,60,Y,8)+Q(740,425,60,60,Y,8)+P('M260 440l60-90h560l60 90z','#0002')}
  const CONT=set('box bucket pail pot mug tub bin basket bag toolbox wagon cart canoe');
  if(CONT.has(b)){
    const D1={box:[640,380],bucket:[560,430],pail:[560,430],pot:[740,380],mug:[520,400],tub:[900,360],bin:[440,500],basket:[700,400],bag:[560,430],toolbox:[700,400],wagon:[820,430],cart:[600,500],canoe:[900,330]}[b],q=put(b,600,b==='canoe'?730:775,...D1),v=set('pail bucket'),veh=b==='wagon'?.42:0;
    let bg=b==='canoe'?sea():['hut'].includes(b)?bg0:th==='three-letters'||th==='trucks-and-tools'?rd():bg0;
    let ty=v.has(b)?q.y0+q.h*.33:b==='tub'?q.y0+10:b==='wagon'?q.y0+q.h*.38:b==='cart'?q.y0+q.h*.3:b==='bag'?q.y0+q.h*.42:b==='toolbox'?q.y0+q.h*.3:b==='basket'?q.y0+q.h*.35:b==='box'?q.y0+q.h*.3:q.topAt(.5)+20;
    if(a==='milk'||a==='sand')return bg+q.svg+E(600,q.y0+q.h*.45,q.w*.42,q.w*.07,a==='milk'?'#fff':'#e6c27c')+(a==='sand'?P(`M${600-q.w*.4} ${q.y0+q.h*.46}q${q.w*.4}-190 ${q.w*.8} 0z`,'#e6c27c'):put('milk',1010,775,230,260).svg);
    const big=set('rhino elephant wolf bear').has(a),cx=b==='wagon'?q.x0+q.w*.36:b==='mug'?q.x0+q.w*.4:600,sz1=b==='bag'?1:Math.max(s,.72),ww=(big?560:430)*sz1,hh=Math.min(ty+80,(big?430:360)*sz1);
    let A=put(a,cx,ty,ww,hh);{const vis=Math.max(A.h*.6,Math.min(A.h*.95,150));A=put(a,cx,(['bag','basket'].includes(b)?q.y0+q.h*.3:ty)+A.h-vis,ww,hh)}
    let front=q.svg;if(b==='bucket'||b==='pail'||b==='pot'||b==='mug')front=q.svg.replace(/<ellipse[^>]*>/,'').replace(/<path d="M-190-300q[^>]*>/,'');
    // open boxes: a plain front panel
    if(b==='box')front=P('M300 460h600v300H300z','#d9a066')+P('M300 460l-90-90h120l70 90zM900 460l90-90H870l-70 90z','#c98b4b')+Q(560,460,80,300,'#e9c79a');
    if(b==='box')return bg+Q(330,400,540,120,'#8a5a2b')+(()=>{const n=a==='pearl'?'pearlball':a,A=put(n,600,0,ww,hh),vis=Math.max(A.h*.68,Math.min(A.h*.95,150));return put(n,600,460+A.h-vis,ww,hh).svg})()+front;
    if(b==='canoe')return bg+put(a,600,q.y0+q.h*.75,330,320).svg+q.svg+water(710,'#36a0cc');
    if(b==='cart')return bg+q.svg+put(a,q.x0+q.w*.5,q.y0+q.h*.55,300,360).svg;
    return bg+A.svg+front}
  throw Error('in '+b)}
const treeb=()=>P('M-60 0l20-260h80L60 0z',WD)+P('M-320-300q-60-140 90-190 40-130 230-120 190-10 230 120 150 50 90 190-40 90-160 70-150 60-320 0-120 20-160-70z','#4da85a');
function is(n,w,th){
  const up=w==='up';let bg=up?(set('rocket spaceship satellite astronaut').has(n)?BG.sky:BG.day):ground(n,th);
  if(n==='earth')bg=BG.sky;if(n==='planet'||n==='comet')bg=BG.sky;if(w==='cold')return wear('pig','scarf',BGF.snow())+[...Array(20)].map((_,i)=>`<circle cx="${50+i*58}" cy="${40+(i*191)%600}" r="12" fill="#fff" stroke="#a9c4d6" stroke-width="3"/>`).join('')+em('❄️',190,360,190)+em('❄️',1010,330,190);
  if(n==='tornado')return sky('#a9b8c4')+hill2('#86a98c')+put(n,560,790,900,780).svg+put('house',1040,770,170,150).svg;
  if(n==='rainbow')return BG.day+put(n,600,720,1180,700).svg+hill2('#7cbd6b');
  if(n==='baby'&&w==='happy')return bg+put('baby',600,770,560,540).svg+em('❤️',270,350,150)+em('❤️',930,350,150);
  if(n==='kid'&&w==='happy')return bg+put('happykid',600,770,560,560).svg+em('🎈',1010,560,260);
  if(n==='bear'&&w==='angry'){const a=put('bear',600,770,620,580);return bg+a.svg+l(`M${600-150} ${a.y0+a.h*.3}l110 50M${600+150} ${a.y0+a.h*.3}l-110 50`,I,26)+em('💢',960,290,190)}
  if(n==='dog'&&w==='sad'){const a=put('f_dog',600,770,600,560);return bg+a.svg+drop(470,560,2.4)+drop(730,600,2)+l(`M${600-140} ${a.y0+a.h*.33}l80-36M${600+140} ${a.y0+a.h*.33}l-80-36`,I,18)}
  if(n==='six')return rd()+at(610,745,1.05,box(B,at(-150,-140,1,`<text x="0" y="0" font-size="440" text-anchor="middle" font-family="Andika" font-weight="700" fill="${R}">6</text>`)));
  if(n==='mouth'||n==='smile'){return BG.room+(n==='smile'?`<g transform="translate(0 0)">${CUT.face.replace('M-38-540q38 34 76 0','M-52-546q52 60 104 0')}</g>`:`<g>${CUT.face.replace(/<path d="M-38-540q38 34 76 0"[^>]*>/,P('M-54-556h108q-6 66-54 66t-54-66z','#a3222a')+P('M-38-554h76v14h-76z','#fff'))}</g>`)}
  if(n==='face'&&w==='wet')return BG.room+CUT.face+[[430,520],[520,740],[700,520],[780,690],[600,310],[380,650]].map(q=>drop(q[0],q[1],1.9)).join('');
  if(up){if(n==='fist'||n==='thumb')return BG.room+put(n,560,770,560,560).svg+arrow(1000,300,180);
    const a=put(n,600,n==='parachute'?560:500,n==='plane'?620:560,440);return bg+a.svg+at(600,0,1,arrow(0,560,180))}
  if(w==='wet'){const face1=n;const o=put(n,600,740,VEH.has(n)?760:620,520);return (th==='trucks-and-tools'||VEH.has(n)?rd('#a9c4d6','#86a98c'):th==='sea-animals'?BG.sea:bg)+`<ellipse cx="600" cy="745" rx="440" ry="42" fill="#36a0cc" opacity=".75"/>`+o.svg+wetd()}
  if(w==='hot'){if(n==='pig'||n==='dog')return rd('#ffcf7a','#d9b45c')+sun(990,170,95)+put('f_'+n,520,770,560,500).svg+drop(330,350,2)+drop(740,380,2)+drop(260,500,1.6);
    if(n==='volcano'||n==='fire')return bg+put(n,600,780,680,680).svg;
    const a=put(n,600,770,640,430);return bg+a.svg+steam(600,a.y0-20>250?a.y0-20:260)}
  if(w==='fast'){const a=put(n,700,755,VEH.has(n)||n==='sled'?720:620,480,{flip:set('leopard pony').has(n)});if(n==='comet')return bg+put(n,600,760,700,680).svg+zoom(880,120);return (n==='sled'?BGF.snow():bg)+a.svg+zoom(70,340,'#fff')+zoom(110,520,'#fff')}
  if(w==='red'){const red=!set('car racecar firetruck truck lobster balloon crayon cherry heart scarf toolbox').has(n);let m=n;if(n==='truck')return rd()+at(600,745,1.15,dump(R,R));
    if(n==='nail')return bg+em('💅',600,770,620);if(n==='barn')return BG.grass+at(600,770,1.75,T.barn);
    const a=put(m,600,770,VEH.has(n)?820:640,560,{red});return bg+a.svg}
  // big: fills the picture, with something tiny beside it
  const veh=VEH.has(n)||set('tire nail nut hammer box').has(n);const a=put(n,540,780,860,n==='orca'?560:690);
  const tiny=veh?at(1075,770,.22,pick(B)):th==='sea-animals'?put('fish',1080,740,130,110).svg:th==='sky-and-weather'?'':em(n==='hippo'||n==='bison'||n==='gorilla'||n==='ox'||n==='bull'?'🐤':'🐁',1080,775,120);
  return (n==='octopus'||n==='shark'||n==='orca'||n==='fish'?BG.sea:bg)+a.svg+tiny}
function can(n,v,th){
  const bg=ground(n,th);const arcs=l('M130 720q70-250 240-370',I,14,'stroke-dasharray="4 34"');
  if(v==='jump'||v==='hop'){n=n==='kid'?'kidbody':n==='mom'?'mombody':n;const sea1=n==='dolphin';return (sea1?BG.day+water(560):n==='penguin'?BGF.snow():bg)+put(n,620,sea1?520:590,480,430,{rot:-6}).svg+arcs+`<ellipse cx="620" cy="735" rx="190" ry="20" fill="#0002"/>`}
  if(v==='swim'){const under=set('shark turtle dolphin goldfish').has(n);return under?BG.sea+put(n,620,620,700,470).svg+[[250,300],[200,420],[290,520]].map(q=>l(`M${q[0]-120} ${q[1]}h110`,'#fff',14)).join(''):sea()+put(n,600,750,640,470).svg+water(625,'#36a0cc')}
  if(v==='run'||v==='jog'){if(n==='dad'||n==='men')return rd()+(n==='dad'?em('🏃‍♂️',620,775,620,1):em('🏃‍♂️',330,775,430,1)+em('🏃🏿‍♂️',620,775,430,1)+em('🏃🏽‍♂️',910,775,430,1))+zoom(20,400);return bg+put(n,670,765,680,500,{flip:1}).svg+zoom(60,440,'#fff')}
  if(v==='dig')return n==='digger'?rd()+mud(1000,740,190)+at(480,745,1.2,h.digger||'')+put('digger',500,745,820,560).svg+splat(1060,640):land()+mud(640,730,470)+put(n,500,740,520,430).svg+P('M720 730q90-210 230-110 110 20 150 110z','#6b4226')+splat(820,540)+splat(980,600);
  if(v==='spin')return rd()+put(n,600,700,620,430).svg+l('M200 470a430 330 0 0 1 700-300M1000 380a430 330 0 0 1-560 390',R,26)+P('M880 90l60 130-150-20z',R)+P('M470 700l-130 80 130 20z',R);
  if(v==='win')return rd()+put(n==='kid'?'happykid':n,480,765,n==='kid'?460:700,470).svg+em('🏆',980,740,330);
  if(v==='laugh')return bg+put('baby',600,770,560,530).svg+l('M150 330q70-60 120 10M130 460q80-30 120 30M1050 330q-70-60-120 10M1070 460q-80-30-120 30',O,16)+em('🎵',250,240,130)+em('🎵',960,240,130);
  throw Error('can '+v)}
const SPECIAL={
'tap the sub':()=>sea()+put('sub',560,740,760,480).svg+em('👆',860,470,0||240).replace('scale(1 1)','scale(1 -1) translate(0 180)'),
'sip the pop':()=>rd()+em('🧒',400,770,560)+em('🥤',850,775,430,1),
'bump the drum':()=>rd()+put('drum',560,770,640,460).svg+em('✊',820,360,260)+burst(620,330,90,Y),
'sit on the bed':()=>on('sit','bed','at-home'),
'a drip on the neck':()=>rd()+em('🦒',560,800,760)+drop(660,470,3)+drop(640,350,2)};
return{pic(p,th){
  if(SPECIAL[p])return SPECIAL[p]();let m;
  if(m=p.match(/^(?:the |an? )?(\w+?)(?: is)? on (?:the |a )?(\w+)$/))return on(m[1],m[2],th,p);
  if(m=p.match(/^(?:the |an? )?(\w+?)(?: is)? in (?:the |a )?(\w+)$/))return inn(m[1],m[2],th,p);
  if(m=p.match(/^(?:the |an? )?(\w+) has (?:an? )?(\w+)$/))return has(m[1],m[2],th,p);
  if(m=p.match(/^(?:the |an? )?(\w+) can (\w+)$/))return can(m[1],m[2],th);
  if(m=p.match(/^the (\w+) is (\w+)$/))return is(m[1],m[2],th);
  if(m=p.match(/^an? (big|wet|red) (\w+)$/))return is(m[2],m[1],th);
  throw Error('no pattern')}}};
