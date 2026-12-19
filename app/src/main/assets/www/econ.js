/* Stal de Hooiberg — land en hypotheek, vervoersverbod, personeel met contracten, verzekeringen, rechter en dierenwelzijn */

const LANDNAMES=['Weiland aan de Dijk','Perceel De Hooge Kamp','Bosje bij de Molen','Hooiland Achter de Kerk','De Natte Polder','Kavel Zandweg','Het Lange Stuk','De Eendenweide','Akker bij de Brug','Het Kromme Bosje','De Klaverweide','Perceel Oude Schans'];
const LANDKIND={weiland:{n:'weiland',f:1,d:'Extra graasland: paarden krijgen \'s nachts meer voer en zijn blijer.'},hooiland:{n:'hooiland',f:.9,d:'Levert elke dag hooi op voor je schuur.'},bos:{n:'bos',f:.75,d:'Mooi crossterrein (sneller trainen) en je kunt eens per 60 dagen hout kappen.'}};
const ISSUES={drassig:'Drassig: de grond staat half onder water, opbrengst gehalveerd.',vervuild:'Vervuild: er ligt oud bouwafval en asbest in de grond. Opruimen is verplicht.',erfpacht:'Erfpacht: je betaalt elke dag € 8 aan de oude eigenaar.',schat:'Verrassing: in een oude schuur staat een antieke koets!'};
const INSD={
 dier:{n:'Dierenverzekering',d:'Vergoedt 80% van dierenartskosten (eigen risico € 40) en 60% van de waarde als een paard overlijdt door ziekte of een ongeluk.'},
 opstal:{n:'Opstalverzekering',d:'Dekt storm- en brandschade aan je gebouwen (eigen risico € 150).'},
 wa:{n:'Aansprakelijkheid (WA)',d:'Betaalt claims van anderen, zoals een gevallen leerling of een paard dat tegen een auto loopt (eigen risico € 100).'},
 rb:{n:'Rechtsbijstand',d:'Betaalt je advocaat en verhoogt je kans bij de rechter.'}};
const HENK=['Artikel 7b: schade die optreedt op een dag met een r in de naam is uitgesloten.','U heeft het formulier met blauwe pen ingevuld. Wij accepteren alleen zwart.','Volgens onze meteoroloog was het windkracht 9. Uw polis dekt tot windkracht 8.','Het paard stond niet met naam en toenaam op de polis. "Bella 2" is geen "Bella".','De schade is gemeld op een zondag. Henk werkt niet op zondag.','Schade veroorzaakt door alpaca\'s, ezels of andere langoren is uitgesloten.','U heeft de claim 3 minuten na sluitingstijd ingediend.'];
const CONDS={
 weekend:{t:'Vrij op zaterdag en zondag',roles:'all'},
 bonus:{t:'Bonus: 10% van het prijzengeld',roles:['trainer','instructeur']},
 opslag:{t:'Na 30 dagen 10% loonsverhoging',roles:'all'},
 max6:{t:'Werkt met maximaal 6 paarden',roles:['stalhulp','groom','trainer']},
 paard:{t:'Neemt een eigen paard mee (gratis in een box)',roles:'all'},
 auto:{t:'Wil een vergoeding voor de auto: € 5 per dag extra',roles:'all'}};
const STAFFNAMES=['Anouk','Bas','Chantal','Dirk','Esmee','Frank','Greet','Hans','Ilse','Jeroen','Karin','Luuk','Marieke','Niels','Olga','Pieter','Roos','Sander','Tessa','Vincent','Wendy','Yvonne'];

function ensureState(){
 S.land=S.land||[];S.landOffers=S.landOffers||[];S.mortgages=S.mortgages||[];S.quar=S.quar||null;S.hidden=S.hidden||null;
 S.ins=S.ins||{dier:0,opstal:0,wa:0,rb:0,claims:0,last:0};S.tax=S.tax||{base:0,last:S.day,plan:null};S.cases=S.cases||[];S.fines=S.fines||0;S.cands=S.cands||{};S.welf=S.welf||[];
 for(const k of Object.keys(STAFF)){const v=S.staff[k];if(v===true)S.staff[k]={name:pick(STAFFNAMES),q:3,w:STAFF[k].w,days:null,opzeg:14,proef:0,cond:[],since:S.day,absent:0};else if(!v)delete S.staff[k]}
 if(!S.landOffers.length)S.landOffers=[genLand(),genLand()];
 S.v=4;ensureExtra();
}
const quar=()=>S.quar&&S.quar.days>0;
const qNote='Vervoersverbod: er mogen geen paarden de stal in of uit.';

/* ---------- verzekeringen ---------- */
function premium(k){const f=1+Math.min(1,S.ins.claims*.1);
 const p=k==='dier'?Math.max(2,own().filter(h=>!isPet(h)).reduce((a,h)=>a+value(h)*.0012,0)):k==='opstal'?3+BKEYS.reduce((a,b)=>a+S.b[b],0)*2.5:k==='wa'?5+S.students.length*.4:4;
 return Math.round(p*f*10)/10}
function henk(){if(Math.random()<.1)return pick(HENK);return null}
function claim(label,amount,own_,lines){
 const no=henk();if(no){lines&&lines.push(`Verzekeraar Henk weigert de claim: "${no}"`);return `Henk van Polis & Paard weigert de claim: "${no}"`}
 const r=Math.max(0,Math.round(amount-own_));if(r>0){earn(r,'Verzekering');S.ins.claims++;S.ins.last=S.day}
 const t=`De verzekering betaalt ${eur(r)} terug (${label}).`;lines&&lines.push(t);return t}
