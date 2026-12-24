// Pictures for the split themed sets: new words, and phrases put together from cut-out drawings.
// Usage: node art4.cjs words|phrases [name_with_underscores ...]
const fs=require('fs'),D0='/path/to/work/art/';
const PLAY=require('/opt/node22/lib/node_modules/playwright').chromium;
const a2=fs.readFileSync(D0+'art2.cjs','utf8');
const head2=a2.slice(0,a2.indexOf("const PLAY=")).replaceAll('__dirname',"'"+D0+"'");
const EXTRA=fs.readFileSync(__dirname+'/cut.js','utf8');
const vm=`${head2}
;${EXTRA}
;global.OUT={CUT,WORD,SCENE,BGF,helpers:{at,em,rd,land,water,P,C,Q,E,l,L,drop,zoom,arrow,mud,splat,pick,dump,box,van,flat,car,bus,I,R,Y,B,N,O,WD,GL,G,D,cloud,sky,st,plain}};`;
fs.writeFileSync('/tmp/vm_art4.cjs',vm);require('/tmp/vm_art4.cjs');
const {CUT,WORD,SCENE,BGF,helpers:h}=global.OUT;
const REDF='<filter id="red" color-interpolation-filters="sRGB"><feColorMatrix values=".45 .5 .2 0 .22  .12 .16 .06 0 0  .1 .12 .08 0 0  0 0 0 1 0"/></filter>';
(async()=>{
const mode=process.argv[2],only=process.argv.slice(3);
const b=await PLAY.launch(),font=fs.readFileSync('/path/to/files/printables/source/fonts/Andika-Bold.ttf').toString('base64');
const newp=async(w,hh)=>{const p=await b.newPage({viewport:{width:w,height:hh}});await p.setContent(`<style>@font-face{font-family:Andika;src:url(data:font/ttf;base64,${font})}body{margin:0;background:transparent}</style><i style="font-family:Andika">x</i>`);await p.evaluate(()=>document.fonts.ready);return p};
// size of every cut-out: box and the top edge in each column (units of the 1200x800 drawing)
const CF='/tmp/cutbox.json';let box={};try{box=JSON.parse(fs.readFileSync(CF))}catch{}
const crypto=require('crypto'),key=s=>crypto.createHash('md5').update(s).digest('hex').slice(0,10);
const todo=Object.entries(CUT).filter(([n,s])=>!box[key(s)]);
if(todo.length){const {PNG}={};const p=await newp(400,300);const fsx=[];
 for(const[n,s]of todo){await p.evaluate(x=>{document.body.innerHTML=x},`<svg width="400" height="300" viewBox="-200 -200 1600 1200" style="display:block">${s}</svg>`);const png=await p.screenshot({omitBackground:true});
  box[key(s)]=await p.evaluate(async u=>{const i=new Image();i.src='data:image/png;base64,'+u;await i.decode();const c=document.createElement('canvas');c.width=400;c.height=300;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,400,300).data;let x0=400,x1=0,y0=300,y1=0;const top=[];for(let a=0;a<400;a++){top[a]=-1;for(let y=0;y<300;y++)if(d[(y*400+a)*4+3]>90){if(top[a]<0)top[a]=y;if(y<y0)y0=y;if(y>y1)y1=y;if(a<x0)x0=a;if(a>x1)x1=a}}return{x0:x0*4-200,x1:x1*4-196,y0:y0*4-200,y1:y1*4-196,top:top.slice(x0,x1+1).map(t=>t<0?null:t*4-200)}},png.toString('base64'))}
 fs.writeFileSync(CF,JSON.stringify(box));await p.close()}
// put a cut-out with its bottom centre at (cx,by), as large as fits in w x hh
const put=(n,cx,by,w,hh,o={})=>{const s=CUT[n];if(!s)throw Error('no cut-out: '+n);const q=box[key(s)],bw=q.x1-q.x0,bh=q.y1-q.y0,k=Math.min(w/bw,hh/bh),f=o.flip?-1:1,mx=(q.x0+q.x1)/2;
 const svg=`<g transform="translate(${cx} ${by}) rotate(${o.rot||0}) scale(${k*f} ${k*(o.fy||1)}) translate(${-mx} ${o.fy===-1?-q.y0:-q.y1})" ${o.red?'filter="url(#red)"':''} ${o.op?`opacity="${o.op}"`:''}>${s}</g>`;
 const W=bw*k,H=bh*k;return{svg,x0:cx-W/2,x1:cx+W/2,y0:by-H,y1:by,w:W,h:H,cx,
  topAt:fr=>{const ff=o.flip?1-fr:fr,j=Math.round(ff*(q.top.length-1));let t=null;for(let d=0;d<6&&t===null;d++)t=q.top[j+d]??q.top[j-d]??null;return by-(q.y1-(t??q.y0))*k}}};
const J=[];
if(mode==='words'){for(const w in WORD)if(!only.length||only.includes(w))J.push(['w4/'+w,WORD[w]])}
else{const {pic}=require('./compose.cjs')({put,CUT,SCENE,BGF,h});let bad=0;for(const[p,th]of JSON.parse(fs.readFileSync('jobs.json')))if(!only.length||only.includes(p.replace(/ /g,'_')))try{J.push(['p4/'+p.replace(/ /g,'_'),pic(p,th)])}catch(e){bad++;console.log(p,'|',e.message)}if(bad)console.log(bad,'not drawn')}
for(const d of['w4','p4'])fs.mkdirSync(d,{recursive:true});
await Promise.all([0,1].map(async m=>{const p=await newp(900,600);for(let i=m;i<J.length;i+=2){const[f,g]=J[i];await p.evaluate(x=>{document.body.innerHTML=x},`<svg width="900" height="600" viewBox="0 0 1200 800" style="display:block">${REDF}${g}</svg>`);await p.screenshot({path:f+'.jpg',type:'jpeg',quality:78})}}));
await b.close();console.log('drew',J.length)})();
