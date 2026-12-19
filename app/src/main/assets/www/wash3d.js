/* Stal de Hooiberg — 3D wasplaats: zelf je paard wassen met slang, spons en zweetmes */

function playWash(h,done){
 const winter=typeof season==='function'&&season()==='winter';
 const {cv,R,hud}=shell3D(`Wasplaats: ${esc(h.name)}`,
  [['slang','🚿 Slang'],['spons','🧽 Spons + shampoo'],['mes','Zweetmes'],['kijk','👀 Rondkijken']].map(([k,n])=>`<button class="btn2 tool${k==='slang'?' on':''}" data-wt="${k}">${n}</button>`).join('')+'<button class="btn" id="wDone">Klaar</button>',
  'Wrijf met je vinger over het paard. Eerst nat maken met de slang, dan inzepen met de spons (dat haalt de modder los), daarna goed afspoelen en het water eraf halen met het zweetmes. Niet in het gezicht spuiten! Met Rondkijken (of de knoppen ↺ ↻) loop je om het paard heen.',true);
 if(!R){done({quit:true});return}
 const g={run:true,off:[],done,R};GM=g;
 // decor: betonnen wasplaats met tegelmuur, ketting-palen, haspel en afvoerputje
 const e=new Geo();
 e.add(gPlane(40,40,20,20,null,(x,y,z)=>Math.abs(x)<2.6&&Math.abs(z)<3.4?mixc([.62,.62,.6],[.7,.7,.68],noise3(x*3,0,z*3)):mixc([.36,.56,.22],[.5,.68,.3],noise3(x*.3,0,z*.3))));
 e.add(gBox(5.2,.06,6.8,(x,y,z)=>(Math.floor(x/.6+20)+Math.floor(z/.6+20))%2?[.66,.66,.64]:[.6,.61,.6]),M4.T(0,.03,0));
 e.add(gCyl(.16,.16,0,.07,[.25,.25,.27],14),M4.T(.9,.0,.6));
 e.add(gBox(5.6,2.6,.3,(x,y,z)=>(Math.floor(x/.3+40)+Math.floor(y/.3))%2?[.9,.93,.95]:[.82,.88,.92]),M4.T(0,1.3,-3.6));
 e.add(gBox(5.6,.4,.36,[.55,.36,.22]),M4.T(0,2.8,-3.6));
 [-1.2,1.2].forEach(x=>{e.add(gCyl(.07,.07,0,2.1,[.55,.57,.6],10),M4.T(x,0,-2.2));e.add(gEll(.09,.05,.09,[.7,.7,.72],8),M4.T(x,2.1,-2.2))});
 e.add(gRod([-1.2,1.6,-2.2],[-.25,1.75,-1.9],.012,.012,[.75,.72,.6],6));e.add(gRod([1.2,1.6,-2.2],[.25,1.75,-1.9],.012,.012,[.75,.72,.6],6));
 e.add(gCyl(.35,.35,0,.18,[.2,.55,.3],16),M4.ch(M4.T(-2.4,1.2,-3.35),M4.RX(Math.PI/2)));e.add(gCyl(.25,.25,-.02,.2,[.15,.4,.22],16),M4.ch(M4.T(-2.4,1.2,-3.35),M4.RX(Math.PI/2)));
 e.add(gBox(.5,.35,.35,[.2,.4,.75]),M4.T(2.1,.18,-3.1));e.add(gEll(.18,.2,.18,[.95,.85,.25],10),M4.T(1.6,.2,-3.1));
 for(let i=0;i<6;i++){const a=i/6*6.28;e.add(gTree(Math.cos(a)*16,Math.sin(a)*16-4,1+hash3(i,1,1)*.5,i%2))}
 if(GFX!=='laag')e.add(gGrass(2500,(u,v)=>{const x=-18+u*36,z=-18+v*36;return Math.abs(x)<3.2&&Math.abs(z)<4?null:[x,z]}));
 const scene=R.mesh(e),sky=R.mesh(skyDome([.32,.55,.9],[.84,.9,.96]));
 const alp=BREEDS[h.b].k==='alpaca',hm=alp?buildAlpaca(R,h):buildHorse(R,{...h,age:Math.max(2,h.age)}),sc=hm.sc||1;
 hm.dirt=0;hm.wet=0; // vuil en nat tekenen we hier per plekje
 const blob=R.mesh(gEll(1,.35,1,[1,1,1],8)),mudB=[0,1,2].map(i=>R.mesh(gEll(1,.18,1.3,MUDC[i],7)));
 // plekjes op het paard waar je kunt wassen
 const bodyM0=M4.S(sc),pts=[];
 const addP=(list,mat,leg)=>list.forEach(q=>{const wp=M4.xp(mat,q.p),wn=V3.n(M4.xd(mat,q.n));pts.push({p:wp,n:wn,leg,head:!leg&&q.p[2]<-1.2&&q.p[1]>1.45,w:q.w})});
 if(!alp){const P=horseMudPts(hm);addP(P.B.filter((q,i)=>i%2===0),bodyM0,false);const LM=legMats(hm,bodyM0,'halt',0);for(const k in P.L){addP(P.L[k].up.filter((q,i)=>i%2===0),LM[k].up,true);addP(P.L[k].lo,LM[k].lo,true)}
  const hg=geoPts(hm.neckG,9,(p,n)=>n[1]>-.5);addP(hg.map(q=>({...q,w:.15})),bodyM0,false)}
 else{for(let i=0;i<160;i++){const a=hash3(i,1,1)*6.28,b=hash3(i,2,2)*3.14,p=[Math.cos(a)*Math.sin(b)*.42,1+Math.cos(b)*.45,(hash3(i,3,3)-.5)*1.3];pts.push({p,n:V3.n([p[0],p[1]-1,0]),leg:false,head:false,w:.6})}}
 const start=Math.min(100,(h.dirt||0)+15),sweat=(h.sweat||0)/100;
 pts.forEach((q,i)=>{q.mud=hash3(i,5,9)<start/100*(q.w*1.3)?.6+hash3(i,6,6)*.4:0;q.sweat=!q.leg&&q.p[1]>1.1&&hash3(i,7,7)<sweat?1:0;q.wet=0;q.foam=0;q.drop=0;q.c=Math.floor(hash3(i,8,8)*3);q.s=(.03+hash3(i,9,9)*.035)*sc});
 const total=pts.length;
 // bediening
 let tool='slang',yaw=.9,ph=0,down=null,startle=0,warned=0,headHits=0,happy=0,sprays=[],t=0,msg='',calm=0;
 const btns=[...document.querySelectorAll('[data-wt]')];btns.forEach(b=>b.onclick=()=>{tool=b.dataset.wt;btns.forEach(x=>x.classList.toggle('on',x===b))});
 const rot=document.createElement('div');rot.className='wrot';rot.innerHTML='<button class="btn2" data-r="1">↺</button><button class="btn2" data-r="-1">↻</button>';hud.appendChild(rot);
 let spin=0;rot.querySelectorAll('button').forEach(b=>{const d=+b.dataset.r;b.onpointerdown=ev=>{ev.preventDefault();spin=d};b.onpointerup=b.onpointerleave=()=>spin=0});
 const info=hudLabel(hud,'winfo','','cue'),bars=document.createElement('div');bars.className='wbars';hud.appendChild(bars);
 const pos=ev=>{const r=cv.getBoundingClientRect();return [ev.clientX-r.left,ev.clientY-r.top]};
 cv.addEventListener('pointerdown',ev=>{down=pos(ev);down.last=down[0];cv.setPointerCapture?.(ev.pointerId)});
 cv.addEventListener('pointermove',ev=>{if(!down)return;const p=pos(ev);if(tool==='kijk'){yaw-=(p[0]-down.last)*.012;down.last=p[0]}down[0]=p[0];down[1]=p[1]});
 const up=()=>down=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 g.wp=(x,y)=>{down=[x,y]};g.wu=up;g.wt=k=>{tool=k};g.wy=a=>{yaw=a};g.wst=()=>stats();
 const stats=()=>{let m=0,f=0,w=0,sw=0;pts.forEach(q=>{m+=q.mud;f+=q.foam;w+=q.drop;sw+=q.sweat});return {mud:m/total,foam:f/total,wet:w/total,sweat:sw/total}};
 const finish=()=>{const s=stats();end3(g,{clean:1-s.mud/Math.max(.01,start/100*.8+.01),mud:s.mud,foam:s.foam,wet:s.wet,sweat:s.sweat,head:headHits,happy,winter})};
 $('wDone').onclick=finish;$('gQuit').onclick=()=>end3(g,{quit:true});
 loopStart(g,dt=>{
  t+=dt/60;ph+=dt*.004;yaw+=spin*dt*.03;startle=Math.max(0,startle-dt);calm=Math.max(0,calm-dt);
  const cx=Math.sin(yaw)*5.4,cz=Math.cos(yaw)*5.4,eye=[cx,2.3,cz],at=[0,1.15*sc,0];
  R.begin({eye,at,fov:.85,far:120,shadowR:7},ENV.day);
  // werken met het gereedschap
  let hit=0;
  if(down&&tool!=='kijk'&&!startle){const rad=tool==='slang'?60:tool==='spons'?42:46;
   for(const q of pts){const sp=R.project(q.p);if(!sp[2])continue;const d=Math.hypot(sp[0]-down[0],sp[1]-down[1]);if(d>rad)continue;
    if(V3.d(q.n,V3.s(eye,q.p))<=0)continue;const k=(1-d/rad*.7)*dt*.15;hit++;
    if(tool==='slang'){q.wet=Math.min(1,q.wet+k*2.5);q.drop=Math.min(1,q.drop+k*2);q.sweat=Math.max(0,q.sweat-k*4);if(q.foam>0){q.foam=Math.max(0,q.foam-k*2.2);q.mud=Math.max(0,q.mud-k*1.6)}else q.mud=Math.max(0,q.mud-k*.25);
     if(q.head&&!startle){startle=70;headHits++;msg='<b class="bad">Pfoe! Niet in zijn gezicht spuiten. '+esc(h.name)+' schrikt.</b>'}}
    else if(tool==='spons'){if(q.wet<.35){if(t-warned>3){warned=t;msg='Het paard is nog droog: zeep schuimt pas als de vacht nat is.'}continue}
     q.foam=Math.min(1,q.foam+k*2.2);q.mud=Math.max(0,q.mud-k*(q.foam>.4?1.3:.4));q.sweat=Math.max(0,q.sweat-k*2);if(q.head&&calm<=0){calm=90;happy++;msg='<b class="ok">'+esc(h.name)+' vindt het hoofdje sponzen heerlijk.</b>'}}
    else if(tool==='mes'){if(q.head)continue;if(q.foam>.2){if(t-warned>3){warned=t;msg='Er zit nog shampoo op: eerst afspoelen, anders smeer je het uit.'}continue}q.drop=Math.max(0,q.drop-k*3)}}}
  if(down&&tool==='slang'&&hit){for(let i=0;i<2;i++)sprays.push({p:V3.a(V3.l(eye,at,.25),[0,-.3,0]),v:null,t:0,tx:down.slice()})}
  if(hit&&tool==='spons'&&Math.random()<.02*dt)happy+=.02;
  // paard tekenen
  const shake=startle>0?Math.sin(startle*.6)*.25*(startle/70):0,root=M4.ch(M4.T(shake*.15,0,0),M4.RY(shake*.2));
  R.draw(sky,M4.T(eye[0],-30,eye[2]),{unlit:1});R.draw(scene);
  const S0=stats();
  drawHorse(R,hm,root,{gait:'halt',ph,wet:Math.min(1,S0.wet*1.3+pts.reduce((a,q)=>a+q.wet,0)/total*.5),pitch:startle>0?-.12*Math.sin(startle*.15):0,tail:Math.sin(t*1.3)*.25,shake:startle>0?.3:0,ears:startle>0?-1:calm>0?1:0,look:startle>0?.5*Math.sin(startle*.1):Math.max(-.5,Math.min(.5,Math.sin(yaw)*.5))});
  for(const q of pts){const p=M4.xp(root,q.p);if(q.mud>.05){const sz=q.s*(.4+q.mud*.8),pp=V3.a(p,V3.k(q.n,.01));R.draw(mudB[q.c],orientM(pp,q.n,sz),{noShadow:1});if(q.mud>.3)R.draw(mudB[(q.c+1)%3],orientM(V3.a(pp,[sz*.9,-sz*.5,sz*.4]),q.n,sz*.6),{noShadow:1})}
   if(q.foam>.05)R.draw(blob,orientM(V3.a(p,V3.k(q.n,.02+q.foam*.02)),q.n,q.s*(.5+q.foam)),{noShadow:1,tint:[1,1,1]});
   else if(q.sweat>.3)R.draw(blob,orientM(V3.a(p,V3.k(q.n,.008)),q.n,q.s*.5),{noShadow:1,tint:[.95,.93,.86],alpha:.75})}
  // waterstraal: druppels vanaf de spuitmond naar het paard
  sprays.forEach(s=>{s.t+=dt;const k=Math.min(1,s.t/14),dst=s.dst||(s.dst=(()=>{let b=null,bd=1e9;for(const q of pts){const sp=R.project(q.p);if(!sp[2])continue;const d=Math.hypot(sp[0]-s.tx[0],sp[1]-s.tx[1]);if(d<bd){bd=d;b=q.p}}return b||at})());
   const p=V3.a(V3.l(s.p,dst,k),[0,Math.sin(k*Math.PI)*.25,0]);R.draw(blob,M4.ch(M4.T(...p),M4.S(.025)),{tint:[.7,.85,1],alpha:.7,noShadow:1})});
  sprays=sprays.filter(s=>s.t<14);if(sprays.length>40)sprays.splice(0,sprays.length-40);
  // druppels op de grond onder een nat paard
  if(S0.wet>.15&&Math.random()<S0.wet*.3)sprays.push({p:[(Math.random()-.5)*.8,1.1*sc,(Math.random()-.5)*2],dst:[(Math.random()-.5)*.8,0,(Math.random()-.5)*2],t:0,tx:[0,0]});
  const pc=x=>Math.round(x*100);
  const step=S0.mud>.12&&S0.foam<.05&&pts.every(q=>q.wet<.3)?'Stap 1: maak '+esc(h.name)+' helemaal nat met de slang.':S0.mud>.1?'Stap 2: zeep de modder los met de spons.':S0.foam>.04?'Stap 3: spoel alle shampoo eraf met de slang.':S0.wet>.12?'Stap 4: haal het water eraf met het zweetmes.':'<b class="ok">Mooi schoon! Tik op Klaar.</b>';
  hudLabel(hud,'winfo',step+(msg?'<br>'+msg:''),'cue');
  bars.innerHTML=`<span>Modder <i style="--v:${Math.min(100,pc(S0.mud/.6))}%;--c:#7a5230"></i></span><span>Shampoo <i style="--v:${Math.min(100,pc(S0.foam/.5))}%;--c:#e8e3d0"></i></span><span>Nat <i style="--v:${Math.min(100,pc(S0.wet/.6))}%;--c:#4aa3df"></i></span>`;
  if(msg!==g.lm){g.lm=msg;g.mt=t}if(msg&&t-g.mt>4)msg='';if(!down||tool!=='slang')pts.forEach(q=>{if(q.drop>0)q.drop=Math.max(0,q.drop-dt*.0004)});
 });
}

