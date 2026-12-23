/* Stal de Hooiberg — 3D: rijspellen en de behandelruimte */

let HAS3D=null;
function has3D(){if(HAS3D===null){try{const c=document.createElement('canvas');HAS3D=!!(c.getContext('webgl'));}catch(e){HAS3D=false}}return HAS3D}
function shell3D(title,controls,help,tall){
 const d=$('dlg');d.className='dlg wide g3';
 d.innerHTML=`<h2>${title}</h2><div class="stage"><canvas id="cv3"></canvas><div id="hud3" class="hud3"></div></div><div class="row gctl" style="margin-top:10px">${controls}<button class="btn2" id="gQuit">Opgeven</button><button class="btn2 sndb" data-kort="1" style="flex:0 0 52px"></button></div><p class="note" id="gHud" style="font-weight:700;color:var(--ink)"></p><p class="note">${help}</p>`;
 $('ov').classList.add('on');d.scrollTop=0;d.querySelectorAll('.sndb').forEach(SND.label);
 if(tall)$('cv3').style.height='min(64vh,520px)';
 const cv=$('cv3'),R=Renderer3D(cv);
 return {cv,R,hud:$('hud3')};
}
function end3(g,res){if(GM!==g)return;try{g.R.gl.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}endGame(res)}
function hudLabel(hud,id,html,cls){let e=hud.querySelector('#'+id);if(!e){e=document.createElement('div');e.id=id;e.className='hl '+(cls||'');hud.appendChild(e)}if(html!==undefined&&e._h!==html){e.innerHTML=html;e._h=html}return e}
function place(e,p,show=true){if(!p[2]||!show){e.style.display='none';return}e.style.display='';e.style.transform=`translate(${p[0]}px,${p[1]}px) translate(-50%,-50%)`}
const lerp=(a,b,t)=>a+(b-a)*t;
function camLerp(c,eye,at,t){if(!c.eye){c.eye=eye;c.at=at;return c}c.eye=V3.l(c.eye,eye,t);c.at=V3.l(c.at,at,t);return c}

/* ---------- gedeelde decors ---------- */
function outdoor(R,len,o={}){
 const g=new Geo(),half=len/2+80,trackW=o.trackW||7;
 const hf=(x,z)=>{const ax=Math.abs(x);if(ax<trackW+4)return 0;return (ax-trackW-4)*.06*(1+noise3(x*.03,0,z*.03))+Math.sin(z*.05+x*.02)*.6*Math.min(1,(ax-trackW-4)/10)};
 g.add(gPlane(260,len+200,52,Math.round((len+200)/6),hf,(x,y,z)=>{const ax=Math.abs(x);if(ax<trackW)return o.sand?mixc([.84,.72,.5],[.9,.8,.6],noise3(x*.4,0,z*.4)):mixc([.4,.62,.26],[.48,.7,.3],noise3(x*.3,0,z*.3)+(Math.floor(z/6)%2?.12:0));return mixc([.33,.56,.22],[.52,.72,.3],noise3(x*.08,y,z*.08))}),M4.T(0,0,-len/2+40));
 if(GFX!=='laag')g.add(gGrass(Math.round(len*14),(u,v)=>{const sd=u<.5?-1:1,x=sd*(trackW+.6+Math.pow((u*2)%1,1.6)*34),z=40-v*(len+70);return [x,z,hf(x,z)]}));
 for(let i=0;i<Math.round(len/9);i++){const side=i%2?1:-1,z=-i*9+20-hash3(i,1,2)*6,x=side*(trackW+6+hash3(i,2,3)*30);g.add(gTree(x,z,.9+hash3(i,3,4)*.7,hash3(i,4,5)<.35?1:0))}
 for(let i=0;i<5;i++)g.add(gCloud(-120+i*60,50+hash3(i,9,9)*20,-len*.6-60-i*30,7+hash3(i,7,7)*5));
 if(o.fence){g.add(gFenceLine([-trackW-.5,0,30],[-trackW-.5,0,-len-30],1.1,[.96,.96,.96],2,3));g.add(gFenceLine([trackW+.5,0,30],[trackW+.5,0,-len-30],1.1,[.96,.96,.96],2,3))}
 if(o.mill)g.add(windmill(-60,-len*.55));
 return {sky:R.mesh(skyDome([.3,.52,.88],[.82,.9,.97])),ground:R.mesh(g)};
}
function windmill(x,z){const g=new Geo();g.add(gCyl(3.5,2.2,0,12,[.45,.36,.3],10),M4.T(x,0,z));g.add(gCyl(2.6,0,0,3.5,[.3,.25,.22],10),M4.T(x,12,z));
 for(let i=0;i<4;i++)g.add(gBox(.8,9,.15,[.9,.88,.82]),M4.ch(M4.T(x,13,z+2.7),M4.RZ(i*Math.PI/2+.4),M4.T(0,4.6,0)));return g}
function stripes(x,c1,c2,w=.4){return Math.floor((x+10)/w)%2?c1:c2}
const RED=[.82,.16,.13],WHITE=[.97,.97,.95],BLUE=[.18,.4,.82];

