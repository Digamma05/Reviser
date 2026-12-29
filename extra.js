const DEFAULT=MODS,SETS=[0,8,20,40,70];
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const cur=()=>S.blocks.find(b=>b.id==S.block);
const inBlock=id=>S.garden.filter(f=>f.b==id);
const ctx=document.createElement('canvas').getContext('2d'),land=new Path2D(LAND);
// Gives a plant a fixed spot on land inside its native range
function place(f){const boxes=P[f.p][6];let x,y;for(let n=0;n<60;n++){const[s,N,w,e]=boxes[Math.floor(Math.random()*boxes.length)];x=180+w+Math.random()*(e-w);y=90-s-Math.random()*(N-s);if(ctx.isPointInPath(land,x,y))break}f.x=x;f.y=y;return f}
// Random species from the unlocked sets, with undiscovered ones four times as likely
function pick(){const found=new Set(S.garden.map(f=>f.p)),pool=[];P.forEach((p,i)=>{if(hours()>=p[1])for(let n=found.has(i)?1:4;n--;)pool.push(i)});return pool[Math.floor(Math.random()*pool.length)]}
function migrate(){if(!S.blocks){try{const raw=localStorage.getItem(KEY);if(raw)localStorage.setItem(KEY+'-before-map',raw)}catch(e){}
 S.blocks=[{id:1,name:'Semester 1 exams',head:S.head||0,mins:S.mins||0,mods:DEFAULT}];S.block=1}
 for(const f of S.garden){f.b||=1;if(f.x==null)place(f)}useBlock()}
function useBlock(){MODS=cur().mods;const sel=$('topic');sel.textContent='';$('bt').textContent='';
 for(const s of[sel,$('bt')])for(const[m,l]of Object.entries(MODS)){const g=document.createElement('optgroup');g.label=m;l.forEach(t=>g.append(new Option(t)));s.append(g)}
 if(!Object.values(MODS).flat().includes(S.topic))S.topic=Object.values(MODS)[0][0]}
const text=m=>Object.entries(m).map(([k,v])=>k+': '+v.join('; ')).join('\n');
const parse=t=>Object.fromEntries(t.split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i).trim(),l.slice(i+1).split(';').map(x=>x.trim()).filter(Boolean)]}).filter(([k,v])=>k&&v.length));

let view={x:0,y:0,w:360};
function zoom(f,cx=view.x+view.w/2,cy=view.y+view.w/4){const w=Math.min(360,Math.max(12,view.w*f)),k=w/view.w;view={w,x:cx-(cx-view.x)*k,y:cy-(cy-view.y)*k};drawMap()}
function drawMap(){const b=$('mb').value,list=b=='all'?S.garden:inBlock(+b);view.x=Math.max(0,Math.min(360-view.w,view.x));view.y=Math.max(0,Math.min(180-view.w/2,view.y));
 $('map').setAttribute('viewBox',`${view.x} ${view.y} ${view.w} ${view.w/2}`);
 // Plants keep a steady on-screen size; southern ones are drawn last so they sit in front
 // About 60px on a large screen, so a bigger map gives the plants more room
 const w=view.w*Math.max(1/24,Math.min(1/13,60/($('map').clientWidth||400))),ht=w*1.1;
 $('dots').innerHTML=[...list].sort((a,b)=>a.y-b.y).map(f=>`<g data-i="${S.garden.indexOf(f)}">`+art(f.p,f.g,pot(f.t,S.blocks.find(x=>x.id==f.b).mods),f.r).replace('<svg ',`<svg x="${f.x-w/2}" y="${f.y-ht}" width="${w}" height="${ht}" `)+'</g>').join('');
 const found=[...new Set(list.map(f=>f.p))];$('found').textContent=found.length+' of '+P.length+' species found'+(found.length?': '+found.map(i=>P[i][0]).join(', '):'')}
