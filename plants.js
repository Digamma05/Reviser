// name, set unlock hours, colour, rare colour, shape, native range, boxes [south,north,west,east]
const P=[
['Hibiscus trionum',0,'#f7edc4','#f29ac0',0,'Old World warm regions',[[36,45,20,44],[-5,12,32,40],[25,40,100,118]]],
['Sunflower',0,'#f5b91f','#f8f4e3',1,'Western North America',[[30,48,-115,-95]]],
['Foxglove',0,'#c45aa8','#f4f4ff',2,'Western Europe and Morocco',[[37,58,-8,8],[32,35,-7,-3]]],
['White water lily',0,'#f7f4f0','#f27fa8',3,'Europe',[[45,60,2,35]]],
['Barrel cactus',20,'#f0643c','#ffd83d',4,'US–Mexico borderlands',[[28,34,-113,-104]]],
['Bee orchid',0,'#e08ac6','#f5f5ee',5,'Europe and Mediterranean',[[37,53,-6,30]]],
['Venus flytrap',8,'#c8385a','#5a1030',6,'The Carolinas',[[33.8,35,-79.5,-77.5]]],
['Titan arum',70,'#7a1f46','#d9a51f',7,'Sumatra',[[-4,2,99,104]]],
['Oxeye daisy',0,'#fbfaf2','#f6a5c0','daisy','Europe and temperate Asia',[[45,60,0,60]]],
['Wild tulip',0,'#e8323c','#3a1a3f','cup','Central Asia',[[38,46,62,78]]],
['Common poppy',0,'#e0301e','#f7d9d4','open','Europe, North Africa, West Asia',[[32,52,-6,40]]],
['Bluebell',0,'#5868d8','#f2f2ff','bells','Atlantic Europe',[[43,56,-5,4]]],
['Lavender',0,'#8a6fd0','#f0a8c8','spike','Western Mediterranean',[[41,45,0,8]]],
['Californian poppy',0,'#f7941d','#fbe7b0','cup','California',[[34,40,-122,-118]]],
['Sundew',8,'#d8485c','#e8b42a','dew','Europe, Asia and North America',[[50,64,5,60],[45,55,-95,-70]]],
['Purple pitcher plant',8,'#8c2f55','#c7b52e','pitcher','Eastern North America',[[35,52,-90,-65]]],
['Tropical pitcher plant',8,'#b8452f','#4a1230','pitcher','Borneo',[[-2,5,111,117]]],
['Cobra lily',8,'#9bb04a','#c0392b','pitcher','Oregon and California',[[40,44,-124,-122]]],
['Butterwort',8,'#8b72d6','#f4f0ff','open','Northern Europe and America',[[55,68,5,30]]],
['Saguaro',20,'#f4f1dc','#f49ac1','saguaro','Sonoran Desert',[[28,34,-113,-110]]],
['Living stones',20,'#f1e24a','#ffffff','stones','Southern Africa',[[-32,-25,17,24]]],
['Aloe',20,'#f0782d','#f2d43a','spike','Southern Africa',[[-33,-25,19,30]]],
['Agave',20,'#8fb0a0','#d8c46a','rosette','Mexico',[[18,28,-105,-98]]],
['Prickly pear',20,'#f4c430','#e0447a','pads','Mexico',[[18,28,-106,-97]]],
['Edelweiss',40,'#f1f1e6','#d9c6f0','daisy','Alps and European mountains',[[45,47.5,6,14]]],
['Spring gentian',40,'#2448d8','#f4f4ff','cup','European and Asian mountains',[[45,47,6,13],[40,44,42,48]]],
['Himalayan blue poppy',40,'#3fa9e0','#a46fd6','open','Eastern Himalaya',[[28,31,91,98]]],
['Purple saxifrage',40,'#b8479c','#f4f4f4','open','Arctic and mountains',[[65,75,-50,-25],[62,70,10,30]]],
['Rhododendron',40,'#e05a8a','#f6f1d0','head','Himalaya',[[27,30,83,95]]],
['Alpine pasqueflower',40,'#f6f3fb','#f3dc55','cup','European mountains',[[45,47,6,15]]],
['Welwitschia',70,'#b8553a','#d8b040','strap','Namib Desert',[[-23,-17,12,15]]],
['Rafflesia',70,'#c0452c','#e89a3c','raff','Borneo and Sumatra',[[-1,5,101,117]]],
['Baobab',70,'#f8f5e6','#f0b060','tree','African savanna',[[-22,14,0,38]]],
['King protea',70,'#e56b86','#f4efd8','head','South African Cape',[[-34,-33,19,26]]],
['Bird of paradise',70,'#f68a1f','#f7d633','bird','South Africa',[[-34,-29,24,31]]],
['Lady’s slipper',40,'#f2cf2e','#e88ab0',5,'Europe and Asia',[[47,62,10,100]]],
['Snake’s head fritillary',0,'#8e4a78','#f4f1e8','bells','Europe',[[47,55,0,25]]],
['Cornflower',0,'#3f62d8','#e88ac0','daisy','Europe',[[42,55,10,35]]],
['Snowdrop',0,'#ffffff','#f2e27a','bells','Europe and Turkey',[[42,50,3,28]]],
['Wild daffodil',0,'#f7d82e','#fbfbf4','cup','Western Europe',[[40,52,-5,8]]],
['Purple coneflower',0,'#c65a9e','#f4f0e6','daisy','Central and eastern United States',[[33,42,-95,-84]]],
['Texas bluebonnet',0,'#3552c8','#f2c6d8','spike','Texas',[[28,33,-101,-96]]],
['Waterwheel plant',8,'#8fc46a','#c8485a','dew','Europe, Africa, Asia and Australia',[[50,55,18,30],[-30,-17,144,152]]],
['Albany pitcher plant',8,'#7a3b4a','#8fae4a','pitcher','Southwest Australia',[[-35,-34,117,119]]],
['Marsh pitcher',8,'#c25a4a','#e8c35a','pitcher','Guiana Highlands',[[4,6,-63,-60]]],
['Portuguese sundew',8,'#d8566a','#f0c43c','dew','Iberia and Morocco',[[37,41,-8.5,-6]]],
['Old man cactus',20,'#f4f4ee','#f0a0b8','saguaro','Central Mexico',[[20,21.5,-100,-98]]],
['Desert rose',20,'#ee4f86','#fbeef2','open','Africa and Arabia',[[8,15,30,45]]],
['Sturt’s desert pea',20,'#d81f26','#f6e8e8','spike','Inland Australia',[[-31,-21,120,142]]],
['Joshua tree',20,'#f1efd0','#d8b4e8','tree','Mojave Desert',[[34,37,-118,-114]]],
['Peyote',20,'#f2a0bc','#fdf6e0','stones','Mexico and Texas',[[23,29,-103,-99]]],
['Alpine aster',40,'#8c6fd8','#f4f4fa','daisy','European mountains',[[45,47,6,14]]],
['Glacier buttercup',40,'#fbfbf6','#f0a0b0','open','Arctic and European mountains',[[61,69,8,20],[45,47,7,12]]],
['Giant lobelia',40,'#6a78c8','#d88ab0','spike','East African mountains',[[-4,1,35,38]]],
['Moss campion',40,'#e86aa8','#fafafa','open','Arctic and mountains',[[62,68,-150,-135]]],
['Jade vine',70,'#3fc8b4','#b06ad8','bells','Philippines',[[13,17,120.5,122]]],
['Dragon’s blood tree',70,'#e8862e','#f4e0a0','tree','Socotra',[[12.4,12.6,53.4,54.4]]],
['Waratah',70,'#d81e2c','#f6f0da','head','Southeast Australia',[[-36,-33,149,151]]],
['Sacred lotus',70,'#f49ac0','#fdfbf4',3,'Asia and northern Australia',[[20,32,75,115]]],
['Flame lily',70,'#e83a1e','#f8c81e','bird','Africa and Asia',[[-20,0,25,38]]],
['Primrose',0,'#f7e88a','#e86a9a','open','Western and southern Europe',[[43,55,-5,20]]],
['Forget-me-not',0,'#5aa0e8','#f4b0c8','open','Europe',[[46,58,5,30]]],
['Red clover',0,'#c8508a','#f4eef0','head','Europe and western Asia',[[45,58,0,45]]],
['Harebell',0,'#7a8ae0','#f6f6ff','bells','Northern Hemisphere',[[50,62,5,35]]],
['Black-eyed Susan',0,'#f6b21c','#a8442a','daisy','Eastern North America',[[33,45,-95,-78]]],
['Yellow flag iris',0,'#f4d21e','#8a5ac8','bird','Europe',[[45,56,0,30]]],
['Snow-in-summer',0,'#fbfbfb','#f4c8d8','open','Italy',[[38,42,13,16.5]]],
['Ramsons',0,'#f8fbf4','#d8a0d0','head','Europe',[[46,56,0,28]]],
['Grape hyacinth',0,'#3a48b8','#dfe8ff','spike','Southeast Europe',[[39,46,16,28]]],
['Meadow buttercup',0,'#f8d010','#fff4c0','open','Europe and Asia',[[48,60,10,80]]],
['Yellow pitcher plant',8,'#d8c830','#9a2a30','pitcher','Southeastern United States',[[30,35,-86,-79]]],
['Sun pitcher',8,'#a8603a','#c8d860','pitcher','Venezuelan tepuis',[[5,6,-63,-62]]],
['Great sundew',8,'#c84050','#e8a830','dew','Northern Hemisphere',[[55,65,15,50]]],
['Dewy pine',8,'#e0b0c0','#f4e070','dew','Iberia and Morocco',[[37,40,-8,-5]]],
['Golden barrel cactus',20,'#f4d030','#f49060',4,'Central Mexico',[[20.5,21.5,-100,-99]]],
['Cholla',20,'#d8d050','#d8508a','pads','Southwestern deserts',[[31,35,-116,-111]]],
['Ocotillo',20,'#e8402a','#f4b030','spike','Chihuahuan and Sonoran Deserts',[[27,33,-112,-103]]],
['Quiver tree',20,'#f4d028','#f08838','tree','Namibia and South Africa',[[-29,-25,17,20]]],
['Organ pipe cactus',20,'#f06a9a','#f8f0d0','saguaro','Mexico and southern Arizona',[[28,32,-113,-110]]],
['Starfish flower',20,'#a8502e','#e8c070','raff','Southern Africa',[[-33,-28,20,27]]],
['Arctic poppy',40,'#f8e060','#fbfbf0','cup','The Arctic',[[68,72,-110,-80]]],
['Snow lotus',40,'#d8c8e8','#f0a0b8','head','Himalaya and Tibet',[[29,33,85,95]]],
['Silversword',40,'#9a4a78','#e8e0d0','rosette','Maui, Hawaii',[[20.6,20.8,-156.3,-156.1]]],
['Andean queen',40,'#c8d8a0','#e8b0c0','rosette','High Andes',[[-17,-10,-76,-68]]],
['Devil’s claw',70,'#d8508a','#f4d0e0','open','Kalahari',[[-27,-20,18,25]]],
['Kangaroo paw',70,'#d8302a','#58a850','bird','Southwest Australia',[[-34,-29,115,119]]],
['Frangipani',70,'#fbf6e0','#f07890',5,'Mexico and Central America',[[10,20,-99,-85]]],
['Monkshood',40,'#3a3aa8','#e8e8f8','bells','European mountains',[[45,49,8,24]]],
['Franklin tree',70,'#fdfbf4','#f4b8c8','tree','Georgia, extinct in the wild',[[31,31.8,-82,-81]]],
['Ghost orchid',70,'#f4f8e8','#c8f0d0',5,'Florida and Cuba',[[25.5,26.5,-81.5,-80.5]]]];

