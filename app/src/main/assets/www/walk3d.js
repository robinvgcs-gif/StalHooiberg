/* Stal de Hooiberg — wandel in 3D over je erf en door de stal */

function lvlCols(L,col){return {wall:L===0?[.6,.58,.55]:L===1?[.66,.5,.33]:rgb(col),roof:L===0?[.42,.4,.38]:L===1?[.36,.3,.24]:L===2?[.3,.2,.14]:L===3?[.48,.18,.13]:[.18,.22,.3],trim:L===4?[.9,.72,.25]:[.96,.95,.92]}}
function gHouse(g,x,z,w,d,h,L,col,o={}){
 const C=lvlCols(L,col),rh=o.roofH||w*.38,ang=Math.atan2(rh,w/2),sl=Math.hypot(w/2,rh);
 if(!o.noWalls){g.add(gBox(w,h,d,(X,Y,Z,n)=>L===1&&Math.abs(n[1])<.5&&Math.floor((Math.abs(n[0])>.5?Z:X)*2.5)%2?sc3(C.wall,.88):C.wall),M4.T(x,h/2,z));
  if(L>=2)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(gBox(.18,h,.18,C.trim),M4.T(x+a*w/2,h/2,z+b*d/2)))}
 const segs=L===0?[[-d/2,-d*.12],[d*.18,d/2]]:[[-d/2,d/2]];
 segs.forEach(([a,b])=>[-1,1].forEach(s=>g.add(gBox(sl+.3,.14,b-a+.3,C.roof),M4.ch(M4.T(x+s*w/4,h+rh/2,z+(a+b)/2),M4.RZ(-s*ang)))));
 [-1,1].forEach(s=>{const tri=new Geo();const p=[[-w/2,0,0],[w/2,0,0],[0,rh,0]];[0,1,2].forEach(i=>tri.v(p[i],[0,0,s],C.wall));g.add(tri,M4.T(x,h,z+s*d/2))});
 if(L===4){g.add(gBox(.12,.12,d+.3,C.trim),M4.T(x,h+rh+.06,z));g.add(gBox(1.4,1.4,1.4,[.98,.96,.9]),M4.T(x,h+rh+.6,z));g.add(gCyl(1.1,0,0,1,C.roof,4),M4.T(x,h+rh+1.3,z))}
 if(L>=3&&!o.noWin)[-1,1].forEach(s=>{for(let i=0;i<Math.max(1,Math.floor(d/5));i++){const wz=z-d/2+2.5+i*5;if(wz>z+d/2-1)break;g.add(gBox(.4,.25,1.2,[.45,.27,.15]),M4.T(x+s*(w/2+.2),h*.35,wz));g.add(gEll(.18,.15,.5,[.85,.3,.5],6),M4.T(x+s*(w/2+.22),h*.35+.2,wz))}});
 if(L===0){for(let i=0;i<8;i++)g.add(gCyl(.15,0,0,.5,[.35,.45,.2],4),M4.T(x-w/2+hash3(i,x,z)*w,0,z+(i%2?1:-1)*(d/2+.2)));g.add(gBox(w*.8,.2,.15,[.4,.3,.2]),M4.ch(M4.T(x,h*.5,z+d/2+.1),M4.RZ(.35)))}
 if(o.door)g.add(gBox(w*.3,h*.7,.1,L===0?[.3,.27,.25]:[.4,.25,.14]),M4.T(x,h*.35,z+d/2+.05));
 if(o.win!==false&&!o.noWalls)for(const s of [-1,1])g.add(gBox(.06,h*.25,d*.12,L===0?[.15,.14,.13]:[.65,.82,.92]),M4.T(x+s*(w/2+.03),h*.62,z));
 return g}
