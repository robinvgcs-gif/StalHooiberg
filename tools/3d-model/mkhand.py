from bake import *
c=open('bake.cpp').read()
if 'labH' not in c: open('bake.cpp','a').write('\n#ifdef HND\nextern "C" void labH(const F*p,int n,int*o){for(int i=0;i<n;i++){int l;hand_({p[i*3],p[i*3+1],p[i*3+2]},&l);o[i]=l;}}\n#endif\n')
open('_h.h','w').write('#define HND 1\n'+open('hand.h').read())
L=lib('_h.h','hand',False);v,t=surf(L,(-.10,-.05,-.17),(.07,.06,.19),.0016,False);t=keepbig(v,t);v,t=weld(v,t);v,t,N,ao=simp(L,v,t,3600,lambda v:np.ones(len(v)))
cc=v[t].mean(1).astype(f32).copy();lb=np.empty(len(cc),np.int32);L.labH(P(cc),len(cc),P(lb));pm,t2=order(v,t);k=np.lexsort((v[t].mean(1)[:,2],np.round(v[t].mean(1)[:,1]*12)));lb=lb[k];print(len(v),len(t),np.bincount(lb))
b=np.round(v[pm]*80000).astype('<i2').T.tobytes()+np.round(N[pm]*127).astype('i1').T.tobytes()+np.round(ao[pm]*255).astype('u1').tobytes()+t2.astype('<u2').tobytes()+lb.astype('u1').tobytes()
open('/home/claude/stal/horsemesh2.js','a').write('const HAND_MESH={n:%d,t:%d,d:"%s"};\n'%(len(v),len(t),base64.b64encode(b).decode()))
