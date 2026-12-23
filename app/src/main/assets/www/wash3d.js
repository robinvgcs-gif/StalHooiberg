/* Stal de Hooiberg — 3D verzorgen: wassen (slang, spons, zweetmes) en poetsen (roskam, borstels, manenkam) */
const CARE_TOOLS={wash:[['slang','🚿 Slang'],['spons','🧽 Spons'],['mes','Zweetmes']],groom:[['ros','Roskam'],['hard','Harde borstel'],['zacht','Zachte borstel'],['kam','Manenkam']]};
function careTool(R,k){const g=new Geo(),wood=[.56,.33,.16],add=(x,m)=>g.add(x,m);
 // werkvlak op y=0, handvat of rug naar +y, lengte langs z
 if(k==='spons'){add(gEll(.062,.034,.085,(x,y,z)=>sc3([.96,.80,.32],.72+.45*noise3(x*90,y*90,z*90)),16,0,.03,0))}
 if(k==='hard'||k==='zacht'){const hc=k==='hard'?[.30,.18,.09]:[.80,.72,.56],L=k==='hard'?.034:.026;add(gEll(.042,.017,.098,(x,y,z)=>sc3(k==='hard'?wood:[.30,.16,.10],.85+.3*noise3(x*20,y*20,z*7)),18,0,L+.012,0));add(gEll(.030,.004,.070,[.72,.55,.25],14,0,L+.028,0));
  for(let i=0;i<13;i++)for(let j=0;j<5;j++){const z=(i/12-.5)*.165,x=(j/4-.5)*.066*Math.sqrt(Math.max(.05,1-Math.pow(z/.098,2)));add(gCyl(.0075,.0055,0,L+.004,sc3(hc,.75+.5*hash3(i,j,1)),5,false),M4.T(x,0,z))}}
 if(k==='ros'){for(const r of [1,.66,.34])for(let i=0;i<26;i++){const a=i/26*6.283;add(gCyl(.0055,.0038,.016,0,[.12,.16,.20],5),M4.T(Math.sin(a)*.045*r,0,Math.cos(a)*.066*r))}add(gEll(.052,.010,.074,[.15,.21,.27],18,0,.021,0));add(gBox(.10,.005,.022,[.16,.22,.28]),M4.T(0,.050,0))}
 if(k==='kam'){add(gBox(.15,.024,.009,[.70,.72,.75]),M4.T(0,.045,0));for(let i=0;i<14;i++)add(gCyl(.0028,.0016,.036,-.012,[.74,.76,.79],5,false),M4.T((i/13-.5)*.142,0,0))}
 if(k==='mes'){for(let i=0;i<9;i++){const a=(i/8-.5)*1.5;add(gBox(.052,.008,.03,[.78,.80,.83]),M4.ch(M4.T(Math.sin(a)*.13,.018*0+(1-Math.cos(a))*.10,0),M4.RZ(a)))}add(gCyl(.011,.013,.012,.14,[.16,.17,.20],10),M4.ch(M4.T(.04,.05,0),M4.RZ(-1.0)))}
 if(k==='slang'){add(gCyl(.018,.014,0,.12,[.88,.62,.12],14),M4.RX(Math.PI/2));add(gCyl(.024,.024,-.02,.02,[.16,.17,.19],14),M4.RX(Math.PI/2));add(gCyl(.017,.017,-.12,0,[.18,.19,.21],10),M4.ch(M4.T(0,-.005,-.02),M4.RX(.35)))}
 return R.mesh(g)}
