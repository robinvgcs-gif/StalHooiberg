/* Stal de Hooiberg — seizoenen en weer, karakters, hond en kat, veiling, concurrent, evenementen, kleurgenen, keuringen, dieven, kampioenschappen */

const SEASONS=['lente','zomer','herfst','winter'];
const WX={zon:'zonnig',bewolkt:'bewolkt',regen:'regen',storm:'storm',sneeuw:'sneeuw',hitte:'hittegolf',mist:'mist'};
const WXP={lente:[['zon',4],['bewolkt',3],['regen',3]],zomer:[['zon',5],['hitte',3],['bewolkt',2],['regen',1]],herfst:[['bewolkt',3],['regen',4],['storm',1],['mist',2]],winter:[['bewolkt',3],['sneeuw',3],['regen',2],['mist',2],['zon',1]]};
const WXF={zon:1,bewolkt:.95,hitte:.75,regen:.5,storm:.2,sneeuw:.4,mist:.7};
const season=()=>SEASONS[Math.floor((S.day-1)/28)%4];
const PERS={schrikkerig:'Schrikt snel: lessen en wedstrijden zijn riskanter.',lui:'Traint langzamer, maar is makkelijk in de omgang.',bijterig:'Bijt soms tijdens het verzorgen. Kinderen vinden hem eng.',knuffelkont:'Hecht snel en is geliefd bij leerlingen.',eigenwijs:'Doet liever zijn eigen zin, vooral bij dressuur.',braaf:'Ideaal lespaard: rustig en betrouwbaar.',vurig:'Veel energie: traint snel, maar lastig voor beginners.'};
function persMod(h,k){const t={train:{lui:.8,vurig:1.2,eigenwijs:.9},les:{bijterig:.9,knuffelkont:1.1,braaf:1.15,vurig:.9,schrikkerig:.9},bond:{knuffelkont:1.5,bijterig:.7},comp:{schrikkerig:.9,vurig:1.05,eigenwijs:.95}};return (t[k]&&t[k][h.pers])||1}
const PRED={ster:{n:'Ster',m:1.3},kroon:{n:'Kroon',m:1.5},pref:{n:'Preferent',m:1.8},goed:{n:'Goedgekeurd',m:1.8}};
const predMult=h=>h.pred?PRED[h.pred].m:1;
const CH={n:{n:'Nederlands Kampioenschap',fee:250,prize:5000,every:28,off:21},i:{n:'Internationale Grand Prix',fee:600,prize:15000,every:56,off:42}};
const RIVAL='Manege De Gouden Teugel';
const special=h=>['eenhoorn','ezel','alpaca'].includes(BREEDS[h.b].k);

/* ---------- genen ---------- */
function genesFromCoat(c){const r=()=>Math.random()<.5,g={E:['E',r()?'E':'e'],A:[r()?'A':'a',r()?'A':'a'],Cr:[0,0],G:[0,0],TO:[0,0],D:[0,0],LP:[0,0],Rn:[0,0]};
 const red=()=>g.E=['e','e'],bay=()=>g.A[0]='A',blk=()=>g.A=['a','a'];
 ({vos:red,vlasvos:()=>{red();g.D[0]=1},bruin:bay,dbruin:bay,zwart:blk,zilver:blk,schimmel:()=>g.G[0]=1,appel:()=>g.G[0]=1,isabel:()=>{red();g.Cr[0]=1},cremello:()=>{red();g.Cr=[1,1]},goud:()=>{bay();g.Cr[0]=1},falb:()=>{bay();g.D[0]=1},muis:()=>{blk();g.D[0]=1},fjord:()=>{bay();g.D[0]=1},zwartbont:()=>{blk();g.TO[0]=1},bruinbont:()=>{bay();g.TO[0]=1},vosbont:()=>{red();g.TO[0]=1},tijger:()=>g.LP[0]=1,deken:()=>g.LP[0]=1,stekel:()=>{red();g.Rn[0]=1},blauw:()=>{blk();g.Rn[0]=1}}[c]||(()=>{}))();
 return g}
function coatFromGenes(g){const has=k=>g[k]&&(g[k][0]||g[k][1]),red=g.E[0]==='e'&&g.E[1]==='e',bay=!red&&(g.A[0]==='A'||g.A[1]==='A'),cr=(g.Cr[0]?1:0)+(g.Cr[1]?1:0);
 let c=red?'vos':bay?(Math.random()<.5?'bruin':'dbruin'):'zwart';
 if(cr===2)c='cremello';else if(cr===1)c=red?'isabel':bay?'goud':'zwart';
 if(has('D')&&cr<2)c=red?'vlasvos':bay?'falb':'muis';
 if(has('Rn'))c=red?'stekel':'blauw';
 if(has('TO'))c=red?'vosbont':bay?'bruinbont':'zwartbont';
 if(has('LP'))c=Math.random()<.5?'tijger':'deken';
 if(has('G'))c=Math.random()<.5?'schimmel':'appel';
 return c}
function inherit(a,b){const o={};for(const k of Object.keys(a))o[k]=[pick(a[k]),pick(b[k]||a[k])];return o}
function geneTxt(g){if(!g)return '';const x=(k,n)=>g[k][0]&&g[k][1]?`${n}/${n}`:g[k][0]||g[k][1]?`n/${n}`:'';return [g.E.join(''),g.A.join(''),x('Cr','Cr'),x('D','D'),x('G','G'),x('TO','TO'),x('LP','LP'),x('Rn','Rn')].filter(Boolean).join(' · ')}
function extraHorse(h){h.pers=h.pers||pick(Object.keys(PERS));if(!special(h)&&!h.genes)h.genes=genesFromCoat(h.coat);h.pred=h.pred||null}
function geneBirth(f,m,s){if(special(f)||special(m))return;const sg=s.genes||genesFromCoat(pick(BREEDS[s.b].c));f.genes=inherit(m.genes||genesFromCoat(m.coat),sg);f.coat=coatFromGenes(f.genes)}