function openWalk(start){
 const {cv,R,hud}=shell3D('Wandelen over de hoeve','<button class="btn2" id="wStal">Naar de stal</button><button class="btn2" id="wWei">Naar de wei</button><button class="btn2" id="wErf">Over het erf</button>','Loop met de joystick links onderin (of WASD of de pijltjestoetsen). Sleep over het beeld om rond te kijken. Tik op een paard om het te aaien of een wortel te geven.',true);
 if(!R)return;
 const g={run:true,off:[],done:()=>{$('ov').classList.remove('on');render()},R};GM=g;$('gQuit').textContent='Terug';$('gQuit').onclick=()=>end3(g,{});
 const L=S.b,night=S.hour>=19,wx=S.wx||'zon';
 const n=BOXES[L.stal],per=Math.ceil(n/2),SL=per*3.2+2,sz=-8,e=new Geo(),walls=[];
 const wall=(x0,z0,x1,z1)=>walls.push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1)]);
 // grond en paden
 e.add(gPlane(220,220,44,44,(x,z)=>{const r=Math.hypot(x,z);return r>95?(r-95)*.15:0},(x,y,z)=>{const path=(Math.abs(x)<2.2&&z>-8&&z<40)||(Math.abs(z-14)<2&&x>-40&&x<40);if(path)return mixc([.8,.7,.52],[.86,.77,.6],noise3(x,0,z));const w=wx==='sneeuw'?[.92,.94,.97]:null;if(w)return mixc(w,[.85,.88,.92],noise3(x*.2,0,z*.2));return mixc(season&&season()==='herfst'?[.5,.55,.25]:[.34,.58,.23],[.5,.7,.3],noise3(x*.08,0,z*.08))}));
 // de stal
 const C=lvlCols(L.stal,'#b23a2a');
 e.add(gBox(10.4,.06,SL,L.stal>=3?[.32,.32,.34]:[.72,.62,.42]),M4.T(0,.03,sz));
 [-1,1].forEach(s=>{e.add(gBox(.25,3.2,SL,C.wall),M4.T(s*5.1,1.6,sz));wall(s*5.1-.2,sz-SL/2,s*5.1+.2,sz+SL/2);
  [-1,1].forEach(f=>{e.add(gBox(3.4,3.2,.25,C.wall),M4.T(s*3.3,1.6,sz+f*SL/2));wall(s*1.6,sz+f*SL/2-.2,s*5.1,sz+f*SL/2+.2)});
  e.add(gBox(.15,1.15,SL-2,L.stal===0?[.45,.4,.35]:[.5,.33,.18]),M4.T(s*1.55,.58,sz));wall(s*1.55-.15,sz-SL/2+1,s*1.55+.15,sz+SL/2-1);
  for(let j=0;j<=per;j++){const z=sz-SL/2+1+j*3.2;e.add(gBox(3.5,1.5,.12,[.5,.33,.18]),M4.T(s*3.3,.75,z));for(let b=0;b<9;b++)e.add(gCyl(.025,.025,1.5,2.4,[.2,.2,.22],5),M4.T(s*(1.7+b*.38),0,z))}
  for(let j=0;j<per;j++)for(let b=0;b<8;b++)e.add(gCyl(.025,.025,1.15,2.3,[.2,.2,.22],5),M4.T(s*1.55,0,sz-SL/2+1+j*3.2+.4+b*.3));
  for(let j=0;j<per;j++){e.add(gBox(.05,.3,.9,[.96,.95,.9]),M4.T(s*1.47,1.0,sz-SL/2+2.6+j*3.2));e.add(gBox(.6,.08,2.8,[.85,.75,.45]),M4.T(s*3.3,.05,sz-SL/2+2.6+j*3.2))}});
 gHouse(e,0,sz,10.4,SL,3.2,L.stal,'#b23a2a',{noWalls:true});
 if(L.stal>=2)for(let j=0;j<per;j++)e.add(gBox(.3,.15,.3,[1,.9,.6]),M4.T(0,3.1,sz-SL/2+2.6+j*3.2));
 // andere gebouwen
 const B=[['gast',-22,-6,9,8,4,'#e9dcc2','house'],['hal',24,-10,16,26,6,'#c9b48a','hal'],['kantine',22,14,10,7,3.2,'#f0e0b0','house'],['schuur',-18,10,7,9,4,'#8a5a34','barn'],['koets',-18,22,8,6,3.4,'#6b4a33','barn'],['kliniek',-6,24,7,6,3,'#dfe8ea','house']];
 const DOOR={gast:'e',hal:'w',kantine:'w',schuur:'e',koets:'e',kliniek:'n'},props=[];
 B.forEach(([k,x,z,w,d,h,col])=>{hollow(e,wall,x,z,w,d,h,S.b[k],col,DOOR[k]);interior(e,props,R,k,x,z,w,d,h,S.b[k])});
 // rijbak
 e.add(gBox(18,.05,14,L.hal===0?[.45,.36,.25]:[.86,.75,.55]),M4.T(10,.03,32));
 if(L.hal>0){e.add(gFenceLine([1,0,25],[8.5,0,25],1,WHITE,2,3));e.add(gFenceLine([11.5,0,25],[19,0,25],1,WHITE,2,3));e.add(gFenceLine([1,0,39],[19,0,39],1,WHITE,2,3));e.add(gFenceLine([1,0,25],[1,0,39],1,WHITE,2,3));e.add(gFenceLine([19,0,25],[19,0,39],1,WHITE,2,3));
  [-1,1].forEach(s=>{e.add(gCyl(.06,.06,0,1.4,WHITE,8),M4.T(10+s*2,0,30));e.add(gRod([8,.9,30],[12,.9,30],.06,.06,x=>stripes(x,RED,WHITE,.5),8))})}
 // wei
 const wq=L.wei,wf=wq===0?[.55,.52,.48]:wq===1?[.8,.8,.8]:wq===2?[.5,.33,.18]:WHITE;
 if(wq>0)[[-48,28,-26,28],[-48,52,-26,52],[-48,28,-48,52],[-26,28,-26,52]].forEach(([a,b,c,d])=>e.add(gFenceLine([a,0,b],[c,0,d],1.1,wf,wq===1?1:2,3)));
 else for(let i=0;i<6;i++)e.add(gBox(.15,1,.15,wf),M4.ch(M4.T(-48+i*4,0.4,28),M4.RZ((i%2?.3:-.3))));
 if(wq>=3){e.add(gHouse(new Geo(),-30,48,5,3,2.4,2,'#8a5a34',{win:false}));e.add(gTree(-44,47,1.1,0));e.add(gTree(-40,31,1,0))}
 if(wq===4)e.add(gBox(7,.04,4,[.3,.6,.85]),M4.T(-37,.03,44));
 // cross en drafbaan
 if(L.cross>0)for(let i=0;i<4;i++)e.add(gRod([-70+i*6,.35,-10-i*8],[-67+i*6,.35,-10-i*8],.35,.35,[.42,.27,.15],10));
 const ring=(cx,cz,rx,rz,c,h)=>{for(let i=0;i<40;i++){const a=i/40*Math.PI*2,b=(i+1)/40*Math.PI*2;e.add(gRod([cx+Math.cos(a)*rx,h,cz+Math.sin(a)*rz],[cx+Math.cos(b)*rx,h,cz+Math.sin(b)*rz],.05,.05,c,5))}};
 if(L.draf>0){ring(55,40,22,14,WHITE,.9);ring(55,40,14,7,WHITE,.9);for(let i=0;i<60;i++){const a=i/60*Math.PI*2;e.add(gBox(2.5,.04,2.5,[.75,.56,.38]),M4.ch(M4.T(55+Math.cos(a)*18,.02,40+Math.sin(a)*10.5),M4.RY(-a)))}}
 // bomen, auto's, hooibalen
 for(let i=0;i<40;i++){const a=i/40*Math.PI*2,r=70+hash3(i,2,3)*18;e.add(gTree(Math.cos(a)*r,Math.sin(a)*r,1+hash3(i,4,4)*.6,i%3?0:1))}
 const cars=Math.min(6,Math.floor(S.rep/14));for(let i=0;i<cars;i++){const cc=[RED,BLUE,WHITE,[.15,.15,.15],[.2,.6,.35],[.9,.55,.1]][i];e.add(gBox(1.8,.8,4,cc),M4.T(8+i*2.6,.55,8));e.add(gBox(1.6,.6,2,cc),M4.T(8+i*2.6,1.2,8.3));[-1,1].forEach(a=>[-1,1].forEach(b=>e.add(gCyl(.35,.35,0,.25,[.1,.1,.1],10),M4.ch(M4.T(8+i*2.6+a*.9,.35,8+b*1.3),M4.RZ(Math.PI/2)))))}
 for(let i=0;i<Math.min(8,Math.ceil(S.stock.hay/10));i++)e.add(gBox(1.1,.6,.7,[.88,.78,.45]),M4.T(-18+(i%4)*1.15-1.7,.3+Math.floor(i/4)*.6,15.2));
 if(wx!=='sneeuw')for(let i=0;i<4;i++)e.add(gCloud(-60+i*40,48,-90,8));
 if(GFX!=='laag'&&wx!=='sneeuw')e.add(gGrass(9000,(u,v)=>{const x=-80+u*160,z=-60+v*140,r=Math.hypot(x,z);if(r>88)return null;if((Math.abs(x)<3&&z>-10&&z<42)||(Math.abs(z-14)<3&&x>-42&&x<42))return null;if(walls.some(w=>x>w[0]-1.5&&x<w[2]+1.5&&z>w[1]-1.5&&z<w[3]+1.5))return null;return [x,z,r>95?(r-95)*.15:0]}));
 const scene=R.mesh(e);
 const top=night?[.06,.09,.22]:wx==='regen'||wx==='storm'?[.42,.47,.55]:wx==='sneeuw'?[.7,.74,.8]:[.3,.52,.88],hor=night?[.9,.55,.4]:wx==='mist'?[.82,.84,.85]:[.82,.9,.97];
 const sky=R.mesh(skyDome(top,hor));
 const env={...ENV.day,fog:wx==='mist'?[.82,.84,.85]:hor,fogN:wx==='mist'?6:wx==='regen'||wx==='sneeuw'?20:40,fogF:wx==='mist'?45:wx==='regen'||wx==='sneeuw'?120:220,L:night?[.2,.5,.3]:[.45,.85,.35],sky:night?[.25,.3,.5]:ENV.day.sky};
 // neerslag
 let prec=null;if(['regen','storm','sneeuw'].includes(wx)){const p=new Geo(),sn=wx==='sneeuw';for(let i=0;i<500;i++)p.add(sn?gBox(.06,.06,.06,[1,1,1]):gBox(.02,.45,.02,[.75,.82,.95]),M4.T(rnd(-15,15),rnd(0,12),rnd(-15,15)));prec=R.mesh(p)}
 // paarden
 const rider=own().find(h=>canRide(h)&&h.energy>=40&&!isPet(h));const inBox=boxUsers().slice(0,n).filter(h=>h!==rider&&h.out!==S.day),animals=[];
 if(rider)animals.push({h:rider,x:10,z:32,yaw:0,mod:buildHorse(R,rider),ph:0,ridden:true,rid:buildRider(R,'#7b3fb3','#7b3fb3')});
 inBox.forEach((h,i)=>{const s=i%2?1:-1,j=Math.floor(i/2),x=s*3.3,z=sz-SL/2+2.6+j*3.2;animals.push({h,x,z,yaw:s*Math.PI/2,mod:buildHorse(R,h),ph:Math.random(),box:true})});
 S.horses.filter(h=>h.age<1&&!isPet(h)).forEach(f=>{const m=animals.find(a=>a.h.id===f.mother);if(m)animals.push({h:f,x:m.x+(m.x>0?.9:-.9),z:m.z+.9,yaw:m.yaw,mod:buildHorse(R,f),ph:Math.random()})});
 const outside=[...S.horses.filter(isPet),...boxUsers().filter(h=>h.out===S.day&&h!==rider),...boxUsers().slice(n).filter(h=>h.out!==S.day)];
 outside.forEach((h,i)=>animals.push({h,x:-40+(i%4)*4,z:34+Math.floor(i/4)*5,yaw:i,mod:kind(h)==='alpaca'?buildAlpaca(R,h):buildHorse(R,h),ph:Math.random(),wander:true}));
 const dog=S.pets&&S.pets.hond?R.mesh(new Geo().add(gEll(.18,.18,.38,[.55,.36,.2],10,0,.4,0)).add(gEll(.13,.13,.15,[.55,.36,.2],8,0,.6,-.4)).add(gCyl(.04,.04,0,.3,[.55,.36,.2],6),M4.T(.1,.05,.2)).add(gCyl(.04,.04,0,.3,[.55,.36,.2],6),M4.T(-.1,.05,.2)).add(gCyl(.04,.04,0,.3,[.55,.36,.2],6),M4.T(.1,.05,-.2)).add(gCyl(.04,.04,0,.3,[.55,.36,.2],6),M4.T(-.1,.05,-.2))):null;
 const cat=S.pets&&S.pets.kat?R.mesh(new Geo().add(gEll(.1,.1,.2,[.9,.55,.15],8,0,.2,0)).add(gEll(.08,.08,.08,[.9,.55,.15],8,0,.32,-.2)).add(gCyl(.02,.01,0,.3,[.9,.55,.15],5),M4.ch(M4.T(0,.25,.2),M4.RX(-.6)))):null;
 // labels
 B.forEach(([k,x,z,w,d,h])=>hudLabel(hud,'B'+k,`${BUILD[k].n} ${STARS(S.b[k])}`,'blabel'));
 hudLabel(hud,'Bstal',`Paardenstal ${STARS(L.stal)}`,'blabel');hudLabel(hud,'Bwei',`Weide ${STARS(L.wei)}`,'blabel');
 animals.forEach((a,i)=>hudLabel(hud,'A'+i,esc(a.h.name),'letter'));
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
  if(best)showCard(best);else card.style.display='none'});
 const kd=e=>{const k=e.code;if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){keys[k]=e.type==='keydown';e.preventDefault()}};addEventListener('keydown',kd);addEventListener('keyup',kd);g.off.push(()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd)});
 function showCard(a){const h=a.h;card.style.display='';card.style.pointerEvents='auto';
  card.innerHTML=`<b>${esc(h.name)}</b><span>${BREEDS[h.b].n}, ${COATS[h.coat][0]}, ${h.age<1?'veulen':h.age+' jaar'}${h.pers?' · '+h.pers:''}</span><span>${happy(h)}% blij · gezondheid ${h.health}${h.sick?' · ziek':''}${h.lame?' · kreupel':''}</span><div class="row"><button class="btn" id="wPet">Aaien</button><button class="btn" id="wCar" ${S.stock.carrots<1?'disabled':''}>Wortel (${S.stock.carrots})</button><button class="btn2" id="wX">Sluiten</button></div><span id="wMsg"></span>`;
  $('wPet').onclick=()=>{if(pet)return;pitch=Math.max(pitch,.28);pet={a,t:0,kind:'pet'};h.bond=cl(h.bond+2);a.nuzzle=130;$('wMsg').textContent=pick([`${h.name} snuffelt aan je hand.`,`${h.name} brient tevreden.`,`${h.name} legt zijn hoofd tegen je schouder.`,`${h.name} spitst de oren.`])};
  $('wCar').onclick=()=>{if(S.stock.carrots<1||pet)return;pitch=-.14;pet={a,t:0,kind:'car'};S.stock.carrots--;h.bond=cl(h.bond+8);a.nuzzle=130;$('wMsg').textContent=`${h.name} knabbelt de wortel op. Krak!`;$('wCar').textContent=`Wortel (${S.stock.carrots})`;if(S.stock.carrots<1)$('wCar').disabled=true};
  $('wX').onclick=()=>card.style.display='none'}
 const blocked=(x,z)=>walls.some(w=>x>w[0]-.3&&x<w[2]+.3&&z>w[1]-.3&&z<w[3]+.3)||Math.hypot(x,z)>90;
 let pet=null,spit=null,clock3=0;const isAlp=a=>a.mod.alpaca;
 const HAND=buildHand(R),carrotM=R.mesh((()=>{const c=new Geo();c.add(gCyl(.026,.006,0,-.20,(x,y,z)=>mixc([.93,.42,.08],[.80,.32,.05],(Math.sin(y*190)*.5+.5)*.5),12));for(let i=0;i<7;i++){const a=i/7*6.28;gStrand(c,[Math.cos(a)*.008,0,Math.sin(a)*.008],[Math.cos(a)*.35,1,Math.sin(a)*.35],[Math.cos(a),0,Math.sin(a)],.13,.010,[.22,.48,.14],.5)}return c})());
 const heart=sp=>{if(!sp[2])return;const e_=document.createElement('div');e_.className='heart';e_.textContent='♥';e_.style.left=sp[0]+rnd(-20,20)+'px';e_.style.top=sp[1]+'px';hud.appendChild(e_);setTimeout(()=>e_.remove(),1500)};
 const splat=()=>{const o=document.createElement('div');o.className='splat';o.innerHTML='<i></i><i></i><i></i><i></i><i></i><b>Pfffft! De alpaca spuugt je vol in je smoel!</b>';hud.appendChild(o);setTimeout(()=>o.classList.add('fade'),2600);setTimeout(()=>o.remove(),3600);log('Je bent door de alpaca bespuugd.')};
 const dogP={x:2,z:20,a:0},catP={x:-1.5,z:sz+SL/2+1,a:0};
 loopStart(g,dt=>{
  ph+=dt*.01;
  let f=-mv[1],s=mv[0];if(keys.KeyW||keys.ArrowUp)f=1;if(keys.KeyS||keys.ArrowDown)f=-1;if(keys.KeyA)s=-1;if(keys.KeyD)s=1;if(keys.ArrowLeft)yaw+=.035*dt;if(keys.ArrowRight)yaw-=.035*dt;
  const sp=.075*dt,dx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*sp,dz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*sp;
  if(!blocked(px+dx,pz))px+=dx;if(!blocked(px,pz+dz))pz+=dz;
  const bob=(Math.abs(f)+Math.abs(s))>.1?Math.sin(ph*14)*.04:0;
  const eye=[px,1.65+bob,pz],at=[px-Math.sin(yaw)*Math.cos(pitch),1.65+bob+Math.sin(pitch),pz-Math.cos(yaw)*Math.cos(pitch)];
  const ins=(Math.abs(px)<5&&Math.abs(pz-sz)<SL/2)||B.some(([k,x,z,w,d])=>Math.abs(px-x)<w/2&&Math.abs(pz-z)<d/2);g.amb=(g.amb||1)+((ins?2.7:1)-(g.amb||1))*Math.min(1,.05*dt);env.amb=g.amb;
  R.begin({eye,at,fov:1.05,far:260,shadowR:ins?14:24},env);R.draw(sky,M4.T(px,-30,pz),{unlit:1});R.draw(scene);
  animals.forEach((a,i)=>{if(a.wander){a.tm=(a.tm||0)-dt;if(a.tm<=0){a.graze=!a.graze&&Math.random()<.6;a.tm=(a.graze?240:180)+Math.random()*360;a.turn=(Math.random()-.5)*.006}a.hd=(a.hd||0)+((a.graze?.95:0)-(a.hd||0))*.03*dt;if(!a.graze){const cx=-37,cz=40,ox=a.x-cx,oz=a.z-cz;let tY=a.yaw+(a.turn||0)*dt;if(Math.abs(ox)>6.5||Math.abs(oz)>7.5){const want=Math.atan2(ox,oz);let r=((want-a.yaw+Math.PI*3)%(Math.PI*2))-Math.PI;tY=a.yaw+Math.sign(r)*Math.min(Math.abs(r),.02*dt)}a.yaw=tY;const sp=.0118*dt*(isAlp(a)?.75:1.4)*(a.mod.sc||1);a.ph+=dt*.0118;a.x=Math.max(-46,Math.min(-28,a.x-Math.sin(a.yaw)*sp));a.z=Math.max(30,Math.min(50,a.z-Math.cos(a.yaw)*sp))}}
   const d=Math.hypot(a.x-px,a.z-pz);if(d>70)return;if(!a.wander)a.ph+=dt*.003;else if(a.graze)a.ph+=dt*.002;if(a.nuzzle)a.nuzzle-=dt;
   if(a.ridden){const t=ph*1.0;a.x=10+Math.cos(t)*6.5;a.z=32+Math.sin(t)*4.5;a.yaw=Math.atan2(Math.sin(t)*6.5,-Math.cos(t)*4.5);a.ph+=dt*.0245}
   if(isAlp(a)){if(d<5.5){a.near=(a.near||0)+dt/60;a.yaw+=((Math.atan2(-(px-a.x),-(pz-a.z))-a.yaw+9*Math.PI)%(2*Math.PI)-Math.PI)*.05*dt}else a.near=Math.max(0,(a.near||0)-dt/120);
    if(a.near>3.2&&clock3>(a.cool||0)&&!spit){a.cool=clock3+22;a.near=0;const m=M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw));spit={p:M4.xp(m,[0,1.62,-.82]),t:0}}}
   R.blob(a.x,a.z,.7*(a.mod.sc||1),1.4*(a.mod.sc||1),.25,.07);const bm=drawHorse(R,a.mod,M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw)),{headDown:pet&&pet.a===a?.18:(a.hd||0),look:(()=>{if(d>7||a.ridden)return 0;let r=Math.atan2(-(px-a.x),-(pz-a.z))-a.yaw;r=((r+Math.PI*3)%(Math.PI*2))-Math.PI;return Math.abs(r)<1.6?r*.6:0})(),ears:d<4||(pet&&pet.a===a)?1:0,gait:a.ridden?'trot':a.wander&&!a.graze?'walk':'halt',ph:a.ph,tail:Math.sin(ph*2+i)*.4+(a.nuzzle>0?Math.sin(ph*30)*.5:0),pitch:0});if(a.ridden)R.draw(a.rid,bm);
   const lb=hud.querySelector('#A'+i);place(lb,R.project([a.x,2.7*(a.mod.sc||1),a.z]),d<10)});
  props.forEach(q=>R.draw(q.mesh,q.m));
  clock3+=dt/60;
  if(pet){pet.t+=dt/60;const a=pet.a,T=pet.t,alp=a.mod.alpaca,NM=a.mod.neckM||M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw),M4.S(a.mod.sc||1));
   const fw=[-Math.sin(yaw),0,-Math.cos(yaw)],rt=[Math.cos(yaw),0,-Math.sin(yaw)],sh=V3.a(eye,V3.a(V3.a(V3.k(fw,-.10),V3.k(rt,.30)),[0,-.62,0])),rest=V3.a(eye,V3.a(V3.a(V3.k(fw,.42),V3.k(rt,.18)),[0,-.5,0]));
   const W=pt=>M4.xp(NM,pt),Wn=v=>V3.n(M4.xd(NM,v)),L=M4.xp(M4.ch(M4.T(a.x,0,a.z),M4.RY(a.yaw)),[0,0,0]),sideS=V3.d(V3.s(eye,L),M4.xd(M4.RY(a.yaw),[1,0,0]))>0?1:-1;
   const mo=a.mod,NB2=mo.neckB||NM,fr=mo.rig.HF;let P,N,F,curl=.15;
   if(pet.kind==='car'){P=W(alp?mo.hd(.27,-.06):mo.hd(.70,-.085));N=[0,1,0];F=V3.s(P,eye);curl=.05;
    const out=T<.5?T/.5:T<2.2?1:Math.max(0,1-(T-2.2)/.5),pp=V3.l(rest,P,out*out*(3-2*out));
    drawHand(R,HAND,pp,N,F,curl,sh);if(T<1.9)R.draw(carrotM,M4.ch(frameM(V3.a(pp,[0,.04,0]),[0,1,0],F),M4.T(0,0,.06),M4.S(Math.max(.15,1-Math.max(0,T-.8)*.9)),M4.RX(-1.5)));
    if(T>.6&&T<2&&Math.random()<.08*dt)heart(R.project(V3.a(P,[0,.35,0])));if(T>2.8)pet=null}
   else{// 0-.5 naar het voorhoofd, 3 halen over de neus, dan 3 klopjes op de hals, terug
    const fh0=alp?mo.hd(.04,.15):mo.hd(.17,.082),fh1=alp?mo.hd(.19,.03):mo.hd(.47,.066),nk0=mo.at(alp?[sideS*.095,1.42,-.49]:[sideS*.125,1.90,-.95]),nk1=mo.at(alp?[sideS*.125,1.16,-.43]:[sideS*.185,1.60,-.72]);
    const onF=u=>[W(V3.a(V3.l(fh0,fh1,u),V3.k(fr,.012))),Wn(fr),V3.s(W(fh1),W(fh0))],onN=u=>[M4.xp(NB2,V3.l(nk0,nk1,u)),V3.n(M4.xd(NB2,[sideS,.12,0])),V3.s(M4.xp(NB2,nk1),M4.xp(NB2,nk0))];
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
   if(dl<.35){spit=null;splat()}}
  if(dog){dogP.a+=Math.sin(ph*1.3)*.02*dt;dogP.x+=(px+1.2-dogP.x)*.01*dt;dogP.z+=(pz-1.5-dogP.z)*.01*dt;R.blob(dogP.x,dogP.z,.25,.45,.2,.06);R.draw(dog,M4.ch(M4.T(dogP.x,0,dogP.z),M4.RY(Math.atan2(-(px-dogP.x),-(pz-dogP.z)))))}
  if(cat){R.draw(cat,M4.ch(M4.T(catP.x,1.2,sz+SL/2-.8),M4.RY(.5)))}
  if(prec){const oy=(-(ph*(wx==='sneeuw'?40:260))%12+12)%12;R.draw(prec,M4.T(px,oy-6,pz),{unlit:1,alpha:wx==='sneeuw'?.95:.6});R.draw(prec,M4.T(px,oy+6,pz),{unlit:1,alpha:wx==='sneeuw'?.95:.6})}
  B.forEach(([k,x,z,w,d,h])=>place(hud.querySelector('#B'+k),R.project([x,h+3,z]),Math.hypot(x-px,z-pz)<35));
  place(hud.querySelector('#Bstal'),R.project([0,5.5,sz+SL/2]),Math.hypot(px,pz-(sz+SL/2))<35&&pz>sz+SL/2-1);
  place(hud.querySelector('#Bwei'),R.project([-37,2.5,28]),Math.hypot(px+37,pz-28)<35);
  const inStal=Math.abs(px)<5&&Math.abs(pz-sz)<SL/2;
  $('gHud').textContent=inStal?`In de stal: ${inBox.length} van ${n} boxen bezet`:`${season()} · ${WX[wx]}${night?' · avond':''}`;
 });
}

