/* Stal de Hooiberg — levend paard: één doorlopende huid over een skelet, met vacht, manen en natuurlijke gangen */
const lp=(a,b,t)=>a+(b-a)*t,cl01=x=>x<0?0:x>1?1:x,ss=(a,b,x)=>{const t=cl01((x-a)/(b-a));return t*t*(3-2*t)};
/* ---------- skeletten ---------- */
const RIGS={
 horse:{mesh:()=>HORSE_MESH,N1:[0,1.5,-.58],N2:[0,1.86,-.93],HP:[0,2.225,-1.33],HJ:[0,2.15,-1.29],HD:[0,-.775,-.632],HF:[0,.632,-.775],hm:[-.06,.10],
  S:[.17,1.42,-.62],E:[.2,1.05,-.475],K:[.187,.57,-.505],F:[.182,.205,-.498],G:[.182,0,-.67],H:[.15,1.48,.55],T:[.205,1.12,.42],C:[.185,.72,.8],P:[.18,.215,.76],GH:[.18,0,.60],dock:[0,1.625,.875],
  eye:[.185,.012,.0885,.0215],ear:[.0,.045,.056],seat:1.74},
 alpaca:{mesh:()=>ALPACA_MESH,N1:[0,1.0,-.36],N2:[0,1.32,-.47],HP:[0,1.70,-.52],HJ:[0,1.62,-.52],HD:[0,-.28,-.96],HF:[0,.96,-.28],hm:[-.05,.09],
  S:[.12,.84,-.33],E:[.135,.60,-.28],K:[.13,.34,-.29],F:[.128,.12,-.285],G:[.128,0,-.36],H:[.11,.86,.36],T:[.135,.64,.27],C:[.125,.40,.44],P:[.122,.12,.42],GH:[.122,0,.34],dock:[0,1.0,.52],
  eye:[.085,.035,.078,.0215],ear:[-.005,.07,.055],seat:1},
 dog:{mesh:()=>DOG_MESH,N1:[0,1.34,-.44],N2:[0,1.62,-.68],HP:[0,1.86,-.86],HJ:[0,1.80,-.82],HD:V3.n([0,-.24,-.97]),HF:V3.n([0,.97,-.24]),hm:[-.10,.06],
  S:[.15,1.26,-.46],E:[.17,.86,-.36],K:[.165,.37,-.40],F:[.165,.135,-.415],G:[.165,0,-.58],H:[.12,1.28,.55],T:[.18,.92,.38],C:[.15,.48,.715],P:[.15,.135,.655],GH:[.15,0,.48],dock:[0,1.36,.72],
  eye:[.196,.050,.083,.026],ear:[.03,.10,.115],seat:1.4,nd:.16,tail:{b:1.75,s:.165}},
 cat:{mesh:()=>CAT_MESH,N1:[0,1.00,-.46],N2:[0,1.17,-.62],HP:[0,1.29,-.75],HJ:[0,1.24,-.69],HD:V3.n([0,-.10,-.995]),HF:V3.n([0,.995,-.10]),hm:[-.13,.02],
  S:[.10,.92,-.42],E:[.122,.64,-.34],K:[.112,.26,-.38],F:[.110,.095,-.395],G:[.110,0,-.52],H:[.09,.92,.48],T:[.150,.60,.32],C:[.122,.30,.62],P:[.120,.095,.57],GH:[.120,0,.44],dock:[0,1.00,.66],
  eye:[.1435,-.007,.031,.075],ear:[.0,.105,.108],seat:1,hs:1.14,tail:{b:2.75,s:.165}},
 cats:{still:1,mesh:()=>CATS_MESH,N1:[0,.98,-.07],N2:[0,1.09,-.16],HP:[0,1.20,-.25],HJ:[0,1.14,-.20],HD:V3.n([0,-.10,-.995]),HF:V3.n([0,.995,-.10]),hm:[-.13,.02],
  S:[.10,.92,-.42],E:[.122,.64,-.34],K:[.112,.26,-.38],F:[.110,.095,-.395],G:[.110,0,-.52],H:[.09,.92,.48],T:[.150,.60,.32],C:[.122,.30,.62],P:[.120,.095,.57],GH:[.120,0,.44],dock:[0,.12,.45],
  eye:[.1435,-.007,.031,.075],ear:[.0,.105,.108],seat:1,hs:1.14,tail:{b:2.75,s:.165}}};
const NB=28,Lb={LF:4,RF:8,LH:12,RH:16};
function rigW(r,p,out){const [px,y,z]=p,x=Math.abs(px),R=px>0,w=[];
 const xm=y>r.E[1]-.12?ss(.02,.115,x):1;let f=ss(r.S[1]+.08,r.E[1]+.07,y)*ss(r.E[2]+.25,r.E[2]+.09,z)*xm;if(y<r.E[1]-.13)f=z<(r.E[2]+r.T[2])/2?1:0;
 const xh=y>r.T[1]-.16?ss(-.02,.12,x):1;let h=ss(r.H[1]+.14,r.T[1]+.12,y)*ss(r.T[2]-.32,r.T[2]-.08,z)*xh;if(y<r.T[1]-.17)h=z>=(r.E[2]+r.T[2])/2?1:0;
 if(f+h>1)h=1-f;if(r.still)f=h=0;
 const add=(b,v)=>{if(v>.004)w.push([b,v])};
 if(f>0){const b=R?8:4,e=ss(r.E[1]+.11,r.E[1]-.07,y),k=ss(r.K[1]+.05,r.K[1]-.05,y),t=ss(r.F[1]+.045,r.F[1]-.035,y);add(b,f*(1-e));add(b+1,f*e*(1-k));add(b+2,f*k*(1-t));add(b+3,f*t)}
 if(h>0){const b=R?16:12,q=y-(z-r.C[2]),e=ss(r.T[1]+.12,r.T[1]-.12,y),k=ss(r.C[1]+.08,r.C[1]-.04,q)*ss(r.C[1]+.3,r.C[1]+.2,y),t=ss(r.P[1]+.045,r.P[1]-.035,y);add(b,h*(1-e));add(b+1,h*e*(1-k));add(b+2,h*k*(1-t));add(b+3,h*t)}
 const rest=1-f-h;if(rest>0){const d=V3.s(r.N2,r.N1),L=Math.hypot(...d),s=V3.d(V3.s(p,r.N1),V3.k(d,1/L)),hp=V3.s(p,r.HP),m=V3.d(hp,r.HD)+V3.d(hp,r.HF)*.6;
  const front=ss(r.N1[2]+.25,r.N1[2]+.02,z),n1=ss(0,L*.78,s)*front,n2=ss(L*.6,L*1.36,s)*front,hd=ss(r.hm[0],r.hm[1],m)*ss(L*.9,L*1.35,s+(m>.2?1:0))*front;
  add(3,rest*hd);add(2,rest*(1-hd)*n2);add(1,rest*(1-hd)*(1-n2)*n1);add(0,rest*(1-hd)*(1-n2)*(1-n1))}
 w.sort((a,b)=>b[1]-a[1]);w.length=Math.min(4,w.length);return normW(w)}
// gewichten in stappen van 1/255 die samen precies 1 zijn, anders verspringt de huid ver van het midden
function normW(w){const S=w.reduce((a,b)=>a+b[1],0),q=w.map(x=>[x[0],Math.round(x[1]/S*255)]);let m=0;q.forEach((x,i)=>{if(x[1]>q[m][1])m=i});q[m][1]+=255-q.reduce((a,b)=>a+b[1],0);return q.map(x=>[x[0],x[1]/255])}
/* huid uitpakken en spiegelen */
const SKC={};
function skinData(rk,lod){const key=rk+lod;if(SKC[key])return SKC[key];const r=RIGS[rk],M=r.mesh()[lod],bin=atob(M.d),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
 const n=M.n,q=new DataView(u.buffer),P=[],N=[],A=[],map=new Int32Array(n);
 for(let i=0;i<n;i++){P.push([q.getInt16(i*2,true)/8000,q.getInt16((n+i)*2,true)/8000,q.getInt16((2*n+i)*2,true)/8000]);N.push([q.getInt8(6*n+i)/127,q.getInt8(7*n+i)/127,q.getInt8(8*n+i)/127]);A.push(u[9*n+i])}
 const off=10*n,I=[];for(let i=0;i<n;i++){if(P[i][0]<1e-4)map[i]=i;else{map[i]=P.length;P.push([-P[i][0],P[i][1],P[i][2]]);N.push([-N[i][0],N[i][1],N[i][2]]);A.push(A[i])}}
 const o2=off;for(let t=0;t<M.t;t++){const k=[0,1,2].map(j=>u[o2+(t*3+j)*2]|u[o2+(t*3+j)*2+1]<<8);I.push(k[0],k[1],k[2],map[k[0]],map[k[2]],map[k[1]])}
 return SKC[key]={P,N,A,I,W:P.map(p=>rigW(r,p))}}
/* ras- en leeftijdsvorm: rekt de huid en het skelet op dezelfde manier */
function shapeOf(h){const B=BREEDS[h.b],n=B.n;let s={leg:1,girth:1,bone:1,neck:1,len:1,head:1};
 if(B.k==='ezel')s={leg:.93,girth:.98,bone:.9,neck:.86,len:.95,head:1.1};
 else if(n==='Shetlander')s={leg:.80,girth:1.22,bone:1.22,neck:1.2,len:.97,head:1.08};
 else if(n==='Fries')s={leg:.98,girth:1.08,bone:1.12,neck:1.14,len:.98,head:1};
 else if(B.f)s={leg:.94,girth:1.17,bone:1.32,neck:1.2,len:1,head:1.06};
 else if(B.k==='pony')s={leg:.89,girth:1.1,bone:1.08,neck:1.08,len:.98,head:1.03};
 else if(/volbloed|Arabier|Achal|draver/.test(n))s={leg:1.03,girth:.93,bone:.94,neck:.92,len:1,head:.96};
 else if(/Quarter|Gelders|Groning|Andalus|Lipiz/.test(n))s={leg:.97,girth:1.08,bone:1.06,neck:1.1,len:1,head:1};
 if(h.age<1)s={leg:s.leg*1.14,girth:.80,bone:s.bone*1.02,neck:.82,len:.84,head:.98};else if(h.age<3)s={leg:s.leg*1.05,girth:s.girth*.9,bone:s.bone*.97,neck:s.neck*.9,len:.96,head:1};
 return s}
function warper(r,s){const yk=r.E[1]-.05,ax=y=>{const pts=[[r.E,r.K,r.F,r.G],[r.T,r.C,r.P,r.GH]];return pts};
 const axis=(ps,y)=>{for(let i=0;i<3;i++)if(y>=ps[i+1][1]||i===2){const t=cl01((ps[i][1]-y)/(ps[i][1]-ps[i+1][1]));return [lp(ps[i][0],ps[i+1][0],t),lp(ps[i][2],ps[i+1][2],t)]}};
 const zm=(r.E[2]+r.T[2])/2;
 return p=>{let [x,y,z]=p;const sg=x<0?-1:1;x=Math.abs(x);
  const lw=ss(r.E[1]+.05,r.E[1]-.18,y);if(lw>0){const a=axis(z<zm?[r.E,r.K,r.F,r.G]:[r.T,r.C,r.P,r.GH],y);const k=lp(1,s.bone,lw);x=a[0]+(x-a[0])*k;z=a[1]+(z-a[1])*k}
  const hp=V3.s([0,y,z],r.HP),m=V3.d(hp,r.HD)+V3.d(hp,r.HF)*.6,hw=ss(-.05,.1,m)*(z<r.N1[2]-.3?1:0),d=V3.s(r.N2,r.N1),L=Math.hypot(...d),t=V3.d(V3.s([0,y,z],r.N1),V3.k(d,1/L)),nw=ss(0,L*.6,t)*(1-hw)*(z<r.N1[2]+.15?1:0);
  if(hw>0){const q=[r.HP[1]+(y-r.HP[1])*s.head,r.HP[2]+(z-r.HP[2])*s.head];y=lp(y,q[0],hw);z=lp(z,q[1],hw);x*=lp(1,s.head,hw)}
  if(nw>0){const c=V3.a(r.N1,V3.k(d,t/L)),k=lp(1,s.neck,nw);y=c[1]+(y-c[1])*k;z=c[2]+(z-c[2])*k;x*=k}
  const bw=(1-lw)*(1-hw)*(1-nw);x*=lp(1,s.girth,bw);if(s.girth>1&&y<r.S[1])y-=(s.girth-1)*.22*bw*ss(.2,0,x)*(z>r.E[2]&&z<r.T[2]+.1?1:0);
  y=y<yk?y*s.leg:yk*s.leg+(y-yk);z*=s.len;return [x*sg,y,z]}}