function ensureExtra(){
 S.wx=S.wx||'zon';S.pets=S.pets||{};S.blankets=S.blankets||0;S.secure=S.secure||0;S.stolen=S.stolen||[];S.champ=S.champ||{};S.lessonDisc=S.lessonDisc||0;
 S.rival=S.rival||{rep:30,dead:false,lowDays:0};S.event=S.event||null;S.auction=S.auction||null;
 S.horses.forEach(extraHorse);S.market.forEach(extraHorse);(S.offers||[]).forEach(o=>extraHorse(o.h));
}
function extraLessonF(){return (S.lessonDisc>0?.85:1)*(S.b.hal===0&&(S.wx==='regen'||S.wx==='storm'||S.wx==='sneeuw')?.7:1)}
function wxChip(){return `${season()} · ${WX[S.wx]}`}

/* ---------- nacht en ochtend ---------- */
function extraNight(lines){dirtNight(lines);
 const wint=season()==='winter',hs=S.horses.filter(h=>!isPet(h)&&h.age>=1);
 // dekens en weer
 if(wint){const no=hs.slice(S.blankets);no.forEach(h=>{h.health-=S.wx==='sneeuw'?5:3;h.energy=cl(h.energy-10)});if(no.length)lines.push(`${no.length} paard(en) zonder winterdeken hebben het koud`)}
 if(S.wx==='hitte'){hs.forEach(h=>{h.groom=cl(h.groom-10);if(S.b.wei<2)h.health-=2});lines.push('Het was bloedheet. Paarden zonder schaduw en water hadden het zwaar')}
 if(season()==='zomer')hs.forEach(h=>h.groom=cl(h.groom-6));
 if(S.wx==='regen'||S.wx==='sneeuw')hs.forEach(h=>h.clean=cl(h.clean-8));
 hs.forEach(h=>h.health=Math.max(0,Math.min(maxHealth(h),h.health)));
 // dieren
 const pc=(S.pets.hond?2:0)+(S.pets.kat?2:0);if(pc)spend(pc,'Hond en kat');if(S.pets.hond)S.rep+=.02;if(S.secure)spend(3,'Beveiliging');
 weiNight(lines);
 // de wolf
 const prey=S.horses.filter(h=>isPet(h)&&!(h.sick&&h.sick.t==='wolfbeet'));
 if(prey.length&&Math.random()<(.025+(season()==='winter'?.03:0))*(S.pets.hond?.4:1)*(S.b.wei>=3?.7:1)){const h=pick(prey);h.health=Math.max(12,h.health-55);h.sick={t:'wolfbeet',d:99,dmg:0};h.lame=Math.max(h.lame,3);
  const Z=S.b.kliniek>=1&&has3D()?[['zelf','Zelf oplappen in de behandelruimte (3D)']]:[];
  S.pending.push({k:'wolf',hid:h.id,title:`De wolf heeft ${h.name} aangevallen!`,text:`Vannacht is er een wolf over het hek gesprongen. ${h.name} heeft diepe bijtwonden, maar leeft nog. Wat doe je?`,opts:[['arts',`Dierenarts laat ${kind(h)==='alpaca'?'haar':'hem'} oplappen (${eur(vet(250))})`],...Z,['laat','Laten inslapen']]});log(`De wolf viel ${h.name} aan.`)}
 // goedgekeurde hengsten
 own().filter(h=>h.pred==='goed'&&h.age>=3).forEach(h=>{if(Math.random()<.2){const a=300+R0(5)*50;earn(a,'Dekgeld');lines.push(`Een fokker betaalt ${eur(a)} dekgeld voor goedgekeurde hengst ${h.name}`)}});
 // dieven
 const valuable=own().filter(h=>!isPet(h)&&h.age>=1&&!h.boarder);
 if(valuable.length&&Math.random()<(.008+valuable.length*.0015)*(S.pets.hond?.4:1)*(S.secure?.3:1)){
  const h=valuable.sort((a,b)=>value(b)-value(a))[0],v=value(h);S.horses=S.horses.filter(x=>x!==h);let paid=0,txt=`Paarddieven! Vannacht is ${h.name} uit de stal gestolen.`;
  if(S.ins.dier){if(!S.secure)txt+=' Henk van de verzekering: "Artikel 12: diefstal is alleen gedekt als u camera\'s en sloten heeft." Geen uitkering.';else{const no=henk();if(no)txt+=` Henk weigert: "${no}"`;else{paid=Math.round(v*.6);earn(paid,'Verzekering');S.ins.claims++;S.ins.last=S.day;txt+=` De verzekering keert ${eur(paid)} uit.`}}}
  S.stolen.push({h,days:3+R0(6),paid});txt+=' De politie zoekt mee.';S.pending.push({k:'info',title:'Paarddieven!',text:txt});log(`${h.name} gestolen.`)}
 for(const st of [...S.stolen]){if(--st.days>0)continue;S.stolen=S.stolen.filter(x=>x!==st);
  if(Math.random()<.3){if(st.paid)spend(st.paid,'Terugbetaling verzekering');S.horses.push(st.h);S.pending.push({k:'info',hid:st.h.id,title:`${st.h.name} is terug!`,text:`De politie heeft ${st.h.name} gevonden bij een handelaar in het buitenland. Het paard is wat mager, maar weer thuis.${st.paid?` De verzekering wil wel haar ${eur(st.paid)} terug.`:''}`});st.h.food=30;st.h.bond=cl(st.h.bond-15)}
  else lines.push(`De politie heeft het onderzoek naar ${st.h.name} gestaakt. Het paard blijft spoorloos`)}
 // concurrent
 const R_=S.rival;if(!R_.dead){R_.rep=Math.max(5,Math.min(95,R_.rep+(Math.random()-.45)*1.5));
  if(S.rep-R_.rep>30)R_.lowDays++;else R_.lowDays=0;
  if(R_.lowDays>=10){R_.dead=true;const hs2=[mkHorse({age:6+R0(6)}),mkHorse({age:5+R0(6)})];hs2.forEach(h=>{h.sk=Object.fromEntries(DK.map(k=>[k,cl(h.sk[k]+20)]));h.cheap=1});S.market.push(...hs2);S.pending.push({k:'info',title:`${RIVAL} is failliet!`,text:'Jouw manege was gewoon beter. De concurrent sluit de deuren en twee van hun goed getrainde paarden staan voor een zacht prijsje bij de handelaar.'})}
  else if(Math.random()<.06)rivalMove()}
 if(S.lessonDisc>0)S.lessonDisc--;
}
function rivalMove(){const t=pick(['stunt','roddel','pension','leerling']);const P=x=>S.pending.push(x);
 if(t==='stunt')P({k:'rival',t,title:`${RIVAL} stunt met prijzen`,text:'De concurrent geeft een week lang lessen voor de halve prijs. Je leerlingen twijfelen.',opts:[['match','Prijzen verlagen (lessen 15% goedkoper, 7 dagen)'],['reclame','Reclame maken (€ 300)'],['negeer','Negeren (minder leerlingen)']]});
 else if(t==='roddel')P({k:'rival',t,title:'Roddels over je stal',text:`Iemand van ${RIVAL} vertelt rond dat jouw paarden verwaarloosd worden.`,opts:[['reclame','Open stal-filmpje laten maken (€ 300)'],['negeer','Negeren (reputatie daalt)']]});
 else if(t==='pension'&&S.offers.length){S.offers.shift();P({k:'info',title:'Pensionklant weggekaapt',text:`${RIVAL} heeft een pensionklant weggekaapt met een goedkoper aanbod.`})}
 else{S.students=S.students.filter((s,i)=>s.guest||i%3);P({k:'info',title:'Leerlingen overgestapt',text:`Een paar dagjesmensen zijn vandaag naar ${RIVAL} gegaan.`})}
}
function resolveRival(ev,a){if(a==='match'){S.lessonDisc=7;return 'Je lessen zijn een week goedkoper. Je leerlingen blijven.'}if(a==='reclame'){if(S.money<300)return 'Je hebt geen geld voor reclame.';spend(300,'Reclame');S.rep+=4;S.rival.rep-=3;return 'De reclame werkt: meer mensen kennen je stal.'}
 if(ev.t==='stunt'){S.students=S.students.filter((s,i)=>s.guest||i%2);return 'Je verliest een paar leerlingen aan de concurrent.'}S.rep-=4;return 'De roddels doen je reputatie geen goed.'}
