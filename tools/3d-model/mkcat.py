# bakt alleen de kat (staand en zittend) en zet die in horsemesh3.js
from bake import *
import re
f='/home/claude/stal/horsemesh3.js';s=open(f).read()
s=re.sub(r'const CATS?_MESH=\{hi:.*?,\nlo:.*?\};\n','',s,flags=re.S)
for nm,lo,hi in (('cat',(0,-.02,-1.12),(.32,1.56,.86)),('cats',(0,-.02,-.60),(.36,1.56,.60))):
    L=lib('cat.h',nm,True);v,t=surf(L,lo,hi,.0072);t=keepbig(v,t);v,t=weld(v,t);z=-.72 if nm=='cat' else -.12
    im=lambda v:1+((v[:,1]>1.13)&(v[:,2]<z))*9.+(v[:,1]<.11)*2
    s+='const %s_MESH={hi:%s,\nlo:%s};\n'%(nm.upper(),*[pack(*simp(L,v,t,n,im)) for n in (9000,1700)])
open(f,'w').write(s);print(len(s))
