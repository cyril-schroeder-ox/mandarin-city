"""Which part of a printed character is the radical. The strokes of makemeahanzi (graphics.txt) are told apart by its dictionary; the bold glyph of the
game's own font is laid over them, and every connected piece of ink goes to the strokes it lies on. The border runs halfway between the two parts, so it
never cuts a stroke unless the parts touch. A region is a list of corners, each two characters of AL; ~ stands between several outlines."""
import json,os
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage as nd
from shapely.geometry import box
from shapely.ops import unary_union
AL=''.join(chr(i) for i in range(33,127) if chr(i) not in '\\<"\'`$&~|');N=len(AL)-1
S=400;FONT=ImageFont.truetype('/tmp/city-noto.ttf',S);FONT.set_variation_by_axes([500]);IDC='⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻'
class Cut:
    def __init__(s,folder,D,tree):
        s.D=D;s.tree=tree;s.G={}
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
    def raster(s,g,ids,b0,b1):
        im=Image.new('L',(S,S),0);d=ImageDraw.Draw(im);f=lambda x,y:(b1[0]+(x-b0[0])/(b0[2]-b0[0])*(b1[2]-b1[0]),b1[1]+(900-y-b0[1])/(b0[3]-b0[1])*(b1[3]-b1[1]))
        for i in ids: d.line([f(*p) for p in g['medians'][i]],fill=255,width=10)
        return np.asarray(im)>0
    def fit(s,g,K,b0,b1):
        "Shifts and stretches the strokes a little until they lie on the printed character as well as they can."
        F=nd.distance_transform_edt(~K);Q=[]
        for m in g['medians']:
            for (x0,y0),(x1,y1) in zip(m,m[1:]):
                k=max(1,int(((x1-x0)**2+(y1-y0)**2)**.5//30));Q+=[(x0+(x1-x0)*i/k,y0+(y1-y0)*i/k) for i in range(k+1)]
        Q=np.array(Q,float);X=(Q[:,0]-b0[0])/(b0[2]-b0[0]);Y=(900-Q[:,1]-b0[1])/(b0[3]-b0[1]);best=None;D=np.array([-.09,-.06,-.03,0,.03,.06,.09])*S
        for u in D:
            for v in D:
                x=np.clip(b1[0]+u+X*(b1[2]+v-b1[0]-u),0,S-1).astype(int)
                for w in D:
                    for z in D:
                        y=np.clip(b1[1]+w+Y*(b1[3]+z-b1[1]-w),0,S-1).astype(int);e=np.minimum(F[y,x],S*.08).mean()+(abs(u)+abs(v)+abs(w)+abs(z))*.03
                        if best is None or e<best[0]: best=(e,(b1[0]+u,b1[1]+w,b1[2]+v,b1[3]+z))
        return b0,best[1]
    def cut(s,c,f):
        """Returns the region and the boxes of both parts in percent, and how much of the ink lies in a piece both parts share."""
        ids=s.strokes(c,f)
        if not ids or c not in s.G: return None
        g=s.G[c];n=len(g['strokes']);rest=[i for i in range(n) if i not in ids]
        if not rest: return None
        K=s.ink(c);ys,xs=np.where(K);b1=(xs.min(),ys.min(),xs.max(),ys.max());P=np.array([p for m in g['medians'] for p in m],float);b0=(P[:,0].min(),900-P[:,1].max(),P[:,0].max(),900-P[:,1].min());pad=10;b1=(b1[0]+pad,b1[1]+pad,b1[2]-pad,b1[3]-pad)
        b0,b1=s.fit(g,K,b0,b1);A=s.raster(g,ids,b0,b1);B=s.raster(g,rest,b0,b1);da=nd.distance_transform_edt(~A);db=nd.distance_transform_edt(~B)
        lab,k=nd.label(K,None);R=np.zeros_like(K);shared=0
        for i in range(1,k+1):
            m=lab==i;ra=(A&m).sum();rb=(B&m).sum();v=(da[m]<db[m]).mean()
            if ra+rb: v=(v+ra/(ra+rb))/2   # which strokes run through this piece counts as much as which are near
            a=ra/max(1,(A&K).sum());b=rb/max(1,(B&K).sum())   # how much of each part it takes up
            if v>.75 or v<.25 or min(a,b)<.1: R|=m if v>.5 else False
            else: R|=m&(da<db);shared+=m.sum()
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