function extraMorning(lines){
 const old=season();S.wx=(()=>{const o=WXP[season()];let s=o.reduce((a,x)=>a+x[1],0)*Math.random();for(const [n,w] of o){s-=w;if(s<=0)return n}return o[0][0]})();
 if((S.day-1)%28===0){const sn=season();if(sn==='winter'){S.hayP=Math.round(S.hayP*1.35);lines.push(`De winter is begonnen: hooi is duurder (${eur(S.hayP)}) en paarden hebben een winterdeken nodig`)}else if(sn==='lente'){S.hayP=Math.max(35,Math.round(S.hayP*.75));lines.push('Het is lente! Het gras groeit weer en hooi wordt goedkoper')}else lines.push(`Het is ${sn} geworden`)}
 lines.push(`Weer vandaag: ${WX[S.wx]}`);
 if(S.lessonDisc===0&&S.rival&&!S.rival.dead&&S.rival.rep>S.rep+10)S.students=S.students.filter((s,i)=>s.guest||i%4);
 if(S.day%7===5&&!quar()){const lot=mkHorse({age:R0(2)?1+R0(2):5+R0(6),uni:true});lot.sk=Object.fromEntries(DK.map((k,i)=>[k,lot.age<3?0:cl(lot.sk[k]+15*BREEDS[lot.b].t[i])]));lot.pot=1.15;if(Math.random()<.4)lot.pred=lot.sex==='hengst'&&lot.age>=3?'goed':'ster';S.auction={lot,day:S.day};lines.push('Vandaag is de paardenveiling in het dorp')}else if(S.auction&&S.auction.day!==S.day)S.auction=null;
 if(S.event&&S.event.day===S.day){const e=S.event;S.event=null;eventOutcome(e)}
 if(S.day%28===14)lines.push('Vandaag is er keuring van het stamboek (zie Fokken)');
 for(const t of ['n','i'])if(champToday(t)&&DK.some(k=>champOpen(t,k)))lines.push(`Vandaag: ${CH[t].n}!`);
}

/* ---------- evenementen ---------- */
const EVT={open:{n:'Open dag',cost:300,req:()=>true,rq:'',d:'Iedereen mag kijken en een proefles doen. Trekt nieuwe leerlingen.'},kamp:{n:'Ponykamp',cost:500,req:()=>S.b.gast>=1,rq:'gastenverblijf',d:'Een kamp vol kinderen: lessen, verzorgen en logeren.'},wed:{n:'Eigen springwedstrijd',cost:1200,req:()=>S.b.hal>=2,rq:'rijhal met 2 sterren',d:'Organiseer je eigen wedstrijd met inschrijfgeld en publiek.'}};
function eventOutcome(e){const f=WXF[S.wx]*(S.b.hal>=1&&e.t!=='open'?Math.max(.8,WXF[S.wx]):1),E=EVT[e.t];let inc=0,txt='';
 if(e.t==='open'){const v=Math.round((40+S.rep*2)*f);inc=v*3+v*KANT[S.b.kantine];S.rep+=3*f;for(let i=0;i<Math.round(2*f);i++)S.students.push({id:S.nextId++,name:pick(GUESTS),lvl:1,xp:0,disc:'spr',guest:false});txt=`Er kwamen ${v} bezoekers.`}
 else if(e.t==='kamp'){const k=Math.round(8*f+2);inc=k*90;S.rep+=2*f;txt=`${k} kinderen deden mee aan het kamp.`}
 else{const n=Math.round((20+S.rep*.6)*f);inc=n*35+n*2*KANT[S.b.kantine];S.rep+=5*f;txt=`Er deden ${n} ruiters mee en het publiek genoot.`}
 inc=Math.round(inc);earn(inc,E.n);const flop=f<.5;if(flop)S.rep-=2;
 S.pending.push({k:'info',title:`${E.n}: ${flop?'een flop':'geslaagd!'}`,text:`Het weer: ${WX[S.wx]}. ${txt} Opbrengst ${eur(inc)} (kosten waren ${eur(E.cost)}).${flop?' Door het slechte weer viel het tegen.':''}`})}