/* ---------- springen / cross / buitenrit ---------- */
function play3DJump(o,done){
 const h=o.horse,k=o.cls||0,mode=o.mode,K=.045,HY=.022;
 const title=mode==='hack'?`Buitenrit met ${esc(h.name)}`:mode==='cross'?`Cross-country klasse ${CLASSES[k]}`:`Springen klasse ${CLASSES[k]}`;
 const help=mode==='cross'?'Tik op Springen vlak voor elke hindernis. Over sloten moet je springen, door het water niet. Met Tempo rijd je sneller (minder tijdstraf), maar je paard wordt eerder moe.':'Tik op het beeld, op Springen of druk op de spatiebalk vlak voor de hindernis. Oxers en triplebarren zijn breed: spring iets eerder.';
 const {cv,R}=shell3D(title,`<button class="btn" id="gJump" style="flex:2">Springen</button>${mode==='cross'?'<button class="btn2" id="gTempo">Tempo: rustig</button>':''}`,help);
 if(!R)return playJump(o,done);
 const g={run:true,off:[],done,R};GM=g;$('gQuit').onclick=()=>end3(g,{quit:true});
 const skill=mode==='hack'?Math.max(h.sk.spr,h.sk.cross):h.sk[mode==='cross'?'cross':'spr'];
 const G=.55;let stam=h.energy;
 const cap=()=>20+skill*.7+h.bond*.12+stam*.1+(S.prof==='ruiter'?6:0);
 const hb=[[26,40],[36,52],[48,64],[58,76]][k],obs=[];let x=560;
 const N=mode==='hack'?8:mode==='cross'?12:(k===0?8:10);
 for(let i=0;i<N;i++){x+=mode==='cross'?300+R0(160):270+R0(110);let t,hh,w;
  if(mode==='hack'){t='log';hh=18+R0(14);w=22}
  else if(mode==='spr'){t=pick(['vert','vert','oxer','triple']);hh=hb[0]+R0(hb[1]-hb[0]);w=t==='vert'?10:t==='oxer'?34:48;if(t!=='vert')hh-=4}
  else{t=pick(['log','hedge','ditch','water','table','log','hedge']);hh=t==='ditch'||t==='water'?0:hb[0]-4+R0(hb[1]-hb[0]);w={log:22,hedge:30,ditch:46,water:120,table:42}[t]}
  obs.push({x,t,h:hh,w,hit:false,done:false,fall:0})}
 const apples=mode==='hack'?Array.from({length:12},()=>({x:500+R0(x),y:60+R0(50),got:false})):[];
 const end=x+420,len=end*K;
 // decor
 const env=outdoor(R,len,{sand:mode==='spr',trackW:mode==='spr'?14:6,fence:mode==='spr',mill:mode!=='spr'});
 let extra=null;if(mode==='spr'){const e=new Geo();for(let z=0;z>-len-20;z-=26)e.add(gStand(-21,z-8,22,4,-Math.PI/2,['#2f6fd1','#d33b2c','#1f9a6a'][Math.abs(z/26)%3|0]));
  for(let z=10;z>-len;z-=8){const c=[RED,BLUE,[.12,.55,.35],[.95,.7,.15]][Math.abs(z/8)%4|0];e.add(gBox(.1,.9,6,c),M4.T(14.6,.8,z))}extra=R.mesh(e)}
 const om=obs.map(ob=>{const z0=-ob.x*K,w=ob.w*K,H=ob.h*HY,gg=new Geo(),rails=[];const std=(z,hh)=>{[-2,2].forEach(sx=>{gg.add(gCyl(.07,.07,0,hh+.35,(X,Y)=>Y>hh?BLUE:WHITE,10),M4.T(sx,0,z));gg.add(gBox(.3,.04,.3,[.85,.85,.85]),M4.T(sx,.02,z))})};
  const rail=(z,hh)=>rails.push({m:R.mesh(gRod([-2,0,0],[2,0,0],.06,.06,(X)=>stripes(X,RED,WHITE,.5),10)),z,y:hh});
  if(ob.t==='vert'){std(z0,H);[H,H*.66,H*.33].forEach(y=>rail(z0,y))}
  else if(ob.t==='oxer'){std(z0,H);std(z0-w,H);[H,H*.6].forEach(y=>{rail(z0,y*.94);rail(z0-w,y)})}
  else if(ob.t==='triple'){[0,.5,1].forEach((f,j)=>{const hh=H*(.6+.4*f);std(z0-w*f,hh);rail(z0-w*f,hh)})}
  else if(ob.t==='log'){gg.add(gRod([-2.6,H/2,z0-w/2],[2.6,H/2,z0-w/2],H/2,H/2,(X,Y,Z)=>mixc([.42,.27,.15],[.55,.36,.2],noise3(X*3,Y*9,Z*3)),12));[-2.6,2.6].forEach(ex=>gg.add(gCyl(H/2*.85,H/2*.85,0,.02,[.78,.6,.38],12),M4.ch(M4.T(ex,H/2,z0-w/2),M4.RZ(Math.PI/2))))}
  else if(ob.t==='hedge'){gg.add(gBox(5,H*.5,w,[.45,.3,.17]),M4.T(0,H*.25,z0-w/2));for(let i=0;i<9;i++)gg.add(gEll(.45,H*.35,w*.6,(X,Y,Z)=>mixc([.16,.38,.14],[.3,.55,.2],noise3(X*4,Y*4,Z*4)),8),M4.T(-2.2+i*.55,H*.62,z0-w/2))}
  else if(ob.t==='table'){gg.add(gBox(5,H,w,(X,Y,Z)=>Y>H/2-.05?[.5,.33,.2]:[.62,.43,.26]),M4.T(0,H/2,z0-w/2))}
  else if(ob.t==='ditch'){gg.add(gBox(6,.04,w,[.18,.13,.09]),M4.T(0,.02,z0-w/2));gg.add(gBox(6,.05,w*.5,[.25,.5,.75]),M4.T(0,.03,z0-w/2))}
  else if(ob.t==='water'){gg.add(gBox(9,.04,w,[.2,.5,.8]),M4.T(0,.02,z0-w/2))}
  if(mode==='cross'&&ob.t!=='water')[[3.1,RED],[-3.1,WHITE]].forEach(([fx,c])=>gg.add(gFlag(fx,z0-w/2,c)));
  return {m:gg.p.length?R.mesh(gg):null,rails}});
 const appleM=R.mesh(gEll(.16,.16,.16,[.85,.12,.1],10));
 const hm=buildHorse(R,h),rid=buildRider(R,pick(['#1b2a4a','#1f5a3a','#5a1b2a','#222222']));
 let cam=0,y=0,vy=0,air=false,fr=0,faults=0,got=0,fast=false,splash=0,stumble=0,ph=0,C={};
 const base=mode==='cross'?4.3+h.sk.cross*.012:mode==='spr'?4.2+k*.25:4,optFrames=end/(base*1.12);
 const jump=()=>{if(!air&&g.run&&stumble<=0){vy=Math.sqrt(2*G*cap());air=true;SND.play('blow',{v:.8,r:1.2})}};if(mode==='spr')SND.play('bell',{d:.2});
 cv.addEventListener('pointerdown',jump);$('gJump').onclick=jump;
 if(mode==='cross')$('gTempo').onclick=e=>{fast=!fast;e.target.textContent='Tempo: '+(fast?'vlot':'rustig')};
 bindKeys(g,{Space:d=>d&&jump(),ArrowUp:d=>d&&jump()});
 loopStart(g,dt=>{
  fr+=dt;const v=base*(fast?1.3:1)*(splash>0?.5:1)*(stumble>0?.35:1)*(.72+stam/360);cam+=v*dt;ph+=dt*v*K/4.2;
  if(mode!=='spr')stam=Math.max(5,stam-dt*(mode==='cross'?(fast?.06:.035):.02));
  if(air){y+=vy*dt;vy-=G*dt;if(y<=0){y=0;vy=0;air=false;SND.play('thud',{v:1.5,r:.8});SND.play('thud',{v:1.2,d:.07})}}
  if(!air)SND.hoof(g,fast||mode==='cross'?'gallop':'canter',ph,1,splash>0?'splash':'thud');if(mode==='spr')SND.loop('murmur',.8);else{SND.loop('wind',.7);if(SND.every(g,'b',2,6,dt))SND.play('bird',{pan:Math.random()*2-1})}if(SND.every(g,'s',7,14,dt))SND.play('snort',{v:.7})
  splash=Math.max(0,splash-dt);stumble=Math.max(0,stumble-dt);
  if(mode==='cross'){hm.dirt=Math.min(95,hm.dirt+dt*(splash>0?.12:stumble>0?.08:.006*(fast?1.6:1)));hm.wet=Math.min(.9,hm.wet+dt*(splash>0?.02:.0012))}else if(mode!=='spr'||fr>600)hm.wet=Math.min(.6,hm.wet+dt*.0006);
  const a1=cam+88,a2=cam+150;
  for(const ob of obs){if(ob.done)continue;
   if(ob.x<a2&&ob.x+ob.w>a1){if(ob.t==='water'){if(y<1){if(!splash)SND.play('splash',{gap:.35});splash=8}}else if(ob.t==='ditch'){if(y<1&&!ob.hit){ob.hit=true;faults+=20;stumble=45;SND.play('splash');SND.play('squeal',{v:.5,d:.1})}}
    else if(y<ob.h-2&&!ob.hit){ob.hit=true;SND.play('knock');if(mode==='spr')SND.play('ooh',{d:.15});if(mode==='spr')faults+=4;else if(mode==='cross'){faults+=20;stumble=40}else faults++}}
   if(ob.x+ob.w<a1){ob.done=true;if(mode==='spr'&&!ob.hit)SND.clap(.35,1.1)}}
  for(const a of apples)if(!a.got&&Math.abs(a.x-(cam+120))<34&&Math.abs(a.y-y-40)<38){a.got=true;got++;SND.play('crunch',{v:.6,gap:.4})}
  obs.forEach(ob=>{if(ob.hit&&ob.fall<1)ob.fall=Math.min(1,ob.fall+.04*dt)});
  // tekenen
  const hz=-(cam+120)*K,hy=y*HY;
  camLerp(C,[2.9+Math.sin(fr*.004)*1.0,2.3+hy*.5,hz+5.6],[0,1.25+hy*.7,hz-4],.12);
  R.begin({eye:C.eye,at:C.at,fov:.95,far:350},ENV.day);
  R.draw(env.sky,M4.T(C.eye[0],-30,C.eye[2]),{unlit:1});R.draw(env.ground);if(extra)R.draw(extra);
  obs.forEach((ob,i)=>{const z0=-ob.x*K;if(z0>hz+15||z0<hz-120)return;const M=om[i];if(M.m)R.draw(M.m);
   M.rails.forEach((r,j)=>{const top=j===0||ob.t==='triple'?1:0;const f=top&&ob.hit?ob.fall:0;R.draw(r.m,M4.ch(M4.T(0,lerp(r.y,.06,f),r.z+f*.4),M4.RZ(f*(j%2?.18:-.14))))})});
  apples.forEach(a=>{if(a.got)return;const az=-a.x*K;if(az>hz+10||az<hz-80)return;R.draw(appleM,M4.T(Math.sin(a.x)*.4,a.y*HY+.9,az))});
  R.blob(0,hz,.7,1.6,.3);
  const st={gait:fast||mode==='cross'?'gallop':'canter',ph,jump:air?(vy>0?1:-1):0,pitch:air?Math.max(-.35,Math.min(.35,vy*.045)):stumble>0?-.15:0};
  const bm=drawHorse(R,hm,M4.T(0,hy,hz),st);R.draw(rid,bm);
  if(splash>0)for(let i=0;i<6;i++)R.draw(appleM,M4.ch(M4.T((Math.random()-.5)*1.6,Math.random()*.6,hz+Math.random()*1.5),M4.S(.6)),{tint:[6,6,6],alpha:.7});
  const passed=obs.filter(ob=>ob.done).length,secs=fr/60;
  $('gHud').textContent=mode==='hack'?`Appels: ${got} · stammen geraakt: ${faults}`:mode==='spr'?`Fouten: ${faults} · hindernis ${passed}/${N}`:`Strafpunten: ${faults} · tijd ${secs.toFixed(1)} s (norm ${(optFrames/60).toFixed(0)} s) · energie ${Math.round(stam)}`;
  if(cam>end-200){const tp=mode==='cross'?Math.max(0,Math.round((fr-optFrames)/60*.4*10)/10):0;if(mode!=='hack')SND.clap(faults<5?1:.55,faults<5?5:2.5,faults<5?.9:0);else SND.play('snort');end3(g,{faults,pen:faults+tp,timePen:tp,got,time:secs})}
 });
}