// uitslag verwerken
function washResult(h,r){
 if(r.quit)return 'Je stopt met wassen.';
 const L=[];h.sweat=Math.round(r.sweat*100);h.dirt=Math.max(0,Math.round(Math.min(h.dirt||0,r.mud*120)));
 const good=Math.max(0,Math.min(1,r.clean));h.groom=cl(h.groom+Math.round(15+good*45));h.bond=cl(h.bond+2+Math.round(r.happy*2)-r.head*3);
 L.push(good>.9?`${h.name} is brandschoon en glanst.`:good>.6?`${h.name} is grotendeels schoon.`:`Er zit nog flink wat modder op ${h.name}.`);
 if(r.happy>=1)L.push('Het hoofdje sponzen vond hij/zij heerlijk: de band groeit.');
 if(r.head)L.push(`Je spoot ${r.head}× in het gezicht. Dat vond ${h.name} niet leuk.`);
 if(r.foam>.06){h.health=cl(h.health-4);h.groom=cl(h.groom-10);L.push('Er bleef shampoo in de vacht zitten. Dat gaat jeuken (gezondheid −4).')}
 if(r.wet>.15&&r.winter){h.health=cl(h.health-8);if(Math.random()<.35&&!h.sick)h.sick={t:'griep',d:4,dmg:7};L.push('Het is winter en hij/zij is nat de stal in gegaan. Kou gevat (gezondheid −8)!')}
 else if(r.wet>.15)L.push('Nog wat nat, maar in dit weer droogt dat vanzelf.');
 return L.join(' ');
}
