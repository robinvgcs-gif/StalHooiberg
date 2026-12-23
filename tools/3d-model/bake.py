import numpy as np,ctypes,subprocess,sys,base64,os
from skimage.measure import marching_cubes
f32=np.float32
def lib(model,fn,sym):
    src=open('bake.cpp').read().replace('MODEL',model).replace('SD(',fn+'(').replace('SYM','1' if sym else '0');open('_b.cpp','w').write(src)
    lib.n=getattr(lib,'n',0)+1;so=f'./_{fn}_{os.getpid()}_{lib.n}.so';subprocess.check_call(['g++','-O3','-march=native','-ffast-math','-fopenmp','-shared','-fPIC','-w','-o',so,'_b.cpp']);L=ctypes.CDLL(so);os.remove(so);return L
P=lambda a:a.ctypes.data_as(ctypes.c_void_p)
def surf(L,lo,hi,h,sym=True):
    ax=[np.arange(lo[i],hi[i]+h,h,dtype=f32) for i in range(3)]
    if sym: ax[0]=np.arange(0,hi[0]+h,h,dtype=f32)
    o=np.empty([len(a) for a in ax],f32);L.grid(P(ax[0]),len(ax[0]),P(ax[1]),len(ax[1]),P(ax[2]),len(ax[2]),P(o))
    v,t,_,_=marching_cubes(o,0);v=v*h+np.array([a[0] for a in ax]);v=v.astype(f32).copy()
    if sym: v[v[:,0]<h*.02,0]=0
    t=t.astype(np.int32).copy()
    return v,t
def keepbig(v,t):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    n=len(v);g=coo_matrix((np.ones(len(t)*2),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),(n,n));c,l=connected_components(g,False);b=np.bincount(l);print('delen',c,sorted(b)[-4:]);return t[l[t[:,0]]==b.argmax()]
def weld(v,t):
    k=np.round(v*20000).astype(np.int64);_,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();v=v[i].copy();t=inv[t].astype(np.int32);t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])].copy();return v,t
def simp(L,v,t,target,imp):
    v=v.copy();t=t.copy();im=imp(v).astype(f32);m=L.decim(P(v),len(v),P(t),len(t),target,P(im));t=t[:m];u,inv=np.unique(t,return_inverse=True);v=v[u].copy();t=inv.reshape(-1,3).astype(np.int32)
    L.project(P(v),len(v));N=np.empty_like(v);ao=np.empty(len(v),f32);L.normals(P(v),len(v),P(N),P(ao))
    a,b,c=v[t[:,0]],v[t[:,1]],v[t[:,2]];fn=np.cross(b-a,c-a)
    if (np.einsum('ij,ij->i',fn,N[t[:,0]])<0).mean()>.5: t=t[:,[0,2,1]].copy()
    return v,t,N,ao
def order(v,t):
    # hoekpunten op volgorde van gebruik: comprimeert beter en is sneller op de grafische chip
    k=np.lexsort((v[t].mean(1)[:,2],np.round(v[t].mean(1)[:,1]*12)));t=t[k];seen={};
    for i in t.ravel():
        if i not in seen: seen[i]=len(seen)
    perm=np.array(list(seen.keys()));inv=np.empty(len(v),int);inv[perm]=np.arange(len(perm));return perm,inv[t]
def pack(v,t,N,ao,extra=None):
    pm,t=order(v,t);v,N,ao=v[pm],N[pm],ao[pm]
    q=np.round(v*8000).astype('<i2');n=np.round(N*127).astype('i1');a=np.round(ao*255).astype('u1')
    e=b'' if extra is None else extra(v,N).astype('u1').tobytes()
    b=q.T.tobytes()+n.T.tobytes()+a.tobytes()+e+t.astype('<u2').tobytes();return '{n:%d,t:%d,d:"%s"}'%(len(v),len(t),base64.b64encode(b).decode())