/* ---------- dressuur ---------- */
function play3DDres(o,done){
 const h=o.horse,k=o.cls||0,gaits=['Stap','Draf','Galop','Halt'];
 const {cv,R,hud}=shell3D(`Dressuurproef klasse ${CLASSES[k]}`,gaits.map(x=>`<button class="btn" data-gait="${x}" style="flex:1">${x}</button>`).join(''),'Bij elke letter krijg je een opdracht. Druk op de juiste gang op het moment dat de ring om je paard sluit en groen wordt. Sneltoetsen: 1 Stap, 2 Draf, 3 Galop, 4 Halt.');
 if(!R)return playDres(o,done);
 const g={run:true,off:[],done,R};GM=g;$('gQuit').onclick=()=>end3(g,{quit:true});
 const wp=[[0,10],[30,10,'Halt','Bij X: halt en groeten'],[58,10,'Draf','Bij C: aandraven, rechterhand'],[54,1.5],[30,1.5,'Galop','Bij B: aangaloperen'],[6,1.5],[1.5,6],[1.5,14],[6,18.5,'Draf','Bij K: overgang naar draf'],[30,18.5,'Stap','Bij E: middenstap'],[54,18.5,'Draf','Bij H: aandraven'],[58.5,14],[58.5,6],[54,1.5,'Galop','Bij M: aangaloperen'],[30,1.5],[6,1.5,'Draf','Bij F: overgang naar draf'],[1.5,10],[30,10,'Halt','Bij X: halt en groeten']];
 const vG={Draf:[5.6,6,6.4,6.8][k],Stap:3.1,Galop:[7.6,8,8.5,9][k],Halt:5};let t=0,segs=[],tt=1.2,gNow='Draf';
 for(let i=1;i<wp.length;i++){const a=wp[i-1],b=wp[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);const dur=len/vG[gNow];segs.push({a,b,t0:tt,t1:tt+dur});tt+=dur;if(b[2])gNow=b[2]==='Halt'?'Draf':b[2];if(b[2]==='Halt')tt+=1.4}
 const cues=[];segs.forEach(s=>{if(s.b[2])cues.push({gait:s.b[2],txt:s.b[3],at:s.t1,score:null})});
 const total=tt+1.5;let cur='Draf',fb='',fbT=0;
 const press=gt=>{if(!g.run)return;const c=cues.find(c=>c.score===null&&t>c.at-1.1);if(!c){fb='Te vroeg!';fbT=1;return}
  const d=Math.abs(t-c.at);if(gt!==c.gait){c.score=4;fb='Verkeerde gang (4)'}else{c.score=d<.15?10:d<.3?8.5:d<.5?7:5.5;fb=(c.score>=8.5?'Prachtig! ':'Goed. ')+'('+String(c.score).replace('.',',')+')'}SND.play(c.score>=7?'good':'bad');cur=gt;fbT=1.4};
 document.querySelectorAll('[data-gait]').forEach(b=>b.onclick=()=>press(b.dataset.gait));
 bindKeys(g,{Digit1:d=>d&&press('Stap'),Digit2:d=>d&&press('Draf'),Digit3:d=>d&&press('Galop'),Digit4:d=>d&&press('Halt')});
 const W=(mx,my)=>[my-10,0,-mx];
 const pos=()=>{for(const s of segs){if(t<s.t0)return {p:s.a,d:[s.b[0]-s.a[0],s.b[1]-s.a[1]],mv:0};if(t<=s.t1){const f=(t-s.t0)/(s.t1-s.t0);return {p:[s.a[0]+(s.b[0]-s.a[0])*f,s.a[1]+(s.b[1]-s.a[1])*f],d:[s.b[0]-s.a[0],s.b[1]-s.a[1]],mv:1}}}const s=segs[segs.length-1];return {p:s.b,d:[1,0],mv:0}};
 // decor
 const e=new Geo();
 e.add(gPlane(200,200,30,30,(x,z)=>{const ax=Math.abs(x),az=Math.abs(z);return ax<20&&az<45?0:Math.max(0,(Math.max(ax-20,az-45)))*.08},(x,y,z)=>Math.abs(x)<11&&z<31&&z>-31?mixc([.86,.74,.52],[.92,.82,.62],noise3(x*.5,0,z*.5)):mixc([.34,.58,.23],[.48,.7,.3],noise3(x*.1,0,z*.1)+(Math.floor(z/4)%2?.1:0))),M4.T(0,0,-30));
 const board=(a,b)=>e.add(gRod([a[0],.25,a[1]],[b[0],.25,b[1]],.09,.09,WHITE,6));
 board([-10,0],[10,0]);board([-10,-60],[10,-60]);board([-10,0],[-10,-60]);board([10,0],[10,-60]);
 const letters=[['A',0,10],['K',6,20],['E',30,20],['H',54,20],['C',60,10],['M',54,0],['B',30,0],['F',6,0]];
 letters.forEach(([l,mx,my])=>{const p=W(mx,my),ox=my===0?-1.2:my===20?1.2:0,oz=mx===0?1.2:mx===60?-1.2:0;e.add(gBox(.5,.7,.5,WHITE),M4.T(p[0]+ox,.35,p[2]+oz));e.add(gCyl(.35,.25,0,.4,[.8,.3,.4],8),M4.T(p[0]+ox*2.2,0,p[2]+oz*2.2));e.add(gEll(.4,.3,.4,(X,Y,Z)=>hash3(X*20,Y*20,Z*20)>.6?[.95,.85,.3]:[.25,.55,.2],8),M4.T(p[0]+ox*2.2,.5,p[2]+oz*2.2))});
 e.add(gBox(3,2.6,2.4,[.95,.93,.88]),M4.T(0,1.3,-64.5));e.add(gBox(3.4,.2,2.8,[.2,.3,.5]),M4.T(0,2.7,-64.5));e.add(gBox(2.2,.8,.05,[.5,.75,.9]),M4.T(0,1.8,-63.28));
 e.add(gStand(20,-30,40,5,Math.PI/2,'#7b3fb3'));
 for(let i=0;i<16;i++)e.add(gTree((i%2?1:-1)*(26+hash3(i,1,1)*30),-70+i*9+hash3(i,2,2)*5,1.1,i%3?0:1));
 for(let i=0;i<4;i++)e.add(gCloud(-80+i*50,55,-140,8));
 const scene=R.mesh(e),sky=R.mesh(skyDome([.3,.52,.88],[.82,.9,.97]));
 const hm=buildHorse(R,h),rid=buildRider(R,'#151515','#151515');
 letters.forEach(([l])=>hudLabel(hud,'L'+l,l,'letter'));
 const ring=hudLabel(hud,'ring','','ring'),cue=hudLabel(hud,'cue','','cue');
 let ph=0,C={},yaw=Math.PI;
 loopStart(g,dt=>{
  t+=dt/60;fbT=Math.max(0,fbT-dt/60);
  cues.forEach(c=>{if(c.score===null&&t>c.at+.6){c.score=2;SND.play('bad');fb='Gemist (2)';fbT=1.4;cur=c.gait}});
  const P=pos(),hp=W(P.p[0],P.p[1]),dir=[P.d[1],-P.d[0]];const ty=Math.atan2(-dir[0],-dir[1]);
  let dy=ty-yaw;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;yaw+=dy*Math.min(1,.15*dt);
  const gait=!P.mv?'halt':{Stap:'walk',Draf:'trot',Galop:'canter',Halt:'halt'}[cur];{const go=g.lp?Math.hypot(hp[0]-g.lp[0],hp[2]-g.lp[2]):0;g.lp=hp;ph+=gait==='halt'?dt*.01:Math.min(.06,go/({walk:1.75,trot:3.1,canter:3.9}[gait]*(hm.sc||1)))}
  SND.hoof(g,gait,ph,.9);SND.loop('murmur',.35);if(SND.every(g,'b',4,9,dt))SND.play('bird',{pan:Math.random()*2-1,v:.8});if(SND.every(g,'s',8,16,dt))SND.play('snort',{v:.6});
  camLerp(C,[Math.min(-9,hp[0]-9.5),4.6,hp[2]+6.5],[hp[0]*.85,1.1,hp[2]-1],.06);
  R.begin({eye:C.eye,at:C.at,fov:.8,far:300},ENV.day);R.draw(sky,M4.T(0,-30,-30),{unlit:1});R.draw(scene);
  R.blob(hp[0],hp[2],.8,1.5);const bm=drawHorse(R,hm,M4.ch(M4.T(hp[0],0,hp[2]),M4.RY(yaw)),{gait,ph});R.draw(rid,bm);
  letters.forEach(([l,mx,my])=>{const p=W(mx,my),ox=my===0?-1.2:my===20?1.2:0,oz=mx===0?1.2:mx===60?-1.2:0;place(hud.querySelector('#L'+l),R.project([p[0]+ox,1.2,p[2]+oz]))});
  const next=cues.find(c=>c.score===null),sp=R.project([hp[0],1.3,hp[2]]);
  if(next&&t>next.at-2.4){const r=16+Math.max(0,next.at-t)*40;ring.style.width=ring.style.height=2*r+'px';ring.classList.toggle('ok',Math.abs(next.at-t)<.15);place(ring,sp)}else place(ring,sp,false);
  cue.innerHTML=(next&&t>next.at-2.4?'Opdracht: '+next.txt:'Rijdt in '+cur.toLowerCase())+(fbT>0?`<br><b>${fb}</b>`:'');
  const dn=cues.filter(c=>c.score!==null);$('gHud').textContent=`Onderdeel ${dn.length}/${cues.length} · gemiddeld ${(dn.reduce((a,c)=>a+c.score,0)/(dn.length||1)).toFixed(1).replace('.',',')}`;
  if(t>total){const tech=cues.reduce((a,c)=>a+(c.score??2),0)/cues.length*10,qual=Math.min(92,42+h.sk.dres*.4+h.bond*.08+h.energy*.04);SND.clap(tech>65?1:.55,tech>65?5:3,tech>75?.7:0);end3(g,{pct:Math.round((tech*.55+qual*.45)*10)/10,tech})}
 });
}