function summary(id){const b=S.blocks.find(x=>x.id==id),l=inBlock(id);return `<h2>${esc(b.name)}</h2><p>${dur(Math.round(b.head*60+b.mins))} studied<br>${l.length} plants, ${new Set(l.map(f=>f.p)).size} species, ${l.filter(f=>f.r).length} rare</p><div class="plot">${l.map(f=>art(f.p,f.g,pot(f.t,b.mods),f.r)).join('')}</div>`}
function compare(){$('cmp').innerHTML=[$('ca').value,$('cb').value].map(v=>'<div>'+summary(+v)+'</div>').join('')}
function show(t){for(const s of document.querySelectorAll('main'))s.hidden=s.id!='t-'+t;for(const b of $('nav').children)b.setAttribute('aria-pressed',b.dataset.t==t);
 const opts=S.blocks.map(b=>`<option value="${b.id}">${esc(b.name)}</option>`).join('');
 if(t=='map'){$('mb').innerHTML='<option value="all">All blocks</option>'+opts;drawMap()}
 if(t=='gardens'){$('ca').innerHTML=$('cb').innerHTML=opts;$('ca').value=S.blocks[0].id;$('cb').value=S.block;compare()}
 if(t=='settings'){$('cur').innerHTML=opts;$('cur').value=S.block;$('mods').value=text(cur().mods);$('head').value=cur().head;$('bd').value=day()}}
$('nav').onclick=e=>e.target.dataset.t&&show(e.target.dataset.t);
$('land').setAttribute('d',LAND);$('mb').onchange=drawMap;$('ca').onchange=$('cb').onchange=compare;
$('map').addEventListener('wheel',e=>{e.preventDefault();const[x,y]=at(e);zoom(e.deltaY<0?.8:1.25,view.x+x,view.y+y)},{passive:false});window.addEventListener('resize',()=>{if(!$('t-map').hidden)drawMap()});
$('zin').onclick=()=>zoom(.6);$('zout').onclick=()=>zoom(1/.6);
let from;const at=e=>{const r=$('map').getBoundingClientRect();return[(e.clientX-r.left)/r.width*view.w,(e.clientY-r.top)/r.width*view.w]};
$('map').onpointerdown=e=>from=at(e);window.addEventListener('pointerup',()=>from=null);
$('map').onpointermove=e=>{if(!from)return;const p=at(e),dx=p[0]-from[0],dy=p[1]-from[1];if(Math.hypot(dx,dy)<view.w/150)return;view.x-=dx;view.y-=dy;from=p;drawMap()};
$('map').onclick=e=>{const f=S.garden[e.target.closest('[data-i]')?.dataset.i];if(!f)return;const p=P[f.p];$('info').innerHTML=art(f.p,f.g,pot(f.t),f.r)+`<p><b>${f.r?'Rare ':''}${p[0]}</b><br>Native to ${p[5]}<br>${f.d.split('-').reverse().join('/')}, ${esc(f.t)}</p>`};
const busy=()=>Object.keys(S.sess).length&&(alert('End your running or held sessions first.'),true);
$('cur').onchange=e=>{if(busy())return show('settings');S.block=+e.target.value;useBlock();save();render();show('settings')};
$('smods').onclick=()=>{const m=parse($('mods').value);if(!Object.keys(m).length)return alert('Use one line per module: Module: topic; topic');if(busy())return;cur().mods=m;useBlock();save();render();alert('Topics saved.')};
$('newb').onclick=()=>{if(busy())return;const name=prompt('Name of the new block');if(!name)return;const id=Math.max(...S.blocks.map(b=>b.id))+1;S.blocks.push({id,name,head:0,mins:0,mods:cur().mods});S.block=id;useBlock();save();render();show('settings')};
$('ren').onclick=()=>{const n=prompt('New name',cur().name);if(n){cur().name=n;save();show('settings')}};
$('head').onchange=e=>{cur().head=Math.max(0,+e.target.value||0);save();render()};
$('badd').onclick=()=>{const d=$('bd').value,m=floor5(+$('bm').value);if(!d||m<5)return alert('Enter a date and at least 5 minutes.');
 const r=m>=90&&Math.random()<Math.min(.1,.03+(m-90)*.0005),f=place({d,p:pick(),g:Math.min(1,m/50),r,t:$('bt').value,b:S.block});S.garden.push(f);cur().mins+=m;
 if($('counted').checked)cur().head=Math.max(0,cur().head-m/60);$('bm').value='';save();render();show('settings');$('bmsg').textContent='Grew '+(r?'a rare ':'')+P[f.p][0]+'. Find it on the map.'};
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)]));a.download='garden-backup-'+day()+'.json';a.click()};
$('imp').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d.garden))throw 0;if(confirm('Replace everything here with this backup?')){S=d;ok=true;migrate();save();render();show('settings')}}catch(x){alert('That is not a garden backup.')}e.target.value=''};
migrate();save();setInterval(tick,500);render();show('grow');