function extraOffice(){const r=S.rival;
 return `<h3 class="h3">Evenementen</h3>${S.event?`<p>Gepland: <b>${EVT[S.event.t].n}</b> op dag ${S.event.day}. Hopelijk wordt het mooi weer!</p>`:`<div class="grid">${Object.entries(EVT).map(([k,e])=>`<div class="card"><h3>${e.n}</h3><p>${e.d}</p><div class="price">${eur(e.cost)}</div><button class="btn" data-evt="${k}" ${!e.req()||S.money<e.cost?'disabled':''}>${e.req()?'Plannen over 3 dagen':'Nodig: '+e.rq}</button></div>`).join('')}</div>`}
 <h3 class="h3">De concurrentie</h3><div class="card"><h3>${RIVAL}</h3>${r.dead?'<p class="done">Failliet. Jij bent de beste manege van de streek!</p>':`<p>Reputatie ${Math.round(r.rep)} tegen jouw ${Math.round(S.rep)}. ${S.rep-r.rep>30?`Blijf ze ${10-r.lowDays} dagen ver voor, dan gaan ze failliet.`:r.rep>S.rep+10?'Ze zijn populairder: je krijgt minder dagjesmensen.':'Het is een nek-aan-nekrace.'}</p>`}</div>`}

/* ---------- dorp: veiling, dekens, dieren, beveiliging ---------- */
function extraDorp(){const a=S.auction&&S.auction.day===S.day?S.auction:null,sellable=own().filter(h=>!isPet(h)&&h.age>=1);
 return `<h3 class="h3">Paardenveiling (elke vrijdag)</h3>${quar()?`<p class="warn">${qNote}</p>`:a?`<div class="grid"><div class="card">${horseSVG(a.lot)}<h3>${esc(a.lot.name)}${a.lot.pred?` <span class="lvl">${PRED[a.lot.pred].n}</span>`:''}</h3><p>${BREEDS[a.lot.b].n}, ${COATS[a.lot.coat][0]}, ${a.lot.sex}, ${a.lot.age} jaar · ${a.lot.pers}</p><div class="bars skills">${skillBars(a.lot)}</div><button class="btn" data-auc="1" ${freeBoxes()<1?'disabled':''}>${freeBoxes()<1?'Geen box vrij':'Meebieden'}</button></div>
 <div class="card"><h3>Zelf een paard laten veilen</h3><p>De opbrengst is een gok: misschien veel meer dan bij de handelaar, misschien minder. Het veilinghuis rekent 8%.</p><select id="aucS" aria-label="Paard">${sellable.map(h=>`<option value="${h.id}">${esc(h.name)} (taxatie ${eur(value(h))})</option>`).join('')}</select><button class="btn2" data-aucsell="1" ${sellable.length?'':'disabled'}>Laten veilen</button></div></div>`:'<p class="note">Vandaag is er geen veiling. Kom vrijdag terug.</p>'}
 <h3 class="h3">Dierenwinkel en beveiliging</h3><div class="grid">
 <div class="card"><h3>Winterdeken</h3><p>In de winter heeft elk paard een deken nodig, anders wordt het ziek. Je hebt er ${S.blankets}.</p><div class="price">${eur(60)}</div><button class="btn" data-blanket="1" ${S.money<60?'disabled':''}>Kopen</button></div>
 <div class="card"><h3>Stalkat</h3><p>Vangt de ratten in de voerkist. Kost € 2 per dag aan voer.</p>${S.pets.kat?`<p class="done">${esc(S.pets.kat)} woont op je stal</p>`:`<div class="price">${eur(40)}</div><button class="btn" data-pet="kat" ${S.money<40?'disabled':''}>Adopteren</button>`}</div>
 <div class="card"><h3>Waakhond</h3><p>Schrikt paarddieven af en bezoekers vinden hem leuk. Kost € 2 per dag.</p>${S.pets.hond?`<p class="done">${esc(S.pets.hond)} bewaakt je erf</p>`:`<div class="price">${eur(150)}</div><button class="btn" data-pet="hond" ${S.money<150?'disabled':''}>Adopteren</button>`}</div>
 <div class="card"><h3>Camera's en sloten</h3><p>Veel minder kans op diefstal, en de verzekering dekt diefstal alleen hiermee. € 3 per dag abonnement.</p>${S.secure?'<p class="done">Geïnstalleerd</p>':`<div class="price">${eur(800)}</div><button class="btn" data-secure="1" ${S.money<800?'disabled':''}>Installeren</button>`}</div></div>`}
function auctionLive(){const a=S.auction;if(!a)return;const h=a.lot,v=value(h);
 const bidders=['handelaar Van Dijk','fokker uit Duitsland','mevrouw Brink','stal De Eik'].map(n=>({n,max:Math.round(v*rnd(.7,1.4)/50)*50}));
 let price=Math.round(v*.45/50)*50,lead=pick(bidders).n,ticks=6,done=false;const step=()=>Math.max(50,Math.round(price*.05/50)*50);
 showDlg(`Veiling: ${h.name}`,`<div class="evh">${horseSVG(h)}</div><div class="auc"><div id="aP" class="big"></div><div id="aL"></div><div id="aT" class="note"></div></div>`,`<div class="row" style="margin-top:10px"><button class="btn" id="aBid" style="flex:2"></button><button class="btn2" id="aStop">Stoppen</button></div>`);
 const ui=()=>{if(!$('aP'))return;$('aP').textContent=eur(price);$('aL').innerHTML=lead==='jij'?'<b class="done">Jij hebt het hoogste bod!</b>':`Hoogste bod: ${lead}`;$('aT').textContent=ticks<=3?['','Eenmaal… andermaal… VERKOCHT!','Eenmaal… andermaal…','Eenmaal…'][ticks]||'':'';$('aBid').textContent=`Bied ${eur(price+step())}`;$('aBid').disabled=done||lead==='jij'||S.money<price+step()};
 const fin=()=>{done=true;clearInterval(iv);if(!$('aP'))return;
  if(lead==='jij'){if(freeBoxes()<1){$('aL').innerHTML='<b class="warn">Geen box vrij! De koop gaat niet door en je betaalt 10% boete.</b>';spend(Math.round(price*.1),'Veilingboete')}else{spend(price,'Veiling');S.horses.push(h);extraHorse(h);S.sel=h.id;S.auction=null;log(`${h.name} gekocht op de veiling voor ${eur(price)}.`);$('aL').innerHTML=`<b class="done">Gefeliciteerd! ${esc(h.name)} is van jou voor ${eur(price)}.</b>`}}
  else{S.auction=null;$('aL').innerHTML=`Verkocht aan ${lead} voor ${eur(price)}.`}
  $('aStop').textContent='Verder';$('aStop').id='dlgOk';$('aBid').disabled=true;render()};
 const iv=setInterval(()=>{if(!$('aP')){clearInterval(iv);return}
  const want=bidders.filter(b=>b.n!==lead&&b.max>=price+step());
  if(want.length&&Math.random()<(lead==='jij'?.7:.35)){price+=step();lead=pick(want).n;ticks=6}else ticks--;
  if(ticks<=0)fin();ui()},800);
 $('aBid').onclick=()=>{if(done||S.money<price+step())return;price+=step();lead='jij';ticks=6;ui()};
 $('aStop').onclick=()=>{if(!done){clearInterval(iv);done=true;S.auction=null}$('ov').classList.remove('on');render()};ui()}
