/* Stal de Hooiberg — eigen kleine 3D-motor (WebGL) met paarden, ruiters en omgevingen */

const M4={
 id(){const m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m},
 mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 ch(...ms){return ms.reduce((a,b)=>M4.mul(a,b))},
 persp(f,a,n,fa){const t=1/Math.tan(f/2),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(fa+n)/(n-fa);m[11]=-1;m[14]=2*fa*n/(n-fa);return m},
 look(e,c,u=[0,1,0]){const z=V3.n(V3.s(e,c)),x=V3.n(V3.x(u,z)),y=V3.x(z,x),m=new Float32Array(16);
  m[0]=x[0];m[4]=x[1];m[8]=x[2];m[1]=y[0];m[5]=y[1];m[9]=y[2];m[2]=z[0];m[6]=z[1];m[10]=z[2];m[12]=-V3.d(x,e);m[13]=-V3.d(y,e);m[14]=-V3.d(z,e);m[15]=1;return m},
 T(x,y,z){const m=M4.id();m[12]=x;m[13]=y;m[14]=z;return m},
 S(x,y=x,z=x){const m=M4.id();m[0]=x;m[5]=y;m[10]=z;return m},
 RX(a){const m=M4.id(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m},
 RY(a){const m=M4.id(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m},
 RZ(a){const m=M4.id(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m},
 xp(m,v){return [m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12],m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]]},
 xd(m,v){return [m[0]*v[0]+m[4]*v[1]+m[8]*v[2],m[1]*v[0]+m[5]*v[1]+m[9]*v[2],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]]}
};
const V3={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],a:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],k:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]},l:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const rgb=h=>{const n=parseInt(h.slice(1),16);return [(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const sc3=(a,k)=>[Math.min(1,a[0]*k),Math.min(1,a[1]*k),Math.min(1,a[2]*k)];
function hash3(x,y,z){const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
function noise3(x,y,z){const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),w=fz*fz*(3-2*fz);
 const L=(a,b,t)=>a+(b-a)*t,h=(a,b,c)=>hash3(ix+a,iy+b,iz+c);
 return L(L(L(h(0,0,0),h(1,0,0),u),L(h(0,1,0),h(1,1,0),u),v),L(L(h(0,0,1),h(1,0,1),u),L(h(0,1,1),h(1,1,1),u),v),w)}

/* ---------- geometrie ---------- */
class Geo{
 constructor(){this.p=[];this.n=[];this.c=[]}
 v(p,n,c){this.p.push(p[0],p[1],p[2]);this.n.push(n[0],n[1],n[2]);this.c.push(c[0],c[1],c[2])}
 add(g,m){if(g.gl)(this.gl||(this.gl=new Geo())).add(g.gl,m);if(g.cr)this.cr=(this.cr||[]).concat(m?g.cr.map(c=>{const p=M4.xp(m,c.p),d=M4.xd(m,[Math.sin(c.y),0,Math.cos(c.y)]);return {...c,p,y:Math.atan2(d[0],d[2])}}):g.cr);for(let i=0;i<g.p.length;i+=3){const p=[g.p[i],g.p[i+1],g.p[i+2]],n=[g.n[i],g.n[i+1],g.n[i+2]];this.v(m?M4.xp(m,p):p,m?V3.n(M4.xd(m,n)):n,[g.c[i],g.c[i+1],g.c[i+2]])}return this}
}
const col=(c,x,y,z,n)=>typeof c==='function'?c(x,y,z,n):c;
function gBox(w,h,d,c){const g=new Geo(),x=w/2,y=h/2,z=d/2;
 const F=[[[1,0,0],[[x,-y,-z],[x,y,-z],[x,y,z],[x,-y,z]]],[[-1,0,0],[[-x,-y,z],[-x,y,z],[-x,y,-z],[-x,-y,-z]]],[[0,1,0],[[-x,y,-z],[-x,y,z],[x,y,z],[x,y,-z]]],[[0,-1,0],[[-x,-y,z],[-x,-y,-z],[x,-y,-z],[x,-y,z]]],[[0,0,1],[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]]],[[0,0,-1],[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z]]]];
 F.forEach(([n,q])=>[0,1,2,0,2,3].forEach(i=>g.v(q[i],n,col(c,...q[i],n))));return g}
function gCyl(r0,r1,y0,y1,c,seg=14,cap=true){const g=new Geo(),sl=(r0-r1)/((y1-y0)||1);
 for(let i=0;i<seg;i++){const a0=i/seg*Math.PI*2,a1=(i+1)/seg*Math.PI*2;const P=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r],N=a=>V3.n([Math.cos(a),sl,Math.sin(a)]);
  const q=[[P(a0,r0,y0),N(a0)],[P(a1,r0,y0),N(a1)],[P(a1,r1,y1),N(a1)],[P(a0,r1,y1),N(a0)]];[0,1,2,0,2,3].forEach(k=>g.v(q[k][0],q[k][1],col(c,...q[k][0],q[k][1])));
  if(cap){[[y0,r0,-1],[y1,r1,1]].forEach(([y,r,s])=>{if(r<=0)return;const n=[0,s*Math.sign(y1-y0||1),0];[[0,y,0],P(a0,r,y),P(a1,r,y)].forEach(p=>g.v(p,n,col(c,...p,n)))})}}
 return g}
function gEll(rx,ry,rz,c,seg=14,ox=0,oy=0,oz=0){const g=new Geo(),st=Math.round(seg*.7);
 const pt=(i,j)=>{const t=i/st*Math.PI,f=j/seg*Math.PI*2,x=Math.sin(t)*Math.cos(f),y=Math.cos(t),z=Math.sin(t)*Math.sin(f);return [[x*rx+ox,y*ry+oy,z*rz+oz],V3.n([x/rx,y/ry,z/rz])]};
 for(let i=0;i<st;i++)for(let j=0;j<seg;j++){const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];[0,1,2,0,2,3].forEach(k=>g.v(q[k][0],q[k][1],col(c,...q[k][0],q[k][1])))}
 return g}
function gPlane(w,d,nx,nz,hf,c){const g=new Geo(),H=(x,z)=>hf?hf(x,z):0;
 const pt=(i,j)=>{const x=-w/2+w*i/nx,z=-d/2+d*j/nz,y=H(x,z),e=.5,n=V3.n([H(x-e,z)-H(x+e,z),2*e,H(x,z-e)-H(x,z+e)]);return [[x,y,z],n]};
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const q=[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)];[0,1,2,0,2,3].forEach(k=>g.v(q[k][0],q[k][1],col(c,...q[k][0],q[k][1])))}
 return g}
function gDisc(r,c,seg=24){const g=new Geo();for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2,b=(i+1)/seg*Math.PI*2;[[0,0,0],[Math.cos(a)*r,0,Math.sin(a)*r],[Math.cos(b)*r,0,Math.sin(b)*r]].forEach(p=>g.v(p,[0,1,0],c))}return g}
// een staaf tussen twee punten
function gRod(a,b,r0,r1,c,seg=10){const d=V3.s(b,a),L=Math.hypot(...d),u=V3.n(d);const g=gCyl(r0,r1,0,L,c,seg);
 const up=[0,1,0],ax=V3.x(up,u),s=Math.hypot(...ax),ang=Math.atan2(s,V3.d(up,u));let m=M4.T(...a);
 if(s>1e-5){const k=V3.n(ax),C=Math.cos(ang),Sn=Math.sin(ang),t=1-C,[x,y,z]=k,R=M4.id();R[0]=t*x*x+C;R[1]=t*x*y+Sn*z;R[2]=t*x*z-Sn*y;R[4]=t*x*y-Sn*z;R[5]=t*y*y+C;R[6]=t*y*z+Sn*x;R[8]=t*x*z+Sn*y;R[9]=t*y*z-Sn*x;R[10]=t*z*z+C;m=M4.mul(m,R)}
 else if(V3.d(up,u)<0)m=M4.mul(m,M4.RX(Math.PI));
 return new Geo().add(g,m)}

