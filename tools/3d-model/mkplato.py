# bakt Plato in drie houdingen naar platomesh.js
from bake import *
s='/* Plato: staand, zittend en slapend (tools/3d-model/plato.h) */\n'
for nm,lo,hi,hz,hy in (('catp',(0,-.02,-1.10),(.34,1.68,.90),-.70,1.05),('catps',(0,-.02,-.62),(.40,1.60,.78),-.12,1.0),('catpl',(0,-.02,-.92),(.42,1.00,.76),-.50,.40),('catpk',(0,-.36,-.98),(.38,.96,.78),-.52,.33)):
    L=lib('plato.h',nm,True);v,t=surf(L,lo,hi,.0062);t=keepbig(v,t);v,t=weld(v,t);print(nm,len(v),len(t))
    im=lambda v:1+((v[:,1]>hy)&(v[:,2]<hz))*8.+((v[:,1]>hy)&(v[:,2]<hz-.13))*8.+((v[:,1]<.11)&(nm!='catpk'))*2
    s+='const %s_MESH={hi:%s,\nlo:%s};\n'%(nm.upper(),*[pack(*simp(L,v,t,n,im)) for n in (13000,2200)])
open('/home/claude/stal/platomesh.js','w').write(s);print(len(s))
