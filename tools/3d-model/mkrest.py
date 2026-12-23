from bake import *
import re
L=lib('alpaca.h','alpaca',True);v,t=surf(L,(0,-.02,-.86),(.36,1.92,.76),.008);t=keepbig(v,t);v,t=weld(v,t)
out=[pack(*simp(L,v,t,n,lambda v:1+((v[:,1]>1.55)*5.))) for n in (11000,2000)]
A='const ALPACA_MESH={hi:%s,\nlo:%s};\n'%tuple(out)
def person(pose,lo,hi,n):
    s=open('rider.h').read();open('_r.h','w').write(('#define POSE %d\n'%pose)+s)
    c=open('bake.cpp').read()
    if 'labels' not in c: open('bake.cpp','a').write('\n#ifdef LAB\nextern "C" void labels(const F*p,int n,int*o){for(int i=0;i<n;i++){int l;rider_({p[i*3],p[i*3+1],p[i*3+2]},&l);o[i]=l;}}\n#endif\n')
    open('_r.h','a').write('#define LAB 1\n')
    L=lib('_r.h','rider',True);v,t=surf(L,lo,hi,.0068);v,t=weld(v,t)
    r=simp(L,v,t,n,lambda v:1+(v[:,1]>v[:,1].max()-.3)*3.);v,t,N,ao=r
    c=v[t].mean(1).astype(f32).copy();lb=np.empty(len(c),np.int32);L.labels(P(c),len(c),P(lb));pm,t2=order(v,t)
    k=np.lexsort((v[t].mean(1)[:,2],np.round(v[t].mean(1)[:,1]*12)));lb=lb[k];print(len(v),len(t),np.bincount(lb))
    q=np.round(v[pm]*8000).astype('<i2');nn=np.round(N[pm]*127).astype('i1');a=np.round(ao[pm]*255).astype('u1')
    b=q.T.tobytes()+nn.T.tobytes()+a.tobytes()+t2.astype('<u2').tobytes()+lb.astype('u1').tobytes();return '{n:%d,t:%d,d:"%s"}'%(len(v),len(t),base64.b64encode(b).decode())
A+='const RIDER_MESH=%s;\n'%person(0,(0,1.0,-.62),(.46,2.80,.30),7000)
A+='const DRIVER_MESH=%s;\n'%person(1,(0,-.46,-.88),(.30,1.02,.22),5000)
open('/home/claude/stal/horsemesh2.js','w').write('/* Stal de Hooiberg — alpaca, ruiter en menner */\n'+A);print(len(A))
