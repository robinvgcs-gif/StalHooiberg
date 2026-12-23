/* Stal de Hooiberg — spelregels */
const $=i=>document.getElementById(i);
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],cl=v=>Math.max(0,Math.min(100,Math.round(v))),rnd=(a,b)=>a+Math.random()*(b-a);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>(n<0?'− ':'')+'€ '+Math.abs(Math.round(n)).toLocaleString('nl-NL');
const DAYS=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
const CLASSES=['B','L','M','Z'],FEE=[25,45,75,120],PRIZE=[150,300,550,1000];
const DK=['dres','spr','cross','men','draf'];
const DISC={dres:{n:'Dressuur',day:2,fac:'hal',req:0,game:'dres'},spr:{n:'Springen',day:6,fac:'hal',req:0,game:'spr'},cross:{n:'Cross-country',day:0,fac:'cross',req:1,game:'cross'},men:{n:'Mennen',day:4,fac:'koets',req:1,game:'men'},draf:{n:'Draven',day:3,fac:'draf',req:1,game:'draf'}};
const BUILD={
 stal:{n:'Paardenstal',base:800,fx:['2 tochtige noodboxen, paarden worden vaker ziek','4 boxen','6 boxen, boxen blijven langer schoon','9 boxen met rubber vloeren','12 luxe boxen met automatische drinkbakken']},
 wei:{n:'Weide',base:500,fx:['Overwoekerd: paarden kunnen niet naar buiten en je kunt niet fokken','Kleine wei met schrikdraad','Ruime wei met houten hekken','Weelderige wei met schuilstal','Parkachtige weides met vijver']},
 hal:{n:'Rijhal en rijbak',base:1500,fx:['Alleen een modderige buitenbak','Eenvoudige rijhal','Rijhal met spiegels','Rijhal met tribune','Luxe rijhal met verlichting en geluid']},
 gast:{n:'Gastenverblijf',base:1500,fx:['Bouwval: geen logés','2 bedden à € 25','4 bedden à € 35','6 bedden met ontbijt à € 50','10 bedden met wellness à € 75']},
 kantine:{n:'Kantine',base:900,fx:['Dichtgetimmerd','Koffieautomaat: € 3 per bezoeker','Gezellige kantine: € 6 per bezoeker','Kantine met terras: € 10 per bezoeker','Restaurant: € 15 per bezoeker']},
 schuur:{n:'Hooischuur',base:600,fx:['Lekt: ruimte voor 25 porties, voer bederft vaak','Ruimte voor 60 porties','Ruimte voor 120 porties','Ruimte voor 200 porties','Ruimte voor 300 porties']},
 kliniek:{n:'Behandelruimte',base:1300,fx:['Geen: de dierenarts rekent het volle tarief','Verbandkamer: dierenarts 10% goedkoper','Behandelruimte: 20% goedkoper, sneller herstel','Met quarantainestal: 35% goedkoper, griep slaat niet over','Eigen kliniek: 50% goedkoper']},
 cross:{n:'Crossterrein',base:1200,fx:['Ruig land: geen cross-country','Een paar boomstammen','Met waterpartij','Met wallen en hagen','Wedstrijdterrein']},
 draf:{n:'Drafbaan',base:1400,fx:['Overwoekerde baan: niet draven','Zandbaan met sulky','Baan met hekken','Baan met tribune','Renbaan met verlichting']},
 koets:{n:'Koetshuis',base:1200,fx:['Leeg en kapot: niet mennen','Oude marathonwagen','Nieuwe menwagen','Wagen plus menparcours','Showkoetsen']}};
const BKEYS=Object.keys(BUILD);
const COSTF=[1,2.2,4.2,7.5],UPKEEP=[0,4,10,20,36],BOXES=[2,4,6,9,12],STORE=[25,60,120,200,300],FAC=[.6,1,1.2,1.4,1.65],BEDS=[0,2,4,6,10],BEDP=[0,25,35,50,75],KANT=[0,3,6,10,15],VETD=[0,.1,.2,.35,.5],HALLF=[.9,1.05,1.2,1.4,1.65];
const PROFS={fokker:{n:'Fokker',d:'Je paarden zijn 20% meer waard en bevallingen gaan vaker goed.'},instructeur:{n:'Instructeur',d:'Lessen leveren 30% meer op en leerlingen leren sneller.'},ruiter:{n:'Ruiter',d:'Je traint 20% sneller, springt hoger en wint 30% meer prijzengeld.'},verzorger:{n:'Dierverzorger',d:'Je paarden worden minder vaak ziek en de dierenarts is 20% goedkoper.'}};
const STAFF={stalhulp:{n:'Stalhulp',w:65,d:'Geeft elke ochtend alle paarden hooi, mest de boxen uit en krabt de hoeven.'},groom:{n:'Groom',w:55,d:'Poetst elke ochtend alle paarden.'},instructeur:{n:'Instructeur',w:90,d:'Geeft elke ochtend tot 3 lessen voor je, voor 80% van de lesprijs.'},trainer:{n:'Trainer',w:100,d:'Traint elke ochtend je rijpaarden in hun beste onderdeel.'}};
const NAMES=['Bella','Storm','Luna','Max','Sterre','Dakota','Bliksem','Saffier','Jasper','Fleur','Odin','Kiki','Hazel','Zorro','Mira','Tinus','Nova','Pip','Siem','Joep','Lotje','Duimpje','Indy','Wolkje','Boris','Roosje','Amber','Caramel','Domino','Flynn','Gijs','Hidde','Jolie','Kobus','Lieke','Mocca','Nougat','Olivier','Pepijn','Quinty','Rakker','Sjors','Tijger','Ukkie','Vlinder','Wodan','Ymke','Zefier','Bonbon','Chico','Diesel','Elvis','Frodo','Goudje','Hummel','Isis'];
const GUESTS=['Sanne','Daan','Emma','Lars','Noor','Finn','Julia','Ruben','Isa','Tom','Femke','Milan','Lieke','Bram','Yara','Sem','Anouk','Joris','Maud','Stijn','Fenna','Teun'];
const OWNERS=['familie Jansen','mevrouw De Vries','Lotte Bakker','meneer Visser','familie Smit','Iris Mulder','Kees de Boer','familie Peters','mevrouw Hendriks','Ruud van Dam'];
const NAV=[['erf','Erf'],['stal','Stal'],['rijden','Rijden'],['fokken','Fokken'],['gasten','Gasten'],['dorp','Dorp'],['bouwen','Bouwen'],['kantoor','Kantoor'],['doelen','Doelen'],['log','Logboek']];
const KEY='stal-hooiberg-v4';
let S;