function auctionSell(id){const h=H(id);if(!h||quar())return;const v=value(h),final=Math.round(v*rnd(.6,1.5)/50)*50,fee=Math.round(final*.08);
 S.horses=S.horses.filter(x=>x!==h);earn(final,'Veiling');spend(fee,'Veilingkosten');S.auction&&(S.auction.sold=1);log(`${h.name} geveild voor ${eur(final)}.`);
 showDlg(`Veiling: ${h.name}`,`<div class="evh">${horseSVG(h)}</div><p>De hamer valt bij <b>${eur(final)}</b>! Na ${eur(fee)} veilingkosten hou je ${eur(final-fee)} over. De taxatie was ${eur(v)}: ${final>v?'een topprijs!':'dat viel tegen.'}</p>`)}

/* ---------- fokken: keuring ---------- */
function keuring(h){if(S.money<75)return;spend(75,'Keuring');
 const sc=BREEDS[h.b].p/40+happy(h)*.25+h.health*.2+(h.groom>80?6:0)+Object.values(h.sk).reduce((a,b)=>a+b,0)/12-(h.inbred||0)*18+rnd(-10,10)+(h.pot>1?6:0);
 let res;if(h.sex==='hengst'&&h.age>=3)res=sc>=80?'goed':null;else res=sc>=88?(h.pred==='kroon'&&S.foals>=3?'pref':'kroon'):sc>=72?'ster':null;
 if(res&&(!h.pred||PRED[res].m>PRED[h.pred].m))h.pred=res;
 const t=res?`${h.name} krijgt het predicaat ${PRED[res].n}! Dat maakt ${h.sex==='hengst'?'hem':'haar'} ${Math.round((PRED[res].m-1)*100)}% meer waard.`:`${h.name} is afgewezen door de jury (score ${Math.round(sc)}).`;
 if(res)S.rep+=2;log('Keuring: '+t);return t}
function extraFok(){const day=S.day%28===14,c=own().filter(h=>!isPet(h)&&h.age>=1&&!special(h));
 const gen=own().filter(h=>h.genes);
 return `<h3 class="h3">Stamboek en keuring</h3><p>Elke maand (dag 14 van de maand) keurt het stamboek paarden. Merries kunnen Ster, Kroon of Preferent worden, hengsten vanaf 3 jaar kunnen worden goedgekeurd: dan betalen andere fokkers dekgeld. Een goed verzorgd, gepoetst en getraind paard scoort beter. Keuren kost € 75.</p>
 ${day?`<div class="row"><select id="keurS" aria-label="Paard">${c.map(h=>`<option value="${h.id}">${esc(h.name)} (${h.sex}, ${h.age} jaar${h.pred?', '+PRED[h.pred].n:''})</option>`).join('')}</select><button class="btn" data-keur="1" ${!c.length||S.money<75?'disabled':''}>Laten keuren</button></div>`:`<p class="note">Volgende keuring over ${(14-S.day%28+28)%28||28} dagen.</p>`}
 <h3 class="h3">Kleurgenen</h3><p>Vachtkleuren erven echt door. E/e bepaalt zwart of vos, A/a bruin of zwart, en Cr (crème), D (falb), G (schimmel), TO (bont), LP (tijger) en Rn (schimmelharig) geven de rest. Twee vossen (ee × ee) geven altijd een vos, en twee keer Cr geeft cremello.</p>
 <div class="grid">${gen.slice(0,12).map(h=>`<div class="card"><b>${esc(h.name)}</b><span>${COATS[h.coat][0]}</span><code>${geneTxt(h.genes)}</code></div>`).join('')}</div>`}

/* ---------- rijden: kampioenschappen ---------- */
const champOpen=(t,k)=>t==='n'?!!(S.zwin&&S.zwin[k]):!!S.champ['n'+k];
const champToday=t=>S.day%CH[t].every===CH[t].off;
const champNext=t=>{let d=S.day;while(d%CH[t].every!==CH[t].off)d++;return d};
function extraRide(){const h=H(S.rideSel);if(!h)return '';const open=[];for(const t of ['n','i'])for(const k of DK)if(champOpen(t,k))open.push([t,k]);
 return `<h3 class="h3">Kampioenschappen</h3>${open.length?`<div class="grid">${open.map(([t,k])=>{const today=champToday(t),done=S.cdone[t+k]===S.day,won=S.champ[t+k];return `<div class="card"><h3>${CH[t].n}: ${DISC[k].n}</h3><p>${won?'<b class="done">Je bent kampioen geweest!</b> ':''}Hoofdprijs ${eur(CH[t].prize)}, inschrijfgeld ${eur(CH[t].fee)}. ${today?'Vandaag!':`Volgende op dag ${champNext(t)}.`}</p>${today?`<button class="btn" data-ride="${t}-${k}" ${done||quar()||h.energy<60||S.money<CH[t].fee||S.hour>18?'disabled':''}>${done?'Al gereden':'Meedoen'}<small>3 uur · ${eur(CH[t].fee)}</small></button>`:''}</div>`}).join('')}</div>`:'<p class="note">Win een wedstrijd in klasse Z om je te plaatsen voor het Nederlands Kampioenschap. Win je dat, dan volgt de Internationale Grand Prix.</p>'}`}
function champPrize(t,pl){return Math.round(CH[t].prize*[1,.4,.2][pl]*(S.prof==='ruiter'?1.3:1))}

