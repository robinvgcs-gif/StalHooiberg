/* Stal de Hooiberg — rijspellen: springen, cross-country, buitenrit, dressuur, mennen, draven */

let GM=null;
function horseImg(h){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(horseSVG({...h,age:Math.max(3,h.age)},200));return i}
function gameShell(title,controls,help){
 const d=$('dlg');d.className='dlg wide';
 d.innerHTML=`<h2>${title}</h2><canvas id="cv" aria-label="Spelveld"></canvas><div class="row gctl" style="margin-top:10px">${controls}<button class="btn2" id="gQuit">Opgeven</button></div><p class="note" id="gHud" style="font-weight:700;color:var(--ink)"></p><p class="note">${help}</p>`;
 $('ov').classList.add('on');
 const cv=$('cv'),W=cv.clientWidth,H=cv.clientHeight||280,dpr=Math.min(2,devicePixelRatio||1);
 cv.width=W*dpr;cv.height=H*dpr;const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);
 return {cv,ctx,W,H};
}
function endGame(res){if(!GM)return;SND.noEar();const g=GM;GM=null;g.run=false;(g.off||[]).forEach(f=>f());g.done(res)}
function bindKeys(g,map){const f=e=>{const k=map[e.code];if(k){e.preventDefault();k(e.type==='keydown')}};addEventListener('keydown',f);addEventListener('keyup',f);g.off.push(()=>{removeEventListener('keydown',f);removeEventListener('keyup',f)})}
function loopStart(g,step){g.last=performance.now();const tick=now=>{if(!g.run||GM!==g)return;const dt=Math.max(0,Math.min(2.5,(now-g.last)/16.67));g.last=now;step(dt);if(g.R&&g.R.flush)g.R.flush();if(g.run&&GM===g)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function quitBtn(g){$('gQuit').onclick=()=>endGame({quit:true})}
function sky(ctx,W,H,a,b){const s=ctx.createLinearGradient(0,0,0,H);s.addColorStop(0,a);s.addColorStop(1,b);ctx.fillStyle=s;ctx.fillRect(0,0,W,H)}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h)}

