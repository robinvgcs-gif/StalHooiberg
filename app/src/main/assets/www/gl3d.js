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
 add(g,m){for(let i=0;i<g.p.length;i+=3){const p=[g.p[i],g.p[i+1],g.p[i+2]],n=[g.n[i],g.n[i+1],g.n[i+2]];this.v(m?M4.xp(m,p):p,m?V3.n(M4.xd(m,n)):n,[g.c[i],g.c[i+1],g.c[i+2]])}return this}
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
let GFX='hoog';try{GFX=localStorage.getItem('hooiberg-gfx')||'hoog'}catch(e){}
function Renderer3D(cv){
 const gl=cv.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:true});if(!gl)return null;
 const hp=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT),P=hp&&hp.precision>0?'precision highp float;':'precision mediump float;';
 const vs=`attribute vec3 p,n,c;uniform mat4 VP,Mo;varying vec3 vN,vC,vW;void main(){vec4 w=Mo*vec4(p,1.);vW=w.xyz;vN=mat3(Mo)*n;vC=c;gl_Position=VP*w;}`;
 const fs=P+`varying vec3 vN,vC,vW;uniform vec3 L,sky,gnd,fogC,eye,tint;uniform float fogN,fogF,unlit,alpha,mat,shadowOn,detail,sunI,smT,wet;uniform mat4 LVP;uniform sampler2D SM;
 float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fbm(vec3 p){return n3(p)*.5+n3(p*2.03)*.25+n3(p*4.01)*.125+n3(p*8.02)*.0625;}
 float unp(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
 float shad(vec3 w,float nl){if(shadowOn<.5)return 1.;vec4 l=LVP*vec4(w,1.);vec3 q=l.xyz/l.w*.5+.5;if(q.x<.0||q.x>1.||q.y<.0||q.y>1.||q.z>1.)return 1.;
  float b=.0012+.004*(1.-nl),s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){s+=q.z-b>unp(texture2D(SM,q.xy+vec2(float(i),float(j))*smT))?0.:1.;}return s/9.;}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec3 base=vC*tint;
  if(mat>8.5){vec3 d=normalize((vW-eye)*.01);float sd=max(dot(d,normalize(L)),0.);vec3 c=mix(fogC,sky,pow(max(d.y,0.),.42));c=mix(c,gnd*.8,clamp(-d.y*4.,0.,1.));
   c+=vec3(1.,.86,.62)*pow(sd,5.)*.22*sunI+vec3(1.,.96,.86)*(pow(sd,900.)*2.5+pow(sd,60.)*.25)*sunI;gl_FragColor=vec4(c,1.);return;}
  if(unlit>.5){gl_FragColor=vec4(base,alpha);return;}
  vec3 N=normalize(vN);vec3 q=vW;
  if(detail>.5){float g=base.g-max(base.r,base.b);
   if(mat>3.5&&mat<4.5){base*=.9+.2*n3(q*vec3(55.,55.,9.))+.06*n3(q*4.);}
   else if(g>.04){base*=.7+.42*fbm(q*vec3(2.2,1.,2.2))+.16*(n3(q*31.)-.5);}
   else if(base.r>base.b+.1&&base.g>base.b){base*=.82+.32*fbm(q*vec3(1.3,9.,1.3))+.08*(n3(q*40.)-.5);}
   else base*=.92+.14*n3(q*5.);}
  base*=1.-.38*wet*(.7+.3*n3(q*12.));
  vec3 lin=pow(max(base,0.),vec3(2.2));vec3 Ld=normalize(L);float hw=step(3.5,mat)*step(mat,4.5)*.3,nl=max((dot(N,Ld)+hw)/(1.+hw),0.),sh=shad(vW,nl);
  vec3 hemi=mix(pow(gnd,vec3(2.2)),pow(sky,vec3(2.2)),N.y*.5+.5);vec3 V=normalize((eye-vW)*.01),H=normalize(Ld+V);
  float hair=step(3.5,mat)*step(mat,4.5);float sp=pow(max(dot(N,H),0.),mix(18.,40.,hair)+wet*60.)*(mix(.04,.16,hair)+wet*.9);
  vec3 sun=vec3(1.,.92,.78)*sunI*1.05;
  vec3 c=lin*(hemi*.62+sun*nl*(.08+.92*sh))+sun*sp*nl*sh;c+=pow(1.-max(dot(N,V),0.),4.)*pow(sky,vec3(2.2))*.22;
  c=pow(aces(c*.92),vec3(1./2.2));
  float dist=length((vW-eye)*.01)*100.,f=clamp((dist-fogN)/(fogF-fogN),0.,1.);f=f*f*(3.-2.*f);
  float sd=max(dot(normalize((vW-eye)*.01),Ld),0.);vec3 fc=fogC+vec3(1.,.85,.6)*pow(sd,6.)*.12*sunI;
  gl_FragColor=vec4(mix(c,fc,f),alpha);}`;
 const dvs=`attribute vec3 p;uniform mat4 LVP,Mo;void main(){gl_Position=LVP*Mo*vec4(p,1.);}`;
 const dfs=P+`void main(){vec4 e=fract(gl_FragCoord.z*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,v));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));return pr};
 const pr=prog(vs,fs),dp=prog(dvs,dfs);
 const A={},U={};['p','n','c'].forEach(k=>A[k]=gl.getAttribLocation(pr,k));
 ['VP','Mo','L','sky','gnd','fogC','eye','tint','fogN','fogF','unlit','alpha','mat','wet','shadowOn','detail','sunI','smT','LVP','SM'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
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
 const R={gl,shadows:GFX!=='laag'&&fbOk,detail:GFX!=='laag',
  mesh(g){const b=a=>{const x=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,x);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return x};return {p:b(g.p),n:b(g.n),c:b(g.c),k:g.p.length/3,sky:!!g.sky}},
  begin(cam,e){const dpr=Math.min(GFX==='laag'?1.25:2,devicePixelRatio||1);W=cv.clientWidth;Hh=cv.clientHeight;const w=Math.round(W*dpr),h=Math.round(Hh*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   env=e;Q=[];frameOn=true;VP=M4.mul(M4.persp(cam.fov||.9,W/Hh,.1,cam.far||400),M4.look(cam.eye,cam.at));R.eye=cam.eye;
   const r=cam.shadowR||28,Ld=V3.n(e.L),t=2*r/SMS,c=[Math.round(cam.at[0]/t)*t,0,Math.round(cam.at[2]/t)*t];
   LVP=M4.mul(ortho(r,1,160),M4.look(V3.a(c,V3.k(Ld,80)),c,Math.abs(Ld[1])>.99?[0,0,1]:[0,1,0]))},
  draw(me,m,o={}){if(!me)return;Q.push({me,m:m||M4.id(),o})},
  flush(){if(!frameOn)return;frameOn=false;const e=env;
   if(R.shadows){gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SMS,SMS);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(dp);
    [A.n,A.c].forEach(a=>gl.disableVertexAttribArray(a));gl.enableVertexAttribArray(DA);gl.uniformMatrix4fv(DU.LVP,false,LVP);
    for(const d of Q){if(d.me.sky||d.o.unlit||(d.o.alpha??1)<1||d.o.noShadow)continue;gl.uniformMatrix4fv(DU.Mo,false,d.m);bind(d.me,true);gl.drawArrays(gl.TRIANGLES,0,d.me.k)}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
   gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...e.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pr);['p','n','c'].forEach(k=>gl.enableVertexAttribArray(A[k]));
   gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform3fv(U.L,V3.n(e.L));gl.uniform3fv(U.sky,e.sky);gl.uniform3fv(U.gnd,e.gnd);gl.uniform3fv(U.fogC,e.fog);gl.uniform3fv(U.eye,R.eye);gl.uniform1f(U.fogN,e.fogN);gl.uniform1f(U.fogF,e.fogF);
   gl.uniform1f(U.shadowOn,R.shadows?1:0);gl.uniform1f(U.detail,R.detail?1:0);gl.uniform1f(U.sunI,e.sunI??1);gl.uniform1f(U.smT,1.2/SMS);gl.uniformMatrix4fv(U.LVP,false,LVP);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(U.SM,0);
   const one=d=>{const o=d.o,a=o.alpha??1;gl.uniformMatrix4fv(U.Mo,false,d.m);gl.uniform3fv(U.tint,o.tint||[1,1,1]);gl.uniform1f(U.unlit,o.unlit&&!d.me.sky?1:0);gl.uniform1f(U.alpha,a);gl.uniform1f(U.mat,d.me.sky?9:(o.mat||0));gl.uniform1f(U.wet,o.wet||0);
    if(a<1){gl.enable(gl.BLEND);gl.depthMask(false)}bind(d.me,false);gl.drawArrays(gl.TRIANGLES,0,d.me.k);if(a<1){gl.disable(gl.BLEND);gl.depthMask(true)}};
   Q.filter(d=>(d.o.alpha??1)>=1).forEach(one);Q.filter(d=>(d.o.alpha??1)<1).forEach(one);Q=[]},
  project(v){const x=VP[0]*v[0]+VP[4]*v[1]+VP[8]*v[2]+VP[12],y=VP[1]*v[0]+VP[5]*v[1]+VP[9]*v[2]+VP[13],w=VP[3]*v[0]+VP[7]*v[1]+VP[11]*v[2]+VP[15];return [(x/w*.5+.5)*W,(1-(y/w*.5+.5))*Hh,w>0]},
  size(){return [W,Hh]}
 };
 R.shadow=R.mesh(gDisc(1,[0,0,0]));
 R.blob=(x,z,rx,rz,a=.28,y=.03)=>R.draw(R.shadow,M4.ch(M4.T(x,y,z),M4.S(rx,1,rz)),{alpha:R.shadows?a*.45:a,unlit:1});
 return R;
}
const ENV={day:{L:[.5,.62,.35],sky:[.45,.65,.95],gnd:[.42,.38,.3],fog:[.8,.87,.94],fogN:45,fogF:260,sunI:1},
 hall:{L:[.2,1,.3],sky:[.9,.88,.82],gnd:[.5,.42,.32],fog:[.36,.3,.25],fogN:30,fogF:120},
 clinic:{L:[.3,1,.5],sky:[.95,.97,1],gnd:[.55,.55,.6],fog:[.86,.9,.92],fogN:18,fogF:60}};

/* ---------- omgeving ---------- */
function skyDome(top,hor){const g=gEll(190,190,190,(x,y)=>{const t=Math.max(0,y/190);return mixc(hor,top,Math.pow(t,.6))},18);g.sky=true;return g}
function gTree(x,z,s=1,kind=0){const g=new Geo(),tr=[.38,.25,.16];g.add(gCyl(.22*s,.16*s,0,2.6*s,tr,8),M4.T(x,0,z));
 if(kind===1){for(let i=0;i<3;i++)g.add(gCyl(1.9*s-i*.5*s,0,0,2.4*s,(X,Y,Z)=>mixc([.13,.35,.18],[.22,.5,.25],noise3(X,Y+i,Z)),10),M4.T(x,1.6*s+i*1.3*s,z))}
 else[[0,3.4,0,1.7],[.9,2.9,.4,1.2],[-.8,3,-.3,1.25],[.1,4.3,-.2,1.2]].forEach(([dx,dy,dz,r])=>g.add(gEll(r*s,r*s*.9,r*s,(X,Y,Z)=>mixc([.2,.45,.16],[.38,.62,.22],noise3(X*.9+x,Y*.9,Z*.9+z)),10),M4.T(x+dx*s,dy*s,z+dz*s)));
 return g}
function gCloud(x,y,z,s){const g=new Geo();[[0,0,0,1],[1.2,-.2,.2,.8],[-1.1,-.25,-.1,.75],[.4,.4,0,.7]].forEach(([a,b,c,r])=>g.add(gEll(r*s*1.4,r*s*.7,r*s,[1,1,1],10),M4.T(x+a*s,y+b*s,z+c*s)));return g}
function gFenceLine(a,b,h,c,rails=2,post=3){const g=new Geo(),L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(L/post));
 for(let i=0;i<=n;i++){const p=V3.l(a,b,i/n);g.add(gBox(.12,h,.12,c),M4.T(p[0],h/2,p[2]))}
 for(let r=1;r<=rails;r++){const y=h*r/(rails+.3);g.add(gRod([a[0],y,a[2]],[b[0],y,b[2]],.05,.05,c,6))}
 return g}
function gStand(x,z,len,rows,rot,roofC){const g=new Geo(),m=M4.ch(M4.T(x,0,z),M4.RY(rot));
 for(let r=0;r<rows;r++)g.add(gBox(len,.5,1,[.62,.64,.67]),M4.ch(m,M4.T(0,.25+r*.5,r*1)));
 const shirts=['#d33b2c','#2f6fd1','#f0b93a','#1f9a6a','#ffffff','#7b3fb3','#e0559a','#222222','#e08a1e'].map(rgb);
 for(let r=0;r<rows;r++)for(let i=0;i<len/.55;i++){if(hash3(i,r,x)<.25)continue;const px=-len/2+.3+i*.55,py=.5+r*.5,pz=r*1-.1;g.add(gBox(.32,.42,.26,shirts[Math.floor(hash3(r,i,z)*9)]),M4.ch(m,M4.T(px,py+.2,pz)));g.add(gEll(.12,.13,.12,[.93,.76,.62],6),M4.ch(m,M4.T(px,py+.55,pz)))}
 g.add(gBox(len+.4,.15,rows+1.4,rgb(roofC||'#2f6fd1')),M4.ch(m,M4.T(0,rows*.5+2.2,rows/2-.2)));
 [-len/2,len/2].forEach(px=>g.add(gBox(.15,rows*.5+2.2,.15,[.5,.5,.5]),M4.ch(m,M4.T(px,(rows*.5+2.2)/2,-.5))));
 return g}
function gFlag(x,z,c){const g=new Geo();g.add(gCyl(.04,.04,0,2.2,[.9,.9,.9],6),M4.T(x,0,z));g.add(gBox(.02,.32,.45,c),M4.T(x,2.0,z+.24));return g}

/* ---------- paard ---------- */
function horseWeight(h){const B=BREEDS[h.b];if(B.k==='alpaca')return 65;return Math.round(560*Math.pow(B.sc,3.2)*(h.age<1?.3:h.age<3?.7:1)/10)*10}
function coatFn(h){
 const C=COATS[h.coat]||COATS.bruin,base=rgb(C[1]),mane=rgb(C[2]),pat=C[3],white=[.96,.95,.92],dk=sc3(base,.55),seed=h.id||7;
 return (x,y,z)=>{
  let c=sc3(base,.92+.16*Math.max(0,Math.min(1,(y-1)/.6)));
  if(pat==='pinto'&&noise3(x*1.6+seed,y*1.6,z*1.4)>.56)c=white;
  if(pat==='spots'&&hash3(Math.floor(x*9),Math.floor(y*9),Math.floor(z*9))>.78)c=mane;
  if(pat==='blanket'&&z>.25&&y>1.15){c=white;if(hash3(Math.floor(x*8),Math.floor(y*8),Math.floor(z*8))>.8)c=mane}
  if(pat==='dapple'){const v=noise3(x*6,y*6,z*6);if(v>.6)c=sc3(c,1.25);if(y<1)c=sc3(c,.7)}
  if(pat==='roan'){if(hash3(x*40,y*40,z*40)>.55)c=mixc(c,white,.55)}
  if(pat==='dorsal'&&Math.abs(x)<.05&&y>1.6)c=mane;
  if(pat==='shine')c=sc3(c,1.12);
  if(pat==='donkey'&&y<1.05)c=mixc(c,[.88,.85,.8],.7);
  return c};
}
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
// hand: handpalm in xz-vlak, vingers naar +z, handpalm aan de -y kant
function buildHand(R,skin=[.93,.76,.62],sleeve=[.16,.26,.48]){const pal=new Geo();pal.add(gEll(.045,.017,.052,skin,12));pal.add(gEll(.03,.02,.035,skin,10,0,.004,-.045));
 const fing=[-.03,-.01,.01,.03].map((x,i)=>{const g=new Geo(),L=[.045,.052,.05,.04][i];g.add(gCyl(.0095,.0085,0,L,skin,8,false),M4.RX(Math.PI/2));g.add(gEll(.0095,.0095,.0095,skin,6,0,0,L));
  const g2=new Geo();g2.add(gCyl(.0085,.0075,0,L*.8,skin,8,false),M4.RX(Math.PI/2));g2.add(gEll(.0082,.0082,.009,skin,6,0,0,L*.8));g2.add(gEll(.006,.002,.007,[.97,.85,.8],6,0,.007,L*.75));return {a:R.mesh(g),b:R.mesh(g2),x,L}});
 const th=new Geo();th.add(gCyl(.011,.009,0,.045,skin,8,false),M4.RX(Math.PI/2));th.add(gEll(.0095,.0095,.01,skin,6,0,0,.045));
 const arm=new Geo();arm.add(gCyl(.028,.032,0,1,skin,10,false));const sl=new Geo();sl.add(gCyl(.048,.042,0,1,sleeve,12,false));sl.add(gCyl(.05,.05,.96,1.0,sc3(sleeve,.7),12,false));
 return {pal:R.mesh(pal),fing,th:R.mesh(th),arm:R.mesh(arm),sl:R.mesh(sl)}}
// teken hand op plek p, handpalm tegen normaal n, vingers richting fwd; curl 0..1; schouder s
function drawHand(R,H,p,n,fwd,curl,sh){const M=frameM(V3.a(p,V3.k(n,.022)),n,fwd);R.draw(H.pal,M);
 H.fing.forEach(f=>{const b=M4.ch(M,M4.T(f.x,0,.045),M4.RX(.15+curl*.5));R.draw(f.a,b);R.draw(f.b,M4.ch(b,M4.T(0,0,f.L),M4.RX(.2+curl*.7)))});
 R.draw(H.th,M4.ch(M,M4.T(.042,.004,-.01),M4.RY(.9),M4.RX(.2+curl*.3)));
 if(sh){const w=M4.xp(M,[0,.005,-.07]),d=V3.s(w,sh),L=Math.hypot(...d),cut=Math.max(.05,L-.16),side=V3.x(d,[0,1,0]);
  R.draw(H.arm,frameM(V3.a(sh,V3.k(d,cut/L)),d,side.every(v=>v===0)?[1,0,0]:side,1,L-cut,1));R.draw(H.sl,frameM(sh,d,side.every(v=>v===0)?[1,0,0]:side,1,cut,1))}}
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
function buildHorse(R,h){
 const B=BREEDS[h.b],C=COATS[h.coat]||COATS.bruin,base=rgb(C[1]),uni=B.k==='eenhoorn',donkey=B.k==='ezel';
 let mane=rgb(C[2]);if(C[3]==='fjord')mane=[.96,.93,.85];
 const cf=coatFn(h),white=[.96,.95,.92],hoofC=uni?[.92,.72,.2]:[.13,.1,.08],dark=[.03,.025,.02],mk=h.mk||{face:0,legs:0};
 const body=new Geo(),Z=[0,0,1],Y=[0,1,0],X=[1,0,0];let mod_mane=null;
 // romp: van achter (z+) naar voren (z-)
 const torso=[[1.22,1.64,1.54,.05],[1.14,1.76,1.26,.22],[.98,1.84,1.13,.32],[.72,1.86,1.08,.38],[.42,1.81,1.02,.4],[.1,1.78,.98,.41],[-.2,1.8,.98,.4],[-.45,1.86,1.0,.37],[-.65,1.9,1.05,.32],[-.82,1.82,1.1,.29],[-.96,1.66,1.16,.23],[-1.04,1.5,1.24,.07]];
 body.add(gLoft(torso.map(([z,t,b,w])=>({c:[0,(t+b)/2,z],u:X,v:Y,a:w,b:(t-b)/2})),cf,36));
 body.add(gEll(.22,.3,.2,cf,20,0,1.42,-.88));
 // hals met gebogen kam (apart, zodat hij kan knikken en draaien)
 const nk=new Geo(),ears=[];
 const nb=[0,1.5,-.72],np=[0,2.1,-1.42],ncp=[0,2.04,-.9];
 nk.add(gLoft(curveRings(nb,np,ncp,[[-.05,.23,.44,-.05],[0,.225,.42,-.04],[.2,.2,.33,-.03],[.45,.16,.25,-.02],[.75,.13,.19,0],[.93,.12,.17,0],[1.06,.115,.16,0]]),cf,24,false));
 // hoofd: van achterhoofd naar neus
 const hd=V3.n([0,-.74,-.67]),hp=V3.a(np,[0,.02,-.02]),hm=V3.a(hp,V3.k(hd,.66)),hc=V3.a(V3.a(hp,V3.k(hd,.33)),[0,.03,-.04]);
 const front=V3.n([0,.67,-.74]);
 const faceFn=(x,y,z,n)=>{const f=V3.d(n||[0,0,0],front),along=V3.d(V3.s([x,y,z],hp),hd);if(donkey&&along>.48)return [.88,.85,.8];
  if(!uni&&!donkey&&f>.3){if((mk.face===2&&Math.abs(x)<.05)||(mk.face===1&&Math.abs(x)<.045&&along>.12&&along<.24)||(mk.face===3&&Math.abs(x)<.09))return white}
  return along>.5?mixc(base,sc3(base,.62),Math.min(1,(along-.5)*6)):base};
 nk.add(gLoft(curveRings(hp,hm,hc,[[-.1,.04,.05,0],[-.06,.08,.1,0],[0,.105,.13,0],[.1,.135,.17,.01],[.22,.15,.215,-.035],[.34,.135,.2,-.05],[.5,.112,.145,-.025],[.66,.093,.112,-.005],[.82,.088,.1,0],[.92,.096,.1,-.005],[.98,.08,.085,-.01],[1,.03,.03,-.01]]),faceFn,24));
 const H=t=>V3.a(hp,V3.k(hd,t));
 // ronde kaken, wenkbrauwen, ogen met oogleden
 [-1,1].forEach(s=>{
  const e=V3.a(H(.2),[s*.125,.045,-.01]);
  nk.add(gEll(.03,.03,.04,faceFn,10),M4.T(e[0]-s*.006,e[1]+.025,e[2]-.004));
  nk.add(gEll(.016,.019,.027,[.05,.035,.025],12),M4.ch(M4.T(e[0]-s*.004,e[1],e[2]),M4.RY(s*.35)));
  nk.add(gEll(.0045,.0045,.0045,[1,1,1],6),M4.T(e[0]+s*.01,e[1]+.008,e[2]-.014));
  nk.add(gEll(.026,.012,.036,faceFn,10),M4.T(e[0]-s*.002,e[1]+.02,e[2]));
  // neusgaten als schuine sneetjes
  const ns=V3.a(H(.6),V3.a(V3.k(front,.045),[s*.052,0,0]));nk.add(gEll(.012,.032,.02,[.04,.03,.03],8),M4.ch(M4.T(...ns),M4.RZ(s*.35),M4.RX(-.4)));
  nk.add(gEll(.02,.035,.026,faceFn,8),M4.ch(M4.T(ns[0]+s*.008,ns[1]+.004,ns[2]+.006),M4.RZ(s*.35),M4.RX(-.4)));
  // oren: komvormig met donkere binnenkant
  const ear=V3.a(hp,[s*.075,.07,.07]),eL=donkey?.36:.17,eg=new Geo(),inC=sc3(base,.35),tipC=C[2]&&rgb(C[2])[0]<.2&&base[0]>.25?mane:base;
  eg.add(gLoft([{c:[0,0,0],u:X,v:Z,a:.045,b:.032},{c:[s*.012,eL*.45,.005],u:X,v:Z,a:.042,b:.03},{c:[s*.022,eL*.85,0],u:X,v:Z,a:.02,b:.014},{c:[s*.026,eL,0],u:X,v:Z,a:.004,b:.004}],(x,y)=>y>eL*.8?tipC:base,12));
  eg.add(gEll(.028,eL*.38,.01,inC,10),M4.T(s*.012,eL*.42,-.026));
  ears.push({m:R.mesh(eg),p:ear,s})});
 // lippen en kin
 nk.add(gEll(.065,.035,.055,sc3(base,.6),10),M4.T(...V3.a(H(.62),V3.k(front,-.055))));
 nk.add(gEll(.045,.03,.05,sc3(base,.55),8),M4.T(...V3.a(H(.56),V3.k(front,-.085))));
 nk.add(gRod(V3.a(H(.63),[-.055,0,0]),V3.a(H(.63),[.055,0,0]),.004,.004,[.08,.06,.05],6),M4.T(...V3.k(front,-.045)));
 // manen
 if(donkey){for(let i=0;i<12;i++){const t=i/11,p=bez(nb,ncp,np,t);nk.add(gEll(.035,.06,.05,mane,8,p[0],p[1]+.18-t*.05,p[2]+.06))}}
 else{const RB=[[1,.45,.7],[1,.75,.3],[1,.93,.35],[.45,.9,.6],[.4,.78,1],[.66,.5,1]];
  for(let gi=0;gi<8;gi++){const g=new Geo(),t=(gi+.5)/8,p=bez(nb,ncp,np,t),tg=bezT(nb,ncp,np,t),v=V3.n(V3.x(X,tg)),q=V3.a(p,V3.k(v,.3-.15*t+.03));
   g.add(gEll(.035,.04,.11,uni?RB[gi%6]:sc3(mane,.85),8),M4.ch(M4.T(...V3.k(v,-.015)),M4.RX(Math.atan2(tg[1],-tg[2]))));
   for(let j=0;j<14;j++){const u=(j/13-.5)/8,o=V3.a(V3.k(tg,u*1.05),V3.k(v,-.01)),hh=hash3(gi,j,1),len=(.22+.14*hh)*(B.f?1.5:1)*(B.k==='pony'?1.2:1),c=uni?RB[(gi+j)%6]:sc3(mane,.82+.3*hash3(gi,j,2));
    gStrand(g,V3.a(o,[.01+hh*.02,0,0]),V3.a(V3.k(v,-.5),[.75,-.4,0]),tg,len,.03,c,.2+hh*.2)}
   (mod_mane||(mod_mane=[])).push({m:R.mesh(g),q})}
  {const g=new Geo(),q=V3.a(hp,[0,.06,-.06]);for(let j=0;j<10;j++){const hh=hash3(j,7,1);gStrand(g,[(hh-.5)*.08,0,0],[(hh-.5)*.3,.2,-1],[1,0,0],.16+hh*.08,.022,uni?RB[j%6]:mane,1.4)}(mod_mane||(mod_mane=[])).push({m:R.mesh(g),q,fore:1})}}
 if(uni)nk.add(gCyl(.05,0,0,.55,(x,y)=>mixc([1,.95,.7],[.93,.72,.2],y/.55),12,false),M4.ch(M4.T(...V3.a(hp,[0,.05,-.12])),M4.RX(-.45)));
 if(!uni&&!donkey&&h.age>=1){const hc2=rgb(h.halter||'#d33b2c');nk.add(gLoft(curveRings(V3.a(H(.5),[0,.02,0]),V3.a(H(.5),[0,.021,0]),V3.a(H(.5),[0,.0205,0]),[[0,.135,.14,0],[1,.135,.14,0]]),hc2,18,false));
  nk.add(gLoft(curveRings(V3.a(H(.08),[0,0,0]),V3.a(H(.081),[0,0,0]),V3.a(H(.0805),[0,0,0]),[[0,.13,.16,0],[1,.13,.16,0]]),hc2,18,false))}
 // staart in stukjes (zwaait mee)
 let tail;if(donkey){tail=new Geo();tail.add(gCyl(.035,.025,0,-.6,base,8));tail.add(gEll(.07,.16,.07,mane,10,0,-.68,0));tail=R.mesh(tail)}
 else{const rr=[.06,.07,.08,.085,.08,.06,.02];tail=[0,1,2,3,4,5].map(i=>{const g=new Geo(),RB=[[1,.45,.7],[1,.75,.3],[1,.93,.35],[.45,.9,.6],[.4,.78,1],[.66,.5,1]];
  const tc=uni?RB[i]:(x,y,z)=>sc3(mane,.85+.25*noise3(x*40,y*6,z*40));
  g.add(gLoft([{c:[0,.02,0],u:X,v:Z,a:rr[i]*.7,b:rr[i]*.55},{c:[0,-.17,0],u:X,v:Z,a:rr[i+1]*.7,b:rr[i+1]*.55}],tc,10,false));
  const n=i<1?6:14;for(let j=0;j<n;j++){const a=j/n*6.283+i,hh=hash3(i,j,3),r=rr[i]*(.6+.4*hh),c=uni?RB[(i+j)%6]:sc3(mane,.8+.35*hash3(i,j,4));
   gStrand(g,[Math.cos(a)*r,0,Math.sin(a)*r*.75],[Math.cos(a)*(.12+.08*i/5),-1,Math.sin(a)*.1],[-Math.sin(a),0,Math.cos(a)],.24+.06*hh+(i===5?.12:0),.02,c,.1)}
  return R.mesh(g)})}
 // benen
 const legs={};
 [['LF',-1,1],['RF',1,1],['LH',-1,0],['RH',1,0]].forEach(([k,sd,f])=>{
  const sock=mk.legs===3||(mk.legs>=1&&k==='RF')||(mk.legs>=2&&k==='LH');const L1=f?.5:.59,L2=f?.7:.75;
  const pts=mane[0]<.2&&base[0]>.3&&!uni&&!donkey,lc=(x,y)=>sock&&y<-L2*.5?white:pts&&y<-.08?mixc(base,mane,Math.min(1,(-.08-y)*8)):(C[3]==='dorsal'||C[3]==='roan'||C[3]==='dapple'?sc3(base,.6):base);
  const up=f?gLoft(legRings([[.12,.16,.19,0],[0,.155,.18,0],[-.18,.12,.14,.01],[-.36,.085,.095,.01],[-L1-.02,.075,.08,0]]),cf,20,false):gLoft(legRings([[.18,.21,.3,.0],[0,.2,.28,.03],[-.22,.15,.2,.06],[-.44,.09,.12,.06],[-L1-.02,.075,.1,.05]]),cf,20,false);
  const lo=new Geo();
  lo.add(gLoft(legRings(f?[[.03,.07,.08,0],[-.05,.058,.065,0],[-.2,.048,.055,0],[-.44,.047,.052,.005],[-.5,.06,.065,.01],[-.55,.055,.058,-.012],[-.59,.05,.052,-.028]]:[[.03,.07,.1,.02],[-.06,.055,.075,.01],[-.25,.048,.058,0],[-.5,.047,.052,.005],[-.56,.06,.065,.01],[-.61,.055,.058,-.012],[-.64,.05,.052,-.026]]),lc,18));
  lo.add(f?gEll(.072,.075,.085,lc,12,0,-.02,-.008):gEll(.06,.08,.07,lc,12,0,0,.03));if(!f)lo.add(gEll(.035,.06,.05,lc,10,0,.04,.085));
  lo.add(gEll(.065,.055,.07,lc,12,0,f?-.5:-.56,.012));
  up.add(f?gEll(.15,.2,.17,cf,16,0,.08,0):gEll(.18,.26,.25,cf,16,0,.08,.03));
  if(f)up.add(gEll(.02,.035,.012,[.2,.17,.14],6,-sd*.075,-.32,.02));
  if(B.f)lo.add(gEll(.09,.13,.1,C[3]==='pinto'?white:sc3(mane,1.1),10,0,-L2+.14,.04));
  lo.add(gLoft(legRings([[-L2+.115,.056,.058,-.03],[-L2+.08,.066,.07,-.038],[-L2+.03,.078,.085,-.05],[-L2,.082,.09,-.055]]),hoofC,16));lo.add(gEll(.07,.004,.075,sc3(hoofC,.6),10,0,-L2+.002,-.05));
  legs[k]={up:R.mesh(up),lo:R.mesh(lo),upG:up,loG:lo,x:sd*(f?.2:.19),y:f?1.2:1.3,z:f?-.6:.58,L1,f,rest:f?0:.34}});
 return {body:R.mesh(body),bodyG:body,neck:R.mesh(nk),neckG:nk,nb,ears,mane:mod_mane||[],tail,legs,sc:B.sc*(h.age<1?.62:h.age<3?.85:1),w:horseWeight(h),donkey,alpaca:false,seed:(h.id||1)*1.37,dirt:h.dirt||0,wet:(h.sweat||0)/140};
}
function buildAlpaca(R,h){const C=COATS[h.coat]||COATS.alpaca,c=rgb(C[1]),g=new Geo(),fl=(x,y,z)=>sc3(c,.9+.2*noise3(x*12,y*12,z*12));
 g.add(gEll(.38,.36,.62,fl,14,0,1.0,0));g.add(gCyl(.16,.13,0,.85,fl,12),M4.ch(M4.T(0,1.2,-.5),M4.RX(-.15)));g.add(gEll(.15,.14,.22,fl,12,0,2.05,-.66));g.add(gEll(.1,.09,.1,sc3(c,1.15),10,0,2.0,-.86));
 [-1,1].forEach(s=>{g.add(gCyl(.035,0,0,.2,c,6,false),M4.T(s*.08,2.15,-.6));g.add(gEll(.03,.035,.02,[0,0,0],6),M4.T(s*.12,2.1,-.78))});
 const legs={};[['LF',-1,1],['RF',1,1],['LH',-1,0],['RH',1,0]].forEach(([k,s,f])=>{const up=new Geo();up.add(gCyl(.07,.06,0,-.35,fl,8));const lo=new Geo();lo.add(gCyl(.05,.04,0,-.4,sc3(c,.85),8));lo.add(gEll(.06,.03,.08,[.2,.15,.1],6,0,-.4,-.02));legs[k]={up:R.mesh(up),lo:R.mesh(lo),x:s*.17,y:.78,z:f?-.38:.4,L1:.35,f}});
 return {body:R.mesh(g),tail:R.mesh(gEll(.1,.12,.1,fl,8,0,-.05,0)),legs,sc:1,w:65,alpaca:true}}
const GAITS={walk:{LF:.5,RF:0,LH:.75,RH:.25,a:.26,f:1.1},trot:{LF:0,RH:0,RF:.5,LH:.5,a:.36,f:1.6},canter:{LH:0,RH:.16,LF:.32,RF:.44,a:.46,f:1.9},gallop:{LH:0,RH:.1,LF:.38,RF:.48,a:.56,f:2.3}};
function legPose(g,ph,k,front){const G=GAITS[g];if(!G)return [0,0];const a=2*Math.PI*(ph+G[k]),sw=Math.sin(a)*G.a,fl=Math.max(0,Math.cos(a));return front?[sw,-fl*G.a*1.9]:[sw*.85,fl*G.a*1.2]}
// st: {gait, ph, jump(-1..1: >0 omhoog, <0 omlaag, 0 niet), pitch, tail, head}
function horseMudPts(mod){if(mod.mudPts)return mod.mudPts;const B=mod.bodyG?geoPts(mod.bodyG,7,(p,n)=>p[2]>-1.25&&n[1]<.6).map(q=>({...q,w:q.p[1]<1.12?1:q.p[1]<1.4?.45:.1})):[];
 const L={};for(const k in mod.legs){const l=mod.legs[k];if(!l.upG)continue;L[k]={up:geoPts(l.upG,5).map(q=>({...q,w:.5})),lo:geoPts(l.loG,3,p=>p[1]>-.6).map(q=>({...q,w:1}))}}
 return mod.mudPts={B,L}}
function horseMud(R,mod,dirt){const k=Math.round(dirt/12);if(mod.mudK===k)return mod.mudM;mod.mudK=k;if(!k){mod.mudM=null;return null}
 const P=horseMudPts(mod),a=k*12/100,M={body:R.mesh(mudGeo(P.B,a*.9,mod.seed)),legs:{}};for(const lk in P.L)M.legs[lk]={up:R.mesh(mudGeo(P.L[lk].up,a,mod.seed+lk.charCodeAt(0))),lo:R.mesh(mudGeo(P.L[lk].lo,Math.min(1,a*1.6),mod.seed+lk.charCodeAt(1)))};
 return mod.mudM=M}
function legMats(mod,bodyM,g,ph,st={}){const o={};for(const k in mod.legs){const L=mod.legs[k];let [a1,a2]=legPose(g,ph,k,L.f);if(L.rest){a1-=L.rest;a2+=L.rest}
  if(st.jump){const j=st.jump;if(L.f){a1=j>0?1.15:.45;a2=j>0?-2.0:-.2}else{a1=j>0?-.75:.55;a2=j>0?.25:1.1}}
  if(st.kick&&!L.f&&k==='RH'){a1=-1.2;a2=.2}
  const hip=M4.ch(bodyM,M4.T(L.x,L.y,L.z),M4.RX(a1));o[k]={up:hip,lo:M4.ch(hip,M4.T(0,-L.L1,0),M4.RX(a2))}}return o}
function drawHorse(R,mod,root,st){
 const ph=st.ph||0,g=st.gait||'halt',bob=g==='halt'?Math.sin(ph*2)*.008:Math.abs(Math.sin(ph*Math.PI*2))*(g==='walk'?.02:g==='trot'?.06:.08);
 const bodyM=M4.ch(root,M4.S(mod.sc),M4.T(0,bob,0),M4.RX(st.pitch||0)),HM={mat:4,wet:Math.min(1,st.wet??mod.wet??0)};st.dirt=st.dirt??mod.dirt;
 const tt=performance.now()/1000,sd=mod.seed||1,breath=1+Math.sin(tt*(g==='halt'?1.6:3.5)+sd)*.012;
 R.draw(mod.body,M4.ch(bodyM,M4.T(0,1.4,0),M4.S(breath,1+(breath-1)*.6,1),M4.T(0,-1.4,0)),HM);
 let neckM=bodyM;mod.neckM=bodyM;
 if(mod.neck){const nodA=g==='walk'?.07:g==='trot'?.03:g==='canter'?.09:g==='gallop'?.12:.015,nod=Math.sin(ph*Math.PI*(g==='walk'?4:2)+(g==='halt'?tt*.7+sd:0))*nodA+(st.headDown||0)+(st.jump?(st.jump>0?.18:-.12):0),look=Math.max(-.7,Math.min(.7,st.look||0));
  neckM=M4.ch(bodyM,M4.T(...mod.nb),M4.RY(look),M4.RX(-nod),M4.T(-mod.nb[0],-mod.nb[1],-mod.nb[2]));R.draw(mod.neck,neckM,HM);mod.neckM=neckM;
  mod.ears.forEach((e,i)=>{const fl=Math.max(0,Math.sin(tt*.9+sd*3+i*2.1))**12,back=st.ears<0?-.9:st.ears>0?.25:(g==='gallop'?-.25:0);
   R.draw(e.m,M4.ch(neckM,M4.T(...e.p),M4.RX(back-fl*.5),M4.RZ(e.s*(.12+fl*.5)),M4.RY(-e.s*fl*.6)),HM)})}
 const LM=legMats(mod,bodyM,g,ph,st);for(const k in LM){R.draw(mod.legs[k].up,LM[k].up,HM);R.draw(mod.legs[k].lo,LM[k].lo,HM)}
 const mud=st.dirt>4&&!mod.alpaca?horseMud(R,mod,st.dirt):null;
 if(mud){const MM={mat:0,wet:HM.wet*.5};R.draw(mud.body,bodyM,MM);for(const k in LM)if(mud.legs[k]){R.draw(mud.legs[k].up,LM[k].up,MM);R.draw(mud.legs[k].lo,LM[k].lo,MM)}}
 const speed=g==='gallop'?1:g==='canter'?.75:g==='trot'?.45:g==='walk'?.15:0,wind=st.wind||0,t=performance.now()/1000;
 if(mod.mane)mod.mane.forEach((mn,i)=>{const sw=Math.sin(ph*Math.PI*2*(speed?1:.3)-i*.7+t*(speed?0:1.3))*(.08+speed*.25)+wind*.25*Math.sin(t*2.1+i)+(st.shake||0)*Math.sin(t*30+i);
  const lift=mn.fore?-speed*.5:speed*.7+(HM.wet>.4?-.2:0);R.draw(mn.m,M4.ch(neckM,M4.T(...mn.q),M4.RZ(mn.fore?sw*.5:sw-(HM.wet>.4?.25:0)),M4.RX(mn.fore?lift:lift*.6)),HM)});
 const tw=(st.tail||0)+Math.sin(ph*Math.PI*2)*.12+wind*.2*Math.sin(t*1.7),lift=g==='gallop'?.7:g==='canter'?.45:g==='trot'?.15:0;
 if(Array.isArray(mod.tail)){let m=M4.ch(bodyM,M4.T(0,1.6,1.12),M4.RX(-.55-lift-(st.jump?.5:0)));
  mod.tail.forEach((seg,i)=>{m=M4.ch(m,M4.RZ(tw*.45+Math.sin(ph*Math.PI*2-i*.8+t*(speed?0:.9))*(.06+speed*.1)*(1+i*.4)),M4.RX(.1+i*.05-lift*.12));R.draw(seg,m,HM);m=M4.ch(m,M4.T(0,-.17,0))})}
 else R.draw(mod.tail,M4.ch(bodyM,mod.alpaca?M4.T(0,1.15,.62):M4.T(0,1.6,1.12),M4.RX(mod.alpaca?-.3:-.3-lift-(st.jump?.5:0)),M4.RZ(tw)),HM);
 return bodyM;
}
function buildRider(R,jacket,helmet){const g=new Geo(),J=rgb(jacket||'#1b2a4a'),Hc=rgb(helmet||'#151515'),skin=[.94,.78,.64],pants=[.96,.95,.92],boot=[.08,.07,.07];
 g.add(gEll(.34,.06,.42,[.45,.27,.15],10,0,1.84,-.08));g.add(gBox(.62,.04,.6,[.96,.96,.96]),M4.T(0,1.8,-.06));
 g.add(gEll(.19,.3,.13,J,12,0,2.3,-.02));g.add(gEll(.16,.14,.14,pants,10,0,2.0,0));
 g.add(gEll(.11,.12,.11,skin,10,0,2.72,-.06));g.add(gEll(.125,.09,.13,Hc,10,0,2.79,-.06));g.add(gBox(.16,.02,.08,Hc),M4.T(0,2.75,-.18));
 [-1,1].forEach(s=>{g.add(gRod([s*.17,2.0,0],[s*.3,1.72,-.2],.075,.065,pants));g.add(gRod([s*.3,1.72,-.2],[s*.3,1.32,-.02],.06,.055,boot));
  g.add(gRod([s*.2,2.45,-.02],[s*.2,2.15,-.24],.05,.045,J));g.add(gRod([s*.2,2.15,-.24],[s*.08,2.05,-.5],.045,.04,J));g.add(gEll(.04,.04,.04,[.9,.9,.9],6,s*.08,2.05,-.52))});
 g.add(gRod([-.08,2.05,-.52],[-.12,2.0,-1.3],.008,.008,[.3,.18,.1],4));g.add(gRod([.08,2.05,-.52],[.12,2.0,-1.3],.008,.008,[.3,.18,.1],4));
 return R.mesh(g)}
function buildSulky(R,jacket){const g=new Geo(),J=rgb(jacket),w=[.12,.12,.13];
 [-1,1].forEach(s=>{g.add(gCyl(.62,.62,0,.06,w,20),M4.ch(M4.T(s*.7,.62,2.15),M4.RZ(Math.PI/2)));g.add(gCyl(.08,.08,-.02,.08,[.8,.8,.8],8),M4.ch(M4.T(s*.7,.62,2.15),M4.RZ(Math.PI/2)));
  g.add(gRod([s*.68,.62,2.15],[s*.32,1.3,-.2],.025,.025,[.85,.85,.88],6))});
 g.add(gRod([-.7,.62,2.15],[.7,.62,2.15],.03,.03,[.8,.8,.82],6));g.add(gBox(.4,.08,.4,[.2,.2,.22]),M4.T(0,.95,2.1));
 g.add(gEll(.2,.28,.16,J,10,0,1.32,2.12));g.add(gEll(.11,.12,.11,[.94,.78,.64],8,0,1.72,2.1));g.add(gEll(.125,.1,.13,J,8,0,1.79,2.1));
 [-1,1].forEach(s=>{g.add(gRod([s*.12,.98,2.0],[s*.18,1.0,1.5],.06,.05,[.96,.95,.92]));g.add(gRod([s*.18,1.0,1.5],[s*.22,.55,1.3],.05,.045,[.1,.1,.1]));g.add(gRod([s*.18,1.42,2.1],[s*.15,1.25,1.7],.045,.04,J))});
 return R.mesh(g)}
function buildCarriage(R){const g=new Geo(),bd=[.18,.22,.3],wh=[.1,.1,.11],red=[.75,.15,.12];
 g.add(gBox(1.3,.35,2.2,bd),M4.T(0,.95,2.6));g.add(gBox(1.1,.5,.5,bd),M4.T(0,1.3,3.4));
 [[.72,2.0,.48],[-.72,2.0,.48],[.75,3.3,.55],[-.75,3.3,.55]].forEach(([x,z,r])=>{g.add(gCyl(r,r,0,.08,wh,18),M4.ch(M4.T(x,r,z),M4.RZ(Math.PI/2)));g.add(gCyl(r*.25,r*.25,-.02,.1,red,10),M4.ch(M4.T(x,r,z),M4.RZ(Math.PI/2)))});
 [-1,1].forEach(s=>g.add(gRod([s*.45,1.0,1.6],[s*.35,1.3,-.5],.035,.03,[.4,.26,.15],6)));
 const J=[.12,.35,.2];g.add(gEll(.2,.28,.15,J,10,0,1.85,2.2));g.add(gEll(.11,.12,.11,[.94,.78,.64],8,0,2.27,2.18));g.add(gCyl(.13,.13,0,.18,[.08,.08,.08],10),M4.T(0,2.32,2.18));
 g.add(gEll(.18,.25,.14,J,10,0,1.85,3.4));g.add(gEll(.1,.11,.1,[.94,.78,.64],8,0,2.22,3.4));
 [-1,1].forEach(s=>g.add(gRod([s*.2,2.0,2.1],[s*.1,1.8,1.6],.045,.04,J)));
 return R.mesh(g)}