function payVet(amount,label){spend(amount,label||'Dierenarts');if(S.ins.dier)return ' '+claim('dierenarts',amount*.8,40);return ''}

/* ---------- personeel ---------- */
function genCand(role){const q=1+R0(5),b=STAFF[role].w,vast=Math.random()<.45;
 const pool=Object.keys(CONDS).filter(c=>CONDS[c].roles==='all'||CONDS[c].roles.includes(role));const cond=[];const n=R0(3);for(let i=0;i<n;i++){const c=pick(pool);if(!cond.includes(c))cond.push(c)}
 return {name:pick(STAFFNAMES),q,w:Math.round(b*(.65+q*.12)*(cond.includes('weekend')?.9:1)),days:vast?null:pick([30,60,90]),opzeg:vast?pick([7,14,30]):0,proef:Math.random()<.6?7:0,cond}}
function staffFactor(role){const c=S.staff[role];if(!c||c.absent>0)return 0;if(c.cond.includes('weekend')&&(S.day%7===6||S.day%7===0))return 0;if(Math.random()<(5-c.q)*.06)return -1;return .6+c.q*.1}
function wageOf(c){return c.w+(c.cond.includes('auto')?5:0)}
function fireCost(c){if(c.proef>0)return 0;if(c.days)return Math.round(c.days*c.w*.5);return c.opzeg*c.w}
function hire(role,i){const c=S.cands[role]?.[i];if(!c)return;c.since=S.day;c.absent=0;S.staff[role]=c;S.cands[role]=null;
 if(c.cond.includes('paard')){const h=mkHorse({age:6+R0(8)});h.boarder={owner:c.name+' (personeel)',fee:0,days:9999,warn:0,staff:role};if(freeBoxes()>0)S.horses.push(h)}
 log(`${c.name} aangenomen als ${STAFF[role].n.toLowerCase()}.`);toast(c.name+' begint morgen')}
function fire(role){const c=S.staff[role];if(!c)return;const k=fireCost(c);if(k)spend(k,'Ontslagvergoeding');S.horses=S.horses.filter(h=>!(h.boarder&&h.boarder.staff===role));delete S.staff[role];log(`${c.name} (${STAFF[role].n.toLowerCase()}) ontslagen${k?', ontslagvergoeding '+eur(k):''}.`)}
function staffTick(lines){
 for(const [role,c] of Object.entries(S.staff)){
  spend(wageOf(c),STAFF[role].n);
  if(c.absent>0)c.absent--;else if(Math.random()<.03){c.absent=2+R0(3);lines.push(`${c.name} (${STAFF[role].n.toLowerCase()}) is ziek en blijft ${c.absent} dagen thuis`)}
  if(c.proef>0)c.proef--;
  if(c.cond.includes('opslag')&&S.day-c.since===30){c.w=Math.round(c.w*1.1);lines.push(`${c.name} krijgt volgens contract 10% loonsverhoging: nu ${eur(c.w)} per dag`)}
  if(c.days){c.days--;if(c.days<=0){S.pending.push({k:'contract',role,title:`Contract van ${c.name} loopt af`,text:`Het tijdelijke contract van ${c.name} (${STAFF[role].n.toLowerCase()}) is afgelopen. ${c.name} wil wel blijven, maar dan voor ${eur(Math.round(c.w*1.1))} per dag.`,opts:[['verleng','Verlengen met 60 dagen'],['stop','Afscheid nemen']]})}}
  else if(S.day-c.since>20&&Math.random()<.02)S.pending.push({k:'raise',role,title:`${c.name} wil meer loon`,text:`${c.name} vindt dat het werk zwaar is en vraagt 15% loonsverhoging.`,opts:[['ja',`Akkoord (${eur(Math.round(c.w*1.15))} per dag)`],['nee','Weigeren']]});
 }
}
function staffView(){
 return `<h3 class="h3">Personeel</h3><p>Personeel werkt met een contract. Lees de voorwaarden goed: ontslag kan geld kosten, en goed personeel laat minder steken vallen.</p><div class="grid">${Object.entries(STAFF).map(([role,s])=>{const c=S.staff[role];
  if(c)return `<div class="card"><h3>${s.n}: ${esc(c.name)}</h3><div class="stars">${'★'.repeat(c.q)}${'☆'.repeat(5-c.q)}</div><p>${s.d}</p><ul class="cond"><li>${eur(wageOf(c))} per dag</li><li>${c.days?`Tijdelijk: nog ${c.days} dagen`:`Vast contract, opzegtermijn ${c.opzeg} dagen`}</li>${c.proef?`<li>Proeftijd: nog ${c.proef} dagen</li>`:''}${c.cond.map(x=>`<li>${CONDS[x].t}</li>`).join('')}${c.absent?`<li class="warn">Ziek: nog ${c.absent} dagen</li>`:''}</ul><button class="btn2" data-fire="${role}">Ontslaan${fireCost(c)?` (${eur(fireCost(c))})`:' (gratis)'}</button></div>`;
  const cs=S.cands[role];
  return `<div class="card"><h3>${s.n}</h3><p>${s.d}</p>${cs?cs.map((x,i)=>`<div class="cand"><b>${esc(x.name)}</b> <span class="stars">${'★'.repeat(x.q)}${'☆'.repeat(5-x.q)}</span><ul class="cond"><li>${eur(wageOf(x))} per dag</li><li>${x.days?`Tijdelijk contract, ${x.days} dagen (bij ontslag 50% van de rest)`:`Vast contract, opzegtermijn ${x.opzeg} dagen`}</li>${x.proef?'<li>Proeftijd 7 dagen</li>':''}${x.cond.map(c=>`<li>${CONDS[c].t}</li>`).join('')}</ul><button class="btn" data-hire="${role}:${i}">Contract tekenen</button></div>`).join(''):`<button class="btn" data-vac="${role}">Vacature plaatsen (€ 40)</button>`}</div>`}).join('')}</div>`;
}

