/* Stal de Hooiberg — wandel in 3D over je erf en door de stal */

function openWalk(start){
 const {cv,R,hud}=shell3D('Wandelen over de hoeve','<button class="btn2" id="wStal">Naar de stal</button><button class="btn2" id="wWei">Naar de wei</button><button class="btn2" id="wErf">Over het erf</button>','Loop met de joystick links onderin (of WASD of de pijltjestoetsen). Sleep over het beeld om rond te kijken. Tik op een paard om het te aaien of een wortel te geven.',true);
 if(!R)return;
 const g={run:true,off:[],done:()=>{$('ov').classList.remove('on');render()},R};GM=g;$('gQuit').textContent='Terug';$('gQuit').onclick=()=>end3(g,{});
 const L=S.b,night=S.hour>=19,wx=S.wx||'zon';
 const n=BOXES[L.stal],per=Math.ceil(n/2),SL=per*3.2+2,sz=-8,e=new Geo(),walls=[];
 const wall=(x0,z0,x1,z1)=>walls.push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]);
 // grond en paden
 e.add(gPlane(220,220,44,44,(x,z)=>{const r=Math.hypot(x,z);return r>95?(r-95)*.15:0},(x,y,z)=>{const path=(Math.abs(x)<2.2&&z>-8&&z<40)||(Math.abs(z-14)<2&&x>-40&&x<40);if(path)return mixc([.8,.7,.52],[.86,.77,.6],noise3(x,0,z));const w=wx==='sneeuw'?[.92,.94,.97]:null;if(w)return mixc(w,[.85,.88,.92],noise3(x*.2,0,z*.2));return mixc(season&&season()==='herfst'?[.5,.55,.25]:[.34,.58,.23],[.5,.7,.3],noise3(x*.08,0,z*.08))}));
 SNOWY=wx==='sneeuw';
 // de stal
 const rider=own().find(h=>canRide(h)&&h.energy>=40&&!isPet(h)),inBox=boxUsers().slice(0,n).filter(h=>h!==rider&&h.out!==S.day),animals=[];
 stable3(e,wall,L.stal,sz,SL,per,inBox);
 // andere gebouwen
 const B=[['gast',-22,-6,9,8,3.3,'#e9dcc2','steen'],['hal',24,-10,16,26,5.2,L.hal>=3?'#5d6f5e':'#8a6a48','hal'],['kantine',22,14,10,7,3.2,'#f0e0b0','stucco'],['schuur',-18,10,7,9,3.6,'#7a4a2c','barn'],['koets',-18,22,8,6,3.3,'#6b4a33','barn'],['kliniek',-6,24,7,6,3.1,'#dfe8ea','wit']];
 const DOOR={gast:'e',hal:'w',kantine:'w',schuur:'e',koets:'e',kliniek:'n'},props=[],plank=Mt(8,[.56,.38,.23]),XB={gast:{house:1,floor:plank},kantine:{house:1,ww:1.5,wy:[.9,2.2],floor:plank},kliniek:{house:1,floor:Mt(9,(x,y,z)=>(Math.floor(x/.5)+Math.floor(z/.5))%2?[.70,.73,.74]:[.58,.62,.64]),inn:[.78,.82,.83]},hal:{dw:3,dh:3,ww:2.4,wy:[3.3,4.4],nx:4,ny:2},schuur:{nw:{n:1,s:1,w:2,e:1}},koets:{dw:2.8,nw:{n:1,s:1,w:1,e:1}}};
 B.forEach(([k,x,z,w,d,h,col,kind])=>{bldg3(e,wall,{x,z,w,d,h,L:S.b[k],col,door:DOOR[k],kind,...XB[k]});interior3(e,props,R,k,x,z,w,d,h,S.b[k])});
 yard3(e,L,sz,SL,wall,night);
 // rijbak
 e.add(gBox(18,.06,14,Mt(13,L.hal===0?[.46,.38,.27]:[.84,.72,.51])),M4.T(10,.02,32));
 if(L.hal>0){e.add(gFenceLine([1,0,25],[8.5,0,25],1,WHITE,2,3));e.add(gFenceLine([11.5,0,25],[19,0,25],1,WHITE,2,3));e.add(gFenceLine([1,0,39],[19,0,39],1,WHITE,2,3));e.add(gFenceLine([1,0,25],[1,0,39],1,WHITE,2,3));e.add(gFenceLine([19,0,25],[19,0,39],1,WHITE,2,3));
  [-1,1].forEach(s=>{e.add(gBox(.10,1.5,.10,Mt(12,WHITE)),M4.T(10+s*1.9,.75,31.6));e.add(gBox(.10,.10,.6,Mt(12,WHITE)),M4.T(10+s*1.9,.10,31.6))});[.5,.9].forEach(y=>e.add(gRod([8.15,y,31.6],[11.85,y,31.6],.05,.05,Mt(12,(X,Y)=>stripes(Y,RED,WHITE,.46)),10)))}
 // wei
 const wq=L.wei,wf=wq===0?[.55,.52,.48]:wq===1?[.8,.8,.8]:wq===2?[.5,.33,.18]:WHITE;
 if(wq>0)[[-48,28,-26,28],[-48,52,-26,52],[-48,28,-48,52],[-26,28,-26,52]].forEach(([a,b,c,d])=>e.add(gFenceLine([a,0,b],[c,0,d],1.1,wf,wq===1?1:2,3)));
 else for(let i=0;i<6;i++)e.add(gBox(.15,1,.15,wf),M4.ch(M4.T(-48+i*4,0.4,28),M4.RZ((i%2?.3:-.3))));
 if(wq>=3){shelter3(e,wall,-31,49.6,wq);e.add(gTree(-44,47,1.1,0));e.add(gTree(-40,31,1,0))}
 if(wq===4){e.add(gCyl(3.4,3.4,0,.02,Mt(11,[.20,.38,.46]),36),M4.ch(M4.T(-37,.01,45),M4.S(1,1,.62)));for(let i=0;i<34;i++){const a=i/34*6.283;e.add(gEll(.22+.12*hash3(i,1,1),.12,.2,Mt(9,[.55,.54,.50]),8),M4.T(-37+Math.cos(a)*3.45,.03,45+Math.sin(a)*2.15))}};
 // cross en drafbaan
 if(L.cross>0)for(let i=0;i<4;i++)e.add(gRod([-70+i*6,.35,-10-i*8],[-67+i*6,.35,-10-i*8],.35,.35,Mt(8,[.42,.27,.15]),14));
 const ring=(cx,cz,rx,rz,c,h)=>{for(let i=0;i<40;i++){const a=i/40*Math.PI*2,b=(i+1)/40*Math.PI*2;e.add(gRod([cx+Math.cos(a)*rx,h,cz+Math.sin(a)*rz],[cx+Math.cos(b)*rx,h,cz+Math.sin(b)*rz],.05,.05,c,5))}};
 if(L.draf>0){ring(55,40,22,14,WHITE,.9);ring(55,40,14,7,WHITE,.9);for(let i=0;i<60;i++){const a=i/60*Math.PI*2;e.add(gBox(2.5,.04,2.5,[.75,.56,.38]),M4.ch(M4.T(55+Math.cos(a)*18,.02,40+Math.sin(a)*10.5),M4.RY(-a)))}}
 // bomen, auto's, hooibalen
 for(let i=0;i<40;i++){const a=i/40*Math.PI*2,r=70+hash3(i,2,3)*18;e.add(gTree(Math.cos(a)*r,Math.sin(a)*r,1+hash3(i,4,4)*.6,i%3?0:1))}
 if(wx!=='sneeuw')for(let i=0;i<4;i++)e.add(gCloud(-60+i*40,48,-90,8));
 if(GFX!=='laag'&&wx!=='sneeuw')e.add(gGrass(9000,(u,v)=>{const x=-80+u*160,z=-60+v*140,r=Math.hypot(x,z);if(r>88)return null;if((Math.abs(x)<3&&z>-10&&z<42)||(Math.abs(z-14)<3&&x>-42&&x<42))return null;if((x>.6&&x<19.4&&z>24.6&&z<39.4)||(Math.abs(x)<5.2&&Math.abs(z-sz)<SL/2+.3)||B.some(b=>Math.abs(x-b[1])<b[3]/2+.2&&Math.abs(z-b[2])<b[4]/2+.2)||(L.stal>=2&&((Math.abs(x)<5&&z>sz&&z<sz+SL/2+4.4)||(z>11.9&&z<16.1&&x>-14&&x<15.4)))||(S.rep>=14&&x>6.4&&x<24&&z>3.8&&z<9.4)||(wq===4&&Math.hypot((x+37)/3.5,(z-45)/2.2)<1.05))return null;if(walls.some(w=>x>w[0]-.3&&x<w[2]+.3&&z>w[1]-.3&&z<w[3]+.3))return null;return [x,z,r>95?(r-95)*.15:0]}));
 const KUS=[1.35,sz+SL/2+1.7];if(typeof gCushion!=='undefined')e.add(gCushion(),M4.ch(M4.T(KUS[0],.03,KUS[1]),M4.S(.86,.86,.86)));
 const scene=R.mesh(e);
 const top=night?[.06,.09,.22]:wx==='regen'||wx==='storm'?[.42,.47,.55]:wx==='sneeuw'?[.7,.74,.8]:[.3,.52,.88],hor=night?[.9,.55,.4]:wx==='mist'?[.82,.84,.85]:[.82,.9,.97];
 const sky=R.mesh(skyDome(top,hor));
 const env={...ENV.day,fog:wx==='mist'?[.82,.84,.85]:hor,fogN:wx==='mist'?6:wx==='regen'||wx==='sneeuw'?20:40,fogF:wx==='mist'?45:wx==='regen'||wx==='sneeuw'?120:220,L:night?[.2,.5,.3]:[.45,.85,.35],sky:night?[.25,.3,.5]:ENV.day.sky};
 // neerslag
 let prec=null;if(['regen','storm','sneeuw'].includes(wx)){const p=new Geo(),sn=wx==='sneeuw';for(let i=0;i<500;i++)p.add(sn?gBox(.06,.06,.06,[1,1,1]):gBox(.02,.45,.02,[.75,.82,.95]),M4.T(rnd(-15,15),rnd(0,12),rnd(-15,15)));prec=R.mesh(p)}
 // paarden
 if(rider)animals.push({h:rider,x:10,z:32,yaw:0,mod:buildHorse(R,rider),ph:0,ridden:true,rid:buildRider(R,'#7b3fb3','#7b3fb3')});
 inBox.forEach((h,i)=>{const s=i%2?1:-1,j=Math.floor(i/2),x=s*3.3,z=sz-SL/2+2.6+j*3.2;animals.push({h,x,z,yaw:s*Math.PI/2,mod:buildHorse(R,h),ph:Math.random(),box:true,hx:x,hz:z})});
 S.horses.filter(h=>h.age<1&&!isPet(h)).forEach(f=>{const m=animals.find(a=>a.h.id===f.mother);if(m)animals.push({h:f,x:m.x+(m.x>0?.9:-.9),z:m.z+.9,yaw:m.yaw,mod:buildHorse(R,f),ph:Math.random(),...(m.box?{mare:m,hx:m.x+(m.x>0?.9:-.9),hz:m.z+.9}:{})})});
 const outside=[...S.horses.filter(isPet),...boxUsers().filter(h=>h.out===S.day&&h!==rider),...boxUsers().slice(n).filter(h=>h.out!==S.day)];
 outside.forEach((h,i)=>animals.push({h,x:-40+(i%4)*4,z:34+Math.floor(i/4)*5,yaw:i,mod:kind(h)==='alpaca'?buildAlpaca(R,h):buildHorse(R,h),ph:Math.random(),wander:true}));
 const dog=S.pets&&S.pets.hond?buildPet(R,'dog'):null;
 // katten: Plato woont altijd op de hoeve
 const F0=sz+SL/2,cats=[{n:'Plato',m:buildPet(R,'cat',true),x:1.35,z:F0+1.7,a:Math.PI,W:[[1.35,F0+1.7],[-.6,F0+4.2],[3.4,F0+4.4],[.5,F0-3]]}];
 if(S.pets&&S.pets.kat)cats.push({n:S.pets.kat,m:buildPet(R,'cat'),x:-1.4,z:F0+1.2,a:0,W:[[-1.4,F0+1.2],[3.6,F0+2.6],[-2.6,F0+3.6],[1.2,F0-2.5]]});let cp=null;
 // labels
 B.forEach(([k,x,z,w,d,h])=>hudLabel(hud,'B'+k,`${BUILD[k].n} ${STARS(S.b[k])}`,'blabel'));
 hudLabel(hud,'Bstal',`Paardenstal ${STARS(L.stal)}`,'blabel');hudLabel(hud,'Bwei',`Weide ${STARS(L.wei)}`,'blabel');
 animals.forEach((a,i)=>hudLabel(hud,'A'+i,esc(a.h.name),'letter'));
 cats.forEach((c,i)=>hudLabel(hud,'C'+i,esc(c.n),'letter'));
 if(dog)hudLabel(hud,'D0',esc(S.pets.hond),'letter');
 const card=hudLabel(hud,'acard','','acard');card.style.display='none';
 // speler en besturing
 let px=0,pz=24,yaw=0,pitch=-.05,mv=[0,0],keys={},look=null,joy=null,moved=0,ph=0;
 const tp=(x,z,y)=>{px=x;pz=z;yaw=y};
 g.tp=tp;g.an=()=>animals.map(a=>[a.h.name,!!a.wander,+a.x.toFixed(1),+a.z.toFixed(1),+a.yaw.toFixed(2),!!a.graze]);g.sc=i=>showCard(animals.filter(a=>a.box)[i]);g.pp=()=>animals.filter(a=>a.box).map(a=>{const q=R.project([a.x,1.3,a.z]);return [a.h.name,q[0],q[1],q[2],a.x,a.z]});
 $('wStal').onclick=()=>tp(0,sz+SL/2+2,0);$('wWei').onclick=()=>tp(-37,24,Math.PI);$('wErf').onclick=()=>tp(0,24,0);
 const jb=document.createElement('div');jb.className='joy';jb.innerHTML='<i></i>';hud.appendChild(jb);jb.style.pointerEvents='auto';
 const knob=jb.firstChild,jr=()=>jb.getBoundingClientRect();
 jb.addEventListener('pointerdown',e=>{e.preventDefault();joy=e.pointerId;jb.setPointerCapture(e.pointerId)});
 jb.addEventListener('pointermove',e=>{if(joy!==e.pointerId)return;const r=jr(),dx=(e.clientX-r.left-r.width/2)/(r.width/2),dy=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.min(1,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);mv=[Math.cos(a)*l,Math.sin(a)*l];knob.style.transform=`translate(${mv[0]*30}px,${mv[1]*30}px)`});
 const jend=()=>{joy=null;mv=[0,0];knob.style.transform=''};jb.addEventListener('pointerup',jend);jb.addEventListener('pointercancel',jend);
 cv.addEventListener('pointerdown',e=>{look={x:e.clientX,y:e.clientY};moved=0});
 cv.addEventListener('pointermove',e=>{if(!look)return;const dx=e.clientX-look.x,dy=e.clientY-look.y;moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.006;pitch=Math.max(-.7,Math.min(.5,pitch-dy*.004));look={x:e.clientX,y:e.clientY}});
 cv.addEventListener('pointerup',e=>{const was=look;look=null;if(!was||moved>8)return;const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let best=null,bd=70;
  animals.forEach((a,i)=>{const d=Math.hypot(a.x-px,a.z-pz);if(d>9)return;const s=R.project([a.x,1.3,a.z]);if(!s[2])return;const dd=Math.hypot(s[0]-mx,s[1]-my);if(dd<bd){bd=dd;best=a}});
  let bc=null;cats.forEach(c=>{const d=Math.hypot(c.x-px,c.z-pz);if(d>9)return;for(const y of [.2,.72]){const s=R.project([c.x,y,c.z]),dd=Math.hypot(s[0]-mx,s[1]-my);if(s[2]&&dd<bd){bd=dd;bc=c}}});
  let hd=0;if(dog&&Math.hypot(dogP.x-px,dogP.z-pz)<14)for(const y of [.2,.5,.8]){const s=R.project([dogP.x,y,dogP.z]),dd=Math.hypot(s[0]-mx,s[1]-my);if(s[2]&&dd<bd){bd=dd;hd=1}}
  if(hd)showDog();else if(bc)showCat(bc);else if(best)showCard(best);else card.style.display='none'});
 const kd=e=>{const k=e.code;if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){keys[k]=e.type==='keydown';e.preventDefault()}};addEventListener('keydown',kd);addEventListener('keyup',kd);g.off.push(()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd)});
 g.cat=i=>showCat(cats[i]);g.all=()=>animals;g.show=i=>showCard(animals[i]);g.st=()=>go?1:pet||cp?2:0;g.nap=()=>{cp=null;const c=cats[0];c.lie=1;c.t=3000;c.ld=1;px=c.x-.9;pz=c.z+1.1;yaw=Math.atan2(px-c.x,pz-c.z);pitch=-.75;g.low=.6};g.free=()=>{if(held)held.hold=0;held=null};
 function showDog(){const c=dogP,n=S.pets.hond;SND.play('bark',{x:c.x,z:c.z,ref:5,v:.8,gap:1.5});card.style.display='';card.style.pointerEvents='auto';card.innerHTML=`<b>${esc(n)}</b><span>De waakhond van de hoeve. Dol op aaien en apporteren.</span><div class="row"><button class="btn" id="wPet">Aaien</button><button class="btn" id="wBal">Bal gooien</button><button class="btn" id="wStok">Stok gooien</button><button class="btn2" id="wX">Sluiten</button></div><span id="wMsg"></span>`;
  $('wPet').onclick=()=>{if(cp||pet||go)return;if(F&&F.s!=='klaar'){say(`${n} is nog aan het apporteren.`);return}walkTo({c,start:()=>{cp={c,t:0};SND.play('whine');say(pick([`${n} kwispelt met de hele kont mee.`,`${n} duwt de kop onder je hand.`,`${n} vindt dit heerlijk.`]))}})};
  const gooi=k=>()=>{if(cp||pet||go)return;if(F&&F.s!=='klaar'){say(`${n} heeft ${F.k==='bal'?'de bal':'de stok'} nog.`);return}throwIt(k)};$('wBal').onclick=gooi('bal');$('wStok').onclick=gooi('stok');
  $('wX').onclick=()=>card.style.display='none'}
 g.dog=()=>showDog();g.fetch=()=>F&&{s:F.s,p:F.p,d:[dogP.x,dogP.z],me:[px,pz]};
 function showCat(c){SND.play('meow',{v:.8,gap:1});card.style.display='';card.style.pointerEvents='auto';card.innerHTML=`<b>${esc(c.n)}</b><span>${c.n==='Plato'?'Het prinsesje van de hoeve. Kan uren kroelen.':'Stalkat, vangt de ratten in de voerkist.'}</span><div class="row"><button class="btn" id="wPet">Aaien</button><button class="btn2" id="wX">Sluiten</button></div><span id="wMsg"></span>`;
  $('wPet').onclick=()=>{if(cp||pet||go)return;walkTo({c,start:()=>{cp={c,t:c.kt>0?4.2:0,f:c.kt>0?1:0};if(c.kt>0)c.kt=260;say(pick([`${c.n} begint te spinnen.`,`${c.n} geeft je een kopje.`,`${c.n} knijpt tevreden met de ogen.`,`${c.n} duwt haar kop tegen je hand.`]))}})};
  $('wX').onclick=()=>card.style.display='none'}
 function showCard(a){const h=a.h;voice(a,.8);card.style.display='';card.style.pointerEvents='auto';
  card.innerHTML=`<b>${esc(h.name)}</b><span>${BREEDS[h.b].n}, ${COATS[h.coat][0]}, ${h.age<1?'veulen':h.age+' jaar'}${h.pers?' · '+h.pers:''}</span><span>${happy(h)}% blij · gezondheid ${h.health}${h.sick?' · ziek':''}${h.lame?' · kreupel':''}</span><div class="row"><button class="btn" id="wPet">Aaien</button><button class="btn" id="wCar" ${S.stock.carrots<1?'disabled':''}>Wortel (${S.stock.carrots})</button><button class="btn2" id="wX">Sluiten</button></div><span id="wMsg"></span>`;
  $('wPet').onclick=()=>{if(pet||cp||go)return;walkTo({a,start:()=>{pet={a,t:0,kind:'pet'};voice(a,1,1);h.bond=cl(h.bond+2);a.nuzzle=130;say(pick([`${h.name} snuffelt aan je hand.`,`${h.name} brient tevreden.`,`${h.name} legt zijn hoofd tegen je schouder.`,`${h.name} spitst de oren.`]))}})};
  $('wCar').onclick=()=>{if(S.stock.carrots<1||pet||cp||go)return;walkTo({a,start:()=>{if(S.stock.carrots<1)return;pet={a,t:0,kind:'car'};SND.play('crunch',{d:1.1});S.stock.carrots--;h.bond=cl(h.bond+8);a.nuzzle=130;say(`${h.name} knabbelt de wortel op. Krak!`);const b=$('wCar');if(b){b.textContent=`Wortel (${S.stock.carrots})`;if(S.stock.carrots<1)b.disabled=true}}})};
  $('wX').onclick=()=>card.style.display='none'}
 const blocked=(x,z)=>walls.some(w=>x>w[0]-.3&&x<w[2]+.3&&z>w[1]-.3&&z<w[3]+.3)||Math.hypot(x,z)>90;
 // zelf naar het dier toe lopen, om de stal en het paard heen
 let go=null,held=null;const say=t=>{const m=$('wMsg');if(m)m.textContent=t},wrap=r=>((r+Math.PI*9)%(Math.PI*2))-Math.PI,E0=sz-SL/2-1.3,E1=sz+SL/2+1.3,inA=(x,z)=>Math.abs(x)<1.5&&z>E0&&z<E1;
 const nose=a=>a.mod.rig?-a.mod.hd(a.mod.alpaca?.20:.52,0)[2]*(a.mod.sc||1):1.4,headY=a=>a.mod.hd(.15,0)[1]*(a.mod.sc||1)-.08;
 const spot=o=>{if(o.c){const c=o.c;if(!o.d){const dx=px-c.x,dz=pz-c.z,l=Math.hypot(dx,dz)||1;o.d=[dx/l,dz/l]}for(let i=0;i<8;i++){const k=i/8*6.283*(i%2?1:-1),x=o.d[0]*Math.cos(k)-o.d[1]*Math.sin(k),z=o.d[0]*Math.sin(k)+o.d[1]*Math.cos(k);const q=c.r||.56;if(!blocked(c.x+x*q,c.z+z*q))return [c.x+x*q,c.z+z*q]}return [c.x,c.z]}
  const a=o.a,X=a.hx!==undefined?a.tx:a.x,Z=a.hx!==undefined?a.tz:a.z,fx=-Math.sin(a.yaw),fz=-Math.cos(a.yaw),n=nose(a);if(!o.s)o.s=((px-X)*-fz+(pz-Z)*fx)>0?1:-1;const lat=(a.mod.alpaca?.34:.50)*o.s,fw=n+(a.mod.alpaca?.52:.38);return [X+fx*fw-fz*lat,Z+fz*fw+fx*lat]};
 const walkTo=o=>{if(held&&held!==o.a)held.hold=0;if(o.a){const a=held=o.a;a.hold=1;if(a.hx!==undefined){const q=Math.sign(a.hx);a.tx=q*(1.02+nose(a));a.tz=a.mare?a.hz:a.hz+.9}}else o.c.t=Math.max(o.c.t||0,900);
  const [X,Z]=spot(o),W=[],near=pz>sz?E1:E0;if(inA(px,pz)!==inA(X,Z)){const e=inA(px,pz)?(Z>sz?E1:E0):near;if(!inA(px,pz)&&Math.abs(px)>1.5&&pz>E0&&pz<E1)W.push([Math.sign(px)*6.6,e]);W.push([0,e]);if(inA(px,pz)&&Math.abs(X)>1.5&&Z>E0&&Z<E1)W.push([Math.sign(X)*6.6,e])}
  if(o.a&&o.a.hx===undefined){const a=o.a,fx=-Math.sin(a.yaw),fz=-Math.cos(a.yaw),f=(px-a.x)*fx+(pz-a.z)*fz,l=(px-a.x)*-fz+(pz-a.z)*fx;if(f<nose(a)-.3){const P=(f2,l2)=>[a.x+fx*f2-fz*l2,a.z+fz*f2+fx*l2];if(Math.abs(l)<1.1)W.push(P(f,o.s*1.25));W.push(P(nose(a)-.2,o.s*1.15))}}
  o.w=W;o.best=1e9;o.stuck=0;go=o;say('Je loopt ernaartoe...')};
 const alpA=a=>!!a.mod.alpaca;
 let pet=null,spit=null,clock3=0;const isAlp=a=>a.mod.alpaca;
 const spitM=R.mesh((()=>{const c=new Geo();[[0,0,0,.045],[.03,.015,.05,.028],[-.025,-.01,.07,.022],[.01,-.02,-.05,.026],[-.02,.02,-.03,.018]].forEach(([x,y,z,r])=>c.add(gEll(r,r,r*1.5,Mt(12,[.74,.80,.52]),10),M4.T(x,y,z)));return c})()),HAND=buildHand(R),carrotM=R.mesh((()=>{const c=new Geo();c.add(gCyl(.026,.006,0,-.20,(x,y,z)=>mixc([.93,.42,.08],[.80,.32,.05],(Math.sin(y*190)*.5+.5)*.5),12));for(let i=0;i<7;i++){const a=i/7*6.28;gStrand(c,[Math.cos(a)*.008,0,Math.sin(a)*.008],[Math.cos(a)*.35,1,Math.sin(a)*.35],[Math.cos(a),0,Math.sin(a)],.13,.010,[.22,.48,.14],.5)}return c})());
 const heart=sp=>{if(!sp[2])return;const e_=document.createElement('div');e_.className='heart';e_.textContent='♥';e_.style.left=sp[0]+rnd(-20,20)+'px';e_.style.top=sp[1]+'px';hud.appendChild(e_);setTimeout(()=>e_.remove(),1500)};
 const splat=()=>{const o=document.createElement('div');o.className='splat';o.innerHTML='<i></i><i></i><i></i><i></i><i></i><b>Pfffft! De alpaca spuugt je vol in je smoel!</b>';hud.appendChild(o);setTimeout(()=>o.classList.add('fade'),2600);setTimeout(()=>o.remove(),3600);log('Je bent door de alpaca bespuugd.')};
 const dogP={x:2,z:20,a:0,r:.80,rf:0};
 // bal en stok gooien: hond rent erachteraan, pakt hem in de bek en brengt hem terug
 let F=null;const balM=R.mesh((()=>{const c=new Geo();c.add(gEll(.034,.034,.034,Mt(15,(x,y,z)=>{const a=Math.atan2(z,x),q=Math.abs(y/.034-.55*Math.sin(2*a));return q<.10?[.93,.94,.88]:sc3([.78,.88,.16],.9+.2*noise3(x*300,y*300,z*300))}),20));return c})()),stokM=R.mesh((()=>{const c=new Geo(),b=Mt(8,(x,y,z)=>sc3([.40,.27,.16],.75+.5*noise3(x*40,y*160,z*160)));const P=[[-.20,.004,0],[-.09,-.006,.008],[.03,.004,-.006],[.12,.010,.004],[.20,-.002,.010]];for(let i=0;i<4;i++)c.add(gRod(P[i],P[i+1],.0125-.001*i,.0115-.001*i,b,9));for(const q of P)c.add(gEll(.0118,.0118,.0118,b,8),M4.T(...q));c.add(gRod([.05,.006,-.004],[.10,.045,.020],.006,.003,b,6));return c})());
 const throwIt=k=>{const n=S.pets.hond;let best=yaw,bl=0;for(const o of [0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2,3.1]){let l=0;while(l<13&&!blocked(px-Math.sin(yaw+o)*l,pz-Math.cos(yaw+o)*l))l+=.5;if(l>bl+1.5){bl=l;best=yaw+o}if(bl>=12)break}
  F={k,s:'zwaai',t:0,y:best,p:[0,-9,0],v:[0,0,0],r:0,w:0,l:Math.min(1,bl/12)};say(k==='bal'?`${n} houdt de bal scherp in de gaten...`:`${n} staat al te trappelen...`);SND.play('whine',{gap:1})};
 const flyIt=(dt,eye)=>{if(!F)return;const h=dt/60,n=S.pets.hond;F.t+=h;let M=null;
  if(F.s==='zwaai'){yaw+=wrap(F.y-yaw)*Math.min(1,.16*dt);pitch+=(-.04-pitch)*Math.min(1,.1*dt);const fw=[-Math.sin(yaw),0,-Math.cos(yaw)],rt=[Math.cos(yaw),0,-Math.sin(yaw)],up=[0,1,0],mk=(a,b,c)=>V3.a(eye,V3.a(V3.a(V3.k(fw,a),V3.k(rt,b)),V3.k(up,c))),K=[[0,.48,.16,-.42],[.32,.54,.12,-.10],[.55,.54,.12,-.08],[.78,.42,.17,.06],[.94,.64,.09,.07],[1.2,.56,.10,-.42]];let i=0;while(i<4&&F.t>K[i+1][0])i++;const q=Math.min(1,(F.t-K[i][0])/(K[i+1][0]-K[i][0])),e=q*q*(3-2*q),H=mk(...[1,2,3].map(j=>K[i][j]+(K[i+1][j]-K[i][j])*e)),N=V3.n(V3.a(V3.k(fw,F.t>.9?.2:.55),[0,F.t>.9?.9:.5,0]));
   drawHand(R,HAND,H,V3.k(N,-1),V3.n(V3.a(V3.k(up,.8),V3.k(fw,F.t>.9?.9:.25))),F.f?.2:1.3,mk(.05,.40,-.26));
   if(!F.f){F.p=V3.a(H,V3.a(V3.k(N,F.k==='bal'?.045:.030),V3.k(up,F.k==='bal'?.030:.020)));if(F.t>.93){F.f=1;F.p=V3.a(H,V3.k(fw,.06));const sp=(7.6+Math.random()*1.6)*(.45+.55*F.l);F.v=V3.a(V3.k(fw,sp),[0,3.6+Math.random()*.8,0]);F.w=F.k==='bal'?14:11;F.go=1;SND.play('whoosh');SND.play('bark',{x:dogP.x,z:dogP.z,ref:6,d:.15});say(`${n} rent erachteraan!`)}}
   if(F.f&&F.t>1.2){F.s='los';F.t=0}}
  if(F.f&&(F.s==='zwaai'||F.s==='los')&&!F.rust){const r=F.k==='bal'?.056:.042;F.v[1]-=9.81*h;for(const i of [0,2]){const o=F.p[i];F.p[i]+=F.v[i]*h;if(blocked(F.p[0],F.p[2])&&F.p[1]<3){F.p[i]=o;F.v[i]*=-.45;SND.play(F.k==='bal'?'boing':'tik',{x:F.p[0],z:F.p[2],v:.8,gap:.1})}}F.p[1]+=F.v[1]*h;F.r+=F.w*h;
   if(F.p[1]<r&&F.v[1]<0){F.p[1]=r;const b=F.k==='bal'?.56:.24;if(F.v[1]<-.7)SND.play(F.k==='bal'?'boing':'tik',{x:F.p[0],z:F.p[2],ref:5,v:Math.min(1.2,-F.v[1]/4)});F.v[1]=F.v[1]<-.7?-F.v[1]*b:0;const fr=F.k==='bal'?.80:.45;F.v[0]*=fr;F.v[2]*=fr;F.w*=F.k==='bal'?1:.4}
   if(F.p[1]<=r+.002&&F.v[1]===0){const q=Math.exp(-h*(F.k==='bal'?1.1:9));F.v[0]*=q;F.v[2]*=q;F.w=Math.hypot(F.v[0],F.v[2])/r*(F.k==='bal'?1:.2);if(Math.hypot(F.v[0],F.v[2])<.12)F.rust=1}}
  if(F.s==='bek'||F.s==='terug'||F.s==='leg'){const NM=dog.neckM;if(NM){const q=dog.hd(.475,F.k==='bal'?-.088:-.098),c=M4.xp(NM,q),x=V3.n(M4.xd(NM,[1,0,0])),y=V3.n(M4.xd(NM,[0,1,0])),z=V3.x(x,y);F.p=c;M=[x[0],x[1],x[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,c[0],c[1],c[2],1]}}
  // meekijken: eerst met de worp, dan met de hond (zelf rondkijken of lopen gaat voor)
  if(F.f&&!look&&!joy&&!cp&&!go&&F.s!=='zwaai'&&(F.s!=='klaar'||(F.na=(F.na||0)+h)<3.5)){const q=F.s==='los'&&F.t<.7?F.p:[dogP.x,.45,dogP.z],l=Math.hypot(q[0]-px,q[2]-pz),k=Math.min(1,.05*dt);if(l>.4){yaw+=wrap(Math.atan2(-(q[0]-px),-(q[2]-pz))-yaw)*k;pitch+=(Math.max(-.58,Math.min(.15,Math.atan2(q[1]-eye[1],l)+.05))-pitch)*k}}
  if(F.p[1]>-5)R.draw(F.k==='bal'?balM:stokM,M||M4.ch(M4.T(...F.p),M4.RY(F.y+(F.k==='stok'?F.r*(F.rust?1:1):0)),M4.RX(F.k==='bal'?-F.r:F.p[1]>.05?Math.sin(F.r*.7)*.5:0)))};
 // wie maakt welk geluid
 const voice=(a,v=1,soft)=>{const k=kind(a.h),o={x:a.x,z:a.z,v:v*1.2,gap:.8,r:a.h.age<1?1.5:Math.min(1.25,Math.max(.88,1.1/Math.sqrt(a.mod.sc||1)))};SND.play(k==='alpaca'?'hum':k==='ezel'?(soft?'blow':'bray'):soft?pick(['nicker','snort','blow']):pick(['nicker','nicker','snort','whinny']),k==='alpaca'?{...o,r:1}:o)};
 let foot=0;const sounds=(dt,ins,going)=>{
  SND.ear(px,pz,yaw);const wet=wx==='regen'||wx==='storm';
  SND.loop('wind',(wx==='storm'?1.6:.55)*(ins?.35:1));if(wet)SND.loop('rain',ins?.5:1);
  if(wx==='storm'&&SND.every(g,'th',9,22,dt))SND.play('thunder',{v:ins?.6:1,pan:Math.random()*1.4-.7});
  if(night){if(!wet&&wx!=='sneeuw')SND.loop('cricket',ins?.3:1);if(SND.every(g,'ho',50,120,dt))SND.play('howl',{v:.35,pan:Math.random()*1.6-.8})}
  else if(!wet&&SND.every(g,'bi',1.4,5,dt))SND.play('bird',{v:ins?.4:1,pan:Math.random()*1.8-.9});
  if(going){foot-=dt/60;if(foot<=0){foot=.47;SND.play(ins?'clop':'step',{v:ins?.35:1,r:ins?.7:1})}}else foot=.1;
  animals.forEach(a=>{const d=Math.hypot(a.x-px,a.z-pz);if(d>32)return;const st=Math.abs(a.x)<5&&Math.abs(a.z-sz)<SL/2,q=a.mvb||a.wander&&!a.hold&&!a.graze?'walk':a.ridden&&!a.hold?'trot':null;if(q&&!isAlp(a))SND.hoof(a,q,a.ph,1.1,st?'clop':'thud',{x:a.x,z:a.z});else a._hp=undefined});
  if(SND.every(g,'an',5,12,dt)){const L=animals.filter(a=>Math.hypot(a.x-px,a.z-pz)<34);if(L.length)voice(pick(L),.9)}
  if(dog&&!(cp&&cp.c===dogP)){const D=dogP,o={x:D.x,z:D.z,ref:5};if(D.go)SND.hoof(D,D.g3||'trot',D.ph,.35,'thud',o);else D._hp=undefined;if(D.go&&!D.was&&Math.random()<.6)SND.play('bark',{...o,gap:3});D.was=D.go;if(!D.go&&SND.every(D,'p',3,6,dt))SND.play('pant',o);if(SND.every(D,'b',9,20,dt))SND.play('bark',{...o,v:.85})}
  cats.forEach(c=>{const l=Math.hypot(c.x-px,c.z-pz);if(l<3.2&&!c.hi&&!cp){c.hi=1;SND.play(c.lie?'trill':'meow',{x:c.x,z:c.z,v:.9})}else if(l>7)c.hi=0;if(l<8&&!cp&&!c.lie&&!(c.pu>0)&&SND.every(c,'m',14,30,dt))SND.play('meow',{x:c.x,z:c.z,v:.6})})};
 loopStart(g,dt=>{
  ph+=dt*.01;
  let f=-mv[1],s=mv[0];if(keys.KeyW||keys.ArrowUp)f=1;if(keys.KeyS||keys.ArrowDown)f=-1;if(keys.KeyA)s=-1;if(keys.KeyD)s=1;if(keys.ArrowLeft)yaw+=.035*dt;if(keys.ArrowRight)yaw-=.035*dt;
  if((go||pet)&&Math.abs(f)+Math.abs(s)>.3){go=null;pet=null;say('')}
  if(held&&!go&&!(pet&&pet.a===held)&&((held.idle=(held.idle||0)+dt)>240||Math.hypot(held.x-px,held.z-pz)>5)){held.hold=0;held.idle=0;held=null}else if(held&&(go||pet))held.idle=0;
  {const o=go||(pet&&{a:pet.a,s:pet.s})||(cp&&{c:cp.c});if(o){const T=o.c===dogP?[dogP.x,.66-.46*dogP.rf,dogP.z]:o.c?[o.c.x,o.c.lie||o.c.kt>0?.16:.25,o.c.z]:(()=>{const a=o.a;if(!go&&a.mod.neckM)return M4.xp(a.mod.neckM,alpA(a)?a.mod.hd(.08,.02):a.mod.hd(pet&&pet.kind==='car'?.56:.30,.0));const fx=-Math.sin(a.yaw),fz=-Math.cos(a.yaw),n=nose(a)-.24*(a.mod.sc||1);return [a.x+fx*n,headY(a),a.z+fz*n]})();
   if(go){const t=go.w.length?go.w[0]:spot(go),dx=t[0]-px,dz=t[1]-pz,l=Math.hypot(dx,dz),v=Math.min(l,(go.w.length?.05:Math.min(.05,.008+l*.05))*dt);let mvd=0;if(l>1e-4){const nx=px+dx/l*v,nz=pz+dz/l*v;if(!blocked(nx,pz)){px=nx;mvd=1}if(!blocked(px,nz)){pz=nz;mvd=1}}g.step=l>.1?1:0;
    if(l<go.best-.01){go.best=l;go.stuck=0}else go.stuck+=dt;const last=!go.w.length,tl=Math.hypot(T[0]-px,T[2]-pz);
    if(last&&tl<2.2||last&&l<1){yaw+=wrap(Math.atan2(-(T[0]-px),-(T[2]-pz))-yaw)*Math.min(1,.09*dt)}else if(l>.2)yaw+=wrap(Math.atan2(-dx,-dz)-yaw)*Math.min(1,.10*dt);
    const rdy=!go.a||go.a.hx===undefined||Math.hypot(go.a.x-go.a.tx,go.a.z-go.a.tz)<.03;
    if(!last&&l<.25){go.w.shift();go.best=1e9;go.stuck=0}else if(last&&l<.06&&rdy&&Math.abs(wrap(Math.atan2(-(T[0]-px),-(T[2]-pz))-yaw))<.12){const q=go;go=null;g.step=0;q.start();if(pet)pet.s=q.s}
    else if(go.stuck>(l<.06?400:70)){go=null;g.step=0;say('Daar kun je zo niet bij. Loop er zelf even naartoe.')}}
   else yaw+=wrap(Math.atan2(-(T[0]-px),-(T[2]-pz))-(o.c===dogP?.16:o.c?.13:.10)-yaw)*Math.min(1,.09*dt);
   const D2=Math.hypot(T[0]-px,T[2]-pz);if(!go||D2<2)pitch+=(Math.max(-.62,Math.min(.4,Math.atan2(T[1]-(1.65-(g.low||0)),D2)))-pitch)*Math.min(1,.08*dt);g.lowT=o.c===dogP?((!go||D2<1.1)?.52+.36*dogP.rf:0):o.c?((!go||D2<.8)?.98:0):(!go||D2<1.4)?Math.max(0,Math.min(.8,1.45-T[1])):0}else{g.lowT=0;g.step=0}}
  const sp=.075*dt,dx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*sp,dz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*sp;
  if(!blocked(px+dx,pz))px+=dx;if(!blocked(px,pz+dz))pz+=dz;
  const bob=(Math.abs(f)+Math.abs(s))>.1||g.step?Math.sin(ph*14)*.04:0;
  if(cp&&(Math.abs(f)+Math.abs(s))>.3)cp=null;g.low=(g.low||0)+((g.lowT||0)-(g.low||0))*Math.min(1,.09*dt);const ey=1.65-g.low;
  const eye=[px,ey+bob,pz],at=[px-Math.sin(yaw)*Math.cos(pitch),ey+bob+Math.sin(pitch),pz-Math.cos(yaw)*Math.cos(pitch)];
  const ins=(Math.abs(px)<5&&Math.abs(pz-sz)<SL/2)||B.some(([k,x,z,w,d])=>Math.abs(px-x)<w/2&&Math.abs(pz-z)<d/2);g.amb=(g.amb||1)+((ins?2.7:1)-(g.amb||1))*Math.min(1,.05*dt);env.amb=g.amb;
  g.fv=(g.fv||1.05)+((cp?(cp.c===dogP?.95+.28*dogP.rf:cp.c.kt>0?.92:.66):1.05)-(g.fv||1.05))*Math.min(1,.05*dt);R.begin({eye,at,fov:g.fv,far:260,shadowR:ins?14:24},env);R.draw(sky,M4.T(px,-30,pz),{unlit:1});R.draw(scene);
  animals.forEach((a,i)=>{a.mvb=0;if(a.hx!==undefined){const mo=a.mare&&a.mare.hold,X=a.hold?a.tx:a.hx,Z=a.hold?a.tz:mo?a.hz-1.7:a.hz,dx=X-a.x,dz=Z-a.z,l=Math.hypot(dx,dz);if(l>.004){const v=Math.min(l,.0135*dt);a.x+=dx/l*v;a.z+=dz/l*v;if(l>.05){a.mvb=1;a.ph+=v/(1.4*(a.mod.sc||1))}}}
   if(a.hold)a.hd=(a.hd||0)*(1-.06*dt);if(a.wander&&!a.hold){a.tm=(a.tm||0)-dt;if(a.tm<=0){a.graze=!a.graze&&Math.random()<.6;a.tm=(a.graze?240:180)+Math.random()*360;a.turn=(Math.random()-.5)*.006}a.hd=(a.hd||0)+((a.graze?.95:0)-(a.hd||0))*.03*dt;if(!a.graze){const cx=-37,cz=40,ox=a.x-cx,oz=a.z-cz;let tY=a.yaw+(a.turn||0)*dt;if(Math.abs(ox)>6.5||Math.abs(oz)>7.5){const want=Math.atan2(ox,oz);let r=((want-a.yaw+Math.PI*3)%(Math.PI*2))-Math.PI;tY=a.yaw+Math.sign(r)*Math.min(Math.abs(r),.02*dt)}a.yaw=tY;const sp=.0118*dt*(isAlp(a)?.75:1.4)*(a.mod.sc||1);a.ph+=dt*.0118;a.x=Math.max(-46,Math.min(-28,a.x-Math.sin(a.yaw)*sp));a.z=Math.max(30,Math.min(50,a.z-Math.cos(a.yaw)*sp))}}
   const d=Math.hypot(a.x-px,a.z-pz);if(d>70)return;if(a.mvb);else if(!a.wander||a.hold)a.ph+=dt*.003;else if(a.graze)a.ph+=dt*.002;if(a.nuzzle)a.nuzzle-=dt;
   if(a.ridden&&!a.hold){const t=a.rt=(a.rt===undefined?ph:a.rt+dt*.01);a.x=10+Math.cos(t)*6.5;a.z=32+Math.sin(t)*4.5;a.yaw=Math.atan2(Math.sin(t)*6.5,-Math.cos(t)*4.5);a.ph+=dt*.0245}
   if(isAlp(a)){if(d<5.5){a.near=(a.near||0)+dt/60;if(!a.hold)a.yaw+=((Math.atan2(-(px-a.x),-(pz-a.z))-a.yaw+9*Math.PI)%(2*Math.PI)-Math.PI)*.05*dt}else a.near=Math.max(0,(a.near||0)-dt/120);
    if(a.near>3.2&&clock3>(a.cool||0)&&!spit){a.cool=clock3+22;a.near=0;const m=M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw));SND.play('spit',{x:a.x,z:a.z,v:1.2});spit={p:M4.xp(m,[0,1.62,-.82]),t:0}}}
   R.blob(a.x,a.z,.7*(a.mod.sc||1),1.4*(a.mod.sc||1),.25,.07);const bm=drawHorse(R,a.mod,M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw)),{headDown:pet&&pet.a===a?(a.pd=(a.pd||0)+((a.mod.sc||1)*1.75>1.45&&!alpA(a)?.25-(a.pd||0):.10-(a.pd||0))*Math.min(1,.06*dt)):(a.pd=(a.pd||0)*(1-Math.min(1,.05*dt)))+(a.hd||0),look:(()=>{if(d>7||a.ridden)return 0;let r=Math.atan2(-(px-a.x),-(pz-a.z))-a.yaw;r=((r+Math.PI*3)%(Math.PI*2))-Math.PI;return Math.abs(r)<1.6?r*.6:0})(),ears:d<4||(pet&&pet.a===a)?1:0,gait:a.mvb?'walk':a.hold?'halt':a.ridden?'trot':a.wander&&!a.graze?'walk':'halt',ph:a.ph,tail:Math.sin(ph*2+i)*.4+(a.nuzzle>0?Math.sin(ph*30)*.5:0),pitch:0});if(a.ridden)R.draw(a.rid,bm);
   const lb=hud.querySelector('#A'+i);place(lb,R.project([a.x,2.7*(a.mod.sc||1),a.z]),d<10)});
  props.forEach(q=>R.draw(q.mesh,q.m));
  clock3+=dt/60;
  if(pet){pet.t+=dt/60;const a=pet.a,T=pet.t,alp=a.mod.alpaca,NM=a.mod.neckM||M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw),M4.S(a.mod.sc||1));
   const fw=[-Math.sin(yaw),0,-Math.cos(yaw)],rt=[Math.cos(yaw),0,-Math.sin(yaw)],sh=V3.a(eye,V3.a(V3.a(V3.k(fw,.02),V3.k(rt,.27)),[0,-.34,0])),rest=V3.a(eye,V3.a(V3.a(V3.k(fw,.34),V3.k(rt,.20)),[0,-.46,0]));
   const W=pt=>M4.xp(NM,pt),Wn=v=>V3.n(M4.xd(NM,v)),L=M4.xp(M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw)),[0,0,0]),sideS=V3.d(V3.s(eye,L),M4.xd(M4.RY(a.yaw),[1,0,0]))>0?1:-1;
   const mo=a.mod,NB2=mo.neckB||NM,fr=mo.rig.HF;let P,N,F,curl=.15;
   if(pet.kind==='car'){P=W(alp?mo.hd(.27,-.06):mo.hd(.70,-.085));N=[0,1,0];F=V3.s(P,eye);curl=.05;
    const out=T<.5?T/.5:T<2.2?1:Math.max(0,1-(T-2.2)/.5),pp=V3.l(rest,P,out*out*(3-2*out));
    drawHand(R,HAND,pp,N,F,curl,sh);if(T<1.9)R.draw(carrotM,M4.ch(frameM(V3.a(pp,[0,.04,0]),[0,1,0],F),M4.T(0,0,.06),M4.S(Math.max(.15,1-Math.max(0,T-.8)*.9)),M4.RX(-1.5)));
    if(T>.6&&T<2&&Math.random()<.08*dt)heart(R.project(V3.a(P,[0,.35,0])));if(T>2.8)pet=null}
   else{// 0-.5 naar het voorhoofd, 3 halen over de neus, dan 3 klopjes op de hals, terug
    const fh0=alp?mo.hd(.04,.15):mo.hd(.24,.082),fh1=alp?mo.hd(.19,.03):mo.hd(.47,.066),ck=alp?mo.hd(.07,.0,sideS*.080):mo.hd(.24,-.03,sideS*.108);
    const onF=u=>[W(V3.a(V3.l(fh0,fh1,u),V3.k(fr,.012))),Wn(fr),V3.a(V3.n(V3.s(W(fh0),W(fh1))),V3.k(rt,-.55))],onN=u=>[W(V3.a(ck,V3.k(mo.rig.HD,(u-.5)*.10))),Wn([sideS,.05,0]),V3.s(W(fh0),W(ck))];
    let pp,q;
    if(T<.5){q=onF(0);const k=T/.5;pp=V3.l(rest,q[0],k*k*(3-2*k))}
    else if(T<2.3){const u=(T-.5)/1.8*3,ph2=u%1;const k=ph2<.75?ph2/.75:1-(ph2-.75)/.25;q=onF(k);const lift=ph2>.75?Math.sin((ph2-.75)/.25*Math.PI)*.04:0;pp=V3.a(q[0],V3.k(q[1],lift));curl=.1+(ph2>.75?.3:0)}
    else if(T<2.6){const k=(T-2.3)/.3,a0=onF(1)[0];q=onN(.3);pp=V3.l(a0,q[0],k*k*(3-2*k));pp=V3.a(pp,V3.k(q[1],Math.sin(k*Math.PI)*.08))}
    else if(T<3.8){const u=(T-2.6)/1.2*3,ph2=u%1;q=onN(.3+Math.floor(u)*.18);const lift=Math.max(0,Math.sin(ph2*Math.PI))*.07;pp=V3.a(q[0],V3.k(q[1],lift));curl=.05+lift*2;
     if(ph2<.1&&!pet['p'+Math.floor(u)]){pet['p'+Math.floor(u)]=1;heart(R.project(V3.a(q[0],[0,.25,0])))}}
    else{q=onN(.66);const k=Math.min(1,(T-3.8)/.45);pp=V3.l(q[0],rest,k*k*(3-2*k))}
    drawHand(R,HAND,pp,q[1],q[2],curl,sh);
    if(T>.6&&T<2.3&&Math.random()<.06*dt)heart(R.project(V3.a(W(fh0),[0,.25,0])));
    if(T>4.3)pet=null}}
  if(spit){spit.t+=dt;const tgt=[eye[0],eye[1]-.05,eye[2]],dv=V3.s(tgt,spit.p),dl=Math.hypot(...dv);spit.p=V3.a(spit.p,V3.k(dv,Math.min(1,.28*dt/dl)));spit.p[1]+=Math.sin(spit.t*.15)*.01;R.draw(spitM,M4.T(...spit.p),{alpha:.85});
   if(dl<.35){spit=null;SND.play('splat');splat()}}
  if(dog){const D=dogP,dx=px-D.x,dz=pz-D.z,L1=Math.hypot(dx,dz),me=cp&&cp.c===D,hold=me||go&&go.c===D,ap=F&&F.go&&F.s!=='klaar';
   let tx=px,tz=pz,far=!hold&&L1>(D.go?1.7:2.9),v=0,snuf=0;
   if(ap){const back=F.s==='terug';if(!back){tx=F.p[0];tz=F.p[2]}const l=Math.hypot(tx-D.x,tz-D.z),stop=back?1.55:.50;D.last=D.last===undefined?l:D.last;D.vast=l<D.last-.01?0:(D.vast||0)+dt;D.last=l;
    if(F.s==='bek'||F.s==='leg'){far=false;snuf=F.s==='leg'?Math.sin(Math.min(1,F.t/.7)*3.14)*.95:.95*Math.max(0,1-F.t/.45);if(F.s==='bek'&&F.t>.35){F.s='terug';F.t=0;D.last=undefined;D.vast=0;say(`${S.pets.hond} heeft ${F.k==='bal'?'de bal':'de stok'}!`)}
     if(F.s==='leg'&&F.t>.38){F.s='klaar';F.rust=1;F.p=[F.p[0],F.k==='bal'?.056:.042,F.p[2]];F.y=D.a;F.r=0;SND.play(F.k==='bal'?'boing':'tik',{v:.4});SND.play('bark',{d:.5,v:.8});say(`${S.pets.hond} legt ${F.k==='bal'?'de bal':'de stok'} voor je voeten. Nog een keer?`)}}
    else{far=l>stop;const top=back?.072:.112;v=far?Math.min(top,(l-stop)*.05+.014)*dt:0;D.vv=(D.vv||0)+(v/dt-(D.vv||0))*Math.min(1,.09*dt);v=far?Math.min(v,D.vv*dt+.004*dt):0;
     if(!back)snuf=.95*ss(1.1,.45,l)*(F.p[1]<.2?1:0);
     if(!far&&!back&&F.f&&F.p[1]<.45&&Math.hypot(F.v[0],F.v[2])<2.6){F.s='bek';F.t=0;F.rust=1;SND.play('pant',{x:D.x,z:D.z,ref:5})}else if(!far&&back){F.s='leg';F.t=0}
     if(D.vast>200){D.vast=0;D.last=undefined;if(back){D.x=px+Math.sin(yaw)*1.6;D.z=pz+Math.cos(yaw)*1.6}else{F.s='terug';F.t=0;F.rust=1}}}}
   else{D.vv=0;v=far?Math.min(.075,(L1-1.4)*.02+.018)*dt:0;if(L1>14){D.x=px+Math.sin(yaw)*2.4;D.z=pz+Math.cos(yaw)*2.4}}
   D.go=far;const ex=tx-D.x,ez=tz-D.z,rolQ=me&&cp.t>3.2;D.rf=Math.max(0,Math.min(1,D.rf+(rolQ?dt/55:-dt/45)));const e3=D.rf*D.rf*(3-2*D.rf);
   const ty=D.rf>.02?Math.atan2(-dz,dx):Math.atan2(-ex,-ez);let r=((ty-D.a+Math.PI*3)%(Math.PI*2))-Math.PI;if((me?1:D.rf<.02)&&(far||me||Math.abs(r)>(hold?.1:.7)))D.a+=r*Math.min(1,(me?.055:ap?.16:.10)*dt);const nx=D.x-Math.sin(D.a)*v,nz=D.z-Math.cos(D.a)*v;if(!blocked(nx,D.z))D.x=nx;if(!blocked(D.x,nz))D.z=nz;D.still=far?0:(D.still||0)+dt;const g3=v>.085*dt?'gallop':v>.05*dt?'canter':v>.024*dt?'trot':'walk';D.g3=g3;D.ph=(D.ph||0)+(far?v/(dog.sc*{walk:1.25,trot:1.9,canter:2.7,gallop:3.7}[g3]):dt*.002);
   D.kc=(D.kc||0)+dt/60;const fi=e3*(2.02+.20*Math.sin(D.kc*1.3)+.07*Math.sin(D.kc*3.1)),sc=dog.sc,aim=F&&F.s==='zwaai',blij=me||L1<4||ap;
   if(L1<60)drawHorse(R,dog,M4.ch(M4.T(D.x,0,D.z),M4.RY(D.a),M4.T(0,(1.20+(.215-1.20)*e3)*sc,0),M4.RZ(fi),M4.T(0,-1.20*sc,0)),{gait:far?g3:'halt',ph:D.ph,sit:e3>.02?0:hold||D.still>70&&!aim&&!snuf?1:0,roll:e3,scr:me&&cp.t>5.4&&cp.t<16?.6+.4*Math.sin(D.kc*2.2):0,tail:Math.sin(ph*(blij?26:9))*(blij?2.2:.9)*(1-e3*.5),ears:1,look:e3>.02?e3*.45*Math.sin(D.kc*.9):Math.max(-.8,Math.min(.8,r))+(me?.16*Math.sin(D.kc*2.1):0),headUp:e3>.02?0:me?.30:far?0:.22,headDown:Math.max(snuf,e3*.42)});
   place(hud.querySelector('#D0'),R.project([D.x,1.05,D.z]),L1<9&&!me&&card.style.display==='none')}
  flyIt(dt,eye);
  cats.forEach((D,i)=>{if(D.t===undefined){D.t=i?300:1500;D.i=i?0:1;D.ph=0}const me=cp&&cp.c===D,W=D.W;if(me||D.kt>0)D.t=Math.max(D.t,260);D.t-=dt;if(D.t<0&&cats.some(q=>q!==D&&(cp||Math.hypot(q.x-W[D.i%W.length][0],q.z-W[D.i%W.length][1])<.6||Math.hypot(q.x-D.x,q.z-D.z)<.6&&(q.x-D.x)*(W[D.i%W.length][0]-D.x)+(q.z-D.z)*(W[D.i%W.length][1]-D.z)>0))){D.t=cp?60:20;if(!cp)D.i++}const mvg=D.t<0;
   if(mvg){const w=W[D.i%4],dx=w[0]-D.x,dz=w[1]-D.z,l=Math.hypot(dx,dz);if(l<.12){D.t=(i?420:700)+Math.random()*700;D.i++}else{let r=((Math.atan2(-dx,-dz)-D.a+Math.PI*3)%(Math.PI*2))-Math.PI;D.a+=r*Math.min(1,.08*dt);const v=.013*dt;D.x-=Math.sin(D.a)*v;D.z-=Math.cos(D.a)*v;D.ph+=v/(D.m.sc*1.25)}}else D.ph+=dt*.002;
   const L1=Math.hypot(px-D.x,pz-D.z);
   // Plato doet dutjes: gaat liggen als je even niet kijkt, en doet een oog open als je dichtbij komt
   if(D.m.lieM){const sv=R.project([D.x,.2,D.z]),seen=sv[2]&&L1<7&&sv[0]>-30&&sv[0]<cv.clientWidth+30;D.still2=mvg?0:(D.still2||0)+dt;if(mvg)D.lie=0;else if(!D.lie&&!(D.kt>0)&&D.still2>240&&!me&&!seen){D.lie=1;D.t=Math.max(D.t,2600)}
    const wk=me||D.kt>0?.50:D.lie?(L1<2.6?.45:L1<4.5?.8:1):.17;D.ld=(D.ld===undefined?wk:D.ld)+(wk+(me?.16*Math.sin(cp.t*1.7):0)-(D.ld===undefined?wk:D.ld))*Math.min(1,.035*dt)}
   let r=((Math.atan2(-(px-D.x),-(pz-D.z))-D.a+Math.PI*3)%(Math.PI*2))-Math.PI;if(me||D.kt>0){if(D.m.krM&&(D.kt>0||cp&&cp.t>2.4)){const l=L1||1,w=Math.atan2(-(pz-D.z)/l,(px-D.x)/l);if(me)D.a+=wrap(w-D.a)*Math.min(1,.055*dt)}else D.a+=r*Math.min(1,.06*dt)}
   const so={gait:mvg?'walk':'halt',ph:D.ph,sit:!mvg?1:0,tail:Math.sin(ph*3)*.7,look:me?Math.sin(ph*5)*.12:L1<6&&Math.abs(r)<1.7?r*.7:Math.sin(ph*.7)*.4,headUp:me?.30:L1<4?.10:0,ears:1,purr:me?1:0,dil:g.amb>1.6?.55:night?.8:.10,lid:D.m.lieM?D.ld:me?.45:0};
   if(!D.m.krM){if(L1<40)drawHorse(R,D.m,M4.ch(M4.T(D.x,0,D.z),M4.RY(D.a)),so)}
   else{// houding: zitten/lopen, broodje of kroelen; wisselen gaat vloeiend
    if(D.kt>0){D.kt-=me?0:dt;if(D.kt<=0){D.lie=1;D.t=1500}}
    const want=D.kt>0?'kr':D.lie?'lie':'sit',ok=want!=='lie'||D.ps!=='kr'||(D.fi||0)<.05;if(D.ps===undefined)D.ps=want;if(want!==D.ps&&ok&&!(D.pf<1)){D.pp=D.ps;D.ps=want;D.pf=0}if(D.pf<1)D.pf=Math.min(1,D.pf+dt/20);
    const kq=(D.kt>0&&(!(D.pf<1)||D.pf>.5))?1:0;D.fk=Math.max(0,Math.min(1,(D.fk||0)+(kq?dt/52:-dt/60)));const e3=D.fk*D.fk*(3-2*D.fk);D.kc=(D.kc||0)+dt/60*(me?1:.45);D.fi=e3*(1.98+.26*Math.sin(D.kc*1.15)+.09*Math.sin(D.kc*2.7));
    const y0=(1-ss(.27,.40,Math.max(Math.abs(D.x-KUS[0]),Math.abs(D.z-KUS[1]))))*.071,sc=D.m.sc,base=M4.ch(M4.T(D.x,y0,D.z),M4.RY(D.a)),dr=(p,fd)=>{if(p==='kr')drawHorse(R,D.m,M4.ch(base,M4.T(0,(.315-.030*Math.sin(Math.min(1.57,D.fi)))*sc,0),M4.RZ(D.fi),M4.T(0,-.315*sc,0)),{...so,kr:1,fd,headUp:0,headDown:e3*(.16+.10*Math.sin(D.kc*.9)),look:e3*(.42*Math.sin(D.kc*.8+.6)-.12),kn:me?Math.sin(D.kc*5.2)*e3:Math.sin(D.kc*1.3)*.25*e3});else drawHorse(R,D.m,p==='sit'&&D.pf<1?M4.ch(base,M4.S(1,D.ps==='sit'?.72+.28*D.pf:1-.28*D.pf,1)):base,{...so,lie:p==='lie'?1:0,fd})};
    if(L1<40){if(D.pf<1){dr(D.pp,-(1-D.pf)||-.001);dr(D.ps,D.pf)}else dr(D.ps,1)}}
   place(hud.querySelector('#C'+i),R.project([D.x,.72,D.z]),L1<9&&!me)});
  if(cp&&cp.c===dogP){cp.t+=dt/60;const T=cp.t,bel=T>4.6,t0=bel?T-4.6:T,t1=bel?12.4:3.4,NM=bel?dog.bodyM:dog.neckM;
   if(T>3.2&&!cp.f){cp.f=1;SND.play('whine');say(`${S.pets.hond} rolt op de rug. Buik kriebelen!`)}if(T>8&&!cp.g){cp.g=1;say('Kijk, dat achterpootje trappelt mee!')}
   SND.loop('pant',.8);if(SND.every(cp,'w',3,6,dt))SND.play('whine');
   if(NM){const fw=[-Math.sin(yaw),0,-Math.cos(yaw)],rt=[Math.cos(yaw),0,-Math.sin(yaw)],mk=(a,b,c)=>V3.a(eye,[fw[0]*a+rt[0]*b,c,fw[2]*a+rt[2]*b]),sh=mk(.06,.40,-.24),rest=mk(.35,.30,-.34),u=Math.max(0,t0-.8)*(bel?1.5:.75),q=u%1,k=q<.7?q/.7:1-(q-.7)/.3,kk=k*k*(3-2*k),p0=bel?dog.at([.05,.875,-.20]):dog.hd(.15,.142,.0),p1=bel?dog.at([.05,.930,.14]):dog.hd(.0,.152,-.02),P=M4.xp(NM,V3.l(p0,p1,kk)),A=M4.xp(NM,p0),B=M4.xp(NM,p1),N=bel?V3.n(V3.a(V3.n(M4.xd(NM,[.12,-1,0])),[0,1.3,0])):V3.n(V3.a(V3.n(M4.xd(NM,[-.15,.97,-.24])),[0,.5,0])),fd=bel?V3.a(V3.k(fw,1.1),V3.k(V3.n(V3.s(B,A)),.35)):V3.a(V3.k(fw,.45),V3.k(rt,-.9)),lift=q>.7?Math.sin((q-.7)/.3*3.1416)*(bel?.015:.05):0,io=Math.min(1,Math.max(0,(t0-.3)/.5),Math.max(0,(t1-t0)/.5)),e2=io*io*(3-2*io);
    if(t0>.3&&t0<t1){const hp=V3.l(rest,V3.a(P,V3.k(N,(bel?.012:.002)+lift)),e2),wr=V3.s(hp,V3.k(V3.n(fd),.12)),dv=V3.s(sh,wr),dl=Math.hypot(...dv);drawHand(R,HAND,hp,N,fd,bel?.25+.2*Math.sin(u*6.283):.12,dl>.52?V3.a(wr,V3.k(dv,.52/dl)):sh)}
    if(t0>1.1&&t0<t1-.4&&Math.random()<.05*dt)heart(R.project(V3.a(P,[0,.12,0])))}
   if(T>17){cp=null;SND.play('bark',{v:.8});say(`${S.pets.hond} springt op en schudt zich uit.`)}}
  else if(cp){cp.t+=dt/60;const c=cp.c,T=cp.t,kr=c.m.krM,end=kr?22:5.6,b0=4.3; // Plato: eerst kopjes, dan omvallen en over haar buik
   if(kr&&T>2.9&&!(c.kt>0)&&!cp.f){cp.f=1;c.kt=260;c.lie=0;say('Plato laat zich omvallen. Aai haar buik maar!')}
   const bel=kr&&T>b0,mo=bel?kr:c.lie&&c.m.lieM||c.m.sitM,NM=bel?kr.bodyM:mo.neckM;if(NM){const fw=[-Math.sin(yaw),0,-Math.cos(yaw)],rt=[Math.cos(yaw),0,-Math.sin(yaw)],sh=V3.a(eye,V3.a(V3.a(V3.k(fw,.06),V3.k(rt,.42)),[0,-.24,0])),rest=V3.a(eye,V3.a(V3.a(V3.k(fw,.35),V3.k(rt,.30)),[0,-.34,0]));
    const t0=bel?T-b0:T,t1=bel?end-b0:kr?3.1:end,u=Math.max(0,t0-.9)*(bel?.62:.8),q=u%1,k=q<.72?q/.72:1-(q-.72)/.28,kk=k*k*(3-2*k),p0=bel?[.03,.020,-.20]:mo.hd(.05,.105,-.125),p1=bel?[.02,.025,.20]:mo.hd(-.10,.085,-.125),P=M4.xp(NM,V3.l(p0,p1,kk)),N=bel?V3.n(V3.a(V3.n(M4.xd(NM,[.10,-1,0])),[0,1.5,0])):V3.n(M4.xd(NM,V3.n([-.72,.68,-.05]))),A=M4.xp(NM,p1),lift=q>.72?Math.sin((q-.72)/.28*Math.PI)*.045:0,io=Math.min(1,Math.max(0,(t0-.4)/.5),Math.max(0,(t1-t0)/.5)),e2=io*io*(3-2*io),fd=bel?V3.a(V3.k(fw,.9),V3.k(V3.s(A,M4.xp(NM,p0)),1.2)):V3.s(A,M4.xp(NM,p0));
    if(t0>.4&&t0<t1){const hp=V3.l(rest,V3.a(P,V3.k(N,lift+(bel?.012:.004))),e2),wr=V3.s(hp,V3.k(V3.n(fd),bel?.10:0)),dv=V3.s(sh,wr),dl=Math.hypot(...dv),s2=bel&&dl>.50?V3.a(wr,V3.k(dv,.50/dl)):sh;drawHand(R,HAND,hp,N,fd,.12,s2)}if(t0>1.1&&t0<t1-.4&&Math.random()<.05*dt)heart(R.project(V3.a(P,[0,.12,0])))}
   if(c.m.krM){g.purr=1;if(T>7&&!cp.g){cp.g=1;say(pick(['Plato spint en trappelt met haar pootjes.','Ons prinsesje ligt te genieten.','Plato rekt zich lekker uit. Niet stoppen!']))}}if(T>end)cp=null}
  // spinnen zolang je aait, en nog even daarna als je dichtbij blijft
  {if(cp&&cp.c===dogP){}else if(cp){cp.c.pu=6;if(!cp.s1){cp.s1=1;SND.play(cp.c.kt>0?'trill':pick(['trill','meow']))}if(cp.t>.9)SND.loop(cp.c.n==='Plato'?'plato':'purr',1)}else cats.forEach(c=>{if(c.pu>0||c.kt>60){c.pu=(c.pu||0)-dt/60;const l=Math.hypot(c.x-px,c.z-pz);if(l<4)SND.loop(c.n==='Plato'?'plato':'purr',.75*(1-l/4))}})}
  sounds(dt,ins,(Math.abs(f)+Math.abs(s))>.1||g.step);
  if(prec){const oy=(-(ph*(wx==='sneeuw'?40:260))%12+12)%12;R.draw(prec,M4.T(px,oy-6,pz),{unlit:1,alpha:wx==='sneeuw'?.95:.6});R.draw(prec,M4.T(px,oy+6,pz),{unlit:1,alpha:wx==='sneeuw'?.95:.6})}
  B.forEach(([k,x,z,w,d,h])=>place(hud.querySelector('#B'+k),R.project([x,h+3,z]),Math.hypot(x-px,z-pz)<35));
  place(hud.querySelector('#Bstal'),R.project([0,5.5,sz+SL/2]),Math.hypot(px,pz-(sz+SL/2))<35&&pz>sz+SL/2-1);
  place(hud.querySelector('#Bwei'),R.project([-37,2.5,28]),Math.hypot(px+37,pz-28)<35);
  const inStal=Math.abs(px)<5&&Math.abs(pz-sz)<SL/2;
  $('gHud').textContent=inStal?`In de stal: ${inBox.length} van ${n} boxen bezet`:`${season()} · ${WX[wx]}${night?' · avond':''}`;
 });
}

