/* Stal de Hooiberg — Plato: eigen model, vacht van losse haren en levende ogen */
const PLATO_SC=.262,PLATO_UV=[-.05,1.10];
const PRIG=(()=>{const b=RIGS.cat,ax=(y,z)=>({HD:V3.n([0,y,z]),HF:V3.n([0,-z,y])}),e={ear:[-.014,.098,.107],hs:1.14,nd:0};
 return {catp:{...b,...e,mesh:()=>CATP_MESH,HP:[0,1.265,-.755],HJ:[0,1.20,-.68],N2:[0,1.14,-.60],...ax(-.10,-.995)},
  catps:{...RIGS.cats,...e,mesh:()=>CATPS_MESH,HP:[0,1.18,-.255],HJ:[0,1.12,-.19],N1:[0,.96,-.06],N2:[0,1.07,-.15],...ax(-.10,-.995)},
  catpl:{...RIGS.cats,...e,mesh:()=>CATPL_MESH,HP:[0,.56,-.56],HJ:[0,.50,-.50],N1:[0,.40,-.36],N2:[0,.48,-.46],...ax(-.36,-.933)},
  catpk:{...RIGS.cats,...e,mesh:()=>CATPK_MESH,HP:[0,.47,-.62],HJ:[0,.43,-.55],N1:[0,.35,-.38],N2:[0,.41,-.50],...ax(-.16,-.987)}}})();