/* ---------- land en hypotheek ---------- */
function genLand(){const kind=pick(['weiland','weiland','hooiland','bos']),ha=1+R0(6),q=15+R0(86),r=Math.random();
 const issue=r<.55?null:r<.7?'drassig':r<.82?'vervuild':r<.92?'erfpacht':'schat';
 const qEff=issue==='drassig'?q*.5:q,fair=Math.round(ha*(1500+qEff*22)*LANDKIND[kind].f/50)*50,blind=Math.random()<.4;
 return {id:S.nextId++,name:pick(LANDNAMES),kind,ha,q,issue,blind,price:Math.round((blind?fair*.62:fair*(issue&&issue!=='schat'?.95:1.05))/50)*50,exp:7+R0(6)}}
function landValue(p){return Math.round(p.ha*(1500+(p.issue==='drassig'?p.q*.5:p.q)*22)*LANDKIND[p.kind].f*(p.mkt||1)/50)*50}
function rateFor(){return Math.round((1.1+S.mortgages.length*.2+(S.money<0?.3:0)-S.rep/400)*100)/100}
function mortCalc(price,downPct,term){const down=Math.round(price*downPct/100),pr=price-down,rate=rateFor(),interest=Math.round(pr*rate/100*term/30);return {down,pr,rate,interest,daily:pr?Math.round((pr+interest)/term):0,notary:Math.round(price*.02)}}
function buyDialog(id){const o=S.landOffers.find(x=>x.id===id);if(!o)return;
 showDlg(`${o.name} kopen`,`${landPic(o,true)}<p>${o.ha} hectare ${LANDKIND[o.kind].n}. Vraagprijs ${eur(o.price)}.${o.blind?' <b>Blind gekocht: je weet niet wat je krijgt.</b>':''}</p>
 <label class="fl">Eigen geld <select id="mDown">${[20,30,40,50,60,80,100].map(p=>`<option value="${p}">${p}%</option>`).join('')}</select></label>
 <label class="fl">Looptijd hypotheek <select id="mTerm"><option value="60">60 dagen</option><option value="120" selected>120 dagen</option><option value="240">240 dagen</option></select></label>
 <div id="mSum" class="msum"></div>`,`<div class="row" style="margin-top:10px"><button class="btn" data-landok="${id}" style="flex:1">Tekenen bij de notaris</button><button class="btn2" id="dlgOk">Niet kopen</button></div>`);mortSync(o)}
function mortSync(o){o=o||S.landOffers.find(x=>x.id===+$('dlg').querySelector('[data-landok]')?.dataset.landok);if(!o||!$('mSum'))return;const c=mortCalc(o.price,+$('mDown').value,+$('mTerm').value);
 $('mSum').innerHTML=`<p>Je betaalt nu ${eur(c.down+c.notary)} (inclusief ${eur(c.notary)} notariskosten). Hypotheek ${eur(c.pr)} tegen ${String(c.rate).replace('.',',')}% rente per maand: samen ${eur(c.interest)} rente.</p><p><b>Aflossing: ${eur(c.daily)} per dag.</b></p>${S.money<c.down+c.notary?'<p class="warn">Je hebt niet genoeg eigen geld.</p>':''}`;
 const b=$('dlg').querySelector('[data-landok]');if(b)b.disabled=S.money<c.down+c.notary}
function buyLand(id){const o=S.landOffers.find(x=>x.id===id);if(!o)return;const c=mortCalc(o.price,+$('mDown').value,+$('mTerm').value);if(S.money<c.down+c.notary)return;
 spend(c.down,'Land (eigen geld)');spend(c.notary,'Notaris');S.landOffers=S.landOffers.filter(x=>x!==o);
 const p={...o,boughtFor:o.price,day:S.day,mkt:1,cut:-99};delete p.exp;S.land.push(p);
 if(c.pr)S.mortgages.push({id:S.nextId++,land:p.id,left:c.pr+c.interest,daily:c.daily,rate:c.rate});
 log(`${p.name} (${p.ha} ha) gekocht voor ${eur(o.price)}${c.pr?`, hypotheek ${eur(c.pr)}`:''}.`);
 let txt=`Gefeliciteerd, ${p.name} is van jou!`;
 if(p.blind)txt+=` Nu je het land ziet: de grond is ${p.q>70?'prachtig':p.q>40?'redelijk':'eigenlijk best slecht'} (kwaliteit ${p.q}).`;
 if(p.issue==='vervuild'){const k=600+R0(20)*100;spend(k,'Bodemsanering');txt+=` Helaas: ${ISSUES.vervuild} Dat kost ${eur(k)}.`}
 else if(p.issue==='schat'){earn(1200+R0(10)*100,'Antieke koets');txt+=' '+ISSUES.schat+' Een verzamelaar koopt hem meteen.'}
 else if(p.issue)txt+=' Let op: '+ISSUES[p.issue];
 showDlg('Land gekocht',`${landPic(p)}<p>${esc(txt)}</p>`)}