/* ---------- springen, cross-country en buitenrit (zijaanzicht) ---------- */
function playJump(o,done){
 const h=o.horse,k=o.cls||0,mode=o.mode;
 const title=mode==='hack'?`Buitenrit met ${esc(h.name)}`:mode==='cross'?`Cross-country klasse ${CLASSES[k]}`:`Springen klasse ${CLASSES[k]}`;
 const help=mode==='cross'?'Tik op Springen vlak voor elke hindernis. Over sloten moet je springen, door het water niet. Met Tempo ga je sneller (minder tijdfouten), maar je paard wordt sneller moe.':'Tik op het veld, op Springen of druk op de spatiebalk vlak voor een hindernis. Brede hindernissen (oxers) moet je iets eerder nemen.';
 const {cv,ctx,W,H}=gameShell(title,`<button class="btn" id="gJump" style="flex:2">Springen</button>${mode==='cross'?'<button class="btn2" id="gTempo">Tempo: rustig</button>':''}`,help);
 const g={run:true,off:[],done};GM=g;quitBtn(g);
 const img=horseImg(h),skill=mode==='hack'?Math.max(h.sk.spr,h.sk.cross):h.sk[mode==='cross'?'cross':'spr'];
 const G=.55,ground=H-46;
 let stam=h.energy;
 const cap=()=>20+skill*.7+h.bond*.12+stam*.1+(S.prof==='ruiter'?6:0);
 const hb=[[26,40],[36,52],[48,64],[58,76]][k];
 const obs=[];let x=560;
 const N=mode==='hack'?8:mode==='cross'?12:(k===0?8:10);
 for(let i=0;i<N;i++){
  x+=mode==='cross'?300+R(160):270+R(110);
  let t,hh,w;
  if(mode==='hack'){t='log';hh=18+R(14);w=22}
  else if(mode==='spr'){t=pick(['vert','vert','oxer','triple']);hh=hb[0]+R(hb[1]-hb[0]);w=t==='vert'?10:t==='oxer'?34:48;if(t!=='vert')hh-=4}
  else{t=pick(['log','hedge','ditch','water','table','log','hedge']);hh=t==='ditch'||t==='water'?0:hb[0]-4+R(hb[1]-hb[0]);w={log:22,hedge:30,ditch:46,water:120,table:42}[t]}
  obs.push({x,t,h:hh,w,hit:false,done:false});
 }
 const apples=mode==='hack'?Array.from({length:12},()=>({x:500+R(x),y:60+R(50),got:false})):[];
 const end=x+420;
 let cam=0,y=0,vy=0,air=false,fr=0,faults=0,got=0,fast=false,splash=0,stumble=0,drops=[];
 const base=mode==='cross'?4.3+h.sk.cross*.012:mode==='spr'?4.2+k*.25:4;
 const optFrames=end/(base*1.12);
 const jump=()=>{if(!air&&g.run&&stumble<=0){vy=Math.sqrt(2*G*cap());air=true}};
 cv.addEventListener('pointerdown',jump);$('gJump').onclick=jump;
 if(mode==='cross')$('gTempo').onclick=e=>{fast=!fast;e.target.textContent='Tempo: '+(fast?'vlot':'rustig')};
 bindKeys(g,{Space:d=>d&&jump(),ArrowUp:d=>d&&jump()});
 const trees=Array.from({length:8},(_,i)=>({x:i*190+R(80),s:.7+Math.random()*.6}));
 loopStart(g,dt=>{
  fr+=dt;
  const v=base*(fast?1.3:1)*(splash>0?.5:1)*(stumble>0?.35:1)*(.72+stam/360);
  cam+=v*dt;
  if(mode!=='spr')stam=Math.max(5,stam-dt*(mode==='cross'?(fast?.06:.035):.02));
  if(air){y+=vy*dt;vy-=G*dt;if(y<=0){y=0;vy=0;air=false}}
  splash=Math.max(0,splash-dt);stumble=Math.max(0,stumble-dt);
  const a1=cam+88,a2=cam+150;
  for(const o of obs){
   if(o.done)continue;
   if(o.x<a2&&o.x+o.w>a1){
    if(o.t==='water'){if(y<1)splash=8}
    else if(o.t==='ditch'){if(y<1&&!o.hit){o.hit=true;faults+=20;stumble=45}}
    else if(y<o.h-2&&!o.hit){o.hit=true;if(mode==='spr')faults+=4;else if(mode==='cross'){faults+=20;stumble=40}else faults++;
     if(mode==='spr')drops.push({x:o.x+o.w/2,y:o.h,vy:0,r:0})}
   }
   if(o.x+o.w<a1)o.done=true;
  }
  for(const a of apples)if(!a.got&&Math.abs(a.x-(cam+120))<34&&Math.abs(a.y-y-40)<38){a.got=true;got++}
  drops.forEach(d=>{d.vy+=.5*dt;d.y=Math.max(4,d.y-d.vy*dt);d.r=Math.min(.5,d.r+.03*dt)});
  // tekenen
  if(mode==='spr')sky(ctx,W,H,'#9fd3ee','#e7f5fb');else sky(ctx,W,H,'#8fd0f0','#e4f5fb');
  ctx.fillStyle=mode==='spr'?'#9fcf6a':'#8cc15a';ctx.beginPath();ctx.moveTo(0,ground-54);for(let i=0;i<=W;i+=20)ctx.lineTo(i,ground-54-16*Math.sin((i+cam*.3)/90));ctx.lineTo(W,ground);ctx.lineTo(0,ground);ctx.fill();
  if(mode==='spr'){ctx.fillStyle='#f4ead2';ctx.fillRect(0,ground-64,W,14);const off=(cam*.6)%120;for(let i=-off;i<W;i+=120){ctx.fillStyle=['#d33b2c','#2f6fd1','#1f9a6a'][Math.abs(Math.floor((i+cam*.6)/120))%3];ctx.fillRect(i,ground-64,70,14)}
   ctx.fillStyle='#7d8892';for(let i=-((cam*.3)%60);i<W;i+=60){ctx.beginPath();ctx.arc(i+20,ground-80,8,0,7);ctx.fill()}}
  else trees.forEach(t=>{const tx=((t.x-cam*.6)%(W+300)+W+300)%(W+300)-150;ctx.fillStyle='#6b4226';ctx.fillRect(tx-4,ground-60-40*t.s,8,40*t.s+10);ctx.fillStyle='#3f7d2c';ctx.beginPath();ctx.arc(tx,ground-70-40*t.s,26*t.s,0,7);ctx.fill()});
  ctx.fillStyle=mode==='spr'?'#d9b679':'#7cbf4a';ctx.fillRect(0,ground,W,H-ground);
  for(const o of obs){const sx=o.x-cam;if(sx<-140||sx>W+60)continue;drawObs(ctx,o,sx,ground,mode)}
  drops.forEach(d=>{const sx=d.x-cam;ctx.save();ctx.translate(sx,ground-d.y);ctx.rotate(d.r);ctx.fillStyle='#d33b2c';ctx.fillRect(-18,-3,36,6);ctx.restore()});
  for(const a of apples){if(a.got)continue;const sx=a.x-cam;if(sx<-20||sx>W+20)continue;ctx.fillStyle='#d9352b';ctx.beginPath();ctx.arc(sx,ground-a.y,9,0,7);ctx.fill();ctx.fillStyle='#3f7d2c';ctx.fillRect(sx-1,ground-a.y-15,3,7)}
  if(splash>0){ctx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(120+R(50),ground-4-R(16),3,0,7);ctx.fill()}}
  const bob=air?0:Math.abs(Math.sin(fr*.35))*4,tilt=air?Math.max(-.32,Math.min(.32,-vy*.035)):stumble>0?.18:0;
  ctx.save();ctx.translate(120,ground-y-bob-48);ctx.rotate(tilt);if(img.complete)ctx.drawImage(img,-62,-48,124,108);ctx.restore();
  const passed=obs.filter(o=>o.done).length,secs=fr/60;
  $('gHud').textContent=mode==='hack'?`Appels: ${got} · stammen geraakt: ${faults}`:mode==='spr'?`Fouten: ${faults} · hindernis ${passed}/${N}`:`Strafpunten: ${faults} · tijd ${secs.toFixed(1)} s (norm ${(optFrames/60).toFixed(0)} s) · energie ${Math.round(stam)}`;
  if(cam>end-200){
   const tp=mode==='cross'?Math.max(0,Math.round((fr-optFrames)/60*.4*10)/10):0;
   endGame({faults,pen:faults+tp,timePen:tp,got,time:secs,energyLeft:stam});
  }
 });
}
function drawObs(ctx,o,sx,gy,mode){
 const rail=(x,hh,w,c)=>{ctx.fillStyle=c;ctx.fillRect(x,gy-hh,w,5)};
 const stand=(x,hh)=>{ctx.fillStyle='#fff';ctx.fillRect(x-3,gy-hh-16,6,hh+16);ctx.fillStyle='#2f6fd1';ctx.fillRect(x-3,gy-hh-16,6,6)};
 if(o.t==='vert'||o.t==='oxer'){const bars=[o.h,o.h*.66,o.h*.33];[0,o.t==='oxer'?o.w:null].forEach(dx=>{if(dx===null)return;stand(sx+dx-6,o.h);stand(sx+dx+12,o.h);bars.forEach((b,i)=>{if(o.hit&&i===0&&dx===0)return;rail(sx+dx-8,b,26,i%2?'#fff':'#d33b2c')})})}
 else if(o.t==='triple'){[[0,.6],[o.w/2,.8],[o.w,1]].forEach(([dx,f],j)=>{stand(sx+dx-6,o.h*f);stand(sx+dx+12,o.h*f);if(!(o.hit&&j===2))rail(sx+dx-8,o.h*f,26,j%2?'#fff':'#d33b2c')})}
 else if(o.t==='log'){ctx.fillStyle='#7a4d2c';rr(ctx,sx,gy-o.h,o.w,o.h,6);ctx.fill();ctx.fillStyle='#c8955c';ctx.beginPath();ctx.ellipse(sx+o.w,gy-o.h/2,5,o.h/2,0,0,7);ctx.fill();ctx.strokeStyle='#8a5a34';ctx.beginPath();ctx.ellipse(sx+o.w,gy-o.h/2,2.5,o.h/4,0,0,7);ctx.stroke()}
 else if(o.t==='hedge'){ctx.fillStyle='#8a5a34';ctx.fillRect(sx,gy-o.h*.45,o.w,o.h*.45);ctx.fillStyle='#3f7d2c';for(let i=0;i<=o.w;i+=8){ctx.beginPath();ctx.arc(sx+i,gy-o.h+8,8,0,7);ctx.fill()}ctx.fillRect(sx,gy-o.h+8,o.w,o.h*.5)}
 else if(o.t==='table'){ctx.fillStyle='#9a6a40';ctx.beginPath();ctx.moveTo(sx,gy);ctx.lineTo(sx+6,gy-o.h);ctx.lineTo(sx+o.w,gy-o.h);ctx.lineTo(sx+o.w,gy);ctx.fill();ctx.fillStyle='#7a4d2c';ctx.fillRect(sx+4,gy-o.h,o.w-4,5)}
 else if(o.t==='ditch'){ctx.fillStyle='#4a3326';ctx.fillRect(sx,gy,o.w,16);ctx.fillStyle='#5cb3e0';ctx.fillRect(sx+3,gy+9,o.w-6,6)}
 else if(o.t==='water'){ctx.fillStyle='#5cb3e0';ctx.fillRect(sx,gy-2,o.w,14);ctx.strokeStyle='#fff';ctx.beginPath();for(let i=8;i<o.w;i+=20){ctx.moveTo(sx+i,gy+4);ctx.quadraticCurveTo(sx+i+5,gy,sx+i+10,gy+4)}ctx.stroke()}
 if(mode==='cross'&&o.t!=='water'){ctx.fillStyle='#d33b2c';ctx.fillRect(sx+o.w+4,gy-o.h-30,2,30);ctx.beginPath();ctx.moveTo(sx+o.w+6,gy-o.h-30);ctx.lineTo(sx+o.w+18,gy-o.h-25);ctx.lineTo(sx+o.w+6,gy-o.h-20);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(sx-6,gy-o.h-30,2,30);ctx.beginPath();ctx.moveTo(sx-4,gy-o.h-30);ctx.lineTo(sx+8,gy-o.h-25);ctx.lineTo(sx-4,gy-o.h-20);ctx.fill()}
}

