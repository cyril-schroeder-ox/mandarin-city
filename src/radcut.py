"""Which part of a printed character is the radical. The strokes of makemeahanzi (graphics.txt) are told apart by its dictionary; the bold glyph of the
game's own font is a variable one and keeps every stroke as an outline of its own; each outline belongs to the strokes it lies on, wholly or not at all.
data/radparts.txt holds the result of that for all examples, corrected by eye. The border runs halfway between the two parts. A region is a list of corners, each two characters of AL; ~ stands between several outlines."""
import json,os
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from skimage.morphology import skeletonize
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
BASE=934   # the baseline, in thousandths from the top, where the browser and PIL put it
PARTS={tuple(l.split(':')[0].split()):[int(x) for x in l.split(':')[1].split()] for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'data/radparts.txt'),encoding='utf8') if l[0]!='#'}   # looked through by eye; what is not there is matched
LATE={l.split(':')[0] for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'data/radparts.txt'),encoding='utf8').read().split('# set by hand')[1].split('\n')[1:]}
from shapely.geometry import box
from shapely.ops import unary_union
AL=''.join(chr(i) for i in range(33,127) if chr(i) not in '\\<"\'`$&~|');N=len(AL)-1
S=400;FONT=ImageFont.truetype('/tmp/city-noto.ttf',S);FONT.set_variation_by_axes([500]);IDC='⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻'
class Cut:
    def __init__(s,folder,D,tree):
        s.D=D;s.tree=tree;s.G={};s.laid={};s.shp={};f=instantiateVariableFont(TTFont('/tmp/city-noto.ttf'),{'wght':500});s.gs=f.getGlyphSet();s.cm=f.getBestCmap()
        for l in open(os.path.join(folder,'graphics.txt'),encoding='utf8'):
            g=json.loads(l);s.G[g['character']]=g
    def strokes(s,c,f,deep=4):
        "Numbers of the strokes of f in c, the first time it occurs; None when unknown."
        if c==f: return list(range(len(s.G[c]['strokes']))) if c in s.G else None
        if deep<0 or c not in s.D: return None
        t=s.tree(s.D[c]['decomposition']);M=s.D[c].get('matches')
        if not M or not isinstance(t,tuple): return None
        def leaves(t,p): 
            if isinstance(t,tuple):
                for i,x in enumerate(t[1]): yield from leaves(x,p+[i])
            else: yield t,p
        L=list(leaves(t,[]))
        for x,p in L:
            if x==f: r=[i for i,m in enumerate(M) if m is not None and m[:len(p)]==p];return r or None
        for x,p in L:
            own=[i for i,m in enumerate(M) if m is not None and m[:len(p)]==p];q=s.strokes(x,f,deep-1) if x!='？' else None
            if q and own and max(q)<len(own): return [own[i] for i in q]
        return None
    def ink(s,c):
        im=Image.new('L',(S,S),0);ImageDraw.Draw(im).text((0,-.224*S),c,font=FONT,fill=255);return np.asarray(im)>140
    def lay(s,g,K):
        """Lays the strokes on the printed character: coherent point drift of their middle lines onto the middle lines of the ink. Every stroke moves and
        bends for itself a little, direction counts as well as nearness, and all of the ink wants a stroke, so none slips onto its neighbour."""
        def points(m,step=28):
            m=np.array([(x,900-y) for x,y in m],float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(m,axis=0).T))];t=np.linspace(0,d[-1],max(3,int(d[-1]/step)+1))
            P=np.c_[np.interp(t,d,m[:,0]),np.interp(t,d,m[:,1])];T=np.gradient(P,axis=0);return P,T
        ys,xs=np.where(skeletonize(K));X=np.c_[xs,ys].astype(float);Z=X[::3];U=np.zeros_like(Z)
        for i,near in enumerate(cKDTree(X).query_ball_point(Z,14)): Q=X[near]-X[near].mean(0);e=np.linalg.eigh(Q.T@Q)[1];U[i]=e[:,1]
        X=Z/S;L=[points(m) for m in g['medians']];Y=np.concatenate([p for p,_ in L]);V=np.concatenate([t for _,t in L]);own=np.concatenate([[i]*len(p) for i,(p,_) in enumerate(L)])
        a,b=Y.min(0),Y.max(0);Y=(Y-a)/np.maximum(b-a,1)*(X.max(0)-X.min(0))+X.min(0);Y0=Y
        turn=lambda T:.12*np.c_[np.cos(2*np.arctan2(T[:,1],T[:,0])),np.sin(2*np.arctan2(T[:,1],T[:,0]))]
        d2=((Y[:,None]-Y[None])**2).sum(-1);G=.6*np.exp(-d2/.0968)+.4*(own[:,None]==own[None])*np.exp(-d2/.245);dirs=((turn(U)[:,None]-turn(V)[None])**2).sum(-1);v=.0036
        for _ in range(60):
            P=np.exp(-(((X[:,None]-Y[None])**2).sum(-1)+dirs)/(2*v));P/=P.sum(1,keepdims=True)+3e-3;p=P.sum(0)
            Y=Y0+G@np.linalg.solve(G*p[:,None]+24*v*np.eye(len(Y)),P.T@X-p[:,None]*Y0);v=max(1.5e-4,v*.93)
        return [Y[own==i]*S for i in range(len(L))]
    def shapes(s,c):
        """The strokes of the printed character: the variable font keeps them as outlines of their own that overlap (three sides of a box or a closed box
        may be one outline). An outline running the other way is a hole and goes with the one around it."""
        if c in s.shp: return s.shp[c]
        p=DecomposingRecordingPen(s.gs);s.gs[s.cm[ord(c)]].draw(p);C=[];cur=[]
        for op,a in p.value:
            if op=='moveTo': cur=[a[0]]
            elif op=='lineTo': cur.append(a[0])
            elif op=='qCurveTo':
                p0=cur[-1]
                for i in range(len(a)-1):
                    q=a[i];e=a[i+1] if i==len(a)-2 else ((q[0]+a[i+1][0])/2,(q[1]+a[i+1][1])/2);cur+=[tuple((1-t)**2*p0[k]+2*t*(1-t)*q[k]+t*t*e[k] for k in (0,1)) for t in (.2,.4,.6,.8,1)];p0=e
            elif op in ('closePath','endPath'): C.append(cur)
        area=lambda P:sum(x0*y1-x1*y0 for (x0,y0),(x1,y1) in zip(P,P[1:]+P[:1]))/2
        def fill(P): im=Image.new('1',(S,S),0);ImageDraw.Draw(im).polygon([(x*S/1000,(BASE-y)*S/1000) for x,y in P],fill=1);return np.asarray(im).copy()
        A=[area(P) for P in C];main=np.sign(max(A,key=abs));M=[fill(P) for P in C];out=[M[i] for i in range(len(C)) if A[i]*main>0]
        full=[m.copy() for m in out]
        for i in range(len(C)):
            if A[i]*main<0:
                k=min((k for k in range(len(out)) if (full[k]&M[i]).sum()>.9*M[i].sum()),key=lambda k:full[k].sum(),default=None)
                if k is not None: out[k]&=~M[i]
        s.shp[c]=out;return out
    def cut(s,c,f):
        """Returns the region and the boxes of both parts in percent, and how much of the ink lies in a piece both parts share."""
        known=(c,f) in PARTS;ids=known or s.strokes(c,f)
        if not ids or not known and c not in s.G: return None
        g=s.G.get(c)
        if not known and len(g['strokes'])<=len(ids): return None
        T=s.shapes(c);K=np.any(T,axis=0)
        if not known and c not in s.laid: s.laid[c]=s.lay(g,K)
        R=np.zeros_like(K);s.doubt=[]
        if not known:
            L=s.laid[c];kd=[];red=[]
            for i,l in enumerate(L):
                d=np.r_[0,np.cumsum(np.hypot(*np.diff(l,axis=0).T))];t=np.arange(0,d[-1]+1,2);kd.append(np.c_[np.interp(t,d,l[:,0]),np.interp(t,d,l[:,1])]);red+=[i in ids]*len(t)
            tr=cKDTree(np.concatenate(kd));red=np.array(red);many=np.sum(T,axis=0)
            for m in T:
                u=m&(many==1);u=u if u.sum()>.2*m.sum() else m;ys,xs=np.where(u);v=red[tr.query(np.c_[xs,ys])[1]].mean()   # how much of the outline lies nearest to strokes of the radical
                s.doubt.append(round(float(v),2));R|=m if v>.5 else False
        else: s.doubt=[float(i in PARTS[c,f]) for i in range(len(T))];R=np.any([m for m,v in zip(T,s.doubt) if v>.5],axis=0)
        shared=(R&np.any([m for m,v in zip(T,s.doubt) if v<=.5] or [np.zeros_like(K)],axis=0)).sum()
        O=K&~R
        if not R.any() or not O.any(): return None
        near=nd.distance_transform_edt(~R)<nd.distance_transform_edt(~O)
        q=5;cells=[box(x*q,y*q,x*q+q,y*q+q) for y in range(S//q) for x in range(S//q) if near[y*q:y*q+q,x*q:x*q+q].mean()>.5]
        U=unary_union(cells)
        def polys(tol):
            out=[]
            for pg in ([U] if U.geom_type=='Polygon' else list(U.geoms)):
                pg=pg.simplify(tol)
                for r in [pg.exterior,*pg.interiors]:
                    pts=[(round(x/S*N),round(y/S*N)) for x,y in list(r.coords)[:-1]]
                    pts=[p for i,p in enumerate(pts) if p!=pts[i-1]]
                    if len(pts)>2: out.append(pts)
            return out
        def bad(P):
            im=Image.new('1',(S,S),0)
            for pts in P:
                t=Image.new('1',(S,S),0);ImageDraw.Draw(t).polygon([(x/N*S,y/N*S) for x,y in pts],fill=1);im=Image.fromarray(np.asarray(im)^np.asarray(t))
            M=np.asarray(im);return ((K&M&~R).sum()+(R&~M).sum())/K.sum()
        P=None
        for tol in (24,18,14,10,8,6,4,2):
            P=polys(tol)
            if P and bad(P)<.004: break
        bx=lambda M:[round(float(v)/S*100) for v in (np.where(M)[1].min(),np.where(M)[0].min(),np.where(M)[1].max()+1,np.where(M)[0].max()+1)]
        return '~'.join(''.join(AL[x]+AL[y] for x,y in p) for p in P),bx(R),bx(O),shared/K.sum(),R,O