function sellLand(id){const p=S.land.find(x=>x.id===id);if(!p)return;const v=landValue(p),m=S.mortgages.find(x=>x.land===id),notary=Math.round(v*.02);
 earn(v,'Land verkocht');spend(notary,'Notaris');if(m){spend(m.left,'Hypotheek aflossen');S.mortgages=S.mortgages.filter(x=>x!==m)}
 S.land=S.land.filter(x=>x!==p);const res=v-notary-p.boughtFor;log(`${p.name} verkocht voor ${eur(v)} (${res>=0?'winst':'verlies'} ${eur(Math.abs(res))} ten opzichte van de aankoop).`);
 showDlg('Land verkocht',`<p>${esc(p.name)} is verkocht voor ${eur(v)}.${m?` De resterende hypotheek (${eur(m.left)}) is afgelost.`:''} ${res>=0?'Je maakt '+eur(res)+' winst.':'Je lijdt '+eur(-res)+' verlies.'}</p>`)}
function landTick(lines){
 let hay=0;for(const p of S.land){const q=p.issue==='drassig'?p.q*.5:p.q;
  if(p.kind==='hooiland')hay+=Math.round(p.ha*q/100*1.3);
  if(p.kind==='weiland'){const n=Math.round(p.ha*2);own().filter(h=>!isPet(h)).slice(0,n).forEach(h=>{h.food=cl(h.food+q/12);h.bond=cl(h.bond+1)});S.rep+=.03*p.ha}
  if(p.issue==='erfpacht')spend(8,'Erfpacht');
  if(S.day%7===0)p.mkt=Math.max(.7,Math.min(1.35,(p.mkt||1)*(1+(Math.random()-.48)*.12)))}
 if(hay){const room=Math.max(0,STORE[S.b.schuur]-S.stock.hay),got=Math.min(room,hay);S.stock.hay+=got;if(got)lines.push(`Je hooiland leverde ${got} porties hooi${got<hay?' (de schuur zit vol)':''}`)}
 for(const m of [...S.mortgages]){const p=Math.min(m.daily,m.left);spend(p,'Hypotheek');m.left-=p;if(m.left<=0){S.mortgages=S.mortgages.filter(x=>x!==m);lines.push('Een hypotheek is helemaal afgelost!')}}
 S.landOffers=S.landOffers.map(o=>({...o,exp:o.exp-1})).filter(o=>o.exp>0);
 if(S.landOffers.length<3&&Math.random()<.18){S.landOffers.push(genLand());lines.push('De makelaar heeft nieuw land te koop')}
}
const crossBonus=()=>S.land.some(p=>p.kind==='bos')?1.15:1;
function landPic(p,hide){const c=p.kind==='bos'?'#3f7d2c':p.kind==='hooiland'?'#c9b45a':'#79b04a',trees=p.kind==='bos'?Array.from({length:7},(_,i)=>`<circle cx="${20+i*24}" cy="${30+(i%2)*14}" r="13" fill="#2f6a22"/>`).join(''):p.kind==='hooiland'?Array.from({length:5},(_,i)=>`<ellipse cx="${24+i*32}" cy="${44}" rx="10" ry="8" fill="#e8d27a" stroke="#a88a3a"/>`).join(''):Array.from({length:4},(_,i)=>`<path d="M${30+i*40} 50h18M${30+i*40} 42h18" stroke="#fff" stroke-width="2"/>`).join('');
 return `<svg class="land" viewBox="0 0 200 70" aria-hidden="true"><rect width="200" height="70" rx="10" fill="${c}"/>${p.issue==='drassig'&&!hide?'<ellipse cx="130" cy="40" rx="50" ry="14" fill="#6fb3d6" opacity=".8"/>':''}${trees}${p.blind&&hide?'<rect width="200" height="70" rx="10" fill="#2a1d12" opacity=".55"/><text x="100" y="44" text-anchor="middle" font-size="22" fill="#fff">?</text>':''}</svg>`}