/* ---------- losse onderdelen aan het skelet ---------- */
class SGeo{constructor(){this.p=[];this.n=[];this.o=[];this.a=[];this.bi=[];this.bw=[];this.d=[];this.i=[]}
 v(p,n,part,W,d=[0,0,0,0],ao=255,o=p){W=normW(W.filter(q=>q[1]>0));this.p.push(...p);this.n.push(...n);this.o.push(...o);this.a.push(ao,part,0,0);for(let k=0;k<4;k++){this.bi.push(W[k]?W[k][0]:0);this.bw.push(W[k]?Math.round(W[k][1]*255):0)}this.d.push(...d);return this.p.length/3-1}
 add(g,m,part,W,ao){for(let i=0;i<g.p.length;i+=3){const p=[g.p[i],g.p[i+1],g.p[i+2]],n=[g.n[i],g.n[i+1],g.n[i+2]],q=m?M4.xp(m,p):p;this.i.push(this.v(q,m?V3.n(M4.xd(m,n)):n,part,typeof W==='function'?W(q):W,[0,0,0,0],ao))}}}
const RB6=[[1,.42,.68],[1,.68,.30],[1,.90,.38],[.42,.88,.60],[.38,.72,1],[.68,.48,1]];
function horseGL(R){if(R.HG)return R.HG;const gl=R.gl;gl.getExtension('OES_standard_derivatives');
 const vsH=`uniform vec4 B[${NB*3}];uniform mat4 VP;uniform float hair,tm,breath,tang,shl;uniform vec3 sway;attribute vec3 p,n,o;attribute vec4 a,bi,bw,d;`+
 `vec3 bone(float i,vec4 v){int k=int(i+.5)*3;return vec3(dot(B[k],v),dot(B[k+1],v),dot(B[k+2],v));}vec3 sk(vec4 v){vec3 r=bone(bi.x,v)*bw.x;if(bw.y>0.)r+=bone(bi.y,v)*bw.y;if(bw.z>0.)r+=bone(bi.z,v)*bw.z;if(bw.w>0.)r+=bone(bi.w,v)*bw.w;return r;}
 vec3 place(){vec3 q=p;if(hair<.5){float b=smoothstep(.55,0.,abs(o.z+.05))*smoothstep(.95,1.2,o.y);q.x+=sign(p.x)*breath*b*smoothstep(.05,.2,abs(p.x));q+=n*max(d.y,0.)*.022;if(shl>0.)q+=n*shl*.023+normalize(mix(vec3(0.,-.5,.86),vec3(0.,-1.,.0),smoothstep(1.05,.75,o.y)))*shl*shl*.021;}
  vec3 w=sk(vec4(q,1.));if(hair>.5){float f=d.w*d.w;w+=sway*f+vec3(sin(tm*1.9+d.z*9.),0.,cos(tm*1.6+d.z*7.))*.022*f+vec3(sin(tm*7.+d.z*40.),sin(tm*6.+d.z*31.),cos(tm*6.3+d.z*23.))*length(sway)*.10*f;w+=(vec3(sin(d.z*97.+d.y*13.),sin(d.z*71.+d.y*17.),cos(d.z*53.+d.y*11.))*.055+vec3(0.,.02,0.))*tang*d.w;}return w;}`;
 const vs=vsH+`varying vec3 vN,vW,vO,vT;varying vec4 vA,vD;void main(){vec3 w=place();vW=w;vO=o;vA=a;vD=d;vN=sk(vec4(n,0.));vec3 f=normalize(mix(vec3(0.,-.38,.92),vec3(0.,-1.,.05),smoothstep(1.15,.85,o.y)));vT=sk(vec4(f,0.));gl_Position=VP*vec4(w,1.);}`;
 const HDR=(gl.getExtension('OES_standard_derivatives')?'#extension GL_OES_standard_derivatives:enable\n#define DER\n':'')+R.P;
 const fs=HDR+R.COM+`varying vec3 vN,vW,vO,vT;varying vec4 vA,vD;uniform vec3 cB,cM,cH,cS,HPp,HDd,HFd;uniform sampler2D FT;uniform float ft,lid;uniform float hair,shl,pat,seed,face,dirt,wet,sweat,rb,pts,head0,skinK;uniform vec4 sock;
 vec3 worley(vec3 x){vec3 i=floor(x),f=fract(x);float a=9.,b=9.;float id=0.;for(int X=-1;X<=1;X++)for(int Y=-1;Y<=1;Y++)for(int Z=-1;Z<=1;Z++){vec3 g=vec3(float(X),float(Y),float(Z));vec3 h=vec3(h3(i+g),h3(i+g+17.3),h3(i+g+31.7));vec3 r=g+h*.8+.1-f;float e=dot(r,r);if(e<a){b=a;a=e;id=h.x;}else if(e<b)b=e;}return vec3(sqrt(a),sqrt(b),id);}
 vec3 rain(float t){vec3 c=.5+.5*cos(6.2832*(t+vec3(0.,.33,.67)));return mix(c,vec3(1.),.25);}
 void main(){float part=floor(vA.y*255.+.5),ao=vA.x;vec3 o=vO,V=normalize((eye-vW)*.01),Ld=normalize(L);float dist=length((vW-eye)*.01)*100.,near=1.-smoothstep(2.5,11.,dist);
  if(shl>0.){if(part>.5&&part!=5.)discard;vec3 hq=o-HPp;float hs=dot(hq,HDd),ln=(1.-smoothstep(.06,.17,hs)*step(length(hq),.42)*.92)*smoothstep(.03,.24,o.y);float q=n3(o*165.)*.65+n3(o*330.)*.35;if(q<.34+.42*shl/max(ln,.02))discard;ao*=.84+.22*shl;}
  vec3 tF=vec3(0.),tM=vec3(.3),tL=vec3(0.),tW=vec3(.5);float fm=0.;
  if(ft>.5){vec2 fp=vec2(-dot(o-HPp,vec3(1.,0.,0.)),dot(o-HPp,HFd))/1.14,uf=clamp(vec2(fp.x/.38+.5,.5-fp.y/.38),.004,.996);tF=texture2D(FT,uf*.5).rgb;tF=pow(tF,vec3(1.22))*1.03;fm=texture2D(FT,vec2(.75,.375)+uf*.25).r;
   bool si=pat>22.5;vec2 r0=vec2(o.z+.22,o.y-.24);float rr0=length(r0);vec2 b=si?vec2(atan(r0.y,r0.x)*.85,max(0.,.98-rr0)*.8+abs(o.x)*.7):vec2(1.-o.z,max(0.,1.13-o.y)+abs(o.x)*.45);
   vec2 q=abs(mod(b/vec2(.52,.40),2.)-1.);tM=texture2D(FT,vec2(.504,.004)+q*vec2(.492,.367)).rgb;
   vec2 w2=abs(mod(b/.30,2.)-1.);tW=texture2D(FT,vec2(.504,.379)+w2*.242).rgb;
   if(vA.y*255.>4.5&&vA.y*255.<5.5)tL=texture2D(FT,vec2(.5+clamp((o.z-.80)/.8,.01,.99)*.5,.625+(.46-.34*clamp((o.y-1.18)/.055,-1.,1.))*.09375)).rgb;
   if(vA.y*255.>1.5&&vA.y*255.<2.5)tL=texture2D(FT,vec2((o.x>0.?0.:.25)+(.98-vA.w*.96)*.25,.5+(1.-clamp(vD.x/.232,.02,.98))*.25)).rgb;}
  vec3 N=normalize(vN),T=normalize(vT);vec3 base;float gloss=.15,rough=62.,sheen=1.,skin=0.,mudm=0.;
  if(hair>.5){float u=vD.x,v=vD.y,r=vD.z;float K=dist<7.?15.:8.;float x=u*K+r*37.;float id=floor(x),hs=h3(vec3(id,r*91.,3.)),len=.62+.38*hs;float e=abs(fract(x)-.5)*2.;float tip=v/len;
   float x2=u*K*.6+r*11.+.5;float id2=floor(x2),h2=h3(vec3(id2,r*53.,9.)),e2=abs(fract(x2)-.5)*2.,t2=v/(.55+.45*h2);
   bool k1=tip<1.&&e<1.02-pow(max(tip,0.),2.2)*.85,k2=t2<1.&&e2<.95-pow(max(t2,0.),2.)*.8;if(!k1&&!k2)discard;float edge=min(u,1.-u);if(edge<.12*v*hs||v<.07*hs)discard;
   vec3 mc=cM;if(rb>.5)mc=rain(r*.9+o.y*.35+o.z*.3);if(vA.y*255.>9.5)mc=mix(cM,vec3(.92,.90,.86),step(.5,vA.z));base=mc*(.62+.55*(k1?hs:h2))*mix(pat>20.5?.96:.62,1.,smoothstep(0.,.35,v));base+=mc*.10*sin(id*3.);ao=mix(pat>20.5?.95:.55,1.,smoothstep(0.,.3,v))*vA.x;
   if(dot(N,V)<0.)N=-N;N=normalize(N+cross(T,N)*(e-.5)*.5);gloss=.13;rough=95.;T=normalize(vT);
   float wl=clamp(wet+vD.y*0.,0.,1.);base*=1.-.45*wl;gloss+=wl*.3;float mh=dirt*smoothstep(.9,.2,o.y);base=mix(base,vec3(.30,.21,.12),clamp(mh*1.3*step(.35,h2),0.,.85));}
  else if(part==1.){ // oog: donker, vochtig, met spiegeling van de lucht
   vec3 rr=reflect(-V,N);float fr=.05+.95*pow(1.-max(dot(N,V),0.),5.);vec3 iris=lin3(vec3(.30,.17,.08));float ax=smoothstep(.55,.95,abs(vD.x));vec3 c=mix(iris,lin3(vec3(.03,.02,.015)),1.-ax*.6);if(pat>20.5){float rr2=length(vec2(vD.z,vD.w-(pat>21.5?.21:0.)));float ew=vD.w-.21;if(pat>21.5){if(face>8.){float an=atan(ew,vD.z),st=n3(vec3(cos(an)*9.,sin(an)*9.,rr2*5.))*.6+n3(vec3(cos(an)*26.,sin(an)*26.,rr2*9.))*.4,pw=mix(.115,.205,smoothstep(1.1,2.4,amb));vec3 ir=mix(vec3(.70,.70,.36),vec3(.62,.74,.47),smoothstep(.12,.30,rr2))*vec3(.98,.93,1.02)*(.70+.46*st);ir=mix(ir,ir*vec3(.42,.46,.40),smoothstep(.31,.40,rr2));c=lin3(ir)*1.15;c=mix(c,vec3(.003),1.-smoothstep(.86,1.10,length(vec2(vD.z/pw,ew/.205))));c=mix(c,vec3(.010,.008,.007),smoothstep(.36,.42,length(vec2(vD.z*.93,ew*1.12))));}else c=mix(mix(lin3(vec3(.80,.74,.22)),lin3(vec3(.45,.56,.16)),smoothstep(.15,.5,rr2)),vec3(.004),1.-smoothstep(-.02,.02,abs(vD.z)-.15*(1.-ew*ew*8.)));c*=1.-(face>8.?.72*smoothstep(.04,.30,ew):.5*smoothstep(.20,.40,ew));}
   else{c=mix(lin3(vec3(.34,.17,.06)),vec3(.004),1.-smoothstep(.45,.55,rr2));c=mix(c,vec3(.006),smoothstep(.80,.90,rr2));}}if(pat>21.5&&lid>.01){float e2=vD.w-.21,lt=mix(.36,-.17,lid)-vD.z*(o.x>0.?-.10:.10),lb=mix(-.42,-.21,lid);if(e2>lt||e2<lb){vec3 lc=ft>.5?(o.x<0.?vec3(.40,.325,.255):vec3(.86,.82,.78)):cB*1.05;lc*=.88+.24*n3(o*vec3(260.,40.,200.));lc*=mix(.74,1.,smoothstep(.0,.30,max(e2-lt,lb-e2)));lc=mix(vec3(.10,.07,.06),lc,smoothstep(0.,.055,max(e2-lt,lb-e2)));vec3 Q=lin3(lc)*(hemi(N)*.95+sunC()*max(dot(N,Ld),0.)*.85);gl_FragColor=vec4(finish(Q,vW),1.);return;}}
   c=c*(hemi(N)*.8+sunC()*max(dot(N,Ld),0.)*.6);
   c+=mix(lin3(gnd)*.4,lin3(sky)*1.1,smoothstep(-.1,.5,rr.y))*(fr*.6+.035);c+=sunC()*pow(max(dot(rr,Ld),0.),220.)*3.;c+=vec3(1.)*smoothstep(.965,.985,dot(rr,normalize(vec3(.25,.85,.4)+V*.4)))*.55;gl_FragColor=vec4(finish(c,vW),1.);return;}
  else if(part==3.){base=mix(vec3(1.,.95,.78),vec3(.93,.74,.30),vD.x);float sp=sin(vD.x*46.+vD.y*6.283);base*=.86+.18*sp;gloss=.8;rough=60.;sheen=0.;}
  else if(part==4.||part==6.){base=part==6.?vec3(.85,.80,.62):cH*(.95+.05*sin(vD.x*900.));gloss=part==6.?1.2:.12;rough=50.;sheen=0.;}
  else{
   base=cB*.90;vec3 white=vec3(.93,.915,.885);float s=dot(o-HPp,HDd),f=dot(o-HPp,HFd),ax=abs(o.x);bool hd=o.z<head0&&s>-.02&&f>-.3&&o.y>HPp.y-.62;
   float nz=fbm(o*2.3+seed),nf=n3(o*38.);
   // diepte in de vacht: donkerder rug, lichtere buik en flanken
   if(pat<19.5){base*=.96+.09*nz;base=mix(base,base*1.22+.012,smoothstep(1.32,1.02,o.y)*smoothstep(-.6,-.2,o.z)*smoothstep(.8,.45,o.z)*.7);base*=1.-.12*smoothstep(1.62,1.8,o.y)*step(-.6,o.z);}
   float legm=smoothstep(.98,.62,o.y+(nf-.5)*.06+(nz-.4)*.1);
   if(pts>0.){base=mix(base,cM*1.05+.008,legm*pts);if(hd)base=mix(base,cM*1.1+.01,smoothstep(.46,.62,s)*.8*pts);if(part==2.)base=mix(base,cM,smoothstep(.10,.18,vD.x)*pts);}
   else base*=mix(1.,.80,legm*step(pat,19.));
   if(pat==1.){float m=smoothstep(.485,.505,fbm(vec3(o.x*1.5+seed*3.1,o.y*1.25,o.z*1.15+seed))+.035*(nf-.5)+.10*smoothstep(.9,.3,o.y)-(hd?.06:0.));base=mix(base,white,m);skin=m;}
   if(pat==2.){vec3 w=worley(o*vec3(8.5)+seed);float m=smoothstep(.40,.33,w.x+(nf-.5)*.08)*step(.38,w.z);base=mix(base,cM*(.9+.2*nf),m*(hd?.75:1.));}
   if(pat==3.){float m=smoothstep(.02,.22,o.z-.12+(fbm(o*4.+seed)-.45)*.75)*smoothstep(1.12,1.3,o.y+(nz-.45)*.3);vec3 w=worley(o*vec3(9.)+seed);float sp=smoothstep(.38,.31,w.x+(nf-.5)*.08)*step(.45,w.z);base=mix(base,mix(white,cB,sp),m);}
   if(pat==4.){vec3 w=worley(o*vec3(9.5,8.5,8.5)+seed);float net=smoothstep(.16,.50,w.x+(nf-.5)*.1);float where=smoothstep(.85,1.15,o.y)*(hd?.35:1.)*smoothstep(-1.25,-.75,o.z);base=mix(white*.97,cM*1.55,(.18+net*.62)*where+legm*.55*(1.-where));base*=.92+.16*nf;}
   if(pat==5.){float r=n3(o*vec3(150.,150.,60.));float where=(hd?.12:1.)*(1.-legm*.85);base=mix(base,white*.93,step(.52,r)*.62*where*mix(.7,1.,near)+(1.-near)*.0);}
   if(pat==6.||pat==8.){float w=smoothstep(.052,.022,ax+(nf-.5)*.012)*smoothstep(1.55,1.66,o.y)*step(-1.2,o.z);base=mix(base,cM*(pat==8.?.55:1.),w*.85);float z=smoothstep(.35,.8,sin(o.y*62.+n3(o*14.)*3.))*smoothstep(.95,.85,o.y)*smoothstep(.40,.55,o.y);base=mix(base,cM*(pat==8.?.5:1.),z*.55);}
   if(pat==9.){base=mix(base,vec3(.86,.83,.78),smoothstep(1.16,1.02,o.y+(nf-.5)*.05)*smoothstep(.72,.95,o.y+(nf-.5)*.05)*.85);float w=smoothstep(.045,.02,ax)*smoothstep(1.5,1.62,o.y)*step(-.75,o.z),c=smoothstep(.05,.02,abs(o.z+.44))*smoothstep(1.2,1.35,o.y);base=mix(base,cM*.7,max(w,c)*.8);if(hd){base=mix(base,vec3(.88,.86,.82),smoothstep(.42,.52,s));float er=length(vec2(s-.185,f-.02));base=mix(base,vec3(.86,.83,.78),smoothstep(.075,.045,er)*step(.06,ax));}}
   if(pat==7.){gloss=.42;rough=40.;base*=1.05;}
   if(pat==10.){base=mix(base,vec3(.90,.86,1.),.35*nz);gloss=.34;base+=.05*rain(o.y*.8+o.z*.5+nz)*pow(1.-max(dot(N,V),0.),2.);}
   if(pat>20.5){vec3 wh=vec3(.93,.91,.86);bool fc=s>-.06&&o.z<head0+.02&&f>-.21&&o.y>HPp.y-.27;
    if(pat<21.5){float m=smoothstep(.455,.50,fbm(vec3(o.x*1.3+2.,o.y*1.1,o.z*1.25)+seed)+.03*(nf-.5));m=max(m,smoothstep(.10,.25,o.z)*smoothstep(1.02,1.2,o.y)*.9*step(.42,nz));m*=smoothstep(.72,.95,o.y+(nf-.5)*.06)*smoothstep(-.42,-.25,o.z+(nz-.4)*.2);
     if(fc){m=smoothstep(-.20,-.13,f+(nf-.5)*.03)*smoothstep(.018,.034,ax+(nf-.5)*.012+max(0.,s-.1)*.12)*smoothstep(.335,.29,s+ax*.4+(nf-.5)*.03);}if(part==2.)m=1.;base=mix(wh,cB*(.82+.36*nz),m);
     if(fc){float ns=smoothstep(.478,.490,s)*step(-.052,f);base=mix(base,vec3(.045,.04,.04),ns);gloss=mix(gloss,.6,ns);float er=length(vec2(s-.196,(f-.05)*1.1));base=mix(base,vec3(.06,.045,.04),smoothstep(.034,.026,er)*step(.06,ax)*.9);}}
    else{bool sit=pat>22.5;vec3 hp=o-HPp;bool cf=length(hp)<.38&&hp.y>-.27&&part<1.5&&s>-.19;bool pl=face>8.;float w1=fbm(o*3.1+4.),dk=0.;vec3 sc=pl?cB*.40:vec3(cB.r*.70,cB.g*.52,cB.b*.42);
     float u=sit?o.y*.95-o.z*.42:o.z+(1.-o.y)*.22;float t=u*27.+(w1-.45)*9.;dk=smoothstep(.10,.62,sin(t))*smoothstep(.30,.45,n3(vec3(floor(t/6.2832)*3.7,o.y*5.,ax*6.))+.18);
     dk*=.85;if(!sit)dk=max(dk*smoothstep(.62,.80,o.y),smoothstep(.040,.018,ax)*smoothstep(1.02,1.07,o.y)*step(-.5,o.z)*.9);
     if(sit?(o.z<-.13&&o.y<.62):o.y<.62)dk=smoothstep(.25,.70,sin(o.y*44.+w1*5.))*.75;
     if(part==5.)dk=max(smoothstep(.0,.5,sin(o.z*52.)),smoothstep(1.50,1.53,o.z));
     float w=0.;if(part<1.5){w=smoothstep(.17,.13,o.y+(nf-.5)*.03)*(sit?smoothstep(-.02,-.10,o.z):1.);
      if(sit)w=max(w,smoothstep(-.13,-.21,o.z+(nf-.5)*.03+ax*.45-(o.y-.76)*.36)*smoothstep(.50,.62,o.y)*smoothstep(1.24,1.12,o.y));
      else w=max(w,max(smoothstep(-.50,-.57,o.z+(nf-.5)*.03+ax*.45)*smoothstep(1.20,1.08,o.y)*smoothstep(.62,.72,o.y),smoothstep(.735,.69,o.y+(nf-.5)*.03)*step(.60,o.y)*smoothstep(.15,.09,ax)));}
     float e1=(nf-.5)*.035+(n3(o*8.+1.)-.5)*.10;if(pl)e1+=(n3(vec3(o.x*60.,o.y*46.,o.z*46.))-.5)*.045+(n3(o*4.3+7.)-.5)*.08;
     if(pl&&part<1.5){ // Plato: wit met een donker cypers zadel en een vlekje in de nek
      float pm,R0=smoothstep(-.03,.03,o.x+e1*.5); // R0: haar rechterkant
      if(sit){float l=smoothstep(-.03,.03,o.z-smoothstep(.55,1.,o.y)*.27+e1)*smoothstep(-.025,.025,o.y-.41+smoothstep(.30,.37,o.z)*.12+e1*.8)*smoothstep(1.15,1.09,o.y+e1);
       float bz=.27+(o.y-.42)*.44,r=smoothstep(-.03,.03,o.z+.09+smoothstep(.75,1.05,o.y)*.02+e1)*smoothstep(-.025,.025,o.y-.44+e1*.8);r*=smoothstep(.055,.105,abs(o.z-bz-.02+e1*.7)-smoothstep(.72,.40,o.y)*.09+smoothstep(.86,.98,o.y)*.14);r=max(r,smoothstep(-.02,.02,o.z-bz-.09+e1*.5)*smoothstep(-.025,.025,o.y-.24+e1*.8)*smoothstep(.95,.9,o.y));pm=mix(l,r,R0);}
      else{float l=smoothstep(-.03,.03,o.z+.10-smoothstep(.95,1.08,o.y)*.06+e1)*smoothstep(-.025,.025,o.y-.79+smoothstep(.28,.36,o.z)*.10+e1*.8);
       float bz=.22+(o.y-.74)*.55,r=smoothstep(-.03,.03,o.z+.26+e1)*smoothstep(-.025,.025,o.y-.78+e1*.8);r*=smoothstep(.055,.105,abs(o.z-bz-.02+e1*.7)-smoothstep(.95,.74,o.y)*.05+smoothstep(1.02,1.09,o.y)*.14);r=max(r,smoothstep(-.02,.02,o.z-bz-.09+e1*.5)*smoothstep(-.025,.025,o.y-.68+e1*.8));pm=mix(l,r,R0);}
      pm=max(pm,smoothstep(.12,.08,ax+e1*.5)*smoothstep(sit?.58:.60,sit?.63:.66,o.z));
      vec3 c2=sit?vec3(-.03,1.14,.03):vec3(-.03,1.12,-.36);pm=max(pm,smoothstep(.02,-.02,length((o-c2)*vec3(.95,.9,.85))-.165+e1*.6));w=1.-pm;dk*=.38;}
     if(cf){float w0=w;s/=1.14;f/=1.14;ax/=1.14;dk=f>.055&&s<.17?smoothstep(.0,.6,sin(ax*92.+1.9-s*4.))*smoothstep(.04,.08,f)*.8:0.;dk=max(dk,smoothstep(.2,.7,sin((f+s*.55)*62.+.6))*smoothstep(.115,.14,ax)*smoothstep(.17,.12,s)*.75);dk=max(dk,smoothstep(.3,.7,sin(t))*smoothstep(-.02,-.10,s)*.7);
      float g=f+.034;float mu=length(vec3(ax*.95,(g+.080)*1.05,(s-.225)*.8));w=max(smoothstep(.098,.080,mu+(nf-.5)*.012),max(w0,smoothstep(-.095,-.125,f+(nf-.5)*.015)*smoothstep(-.10,-.03,s+(nf-.5)*.03-ax*.4)));
      vec2 e=vec2(ax-.080,f-.012);e=vec2(.955*e.x+.296*e.y,-.296*e.x+.955*e.y)/vec2(.0292,.0245);float er=length(e);if(s>.10){w=max(w,smoothstep(1.75,1.35,er)*.62);dk*=smoothstep(1.3,1.7,er);}
      if(pl){float X=-o.x/1.14,q=e1*.30; // X loopt naar haar linkerkant
       float pm=smoothstep(-.006,.006,X-mix(.046,.010,smoothstep(-.025,.055,f))+q)*smoothstep(-.010,.010,f+.024+smoothstep(.095,.16,ax)*.050+q);
       pm=max(pm,smoothstep(-.008,.008,f-.128+max(0.,-X-.012)*.30+q)*step(X,.02));pm=max(pm,smoothstep(.04,.0,s-(f-.12)*.5+q)*smoothstep(-.01,.03,f+q));pm*=smoothstep(-.13,-.09,s+q);
       float k=smoothstep(.0,.95,sin(X*150.+sin(f*48.)*1.5+(w1-.45)*7.+.5))*(.55+.6*n3(o*21.))*smoothstep(.045,.07,f)*smoothstep(.085,.06,ax)*smoothstep(.0,.04,s);k=max(k,smoothstep(.012,.005,abs(f-.018+(ax-.11)*.22+q*.5))*smoothstep(.112,.135,ax)*.45);k=max(k,smoothstep(.011,.004,abs(f-.048+(ax-.09)*.25+q*.5))*smoothstep(.10,.13,ax)*.3);
       k=max(k,smoothstep(.25,.8,sin(ax*70.+s*20.+w1*6.))*smoothstep(.06,.0,s)*.7);dk=k*.80;
       w=1.-pm;w=max(w,min(w0,smoothstep(-.10,-.14,s)));w=max(w,smoothstep(.090,.075,mu));if(s>.10)w=max(w,smoothstep(1.6,1.25,er)*.10);}
      base=mix(mix(cB*(pl?1.22*(.78+.46*n3(o*vec3(62.,40.,40.))):1.)*(.98+.12*nf),sc,dk),wh,w);
      if(s>.10)base=mix(base,vec3(.13,.085,.06),smoothstep(pl?1.30+.25*step(0.,f-.012):1.24,pl?1.06:1.10,er));
      float ns=smoothstep(.024,.020,ax/max(.15,smoothstep(-.062,-.028,g)))*smoothstep(-.060,-.054,g)*smoothstep(-.016,-.022,g)*step(.243,s);base=mix(base,pl?vec3(.74,.47,.43)*(1.-.62*smoothstep(.0075,.004,length(vec2(ax-.0125,(g+.040)*1.4)))):vec3(.86,.50,.48),ns);gloss=mix(gloss,.42,ns);
      float ml=max(smoothstep(.0045,.0025,ax)*step(-.092,g)*step(g,-.056),smoothstep(.0055,.0025,abs(g+.090+.011*sin(ax*68.)))*step(ax,.046))*step(.205,s);if(pl)base=mix(base,vec3(.80,.47,.44),smoothstep(.026,.012,ax)*smoothstep(-.118,-.106,g)*step(g,-.093)*step(.2,s)*.8);base=mix(base,vec3(.30,.17,.14),ml*.85);
      float wd=smoothstep(.0052,.0035,length(vec2(fract(ax*62.)-.5,fract((g+ax*.2)*62.)-.5)/62.))*step(.026,ax)*step(ax,.074)*step(-.084,g)*step(g,-.044)*step(.205,s);base=mix(base,vec3(.45,.33,.26),wd*(pl?.08:.6));}
     else base=mix(mix(cB*(.95+.14*nf)*(pl&&part<1.5?.60+.36*n3(o*vec3(55.,34.,34.)):pl?.85:1.),sc,dk),wh,w);
     if(ft>.5){vec3 wv=vec3(.945,.93,.905)*mix(vec3(1.),pow(tW*2.,vec3(2.2)),.85)*(.93+.12*nf);float sp=sit?smoothstep(.10,.02,ax)*step(.0,o.z):smoothstep(.09,.02,ax)*step(1.,o.y);vec3 tb=tM*mix(.86,.42,sp);if(!cf&&o.z<(sit?.16:-.20))tb*=.62;if(cf)tb*=1.3;if(cf)tb*=mix(1.,.42,smoothstep(.10,.145,f)*smoothstep(.13,.07,ax));
      if(part==5.)base=tL*1.12;else if(part==2.)base=mix(tM*1.05,vec3(.86,.83,.79),smoothstep(.20,.26,vD.x)*.6);
      else{base=mix(tb,wv,smoothstep(.12,.88,w+(dot(tM,vec3(.33))-.33)*1.1*(1.-abs(w*2.-1.))));if(cf)base=mix(base,tF*mix(vec3(1.),tW*2.,.25),fm*smoothstep(.0,.05,s));}}
     else if(part==2.)base=mix(cB,sc,.35+.4*smoothstep(.12,.2,vD.x));}
    gloss=gloss>.4?gloss:.10;}
   if(pat>19.5&&pat<20.5){float cu=fbm(o*vec3(13.,17.,13.)),c2=n3(o*vec3(44.,60.,44.));bool fc=s>.02&&o.z<head0&&o.y>HPp.y-.22;base*=.86+.26*cu+.10*c2;if(!fc&&o.y>.42){vec3 qq=o*vec3(26.,34.,26.);float a0=n3(qq);N=normalize(N+(a0-vec3(n3(qq+vec3(.6,0.,0.)),n3(qq+vec3(0.,.6,0.)),n3(qq+vec3(0.,0.,.6))))*.35*near);ao*=.80+.35*cu;}if(fc)base=mix(base,vec3(.32,.24,.2),smoothstep(.215,.265,s));gloss=.03;}
   // aftekeningen
   float sk=o.x<0.?(o.z<0.?sock.x:sock.z):(o.z<0.?sock.y:sock.w);if(sk>0.&&pat<19.5){float m=smoothstep(sk+.02,sk-.02,o.y+(n3(o*vec3(13.,3.,13.))-.5)*.10+(nf-.5)*.03);base=mix(base,white,m);skin=max(skin,m);}
   if(hd&&pat<19.5){float w=0.;if(face>.5&&face<1.5)w=smoothstep(.040,.030,length(vec2(ax*(1.+.6*step(.165,s)),(s-.165)*.62))+(nf-.5)*.012);if(face>1.5){float ww=(face>2.5?.062:.026)+.008*sin(s*17.+seed)+.012*smoothstep(.1,.2,s)*(1.-smoothstep(.2,.32,s));w=smoothstep(ww+.006,ww-.006,ax+(nf-.5)*.010)*smoothstep(.07,.10,s)*smoothstep(face>2.5?.72:.60,face>2.5?.70:.55,s);}w*=smoothstep(-.005,.02,f);base=mix(base,white,w);skin=max(skin,w);
    // zachte snuit
    float mz=smoothstep(.555,.635,s+(nf-.5)*.02);vec3 mc=mix(mix(cB,vec3(.13,.11,.105),.72),vec3(.80,.60,.55),max(skinK,w));base=mix(base,mc,mz*.86);gloss=mix(gloss,.06,mz);
    float er=length(vec2((s-.185)*1.0,(f-.012)*1.15));base=mix(base,mix(base*.35,vec3(.09,.07,.06),.6),smoothstep(.040,.027,er)*step(.07,ax)*.85);}
   if(part==2.){if(!gl_FrontFacing){base=mix(cB*.45,vec3(.42,.30,.26),.35)*(.8+.4*nf);if(pat>21.5)base=mix(vec3(.80,.60,.53),vec3(.90,.82,.73),smoothstep(.16,.0,vD.x)*.35)*(.85+.2*nf);if(pat>21.5){float rim=vA.z,st=n3(vec3(o.x*150.,o.y*14.,o.z*60.));base=mix(base,vec3(.93,.88,.81),smoothstep(.45,.72,st)*smoothstep(.13,.02,vD.x)*.75);base=mix(base,mix(cB*1.25,vec3(.90,.86,.80),face>8.?.35:.2),smoothstep(.80,.95,rim+(nf-.5)*.12));if(ft>.5)base=tL*(.92+.16*st);}}}
   if(part!=2.&&!gl_FrontFacing&&shl<.01)base*=.3;if(pat>21.5&&part==2.&&!gl_FrontFacing)N=normalize(mix(-N,vec3(0.,1.,0.),.25));if(shl>0.){float nv=dot(N,V);if(nv<.15)N=normalize(N+V*(.15-nv));}
   // hoef
   if(o.y<.115&&part<.5&&pat<20.5){float lx=o.y-(.094+(o.z<0.?-.02:-.02)*smoothstep(0.,.1,o.z-(o.z<0.?-.6:.67)));float hm=smoothstep(.004,-.004,lx);vec3 hc=mix(cS,vec3(.62,.52,.40),step(.05,sk));if(pat>19.5){hm=smoothstep(.05,.035,o.y);hc=vec3(.16,.13,.11);}hc*=.80+.25*n3(vec3(atan(o.x*30.,1.)*9.,o.y*4.,o.z*40.))+.035*sin(o.y*330.);base=mix(base,hc,hm);sheen*=1.-hm;gloss=mix(gloss,.35,hm);}
   // fijne haartjes in de vacht
   if(detail>.5&&sheen>.01&&(pat<19.5||pat>20.5)){float lg=smoothstep(1.1,.85,o.y);vec3 q=mix(vec3(o.x*210.,(o.y+.41*o.z)*210.,(o.z-.41*o.y)*26.),vec3(o.x*210.,o.y*26.,o.z*210.),lg);float f1=n3(q),f2=n3(q*2.1+7.);base*=1.+((f1-.5)*.13+(f2-.5)*.12)*near;N=normalize(N+cross(N,T)*((f1-.5)*.16+(f2-.5)*.12)*near);}
   // water, zweet, schuim, modder
   float wt=clamp(wet+vD.z,0.,1.);float sw=clamp(sweat+vD.w,0.,1.);float swz=sw*smoothstep(.9,1.05,o.y)*(smoothstep(-.35,-.8,o.z)+smoothstep(.45,.75,o.z)*.6+.35);wt=max(wt,swz*.8);
   float st=n3(vec3(o.x*30.,o.y*3.,o.z*30.));base*=1.-.50*wt*(.75+.35*st);gloss+=wt*.5*(.5+st);rough=mix(rough,70.,wt);
   float la=smoothstep(.62,.75,fbm(o*vec3(9.,7.,9.)+3.)+swz*.42-.12)*swz;base=mix(base,vec3(.86,.84,.78),la*.55);
   float wgt=mix(.10,1.,smoothstep(1.45,.55,o.y))*(hd?.35:1.);float am=max(part==2.?0.:vD.x,dirt*wgt);if(am>.01){float k=fbm(o*vec3(8.,8.,8.)+seed)*.75+n3(o*34.)*.28;mudm=smoothstep(.02,.10,am*.92-k*.86+.03);float spk=smoothstep(.80,.84,n3(o*46.+seed))*smoothstep(.05,.3,am);mudm=max(mudm,spk);vec3 mc=mix(vec3(.25,.165,.095),vec3(.46,.355,.235),n3(o*7.+2.)*.7+n3(o*60.)*.3);mc*=1.-.35*wt;base=mix(base,mc,mudm);sheen*=1.-mudm;gloss=mix(gloss,.05+.4*wt,mudm);float b0=n3(o*42.);N=normalize(N+(b0-vec3(n3(o*42.+vec3(.6,0.,0.)),n3(o*42.+vec3(0.,.6,0.)),n3(o*42.+vec3(0.,0.,.6))))*.8*mudm);}
   if(vD.y<-.01){float du=clamp(-vD.y*1.15-.12+(fbm(o*vec3(7.,5.,7.)+seed)-.45)*.7,0.,1.);base=mix(base,mix(base,vec3(.66,.60,.51),.62),du);gloss*=1.-du*.85;sheen*=1.-du*.6;}
   if(vD.z<-.01){gloss+=-vD.z*.22;rough=mix(rough,46.,-vD.z);base*=1.+.05*-vD.z;}
   if(vD.y>.02){vec3 w=worley(o*70.);float fo=smoothstep(.05,.30,vD.y-w.x*.22+.1);base=mix(base,vec3(.97,.98,1.)*(.86+.2*(1.-w.x)),fo);N=normalize(N+(n3(o*80.)-.5)*.5*fo);gloss=mix(gloss,.4,fo);sheen*=1.-fo;ao=mix(ao,1.,fo*.5);}
  }
  vec3 lin=lin3(base);float nlr=dot(N,Ld),wrap=hair>.5?.35:.12*sheen,nl=max((nlr+wrap)/(1.+wrap),0.),sh=shad(vW+normalize(vN)*.015,max(dot(normalize(vN),Ld),0.));
  vec3 H=normalize(Ld+V);float nh=max(dot(N,H),0.);float th=dot(T,H),ani=pow(max(1.-th*th,0.),rough*.9);float spec=mix(pow(nh,rough),ani*smoothstep(-.1,.4,nlr)*nh,hair>.5?1.:sheen*.65);
  vec3 sc=mix(vec3(1.),lin/(max(max(lin.r,lin.g),lin.b)+.02),.6);
  float gao=mix(.62,1.,smoothstep(0.,.9,vW.y));vec3 am=hemi(N)*.92*ao*ao*gao;
  vec3 c=lin*(am+sunC()*nl*mix(1.,ao,.5)*(.03+.97*sh));c+=sunC()*spec*sc*gloss*sh*ao;
  float fr=pow(1.-max(dot(N,V),0.),4.);c+=hemi(reflect(-V,N))*(fr*(.07+gloss*.3)+gloss*.035)*ao*(hair>.5?.4:1.);
  c+=lin*sunC()*pow(max(dot(-V,Ld),0.),4.)*fr*.5*sh;
  gl_FragColor=vec4(finish(c,vW),1.);}`;
 const pr=R.prog(vs,fs),dp=R.prog(vsH+`void main(){gl_Position=VP*vec4(place(),1.);}`,R.P+`void main(){vec4 e=fract(gl_FragCoord.z*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`);
 const AN=['p','n','o','a','bi','bw','d'],at=p=>Object.fromEntries(AN.map(k=>[k,gl.getAttribLocation(p,k)])),un=p=>{const o={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');o[k]=gl.getUniformLocation(p,k)}return o};
 const HG=R.HG={pr,dp,A:at(pr),U:un(pr),DA:at(dp),DU:un(dp),cache:{}};
 const vb=(d,t,dyn)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new t(d),dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);return b};
 HG.buf=(g,idx)=>({p:vb(g.p,Float32Array),n:vb(g.n,Float32Array),o:vb(g.o,Float32Array),a:vb(g.a,Uint8Array),bi:vb(g.bi,Uint8Array),bw:vb(g.bw,Uint8Array),d:g.d?vb(g.d,Float32Array):null,i:(()=>{if(!idx)return null;const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);return b})(),k:idx?idx.length:g.p.length/3});
 HG.vb=vb;
 const setA=(A,b)=>{const f=(k,n,t,norm)=>{const l=A[k];if(l<0||l===undefined)return;if(!b[k]){gl.disableVertexAttribArray(l);gl.vertexAttrib4f(l,0,0,0,0);return}gl.bindBuffer(gl.ARRAY_BUFFER,b[k]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,t,norm,0,0)};
  f('p',3,gl.FLOAT,false);f('n',3,gl.FLOAT,false);f('o',3,gl.FLOAT,false);f('a',4,gl.UNSIGNED_BYTE,true);f('bi',4,gl.UNSIGNED_BYTE,false);f('bw',4,gl.UNSIGNED_BYTE,true);f('d',4,gl.FLOAT,false);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i)};
 const go=(b,cnt)=>gl.drawElements(gl.TRIANGLES,cnt||b.k,gl.UNSIGNED_SHORT,0);
 R.skinPass=(list,depth,VP,e,tex,LVP,smT)=>{const p=depth?dp:pr,U=depth?HG.DU:HG.U,A=depth?HG.DA:HG.A;if(!list.length)return;for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);gl.useProgram(p);const u1=(k,v)=>U[k]&&gl.uniform1f(U[k],v),u3=(k,v)=>U[k]&&gl.uniform3fv(U[k],v);
  gl.uniformMatrix4fv(U.VP,false,VP);u1('tm',performance.now()/1000%600);
  if(!depth){u3('L',V3.n(e.L));u3('sky',e.sky);u3('gnd',e.gnd);u3('fogC',e.fog);u1('amb',e.amb||1);u3('eye',R.eye);u1('fogN',e.fogN);u1('fogF',e.fogF);u1('shadowOn',R.shadows?1:0);u1('detail',R.detail?1:0);u1('sunI',e.sunI??1);u1('smT',smT);gl.uniformMatrix4fv(U.LVP,false,LVP);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.SM,0)}
  const cq=[];for(const d of list){if(depth?d.dist>32:d.hide)continue;const m=d.mod;if(m.cv&&!depth){cq.push(d);continue}gl.uniform4fv(U.B,d.bones);u3('sway',d.sway);u1('breath',d.breath);
   if(!depth){const c=m.look;u3('cB',c.B);u3('cM',c.M);u3('cH',c.H);u3('cS',c.S);u3('HPp',m.rig.HP);u3('HDd',m.rig.HD);u3('HFd',m.rig.HF);u1('head0',m.rig.HP[2]+.1);u1('pat',c.pat);u1('seed',c.seed);u1('face',c.face);u1('rb',c.rb);u1('pts',c.pts);u1('skinK',c.pink);gl.uniform4fv(U.sock,c.sock);u1('dirt',d.dirt);u1('wet',d.wet);u1('sweat',d.sweat);const t1=c.face>8&&HG.ft;u1('ft',t1?1:0);u1('lid',d.lid||0);if(U.FT){gl.uniform1i(U.FT,1);if(t1){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,HG.tx);gl.activeTexture(gl.TEXTURE0)}}}
   const lo=depth?true:d.far;u1('hair',0);u1('shl',0);let b=lo&&m.lo?m.lo:m.hi;if(!depth&&m.paint)b={...m.hi,d:m.paint};setA(A,b);go(b);if(m.ex&&(!lo||!m.lo||d.dist<16)){setA(A,m.ex);go(m.ex)}
   if(m.fur&&!depth&&R.detail&&d.dist<5.5){const n=d.dist<2.6?10:6;for(let k=1;k<=n;k++){u1('shl',k/n);setA(A,m.hi);go(m.hi);if(m.rk){setA(A,m.ex);go(m.ex)}}u1('shl',0)}
   if(m.hair&&(!depth||d.dist<30)){u1('hair',1);u1('tang',d.tang||0);if(d.hd!==undefined)u1('dirt',d.hd);setA(A,m.hair);go(m.hair,lo&&!depth&&d.dist>14?Math.floor(m.hair.k*.55/36)*36:0)}}
  for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);if(cq.length)R.catPass(cq,VP,e,tex,LVP,smT)};
 // Plato's huid
 HG.ft=0;HG.skin=()=>{if(HG.tx||typeof CAT_SKIN==='undefined')return;HG.tx=gl.createTexture();const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,HG.tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.activeTexture(gl.TEXTURE0);HG.ft=1};im.src=CAT_SKIN};
 return HG}
