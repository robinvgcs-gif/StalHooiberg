/* Stal de Hooiberg — tekeningen: paarden, ezel, alpaca, eenhoorn en de hoeve */

const COATS={
 vos:['vos','#b5652a','#8a4a1e'],
 vlasvos:['vlasvos','#c98a3e','#f3e4b8'],
 bruin:['bruin','#6b3a1f','#1a120d'],
 dbruin:['donkerbruin','#3f2416','#120c08'],
 zwart:['zwart','#1d1714','#0c0907'],
 schimmel:['schimmel','#dcd9d4','#b7b2ab'],
 appel:['appelschimmel','#b9b6b1','#5f5b56','dapple'],
 isabel:['isabel','#ddb05a','#faf3df'],
 falb:['falb','#d2b178','#2a1d14','dorsal'],
 muis:['muisvaal','#7d766c','#2a2420','dorsal'],
 cremello:['cremello','#efe4cc','#fbf6ea'],
 zwartbont:['zwartbont','#221b19','#1a1412','pinto'],
 bruinbont:['bruinbont','#6b3a1f','#1a120d','pinto'],
 vosbont:['vosbont','#b5652a','#f3e4b8','pinto'],
 tijger:['tijgerschimmel','#ece5d8','#3a2b20','spots'],
 deken:['dekenbont','#6b3a1f','#1a120d','blanket'],
 stekel:['roodschimmel','#9a6a5a','#4a2a1e','roan'],
 blauw:['blauwschimmel','#6e7178','#1e1e22','roan'],
 goud:['goudisabel','#c9a04a','#8f6a2a','shine'],
 fjord:['falb (fjordkleur)','#d8bf8a','#f5ecd8','fjord'],
 zilver:['zilverzwart','#3a3634','#ebe7e2'],
 eenhoorn:['regenboog','#f7f4ff','#ff6fb5','unicorn'],
 ezel:['grijs','#8f8882','#3e3a36','donkey'],
 alpaca:['crème','#efe2c8','#e3d3b2'],
 alpacabr:['bruin','#9a6b45','#7d5535']
};
// naam, kleuren, prijs, grootte, talent [dressuur, springen, cross, mennen, draven], behang, soort, zeldzaamheid
const BREEDS=[
 ['Fries',['zwart'],1400,1,[1.2,.7,.7,1.35,1],1,'paard',8],
 ['Haflinger',['vlasvos','vos'],700,.9,[.9,.9,.95,1.2,.9],0,'pony',8],
 ['KWPN',['vos','bruin','dbruin','zwart','schimmel'],1800,1,[1.25,1.25,1,.9,.8],0,'paard',10],
 ['Hannoveraan',['vos','bruin','dbruin','zwart'],1700,1.02,[1.3,1.1,1,.85,.8],0,'paard',7],
 ['Holsteiner',['bruin','schimmel','dbruin'],1700,1.02,[1,1.35,1.1,.85,.8],0,'paard',6],
 ['Trakehner',['vos','bruin','zwart','schimmel'],1600,1,[1.1,1.05,1.25,.85,.9],0,'paard',5],
 ['Engelse volbloed',['vos','bruin','dbruin','zwart'],1500,1,[.8,1,1.3,.7,1.15],0,'paard',6],
 ['Arabier',['schimmel','vos','bruin','zwart','appel'],1300,.92,[.95,.9,1.2,.8,1.05],0,'paard',6],
 ['Achal-Teke',['goud','isabel','zwart'],2600,.97,[.9,1,1.25,.7,1.1],0,'paard',2],
 ['Andalusiër',['schimmel','appel','bruin'],2000,.98,[1.35,.9,.85,1.1,.8],0,'paard',4],
 ['Lipizzaner',['schimmel'],2200,.96,[1.4,.85,.8,1.2,.8],0,'paard',3],
 ['Quarter Horse',['vos','bruin','isabel','falb','stekel'],1200,.95,[.9,.9,1.05,.9,.95],0,'paard',6],
 ['Mustang',['falb','muis','bruinbont','stekel','blauw'],800,.93,[.8,.9,1.15,.85,.9],0,'paard',5],
 ['Appaloosa',['tijger','deken'],1100,.97,[.9,.95,1.05,.9,.9],0,'paard',5],
 ['Paint Horse',['bruinbont','vosbont','zwartbont'],1150,.96,[.9,.95,1.05,.9,.9],0,'paard',4],
 ['Tinker',['zwartbont','bruinbont'],1000,.95,[.85,.8,.85,1.25,.8],1,'paard',6],
 ['Clydesdale',['bruin','bruinbont'],1300,1.1,[.75,.6,.7,1.35,.7],1,'paard',3],
 ['Noriker',['vos','zwart','tijger','blauw'],1000,1.05,[.75,.65,.7,1.3,.75],1,'paard',3],
 ['Gelderser',['vos','bruin'],1300,1.03,[1,.85,.85,1.4,.9],0,'paard',4],
 ['Groninger',['zwart','dbruin'],1200,1.02,[1.05,.85,.85,1.25,.85],0,'paard',3],
 ['Fjord',['fjord','muis'],900,.88,[.85,.8,.9,1.15,.8],0,'pony',5],
 ['Connemara',['schimmel','appel','falb','muis'],1000,.88,[1,1.2,1.2,.9,.8],0,'pony',5],
 ['New Forest',['bruin','vos','schimmel'],800,.85,[1,1,1.05,.95,.8],0,'pony',6],
 ['Welsh pony',['schimmel','vos','isabel','cremello'],750,.8,[1.05,1.05,.95,1.05,.8],0,'pony',6],
 ['Shetlander',['zwartbont','vos','falb','zwart','zilver'],400,.7,[.7,.7,.7,1,.6],1,'pony',7],
 ['Amerikaanse draver',['bruin','dbruin','zwart'],1300,1,[.7,.75,.9,1.1,1.45],0,'paard',4],
 ['Franse draver',['vos','bruin'],1400,1,[.75,.8,.95,1.05,1.4],0,'paard',4],
 ['Eenhoorn',['eenhoorn'],15000,1,[1.5,1.5,1.5,1.5,1.5],0,'eenhoorn',0],
 ['Ezel',['ezel'],0,.82,[.3,.3,.3,.45,.2],0,'ezel',0],
 ['Alpaca',['alpaca','alpacabr'],0,.72,[0,0,0,0,0],0,'alpaca',0]
].map(a=>({n:a[0],c:a[1],p:a[2],sc:a[3],t:a[4],f:a[5],k:a[6],r:a[7]}));
const BI=n=>BREEDS.findIndex(b=>b.n===n);
const HALTERS=['#d33b2c','#2f6fd1','#e08a1e','#7b3fb3','#1f9a6a','#e0559a','#1b2a4a'];

