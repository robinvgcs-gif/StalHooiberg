#include "sdf.h"
// rechterhand, vingers naar -z, handpalm omlaag (-y), duim naar -x
static F cap3(V p,V a,V b,F r0,F r1){V ab=b-a;F t=min(1.f,max(0.f,dot(p-a,ab)/dot(ab,ab)));return len(p-(a+ab*t))-(r0+(r1-r0)*t);}
static F hand_(V p,int*lab){F d=ell(p,{0,0,-.012},{.041,.0155,.050});d=smin(d,ell(p,{-.024,-.004,.012},{.020,.017,.032}),.02f);d=smin(d,ell(p,{.024,-.003,.014},{.017,.015,.034}),.02f);
 d=smin(d,cap3(p,{0,.001,.03},{0,.004,.095},.024f,.026f),.025f);
 struct Fg{F x,z,l,s;};Fg f[4]={{-.029f,-.052f,.076f,-.10f},{-.0095f,-.058f,.086f,-.02f},{.0105f,-.056f,.079f,.05f},{.0285f,-.047f,.060f,.15f}};int nail=0;
 for(auto&g:f){V a{g.x,.001f,g.z+.012f},dir{g.s,0,-1};dir=norm(dir);V k1=a+dir*(g.l*.52f)+V{0,.0035f,0},k2=k1+dir*(g.l*.30f)+V{0,-.0045f,0},k3=k2+dir*(g.l*.24f)+V{0,-.0055f,0};F q=cap3(p,a,k1,.0092f,.0083f);q=smin(q,cap3(p,k1,k2,.0084f,.0076f),.004f);q=smin(q,cap3(p,k2,k3,.0076f,.0066f),.004f);d=smin(d,q,.009f);
  if(ell(p,k3+V{0,.0058f,.001f},{.0056f,.0022f,.0075f},-.25f)<.0006f)nail=1;d=min(d,ell(p,k3+V{0,.0055f,.001f},{.0054f,.0018f,.0072f},-.25f));}
 {V a{-.030f,-.006f,.020f},b{-.058f,-.008f,-.014f},c{-.068f,-.009f,-.044f};F q=smin(cap3(p,a,b,.0145f,.0105f),cap3(p,b,c,.0103f,.0083f),.006f);d=smin(d,q,.016f);if(ell(p,c+V{-.004f,.0066f,-.001f},{.0062f,.0024f,.0085f})<.0006f)nail=1;}
 F cuff=smax(cap3(p,{0,.004,.088},{0,.004,.20},.036f,.040f),.080f-p.z,.006f);cuff=smax(cuff,-(cap3(p,{0,.004,.05},{0,.004,.10},.030f,.030f)),.004f);int L=nail?1:0;if(cuff<d){d=cuff;L=2;}if(lab)*lab=L;return d;}
static F hand(V p){return hand_(p,0);}
