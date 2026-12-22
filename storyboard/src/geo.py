import json, math, sys
d=sys.argv[1]; out=sys.argv[2]
L0,L1,B0,B1=44.0,108.0,0.0,47.0
K=math.cos(math.radians(24)); S=20
def P(lon,lat): return ((lon-60)*K*S,(42-lat)*S)
def clip(ring):
    def cl(pts,inside,inter):
        res=[]
        for i in range(len(pts)):
            a,b=pts[i-1],pts[i]
            if inside(b):
                if not inside(a): res.append(inter(a,b))
                res.append(b)
            elif inside(a): res.append(inter(a,b))
        return res
    def ix(v):  return lambda a,b:(v,a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0]))
    def iy(v):  return lambda a,b:(a[0]+(b[0]-a[0])*(v-a[1])/(b[1]-a[1]),v)
    pts=ring
    for ins,it in [(lambda p:p[0]>=L0,ix(L0)),(lambda p:p[0]<=L1,ix(L1)),(lambda p:p[1]>=B0,iy(B0)),(lambda p:p[1]<=B1,iy(B1))]:
        if not pts: break
        pts=cl(pts,ins,it)
    return pts
def path(pts,close):
    s=[];last=None
    for lon,lat in pts:
        x,y=P(lon,lat); t=(round(x),round(y))
        if t==last: continue
        s.append(f"{t[0]},{t[1]}"); last=t
    if len(s)<2: return ""
    return "M"+"L".join(s)+("Z" if close else "")
def polys(fn):
    for f in json.load(open(fn,encoding="utf-8"))["features"]:
        g=f["geometry"]; yield f["properties"], (g["coordinates"] if g["type"]=="MultiPolygon" else [g["coordinates"]])
land=[]
for p,mp in polys(d+"/ne_50m_land.geojson"):
    for poly in mp:
        for ring in poly:
            c=clip(ring)
            if len(c)>2: land.append(path(c,True))
lakes=[]
for p,mp in polys(d+"/ne_50m_lakes.geojson"):
    for poly in mp:
        c=clip(poly[0])
        if len(c)>2: lakes.append(path(c,True))
rivers=[]
inb=lambda q:L0<=q[0]<=L1 and B0<=q[1]<=B1
for f in json.load(open(d+"/ne_50m_rivers_lake_centerlines.geojson",encoding="utf-8"))["features"]:
    g=f["geometry"]; ls=g["coordinates"] if g["type"]=="MultiLineString" else [g["coordinates"]]
    for line in ls:
        seg=[]
        for q in line+[(999,999)]:
            if inb(q): seg.append(q)
            else:
                if len(seg)>1: rivers.append(path(seg,False))
                seg=[]
json.dump({"land":"".join(land),"lakes":"".join(lakes),"rivers":"".join(r for r in rivers if r)},open(out,"w"))
print(len(json.dumps(json.load(open(out)))))