function landView(){
 return `<h3 class="h3">Makelaar: land te koop</h3><p>Meer land geeft je hoeve meer mogelijkheden. Je koopt met een hypotheek: eigen geld plus elke dag aflossing en rente. Blind kopen is goedkoper, maar je weet niet wat je krijgt.</p>
 <div class="grid">${S.landOffers.map(o=>`<div class="card">${landPic(o,true)}<h3>${esc(o.name)}</h3><p>${o.ha} ha ${LANDKIND[o.kind].n}${o.blind?' · <b>blind te koop</b>, geen informatie':` · kwaliteit ${o.q}${o.issue&&o.issue!=='schat'?' · '+ISSUES[o.issue]:''}`}</p><p class="note">${LANDKIND[o.kind].d} Nog ${o.exp} dagen te koop.</p><div class="price">${eur(o.price)}</div><button class="btn" data-landbuy="${o.id}">Kopen</button></div>`).join('')||'<p class="note">Er is nu niets te koop.</p>'}</div>
 ${S.land.length?`<h3 class="h3">Jouw land</h3><div class="grid">${S.land.map(p=>{const m=S.mortgages.find(x=>x.land===p.id);return `<div class="card">${landPic(p)}<h3>${esc(p.name)}</h3><p>${p.ha} ha ${LANDKIND[p.kind].n}, kwaliteit ${p.q}${p.issue&&p.issue!=='schat'?' · '+ISSUES[p.issue].split(':')[0]:''}. Gekocht voor ${eur(p.boughtFor)}, nu ${eur(landValue(p))} waard.</p>${m?`<p>Hypotheek: nog ${eur(m.left)}, ${eur(m.daily)} per dag.</p>`:'<p>Geen hypotheek meer.</p>'}
 <div class="row">${p.kind==='bos'?`<button class="btn2" data-hout="${p.id}" ${S.day-p.cut<60?'disabled':''}>Hout kappen${S.day-p.cut<60?` (over ${60-(S.day-p.cut)} d)`:''}</button>`:''}<button class="btn2" data-landsell="${p.id}">Verkopen</button></div></div>`}).join('')}</div>`:''}`;
}

/* ---------- rechter ---------- */
function openCase(title,amount,guilt,kind){const fee=350;if(!S.ins.rb)spend(fee,'Advocaat');S.cases.push({id:S.nextId++,title,amount,guilt,kind,days:3+R0(4),rb:!!S.ins.rb,fee});log(`Rechtszaak gestart: ${title}.`);return `Je advocaat neemt de zaak aan${S.ins.rb?' (betaald door je rechtsbijstand)':' voor '+eur(fee)}. Over een paar dagen doet de rechter uitspraak.`}
function caseTick(){
 for(const c of [...S.cases]){if(--c.days>0)continue;S.cases=S.cases.filter(x=>x!==c);
  const welf=S.welf.length?S.welf.reduce((a,b)=>a+b,0)/S.welf.length:70;
  const p=Math.max(.05,Math.min(.92,(1-c.guilt)+(c.rb?.15:0)+(welf-65)/250));
  if(Math.random()<p){if(!c.rb)earn(Math.round(c.fee*.5),'Proceskostenvergoeding');S.rep+=2;
   S.pending.push({k:'info',title:'Vrijgesproken!',text:`De rechter: "In de zaak ${c.title} oordeel ik dat de stalhouder niets te verwijten valt." Je hoeft niets te betalen${c.rb?'':', en je krijgt de helft van je advocaatkosten terug'}.`})}
  else{const fine=Math.round(c.amount*1.5),gr=150;spend(fine,'Boete (rechter)');if(!c.rb)spend(gr,'Griffierecht');S.rep-=4;S.fines++;
   S.pending.push({k:'info',title:'Veroordeeld',text:`De rechter: "In de zaak ${c.title} acht ik de stalhouder schuldig." Je moet ${eur(fine)} betalen in plaats van ${eur(c.amount)}${c.rb?'':`, plus ${eur(gr)} griffierecht`}.`})}}
}
const COURT=['rechter','Naar de rechter (advocaat € 350)'];

/* ---------- dierenwelzijn ---------- */
function welfareCheck(lines){
 const hs=S.horses.filter(h=>!isPet(h)),cap=BOXES[S.b.stal],users=boxUsers();const v=[];
 hs.forEach(h=>{if(h.food<25)v.push(`${h.name} heeft honger`);if(h.age>=1&&h.clean<20)v.push(`de box van ${h.name} is smerig`);if(h.hoof<20)v.push(`de hoeven van ${h.name} zijn verwaarloosd`);if(h.health<35)v.push(`${h.name} is er slecht aan toe`);if((h.sick||h.lame)&&(h.untreated||0)>=2)v.push(`${h.name} is al dagen ziek zonder behandeling`);
  if(h.sick||h.lame)h.untreated=(h.untreated||0)+(h.treated?0:1);else h.untreated=0;h.treated=0});
 users.slice(cap).forEach(h=>v.push(`${h.name} heeft geen box`));
 const V=v.length;S.welf.push(Math.max(0,100-V*12));S.welf=S.welf.slice(-10);
 if(V){S.rep-=Math.min(4,V*.5);lines.push(`Slechte verzorging kost reputatie: ${v.slice(0,3).join(', ')}${V>3?' en meer':''}`)}
 if(V&&Math.random()<Math.min(.45,.03+V*.05)){
  const worst=hs.slice().sort((a,b)=>a.health-b.health)[0],fine=Math.round(150*Math.min(V,5)*(1+S.fines*.3)/10)*10;
  if(V>=4&&worst&&worst.health<25&&!worst.boarder){S.horses=S.horses.filter(x=>x!==worst);S.rep-=10;S.fines++;spend(fine,'Boete');S.pending.push({k:'info',title:'Inbeslagname!',text:`De dierenpolitie neemt ${worst.name} in beslag omdat het paard ernstig verwaarloosd is. Je krijgt bovendien een boete van ${eur(fine)}.`});log(`${worst.name} in beslag genomen.`);return}
  S.pending.push({k:'fine',amount:fine,guilt:V>=2?.75:.5,title:'Inspectie dierenwelzijn',text:`Een inspecteur heeft je stal bezocht en zag: ${v.join(', ')}. De boete is ${eur(fine)}.`,opts:[['betaal',`Boete betalen (${eur(fine)})`],COURT]})}
}

