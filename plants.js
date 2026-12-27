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

function art(i,g,pot,rare){const p=P[i],c=p[rare?3:2],S=p[4],G='#4d8b4a',k=Math.max(0,(g-.3)/.7);
const E=(x,y,rx,ry,f,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
const L=(d,f,w=3)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const F=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const ring=(n,x,y,d,rx,ry,f)=>Array.from({length:n},(_,j)=>{const a=j*360/n,t=a*Math.PI/180;return E(x+Math.sin(t)*d,y-Math.cos(t)*d,rx,ry,f,a)}).join('');
const top=82-52*Math.min(1,g*1.5),stem=L(`M50 84V${top}`,G)+E(42,70,9*g,4*g,G,25)+E(58,62,9*g,4*g,G,-25),bud=E(50,top,4,6,G),z=.2+.8*g;
const flower=s=>stem+(k?s:bud);let s='';
if(S===0)s=flower(ring(5,50,top,11*k,10*k,13*k,c)+E(50,top,9*k,9*k,'#5b1a4d')+E(50,top,3*k,3*k,'#e9a11c'));
if(S===1)s=flower(ring(14,50,top,13*k,3*k,9*k,c)+E(50,top,9*k,9*k,'#6b3f1d'));
if(S===2||S=='bells'){s=stem+bud;for(let j=0;j<Math.round(g*8);j++)s+=S===2?E(j%2?57:43,74-j*6,6,4.5,c,j%2?-35:35):E(j%2?59:53,32+j*5,3.5,6,c,-20)}
if(S===3)s=E(50,80,14+22*g,5,G)+(k?ring(9,50,66,11*k,5*k,14*k,c)+E(50,66,6*k,6*k,'#f2c230'):E(50,73,5,8,c));
if(S===4){const r=9+17*g;s=E(50,84-r,r,r,G);for(let x=-2;x<3;x++)s+=L(`M${50+x*r/2.5} ${90-2*r}v${2*r-12}`,'#d9e8b0',1);if(k)s+=ring(8,50,86-2*r,6*k,2.5*k,6*k,c)}
if(S===5)s=flower(ring(3,50,top,13*k,6*k,13*k,c)+E(50,top+9*k,8*k,11*k,p[0][0]=='B'?'#6a3320':c)+E(50,top+7*k,5*k,3*k,'#e8c13c'));
if(S===6)for(const[x,y,a]of[[30,58,-35],[70,55,35],[50,36,0]]){const Y=84-(84-y)*g;s+=L(`M50 84L${x} ${Y}`,G)+E(x-6*z,Y,6*z,11*z,G,a-25)+E(x+6*z,Y,6*z,11*z,G,a+25)+E(x,Y,4*z,8*z,c,a)}
if(S===7)s=F(`M47 ${74-64*g}Q50 ${66-64*g} 53 ${74-64*g}L57 78H43Z`,'#e3c24f')+F(`M50 84Q22 82 ${42-30*k} ${62-18*k}q10 8 16 0t14 3 14 0 14-3Q78 82 50 84Z`,c);
if(S=='daisy')s=flower(ring(p[0][0]=='E'?9:18,50,top,11*k,2.8*k,10*k,c)+E(50,top,6*k,6*k,'#e8c032'));
if(S=='cup')s=flower(F(`M${50-15*k} ${top-18*k}l${7*k} ${7*k} ${8*k} ${-10*k} ${8*k} ${10*k} ${7*k} ${-7*k}q${3*k} ${30*k} ${-15*k} ${30*k}t${-15*k} ${-30*k}`,c));
if(S=='open')s=flower(ring(5,50,top,9*k,10*k,10*k,c)+E(50,top,4.5*k,4.5*k,'#2d2440'));
if(S=='spike')for(const x of[-16,0,16]){const h=30+40*g-Math.abs(x)/2;s+=L(`M50 84Q50 60 ${50+x} ${84-h}`,G);for(let j=0;j<k*7;j++)s+=E(50+x+(j%2?2:-2),84-h+j*4,3.2,3,c)}
if(S=='head')s=flower(ring(13,50,top,12*k,4*k,11*k,c)+ring(7,50,top,5*k,4*k,6*k,'#f7d9df'));
if(S=='dew')for(let j=0;j<7;j++){const a=(j-3)*.45,x=50+34*z*Math.sin(a),y=82-36*z*Math.cos(a);s+=L(`M50 84L${x} ${y}`,G)+E(x,y,5*z,5*z,c)+ring(8,x,y,8*z,1.3,1.3,'#f4a0ae')}
if(S=='pitcher')for(const[x,h]of[[34,.7],[62,1]]){const y=84-55*h*z;s+=F(`M${x-4} 84L${x-9*z} ${y}h${18*z}L${x+4} 84Z`,c)+E(x,y,9*z,3*z,'#3a1520')+E(x+5*z,y-9*z,9*z,5*z,c,30)}
if(S=='saguaro'){const y=80-62*g;s=L(`M50 82V${y}`,G,13)+L(`M50 62H33V${62-22*g}M50 54H67V${54-24*g}`,G,8);if(k)s+=ring(6,50,y-5,5*k,2*k,4*k,c)}
if(S=='stones')s=E(39,75,13*z,11*z,'#a89880')+E(61,75,13*z,11*z,'#9c8a72')+(k?ring(16,50,62,10*k,1.6*k,10*k,c):'');
if(S=='rosette'){for(const a of[-75,-50,-25,0,25,50,75])s+=`<g transform="rotate(${a} 50 82)">${F(`M44 82L50 ${82-50*z}L56 82Z`,c)}</g>`}
if(S=='pads'){s=E(50,70,13*z,16*z,G)+E(36,52,10*z,13*z,G,-25)+E(64,50,10*z,13*z,G,25);if(k)s+=E(34,38,5*k,6*k,c)+E(67,36,5*k,6*k,c)+E(50,52,4*k,5*k,c)}
if(S=='strap'){s=L(`M50 76Q${30-10*g} 50 ${16-6*g} 84M50 76Q${70+10*g} 50 ${84+6*g} 84`,'#7d8f55',10*z);for(const x of[42,50,58])s+=L(`M50 78L${x} ${78-20*k}`,'#8a6a40',2)+E(x,78-22*k,3*k,6*k,c)}
if(S=='raff')s=ring(5,50,62,19*z,15*z,18*z,c)+E(50,62,14*z,11*z,'#5a1a14')+ring(6,50,62,6*z,2,2,'#e8b090')+ring(10,50,62,27*z,1.8,1.8,'#f4d8c0');
if(S=='tree'){const y=80-45*z;s=F(`M38 84Q46 65 44 ${y}H56Q54 65 62 84Z`,'#9a7a62')+L(`M47 ${y}L26 ${y-14*g}M50 ${y}V${y-20*g}M53 ${y}L74 ${y-14*g}`,'#9a7a62',4);if(k)for(const[x,d]of[[26,14],[50,20],[74,14]])s+=E(x,y-d*g,11*k,6*k,G)+E(x,y-d*g+7,4*k,5*k,c)}
if(S=='bird')s=flower(F(`M42 ${top}L${50+32*k} ${top+4}L50 ${top+8}Z`,'#5d7a58')+[-35,-10,18].map(a=>E(52+a/4*k,top-10*k,3.5*k,15*k,c,a)).join('')+E(62,top-6*k,3*k,13*k,'#2f4fc0',55));
if(rare&&g>.5)s+='<g fill="#f0b400" font-size="11"><text x="14" y="26">✦</text><text x="78" y="20">✦</text><text x="80" y="60">✦</text></g>';
return `<svg viewBox="0 0 100 110" role="img" aria-label="${rare?'Rare ':''}${p[0]}">${s}<path d="M30 84h40l-6 24H36Z" fill="${pot}"/></svg>`}
