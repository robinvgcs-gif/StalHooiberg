# maakt catskin.js: Plato's eigen gezicht, oren, zadel, buik en staart uit de foto's
import cv2,numpy as np,base64,sys
from scipy.interpolate import RBFInterpolator
P=sys.argv[1:3]  # gezichtsfoto, slaapfoto
a=cv2.imread(P[0]).astype(np.float32);c=cv2.imread(P[1]).astype(np.float32)
A=np.zeros((1024,1024,3),np.float32)
def warp(img,dst,src,w,h):   # dst punten in uitvoer-px, src in foto-px
    r=RBFInterpolator(np.array(dst,float),np.array(src,float),kernel='thin_plate_spline',smoothing=0)
    gx,gy=np.meshgrid(np.arange(0,w,4,dtype=float),np.arange(0,h,4,dtype=float));q=r(np.c_[gx.ravel(),gy.ravel()]).reshape(*gx.shape,2).astype(np.float32)
    M=np.float32([[.25,0,0],[0,.25,0]]);mx=cv2.warpAffine(q[...,0],M,(w,h),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE);my=cv2.warpAffine(q[...,1],M,(w,h),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    return cv2.remap(img,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
f=lambda x,y:(540+x/3.,600+y/3.)                                  # uitsnede f1 -> foto
m=lambda X,F:((X/.38+.5)*512,(.5-F/.38)*512)                      # kopvlak -> kaart
c3,s3=np.cos(.30),np.sin(.30)
def eye(sg,k,l):return m(sg*(.080+(c3*k*.0292-s3*l*.0245)),.012+(s3*k*.0292+c3*l*.0245)) # k: naar buiten, l: omhoog
L=[ # (kopvlak, foto) ; X positief = haar linkerkant = rechts in beeld
 (eye(-1,0,0),(395,875)),(eye(-1,1,0),(310,850)),(eye(-1,-1,0),(487,900)),(eye(-1,0,1),(405,802)),(eye(-1,0,-1),(392,950)),
 (eye(1,0,0),(818,830)),(eye(1,1,0),(903,800)),(eye(1,-1,0),(733,880)),(eye(1,0,1),(825,748)),(eye(1,0,-1),(810,910)),
 (m(0,-.058),(652,1035)),(m(-.026,-.074),(570,1092)),(m(.026,-.074),(740,1085)),(m(0,-.099),(657,1180)),
 (m(0,-.122),(653,1212)),(m(-.032,-.131),(568,1236)),(m(.032,-.131),(718,1217)),(m(0,-.146),(642,1272)),(m(0,-.168),(640,1330)),
 (m(-.055,.135),(400,495)),(m(.062,.140),(695,450)),(m(-.165,.055),(125,700)),(m(.165,.062),(975,670)),(m(.004,.148),(555,495)),
 (m(.178,-.02),(1008,900)),(m(.150,-.085),(925,1090)),(m(-.178,-.02),(150,900)),(m(-.150,-.085),(270,1110)),(m(-.09,-.150),(430,1270)),(m(.09,-.150),(800,1240))]
F=warp(a,[p for p,_ in L],[f(*q) for _,q in L],512,512)
# witbalans: witte vacht neutraal-warm, zachte schaduwen in het wit iets oplichten
g=np.float32([.89,.915,.93])*255/np.float32([232,230,222]);F=np.clip(F*g,0,255)
# wat ogen waren wordt donkere rand; het echte 3D-oog komt ervoor
yy,xx=np.mgrid[0:512,0:512].astype(np.float32);X=(xx/512-.5)*.38;Fh=(.5-yy/512)*.38
for sg in(-1,1):
    dx=sg*X-.080;dy=Fh-.012;e=np.hypot((c3*dx+s3*dy)/.0292,(-s3*dx+c3*dy)/.0245);k=np.clip((1.04-e)/.06,0,1)[...,None];F=F*(1-k)+np.float32([28,34,44])*k
A[0:512,0:512]=F
mask=np.zeros((512,512),np.uint8);poly=[m(*p) for p in[(-.050,.128),(0,.150),(.055,.133),(.10,.105),(.150,.050),(.170,0),(.168,-.045),(.140,-.095),(.085,-.140),(.03,-.160),(-.03,-.160),(-.085,-.140),(-.135,-.095),(-.155,-.045),(-.150,.01),(-.135,.055),(-.09,.100)]]
cv2.fillPoly(mask,[np.int32(poly)],255);mask=cv2.GaussianBlur(cv2.erode(mask,np.ones((9,9))),(0,0),13)
k=np.clip(cv2.GaussianBlur(cv2.dilate((mask>0).astype(np.float32),np.ones((5,5))),(0,0),2),0,1)[...,None];A[0:512,0:512]=A[0:512,0:512]*k+np.float32([228,232,235])*(1-k)  # achtergrond van de foto weg
A[384:640,768:1024]=cv2.resize(mask,(256,256),interpolation=cv2.INTER_AREA)[...,None]
# oren (u van links naar rechts in beeld, v van basis naar punt)
def ear(rows,x0):
    d=[];s=[]
    for v,l,r in rows:
        for u,p in((0,l),(1,r)):d.append((8+u*240,248-v*240));s.append(f(*p))
        d.append((128,248-v*240));s.append(f((l[0]+r[0])/2,(l[1]+r[1])/2))
    E=np.clip(warp(a,d,s,256,256)*g,0,255);A[512:768,x0:x0+256]=E
ear([(0,(118,680),(385,500)),(.5,(90,420),(275,325)),(.85,(108,245),(200,222)),(1,(125,185),(170,195))],0)
ear([(0,(715,440),(965,640)),(.5,(795,240),(950,370)),(.85,(872,130),(943,175)),(1,(893,95),(925,105))],256)
# zadel: kwart van haar rechterflank
h=lambda x,y:(720+x/1.5,220+y/1.5)
q=cv2.getPerspectiveTransform(np.float32([h(190,140),h(690,25),h(735,470),h(330,420)]),np.float32([[0,0],[512,0],[512,384],[0,384]]))
A[0:384,512:1024]=np.clip(cv2.warpPerspective(c,q,(512,384),flags=cv2.INTER_CUBIC)*1.12,0,255)
# witte buikvacht: alleen het haarpatroon, rond middengrijs
w=cv2.resize(c[600:800,880:1080],(256,256),interpolation=cv2.INTER_CUBIC);w=cv2.cvtColor(np.clip(w,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
A[384:640,512:768]=np.clip(128*w/cv2.GaussianBlur(w,(0,0),26),0,255)[...,None]
# staart uitgerold: boven = rugkant
t=np.float32([[618,715,52],[650,770,58],[692,845,64],[765,925,70],[855,982,74],[955,1008,74],[1060,1008,72],[1150,980,66],[1222,930,54],[1268,880,34]]);t=np.c_[640+(t[:,0]-600)/1.2,680+(t[:,1]-700)/1.2,t[:,2]/1.2]
s=np.r_[0,np.cumsum(np.hypot(*np.diff(t[:,:2],axis=0).T))];u=np.linspace(0,s[-1],512)
from scipy.interpolate import CubicSpline
C=CubicSpline(s,t)(u);D=np.gradient(C[:,:2],axis=0);D/=np.hypot(*D.T)[:,None];n=np.c_[-D[:,1],D[:,0]]  # n wijst naar binnen/buiten
v=np.linspace(.86,-.86,96)[:,None];mx=(C[:,0]+n[:,0]*C[:,2]*v).astype(np.float32);my=(C[:,1]+n[:,1]*C[:,2]*v).astype(np.float32)
A[640:736,512:1024]=np.clip(cv2.remap(c,mx,my,cv2.INTER_CUBIC)*1.1,0,255)
A=np.clip(A,0,255).astype(np.uint8);cv2.imwrite('/home/claude/chk/skin.png',A)
ok,j=cv2.imencode('.jpg',A,[cv2.IMWRITE_JPEG_QUALITY,88]);open('/home/claude/stal/catskin.js','w').write("// Plato's eigen vacht, uit foto's (tools/3d-model/mkskin.py)\nconst CAT_SKIN='data:image/jpeg;base64,"+base64.b64encode(j).decode()+"';\n");print(len(j))