function art(i,g,pot,rare){const p=P[i],n=p[0],c=p[rare?3:2],S=p[4],G='#4d8b4a',D='#2f6b3c',Y='#93b34e',W='#8a6a4a',bloom=g>.35;
const is=list=>list.split(',').includes(n);
const E=(x,y,rx,ry,f,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
const L=(d,f,w=2)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const F=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const many=(k,fn)=>Array.from({length:k},(_,j)=>fn(j,k>1?j/(k-1)*2-1:0)).join('');
// leaf or petal growing from x,y at angle a (0 = straight up)
const leaf=(x,y,len,a,w,f)=>{const t=a*Math.PI/180;return E(x+Math.sin(t)*len/2,y-Math.cos(t)*len/2,w,len/2,f,a)};
const stem=(x,y,f=G,w=1.6,x0=50)=>L(`M${x0} 95Q${x0} ${(y+95)/2} ${x} ${y}`,f,w);
function fl(x,y,r=8){if(!bloom)return E(x,y,r/4,r/3,G);
 if(S==='daisy'||S===1)return many(S===1?16:14,j=>leaf(x,y,r*1.2,j*360/(S===1?16:14),r/6,c))+E(x,y,r/2.3,r/2.3,S===1?'#6b3f1d':'#e8c032');
 if(S==='cup')return F(`M${x-r*.8} ${y-r}l${r*.4} ${r*.5} ${r*.4} ${-r*.7} ${r*.4} ${r*.7} ${r*.4} ${-r*.5}q${r*.2} ${r*1.8} ${-r*.8} ${r*1.8}t${-r*.8} ${-r*1.8}`,c);
 if(S==='bells'||S===2)return F(`M${x-r*.5} ${y+r*.7}Q${x-r*.5} ${y-r*.8} ${x} ${y-r*.8}T${x+r*.5} ${y+r*.7}l${-r*.25} ${-r*.2} ${-r*.25} ${r*.3} ${-r*.25} ${-r*.3}Z`,c);
 if(S==='head')return many(14,j=>leaf(x,y,r,j*360/14,r/5,c))+E(x,y,r/2,r/2,c)+E(x,y,r/4,r/4,'#f7d9df');
 if(S==='bird')return leaf(x,y,r*1.3,-35,r/4,c)+leaf(x,y,r*1.4,0,r/4,c)+leaf(x,y,r,70,r/5,'#3a58c0');
 return many(5,j=>leaf(x,y,r,j*72,r/2.4,c))+E(x,y,r/4,r/4,S===0?'#5b1a4d':'#e8c032')}
const spike=(x,y,h,col=c)=>stem(x,y)+(bloom?many(9,j=>E(x+(j%2?2:-2),y+j*h/9,1.8+j*.15,2.6,col,j%2?30:-30)):'');
let s='';
 // Species drawn from their own diagnostic features
 const flw=(x,y,r,k,f,off=0,w=r/2.2)=>many(k,j=>leaf(x,y,r,j*360/k+off,w,f));
 const own={
 'Hibiscus trionum':()=>stem(50,40,G,2.5)+[[32,74],[70,66],[36,56]].map(([x,y])=>stem(x,y,G,1,50)+[-55,0,55].map(a=>leaf(x,y,a?14:19,a,3,G)).join('')).join('')+E(72,42,6,8,'#b9c98a')+L('M50 55Q68 55 72 46M72 35v15M68 37q-2 6 1 12M76 37q2 6-1 12','#6a4a6a',.8)+(bloom?flw(50,34,23,5,c,0,13)+flw(50,34,11,5,'#5b1a4d',0,6)+many(5,j=>leaf(50,34,17,j*72,.5,'#8a4a7a'))+L('M50 34V22','#e9c060',2.5)+many(9,j=>E(50+(j%3-1)*3,21+(j/3|0)*3,1.7,1.7,'#e9901c')):''),
 'Common poppy':()=>many(14,(j,t)=>leaf(50,96,18+j%4*5,t*80,2,'#6f9a6a'))+stem(36,34,'#6f9a6a',1)+stem(68,50,'#6f9a6a',1)+L('M52 95Q56 60 76 26q6-4 6 4','#6f9a6a',1)+E(82,35,4,6,'#7a9a6a',-15)+(bloom?[[36,34,15],[68,50,11]].map(([x,y,r])=>flw(x,y,r,4,c,45,r*.65)+flw(x,y,r/2,4,'#1c1418',45,r/6)+E(x,y,r/4,r/4,'#4a5a30')).join(''):''),
 'Snowdrop':()=>[-28,-10,14,30].map(a=>leaf(50,96,38,a,2.2,'#6f9a80')).join('')+[[38,40],[62,50]].map(([x,y])=>L(`M50 95Q${x} 60 ${x} ${y-8}q5-7 9 1`,G,1.2)+(bloom?[-28,28,0].map(a=>leaf(x+9,y-6,17,180+a,3.8,c)).join('')+E(x+9,y+2,2.5,4,'#f4faf0')+E(x+9,y+5,1.8,1.5,'#3c8a3c'):'')).join(''),
 'Snake’s head fritillary':()=>[-40,30,48].map(a=>leaf(50,96,40,a,1.8,'#6f9a80')).join('')+[[34,34],[64,48]].map(([x,y])=>L(`M50 95Q${x+6} 70 ${x+5} ${y}q-2-9-5-1`,'#7a6a50',1.2)+(bloom?F(`M${x-4} ${y}q9-4 9 0q7 8 5 20l-5-3-4 4-5-4-5 3q-2-12 5-20Z`,c)+many(14,j=>`<rect x="${x-7+j*5%14}" y="${y+2+j*7%13}" width="2.6" height="2.6" fill="#f0d4e4" opacity=".7"/>`):'')).join(''),
 'Wild daffodil':()=>[-30,-14,16,32].map(a=>leaf(50,96,46,a,2.5,'#6f9a80')).join('')+[[36,36],[66,46]].map(([x,y])=>stem(x,y)+(bloom?flw(x,y,13,6,rare?c:'#fbee8a')+E(x,y,6.5,6.5,c)+E(x,y,4,4,'#e8a010'):'')).join(''),
 'Venus flytrap':()=>(bloom?stem(50,16,G,1.2)+[[50,14],[44,19],[57,20]].map(([x,y])=>flw(x,y,5,5,'#fff')).join(''):'')+[-78,-48,-18,22,52,80].map((a,j)=>{const t=a*Math.PI/180,h=j%2?30:40,x=50+Math.sin(t)*h,y=94-Math.cos(t)*h*.9;return leaf(50,95,h*.8,a,4.5,G)+[-32,32].map(o=>leaf(x,y,13,a+o,5,'#8ab04a')+leaf(x,y,10,a+o*.8,3,c)+many(5,k=>{const q=(a+o*2.1)*Math.PI/180,d=3+k*2.4;return L(`M${x+Math.sin(q)*d} ${y-Math.cos(q)*d}l${Math.sin(q+o/60)*3} ${-Math.cos(q+o/60)*3}`,'#c8d890',.8)})).join('')}).join(''),
 'Red clover':()=>[[24,76],[72,72],[44,62],[62,86],[34,88]].map(([x,y])=>stem(x,y,G,1)+[-90,0,90].map(a=>leaf(x,y,11,a,4,G)+leaf(x,y,6,a,1,'#cfe0b0')).join('')).join('')+[[34,36],[64,46]].map(([x,y])=>stem(x,y)+(bloom?many(26,j=>leaf(x,y+4,9+j%3*2,-105+j*8.4,1.3,c)):'')).join(''),
 'Forget-me-not':()=>many(10,(j,t)=>leaf(50,96,24+j%3*6,t*70,4,G))+[[50,42,-1],[52,34,1]].map(([x,y,d])=>stem(x,y)+L(`M${x} ${y}q${d*18}-12 ${d*30} 6q0 8-6 4`,G,1)+(bloom?many(8,j=>{const X=x+d*j*4,Y=y-Math.sin(j/2.4)*9+j;return flw(X,Y,4.2,5,c)+E(X,Y,1.3,1.3,'#f4d030')}):'')).join(''),
 'Bee orchid':()=>[-70,-40,45,72].map(a=>leaf(50,96,28,a,5,G)).join('')+stem(52,18,G,2)+(bloom?[[62,26],[38,48],[63,68]].map(([x,y])=>flw(x,y,13,3,c,0,4.5)+E(x,y+7,7,8,'#5a2c18')+E(x-7,y+4,2.5,3,'#7a4a20')+E(x+7,y+4,2.5,3,'#7a4a20')+L(`M${x-4} ${y+5}q4-4 8 0M${x-3} ${y+10}h6`,'#e8c850',1.3)+E(x,y-1,2,3.5,'#9ab84a')).join(''):''),
 'Sunflower':()=>stem(50,30,G,4)+[[76,-62],[66,64],[54,-52],[86,58]].map(([y,a])=>{const t=a*Math.PI/180,x=50+Math.sin(t)*14,Y=y-Math.cos(t)*14;return L(`M50 ${y}L${x} ${Y}`,G,1.5)+leaf(x,Y,20,a+20,10,G)}).join('')+(bloom?flw(50,28,25,18,c,0,3.6)+flw(50,28,21,18,'#e89a10',10,3)+E(50,28,11,11,'#4a2c14')+many(24,j=>E(50+Math.cos(j*2.4)*j*.42,28+Math.sin(j*2.4)*j*.42,.9,.9,'#a87830')):''),
 'Bird of paradise':()=>[-42,-20,4,28,46].map(a=>{const t=a*Math.PI/180,x=50+Math.sin(t)*28,y=95-Math.cos(t)*28;return L(`M50 95L${x} ${y}`,'#6f9a6a',1.8)+leaf(x,y,30,a,7,D)+L(`M${x} ${y}l${Math.sin(t)*28} ${-Math.cos(t)*28}`,'#8ab07a',.7)}).join('')+stem(44,28,'#7a9a80',2.2)+(bloom?F('M40 27L78 31 46 36Z','#5d7a58')+[-20,8,36].map(a=>leaf(52,30,24,a,2.8,c)).join('')+leaf(56,30,19,58,2,'#2f4fc0'):''),
 'Titan arum':()=>F('M45 96L47 76H53L55 96Z','#8aa878')+F('M45 74Q50-30 55 74Z','#d8b84a')+F('M50 88Q22 86 12 46q10 10 19 2t19 5 19-3 19-4Q78 86 50 88Z',c)+F('M50 92Q22 90 12 46Q28 80 50 80T88 46Q78 90 50 92Z','#7a9a58')+L('M26 56L42 82M38 56L47 80M62 56L53 80M74 56L58 82','#4a1030',.8)
 };
 if(own[n])s=own[n]();else
 if(S===3&&n!='Sacred lotus')s=E(50,93,42,7,'#6fa8c4')+E(34,92,17,5,D)+E(68,94,16,4.5,G)+fl(52,84,15);
else if(n=='Sacred lotus')s=E(50,95,40,5,'#6fa8c4')+stem(26,58)+E(26,58,17,7,G,-10)+stem(78,70)+E(78,70,15,6,D,12)+stem(52,36)+fl(52,32,15);
else if(S===4)s=E(50,76,23,21,G)+many(7,(j,t)=>L(`M${50+t*16} ${61+t*t*8}Q${50+t*27} 77 ${50+t*15} ${93-t*t*4}`,'#e8d890',1.5))+(bloom?many(5,(j,t)=>E(50+t*13,56+t*t*5,3,4,c)):'');
else if(S==='saguaro'){s=L('M50 92V26',G,13)+(n=='Organ pipe cactus'?L('M50 92Q30 88 31 40M50 92Q70 88 69 36M50 92Q14 90 15 60M50 92Q86 90 85 56',G,8):L('M50 68H31V42M50 58H69V36',G,8))+(n=='Old man cactus'?many(26,j=>L(`M${44+j%3*6} ${24+j*2.6}q${j%2?7:-7} 4 ${j%2?5:-5} 11`,'#f2f2ee',1)):'')+(bloom?fl(50,23,6)+fl(31,40,4):'')}
else if(S==='pads')s=n=='Cholla'?L('M50 95V60L32 46M50 70L70 50M50 60L54 30M32 46L24 30M70 50L80 36',Y,8)+many(30,j=>L(`M${22+j*19%58} ${28+j*31%40}l${j%2?4:-4} -3`,'#f4eccc',.8))+fl(54,28,5)+fl(24,28,5):E(50,80,14,17,G)+E(32,62,11,15,G,-30)+E(70,58,12,16,G,28)+E(62,38,8,11,G,-15)+fl(26,46,5)+fl(78,42,5)+fl(60,27,5);
else if(S==='stones')s=n=='Peyote'?E(50,86,27,12,'#8aa890')+many(7,(j,t)=>L(`M50 76Q${50+t*30} 80 ${50+t*24} 94`,'#6d8c76',1))+many(8,(j,t)=>E(50+t*19,80+t*t*5,2,2,'#f4f0e0'))+fl(50,72,8):[[30,88,13],[57,85,15],[78,92,9]].map(([x,y,r])=>E(x,y,r,r*.8,'#a89880')+L(`M${x-r*.8} ${y-2}q${r*.8} 4 ${r*1.6} 0`,'#6d604e')).join('')+fl(56,70,11);
else if(S==='tree'){
 if(n=='Baobab')s=F('M28 96Q38 70 36 38H64Q62 70 72 96Z','#a58670')+L('M40 40L22 26M48 38L42 18M55 38L64 16M62 40L80 28','#a58670',5)+[[22,24],[42,16],[64,14],[80,26]].map(([x,y])=>E(x,y,11,6,G)+(bloom?E(x,y+9,3,4,c):'')).join('');
 else if(n=='Dragon’s blood tree')s=L('M50 96V62M50 66L28 40M50 66L40 36M50 66L60 36M50 66L72 40','#a09080',7)+F('M8 42Q50 -4 92 42Q50 30 8 42Z',D)+(bloom?many(9,(j,t)=>E(50+t*32,30+t*t*9,2,2,c)):'');
 else if(n=='Franklin tree')s=L('M50 96V55M50 70L32 45M50 65L68 42',W,4)+[[30,42],[50,30],[70,40],[50,50]].map(([x,y])=>E(x,y,17,13,G)).join('')+fl(32,40,6)+fl(56,26,6)+fl(68,46,6);
 else{const tips=[[22,42],[38,22],[62,30],[80,46]];s=L('M50 96V64L34 48L22 42M34 48L38 22M50 64L66 48L62 30M66 48L80 46',n=='Quiver tree'?'#c8a070':'#7a6450',n=='Quiver tree'?8:7)+tips.map(([x,y])=>many(9,(j,t)=>leaf(x,y,13,t*110,1.6,'#6f8f5a'))+(bloom?leaf(x,y-6,11,0,3,c):'')).join('')}}
else if(S==='pitcher'){
 if(n=='Tropical pitcher plant')s=L('M34 96Q24 50 56 20Q72 8 88 18',W)+[[38,42,-60],[62,17,30],[30,70,-70]].map(([x,y,a])=>leaf(x,y,24,a,6,G)).join('')+[[60,48],[82,44]].map(([x,y])=>L(`M${x-8} 20Q${x+8} 30 ${x} ${y}`,G,1)+F(`M${x-6} ${y}h12q5 14 0 24t-12 0q-5 -10 0 -24`,c)+E(x,y,8,3,'#e8c870')+leaf(x+4,y-2,10,40,4,c)).join('');
 else if(n=='Purple pitcher plant')s=[-70,-32,32,70].map(a=>leaf(50,95,38,a,8,c)).join('')+many(4,(j,t)=>E(50+t*33,77+t*t*8,6,3,'#3a1520',t*25))+stem(50,32)+fl(50,30,8);
 else if(n=='Cobra lily')s=[[28,44],[52,26],[76,52]].map(([x,y])=>L(`M50 96Q${x} 80 ${x} ${y+8}`,Y,7)+E(x+4,y+4,10,9,Y)+F(`M${x+9} ${y+10}l9 14 -7 -5 -6 8Z`,c)+E(x+2,y+2,2,2,'#f4f0c0')).join('');
 else{const h=n=='Albany pitcher plant'?16:n=='Sun pitcher'?40:58;s=(h==16?[20,35,50,65,80]:[24,40,58,76]).map((x,j)=>{const y=94-h-j%2*8,a=(x-50)/3;return F(`M${x-3} 96L${x-7+a} ${y}h14L${x+3} 96Z`,n=='Yellow pitcher plant'?c:Y)+E(x+a,y,7,2.5,'#4a1a22')+leaf(x+a+5,y,13,25,6,c)}).join('')+(h==16?many(5,(j,t)=>leaf(50,96,22,t*80,3,G)):'')}}
else if(S==='dew'){
 if(n=='Waterwheel plant')s=E(50,70,46,30,'#6fa8c4')+L('M12 84Q50 66 88 56',G)+[[20,81],[38,73],[56,66],[74,60]].map(([x,y])=>many(8,j=>leaf(x,y,11,j*45,2,c))).join('');
 else if(n=='Dewy pine')s=[30,42,54,66].map((x,j)=>{const y=30+j%2*16;return stem(x+(x-48)/2,y,Y)+many(10,k=>E(x+(x-48)*(1-k/10)/2+(k%2?3:-3),y+k*6,1.8,1.8,c))}).join('')+fl(50,24,6);
 else{const long=n!='Sundew',r=long?40:28;s=many(long?7:9,(j,t)=>{const a=t*(long?75:88),q=a*Math.PI/180,x=50+Math.sin(q)*r,y=94-Math.cos(q)*r*(long?1:.7);return L(`M50 94L${x} ${y}`,Y,n=='Portuguese sundew'?3:1.5)+E(x,y,long?3.5:7,long?9:5.5,c,a)+many(7,k=>E(x+Math.sin(k*.9)*8,y-Math.cos(k*.9)*7,1.2,1.2,'#f6b8c4'))})+stem(50,22)+fl(50,20,5)+fl(58,28,4)}}
else if(n=='Butterwort')s=many(7,j=>E(50+26*Math.cos(j*.9),91+4*Math.sin(j*.9),15,5,'#b8cc5a',j*26-70))+stem(38,48)+stem(64,56)+fl(38,46,8)+fl(64,54,7);
else if(S===6)s=[[22,62,-55],[78,60,55],[36,42,-20],[66,38,20]].map(([x,y,a])=>L(`M50 95L${x} ${y}`,Y,5)+E(x-4,y,6,11,G,a-28)+E(x+4,y,6,11,G,a+28)+E(x,y,3.5,8,c,a)+many(5,(j,t)=>L(`M${x+t*9} ${y-6+t*t*6}l${t*3} -5`,D,1))).join('');
else if(S===7)s=F('M46 72Q50 -10 54 72Z','#d8b84a')+F('M50 92Q20 90 16 54q9 9 17 0t17 3 17 0 17-3Q80 90 50 92Z',c);
else if(S==='strap')s=L('M48 86Q20 56 4 92M52 86Q82 58 96 94M48 88Q30 72 20 96','#7d8f55',8)+E(50,86,10,6,W)+(bloom?many(5,(j,t)=>L(`M50 84L${50+t*18} ${62+t*t*8}`,W)+leaf(50+t*18,64+t*t*8,11,t*20,3,c)):'');
else if(S==='raff')s=n=='Starfish flower'?many(8,(j,t)=>L(`M${50+t*30} 96v-${18+j%3*9}`,'#7a9a68',6))+many(5,j=>leaf(64,62,28,j*72,7,c))+E(64,62,5,5,'#5a2a14'):L('M4 90Q30 76 60 96T98 84',W,7)+many(5,j=>E(50+Math.sin(j*1.256)*24,64-Math.cos(j*1.256)*20,19,17,c))+E(50,66,18,12,'#5a1a14')+many(12,j=>E(50+Math.sin(j*.52)*31,64-Math.cos(j*.52)*26,1.8,1.8,'#f4d8c0'));
else if(n=='Silversword')s=many(21,(j,t)=>leaf(50,82,30,j*17.2,1.8,'#c4d0cc'))+L('M50 80V14','#8a9a80',5)+(bloom?many(34,j=>E(50+(j%5-2)*5.5*(.4+j/50),14+j*1.4,2.5,2.5,c)):'');
else if(S==='rosette')s=many(11,(j,t)=>{const a=t*85,h=n=='Agave'?52:40;return F(`M${44+t*6} 95Q${50+t*h*.6} ${80-h/3} ${50+Math.sin(a*.0175)*h} ${95-Math.cos(a*.0175)*h}Q${54+t*h*.4} ${82-h/3} ${56+t*6} 95Z`,j%2?'#7fa890':'#8fb8a0')})+(n=='Andean queen'?F('M40 66Q50 -6 60 66Z',c)+many(16,j=>E(44+j%4*4,24+j*2.6,1.5,1.5,'#f4f0d0')):bloom?L('M50 70V12','#9a9a60',3)+many(6,(j,t)=>E(50+(j%2?11:-11),18+j*6,7,3,'#e8d058')):'');
else if(n=='Ocotillo')s=many(9,(j,t)=>L(`M50 96Q${50+t*14} 60 ${50+t*44} ${14+t*t*24}`,'#6a7a50',2.5)+(bloom?leaf(50+t*44,14+t*t*24,13,t*40,3,c):''));
else if(n=='Edelweiss')s=many(7,(j,t)=>leaf(50,96,26,t*75,3.5,'#a8b89a'))+[[30,60],[52,44],[72,62]].map(([x,y])=>stem(x,y,'#a8b89a')+many(9,j=>leaf(x,y,13,j*40,3,c))+many(5,j=>E(x+Math.sin(j*1.3)*3,y-Math.cos(j*1.3)*3,2,2,'#e8d860'))).join('');
else if(is('Moss campion,Purple saxifrage,Glacier buttercup,Snow-in-summer'))s=E(50,90,36,13,n=='Snow-in-summer'?'#b8c8b8':D)+E(50,83,26,11,G)+many(n=='Glacier buttercup'?5:13,j=>fl(20+j*23%62,73+j*13%20,n=='Glacier buttercup'?8:4.5));
else if(n=='Lady’s slipper'||S===5&&!is('Frangipani,Ghost orchid'))s=[-55,-25,30,60].map(a=>leaf(50,96,34,a,5,G)).join('')+stem(54,34)+[[42,38],[60,58]].map(([x,y])=>many(3,j=>leaf(x,y,14,j*120,3.5,n=='Bee orchid'?c:'#8a5a30'))+E(x,y+7,6,8,n=='Bee orchid'?'#6a3320':c)+E(x,y+5,3,2,'#e8c13c')).join('');
else if(n=='Ghost orchid')s=L('M70 4Q62 50 74 96',W,13)+L('M66 56Q30 50 24 80M68 62Q40 72 46 94M68 56Q90 70 84 88M64 50Q44 30 30 40','#8aa870',3)+(bloom?E(36,40,6,9,c)+L('M36 46q-18 4 -14 24M36 46q18 4 12 24M36 36l-16 -12M36 36l14 -14M36 36v-18',c,2.5):'');
else if(is('Jade vine,Flame lily,Devil’s claw'))s=n=='Devil’s claw'?L('M50 94Q24 82 4 92M50 94Q74 80 96 90M50 94Q52 76 30 72',W)+many(12,j=>E(9+j*7.5,86+j%3*4,6,3.5,G,j*40))+fl(30,70,9)+fl(68,80,9):L('M8 14Q50 2 92 16',W,5)+L('M20 96Q6 50 30 12M78 96Q96 50 68 12',G)+many(10,j=>leaf(j%2?82:18,24+j*7,13,j%2?60:-60,5,G))+(n=='Jade vine'?[36,54,70].map((x,k)=>L(`M${x} 10v${54+k%2*14}`,G)+many(14+k%2*4,j=>leaf(x+(j%2?3:-3),18+j*3.6,11,j%2?140:-140,2.6,c))).join(''):[[36,26],[62,40],[48,62]].map(([x,y])=>many(6,j=>leaf(x,y,14,j*60,2.5,j%2?c:'#f8c81e'))).join(''));
else if(is('Rhododendron,King protea,Waratah,Desert rose,Frangipani')){const fat=n=='Desert rose'||n=='Frangipani';s=(n=='Desert rose'?E(50,87,17,11,'#a89078'):'')+L('M50 96V70M50 80Q30 70 26 46M50 76Q70 66 76 44M50 72V30',fat?'#a89078':W,fat?7:4)+[[26,48],[50,34],[76,46],[38,66],[64,64]].map(([x,y])=>many(6,j=>leaf(x,y,16,j*60+30,4.5,n=='King protea'?'#5a7a58':D))).join('')+fl(26,42,10)+fl(51,28,n=='King protea'?18:10)+fl(77,40,10)}
else if(is('Bird of paradise,Kangaroo paw,Yellow flag iris'))s=many(7,(j,t)=>leaf(50,96,n=='Bird of paradise'?54:58,t*38,n=='Bird of paradise'?7:2.8,j%2?G:D))+(n=='Kangaroo paw'?[30,52,72].map((x,k)=>stem(x,20+k*7,'#a8402a')+many(6,j=>leaf(x,20+k*7+j,11,-60+j*24,2,c))).join(''):stem(38,28)+stem(66,42)+fl(38,26,13)+fl(66,40,11));
else if(is('Aloe'))s=many(9,(j,t)=>leaf(50,96,42,t*80,5,'#6f9a6a'))+spike(50,14,34)+spike(68,28,24);
else if(is('Lavender'))s=many(30,j=>leaf(22+j*19%56,96,18+j%4*3,(j%7-3)*14,1.4,'#8fa890'))+many(11,(j,t)=>spike(50+t*36,30+t*t*22,22));
else if(is('Foxglove,Giant lobelia'))s=many(8,(j,t)=>leaf(50,96,n=='Foxglove'?32:40,t*88,n=='Foxglove'?8:4,j%2?G:D))+(n=='Foxglove'?stem(50,14)+many(11,j=>fl(50+(j%2?7:-4),22+j*5.5,4+j*.25)):F('M36 84Q50 -12 64 84Z','#7a9a70')+many(24,j=>E(40+j*7%21,28+j*2.2,1.8,2.6,c)));
else if(is('Texas bluebonnet,Sturt’s desert pea'))s=[20,42,62,80].map((x,j)=>many(5,(k,t)=>leaf(x,88-j%2*8,13,t*95,2.8,G))).join('')+[30,50,70].map((x,j)=>n=='Texas bluebonnet'?spike(x,34+j%2*10,38)+E(x,34+j%2*10,2,3,'#fff'):stem(x,58)+many(5,(k,t)=>leaf(x+t*7,60,17,t*25,3,c))+E(x,60,3,3,'#2a1010')).join('');
else if(is('Bluebell,Snowdrop,Snake’s head fritillary,Grape hyacinth,Wild tulip,Wild daffodil,Harebell,Ramsons')){const wide=n=='Ramsons'||n=='Wild tulip';s=many(6,(j,t)=>leaf(50,96,wide?38:48,t*(wide?55:32),wide?7:2,j%2?G:'#5f9a5a'))+(n=='Bluebell'?L('M50 96Q46 30 76 26',G)+many(6,j=>fl(50+j*5.5,48-j*5+j*j*.4,5.5)):n=='Grape hyacinth'?[34,52,70].map((x,j)=>spike(x,36+j%2*12,30)).join(''):n=='Ramsons'?[30,54,74].map((x,j)=>stem(x,40+j%2*10)+many(9,k=>leaf(x,40+j%2*10,9,k*40,1.5,c))).join(''):[34,58,74].map((x,j)=>stem(x,36+j*9-(j%2)*14)+fl(x,38+j*9-(j%2)*14,n=='Snowdrop'?7:10)).join(''))}
else if(is('Sunflower'))s=stem(50,28,G,4)+[[78,-70],[68,75],[56,-80],[46,70]].map(([y,a])=>leaf(50,y,28,a,10,G)).join('')+fl(50,26,18);
else if(is('Primrose,Arctic poppy,Spring gentian,Himalayan blue poppy,Alpine pasqueflower,Snow lotus,Common poppy,Californian poppy')){const fine=is('Californian poppy,Alpine pasqueflower,Common poppy,Arctic poppy');s=many(fine?26:9,(j,t)=>leaf(50,96,fine?16+j%5*5:30,t*85,fine?1.2:7,n=='Snow lotus'?'#d8e0b8':fine?'#6f9a80':D))+(n=='Primrose'?many(9,j=>fl(28+j*17%46,62+j*11%20,7)):n=='Snow lotus'?many(8,(j,t)=>leaf(50,86,36,t*55,9,'#e4e8c4'))+fl(50,60,14):[[30,48],[54,28],[73,56]].map(([x,y])=>stem(x,y)+fl(x,y,n=='Spring gentian'?8:11)).join(''))}
else s=many(3,(j,t)=>L(`M50 96Q${50+t*8} 66 ${50+t*28} ${36+Math.abs(t)*12}`,G)+fl(50+t*28,34+Math.abs(t)*12,9)+fl(50+t*14+9,58,6))+many(14,j=>leaf(50+(j%2?1:-1)*(j%5*4),92-j*3,is('Cornflower,Black-eyed Susan,Purple coneflower')?20:13,j%2?65:-65,is('Red clover,Meadow buttercup')?5.5:2.6,j%3?G:D));
const z=.3+.7*Math.min(1,g);
return `<svg viewBox="0 0 100 110" overflow="visible" role="img" aria-label="${rare?'Rare ':''}${n}">`+E(50,98,30,6,pot)+E(50,96,24,4,'#7a5a40')+`<g transform="translate(50 96) scale(${z}) translate(-50 -96)">${s}</g>`+(rare&&g>.5?'<g fill="#f0b400" font-size="13"><text x="2" y="18">✦</text><text x="86" y="14">✦</text><text x="90" y="66">✦</text></g>':'')+'</svg>'}