/* ---------- 3D ererondje ---------- */
function play3DLap(h,title,done){
 const {cv,R}=shell3D(`Ererondje: ${esc(title)}`,'','Het publiek staat op de banken. Geniet ervan!');
 if(!R){done();return}
 const g={run:true,off:[],done:()=>done(),R};GM=g;$('gQuit').textContent='Verder';$('gQuit').onclick=()=>end3(g,{});
 const e=new Geo();e.add(gPlane(120,120,24,24,null,(x,y,z)=>Math.hypot(x,z)<24?mixc([.84,.72,.5],[.9,.8,.6],noise3(x*.4,0,z*.4)):mixc([.34,.58,.23],[.48,.7,.3],noise3(x*.1,0,z*.1))));
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;e.add(gStand(Math.cos(a)*31,Math.sin(a)*31,20,6,Math.PI/2-a,['#d33b2c','#2f6fd1','#f0b93a','#1f9a6a'][i%4]))}
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2,b=(i+1)/36*Math.PI*2;e.add(gRod([Math.cos(a)*24,.9,Math.sin(a)*24],[Math.cos(b)*24,.9,Math.sin(b)*24],.06,.06,WHITE,6))}
 for(let i=0;i<5;i++)e.add(gCloud(-60+i*30,45,-80,6));
 const scene=R.mesh(e),sky=R.mesh(skyDome([.3,.52,.88],[.82,.9,.97])),hm=buildHorse(R,h),rid=buildRider(R,'#1b2a4a'),rib=R.mesh((()=>{const g=new Geo(),b=[.12,.22,.70],o=[.88,.42,.08];for(let i=0;i<16;i++){const a=i/16*6.283;g.add(gEll(.012,.022,.03,i%2?b:o,6),M4.ch(M4.RX(a),M4.T(0,.055,0)))}g.add(gEll(.014,.042,.042,[.95,.82,.30],12));[-1,1].forEach(s=>g.add(gBox(.006,.20,.034,s>0?b:o),M4.ch(M4.T(0,-.13,s*.022),M4.RX(s*-.14))));return g})());
 const conf=Array.from({length:160},()=>({x:rnd(-20,20),y:rnd(5,25),z:rnd(-20,20),c:pick([RED,BLUE,[.95,.8,.2],[.2,.7,.35],[1,1,1]]),r:rnd(0,6),s:rnd(.02,.05)}));
 const cm=[RED,BLUE,[.95,.8,.2],[.2,.7,.35],[1,1,1]].map(c=>R.mesh(gBox(.18,.02,.12,c)));
 let t=0,ph=0;
 SND.play('cheer');SND.play('whinny',{d:1.6});loopStart(g,dt=>{t+=dt/60;ph+=dt*.03;SND.loop('applause',1);SND.hoof(g,'canter',ph,1);if(SND.every(g,'c',2,3.6,dt))SND.play('cheer',{v:.8,pan:Math.random()*1.6-.8});const a=t*.35,x=Math.cos(a)*18,z=Math.sin(a)*18,yaw=Math.PI-a;
  R.begin({eye:[Math.cos(a+.36)*14.2,1.9,Math.sin(a+.36)*14.2],at:[x,1.45,z],fov:.85,shadowR:16},ENV.day);R.draw(sky,M4.T(0,-30,0),{unlit:1});R.draw(scene);
  R.blob(x,z,.8,1.6);const bm=drawHorse(R,hm,M4.ch(M4.T(x,0,z),M4.RY(yaw)),{gait:'canter',ph});R.draw(rid,bm);for(const s of [-1,1])R.draw(rib,M4.ch(hm.neckM,M4.T(...hm.hd(.05,-.045,s*.118))));
  conf.forEach((c,i)=>{c.y-=c.s*dt*3;if(c.y<0)c.y=rnd(15,25);R.draw(cm[i%5],M4.ch(M4.T(c.x,c.y,c.z),M4.RX(t*3+c.r),M4.RZ(t*2+c.r)))});
  $('gHud').textContent='Hoera voor '+h.name+'!';if(t>12)end3(g,{})});
}

/* ---------- kliks ---------- */
function extraClick(t,d){
 if(d.weiin){const hs=d.weiin==='all'?S.horses.filter(h=>h.out===S.day):[H(+d.weiin)].filter(Boolean);if(d.weiin==='all'&&!useTime(.25))return true;hs.forEach(h=>h.out=null);toast(hs.length===1?`${hs[0].name} staat weer in de box`:`${hs.length} paarden staan weer binnen`);render();return true}
 if(d.weigo){weiGo(d.weigo);render();return true}
 if(d.walk){if(has3D())openWalk();else toast('3D werkt niet op dit apparaat');return true}
 if(d.auc){auctionLive();return true}
 if(d.aucsell){if(!d.sure){d.sure=1;t.textContent='Zeker? Tik nogmaals';return true}auctionSell(+$('aucS').value);render();return true}
 if(d.blanket){if(S.money<60)return true;spend(60,'Winterdeken');S.blankets++;toast('Winterdeken gekocht');render();return true}
 if(d.pet){const c={kat:40,hond:150}[d.pet];if(S.money<c)return true;spend(c,'Dierenasiel');S.pets[d.pet]=pick(d.pet==='kat'?['Minoes','Tijger','Muis','Pluk','Saartje']:['Bello','Rakker','Luna','Boef','Sjors']);toast(`${S.pets[d.pet]} woont nu bij je!`);render();return true}
 if(d.secure){if(S.money<800)return true;spend(800,'Beveiliging');S.secure=1;toast('Camera\'s en sloten geïnstalleerd');render();return true}
 if(d.evt){const e=EVT[d.evt];if(S.event||!e.req()||S.money<e.cost)return true;spend(e.cost,e.n);S.event={t:d.evt,day:S.day+3};log(`${e.n} gepland op dag ${S.day+3}.`);toast(`${e.n} gepland op dag ${S.day+3}`);render();return true}
 if(d.keur){const h=H(+$('keurS').value);if(!h||!useTime(1))return true;const r=keuring(h);if(r)showDlg('Uitslag keuring',`<div class="evh">${horseSVG(h)}</div><p>${esc(r)}</p>`);render();return true}
 return false;
}
function dorpView(){return dorpView0()+extraDorp()}
function fokkenView(){return fokkenView0()+(S.b.wei>=0?extraFok():'')}
function rijdenView(){return rijdenView0()+extraRide()}
function extraPanel(h){if(isPet(h))return '';return `<p class="note"><b>Karakter:</b> ${h.pers} — ${PERS[h.pers]||''}${h.pred?` · <b>Predicaat:</b> ${PRED[h.pred].n}`:''}${h.genes?` · <b>Genen:</b> ${geneTxt(h.genes)}`:''}</p>`}
function petsSVG(st){if(!st.pets)return '';let s=`<g transform="translate(292 458)"><path d="M9 1q9 2 7 -7" stroke="#5b5046" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="10" ry="6" fill="#f4f0e8"/><path d="M0 -6q10 0 10 6q-6 3 -10 -6Z" fill="#5b5046"/><circle cx="-9" cy="-7" r="5" fill="#f4f0e8"/><path d="M-13 -10l0 -6l4 3Z M-8 -12l4 -4l0 6Z M-9 -12q6 0 5 6q-4 0 -5 -6Z" fill="#5b5046"/></g>`;
 if(st.pets.hond)s+=`<g transform="translate(575 505)"><ellipse cx="0" cy="0" rx="16" ry="8" fill="#8a5a34"/><circle cx="16" cy="-8" r="7" fill="#8a5a34"/><path d="M19 -14l5 -6l1 8Z" fill="#5a3a20"/><rect x="-12" y="4" width="4" height="10" fill="#8a5a34"/><rect x="8" y="4" width="4" height="10" fill="#8a5a34"/><path d="M-16 -2q-10 -8 -8 -14" stroke="#8a5a34" stroke-width="3" fill="none"/><circle cx="19" cy="-9" r="1.4" fill="#111"/></g>`;
 if(st.pets.kat)s+=`<g transform="translate(250 455)"><ellipse cx="0" cy="0" rx="10" ry="6" fill="#e08a1e"/><circle cx="10" cy="-6" r="5" fill="#e08a1e"/><path d="M7 -10l1 -5l3 4Z M12 -10l2 -5l2 5Z" fill="#e08a1e"/><path d="M-10 0q-8 -6 -4 -12" stroke="#e08a1e" stroke-width="2.5" fill="none"/></g>`;
 return s}