/* ---------- paard bouwen ---------- */
function smoothN(P,N){}
function hairCard(g,path,nrm,wid,rnd,part,Wf,ao=255,flex=1,u0=0){ // path: punten van wortel tot punt; nrm: buitenkant
 const n=path.length,base=[];for(let i=0;i<n;i++){const t=V3.n(V3.s(path[Math.min(n-1,i+1)],path[Math.max(0,i-1)])),N=V3.n(nrm[i]),sd=V3.n(V3.x(t,N)),v=i/(n-1),w=wid*(1-.35*v*v)*.5,W=Wf(path[i],i,v);
  for(const s of [-1,1])base.push(g.v(V3.a(path[i],V3.k(sd,s*w)),V3.n(V3.a(N,V3.k(sd,s*.45))),part,W,[s<0?0:1,v,rnd,flex*v],ao,path[i]))}
 for(let i=0;i<n-1;i++){const a=i*2;g.i.push(base[a],base[a+1],base[a+3],base[a],base[a+3],base[a+2])}}
function buildSkinned(R,h,rk,px){const HG=horseGL(R),r=RIGS[rk],alp=rk!=='horse',cat=rk==='cat'||rk==='cats',pet=rk==='dog'||cat,B=BREEDS[h.b],C=COATS[h.coat]||COATS.bruin,uni=B.k==='eenhoorn',donkey=B.k==='ezel',s=rk==='dog'?{leg:.80,girth:1.12,bone:1.12,neck:1.12,len:.95,head:1.16}:rk==='cat'||rk==='cats'?{leg:1,girth:1,bone:1,neck:1,len:1,head:1}:alp?{leg:1,girth:1,bone:1,neck:1,len:1,head:1}:shapeOf(h),wf=warper(r,s);
 const J={};for(const k of ['N1','N2','HP','HJ','S','E','K','F','G','H','T','C','P','GH','dock'])J[k]=wf(r[k]);
 const seed=((h.id||7)*1.618)%37+1,rnd=(a,b=0)=>hash3(seed*.31+a*1.7,b*2.3+.7,a*.13+b*.9);
 const mesh=lod=>{const D=skinData(rk,lod),key=rk+lod;if(!HG.cache[key]){const g={p:[],n:[],o:[],a:[],bi:[],bw:[]};D.P.forEach((p,i)=>{g.o.push(...p);g.n.push(...D.N[i]);g.a.push(D.A[i],0,0,0);const W=D.W[i];for(let k=0;k<4;k++){g.bi.push(W[k]?W[k][0]:0);g.bw.push(W[k]?Math.round(W[k][1]*255):0)}});HG.cache[key]=HG.buf({p:[0,0,0],...g,d:null},D.I)}
  const wp=new Float32Array(D.P.length*3);D.P.forEach((p,i)=>{const q=wf(p);wp[i*3]=q[0];wp[i*3+1]=q[1];wp[i*3+2]=q[2]});return {...HG.cache[key],p:HG.vb(wp,Float32Array),wp}};
 const hi=mesh('hi'),lo=mesh('lo'),D=skinData(rk,'hi');
 const ex=new SGeo(),hd=[[3,1]],hs0=r.hs||1,HH=(a,f,x=0)=>{a*=hs0;f*=hs0;x*=hs0;const q=V3.a(r.HP,V3.a(V3.k(r.HD,a),V3.k(r.HF,f)));q[0]=x;return q};
 const addW=(geo,m,part,W,ao,dd)=>{for(let i=0;i<geo.p.length;i+=3){const p=[geo.p[i],geo.p[i+1],geo.p[i+2]],n=[geo.n[i],geo.n[i+1],geo.n[i+2]],o=M4.xp(m,p);ex.i.push(ex.v(wf(o),V3.n(M4.xd(m,n)),part,typeof W==='function'?W(o):W,dd?dd(p):[0,0,0,0],ao||255,o))}};
 // ogen
 for(const sg of [-1,1]){const e=HH(r.eye[0],r.eye[1],sg*r.eye[2]);const er=r.eye[3]*hs0,eg=gEll(er,er,er,[0,0,0],cat?64:14);
  if(cat){const P=[],N=[],inn=i=>{const p=[eg.p[i],eg.p[i+1],eg.p[i+2]],x=sg*p[0]/hs0+r.eye[2]-.080,f=V3.d(p,r.HF)/hs0+r.eye[1]-.012;return V3.d(p,r.HD)>0&&Math.hypot((.955*x+.296*f)/.0292,(-.296*x+.955*f)/.0245)<1.6};for(let i=0;i<eg.p.length;i+=9)if(inn(i)&&inn(i+3)&&inn(i+6))for(let j=0;j<9;j++){P.push(eg.p[i+j]);N.push(eg.n[i+j])}eg.p=P;eg.n=N}
  addW(eg,M4.T(...e),1,hd,255,p=>{const q=V3.k(p,1/er),fd=V3.n(V3.a(V3.k(r.HD,cat?.84:.62),[sg*(cat?.54:.78),0,0])),sd=V3.n(V3.x(r.HF,fd));return [V3.d(q,r.HD),V3.d(q,fd),V3.d(q,sd),V3.d(q,r.HF)]})}
 // oren: gebogen blad met een open voorkant
 const eL=donkey?.36:cat?.232:alp?.15:.17,eW=donkey?.05:cat?.116:alp?.034:.037;
 if(rk==='dog')for(const sg of [-1,1]){const e0=HH(r.ear[0],r.ear[1],sg*r.ear[2]),b=sg<0?20:21,nu=8,nv=10,ids=[];for(let j=0;j<=nv;j++){const v=j/nv,w=.088*Math.pow(Math.sin(Math.PI*Math.min(1,.05+v*.91)),.62),out=.055*Math.sin(Math.min(1,v*2.2)*1.57),dn=.045*Math.sin(Math.min(1,v*3)*3.14)-Math.max(0,v-.14)*.36;for(let i=0;i<=nu;i++){const a=(i/nu-.5)*2,o=[e0[0]+sg*(out+.02*(1-a*a)),e0[1]+dn,e0[2]+a*w-.02-.03*v];ids.push(ex.v(wf(o),V3.n([sg*(1-.3*Math.abs(a)),.25,a*.6]),2,[[b,cl01(v*2.5)],[3,1-cl01(v*2.5)]],[v*.17,0,0,0],Math.round(170+80*v),o))}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,q=[ids[a],ids[a+1],ids[a+nu+2],ids[a+nu+1]];sg<0?ex.i.push(q[0],q[2],q[1],q[0],q[3],q[2]):ex.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}}
 else for(const sg of [-1,1]){const e0=HH(r.ear[0],r.ear[1],sg*r.ear[2]),b=sg<0?20:21,nu=10,nv=9,ids=[];
  for(let j=0;j<=nv;j++){const v=j/nv,w=cat?eW*Math.pow(1-v*v*v,.60)*(1-.42*v)+.001:eW*Math.pow(Math.sin(Math.PI*Math.min(1,.20+v*.80)),.75)*(1-.15*v)+(j===nv?.0015:0),cz=.02*v*v*(donkey?1.6:1);for(let i=0;i<=nu;i++){const a=(i/nu-.5)*2*(cat?1.95-.75*v:2.35-.9*v),x=Math.sin(a)*w,z=Math.cos(a)*w*.8+cz-.01,inx=cat?sg*.050*v-sg*Math.max(0,sg*x)*.0:-sg*.030*v*v*(alp?1.8:1);
    const o=[e0[0]+x*.9+sg*.02*v+inx,e0[1]-(cat?.045+Math.max(0,sg*x)*.30*(1-v):.012)+v*eL,e0[2]+z*(cat?.75:1)+(cat?.03-.05*v-Math.max(0,sg*x)*-.10:.005)];ids.push(ex.v(wf(o),V3.n([Math.sin(a),.15,Math.cos(a)]),2,[[b,cl01(.35+v*3)],[3,1-cl01(.35+v*3)]],[v*eL/(donkey?2:1),0,0,0],cat?Math.round(lp(120,235,cl01(v*1.3))*lp(.72,1,Math.pow(Math.abs(i/nu-.5)*2,1.5))+15):Math.round(140+115*cl01(v*2.5)),o));if(cat)ex.a[ex.a.length-1]=Math.round(i/nu*255),ex.a[ex.a.length-2]=Math.round(Math.max(Math.abs(i/nu-.5)*2,(v-.75)*4)*255)}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,q=[ids[a],ids[a+1],ids[a+nu+2],ids[a+nu+1]];ex.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}}
 const near=(p,flt)=>{let bd=1e9,b=-1;for(let k=0;k<flt.length;k++){const q=D.P[flt[k]],d=(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2;if(d<bd){bd=d;b=flt[k]}}return b};
 const nkSet=[],hdSet=[];D.P.forEach((p,i)=>{if(p[2]<r.N1[2]+.35&&p[1]>r.N1[1]-.15&&i%2===0)nkSet.push(i);if(p[2]<r.HP[2]+.12&&p[1]>r.HP[1]-.62)hdSet.push(i)});
 const push=(p,set,off)=>{const i=near(p,set),q=D.P[i],n=D.N[i],d=V3.d(V3.s(p,q),n);return d<off?[V3.a(p,V3.k(n,off-d)),n]:[p,n]};
 // hoorn
 if(uni){const g=gCyl(.034,.002,0,.52,[1,1,1],16,false);addW(g,M4.ch(M4.T(...HH(.11,.055)),M4.RX(-.95)),3,hd,255,p=>[p[1]/.52,Math.atan2(p[2],p[0])/6.283,0,0])}
 // halster: strakke banden die het hoofd volgen
 if(!uni&&!alp&&h.age>=1&&!h.noHalter){const band=(pts,w,closed,off=.006)=>{const P2=pts.map(p=>push(p,hdSet,off)),n=P2.length;for(let i=0;i<n-(closed?0:1);i++){const a=P2[i],b=P2[(i+1)%n],t=V3.n(V3.s(b[0],a[0])),q=[];for(const [pp,nn] of [a,b]){const sd=V3.n(V3.x(t,nn));q.push([V3.a(pp,V3.k(sd,w/2)),nn],[V3.a(pp,V3.k(sd,-w/2)),nn])}
     const add=(p,n,u)=>ex.i.push(ex.v(wf(p),V3.n(n),4,hd,[u,0,0,0],255,p));[[0,0],[1,0],[3,1],[0,0],[3,1],[2,1]].forEach(([k,u])=>add(V3.a(q[k][0],V3.k(q[k][1],.004)),q[k][1],(i+u)*.02));
     for(const [k1,k2,sg] of [[0,2,1],[1,3,-1]]){const sd=V3.k(V3.n(V3.s(q[0][0],q[1][0])),sg),A=q[k1],B=q[k2],o=x=>V3.a(x[0],V3.k(x[1],.004)),i2=x=>V3.a(x[0],V3.k(x[1],-.008));[o(A),i2(A),i2(B),o(A),i2(B),o(B)].forEach(p=>add(p,sd,0))}}};
  const ring=(s0,tilt,lat,fr,bk,n=28)=>Array.from({length:n},(_,i)=>{const a=i/n*6.2832,c=Math.cos(a),x=Math.sin(a)*lat;return HH(s0+tilt*c,c>0?c*fr:c*bk,x)});
  band(ring(.44,.02,.062,.064,.118),.026,true);
  for(const sg of [-1,1]){band([[.44,-.02,.062],[.38,-.05,.07],[.30,-.075,.085],[.22,-.085,.10],[.14,-.075,.105],[.06,-.05,.10]].map(([a,f,x])=>HH(a,f,sg*x)),.024,false);
   const rg=push(HH(.44,-.03,sg*.066),hdSet,.012);addW(gEll(.017,.017,.017,[1,1,1],10),M4.T(...rg[0]),6,hd)}
  band([[.06,-.05,-1],[.015,-.03,-.96],[-.03,.0,-.75],[-.055,.03,-.35],[-.06,.035,0],[-.055,.03,.35],[-.03,.0,.75],[.015,-.03,.96],[.06,-.05,1]].map(([a,f,x])=>HH(a-.02,f,x*.10)),.024,false,.012);
  band([[.13,-.07,-1.0],[.155,-.13,-.85],[.17,-.19,-.5],[.175,-.215,0],[.17,-.19,.5],[.155,-.13,.85],[.13,-.07,1.0]].map(([a,f,x])=>HH(a,f,x*.10)),.020,false,.008)}
 const seg=pet?.165:alp?.03:.165;var tb=(d)=>{const t=Math.min(5,Math.max(0,d/seg)),i=Math.min(4,Math.floor(t));return [[22+i,1-(t-i)],[23+i,t-i]]};
 // staartwortel
 if((!alp||pet)&&!r.still){ const dL=cat?.99:rk==='dog'?.62:donkey?.50:.30,dr=cat?.064:rk==='dog'?.050:donkey?.030:.036;{const n=cat?22:8,m=cat?12:8,ids=[];for(let j=0;j<=n;j++){const v=j/n;for(let i=0;i<=m;i++){const a=i/m*6.2832,rr=dr*(cat?(1.05-.18*v)*Math.sqrt(Math.max(.0,1-Math.pow(Math.max(0,(v-.93)/.07),2))):1-.55*v),o=[r.dock[0]+Math.cos(a)*rr,r.dock[1]-v*dL,r.dock[2]+Math.sin(a)*rr];ids.push(ex.v(V3.a(J.dock,V3.s(o,r.dock)),[Math.cos(a),0,Math.sin(a)],5,tb(v*dL),[0,0,0,0],220,pet?[o[0]*.5,1.18+(cat?Math.sin(a)*rr:0),.80+v*.8]:[o[0],1.4,.8]))}}
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i;ex.i.push(ids[a],ids[a+1],ids[a+m+2],ids[a],ids[a+m+2],ids[a+m+1])}}}
 if(r.still){ // staart om de pootjes gekruld
  const mir=px&&px.plato?-1:1,K=[[.03,.15,.50],[.17,.085,.58],[.315,.062,.46],[.372,.060,.22],[.355,.058,-.02],[.285,.058,-.22],[.165,.058,-.365],[.03,.060,-.425]].map(p=>[p[0]*mir,p[1],p[2]]),n=34,m=12,ids=[],pt=t=>{const x=t*(K.length-1),i=Math.min(K.length-2,Math.floor(x)),f=x-i,g=k=>K[Math.max(0,Math.min(K.length-1,k))];return [0,1,2].map(c=>{const a=g(i-1)[c],b=g(i)[c],d=g(i+1)[c],e=g(i+2)[c];return .5*(2*b+(d-a)*f+(2*a-5*b+4*d-e)*f*f+(3*b-a-3*d+e)*f*f*f)})};
  for(let j=0;j<=n;j++){const v=j/n,c=pt(v),t=V3.n(V3.s(pt(Math.min(1,v+.01)),pt(Math.max(0,v-.01)))),sd=V3.n(V3.x([0,1,0],t)),up=V3.x(t,sd),rr=.068*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(v-.94)/.06),2)));for(let i=0;i<=m;i++){const a=i/m*6.2832,nn=V3.a(V3.k(sd,Math.cos(a)),V3.k(up,Math.sin(a)));ids.push(ex.v(V3.a(c,V3.k(nn,rr)),nn,5,[[0,1]],[0,0,0,0],Math.round(175+70*Math.max(0,nn[1])),[Math.cos(a)*rr,1.18+Math.sin(a)*rr,.80+v*.8]))}}
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i;ex.i.push(ids[a],ids[a+1],ids[a+m+2],ids[a],ids[a+m+2],ids[a+m+1])}}
 if(cat)for(const sg of [-1,1])for(let k=0;k<13;k++){ // snorharen
  const br=k>9,p0=br?HH(.165,.055,sg*(.052+.010*(k-10))):HH(.222+.012*(k%3),-.090-.010*(k%4),sg*(.068+.004*(k%2))),L=br?.075+.03*rnd(k,81):.25+.13*rnd(k,81),el=br?1.6-.3*(k-10):.24-.085*k+.12*rnd(k,82),bk=br?-.5:-.12-.13*(k%3),pp=[];for(let i=0;i<=5;i++){const v=i/5;pp.push(V3.a(p0,V3.a([sg*L*v,0,0],V3.a(V3.k(r.HF,L*(el*v-.28*v*v)),V3.k(r.HD,L*(bk*v+.10*v))))))}
  for(let i=0;i<5;i++){const w=v=>.0013*(1-.75*v),a=pp[i],b=pp[i+1],q=(p,h)=>ex.v(V3.a(p,V3.k(r.HF,h)),V3.n([0,.8,-.6]),4,hd,[0,0,0,0],255,HH(.24,-.06)),A=q(a,w(i/5)),B2=q(a,-w(i/5)),C2=q(b,-w((i+1)/5)),D2=q(b,w((i+1)/5));ex.i.push(A,B2,C2,A,C2,D2)}}
 // haar
 const whiteLeg=l=>{const k=(h.mk||{legs:0}).legs,n=C[3];return n==='pinto'||['Clydesdale','Tinker'].includes(B.n)||(l===0&&k>=3)||(l===1&&k>=1)||(l===2&&k>=2)||(l===3&&k>=3)};
 const hg=new SGeo(),cards=[];
 if(!alp){const cr=D.P.map((p,i)=>i).filter(i=>Math.abs(D.P[i][0])<1e-3&&D.N[i][1]>.15&&D.P[i][2]<-.50&&D.P[i][2]>-1.36&&D.P[i][1]>1.7).sort((a,b)=>D.P[b][2]-D.P[a][2]).map(i=>D.P[i]);
  const crest=t=>{const x=t*(cr.length-1),i=Math.min(cr.length-2,Math.floor(x));return V3.l(cr[i],cr[i+1],x-i)};
  const thick=B.f?1.35:1,foal=h.age<1,mL=foal?.10:donkey?.085:(B.f?.52:B.n==='Eenhoorn'?.50:B.k==='pony'?.40:.32),up=foal||donkey||C[3]==='fjord',nM=up?70:Math.round(62*thick);
  for(let L=0;L<(up?2:3);L++)for(let k=0;k<nM;k++){const t=cl01((k+rnd(k,L)*.9)/nM),p0=crest(t),q=rnd(k,L+5),flip=!up&&rnd(k,31+L)<.07?-1:1;
   if(up){const lx=(q-.5)*.05,len=(C[3]==='fjord'&&!foal?.12:mL)*(.75+.35*q)*ss(-.03,.12,t)*(1-.35*ss(.9,1,t)),pth=[],nr=[];for(let i=0;i<4;i++){const v=i/3;pth.push([p0[0]+lx*.5+lx*v*.9,p0[1]-.015+v*len*.93,p0[2]+.02*v-len*.25*v]);nr.push([L?1:-1,0,.2])}cards.push([pth,nr,.075,rnd(k,L+9),7,null,.25]);continue}
   const len=mL*(.72+.45*q)*ss(-.12,.22,t)*(1-.18*ss(.8,1,t)),n=8,pth=[],nr=[];let p=V3.a(p0,[(rnd(k,L+2)-.5)*.02,-.006,0]),d=V3.n([flip*(.85-.12*L),.20+.08*L,(rnd(k,L+3)-.5)*.35]);
   for(let i=0;i<n;i++){const [pp,nn]=push(p,nkSet,.007+L*.008+.004*q);p=pp;pth.push(p);nr.push(V3.n(V3.a(nn,[flip*.25,.1,0])));d=V3.n(V3.a(d,[-flip*.10,-.62,.05+(rnd(k,i)-.5)*.22]));const tn=V3.s(d,V3.k(nn,Math.min(0,V3.d(d,nn))));p=V3.a(p,V3.k(V3.n(tn),len/(n-1)))}
   cards.push([pth,nr,.062,rnd(k,L+9),7,null,1])}
  // maantop
  if(!donkey&&!foal){const n0=C[3]==='fjord'?16:22;for(let k=0;k<n0;k++){const q=rnd(k,41),x0=(rnd(k,42)-.5)*.075,len=(B.f?.34:.26)*(.65+.5*q),pth=[],nr=[];let p=HH(-.05+.045*rnd(k,43),.055,x0),d=V3.n([x0*3,.05,-.9]);for(let i=0;i<7;i++){const [pp,nn]=push(p,hdSet,.008+.012*rnd(k,44));p=pp;pth.push(p);nr.push(V3.n(V3.a(nn,[x0*3,0,0])));d=V3.n(V3.a(d,[x0*1.0+(rnd(k,46)-.5)*.10,-.75,.02]));const tn=V3.s(d,V3.k(nn,Math.min(0,V3.d(d,nn))));p=V3.a(p,V3.k(V3.n(tn),len/6))}cards.push([pth,nr,.05,rnd(k,45),7,'head',.6])}}
  // staart
  const nT=donkey?16:foal?22:Math.round(74*thick);for(let k=0;k<nT;k++){const q=rnd(k,51),a=rnd(k,52)*6.2832,st=donkey?.36+.12*q:q*q*(foal?.12:.27),len=donkey?.26:foal?.24:(1.02-st)*(.80+.25*rnd(k,53))*(B.f?1.06:1),pth=[],nr=[],n=9;for(let i=0;i<n;i++){const v=i/(n-1),dd=st+len*v,fl=(donkey?.03:.028+.055*Math.sin(Math.PI*Math.min(1,v*.85))*(.5+.7*rnd(k,54)));pth.push([J.dock[0]+Math.cos(a)*fl*.95,J.dock[1]-dd,J.dock[2]+Math.sin(a)*fl*.75+.01]);nr.push([Math.cos(a),0,Math.sin(a)])}cards.push([pth,nr,foal?.05:.062,rnd(k,55),7,'tail',.55])}
  // behang aan de benen
  if(B.f&&h.age>=1)for(const sg of [-1,1])for(const [F,G,hind] of [[r.F,r.G,0],[r.P,r.GH,1]])for(let k=0;k<30;k++){const a=(k/30)*6.2832,q=rnd(k,61+hind+sg),c=Math.cos(a),sn=Math.sin(a),bk=.5+.5*sn,pth=[],nr=[],y0=F[1]+.02+.12*bk*q,len=.13+.10*bk*q+.05*bk;for(let i=0;i<5;i++){const v=i/4,rr=.045+.045*v+.035*bk*v;pth.push([sg*F[0]+c*rr,y0-len*v,F[2]-.045*v*(1-bk*.5)-.01+sn*rr]);nr.push([c,.2,sn])}cards.push([pth,nr,.05,rnd(k,65),10,'leg',.2,(hind?2:0)+(sg>0?1:0)])}
  }
 if(rk==='dog'){for(let k=0;k<58;k++){const q=rnd(k,51),a=rnd(k,52)*6.2832,st=.04+.56*q,len=.20+.16*Math.sin(Math.PI*q)+.06*rnd(k,53),pth=[],nr=[];for(let i=0;i<5;i++){const v=i/4,fl=.02+.10*v*(.6+.6*rnd(k,54));pth.push([J.dock[0]+Math.cos(a)*fl,J.dock[1]-st-len*v,J.dock[2]+Math.sin(a)*fl]);nr.push([Math.cos(a),.1,Math.sin(a)])}cards.push([pth,nr,.07,rnd(k,55),7,'tail',.12])}
  const bs=[];D.P.forEach((p,i)=>{if(p[1]>.8&&p[2]<.1&&p[2]>-.85&&p[1]<1.50&&Math.abs(p[0])<.15&&D.N[i][2]<-.25)bs.push(i)});for(let k=0;k<0;k++){const i=bs[Math.floor(rnd(k,71)*.999*bs.length)],p0=D.P[i],n0=D.N[i],pth=[],nr=[];let p=V3.a(p0,V3.k(n0,-.004)),d=V3.n([n0[0]*.8,-.75,n0[2]*.55]);for(let j=0;j<4;j++){pth.push(p);nr.push(V3.n(V3.a(n0,[0,.2,0])));p=V3.a(p,V3.k(d,.030+.016*rnd(k,72)));d=V3.n(V3.a(d,[-n0[0]*.25,-.15,-n0[2]*.15]))}cards.push([pth,nr,.030,rnd(k,73),7,null,.05])}}
 // haar in willekeurige volgorde, zodat ver weg de helft genoeg is
  cards.map((c,i)=>[c,hash3(i,3,7)]).sort((a,b)=>a[1]-b[1]).forEach(([c])=>{const [pth,nr,w,rr,part,kind,fx,lg]=c;if(kind==='tail'){hairCard(hg,pth,nr,w,rr,part,p=>tb(J.dock[1]-p[1]),235,fx)}
   else{const pre=hg.p.length;hairCard(hg,pth,nr,w,rr,part,kind==='head'?()=>hd:p=>rigW(r,p),kind==='leg'?225:250,fx);for(let i=pre;i<hg.p.length;i+=3){const q=wf([hg.p[i],hg.p[i+1],hg.p[i+2]]);hg.p[i]=q[0];hg.p[i+1]=q[1];hg.p[i+2]=q[2]}}
   if(kind==='leg'){for(let i=hg.a.length-pth.length*8;i<hg.a.length;i+=4)hg.a[i+2]=whiteLeg(lg)?255:0}})
 const mk=h.mk||{face:0,legs:0},hs=i=>.20+.34*hash3(seed,i,2.2),pn=C[3],dark=rgb(C[2])[0]<.2,cb=rgb(C[1]);
 const sock=alp||uni||donkey?[0,0,0,0]:[mk.legs>=3?hs(1):0,mk.legs>=1?hs(2):0,mk.legs>=2?hs(3):0,mk.legs>=3?hs(4):0];if(pn==='pinto')sock.fill(.45);
 const pat=rk==='dog'?21:rk==='cat'?22:rk==='cats'?23:alp?20:({pinto:1,spots:2,blanket:3,dapple:4,roan:5,dorsal:6,shine:7,fjord:8,donkey:9,unicorn:10}[pn]||0);
 const M=pet?px.M:pn==='fjord'?[.93,.89,.78]:rgb(C[2]);
 const look={B:pet?px.B:cb,M,H:rgb(h.halter||'#8a2f24'),S:uni?[.93,.74,.32]:[.17,.135,.11],pat,seed,face:alp||donkey||uni?0:mk.face||0,sock,rb:uni?1:0,pts:!alp&&!donkey&&!uni&&dark&&cb[0]>.2&&pn!=='spots'&&pn!=='pinto'?1:0,pink:uni?.8:/cremello|isabel/.test(h.coat)?.6:pn==='pinto'||pn==='spots'?.35:0};
 const sc=pet?px.sc:alp?1:B.sc*(h.age<1?.60:h.age<3?.87:1);
 return {rk,rig:r,J,hi,lo,ex:HG.buf(ex,ex.i),hair:hg.i.length?HG.buf(hg,hg.i):null,look,wf,sc,w:horseWeight(h),donkey,alpaca:alp,seed,dirt:h.dirt||0,sweat:(h.sweat||0)/100,wet:0,
  fur:cat,seatDy:wf([0,r.seat,-.12])[1]-r.seat,gx:1+(s.girth-1)*.8,an:{},at(p){return wf(p)},hd:(a,f,x=0)=>wf(HH(a,f,x))}}