function shade(hex,a){const n=parseInt(hex.slice(1),16),f=x=>Math.max(0,Math.min(255,Math.round(x+(a>0?(255-x)*a:x*a))));return '#'+[n>>16,n>>8&255,n&255].map(f).map(x=>x.toString(16).padStart(2,'0')).join('')}
let UID=0;

const BODY='M108 56C118 44 126 30 136 22L139 10L145 19C152 23 158 33 165 46C170 54 174 60 168 65C162 69 154 65 149 60C144 68 140 76 137 86C138 94 136 98 134 104L134 140C137 145 139 149 138 151L124 151L125 141L124 108C110 102 88 102 72 100C68 104 66 108 63 112L57 128L58 141C61 146 62 149 61 151L49 151L50 141L49 128C45 120 42 110 41 98C39 86 40 72 47 64C56 58 72 60 86 61C96 62 102 60 108 56Z';
const DAPPLE=[[60,74],[72,70],[84,72],[96,70],[66,84],[78,82],[90,82],[102,80],[114,76],[56,92],[70,94],[84,92],[110,88],[124,64],[128,82]];

function sizeAttr(h,w,sc){return w?`width="${w}" height="${Math.round(w*.87)}"`:`style="width:${Math.round(100*sc)}%"`}

function horseSVG(h,w){
 const B=BREEDS[h.b];if(B.k==='alpaca')return alpacaSVG(h,w);
 const C=COATS[h.coat]||COATS.bruin,c=C[1],m=C[2],pat=C[3],u='h'+(++UID),dk=shade(c,-.35);
 const donkey=B.k==='ezel',uni=B.k==='eenhoorn',foal=h.age<1;
 const sc=(foal?.62:h.age<3?.82:1)*B.sc,wh='#f6f3ee',mk=h.mk||{face:0,legs:0};
 let defs=`<linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c,.2)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.28)}"/></linearGradient><clipPath id="c${u}"><path d="${BODY}"/></clipPath>`;
 let mane=m;
 if(uni){defs+=`<linearGradient id="r${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6fb5"/><stop offset=".22" stop-color="#ffb84d"/><stop offset=".45" stop-color="#ffe95c"/><stop offset=".65" stop-color="#6fe39b"/><stop offset=".82" stop-color="#5cc8ff"/><stop offset="1" stop-color="#a87bff"/></linearGradient><linearGradient id="o${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff4c2"/><stop offset="1" stop-color="#e8b93a"/></linearGradient>`;mane=`url(#r${u})`}
 if(pat==='fjord')mane='#f5ecd8';
 let inner='';
 if(pat==='pinto')inner+=`<g fill="${wh}"><ellipse cx="82" cy="80" rx="22" ry="15"/><ellipse cx="124" cy="72" rx="8" ry="15"/><ellipse cx="52" cy="124" rx="12" ry="18"/></g>`;
 if(pat==='spots')inner+=`<g fill="${m}">${[[52,80,3.5],[62,72,3],[48,94,3],[66,88,2.6],[58,102,3.2],[76,78,2.4],[96,70,2],[124,120,2.2],[110,86,2.4],[86,92,2.8],[130,70,2],[140,44,1.8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
 if(pat==='blanket')inner+=`<ellipse cx="56" cy="80" rx="24" ry="20" fill="${wh}"/><g fill="${m}">${[[50,74],[60,82],[46,88],[64,72],[56,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
 if(pat==='dapple')inner+=`<g fill="${shade(c,.32)}">${DAPPLE.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%3}"/>`).join('')}</g><g fill="${shade(c,-.35)}" opacity=".5"><rect x="40" y="128" width="110" height="30"/><path d="M140 20L175 60L150 66Z"/></g>`;
 if(pat==='roan'){let d='';for(let i=0;i<120;i++){const x=46+((i*37)%86),y=62+((i*53)%44);d+=`<circle cx="${x}" cy="${y}" r="${1+(i%3)*.5}"/>`}inner+=`<g fill="#fff" opacity=".38">${d}</g><g fill="${shade(c,-.45)}" opacity=".55"><rect x="40" y="126" width="110" height="30"/><path d="M138 18L178 60L148 70Z"/></g>`}
 if(pat==='dorsal')inner+=`<path d="M108 57C96 61 72 60 47 65" stroke="${m}" stroke-width="3" fill="none"/><g fill="${shade(c,-.4)}" opacity=".6"><rect x="40" y="132" width="110" height="20"/></g>`;
 if(pat==='shine')inner+=`<ellipse cx="86" cy="72" rx="40" ry="9" fill="#fff6cc" opacity=".45"/><ellipse cx="128" cy="58" rx="6" ry="16" fill="#fff6cc" opacity=".3"/>`;
 if(donkey)inner+=`<ellipse cx="165" cy="58" rx="10" ry="9" fill="#ece6dc"/><ellipse cx="96" cy="101" rx="26" ry="6" fill="#d9d2c8" opacity=".8"/><path d="M108 57C96 61 72 60 47 65M114 54L120 84" stroke="#3e3a36" stroke-width="3" fill="none" opacity=".7"/><circle cx="151" cy="35" r="6" fill="#d9d2c8" opacity=".6"/>`;
 // aftekeningen
 let face='';if(!donkey&&!uni){if(mk.face===1)face=`<path d="M150 25l2.6 3l-2.6 3l-2.6 -3Z"/>`;else if(mk.face===2)face=`<path d="M148 25C155 33 162 46 168 57L162 60C157 49 151 37 146 28Z"/>`;else if(mk.face===3)face=`<ellipse cx="152" cy="36" rx="7" ry="9"/><ellipse cx="166" cy="60" rx="6" ry="4"/>`}
 const legs=donkey?'':['','<rect x="120" y="134" width="26" height="12"/>','<rect x="120" y="132" width="26" height="14"/><rect x="44" y="132" width="22" height="14"/>','<rect x="120" y="130" width="26" height="16"/><rect x="44" y="130" width="22" height="16"/>'][mk.legs||0];
 const farSocks=mk.legs===3&&!donkey?`<g fill="${wh}"><path d="M114.6 134L123 134L123 142L115 142Z"/><path d="M63.4 132L71.8 132L72 142L64 142Z"/></g>`:'';
 const feather=B.f?`<g fill="${pat==='pinto'?wh:shade(m,.15)}" opacity=".9"><path d="M124 134Q128 146 142 151L124 151Z"/><path d="M49 134Q53 146 63 151L49 151Z"/></g>`:'';
 const tail=donkey?`<path d="M47 68C40 84 38 100 37 112" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="120" rx="5" ry="10" fill="${m}"/>`
  :`<path d="M47 66C29 68 24 92 29 118C31 131 27 139 22 146C36 141 41 126 39 108C38 94 41 79 50 71Z" fill="${mane}"/><path d="M47 70C38 78 34 96 36 116" stroke="${uni?'#fff':shade(C[2],.25)}" stroke-width="2" fill="none" opacity=".6"/>`;
 const maneP=donkey?`<path d="M137 21L133 22L131 27L127 28L124 34L120 35L117 41L113 42L110 48L106 50L108 56C118 44 126 30 136 22Z" fill="${m}"/>`
  :`<path d="M139 17C129 24 120 38 105 58C113 52 118 48 122 44C120 48 119 51 117 55C125 46 131 35 141 22Z" fill="${mane}"/><path d="M142 17C146 23 145 29 150 32C149 26 149 21 146 16Z" fill="${mane}"/>${pat==='fjord'?'<path d="M138 20C128 28 120 40 110 54" stroke="#2a1d14" stroke-width="2.5" fill="none"/>':''}`;
 const ears=donkey?`<path d="M136 22L124 -6L134 -4L142 18Z" fill="${c}"/><path d="M141 19L140 -10L148 -6L147 20Z" fill="${c}"/><path d="M134 14L127 -2L132 -1Z M142 12L142 -5L145 -3Z" fill="#3e3a36" opacity=".6"/>`:`<path d="M140 13L143 19" stroke="${dk}" stroke-width="2" stroke-linecap="round"/>`;
 const horn=uni?`<path d="M146 24L170 -12L154 28Z" fill="url(#o${u})"/><path d="M150 18L157 16M153 11L161 8M157 4L164 1" stroke="#c99a2a" stroke-width="1.5"/><g fill="#ffe95c">${[[176,10],[126,6],[184,40],[30,40]].map(([x,y])=>`<path d="M${x} ${y-6}L${x+2} ${y-2}L${x+6} ${y}L${x+2} ${y+2}L${x} ${y+6}L${x-2} ${y+2}L${x-6} ${y}L${x-2} ${y-2}Z"/>`).join('')}</g>`:'';
 const hoofC=uni?'#e8b93a':'#2a2019';
 return `<svg xmlns="http://www.w3.org/2000/svg" class="hs" viewBox="0 -14 200 174" ${sizeAttr(h,w,sc)} aria-hidden="true"><defs>${defs}</defs>
 <ellipse cx="95" cy="152" rx="58" ry="5" fill="rgba(0,0,0,.18)"/>
 <path d="M118 100L123 126L123 142L126 151L114 151L115 142L112 124Z" fill="${dk}"/>
 <path d="M76 100C74 112 72 120 71 128L72 142L75 151L63 151L64 142L63 128C63 118 64 108 66 100Z" fill="${dk}"/>${farSocks}
 ${tail}${ears}
 <path d="${BODY}" fill="url(#g${u})"/>
 <g clip-path="url(#c${u})">${inner}<g fill="${wh}">${legs}${face}</g>${feather}
  <ellipse cx="80" cy="68" rx="30" ry="5" fill="#fff" opacity=".16"/><path d="M118 92C108 96 90 97 74 94" stroke="${dk}" stroke-width="2" fill="none" opacity=".3"/></g>
 <g fill="${hoofC}"><path d="M128 145L139 145L140 151L124 151Z"/><path d="M51 145L62 145L63 151L49 151Z"/><path d="M116 145L125 145L126 151L114 151Z" opacity=".85"/><path d="M64 145L73 145L75 151L63 151Z" opacity=".85"/></g>
 ${maneP}${horn}
 <ellipse cx="151" cy="35" rx="3.2" ry="2.6" fill="#1a110b"/><circle cx="152.2" cy="34" r="1" fill="#fff"/>
 <path d="M147 31Q151 29 155 32" stroke="${dk}" stroke-width="1.2" fill="none"/>
 <ellipse cx="167" cy="57" rx="2" ry="1.4" fill="#1a110b" opacity=".8"/><path d="M160 64Q165 66 168 64" stroke="${dk}" stroke-width="1.2" fill="none"/>
 ${foal||uni||donkey?'':`<path d="M143 24C145 33 147 41 150 46M150 45C157 47 164 50 170 53" stroke="${h.halter||'#d33b2c'}" stroke-width="2" fill="none" stroke-linecap="round"/>`}
 </svg>`;
}

function alpacaSVG(h,w){
 const C=COATS[h.coat]||COATS.alpaca,c=C[1],dk=shade(c,-.3),lt=shade(c,.35),sc=(h.age<1?.62:1)*.72;
 const fluff=(pts,r)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" class="hs" viewBox="0 -14 200 174" ${sizeAttr(h,w,sc)} aria-hidden="true">
 <ellipse cx="100" cy="152" rx="48" ry="5" fill="rgba(0,0,0,.18)"/>
 <g fill="${dk}"><rect x="72" y="100" width="10" height="50" rx="5"/><rect x="88" y="104" width="10" height="46" rx="5"/><rect x="113" y="104" width="10" height="46" rx="5"/><rect x="127" y="100" width="10" height="50" rx="5"/></g>
 <g fill="#3a2b20"><ellipse cx="77" cy="150" rx="7" ry="3"/><ellipse cx="93" cy="150" rx="7" ry="3"/><ellipse cx="118" cy="150" rx="7" ry="3"/><ellipse cx="132" cy="150" rx="7" ry="3"/></g>
 <g fill="${c}"><ellipse cx="102" cy="86" rx="44" ry="26"/>${fluff([[64,70],[76,63],[90,60],[104,60],[118,62],[132,66],[142,76],[60,86],[64,100],[78,108],[94,111],[110,111],[126,108],[140,98]],10)}${fluff([[56,76]],11)}
 <rect x="124" y="16" width="26" height="68" rx="13"/>${fluff([[126,30],[126,46],[126,62],[148,36],[148,54],[148,70]],8)}
 <ellipse cx="146" cy="12" rx="16" ry="13"/>${fluff([[138,0],[145,-3],[152,0]],6)}</g>
 <path d="M136 4Q128 -14 137 -14Q141 -4 142 3Z M148 2Q148 -16 156 -13Q154 -3 152 3Z" fill="${c}"/>
 <ellipse cx="159" cy="19" rx="9" ry="8" fill="${lt}"/><path d="M162 16v4M160 23Q163 25 166 23" stroke="#3a2b20" stroke-width="1.4" fill="none"/>
 <ellipse cx="149" cy="10" rx="3.4" ry="3.8" fill="#1a110b"/><circle cx="150.4" cy="8.6" r="1.1" fill="#fff"/><path d="M146 6l-2 -3M149 5.5l0 -3.4M152 6l2 -3" stroke="#1a110b" stroke-width="1"/>
 </svg>`;
}

/* ---------- de hoeve ---------- */
const STARS=L=>'★'.repeat(L)+'☆'.repeat(4-L);
function weeds(x,y,w){let s='';for(let i=0;i<w/14;i++){const xx=x+i*14+((i*7)%9);s+=`<path d="M${xx} ${y}l4 -13l3 13l3 -9l2 9Z" fill="#6f8a3a"/>`}return s}
function flag(x,y,col){return `<path d="M${x} ${y}V${y-36}" stroke="#eee" stroke-width="2"/><path d="M${x} ${y-36}l20 6l-20 6Z" fill="${col}"/>`}
function label(x,y,txt,L,go){const t=txt+'  '+STARS(L),wdt=t.length*9.4+20;return `<g data-go="${go}" role="button" tabindex="0" aria-label="${txt}, niveau ${L} van 4"><rect x="${x-wdt/2}" y="${y}" width="${wdt}" height="28" rx="10" fill="${L===0?'#5d554e':'#fffaf0'}" stroke="rgba(0,0,0,.15)"/><text x="${x}" y="${y+20}" text-anchor="middle" font-size="17" fill="${L===0?'#fff':'#2a1d12'}">${txt} <tspan fill="${L===0?'#ffd27a':'#d99a1e'}">${STARS(L)}</tspan></text></g>`}

function bldg(o){
 const {x,w,h,L,kind,night}=o,y=o.y-h;
 const wall=L===0?'#9a9188':L===1?'#a77a4e':o.col;
 const roof=L===0?'#6d655d':L===1?'#5b4a3a':L===2?'#4a3326':L===3?'#7a2e22':'#2f3a4f';
 const rh=kind==='hall'?h*.5:kind==='shed'?h*.42:h*.62;
 const peakY=kind==='hall'?y-rh*.8:y-rh;
 const rp=kind==='hall'?`M${x-8} ${y}Q${x+w/2} ${y-rh*1.6} ${x+w+8} ${y}Z`:`M${x-10} ${y}L${x+w/2} ${y-rh}L${x+w+10} ${y}Z`;
 const lit=L===0?'#3e3832':night?'#ffd860':'#cfe8f5';
 let s=`<g data-go="${o.go}" role="button" tabindex="0" aria-label="${o.label}">`;
 if(kind==='house')s+=`<rect x="${x+w*.72}" y="${y-rh*.85}" width="16" height="${rh*.6}" fill="${L?'#8a3b2c':'#6d655d'}"/>${L>=2?`<g fill="#e9e9e9" opacity=".7"><circle cx="${x+w*.72+8}" cy="${y-rh*.95}" r="6"/><circle cx="${x+w*.72+16}" cy="${y-rh*1.1}" r="8"/></g>`:''}`;
 if(L===4&&kind!=='hall')s+=`<rect x="${x+w/2-14}" y="${peakY-34}" width="28" height="30" fill="#fffaf0" stroke="#e2b33c" stroke-width="2"/><path d="M${x+w/2-20} ${peakY-34}L${x+w/2} ${peakY-54}L${x+w/2+20} ${peakY-34}Z" fill="${roof}" stroke="#e2b33c" stroke-width="2"/><circle cx="${x+w/2}" cy="${peakY-20}" r="8" fill="#fff" stroke="#2a1d12"/><path d="M${x+w/2} ${peakY-20}v-5M${x+w/2} ${peakY-20}h4" stroke="#2a1d12" stroke-width="1.5"/>`;
 s+=`<path d="${rp}" fill="${roof}"/>`;
 if(L===3)s+=`<path d="${rp}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`;
 if(L===4)s+=`<path d="${rp}" fill="none" stroke="#e2b33c" stroke-width="4"/>${Array.from({length:Math.floor(w/18)},(_,i)=>`<circle cx="${x+9+i*18}" cy="${y+4}" r="3" fill="#ffe27a"/>`).join('')}${flag(x-6,y,'#d33b2c')}${flag(x+w+6,y,'#2f6fd1')}`;
 if(L===0)s+=`<path d="M${x+w*.28} ${y-rh*.45}l16 -9l11 13l-14 7Z M${x+w*.62} ${y-rh*.3}l18 -4l2 13l-16 0Z" fill="#3a332c"/>`;
 if(L>=3&&L<4&&kind!=='hall')s+=`<path d="M${x+w/2} ${peakY}v-22" stroke="#2a1d12" stroke-width="2"/><path d="M${x+w/2-10} ${peakY-18}h20l-4 -4M${x+w/2-10} ${peakY-18}l4 4" stroke="#2a1d12" stroke-width="2" fill="none"/>`;
 s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/>`;
 if(L===1)for(let i=12;i<w;i+=12)s+=`<path d="M${x+i} ${y}v${h}" stroke="rgba(0,0,0,.14)"/>`;
 if(L>=2)s+=`<rect x="${x+1.5}" y="${y+1.5}" width="${w-3}" height="${h-3}" fill="none" stroke="${L===4?'#e2b33c':'#fff'}" stroke-width="3"/>`;
 const wins=kind==='hall'?Array.from({length:5},(_,i)=>[x+w*(.08+i*.18),y+h*.18,w*.1,h*.2]):[[x+w*.1,y+h*.24,w*.16,h*.24],[x+w*.74,y+h*.24,w*.16,h*.24]];
 wins.forEach(([wx,wy,ww,wh])=>{s+=`<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="${lit}" stroke="${L>=2?'#fff':'rgba(0,0,0,.3)'}" stroke-width="2"/>`;if(L===0)s+=`<path d="M${wx} ${wy}l${ww} ${wh}" stroke="#2a2420" stroke-width="2"/>`;if(L>=3)s+=`<rect x="${wx-3}" y="${wy+wh}" width="${ww+6}" height="7" fill="#6b4226"/><g fill="${L===4?'#ff6fb5':'#e0559a'}"><circle cx="${wx+4}" cy="${wy+wh}" r="3"/><circle cx="${wx+ww/2}" cy="${wy+wh-1}" r="3"/><circle cx="${wx+ww-4}" cy="${wy+wh}" r="3"/></g>`});
 if(kind==='house'){s+=`<rect x="${x+w*.42}" y="${y+h*.42}" width="${w*.16}" height="${h*.58}" fill="${L?'#6b4226':'#5d554e'}"/>`}
 else{const dw=kind==='hall'?w*.18:w*.3;s+=`<rect x="${x+w/2-dw/2}" y="${y+h*.32}" width="${dw}" height="${h*.68}" fill="${L===0?'#5d554e':L===1?'#7a5534':'#f4ead2'}"/>${L>=1?`<path d="M${x+w/2-dw/2} ${y+h*.32}L${x+w/2+dw/2} ${y+h}M${x+w/2+dw/2} ${y+h*.32}L${x+w/2-dw/2} ${y+h}" stroke="${L===1?'#5b3a24':o.col}" stroke-width="5"/>`:''}`}
 if(L>=3)s+=`<circle cx="${x+w/2-(kind==='house'?w*.12:w*.2)}" cy="${y+h*.4}" r="5" fill="${night?'#ffe27a':'#f4ead2'}" stroke="#2a1d12"/>`;
 if(L===0)s+=`<path d="M${x+6} ${y+h*.25}L${x+w-6} ${y+h*.65}M${x+10} ${y+h*.7}L${x+w*.5} ${y+h*.45}" stroke="#6a5a48" stroke-width="7"/>${weeds(x-4,o.y,w+8)}`;
 return s+'</g>';
}

function miniHorse(h,x,y,w){return `<g transform="translate(${x} ${y})">${horseSVG(h,w)}</g>`}

function weiArea(x,y,w,h,L,animals){
 const g=['#8a8a50','#79b04a','#6eaa40','#62a238','#5a9c33'][L];
 let s=`<g data-go="stal"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${g}"/>`;
 if(L===0){s+=weeds(x+20,y+h*.5,w*.4)+weeds(x+w*.55,y+h*.8,w*.35);for(let i=0;i<6;i++)s+=`<path d="M${x+20+i*w/6} ${y+18}l${i%2?6:-6} 26" stroke="#8c8279" stroke-width="5"/>`}
 else{const fc=L===1?'#d9d9d9':L===2?'#8a5a34':'#ffffff',sw=L===1?1.5:4;
  s+=`<rect x="${x+6}" y="${y+6}" width="${w-12}" height="${h-12}" fill="none" stroke="${fc}" stroke-width="${sw}"/>${L>=2?`<rect x="${x+6}" y="${y+18}" width="${w-12}" height="${h-30}" fill="none" stroke="${fc}" stroke-width="${sw}"/>`:''}`;
  for(let i=0;i<=8;i++)s+=`<rect x="${x+4+i*(w-8)/8}" y="${y+2}" width="4" height="12" fill="${L===1?'#6b4226':fc}"/>`;
  if(L>=2)s+=`<rect x="${x+w-70}" y="${y+h-34}" width="40" height="12" rx="4" fill="#8d9aa3"/><rect x="${x+w-67}" y="${y+h-32}" width="34" height="5" fill="#6fb8e0"/>`;
  if(L>=3)s+=`<path d="M${x+w-110} ${y+50}l40 -20l40 20Z" fill="#7a2e22"/><rect x="${x+w-104}" y="${y+50}" width="68" height="34" fill="#8a5a34"/><rect x="${x+w-96}" y="${y+56}" width="52" height="28" fill="#4a3326"/>${[[x+30,y+40],[x+70,y+28]].map(([tx,ty])=>`<rect x="${tx-3}" y="${ty}" width="7" height="26" fill="#6b4226"/><circle cx="${tx}" cy="${ty-6}" r="20" fill="#3f7d2c"/>`).join('')}`;
  if(L===4)s+=`<ellipse cx="${x+w*.45}" cy="${y+h-30}" rx="46" ry="14" fill="#5cb3e0"/><g fill="#fff6a8">${Array.from({length:12},(_,i)=>`<circle cx="${x+30+i*29}" cy="${y+h-12-(i%3)*4}" r="2.5"/>`).join('')}</g>`;
 }
 s+=animals.map((a,i)=>miniHorse(a,x+20+(i%5)*((w-80)/5),y+h*.22+(i%2)*30+Math.floor(i/5)*50,i>9?0:80)).join('');
 return s+'</g>';
}
function crossArea(x,y,w,h,L){
 let s=`<g data-go="rijden"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${L===0?'#8f9a5a':'#86bb55'}"/>`;
 if(L===0){for(let i=0;i<9;i++)s+=`<circle cx="${x+25+(i*67)%(w-40)}" cy="${y+30+(i*41)%(h-50)}" r="${12+i%3*4}" fill="#6a7d3a"/>`;s+=weeds(x+10,y+h-10,w-20)}
 else{
  s+=`<path d="M${x+20} ${y+h-30}C${x+w*.3} ${y+20} ${x+w*.6} ${y+h} ${x+w-20} ${y+40}" stroke="#c9b27a" stroke-width="10" fill="none" opacity=".7"/>`;
  const log=(lx,ly)=>`<rect x="${lx}" y="${ly}" width="44" height="12" rx="6" fill="#7a4d2c"/><ellipse cx="${lx+44}" cy="${ly+6}" rx="4" ry="6" fill="#c8955c"/>`;
  s+=log(x+40,y+h-60)+log(x+w*.55,y+60);
  if(L>=2)s+=`<ellipse cx="${x+w*.4}" cy="${y+h*.55}" rx="56" ry="20" fill="#5cb3e0"/><path d="M${x+w*.4-30} ${y+h*.55}q10 -5 20 0t20 0" stroke="#fff" stroke-width="2" fill="none"/>`;
  if(L>=3)s+=`<rect x="${x+w-110}" y="${y+h-70}" width="60" height="18" rx="9" fill="#3f7d2c"/><path d="M${x+60} ${y+40}l40 0l10 18l-60 0Z" fill="#9a7a4a"/>${flag(x+w-112,y+h-60,'#d33b2c')}${flag(x+w-48,y+h-60,'#fff')}`;
  if(L===4)s+=`<path d="M${x+w*.4-20} ${y+h*.55-22}h40v8h-40Z" fill="#8a5a34"/><path d="M${x+w-60} ${y+20}v60M${x+w-20} ${y+20}v60M${x+w-64} ${y+24}h48" stroke="#fff" stroke-width="5"/><text x="${x+w-40}" y="${y+18}" text-anchor="middle" font-size="13" fill="#fff">START</text>${flag(x+30,y+h-20,'#e08a1e')}`;
 }
 return s+'</g>';
}
function drafArea(x,y,w,h,L,trotter){
 const cx=x+w/2,cy=y+h/2;
 let s=`<g data-go="rijden"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#7fb24f"/>`;
 if(L===0)s+=`<ellipse cx="${cx}" cy="${cy}" rx="${w/2-24}" ry="${h/2-22}" fill="none" stroke="#8b8a6a" stroke-width="20" stroke-dasharray="20 14" opacity=".7"/>${weeds(x+30,cy+10,w-60)}`;
 else{s+=`<ellipse cx="${cx}" cy="${cy}" rx="${w/2-24}" ry="${h/2-22}" fill="none" stroke="${L===1?'#c49a62':'#b5835a'}" stroke-width="24"/>`;
  if(L>=2)s+=`<ellipse cx="${cx}" cy="${cy}" rx="${w/2-12}" ry="${h/2-10}" fill="none" stroke="#fff" stroke-width="2.5"/><ellipse cx="${cx}" cy="${cy}" rx="${w/2-36}" ry="${h/2-34}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  if(L>=3)s+=`<path d="M${cx-60} ${y+4}h120l-10 -26h-100Z" fill="${L===4?'#2f6fd1':'#d33b2c'}"/><rect x="${cx-55}" y="${y+4}" width="110" height="${L===4?30:20}" fill="#9aa0a6"/><g fill="#f0b93a">${Array.from({length:12},(_,i)=>`<circle cx="${cx-48+i*9}" cy="${y+14}" r="3"/>`).join('')}</g>`;
  if(L===4){[[x+16,y+16],[x+w-16,y+16],[x+16,y+h-16],[x+w-16,y+h-16]].forEach(([px,py])=>s+=`<path d="M${px} ${py}v-50" stroke="#555" stroke-width="3"/><rect x="${px-8}" y="${py-58}" width="16" height="8" fill="#ffe27a"/>`);s+=flag(cx-70,y+4,'#f0b93a')+flag(cx+70,y+4,'#f0b93a')}
  s+=`<path d="M${cx+30} ${y+h-34}v24" stroke="#fff" stroke-width="3"/>`;
  if(trotter)s+=miniHorse(trotter,cx-100,y+h-70,60);
 }
 return s+'</g>';
}
function rijbak(x,y,w,h,L){
 let s=`<g data-go="rijden"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${L===0?'#8a6a44':'#e3c98f'}"/>`;
 if(L===0)s+=`<ellipse cx="${x+w*.3}" cy="${y+h*.5}" rx="30" ry="9" fill="#6b5236"/><ellipse cx="${x+w*.7}" cy="${y+h*.7}" rx="22" ry="7" fill="#6b5236"/>`;
 else{s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="#fff" stroke-width="3"/>`;
  [['A',x-8,y+h/2],['C',x+w+8,y+h/2],['E',x+w/2,y+h+12],['B',x+w/2,y-4]].forEach(([t,tx,ty])=>s+=`<text x="${tx}" y="${ty+5}" text-anchor="middle" font-size="13" fill="#2a1d12">${t}</text>`);
  s+=`<g stroke="#d33b2c" stroke-width="4"><path d="M${x+w*.3} ${y+h*.35}h30"/><path d="M${x+w*.6} ${y+h*.65}h30"/></g><g stroke="#fff" stroke-width="3"><path d="M${x+w*.3} ${y+h*.35-10}v14M${x+w*.3+30} ${y+h*.35-10}v14M${x+w*.6} ${y+h*.65-10}v14M${x+w*.6+30} ${y+h*.65-10}v14"/></g>`}
 return s+'</g>';
}
function car(x,y,col){return `<g><rect x="${x}" y="${y}" width="44" height="18" rx="6" fill="${col}"/><rect x="${x+8}" y="${y-9}" width="26" height="12" rx="4" fill="${col}"/><rect x="${x+11}" y="${y-7}" width="20" height="7" fill="#cfe8f5"/><circle cx="${x+10}" cy="${y+18}" r="5" fill="#222"/><circle cx="${x+34}" cy="${y+18}" r="5" fill="#222"/></g>`}

function erfSVG(st){
 const L=st.b,night=st.hour>=19,day=!night;
 const out=st.horses.filter(h=>!h.boarder&&BREEDS[h.b].k!=='alpaca'&&BREEDS[h.b].k!=='ezel').slice(0,L.wei>0?6:0);
 const pets=st.horses.filter(h=>BREEDS[h.b].k==='alpaca'||BREEDS[h.b].k==='ezel');
 const trotter=st.horses.find(h=>/draver/.test(BREEDS[h.b].n)&&h.age>=3);
 const cars=Math.min(6,Math.floor(st.rep/14)+(L.kantine>1?1:0));
 const carC=['#d33b2c','#2f6fd1','#f2f2f2','#2a2a2a','#1f9a6a','#e08a1e'];
 return `<svg class="scene" viewBox="0 0 1200 840" role="img" aria-label="Overzicht van je paardenhoeve">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${day?'#7cc4ec':'#1c2a55'}"/><stop offset="1" stop-color="${day?'#dff3fb':'#e99a6a'}"/></linearGradient></defs>
 <rect width="1200" height="840" fill="url(#sky)"/>
 <circle cx="${day?140:1040}" cy="70" r="36" fill="${day?'#ffd84a':'#f4f1d8'}"/>
 ${day?[[320,60],[700,40],[980,80]].map(([cx,cy])=>`<g fill="#fff" opacity=".9"><ellipse cx="${cx}" cy="${cy}" rx="46" ry="16"/><ellipse cx="${cx+30}" cy="${cy-10}" rx="30" ry="16"/><ellipse cx="${cx-28}" cy="${cy-6}" rx="24" ry="12"/></g>`).join(''):''}
 <path d="M0 200Q150 150 320 185T650 170T980 180T1200 165V840H0Z" fill="#94c766"/>
 <g transform="translate(880 92)"><path d="M-14 96L-8 20H8L14 96Z" fill="#6b5a4a"/><path d="M-12 20L0 4L12 20Z" fill="#4a3326"/><g transform="rotate(${(st.day*37)%90})" stroke="#fffaf0" stroke-width="5"><path d="M0 0V-56M0 0V56M0 0H-56M0 0H56"/></g><circle r="5" fill="#4a3326"/></g>
 ${[60,140,520,560,1120,1160].map((tx,i)=>`<rect x="${tx-3}" y="${150+i%2*8}" width="6" height="30" fill="#6b4226"/><circle cx="${tx}" cy="${146+i%2*8}" r="${18+i%3*4}" fill="#4f8f34"/>`).join('')}
 <path d="M0 230Q300 205 600 225T1200 215V840H0Z" fill="${day?'#7cb64e':'#557f36'}"/>
 <path d="M600 840C600 720 610 600 640 532M640 532H180M640 532H1100M330 532V330M760 532V320" stroke="#dcc08a" stroke-width="22" fill="none" stroke-linecap="round"/>
 ${bldg({go:'bouwen',kind:'house',x:40,y:320,w:190,h:110,L:L.gast,col:'#e9dcc2',label:'Gastenverblijf',night})}
 ${bldg({go:'stal',kind:'barn',x:265,y:330,w:300,h:130,L:Math.max(L.stal,0),col:'#b23a2a',label:'Paardenstal',night})}
 ${bldg({go:'bouwen',kind:'hall',x:600,y:320,w:330,h:120,L:L.hal,col:'#c9b48a',label:'Rijhal',night})}
 ${bldg({go:'bouwen',kind:'house',x:965,y:320,w:200,h:96,L:L.kantine,col:'#f0e0b0',label:'Kantine',night})}
 ${label(135,328,'Gasten',L.gast,'bouwen')}${label(415,338,'Stal',L.stal,'stal')}${label(765,328,'Rijhal',L.hal,'bouwen')}${label(1065,328,'Kantine',L.kantine,'bouwen')}
 ${bldg({go:'bouwen',kind:'barn',x:40,y:525,w:150,h:84,L:L.schuur,col:'#8a5a34',label:'Hooischuur',night})}
 ${bldg({go:'bouwen',kind:'shed',x:215,y:525,w:160,h:78,L:L.koets,col:'#6b4a33',label:'Koetshuis',night})}
 ${bldg({go:'bouwen',kind:'shed',x:400,y:525,w:150,h:76,L:L.kliniek,col:'#dfe8ea',label:'Behandelruimte',night})}
 ${label(115,533,'Schuur',L.schuur,'bouwen')}${label(295,533,'Koetshuis',L.koets,'bouwen')}${label(475,533,'Kliniek',L.kliniek,'bouwen')}
 ${rijbak(640,400,240,90,L.hal)}
 <g>${Array.from({length:cars},(_,i)=>car(915+(i%3)*80,420+Math.floor(i/3)*40,carC[i])).join('')}<text x="1030" y="404" text-anchor="middle" font-size="15" fill="#2a1d12">Parkeerplaats</text></g>
${typeof petsSVG==='function'?petsSVG(st):''}
 ${weiArea(20,600,400,200,L.wei,[...out,...pets])}
 ${crossArea(440,600,350,200,L.cross)}
 ${drafArea(810,600,370,200,L.draf,trotter)}
 ${label(220,804,'Weide',L.wei,'bouwen')}${label(615,804,'Crossterrein',L.cross,'bouwen')}${label(995,804,'Drafbaan',L.draf,'bouwen')}
 </svg>`;
}