/* ---------- dressuur (bovenaanzicht) ---------- */
function playDres(o,done){
 const h=o.horse,k=o.cls||0;
 const gaits=['Stap','Draf','Galop','Halt'];
 const {cv,ctx,W,H}=gameShell(`Dressuurproef klasse ${CLASSES[k]}`,gaits.map((x,i)=>`<button class="btn" data-gait="${x}" style="flex:1">${x}</button>`).join(''),'Bij elke letter verschijnt een opdracht. Druk op de juiste gang op het moment dat de ring om je paard sluit. Sneltoetsen: 1 Stap, 2 Draf, 3 Galop, 4 Halt.');
 const g={run:true,off:[],done};GM=g;quitBtn(g);
 const pad=24,aw=W-pad*2,ah=Math.min(H-86,aw/2),ax=pad,ay=18,X=m=>ax+m/60*aw,Y=m=>ay+m/20*ah;
 const wp=[[0,10],[30,10,'Halt','Bij X: halt en groeten'],[58,10,'Draf','Bij C: aandraven, rechterhand'],[54,1.5],[30,1.5,'Galop','Bij B: aangaloperen'],[6,1.5],[1.5,6],[1.5,14],[6,18.5,'Draf','Bij K: overgang naar draf'],[30,18.5,'Stap','Bij E: middenstap'],[54,18.5,'Draf','Bij H: aandraven'],[58.5,14],[58.5,6],[54,1.5,'Galop','Bij M: aangaloperen'],[30,1.5],[6,1.5,'Draf','Bij F: overgang naar draf'],[1.5,10],[30,10,'Halt','Bij X: halt en groeten']];
 const speed=[8,8.4,9,9.6][k];
 let t=0,segs=[],tt=1.2;
 for(let i=1;i<wp.length;i++){const a=wp[i-1],b=wp[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,t0:tt,t1:tt+len/speed});tt+=len/speed;if(b[2]==='Halt')tt+=1.4}
 const cues=[];segs.forEach(s=>{if(s.b[2])cues.push({gait:s.b[2],txt:s.b[3],at:s.t1,score:null,fb:''})});
 const total=tt+1.5;let cur='Draf',fb='',fbT=0;
 const press=gt=>{if(!g.run)return;const c=cues.find(c=>c.score===null&&t>c.at-1.1);if(!c){fb='Te vroeg!';fbT=1;return}
  const d=Math.abs(t-c.at);if(gt!==c.gait){c.score=4;fb='Verkeerde gang (4)'}else{c.score=d<.15?10:d<.3?8.5:d<.5?7:5.5;fb=(c.score>=8.5?'Prachtig! ':'Goed. ')+'('+String(c.score).replace('.',',')+')'};cur=gt;fbT=1.2};
 document.querySelectorAll('[data-gait]').forEach(b=>b.onclick=()=>press(b.dataset.gait));
 bindKeys(g,{Digit1:d=>d&&press('Stap'),Digit2:d=>d&&press('Draf'),Digit3:d=>d&&press('Galop'),Digit4:d=>d&&press('Halt')});
 const pos=()=>{for(const s of segs){if(t<s.t0)return {x:s.a[0],y:s.a[1],dx:s.b[0]-s.a[0],dy:s.b[1]-s.a[1]};if(t<=s.t1){const f=(t-s.t0)/(s.t1-s.t0);return {x:s.a[0]+(s.b[0]-s.a[0])*f,y:s.a[1]+(s.b[1]-s.a[1])*f,dx:s.b[0]-s.a[0],dy:s.b[1]-s.a[1]}}}const s=segs[segs.length-1];return {x:s.b[0],y:s.b[1],dx:1,dy:0}};
 const coat=COATS[h.coat]||COATS.bruin;
 loopStart(g,dt=>{
  t+=dt/60;fbT=Math.max(0,fbT-dt/60);
  cues.forEach(c=>{if(c.score===null&&t>c.at+.6){c.score=2;fb='Gemist (2)';fbT=1.2;cur=c.gait}});
  ctx.fillStyle='#7cbf4a';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#e8d2a0';ctx.fillRect(ax,ay,aw,ah);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(ax,ay,aw,ah);
  ctx.fillStyle='#2a1d12';ctx.font='600 13px Fredoka, sans-serif';ctx.textAlign='center';
  [['A',0,10],['K',6,20],['E',30,20],['H',54,20],['C',60,10],['M',54,0],['B',30,0],['F',6,0]].forEach(([l,mx,my])=>{const px=X(mx)+(mx===0?-12:mx===60?12:0),py=Y(my)+(my===0?-6:my===20?16:5);ctx.fillText(l,px,py)});
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(X(30),Y(10),3,0,7);ctx.fill();
  const p=pos(),hx=X(p.x),hy=Y(p.y);
  const next=cues.find(c=>c.score===null);
  if(next&&t>next.at-2.4){const r=10+Math.max(0,(next.at-t))*34;ctx.strokeStyle=Math.abs(next.at-t)<.15?'#1f9a6a':'#a8332a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(hx,hy,r,0,7);ctx.stroke()}
  ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.atan2(p.dy*ah/20,p.dx*aw/60));ctx.scale(1.6,1.6);ctx.fillStyle=coat[1];ctx.beginPath();ctx.ellipse(0,0,11,5,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(12,0,5,3,0,0,7);ctx.fill();ctx.fillStyle=coat[2];ctx.fillRect(-14,-1,4,2);ctx.fillStyle='#1b2a4a';ctx.beginPath();ctx.arc(-1,0,4,0,7);ctx.fill();ctx.restore();
  ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font='600 16px Fredoka, sans-serif';
  const by=ay+ah+26;ctx.fillText(next&&t>next.at-2.4?'Opdracht: '+next.txt:'Rijdt in '+cur.toLowerCase(),12,by);
  if(fbT>0){ctx.fillStyle='#ffe27a';ctx.fillText(fb,12,by+22)}
  const done=cues.filter(c=>c.score!==null);
  $('gHud').textContent=`Onderdeel ${done.length}/${cues.length} · gemiddeld ${(done.reduce((a,c)=>a+c.score,0)/(done.length||1)).toFixed(1).replace('.',',')}`;
  if(t>total){const tech=cues.reduce((a,c)=>a+(c.score??2),0)/cues.length*10;const qual=Math.min(92,42+h.sk.dres*.4+h.bond*.08+h.energy*.04);endGame({pct:Math.round((tech*.55+qual*.45)*10)/10,tech})}
 });
}