/* ---------- vervoersverbod ---------- */
function quarTick(lines){
 const ill=t=>S.horses.some(h=>h.sick&&h.sick.t===t);
 if(S.quar){if(!ill(S.quar.dis))S.quar.days--;if(S.quar.days<=0){S.quar=null;lines.push('Het vervoersverbod is opgeheven!')}}
 if(S.hidden){if(!ill(S.hidden.dis))S.hidden.days--;if(S.hidden.days<=0)S.hidden=null;else if(Math.random()<.12){const dis=S.hidden.dis;S.hidden=null;S.quar={days:28,dis};S.rep-=15;
  S.pending.push({k:'fine',amount:3000,guilt:.9,title:'Betrapt door de NVWA',text:`Een dierenarts heeft ${dis==='droes'?'droes':'rhinopneumonie'} op je stal gemeld, en jij had dat verzwegen. Je krijgt een vervoersverbod van 28 dagen en een boete van ${eur(3000)}.`,opts:[['betaal',`Boete betalen (${eur(3000)})`],COURT]})}}
}
function meldEvent(h,dis){const nm=dis==='droes'?'droes':'rhinopneumonie';
 S.pending.push({k:'meld',hid:h.id,dis,title:`${h.name} heeft ${nm}!`,text:`${nm[0].toUpperCase()+nm.slice(1)} is zeer besmettelijk en je moet het melden bij de NVWA. Dan krijg je een vervoersverbod: geen paarden kopen of verkopen, niet extern fokken, geen wedstrijden en geen nieuwe pensionpaarden. Verzwijgen kan, maar als het uitkomt is de straf zwaar.`,opts:[['melden','Melden bij de NVWA'],['stil','Verzwijgen']]})}

/* ---------- kliniek ---------- */
function treatKind(h){if(!h.sick&&!h.lame)return null;if(h.sick&&['griep','droes','rhino','wormen','hoefzweer','koliek','wolfbeet'].includes(h.sick.t))return h.sick.t;return h.lame?'kreupel':h.sick?.t==='herstel'?null:'griep'}
function applyTreatment(h,kind,res){
 if(res.quit&&(res.mistakes||0)<2&&!res.od)return 'Je bent gestopt met de behandeling. Er is niets veranderd.';
 const P=procedure(kind,h);spend(P.cost,'Medicijnen');h.treated=1;
 const m=res.mistakes||0,top=m===0&&!res.od&&!res.under,mid=!top&&m<=2&&res.od<2,txt=[];
 if(res.kicked){S.hour=Math.min(22,S.hour+1);txt.push('Je bent getrapt en moet even bijkomen (1 uur kwijt).');if(res.kicked>1)S.lateStart=9}
 const dieNow=c=>{const L=[];die(h,c,L);txt.push(...L);return txt.join(' ')};
 if(kind==='koliek'){if(top){h.health=cl(h.health-8);h.sick={t:'herstel',d:1,dmg:0};txt.unshift('Perfect behandeld! De krampen trekken weg.')}
  else if(mid){h.health=cl(h.health-25);if(Math.random()<.1)return 'Ondanks je hulp ging het mis. '+dieNow('koliek');h.sick={t:'herstel',d:2,dmg:2};txt.unshift('Het paard komt erdoorheen, maar het was niet vlekkeloos.')}
  else{if(Math.random()<(res.od>=2?.65:.45))return 'De behandeling mislukte. '+dieNow(res.od>=2?'overdosis medicijnen':'koliek');h.health=cl(h.health-40);h.sick={t:'koliek',d:2,dmg:5};txt.unshift('De behandeling ging mis. Het paard is er nog slechter aan toe.')}}
 else if(kind==='wolfbeet'){if(top){h.sick=null;h.lame=1;h.health=cl(h.health+30);txt.unshift('Keurig opgelapt! De wonden genezen netjes.')}else if(mid){h.sick={t:'herstel',d:3,dmg:0};h.lame=2;h.health=cl(h.health+10);txt.unshift('Opgelapt, maar niet perfect: het herstel duurt langer.')}else{h.sick={t:'herstel',d:5,dmg:0};h.lame=4;h.health=Math.max(10,h.health-10);txt.unshift('Het ging niet goed: de wonden zijn ontstoken, maar het dier leeft nog.')}}
 else if(kind==='wormen'){if(m<3&&!res.under){h.sick=null;h.wormed=21;txt.unshift(top?'Keurig ontwormd.':'Ontwormd, maar het ging wat onhandig.')}else txt.unshift('De kuur is grotendeels mislukt. Probeer het opnieuw.');if(res.od>=2){h.health=cl(h.health-20);txt.push('Door de overdosis is het paard ziek geworden.')}}
 else if(kind==='kreupel'||kind==='hoefzweer'){if(top){h.lame=Math.min(h.lame,1);if(kind==='hoefzweer')h.sick=null;h.hoof=100;txt.unshift('Uitstekend behandeld. Het been herstelt snel.')}else if(mid){h.lame=Math.max(0,h.lame-1);txt.unshift('Behandeld, maar het herstel duurt wat langer.')}else{h.lame+=3;h.health=cl(h.health-5);txt.unshift('De behandeling heeft het erger gemaakt: het paard loopt nog langer kreupel.')}}
 else{if(!h.sick)h.sick={t:kind,d:3,dmg:5};if(top){h.sick.d=1;h.sick.dmg=2;txt.unshift('Prima behandeld. Het paard knapt snel op.')}else if(mid){h.sick.d=Math.max(1,h.sick.d-1);txt.unshift('Behandeld, maar niet helemaal goed.')}else{h.sick.d+=2;h.health=cl(h.health-10);txt.unshift('De behandeling mislukte. Het paard is er slechter aan toe.')}}
 if(res.od>=2&&kind!=='koliek'&&kind!=='wormen'){h.health=cl(h.health-25);txt.push('De overdosis heeft het paard flink verzwakt.')}
 if(top){h.bond=cl(h.bond+6);S.rep+=.5}
 log(`${h.name} zelf behandeld voor ${P.n}: ${m} fout(en).`);
 return `${txt.join(' ')} Fouten: ${m}. Medicijnen: ${eur(P.cost)}.`;
}
function openClinic(h,kind,after){if(!has3D()||S.b.kliniek<1)return;playClinic(h,kind,res=>{const t=applyTreatment(h,kind,res);showDlg('Behandeling klaar',`<p>${esc(t)}</p>`);render();after&&after()})}

