/* Stal de Hooiberg — geluid: alles wordt ter plekke gemaakt (geen opnames), dus niets hoeft gedownload te worden */
const SND=(()=>{
 const SR=32000,TAU=6.283185307,rnd1=()=>Math.random()*2-1,cl=(x,a,b)=>x<a?a:x>b?b:x;
 const at=(L,t)=>{if(typeof L==='number')return L;if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<=L[i][0]){const a=L[i-1],b=L[i],k=(t-a[0])/(b[0]-a[0]||1);return a[1]+(b[1]-a[1])*k*k*(3-2*k)}return L[L.length-1][1]};
 const norm=(d,p=.9)=>{let m=0;for(const x of d)m=Math.max(m,Math.abs(x));if(m>0)for(let i=0;i<d.length;i++)d[i]*=p/m;return d};
 const edge=(d,a=.004,b=.02)=>{const A=a*SR|0,B=b*SR|0,n=d.length;for(let i=0;i<A;i++)d[i]*=i/A;for(let i=0;i<B;i++)d[n-1-i]*=i/B;return d};
 // resonator met vaste piekhoogte
 const reso=()=>{let a1=0,a2=0,b0=0,x1=0,x2=0,y1=0,y2=0;return {set(f,bw){const w=TAU*cl(f,30,SR*.46)/SR,q=Math.max(.6,f/bw),al=Math.sin(w)/(2*q),a0=1+al;b0=al/a0;a1=-2*Math.cos(w)/a0;a2=(1-al)/a0},run(x){const y=b0*(x-x2)-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;return y}}};
 // stem: stembanden (zaagtand) + adem, door een keel met formanten
 function voice(o){const n=o.dur*SR|0,d=new Float32Array(n),F=o.form.map(()=>reso()),C=32;let p=0,p2=0,lp=0,jit=0,ro=0,nz=0,f0=100,A=0,N=0,tl=.3,W=0,wf=0,am=0,sub=0,rg=0;
  for(let i=0;i<n;i++){if(i%C===0){const t=i/SR;jit=jit*.9+rnd1()*.1;ro=ro*.55+rnd1()*.45;f0=at(o.f0,t)*(1+(o.jit||.01)*jit*3)*(o.vib?1+at(o.vib[1],t)*Math.sin(TAU*o.vib[0]*t):1);A=at(o.amp,t);N=at(o.noise||0,t);tl=1-Math.exp(-TAU*at(o.tilt||2500,t)/SR);sub=at(o.sub||0,t);rg=at(o.rough||0,t);W=o.wh?at(o.wh[1],t):0;wf=o.wh?at(o.wh[0],t)*(1+.01*jit):0;
    am=1;if(o.am){const q=.5+.5*Math.sin(TAU*at(o.am[0],t)*t+(o.am[2]||0));am=1-at(o.am[1],t)*(1-Math.pow(q,1.4))}
    o.form.forEach((f,k)=>F[k].set(at(f[0],t),f[1]))}
   p+=f0/SR;if(p>=1){p-=1;p2=1-p2}const dt=f0/SR;let s=2*p-1;if(p<dt){const q=p/dt;s-=q+q-q*q-1}else if(p>1-dt){const q=(p-1)/dt;s-=q*q+q+q+1}
   s*=1-sub*p2;s*=1+rg*ro*1.6;lp+=tl*(s-lp);nz=rnd1();const e=lp*1.6+nz*N*(.35+.65*(1-p));let y=0;for(let k=0;k<F.length;k++)y+=F[k].run(e)*o.form[k][2];
   if(W){W0+=wf/SR;y+=Math.sin(TAU*W0)*W}
   d[i]=Math.tanh(y*(o.drive||1.5))*A*am}
  return edge(norm(d))}
 let W0=0;
 const mix=(L,dur)=>{const d=new Float32Array(dur*SR|0);L.forEach(([b,t,g,r=1])=>{const o=t*SR|0,n=Math.min(d.length-o,b.length/r|0);for(let i=0;i<n;i++){const x=i*r,j=x|0;d[o+i]+=(b[j]+((b[j+1]||0)-b[j])*(x-j))*g}});return d};
 // buitenlucht: een paar zachte weerkaatsingen
 const air=(b,k=.25,tail=.7)=>{const d=new Float32Array(b.length+tail*SR|0);d.set(b);let lp=0;[[.031,.5],[.053,.42],[.089,.34],[.131,.27],[.197,.2],[.283,.14],[.41,.09]].forEach(([t,g])=>{const o=t*SR|0;lp=0;for(let i=0;i<b.length&&i+o<d.length;i++){lp+=.25*(b[i]-lp);d[i+o]+=lp*g*k*2}});return edge(norm(d))};
 const noise=(dur,env,form,am)=>{const n=dur*SR|0,d=new Float32Array(n),F=form.map(()=>reso());let a=1,E=0,ph=0;for(let i=0;i<n;i++){if(i%32===0){const t=i/SR;E=at(env,t);if(am){ph+=am[0]*(1+.25*rnd1())*32/SR;a=1-am[1]*(.5+.5*Math.cos(TAU*ph))}form.forEach((f,k)=>F[k].set(at(f[0],t),f[1]))}const x=rnd1();let y=0;for(let k=0;k<F.length;k++)y+=F[k].run(x)*form[k][2];d[i]=y*E*a}return edge(norm(d))};
 // tik van hout, steen of hoef: uitdovende trillingen
 const hit=(dur,modes,nz=0,nf=1500,nd=.01)=>{const n=dur*SR|0,d=new Float32Array(n),r=reso();r.set(nf,nf*.9);modes=modes.map(m=>[m[0]*(1+.03*rnd1()),m[1],m[2]]);for(let i=0;i<n;i++){const t=i/SR;let y=r.run(rnd1())*nz*Math.exp(-t/nd)*3;for(const m of modes)y+=Math.sin(TAU*m[0]*t)*m[2]*Math.exp(-t/m[1]);d[i]=y}return edge(norm(d),.0008,.01)};
 // naadloos herhalen
 const loopy=(d,x=.25)=>{const k=x*SR|0,n=d.length-k,o=d.slice(0,n);for(let i=0;i<k;i++){const q=i/k;o[i]=d[i]*Math.sqrt(q)+d[n+i]*Math.sqrt(1-q)}return o};
 const R=(a,b)=>a+Math.random()*(b-a);
 const whinny=()=>{const s=R(.92,1.1),v=voice({dur:2.0,f0:[[0,430*s],[.16,760*s],[.42,930*s],[.8,820*s],[1.3,560*s],[1.75,330*s],[2,230*s]],vib:[11.5,[[0,0],[.35,.03],[.6,.11],[1.6,.10],[2,.04]]],amp:[[0,0],[.07,.55],[.3,1],[.9,.95],[1.5,.6],[2,0]],am:[11.5,[[0,0],[.4,.15],[.75,.62],[2,.75]],1.2],rough:[[0,.35],[.5,.18],[1.4,.4],[2,.6]],sub:[[0,.1],[1.1,.15],[1.7,.5]],noise:[[0,.5],[.5,.22],[1.5,.6],[2,1]],tilt:3600,wh:[[[0,1050*s],[.4,1720*s],[1,1500*s],[1.8,1050*s]],[[0,0],[.25,.05],[.8,.06],[1.5,0]]],form:[[[[0,750],[.4,1250],[1.2,1050],[2,650]],260,1],[[[0,1700],[.5,2350],[2,1600]],380,.7],[3300,600,.34],[420,300,.35]],drive:1.9,jit:.02});
  return air(mix([[v,0,1],[snort(),1.95,.22]],2.6),.2,.5)};
 const nicker=()=>voice({dur:1.05,f0:[[0,95],[.3,122],[.8,104],[1.05,82]],amp:[[0,0],[.12,.8],[.5,1],[1.05,0]],am:[13,.86],rough:.45,sub:.25,noise:.35,tilt:1500,form:[[[[0,330],[.5,480],[1,360]],150,1],[900,260,.6],[1750,420,.32],[2700,700,.12]],drive:2.2,jit:.03});
 const snort=()=>noise(.75,[[0,0],[.03,1],[.22,.75],[.5,.3],[.75,0]],[[[[0,900],[.6,520]],700,1],[2100,1500,.55],[4200,2600,.2]],[27,.8]);
 const blow=()=>noise(1.0,[[0,0],[.18,.7],[.45,.55],[1,0]],[[600,600,1],[1500,1200,.35]],[19,.35]);
 const squeal=()=>air(voice({dur:.62,f0:[[0,900],[.12,1500],[.4,1350],[.62,800]],amp:[[0,0],[.03,1],[.4,.8],[.62,0]],rough:.8,sub:.3,noise:.5,tilt:5000,form:[[1500,400,1],[2700,600,.8],[4000,900,.4]],drive:2.4,jit:.05}),.2,.3);
 const bark1=s=>voice({dur:.2,f0:[[0,300*s],[.035,520*s],[.09,430*s],[.2,210*s]],amp:[[0,0],[.012,1],[.09,.75],[.2,0]],rough:.75,sub:.35,noise:[[0,1.2],[.05,.5],[.2,.9]],tilt:4200,form:[[[[0,520*s],[.04,980*s],[.2,560*s]],240,1],[[[0,1300*s],[.05,1750*s],[.2,1200*s]],380,.8],[2900*s,700,.4],[260*s,160,.5]],drive:3.2,jit:.05});
 const bark=()=>{const s=R(.95,1.05),k=1+(Math.random()*2.6|0),L=[];let t=0;for(let i=0;i<k;i++){L.push([bark1(s*R(.96,1.05)),t,R(.8,1)]);t+=R(.26,.36)}return air(mix(L,t+.05),.28,.5)};
 const pant=()=>{const L=[];for(let i=0;i<9;i++)L.push([noise(.13,[[0,0],[.04,1],[.13,0]],[[i%2?1300:1900,900,1],[i%2?3000:3900,1500,.3]]),i*.165,i%2?.8:.5]);return mix(L,1.7)};
 const meow=()=>{const s=R(.94,1.1),l=R(.62,.9);return voice({dur:l,f0:[[0,560*s],[l*.25,760*s],[l*.55,720*s],[l,470*s]],amp:[[0,0],[l*.12,.35],[l*.35,1],[l*.7,.8],[l,0]],rough:.08,noise:[[0,.1],[l*.5,.06],[l,.25]],tilt:4500,form:[[[[0,420],[l*.2,560],[l*.5,1050],[l*.8,760],[l,480]],170,1],[[[0,2100],[l*.25,2350],[l*.55,1750],[l,950]],240,.75],[[[0,3500],[l,3100]],400,.4]],drive:1.5,jit:.012})};
 const trill=()=>voice({dur:.42,f0:[[0,420],[.2,560],[.42,790]],amp:[[0,0],[.06,.8],[.3,1],[.42,0]],am:[27,.75],noise:.12,tilt:2600,form:[[560,220,1],[1500,350,.45],[2700,500,.18]],drive:1.5});
 // spinnen: dertig keer per seconde een zachte klop met geruis, in en uit
 const purr=()=>{const T=3.2,n=T*SR|0,d=new Float32Array(n),a=reso(),b=reso(),c=reso();a.set(190,130);b.set(480,300);c.set(1150,900);let p=0,k=0,g=1;for(let i=0;i<n;i++){const t=i/SR,br=(t/T*2)%1,inh=t<T/2,f=inh?27.5:24;p+=f/SR;if(p>=1){p-=1;g=.8+.4*Math.random()}const e=Math.exp(-p*6)*(1-Math.exp(-p*70)),en=Math.pow(Math.sin(Math.PI*cl(br*1.06,0,1)),.45)*(inh?.72:1);k=rnd1()*.8+(p<.05?1.5:0);d[i]=(a.run(k)*1.0+b.run(k)*3.4+c.run(k)*2.4)*e*g*en}for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]*7);return norm(d)};
 const hum=()=>{const l=R(.7,1.2),s=R(.9,1.15);return voice({dur:l,f0:[[0,300*s],[l*.4,390*s],[l,330*s]],vib:[6,.012],amp:[[0,0],[.12,.8],[l*.6,1],[l,0]],noise:.06,rough:.06,tilt:900,form:[[430,160,1],[1050,300,.25],[2300,500,.07]],drive:1.3})};
 const spit=()=>mix([[noise(.09,[[0,0],[.01,1],[.09,0]],[[1800,1500,1],[4500,2500,.6]]),0,1],[noise(.3,[[0,0],[.02,1],[.3,0]],[[2600,2600,1],[700,600,.5]],[34,.6]),.05,.8]],.4);
 const splat=()=>mix([[noise(.18,[[0,0],[.004,1],[.18,0]],[[520,500,1],[1600,1400,.5]]),0,1],[noise(.35,[[0,0],[.05,.5],[.35,0]],[[900,700,1]],[18,.8]),.05,.5]],.45);
 const bray=()=>{const L=[];let t=0;for(let i=0;i<4;i++){const k=1-i*.09;L.push([voice({dur:.42,f0:[[0,620],[.1,880*k],[.42,700*k]],amp:[[0,0],[.1,.8],[.42,0]],rough:.7,noise:1.6,tilt:4500,form:[[1300,350,1],[2500,600,.7],[3700,900,.3]],drive:2.2,jit:.04}),t,.6*k]);t+=.44;L.push([voice({dur:.62,f0:[[0,250*k],[.1,300*k],[.62,205*k]],amp:[[0,0],[.05,1],[.4,.9],[.62,0]],rough:.8,sub:.5,noise:.5,tilt:3500,form:[[720,220,1],[1250,320,.8],[2600,700,.35]],drive:3,jit:.04}),t,k]);t+=.66}return air(mix(L,t),.3,.7)};
 const howl=()=>air(voice({dur:3.6,f0:[[0,290],[.5,470],[1,560],[2.4,535],[3.1,430],[3.6,300]],vib:[4.5,.008],amp:[[0,0],[.5,.7],[1.2,1],[2.6,.8],[3.6,0]],noise:.05,rough:.05,tilt:700,form:[[560,220,1],[1100,300,.25],[2100,500,.06]],drive:1.2}),.7,1.2);
 const rooster=()=>{const V=(d,f,a=1)=>voice({dur:d,f0:f,amp:[[0,0],[.03,a],[d*.7,a*.9],[d,0]],rough:.35,noise:.25,tilt:5000,form:[[1100,350,1],[2100,450,.8],[3400,800,.4]],drive:2.2,jit:.02});return air(mix([[V(.2,[[0,480],[.1,640],[.2,560]]),0,.7],[V(.16,[[0,600],[.16,720]]),.27,.75],[V(.24,[[0,700],[.12,900],[.24,820]]),.47,.9],[V(.95,[[0,760],[.18,960],[.55,860],[.95,480]]),.76,1]],1.75),.5,1)};
 const clapOne=()=>{const f=R(850,2300),b=hit(.05,[[f*.62,.006,.25]],1.4,f,R(.004,.010));return b};
 // applaus: tientallen mensen die ieder in hun eigen tempo klappen
 const applause=()=>{const T=5.25,n=T*SR|0,d=new Float32Array(n),C=Array.from({length:26},clapOne);for(let m=0;m<58;m++){const per=R(.19,.31),g=Math.pow(R(.25,1),1.6),own=C[m%26];let t=R(0,per);while(t<T){const o=t*SR|0,q=g*R(.7,1);for(let i=0;i<own.length&&o+i<n;i++)d[o+i]+=own[i]*q;t+=per*R(.93,1.07)}}let lp=0;for(let i=0;i<n;i++){lp+=.12*(d[i]-lp);d[i]=d[i]*.8+lp*.7}for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]*.5);return norm(loopy(d,.25))};
 const person=(kind,s)=>{const f=kind==='ooh'?[[0,250*s],[.25,265*s],[1,170*s]]:[[0,250*s],[.2,430*s],[.7,400*s],[1.05,280*s]],l=kind==='ooh'?1:1.05;return voice({dur:l,f0:f,vib:[5.5,.012],amp:[[0,0],[.14,1],[l*.7,.8],[l,0]],noise:.18,rough:.12,tilt:2600,form:kind==='ooh'?[[[[0,520],[1,400]],120,1],[[[0,950],[1,800]],160,.6],[2700,400,.15]]:[[[[0,450],[.25,760],[1,620]],150,1],[[[0,1900],[.3,1350],[1,1050]],220,.65],[2900,450,.25]],drive:1.5})};
 const crowd=(kind,k)=>{const P=[.62,.8,1,1.35,1.6,1.9].map(s=>person(kind,s)),L=[];for(let i=0;i<k;i++)L.push([P[i%6],R(0,kind==='ooh'?.22:1.1),R(.3,1),R(.92,1.09)]);return air(mix(L,kind==='ooh'?1.5:2.4),.5,.8)};
 // rumoer op de tribune
 const murmur=()=>{const T=5.3,P=Array.from({length:14},()=>{const s=R(.7,1.9),l=R(.16,.4),a=R(420,760),b=R(900,2000);return voice({dur:l,f0:[[0,150*s],[l*.4,165*s],[l,130*s]],amp:[[0,0],[l*.25,1],[l,0]],noise:.2,tilt:1500,form:[[a,120,1],[b,200,.5],[2600,400,.12]]})}),L=[];for(let i=0;i<150;i++)L.push([P[i%14],R(0,4.9),R(.2,1),R(.9,1.12)]);return norm(loopy(mix(L,T),.3),.8)};
 const clop=()=>hit(.13,[[R(760,900),.016,1],[R(1350,1600),.010,.7],[R(2300,2700),.006,.4],[140,.03,.6]],.5,2400,.006);
 const thud=()=>{const d=hit(.2,[[R(62,80),.045,1],[R(120,150),.030,.7],[R(260,320),.012,.35]],.5,700,.028);const s=noise(.16,[[0,0],[.012,1],[.16,0]],[[1500,1400,1],[3200,2200,.35]]);return norm(mix([[d,0,1],[s,.006,.22]],.2))};
 const step=()=>noise(.17,[[0,0],[.02,1],[.06,.35],[.1,.6],[.17,0]],[[R(1500,2100),1500,1],[420,380,.7],[4200,2600,.35]],[90,.6]);
 const knock=()=>mix([[hit(.3,[[410,.05,1],[690,.035,.7],[1130,.022,.5],[1840,.012,.35]],.6,1800,.008),0,1],[hit(.25,[[380,.04,1],[640,.03,.6],[1210,.016,.4]],.5,1500,.008),.17,.55],[hit(.2,[[440,.035,1],[820,.02,.5]],.4,1500,.008),.29,.35]],.6);
 const kick=()=>mix([[hit(.35,[[70,.08,1],[155,.05,.8],[410,.03,.5],[930,.015,.35]],.8,1200,.015),0,1]],.4);
 const splash=()=>noise(1,[[0,0],[.03,1],[.2,.6],[.55,.25],[1,0]],[[[[0,900],[.3,1800],[1,2600]],1600,1],[500,500,.6],[5200,3000,.3]],[21,.4]);
 const crunch=()=>{const L=[];let t=0;for(let i=0;i<7;i++){for(let k=0;k<5;k++)L.push([hit(.04,[[R(700,2600),.006,.5]],1.2,R(1500,4200),R(.004,.012)),t+R(0,.07),R(.3,1)]);t+=R(.24,.32)}return mix(L,t+.1)};
 const bell=()=>{const n=1.6*SR|0,d=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;d[i]=[[1180,.5,1],[2360,.35,.55],[3540,.2,.35],[2830,.25,.3],[5010,.09,.25]].reduce((a,m)=>a+Math.sin(TAU*m[0]*t)*m[2]*Math.exp(-t/m[1]),0)}return edge(norm(d),.001,.05)};
 const bird=()=>{const n=[],k=1+(Math.random()*5|0),typ=Math.random()*3|0;let t=0;const T=[];for(let i=0;i<k+2;i++){const l=typ===0?R(.05,.09):typ===1?R(.12,.22):R(.03,.05),a=R(2600,4600),b=a*(typ===1?R(.7,.85):R(1.1,1.35));T.push([t,l,a,b]);t+=l+(typ===2?.03:R(.05,.12))}const d=new Float32Array((t+.1)*SR|0);T.forEach(([s,l,a,b])=>{let p=0;const o=s*SR|0,m=l*SR|0;for(let i=0;i<m;i++){const q=i/m;p+=(a+(b-a)*q+(typ===1?180*Math.sin(q*40):0))/SR;d[o+i]+=(Math.sin(TAU*p)+.12*Math.sin(TAU*2*p))*Math.pow(Math.sin(Math.PI*q),.8)}});return air(d,.35,.4)};
 const cricket=()=>{const T=2.4,n=T*SR|0,d=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR,c=(t%.8);const g=c<.42?Math.pow(Math.max(0,Math.sin(TAU*c*21)),2):0;d[i]=Math.sin(TAU*4350*t)*g*Math.sin(Math.PI*cl(c/.42,0,1))}return norm(d)};
 const wind=()=>{const d=noise(6.4,[[0,.7],[1.6,1],[3,.55],[4.8,.95],[6.4,.7]],[[[[0,260],[2,420],[4,230],[6.4,260]],260,1],[900,900,.18]]);return norm(loopy(d,.6),.8)};
 const rain=()=>{const n=4.3*SR|0,d=noise(4.3,1,[[2600,3200,1],[6500,4000,.7],[700,700,.25]]);for(let k=0;k<420;k++){const o=Math.random()*(n-700)|0,f=R(1200,5200),g=R(.1,.5);for(let i=0;i<500;i++)d[o+i]+=Math.sin(TAU*f*i/SR)*g*Math.exp(-i/90)}return norm(loopy(d,.25),.8)};
 const thunder=()=>noise(4,[[0,0],[.05,1],[.3,.5],[.7,.9],[1.4,.45],[2.2,.5],[4,0]],[[70,80,1],[150,140,.8],[420,500,.18]],[7,.5]);
 const hose=()=>norm(loopy(noise(2.3,1,[[3200,3600,1],[7000,4500,.6],[900,800,.35]],[60,.15]),.25),.8);
 const brush=()=>noise(.34,[[0,0],[.08,.8],[.2,1],[.34,0]],[[2700,2200,1],[5600,3500,.5],[800,700,.25]],[140,.45]);
 const squish=()=>noise(.4,[[0,0],[.1,.8],[.25,.6],[.4,0]],[[[[0,600],[.4,1300]],500,1],[2600,1800,.25]],[33,.7]);
 const wheels=()=>{const d=noise(3.3,.8,[[120,130,1],[480,420,.35],[1700,1500,.12]],[9,.3]);for(let k=0;k<26;k++){const h=hit(.05,[[R(300,900),.01,1]],.6,1300,.006),o=R(0,3.1)*SR|0,g=R(.05,.3);for(let i=0;i<h.length;i++)d[o+i]+=h[i]*g}return norm(loopy(d,.25),.8)};
 const good=()=>{const n=.5*SR|0,d=new Float32Array(n);[[880,0],[1320,.09]].forEach(([f,s])=>{for(let i=s*SR|0;i<n;i++){const t=i/SR-s;d[i]+=(Math.sin(TAU*f*t)+.3*Math.sin(TAU*2*f*t))*Math.exp(-t/.11)}});return edge(norm(d),.002,.03)};
 const bad=()=>voice({dur:.26,f0:[[0,230],[.26,165]],amp:[[0,0],[.02,1],[.26,0]],tilt:900,form:[[420,300,1],[900,500,.3]]});
 // het echte spinnen van Plato (platopurr.js); ontbreekt dat bestand, dan het nagemaakte
 const plato=()=>{if(typeof PLATO_PURR==='undefined')return purr();const s=atob(PLATO_PURR),d=new Float32Array(s.length);for(let i=0;i<d.length;i++){const c=s.charCodeAt(i)/127.5-1;d[i]=Math.sign(c)*(Math.pow(256,Math.abs(c))-1)/255}d.sr=11025;return d};
 const whoosh=()=>noise(.34,[[0,0],[.12,1],[.34,0]],[[[[0,500],[.14,1500],[.34,600]],700,1]]);
 const boing=()=>hit(.16,[[R(190,220),.030,1],[R(410,450),.016,.5],[980,.007,.3]],.5,1500,.005);
 const tik=()=>hit(.14,[[R(620,720),.022,1],[R(1150,1300),.012,.6],[2200,.006,.3]],.5,2200,.005);
 const whine=()=>{const l=R(.35,.6);return voice({dur:l,f0:[[0,620],[l*.4,980],[l,700]],vib:[7,.02],amp:[[0,0],[.06,.8],[l*.6,1],[l,0]],noise:.12,tilt:2200,form:[[900,300,1],[1900,450,.4],[3200,700,.15]],drive:1.2})};
 const MAKE={whoosh,boing,tik,whine,plato,whinny,nicker,snort,blow,squeal,bark,pant,meow,trill,purr,hum,spit,splat,bray,howl,rooster,applause,cheer:()=>crowd('yeah',30),ooh:()=>crowd('ooh',24),murmur,clop,thud,step,knock,kick,splash,crunch,bell,bird,cricket,wind,rain,thunder,hose,brush,squish,wheels,good,bad};
 const VAR={whinny:2,nicker:2,bark:3,meow:3,bird:5,clop:3,thud:3,step:3,hum:2,brush:2},LOUD={whoosh:.35,boing:.5,tik:.5,whine:.3,thud:.6,clop:.42,step:.13,bird:.16,cricket:.05,wind:.10,rain:.26,hose:.3,brush:.3,squish:.35,murmur:.22,applause:.75,cheer:.7,ooh:.6,whinny:.8,nicker:.8,snort:.5,blow:.35,bark:.8,pant:.16,meow:.6,trill:.5,purr:.85,plato:.85,hum:.55,bray:.8,howl:.4,rooster:.45,wheels:.2,bell:.3,good:.16,bad:.2,crunch:.5,knock:.7,kick:.9,splash:.6,spit:.6,splat:.7,squeal:.6,thunder:.8};
 // ---- afspelen ----
 let C=null,out=null,on=true;const B={},LP={},TM={},E={x:0,z:0,yaw:0,on:0};try{on=localStorage.getItem('hooiberg-geluid')!=='uit'}catch(e){}
 const buf=(k,i)=>{const id=k+i;if(!B[id]){const d=MAKE[k](),b=C.createBuffer(1,d.length,d.sr||SR);b.getChannelData(0).set(d);B[id]=b}return B[id]};
 const Q=[];function warm(){if(!C)return;const q=Q.shift();if(!q)return;try{buf(q[0],q[1])}catch(e){}setTimeout(warm,45)}
 function unlock(){if(!on)return;try{if(!C){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
   C=new K();const c=C.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.attack.value=.004;c.release.value=.2;out=C.createGain();out.gain.value=1.15;out.connect(c);c.connect(C.destination);
   const s=C.createBufferSource();s.buffer=C.createBuffer(1,1,SR);s.connect(C.destination);s.start();
   ['thud0','step0','nicker0','clop0','bark0','snort0','plato0','purr0','meow0','trill0','applause0','whinny0','thud1','thud2','clop1','clop2','step1','step2','bark1','cheer0','ooh0','bird0','bird1','bird2','wind0','murmur0','knock0','bell0','whinny1','nicker1','bark2','meow1','hum0'].forEach(x=>Q.push([x.slice(0,-1),+x.slice(-1)]));setTimeout(warm,30)}
  if(C.state!=='running'&&!document.hidden)C.resume()}catch(e){}}
 ['pointerdown','pointerup','touchend','click','keydown'].forEach(e=>addEventListener(e,unlock,true));
 document.addEventListener('visibilitychange',()=>{if(!C)return;try{document.hidden?C.suspend():on&&C.resume()}catch(e){}});
 const live=()=>on&&C&&C.state==='running';
 const place3=o=>{let v=o.v===undefined?1:o.v,p=o.pan||0,far=0;if(o.x!==undefined&&E.on){const dx=o.x-E.x,dz=o.z-E.z,l=Math.hypot(dx,dz);v*=1/(1+Math.pow(l/(o.ref||6),1.6));if(l>.3)p=(dx*Math.cos(E.yaw)-dz*Math.sin(E.yaw))/l*Math.min(.8,l/3);far=l}return [v,p,far]};
 function chain(v,p,far){const g=C.createGain();g.gain.value=v;let n=g;if(far>9){const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=Math.max(900,9000-far*220);g.connect(f);n=f}if(p&&C.createStereoPanner){const q=C.createStereoPanner();q.pan.value=cl(p,-1,1);n.connect(q);n=q}n.connect(out);return g}
 const api={
  get on(){return on},MAKE,SR,state:()=>C?C.state:'geen',log:null,
  // eenmalig geluid; o: v volume, r toonhoogte, x/z plek, d wachttijd, gap minimale tijd ertussen
  play(k,o={}){if(api.log)api.log.push(k);if(!live())return;const now=C.currentTime;if(o.gap&&TM[k]&&now-TM[k]<o.gap)return;TM[k]=now;try{const [v,p,far]=place3(o);if(v<.012)return;const s=C.createBufferSource();s.buffer=buf(k,Math.random()*(VAR[k]||1)|0);s.playbackRate.value=(o.r||1)*(.96+Math.random()*.08);s.connect(chain(v*(LOUD[k]||.5),p,far));s.start(now+(o.d||0))}catch(e){}},
  // doorlopend geluid: elk beeldje opnieuw aanroepen, stopt vanzelf als dat ophoudt (of na `sec` seconden)
  loop(k,v,sec=.35,r=1){if(api.log&&!api.log.includes('~'+k))api.log.push('~'+k);if(!live())return;try{let L=LP[k];if(!L){if(v<.01)return;const s=C.createBufferSource();s.buffer=buf(k,0);s.loop=true;const g=C.createGain();g.gain.value=0;s.connect(g);g.connect(out);s.start(0,Math.random()*s.buffer.duration);L=LP[k]={s,g,v:0}}L.s.playbackRate.value=r;const u=C.currentTime+sec;L.u=sec>1?Math.max(L.u||0,u):Math.max(u,L.long||0);if(sec>1)L.long=u;if(Math.abs(v-L.v)>.015||L.off){L.v=v;L.off=0;L.g.gain.setTargetAtTime(v*(LOUD[k]||.5),C.currentTime,sec>1?.12:.18)}}catch(e){}},
  clap(v=.8,sec=3,cheer=0){api.loop('applause',v,sec);if(cheer)api.play('cheer',{v:cheer,gap:1.5})},
  // hoefslagen op het ritme van de gang
  hoof(o,gait,ph,v=1,sur='thud',pos){const S={walk:[0,.25,.5,.75],trot:[0,.5],canter:[0,.22,.44],gallop:[0,.12,.26,.40]}[gait];const a=o._hp;o._hp=ph;if(!S||a===undefined||ph<=a||ph-a>.5)return;for(let i=0;i<S.length;i++)if(Math.floor(ph-S[i])>Math.floor(a-S[i]))api.play(sur,{v:v*(gait==='walk'?.55:gait==='trot'?.8:1)*(i===S.length-1&&S.length===3?1.1:.9),r:1-(i%2)*.05,...pos})},
  ear(x,z,yaw){E.x=x;E.z=z;E.yaw=yaw;E.on=1},noEar(){E.on=0},
  every(o,id,a,b,dt){const k='_t'+id;if(o[k]===undefined)o[k]=R(a*.4,b*.7);o[k]-=dt/60;if(o[k]<=0){o[k]=R(a,b);return true}return false},
  hush(h){if(!C)return;try{h?C.suspend():on&&C.resume()}catch(e){}},
  toggle(){on=!on;try{localStorage.setItem('hooiberg-geluid',on?'aan':'uit')}catch(e){}if(on){unlock();setTimeout(()=>api.play('nicker'),250)}else if(C)C.suspend();document.querySelectorAll('.sndb').forEach(api.label)},
  label(b){b.textContent=b.dataset.kort?(on?'🔊':'🔇'):'Geluid: '+(on?'aan':'uit');b.setAttribute('aria-label','Geluid '+(on?'uitzetten':'aanzetten'))}};
 setInterval(()=>{if(!C||C.state!=='running')return;const t=C.currentTime;for(const k in LP){const L=LP[k];if(t>L.u){if(!L.off){L.off=t;L.v=0;L.long=0;L.g.gain.setTargetAtTime(0,t,.3)}else if(t-L.off>2.5){try{L.s.stop()}catch(e){}L.g.disconnect();delete LP[k]}}}},150);
 addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.sndb').forEach(api.label));
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.sndb');if(b){e.preventDefault();e.stopPropagation();api.toggle()}},true);
 return api})();
