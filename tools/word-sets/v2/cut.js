// Cut-out drawings (CUT), pictures for new words (WORD), backgrounds with something to stand on or in (SCENE)
var hutb=P('M-300-250h600V0h-600z','#c98046')+P('M-120-210h240V0h-240z','#4a2a16')+P('M-380-240L0-500l380 260z','#e0b26a');
var treeb=P('M-60 0l20-260h80L60 0z',WD)+P('M-320-300q-60-140 90-190 40-130 230-120 190-10 230 120 150 50 90 190-40 90-160 70-150 60-320 0-120 20-160-70z','#4da85a');
var CUT={},WORD={},SCENE={},BGF={};
var noTruck=s=>s.replace(/<g transform="translate\(-5 -70\)[\s\S]*?<\/g><\/g>/,'');
// drawn earlier
for(const s of ['at-home','things-that-go','clothes','bugs-and-garden','food','sea-animals','farm-animals','my-body','sky-and-weather','zoo-animals'])for(const[n,g]of Object.entries(N2[s][1]))if(!/width="1200"/.test(g)&&!/<rect[^>]*1200/.test(g))CUT[n]??=g;
for(const n in T)if(T[n]&&!CUT[n])CUT[n]=at(600,745,1.4,T[n]);
var ej=(s,z=560)=>{for(const x of s.trim().split(/\s+/)){const[n,c]=x.split('=');CUT[n]=em(c,600,745,z)}};
ej(`pig=🐖 hen=🐔 cow=🐄 dog=🐕 cat=🐈 ram=🐏 ox=🐂 rat=🐀 egg=🥚 bee=🐝 owl=🦉 fox=🦊 duck=🦆 goat=🐐 bull=🐃 lamb=🐑 sheep=🐑 calf=🐄 pony=🐎 horse=🐎 crow=🐦‍⬛ corn=🌽 chick=🐤 mouse=🐁 turkey=🦃 rooster=🐓 piglet=🐖 puppy=🐶 kitten=🐱 bunny=🐇 goose=🪿 donkey=🫏 farmer=🧑‍🌾 apple=🍎 carrot=🥕 cheese=🧀 duckling=🐥 squirrel=🐿️ rabbit=🐇
ape=🐒 bat=🦇 bear=🐻 lion=🦁 frog=🐸 deer=🦌 seal=🦭 wolf=🐺 swan=🦢 cub=🐻 snake=🐍 zebra=🦓 tiger=🐅 panda=🐼 hippo=🦛 camel=🐪 sloth=🦥 moose=🫎 bison=🦬 otter=🦦 rhino=🦏 koala=🐨 eagle=🦅 crab=🦀 fish=🐟 leaf=🍁 monkey=🐒 parrot=🦜 giraffe=🦒 elephant=🐘 kangaroo=🦘 raccoon=🦝 leopard=🐆 crocodile=🐊 lizard=🦎 peacock=🦚 flamingo=🦩 badger=🦡 beaver=🦫 hedgehog=🦔 penguin=🐧 turtle=🐢 dolphin=🐬 shark=🦈 whale=🐋 orca=🐳 lobster=🦞 octopus=🐙 gorilla=🦍 buffalo=🐃 orangutan=🦧 spider=🕷️ butterfly=🦋 beetle=🪲 snail=🐌 bird=🐦 shrimp=🦐 squid=🦑 gull=🕊️ mermaid=🧜‍♀️
bug=🐞 ant=🐜 web=🕸️ fly=🪰 worm=🪱 tree=🌳 rose=🌹 nest=🪺 flower=🌼 cricket=🦗 honey=🍯 cactus=🌵 mosquito=🦟
pie=🥧 cake=🎂 rice=🍚 pear=🍐 kiwi=🥝 soup=🍲 taco=🌮 pizza=🍕 lemon=🍋 banana=🍌 grapes=🍇 cookie=🍪 peach=🍑 cherry=🍒 strawberry=🍓 orange=🍊 pepper=🫑 noodles=🍜 sandwich=🥪 nut=🥜 milk=🥛 pancake=🥞 bread=🍞
sock=🧦 boot=🥾 shoe=👟 coat=🧥 ring=💍 dress=👗 shirt=👕 scarf=🧣 glove=🧤 pants=👖 crown=👑 purse=👛 watch=⌚ tie=👔 shorts=🩳 glasses=👓 bag=👜 cap=🧢 sneaker=👟 slipper=🥿 suitcase=🧳 medal=🏅 thread=🧵 diamond=💎 sunglasses=🕶️ needle=🪡 kimono=👘 scissors=✂️ bow=🎀 vest=🦺
hand=✋ foot=🦶 leg=🦵 arm=💪 ear=👂 nose=👃 eye=👁️ bone=🦴 brain=🧠 heart=❤️ tongue=👅 lip=👄 mouth=👄 finger=👆 thumb=👍 fist=✊ tooth=🦷 baby=👶 doctor=🧑‍⚕️ skull=💀 kid=🧒 man=👷‍♂️ mom=👩 dad=👨 king=🤴 cop=👮 head=🧑 toe=🦶 muscle=💪
key=🔑 bell=🔔 book=📕 door=🚪 clock=🕰️ spoon=🥄 phone=📱 broom=🧹 box=📦 pen=🖊️ mirror=🪞 chair=🪑 plug=🔌 computer=💻 television=📺 lightbulb=💡 puzzle=🧩 crayon=🖍️ teapot=🫖 soap=🧼 plant=🪴 tub=🛁 ball=⚽ drum=🥁 map=🗺️ can=🥫 pack=🎒
sled=🛷 train=🚂 tram=🚋 boat=🚤 ship=🚢 canoe=🛶 rocket=🚀 scooter=🛴 ambulance=🚑 plane=✈️ bike=🚲 spaceship=🛸 monorail=🚝 sailboat=⛵ jeep=🚙 anchor=⚓ compass=🧭 ticket=🎟️ signal=🚦 satellite=🛰️ skis=🎿 ferry=⛴️ kite=🪁 star=⭐ sun=🌞 moon=🌙 snowman=⛄ telescope=🔭 astronaut=🧑‍🚀 umbrella=☂️ volcano=🌋 fire=🔥 ice=🧊 rainbow=🌈 rock=🪨 shell=🐚 lighthouse=🗼
robot=🤖 toolbox=🧰 magnet=🧲 flashlight=🔦 chain=⛓️ saw=🪚 hammer=🔨 wrench=🔧 bolt=🔩 log=🪵 bean=🫘 tea=🍵 meat=🥩 salt=🧂 mango=🥭 avocado=🥑 cucumber=🥒 mailbox=📮 bandage=🩹 drip=💧 wheel=🛞 desk2=🗄️ paws=🐾 wheat=🌾 comb=🪮 balloon=🎈 parachute=🪂 comet=☄️ planet=🪐 earth=🌍 house=🏠 tornado=🌪️ lamb2=🐑 toy=🧸 teddy=🧸 pajamas=👕 broccoli=🥦 mushroom=🍄 onion=🧅 pumpkin=🎃 candle=🕯️`);
// face views, for hats, glasses and beds
var FACE={};for(const x of 'cat=🐱 dog=🐶 pig=🐷 cow=🐮 mouse=🐭 rat=🐭 rabbit=🐰 panda=🐼 lion=🦁 ape=🐵 monkey=🐵 bear=🐻 teddy=🐻 frog=🐸 fox=🦊 raccoon=🦝 pony=🐴 horse=🐴 tiger=🐯 hen=🐔 penguin=🐧 koala=🐨 kid=🧒 wolf=🐺'.split(' ')){const[n,c]=x.split('=');FACE[n]=1;CUT['f_'+n]=em(c,600,745,560)}
var K1=(o,s=1.45)=>at(600,745,s,o);
// vehicles and drawn things
Object.assign(CUT,{truck:at(620,740,1.1,dump(R,Y)),pickup:at(600,740,1.2,pick(R)),van:at(600,740,1.7,van(R)),car:at(600,740,2.4,car(R)),racecar:em('🏎️',600,745,560,1),bus:at(600,740,1.35,bus(Y)),cab:at(600,740,2.4,car(Y)+Q(-20,-206,70,30,'#fff',6)),jet:em('🛩️',600,745,560,1),tractor:em('🚜',600,745,560,1),firetruck:em('🚒',600,745,560,1),motorbike:em('🏍️',600,745,560,1),trolley:em('🚎',600,745,560,1),subway:em('🚇',600,745,560),helicopter:em('🚁',600,745,560,1),ambulance:em('🚑',600,745,560,1),bike:em('🚲',600,745,560,1),scooter:em('🛴',600,745,560,1),sled:em('🛷',600,745,560,1),train:em('🚂',600,745,560,1),tram:em('🚋',600,745,560,1),boat:em('🚤',600,745,560,1),ship:em('🚢',600,745,560,1),canoe:em('🛶',600,745,560,1),jeep:em('🚙',600,745,560,1),
tanker:at(600,740,1.1,tanker),mixer:at(600,740,1.1,mixer),digger:at(560,740,1.2,digger),
bulldozer:at(560,740,1.25,digger.replace(/<path d="M150-230L330[\s\S]*$/,'')+L('M170-120h180',D,24)+P('M340-260q60 100 0 250h60q50-130 0-250z',D)),
crane:at(480,740,1.15,Q(-330,-110,560,40,'#55616c')+P('M-300-110v-140h190v140z',Y)+Q(-270,-225,90,70,GL)+wh(-250,-50,54)+wh(-90,-50,54)+wh(130,-50,54)+L('M-40-140L330-560',Y,34)+l('M330-560v230',I,9)+P('M330-330q40 10 30 45t-50 20',"none")),
forklift:at(560,745,1.3,P('M-240-70v-130h240l40 130z',Y)+l('M-190-200v-190h180l40 200',I,16)+em('👷',-90,-195,150)+wh(-170,-50,54)+wh(-10,-50,46)+Q(80,-400,24,400,D)+Q(110,-60,170,20,I)),
camper:N2['things-that-go'][1].camper,garage:'',trolley2:'',
tire:K1(T.tire,1.35),nail:K1(T.nail,1.5),nut2:'',cone:K1(T.cone),tank:at(600,740,1.1,tanker),
rug:at(600,745,1.3,T.rug),mat:at(600,745,1.3,T.mat.replace(/<text.*?<\/text>/,'')),hat:K1(T.hat,1.3),wig:K1(T.wig,1.3),mop:at(560,745,1.35,T.mop),helmet:N2.clothes[1].helmet,bib:K1(T.bib),mask:K1(T.mask,1.3),
cup:K1(P('M-140-330h280l-36 290q-4 40-44 40h-120q-40 0-44-40z',B)+E(0,-330,140,30,'#12518c')+l('M-90-270l16 180','#7fc0f0',14),1.3),
mug:K1(T.mug.replace(/<g transform="translate\(-5 -70\)[\s\S]*$/,'')+l('M-110-260v170','#ff8b80',14),1.35),
bowl:K1(P('M-240-220h480q0 220-150 220h-180q-150 0-150-220z',N)+E(0,-220,240,44,'#247d40'),1.4),
tub:K1(P('M-330-230h660q0 180-110 200h-440q-110-20-110-200z','#fff')+Q(-360,-260,720,44,'#e8f6fc',22)+l('M-230-20v24M230-20v24',I,22),1.35),
pot:K1(T.pot.replace(/<path d="M-90-350q[\s\S]*$/,''),1.3),pan:at(560,745,1.3,T.pan.replace(/<path d="M-160-190q[\s\S]*$/,'')),
bed:K1(T.bed,1.5),desk:K1(Q(-320,-260,640,44,WD,8)+Q(-300,-216,180,216,WD)+Q(-280,-200,140,56,'#e0a368',6)+Q(-280,-132,140,56,'#e0a368',6)+Q(250,-216,44,216,WD)+C(-210,-172,9,I)+C(-210,-104,9,I),1.5),
table:K1(Q(-330,-250,660,46,WD,10)+Q(-290,-204,44,204,WD)+Q(246,-204,44,204,WD),1.45),
hut:at(600,745,1.2,hutb),toolbox:em('🧰',600,745,560),sink:K1(T.sink),crib:K1(T.crib),jug:K1(T.jug),bin:K1(P('M-150-360h300l-34 350h-232z',N)+Q(-175,-390,350,44,'#247d40',12)+l('M-70-300l12 220M0-300v220M70-300l-12 220','#1b6332',12),1.35),
pail:K1(P('M-190-300q190-260 380 0',"none")+P('M-200-300h400l-50 300h-300z',G)+E(0,-300,200,36,D)+l('M-140-230l24 180','#fff',14),1.3),
bucket:K1(P('M-190-300q190-260 380 0',"none")+P('M-200-300h400l-50 300h-300z',B)+E(0,-300,200,36,'#12518c')+l('M-140-230l24 180','#7fc0f0',14),1.3),
wagon:N2['things-that-go'][1].wagon,cart:em('🛒',600,745,560,1),
pillow:N2['at-home'][1].pillow,towel:N2['at-home'][1].towel,fridge:N2['at-home'][1].fridge,sponge:em('🧽',600,745,560),
raft:at(600,745,1,[0,1,2,3].map(i=>Q(-350,-140+i*34,700,38,'#a5714a',19)).join('')),
oven:K1(Q(-200,-420,400,420,'#eef4f8',18)+Q(-150,-270,300,210,'#2b3742',14)+Q(-120,-240,240,150,'#ffb14a',8)+l('M-130-300h260',D,16)+[-120,-40,40,120].map(x=>C(x,-365,20,I)).join(''),1.5),
blanket:K1(P('M-280-360h560v280q-50 60-100 0t-120 20-120-20-120 10-100-20z','#8a4bd0')+[-190,-60,70,200].map(x=>l('M'+x+'-350v260','#c3a0f0',16)).join('')+[-280,-200].map(y=>l('M-270 '+y+'h540','#c3a0f0',16)).join(''),1.5),
curtain:K1(Q(-330,-450,660,24,WD,12)+Q(-170,-400,340,300,GL)+l('M0-400v300M-170-250h340','#fff',14)+P('M-310-430h180q10 230-70 430h-110z',R)+P('M310-430h-180q-10 230 70 430h110z',R)+l('M-250-420q10 200 0 400M250-420q-10 200 0 400','#a3222a',12),1.5),
vacuum:K1(L('M-90-40L130-470',D,26)+P('M-230-60h200v60h-200z',R)+P('M-60-160q100-60 110 20l-40 100h-90z',B)+L('M130-470l70 20',I,22)+l('M190-440q130 200-150 330',I,14),1.45),
overalls:K1(P('M-130-300h260l40 300h-140l-30-160-30 160h-140z',B)+P('M-100-440h50v110h100v-110h50v180h-200z',B)+Q(-50,-310,100,70,'#4a9be0',8)+C(-75,-330,12,Y)+C(75,-330,12,Y),1.55),
pajamas:K1(P('M-150-440h300l110 120-60 60-50-40v110h-300v-110l-50 40-60-60z','#6fc3e8')+P('M-150-170h300l20 170h-130l-40-110-40 110h-130z','#6fc3e8')+[[-90,-370],[60,-390],[-40,-290],[90,-290],[-100,-220],[20,-220],[-110,-80],[110,-90]].map(a=>`<path transform="translate(${a[0]} ${a[1]}) scale(.09)" d="${star5(200,90)}" fill="${Y}"/>`).join('')+l('M0-430v240','#fff',10),1.5),
raincoat:K1(P('M-80-440q80-60 160 0l110 90 70 200-80 30-50-110v230h-260v-230l-50 110-80-30 70-200z',Y)+P('M-70-440q70 90 140 0','#e0a100')+l('M0-390V0',I,8)+[-300,-210,-120].map(y=>C(22,y,12,I)).join('')+Q(-100,-130,70,60,'#ffd75e',8)+Q(45,-130,70,60,'#ffd75e',8),1.45),
ribbon:K1(C(-60,-230,170,R)+C(-60,-230,70,'#fff')+P('M-60-60h330l60-40-10 100H-60z',R)+l('M-60-400q150 0 160 170','#ff8b80',14),1.45),
earmuffs:K1(l('M-200-200q0-250 200-250t200 250',I,46)+l('M-200-200q0-250 200-250t200 250',B,28)+C(-200,-160,95,'#f28ac0')+C(200,-160,95,'#f28ac0'),1.4),
bracelet:K1([...Array(14)].map((_,i)=>{const a=i*Math.PI/7;return C(Math.cos(a)*200,-210+Math.sin(a)*150,40,[R,Y,B,N,O][i%5])}).join(''),1.4),
saddle:K1(P('M-260-300q60 120 220 110t230-140q50 10 40 60-20 120-120 150l30 120h-280l20-120q-160-30-140-180z','#8a4b26')+P('M-60-120h110v60q0 60-55 60t-55-60z',D)+l('M-200-220q180 100 380-10','#c98046',12),1.5),
scarecrow:K1(Q(-14,-300,28,300,WD)+Q(-240,-300,480,26,WD)+P('M-190-320h380l-10 60-90-10v150h-180v-150l-90 10z',R)+[-200,200].map(x=>l(`M${x} -290l-24 40M${x}-290v46M${x} -290l24 40`,Y,12)).join('')+C(0,-390,80,'#f0d9a0')+C(-28,-400,9,I)+C(28,-400,9,I)+l('M-34-360q34 26 68 0',I,8),1.45),
windmill:K1(P('M-90-330h180l60 330h-300z','#fff')+P('M-100-330q100-130 200 0z',R)+Q(-36,-110,72,110,WD)+[0,1,2,3].map(i=>`<g transform="rotate(${45+i*90} 0 -350)">${Q(-8,-590,16,240,WD)+Q(8,-580,62,180,'#ffe59a')}</g>`).join('')+C(0,-350,24,I),1.2),
mole:K1(P('M-190 0q-30-330 190-330t190 330z','#6b5a55')+C(0,-160,46,'#f3a6b8')+C(-62,-230,14,I)+C(62,-230,14,I)+[-1,1].map(f=>P(`M${f*110}-60q${f*110}-50 ${f*120} 20t-${f*90} 50z`,'#f3c1b0')).join('')+l('M-40-100q40 34 80 0',I,10),1.4),
fig:'',lime:K1(C(0,-200,190,'#8cd050')+C(0,-200,160,'#e4f7c5')+[...Array(8)].map((_,i)=>`<path transform="rotate(${i*45} 0 -200)" d="M0-215l44-110q-44-34-88 0z" fill="#a6dc6a"/>`).join(''),1.45),
stem:'',volcano:em('🌋',600,745,560),fence:N2['farm-animals'][1].fence,face:'',hair:'',
crate:K1(Q(-230,-300,460,300,WD,8)+l('M-230-200h460M-230-100h460',I,8),1.4),
net:K1(T.net.replace(/<g transform="translate\(-115[\s\S]*$/,'')),
shoulder:'',cloud:cloud(425,640,2),lighthouse:K1(P('M-90-330h180l50 330h-280z','#fff')+P('M-104-240h208l14 80h-236zM-128-80h256l12 80h-280z',R)+Q(-110,-360,220,34,I)+Q(-70,-450,140,90,Y)+P('M-90-450L0-530l90 80z',R)+P('M70-430l260-60v130z','#ffe27a','opacity=".7"'),1.25),
treasure:K1(P('M-260-230q0-150 260-150t260 150z',WD)+Q(-260,-230,520,230,WD,10)+[[-180,-240],[-110,-262],[-40,-245],[30,-265],[100,-245],[170,-255]].map(a=>C(a[0],a[1],34,Y)).join('')+Q(-260,-200,520,200,'#a5672f',8)+Q(-40,-190,80,90,Y,10)+l('M-190-200V0M190-200V0',Y,24),1.45),
surfboard:at(600,745,1,P('M0-620q130 260 90 480-20 140-90 140t-90-140q-40-220 90-480z',Y)+P('M-94-300h188l4 90h-196z',R)+l('M0-590V-20','#fff',10)),
gull:at(600,600,1.35,P('M-40-60q-160-190-330-160 120 60 180 200zM40-60q160-190 330-160-120 60-180 200z','#fff')+P('M-370-220q60 0 110 30l-50 20zM370-220q-60 0-110 30l50 20z',I)+E(0,-20,130,70,'#fff')+C(110,-70,56,'#fff')+P('M160-80l70 20-70 20z',O)+C(124,-84,9,I)),
handheld:'',beard:K1(P('M-170-330q30 60 60 60 110-70 220 0 30 0 60-60 40 330-170 330t-170-330z','#6b3d22'),1.3)});
CUT.pod=em('🫛',600,745,560);CUT.pin=em('📌',600,745,560);CUT.snow=em('❄️',600,745,560);CUT.snowball=K1(C(0,-180,180,'#fff')+l('M-110-240q30-60 80-70M-60-90q60 30 120 0M60-250q30 10 40 40','#c5dbe8',14),1.4);
CUT.drill=K1(P('M-230-330h300q40 0 40 50v60q0 40-40 40h-90l30 160q4 30-30 30h-100q-30 0-34-30l-20-160h-56z',Y)+P('M110-300h60v80h-60z',D)+P('M170-275h150l40 15-40 15H170z',G)+Q(-190,-20,190,46,I,10)+Q(-40,-170,26,50,R,6),1.4);
// a big friendly face for the body phrases
CUT.face=at(600,1640,2.05,head());CUT.head=at(600,1640,2.05,head());CUT.hair=CUT.head;CUT.shoulder=at(600,900,1.2,kid);
CUT.orca=N2['sea-animals'][1].orca;CUT.moonface=em('🌝',600,745,560);CUT.dadhead=em('👨',600,745,560);CUT.kidbody=at(600,745,.8,kid);CUT.mombody=em('🧍‍♀️',600,745,560);CUT.pearlball=K1(C(0,-150,140,'#fff')+l('M-70-190q20-50 70-60','#c5dbe8',18));CUT.blueflag=K1(Q(-200,-470,28,470,D,10)+P('M-172-450q110-50 200 0t200 0v230q-110 50-200 0t-200 0z',B));CUT.happykid=em('😀',600,745,560);
CUT.wig=K1(T.wig,1.3);for(const n in CUT)if(!CUT[n])delete CUT[n];
// backgrounds by theme
var corner=(x=1060,y=670,k=.3,c=R)=>at(x,y,k,pick(c));
BGF={'trucks-and-tools':()=>rd(),'three-letters':()=>rd()+corner(),'four-letters':()=>rd()+corner(1060,670,.3,B),'farm-animals':()=>BG.grass,'zoo-animals':()=>BG.savanna,'bugs-and-garden':()=>BG.garden,food:()=>BG.kitchen,clothes:()=>BG.room,'my-body':()=>BG.room,'at-home':()=>BG.room,'things-that-go':()=>BG.road,'sky-and-weather':()=>BG.day,'sea-animals':()=>BG.sea,snow:()=>sky('#bfe0f2')+hill2('#fff')+'<rect y="690" width="1200" height="110" fill="#fff"/>',beach:()=>sky('#8fd3f2')+water(380)+'<path d="M0 560q300-60 600-20t600-10v270H0z" fill="#f2d79a"/>',day:()=>BG.day,night:()=>BG.sky};
var CUTS='<g transform="translate(-600 -745)">'+CUT.scarecrow+'</g>'+at(0,-640,.72,T.hat);var W4=(bg,o)=>BG[bg]+o,c4=(x,z=560)=>em(x,600,760,z);
var forest=[[130,.9],[1080,.95],[330,1.1],[880,1.15],[600,1.35]].map(([x,q])=>em('🌲',x,770-(1.35-q)*160,430*q)).join('');
var bridge=(top='')=>land()+water(600)+top+Q(-20,470,1240,60,'#55616c')+l('M20 500h1160','#ffe27a',8,'stroke-dasharray="60 40"')+[150,450,750,1050].map(x=>Q(x-30,530,60,240,D)).join('')+P('M150 530q150 140 300 0M450 530q150 140 300 0M750 530q150 140 300 0');
var tunnel=(o='')=>land()+P('M120 700q60-560 480-560t480 560z','#7b8894')+road+P('M330 700V480q0-230 270-230t270 230v220z','#1f2b36')+l('M300 690V480q0-260 300-260t300 260v210',D,34)+o;
var garage=(o='',door=1)=>BG.road+P('M170 300L600 110l430 190z',R)+Q(200,300,800,430,'#f3e2c0')+Q(290,370,620,360,'#2b3742')+o+Q(280,330,640,60,D,8)+l('M300 350h600M300 370h600','#7b8894',5);
WORD={
hammer:W4('room',c4('🔨')),wheel:W4('road',CUT.wheel),crane:W4('road',CUT.crane),bulldozer:W4('road',CUT.bulldozer),up:BG.day+em('🎈',600,560,420)+at(600,0,1,arrow(0,590,180)),
tow:rd()+at(800,740,.95,flat(R)+L('M-120-140L-430-400',Y,30)+l('M-430-400L-560-190',I,10))+at(220,745,1.25,car(B),-12),
brush:W4('room',at(600,560,1.6,'<g transform="rotate(-35)">'+Q(60,-30,260,60,R,28)+E(-80,0,170,80,R)+[-190,-150,-110,-70,-30,10].map(x=>[-34,0,34].map(y=>l('M'+x+' '+(y+4)+'v-1','#fff',14)).join('')).join('')+'</g>')),
nut:W4('kitchen',c4('🥜')),
pail:W4('grass',CUT.pail),wheat:W4('grass',c4('🌾')),saddle:W4('grass',CUT.saddle),scarecrow:W4('grass',at(600,770,1.2,CUTS)+em('🐦‍⬛',850,400,130)),windmill:W4('grass',CUT.windmill),duckling:W4('grass',em('🦆',430,760,470)+em('🐥',900,760,230)+at(900,500,.8,arrow(0,0,0))),
gorilla:W4('savanna',c4('🦍')),buffalo:W4('savanna',c4('🐃')),orangutan:W4('savanna',c4('🦧')),paws:W4('savanna',c4('🐾',520)),
mole:W4('garden',CUT.mole+mud(600,740,420)),stem:W4('garden',L('M600 760V330','#4da85a',30)+P('M600 600q130-120 220-60-60 130-220 90z',N)+em('🌼',600,400,330)+at(420,560,.9,arrow(0,0,-90))),
bowl:W4('kitchen',CUT.bowl),bean:W4('kitchen',c4('🫘')),tea:W4('kitchen',c4('🍵')),meat:W4('kitchen',c4('🥩')),salt:W4('kitchen',c4('🧂')),lime:W4('kitchen',CUT.lime),mango:W4('kitchen',c4('🥭')),avocado:W4('kitchen',c4('🥑')),cucumber:W4('kitchen',c4('🥒')),sandwich:W4('kitchen',c4('🥪')),noodles:W4('kitchen',c4('🍜')),
sneaker:W4('room',c4('👟')),slipper:W4('room',c4('🥿')),needle:W4('room',c4('🪡')),diamond:W4('room',c4('💎')),sunglasses:W4('room',c4('🕶️')),suitcase:W4('room',c4('🧳')),kimono:W4('room',c4('👘')),bracelet:W4('room',CUT.bracelet),scissors:W4('room',c4('✂️',520)),ribbon:W4('room',CUT.ribbon),medal:W4('room',c4('🏅')),raincoat:W4('room',CUT.raincoat),pajamas:W4('room',CUT.pajamas),overalls:W4('room',CUT.overalls),earmuffs:W4('room',CUT.earmuffs),
muscle:W4('room',c4('💪')),skull:W4('room',c4('💀')),baby:W4('room',c4('👶')),doctor:W4('room',c4('🧑‍⚕️')),bandage:W4('room',c4('🩹')),footprint:BGF.beach()+em('👣',600,770,470),sleep:W4('room',at(600,745,1.5,T.bed+em('😴',-200,-140,170,0,-20)+Q(-130,-160,410,100,B)+em('💤',-20,-240,170))),sneeze:W4('room',c4('🤧')),laugh:W4('room',c4('😂')),angry:W4('room',c4('😠')),happy:W4('room',c4('😀')),surprise:W4('room',c4('😮')),dance:W4('room',c4('💃')),climb:W4('savanna',c4('🧗')),comb:W4('room',c4('🪮',520)),eyelash:W4('room',E(600,470,330,190,'#fff')+C(600,470,130,'#5b8fd6')+C(600,470,60,I)+[-60,-40,-20,0,20,40,60].map(a=>`<path transform="rotate(${a} 600 560)" d="M600 262v-110" ${st} style="stroke-width:20"/>`).join('')+at(860,170,.8,arrow(0,0,60))),
table:W4('room',CUT.table),oven:W4('kitchen',CUT.oven),teapot:W4('kitchen',c4('🫖')),blanket:W4('room',CUT.blanket),curtain:W4('room',CUT.curtain),garage:garage(at(600,725,1.15,car(R))),mailbox:W4('day',em('📬',600,770,600)),television:W4('room',c4('📺')),computer:W4('room',c4('💻')),lightbulb:W4('room',c4('💡')),puzzle:W4('room',c4('🧩')),vacuum:W4('room',CUT.vacuum),crayon:W4('room',c4('🖍️')),
bridge:bridge(at(560,472,.55,dump(R,Y))),tunnel:tunnel(at(600,735,.62,dump(R,Y))),signal:rd()+em('🚦',480,760,640)+at(930,735,.45,pick(R)),spaceship:BG.sky+em('🛸',600,660,560),sailboat:land()+water(560)+em('⛵',600,720,560),monorail:W4('road',em('🚝',600,770,560)),compass:W4('room',c4('🧭')),ticket:W4('room',c4('🎟️')),tricycle:W4('road',at(600,745,1.5,P('M-160-150L60-230 150-90M60-230l30-70')+L('M-160-110L60-230 150-90',R,24)+L('M50-240l20-90h70',R,20)+Q(-190,-210,110,34,I,14)+wh(-160,-66,66)+wh(150,-80,80))),
volcano:W4('day',c4('🌋',620)),desert:sky('#ffe0a0')+sun(980,170,80)+'<path d="M0 520q300-140 620-20t580-40v340H0z" fill="#e8b765"/><path d="M0 650q400-110 1200 0v150H0z" fill="#d9a04c"/>'+em('🌵',330,740,430)+em('🐪',800,760,330),forest:BG.day+forest,beach:BGF.beach()+em('⛱️',420,740,480)+em('🐚',850,770,150),fire:W4('day',at(600,770,1,Q(-190,-40,380,44,WD,20))+em('🔥',600,740,560)),
lighthouse:BGF.beach()+CUT.lighthouse,treasure:BGF.beach()+CUT.treasure,mermaid:W4('sea',c4('🧜‍♀️',620)),surfboard:BGF.beach()+CUT.surfboard,
robot:rd()+em('🤖',480,760,560)+at(970,735,.4,pick(R)),toolbox:rd()+at(610,735,1,flat(B,em('🧰',-140,-150,460))),magnet:rd()+at(610,735,1,flat(R,em('🧲',-140,-150,420))),flashlight:rd()+at(610,735,1,flat(Y,em('🔦',-140,-150,420))),chain:rd()+at(610,735,1,flat(N,em('⛓️',-140,-150,420))),forklift:rd()+CUT.forklift+em('📦',860,668,230)};
CUT.tricycle=WORD.tricycle.slice(WORD.tricycle.indexOf('<g transform="translate(600 745)'));
var hs={bridge,tunnel,garage};SCENE.h=hs;SCENE.BG=BG;SCENE.hill2=hill2;SCENE.road=road;SCENE.sun=sun;SCENE.face=face;SCENE.burst=burst;SCENE.FACE=FACE;SCENE.T=T;SCENE.hutb=hutb;