function careScene(R,mode){const e=new Geo(),w=mode==='wash';
 e.add(gPlane(40,40,20,20,null,(x,y,z)=>Math.abs(x)<2.6&&Math.abs(z)<3.4?mixc([.62,.62,.6],[.7,.7,.68],noise3(x*3,0,z*3)):mixc([.36,.56,.22],[.5,.68,.3],noise3(x*.3,0,z*.3))));
 e.add(gBox(5.2,.06,6.8,(x,y,z)=>(Math.floor(x/.6+20)+Math.floor(z/.6+20))%2?[.66,.66,.64]:[.6,.61,.6]),M4.T(0,.0,0));
 if(w){e.add(gCyl(.16,.16,0,.045,[.25,.25,.27],14),M4.T(.9,0,.6));e.add(gBox(5.6,2.6,.3,(x,y,z)=>(Math.floor(x/.3+40)+Math.floor(y/.3))%2?[.9,.93,.95]:[.82,.88,.92]),M4.T(0,1.3,-3.6));e.add(gBox(5.6,.4,.36,[.55,.36,.22]),M4.T(0,2.8,-3.6));
  e.add(gCyl(.35,.35,0,.18,[.2,.55,.3],16),M4.ch(M4.T(-2.4,1.2,-3.35),M4.RX(Math.PI/2)));e.add(gCyl(.25,.25,-.02,.2,[.15,.4,.22],16),M4.ch(M4.T(-2.4,1.2,-3.35),M4.RX(Math.PI/2)))}
 else{for(let i=0;i<14;i++)e.add(gBox(.395,2.4,.12,sc3([.55,.35,.20],.8+.4*hash3(i,1,2))),M4.T(-2.6+i*.4,1.2,-3.5));e.add(gBox(5.8,.14,.18,[.42,.27,.15]),M4.T(0,2.45,-3.5));for(let i=0;i<3;i++){e.add(gRod([-1.6+i*1.6,1.75,-3.42],[-1.6+i*1.6,1.75,-3.22],.02,.02,[.2,.2,.22],8));for(let j=0;j<16;j++){const a=j/16*6.283,b=(j+1)/16*6.283,q=t=>[-1.6+i*1.6+Math.sin(t)*.13,1.55+Math.cos(t)*.21,-3.27];e.add(gRod(q(a),q(b),.012,.012,rgb(HALTERS[i]),6))}}
  e.add(gBox(.62,.30,.36,[.20,.32,.52]),M4.T(2.0,.18,-2.8));e.add(gBox(.64,.03,.38,[.14,.23,.40]),M4.T(2.0,.345,-2.8))}
 [-1.2,1.2].forEach(x=>{e.add(gCyl(.07,.07,0,2.1,w?[.55,.57,.6]:[.45,.29,.17],10),M4.T(x*1.35,0,-3.35));e.add(gEll(.09,.05,.09,[.7,.7,.72],8),M4.T(x*1.35,2.1,-3.35));e.add(gRod([x*1.35,1.6,-3.35],[x*.10,1.50,-1.75],.008,.008,[.75,.72,.6],6))});
 for(let i=0;i<6;i++){const a=i/6*6.28;e.add(gTree(Math.cos(a)*16,Math.sin(a)*16-4,1+hash3(i,1,1)*.5,i%2))}
 if(GFX!=='laag')e.add(gGrass(2500,(u,v)=>{const x=-18+u*36,z=-18+v*36;return Math.abs(x)<3.2&&Math.abs(z)<4?null:[x,z]}));
 return R.mesh(e)}