/* ---------- mennen ---------- */
function play3DMen(o,done){
 const h=o.horse,k=o.cls||0;
 const {cv,R,hud}=shell3D(`Mennen klasse ${CLASSES[k]}`,'<button class="btn" id="mL" style="flex:1">◀ Links</button><button class="btn" id="mR" style="flex:1">Rechts ▶</button>','Stuur je menwagen door de genummerde poortjes. Een geraakte pion kost 3 strafpunten, een gemiste poort 5. Houd de knoppen ingedrukt, sleep over het beeld of gebruik de pijltjestoetsen. Scherp sturen kost tijd.');
 if(!R)return playMen(o,done);
 const g={run:true,off:[],done,R};GM=g;$('gQuit').onclick=()=>end3(g,{quit:true});
 const N=10+k*2,gw=[5.4,4.8,4.2,3.6][k],gap=17-k;
 const gates=Array.from({length:N},(_,i)=>({s:28+i*gap,x:(i%2?1:-1)*(1+Math.random()*5),hit:null,fall:0}));
 const end=gates[N-1].s+24,vF=.1+h.sk.men*.0011,vs=.075+h.bond*.0005+h.sk.men*.0003;
 let s=0,x=0,steer=0,inL=0,inR=0,drag=null,fr=0,pen=0,ph=0,C={};
 const hold=(id,set)=>{const b=$(id);const on=e=>{e.preventDefault();set(1)},off=()=>set(0);b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)};
 hold('mL',v=>inL=v);hold('mR',v=>inR=v);bindKeys(g,{ArrowLeft:d=>inL=d?1:0,ArrowRight:d=>inR=d?1:0});
 cv.addEventListener('pointerdown',e=>drag=e.offsetX/cv.clientWidth);cv.addEventListener('pointermove',e=>{if(drag!==null)drag=e.offsetX/cv.clientWidth});const up=()=>drag=null;addEventListener('pointerup',up);g.off.push(()=>removeEventListener('pointerup',up));
 const env=outdoor(R,end+20,{trackW:13,mill:true});
 const coneM=R.mesh(new Geo().add(gCyl(.28,.06,0,.75,(X,Y)=>Y>.3&&Y<.45?WHITE:[1,.45,.08],10)).add(gBox(.6,.05,.6,[1,.45,.08]),M4.T(0,.02,0)));
 const ballM=R.mesh(gEll(.12,.12,.12,[1,.85,.15],10));
 const fin=new Geo();[-6,6].forEach(fx=>fin.add(gCyl(.12,.12,0,4,WHITE,8),M4.T(fx,0,-end)));fin.add(gBox(12.4,.8,.2,RED),M4.T(0,3.8,-end));fin.add(gBox(12,.05,.4,WHITE),M4.T(0,.03,-end));const finM=R.mesh(fin);
 const hm=buildHorse(R,{...h,halter:'#111'}),car=buildCarriage(R),optF=end/vF;
 gates.forEach((q,i)=>hudLabel(hud,'G'+i,String(i+1),'gate'));
 loopStart(g,dt=>{
  fr+=dt;let want=inR-inL;if(drag!==null)want=Math.max(-1,Math.min(1,(drag-.5)*3.2));
  steer+=(want-steer)*Math.min(1,.16*dt);x=Math.max(-11,Math.min(11,x+steer*vs*dt*10));
  const prev=s;s+=vF*(1-.3*Math.abs(steer))*dt;ph+=(s-prev)/3.9;SND.hoof(g,'trot',ph,1);SND.loop('wheels',1);SND.loop('wind',.5);if(SND.every(g,'b',3,7,dt))SND.play('bird',{pan:Math.random()*2-1});if(SND.every(g,'s',8,15,dt))SND.play('snort',{v:.6});
  for(const q of gates){if(q.hit===null&&prev<q.s&&s>=q.s){const d=Math.abs(x-q.x),half=gw/2;if(d<half-.7){q.hit=0;SND.play('good')}else if(d<half+.6){q.hit=3;pen+=3;SND.play('knock',{r:1.3})}else{q.hit=5;pen+=5;SND.play('bad')}}if(q.hit===3)q.fall=Math.min(1,q.fall+.05*dt)}
  camLerp(C,[x*.55+2.2,4.0,-s+8.6],[x*.85,1.0,-s-7],.1);
  R.begin({eye:C.eye,at:C.at,fov:.9,far:300},ENV.day);R.draw(env.sky,M4.T(C.eye[0],-30,C.eye[2]),{unlit:1});R.draw(env.ground);R.draw(finM);
  gates.forEach((q,i)=>{const z=-q.s;if(z>-s+12||z<-s-90){place(hud.querySelector('#G'+i),[0,0,0],false);return}
   [-1,1].forEach(sd=>{const cx=q.x+sd*gw/2;R.blob(cx,z,.4,.4,.2);R.draw(coneM,M4.T(cx,0,z));const near=q.hit===3&&Math.abs(x-cx)<1.2;R.draw(ballM,near?M4.T(cx+q.fall*.5,lerp(.86,.12,q.fall),z):M4.T(cx,.86,z))});
   const lb=hud.querySelector('#G'+i);lb.classList.toggle('ok',q.hit===0);lb.classList.toggle('bad',q.hit>0);place(lb,R.project([q.x,2,z]))});
  const yaw=-steer*.35,root=M4.ch(M4.T(x,0,-s),M4.RY(yaw));R.blob(x,-s+1.2,1,2.8,.25);
  drawHorse(R,hm,root,{gait:'trot',ph});R.draw(car,root);
  const secs=fr/60;$('gHud').textContent=`Strafpunten: ${pen} · tijd ${secs.toFixed(1)} s (norm ${(optF/60).toFixed(0)} s)`;
  if(s>end){const tp=Math.max(0,Math.round((fr-optF)/60*.5*10)/10);SND.clap(pen<4?1:.5,pen<4?4.5:2.5,pen<4?.8:0);end3(g,{pen:pen+tp,cone:pen,timePen:tp,time:secs})}
 });
}

