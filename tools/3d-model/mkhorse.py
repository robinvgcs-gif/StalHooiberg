from bake import *
L=lib('horse.h','horse',True)
v,t=surf(L,(0,-.02,-1.98),(.46,2.45,1.08),.0085);print(len(v),len(t));t=keepbig(v,t);v,t=weld(v,t)
def imp(v):
    hd=(v[:,2]<-1.25)&(v[:,1]>1.55);lg=v[:,1]<.28;s=1+hd*14.+lg*3.
    eye=np.linalg.norm(v-np.array([.1,2.09,-1.455]),axis=1)<.06;return s+eye*30
out=[]
for tg in (13000,2600):
    r=simp(L,v,t,tg,imp);print('->',len(r[0]),len(r[1]),r[3].min(),r[3].mean());out.append(pack(*r))
open('/home/claude/stal/horsemesh.js','w').write('/* Stal de Hooiberg — paardenhuid (halve kant, wordt gespiegeld) */\nconst HORSE_MESH={hi:'+out[0]+',\nlo:'+out[1]+'};\n')
import os;print(os.path.getsize('/home/claude/stal/horsemesh.js'))