function buildPet(R,k,plato){if(plato&&k==='cat'&&typeof CATP_MESH!=='undefined')return buildPlato(R);const o=(w,sc,B,H)=>buildSkinned(R,{id:k==='dog'?5:9,b:BI('Alpaca'),coat:'alpaca',age:4,halter:H},w,{B,M:[.94,.92,.87],sc,plato});if(k==='dog')return o('dog',.42,[.60,.27,.10],'#b3302a');
 const c=plato?[.335,.285,.235]:[.80,.53,.27],z=plato?.262:.25,m=o('cat',z,c,'#f6f3ea');m.sitM=o('cats',z,c,'#f6f3ea');if(plato){m.look.face=m.sitM.look.face=9;horseGL(R).skin()}return m}
function buildHorse(R,h){return buildSkinned(R,h,'horse')}
function buildAlpaca(R,h){return typeof ALPACA_MESH==='undefined'?buildSkinned(R,h,'horse'):buildSkinned(R,h,'alpaca')}
/* ---------- beweging ---------- */
// fase per been, deel van de pas dat de hoef op de grond staat, hefhoogte voor/achter, langste pas
const GAIT={walk:{LH:0,LF:.25,RH:.5,RF:.75,d:.62,lf:.10,lh:.075,D:1.5},trot:{LH:0,RF:.02,RH:.5,LF:.52,d:.42,lf:.24,lh:.17,D:2.3},canter:{LH:0,RH:.27,LF:.30,RF:.56,d:.36,lf:.27,lh:.20,D:3},gallop:{LH:0,RH:.11,LF:.40,RF:.53,d:.25,lf:.32,lh:.26,D:4}};
const thOf=(y,z)=>Math.atan2(z,y),rot2=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
function legIK(j,front,tgt,aU,foot){ // alles in het yz-vlak; geeft hoeken van de vier botten en plek van de gewrichten
 const [S,E,K,F]=j,u=rot2([E[1]-S[1],E[2]-S[2]],aU),e=[S[1]+u[0],S[2]+u[1]],l1=Math.hypot(K[1]-E[1],K[2]-E[2]),l2=Math.hypot(F[1]-K[1],F[2]-K[2]);
 let dy=tgt[0]-e[0],dz=tgt[1]-e[1],D=Math.hypot(dy,dz)||1e-4;const mx=(l1+l2)*.9985,mn=Math.abs(l1-l2)+.05,Dc=Math.min(mx,Math.max(mn,D));dy*=Dc/D;dz*=Dc/D;D=Dc;
 const a=(l1*l1-l2*l2+D*D)/(2*D),hh=Math.sqrt(Math.max(0,l1*l1-a*a)),ny=dz/D,nz=-dy/D; // loodrecht
 let k1=[e[0]+dy/D*a+ny*hh,e[1]+dz/D*a+nz*hh],k2=[e[0]+dy/D*a-ny*hh,e[1]+dz/D*a-nz*hh];const k=front?(k1[1]<k2[1]?k1:k2):(k1[1]>k2[1]?k1:k2),f=[e[0]+dy,e[1]+dz];
 return {e,k,f,aU,a1:thOf(k[0]-e[0],k[1]-e[1])-thOf(K[1]-E[1],K[2]-E[2]),a2:thOf(f[0]-k[0],f[1]-k[1])-thOf(F[1]-K[1],F[2]-K[2]),a3:foot}}