/* ---------- draven ---------- */
function play3DDraf(o,done){
 const h=o.horse,k=o.cls||0;
 const {cv,R,hud}=shell3D(`Drafkoers klasse ${CLASSES[k]}`,'<button class="btn" id="dTap" style="flex:3">Aanmoedigen</button>','Tik op Aanmoedigen (of de spatiebalk) precies als de ring groen oplicht, op het ritme van de draf. Te vaak of uit de maat tikken laat je paard in galop springen: drie keer galop is diskwalificatie.');
 if(!R)return playDraf(o,done);
 const g={run:true,off:[],done,R};GM=g;$('gQuit').onclick=()=>end3(g,{quit:true});
 const D=5200,K=.05,trot=BREEDS.map((b,i)=>i).filter(i=>/draver/.test(BREEDS[i].n)),cols=['#d33b2c','#2f6fd1','#1f9a6a','#7b3fb3','#e08a1e'];
 const npc=Array.from({length:5},(_,i)=>{const b=pick(trot),hh={b,coat:pick(BREEDS[b].c),mk:{face:R0(3),legs:R0(4)},age:5,id:i+50};return {x:0,base:[4.5,4.9,5.3,5.7][k]+(Math.random()*.6-.3),lane:i<2?i:i+1,mod:buildHorse(R,hh),sul:buildSulky(R,cols[i]),fin:null,ph:Math.random()}});
 const me={x:0,lane:2,mod:buildHorse(R,h),sul:buildSulky(R,'#f0b93a'),fin:null,ph:0};
 const vb=3.1+h.sk.draf*.032+h.energy*.004+h.bond*.004;
 let fr=0,boost=0,strain=0,gal=0,galT=0,beat=48,order=[],fb='',fbT=0,dq=false,C={};
 const tap=()=>{if(!g.run||me.fin)return;const p=(fr%beat)/beat,d=Math.min(p,1-p);if(galT>0){strain+=.6;return}
  if(d<.13){boost=Math.min(2.3,boost+.55);fb='In de maat!';SND.play('good');strain=Math.max(0,strain-.3)}else{strain+=1;fb='Uit de maat';if(strain>=2.6){gal++;galT=80;strain=0;fb='GALOP!';SND.play('ooh');SND.play('snort')}}fbT=40};
 $('dTap').onclick=tap;cv.addEventListener('pointerdown',tap);bindKeys(g,{Space:d=>d&&tap()});
 const len=D*K+40,e=new Geo();
 e.add(gPlane(220,len+160,44,Math.round((len+160)/6),(x,z)=>x<-30?(-30-x)*.05:0,(x,y,z)=>x>-7&&x<7?mixc([.72,.55,.38],[.8,.63,.45],noise3(x*.5,0,z*.5)):mixc([.34,.58,.23],[.48,.7,.3],noise3(x*.1,0,z*.1)+(Math.floor(z/5)%2?.1:0))),M4.T(0,0,-len/2+30));
 [-7.2,7.2].forEach(fx=>e.add(gFenceLine([fx,0,20],[fx,0,-len-20],1,WHITE,1,4)));
 for(let z=0;z>-len;z-=30)e.add(gStand(14,z-15,28,6,Math.PI/2,['#2f6fd1','#d33b2c'][Math.abs(z/30)%2|0]));
 for(let i=0;i<30;i++)e.add(gTree(-14-hash3(i,1,1)*30,-i*12+10,1.2,i%3?0:1));
 const fz=-D*K-4;[-7.5,7.5].forEach(fx=>e.add(gCyl(.15,.15,0,5,RED,8),M4.T(fx,0,fz)));e.add(gBox(15.4,1,.25,WHITE),M4.T(0,4.6,fz));e.add(gBox(14,.04,.5,WHITE),M4.T(0,.03,fz));
 for(let i=0;i<4;i++)e.add(gCloud(-90+i*60,55,-len-60,8));
 const scene=R.mesh(e),sky=R.mesh(skyDome([.3,.52,.88],[.82,.9,.97]));
 const ring=hudLabel(hud,'beat','','beat'),msg=hudLabel(hud,'msg','','cue');
 loopStart(g,dt=>{
  fr+=dt;fbT=Math.max(0,fbT-dt);galT=Math.max(0,galT-dt);strain=Math.max(0,strain-.012*dt);boost*=Math.pow(.985,dt);
  if(gal>=3&&!dq){dq=true;me.fin=999}
  const mv=galT>0||dq?vb*.4:vb+boost;if(!me.fin){me.x+=mv*dt;if(me.x>=D){me.fin=fr;order.push(me)}}me.ph+=dt*mv*K/4.7;SND.hoof(g,galT>0?'gallop':'trot',me.ph,1);{const q=me.x/D;SND.loop('murmur',1);SND.loop('applause',q>.6?(q-.6)*1.5:.06);SND.loop('wheels',.7);if(q>.72&&SND.every(g,'c',1.6,3,dt))SND.play('cheer',{v:.4+q*.5})}
  npc.forEach(n=>{const surge=n.x>D*.7?.5*Math.random():0,v=n.base+Math.sin(fr*.02+n.lane)*.3+surge;if(!n.fin){n.x+=v*dt;if(n.x>=D){n.fin=fr;order.push(n)}}n.ph+=dt*v*K/4.7;if(Math.abs(n.x-me.x)<260)SND.hoof(n,'trot',n.ph,.45*(1-Math.abs(n.x-me.x)/260),'thud',{pan:(n.lane-me.lane)*.35})});
  const mz=-me.x*K,lx=l=>(l-2.5)*2;
  camLerp(C,[lx(me.lane)-4.6,2.7,mz+6.4],[lx(me.lane)+1,1.1,mz-6],.15);
  R.begin({eye:C.eye,at:C.at,fov:.9,far:320},ENV.day);R.draw(sky,M4.T(C.eye[0],-30,C.eye[2]),{unlit:1});R.draw(scene);
  [...npc,me].forEach(r=>{const z=-r.x*K;if(z>mz+15||z<mz-120)return;const root=M4.T(lx(r.lane),0,z);R.blob(lx(r.lane),z+1,.8,2.6,.25);
   drawHorse(R,r.mod,root,{gait:r===me&&galT>0?'gallop':'trot',ph:r.ph});R.draw(r.sul,root)});
  const p=(fr%beat)/beat,d=Math.min(p,1-p);ring.style.width=ring.style.height=(26+d*70)+'px';ring.classList.toggle('ok',d<.13);
  msg.innerHTML=galT>0?'<b>GALOP! Even inhouden…</b>':fbT>0?fb:'';
  const place_=1+npc.filter(n=>n.x>me.x).length;
  $('gHud').textContent=dq?'Gediskwalificeerd: te vaak in galop':`Positie ${place_} van 6 · galop ${gal}/3 · nog ${Math.max(0,Math.round((D-me.x)/D*2100))} m`;
  if(dq)end3(g,{place:7,dq:true,gal});else if(order.includes(me)){SND.clap(1,order.indexOf(me)<3?6:3,order.indexOf(me)<3?1:0);end3(g,{place:order.indexOf(me)+1,dq:false,gal})}
 });
}
function R0(n){return Math.floor(Math.random()*n)}