/* ---------- mennen (bovenaanzicht) ---------- */
function playMen(o,done){
 const h=o.horse,k=o.cls||0;
 const {cv,ctx,W,H}=gameShell(`Mennen klasse ${CLASSES[k]}`,'<button class="btn" id="mL" style="flex:1">◀ Links</button><button class="btn" id="mR" style="flex:1">Rechts ▶</button>','Stuur je menwagen door de genummerde poortjes. Een geraakte pion kost 3 strafpunten, een gemiste poort 5. Houd de knoppen ingedrukt, sleep op het veld of gebruik de pijltjestoetsen. Scherp sturen kost tijd.');
 const g={run:true,off:[],done};GM=g;quitBtn(g);
 const N=10+k*2,gw=[118,102,88,76][k],gap=230-k*12,margin=Math.max(60,W*.12);
 const gates=Array.from({length:N},(_,i)=>({y:320+i*gap,x:margin+Math.random()*(W-margin*2),hit:null}));
 const end=gates[N-1].y+260,vF=2.3+h.sk.men*.028,vs=2.6+h.bond*.02+h.sk.men*.01;
 let wy=0,x=W/2,steer=0,inL=0,inR=0,drag=null,fr=0,pen=0,cones=[];
 const hold=(id,set)=>{const b=$(id);const on=e=>{e.preventDefault();set(1)},off=()=>set(0);b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)};
 hold('mL',v=>inL=v);hold('mR',v=>inR=v);
 bindKeys(g,{ArrowLeft:d=>inL=d?1:0,ArrowRight:d=>inR=d?1:0});
 cv.addEventListener('pointerdown',e=>{drag=e.offsetX});cv.addEventListener('pointermove',e=>{if(drag!==null)drag=e.offsetX});addEventListener('pointerup',()=>drag=null);
 const coat=COATS[h.coat]||COATS.bruin,optF=end/vF,cy=H-70;
 loopStart(g,dt=>{
  fr+=dt;
  let want=inR-inL;if(drag!==null)want=Math.max(-1,Math.min(1,(drag-x)/40));
  steer+=(want-steer)*Math.min(1,.18*dt);
  x=Math.max(20,Math.min(W-20,x+steer*vs*dt));
  const prev=wy;wy+=vF*(1-.32*Math.abs(steer))*dt;
  for(const gt of gates){if(gt.hit===null&&prev<gt.y&&wy>=gt.y){const d=Math.abs(x-gt.x),half=gw/2;if(d<half-14)gt.hit=0;else if(d<half+12){gt.hit=3;pen+=3;cones.push(gt)}else{gt.hit=5;pen+=5}}}
  ctx.fillStyle='#7cbf4a';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;for(let yy=(wy%40);yy<H;yy+=40){ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(W,yy+10);ctx.stroke()}
  for(let i=0;i<N;i++){const gt=gates[i],sy=cy-(gt.y-wy);if(sy<-30||sy>H+30)continue;
   [gt.x-gw/2,gt.x+gw/2].forEach((cx,j)=>{ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.moveTo(cx-9,sy+8);ctx.lineTo(cx,sy-10);ctx.lineTo(cx+9,sy+8);ctx.fill();const fall=gt.hit===3&&Math.abs(x-cx)<20;ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.arc(cx+(fall?10:0),sy+(fall?10:-12),5,0,7);ctx.fill()});
   ctx.fillStyle=gt.hit===null?'#fff':gt.hit===0?'#bdf5c9':'#ffb0a0';ctx.font='600 14px Fredoka, sans-serif';ctx.textAlign='center';ctx.fillText(String(i+1),gt.x,sy+4)}
  const fsy=cy-(end-200-wy);if(fsy>-10&&fsy<H){ctx.fillStyle='#fff';ctx.fillRect(0,fsy,W,6);ctx.fillStyle='#2a1d12';ctx.fillText('FINISH',W/2,fsy-6)}
  ctx.save();ctx.translate(x,cy);ctx.rotate(steer*.35);
  ctx.fillStyle='#2a2019';rr(ctx,-14,14,28,30,4);ctx.fill();ctx.fillStyle='#111';[[-17,18],[13,18],[-17,36],[13,36]].forEach(([a,b])=>ctx.fillRect(a,b,4,10));
  ctx.strokeStyle='#4a3326';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,14);ctx.lineTo(-6,-6);ctx.moveTo(6,14);ctx.lineTo(6,-6);ctx.stroke();
  ctx.fillStyle=coat[1];ctx.beginPath();ctx.ellipse(0,-12,7,15,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,-30,4,7,0,0,7);ctx.fill();ctx.fillStyle=coat[2];ctx.fillRect(-1.5,-26,3,12);
  ctx.fillStyle='#1b2a4a';ctx.beginPath();ctx.arc(0,28,6,0,7);ctx.fill();ctx.restore();
  const secs=fr/60;$('gHud').textContent=`Strafpunten: ${pen} · tijd ${secs.toFixed(1)} s (norm ${(optF/60).toFixed(0)} s)`;
  if(wy>end-120){const tp=Math.max(0,Math.round((fr-optF)/60*.5*10)/10);endGame({pen:pen+tp,cone:pen,timePen:tp,time:secs})}
 });
}