Object.assign(RIGS,PRIG);
const EAR=(()=>{const B=[.102,.080,-.012],T=[.176,.292,-.036],d=V3.s(T,B),L=Math.hypot(...d),a=V3.k(d,1/L);let n=[.50,0,.866];n=V3.n(V3.s(n,V3.k(a,V3.d(n,a))));const l=[a[1]*n[2]-a[2]*n[1],a[2]*n[0]-a[0]*n[2],a[0]*n[1]-a[1]*n[0]];return {B,L,a,n,l}})(); // zelfde maten als plato.h
function catGL(R){if(R.CG)return R.CG;const gl=R.gl,HG=horseGL(R),v3=a=>'vec3('+a.map(x=>x.toFixed(5)).join(',')+')';
 const BN=`uniform vec4 B[${NB*3}];uniform mat4 VP;uniform float br,tw,pu,kn,fd;attribute vec3 p,n;attribute vec4 a,bi,bw,f;attribute vec2 uv;vec3 bone(float i,vec4 v){int k=int(i+.5)*3;return vec3(dot(B[k],v),dot(B[k+1],v),dot(B[k+2],v));}vec3 sk(vec4 v){vec3 r=bone(bi.x,v)*bw.x;if(bw.y>0.)r+=bone(bi.y,v)*bw.y;if(bw.z>0.)r+=bone(bi.z,v)*bw.z;if(bw.w>0.)r+=bone(bi.w,v)*bw.w;return r;}
 vec3 live(vec3 q){float pt=floor(a.y*255.+.5);if(pt>4.5&&pt<5.5){float v=max(uv.x-.45,0.)*1.8;q.x+=tw*v*v*.16;q.y+=abs(tw)*v*v*.05;}else q+=n*a.w*(br+pu);if(kn!=0.){float k=smoothstep(-.20,-.38,q.z)*smoothstep(.12,.0,q.y)*sign(q.x);q.z+=kn*k*.055;q.y+=kn*k*.03;float h=smoothstep(.0,-.14,q.y)*step(0.,q.z)*sign(q.x);q.y+=kn*h*.05;}return q;}`;
 const FD=`uniform float fd;void fade(){if(fd>.999)return;float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(fd>=0.?r>fd:r<1.+fd)discard;}`,ALB=`uniform sampler2D FT;uniform vec3 HPp,HDd,HFd;uniform float ft,ps;
 const vec3 EB=${v3(EAR.B)},EA=${v3(EAR.a)},EN=${v3(EAR.n)},EL=${v3(EAR.l)};const float ELn=${EAR.L.toFixed(5)};
 vec2 mir(vec2 b){return abs(mod(b,2.)-1.);}
 // kleur van de vacht op plek o; sf = kaal (neus, lippen, binnenoor), wt = hoe wit
 vec3 albedo(vec3 o,vec3 rn,vec2 q,float part,out float bare,out float wt,out float inn){bare=0.;inn=0.;wt=1.;
  vec3 h=(o-HPp)/1.14;float s=dot(h,HDd),f=dot(h,HFd),X=-h.x,ax=abs(h.x);
  vec2 uf=clamp(vec2(X/.38+.5,.5-f/.38),.004,.996);vec3 tF=pow(texture2D(FT,uf*.5).rgb,vec3(1.18))*1.03;float fm=texture2D(FT,vec2(.75,.375)+uf*.25).r;
  vec2 tq=mir(vec2(q.x*1.9,q.y/.40));vec3 tM=texture2D(FT,vec2(.504,.004)+tq*vec2(.492,.367)).rgb,tW=texture2D(FT,vec2(.504,.379)+mir(q*vec2(3.2,3.))*.242).rgb;
  vec3 tT=texture2D(FT,vec2(.5+clamp(q.x,.01,.99)*.5,.625+(.46-.34*clamp(q.y,-1.,1.))*.09375)).rgb;
  // oor: binnenkant uit de foto, achterkant cypers
  vec3 r=vec3(ax,f,s)-EB;float v=dot(r,EA)/ELn,l=dot(r,EL),d=dot(r,EN),vc=clamp(v,0.,1.),w=.092*pow(max(1.-vc*vc*vc,1e-4),.62)*(1.-.40*vc)+.002,k=l/w,sh=.070*(w/.094)*(min(k*k,1.6)-.45)-.010*vc;
  float isE=smoothstep(.04,.18,v)*step(part,1.5)*smoothstep(1.25,1.08,abs(k))*smoothstep(.050,.036,abs(d-sh));
  vec3 tE=texture2D(FT,vec2((o.x>0.?0.:.25)+(.5-.47*clamp(o.x>0.?k:-k,-1.,1.))*.25,.5+(1.-clamp(v,.03,.97))*.25)).rgb;tE=mix(tE,vec3(.66,.52,.47)*(.8+.5*tE.g),smoothstep(.46,.20,tE.g)*.8);
  vec3 white=vec3(.955,.940,.915)*mix(vec3(1.),pow(tW*2.,vec3(1.8)),.7);
  if(part>4.5)  {wt=0.;return mix(vec3(dot(tT,vec3(.33))),tT,.45)*vec3(1.20,1.12,1.04);}
  float side=o.x,R0=smoothstep(-.03,.03,side),n1=n3(vec3(q.x*17.,q.y*90.,side*4.))-.5,n2=n3(o*6.5+1.)-.5,n4=n3(o*2.9+7.)-.5,e=n1*.075+n2*.09+n4*.10,U=q.x,V=q.y;
  // vlekken in lijfmaten: U = schouder(0) naar staart(1), V = ruglijn(0) naar buik
  float wl=smoothstep(.02,-.02,length(vec2((U-.055)*1.15,V*.95))-.165+e*.6);
  float lb=.50-smoothstep(.66,.80,U)*.13-smoothstep(.84,.97,U)*.10;
  float sl=smoothstep(-.025,.025,U-.37+V*.40+e)*smoothstep(.025,-.025,V-lb+e*.8);
  float left=max(max(wl,sl),smoothstep(.030,.015,V+n1*.02)*step(0.,U));
  float bz=.83-V*.42,bw2=mix(.030,.085,smoothstep(.08,.48,V));
  float right=smoothstep(-.025,.025,U+.05+e)*smoothstep(.025,-.025,V-.49+e*.8);right*=smoothstep(-.02,.025,abs(U-bz+e*.8)-bw2+smoothstep(.09,.02,V)*.10);
  right=max(right,smoothstep(-.02,.02,U-bz-bw2+e*.6)*smoothstep(.025,-.025,V-.44+smoothstep(.9,1.05,U)*.12+e*.8));
  float m=mix(left,right,R0);m=max(m,smoothstep(.97,1.03,U)*smoothstep(.22,.12,V+n1*.05));
  // kop achter het gezicht: zwarte kruin, cypers eromheen, witte nek
  float hw=smoothstep(.40,.30,length(h));if(hw>0.){float g=(n3(o*vec3(70.,26.,26.))-.5)*.05+n2*.03;
   float c=X>0.?smoothstep(-.012,.012,f+.030-smoothstep(.02,-.10,s)*.03+g):smoothstep(-.012,.012,f-.055+g);c*=smoothstep(-.155,-.115,s+f*.25+g);c=max(c,isE);
   m=mix(m,c,smoothstep(-.21,-.17,s-max(0.,-f-.05)*.3)*hw);}
  float bl=smoothstep(.07,.0,V)*(1.-hw);vec3 tb=tM*mix(.92,.42,bl);if(U<.22)tb*=mix(1.,.55,(1.-hw)*(1.-R0*.5));
  if(hw>0.){float cr=smoothstep(.085,.135,f)*smoothstep(.10,.05,ax)*(1.-isE);tb=mix(tb,tM*mix(1.22,.34,cr),hw);}
  float lm=dot(tM,vec3(.33));m=clamp(m+(.33-lm)*1.1*(1.-abs(m*2.-1.)),0.,1.);m=smoothstep(.18,.82,m);
  vec3 c=mix(white,tb,m);wt=1.-m;
  // gezicht uit de foto
  float fw=fm*smoothstep(-.005,.045,s)*(1.-isE)*step(-.23,f);if(fw>0.){c=mix(c,tF,fw);wt=mix(wt,smoothstep(.45,.75,dot(tF,vec3(.33))),fw);
   float pk=smoothstep(.10,.20,tF.r-tF.g*.62-tF.b*.38);float ns=smoothstep(.034,.026,ax)*smoothstep(-.106,-.100,f)*smoothstep(-.052,-.060,f)*smoothstep(.232,.246,s);
   float lip=smoothstep(.034,.026,ax)*smoothstep(-.150,-.143,f)*smoothstep(-.118,-.125,f)*step(.18,s)*pk;c=mix(c,c*vec3(1.03,.94,.93),ns);bare=max(ns,lip)*fw;}
  if(isE>0.){float fr=smoothstep(-.004,.006,d-sh);inn=isE*fr*smoothstep(1.02,.86,abs(k))*smoothstep(1.,.93,v);vec3 eo=mix(tM*.80,white*.92,smoothstep(.80,1.0,max(v,abs(k)*.93)+n1*.12)*.8);c=mix(c,eo,isE);c=mix(c,tE*vec3(1.05,.98,.95),inn);bare=max(bare,inn*.9);wt=mix(wt,inn,isE);}
  return c;}`;
 const LIT=`uniform float skn;
 vec3 lit(vec3 col,vec3 N,vec3 T,vec3 V,vec3 Ld,float ao,float sh,float fur,float rnd,vec3 w){vec3 lin=lin3(col);float nl=dot(N,Ld),wrap=mix(.12,.42,fur),dif=max((nl+wrap)/(1.+wrap),0.);
  float tl=dot(T,Ld),tv=dot(T,V),sL=sqrt(max(0.,1.-tl*tl)),sV=sqrt(max(0.,1.-tv*tv)),kk=max(0.,sL*sV-tl*tv);
  dif=mix(dif,dif*(.62+.50*sL),fur);vec3 am=hemi(N)*.94*ao*mix(.66,1.,smoothstep(0.,.30,w.y));
  vec3 c=lin*(am+sunC()*dif*sh);float g=fur*smoothstep(-.15,.35,nl)*sh;
  c+=sunC()*g*(pow(kk,95.)*.085+lin*pow(max(0.,sL*sV-tl*tv+.03*rnd),18.)*.30);
  float fr=pow(1.-max(dot(N,V),0.),3.);c+=lin*hemi(-V)*fr*.22*fur*ao;c+=lin*sunC()*pow(max(dot(-V,Ld),0.),3.)*fr*.9*sh*fur;return c;}`;
 const HD='#extension GL_OES_standard_derivatives:enable\n'+R.P;
 // huid en vachtlagen
 const fvs=BN+`uniform float shl;varying vec3 vN,vW,vO,vT,vR;varying vec4 vA;varying vec2 vU;varying float vL;void main(){float len=f.w;vec3 q=live(p);if(shl>0.)q+=n*a.z*len*shl+f.xyz*len*shl*sqrt(shl)*.95;vO=p;vR=n;vA=a;vU=uv;vL=len;vec3 w=sk(vec4(q,1.));vW=w;vN=sk(vec4(n,0.));vT=sk(vec4(f.xyz+n*a.z*.6,0.));gl_Position=VP*vec4(w,1.);}`;
 const ffs=HD+R.COM+FD+ALB+LIT+`varying vec3 vN,vW,vO,vT,vR;varying vec4 vA;varying vec2 vU;varying float vL;uniform float shl,a2c;
 void main(){fade();vec3 o=vO,V=normalize(eye-vW),Ld=normalize(L);float part=floor(vA.y*255.+.5);float al=1.,rn=.5,cl=n3(o*vec3(34.,30.,30.));
  if(shl>0.){if(vL<.0035)discard;rn=n3(o*235.)*.62+n3(o*vec3(510.,490.,530.))*.38;float th=mix(.26,.80,shl)+(cl-.5)*.22*shl,fw=fwidth(rn)*.75+.015;al=smoothstep(-fw,fw,rn-th);if(al<(a2c>.5?.06:.5))discard;}
  float bare,wt,inn;vec3 c=albedo(o,vR,vU,part,bare,wt,inn);if(shl>0.&&bare>.5)discard;
  float fur=1.-bare,sr=n3(o*vec3(230.)+3.);vec3 N=normalize(vN),T=normalize(vT);if(!gl_FrontFacing)N=-N;
  if(fur>.5){c*=mix(.80,1.16,sr)*mix(1.,.93+.14*cl,wt);c=mix(c,c*vec3(1.10,1.03,.94),(1.-wt)*smoothstep(.5,.9,sr)*.6);}
  float ao=vA.x*vA.x;ao=mix(ao,max(ao,.62),inn);if(vL>.0035){float rt=shl>0.?mix(.55,1.10,pow(shl,.7)):.46;ao*=mix(rt,mix(rt,1.,.42),wt);ao=mix(ao,max(ao,.5),wt);}
  float nv=dot(N,V);if(nv<.12)N=normalize(N+V*(.12-nv));T=normalize(T+(vec3(sr,rn,cl)-.5)*.35);
  if(bare>.5&&inn<.5){float b0=n3(o*260.);N=normalize(N+(b0-vec3(n3(o*260.+vec3(.6,0.,0.)),n3(o*260.+vec3(0.,.6,0.)),n3(o*260.+vec3(0.,0.,.6))))*.35);}
  float sh=shad(vW+normalize(vN)*.006,max(dot(normalize(vN),Ld),0.));vec3 k=lit(c,N,T,V,Ld,ao,sh,fur,sr-.5,vW);
  if(bare>.5&&inn<.5)k+=sunC()*pow(max(dot(N,normalize(Ld+V)),0.),38.)*.16*sh+hemi(reflect(-V,N))*.05;
  if(inn>0.)k+=lin3(vec3(.95,.42,.32))*sunC()*max(dot(-N,Ld),0.)*.13*inn;   // zon schijnt door het oor
  gl_FragColor=vec4(finish(k,vW),a2c>.5?al:1.);}`;
 // losse haren: altijd naar de kijker gedraaid, nooit dunner dan een halve beeldpunt
 const hvs=BN+`uniform vec3 eye;uniform float px;attribute vec3 o;varying vec3 vN,vW,vO,vT;varying vec4 vA;varying vec2 vU;varying float vS;void main(){vec3 q=live(p),w=sk(vec4(q,1.)),t=normalize(sk(vec4(f.xyz,0.))),v=eye-w;float d=length(v),wd=abs(f.w)*${PLATO_SC},mn=d*px*.55,ww=max(wd,mn);vS=clamp(wd/mn,.25,1.);w+=normalize(cross(t,v))*ww*sign(f.w);vO=o;vW=w;vT=t;vN=sk(vec4(n,0.));vA=a;vU=uv;gl_Position=VP*vec4(w,1.);}`;
 const hfs=HD+R.COM+FD+ALB+LIT+`varying vec3 vN,vW,vO,vT;varying vec4 vA;varying vec2 vU;varying float vS;uniform float a2c;void main(){fade();float part=floor(vA.y*255.+.5),bare=0.,wt=1.,inn;vec3 V=normalize(eye-vW),N=normalize(vN),Ld=normalize(L),c=part>2.5&&part<3.5?vec3(.97,.96,.94):albedo(vO,vec3(0.),vU,part,bare,wt,inn);if(a2c<.5&&vS<.55)discard;c*=mix(1.06,1.22,1.-wt);float sh=shad(vW+N*.01,max(dot(N,Ld),0.));vec3 k=lit(c,N,normalize(vT),V,Ld,vA.x,sh,1.,vA.z-.5,vW);gl_FragColor=vec4(finish(k,vW),a2c>.5?vS*(1.-vA.w*vA.w*.75):1.);}`;
 // ogen: hoornvlies met daarachter een diepere iris; oogleden sluiten echt
 const evs=BN+`attribute vec3 o;varying vec3 vN,vW,vO,vX,vY,vZ;varying vec2 vU,vQ;uniform vec3 HDd,HFd;void main(){vec3 w=sk(vec4(p,1.));vW=w;vO=o;vN=sk(vec4(n,0.));float s=a.y>.5?1.:-1.;vec3 Z=normalize(HDd*.8701+HFd*-.0401+vec3(s*.4912,0.,0.)),Y=normalize(HFd-Z*dot(HFd,Z)),Xx=cross(Y,Z);if(Xx.x*s<0.)Xx=-Xx;vX=sk(vec4(Xx,0.));vY=sk(vec4(Y,0.));vZ=sk(vec4(Z,0.));vQ=f.xy;vU=uv;gl_Position=VP*vec4(w,1.);}`;
 const efs=HD+R.COM+FD+ALB+LIT+`varying vec3 vN,vW,vO,vX,vY,vZ;varying vec2 vU,vQ;uniform float lid,dil;uniform vec2 gz;
 void main(){fade();vec3 V=normalize(eye-vW),Ld=normalize(L),X=normalize(vX),Y=normalize(vY),Z=normalize(vZ);vec2 q=vQ;float sd=vO.x>0.?1.:-1.; // q in ooghalven: x naar buiten, y omhoog
  float in_=smoothstep(.55,1.05,-q.x);float lim=pow(max(1.-pow(abs(q.x)/1.03,2.3),0.),.62),bot=-lim*mix(.98,.66,lid*lid),cq=mix(1.12,-.95,lid)+.20*(1.-q.x*q.x)-.42*q.x*smoothstep(0.,.5,lid),top=max(bot,-log(exp(-lim*14.)+exp(-cq*14.))/14.);
  float fa=fwidth(q.y)*1.2+.012,dT=top-q.y,dB=q.y-bot,open=smoothstep(0.,fa,min(dT,dB))*step(.001,lim);
  float sh=shad(vW+Z*.006,max(dot(Z,Ld),0.));float bare,wt,inn;vec3 skc=albedo(vO,vec3(0.),vU,0.,bare,wt,inn);
  // ooglid
  float hr=n3(vec3(q.x*34.+q.y*9.,q.y*7.,sd*3.))*.6+n3(vec3(q.x*70.-q.y*8.,q.y*15.,sd*5.))*.4,e1=length(q);vec3 lidc=sd>0.?vec3(.93,.91,.885):mix(vec3(.60,.51,.42),vec3(.37,.31,.25),smoothstep(.35,.75,n3(vec3(q.x*5.+q.y*2.,q.y*2.4,7.)))) ;lidc=mix(lidc,skc,smoothstep(.70,1.5,e1));skc*=.86+.28*hr;lidc*=.80+.40*hr;vec3 rimc=sd>0.?vec3(.17,.125,.11):vec3(.055,.04,.035);
  float dE=max(-min(dT,dB),0.);if(lim<=.001)dE=max(dE,length(vec2(max(abs(q.x)-1.03,0.),q.y)));
  float inside=smoothstep(1.55,1.2,e1);vec3 lc=mix(skc,lidc,inside);lc*=1.-.13*smoothstep(.20,.0,abs(e1-1.02))*smoothstep(0.,.5,q.y)*(1.-lid*.8);lc=mix(rimc,lc,smoothstep(sd>0.?.02:.04,sd>0.?.11:.17,dE+.06*smoothstep(.75,1.05,abs(q.x))*lid));
  vec3 LN=normalize(mix(normalize(vN),normalize(Z+X*q.x*.30+Y*(q.y*.35+.06)),smoothstep(1.5,.7,e1)));vec3 T=normalize(-Y+X*q.x*.3);
  vec3 kl=lit(lc,LN,T,V,Ld,mix(.80,.95,smoothstep(0.,.3,dE)),sh,.8,hr-.5,vW);kl+=sunC()*pow(max(dot(LN,normalize(Ld+V)),0.),50.)*.20*smoothstep(.07,.0,dE)*sh;
  // oog
  vec3 N=normalize(Z+X*q.x*.40+Y*q.y*.33);vec3 vl=vec3(dot(V,X),dot(V,Y),max(dot(V,Z),.25));vec2 m=q*vec2(.0335,.0245);vec2 ir=m-vl.xy/vl.z*.0062-gz*vec2(.0055,.004)+vec2(.0012,0.);
  float r=length(ir)/.0305,an=atan(ir.y,ir.x);float s1=n3(vec3(cos(an)*13.,sin(an)*13.,r*3.)),s2=n3(vec3(cos(an)*37.,sin(an)*37.,r*7.)),s3=n3(vec3(ir*260.,1.));
  vec3 ic=mix(vec3(.86,.82,.50),vec3(.76,.80,.56),smoothstep(.25,.62,r+s1*.12));ic=mix(ic,vec3(.62,.69,.52),smoothstep(.70,.92,r));ic*=.58+.40*s1+.26*s2+.10*s3;ic=mix(ic,vec3(.10,.12,.09),smoothstep(.88,1.0,r+s2*.05));ic=mix(ic,vec3(.055,.04,.035),smoothstep(1.0,1.05,r));
  float pw=mix(.0060,.0165,dil),ph=mix(.0180,.0200,dil);float pd=length(ir/vec2(pw,ph));pd=mix(pd,pow(pow(abs(ir.x)/pw,1.45)+pow(abs(ir.y)/ph,1.45),1./1.45),(1.-dil)*.75);float pf=fwidth(pd)*1.2+.05;ic=mix(ic*mix(.62,1.,smoothstep(1.,1.5,pd)),vec3(.006),smoothstep(1.+pf,1.-pf,pd));
  // traanheuvel in de binnenhoek
  ic=mix(ic,sd>0.?vec3(.60,.38,.34):vec3(.16,.10,.09),smoothstep(-.80,-.95,q.x+abs(q.y)*.3));
  float shT=smoothstep(.0,.62,dT)*.72+.28,ed=smoothstep(0.,.16,min(dT,dB));vec3 li=lin3(ic);
  // licht dat door het hoornvlies aan de overkant extra oplicht
  float ca=max(dot(normalize(ir+1e-5),-normalize(vec2(dot(Ld,X),dot(Ld,Y))+1e-5)),0.)*smoothstep(.35,.9,r);
  vec3 ke=li*(hemi(Z)*.95*shT*mix(.5,1.,ed)+sunC()*(max(dot(Z,Ld),0.)*.62+.22*ca)*sh*shT);
  vec3 rr=reflect(-V,N);float fr=.035+.965*pow(1.-max(dot(N,V),0.),5.);vec3 env=mix(lin3(gnd)*.5,lin3(sky)*1.25,smoothstep(-.12,.35,rr.y+.04*n3(rr*5.)));ke+=env*(fr*.75+.025)*mix(.3,1.,smoothstep(0.,.3,dT));
  ke+=sunC()*pow(max(dot(rr,Ld),0.),900.)*7.*sh;vec2 wq=vec2(dot(rr,normalize(cross(vec3(0.,1.,0.),V)))*1.0-.26,rr.y-.52);float win=smoothstep(.155,.125,abs(wq.x))*smoothstep(.20,.165,abs(wq.y))*(1.-.75*smoothstep(.022,.012,abs(wq.x)))*(1.-.75*smoothstep(.022,.012,abs(wq.y)));ke+=vec3(.92,.96,1.)*win*.42*amb*smoothstep(.05,.2,dT);
  ke+=(hemi(Y)*.5+sunC()*.35*sh)*smoothstep(.085,.045,dB)*smoothstep(.0,.025,dB)*.55*smoothstep(.0,.35,dT+dB); // traanrandje
  gl_FragColor=vec4(finish(mix(kl,ke,open),vW),1.);}`;
 const un=p=>{const o={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');o[k]=gl.getUniformLocation(p,k)}return o},AN=['p','n','o','a','bi','bw','f','uv'],mk=(v,f)=>{const p=R.prog(v,f);return {p,U:un(p),A:Object.fromEntries(AN.map(k=>[k,gl.getAttribLocation(p,k)]))}};
 const F=mk(fvs,ffs),H=mk(hvs,hfs),E=mk(evs,efs),ms=gl.getContextAttributes().antialias&&gl.getParameter(gl.SAMPLES)>1;
 const bindA=(A,b)=>{for(const [k,n,t,nm] of [['p',3,gl.FLOAT,false],['n',3,gl.FLOAT,false],['o',3,gl.FLOAT,false],['a',4,gl.UNSIGNED_BYTE,true],['bi',4,gl.UNSIGNED_BYTE,false],['bw',4,gl.UNSIGNED_BYTE,true],['f',4,gl.FLOAT,false],['uv',2,gl.FLOAT,false]]){const l=A[k];if(l<0||l===undefined)continue;gl.bindBuffer(gl.ARRAY_BUFFER,b[k]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,t,nm,0,0)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i)};
 const buf=g=>{const vb=HG.vb,b={p:vb(g.p,Float32Array),n:vb(g.n,Float32Array),o:vb(g.o,Float32Array),a:vb(g.a,Uint8Array),bi:vb(g.bi,Uint8Array),bw:vb(g.bw,Uint8Array),f:vb(g.f,Float32Array),uv:vb(g.uv,Float32Array),k:g.i.length};b.i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(g.i),gl.STATIC_DRAW);return b};
 R.catPass=(list,VP,e,tex,LVP,smT)=>{if(!HG.ft)return;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,HG.tx);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
  for(const d of list){const m=d.mod,c=m.cv,near=d.dist<2.2;const use=q=>{for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);gl.useProgram(q.p);const U=q.U,u1=(k,v)=>U[k]&&gl.uniform1f(U[k],v),u3=(k,v)=>U[k]&&gl.uniform3fv(U[k],v);
    gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform4fv(U.B,d.bones);u3('L',V3.n(e.L));u3('sky',e.sky);u3('gnd',e.gnd);u3('fogC',e.fog);u1('amb',e.amb||1);u3('eye',R.eye);u1('fogN',e.fogN);u1('fogF',e.fogF);u1('shadowOn',R.shadows?1:0);u1('detail',1);u1('sunI',e.sunI??1);u1('smT',smT);U.LVP&&gl.uniformMatrix4fv(U.LVP,false,LVP);U.SM&&gl.uniform1i(U.SM,0);U.FT&&gl.uniform1i(U.FT,1);
    u3('HPp',m.rig.HP);u3('HDd',m.rig.HD);u3('HFd',m.rig.HF);u1('br',d.br);u1('tw',d.tw);u1('pu',d.pu);u1('kn',d.kn||0);u1('fd',d.fd??1);u1('a2c',ms?1:0);u1('lid',d.lid);u1('dil',d.dil);u1('px',R.pix||.001);U.gz&&gl.uniform2fv(U.gz,d.gz);return {u1,A:q.A}};
   // van buiten naar binnen: wat al bedekt is hoeft niet meer getekend te worden
   const b=d.dist<3?c.hi:c.lo,lo=GFX==='laag',q0=Math.min(1,R.qs||1),K=d.dist>7?0:lo?(near?7:4):Math.max(5,Math.round((d.dist<1.3?16:near?12:d.dist<4?8:5)*(.45+.55*q0)));let s=use(F);
   if(K){if(ms)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);bindA(s.A,b);for(let k=K;k>=1;k--){s.u1('shl',k/K);gl.drawElements(gl.TRIANGLES,b.k,gl.UNSIGNED_SHORT,0)}if(ms)gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)}
   const b2=d.far?c.lo:b;s.u1('shl',0);bindA(s.A,b2);gl.drawElements(gl.TRIANGLES,b2.k,gl.UNSIGNED_SHORT,0);
   if(d.dist<9){s=use(E);bindA(s.A,c.ey);gl.drawElements(gl.TRIANGLES,c.ey.k,gl.UNSIGNED_SHORT,0)}
   if(d.dist<3.2){if(ms)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);s=use(H);bindA(s.A,c.hr);gl.drawElements(gl.TRIANGLES,near&&q0>.6?c.hr.k:c.hk,gl.UNSIGNED_SHORT,0);if(ms)gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE)}}
  for(let i=0;i<8;i++)gl.disableVertexAttribArray(i)};
 return R.CG={buf}}