/* ---------- de behandelruimte ---------- */
const TOOLS=[['steth','Stethoscoop'],['thermo','Thermometer'],['spuit','Spuit'],['hand','Hand'],['hoefmes','Hoefmes'],['jodium','Jodium'],['verband','Verband'],['pasta','Wormpasta'],['touw','Halstertouw']];
const LEGN={LF:'linksvoor',RF:'rechtsvoor',LH:'linksachter',RH:'rechtsachter'};
const ZONEN={hals:'de hals',borst:'de borst',buik:'de buik',achter:'de achterkant',hoofd:'het hoofd',mond:'de mond',keel:'de keel',rug:'de rug'};
function procedure(kind,h){
 const L=h.lameLeg||'RF',leg=L+'_been',hoof=L+'_hoef',ln=LEGN[L];
 const P={
  koliek:{n:'koliek',cost:35,steps:[['steth','buik','Luister met de stethoscoop naar de darmgeluiden in de flank.'],['thermo','achter','Meet de temperatuur.'],['spuit','hals','Geef een krampstiller in de halsspier.',1],['touw','hoofd','Pak het halstertouw bij het hoofd en laat het paard rustig stappen.']],rate:1,med:'krampstiller'},
  griep:{n:'griep',cost:30,steps:[['thermo','achter','Meet de temperatuur.'],['steth','borst','Luister naar de longen, net achter de elleboog.'],['spuit','hals','Geef een koortsremmer in de halsspier.',1]],rate:1.5,med:'koortsremmer'},
  rhino:{n:'rhinopneumonie',cost:40,steps:[['thermo','achter','Meet de temperatuur.'],['steth','borst','Luister naar de longen.'],['spuit','hals','Geef een koortsremmer in de halsspier.',1]],rate:1.5,med:'koortsremmer'},
  droes:{n:'droes',cost:45,steps:[['thermo','achter','Meet de temperatuur.'],['hand','keel','Voel aan de keel of de lymfeklieren opgezet zijn.'],['jodium','keel','Spoel het open abces aan de keel met jodium.'],['spuit','hals','Geef antibiotica in de halsspier.',1]],rate:2,med:'antibiotica'},
  kreupel:{n:'kreupelheid',cost:25,steps:[['hand',leg,`Voel aan het been ${ln} of het warm is.`],['hoefmes',hoof,`Controleer de hoef ${ln} met het hoefmes.`],['spuit','hals','Geef een ontstekingsremmer in de halsspier.',1],['verband',leg,`Leg een drukverband om het been ${ln}.`]],rate:2,med:'ontstekingsremmer'},
  hoefzweer:{n:'hoefzweer',cost:20,steps:[['hoefmes',hoof,`Snijd de zweer in de hoef ${ln} open.`],['jodium',hoof,'Spoel de hoef met jodium.'],['verband',hoof,'Leg een hoefverband aan.']],rate:1},
  wolfbeet:{n:'wolvenbeet',cost:40,steps:[['hand','hals','Leg je hand rustig op de hals om het dier te kalmeren.'],['jodium','buik','Spoel de bijtwond in de flank met jodium.'],['verband','buik','Leg een verband om de wond.'],['spuit','hals','Geef antibiotica in de halsspier.',1]],rate:2,med:'antibiotica'},
  wormen:{n:'wormen',cost:15,steps:[['pasta','mond','Geef de wormpasta in de mondhoek.',1]],rate:1,med:'wormpasta',unit:'streepjes'}};
 return P[kind]||P.griep;
}
function playClinic(h,kind,done){
 const P=procedure(kind,h);
 const {cv,R,hud}=shell3D(`Behandelruimte: ${esc(h.name)} (${P.n})`,TOOLS.map(([k,n])=>`<button class="btn2 tool" data-tool="${k}">${n}</button>`).join(''),'Kies eerst een instrument en tik dan op de juiste plek op het paard. Sleep over het beeld om rond het paard te lopen. Fouten maken het paard onrustig: twee fouten achter elkaar en je krijgt een trap.',true);
 if(!R){done({quit:true});return}
 const g={run:true,off:[],done,R};GM=g;$('gQuit').onclick=()=>end3(g,{quit:true,mistakes:mist,od,under,kicked});
 $('gQuit').textContent='Stoppen';
 const e=new Geo(),fl=(x,y,z)=>(Math.floor(x/1.2)+Math.floor(z/1.2))%2?[.86,.88,.9]:[.74,.78,.82];
 e.add(gPlane(14,14,14,14,null,fl));e.add(gBox(14,4,.3,[.93,.93,.9]),M4.T(0,2,-7));e.add(gBox(.3,4,14,[.9,.92,.9]),M4.T(-7,2,0));e.add(gBox(.3,4,14,[.9,.92,.9]),M4.T(7,2,0));
 e.add(gBox(14,1.2,.32,[.45,.7,.75]),M4.T(0,.6,-6.95));
 e.add(gBox(2.4,1.8,.7,[.85,.85,.88]),M4.T(-4.5,.9,-6.4));for(let i=0;i<8;i++)e.add(gCyl(.08,.08,0,.28,[[.8,.3,.3],[.3,.5,.85],[.95,.8,.3],[.4,.7,.4]][i%4],8),M4.T(-5.4+i*.26,1.8,-6.4));
 e.add(gBox(1.6,.9,.6,[.75,.78,.8]),M4.T(4.2,.45,-6.3));
 [[-1.3,-1.6],[1.3,-1.6],[-1.3,1.6],[1.3,1.6]].forEach(([x,z])=>e.add(gCyl(.06,.06,0,1.6,[.7,.72,.75],8),M4.T(x,0,z)));
 [-1.3,1.3].forEach(x=>e.add(gRod([x,1.2,-1.6],[x,1.2,1.6],.05,.05,[.7,.72,.75],8)));e.add(gRod([-1.3,1.55,-1.6],[1.3,1.55,-1.6],.05,.05,[.7,.72,.75],8));
 e.add(gCyl(.6,.9,0,.4,[.95,.95,.92],14),M4.T(0,3.6,0));
 const alp=BREEDS[h.b].k==='alpaca',room=R.mesh(e),hm=alp?buildAlpaca(R,h):buildHorse(R,{...h,age:Math.max(3,h.age)}),sc=alp?1:hm.sc;
 const Z=(p)=>[p[0]*sc,p[1]*sc,p[2]*sc];
 const two=(x,y,z)=>[hm.at([x,y,z]),hm.at([-x,y,z])],hh2=(a,f,x)=>[hm.hd(a,f,x),hm.hd(a,f,-x)];
 const zones=alp?{hals:two(.10,1.35,-.48),borst:two(.24,.78,-.22),buik:two(.26,.78,.08),rug:[[0,1.05,0]],achter:[[0,.92,.60]],hoofd:[...hh2(.03,.09,.06),hm.hd(.14,.05)],mond:hh2(.24,-.03,.035),keel:hh2(.03,-.10,.04)}
  :{hals:two(.15,1.84,-.88),borst:two(.26,1.24,-.34),buik:two(.32,1.36,.18),rug:[hm.at([0,1.72,.1])],achter:[hm.at([0,1.52,.92])],hoofd:[...hh2(.16,0,.11),hm.hd(.28,.075)],mond:hh2(.64,-.04,.05),keel:hh2(.15,-.19,.05)};
 const rg=hm.rig;[['LF',-1,rg.F,rg.G],['RF',1,rg.F,rg.G],['LH',-1,rg.P,rg.GH],['RH',1,rg.P,rg.GH]].forEach(([k,sx,f,t])=>{zones[k+'_been']=[hm.at([sx*f[0],f[1]+(alp?.08:.17),f[2]])];zones[k+'_hoef']=[hm.at([sx*t[0],.055,t[2]+(alp?.02:.07)])]});
 const weight=horseWeight(h);
 let tool=null,step=0,mist=0,streak=0,od=0,under=0,kicked=0,ph=0,kick=0,ang=.9,dragX=null,moved=0,msg='',dose=null;
 const toolBtns=[...document.querySelectorAll('[data-tool]')];
 toolBtns.forEach(b=>b.onclick=()=>{tool=b.dataset.tool;toolBtns.forEach(x=>x.classList.toggle('on',x===b));msg=''});
 const info=hudLabel(hud,'cinfo','','cue'),mark=hudLabel(hud,'mark','','mark');
 const fail=t=>{mist++;streak++;msg='<b class="bad">'+t+'</b>';if(streak<2)SND.play('snort');if(streak>=2){SND.play('squeal');SND.play('kick',{d:.12});kick=40;kicked++;streak=0;msg+='<br><b class="bad">Au! Het paard schopt je!</b>'}};
 const finish=()=>end3(g,{mistakes:mist,od,under,kicked,steps:P.steps.length});
 const doseUI=st=>{const want=P.rate*weight/100,max=Math.max(2,Math.ceil(want*2.4));const unit=P.unit||'ml';
  const box=document.createElement('div');box.className='dose';box.innerHTML=`<b>Dosis ${P.med}</b><span>Bijsluiter: ${String(P.rate).replace('.',',')} ${unit} per 100 kg. Dit paard weegt ongeveer ${weight} kg.</span><input type="range" id="doseR" min="0" max="${max}" step="${weight<200?.1:.5}" value="${Math.round(max*Math.random()*2)/2}"><div class="row"><output id="doseO"></output><button class="btn" id="doseOk">Toedienen</button></div>`;
  hud.appendChild(box);box.style.pointerEvents='auto';const r=$('doseR'),out=$('doseO'),sync=()=>out.textContent=String(r.value).replace('.',',')+' '+unit;r.oninput=sync;sync();dose=box;
  $('doseOk').onclick=()=>{const v=+r.value,q=v/want;box.remove();dose=null;
   if(q>1.4){od=2;mist++;msg='<b class="bad">Veel te veel! Overdosis…</b>'}else if(q>1.15){od=Math.max(od,1);mist++;msg='<b class="bad">Iets te veel gegeven.</b>'}else if(q<.85){under=1;mist++;msg='<b class="bad">Te weinig: dit werkt maar half.</b>'}else msg='<b class="ok">Precies goed gedoseerd.</b>';
   step++;if(step>=P.steps.length)setTimeout(finish,900)}};
 g.zs=()=>{const o={};for(const k in zones)o[k]=R.project(Z(zones[k][0]));return o};
 const pick3=(px,py)=>{let best=null,bd=48;for(const k in zones)for(const p of zones[k]){const s=R.project(Z(p));if(!s[2])continue;const d=Math.hypot(s[0]-px,s[1]-py);if(d<bd){bd=d;best=k}}return best};
 cv.addEventListener('pointerdown',e=>{dragX=e.offsetX;moved=0});
 cv.addEventListener('pointermove',e=>{if(dragX===null)return;const dx=e.offsetX-dragX;moved+=Math.abs(dx);ang-=dx*.012;dragX=e.offsetX});
 cv.addEventListener('pointerup',e=>{const was=dragX;dragX=null;if(was===null||moved>8||dose||step>=P.steps.length)return;
  const z=pick3(e.offsetX,e.offsetY);mark.style.display='';mark.style.transform=`translate(${e.offsetX}px,${e.offsetY}px) translate(-50%,-50%)`;
  if(!tool){msg='Kies eerst een instrument.';return}
  const [wt,wz,,needDose]=P.steps[step];
  if(!z){fail('Daar is niets te behandelen.');return}
  if(tool!==wt){fail(`Met ${TOOLS.find(t=>t[0]===tool)[1].toLowerCase()} kun je hier niets.`);return}
  if(z!==wz){const nm=z.includes('_')?(z.endsWith('hoef')?'de hoef ':'het been ')+LEGN[z.slice(0,2)]:ZONEN[z];fail(`Verkeerde plek: dat is ${nm}.`);return}
  streak=0;if(needDose){msg='Goede plek. Stel de dosis in.';doseUI();return}
  msg='<b class="ok">Goed gedaan!</b>';step++;if(step>=P.steps.length)setTimeout(finish,900)});
 loopStart(g,dt=>{
  ph+=dt*.01;kick=Math.max(0,kick-dt);if(SND.every(g,'s',7,15,dt))SND.play(alp?'hum':pick(['blow','nicker','snort']),{v:.5});const cx=Math.sin(ang)*5.6,cz=Math.cos(ang)*5.6;
  R.begin({eye:[cx,2.4,cz],at:[0,1.15*sc,0],fov:.8,far:80},ENV.clinic);R.draw(room);R.blob(0,0,.7*sc,1.5*sc,.25,.01);
  drawHorse(R,hm,M4.T(0,0,0),{gait:'halt',ph,tail:Math.sin(ph*3)*.3,kick:kick>0,ears:kick>0?-1:0});
  const st=P.steps[step];
  info.innerHTML=st?`Stap ${step+1} van ${P.steps.length}: ${st[2]}${msg?'<br>'+msg:''}`:msg+'<br>Klaar!';
  $('gHud').textContent=`Fouten: ${mist}${kicked?` · ${kicked}× getrapt`:''} · instrument: ${tool?TOOLS.find(t=>t[0]===tool)[1]:'geen'}`;
 });
}