/* ---------- renderer ---------- */
let GFX='hoog';try{if(location.hash==='#laag')localStorage.setItem('hooiberg-gfx','laag');GFX=localStorage.getItem('hooiberg-gfx')||'hoog'}catch(e){}
function Renderer3D(cv){
 const gl=cv.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:true});if(!gl)return null;
 // telefoon heeft te weinig grafisch geheugen: netjes terug naar het spel, voortaan in de lichte stand
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(typeof GM==='undefined'||!GM||!GM.run||!GM.R||GM.R.gl!==gl)return;GFX='laag';try{localStorage.setItem('hooiberg-gfx','laag')}catch(x){}const q=document.getElementById('gQuit');q&&q.click();const b=document.getElementById('gfx');if(b)b.textContent='3D: snel (oudere telefoon)';typeof toast==='function'&&toast('Je telefoon had te weinig geheugen voor 3D. De snelle stand staat nu aan.')});
 const hp=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT),P=hp&&hp.precision>0?'precision highp float;':'precision mediump float;';
 const vs=`attribute vec3 p,n,c;uniform mat4 VP,Mo;varying vec3 vN,vC,vW;void main(){vec4 w=Mo*vec4(p,1.);vW=w.xyz;vN=mat3(Mo)*n;vC=c;gl_Position=VP*w;}`;
 const COM=`uniform vec3 L,sky,gnd,fogC,eye;uniform float fogN,fogF,shadowOn,detail,sunI,smT,amb;uniform mat4 LVP;uniform sampler2D SM;
 float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fbm(vec3 p){return n3(p)*.5+n3(p*2.03)*.25+n3(p*4.01)*.125+n3(p*8.02)*.0625;}
 float unp(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
 float shad(vec3 w,float nl){if(shadowOn<.5)return 1.;vec4 l=LVP*vec4(w,1.);vec3 q=l.xyz/l.w*.5+.5;if(q.x<.0||q.x>1.||q.y<.0||q.y>1.||q.z>1.)return 1.;
  vec2 e=min(q.xy,1.-q.xy);float ed=smoothstep(0.,.06,min(e.x,e.y)),b=.0008+.0025*(1.-nl),s=0.;vec2 t=q.xy/smT-.5,f=fract(t);t=(floor(t)+.5)*smT;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){float wx=i==-1?1.-f.x:i==2?f.x:1.,wy=j==-1?1.-f.y:j==2?f.y:1.;s+=wx*wy*(q.z-b>unp(texture2D(SM,t+vec2(float(i),float(j))*smT))?0.:1.);}return mix(1.,s/9.,ed);}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 vec3 lin3(vec3 c){return pow(max(c,0.),vec3(2.2));}
 vec3 hemi(vec3 N){vec3 s=lin3(sky),g=lin3(gnd);float a=dot(s,vec3(.3,.5,.2));s=mix(s,vec3(a),.5)*1.15;float w=clamp(amb-1.,0.,1.);s=mix(s,vec3(a)*vec3(1.12,1.,.84),w*.8);g=mix(g,s*.62,w);return mix(g*.9+s*.12,s,N.y*.5+.5)*amb;}
 vec3 sunC(){return vec3(1.,.93,.80)*sunI*1.2;}
 vec3 finish(vec3 c,vec3 w){c=pow(aces(c*.95),vec3(1./2.2));float dist=length((w-eye)*.01)*100.,f=clamp((dist-fogN)/(fogF-fogN),0.,1.);f=f*f*(3.-2.*f);
  float sd=max(dot(normalize((w-eye)*.01),normalize(L)),0.);return mix(c,fogC+vec3(1.,.85,.6)*pow(sd,6.)*.12*sunI,f);}
 `;
 const fs=P+COM+`varying vec3 vN,vC,vW;uniform vec3 tint;uniform float unlit,alpha,mat,wet,tm;
 float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 // fijne ruis alleen dichtbij uitrekenen, dat scheelt veel rekenwerk
float NR;float N3(vec3 p){return NR>.5?n3(p):.5;}
// muurmaterialen: nummer zit verstopt in de roodwaarde (kleur + 2 x nummer)
 void main(){float mid=floor((vC.r+.004)*.5);vec3 base=vec3(vC.r-mid*2.,vC.gb)*tint;float mspec=.05,mrough=18.,emi=0.;
  if(mat>8.5){vec3 d=normalize((vW-eye)*.01);float sd=max(dot(d,normalize(L)),0.);vec3 c=mix(fogC,sky,pow(max(d.y,0.),.42));c=mix(c,gnd*.8,clamp(-d.y*4.,0.,1.));
   if(d.y>.015&&detail>.5){vec2 u=d.xz/(d.y+.12)*1.15+vec2(tm*.006,0.);float k=fbm(vec3(u,1.7))+.35*fbm(vec3(u*3.1,4.2));float m=smoothstep(.60,.92,k)*smoothstep(.015,.2,d.y);float sh=smoothstep(.62,1.15,fbm(vec3(u-normalize(L).xz*.18,1.7))+.35*fbm(vec3(u*3.1,4.2)));vec3 cl=mix(vec3(1.),fogC*.84,sh*.75);c=mix(c,cl,m*.88);}
   c+=vec3(1.,.86,.62)*pow(sd,5.)*.18*sunI+vec3(1.,.96,.86)*(pow(sd,900.)*2.5+pow(sd,60.)*.2)*sunI;gl_FragColor=vec4(c,1.);return;}
  if(unlit>.5){gl_FragColor=vec4(base,alpha);return;}
  vec3 N=normalize(vN);vec3 q=vW;float dist=length((vW-eye)*.01)*100.,near=1.-smoothstep(6.,26.,dist);
  if(mid>.5){vec3 an=abs(N);vec2 uv=an.x>.6?q.zy:an.z>.6?q.xy:an.y>.7?q.xz:(an.x>an.z?q.zy:q.xy);float slope=max(.25,sqrt(max(0.,1.-N.y*N.y)));vec3 tu=an.x>an.z&&an.y<.93?vec3(0.,0.,1.):vec3(1.,0.,0.);float fine=1.-smoothstep(4.,16.,dist),midd=1.-smoothstep(14.,46.,dist);
   NR=dist<(detail>.5?24.:5.)?1.:0.;float big=detail>.5?fbm(q*.7+3.):n3(q*.7+3.)*.9;
   if(mid==1.){vec2 sz=vec2(.23,.076),b=uv/sz;float r=floor(b.y);b.x+=.5*mod(r,2.);vec2 id=floor(b),f=fract(b),e=min(f,1.-f)*sz;float mo=smoothstep(.002,.008+dist*.0008,min(e.x,e.y));mo=mix(mo,1.,smoothstep(12.,34.,dist)*.7);float v=h2(id);vec3 c=base*(.66+.55*v)*(.88+.3*big);c=mix(c,base*vec3(.62,.58,.62),step(.86,v)*.7);c*=.9+.2*N3(q*45.)*fine;c=mix(vec3(.60,.565,.51)*(.8+.3*big),c,mo);base=mix(base*(.86+.25*big),c,midd);N=normalize(N+((f.y>.5?1.:-1.)*vec3(0.,1.,0.)+(f.x>.5?1.:-1.)*tu)*(1.-mo)*.35*fine);base*=mix(.72,1.,smoothstep(0.,.35,q.y));}
   else if(mid==2.||mid==8.||mid==12.){bool ver=mid==2.;float a=ver?uv.x:(an.y>.7?q.x:q.y),l=ver?uv.y:(an.y>.7?q.z:(an.x>an.z?q.z:q.x));float w=mid==12.?1e4:(ver?.19:.16),id=floor(a/w),f=fract(a/w),e=min(f,1.-f)*w;float v=h2(vec2(id,3.));float gr=N3(vec3(a*70.+id*7.,l*3.5+id*13.,id))*.6+N3(vec3(a*170.,l*9.+id,2.))*.4;float am=mid==12.?.10:mix(.42,.10,smoothstep(3.,18.,dist));vec3 c=base*(1.-am*.5+am*gr)*(mid==12.?1.:.80+.36*v)*(.90+.2*big);float gap=smoothstep(.001,.007+dist*.0011,e);c*=mix(mix(.32,.80,smoothstep(3.,22.,dist)),1.,gap);base=mix(base*.92,c,mid==12.?fine:midd);if(ver)N=normalize(N+tu*(f>.5?1.:-1.)*(1.-smoothstep(.0,.02,e))*.5*fine);mspec=mid==12.?.16:.05;mrough=mid==12.?40.:18.;}
   else if(mid==3.){float a=N3(q*22.),b=N3(q*vec3(3.,1.2,3.));base*=(.90+.12*big+.06*b)*(.95+.10*a*fine);base*=mix(.74,1.,smoothstep(0.,.5,q.y+.25*b));N=normalize(N+(vec3(a)-vec3(N3(q*22.+vec3(.5,0.,0.)),N3(q*22.+vec3(0.,.5,0.)),N3(q*22.+vec3(0.,0.,.5))))*.35*fine);}
   else if(mid==4.){vec2 sz=vec2(.27,.34),b=vec2(uv.x,q.y/slope)/sz;vec2 id=floor(b),f=fract(b);float v=h2(id),wv=sin((f.x-.10)*6.2832);vec3 c=base*(.72+.42*v)*(.82+.4*big)*(.80+.20*wv);c*=mix(.34,1.,smoothstep(0.,.13,f.y));c*=1.-.35*smoothstep(.86,1.,f.x);c=mix(c,vec3(.23,.29,.13),smoothstep(.56,.74,big)*.55);base=mix(base*(.72+.3*big),c,midd);N=normalize(N+tu*-cos((f.x-.10)*6.2832)*.55*midd+vec3(0.,-.5,0.)*(1.-smoothstep(0.,.10,f.y))*midd);mspec=.13;mrough=22.;}
   else if(mid==5.){float w=sin(uv.x*62.8);base*=(.78+.22*w)*(.85+.3*big);base=mix(base,vec3(.42,.22,.11),smoothstep(.40,.62,fbm(q*vec3(2.5,1.,2.5)+9.))*.8);N=normalize(N+tu*-cos(uv.x*62.8)*.6*midd);mspec=.22;mrough=26.;}
   else if(mid==6.){vec2 p=q.xz/.115;float r=floor(p.y);p.x=p.x*.5+.5*mod(r,2.);vec2 id=floor(p),f=fract(p);vec2 e=min(f,1.-f)*vec2(.23,.115);float mo=smoothstep(.002,.008,min(e.x,e.y)),v=h2(id);vec3 c=base*(.62+.6*v)*(.8+.4*big);c*=.88+.24*N3(q*38.)*fine;c=mix(vec3(.34,.31,.24)*(.7+.5*big),c,mo);base=mix(base*(.78+.3*big),c,midd);N=normalize(N+vec3((f.x>.5?1.:-1.)*step(e.x,e.y),0.,(f.y>.5?1.:-1.)*step(e.y,e.x))*(1.-mo)*.35*fine);}
   else if(mid==9.){base*=(.84+.28*big)*(.94+.12*N3(q*30.)*fine);base*=1.-.25*smoothstep(.60,.75,fbm(q*1.9+7.));}
   else if(mid==10.){float a=N3(vec3(q.x*55.+q.y*20.,q.y*70.,q.z*9.)),b=N3(vec3(q.x*9.,q.y*75.,q.z*60.+q.y*13.));float s=max(a,b);base*=.42+.85*s*mix(.8,1.,big);base=mix(vec3(.66,.56,.31)*(.7+.3*big),base,midd);N=normalize(N+vec3(a-.5,.2,b-.5)*.8*fine);}
   else if(mid==11.){mspec=.85;mrough=46.;base*=.92+.12*N3(q*16.);}
   else if(mid==13.){float a=fbm(q*vec3(1.6,1.,1.6)),rk=sin((q.x+.15*sin(q.z*.7))*21.);base*=.80+.26*a+.05*rk*midd+.16*(N3(q*42.)-.5)*fine;N=normalize(N+vec3(cos((q.x+.15*sin(q.z*.7))*21.)*.10*midd,0.,0.)+(N3(q*30.)-.5)*.18*fine);}
   else if(mid==14.){emi=1.;}
   else if(mid==15.){float a=N3(vec3(uv*vec2(210.,210.),1.));base*=.90+.14*a*fine;}
  }
  if(detail>.5&&mid<.5){float g=base.g-max(base.r,base.b);
   if(g>.04){float a=fbm(q*vec3(.35,1.,.35)),b=fbm(q*vec3(2.2,1.,2.2));base*=.72+.3*a+.3*b+.22*(n3(q*31.)-.5)*near;base=mix(base,base*vec3(1.22,1.06,.72),smoothstep(.42,.62,a)*.55);}
   else if(base.r>base.b+.1&&base.g>base.b){base*=.82+.32*fbm(q*vec3(1.3,9.,1.3))+.14*(n3(q*40.)-.5)*near;}
   else base*=.92+.14*n3(q*5.);
   float bs=.35*near;vec3 e=vec3(.02,0.,0.);vec3 qq=q*24.;float n0=n3(qq);N=normalize(N+(vec3(n0-n3(qq+vec3(.5,0.,0.)),n0-n3(qq+vec3(0.,.5,0.)),n0-n3(qq+vec3(0.,0.,.5))))*bs);}
  base*=1.-.38*wet;
  vec3 lin=lin3(base);vec3 Ld=normalize(L);float nl=max(dot(N,Ld),0.),sh=shad(vW,max(dot(normalize(vN),Ld),0.));
  vec3 V=normalize((eye-vW)*.01),H=normalize(Ld+V);float sp=pow(max(dot(N,H),0.),mrough+wet*60.)*(mspec+wet*.9);
  float gao=mix(.72,1.,smoothstep(0.,.5,vW.y));
  vec3 c=lin*(hemi(N)*.72*gao+sunC()*nl*(.04+.96*sh))+sunC()*sp*nl*sh;c+=pow(1.-max(dot(N,V),0.),4.)*hemi(N)*(.12+mspec*.6);if(mid==11.)c+=hemi(reflect(-V,N))*lin*.55;if(emi>.5)c=lin*2.6;
  if(alpha<.99&&mid==7.){vec3 rr=reflect(-V,dot(N,V)<0.?-N:N);float fr=.10+.80*pow(1.-abs(dot(N,V)),3.);vec3 sk=mix(lin3(fogC),lin3(sky),clamp(rr.y,0.,1.));c=mix(lin*.35,sk,.75)+sunC()*pow(max(dot(rr,Ld),0.),160.)*2.;gl_FragColor=vec4(finish(c,vW),clamp(.16+fr,0.,.92));return;}
  gl_FragColor=vec4(finish(c,vW),alpha);}`;
 const dvs=`attribute vec3 p;uniform mat4 LVP,Mo;void main(){gl_Position=LVP*Mo*vec4(p,1.);}`;
 const dfs=P+`void main(){vec4 e=fract(gl_FragCoord.z*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,v));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));return pr};
 const pr=prog(vs,fs),dp=prog(dvs,dfs);
 const A={},U={};['p','n','c'].forEach(k=>A[k]=gl.getAttribLocation(pr,k));
 ['VP','Mo','L','sky','gnd','fogC','eye','tint','fogN','fogF','unlit','alpha','mat','wet','tm','amb','shadowOn','detail','sunI','smT','LVP','SM'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 const DA=gl.getAttribLocation(dp,'p'),DU={LVP:gl.getUniformLocation(dp,'LVP'),Mo:gl.getUniformLocation(dp,'Mo')};
 gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 // schaduwkaart
 const SMS=Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE)),tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,SMS,SMS,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST));[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));
 const fb=gl.createFramebuffer(),rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,SMS,SMS);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
 const fbOk=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 let VP=M4.id(),LVP=M4.id(),W=1,Hh=1,Q=[],env=null,frameOn=false;
 const ortho=(r,n,f)=>{const m=M4.id();m[0]=1/r;m[5]=1/r;m[10]=-2/(f-n);m[14]=-(f+n)/(f-n);return m};
 const bind=(me,depth)=>{if(depth){gl.bindBuffer(gl.ARRAY_BUFFER,me.p);gl.vertexAttribPointer(DA,3,gl.FLOAT,false,0,0);return}[['p',me.p],['n',me.n],['c',me.c]].forEach(([k,b])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(A[k],3,gl.FLOAT,false,0,0)})};
 // teken alleen de vakken die in beeld zijn; heel klein spul ver weg slaan we over
 const tris=(d,V,far,sh)=>{const pt=d.me.pt;if(!pt){gl.drawArrays(gl.TRIANGLES,0,d.me.k);return}const F=[];for(let i=0;i<3;i++)for(const s of [1,-1]){if(i===2&&s===(sh?1:-1))continue;const p=[V[3]+s*V[i],V[7]+s*V[4+i],V[11]+s*V[8+i],V[15]+s*V[12+i]],l=Math.hypot(p[0],p[1],p[2])||1;F.push(p.map(x=>x/l))}
  const m=d.m,sc=Math.max(Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]));let a=-1,n=0;for(const q of pt){const c=M4.xp(m,q.c),r=q.r*sc;let ok=!q.small||Math.hypot(c[0]-R.eye[0],c[1]-R.eye[1],c[2]-R.eye[2])-r<far;if(ok)for(const f of F)if(f[0]*c[0]+f[1]*c[1]+f[2]*c[2]+f[3]<-r){ok=false;break}
   if(!ok)continue;if(a>=0&&a+n===q.a)n+=q.n;else{if(n)gl.drawArrays(gl.TRIANGLES,a,n);a=q.a;n=q.n}}if(n)gl.drawArrays(gl.TRIANGLES,a,n)};
 const R={gl,P,COM,prog,shadows:GFX!=='laag'&&fbOk,detail:GFX!=='laag',
  mesh(g){const pt=splitGeo(g);const b=a=>{const x=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,x);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return x};return {p:b(g.p),n:b(g.n),c:b(g.c),k:g.p.length/3,pt,sky:!!g.sky,gl:g.gl&&g.gl.p.length?R.mesh(g.gl):null,cr:g.cr&&typeof crowdMesh==='function'?crowdMesh(R,g.cr):null}},
  begin(cam,e){const now=performance.now(),ft=now-(R.lt||now);R.lt=now;if(ft>0&&ft<400){R.av=(R.av||20)*.96+ft*.04;R.fn=(R.fn||0)+1;if(R.fn>90&&R.av>27&&(R.qs||1)>.5){R.qs=(R.qs||1)*.82;R.fn=0}} // te traag? dan iets minder beeldpunten
   const dpr=Math.max(.75,Math.min(GFX==='laag'?1.25:2,devicePixelRatio||1)*(R.qs||1));W=cv.clientWidth;Hh=cv.clientHeight;const w=Math.round(W*dpr),h=Math.round(Hh*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   env=e;Q=[];frameOn=true;VP=M4.mul(M4.persp(cam.fov||.9,W/Hh,.1,cam.far||400),M4.look(cam.eye,cam.at));R.eye=cam.eye;R.pix=2*Math.tan((cam.fov||.9)/2)/Math.max(1,cv.height);
   const r=cam.shadowR||28,Ld=V3.n(e.L),t=2*r/SMS,c=[Math.round(cam.at[0]/t)*t,0,Math.round(cam.at[2]/t)*t];
   LVP=M4.mul(ortho(r,1,160),M4.look(V3.a(c,V3.k(Ld,80)),c,Math.abs(Ld[1])>.99?[0,0,1]:[0,1,0]))},
  skins:[],skin(d){d.skin=true;Q.push(d)},
  draw(me,m,o={}){if(!me)return;if(me.gl)Q.push({me:me.gl,m:m||M4.id(),o:{alpha:.5}});if(me.cr)Q.push({crowd:me.cr,skin:true});if(me.reins&&R.lastMod){const mo=R.lastMod;mo.look.H=[.105,.065,.04];if(me.tack){Q.push({me:me.tack,m,o});const a=mo.an,g=a.g,p=(a.ph||0)*6.2832,jp=Math.max(0,a.jp||0),jd=Math.max(0,-(a.jp||0)),ln=(g==='trot'?.055*(1+Math.sin(p)):g==='canter'?.03+.03*Math.sin(p+.6):g==='gallop'?.22+.03*Math.sin(p):0)*(a.mv||0)+jp*.42+jd*.10,b2=-ln*.55;m=M4.ch(m,M4.T(0,1.58,-.33),M4.RX(-ln),M4.T(0,.30,.25),M4.RX(b2),M4.T(0,-1.88,.08))}drawReins(R,m,me.reins,me.slack||1)}Q.push({me,m:m||M4.id(),o})},
  flush(){if(!frameOn)return;frameOn=false;const e=env;
   if(R.shadows){gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SMS,SMS);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(dp);
    [A.n,A.c].forEach(a=>gl.disableVertexAttribArray(a));gl.enableVertexAttribArray(DA);gl.uniformMatrix4fv(DU.LVP,false,LVP);
    for(const d of Q){if(d.skin||d.me.sky||d.o.unlit||(d.o.alpha??1)<1||d.o.noShadow)continue;gl.uniformMatrix4fv(DU.Mo,false,d.m);bind(d.me,true);tris(d,LVP,24,true)}
    if(R.skinPass)R.skinPass(Q.filter(d=>d.skin&&!d.crowd),true,LVP,env,tex);Q.filter(d=>d.crowd).forEach(d=>d.crowd.draw(true,LVP,env,tex));
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
   gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...e.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pr);['p','n','c'].forEach(k=>gl.enableVertexAttribArray(A[k]));
   gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform3fv(U.L,V3.n(e.L));gl.uniform3fv(U.sky,e.sky);gl.uniform3fv(U.gnd,e.gnd);gl.uniform3fv(U.fogC,e.fog);gl.uniform3fv(U.eye,R.eye);gl.uniform1f(U.fogN,e.fogN);gl.uniform1f(U.fogF,e.fogF);
   gl.uniform1f(U.shadowOn,R.shadows?1:0);gl.uniform1f(U.detail,R.detail?1:0);gl.uniform1f(U.sunI,e.sunI??1);gl.uniform1f(U.smT,1/SMS);gl.uniform1f(U.amb,e.amb||1);gl.uniform1f(U.tm,performance.now()/1000%3600);gl.uniformMatrix4fv(U.LVP,false,LVP);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.SM,0);
   const one=d=>{const o=d.o,a=o.alpha??1;gl.uniformMatrix4fv(U.Mo,false,d.m);gl.uniform3fv(U.tint,o.tint||[1,1,1]);gl.uniform1f(U.unlit,o.unlit&&!d.me.sky?1:0);gl.uniform1f(U.alpha,a);gl.uniform1f(U.mat,d.me.sky?9:(o.mat||0));gl.uniform1f(U.wet,o.wet||0);
    if(a<1){gl.enable(gl.BLEND);gl.depthMask(false)}bind(d.me,false);tris(d,VP,GFX==='laag'?26:42,false);if(a<1){gl.disable(gl.BLEND);gl.depthMask(true)}};
   const cw=Q.filter(d=>d.crowd),sk=Q.filter(d=>d.skin&&!d.crowd),st=Q.filter(d=>!d.skin);st.filter(d=>(d.o.alpha??1)>=1).forEach(one);
   if(cw.length)cw.forEach(d=>d.crowd.draw(false,VP,env,tex,LVP,1/SMS));if((sk.length&&R.skinPass)||cw.length){if(sk.length)R.skinPass(sk,false,VP,env,tex,LVP,1/SMS);gl.useProgram(pr);for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);['p','n','c'].forEach(k=>gl.enableVertexAttribArray(A[k]))}
   st.filter(d=>(d.o.alpha??1)<1).forEach(one);Q=[]},
  project(v){const x=VP[0]*v[0]+VP[4]*v[1]+VP[8]*v[2]+VP[12],y=VP[1]*v[0]+VP[5]*v[1]+VP[9]*v[2]+VP[13],w=VP[3]*v[0]+VP[7]*v[1]+VP[11]*v[2]+VP[15];return [(x/w*.5+.5)*W,(1-(y/w*.5+.5))*Hh,w>0]},
  size(){return [W,Hh]}
 };
 R.shadow=R.mesh(gDisc(1,[0,0,0]));
 R.blob=(x,z,rx,rz,a=.28,y=.03)=>R.shadows||R.draw(R.shadow,M4.ch(M4.T(x,y,z),M4.S(rx,1,rz)),{alpha:R.shadows?a*.45:a,unlit:1});
 return R;
}
const ENV={day:{L:[.5,.62,.35],sky:[.45,.65,.95],gnd:[.42,.38,.3],fog:[.8,.87,.94],fogN:45,fogF:260,sunI:1},
 hall:{L:[.2,1,.3],sky:[.9,.88,.82],gnd:[.5,.42,.32],fog:[.36,.3,.25],fogN:30,fogF:120},
 clinic:{L:[.3,1,.5],sky:[.95,.97,1],gnd:[.55,.55,.6],fog:[.86,.9,.92],fogN:18,fogF:60}};

/* ---------- omgeving ---------- */
function skyDome(top,hor){const g=gEll(190,190,190,(x,y)=>{const t=Math.max(0,y/190);return mixc(hor,top,Math.pow(t,.6))},18);g.sky=true;return g}
const LEAF=(g,p,n,sz,c,i)=>{const a=hash3(i,1.1,p[0])*6.28,t1=V3.n(V3.x(n,[Math.cos(a),.4,Math.sin(a)])),t2=V3.x(n,t1),q=[V3.a(p,V3.k(t1,sz)),V3.a(p,V3.k(t1,-sz)),V3.a(p,V3.a(V3.k(t2,sz*1.5),V3.k(n,-sz*.4))),V3.a(p,V3.a(V3.k(t2,-sz*1.3),V3.k(n,-sz*.3)))];[0,2,1,0,1,3].forEach(k=>g.v(q[k],n,c))};
function gTree(x,z,s=1,kind=0,y0=0){const g=new Geo(),lo=GFX==='laag',H=(i,j)=>hash3(i*1.3+x,j*2.1+z,i*.37+j),bark=(X,Y,Z)=>sc3([.36,.27,.19],.65+.6*noise3(X*9,Y*2.2,Z*9));
 if(kind===1){const h=(6.2+H(1,1)*2)*s;g.add(gCyl(.17*s,.03*s,-.2,h*.96,bark,8,false),M4.T(x,y0,z));const L=lo?8:13;for(let l=0;l<L;l++){const v=l/L,yy=y0+h*(.13+.85*v),r=(1-v)*1.95*s+.12*s,n=Math.round((lo?9:17)*(1-v*.55));
   for(let i=0;i<n;i++){const a=(i+H(l,i)*.7)/n*6.283+l*1.1,ca=Math.cos(a),sa=Math.sin(a),rr=r*(.78+.35*H(i,l)),dr=rr*(.36+.12*H(l,i+3)),w=.24*s*(1-v*.6),c=mixc([.055,.16,.085],[.16,.33,.15],H(i,l+7)*.8+v*.2),A=[x+ca*.05,yy+.16*s,z+sa*.05],M=[x+ca*rr*.6,yy-dr*.32,z+sa*rr*.6],B=[x+ca*rr,yy-dr,z+sa*rr],sd=[-sa*w,0,ca*w],nn=V3.n([ca*.55,.75,sa*.55]);
    const M1=V3.a(M,sd),M2=V3.a(M,V3.k(sd,-1)),k1=V3.n(V3.a(nn,V3.k(sd,1.2))),k2=V3.n(V3.a(nn,V3.k(sd,-1.2)));[[A,nn,.5],[M1,k1,1],[M2,k2,1],[M1,k1,1],[B,nn,1.45],[M2,k2,1]].forEach(([p,q,m])=>g.v(p,q,sc3(c,m)))}}return g}
 const h=2.5*s,tw=H(3,3)*.5-.25;g.add(gRod([x,y0-.2,z],[x+tw*.5,y0+h*.55,z],.24*s,.17*s,bark,9));g.add(gRod([x+tw*.5,y0+h*.55,z],[x+tw,y0+h*1.15,z+.1],.17*s,.11*s,bark,8));
 const N=lo?4:7,bl=[[tw,3.9,0,1.35]];for(let i=0;i<N;i++){const a=i/N*6.283+H(i,9),r=.95+.35*H(i,2);bl.push([Math.cos(a)*r+tw,2.75+1.25*H(i,4),Math.sin(a)*r,.85+.35*H(i,5)])}
 const dk=[.10,.20,.07],hue=H(8,8);bl.forEach(([dx,dy,dz,r],bi)=>{const c=[x+dx*s,y0+dy*s,z+dz*s],R=r*s;g.add(gRod([x+tw,y0+h*.8,z],c,.075*s,.03*s,bark,5));g.add(gEll(R*.80,R*.72,R*.80,(X,Y,Z)=>sc3(dk,.7+.6*noise3(X*3,Y*3,Z*3)),lo?9:8),M4.T(...c));
  const n=lo?0:Math.round(270*r*r);for(let i=0;i<n;i++){const u=H(i,bi+11)*2-1,a=H(i+.5,bi+21)*6.283,q=Math.sqrt(1-u*u),d=[q*Math.cos(a),u,q*Math.sin(a)],rr=R*(.80+.26*H(i,bi+31)),p=[c[0]+d[0]*rr,c[1]+d[1]*rr*.88,c[2]+d[2]*rr],t=H(i,bi+41),cc=mixc(mixc([.17,.33,.09],[.23,.36,.10],hue),[.44,.56,.18],t*.65+Math.max(0,d[1])*.25);LEAF(g,p,V3.n(V3.a(d,[H(i,51)*.7-.35,.25,H(i,61)*.7-.35])),.088*s*(.8+.5*t),sc3(cc,.62+.42*(d[1]*.5+.5)),i+bi*200)}});
 return g}
function gCloud(x,y,z,s){const g=new Geo();if(GFX!=='laag')return g;[[0,0,0,1],[1.2,-.2,.2,.8],[-1.1,-.25,-.1,.75],[.4,.4,0,.7]].forEach(([a,b,c,r])=>g.add(gEll(r*s*1.4,r*s*.7,r*s,[1,1,1],10),M4.T(x+a*s,y+b*s,z+c*s)));return g}
function gFenceLine(a,b,h,c,rails=2,post=3){const g=new Geo(),L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(L/post));
 for(let i=0;i<=n;i++){const p=V3.l(a,b,i/n);g.add(gBox(.13,h+.06,.13,WD?WD(c):c),M4.T(p[0],h/2,p[2]));g.add(gBox(.17,.04,.17,WD(c)),M4.T(p[0],h+.08,p[2]))}
 for(let r=1;r<=rails;r++){const y=h*r/(rails+.3);{const rl=gBox(.045,.13,Math.hypot(b[0]-a[0],b[2]-a[2]),WD(c));g.add(rl,M4.ch(M4.T((a[0]+b[0])/2,y,(a[2]+b[2])/2),M4.RY(Math.atan2(b[0]-a[0],b[2]-a[2]))))}}
 return g}
// grote modellen opdelen in vakken van 10 meter, klein spul apart
function splitGeo(g){const P=g.p,n=P.length/9;if(n<9000||g.sky)return null;const B=new Map();
 for(let t=0;t<n;t++){const o=t*9,e=Math.max(Math.hypot(P[o]-P[o+3],P[o+1]-P[o+4],P[o+2]-P[o+5]),Math.hypot(P[o]-P[o+6],P[o+1]-P[o+7],P[o+2]-P[o+8]),Math.hypot(P[o+3]-P[o+6],P[o+4]-P[o+7],P[o+5]-P[o+8]));
  const k=Math.floor((P[o]+P[o+3]+P[o+6])/30)+','+Math.floor((P[o+2]+P[o+5]+P[o+8])/30)+(e<.13?'s':e>14?'g':'');let l=B.get(k);if(!l)B.set(k,l=[]);l.push(t)}
 const np=new Float32Array(n*9),nn=new Float32Array(n*9),nc=new Float32Array(n*9),pt=[];let w=0;
 for(const k of [...B.keys()].sort((a,b)=>a.endsWith('s')-b.endsWith('s')||(a<b?-1:1))){const l=B.get(k),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9],a=w*3;
  for(const t of l){const o=t*9,q=w*9;for(let j=0;j<9;j++){const v=P[o+j];np[q+j]=v;nn[q+j]=g.n[o+j];nc[q+j]=g.c[o+j];const x=j%3;if(v<lo[x])lo[x]=v;if(v>hi[x])hi[x]=v}w++}
  pt.push({a,n:l.length*3,c:[0,1,2].map(i=>(lo[i]+hi[i])/2),r:Math.hypot(...[0,1,2].map(i=>(hi[i]-lo[i])/2)),small:k.endsWith('s')})}
 g.p=np;g.n=nn;g.c=nc;return pt}
function gFlag(x,z,c){const g=new Geo();g.add(gCyl(.04,.04,0,2.2,[.9,.9,.9],6),M4.T(x,0,z));g.add(gBox(.02,.32,.45,c),M4.T(x,2.0,z+.24));return g}

/* ---------- paard ---------- */
function horseWeight(h){const B=BREEDS[h.b];if(B.k==='alpaca')return 65;return Math.round(560*Math.pow(B.sc,3.2)*(h.age<1?.3:h.age<3?.7:1)/10)*10}
function gLoft(rings,c,seg=20,caps=true){const g=new Geo();
 const pt=(r,i)=>{const t=i/seg*Math.PI*2,co=Math.cos(t),si=Math.sin(t);const p=V3.a(r.c,V3.a(V3.k(r.u,r.a*co),V3.k(r.v,r.b*si)));return [p,V3.n(V3.a(V3.k(r.u,co/r.a),V3.k(r.v,si/r.b)))]};
 for(let k=0;k<rings.length-1;k++)for(let i=0;i<seg;i++){const q=[pt(rings[k],i),pt(rings[k],i+1),pt(rings[k+1],i+1),pt(rings[k+1],i)];[0,1,2,0,2,3].forEach(j=>g.v(q[j][0],q[j][1],col(c,...q[j][0],q[j][1])))}
 if(caps)[[rings[0],-1],[rings[rings.length-1],1]].forEach(([r,sg])=>{const n=V3.n(V3.k(V3.x(r.u,r.v),sg));for(let i=0;i<seg;i++){const a=pt(r,i)[0],b2=pt(r,i+1)[0];[r.c,a,b2].forEach(p=>g.v(p,n,col(c,...p,n)))}});
 return g}
const bez=(a,b,c,t)=>[0,1,2].map(i=>(1-t)*(1-t)*a[i]+2*(1-t)*t*b[i]+t*t*c[i]);
const bezT=(a,b,c,t)=>V3.n([0,1,2].map(i=>2*(1-t)*(b[i]-a[i])+2*t*(c[i]-b[i])));
function curveRings(a,b,cp,prof){const X=[1,0,0];return prof.map(([t,w,hh,off])=>{const c=bez(a,cp,b,t),tg=bezT(a,cp,b,t),v=V3.n(V3.x(X,tg));return {c:off?V3.a(c,V3.k(v,off)):c,u:X,v,a:w,b:hh}})}
function legRings(prof){return prof.map(([y,w,d,dz])=>({c:[0,y,dz||0],u:[1,0,0],v:[0,0,1],a:w,b:d}))}
// haarlokken: platte linten in een paar knikken, beide kanten zichtbaar
function gStrand(g,p0,dir,side,len,w,c,curl=.15){const segs=4;let p=p0,d=V3.n(dir);const sd=V3.n(V3.x(d,side));
 for(let i=0;i<segs;i++){const t=(i+1)/segs,nd=V3.n(V3.a(d,V3.k(side,curl*.25))),q=V3.a(p,V3.k(nd,len/segs)),w0=w*(1-i/segs*.8),w1=w*(1-(i+1)/segs*.8);
  const a=V3.a(p,V3.k(sd,w0)),b=V3.a(p,V3.k(sd,-w0)),c2=V3.a(q,V3.k(sd,w1)),d2=V3.a(q,V3.k(sd,-w1)),n=V3.n(V3.x(sd,nd)),col0=sc3(c,.75+.25*(i/segs)),col1=sc3(c,.75+.25*t);
  [[a,col0],[b,col0],[d2,col1],[a,col0],[d2,col1],[c2,col1]].forEach(([v,cc])=>g.v(v,n,cc));p=q;d=nd}}
function orientM(p,n,s){const up=V3.n(n),r=Math.abs(up[1])>.9?[1,0,0]:[0,1,0],t1=V3.n(V3.x(r,up)),t2=V3.x(up,t1),m=M4.id();
 m[0]=t1[0]*s;m[1]=t1[1]*s;m[2]=t1[2]*s;m[4]=up[0]*s;m[5]=up[1]*s;m[6]=up[2]*s;m[8]=t2[0]*s;m[9]=t2[1]*s;m[10]=t2[2]*s;m[12]=p[0];m[13]=p[1];m[14]=p[2];return m}
function frameM(p,n,fwd,sx=1,sy=1,sz=1){const y=V3.n(n);let z=V3.s(fwd,V3.k(y,V3.d(fwd,y)));z=V3.d(z,z)<1e-6?V3.n(V3.x([1,0,0],y)):V3.n(z);const x=V3.x(y,z),m=M4.id();
 m[0]=x[0]*sx;m[1]=x[1]*sx;m[2]=x[2]*sx;m[4]=y[0]*sy;m[5]=y[1]*sy;m[6]=y[2]*sy;m[8]=z[0]*sz;m[9]=z[1]*sz;m[10]=z[2]*sz;m[12]=p[0];m[13]=p[1];m[14]=p[2];return m}
// hand: uit één stuk, met nagels en manchet; handpalm aan de -y kant, vingers naar +z
function buildHand(R,skin=[.90,.70,.58],sleeve=[.15,.20,.30]){const M=HAND_MESH,bin=atob(M.d),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);const n=M.n,q=new DataView(u.buffer),g=new Geo(),io=10*n,lo=io+M.t*6,C=[skin,[.95,.78,.70],sc3(sleeve,.8)];
 for(let t=0;t<M.t;t++)for(let j=0;j<3;j++){const i=u[io+(t*3+j)*2]|u[io+(t*3+j)*2+1]<<8,p=[-q.getInt16(i*2,true)/80000,q.getInt16((n+i)*2,true)/80000,-q.getInt16((2*n+i)*2,true)/80000];let c=sc3(C[u[lo+t]],.6+.4*u[9*n+i]/255);if(u[lo+t]===0&&p[2]>.05)c=mixc(c,[.93,.62,.52],Math.min(.35,(p[2]-.05)*5));g.v(p,[-q.getInt8(6*n+i)/127,q.getInt8(7*n+i)/127,-q.getInt8(8*n+i)/127],c)}
 const sl=new Geo();sl.add(gCyl(.052,.038,0,1,(x,y,z)=>sc3(sleeve,.9+.2*noise3(x*60,y*9,z*60)),16,false));const cl=(x,y,z)=>sc3(sleeve,.9+.2*noise3(x*60,y*9,z*60)),up=new Geo(),eb=new Geo();up.add(gCyl(.052,.064,0,1,cl,16,false));eb.add(gEll(.0525,.0525,.0525,cl,14));return {h:R.mesh(g),sl:R.mesh(sl),up:R.mesh(up),el:R.mesh(eb)}}
// teken hand op plek p, handpalm tegen normaal n, vingers richting fwd; schouder sh
function drawHand(R,H,p,n,fwd,curl,sh){const M=M4.ch(frameM(V3.a(p,V3.k(n,.012)),n,fwd),M4.RX(-curl*.35));R.draw(H.h,M);
 // arm met vaste lengtes en een elleboog; reikt het net niet, dan leun je iets naar voren
 if(sh){const w=M4.xp(M,[0,.004,-.13]),U=.30,F=.275;let v=V3.s(w,sh),L=Math.hypot(...v)||.01;const ln=Math.min(.30,Math.max(0,L-.555));if(ln>0){sh=V3.a(sh,V3.k(v,ln/L));v=V3.s(w,sh);L=Math.hypot(...v)}
  const k=Math.max(1,L/.57,.10/L*0),u=U*k,f=F*k,d=V3.k(v,1/L),al=Math.max(.02,(u*u-f*f+L*L)/(2*L)),h=Math.sqrt(Math.max(0,u*u-al*al));let po=V3.s([0,-1,0],V3.k(d,-d[1]));po=V3.d(po,po)<.02?V3.n(V3.x(d,[1,0,0])):V3.n(po);
  const el=V3.a(sh,V3.a(V3.k(d,al),V3.k(po,h))),ax=q=>Math.abs(q[1])/Math.hypot(...q)>.9?[1,0,0]:[0,1,0],q1=V3.s(w,el),q2=V3.s(sh,el);
  R.draw(H.sl,frameM(el,q1,ax(q1),1,Math.hypot(...q1)*1.03,1));R.draw(H.up,frameM(el,q2,ax(q2),1,Math.hypot(...q2),1));R.draw(H.el,M4.T(...el))}}
function geoPts(g,step,keep){const o=[];for(let i=0;i<g.p.length/3;i+=step){const p=[g.p[i*3],g.p[i*3+1],g.p[i*3+2]],n=[g.n[i*3],g.n[i*3+1],g.n[i*3+2]];if(!keep||keep(p,n))o.push({p,n})}return o}
const MUDC=[[.3,.2,.11],[.38,.27,.15],[.47,.37,.24]];
function mudGeo(pts,amt,seed){const g=new Geo();pts.forEach((q,i)=>{const r=hash3(i,seed,.7);if(r>amt*q.w)return;const s=.025+hash3(i,seed,2.3)*.035,pp=V3.a(q.p,V3.k(q.n,.008)),c=Math.floor(hash3(i,seed,5)*3);
  g.add(gEll(1,.18,1.3,MUDC[c],7),orientM(pp,q.n,s));g.add(gEll(1,.18,1,MUDC[(c+1)%3],6),orientM(V3.a(pp,[s*.9,-s*.6,s*.3]),q.n,s*.55))});return g}
function gGrass(n,pick,c1=[.3,.52,.18],c2=[.55,.7,.28]){const g=new Geo();let k=0;
 for(let i=0;i<n*4&&k<n;i++){const x0=hash3(i,.3,7.1),z0=hash3(i,5.2,1.7),p=pick(x0,z0);if(!p)continue;k++;const [x,z,y=0]=p;
  const bl=3+Math.floor(hash3(i,2,2)*3);for(let b=0;b<bl;b++){const a=hash3(i,b,3)*6.28,h=.18+hash3(i,b,4)*.28,lean=.12,w=.035;
   const ca=Math.cos(a),sa=Math.sin(a),bx=x+ca*.04*b,bz=z+sa*.04*b,c=mixc(c1,c2,hash3(i,b,5)),tip=mixc(c,[.75,.8,.4],.35),n=V3.n([-sa*.3,1,ca*.3]);
   g.v([bx-sa*w,y,bz+ca*w],n,sc3(c,.65));g.v([bx+sa*w,y,bz-ca*w],n,sc3(c,.65));g.v([bx+ca*lean,y+h,bz+sa*lean],n,tip)}}
 return g}
const PCOL={10:[.075,.06,.05],1:[.93,.92,.88],2:[.055,.048,.045],4:[.86,.64,.52],5:[.26,.13,.065],6:[.93,.93,.92],7:[.10,.09,.09],8:[.30,.17,.09],9:[.62,.63,.65]};
function personGeo(M,jacket,helmet,opt={},only){const J=rgb(jacket||'#1b2a4a'),C={...PCOL,0:J,3:rgb(helmet||'#151515'),6:opt.pad||mixc([.95,.95,.94],J,.12),...opt.c},bin=atob(M.d),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
 const n=M.n,q=new DataView(u.buffer),g=new Geo(),io=10*n,lo=io+M.t*6;
 for(let t=0;t<M.t;t++){if(only&&!only(u[lo+t]))continue;const c=C[u[lo+t]]||J,k=[0,1,2].map(j=>u[io+(t*3+j)*2]|u[io+(t*3+j)*2+1]<<8);for(const mr of [1,-1])for(const i of mr>0?k:[k[0],k[2],k[1]]){const ao=u[9*n+i]/255;g.v([mr*q.getInt16(i*2,true)/8000,q.getInt16((n+i)*2,true)/8000,q.getInt16((2*n+i)*2,true)/8000],[mr*q.getInt8(6*n+i)/127,q.getInt8(7*n+i)/127,q.getInt8(8*n+i)/127],sc3(c,.45+.55*ao))}}
 return g}
// teugels: lopen van de hand naar het bit en bewegen mee met het hoofd
function drawReins(R,bm,hand,sp=1){const mod=R.lastMod;if(!mod||!mod.neckM||mod.alpaca)return;const L=R.reinM||(R.reinM=R.mesh(gCyl(1,1,0,1,[.10,.07,.05],6,false)));
 for(const s of [-1,1]){const a=M4.xp(bm,[s*hand[0],hand[1],hand[2]]),b=M4.xp(mod.neckM,mod.hd(.56,-.045,s*.066)),n=5;let p=a;for(let i=1;i<=n;i++){const t=i/n,q=V3.l(a,b,t);q[1]-=Math.sin(Math.PI*t)*.05*sp;const d=V3.s(q,p);R.draw(L,frameM(p,d,Math.abs(d[0])>.9?[0,0,1]:[1,0,0],.0065,Math.hypot(...d),.0065));p=q}}}
function buildRider(R,jacket,helmet){const tk=l=>l===5||l===6||l===9||l===10,m=R.mesh(personGeo(RIDER_MESH,jacket,helmet,{},l=>!tk(l)));m.tack=R.mesh(personGeo(RIDER_MESH,jacket,helmet,{},tk));m.reins=[.08,1.985,-.47];return m}
function gWheel(r,w,spokes,c,hub){const g=new Geo(),n=36;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=x=>[0,Math.cos(x)*(r-w),Math.sin(x)*(r-w)];g.add(gRod(p(a),p(b),w,w,c,6))}
 for(let i=0;i<spokes;i++){const a=i/spokes*6.2832;g.add(gRod([0,0,0],[0,Math.cos(a)*(r-w),Math.sin(a)*(r-w)],w*.45,w*.38,hub,5))}g.add(gCyl(r*.13,r*.13,-w*1.6,w*1.6,hub,12),M4.RZ(Math.PI/2));return g}
function buildSulky(R,jacket){const g=new Geo(),st=[.80,.81,.84],w=[.09,.09,.10];
 [-1,1].forEach(s=>{g.add(gWheel(.60,.022,24,w,[.78,.79,.82]),M4.T(s*.66,.60,2.05));
  let p=[s*.52,.80,2.0];for(const q of [[s*.50,.95,1.55],[s*.47,1.18,.9],[s*.44,1.30,.2],[s*.42,1.32,-.35]]){g.add(gRod(p,q,.02,.02,st,8));p=q}
  g.add(gRod([s*.52,.80,2.0],[s*.60,.60,2.05],.02,.02,st,8));g.add(gRod([s*.50,.95,1.55],[s*.24,.74,1.25],.014,.014,st,6));g.add(gRod([s*.42,1.31,-.12],[s*.33,1.36,-.10],.012,.012,[.12,.08,.06],6))});
 g.add(gRod([-.64,.60,2.05],[.64,.60,2.05],.022,.022,st,8));g.add(gRod([-.52,.80,2.0],[.52,.80,2.0],.02,.02,st,8));g.add(gEll(.23,.035,.20,[.10,.10,.11],14),M4.T(0,.87,2.02));g.add(gRod([-.24,.74,1.25],[.24,.74,1.25],.012,.012,st,6));
 // buiktuig
 for(let i=0;i<26;i++){const a=i/26*6.2832,b=(i+1)/26*6.2832,p=x=>[Math.sin(x)*.335,1.37+Math.cos(x)*.415,-.16];g.add(gRod(p(a),p(b),.014,.014,[.10,.07,.05],5))}
 g.add(personGeo(DRIVER_MESH,jacket,jacket,{c:{1:[.95,.95,.93]}}),M4.ch(M4.T(0,.97,2.03),M4.RX(.16)));
 const m=R.mesh(g);m.reins=[.08,1.25,1.60];m.slack=.6;return m}
function buildCarriage(R,empty){const g=new Geo(),bd=[.13,.17,.25],wh=[.09,.08,.08],red=[.62,.10,.08],wood=[.36,.21,.11],br=[.78,.62,.30];
 g.add(gBox(1.15,.10,2.3,bd),M4.T(0,.98,2.65));g.add(gBox(1.15,.34,1.0,bd),M4.T(0,1.18,3.25));g.add(gBox(1.18,.03,1.03,br),M4.T(0,1.36,3.25));g.add(gBox(1.1,.42,.06,bd),M4.ch(M4.T(0,1.22,1.55),M4.RX(-.35)));g.add(gBox(1.12,.025,.07,br),M4.ch(M4.T(0,1.43,1.47),M4.RX(-.35)));
 g.add(gBox(.95,.32,.44,bd),M4.T(0,1.2,2.45));for(const z of [2.45,3.35]){for(let i=0;i<4;i++)g.add(gEll(.135,.065,.23,[.45,.10,.08],10),M4.T(-.36+i*.24,z>3?1.42:1.40,z));for(let i=0;i<4;i++)g.add(gEll(.135,.19,.06,[.45,.10,.08],10),M4.ch(M4.T(-.36+i*.24,1.66,z+.26),M4.RX(.15)))}
 [[.72,2.0,.46],[-.72,2.0,.46],[.75,3.3,.56],[-.75,3.3,.56]].forEach(([x,z,r])=>g.add(gWheel(r,.03,12,wh,red),M4.T(x,r,z)));[[2.0,.46],[3.3,.56]].forEach(([z,r])=>g.add(gRod([-.74,r,z],[.74,r,z],.035,.035,wh,8)));
 [-1,1].forEach(s=>{for(const z of [2.0,3.3]){let p=[s*.5,.86,z-.42];for(const q of [[s*.5,.76,z-.2],[s*.5,.73,z],[s*.5,.76,z+.2],[s*.5,.86,z+.42]]){g.add(gRod(p,q,.022,.022,wh,6));p=q}}
  let p=[s*.46,.72,1.75];for(const q of [[s*.46,.95,1.1],[s*.45,1.18,.5],[s*.43,1.30,-.1],[s*.40,1.30,-.6]]){g.add(gRod(p,q,.032,.030,wood,8));p=q}
  g.add(gBox(.09,.16,.09,[.95,.85,.55]),M4.T(s*.64,1.36,1.6));g.add(gBox(.11,.03,.11,br),M4.T(s*.64,1.46,1.6));g.add(gRod([s*.33,1.32,-.76],[s*.40,.95,1.7],.012,.012,[.10,.07,.05],5))});
 for(let i=0;i<26;i++){const a=i/26*6.2832,b=(i+1)/26*6.2832,p=x=>[Math.sin(x)*.335,1.37+Math.cos(x)*.415,-.16];g.add(gRod(p(a),p(b),.018,.018,[.10,.07,.05],5))}
 if(!empty){g.add(personGeo(DRIVER_MESH,'#1f5a38','#141414',{c:{1:[.30,.27,.24]}}),M4.T(.22,1.50,2.42));g.add(personGeo(DRIVER_MESH,'#6a2a3a','#2a2320',{c:{1:[.20,.20,.26],8:[.55,.38,.18]}}),M4.T(0,1.52,3.32))}
 const m=R.mesh(g);if(empty)return m;m.reins=[.22,1.80,2.0];m.slack=.8;return m}