/* ---------- begaanbare gebouwen ---------- */
function hollow(g,wall,x,z,w,d,h,L,col,door){
 const C=lvlCols(L,col),t=.25,dw=2.4,fl=L===0?[.42,.38,.32]:L>=3?[.62,.56,.5]:[.7,.6,.44];
 g.add(gBox(w,.06,d,fl),M4.T(x,.03,z));
 const wc=(X,Y,Z,n)=>L===1&&Math.floor((Math.abs(n[0])>.5?Z:X)*2.5)%2?sc3(C.wall,.88):C.wall;
 const side=(k,a,b,fixed,alongX)=>{const segs=k===door?[[a,(a+b)/2-dw/2],[(a+b)/2+dw/2,b]]:[[a,b]];
  segs.forEach(([p,q])=>{const len=q-p,c=(p+q)/2;if(len<=0)return;if(alongX){g.add(gBox(len,h,t,wc),M4.T(c,h/2,fixed));wall(p,fixed-t,q,fixed+t)}else{g.add(gBox(t,h,len,wc),M4.T(fixed,h/2,c));wall(fixed-t,p,fixed+t,q)}});
  if(k===door&&h>2.8){const m=(a+b)/2;if(alongX)g.add(gBox(dw,h-2.6,t,wc),M4.T(m,2.6+(h-2.6)/2,fixed));else g.add(gBox(t,h-2.6,dw,wc),M4.T(fixed,2.6+(h-2.6)/2,m))}
  if(L>=1){for(let i=0;i<2;i++){const f=.25+i*.5,c=a+(b-a)*f;if(k===door&&Math.abs(c-(a+b)/2)<dw)continue;if(alongX)g.add(gBox(1.2,.9,t+.04,L===0?[.15,.14,.13]:[.65,.82,.92]),M4.T(c,h*.6,fixed));else g.add(gBox(t+.04,.9,1.2,L===0?[.15,.14,.13]:[.65,.82,.92]),M4.T(fixed,h*.6,c))}}};
 side('n',x-w/2,x+w/2,z-d/2,true);side('s',x-w/2,x+w/2,z+d/2,true);side('w',z-d/2,z+d/2,x-w/2,false);side('e',z-d/2,z+d/2,x+w/2,false);
 gHouse(g,x,z,w,d,h,L,col,{noWalls:true});
 if(L>=2)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(gBox(.2,h,.2,C.trim),M4.T(x+a*w/2,h/2,z+b*d/2)));
 if(L>=2)g.add(gBox(.4,.12,.4,[1,.92,.6]),M4.T(x,h-.1,z));
 const dx=door==='e'?w/2+.6:door==='w'?-w/2-.6:0,dz=door==='s'?d/2+.6:door==='n'?-d/2-.6:0;
 if(L>=3){g.add(gCyl(.3,.25,0,.5,[.75,.35,.3],8),M4.T(x+dx+(dz?1.8:0),0,z+dz+(dx?1.8:0)));g.add(gEll(.35,.3,.35,[.3,.6,.25],8),M4.T(x+dx+(dz?1.8:0),.6,z+dz+(dx?1.8:0)))}
}
function interior(g,props,R,k,x,z,w,d,h,L){
 const wood=[.55,.38,.22],P=(gg,mx,my,mz)=>g.add(gg,M4.T(mx,my,mz));
 if(L===0){for(let i=0;i<6;i++)g.add(gBox(1.6,.08,.2,[.4,.33,.25]),M4.ch(M4.T(x-w/3+hash3(i,x,1)*w*.6,.08,z-d/3+hash3(i,z,2)*d*.6),M4.RY(i)));for(let i=0;i<5;i++)P(gCyl(.12,0,0,.5,[.35,.45,.2],4),x-w/3+hash3(i,3,x)*w*.6,0,z-d/3+hash3(i,4,z)*d*.6);return}
 if(k==='gast'){const beds=BEDS[L];for(let i=0;i<beds;i++){const bx=x-w/2+1.3+(i%2)*(w-2.6),bz=z-d/2+1.4+Math.floor(i/2)*1.6;if(bz>z+d/2-1)break;P(gBox(1.1,.45,2,[.95,.95,.97]),bx,.25,bz);P(gBox(1.1,.1,.6,[.85,.4,.45]),bx,.52,bz+.4);P(gBox(.9,.12,.4,[1,1,1]),bx,.55,bz-.7)}P(gBox(1.2,.75,1.2,wood),x,.38,z);P(gCyl(.08,.2,.75,1.2,[1,.9,.6],8),x,0,z)}
 if(k==='kantine'){P(gBox(3,1.1,.7,wood),x+w/2-2,.55,z-d/2+1);P(gBox(.4,.5,.4,[.2,.2,.22]),x+w/2-1.2,1.35,z-d/2+1);P(gBox(.3,.25,.25,[.85,.15,.12]),x+w/2-2.2,1.25,z-d/2+1);
  const tables=Math.min(4,L+1);for(let i=0;i<tables;i++){const tx=x-w/2+2+(i%2)*3,tz=z-.5+Math.floor(i/2)*2.4;P(gCyl(.55,.55,.7,.75,wood,12),tx,0,tz);P(gCyl(.06,.06,0,.7,[.3,.3,.3],6),tx,0,tz);[[-.9,0],[.9,0]].forEach(([cx,cz])=>{P(gBox(.4,.45,.4,[.85,.3,.25]),tx+cx,.22,tz+cz);if(hash3(i,cx,L)<.2+L*.15){P(gBox(.32,.5,.22,[.25,.4,.75]),tx+cx,.7,tz+cz);P(gEll(.12,.13,.12,[.94,.78,.64],8),tx+cx,1.1,tz+cz)}})}
  if(L>=3)for(let i=0;i<2;i++){const ux=x-w/2-2.2,uz=z-1.5+i*3;P(gCyl(.05,.05,0,2.2,[.5,.5,.5],6),ux,0,uz);P(gCyl(0,1.3,1.8,2.3,[.85,.2,.2],10),ux,0,uz);P(gCyl(.5,.5,.7,.75,WHITE,10),ux,0,uz)}}
 if(k==='schuur'){const n=Math.min(24,Math.ceil(S.stock.hay/4));for(let i=0;i<n;i++)P(gBox(1.1,.55,.7,[.88,.78,.45]),x-w/2+1+(i%4)*1.15,.3+Math.floor(i/12)*.56,z-d/2+.9+Math.floor((i%12)/4)*.75);for(let i=0;i<Math.min(8,Math.ceil(S.stock.oats/5));i++)P(gEll(.3,.4,.3,[.82,.75,.6],8),x+w/2-1,.4,z-d/2+1+i*.7)}
 if(k==='koets'){props.push({mesh:buildCarriage(R),m:M4.ch(M4.T(x,0,z-2.2),M4.RY(0))});if(L>=3)P(gBox(.1,1,.6,[.4,.25,.15]),x-w/2+.3,1.4,z);for(let i=0;i<L;i++)P(gEll(.25,.25,.08,[.35,.22,.12],8),x-w/2+.25,1.6,z-1.5+i*.8)}
 if(k==='kliniek'){[[-1,-1.4],[1,-1.4],[-1,1.4],[1,1.4]].forEach(([a,b])=>P(gCyl(.05,.05,0,1.5,[.7,.72,.75],8),x+a,0,z+b));[-1,1].forEach(a=>g.add(gRod([x+a,1.15,z-1.4],[x+a,1.15,z+1.4],.04,.04,[.7,.72,.75],6)));P(gBox(1.8,1.6,.5,[.88,.9,.92]),x-w/2+1.2,.8,z+d/2-.5);for(let i=0;i<5;i++)P(gCyl(.06,.06,0,.22,[[.8,.3,.3],[.3,.5,.85],[.95,.8,.3]][i%3],8),x-w/2+.5+i*.3,1.6,z+d/2-.5);P(gBox(.8,.9,.5,WHITE),x+w/2-.8,.45,z+d/2-.5)}
 if(k==='hal'){P(gBox(w-1,.05,d-1,[.86,.75,.55]),x,.06,z);[[0,-(d/2-.8),w-1.6,.12],[0,d/2-.8,w-1.6,.12]].forEach(([a,b,l,tt])=>P(gBox(l,.9,tt,wood),x+a,.45,z+b));[-(w/2-.8),w/2-.8].forEach(a=>{for(const [p,q] of [[-(d/2-.8),-1.6],[1.6,d/2-.8]])P(gBox(.12,.9,q-p,wood),x+a,.45,z+(p+q)/2)});
  if(L>=2)for(let i=0;i<3;i++)P(gBox(1.4,1.8,.05,[.75,.88,.95]),x-3+i*3,1.6,z-d/2+.35);
  if(L>=3)for(let r=0;r<3;r++)P(gBox(1.2,.45,d*.5,[.6,.62,.65]),x+w/2-.9-r*.9,.25+r*.45,z+2);
  if(L>=4)for(let i=0;i<4;i++)P(gBox(.5,.15,.5,[1,.95,.7]),x,h-.2,z-d/2+3+i*(d-6)/3);
  [-1,1].forEach(s=>{P(gCyl(.06,.06,0,1.4,WHITE,8),x+s*2,0,z+3);g.add(gRod([x-2,.9,z+3],[x+2,.9,z+3],.06,.06,X=>stripes(X,RED,WHITE,.5),8))})}
}
