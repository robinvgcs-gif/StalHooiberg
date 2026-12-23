#include "sdf.h"
static F rb(V p,V b,F r){V d{fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r};V m{max(d.x,0.f),max(d.y,0.f),max(d.z,0.f)};return len(m)+min(max(d.x,max(d.y,d.z)),0.f)-r;}
static F car_(V p,int*lab){V q{fabsf(p.x),p.y,p.z};F best=1e9;int L=0;auto U=[&](F d,int l){if(d<best){best=d;L=l;}};
 F tp=q.y>.75f?(q.y-.75f)*.10f:0;V k{q.x+tp,q.y,q.z};
 F b=rb({q.x,q.y-.60f,q.z},{.96,.30,2.15},.16f);b=smax(b,q.y-(.93f-.05f*fabsf(q.z)*.5f),.06f);b=smax(b,.28f-q.y,.03f);
 F zc=q.z-.18f;F cab=rb({k.x,q.y-1.05f,zc},{.84,.52,1.30},.14f);F sl=(zc<0?(-zc-.62f)*.80f+(q.y-1.45f)*.62f:(zc-.92f)*.88f+(q.y-1.45f)*.46f);cab=smax(cab,sl,.10f);
 F body=smin(b,cab,.05f);for(F z:{-1.33f,1.36f}){V w=q-V{.96f,.36f,z};F rr=sqrtf(w.y*w.y+w.z*w.z);body=smax(body,-max(rr-.40f,fabsf(q.x-.96f)-.32f),.02f);}
 bool win=q.y>.98f&&q.y<1.44f&&(fabsf(zc)<9);F gl=cab+.0f;
 int bl=0;if(win){bool side=q.x>.70f-tp*0&&fabsf(zc-.02f)<.98f-(q.y-.98f)*.8f&&fabsf(zc-.02f)>.045f;bool fr=(sl>-.03f)&&q.x<.68f-tp;if(side||fr)bl=7;}
 if(q.y<.42f)bl=5;U(body,bl);
 for(F z:{-1.33f,1.36f}){V w=q-V{.86f,.345f,z};F rr=sqrtf(w.y*w.y+w.z*w.z);F ty=smax(rr-.345f,fabsf(w.x)-.11f,.04f);U(ty,2);F rim=smax(rr-.225f,fabsf(w.x-.02f)-.10f,.02f);F a=atan2f(w.y,w.z);rim=smax(rim,-(max(fabsf(sinf(a*2.5f))*rr*.42f-.045f<0?1.f:-(.0f),-1.f)),.01f);U(rim,9);}
 U(rb({q.x-.70f,q.y-.70f,q.z+2.09f},{.19,.075,.09},.04f),10);U(rb({q.x-.76f,q.y-.76f,q.z-2.10f},{.14,.10,.06},.03f),11);U(rb({q.x,q.y-.58f,q.z+2.13f},{.46,.075,.04},.02f),5);U(rb({q.x,q.y-.56f,q.z-2.14f},{.26,.055,.02},.01f),12);U(rb({q.x,q.y-.46f,q.z+2.15f},{.26,.055,.02},.01f),12);
 U(ell(q,{.95,1.03,-.74},{.10,.075,.05}),0);
 if(lab)*lab=L;return best;}
static F car(V p){return car_(p,0);}
