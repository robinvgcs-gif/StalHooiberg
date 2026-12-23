#include "MODEL"
#include <queue>
#include <set>
#include <map>
#include <cstdio>
extern "C"{
void grid(const F*xs,int nx,const F*ys,int ny,const F*zs,int nz,F*o){
 #pragma omp parallel for schedule(dynamic)
 for(int i=0;i<nx;i++)for(int j=0;j<ny;j++)for(int k=0;k<nz;k++)o[((size_t)i*ny+j)*nz+k]=SD({xs[i],ys[j],zs[k]});}
void normals(const F*p,int n,F*N,F*ao){
 #pragma omp parallel for
 for(int i=0;i<n;i++){V q{p[i*3],p[i*3+1],p[i*3+2]};const F e=.003f;V g{SD({q.x+e,q.y,q.z})-SD({q.x-e,q.y,q.z}),SD({q.x,q.y+e,q.z})-SD({q.x,q.y-e,q.z}),SD({q.x,q.y,q.z+e})-SD({q.x,q.y,q.z-e})};if(SYM&&q.x<1e-5f)g.x=0;g=norm(g);
  N[i*3]=g.x;N[i*3+1]=g.y;N[i*3+2]=g.z;F o=0,w=1;for(int k=1;k<=6;k++){F h=.012f*k*k*.55f;o+=w*max(0.f,h-SD(q+g*h))/h;w*=.72f;}F r=1-o*.42f;ao[i]=min(1.f,max(0.f,r));}}
void project(F*p,int n){
 #pragma omp parallel for
 for(int i=0;i<n;i++)for(int it=0;it<3;it++){V q{p[i*3],p[i*3+1],p[i*3+2]};const F e=.003f;V g{SD({q.x+e,q.y,q.z})-SD({q.x-e,q.y,q.z}),SD({q.x,q.y+e,q.z})-SD({q.x,q.y-e,q.z}),SD({q.x,q.y,q.z+e})-SD({q.x,q.y,q.z-e})};g=g*(1/(2*e));if(SYM&&q.x<1e-5f)g.x=0;F L=dot(g,g);if(L<.05f)break;F d=SD(q)/L;d=max(-.006f,min(.006f,d));q=q-g*d;p[i*3]=q.x;p[i*3+1]=q.y;p[i*3+2]=q.z;}}
}
// kwadriek-vereenvoudiging
typedef double D;struct Q{D m[10]={0};void add(D a,D b,D c,D d,D w){D v[4]={a,b,c,d};int k=0;for(int i=0;i<4;i++)for(int j=i;j<4;j++)m[k++]+=w*v[i]*v[j];}void add(const Q&o){for(int i=0;i<10;i++)m[i]+=o.m[i];}
 D e(D x,D y,D z)const{return m[0]*x*x+2*m[1]*x*y+2*m[2]*x*z+2*m[3]*x+m[4]*y*y+2*m[5]*y*z+2*m[6]*y+m[7]*z*z+2*m[8]*z+m[9];}};