function playWash(h,done){playCare(h,'wash',done)}
function playGroom(h,done){playCare(h,'groom',done)}
function playCare(h,mode,done){
 const W=mode==='wash',winter=typeof season==='function'&&season()==='winter',T0=CARE_TOOLS[mode],nm=esc(h.name);
 const {cv,R,hud}=shell3D(`${W?'Wasplaats':'Poetsplaats'}: ${nm}`,T0.map(([k,n],i)=>`<button class="btn2 tool${i?'':' on'}" data-wt="${k}">${n}</button>`).join('')+'<button class="btn" id="wDone">Klaar</button>',
  W?'Wrijf met je vinger over het paard. Maak het lijf nat met de slang, zeep in met de spons, spoel af en strijk het water eraf met het zweetmes. Het hoofd doe je alleen met de vochtige spons, nooit met de slang. Met Hoofd, Lijf en Benen kijk je dichterbij.'
   :'Wrijf met je vinger over het paard. De roskam maakt opgedroogde modder en stof los, de harde borstel veegt het weg, de zachte borstel geeft glans en is ook voor het hoofd. De manenkam haalt klitten uit manen en staart. Met Hoofd, Lijf en Benen kijk je dichterbij.',true);
 if(!R){done({quit:true});return}
 const g={run:true,off:[],done,R};GM=g;
 const scene=careScene(R,mode),sky=R.mesh(skyDome([.32,.55,.9],[.84,.9,.96])),alp=BREEDS[h.b].k==='alpaca',hm=alp?buildAlpaca(R,h):buildHorse(R,{...h,age:Math.max(2,h.age)}),sc=hm.sc||1;
 hm.dirt=0;hm.wet=0;hm.sweat=0;
 const blob=R.mesh(gEll(1,1,1,[1,1,1],7)),pts=horsePts(hm,alp?14:15),total=pts.length,start=Math.min(100,(h.dirt||0)+(W?15:8)),sweat=(h.sweat||0)/100,dull=1-Math.min(1,(h.groom||0)/100);
 pts.forEach((q,i)=>{q.mud=hash3(i,5,9)<start/100*(q.w*1.3)?.6+hash3(i,6,6)*.4:0;q.sweat=!q.leg&&q.p[1]>1.1*sc&&hash3(i,7,7)<sweat?1:0;q.wet=q.foam=q.drop=q.vw=0;q.dust=W?0:Math.min(1,.30+.55*dull+.3*hash3(i,3,3));q.shine=0;q.fm=0});
 const paint=horsePaint(R,hm,pts),HAND=buildHand(R),TM={};T0.forEach(([k])=>TM[k]=careTool(R,k));const hose=W?R.mesh(gCyl(1,1,0,1,[.16,.46,.24],7,false)):null;
 const nH=Math.max(1,pts.filter(q=>q.head).length),nB=total-pts.filter(q=>q.head).length;
 let tool=T0[0][0],yaw=.9,ph=0,down=null,startle=0,warned=-9,headHits=0,happy=0,parts=[],t=0,msg='',calm=0,view='lijf',C={},tangle=W?0:.35+.65*dull,sp3=null,mvd=[0,-1,0],stroke=0,faceT=0;
 const btns=[...document.querySelectorAll('[data-wt]')];btns.forEach(b=>b.onclick=()=>{tool=b.dataset.wt;btns.forEach(x=>x.classList.toggle('on',x===b));sp3=null});
 const rot=document.createElement('div');rot.className='wrot';rot.innerHTML='<button class="btn2" data-v="hoofd">Hoofd</button><button class="btn2 on" data-v="lijf">Lijf</button><button class="btn2" data-v="benen">Benen</button><button class="btn2" data-r="1" aria-label="Draai linksom">↺</button><button class="btn2" data-r="-1" aria-label="Draai rechtsom">↻</button>';hud.appendChild(rot);
 let spin=0;rot.querySelectorAll('[data-r]').forEach(b=>{const d=+b.dataset.r;b.onpointerdown=ev=>{ev.preventDefault();spin=d};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>spin=0});
 const setV=v=>{view=v;rot.querySelectorAll('[data-v]').forEach(x=>x.classList.toggle('on',x.dataset.v===v));if(v==='hoofd'){const s=Math.sin(yaw)<0?-1:1;yaw=s*2.15}sp3=null};rot.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>setV(b.dataset.v));
 const bars=document.createElement('div');bars.className='wbars';hud.appendChild(bars);
 const pos=ev=>{const r=cv.getBoundingClientRect();return [ev.clientX-r.left,ev.clientY-r.top]};
 cv.addEventListener('pointerdown',ev=>{down=pos(ev);sp3=null;try{cv.setPointerCapture(ev.pointerId)}catch(e){}});cv.addEventListener('pointermove',ev=>{if(down)down=pos(ev)});
 const up=()=>down=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 const stats=()=>{let m=0,f=0,w=0,sw=0,hmud=0,bm=0,du=0,sh=0;pts.forEach(q=>{m+=q.mud;f+=q.foam;w+=q.drop;sw+=q.sweat;du+=q.dust;sh+=q.shine;if(q.head)hmud+=q.mud;else bm+=q.mud});return {mud:m/total,foam:f/total,wet:w/total,sweat:sw/total,head:hmud/nH,body:bm/nB,dust:du/total,shine:sh/total,tangle}};
 const finish=()=>{const s=stats();end3(g,{clean:1-s.mud/Math.max(.01,start/100*.8+.01),mud:s.mud,foam:s.foam,wet:s.wet,sweat:s.sweat,head:headHits,happy,winter,dust:s.dust,shine:s.shine,tangle})};
 $('wDone').onclick=finish;$('gQuit').onclick=()=>end3(g,{quit:true});
 g.wp=(x,y)=>{down=[x,y]};g.wu=up;g.wt=k=>{tool=k;sp3=null};g.wy=a=>{yaw=a};g.wst=stats;g.wv=setV;g.pts=pts;g.pj=q=>R.project(q.p);
 const say=(s,every=3)=>{if(t-warned>every){warned=t;msg=s}};
 const puff=(p,n,c,k)=>{if(parts.length>150)return;parts.push({p:V3.a(p,V3.k(n,.03)),v:[n[0]*.012+(Math.random()-.5)*.012,.006+Math.random()*.012,n[2]*.012+(Math.random()-.5)*.012],l:0,m:26+Math.random()*24,c,k,s:k==='dust'?.018+Math.random()*.022:.006+Math.random()*.008})};
 loopStart(g,dt=>{
  if(calm<=0)g.cs=0;else if(!g.cs){g.cs=1;SND.play(alp?'hum':'nicker',{v:.6,gap:5})}SND.loop('wind',.35);if(SND.every(g,'b',4,9,dt))SND.play('bird',{pan:Math.random()*2-1,v:.7});if(SND.every(g,'s',9,18,dt))SND.play(alp?'hum':'blow',{v:.8});t+=dt/60;ph+=dt*.004;yaw+=spin*dt*.03;startle=Math.max(0,startle-dt);calm=Math.max(0,calm-dt);
  const hw=hm.neckM?M4.xp(hm.neckM,hm.hd(.28,-.02,0)):[0,1.9*sc,-1.5*sc],V=view==='hoofd'?{a:[hw[0]*.6,hw[1]-.05,hw[2]+.12],d:2.35*sc,e:.18}:view==='benen'?{a:[0,.52*sc,0],d:3.5*sc,e:.45}:{a:[0,1.18*sc,-.12*sc],d:4.9*sc,e:.75};
  camLerp(C,[V.a[0]+Math.sin(yaw)*V.d,V.a[1]+V.e,V.a[2]+Math.cos(yaw)*V.d],V.a,Math.min(1,.12*dt));const eye=C.eye,at=C.at,fov=.85;
  R.begin({eye,at,fov,far:120,shadowR:6},ENV.day);
  const sz=R.size(),dist=Math.hypot(...V3.s(eye,at)),pu=sz[1]/(2*Math.tan(fov/2)*dist),fw=V3.n(V3.s(at,eye)),rt=V3.n(V3.x(fw,[0,1,0])),upv=V3.x(rt,fw);
  // waar raakt je vinger het paard?
  let hit=null;if(down&&startle<=20){let W0=0,p=[0,0,0],n=[0,0,0],best=1e9,bq=null;const c=[];for(const q of pts){const s=R.project(q.p);if(!s[2])continue;if(V3.d(q.n,V3.s(eye,q.p))<=0)continue;const d=Math.hypot(s[0]-down[0],s[1]-down[1]),z=V3.d(V3.s(q.p,eye),fw);if(d<Math.max(26,.26*pu)){c.push([q,d,z]);if(d+z*30<best){best=d+z*30;bq=z}}}
   for(const [q,d,z] of c){if(z>bq+.28)continue;const w=Math.exp(-d*d/(2*Math.pow(Math.max(7,.07*pu),2)));W0+=w;p=V3.a(p,V3.k(q.p,w));n=V3.a(n,V3.k(q.n,w))}
   if(W0>1e-4){hit={p:V3.k(p,1/W0),n:V3.n(n),z:bq};if(sp3){const d=V3.s(hit.p,sp3.p),l=Math.hypot(...d);stroke=stroke*.8+Math.min(1,l*40)*.2;if(l>.004)mvd=V3.n(V3.a(V3.k(mvd,.8),V3.k(d,.2/l)));sp3={p:V3.l(sp3.p,hit.p,Math.min(1,.45*dt)),n:V3.n(V3.l(sp3.n,hit.n,Math.min(1,.35*dt)))}}else sp3=hit}}else if(!down)sp3=null;
  // werken met het gereedschap
  let work=0,onHead=0,faceHit=0;
  if(hit){const rad={slang:.34,spons:.24,mes:.26,ros:.22,hard:.24,zacht:.25,kam:.3}[tool];
   for(const q of pts){const d=Math.hypot(...V3.s(q.p,hit.p));if(d>rad||V3.d(q.n,V3.s(eye,q.p))<=0)continue;const k=(1-d/rad*.7)*dt*.15;work++;if(q.head&&d<rad*.6)onHead++;
    if(tool==='slang'){if(q.head){if(d<.09)faceHit=1;if(d<.09&&faceT>14&&!startle){faceT=0;startle=70;SND.play('squeal',{v:.7});SND.play('snort',{d:.35});headHits++;calm=0;msg='<b class="bad">Niet met de slang in het gezicht! '+nm+' schrikt.</b><br>Neem de spons voor het hoofd.'}continue}
     q.wet=Math.min(1,q.wet+k*2.5);q.drop=Math.min(1,q.drop+k*2);q.sweat=Math.max(0,q.sweat-k*4);if(q.foam>0){q.foam=Math.max(0,q.foam-k*2.2);q.mud=Math.max(0,q.mud-k*1.6)}else q.mud=Math.max(0,q.mud-k*.25)}
    else if(tool==='spons'){if(q.head||(view==='hoofd'&&q.foam<=0)){if(q.mud>0&&Math.random()<.10*dt)puff(q.p,q.n,[.36,.25,.15],'drop');q.mud=Math.max(0,q.mud-k*1.3);q.sweat=Math.max(0,q.sweat-k*2);q.wet=Math.min(.55,q.wet+k);if(q.head){if(calm<=0){happy+=.5;msg='<b class="ok">'+nm+' geniet van de zachte spons.</b>'}calm=60}continue}
     if(q.wet<.35){say('De vacht is hier nog droog. Zeep schuimt pas als het nat is.');continue}q.foam=Math.min(1,q.foam+k*2.2);q.mud=Math.max(0,q.mud-k*(q.foam>.4?1.3:.4));q.sweat=Math.max(0,q.sweat-k*2)}
    else if(tool==='mes'){if(q.head)continue;if(q.foam>.2){say('Er zit nog shampoo op: eerst afspoelen, anders smeer je het uit.');continue}if(q.drop>.1&&Math.random()<.06*dt)puff(q.p,q.n,[.75,.86,.96],'drop');q.drop=Math.max(0,q.drop-k*3)}
    else{const mv=.35+.65*stroke;if(tool==='ros'){if(q.head||q.leg){if(q.head&&!startle){startle=30;SND.play('snort');headHits++;msg='<b class="bad">Au! De roskam is te hard voor het hoofd.</b><br>Neem de zachte borstel.'}else if(q.leg)say('Op de benen zit weinig vlees: gebruik daar de harde borstel.');continue}
      if(q.mud>.03){if(Math.random()<.16*dt*mv)puff(q.p,q.n,[.40,.29,.18],Math.random()<.5?'crumb':'dust');q.mud=Math.max(0,q.mud-k*1.1*mv);q.dust=Math.min(1,q.dust+k*.5*mv)}else if(Math.random()<.02*dt)puff(q.p,q.n,[.74,.68,.58],'dust');q.sweat=Math.max(0,q.sweat-k*1.4*mv)}
     else if(tool==='hard'){if(q.head){if(!startle){startle=30;SND.play('snort');headHits++;msg='<b class="bad">Die borstel prikt in het gezicht.</b><br>Neem de zachte borstel.'}continue}if((q.dust>.05||q.mud>.03)&&Math.random()<.14*dt*mv)puff(q.p,q.n,q.mud>.03?[.42,.31,.20]:[.80,.75,.66],'dust');q.mud=Math.max(0,q.mud-k*(q.leg?1.2:.45)*mv);q.dust=Math.max(0,q.dust-k*1.7*mv);q.sweat=Math.max(0,q.sweat-k*mv)}
     else if(tool==='zacht'){if(q.head){q.mud=Math.max(0,q.mud-k*1.1*mv);if(calm<=0){happy+=.5;msg='<b class="ok">'+nm+' doet de ogen half dicht. Heerlijk.</b>'}calm=60}q.dust=Math.max(0,q.dust-k*.8*mv);if(q.dust<.3&&q.mud<.1)q.shine=Math.min(1,q.shine+k*1.3*mv);else if(!q.head)say('Hier zit nog stof of modder. Eerst de roskam en de harde borstel.',5)}
     else if(tool==='kam'){}}}
   if(tool==='kam'){const o=hit.p,mn=!alp&&(o[2]<-.45*sc&&o[1]>1.45*sc||o[2]>.75*sc);if(mn){tangle=Math.max(0,tangle-dt*.0026*(.4+.6*stroke));if(tangle>.05&&Math.random()<.05*dt)puff(hit.p,hit.n,[.70,.62,.5],'dust')}else say('Kam de manen (bij het hoofd en de hals) of de staart.')}}
  if(down&&tool==='slang')SND.loop('hose',1);else if(hit&&stroke>.12){g.br=(g.br||0)-dt/60;if(g.br<=0){g.br=.26+.22*(1-stroke);SND.play(tool==='spons'?'squish':'brush',{v:.5+.7*stroke,r:{ros:.75,hard:.95,zacht:1.25,kam:1.6,mes:.6,spons:1}[tool]})}}
  faceT=faceHit?faceT+dt:0;
  // paard
  const shake=startle>0?Math.sin(startle*.6)*.25*(startle/70):0,root=M4.ch(M4.T(shake*.15,0,0),M4.RY(shake*.2));
  R.draw(sky,M4.T(eye[0],-30,eye[2]),{unlit:1});R.draw(scene);const S0=stats();
  pts.forEach(q=>{q.vw=q.shine>0&&q.drop<=0?-q.shine:Math.max(q.drop,q.wet*.45);q.vf=q.foam>0?q.foam:-q.dust});paint();
  drawHorse(R,hm,root,{gait:'halt',ph,wet:0,dirt:0,sweat:0,hairDirt:tangle*.55,tangle,pitch:startle>0?-.12*Math.sin(startle*.15):0,tail:Math.sin(t*1.3)*.5,shake:startle>0?.3:0,ears:startle>0?-1:calm>0?1:0,headDown:calm>0?.10:0,look:startle>0?.5*Math.sin(startle*.1):view==='hoofd'?0:Math.max(-.35,Math.min(.35,Math.sin(yaw)*.35))});
  // hand met gereedschap
  if(tool==='slang'){const N0=V3.a(V3.a(V3.a(eye,V3.k(fw,dist*.22)),V3.k(rt,dist*.075)),V3.k(upv,-dist*.095)),tg=sp3?sp3.p:V3.a(at,V3.k(rt,.2)),dir=V3.n(V3.s(tg,N0)),ks=dist*.20,M=M4.ch(frameM(N0,V3.n(V3.x(dir,rt)).map(x=>-x),dir),M4.S(ks));R.draw(TM.slang,M,{noShadow:1});
   {const w=M4.xp(M,[0,-.05,-.12]),b=V3.a(w,V3.a(V3.k(upv,-dist*.35),V3.k(rt,dist*.08))),d=V3.s(b,w);R.draw(hose,frameM(w,d,rt,.016*ks,Math.hypot(...d),.016*ks),{noShadow:1})}
   if(sp3&&down){const tip=M4.xp(M,[0,0,.12]),L=Math.hypot(...V3.s(sp3.p,tip));for(let i=0;i<34;i++){const k=((i/34+t*3.1)%1),a=hash3(i,1,4)*6.28,r=k*.10*Math.sqrt(hash3(i,2,6)),p=V3.a(V3.l(tip,sp3.p,k),V3.a(V3.k(rt,Math.cos(a)*r),[0,Math.sin(a)*r+Math.sin(k*3.14)*.05,0]));R.draw(blob,frameM(p,dir,rt,.0045+.004*k,.045+.05*k,.0045+.004*k),{tint:[.86,.94,1],alpha:.55,noShadow:1})}
    for(let i=0;i<2;i++)puff(V3.a(sp3.p,[(Math.random()-.5)*.12,(Math.random()-.5)*.12,(Math.random()-.5)*.12]),sp3.n,[.88,.95,1],'drop')}}
  else if(sp3){const lift=tool==='kam'?.02:.004,wob=tool==='ros'?[Math.cos(t*11)*.035,Math.sin(t*11)*.035]:[0,0],n=sp3.n;let fwd=V3.s(mvd,V3.k(n,V3.d(mvd,n)));if(V3.d(fwd,fwd)<.05)fwd=V3.s([0,-1,.2],V3.k(n,-n[1]));fwd=V3.n(fwd);const sd=V3.x(n,fwd),p=V3.a(V3.a(V3.a(sp3.p,V3.k(n,lift)),V3.k(sd,wob[0])),V3.k(fwd,wob[1])),ts=1.7;
   // vingers wijzen schuin omhoog over de vacht, de arm komt van rechtsonder; het gereedschap steekt aan beide kanten onder de hand uit
   const pr=v=>V3.n(V3.s(v,V3.k(n,V3.d(v,n)))),fing=pr(V3.a(V3.k(upv,.62),V3.k(rt,-.78))),acr=V3.x(n,fing);R.draw(TM[tool],M4.ch(frameM(p,n,tool==='mes'||tool==='kam'?fing:acr),M4.S(ts)),{noShadow:1});
   const hh={spons:.056,hard:.060,zacht:.052,ros:.038,mes:.085,kam:.058}[tool]*ts,hp=V3.a(p,V3.a(V3.k(n,hh),V3.k(fing,-.03*ts))),sh=V3.a(hp,V3.a(V3.k(fing,-.72),V3.k(n,.20)));drawHand(R,HAND,hp,n,fing,.2,sh)}
  // stof, kruimels en druppels
  parts.forEach(s=>{s.l+=dt;const gr=s.k==='dust'?-.00012:-.0016;s.v[1]+=gr*dt;s.p=V3.a(s.p,V3.k(s.v,dt*(s.k==='dust'?.55:.9)));if(s.p[1]<.03){s.p[1]=.03;s.v=[0,0,0]}const k=s.l/s.m,r=s.s*(s.k==='dust'?1+k*2.2:1);R.draw(blob,M4.ch(M4.T(...s.p),M4.S(r,s.k==='drop'?r*1.7:r,r)),{tint:s.c,alpha:s.k==='dust'?.34*(1-k):.85*(1-k*k),noShadow:1})});parts=parts.filter(s=>s.l<s.m);
  if(S0.wet>.15&&Math.random()<S0.wet*.5){const q=pts[Math.floor(Math.random()*total)];if(q.drop>.3)puff(q.p,[q.n[0],-1,q.n[2]],[.80,.90,1],'drop')}
  const pc=x=>Math.round(x*100);let step;
  if(W){const dry=pts.filter(q=>!q.head&&q.wet>=.3).length/nB;step=S0.body>.10&&dry<.35?'Stap 1: maak het lijf van '+nm+' nat met de slang (niet het hoofd).':S0.body>.09?'Stap 2: zeep de modder los met de spons.':S0.foam>.04?'Stap 3: spoel alle shampoo eraf met de slang.':S0.head>.03?'Stap 4: nu het hoofd. Tik op Hoofd en veeg de modder weg met de spons.':S0.wet>.12?'Stap 5: haal het water eraf met het zweetmes.':'<b class="ok">Mooi schoon! Tik op Klaar.</b>'}
  else step=S0.body>.05?'Stap 1: maak de modder los met de roskam. Benen: harde borstel.':S0.head>.02?'Stap 2: tik op Hoofd en maak het gezicht schoon met de zachte borstel.':S0.dust>.18?'Stap 3: veeg het stof weg met de harde borstel.':tangle>.12&&!alp?'Stap 4: kam de klitten uit manen en staart.':S0.shine<.45?'Stap 5: borstel met de zachte borstel tot '+nm+' glanst.':'<b class="ok">Wat glanst '+nm+'! Tik op Klaar.</b>';
  hudLabel(hud,'winfo',step+(msg?'<br>'+msg:''),'cue');const br=(n,v,c)=>`<span>${n} <i style="--v:${Math.max(0,Math.min(100,pc(v)))}%;--c:${c}"></i></span>`;
  bars.innerHTML=W?br('Modder',S0.body/.6,'#9a6a40')+br('Hoofd vuil',S0.head/.25,'#b98a5a')+br('Shampoo',S0.foam/.5,'#e8e3d0')+br('Nat',S0.wet/.6,'#4aa3df'):br('Modder',S0.mud/.5,'#9a6a40')+br('Stof',S0.dust/.8,'#cbbfa6')+(alp?'':br('Klitten',tangle,'#b06a8a'))+br('Glans',S0.shine/.6,'#f0c040');
  if(msg!==g.lm){g.lm=msg;g.mt=t}if(msg&&t-g.mt>4)msg='';if(!down||tool!=='slang')pts.forEach(q=>{if(q.drop>0)q.drop=Math.max(0,q.drop-dt*.0004)});
 });
}