/* ---------- bouwen ---------- */
const PTAIL={catps:[[.0,.16,.52],[-.15,.10,.61],[-.30,.075,.49],[-.365,.070,.25],[-.352,.068,.0],[-.285,.066,-.21],[-.165,.066,-.355],[-.03,.068,-.415]],catpk:[[0,.27,.60],[-.05,.29,.76],[-.13,.335,.90],[-.19,.365,1.04],[-.20,.37,1.17],[-.15,.355,1.28],[-.08,.335,1.34]],catpl:[[0,.14,.62],[-.17,.10,.70],[-.33,.078,.56],[-.40,.072,.30],[-.395,.070,.03],[-.345,.068,-.22],[-.245,.066,-.43],[-.11,.066,-.55]]};
function platoPose(R,rk){const CG=catGL(R),r=RIGS[rk],H=(s,f,x=0)=>{const q=V3.a(r.HP,V3.a(V3.k(r.HD,s*1.14),V3.k(r.HF,f*1.14)));q[0]=x*1.14;return q},still=!!r.still,rnd=(i,j=0)=>hash3(i*1.37+.21,j*2.71+.4,i*.173+j);
 const toH=p=>{const h=V3.k(V3.s(p,r.HP),1/1.14);return [Math.abs(h[0]),V3.d(h,r.HF),V3.d(h,r.HD)]},earV=p=>{const q=V3.s(toH(p),EAR.B),v=V3.d(q,EAR.a)/EAR.L,l=V3.d(q,EAR.l),d=V3.d(q,EAR.n);return {v,l,d,on:v>.02&&v<1.1&&Math.abs(l)<.115&&Math.abs(d)<.09}};
 // lijfmaten: U langs de rug, V van rug naar buik; en haarrichting
 const uvOf=p=>{const ax=Math.abs(p[0]);if(rk==='catps'){const y=p[1]-.24,z=p[2]+.22,rr=Math.hypot(y,z),th=Math.atan2(y,z)*57.3;return [(82-th)/85,Math.max(0,.965-rr)+ax*.25]}if(rk==='catpk')return [(p[2]+.42)/1.02,Math.max(0,.585-p[1])*.95+ax*.30+ss(.22,.10,p[1])*.45];if(rk==='catpl')return [(p[2]+.38)/.98,Math.max(0,.60-p[1])*1.05+ax*.45];return [(p[2]+.45)/1.12,Math.max(0,1.125-p[1])+ax*.28]};
 const np=H(.30,-.080),flowOf=(p,n,hw)=>{let d;const ev=earV(p);if(rk==='catps'){const y=p[1]-.24,z=p[2]+.22;d=V3.n([0,-z,y]);const c=ss(.05,-.14,p[2])+ss(.45,.30,p[1])*(p[2]<.02?1:0);d=V3.n(V3.l(d,[0,-1,.10],cl01(c)))}else if(rk==='catpk'){d=V3.n([0,-.30,.95]);if(p[1]<.13&&Math.abs(p[0])>.07)d=p[2]<0?[0,.2,-.97]:p[1]<-.04?[0,-1,-.1]:[0,-.5,.8]}else if(rk==='catpl'){d=V3.n([0,-.18-1.2*Math.abs(n[0])*.5,.95]);if(p[2]<-.38)d=[0,-.9,.35]}else{d=[0,-.24-.35*Math.abs(n[0]),.94];if(p[1]<.66)d=[0,-1,p[2]<0?.10:.18];if(p[2]<-.44&&n[2]<-.2)d=[0,-.95,.25]}
   if(hw>.01){const h=V3.s(p,np);let q=V3.n(h);const ht=toH(p);if(ht[2]<.02)q=V3.n(V3.a(q,V3.k(r.HD,-.8)));d=V3.n(V3.l(d,q,hw))}if(ev.on&&ev.v>.08)d=V3.n(V3.l(d,V3.n([Math.sign(p[0])*(EAR.a[0]+.15),...V3.a(V3.k(r.HF,EAR.a[1]),V3.k(r.HD,EAR.a[2])).slice(1)]),ss(.08,.3,ev.v)));
   d=V3.s(d,V3.k(n,V3.d(d,n)));return V3.d(d,d)<1e-4?[0,-1,0]:V3.n(d)};
 const lenOf=(p,n,hw)=>{const h=toH(p),ev=earV(p);let L=.034,up=.34;const bel=ss(-.1,-.8,n[1])*(p[1]>.25?1:0);L+=.024*bel;if(p[2]<(rk==='catps'?-.12:-.40)&&p[1]>.45*(rk==='catpl'||rk==='catpk'?.2:1)){L+=.017;up+=.14}
   if(rk==='catpk'){const lg=ss(.12,.05,p[1])*ss(.06,.10,Math.abs(p[0]))+ss(0,-.05,p[1]);L=lp(L,.018,cl01(lg));L=lp(L,.012,ss(-.14,-.2,p[1]));L+=.016*ss(-.2,-.9,n[1])*(1-cl01(lg))}else if(rk!=='catpl'){const lg=ss(rk==='catps'?.42:.62,rk==='catps'?.22:.42,p[1])*(rk==='catps'?(p[2]<.0?1:0):1);L=lp(L,.020,lg);up=lp(up,.26,lg)}L=lp(L,.013,(rk==='catpk'?0:1)*ss(.14,.07,p[1])*(p[2]<(rk==='catps'?-.02:9)?1:rk==='catpl'?0:.0));if(p[1]<.012&&rk!=='catpk')L=0;
   if(hw>.01){let q=.028;const s=h[2],f=h[1];q=lp(q,.017,ss(.02,.12,s));q=lp(q,.009,ss(.14,.22,s));if(f<-.06&&s<.13)q=lp(q,.040,ss(-.03,-.10,f)*ss(.13,.05,s));const ed=Math.hypot((h[0]-.080)/.0335,(f-.012)/.0245);if(s>.08)q*=ss(1.15,2.2,ed);const nd=Math.hypot(h[0]/.030,(f+.078)/.024);if(s>.2)q*=ss(1.0,1.7,nd);if(s>.18&&f<-.115&&f>-.152)q*=ss(.026,.040,h[0]);L=lp(L,q,hw);up=lp(up,.30,hw)}
   if(ev.on&&ev.v>.05){const k=ss(.05,.2,ev.v);L=lp(L,.013,k);up=lp(up,.22,k)}return [L,up]};
 const mk=lod=>{const D=skinData(rk,lod),g={p:[],n:[],o:[],a:[],bi:[],bw:[],f:[],uv:[],i:[...D.I]};D.P.forEach((p,i)=>{const n=D.N[i];let W=D.W[i];const hw0=(W.find(w=>w[0]===3)||[0,0])[1],ev=earV(p);if(ev.on&&ev.v>.06&&hw0>.5){const k=ss(.06,.40,ev.v)*.9;W=normW([[p[0]<0?20:21,k],[3,1-k]])}
   const [L,up]=lenOf(p,n,hw0),u=uvOf(p);g.p.push(...p);g.n.push(...n);g.o.push(...p);g.a.push(D.A[i],0,Math.round(up*255),Math.round(255*Math.sin(Math.PI*cl01(u[0]*.9+.05))*(1-hw0)*(rk==='catpk'?ss(.04,.12,p[1]):rk==='catpl'?1:ss(.25,.5,p[1]))*(1-ss(.55,.9,u[1])*.5)));for(let k=0;k<4;k++){g.bi.push(W[k]?W[k][0]:0);g.bw.push(W[k]?Math.round(W[k][1]*255):0)}g.f.push(...flowOf(p,n,hw0),L);g.uv.push(...u)});
  // staart
  const n=lod==='hi'?30:14,m=lod==='hi'?14:8,b0=g.p.length/3,seg=.165,Kp=PTAIL[rk],J=r.dock,pt=t=>{if(!Kp)return [J[0],J[1]-t*.99,J[2]];const x=t*(Kp.length-1),i=Math.min(Kp.length-2,Math.floor(x)),q=x-i,G=k=>Kp[Math.max(0,Math.min(Kp.length-1,k))];return [0,1,2].map(c=>{const a=G(i-1)[c],b=G(i)[c],d=G(i+1)[c],e=G(i+2)[c];return .5*(2*b+(d-a)*q+(2*a-5*b+4*d-e)*q*q+(3*b-a-3*d+e)*q*q*q)})};
  for(let j=0;j<=n;j++){const v=j/n,c=pt(v),t=V3.n(V3.s(pt(Math.min(1,v+.01)),pt(Math.max(0,v-.01)))),sd=Kp?V3.n(V3.x([0,1,0],t)):[1,0,0],uu=Kp?V3.x(t,sd):[0,0,1],up2=uu[1]<0&&Kp?V3.k(uu,-1):uu,rr=.050*(1.12-.22*v)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(v-.94)/.06),2)))+(v<.08?(.08-v)*.35:0);
   for(let i=0;i<=m;i++){const a=i/m*6.2832,nn=V3.n(V3.a(V3.k(sd,Math.cos(a)),V3.k(up2,Math.sin(a)))),p=V3.a(c,V3.k(nn,rr));let W=[[0,1]];if(!Kp){const t2=Math.min(5,v*.99/seg),k=Math.min(4,Math.floor(t2));W=normW([[22+k,1-(t2-k)],[23+k,t2-k]].filter(w=>w[1]>0))}
    g.p.push(...p);g.n.push(...nn);g.o.push(p[0]*1+v*.0,p[1],p[2]);g.a.push(Kp?Math.round(150+100*Math.max(0,nn[1])):235,5,140,0);for(let k=0;k<4;k++){g.bi.push(W[k]?W[k][0]:0);g.bw.push(W[k]?Math.round(W[k][1]*255):0)}g.f.push(...t,v>.97?.04:.048);g.uv.push(v,Math.sin(a))}}
  const fl=(()=>{const i=b0,p=k=>[g.p[k*3],g.p[k*3+1],g.p[k*3+2]],a=p(i+m+1),b=p(i+m+2),c=p(i+2*m+2),N=[g.n[(i+m+1)*3],g.n[(i+m+1)*3+1],g.n[(i+m+1)*3+2]];return V3.d(V3.x(V3.s(b,a),V3.s(c,a)),N)<0})();
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=b0+j*(m+1)+i,q=[a,a+1,a+m+2,a+m+1];fl?g.i.push(q[0],q[2],q[1],q[0],q[3],q[2]):g.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  return g};
 const G=mk('hi'),Gl=mk('lo');
 // ogen: bolle hoornvlieskap die aan de rand als ooglid in de vacht verdwijnt
 const ey={p:[],n:[],o:[],a:[],bi:[],bw:[],f:[],uv:[],i:[]};for(const sg of [-1,1]){const Z=V3.n(V3.a(V3.a(V3.k(r.HD,.8701),V3.k(r.HF,-.0401)),[sg*.4912,0,0])),Y=V3.n(V3.s(r.HF,V3.k(Z,V3.d(r.HF,Z))));let X=V3.x(Y,Z);if(X[0]*sg<0)X=V3.k(X,-1);const C=H(.2103,.012,sg*.080),nr=20,na=44,b0=ey.p.length/3,co=Math.cos(.30),si=Math.sin(.30);
  const P=(e,a)=>{const qx=Math.cos(a)*e,qy=Math.sin(a)*e,k=qx*.0335,l=qy*.0245,h=e<1?.0036+.0062*(1-e*e):.0036+.0016*Math.sin(Math.min(1,(e-1)/.16)*Math.PI)-.013*ss(1.05,1.75,e);return V3.a(C,V3.k(V3.a(V3.a(V3.k(X,k*co-l*si),V3.k(Y,k*si+l*co)),V3.k(Z,h)),1.14))};
  for(let j=0;j<=nr;j++){const e=j/nr*1.75;for(let i=0;i<=na;i++){const a=i/na*6.2832,p=P(e,a),d1=V3.s(P(e+.01,a),P(Math.max(0,e-.01),a)),d2=V3.s(P(Math.max(.02,e),a+.03),P(Math.max(.02,e),a-.03));let n=e<.01?Z:V3.n(V3.x(d1,d2));if(V3.d(n,Z)<0)n=V3.k(n,-1);ey.p.push(...p);ey.n.push(...n);ey.o.push(...P(Math.max(e,1.55),a));ey.a.push(255,sg>0?255:0,0,0);ey.bi.push(3,0,0,0);ey.bw.push(255,0,0,0);const qx=Math.cos(a)*e,qy=Math.sin(a)*e;ey.f.push(qx,qy,0,0);ey.uv.push(0,.5)}}
  for(let j=0;j<nr;j++)for(let i=0;i<na;i++){const a=b0+j*(na+1)+i;ey.i.push(a,a+1,a+na+2,a,a+na+2,a+na+1)}}
 // losse haren
 const hr={p:[],n:[],o:[],a:[],bi:[],bw:[],f:[],uv:[],i:[]};const strand=(pts,n,o,W,uv,w,part,ao,rv)=>{const b=hr.p.length/3,N=pts.length-1;for(let i=0;i<=N;i++){const v=i/N,t=V3.n(V3.s(pts[Math.min(N,i+1)],pts[Math.max(0,i-1)])),ww=w*(1-.80*v*v);for(const s of [-1,1]){hr.p.push(...pts[i]);hr.n.push(...n);hr.o.push(...o);hr.a.push(ao,part,rv*255|0,v*255|0);for(let k=0;k<4;k++){hr.bi.push(W[k]?W[k][0]:0);hr.bw.push(W[k]?Math.round(W[k][1]*255):0)}hr.f.push(...t,s*ww);hr.uv.push(...uv)}}for(let i=0;i<N;i++){const a=b+i*2;hr.i.push(a,a+1,a+3,a,a+3,a+2)}};
 // snorharen en wenkbrauwen
 for(const sg of [-1,1]){for(let k=0;k<15;k++){const row=k%4,col=Math.floor(k/4),p0=H(.236-.013*col,-.082-.0115*row+.002*col,sg*(.045+.0085*col)),L=(.20+.19*rnd(k,sg+5))*(row===3?.75:1)*(col===0?.8:1),dir=V3.n(V3.a([sg*1,0,0],V3.a(V3.k(r.HF,.20-.17*row+.16*(rnd(k,sg+2)-.5)),V3.k(r.HD,.30-.26*col+.2*(rnd(k,sg+9)-.5))))),pts=[],sag=.16+.22*rnd(k,sg+7);for(let i=0;i<=9;i++){const v=i/9;pts.push(V3.a(p0,V3.a(V3.k(dir,L*v),V3.a(V3.k(r.HF,-L*sag*v*v),V3.k(r.HD,-L*(.10+.16*rnd(k,3))*v*v)))))}strand(pts,V3.n([sg*.3,.9,0]),p0,[[3,1]],[0,.5],.00085,3,255,rnd(k,4))}
  for(let k=0;k<5;k++){const p0=H(.176-.006*k,.056+.004*k,sg*(.058+.010*k)),L=.10+.07*rnd(k,sg+12),dir=V3.n(V3.a([sg*(.35+.2*k),0,0],V3.a(V3.k(r.HF,1),V3.k(r.HD,.35)))),pts=[];for(let i=0;i<=6;i++){const v=i/6;pts.push(V3.a(p0,V3.a(V3.k(dir,L*v),V3.k(r.HD,-L*.35*v*v))))}strand(pts,V3.n([sg*.3,.9,0]),p0,[[3,1]],[0,.5],.0006,3,255,rnd(k,6))}
  // lange witte haren in het oor, vanaf de binnenrand
  for(let k=0;k<120;k++){const v=.02+.58*rnd(k,sg+21),inn=rnd(k,sg+22)<.72,w=.092*Math.pow(1-v*v*v,.62)*(1-.4*v),l=(inn?-.93+.25*rnd(k,sg+23):.55+.35*rnd(k,sg+24))*w,kk=l/w,sh=.070*(w/.094)*(kk*kk-.45)-.010*v,q=V3.a(V3.a(EAR.B,V3.k(EAR.a,v*EAR.L)),V3.a(V3.k(EAR.l,l),V3.k(EAR.n,sh+.007))),tw=q2=>V3.a(r.HP,V3.k(V3.a([sg*q2[0],0,0],V3.a(V3.k(r.HF,q2[1]),V3.k(r.HD,q2[2]))),1.14)),L=.045+.055*rnd(k,sg+25),d=V3.n(V3.a(V3.a(V3.k(EAR.l,inn?.75:-.35),V3.k(EAR.a,.55+.5*rnd(k,sg+26))),V3.k(EAR.n,.42))),pts=[];for(let i=0;i<=5;i++){const t=i/5;pts.push(tw(V3.a(q,V3.a(V3.k(d,L*t),V3.k(EAR.a,L*.28*t*t)))))}const kE=ss(.06,.4,v)*.9;strand(pts,V3.n([sg*.3,.3,-.9]),pts[0],normW([[sg<0?20:21,kE],[3,1-kE]].filter(x=>x[1]>.01)),[0,.5],.00060,3,190,rnd(k,8))}}
 const hk0=hr.i.length;
 // dekharen over het hele lijf, steken net boven de vacht uit
 const D=G,tri=D.i.length/3,ar=new Float32Array(tri+1),gp=k=>[D.p[k*3],D.p[k*3+1],D.p[k*3+2]];for(let t=0;t<tri;t++){const a=gp(D.i[t*3]),b=gp(D.i[t*3+1]),c=gp(D.i[t*3+2]);ar[t+1]=ar[t]+Math.hypot(...V3.x(V3.s(b,a),V3.s(c,a)))}
 const N=GFX==='laag'?900:5200;for(let h=0;h<N;h++){const x=rnd(h,31)*ar[tri];let lo=0,hi=tri;while(hi-lo>1){const m=(lo+hi)>>1;ar[m]<=x?lo=m:hi=m}const T=[D.i[lo*3],D.i[lo*3+1],D.i[lo*3+2]];let u=rnd(h,32),v=rnd(h,33);if(u+v>1){u=1-u;v=1-v}const w=[1-u-v,u,v],mixA=(A,s)=>Array.from({length:s},(_,c)=>w[0]*A[T[0]*s+c]+w[1]*A[T[1]*s+c]+w[2]*A[T[2]*s+c]),p=mixA(D.p,3),n=V3.n(mixA(D.n,3)),f=mixA(D.f,4),L0=f[3];if(L0<.012)continue;const k0=T[w.indexOf(Math.max(...w))],W=[0,1,2,3].map(k=>[D.bi[k0*4+k],D.bw[k0*4+k]/255]).filter(q=>q[1]>0),part=D.a[k0*4+1],up=D.a[k0*4+2]/255,L=L0*(1.15+.70*rnd(h,34)),dir=V3.n(V3.a(V3.n(f.slice(0,3)),V3.a(V3.k(n,up*.85+.10*rnd(h,35)),[(rnd(h,36)-.5)*.35,(rnd(h,37)-.5)*.25,(rnd(h,38)-.5)*.35]))),pts=[];for(let i=0;i<=3;i++){const t=i/3;pts.push(V3.a(V3.a(p,V3.k(n,L0*up*.25)),V3.a(V3.k(dir,L*t),V3.k(n,-L*.16*t*t))))}if(rk!=='catpk'&&pts.some(q=>q[1]<.004))continue;strand(pts,n,p,W,mixA(D.uv,2),.00105,part,Math.round(D.a[k0*4]*.5+128),rnd(h,39));if(hr.p.length/3>64000)break}
 const cv={hi:CG.buf(G),lo:CG.buf(Gl),ey:CG.buf(ey),hr:CG.buf(hr),hk:Math.floor((hk0+(hr.i.length-hk0)*.4)/6)*6};
 return {rk:'cat',pose:rk,rig:r,J:Object.fromEntries(['N1','N2','HP','HJ','S','E','K','F','G','H','T','C','P','GH','dock'].map(k=>[k,r[k]])),hi:cv.hi,lo:cv.lo,cv,look:{pat:0,seed:3},wf:p=>p,sc:PLATO_SC,w:4,seed:3.7,dirt:0,sweat:0,wet:0,seatDy:0,gx:1,an:{},at:p=>p,hd:(s,f,x=0)=>H(s,f,x)}}