const boneAt=(rest,pos,a)=>M4.ch(M4.T(0,pos[0],pos[1]),M4.RX(a),M4.T(0,-rest[1],-rest[2]));
function drawHorse(R,mod,root,st){
 if(mod.krM&&st.kr)return drawHorse(R,mod.krM,root,{...st,kr:0,lie:0,sit:0,gait:'halt'});
 if(mod.lieM&&st.lie)return drawHorse(R,mod.lieM,root,{...st,lie:0,sit:0,gait:'halt'});
 if(mod.sitM&&st.sit&&(mod.an.sit||0)>.45)return drawHorse(R,mod.sitM,root,{...st,sit:0,gait:'halt'}); // zittende kat is een eigen model
 const ph=st.ph||0,g=st.gait||'halt',G=GAIT[g],J=mod.J,an=mod.an,t=performance.now()/1000,sd=mod.seed,dt=Math.min(.05,Math.max(0,t-(an.t||t)));an.t=t;
 const k=1-Math.exp(-dt*9),mix=(n,v,s=k)=>an[n]=an[n]===undefined?v:lp(an[n],v,s);
 // pasgrootte uit de echte snelheid: zo schuift een hoef niet over de grond
 if(G&&an.ph!==undefined){const dp=ph-an.ph,dx=Math.hypot(root[12]-an.x,root[14]-an.z)/mod.sc;if(dp>1e-5&&dp<.2&&dx<1){const D=dx/dp;an.D=lp(an.D||D,D,.15)}}an.ph=ph;an.x=root[12];an.z=root[14];
 const mv=mix('mv',G?1:0),leg=J.S[1]/1.42;let trav=0,duty=.6;if(G){const D=an.D>.25?an.D:G.D,mx=(g==='walk'?1.0:1.08)*leg;duty=Math.min(G.d,Math.max(.17,mx/D));trav=Math.min(mx,D*duty)}an.d=lp(an.d||duty,duty,.2);an.trav=lp(an.trav||trav,trav,.2);if(G)an.G=G;const GG=an.G||GAIT.walk;
 const jp=mix('jp',st.jump||0,1-Math.exp(-dt*12)),ju=Math.max(0,jp),jd=Math.max(0,-jp),ja=Math.min(1,Math.abs(jp)*1.3),rl=st.roll||0,kick=mix('kick',st.kick?1:0,1-Math.exp(-dt*16)),c1=Math.sin(ph*6.2832),c2=Math.sin(ph*12.566);
 const sit=mix('sit',st.sit||0,1-Math.exp(-dt*5)),bob=-sit*(mod.rk==='cat'?.20:.33)+mv*(1-ja)*(g==='walk'?.012*Math.sin(ph*12.566+1.2):g==='trot'?.038*Math.sin(ph*12.566-.9):g==='canter'?.05*Math.sin(ph*6.2832-1.0):g==='gallop'?.06*Math.sin(ph*6.2832-1.6):0)-mv*(g==='walk'?.015:.035)*leg+Math.sin(t*1.3+sd)*.0015;
 const pit=(st.pitch||0)+mv*(1-ja)*(g==='canter'?.055*Math.sin(ph*6.2832+.7):g==='gallop'?.075*Math.sin(ph*6.2832+.5):g==='trot'?.008*c2:.006*c2)+ju*.10-jd*.12+sit*(mod.rk==='cat'?.60:.88);
 const Bl=M4.ch(M4.T(0,bob,0),M4.T(0,1.1*leg,0),M4.RX(pit),M4.T(0,-1.1*leg,0)),base=M4.ch(root,M4.S(mod.sc)),bodyM=M4.ch(base,Bl);
 const toB=(y,z)=>{const [a,b]=rot2([y-bob-1.1*leg,z],-pit);return [a+1.1*leg,b]};
 const bones=new Array(NB);bones[0]=bodyM;const lj=mod.legsNow={};
 for(const key in Lb){const f=key[1]==='F',sx=key[0]==='R'?1:-1,j=f?[J.S,J.E,J.K,J.F]:[J.H,J.T,J.C,J.P],toe=f?J.G:J.GH,F0=j[3],b=Lb[key];
  let u=((ph+1-GG[key])%1+1)%1,z=0,lift=0,af=0,fl=0;const T=an.trav||0,cz=f?-.03:.02;
  if(u<an.d){const q=u/an.d;z=T*(q-.5)+cz;const ho=Math.max(0,(q-.74)/.26);af=-ho*ho*.62}
  else{const q=(u-an.d)/(1-an.d),e=q*q*(3-2*q);z=T*(.5-e)+cz;const s=Math.sin(Math.PI*Math.pow(q,.82));lift=s*(f?GG.lf:GG.lh);fl=s;af=q<.35?lp(-.62,-1.35,ss(0,.35,q)):lp(-1.35,.22,ss(.35,.9,q))*(q>.9?1-ss(.9,1,q):1);}
  z*=mv;lift*=mv;af*=mv;fl*=mv;
  if(!f&&mv<.3&&!mod.alpaca){const w=ss(.55,.95,Math.sin(t*.13+sd*2+(sx>0?0:3.14)))*(1-mv*3.3);lift+=.012*w;af-=.50*w;z-=.05*w} // rustend achterbeen
  // vetlok ten opzichte van de teen, zodat de hoef over de teen afrolt
  const r=rot2([F0[1]-toe[1],F0[2]-toe[2]],af),load=u<an.d&&mv>.5?Math.sin(Math.PI*u/an.d)*(g==='gallop'?.035:g==='walk'?.008:.022):0;let tg=toB(toe[1]+lift+r[0]-load,toe[2]+z+r[1]),foot=af-pit;
  let aU=f?-(z-cz*mv)*.62+fl*.22-sit*.62:-(z-cz*mv)*.50+fl*.20+sit*.05;if(sit>.02&&!f)tg=toB(toe[1]+.055*sit+r[0],toe[2]+r[1]-.12*sit);
  if(ja>.02){const P=f?(ju>jd?[[.93,-.70],-2.0,1.0]:[[.40,-1.02],-.05,.62]):(ju>jd?[[.40,1.22],-.95,-.48]:[[.64,1.10],-1.15,.12]);const w=ja;tg=[lp(tg[0],P[0][0]*leg+(sx>0?.03:0),w),lp(tg[1],P[0][1]*(mod.J.G[2]/-.67>0?1:1),w)];foot=lp(foot,P[1],w);aU=lp(aU,P[2],w)}
  if(rl>.02){ // hond op zijn rug: pootjes slap opgevouwen, achterpoot trappelt mee
   const w=rl,kk=(st.scr||0)*(key==='RH'?1:.12)*Math.sin(t*21),P=f?[[.70+.03*sx,-.66+.02*Math.sin(t*1.1+sx)],-1.25,.55]:[[.60+kk*.10,.70+kk*.07],-.55+kk*.35,-.62+kk*.14];tg=[lp(tg[0],P[0][0],w),lp(tg[1],P[0][1],w)];foot=lp(foot,P[1],w);aU=lp(aU,P[2],w)}
  if(kick>.02&&key==='RH'){tg=[lp(tg[0],1.0*leg,kick),lp(tg[1],1.45,kick)];foot=lp(foot,-1.5,kick);aU=lp(aU,-.9,kick)}
  const I=legIK(j,f,tg,aU,foot),gl=f?-z*.07:0;lj[key]=I;
  const X=m=>M4.mul(bodyM,m);bones[b]=X(M4.ch(M4.T(0,0,gl),boneAt(j[0],[j[0][1],j[0][2]],aU)));bones[b+1]=X(boneAt(j[1],I.e,I.a1));bones[b+2]=X(boneAt(j[2],I.k,I.a2));bones[b+3]=X(boneAt(j[3],I.f,I.a3))}
 // hals, hoofd en oren
 const hdn=mix('hdn',st.headDown||0,1-Math.exp(-dt*3)),gz=Math.min(1,hdn/.95),look=mix('look',Math.max(-.9,Math.min(.9,st.look||0)),1-Math.exp(-dt*4)),idle=(1-mv)*(Math.sin(t*.5+sd)*.018+Math.sin(t*.23+sd*3)*.03);
 const nod=mv*(1-ja)*(g==='walk'?.045*Math.sin(ph*12.566+.4):g==='trot'?.012*c2:g==='canter'?.07*Math.sin(ph*6.2832+.9):.09*Math.sin(ph*6.2832+.9))+idle+(st.shake||0)*.08*Math.sin(t*26)-ju*.10+jd*.16;
 const reach=mv*(g==='gallop'?-.22:g==='canter'?-.08:0)-jd*.1,chew=gz>.6?Math.sin(t*5+sd)*.02:0,pg=mod.alpaca?1.05:1/Math.sqrt(leg>1?1:leg*.5+.5);
 const N1=M4.ch(M4.T(...J.N1),M4.RY(look*.35),M4.RX(nod-gz*1.18*pg+reach-sit*.42-(mod.rig.nd||0)),M4.T(...V3.k(J.N1,-1))),N2=M4.ch(N1,M4.T(...J.N2),M4.RY(look*.35),M4.RX(nod*.5-gz*.78*pg+reach*.5),M4.T(...V3.k(J.N2,-1)));
 const HD=M4.ch(N2,M4.T(...J.HJ),M4.RY(look*.45+(st.shake||0)*Math.sin(t*28)*.25),M4.RX(-nod*1.2+gz*(mod.alpaca?.9:1.10)+chew-reach*1.1+(st.headUp||0)-sit*.44+(mod.rig.nd||0)),M4.T(...V3.k(J.HJ,-1)));
 bones[1]=M4.mul(bodyM,N1);bones[2]=M4.mul(bodyM,N2);bones[3]=M4.mul(bodyM,HD);mod.neckM=bones[3];mod.neckB=bones[1];
 const er=mix('ears',st.ears||0,1-Math.exp(-dt*8));[-1,1].forEach((s,i)=>{const e=mod.wf(V3.a(V3.a(mod.rig.HP,V3.a(V3.k(mod.rig.HD,mod.rig.ear[0]),V3.k(mod.rig.HF,mod.rig.ear[1]))),[s*mod.rig.ear[2],0,0]));const fl=Math.pow(Math.max(0,Math.sin(t*.7+sd*3+i*2.1)),14),back=er<0?1.05*er:er*.10-(g==='gallop'?.35*mv:0),turn=fl*1.1+(er>.3?0:.25*Math.max(0,Math.sin(t*.31+sd+i*1.4)));
  bones[20+i]=M4.ch(bones[3],M4.T(...e),M4.RX(-back*-1-fl*.12),M4.RZ(-s*(.10+fl*.10+(er<0?-er*.25:0))),M4.RY(s*turn*.9),M4.T(...V3.k(e,-1)))});
 // staart: hangt, wordt gedragen en zwiept na
 const carry=mix('carry',(g==='gallop'?1.0:g==='canter'?.72:g==='trot'?.42:g==='walk'?.16:.03)+(st.jump?.35:0)-(st.ears<0?.05:0),1-Math.exp(-dt*3)),flick=Math.pow(Math.max(0,Math.sin(t*.37+sd*5)),30)*Math.sin(t*7)*.55,tl=mod.rig.tail,sg=tl?tl.s:(mod.alpaca?.03:.165);
 let m=M4.ch(bodyM,M4.T(...J.dock),M4.RX(tl?-(tl.b-sit*(mod.rk==='cat'?.15:.55)):-(mod.alpaca?1.0:.16+carry*.85)));const D0=V3.k(J.dock,-1);
 for(let i=0;i<6;i++){const lag=ph*6.2832-i*.75;const side=(st.tail||0)*(tl?.16/(1+i*.4):.12)+Math.sin(lag)*(.02+mv*.055)*(1+i*.25)+Math.sin(t*.9+sd-i*.5)*.025+flick*(i<3?.5:-.15);m=M4.ch(m,M4.RZ(side),M4.RX((tl?(i?(mod.rk==='cat'?[0,.02,.06,.16,.30,.42][i]:-.20):0):i?.05+carry*.11:0)+Math.sin(lag*(g==='trot'?2:1)+.6)*mv*.045*(1+i*.3)));bones[22+i]=M4.ch(m,M4.T(D0[0],D0[1]+i*sg,D0[2]));m=M4.ch(m,M4.T(0,-sg,0))}
 const bf=new Float32Array(NB*12);bones.forEach((b,i)=>{for(let r=0;r<3;r++)for(let c=0;c<4;c++)bf[i*12+r*4+c]=b[c*4+r]});
 // haren waaien tegen de looprichting in
 const spd=G?(an.D||0)*(g==='gallop'?.09:g==='canter'?.07:g==='trot'?.045:.015):0,bk=M4.xd(root,[0,0,1]),w=st.wind||0,s0=Math.min(.34,spd)*(.8+.35*Math.sin(ph*6.2832+1)),sway=[bk[0]*s0+w*.12*Math.sin(t*1.9),s0*.22+Math.max(0,bob)*mv*1.2,bk[2]*s0+w*.12*Math.cos(t*1.5)].map(x=>x*mod.sc);
 const e=R.eye,dist=Math.hypot(root[12]-e[0],root[13]+1-e[1],root[14]-e[2]);
 an.g=g;mod.bodyM=bodyM;const pc=R.project([root[12],root[13]+1.1,root[14]]),sz=R.size(),mg=sz[1]*2.4/Math.max(1,dist),hide=dist>4&&(!pc[2]||pc[0]<-mg||pc[0]>sz[0]+mg);R.skin({mod,...(mod.cv?{br:(mod.pose==='catpl'?.011*Math.sin(t*1.25):.006*Math.sin(t*2.1)),pu:st.purr?.0016*Math.sin(t*150):0,tw:Math.sin(t*.9+1)*.35+Math.pow(Math.max(0,Math.sin(t*.43)),12)*Math.sin(t*5.5)*1.3,dil:st.dil??.12,kn:st.kn||0,fd:st.fd,gz:[an.gx=lp(an.gx||0,Math.sin(Math.floor(t*.7)*12.9)*.5,.12),an.gy=lp(an.gy||0,Math.sin(Math.floor(t*.7)*7.3)*.3,.12)]}:{}),lid:mod.fur||mod.cv?Math.max(st.lid||.16,(()=>{const q=(t*.21+sd*.37)%1,k=q<.045?q/.045:(q>.52&&q<.555&&(Math.floor(t*.21+sd*.37)%3===0))?(q-.52)/.035:-1;return k<0?0:Math.min(1,Math.sin(k*Math.PI)*1.5)})()):0,bones:bf,sway,breath:.006*Math.sin(t*(mv>.5?4.5:1.5)+sd),dirt:Math.min(1,(st.dirt??mod.dirt)/100),wet:Math.min(1,st.wet??mod.wet??0),sweat:st.sweat??mod.sweat??0,hd:st.hairDirt,tang:st.tangle||0,dist,hide,far:dist>(GFX==='laag'?4:8)});
 R.lastMod=mod;return M4.ch(bodyM,M4.T(0,mod.seatDy,0),M4.S(mod.gx,1,1))}
