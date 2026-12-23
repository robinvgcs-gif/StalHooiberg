from bake import *
R3=lambda b:base64.b64encode(b).decode()
out='/* Stal de Hooiberg — hond, kat, publiek en auto */\n'
for nm,lo,hi,hx in (('dog',(0,-.02,-1.46),(.36,2.12,.86),.25),('cat',(0,-.02,-1.16),(.32,1.82,.88),.25)):
    L=lib(nm+'.h',nm,True);v,t=surf(L,lo,hi,.0085);t=keepbig(v,t);v,t=weld(v,t);y=1.6 if nm=='dog' else 1.4
    im=lambda v:1+((v[:,1]>y)&(v[:,2]<-.7))*8.+(v[:,1]<.14)*2
    o=[pack(*simp(L,v,t,n,im)) for n in (7000,1500)];out+='const %s_MESH={hi:%s,\nlo:%s};\n'%(nm.upper(),*o)
def lab(model,fn,pre,lo,hi,step,ns,wt):
    s=open(model).read();open('_l.h','w').write(pre+s+f'\nextern "C" void lab2(const F*p,int n,int*o){{for(int i=0;i<n;i++){{int l;{fn}_({{p[i*3],p[i*3+1],p[i*3+2]}},&l);o[i]=l;}}}}\n')
    L=lib('_l.h',fn,True);v,t=surf(L,lo,hi,step);v,t=weld(v,t);r=[]
    for n in ns:
        a,b,N,ao=simp(L,v,t,n,wt);c=a[b].mean(1).astype(f32).copy();lb=np.empty(len(c),np.int32);L.lab2(P(c),len(c),P(lb));pm,t2=order(a,b);k=np.lexsort((a[b].mean(1)[:,2],np.round(a[b].mean(1)[:,1]*12)));lb=lb[k]
        print(fn,len(a),len(b),np.bincount(lb));r.append('{n:%d,t:%d,d:"%s"}'%(len(a),len(b),R3(np.round(a[pm]*8000).astype('<i2').T.tobytes()+np.round(N[pm]*127).astype('i1').T.tobytes()+np.round(ao[pm]*255).astype('u1').tobytes()+t2.astype('<u2').tobytes()+lb.astype('u1').tobytes())))
    return r
S=[]
for q,(lo,hi) in enumerate((((0,-.46,-.72),(.32,.98,.20)),((0,-.01,-.46),(.34,1.90,.20)),((0,-.01,-.30),(.40,2.18,.20)))):
    h,l=lab('spec.h','spec','#define POSE %d\n'%q,lo,hi,.0085,(520,120),lambda v:1+(v[:,1]>v[:,1].max()-.32)*1.5);S.append('{hi:%s,\nlo:%s}'%(h,l))
out+='const SPEC_MESH=[%s];\n'%',\n'.join(S)
out+='const CAR_MESH=%s;\n'%lab('car.h','car','',(0,-.02,-2.25),(1.2,1.66,2.25),.016,(5200,),lambda v:np.ones(len(v)))[0]
open('/home/claude/stal/horsemesh3.js','w').write(out);print(len(out))