function buildPlato(R){horseGL(R).skin();const m=platoPose(R,'catp');m.sitM=platoPose(R,'catps');m.lieM=platoPose(R,'catpl');m.krM=platoPose(R,'catpk');return m}

// kussen voor het prinsesje
function gCushion(){const g=new Geo(),P=(u,v)=>{const a=u*6.2832,c=Math.cos(a),s=Math.sin(a),k=Math.pow(Math.pow(Math.abs(c),4)+Math.pow(Math.abs(s),4),-.25),t=v*Math.PI,r=Math.pow(Math.sin(t),.55)*.37*(1-.06*Math.pow(Math.abs(Math.sin(2*a)),2)*Math.sin(t)*0),dip=v<.5?-.016*Math.exp(-Math.pow(r/.20,2)):0;return [c*k*r,.052+Math.cos(t)*.050*(1-.25*Math.pow(r/.42,4))+dip,s*k*r]},nu=48,nv=16,C=(x,y,z)=>{const q=.88+.24*noise3(x*70,y*70,z*70);return sc3([.86,.42,.56],q)};
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>P(a/nu,Math.min(.9999,Math.max(.0001,b/nv)))),N=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>{const u=a/nu,v=Math.min(.98,Math.max(.02,b/nv)),n=V3.n(V3.x(V3.s(P(u,v+.01),P(u,v-.01)),V3.s(P(u+.004,v),P(u-.004,v))));return n[1]*(v<.5?1:-1)<0?V3.k(n,-1):n});[[0,2,1],[0,3,2]].forEach(t=>t.forEach(k=>g.v(q[k],N[k],Mt(15,C(...q[k]))(...q[k]))))}
 const gd=Mt(11,[.93,.74,.34]);for(let i=0;i<44;i++){const a=P(i/44,.5),b=P((i+1)/44,.5);g.add(gRod(a,b,.008,.008,gd,6))}
 for(let i=0;i<4;i++){const c=P(i/4+.125,.5),d=V3.n([c[0],0,c[2]]);g.add(gEll(.015,.015,.015,gd,8),M4.T(...c));for(let k=0;k<9;k++){const t=k/9*6.28;g.add(gRod(V3.a(c,V3.k(d,.012)),V3.a(c,[d[0]*.06+Math.cos(t)*.012,-.040,d[2]*.06+Math.sin(t)*.012]),.0028,.0020,gd,4))}}
 return g}