function wxOverlay(){const w=S.wx;if(w==='regen'||w==='storm')return '<div class="wxo rain"></div>';if(w==='sneeuw')return '<div class="wxo snow"></div>';if(w==='mist')return '<div class="wxo mist"></div>';if(w==='hitte')return '<div class="wxo heat"></div>';return ''}

/* ---------- groepjes naar de wei (meerdere weides) ---------- */
const weiCap=()=>[0,3,5,8,12][S.b.wei]+S.land.filter(p=>p.kind==='weiland').reduce((a,p)=>a+p.ha*2,0);
const weiOk=h=>!isPet(h)&&h.age>=1&&!h.lame&&!h.sick;
function pads(){const n=S.b.wei?Math.min(4,Math.max(2,S.b.wei)):0,land=S.land.filter(p=>p.kind==='weiland');const base=[0,3,5,8,12][S.b.wei];
 const P=[];for(let i=0;i<n;i++)P.push({i,name:i===0?'Weide bij de stal':`Weide ${i+1}`,cap:Math.max(1,Math.floor(base/n)+(i<base%n?1:0))});
 land.forEach(l=>P.push({i:P.length,name:l.name,cap:l.ha*2}));return P}
const outIn=i=>S.horses.filter(h=>h.out===S.day&&(h.pad||0)===i);
function weiCard(){
 const P=pads();
 if(!P.length)return `<div class="card wcard"><h3>Naar de wei</h3><p>Je weide is nog overwoekerd. Herstel hem eerst, dan kunnen je paarden in groepjes naar buiten.</p></div>`;
 const can=S.horses.filter(h=>weiOk(h)&&h.out!==S.day),out=S.horses.filter(h=>h.out===S.day);
 return `<div class="card wcard"><h3>Naar de wei <span class="lvl">${out.length} buiten</span></h3>
 <p>Je hebt ${P.length} aparte weides. Zet bijvoorbeeld de merries samen en elke hengst in zijn eigen wei. Buiten uitrazen geeft veel energie (+35, in de winter +25), plus voer en een betere band. 's Avonds gaan ze vanzelf naar binnen.${S.wx==='storm'||S.wx==='sneeuw'?' <b>Met dit weer staan ze liever binnen.</b>':''}</p>
 <div class="pads">${P.map(p=>{const o=outIn(p.i),st=o.filter(h=>h.sex==='hengst'&&h.age>=3).length,mr=o.filter(h=>h.sex==='merrie'&&h.age>=3).length;return `<div class="pad"><b>${esc(p.name)}</b> <span class="note">${o.length}/${p.cap}</span>${st&&mr?'<span class="warn">hengst bij merries!</span>':st>1?'<span class="warn">twee hengsten!</span>':''}<div class="row">${o.map(h=>`<button class="btn2" data-weiin="${h.id}">${esc(h.name)}${h.sex==='hengst'&&h.age>=3?' ♂':''}</button>`).join('')||'<span class="note">leeg</span>'}</div></div>`}).join('')}</div>
 ${out.length?`<button class="btn2" data-weiin="all">Alles naar binnen<small>15 min</small></button>`:''}
 ${can.length?`<h3 class="h3" style="margin-top:12px">Naar buiten brengen</h3><div class="wsel">${can.map(h=>`<label><input type="checkbox" class="wchk" value="${h.id}"> ${esc(h.name)} <small>${h.sex==='hengst'&&h.age>=3?'hengst':h.sex}</small></label>`).join('')}</div>
 <div class="row" style="margin-top:8px"><select id="padS" aria-label="Naar welke weide">${P.map(p=>`<option value="${p.i}">${esc(p.name)} (${p.cap-outIn(p.i).length} plek)</option>`).join('')}</select><button class="btn" data-weigo="sel" ${S.hour>=22?'disabled':''}>Groepje naar buiten<small>30 min</small></button></div>
 <button class="btn2" data-weigo="all" style="margin-top:8px" ${S.hour>=22?'disabled':''}>Slim verdelen: merries samen, elke hengst apart<small>30 min</small></button>`:'<p class="note">Er zijn geen paarden die nu naar buiten kunnen.</p>'}</div>`;
}
function weiGo(mode){
 const P=pads();if(!P.length)return;const free=i=>P[i].cap-outIn(i).length,plan=[];
 if(mode==='sel'){const pi=+($('padS')?.value||0);const ids=[...document.querySelectorAll('.wchk:checked')].map(x=>+x.value);if(!ids.length){toast('Vink eerst paarden aan');return}
  const n=free(pi);if(n<=0){toast('Die weide is vol');return}ids.slice(0,n).forEach(id=>plan.push([id,pi]));if(ids.length>n)toast(`Er passen er maar ${n} in die weide`)}
 else{const can=S.horses.filter(h=>weiOk(h)&&h.out!==S.day),st=can.filter(h=>h.sex==='hengst'&&h.age>=3),rest=can.filter(h=>!st.includes(h));
  const used=new Set(P.filter(p=>outIn(p.i).some(h=>h.sex==='hengst'&&h.age>=3)).map(p=>p.i));
  st.forEach(h=>{const p=P.find(p=>!used.has(p.i)&&outIn(p.i).length===0&&!plan.some(x=>x[1]===p.i));if(p){plan.push([h.id,p.i]);used.add(p.i)}});
  rest.forEach(h=>{const p=P.find(p=>!used.has(p.i)&&free(p.i)-plan.filter(x=>x[1]===p.i).length>0);if(p)plan.push([h.id,p.i])})}
 if(!plan.length){toast('Er is geen plek meer in de weides');return}
 if(!useTime(.5))return;
 const win=season()==='winter',bad=S.wx==='storm'||S.wx==='sneeuw',eg=bad?10:win?25:35;let tot=0;
 plan.forEach(([id,pi])=>{const h=H(id);if(!h)return;h.out=S.day;h.pad=pi;const e0=h.energy;h.energy=cl(h.energy+eg);tot+=h.energy-e0;h.food=cl(h.food+(win?3:10+S.b.wei*3));h.bond=cl(h.bond+(bad?0:5));h.clean=cl(h.clean+5);if(bad)h.health-=2});
 toast(`${plan.length} paard(en) in de wei: ${tot?`samen +${tot} energie`:'hun energie was al vol'}${bad?' (weinig, door het weer)':''}`);
}
function weiNight(lines){
 const out=S.horses.filter(h=>h.out===S.day&&!isPet(h));out.forEach(h=>h.energy=cl(h.energy+10));if(out.length)lines.push(`${out.length} paard(en) die in de wei stonden zijn extra uitgerust`);
 const groups={};out.forEach(h=>(groups[h.pad||0]=groups[h.pad||0]||[]).push(h));
 for(const g of Object.values(groups)){const studs=g.filter(h=>h.sex==='hengst'&&h.age>=3),mares=g.filter(h=>h.sex==='merrie'&&h.age>=3&&h.age<=22&&!h.preg);
  if(studs.length>=2&&Math.random()<.35){const a=pick(studs),b=pick(studs.filter(x=>x!==a));a.lame=Math.max(a.lame,3);a.health=cl(a.health-10);lines.push(`${a.name} en ${b.name} hebben gevochten in de wei. ${a.name} loopt kreupel`)}
  if(studs.length)mares.forEach(m=>{if(Math.random()<.25){const st=pick(studs);m.preg=6;m.sire={b:st.b,id:st.id,name:st.name,q:0,cheap:false,anc:st.anc||[],mother:st.mother,father:st.father,inbred:st.inbred,genes:st.genes};const k=kinship(m,st);lines.push(`Oeps! ${m.name} is in de wei ongepland gedekt door ${st.name}${k?` (let op: inteelt, ${INB[k]})`:''}`);log(`${m.name} ongepland gedekt door ${st.name}.`)}})}
}