extern "C" int decim(F*P,int nv,int*T,int nt,int target,const F*imp){
 vector<Q> q(nv);vector<vector<int>> vt(nv);vector<char> dead(nt,0),vd(nv,0);vector<int> ver(nv,0);auto pt=[&](int i){return V{P[i*3],P[i*3+1],P[i*3+2]};};
 for(int t=0;t<nt;t++){V a=pt(T[t*3]),b=pt(T[t*3+1]),c=pt(T[t*3+2]);V n=cross(b-a,c-a);D ar=len(n);if(ar<1e-12)continue;n=n*(1/ar);D w=ar;Q k;k.add(n.x,n.y,n.z,-dot(n,a),w);for(int j=0;j<3;j++){q[T[t*3+j]].add(k);vt[T[t*3+j]].push_back(t);}}
 auto bd=[&](int i){return SYM&&P[i*3]<1e-5f;};
 struct E{D c;int a,b,va,vb;V p;bool operator<(const E&o)const{return c>o.c;}};priority_queue<E> pq;
 auto push=[&](int a,int b){Q k=q[a];k.add(q[b]);V A=pt(a),B=pt(b),best;D bc=1e30;bool ba=bd(a),bb=bd(b);
  auto tr=[&](V v){D c=k.e(v.x,v.y,v.z);if(c<bc){bc=c;best=v;}};
  if(ba&&!bb)tr(A);else if(bb&&!ba)tr(B);else{tr(A);tr(B);tr((A+B)*.5f);}
  D l=len(A-B);D im=.5*(imp[a]+imp[b]);D c=(fabs(bc)+1e-9*l*l+2e-7*l*l*l)*im;pq.push({c,a,b,ver[a],ver[b],best});};
 {set<pair<int,int>> s;for(int t=0;t<nt;t++)for(int j=0;j<3;j++){int a=T[t*3+j],b=T[t*3+(j+1)%3];if(a>b)swap(a,b);if(s.insert({a,b}).second)push(a,b);}}
 int alive=nt;while(alive>target&&!pq.empty()){E e=pq.top();pq.pop();if(vd[e.a]||vd[e.b]||ver[e.a]!=e.va||ver[e.b]!=e.vb)continue;
  // geen omgeklapte driehoeken, en verbinding intact
  bool ok=true;for(int s=0;s<2&&ok;s++){int v=s?e.b:e.a,o=s?e.a:e.b;for(int t:vt[v]){if(dead[t])continue;int*k=T+t*3;if(k[0]==o||k[1]==o||k[2]==o)continue;V x[3],y[3];for(int j=0;j<3;j++){x[j]=pt(k[j]);y[j]=k[j]==v?e.p:x[j];}V n0=norm(cross(x[1]-x[0],x[2]-x[0])),c1=cross(y[1]-y[0],y[2]-y[0]);if(len(c1)<1e-10f||dot(n0,norm(c1))<.35f){ok=false;break;}}}
  if(!ok)continue;set<int> na,nb;for(int t:vt[e.a])if(!dead[t])for(int j=0;j<3;j++)na.insert(T[t*3+j]);for(int t:vt[e.b])if(!dead[t])for(int j=0;j<3;j++)nb.insert(T[t*3+j]);int cm=0;for(int v:na)if(v!=e.a&&v!=e.b&&nb.count(v))cm++;int sh=0;for(int t:vt[e.a])if(!dead[t]){int*k=T+t*3;if(k[0]==e.b||k[1]==e.b||k[2]==e.b)sh++;}if(cm!=sh)continue;
  if(bd(e.a)&&bd(e.b)&&sh!=1)continue;
  P[e.a*3]=e.p.x;P[e.a*3+1]=e.p.y;P[e.a*3+2]=e.p.z;q[e.a].add(q[e.b]);vd[e.b]=1;ver[e.a]++;
  for(int t:vt[e.b]){if(dead[t])continue;int*k=T+t*3;if(k[0]==e.a||k[1]==e.a||k[2]==e.a){dead[t]=1;alive--;continue;}for(int j=0;j<3;j++)if(k[j]==e.b)k[j]=e.a;vt[e.a].push_back(t);}
  vector<int> nt2;for(int t:vt[e.a])if(!dead[t])nt2.push_back(t);vt[e.a]=nt2;set<int> nbr;for(int t:nt2)for(int j=0;j<3;j++)if(T[t*3+j]!=e.a)nbr.insert(T[t*3+j]);for(int v:nbr)push(min(e.a,v),max(e.a,v));}
 int m=0;for(int t=0;t<nt;t++)if(!dead[t]){for(int j=0;j<3;j++)T[m*3+j]=T[t*3+j];m++;}return m;}

#ifdef LAB
extern "C" void labels(const F*p,int n,int*o){for(int i=0;i<n;i++){int l;rider_({p[i*3],p[i*3+1],p[i*3+2]},&l);o[i]=l;}}
#endif

#ifdef HND
extern "C" void labH(const F*p,int n,int*o){for(int i=0;i<n;i++){int l;hand_({p[i*3],p[i*3+1],p[i*3+2]},&l);o[i]=l;}}
#endif