/* ---------- kantoor ---------- */
function insView(){
 return `<h3 class="h3">Verzekeringen bij Polis &amp; Paard</h3><p>Agent Henk ("Wij zijn er voor u, meestal") biedt de volgende polissen aan. Premies gaan per dag en stijgen na elke claim.${S.ins.claims?` Je hebt ${S.ins.claims} claim(s) ingediend.`:''}</p>
 <div class="grid">${Object.entries(INSD).map(([k,v])=>`<div class="card"><h3>${v.n}</h3><p>${v.d}</p><div class="price">${eur(premium(k))} per dag</div><button class="${S.ins[k]?'btn2':'btn'}" data-ins="${k}">${S.ins[k]?'Opzeggen':'Afsluiten'}</button></div>`).join('')}</div>`;
}
function casesView(){return S.cases.length?`<h3 class="h3">Lopende rechtszaken</h3><div class="grid">${S.cases.map(c=>`<div class="card"><h3>${esc(c.title)}</h3><p>Uitspraak over ${c.days} ${c.days===1?'dag':'dagen'}. Inzet: ${eur(c.amount)}.</p></div>`).join('')}</div>`:''}
function officeView(){
 const hist=S.hist.slice(-14),mx=Math.max(100,...hist.map(d=>Math.max(d.i,d.o))),boarders=S.horses.filter(h=>h.boarder&&!h.boarder.staff);
 return `<h2 class="h2">Kantoor</h2>${quar()?`<p class="warn">${qNote} Nog ${S.quar.days} dagen.</p>`:''}
 <div class="grid"><div class="card"><h3>Kas</h3><div class="big ${S.money<0?'negt':''}">${eur(S.money)}</div><p>Vaste kosten per dag: ${eur(dailyCosts())}.</p>${S.money<0?`<p class="warn">Je staat rood! De bank rekent 1,5% rente per dag. Na 10 dagen rood, of onder ${eur(-3000)}, ga je failliet. Nog ${10-S.redDays} dagen.</p>`:''}</div>
 <div class="card"><h3>Lening</h3>${S.loan?`<p>Nog af te lossen: ${eur(S.loan.left)}, ${eur(S.loan.daily)} per dag.</p>`:`<p>Een lening helpt je door een slechte periode, maar kost rente.</p><div class="row"><button class="btn2" data-loan="2000">${eur(2000)}<small>20 dagen × ${eur(115)}</small></button><button class="btn2" data-loan="5000">${eur(5000)}<small>30 dagen × ${eur(197)}</small></button></div>`}</div></div>
 <h3 class="h3">Afgelopen dagen</h3>${hist.length?`<div class="fin">${hist.map(d=>`<div class="fd"><div class="fb"><i class="in" style="height:${d.i/mx*100}%"></i><i class="out" style="height:${d.o/mx*100}%"></i></div><span>${d.d}</span></div>`).join('')}</div><p class="note"><span class="key in"></span> inkomsten <span class="key out"></span> uitgaven · laatste dag: ${eur(hist[hist.length-1].i)} in, ${eur(hist[hist.length-1].o)} uit</p>`:'<p class="note">Na de eerste nacht zie je hier je inkomsten en uitgaven.</p>'}
 ${casesView()}${taxView()}${staffView()}${insView()}${landView()}
 ${extraOffice()}
 <h3 class="h3">Pensionstalling</h3><p>Andere eigenaren betalen je om hun paard te stallen en te verzorgen. Het paard neemt wel een box in.</p>
 <div class="grid">${S.offers.map(o=>`<div class="card">${horseSVG(o.h)}<h3>${esc(o.h.name)}</h3><p>${esc(o.owner)} zoekt voor ${o.days} dagen een stal. Aanbod verloopt over ${o.exp} ${o.exp===1?'dag':'dagen'}.</p><div class="price">${eur(o.fee)} per dag</div><button class="btn" data-offer="${o.id}" ${freeBoxes()<1||quar()?'disabled':''}>${quar()?'Vervoersverbod':freeBoxes()<1?'Geen box vrij':'Accepteren'}</button></div>`).join('')||'<p class="note">Er zijn nu geen aanvragen.</p>'}
 ${boarders.map(h=>`<div class="card"><h3>${esc(h.name)}</h3><p>Van ${esc(h.boarder.owner)} · nog ${h.boarder.days} dagen · ${happy(h)}% blij${h.boarder.warn?` · ${h.boarder.warn} klacht(en)`:''}</p><div class="price">${eur(h.boarder.fee)} per dag</div></div>`).join('')}</div>
 <p class="note">Beroep: ${PROFS[S.prof].n}. ${PROFS[S.prof].d}</p>`;
}
function econClick(t,d){
 if(extraClick(t,d))return true;
 if(d.vac){if(S.money<40)return true;spend(40,'Vacature');S.cands[d.vac]=[genCand(d.vac),genCand(d.vac),genCand(d.vac)];render();return true}
 if(d.hire){const [r,i]=d.hire.split(':');hire(r,+i);render();return true}
 if(d.fire){if(!d.sure){d.sure=1;t.textContent='Zeker? Tik nogmaals';return true}fire(d.fire);render();return true}
 if(d.ins){S.ins[d.ins]=S.ins[d.ins]?0:1;toast(S.ins[d.ins]?INSD[d.ins].n+' afgesloten. Henk: "Een wijs besluit!"':INSD[d.ins].n+' opgezegd. Henk: "Jammer, jammer…"');render();return true}
 if(d.landbuy){buyDialog(+d.landbuy);return true}
 if(d.landok){buyLand(+d.landok);render();return true}
 if(d.landsell){if(!d.sure){d.sure=1;t.firstChild.textContent=`Zeker? ${eur(landValue(S.land.find(x=>x.id===+d.landsell)))} `;return true}sellLand(+d.landsell);render();return true}
 if(d.hout){const p=S.land.find(x=>x.id===+d.hout);if(!p||S.day-p.cut<60||!useTime(2))return true;const a=Math.round(p.ha*p.q*2.5/10)*10;earn(a,'Hout');p.cut=S.day;toast(`Hout gekapt en verkocht: ${eur(a)}`);render();return true}
 return false;
}
document.addEventListener('input',e=>{if(e.target.id==='mDown'||e.target.id==='mTerm')mortSync()});
document.addEventListener('change',e=>{if(e.target.id==='mDown'||e.target.id==='mTerm')mortSync()});