/* punten op de huid (voor wassen): wereldplek bij stilstaand paard */
function horsePts(mod,step,m0){const D=skinData(mod.rk,'hi'),W=mod.hi.wp,out=[];const M=m0||M4.S(mod.sc);for(let i=0;i<D.P.length;i++){if(hash3(i,1.3,2.7)>1/step)continue;const o=D.P[i],p=M4.xp(M,[W[i*3],W[i*3+1],W[i*3+2]]),n=V3.n(M4.xd(M,D.N[i])),hp=V3.s(o,mod.rig.HP),s=V3.d(hp,mod.rig.HD);
  out.push({i,o,p,n,leg:o[1]<mod.rig.E[1]-.08,head:o[2]<mod.rig.HP[2]+.05&&s>.08,w:o[1]<.95?1:o[1]<1.35?.55:.18})}return out}
// verf op de huid: modder, schuim, water, zweet per plek, vloeiend tussen de punten
function horsePaint(R,mod,pts){const D=skinData(mod.rk,'hi'),n=D.P.length,near=new Uint16Array(n*3),wt=new Float32Array(n*3),cell={},cs=.09,key=(a,b,c)=>a+','+b+','+c;pts.forEach((q,i)=>{const k=key(...q.o.map(v=>Math.floor(v/cs)));(cell[k]||(cell[k]=[])).push(i)});
 for(let v=0;v<n;v++){const p=D.P[v],c=p.map(x=>Math.floor(x/cs));let b=[[1e9,0],[1e9,0],[1e9,0]];for(let r=1;r<4;r++){for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++){if(r>1&&Math.max(Math.abs(x),Math.abs(y),Math.abs(z))<r)continue;const L=cell[key(c[0]+x,c[1]+y,c[2]+z)];if(L)for(const i of L){const o=pts[i].o,d=(o[0]-p[0])**2+(o[1]-p[1])**2+(o[2]-p[2])**2;if(d<b[2][0]){b[2]=[d,i];b.sort((a,b)=>a[0]-b[0])}}}if(b[2][0]<1e8)break}
  const w=b.map(q=>1/(q[0]+1e-5)),S=w[0]+w[1]+w[2];for(let k=0;k<3;k++){near[v*3+k]=b[k][1];wt[v*3+k]=w[k]/S}}
 const buf=new Float32Array(n*4),gl=R.gl,b=gl.createBuffer();mod.paint=b;return ()=>{for(let v=0;v<n;v++){let m=0,f=0,w=0,s=0;for(let k=0;k<3;k++){const q=pts[near[v*3+k]],t=wt[v*3+k];m+=q.mud*t;f+=(q.vf??q.foam)*t;w+=(q.vw??q.wet)*t;s+=q.sweat*t}buf[v*4]=m;buf[v*4+1]=f;buf[v*4+2]=w;buf[v*4+3]=s}gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.DYNAMIC_DRAW)}}