/* ---------- hulpjes ---------- */
const kind=h=>BREEDS[h.b].k, isPet=h=>kind(h)==='ezel'||kind(h)==='alpaca';
const own=()=>S.horses.filter(h=>!h.boarder);
const boxUsers=()=>S.horses.filter(h=>!isPet(h)&&h.age>=1);
const freeBoxes=()=>BOXES[S.b.stal]-boxUsers().length;
const canRide=h=>h.age>=3&&!h.sick&&!h.lame&&kind(h)!=='alpaca'&&!h.boarder;
const H=id=>S.horses.find(h=>h.id===id);
const maxHealth=h=>[100,85,70,55][h.inbred||0]-(h.age>20?(h.age-20)*3:0);
function happy(h){return cl(-(h.dirt||0)*.08-(h.sweat||0)*.04+h.food*.25+h.clean*.18+h.groom*.12+h.hoof*.1+h.energy*.1+h.bond*.13+h.health*.12)}
function earn(a,c){a=Math.round(a);S.money+=a;S.today.in[c]=(S.today.in[c]||0)+a}
function spend(a,c){a=Math.round(a);S.money-=a;S.today.out[c]=(S.today.out[c]||0)+a}
function vet(b){return Math.round(b*(1-VETD[S.b.kliniek])*(S.prof==='verzorger'?.8:1))}
function log(t){S.log.unshift(`${DAYS[S.day%7]} (dag ${S.day}): ${t}`);S.log=S.log.slice(0,120)}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
function clock(){const m=Math.round(S.hour*60);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function useTime(h){if(S.over)return false;if(S.hour+h>22.001){toast('Daarvoor is het te laat. Ga naar bed.');return false}S.hour+=h;return true}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function freeName(){const used=new Set(S.horses.map(h=>h.name));const f=NAMES.filter(n=>!used.has(n));return f.length?pick(f):pick(NAMES)+' '+(2+R(5))}
function pickBreed(uni){if(uni&&Math.random()<.03)return BI('Eenhoorn');const pool=BREEDS.map((b,i)=>[i,b.r]).filter(x=>x[1]>0);let s=pool.reduce((a,x)=>a+x[1],0)*Math.random();for(const [i,r] of pool){s-=r;if(s<=0)return i}return pool[0][0]}
function mkHorse(o={}){
 const bi=o.b??pickBreed(o.uni),B=BREEDS[bi],age=o.age??(3+R(12)),sk={};
 DK.forEach((k,i)=>sk[k]=age<3?0:cl((4+R(24)+(age>6?R(14):0))*B.t[i]));
 const hh={id:S.nextId++,name:o.name||freeName(),sex:o.sex||(R(2)?'merrie':'hengst'),b:bi,coat:o.coat||pick(B.c),mk:{face:R(4),legs:R(4)},halter:pick(HALTERS),age,food:80,clean:80,groom:70,hoof:70,energy:100,bond:o.bond??20+R(20),health:90+R(10),sk,pot:o.pot||1,preg:0,sire:null,mother:o.mother??null,father:o.father??null,mName:o.mName||'onbekend',fName:o.fName||'onbekend',anc:o.anc||[],inbred:o.inbred||0,sick:null,lame:0,wormed:R(10),boarder:null};extraHorse(hh);return hh;
}
function value(h){
 const B=BREEDS[h.b];if(isPet(h))return 0;
 const a=h.age,ageF=a<1?.45:a<3?.65:a<13?1:a<19?.7:.35;
 const top=Object.values(h.sk).sort((x,y)=>y-x),skF=1+(top[0]+top[1])/140;
 const coatF=['goud','zilver','cremello','appel','tijger','deken','eenhoorn'].includes(h.coat)?1.15:1;
 return Math.max(50,Math.round(B.p*ageF*skF*(.5+h.health/200)*[1,.7,.5,.3][h.inbred||0]*(h.sick||h.lame?.6:1)*coatF*(h.pot||1)*predMult(h)*(h.cheap?.55:1)*(S.prof==='fokker'?1.2:1)/10)*10);
}
const buyPrice=h=>Math.round(value(h)*1.12/10)*10, salePrice=h=>Math.round(value(h)*.7/10)*10;
function kinship(a,b){
 if(!a||!b)return 0;
 const anc=x=>x.anc||[];
 if(a.mother===b.id||a.father===b.id||b.mother===a.id||b.father===a.id)return 3;
 if(a.mother&&a.mother===b.mother&&a.father&&a.father===b.father)return 3;
 if((a.mother&&a.mother===b.mother)||(a.father&&a.father===b.father))return 2;
 if(anc(a).includes(b.id)||anc(b).includes(a.id))return 2;
 const s=new Set(anc(a));return anc(b).some(x=>s.has(x))?1:0;
}
const INB=['geen','licht','matig','ernstig'];

/* ---------- nieuw spel ---------- */
function newGame(prof){
 S={v:3,day:1,hour:7,money:3000,rep:10,stock:{hay:14,oats:6,carrots:5,med:0},hayP:45,b:Object.fromEntries(BKEYS.map(k=>[k,0])),horses:[],market:[],students:[],offers:[],staff:{},loan:null,redDays:0,hist:[],today:{in:{},out:{}},log:[],claimed:{},sel:null,rideSel:null,view:'erf',nextId:1,cls:Object.fromEntries(DK.map(k=>[k,0])),cw:Object.fromEntries(DK.map(k=>[k,0])),wins:Object.fromEntries(DK.map(k=>[k,0])),cdone:{},foals:0,maxLvl:1,prof,pending:[],over:false,taught:[],dead:[],breedM:null,breedS:null};
 const h=mkHorse({b:BI('KWPN'),sex:'merrie',age:12,bond:45});h.sk={dres:28,spr:22,cross:12,men:6,draf:4};S.horses.push(h);S.sel=h.id;S.rideSel=h.id;
 refreshMarket();dayStudents();ensureState();
 log('Je hebt een vervallen paardenhoeve gekocht, met één trouwe merrie: '+h.name+'. De stal heeft nog maar twee tochtige noodboxen. Aan de slag!');
}
function refreshMarket(){
 S.market=Array.from({length:5},(_,i)=>mkHorse({uni:true,age:i===4?1+R(2):undefined}));
}
function dayStudents(){
 S.students=S.students.filter(s=>s.guest);
 const n=Math.min(9,3+Math.floor(S.rep/12)),maxL=Math.min(5,1+Math.floor(S.rep/22));
 for(let i=0;i<n;i++)S.students.push({id:S.nextId++,name:pick(GUESTS),lvl:1+R(maxL),xp:0,disc:pick(['dres','spr']),guest:false});
}

/* ---------- weergave ---------- */
function renderStats(){
 const bits=[`${DAYS[S.day%7]} · dag ${S.day}`,clock(),eur(S.money),`Reputatie ${Math.round(S.rep)}`,`Hooi ${S.stock.hay}`,`Haver ${S.stock.oats}`];if(quar())bits.push(`Vervoersverbod: ${S.quar.days} d`);bits.splice(2,0,wxChip());
 $('stats').innerHTML=bits.map((t,i)=>`<span class="stat${i===2&&S.money<0?' neg':''}">${t}</span>`).join('');
 $('nav').innerHTML=NAV.map(([k,n])=>`<button data-go="${k}" aria-current="${S.view===k}">${n}</button>`).join('');
}
function bar(l,v,col){return `<div class="bar"><span>${l}</span><span class="t"><i style="width:${Math.max(0,v)}%;background:${col||(v<30?'#d9452b':v<60?'#f0b93a':'#5f9a3a')}"></i></span><span>${Math.round(v)}</span></div>`}
function tags(h){const t=[];if(h.age<1)t.push('Veulen');if(h.preg)t.push('Drachtig');if(h.sick)t.push('Ziek');if(h.lame)t.push('Kreupel');if((h.dirt||0)>40)t.push('Modderig');if((h.sweat||0)>40)t.push('Bezweet');if(h.boarder)t.push('Pension');if(h.inbred)t.push('Inteelt');if(isPet(h))t.push('Niet te verkopen');return t}
function horseCard(h,cls){const t=tags(h);return `<button class="box ${cls||''}${h.id===S.sel?' sel':''}" data-sel="${h.id}" aria-label="${esc(h.name)}">${t.length?`<span class="tag">${t.join(' · ')}</span>`:''}${horseSVG(h)}<span class="nm">${esc(h.name)}</span><span class="sub">${BREEDS[h.b].n} · ${happy(h)}% blij</span></button>`}
function stalView(){
 const L=S.b.stal,users=boxUsers(),cap=BOXES[L];
 let out=users.slice(0,cap).map(h=>horseCard(h)).join('');
 for(let i=users.length;i<cap;i++)out+=`<div class="box empty">Lege box</div>`;
 const over=users.slice(cap),foals=S.horses.filter(h=>h.age<1&&!isPet(h)),pets=S.horses.filter(isPet);
 return `<button class="btn walkb" data-walk="1">Loop in 3D door de stal</button><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 class="h2" style="margin:0">De stal <span class="stars">${STARS(L)}</span></h2><span class="note" style="margin:0">${users.length} van ${cap} boxen bezet</span></div>
 <div class="boxes lv${L}">${out}</div>
 ${over.length?`<h3 class="h3">In de gang (geen box!)</h3><p class="note">Deze paarden hebben geen box. Dat kost elke nacht reputatie en ze worden sneller ziek. Herstel meer boxen of verkoop een paard.</p><div class="boxes lv0">${over.map(h=>horseCard(h)).join('')}</div>`:''}
 ${foals.length?`<h3 class="h3">Veulens bij hun moeder</h3><div class="boxes lv${L}">${foals.map(h=>horseCard(h)).join('')}</div>`:''}
 ${pets.length?`<h3 class="h3">Wonen in de wei (je komt er niet meer vanaf)</h3><div class="boxes wei">${pets.map(h=>horseCard(h)).join('')}</div>`:''}
 <div class="row" style="margin-top:12px">${[['feedall','Alle paarden hooi geven','30 min'],['muckall','Alle boxen uitmesten',`${Math.round(users.length*15)} min`],['groomall','Alle paarden poetsen',`${Math.round(users.length*15)} min`],['hoofall','Alle hoeven uitkrabben',`${Math.round(users.length*10)} min`]].map(([a,t,s])=>`<button class="btn2" data-act="${a}" ${S.hour>=22?'disabled':''}>${t}<small>${s}</small></button>`).join('')}</div>
 ${weiCard()}${panel()}`;
}
function skillBars(h){return DK.map((k,i)=>{const v=h.sk[k],t=Math.max(1,Math.min(3,Math.round((BREEDS[h.b].t[i]-.55)*3.2)));return `<div class="bar sk"><span>${DISC[k].n.split('-')[0]}</span><span class="t"><i style="width:${v}%;background:#a8332a"></i></span><span>${Math.round(v)}</span><span class="tal" title="Talent">${'★'.repeat(t)}</span></div>`}).join('')}
function panel(){
 const h=H(S.sel);if(!h)return '<p class="note">Kies een paard door op een box te tikken.</p>';
 const B=BREEDS[h.b],late=S.hour>=22,pet=isPet(h),bd=h.boarder;
 const A=(a,l,s,dis)=>`<button class="btn" data-act="${a}" ${dis||late?'disabled':''}>${l}<small>${s}</small></button>`;
 const status=[h.sick?`ziek (${h.sick.t}, nog ${h.sick.d} dagen)`:'',h.lame?`kreupel (nog ${h.lame} dagen)`:'',h.preg?`drachtig, veulen over ${h.preg} dagen`:'',h.wormed<=0&&!pet?'moet ontwormd worden':''].filter(Boolean).join(' · ');
 const trainable=DK.filter(k=>S.b[DISC[k].fac]>=DISC[k].req);
 return `<div class="hcard"><div>
  <h2>${esc(h.name)}</h2><p class="note" style="margin-top:4px">${B.n}, ${COATS[h.coat][0]}, ${h.sex}, ${h.age<1?'veulen':h.age+' jaar'}${bd?` · pensionpaard van ${esc(bd.owner)} (${eur(bd.fee)} per dag)`:''}</p>
  ${status?`<p class="warn">${status}</p>`:''}
  <div class="bars">${bar('Voer',h.food)}${pet?'':bar('Box',h.clean)+bar('Vacht',h.groom)+bar('Hoeven',h.hoof)}${bar('Energie',h.energy)}${bar('Gezondheid',h.health,h.health<40?'#d9452b':'#3e8fd1')}${bar('Band',h.bond,'#e0559a')}${bar('Blij',happy(h),'#f0b93a')}</div>
  ${pet?'':`<h3 class="h3">Kunnen</h3><div class="bars skills">${skillBars(h)}</div>`}
  <p class="note">Moeder: ${esc(h.mName)} · Vader: ${esc(h.fName)} · Inteelt: ${INB[h.inbred||0]}${h.inbred?' (zwakkere gezondheid, minder waard)':''}</p>${extraPanel(h)}
 </div><div><div class="acts">
  ${A('hay','Hooi geven','30 min · +40 voer',S.stock.hay<1||h.food>=100)}
  ${A('oats','Haver geven','30 min · +25 voer, +15 energie',S.stock.oats<1||h.food>=100||pet)}
  ${A('carrot','Wortel geven','meteen · +8 band',S.stock.carrots<1)}
  ${pet?'':A('muck','Box uitmesten','15 min',h.clean>=100)+(has3D()?A('groom3','🖌️ Poetsen (3D)','15 min · zelf doen, meer band',false):'')+A('groom',has3D()?'Snel poetsen':'Poetsen','15 min',h.groom>=100)+A('hoof','Hoeven uitkrabben','15 min',h.hoof>=100)+A('wash',has3D()?'🚿 Wassen (3D)':'Afspoelen',has3D()?'30 min · zelf doen':'30 min · +vacht, +band',false)}
  
  ${h.age>=1&&h.age<3&&!bd?A('lunge','Longeren','1 uur · jong paard leert',h.sick||h.lame):''}
  ${A('vet','Dierenarts','30 min · '+eur(vet(h.sick?(h.sick.t==='wormen'?40:120):100)),!(h.sick||h.lame))}${S.b.kliniek>=1&&has3D()&&treatKind(h)?A('zelf','Zelf behandelen','3D · 1 uur · goedkoper',false):''}
  ${pet?'':A('worm','Ontwormen',S.stock.med>0?'kuur uit voorraad':'30 min · '+eur(40),h.wormed>14)}
 </div>
 ${!pet&&!bd&&canRide(h)?`<div class="row" style="margin-top:10px"><select id="trD" aria-label="Onderdeel">${trainable.map(k=>`<option value="${k}">${DISC[k].n} (${h.sk[k]})</option>`).join('')}</select><button class="btn" data-act="train" ${late||h.energy<25?'disabled':''}>Trainen<small>1 uur · −25 energie</small></button></div>`:''}
 ${bd?'':`<div class="row" style="margin-top:10px">${pet?`<button class="btn2" data-act="sell">Proberen weg te doen<small>30 min</small></button>`:`<button class="btn2" data-act="sell" ${quar()?'disabled':''}>Verkopen<small>${quar()?'vervoersverbod':eur(salePrice(h))}</small></button>`}</div>`}
 <p class="note">${h.age<1?'Een veulen blijft bij zijn moeder tot het 1 jaar is. Rijden kan vanaf 3 jaar.':pet?'Kinderen vinden het prachtig, maar niemand wil hem kopen.':bd?'Zorg goed voor dit pensionpaard, anders haalt de eigenaar het weg en lijdt je reputatie eronder.':'Elke verzorging versterkt de band. Een sterke band helpt bij het rijden.'}</p>
 </div></div>`;
}
function rijdenView0(){
 const riders=own().filter(h=>canRide(h)),h=H(S.rideSel)&&canRide(H(S.rideSel))?H(S.rideSel):riders[0];
 if(!h)return `<h2 class="h2">Rijden</h2><p>Je hebt nu geen paard dat bereden kan worden. Paarden moeten minstens 3 jaar zijn en niet ziek of kreupel.</p>`;
 S.rideSel=h.id;const wd=S.day%7,late=S.hour;
 return `<h2 class="h2">Rijden</h2>
 <div class="row"><select id="rideSel" aria-label="Kies paard">${riders.map(x=>`<option value="${x.id}" ${x.id===h.id?'selected':''}>${esc(x.name)} (${x.energy} energie)</option>`).join('')}</select></div>
 <div class="rhead">${horseSVG(h)}<div class="bars skills">${skillBars(h)}</div></div>
 <div class="grid">
 <div class="card"><h3>Buitenrit</h3><p>Rijd door de polder, spring over boomstammen en vang appels. Goed voor de band.</p><button class="btn" data-ride="hack" ${h.energy<30||late>20?'disabled':''}>Op pad<small>2 uur · −20 energie</small></button></div>
 ${DK.map(k=>{const d=DISC[k],ok=S.b[d.fac]>=d.req,c=S.cls[k],today=wd===d.day,done=S.cdone[k]===S.day;
  return `<div class="card"><h3>${d.n} <span class="lvl">klasse ${CLASSES[c]}</span></h3>
  <p>${ok?`Wedstrijd elke ${DAYS[d.day]}. Inschrijfgeld ${eur(FEE[c])}, eerste prijs ${eur(prize(c,0))}. Gewonnen: ${S.wins[k]}.`:`Hiervoor moet je eerst ${BUILD[d.fac].n.toLowerCase()} herstellen.`}</p>
  <div class="row"><button class="btn2" data-ride="p-${k}" ${!ok||h.energy<30||late>20.5?'disabled':''}>Oefenen<small>1,5 uur</small></button>
  ${today&&ok?`<button class="btn" data-ride="c-${k}" ${done||quar()||h.energy<50||late>19||S.money<FEE[c]?'disabled':''}>${done?'Al gereden':'Wedstrijd'}<small>${done?'vandaag':quar()?'vervoersverbod':'3 uur · '+eur(FEE[c])}</small></button>`:''}</div></div>`}).join('')}
 </div>`;
}
function prize(k,pl){return Math.round(PRIZE[k]*[1,.5,.25][pl]*(S.prof==='ruiter'?1.3:1))}
function fokkenView0(){
 if(S.b.wei<1)return `<h2 class="h2">Fokken</h2><p>Om te fokken heb je een weide nodig waar merrie en veulen kunnen lopen. Herstel eerst de weide.</p>`;
 const mares=own().filter(h=>h.sex==='merrie'&&h.age>=3&&h.age<=20&&!h.preg&&!isPet(h));
 const studs=own().filter(h=>h.sex==='hengst'&&h.age>=3&&!isPet(h));
 const m=H(S.breedM)&&mares.includes(H(S.breedM))?H(S.breedM):mares[0];
 const sid=S.breedS??(studs[0]?String(studs[0].id):'boer');
 const ext={boer:['Boer Kees zijn "dekhengst"',150,'Goedkoop, afstamming onbekend. Hij zegt dat het een paard is…'],erk:['Erkende dekhengst',600,'Betrouwbaar, goed voor de kwaliteit'],top:['Topdekhengst',1500,'Kampioensbloed: veulens worden veel meer waard']};
 const kin=m&&!ext[sid]?kinship(m,H(+sid)):0;
 const cost=ext[sid]?ext[sid][1]:0;
 const ready=m&&happy(m)>=55&&m.health>=60;
 const preg=own().filter(h=>h.preg),young=own().filter(h=>h.age<3&&!isPet(h));
 return `<h2 class="h2">Fokken</h2><p>Een merrie van 3 tot 20 jaar die gezond (60+) en blij (55+) is, kan gedekt worden. Na 6 dagen komt het veulen. Let op: fokken met familie geeft inteelt, en dat maakt paarden ziekelijk en weinig waard.</p>
 ${mares.length?`<div class="breed"><div class="card"><h3>Merrie</h3><select id="bM" aria-label="Merrie">${mares.map(x=>`<option value="${x.id}" ${x===m?'selected':''}>${esc(x.name)} (${BREEDS[x.b].n}, ${happy(x)}% blij)</option>`).join('')}</select>${m?horseSVG(m):''}</div>
 <div class="card"><h3>Hengst</h3><select id="bS" aria-label="Hengst">${studs.map(x=>`<option value="${x.id}" ${String(x.id)===sid?'selected':''}>${esc(x.name)} (eigen ${BREEDS[x.b].n})</option>`).join('')}${Object.entries(ext).map(([k,v])=>`<option value="${k}" ${k===sid?'selected':''} ${quar()?'disabled':''}>${v[0]} (${eur(v[1])})${quar()?' – vervoersverbod':''}</option>`).join('')}</select>
  ${ext[sid]?`<p>${ext[sid][2]}</p>`:H(+sid)?horseSVG(H(+sid)):''}
  ${kin?`<p class="warn">Inteelt: ${INB[kin]}! ${kin===3?'Dit zijn ouder en kind of broer en zus.':kin===2?'Ze hebben dezelfde vader of moeder.':'Ze hebben een gezamenlijke voorouder.'} Het veulen wordt zwakker en minder waard.</p>`:''}</div></div>
 <button class="btn" data-act="breed" style="margin-top:10px" ${!ready||S.money<cost?'disabled':''}>Laten dekken${cost?` voor ${eur(cost)}`:''}</button>${m&&!ready?`<p class="note">${esc(m.name)} is nog niet gezond of blij genoeg.</p>`:''}`:'<p class="note">Je hebt geen merrie die gedekt kan worden.</p>'}
 ${preg.length?`<h3 class="h3">Drachtig</h3><p>${preg.map(x=>`${esc(x.name)}: nog ${x.preg} dagen`).join(' · ')}</p>`:''}
 ${young.length?`<h3 class="h3">Jonge paarden</h3><div class="boxes lv${S.b.stal}">${young.map(x=>horseCard(x)).join('')}</div>`:''}`;
}
function lessonPay(s){return Math.round((24+s.lvl*10)*HALLF[S.b.hal]*(.6+S.rep/100)*(S.prof==='instructeur'?1.3:1)*extraLessonF())}
const need=s=>(s.lvl-1)*12;
const lessonHorses=s=>own().filter(h=>canRide(h)&&h.energy>=20&&h.sk[s.disc]>=need(s));
function gastenView(){
 const st=S.students.filter(s=>!S.taught.includes(s.id)),guests=S.students.filter(s=>s.guest);
 return `<h2 class="h2">Gasten en lessen</h2><p>${S.b.hal?'Je geeft les in de rijhal.':'Je geeft les in de modderige buitenbak. Met een rijhal verdien je meer.'} ${S.b.gast?`Logés: ${guests.length} van ${BEDS[S.b.gast]} bedden bezet.`:'Het gastenverblijf is een bouwval, dus er komen alleen dagjesmensen.'}</p>
 <div class="grid">${st.map(s=>{const el=lessonHorses(s);return `<div class="card"><h3>${esc(s.name)} <span class="lvl">niveau ${s.lvl}</span></h3>
 <p>${s.guest?`Logé, blijft nog ${s.stay} ${s.stay===1?'nacht':'nachten'}`:'Dagjesmens'} · wil ${DISC[s.disc].n.toLowerCase()}${need(s)?` · paard met ${need(s)}+ nodig`:''}</p><div class="price">${eur(lessonPay(s))}</div>
 <div class="row"><select id="ls${s.id}" aria-label="Kies paard">${el.map(h=>`<option value="${h.id}">${esc(h.name)} (${h.energy} energie)</option>`).join('')||'<option value="">Geen geschikt paard</option>'}</select><button class="btn" data-lesson="${s.id}" ${!el.length||S.hour>21?'disabled':''}>Les geven<small>1 uur</small></button></div></div>`}).join('')||'<p class="note">Iedereen heeft vandaag al les gehad.</p>'}</div>`;
}
function dorpView0(){
 const cap=STORE[S.b.schuur];
 const items=[['hay','Hooi, 10 porties',S.hayP,10],['oats','Haver, 10 porties',70,10],['carrots','Wortels, 10 stuks',25,10],['med','Ontwormingskuur',35,1]];
 return `<h2 class="h2">Het dorp</h2><h3 class="h3">Voerwinkel</h3><p class="note" style="margin:-6px 0 10px">Je hooischuur heeft ruimte voor ${cap} porties hooi en ${cap} porties haver.</p><div class="grid">${items.map(([k,n,p,q])=>{const full=(k==='hay'||k==='oats')&&S.stock[k]+q>cap;return `<div class="card"><h3>${n}</h3><div>In voorraad: ${S.stock[k]}</div><div class="price">${eur(p)}</div><button class="btn" data-buy="${k}" ${S.money<p||full?'disabled':''}>${full?'Schuur vol':'Kopen'}</button></div>`}).join('')}</div>
 <h3 class="h3">Paardenhandel</h3><p class="note" style="margin:-6px 0 10px">Elke maandag nieuwe paarden. Heel soms staat er iets bijzonders tussen…</p><div class="grid">${S.market.map((h,i)=>`<div class="card">${horseSVG(h)}<h3>${esc(h.name)}</h3><div>${BREEDS[h.b].n}, ${COATS[h.coat][0]}, ${h.sex}, ${h.age} jaar</div><div class="bars skills">${skillBars(h)}</div><div class="price">${eur(buyPrice(h))}</div>
 <button class="btn" data-mkt="${i}" ${S.money<buyPrice(h)||freeBoxes()<1||quar()?'disabled':''}>${quar()?'Vervoersverbod':freeBoxes()<1?'Geen box vrij':'Kopen'}</button></div>`).join('')||'<p class="note">Alles is verkocht.</p>'}</div>`;
}
function bouwenView(){
 return `<h2 class="h2">Bouwen en herstellen</h2><p>Elk gebouw heeft 5 niveaus: van kapot tot zeer luxe. Hogere niveaus leveren meer op, maar het onderhoud kost elke dag geld.</p><div class="grid">${BKEYS.map(k=>{const b=BUILD[k],L=S.b[k],c=L<4?Math.round(b.base*COSTF[L]):0;
 return `<div class="card"><h3>${b.n}</h3><div class="stars">${STARS(L)}</div><p><b>Nu:</b> ${b.fx[L]}${UPKEEP[L]?` · onderhoud ${eur(UPKEEP[L])}/dag`:''}</p>${L<4?`<p><b>Volgende:</b> ${b.fx[L+1]} · onderhoud ${eur(UPKEEP[L+1])}/dag</p><div class="price">${eur(c)}</div><button class="btn" data-build="${k}" ${S.money<c?'disabled':''}>${L?'Upgraden':'Herstellen'}</button>`:'<div class="done">Zeer luxe</div>'}</div>`}).join('')}</div>`;
}
function dailyUpkeep(){return BKEYS.reduce((a,k)=>a+UPKEEP[S.b[k]],0)}
function dailyCosts(){return Math.round(dailyUpkeep()+S.horses.reduce((a,h)=>a+(isPet(h)?5:9),0)+Object.values(S.staff).reduce((a,c)=>a+wageOf(c),0)+(S.loan?S.loan.daily:0)+S.mortgages.reduce((a,m)=>a+m.daily,0)+Object.keys(INSD).filter(k=>S.ins[k]).reduce((a,k)=>a+premium(k),0)+(S.tax&&S.tax.plan?S.tax.plan.daily:0))}
function kantoorView(){
 const hist=S.hist.slice(-14),mx=Math.max(100,...hist.map(d=>Math.max(d.i,d.o)));
 const boarders=S.horses.filter(h=>h.boarder);
 return `<h2 class="h2">Kantoor</h2>
 <div class="grid">
 <div class="card"><h3>Kas</h3><div class="big ${S.money<0?'negt':''}">${eur(S.money)}</div><p>Vaste kosten per dag: ${eur(dailyCosts())} (onderhoud ${eur(dailyUpkeep())}, dieren, personeel${S.loan?', lening':''}).</p>
 ${S.money<0?`<p class="warn">Je staat rood! De bank rekent 1,5% rente per dag. Na 10 dagen rood, of onder ${eur(-3000)}, ga je failliet. Nog ${10-S.redDays} dagen.</p>`:''}</div>
 <div class="card"><h3>Lening</h3>${S.loan?`<p>Nog af te lossen: ${eur(S.loan.left)}, ${eur(S.loan.daily)} per dag.</p>`:`<p>Een lening helpt je door een slechte periode, maar kost rente.</p><div class="row"><button class="btn2" data-loan="2000">${eur(2000)}<small>20 dagen × ${eur(115)}</small></button><button class="btn2" data-loan="5000">${eur(5000)}<small>30 dagen × ${eur(197)}</small></button></div>`}</div>
 </div>
 <h3 class="h3">Afgelopen dagen</h3>${hist.length?`<div class="fin">${hist.map(d=>`<div class="fd"><div class="fb"><i class="in" style="height:${d.i/mx*100}%"></i><i class="out" style="height:${d.o/mx*100}%"></i></div><span>${d.d}</span></div>`).join('')}</div><p class="note"><span class="key in"></span> inkomsten <span class="key out"></span> uitgaven · laatste dag: ${eur(hist[hist.length-1].i)} in, ${eur(hist[hist.length-1].o)} uit</p>`:'<p class="note">Na de eerste nacht zie je hier je inkomsten en uitgaven.</p>'}
 <h3 class="h3">Personeel</h3><div class="grid">${Object.entries(STAFF).map(([k,s])=>`<div class="card"><h3>${s.n}</h3><p>${s.d}</p><div class="price">${eur(s.w)} per dag</div><button class="${S.staff[k]?'btn2':'btn'}" data-staff="${k}">${S.staff[k]?'Ontslaan':'Aannemen'}</button></div>`).join('')}</div>
 <h3 class="h3">Pensionstalling</h3><p>Andere eigenaren betalen je om hun paard te stallen en te verzorgen. Het paard neemt wel een box in.</p>
 <div class="grid">${S.offers.map(o=>`<div class="card">${horseSVG(o.h)}<h3>${esc(o.h.name)}</h3><p>${esc(o.owner)} zoekt voor ${o.days} dagen een stal. Aanbod verloopt over ${o.exp} ${o.exp===1?'dag':'dagen'}.</p><div class="price">${eur(o.fee)} per dag</div><button class="btn" data-offer="${o.id}" ${freeBoxes()<1?'disabled':''}>${freeBoxes()<1?'Geen box vrij':'Accepteren'}</button></div>`).join('')||'<p class="note">Er zijn nu geen aanvragen. Een betere stal en reputatie trekken meer eigenaren.</p>'}
 ${boarders.map(h=>`<div class="card"><h3>${esc(h.name)}</h3><p>Van ${esc(h.boarder.owner)} · nog ${h.boarder.days} dagen · ${happy(h)}% blij${h.boarder.warn?` · ${h.boarder.warn} klacht(en)`:''}</p><div class="price">${eur(h.boarder.fee)} per dag</div></div>`).join('')}</div>
 <p class="note">Beroep: ${PROFS[S.prof].n}. ${PROFS[S.prof].d}</p>`;
}
const GOALS=[
 {id:'ren',t:'Herstel elk gebouw tot minstens één ster',r:600,c:()=>BKEYS.every(k=>S.b[k]>=1)},
 {id:'lux',t:'Maak één gebouw zeer luxe',r:800,c:()=>BKEYS.some(k=>S.b[k]>=4)},
 {id:'h6',t:'Heb zes eigen paarden',r:400,c:()=>own().filter(h=>!isPet(h)).length>=6},
 {id:'foal',t:'Laat een veulen geboren worden',r:250,c:()=>S.foals>0},
 {id:'stu',t:'Breng een leerling naar niveau 5',r:400,c:()=>S.maxLvl>=5},
 {id:'pens',t:'Heb drie pensionpaarden tegelijk',r:300,c:()=>S.horses.filter(h=>h.boarder).length>=3},
 {id:'all',t:'Win in alle vijf de onderdelen',r:1500,c:()=>DK.every(k=>S.wins[k]>0)},
 {id:'Z',t:'Word kampioen in klasse Z',r:1500,c:()=>DK.some(k=>S.zwin&&S.zwin[k])},
 {id:'uni',t:'Heb een eenhoorn op stal',r:500,c:()=>own().some(h=>kind(h)==='eenhoorn')},
 {id:'rep',t:'Bereik 85 reputatie',r:1000,c:()=>S.rep>=85},
 {id:'rich',t:'Heb € 25.000 op de bank',r:0,c:()=>S.money>=25000}];
function doelenView(){return `<h2 class="h2">Doelen</h2><div class="grid">${GOALS.map(g=>{const ok=g.c();return `<div class="card"><h3>${g.t}</h3><div class="price">${g.r?'Beloning '+eur(g.r):'Een gouden trofee'}</div>${S.claimed[g.id]?'<div class="done">Behaald</div>':`<button class="btn" data-goal="${g.id}" ${ok?'':'disabled'}>${ok?'Ophalen':'Nog niet behaald'}</button>`}</div>`}).join('')}</div>`}
function logView(){return `<h2 class="h2">Logboek</h2>${S.dead.length?`<div class="card mem"><h3>In memoriam</h3>${S.dead.map(d=>`<p>${esc(d.name)}, ${d.breed}, ${d.age} jaar · dag ${d.day} · ${d.cause}</p>`).join('')}</div>`:''}<ul class="log">${S.log.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`}
function render(){
 if(!S)return;S.rep=Math.max(0,Math.min(100,S.rep));renderStats();const v=S.view;
 $('view').innerHTML=v==='erf'?`<button class="btn walkb" data-walk="1">Wandel over je hoeve in 3D</button><div class="erfw"><div class="scroll erf">${erfSVG(S)}</div>${wxOverlay()}</div><p class="note">Tik op een gebouw of terrein. Sterren laten zien hoe luxe het is.</p>${S.land.length?`<h3 class="h3">Extra land</h3><div class="grid">${S.land.map(p=>`<div class="card">${landPic(p)}<p><b>${esc(p.name)}</b>, ${p.ha} ha ${LANDKIND[p.kind].n}</p></div>`).join('')}</div>`:''}`:v==='stal'?stalView():v==='rijden'?rijdenView():v==='fokken'?fokkenView():v==='gasten'?gastenView():v==='dorp'?dorpView():v==='bouwen'?bouwenView():v==='kantoor'?officeView():v==='doelen'?doelenView():logView();
 save();
}

/* ---------- acties ---------- */
function care(h,f,msg){f();h.bond=cl(h.bond+3*persMod(h,'bond'));if(h.pers==='bijterig'&&Math.random()<.12){S.hour+=.25;msg=h.name+' bijt je in je arm! Au, dat kost even tijd.'}toast(msg)}
function act(a){
 const users=boxUsers();
 if(a==='feedall'){let n=0;if(!useTime(.5))return;for(const x of S.horses){if(S.stock.hay<1)break;if(x.food<90){x.food=cl(x.food+40);S.stock.hay--;n++}}toast(n+' dieren kregen hooi'+(S.stock.hay<1?'. Het hooi is op!':''));return}
 if(a==='muckall'){if(!useTime(users.length*.25))return;users.forEach(x=>x.clean=100);toast('Alle boxen zijn uitgemest');return}
 if(a==='hoofall'){if(!useTime(users.length/6))return;users.forEach(x=>x.hoof=100);toast('Alle hoeven zijn schoon');return}
 if(a==='groomall'){if(!useTime(users.length*.25))return;users.forEach(x=>{x.groom=100;x.bond=cl(x.bond+2);x.dirt=Math.max(0,(x.dirt||0)-35);x.sweat=Math.max(0,(x.sweat||0)-30)});toast('Alle paarden glanzen');return}
 if(a==='breed')return breed();
 const h=H(S.sel);if(!h)return;
 if(a==='hay'){if(S.stock.hay<1||!useTime(.5))return;S.stock.hay--;care(h,()=>h.food=cl(h.food+40),h.name+' smikkelt van het hooi')}
 else if(a==='oats'){if(S.stock.oats<1||!useTime(.5))return;S.stock.oats--;care(h,()=>{h.food=cl(h.food+25);h.energy=cl(h.energy+15)},h.name+' is dol op haver')}
 else if(a==='carrot'){if(S.stock.carrots<1)return;S.stock.carrots--;h.bond=cl(h.bond+8);toast(h.name+' knabbelt blij op een wortel')}
 else if(a==='muck'){if(!useTime(.25))return;care(h,()=>h.clean=100,'De box van '+h.name+' is weer fris')}
 else if(a==='groom'){if(!useTime(.25))return;care(h,()=>{h.groom=100;h.dirt=Math.max(0,(h.dirt||0)-35);h.sweat=Math.max(0,(h.sweat||0)-30)},h.name+' glanst helemaal')}
 else if(a==='hoof'){if(!useTime(.25))return;care(h,()=>h.hoof=100,'De hoeven van '+h.name+' zijn schoon')}
 else if(a==='groom3'){if(!useTime(.25))return;playGroom(h,r=>{const t=groomResult(h,r);showDlg('Poetsen klaar',`<p>${esc(t)}</p>`);render()})}
 else if(a==='wash'){if(!useTime(.5))return;if(has3D()&&typeof playWash==='function'){playWash(h,r=>{const t=washResult(h,r);showDlg('Wassen klaar',`<p>${esc(t)}</p>`);render()});return}care(h,()=>{h.groom=cl(h.groom+20);h.bond=cl(h.bond+2);h.dirt=0;h.sweat=0},h.name+' geniet van de douche')}
 else if(a==='graze'){if(S.b.wei<1||!useTime(1))return;h.energy=cl(h.energy+12);h.food=cl(h.food+10+S.b.wei*3);h.bond=cl(h.bond+5);toast(h.name+' rolt lekker door het gras')}
 else if(a==='lunge'){if(!useTime(1))return;const k=pick(DK);h.sk[k]=cl(h.sk[k]+1.5*BREEDS[h.b].t[DK.indexOf(k)]*(h.pot||1));h.bond=cl(h.bond+4);toast(h.name+' loopt mooie rondjes aan de longe')}
 else if(a==='vet'){if(!(h.sick||h.lame)||!useTime(.5))return;const c=vet(h.sick?(h.sick.t==='wormen'?40:120):100);payVet(c);h.treated=1;if(h.sick){if(h.sick.t==='wormen'){h.sick=null;h.wormed=21}else{h.sick.d=Math.min(h.sick.d,2);h.sick.dmg=Math.ceil(h.sick.dmg/2)}}if(h.lame)h.lame=Math.min(h.lame,2);toast('De dierenarts heeft '+h.name+' behandeld')}
 else if(a==='zelf'){const k=treatKind(h);if(!k||!useTime(1))return;openClinic(h,k);return 'hold'}
 else if(a==='worm'){if(S.stock.med>0)S.stock.med--;else{if(!useTime(.5))return;payVet(vet(40))}h.wormed=21;if(h.sick&&h.sick.t==='wormen')h.sick=null;toast(h.name+' is ontwormd')}
 else if(a==='train'){const k=$('trD')?.value;if(!k||!canRide(h)||h.energy<25||!useTime(1))return;const g=gain(h,k,1);h.sk[k]=cl(h.sk[k]+g);h.energy=cl(h.energy-25);h.groom=cl(h.groom-10);h.bond=cl(h.bond+2);toast(`${h.name} traint ${DISC[k].n.toLowerCase()}: +${g.toFixed(1).replace('.',',')}`)}
 else if(a==='sell'){
  const b=$('view').querySelector('[data-act=sell]');
  if(!b.dataset.sure){b.dataset.sure=1;b.firstChild.textContent='Zeker? Tik nogmaals ';return 'hold'}
  if(quar()&&!isPet(h)){toast(qNote);return}
  if(isPet(h)){if(!useTime(.5))return;toast(pick([`Niemand wil ${h.name} hebben. Zelfs niet gratis.`,`De handelaar lacht je uit en rijdt weg.`,`Je zet ${h.name} op Marktplaats voor € 1. Nul reacties.`,`${h.name} loopt gewoon achter je aan terug naar huis.`,`De buurman zegt: "Die heb ik vorig jaar bij jóú gedumpt."`]));return}
  const p=salePrice(h);earn(p,'Verkoop');S.horses=S.horses.filter(x=>x!==h);S.sel=S.horses[0]?.id??null;log(`${h.name} verkocht voor ${eur(p)}.`);toast(h.name+' heeft een nieuw thuis');
 }
}
function gain(h,k,mult){const i=DK.indexOf(k),B=BREEDS[h.b];return Math.max(.2,2.3*mult*B.t[i]*FAC[S.b[DISC[k].fac]]*(S.prof==='ruiter'?1.2:1)*(.6+h.energy/250)*(1-h.sk[k]/115)*(h.age>18?.6:h.age<5?1.15:1)*(1-(h.inbred||0)*.12)*(h.pot||1)*(k==='cross'?crossBonus():1)*persMod(h,'train'))}
function breed(){
 const m=H(+$('bM')?.value),sv=$('bS')?.value;if(!m||!sv)return;
 if(happy(m)<55||m.health<60){toast(m.name+' is nog niet klaar om gedekt te worden');return}
 let sire;
 if(sv==='boer'||sv==='erk'||sv==='top'){if(quar()){toast(qNote);return}const c={boer:150,erk:600,top:1500}[sv];if(S.money<c)return;spend(c,'Dekgeld');
  const b=sv==='boer'?pickBreed():pick(['KWPN','Hannoveraan','Holsteiner','Trakehner','Andalusiër','Fries','Arabier'].map(BI));
  sire={b,id:null,name:sv==='boer'?'"Bliksem" van boer Kees':sv==='top'?pick(['Donnerhall Jr.','Golden Star','Sir Valentino','Royal Dream']):'erkende '+BREEDS[b].n+'-hengst',q:sv==='top'?2:sv==='erk'?1:0,cheap:sv==='boer',anc:[]}}
 else{const s=H(+sv);if(!s)return;sire={b:s.b,id:s.id,name:s.name,q:0,cheap:false,anc:s.anc||[],mother:s.mother,father:s.father,inbred:s.inbred,genes:s.genes}}
 m.preg=6;m.sire=sire;log(`${m.name} is gedekt door ${sire.name}.`);toast(m.name+' is drachtig!');
}
function birth(m){
 const s=m.sire||{b:m.b,q:0,anc:[]},lines=[];
 if(s.cheap&&Math.random()<.3||Math.random()<.02){
  const f=mkHorse({b:BI('Ezel'),age:0,mother:m.id,mName:m.name,fName:'een ezel (!)'});f.name=pick(['Henkie','Balkie','Grijsje','Oortje','Koppie','Ezeltje Prik']);S.horses.push(f);
  lines.push(`Het veulen van ${m.name} heeft wel heel lange oren… Het is een ezel! "Bliksem" van boer Kees bleek een ezel te zijn. ${f.name} is van jou, en niemand wil hem hebben.`);
 }else{
  const uni=kind(m)==='eenhoorn'||BREEDS[s.b].k==='eenhoorn';
  const b=uni&&Math.random()<.5?BI('Eenhoorn'):(Math.random()<.5?m.b:s.b);
  const fake={id:s.id,mother:s.mother,father:s.father,anc:s.anc};
  const kin=s.id?kinship(m,fake):0,inb=Math.min(3,kin+((m.inbred||0)>0&&(s.inbred||0)>0?1:0));
  const anc=[...new Set([m.id,s.id,...(m.anc||[]).slice(0,6),...(s.anc||[]).slice(0,6)].filter(x=>x))].slice(0,14);
  const f=mkHorse({b,age:0,mother:m.id,father:s.id,mName:m.name,fName:s.name,anc,inbred:inb,pot:1+s.q*.15,coat:BREEDS[b].c.includes(m.coat)&&Math.random()<.4?m.coat:undefined});
  geneBirth(f,m,s);if(inb)f.health=Math.min(f.health,maxHealth(f));
  S.horses.push(f);S.foals++;
  lines.push(`${m.name} kreeg een ${f.sex==='merrie'?'merrieveulen':'hengstveulen'}: ${f.name} (${BREEDS[b].n}, ${COATS[f.coat][0]})!${inb?` Helaas is er ${INB[inb]}e inteelt: ${f.name} wordt minder sterk.`:''}`);
 }
 if(s.cheap&&Math.random()<.25&&!S.horses.some(h=>kind(h)==='alpaca')){const a=mkHorse({b:BI('Alpaca'),age:2});a.name=pick(['Fluffy','Dolly','Kwispel','Pluis','Señor Wol']);S.horses.push(a);lines.push(`Boer Kees zet er "als bedankje" ook nog een alpaca bij, ${a.name}, en scheurt weg met zijn trekker. Je komt er nooit meer vanaf.`)}
 m.preg=0;m.sire=null;m.energy=cl(m.energy-30);return lines;
}

/* ---------- rijden ---------- */
function startRide(code){
 const h=H(S.rideSel);if(!h||!canRide(h))return;
 const J=has3D()?play3DJump:playJump,Dr=has3D()?play3DDres:playDres,Mn=has3D()?play3DMen:playMen,Df=has3D()?play3DDraf:playDraf;
 if(code==='hack'){if(h.energy<30||!useTime(2))return;J({horse:h,mode:'hack'},r=>finishRide(h,'hack',null,r));return}
 const [t,k]=code.split('-'),d=DISC[k],c=S.cls[k];
 if(S.b[d.fac]<d.req)return;
 if(t==='p'){if(h.energy<30||!useTime(1.5))return}
 else{if(quar()){toast(qNote);return}const ck=t==='c'?k:t+k,fee=t==='c'?FEE[c]:CH[t].fee;if(t!=='c'&&(!champToday(t)||!champOpen(t,k)))return;if(S.cdone[ck]===S.day||h.energy<(t==='c'?50:60)||S.money<fee||!useTime(3))return;spend(fee,'Inschrijfgeld');S.cdone[ck]=S.day}
 const o={horse:h,cls:t==='p'?Math.min(c,1):t==='c'?c:3,mode:k};
 const cb=r=>finishRide(h,t,k,r);
 if(k==='spr'||k==='cross')J(o,cb);else if(k==='dres')Dr(o,cb);else if(k==='men')Mn(o,cb);else Df(o,cb);
}
function perf(k,r){if(r.quit)return 0;return Math.max(0,Math.min(1,k==='spr'?1-r.faults/16:k==='cross'?1-r.pen/60:k==='dres'?(r.pct-40)/45:k==='men'?1-r.pen/30:r.dq?0:(7-r.place)/6))}
function finishRide(h,t,k,r){
 let title,txt,lap=false;
 if(t==='hack'){h.energy=cl(h.energy-20);h.bond=cl(h.bond+10);DK.slice(1,3).forEach(x=>h.sk[x]=cl(h.sk[x]+.8));const tr=Math.floor((r.got||0)/3);S.stock.carrots+=tr;S.rep+=.5;title='Terug op de hoeve';txt=r.quit?'Je bent vroeg teruggegaan.':`Wat een heerlijke rit! ${h.name} en jij zijn hechter geworden (+10 band). Je vond ${r.got} appels${tr?`, goed voor ${tr} traktaties`:''}.`}
 else{
  const p=perf(k,r),c=t==='n'||t==='i'?3:S.cls[k],hard=t==='n'?1:t==='i'?2:0;
  const g=gain(h,k,t==='p'?(.6+p*1.6):(.4+p));h.sk[k]=cl(h.sk[k]+g);h.bond=cl(h.bond+3);h.energy=cl(h.energy-(t==='p'?25:40));
  const score=k==='spr'?`${r.faults} strafpunten`:k==='cross'?`${r.pen} strafpunten (${r.timePen} voor de tijd)`:k==='dres'?`${String(r.pct).replace('.',',')}%`:k==='men'?`${r.pen} strafpunten`:r.dq?'gediskwalificeerd':`${r.place}e plaats`;
  if(t==='p'){title='Training klaar';txt=r.quit?'Je bent gestopt met oefenen.':`Resultaat: ${score}. ${h.name} wordt beter in ${DISC[k].n.toLowerCase()} (+${g.toFixed(1).replace('.',',')}).`}
  else{
   let place;
   if(r.quit){place=99}
   else if(k==='draf')place=r.dq?99:r.place;
   else{const better=npc=>k==='dres'?npc>r.pct:npc<(k==='spr'?r.faults:r.pen)||(npc===(k==='spr'?r.faults:r.pen)&&Math.random()<.5);
    const gen=()=>k==='spr'?(Math.random()<[.45,.4,.35,.3][c]+hard*.12?0:4*(1+R(3))):k==='cross'?(Math.random()<.4+hard*.12?Math.round(rnd(0,6)*10)/10:20+Math.round(rnd(0,12))):k==='dres'?Math.round(([58,60,62,64][c]+hard*3+rnd(0,11))*10)/10:Math.round((rnd(0,13)+c-hard*2)*10)/10;
    place=1+Array.from({length:7},gen).filter(better).length;if(place>1&&Math.random()<(1-persMod(h,'comp'))*2)place++}
   title=t==='c'?`Uitslag ${DISC[k].n.toLowerCase()} klasse ${CLASSES[c]}`:`${CH[t].n}: ${DISC[k].n.toLowerCase()}`;
   if(place<=3){const pz=t==='c'?prize(c,place-1):champPrize(t,place-1);earn(pz,'Prijzengeld');['trainer','instructeur'].forEach(r=>{const sc=S.staff[r];if(sc&&sc.cond.includes('bonus'))spend(pz*.1,'Bonus '+sc.name)});S.rep+=[3,2,1][place-1]*(1+c*.5);
    if(place===1&&t==='c'){S.wins[k]++;S.cw[k]++;if(c===3){S.zwin=S.zwin||{};S.zwin[k]=1}}
    if(place===1&&t!=='c'){S.champ[t+k]=1;S.rep+=10;lap=true}
    txt=`${score}. ${place===1?'Gewonnen!':place+'e plaats!'} ${h.name} wint ${eur(pz)}.`;
    if(t==='c'&&S.cw[k]>=2&&c<3){S.cls[k]++;S.cw[k]=0;txt+=` Je promoveert naar klasse ${CLASSES[c+1]}!`}}
   else{txt=r.quit?'Je hebt opgegeven.':`${score}. ${place>8?'Geen klassering':place+'e plaats'}: buiten de prijzen. Het inschrijfgeld ben je kwijt.`;if(r.quit||r.dq)S.rep-=1}
   log(`${DISC[k].n} klasse ${CLASSES[c]} met ${h.name}: ${txt}`);
  }
 }
 const show=()=>{showDlg(title,`<p>${esc(txt)}</p>`);render()};
 if(lap&&has3D())play3DLap(h,title,show);else show();
}

/* ---------- de nacht ---------- */
function die(h,cause,lines){
 const val=value(h);S.horses=S.horses.filter(x=>x!==h);if(S.sel===h.id)S.sel=null;
 S.dead.unshift({name:h.name,breed:BREEDS[h.b].n,age:h.age,day:S.day,cause});
 if(h.boarder){S.rep-=15;lines.push(`Het pensionpaard ${h.name} is overleden (${cause}).`);S.pending.push({k:'claim',amount:1500,guilt:cause==='verwaarlozing'?.9:.45,title:`${h.boarder.owner} eist schadevergoeding`,text:`${h.boarder.owner} is ontroostbaar over de dood van ${h.name} en eist ${eur(1500)}.`,opts:[['betaal',`Betalen (${eur(1500)})`],...(S.ins.wa?[['wa','Laten betalen door de WA-verzekering']]:[]),COURT]})}
 else{S.rep-=4;lines.push(`Verdrietig nieuws: ${h.name} is overleden (${cause}). Rust zacht, lieve ${h.name}.`);if(S.ins.dier&&!isPet(h)&&!['verwaarlozing','ouderdom'].includes(cause)&&h.age<20)claim('overlijden van '+h.name,val*.6,0,lines)}
 S.horses.forEach(x=>{if(x.mother===h.id&&x.age<1)x.bond=cl(x.bond-20)});
 log(`${h.name} is overleden: ${cause}.`);
}
function sickRoll(h){
 if(isPet(h)||h.sick||h.lame)return;
 let p=.012+(S.b.stal===0?.025:S.b.stal===1?.008:0)+(h.clean<30?.03:0)+(h.food<30?.02:0)+(h.wormed<=0?.015:0)+(h.age>20?.02:0)+(boxUsers().indexOf(h)>=BOXES[S.b.stal]?.04:0);
 p*=(1+(h.inbred||0)*.8)*(S.prof==='verzorger'?.7:1)*(1-S.b.kliniek*.08);
 if(Math.random()>p)return;
 const opts=[['koliek',2],['griep',3],['kreupel',h.hoof<40?5:2],['hoefzweer',h.hoof<40?4:0],['wormen',h.wormed<=0?5:0],['droes',S.quar||S.hidden?0:.7],['rhino',S.quar||S.hidden?0:.5]].filter(x=>x[1]>0);
 const Z=S.b.kliniek>=1&&has3D()?[['zelf','Zelf behandelen in de behandelruimte (3D)']]:[];
 let s=opts.reduce((a,x)=>a+x[1],0)*Math.random(),t=opts[0][0];for(const [n,w] of opts){s-=w;if(s<=0){t=n;break}}
 const n=h.name;
 if(t==='koliek')S.pending.push({k:'koliek',hid:h.id,title:`Spoed: ${n} heeft koliek!`,text:`${n} ligt te rollen in de box en heeft duidelijk buikpijn. Koliek kan dodelijk zijn.`,opts:[['spoed',`Spoedarts bellen (${eur(vet(350))})`],...Z,['wacht','Afwachten en hopen']]});
 else if(t==='droes'||t==='rhino'){h.sick={t,d:7,dmg:5};meldEvent(h,t)}
 else if(t==='griep'){h.sick={t:'griep',d:4,dmg:7};S.pending.push({k:'griep',hid:h.id,title:`${n} hoest en heeft koorts`,text:`${n} heeft paardengriep. Zonder behandeling duurt het langer en kan het overslaan op andere paarden.`,opts:[['arts',`Dierenarts laten komen (${eur(vet(120))})`],...Z,['wacht','Rust geven en afwachten']]})}
 else if(t==='kreupel'){h.lame=5;h.lameLeg=pick(['LF','RF','LH','RH']);S.pending.push({k:'kreupel',hid:h.id,title:`${n} loopt kreupel`,text:`${n} heeft zich verstapt en kan een tijd niet bereden worden.`,opts:[['arts',`Dierenarts (${eur(vet(100))})`],...Z,['wacht','Laten rusten (5 dagen)']]})}
 else if(t==='hoefzweer'){h.lame=3;h.lameLeg=pick(['LF','RF','LH','RH']);h.sick={t:'hoefzweer',d:3,dmg:4};S.pending.push({k:'hoefzweer',hid:h.id,title:`${n} heeft een hoefzweer`,text:`Door vieze hoeven is er een ontsteking ontstaan.`,opts:[['smid','Hoefsmid laten komen (€ 80)'],...Z,['wacht','Afwachten']]})}
 else{h.sick={t:'wormen',d:6,dmg:4};S.pending.push({k:'wormen',hid:h.id,title:`${n} heeft wormen`,text:`${n} valt af en heeft een doffe vacht. Tijd voor een ontwormingskuur.`,opts:[['kuur',S.stock.med>0?'Kuur uit voorraad geven':`Kuur kopen en geven (${eur(vet(40))})`],...Z,['wacht','Later']]})}
}
function globalEvent(){
 const own_=own().filter(h=>!isPet(h)),built=BKEYS.filter(k=>S.b[k]>0),avg=BKEYS.reduce((a,k)=>a+S.b[k],0)/BKEYS.length;
 const ev=[
  ['storm',built.length?2:0],['hooi',S.b.schuur<=1&&S.stock.hay>5?(S.b.schuur?1:3):0],['brand',.25+(S.b.schuur<=1?.35:0)],['auto',.5],['buurman',own_.length>=5&&own_.reduce((a,h)=>a+h.clean,0)/own_.length<50?1.5:.25],['val',S.students.length?(S.b.hal?.6:2):0],['sponsor',S.rep>=40?1.2:0],['ontsnapt',1],['hooiprijs',1],['alpaca',S.horses.some(h=>kind(h)==='alpaca')?2:0],['ezel',S.horses.some(h=>kind(h)==='ezel')?2:0],['mooi',avg>=3?1:0],['zadel',.5],['vos',S.pets&&S.pets.kat?.08:.6]
 ].filter(x=>x[1]>0);
 let s=ev.reduce((a,x)=>a+x[1],0)*Math.random(),t=ev[0][0];for(const [n,w] of ev){s-=w;if(s<=0){t=n;break}}
 const P=x=>S.pending.push(x);
 if(t==='storm'){const k=pick(built),c=150*S.b[k];P({k:'storm',b:k,title:'Storm!',text:`Een zware storm heeft schade gemaakt aan je ${BUILD[k].n.toLowerCase()}.`,opts:[['repair',`Meteen repareren (${eur(c)})`],['laat','Zo laten (het gebouw zakt een ster)']]})}
 else if(t==='hooi'){const l=Math.ceil(S.stock.hay*.4);S.stock.hay-=l;P({k:'info',title:'Beschimmeld hooi',text:`Het lekt in de hooischuur: ${l} porties hooi zijn beschimmeld en moeten weg.`})}
 else if(t==='brand'){const k=pick(['schuur','stal'].filter(x=>S.b[x]>0));if(!k){P({k:'info',title:'Brandje',text:'Er vatte een hooibaal vlam, maar je kon het snel blussen.'})}
  else{const lost=Array.from({length:S.b[k]},(_,i)=>Math.round(BUILD[k].base*COSTF[i])).reduce((a,b)=>a+b,0),hay=S.stock.hay;S.stock.hay=0;
   if(S.ins.opstal){const no=henk();if(no){S.b[k]=0;P({k:'info',title:'Brand!',text:`Je ${BUILD[k].n.toLowerCase()} is afgebrand en al het hooi is weg. Gelukkig zijn alle dieren gered. Henk van de verzekering weigert te betalen: "${no}"`})}else{S.ins.claims++;S.ins.last=S.day;P({k:'info',title:'Brand!',text:`Je ${BUILD[k].n.toLowerCase()} heeft gebrand en ${hay} porties hooi zijn verloren. De opstalverzekering betaalt de herbouw: alles is binnen een dag weer zoals het was.`})}}
   else{S.b[k]=0;P({k:'info',title:'Brand!',text:`Je ${BUILD[k].n.toLowerCase()} is afgebrand (waarde ${eur(lost)}) en ${hay} porties hooi zijn verloren. Gelukkig zijn alle dieren gered. Zonder opstalverzekering moet je alles zelf herbouwen.`})}}}
 else if(t==='auto'){const n=pick(own_)?.name||'Een paard';const am=Math.round((400+S.rep*10)/50)*50;P({k:'claim',amount:am,guilt:.7,title:'Paard tegen een auto',text:`${n} was ontsnapt en liep tegen de auto van de buurman. Gelukkig is het paard ongedeerd, maar de auto heeft een flinke deuk. De buurman eist ${eur(am)}.`,opts:[...(S.ins.wa?[['wa','Doorsturen naar de WA-verzekering']]:[]),['betaal',`Zelf betalen (${eur(am)})`],COURT]})}
 else if(t==='buurman'){const cl_=own_.reduce((a,h)=>a+h.clean,0)/Math.max(1,own_.length);const am=Math.round((200+S.rep*4)/50)*50;P({k:'fine',amount:am,guilt:cl_<50?.75:.3,title:'Klacht over stank',text:`De buren klagen bij de gemeente over de mestlucht en de vliegen. De gemeente legt een boete op van ${eur(am)}.`,opts:[['betaal',`Betalen (${eur(am)})`],COURT]})}
 else if(t==='val'){const am=Math.round((300+S.rep*8)/50)*50;P({k:'claim',amount:am,guilt:S.b.hal?.4:.7,title:'Leerling gevallen',text:`Een leerling is van een paard gevallen ${S.b.hal?'':'in de modderige bak '}en heeft een gebroken pols. De ouders eisen ${eur(am)} schadevergoeding.`,opts:[...(S.ins.wa?[['wa','Doorsturen naar de WA-verzekering']]:[]),['betaal',`Betalen (${eur(am)})`],COURT]})}
 else if(t==='sponsor'){const a=250+R(6)*50;earn(a,'Sponsor');P({k:'info',title:'Een sponsor!',text:`De plaatselijke veevoerhandel wil je stal sponsoren: ${eur(a)}.`})}
 else if(t==='ontsnapt'){S.lateStart=9.5;P({k:'info',title:'Ontsnapt!',text:'Vannacht stond een hek open. Je bent tot half tien bezig om alle paarden terug te vinden.'})}
 else if(t==='hooiprijs'){const up=Math.random()<.6;S.hayP=up?Math.round(S.hayP*1.3):Math.max(35,Math.round(S.hayP*.8));P({k:'info',title:up?'Hooi duurder':'Hooi goedkoper',text:up?`Door de droogte is hooi duurder geworden: nu ${eur(S.hayP)} per 10 porties.`:`Een goede oogst: hooi kost nu ${eur(S.hayP)} per 10 porties.`})}
 else if(t==='alpaca'){const a=S.horses.find(h=>kind(h)==='alpaca');if(Math.random()<.5){S.rep-=2;P({k:'info',title:`${a.name} heeft gespuugd`,text:`${a.name} heeft een gast vol in het gezicht gespuugd. Dat komt niet in de recensies…`})}else{earn(40,'Alpaca-knuffels');P({k:'info',title:`Kinderen zijn dol op ${a.name}`,text:'Een kinderfeestje wilde per se met de alpaca op de foto. Dat levert € 40 op.'})}}
 else if(t==='ezel'){const a=S.horses.find(h=>kind(h)==='ezel');spend(30,'Klachten');P({k:'info',title:`${a.name} balkte de hele nacht`,text:`Niemand heeft geslapen. Je geeft de logés een korting van € 30.`})}
 else if(t==='mooi'){earn(800,'Prijs');S.rep+=5;P({k:'info',title:'Mooiste stal van de regio!',text:'Een jury heeft je hoeve uitgeroepen tot mooiste paardenstal van de regio. Je wint € 800.'})}
 else if(t==='zadel'){earn(200,'Cadeau');P({k:'info',title:'Een oud zadel',text:'Een oude ruiter schenkt je een zadel. Je verkoopt het voor € 200.'})}
 else if(t==='vos'){const l=Math.min(S.stock.oats,4);S.stock.oats-=l;P({k:'info',title:'Ratten in de voerkist',text:`Ratten hebben ${l} porties haver opgegeten.`})}
}
function resolveEvent(ev,a){
 const h=ev.hid?H(ev.hid):null;
 if(ev.k==='koliek'&&h){if(a==='spoed'){payVet(vet(350),'Spoedarts');h.treated=1;if(Math.random()<.9){h.health=cl(h.health-20);h.sick={t:'herstel',d:2,dmg:0};return `De spoedarts was op tijd. ${h.name} is erdoorheen, maar heeft rust nodig.`}const L=[];die(h,'koliek',L);return 'Ondanks de spoedarts was het te laat. '+L.join(' ')}
  if(Math.random()<.45){const L=[];die(h,'koliek',L);return L.join(' ')}h.health=cl(h.health-40);h.sick={t:'koliek',d:2,dmg:5};return `Gelukkig: ${h.name} is erdoorheen gekomen, maar is erg verzwakt.`}
 if(ev.k==='griep'&&h&&a==='arts'){payVet(vet(120));h.treated=1;h.sick.d=2;h.sick.dmg=3;return `${h.name} krijgt medicijnen en knapt snel op.`}
 if(ev.k==='kreupel'&&h&&a==='arts'){payVet(vet(100));h.treated=1;h.lame=2;return `De dierenarts heeft ${h.name} behandeld. Over twee dagen kan er weer gereden worden.`}
 if(ev.k==='hoefzweer'&&h&&a==='smid'){spend(80,'Hoefsmid');h.treated=1;h.lame=1;h.sick=null;h.hoof=100;return 'De hoefsmid heeft de zweer opengemaakt en schoongemaakt.'}
 if(ev.k==='wormen'&&h&&a==='kuur'){if(S.stock.med>0)S.stock.med--;else payVet(vet(40));h.sick=null;h.wormed=21;return `${h.name} heeft de kuur gekregen.`}
 if(ev.k==='bevalling'){const m=H(ev.hid);if(!m)return '';if(a==='spoed'){payVet(vet(300),'Spoedarts');return 'De dierenarts helpt het veulen ter wereld. '+birth(m).join(' ')}
  if(Math.random()<.1){m.preg=0;const L=[];die(m,'complicaties bij de bevalling',L);return 'Het ging mis. '+L.join(' ')}
  if(Math.random()<.35){m.preg=0;m.sire=null;m.health=cl(m.health-25);S.dead.unshift({name:'veulen van '+m.name,breed:BREEDS[m.b].n,age:0,day:S.day,cause:'doodgeboren'});return `Het veulen van ${m.name} heeft het helaas niet gehaald. ${m.name} is verzwakt maar herstelt.`}
  return 'Na een lange nacht is het toch goed gegaan. '+birth(m).join(' ')}
 if(ev.k==='storm'){if(a==='repair'){const c=150*S.b[ev.b];spend(c,'Reparatie');return 'Alles is weer heel.'+(S.ins.opstal?' '+claim('stormschade',c,150):'')}S.b[ev.b]=Math.max(0,S.b[ev.b]-1);return `Je ${BUILD[ev.b].n.toLowerCase()} is een ster gezakt.`}
 if(ev.k==='val'){if(a==='betaal'){spend(200,'Tegemoetkoming');S.rep-=1;return 'De ouders waarderen je gebaar.'}S.rep-=7;return 'De ouders vertellen het aan iedereen. Je reputatie krijgt een flinke deuk.'}
 if(ev.k==='meld'){if(a==='melden'){S.quar={days:21,dis:ev.dis};S.rep+=1;return `Gemeld. Je stal krijgt een vervoersverbod tot 21 dagen nadat het laatste zieke paard beter is. Behandel ${h?h.name:'het paard'} via de stal.`}S.hidden={days:21,dis:ev.dis};return 'Je houdt het stil. Laten we hopen dat niemand het merkt…'}
 if(ev.k==='wolf'&&h){if(a==='arts'){payVet(vet(250));h.sick=null;h.lame=2;h.health=cl(h.health+25);h.treated=1;return `De dierenarts heeft ${h.name} gehecht en verbonden. Over een paar dagen is ${h.name} weer de oude.`}const L=[];die(h,'aangevallen door een wolf',L);return L.join(' ')}
 if(ev.k==='tax')return resolveTax(ev,a);
 if(ev.k==='rival')return resolveRival(ev,a);
 if(ev.k==='fine'){if(a==='rechter')return openCase(ev.title,ev.amount,ev.guilt);spend(ev.amount,'Boete');S.fines++;S.rep-=3;return `Je hebt de boete van ${eur(ev.amount)} betaald.`}
 if(ev.k==='claim'){if(a==='rechter')return openCase(ev.title,ev.amount,ev.guilt);if(a==='wa')return claim('aansprakelijkheid',ev.amount,100);spend(ev.amount,'Schadevergoeding');S.rep-=1;return `Je hebt ${eur(ev.amount)} betaald.`}
 if(ev.k==='contract'){const c=S.staff[ev.role];if(!c)return '';if(a==='verleng'){c.w=Math.round(c.w*1.1);c.days=60;return `${c.name} blijft nog 60 dagen voor ${eur(c.w)} per dag.`}delete S.staff[ev.role];S.horses=S.horses.filter(x=>!(x.boarder&&x.boarder.staff===ev.role));return `${c.name} neemt afscheid. Bedankt voor alles!`}
 if(ev.k==='raise'){const c=S.staff[ev.role];if(!c)return '';if(a==='ja'){c.w=Math.round(c.w*1.15);return `${c.name} is blij en werkt met nieuwe energie.`}if(Math.random()<.4){delete S.staff[ev.role];S.horses=S.horses.filter(x=>!(x.boarder&&x.boarder.staff===ev.role));return `${c.name} is boos en neemt meteen ontslag.`}return `${c.name} moppert, maar blijft.`}
 return '';
}
function endDay(){
 if(S.over||GM)return;
 const L=S.b,lines=[],cap=BOXES[L.stal],users=boxUsers();
 users.slice(cap).forEach(h=>{S.rep-=1;lines.push(`${h.name} staat in de gang zonder box`)});
 for(const h of [...S.horses]){
  const pet=isPet(h);
  h.food=cl(h.food-(pet?(L.wei?5:25):34)+(L.wei&&!pet?3*L.wei:0));
  if(!pet){h.clean=cl(h.clean-(32-L.stal*3));h.groom=cl(h.groom-18);h.hoof=cl(h.hoof-10)}
  h.bond=cl(h.bond-2+(L.wei?1:0));h.energy=cl(h.energy+42+L.stal*3);if(h.wormed>0)h.wormed--;
  if(h.food<20)h.health-=8;if(!pet&&h.clean<20)h.health-=5;
  if(h.sick){h.health-=h.sick.dmg;if(--h.sick.d<=0){if(h.sick.t!=='herstel')lines.push(h.name+' is weer beter');h.sick=null}}
  else if(h.food>=40&&(pet||h.clean>=40))h.health+=3+L.kliniek;
  h.health=Math.min(maxHealth(h),Math.max(0,Math.round(h.health)));
  if(h.lame>0)h.lame--;
  if(!h.boarder&&!pet&&happy(h)>=80)S.rep+=.15;
  if(h.food<25&&!pet){S.rep-=.8;lines.push(h.name+' heeft honger')}
  if(h.boarder){if(!quar())h.boarder.days--;if(happy(h)<45){h.boarder.warn++;lines.push(`${h.boarder.owner} is niet tevreden over de verzorging van ${h.name}`)}
   if(h.boarder.warn>=3){S.rep-=6;S.horses=S.horses.filter(x=>x!==h);lines.push(`${h.boarder.owner} haalt ${h.name} boos weg. Dat is slecht voor je naam.`);continue}
   if(h.boarder.days<=0){S.rep+=1.5;S.horses=S.horses.filter(x=>x!==h);lines.push(`${h.boarder.owner} haalt ${h.name} tevreden op en bedankt je.`);continue}}
  if(h.health<=0){die(h,h.sick?h.sick.t:'verwaarlozing',lines);continue}
  if(h.age>24&&Math.random()<(h.age-24)*.006){die(h,'ouderdom',lines);continue}
 }
 // griep slaat over
 if(L.kliniek<3)S.horses.filter(h=>h.sick&&['griep','droes','rhino'].includes(h.sick.t)).forEach(src=>S.horses.forEach(x=>{if(!x.sick&&!isPet(x)&&Math.random()<.12){x.sick={t:src.sick.t,d:src.sick.t==='griep'?3:6,dmg:6};lines.push(`${x.name} is ook besmet (${src.sick.t})`)}}));
 welfareCheck(lines);quarTick(lines);caseTick();extraNight(lines);
 S.horses.forEach(sickRoll);
 // drachtig
 for(const m of [...S.horses]){if(m.preg>0&&--m.preg===0){const risk=(S.prof==='fokker'?.06:.12)*(1-L.kliniek*.15);if(Math.random()<risk){m.preg=1;S.pending.push({k:'bevalling',hid:m.id,title:`Spoed: moeizame bevalling bij ${m.name}`,text:`Het veulen ligt verkeerd. Zonder hulp kan het misgaan.`,opts:[['spoed',`Spoedarts bellen (${eur(vet(300))})`],['wacht','Zelf proberen']]})}else lines.push(...birth(m))}}
 // inkomsten
 const guests=S.students.filter(s=>s.guest);
 if(guests.length)earn(guests.length*BEDP[L.gast],'Logés');
 const visitors=S.students.length;if(L.kantine&&visitors)earn(visitors*KANT[L.kantine],'Kantine');
 S.horses.filter(h=>h.boarder).forEach(h=>earn(h.boarder.fee,'Pension'));
 own().filter(h=>h.sex==='hengst'&&h.age>=4&&Math.max(...Object.values(h.sk))>=50&&!isPet(h)).forEach(h=>{if(Math.random()<.12){const a=150+R(5)*25;earn(a,'Dekgeld');lines.push(`Een fokker betaalt ${eur(a)} dekgeld voor ${h.name}`)}});
 // uitgaven
 const feed=S.horses.reduce((a,h)=>a+(isPet(h)?5:9),0);if(feed)spend(feed,'Stro en hoefsmid');
 const up=dailyUpkeep();if(up)spend(up,'Onderhoud');
 staffTick(lines);Object.keys(INSD).forEach(k=>{if(S.ins[k])spend(premium(k),'Premie '+INSD[k].n.toLowerCase())});if(S.day-S.ins.last>30)S.ins.claims=0;landTick(lines);
 if(S.loan){const p=Math.min(S.loan.daily,S.loan.left);spend(p,'Lening');S.loan.left-=p;if(S.loan.left<=0){S.loan=null;lines.push('Je lening is helemaal afgelost!')}}
 if(S.money<0)spend(-S.money*.015,'Rente');
 if(Math.random()<.32)globalEvent();
 // leerlingen
 S.students.forEach(s=>{if(s.guest)s.stay--});
 S.students=S.students.filter(s=>!s.guest||s.stay>0);
 const beds=BEDS[L.gast];let ng=0;
 for(let i=S.students.filter(s=>s.guest).length;i<beds;i++)if(Math.random()<.3+S.rep/220+L.kantine*.05){S.students.push({id:S.nextId++,name:pick(GUESTS),lvl:1+R(Math.min(5,2+Math.floor(S.rep/25))),xp:0,disc:pick(['dres','spr']),guest:true,stay:2+R(5)});ng++}
 if(ng)lines.push(`${ng} nieuwe ${ng===1?'logé':'logés'} ingecheckt`);
 S.rep=Math.max(0,Math.min(100,S.rep+(20+BKEYS.reduce((a,k)=>a+S.b[k],0)*2.2-S.rep)*.015));
 const tin=Object.values(S.today.in).reduce((a,b)=>a+b,0),tout=Object.values(S.today.out).reduce((a,b)=>a+b,0);
 S.hist.push({d:S.day,i:tin,o:tout});S.hist=S.hist.slice(-28);taxTick(tin-tout,lines);
 const tdy=S.today;S.today={in:{},out:{}};
 // failliet?
 if(S.money<0)S.redDays++;else S.redDays=0;
 if(S.money<-3000||S.redDays>=10){S.over=true;save();return gameOver()}
 // nieuwe dag
 S.day++;S.hour=S.lateStart||7;S.lateStart=0;S.taught=[];
 if(S.day%7===0)S.horses.forEach(h=>{h.age++;if(h.age===1)lines.push(`${h.name} is 1 jaar en heeft nu een eigen box nodig`);if(h.age===3&&!isPet(h))lines.push(`${h.name} is 3 jaar en mag nu bereden worden`)});
 if(S.day%7===1){refreshMarket();lines.push('Er staan nieuwe paarden bij de handelaar');if(S.market.some(h=>kind(h)==='eenhoorn'))lines.push('Het gerucht gaat dat er een eenhoorn te koop staat in het dorp!')}
 S.offers=S.offers.map(o=>({...o,exp:o.exp-1})).filter(o=>o.exp>0);
 if(S.offers.length<2&&Math.random()<.2+S.rep/250+L.stal*.04){const h=mkHorse({age:5+R(10)});h.id=S.nextId++;S.offers.push({id:S.nextId++,owner:pick(OWNERS),h,fee:Math.round([10,14,18,24,32][L.stal]+S.rep/8),days:14+R(21),exp:3});lines.push('Er is een nieuwe aanvraag voor pensionstalling')}
 dayStudents();extraMorning(lines);
 const done=staffWork();if(done)lines.push(done);
 const dk=DK.find(k=>DISC[k].day===S.day%7&&S.b[DISC[k].fac]>=DISC[k].req);if(dk)lines.push(`Vandaag is er een wedstrijd ${DISC[dk].n.toLowerCase()}!`);
 const fin=`<div class="fin2"><div><b>Inkomsten ${eur(tin)}</b>${Object.entries(tdy.in).map(([k,v])=>`<span>${k} ${eur(v)}</span>`).join('')||'<span>geen</span>'}</div><div><b>Uitgaven ${eur(tout)}</b>${Object.entries(tdy.out).map(([k,v])=>`<span>${k} ${eur(v)}</span>`).join('')}</div></div><p class="${tin-tout<0?'warn':'done'}">Resultaat gisteren: ${eur(tin-tout)}. In kas: ${eur(S.money)}.${S.money<0?` Je staat rood (dag ${S.redDays} van 10)!`:''}</p>`;
 showDlg(`Goedemorgen! Het is ${DAYS[S.day%7]}`,fin+(lines.length?`<ul>${lines.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''));
}
function staffWork(){
 const out=[],users=boxUsers(),F={};
 for(const r of Object.keys(S.staff)){F[r]=staffFactor(r);if(F[r]===-1)out.push(`${S.staff[r].name} heeft zich verslapen`)}
 const lim=r=>S.staff[r].cond.includes('max6')?users.slice(0,6):users;
 if(F.stalhulp>0){lim('stalhulp').forEach(h=>{if(S.stock.hay>0&&h.food<80){h.food=cl(h.food+40);S.stock.hay--}h.clean=100;h.hoof=cl(h.hoof+30)});S.horses.filter(isPet).forEach(h=>{if(S.stock.hay>0&&h.food<60){h.food=cl(h.food+40);S.stock.hay--}});out.push(S.staff.stalhulp.name+' heeft gevoerd en uitgemest'+(S.stock.hay<1?' (het hooi is op!)':''))}
 if(F.groom>0){lim('groom').forEach(h=>{h.groom=cl(h.groom+60*F.groom+20);h.bond=cl(h.bond+1);h.dirt=Math.max(0,(h.dirt||0)-30*F.groom)});out.push(S.staff.groom.name+' heeft gepoetst')}
 if(F.trainer>0){lim('trainer').filter(canRide).filter(h=>!h.boarder).forEach(h=>{const ok=DK.filter(k=>S.b[DISC[k].fac]>=DISC[k].req);const k=ok.sort((a,b)=>BREEDS[h.b].t[DK.indexOf(b)]-BREEDS[h.b].t[DK.indexOf(a)])[0];h.sk[k]=cl(h.sk[k]+gain(h,k,.5*F.trainer));h.energy=cl(h.energy-15)});out.push(S.staff.trainer.name+' heeft de paarden getraind')}
 if(F.instructeur>0){let n=0,sum=0;for(const s of S.students){if(n>=3)break;const el=lessonHorses(s).filter(h=>h.energy>=30);if(!el.length)continue;const h=el[0];const p=Math.round(lessonPay(s)*(.6+S.staff.instructeur.q*.06));earn(p,'Lessen');sum+=p;h.energy=cl(h.energy-15);S.taught.push(s.id);n++;lessonXP(s)}if(n)out.push(`${S.staff.instructeur.name} gaf ${n} lessen (${eur(sum)})`)}
 return out.length?'Personeel: '+out.join(', ')+'.':'';
}
function lessonXP(s){s.xp++;if(s.xp>=(S.prof==='instructeur'?2:3)&&s.lvl<5){s.lvl++;s.xp=0;S.rep+=1;S.maxLvl=Math.max(S.maxLvl,s.lvl);return true}return false}
function gameOver(){
 const owned=own().length;
 showDlg('Failliet','<p>De bank trekt de stekker eruit. Je hoeve wordt verkocht en de paarden gaan naar nieuwe eigenaren.</p>'+`<p>Je hield het ${S.day} dagen vol, had ${owned} dieren en won ${DK.reduce((a,k)=>a+S.wins[k],0)} wedstrijden.</p>`,'<button class="btn" id="again" style="width:100%;margin-top:10px">Opnieuw beginnen</button>');
}

/* ---------- dialogen ---------- */
function showDlg(t,html,btns){const d=$('dlg');d.className='dlg';d.innerHTML=`<h2>${esc(t)}</h2>${html}${btns||'<button class="btn" id="dlgOk" style="width:100%;margin-top:10px">Verder</button>'}`;$('ov').classList.add('on');d.scrollTop=0;d.querySelector('button')?.focus()}
function evSound(ev,h){const a=!h?'':kind(h)==='alpaca'?'hum':kind(h)==='ezel'?'bray':'nicker';if(ev.snd)return;ev.snd=1;if(ev.k==='wolf'){SND.play('howl');SND.play('squeal',{d:2.6,v:.6})}else if(/gebor|veulen/i.test(ev.title))SND.play('nicker',{r:1.5});else if(a)SND.play(a,{v:.8})}
function nextEvent(){
 if(!S.pending.length){$('ov').classList.remove('on');render();return}
 const ev=S.pending[0];if(ev.hid&&!H(ev.hid)){S.pending.shift();return nextEvent()}
 const h=ev.hid?H(ev.hid):null;
 evSound(ev,h);
 showDlg(ev.title,`${h?`<div class="evh">${horseSVG(h)}</div>`:''}<p>${esc(ev.text)}</p>`,ev.opts?`<div class="evo">${ev.opts.map(([a,l])=>`<button class="btn" data-ev="${a}">${esc(l)}</button>`).join('')}</div>`:'<button class="btn" data-ev="ok" style="width:100%;margin-top:10px">Oké</button>');
}
function chooseProf(){showDlg('Welkom op je eigen paardenhoeve!','<p>Je hebt een vervallen hoeve gekocht met één paard en € 3.000. Alles is kapot, dus je moet zuinig zijn. Wat voor stalhouder word jij?</p>',`<div class="evo">${Object.entries(PROFS).map(([k,p])=>`<button class="btn" data-prof="${k}" style="text-align:left">${p.n}<small>${p.d}</small></button>`).join('')}</div>`)}

document.addEventListener('click',e=>{
 const t=e.target.closest('button,[data-go]');if(!t)return;const d=t.dataset;
 if(d.prof){newGame(d.prof);$('ov').classList.remove('on');render();return}
 if(t.id==='again'||(t.id==='reset'&&d.sure)){delete d.sure;if(t.id==='reset')t.textContent='Nieuw spel';chooseProf();return}
 if(t.id==='reset'){d.sure=1;t.textContent='Zeker? Tik nogmaals';return}
 if(!S||GM)return;
 if(S.over){gameOver();return}
 if(t.id==='dlgOk'){nextEvent();return}
 if(econClick(t,d))return;
 if(d.ev==='zelf'){const ev=S.pending.shift(),h=ev&&H(ev.hid);if(h)openClinic(h,ev.k==='wolf'?'wolfbeet':ev.k);else nextEvent();return}
 if(d.ev){const ev=S.pending.shift();const res=ev&&d.ev!=='ok'?resolveEvent(ev,d.ev):'';if(res){showDlg(ev.title,`<p>${esc(res)}</p>`);render()}else nextEvent();return}
 if(t.id==='endDay'){endDay();SND.play('rooster',{v:.8});render();return}
 if(d.go){S.view=d.go;render();scrollTo({top:0});return}
 if(d.sel){{const q=H(+d.sel);if(q)SND.play(kind(q)==='alpaca'?'hum':kind(q)==='ezel'?'bray':pick(['nicker','nicker','snort']),{v:.7,gap:1.2,r:q.age<1?1.5:1})}S.sel=+d.sel;render();$('view').querySelector('.hcard')?.scrollIntoView({block:'nearest'});return}
 if(d.act){if(act(d.act)!=='hold')render();return}
 if(d.ride){startRide(d.ride);render();return}
 if(d.buy){const p={hay:S.hayP,oats:70,carrots:25,med:35}[d.buy],q=d.buy==='med'?1:10;if(S.money<p)return;if((d.buy==='hay'||d.buy==='oats')&&S.stock[d.buy]+q>STORE[S.b.schuur])return;spend(p,'Voer');S.stock[d.buy]+=q;toast('Gekocht!')}
 if(d.mkt){const h=S.market[+d.mkt],p=h&&buyPrice(h);if(!h||S.money<p||freeBoxes()<1||quar())return;spend(p,'Paard gekocht');S.horses.push(h);S.market.splice(+d.mkt,1);S.sel=h.id;log(`${h.name} (${BREEDS[h.b].n}) gekocht voor ${eur(p)}.`);toast(kind(h)==='eenhoorn'?'Een echte eenhoorn! Welkom, '+h.name+'!':'Welkom, '+h.name+'!')}
 if(d.build){const k=d.build,L=S.b[k];if(L>=4)return;const c=Math.round(BUILD[k].base*COSTF[L]);if(S.money<c)return;spend(c,'Verbouwing');S.b[k]++;S.rep+=2;log(`${BUILD[k].n} ${L?'opgeknapt naar':'hersteld:'} ${STARS(L+1)}.`);showDlg(`${BUILD[k].n}: ${STARS(L+1)}`,`<p>${BUILD[k].fx[L+1]}.</p><p class="note">Onderhoud: ${eur(UPKEEP[L+1])} per dag.</p>`)}
 if(d.lesson){const s=S.students.find(x=>x.id===+d.lesson),h=H(+$('ls'+d.lesson)?.value);if(!s||!h||!useTime(1))return;const p=Math.round(lessonPay(s)*persMod(h,'les'));earn(p,'Lessen');h.energy=cl(h.energy-20);h.sk[s.disc]=cl(h.sk[s.disc]+.3);S.taught.push(s.id);S.rep+=.3;toast(lessonXP(s)?`${s.name} is nu niveau ${s.lvl}!`:`Les gegeven: + ${eur(p)}`);log(`${s.name} reed op ${h.name}: ${eur(p)}.`)}
 if(d.goal){const g=GOALS.find(x=>x.id===d.goal);if(!g||S.claimed[g.id]||!g.c())return;S.claimed[g.id]=1;if(g.r)earn(g.r,'Doel');S.rep+=3;log('Doel behaald: '+g.t);SND.clap(.9,3,.7);toast(g.r?'Beloning: '+eur(g.r):'Een gouden trofee!')}
 if(d.loan){if(S.loan)return;const a=+d.loan;S.loan={left:a===2000?2300:5900,daily:a===2000?115:197};earn(a,'Lening');log(`Lening van ${eur(a)} afgesloten.`)}
 if(d.offer){const o=S.offers.find(x=>x.id===+d.offer);if(!o||freeBoxes()<1||quar())return;o.h.boarder={owner:o.owner,fee:o.fee,days:o.days,warn:0};S.horses.push(o.h);S.offers=S.offers.filter(x=>x!==o);log(`Pensionpaard ${o.h.name} van ${o.owner} is binnen.`);toast(o.h.name+' staat nu bij jou in pension')}
 render();
});
document.addEventListener('change',e=>{
 const t=e.target;if(!S)return;
 if(t.id==='rideSel'){S.rideSel=+t.value;render()}
 if(t.id==='bM'){S.breedM=+t.value;render()}
 if(t.id==='bS'){S.breedS=t.value;render()}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('g[data-go]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});

function start(data){
 if(data&&data.v>=3)S=data;
 else{try{const s=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('stal-hooiberg-v3'));if(s&&s.v>=3)S=s}catch(e){}}
 if(!S){chooseProf();return}
 ensureState();
 render();if(S.over)gameOver();else if(S.pending.length)nextEvent();
}
window.claude?.hot?.snapshot(()=>S||{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
// de app weet hiermee dat het spel echt in beeld staat
requestAnimationFrame(()=>requestAnimationFrame(()=>{try{window.Android?.ready?.()}catch(e){}}));