/* ---------- belastingdienst ---------- */
function taxCalc(b){return b<=0?0:Math.round(Math.min(b,5000)*.19+Math.max(0,b-5000)*.258)}
function taxTick(net,lines){
 const T=S.tax=S.tax||{base:0,last:S.day,plan:null};T.base+=net;
 if(T.plan){const p=Math.min(T.plan.daily,T.plan.left);spend(p,'Belasting (regeling)');T.plan.left-=p;if(T.plan.left<=0){T.plan=null;lines.push('De betalingsregeling met de Belastingdienst is afgerond')}}
 if(S.day-T.last<28||Math.random()>.35)return;
 T.last=S.day;
 if(T.base<=0){S.pending.push({k:'info',title:'Post van de Belastingdienst',text:`Over de afgelopen periode heb je geen winst gemaakt (${eur(T.base)}). Je hoeft geen winstbelasting te betalen, en het verlies mag je verrekenen met latere winst.`});return}
 const tax=taxCalc(T.base),winst=T.base;T.base=0;
 S.pending.push({k:'tax',amount:tax,title:'Blauwe envelop: aanslag winstbelasting',text:`De Belastingdienst heeft je winst berekend: ${eur(winst)}. Daarover betaal je 19% tot € 5.000 en 25,8% over de rest: ${eur(tax)}.`,opts:[['betaal',`Meteen betalen (${eur(tax)})`],...(T.plan?[]:[['regeling',`Betalingsregeling: 10 dagen × ${eur(Math.round(tax*1.06/10))}`]]),['bezwaar','Bezwaar maken bij de rechter (advocaat € 350)']]});
}
function resolveTax(ev,a){
 if(a==='betaal'){spend(ev.amount,'Winstbelasting');return `Betaald. De Belastingdienst bedankt je hartelijk (en komt graag weer langs).`}
 if(a==='regeling'){S.tax.plan={left:Math.round(ev.amount*1.06),daily:Math.round(ev.amount*1.06/10)};return `Afgesproken: de komende 10 dagen betaal je ${eur(S.tax.plan.daily)} per dag (6% rente inbegrepen).`}
 return openCase('bezwaar tegen de belastingaanslag',ev.amount,.85);
}
function taxView(){const T=S.tax||{base:0,last:S.day,plan:null};return `<h3 class="h3">Belastingdienst</h3><div class="grid"><div class="card"><h3>Winstbelasting</h3><p>Ongeveer elke maand komt de Belastingdienst langs. Je betaalt 19% over de eerste € 5.000 winst en 25,8% over de rest. Verlies mag je verrekenen.</p><p>Winst sinds de laatste aanslag: <b>${eur(T.base)}</b>. Verwachte belasting: <b>${eur(taxCalc(T.base))}</b>.</p>${T.plan?`<p>Betalingsregeling: nog ${eur(T.plan.left)}, ${eur(T.plan.daily)} per dag.</p>`:''}<p class="note">Tip: houd geld achter de hand voor de blauwe envelop.</p></div></div>`}