// uitslag verwerken
function washResult(h,r){
 if(r.quit)return 'Je stopt met wassen.';
 const L=[];h.sweat=Math.round(r.sweat*100);h.dirt=Math.max(0,Math.round(Math.min(h.dirt||0,r.mud*120)));
 const good=Math.max(0,Math.min(1,r.clean));h.groom=cl(h.groom+Math.round(15+good*45));h.bond=cl(h.bond+2+Math.round(Math.min(3,r.happy)*2)-r.head*3);
 L.push(good>.9?`${h.name} is brandschoon en glanst.`:good>.6?`${h.name} is grotendeels schoon.`:`Er zit nog flink wat modder op ${h.name}.`);
 if(r.happy>=.5)L.push('Het hoofd afsponzen vond '+h.name+' heerlijk: de band groeit.');
 if(r.head)L.push(`Je spoot ${r.head}× in het gezicht. Dat vond ${h.name} niet leuk.`);
 if(r.foam>.06){h.health=cl(h.health-4);h.groom=cl(h.groom-10);L.push('Er bleef shampoo in de vacht zitten. Dat gaat jeuken (gezondheid −4).')}
 if(r.wet>.15&&r.winter){h.health=cl(h.health-8);if(Math.random()<.35&&!h.sick)h.sick={t:'griep',d:4,dmg:7};L.push('Het is winter en '+h.name+' is nat de stal in gegaan. Kou gevat (gezondheid −8)!')}
 else if(r.wet>.15)L.push('Nog wat nat, maar in dit weer droogt dat vanzelf.');
 return L.join(' ');
}
function groomResult(h,r){
 if(r.quit)return 'Je stopt met poetsen.';
 const L=[],good=Math.max(0,Math.min(1,1-r.dust*.9-r.mud*1.2-r.tangle*.15)),was=h.groom;h.dirt=Math.min(h.dirt||0,Math.round(r.mud*120));h.sweat=Math.min(h.sweat||0,Math.round(r.sweat*100));
 h.groom=cl(Math.max(was,Math.round(good*88+Math.min(1,r.shine/.5)*12)));const bd=2+Math.round(good*3+Math.min(3,r.happy)*2)-r.head*2;h.bond=cl(h.bond+Math.round(bd*persMod(h,'bond')));
 L.push(good>.85&&r.shine>.4?`${h.name} glanst als een spiegel.`:good>.7?`${h.name} ziet er netjes uit.`:`${h.name} is een beetje schoner, maar er zit nog stof of modder in de vacht.`);
 if(r.tangle<.15)L.push('Manen en staart zijn vrij van klitten.');else if(BREEDS[h.b].k!=='alpaca')L.push('Er zitten nog klitten in de manen.');
 if(r.happy>=.5)L.push('De zachte borstel op het hoofd was heerlijk: de band groeit.');if(r.head)L.push(`Een harde borstel op het hoofd vond ${h.name} niet fijn.`);
 return L.join(' ');
}
