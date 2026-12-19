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
function Renderer3D(cv){
 const gl=cv.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:true});if(!gl)return null;
 const vs=`attribute vec3 p,n,c;uniform mat4 VP,Mo;varying vec3 vN,vC,vW;void main(){vec4 w=Mo*vec4(p,1.);vW=w.xyz;vN=mat3(Mo)*n;vC=c;gl_Position=VP*w;}`;
 const fs=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vN,vC,vW;uniform vec3 L,sky,gnd,fogC,eye,tint;uniform float fogN,fogF,unlit,alpha;
 void main(){vec3 base=vC*tint;if(unlit>.5){gl_FragColor=vec4(base,alpha);return;}vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float d=max(dot(N,L),0.);vec3 hemi=mix(gnd,sky,N.y*.5+.5);
 vec3 c=base*(hemi*.62+d*vec3(1.,.95,.86)*.72);vec3 V=normalize((eye-vW)*.01);c+=pow(max(dot(N,normalize(L+V)),0.),28.)*.16*d;float rim=pow(1.-max(dot(N,V),0.),3.);c+=rim*sky*.12;
 float f=clamp((length((vW-eye)*.01)*100.-fogN)/(fogF-fogN),0.,1.);gl_FragColor=vec4(mix(c,fogC,f*f*(3.-2.*f)),alpha);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 const A={},U={};['p','n','c'].forEach(k=>{A[k]=gl.getAttribLocation(pr,k);gl.enableVertexAttribArray(A[k])});
 ['VP','Mo','L','sky','gnd','fogC','eye','tint','fogN','fogF','unlit','alpha'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 let VP=M4.id(),W=1,Hh=1;
 const R={gl,
  mesh(g){const b=a=>{const x=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,x);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return x};return {p:b(g.p),n:b(g.n),c:b(g.c),k:g.p.length/3}},
  begin(cam,env){const dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;Hh=cv.clientHeight;const w=Math.round(W*dpr),h=Math.round(Hh*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   gl.viewport(0,0,w,h);gl.clearColor(...env.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   VP=M4.mul(M4.persp(cam.fov||.9,W/Hh,.1,cam.far||400),M4.look(cam.eye,cam.at));
   gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform3fv(U.L,V3.n(env.L));gl.uniform3fv(U.sky,env.sky);gl.uniform3fv(U.gnd,env.gnd);gl.uniform3fv(U.fogC,env.fog);gl.uniform3fv(U.eye,cam.eye);gl.uniform1f(U.fogN,env.fogN);gl.uniform1f(U.fogF,env.fogF)},
  draw(me,m,o={}){if(!me)return;gl.uniformMatrix4fv(U.Mo,false,m||M4.id());gl.uniform3fv(U.tint,o.tint||[1,1,1]);gl.uniform1f(U.unlit,o.unlit?1:0);const a=o.alpha??1;gl.uniform1f(U.alpha,a);
   if(a<1){gl.enable(gl.BLEND);gl.depthMask(false)}
   [['p',me.p],['n',me.n],['c',me.c]].forEach(([k,b])=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(A[k],3,gl.FLOAT,false,0,0)});
   gl.drawArrays(gl.TRIANGLES,0,me.k);if(a<1){gl.disable(gl.BLEND);gl.depthMask(true)}},
  project(v){const x=VP[0]*v[0]+VP[4]*v[1]+VP[8]*v[2]+VP[12],y=VP[1]*v[0]+VP[5]*v[1]+VP[9]*v[2]+VP[13],w=VP[3]*v[0]+VP[7]*v[1]+VP[11]*v[2]+VP[15];return [(x/w*.5+.5)*W,(1-(y/w*.5+.5))*Hh,w>0]},
  size(){return [W,Hh]}
 };
 R.shadow=R.mesh(gDisc(1,[0,0,0]));
 R.blob=(x,z,rx,rz,a=.28,y=.03)=>R.draw(R.shadow,M4.ch(M4.T(x,y,z),M4.S(rx,1,rz)),{alpha:a,unlit:1});
 return R;
}
const ENV={day:{L:[.45,.85,.35],sky:[.62,.78,.98],gnd:[.42,.38,.3],fog:[.82,.9,.96],fogN:40,fogF:230},
 hall:{L:[.2,1,.3],sky:[.9,.88,.82],gnd:[.5,.42,.32],fog:[.36,.3,.25],fogN:30,fogF:120},
 clinic:{L:[.3,1,.5],sky:[.95,.97,1],gnd:[.55,.55,.6],fog:[.86,.9,.92],fogN:18,fogF:60}};

/* ---------- omgeving ---------- */
function skyDome(top,hor){return gEll(190,190,190,(x,y)=>{const t=Math.max(0,y/190);return mixc(hor,top,Math.pow(t,.6))},18)}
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
function buildHorse(R,h){
 const B=BREEDS[h.b],C=COATS[h.coat]||COATS.bruin,base=rgb(C[1]),uni=B.k==='eenhoorn',donkey=B.k==='ezel';
 let mane=rgb(C[2]);if(C[3]==='fjord')mane=[.96,.93,.85];
 const cf=coatFn(h),white=[.96,.95,.92],hoofC=uni?[.92,.72,.2]:[.16,.12,.1],dark=[.05,.04,.04];
 const mk=h.mk||{face:0,legs:0};
 const body=new Geo();
 body.add(gEll(.37,.36,.95,cf,18,0,1.42,0));
 body.add(gEll(.35,.4,.42,cf,14,0,1.42,-.62));
 body.add(gEll(.4,.41,.46,cf,14,0,1.47,.66));
 // hals en hoofd
 const neckM=M4.ch(M4.T(0,1.52,-.8),M4.RX(-.85));
 body.add(gCyl(.28,.15,0,.86,cf,14),neckM);
 body.add(gEll(.16,.17,.19,cf,10),M4.ch(neckM,M4.T(0,.84,.02)));
 const headM=M4.ch(M4.T(0,1.93,-1.68),M4.RX(.88));
 const faceFn=(x,y,z)=>{if(donkey&&y<-.05)return [.9,.87,.82];if(!uni&&!donkey&&((mk.face===2&&Math.abs(x)<.06&&z<0)||(mk.face===1&&Math.abs(x)<.05&&y>.1&&y<.22&&z<0)||(mk.face===3&&z<-.05)))return white;return base};
 body.add(gEll(.17,.36,.19,faceFn,14),headM);
 body.add(gEll(.135,.14,.16,donkey?[.9,.87,.82]:sc3(base,.9),12),M4.ch(headM,M4.T(0,-.32,-.03)));
 [-1,1].forEach(s=>{body.add(gEll(.025,.025,.02,dark,6),M4.ch(headM,M4.T(s*.06,-.42,-.12)));
  body.add(gEll(.035,.04,.03,dark,8),M4.ch(headM,M4.T(s*.155,.12,-.06)));
  body.add(gEll(.012,.012,.012,[1,1,1],5),M4.ch(headM,M4.T(s*.17,.135,-.075)));
  const earL=donkey?.42:.17;body.add(gCyl(.05,0,0,earL,base,8,false),M4.ch(headM,M4.T(s*.08,.33,.1),M4.RZ(-s*.25),M4.RX(-.3)))});
 // manen
 for(let i=0;i<10;i++){const t=i/9,p=M4.xp(neckM,[0,.06+t*.84,.2-t*.06]);body.add(gEll(.05,donkey?.07:.12,.1,mane,7),M4.ch(M4.T(...p),M4.RX(-.85+(donkey?0:.35)),M4.RZ(i%2?.15:-.15)))}
 if(!donkey)body.add(gEll(.05,.12,.06,mane,7),M4.ch(headM,M4.T(0,.38,-.12),M4.RX(.6)));
 if(uni)body.add(gCyl(.05,0,0,.55,(x,y)=>mixc([1,.95,.7],[.93,.72,.2],y/.55),10,false),M4.ch(headM,M4.T(0,.34,-.17),M4.RX(.45)));
 if(!uni&&!donkey&&h.age>=1){const hc=rgb(h.halter||'#d33b2c');body.add(gCyl(.15,.15,0,.035,hc,14,false),M4.ch(headM,M4.T(0,-.2,-.02)));body.add(gCyl(.19,.19,0,.035,hc,14,false),M4.ch(headM,M4.T(0,.2,.02),M4.RX(-.2)))}
 // staart
 const tail=new Geo();if(donkey){tail.add(gCyl(.04,.03,0,-.6,base,6));tail.add(gEll(.07,.16,.07,mane,8,0,-.68,0))}
 else[[0,-.1,.12,.2],[0,-.38,.13,.24],[0,-.68,.12,.22],[0,-.92,.09,.16]].forEach(([x,y,rx,ry])=>tail.add(gEll(rx,ry,rx,uni?(X,Y)=>[[1,.45,.7],[1,.75,.3],[1,.93,.35],[.45,.9,.6],[.4,.78,1],[.66,.5,1]][Math.max(0,Math.min(5,Math.floor(-Y*5.5)))]:mane,8,x,y,0)));
 const legs={};
 [['LF',-1,1],['RF',1,1],['LH',-1,0],['RH',1,0]].forEach(([k,s,f],i)=>{
  const sock=mk.legs===3||(mk.legs>=1&&k==='RF')||(mk.legs>=2&&k==='LH');
  const L1=f?.5:.55,L2=f?.7:.75;
  const up=new Geo();if(f){up.add(gEll(.15,.28,.17,cf,10,0,-.08,0));up.add(gCyl(.1,.075,-.1,-L1,cf,10))}else{up.add(gEll(.18,.32,.24,cf,10,0,-.12,.04));up.add(gCyl(.1,.07,-.15,-L1,cf,10))}
  const lo=new Geo(),lc=(x,y)=>sock&&y<-L2*.45?white:(C[3]==='dorsal'||C[3]==='roan'?sc3(base,.6):base);
  lo.add(gEll(.065,.07,.07,lc,8));lo.add(gCyl(.052,.048,0,-(L2-.2),lc,8,false));lo.add(gEll(.065,.07,.065,lc,8,0,-(L2-.2),.01));lo.add(gCyl(.055,.06,-(L2-.2),-(L2-.11),lc,8,false));lo.add(gCyl(.07,.085,-(L2-.11),-L2,hoofC,10));
  if(B.f)lo.add(gEll(.09,.12,.09,C[3]==='pinto'?white:sc3(mane,1.1),8,0,-(L2-.16),.03));
  legs[k]={up:R.mesh(up),lo:R.mesh(lo),x:s*(f?.2:.19),y:f?1.2:1.3,z:f?-.62:.68,L1,f}});
 const w=horseWeight(h);
 return {body:R.mesh(body),tail:R.mesh(tail),legs,sc:B.sc*(h.age<1?.62:h.age<3?.85:1),w,donkey,alpaca:false};
}
function buildAlpaca(R,h){const C=COATS[h.coat]||COATS.alpaca,c=rgb(C[1]),g=new Geo(),fl=(x,y,z)=>sc3(c,.9+.2*noise3(x*12,y*12,z*12));
 g.add(gEll(.38,.36,.62,fl,14,0,1.0,0));g.add(gCyl(.16,.13,0,.85,fl,12),M4.ch(M4.T(0,1.2,-.5),M4.RX(-.15)));g.add(gEll(.15,.14,.22,fl,12,0,2.05,-.66));g.add(gEll(.1,.09,.1,sc3(c,1.15),10,0,2.0,-.86));
 [-1,1].forEach(s=>{g.add(gCyl(.035,0,0,.2,c,6,false),M4.T(s*.08,2.15,-.6));g.add(gEll(.03,.035,.02,[0,0,0],6),M4.T(s*.12,2.1,-.78))});
 const legs={};[['LF',-1,1],['RF',1,1],['LH',-1,0],['RH',1,0]].forEach(([k,s,f])=>{const up=new Geo();up.add(gCyl(.07,.06,0,-.35,fl,8));const lo=new Geo();lo.add(gCyl(.05,.04,0,-.4,sc3(c,.85),8));lo.add(gEll(.06,.03,.08,[.2,.15,.1],6,0,-.4,-.02));legs[k]={up:R.mesh(up),lo:R.mesh(lo),x:s*.17,y:.78,z:f?-.38:.4,L1:.35,f}});
 return {body:R.mesh(g),tail:R.mesh(gEll(.1,.12,.1,fl,8,0,-.05,0)),legs,sc:1,w:65,alpaca:true}}
const GAITS={walk:{LF:.5,RF:0,LH:.75,RH:.25,a:.26,f:1.1},trot:{LF:0,RH:0,RF:.5,LH:.5,a:.36,f:1.6},canter:{LH:0,RH:.16,LF:.32,RF:.44,a:.46,f:1.9},gallop:{LH:0,RH:.1,LF:.38,RF:.48,a:.56,f:2.3}};
function legPose(g,ph,k,front){const G=GAITS[g];if(!G)return [0,0];const a=2*Math.PI*(ph+G[k]),sw=Math.sin(a)*G.a,fl=Math.max(0,Math.cos(a));return front?[sw,-fl*G.a*1.9]:[sw*.85,fl*G.a*1.2]}
// st: {gait, ph, jump(-1..1: >0 omhoog, <0 omlaag, 0 niet), pitch, tail, head}
function drawHorse(R,mod,root,st){
 const ph=st.ph||0,g=st.gait||'halt',bob=g==='halt'?Math.sin(ph*2)*.008:Math.abs(Math.sin(ph*Math.PI*2))*(g==='walk'?.02:g==='trot'?.06:.08);
 const bodyM=M4.ch(root,M4.S(mod.sc),M4.T(0,bob,0),M4.RX(st.pitch||0));
 R.draw(mod.body,bodyM);
 for(const k in mod.legs){const L=mod.legs[k];let [a1,a2]=legPose(g,ph,k,L.f);
  if(st.jump){const j=st.jump;if(L.f){a1=j>0?1.15:.45;a2=j>0?-2.0:-.2}else{a1=j>0?-.75:.55;a2=j>0?.25:1.1}}
  if(st.kick&&!L.f&&k==='RH'){a1=-1.2;a2=.2}
  const hip=M4.ch(bodyM,M4.T(L.x,L.y,L.z),M4.RX(a1));R.draw(L.up,hip);R.draw(L.lo,M4.ch(hip,M4.T(0,-L.L1,0),M4.RX(a2)))}
 const tw=(st.tail||0)+Math.sin(ph*Math.PI*2)*.12;
 R.draw(mod.tail,M4.ch(bodyM,mod.alpaca?M4.T(0,1.15,.62):M4.T(0,1.6,1.12),M4.RX(mod.alpaca?-.3:-.3-(g==='gallop'?.7:g==='canter'?.45:g==='trot'?.15:0)-(st.jump?.5:0)),M4.RZ(tw)));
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