/* ---------- Android terugknop ---------- */
window.androidBack=function(){
 const ov=$('ov');if(!ov||!ov.classList.contains('on'))return S&&S.view!=='erf'?(S.view='erf',render(),true):false;
 const q=$('gQuit');if(q){q.click();return true}
 const ok=$('dlgOk')||$('aStop');if(ok){ok.click();return true}
 return true;
};

/* ---------- app-updates (alleen in de Android-app) ---------- */
window.onUpdateStatus=m=>{if(String(m).startsWith('UPDATE:')){const b=document.getElementById('appUpd');if(b){b.hidden=false;b.className='btn';b.textContent=`Nieuwe versie ${m.slice(7)} installeren`}toast('Er is een nieuwe versie van de app!');return}toast(m)};
addEventListener('DOMContentLoaded',()=>{if(!window.Android)return;const b=document.getElementById('appUpd'),v=document.getElementById('appVer');
 if(b){b.hidden=false;b.addEventListener('click',e=>{e.stopPropagation();window.Android.checkUpdate(true)})}
 try{if(v)v.textContent=`App-versie ${window.Android.version()}`}catch(e){}
 setTimeout(()=>{try{window.Android.checkUpdate(false)}catch(e){}},4000)});

document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('gfx');if(!b)return;const lab=()=>b.textContent='3D: '+(GFX==='laag'?'snel (oudere telefoon)':'mooi (schaduwen)');lab();
 b.onclick=()=>{GFX=GFX==='laag'?'hoog':'laag';try{localStorage.setItem('hooiberg-gfx',GFX)}catch(e){}lab();toast&&toast('3D-kwaliteit: '+(GFX==='laag'?'snel':'mooi'))}});

/* ---------- modder en zweet ---------- */
window.addEventListener('DOMContentLoaded',function(){const fr=finishRide;finishRide=function(h,t,k,r){if(h&&!(r&&r.quit)){const dr=k==='cross'?50+(r&&r.pen?Math.min(25,r.pen/2):0):t==='hack'?22:k==='spr'||k==='dres'?8:k==='men'?18:k==='draf'?14:10;
  h.dirt=Math.min(100,(h.dirt||0)+dr);h.sweat=Math.min(100,(h.sweat||0)+(k==='cross'?100:t==='hack'?55:65))}return fr.apply(this,arguments)}});
function dirtNight(lines){const muddy=S.wx==='regen'||S.wx==='storm'||S.wx==='sneeuw';let dried=0;
 S.horses.forEach(h=>{if(isPet(h))return;if(h.out===S.day)h.dirt=Math.min(100,(h.dirt||0)+(muddy?40:18));
  if((h.sweat||0)>40){h.groom=cl(h.groom-12);dried++}h.sweat=0;if((h.dirt||0)>60)h.groom=Math.min(h.groom,Math.round(100-h.dirt*.6))});
 if(dried)lines.push(`${dried} paard(en) zijn bezweet de nacht in gegaan: het zweet is opgedroogd in de vacht (jeuk).`)}