/* ---------- draven (zijaanzicht, race) ---------- */
function playDraf(o,done){
 const h=o.horse,k=o.cls||0;
 const {cv,ctx,W,H}=gameShell(`Drafkoers klasse ${CLASSES[k]}`,'<button class="btn" id="dTap" style="flex:3">Aanmoedigen</button>','Tik op Aanmoedigen (of de spatiebalk) precies als de ring groen oplicht, op het ritme van de draf. Te vaak of uit de maat tikken laat je paard in galop springen: drie keer galop is diskwalificatie.');
 const g={run:true,off:[],done};GM=g;quitBtn(g);
 const D=5200,trot=BREEDS.map((b,i)=>i).filter(i=>/draver/.test(BREEDS[i].n));
 const npc=Array.from({length:5},(_,i)=>{const b=pick(trot);return {x:0,v:0,base:[4.5,4.9,5.3,5.7][k]+(Math.random()*.6-.3),img:horseImg({b,coat:pick(BREEDS[b].c),mk:{face:R(3),legs:R(3)},age:5}),lane:i<2?i:i+1,col:['#d33b2c','#2f6fd1','#1f9a6a','#7b3fb3','#e08a1e'][i],fin:null}});
 const me={x:0,v:0,lane:2,img:horseImg(h),col:'#f0b93a',fin:null};
 const vb=3.1+h.sk.draf*.032+h.energy*.004+h.bond*.004;
 let fr=0,boost=0,strain=0,gal=0,galT=0,beat=48,order=[],fb='',fbT=0,dq=false;
 const tap=()=>{if(!g.run||me.fin)return;const ph=(fr%beat)/beat,d=Math.min(ph,1-ph);if(galT>0){strain+=.6;return}
  if(d<.13){boost=Math.min(2.3,boost+.55);fb='In de maat!';strain=Math.max(0,strain-.3)}else{strain+=1;fb='Uit de maat';if(strain>=2.6){gal++;galT=80;strain=0;fb='GALOP!'}}fbT=40};
 $('dTap').onclick=tap;cv.addEventListener('pointerdown',tap);bindKeys(g,{Space:d=>d&&tap()});
 loopStart(g,dt=>{
  fr+=dt;fbT=Math.max(0,fbT-dt);galT=Math.max(0,galT-dt);strain=Math.max(0,strain-.012*dt);boost*=Math.pow(.985,dt);
  if(gal>=3&&!dq){dq=true;me.fin=999}
  me.v=galT>0||dq?vb*.4:vb+boost;if(!me.fin){me.x+=me.v*dt;if(me.x>=D){me.fin=fr;order.push(me)}}
  npc.forEach(n=>{const surge=n.x>D*.7?.5*Math.random():0;n.v=n.base+Math.sin(fr*.02+n.lane)*.3+surge;if(!n.fin){n.x+=n.v*dt;if(n.x>=D){n.fin=fr;order.push(n)}}});
  const cam=me.x-140,top=70,lh=(H-top-20)/6;
  sky(ctx,W,H,'#8fd0f0','#e4f5fb');
  ctx.fillStyle='#9aa0a6';ctx.fillRect(0,top-50,W,40);ctx.fillStyle='#2f6fd1';ctx.fillRect(0,top-56,W,8);
  for(let i=-((cam*.5)%14);i<W;i+=14){ctx.fillStyle=['#d33b2c','#f0b93a','#fff','#1f9a6a'][Math.abs(Math.floor((i+cam*.5)/14))%4];ctx.beginPath();ctx.arc(i,top-26-(i%28?0:8),4,0,7);ctx.fill()}
  ctx.fillStyle='#b5835a';ctx.fillRect(0,top-6,W,H-top);ctx.fillStyle='#fff';ctx.fillRect(0,top-8,W,3);ctx.fillRect(0,H-12,W,3);
  ctx.strokeStyle='rgba(255,255,255,.25)';for(let l=1;l<6;l++){ctx.beginPath();ctx.moveTo(0,top+l*lh);ctx.lineTo(W,top+l*lh);ctx.stroke()}
  for(let m=0;m<=D;m+=400){const sx=m-cam;if(sx>-20&&sx<W+20){ctx.fillStyle='#fff';ctx.fillRect(sx,top-14,3,10);ctx.font='11px Nunito';ctx.fillText(Math.round((D-m)/D*2100)+'m',sx+4,top-4)}}
  const fx=D+100-cam;if(fx<W+10){ctx.fillStyle='#fff';ctx.fillRect(fx,top-6,6,H-top);ctx.fillStyle='#d33b2c';ctx.fillRect(fx-2,top-40,10,34)}
  [...npc,me].sort((a,b)=>a.lane-b.lane).forEach(r=>{const sx=r.x-cam+100,sy=top+r.lane*lh+lh*.85;if(sx<-120||sx>W+60)return;const bob=Math.abs(Math.sin(fr*.4+r.lane))*3;
   ctx.strokeStyle='#333';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx-58,sy-10,10,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(sx-58,sy-12);ctx.lineTo(sx-20,sy-34);ctx.stroke();
   ctx.fillStyle=r.col;ctx.beginPath();ctx.arc(sx-60,sy-36,8,0,7);ctx.fill();ctx.fillRect(sx-66,sy-30,12,14);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sx-58,sy-44,5,0,7);ctx.fill();
   if(r.img.complete)ctx.drawImage(r.img,sx-36,sy-58-bob,76,66);
   if(r===me){ctx.fillStyle='#f0b93a';ctx.beginPath();ctx.moveTo(sx,sy-66);ctx.lineTo(sx+6,sy-76);ctx.lineTo(sx-6,sy-76);ctx.fill()}});
  const ph=(fr%beat)/beat,d=Math.min(ph,1-ph),r=10+d*36;
  ctx.lineWidth=4;ctx.strokeStyle=d<.13?'#1f9a6a':'#fff';ctx.beginPath();ctx.arc(W-38,34,r*.6,0,7);ctx.stroke();ctx.fillStyle='#2a1d12';ctx.beginPath();ctx.arc(W-38,34,7,0,7);ctx.fill();
  if(galT>0||fbT>0){ctx.font='600 18px Fredoka, sans-serif';ctx.fillStyle=galT>0?'#d33b2c':'#2a1d12';ctx.textAlign='left';ctx.fillText(galT>0?'GALOP! Even inhouden…':fb,12,28)}
  const place=1+npc.filter(n=>n.x>me.x).length;
  $('gHud').textContent=dq?'Gediskwalificeerd: te vaak in galop':`Positie ${place} van 6 · galop ${gal}/3 · nog ${Math.max(0,Math.round((D-me.x)/D*2100))} m`;
  if(dq)endGame({place:7,dq:true,gal});else if(order.includes(me))endGame({place:order.indexOf(me)+1,dq:false,gal});
 });
}
