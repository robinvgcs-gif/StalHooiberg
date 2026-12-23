#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
typedef float F;
struct V{F x,y,z;};
static inline V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};}
static inline V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};}
static inline V operator*(V a,F k){return{a.x*k,a.y*k,a.z*k};}
static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline F len(V a){return sqrtf(dot(a,a));}
static inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static inline V norm(V a){F l=len(a);return l>1e-9f?a*(1/l):V{0,1,0};}
static inline F smin(F a,F b,F k){F h=max(k-fabsf(a-b),0.f)/k;return min(a,b)-h*h*k*.25f;}
static inline F smax(F a,F b,F k){return -smin(-a,-b,k);}
// station: positie, zijwaartse straal, voor/boven, achter/onder, toeloop
struct St{F x,y,z,a,f,b,t;};
struct Tube{vector<St> s;V lo,hi;};
static St cr(const St&p0,const St&p1,const St&p2,const St&p3,F t){St o;const F*a=&p0.x,*b=&p1.x,*c=&p2.x,*d=&p3.x;F*q=&o.x;
 for(int i=0;i<7;i++)q[i]=.5f*((2*b[i])+(-a[i]+c[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t*t+(-a[i]+3*b[i]-3*c[i]+d[i])*t*t*t);
 for(int i=3;i<6;i++)q[i]=max(q[i],.004f);return o;}
static Tube mk(vector<St> s,int sub=5){Tube T;int n=s.size();for(int i=0;i<n-1;i++)for(int k=0;k<sub;k++)T.s.push_back(cr(s[max(0,i-1)],s[i],s[i+1],s[min(n-1,i+2)],k/(F)sub));T.s.push_back(s[n-1]);
 T.lo={1e9,1e9,1e9};T.hi={-1e9,-1e9,-1e9};for(auto&q:T.s){F r=max(q.a,max(q.f,q.b));T.lo={min(T.lo.x,q.x-r),min(T.lo.y,q.y-r),min(T.lo.z,q.z-r)};T.hi={max(T.hi.x,q.x+r),max(T.hi.y,q.y+r),max(T.hi.z,q.z+r)};}return T;}
static F bbox(const Tube&T,V p){F dx=max(max(T.lo.x-p.x,p.x-T.hi.x),0.f),dy=max(max(T.lo.y-p.y,p.y-T.hi.y),0.f),dz=max(max(T.lo.z-p.z,p.z-T.hi.z),0.f);return sqrtf(dx*dx+dy*dy+dz*dz);}
static F tube(const Tube&T,V p,F cap=1){F bb=bbox(T,p);if(bb>.25f)return bb+.02f;F best=1e9;int n=T.s.size();
 auto P=[&](int i){return V{T.s[i].x,T.s[i].y,T.s[i].z};};auto tg=[&](int i){return norm(P(min(n-1,i+1))-P(max(0,i-1)));};
 for(int i=0;i+1<n;i++){V a=P(i),b=P(i+1),TA=tg(i),TB=tg(i+1);F f0=dot(p-a,TA),f1=dot(p-b,TB),t;bool end=false;
  if(f0<0){if(i)continue;t=0;end=true;}else if(f1>0){if(i+2<n)continue;t=1;end=true;}
  else{t=f0/max(1e-6f,f0-f1);for(int k=0;k<3;k++){V c=a+(b-a)*t,tt=norm(TA+(TB-TA)*t);F e=dot(p-c,tt)/max(1e-6f,dot(b-a,tt));t=min(1.f,max(0.f,t+e));}}
  const St&A=T.s[i],&B=T.s[i+1];V tn=norm(TA+(TB-TA)*t),fr=norm(V{0,-tn.z,tn.y});V d=p-(a+(b-a)*t);
  F ra=A.a+(B.a-A.a)*t,rf=A.f+(B.f-A.f)*t,rb=A.b+(B.b-A.b)*t,tp=A.t+(B.t-A.t)*t;
  F v=dot(d,fr),w=end?dot(d,tn):0,u=d.x-tn.x*dot(d,tn);F r=v>0?rf:rb;if(tp!=0&&v>0){F q=min(1.f,v/r);ra*=max(.25f,1-tp*q*q);}
  F c=max(.004f,min(ra,r)*cap);F k0=sqrtf(u*u/(ra*ra)+v*v/(r*r)+w*w/(c*c)),k1=sqrtf(u*u/(ra*ra*ra*ra)+v*v/(r*r*r*r)+w*w/(c*c*c*c));
  F dd=k1<1e-6f?-min(ra,r):k0*(k0-1)/k1;best=min(best,dd);}
 if(best>1e8){for(int i=0;i+1<n;i++){V a=P(i),b=P(i+1),ab=b-a;F t=min(1.f,max(0.f,dot(p-a,ab)/dot(ab,ab)));const St&A=T.s[i],&B=T.s[i+1];V tn=norm(ab),fr=norm(V{0,-tn.z,tn.y}),d=p-(a+ab*t);F ra=A.a+(B.a-A.a)*t,rf=A.f+(B.f-A.f)*t,rb=A.b+(B.b-A.b)*t;F v=dot(d,fr),w=dot(d,tn),u=d.x-tn.x*w,r=v>0?rf:rb,c=min(ra,r);F k0=sqrtf(u*u/(ra*ra)+v*v/(r*r)+w*w/(c*c)),k1=sqrtf(u*u/(ra*ra*ra*ra)+v*v/(r*r*r*r)+w*w/(c*c*c*c));best=min(best,k1<1e-6f?-c:k0*(k0-1)/k1);}}
 return best;}
// ellipsoide, gedraaid om de x-as (ang) en daarna om de y-as (ya)
static F ell(V p,V c,V r,F ang=0,F ya=0){V d=p-c;if(ya){F C=cosf(ya),S=sinf(ya);d={C*d.x-S*d.z,d.y,S*d.x+C*d.z};}F C=cosf(ang),S=sinf(ang);d={d.x,C*d.y+S*d.z,-S*d.y+C*d.z};
 F k0=sqrtf(d.x*d.x/(r.x*r.x)+d.y*d.y/(r.y*r.y)+d.z*d.z/(r.z*r.z)),k1=sqrtf(d.x*d.x/powf(r.x,4)+d.y*d.y/powf(r.y,4)+d.z*d.z/powf(r.z,4));return k1<1e-6f?-min(r.x,min(r.y,r.z)):k0*(k0-1)/k1;}
