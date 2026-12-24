# Sogæðakerfið: æðanet reiknað sem stystu leiðir eftir húðinni að eitlastöðvum, rásirnar tvær, eitill í sundurskurði og miltavefur.
# Uppbygging eftir myndum 17.1 til 17.4 í bókinni. blender -b -P scripts/build-sogaedar.py -- public/models <BodyParts3D-mappa>
import sys, os, json, heapq; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
import numpy as np
try: import openvdb as vdb
except ImportError: import pyopenvdb as vdb
hreint(); D, C = bpy.data, bpy.context
ut, bp = sys.argv[sys.argv.index('--') + 1:][:2]; random.seed(17)

# ---------- Bláæðamótin tvö þar sem vessinn fer í blóðið ----------
H = {}
for f in ('isa_element_parts.txt', 'partof_element_parts.txt'):
    for l in open(bp + '/' + f, encoding='utf8'):
        a = l.rstrip('\n').split('\t')
        if len(a) == 3: H.setdefault(a[1], set()).add(a[2])
def obj(i):
    for d in ('isa/isa_BP3D_4.0_obj_99/', 'po/partof_BP3D_4.0_obj_99/'):
        p = bp + '/' + d + i + '.obj'
        if os.path.exists(p): return [Vector((float(q[1]), float(q[3]) - 850, -float(q[2]) - 90)) / 100 for q in (l.split() for l in open(p) if l.startswith('v '))]
    return []
def mot(s):
    a = [v for i in H[s + ' internal jugular vein'] for v in obj(i)]; b = [v for i in H[s + ' subclavian vein'] for v in obj(i)]; k = KDTree(len(b))
    for i, v in enumerate(b): k.insert(v, i)
    k.balance(); L = sorted((k.find(v)[2], tuple(v)) for v in a)[:12]; return sum((Vector(v) for _, v in L), Vector()) / len(L)
MOT = {1: mot('left'), -1: mot('right')}; print('MOT', MOT)

# ---------- Net eftir húðinni ----------
hv, hf = lesa_glb(ut + '/likami.glb')['hud']; lyk, V, kort = {}, [], []
for p in hv:
    k = tuple(round(q, 3) for q in p)
    if k not in lyk: lyk[k] = len(V); V.append(Vector(p))
    kort.append(lyk[k])
F = [tuple(kort[i] for i in f) for f in hf]; hud = net('hud', V, [f for f in F if len(set(f)) == 3]); N = [v.normal.copy() for v in hud.data.vertices]; T = tre(hud)
if N[max(range(len(V)), key=lambda i: V[i].z)].z < 0: N = [-n for n in N]
nag = [dict() for _ in V]
for f in F:
    for a, b in ((0, 1), (1, 2), (2, 0)):
        i, j = f[a], f[b]
        if i != j: l = (V[i] - V[j]).length * (.7 + .9 * noise.noise((V[i] + V[j]) * 2.1) ** 2 + .5 * random.random()); nag[i][j] = nag[j][i] = l
kd = KDTree(len(V))
for i, v in enumerate(V): kd.insert(v, i)
kd.balance()
SV = {}
for s in (1, -1):
    SV[('hol', s)] = (s * 1.5, 3.9, .25); SV[('nari', s)] = (s * .74, -.38, .82); SV[('hals', s)] = (s * .5, 5.45, .15)
D0, FR, HV, q = [9e9] * len(V), [-1] * len(V), [None] * len(V), []
for k, p in SV.items(): i = kd.find(p)[1]; print(k, tuple(round(x, 2) for x in V[i])); D0[i] = 0; HV[i] = k; q.append((0, i))
heapq.heapify(q)
while q:
    d, a = heapq.heappop(q)
    if d > D0[a]: continue
    for b, w in nag[a].items():
        if d + w < D0[b]: D0[b] = d + w; FR[b] = a; HV[b] = HV[a]; heapq.heappush(q, (d + w, b))
rod = [i for i in range(len(V)) if .5 < D0[i] < 9e8 and not (V[i].y > 6.9 or (abs(V[i].x) < .5 and V[i].y > 5.9 and V[i].z > .55))]; random.shuffle(rod); upph = []
for i in rod:
    if all((V[i] - V[j]).length > (.52 if D0[i] > 1.2 else .7) for j in upph): upph.append(i)
upph.sort(key=lambda i: -D0[i]); print('upphöf', len(upph))
tal = {}
def leid(i):
    u = [i]
    while FR[u[-1]] >= 0: u.append(FR[u[-1]])
    return u
for i in upph:
    for a in leid(i): tal[a] = tal.get(a, 0) + 1
P = {a: V[a] - N[a] * (.05 + .02 * min(3, tal[a] ** .5)) for a in tal}
for _ in range(7):   # mýkt eftir trénu svo greinar haldist saman
    G = {a: [] for a in P}
    for a in P:
        if FR[a] >= 0: G[a].append(FR[a]); G[FR[a]].append(a)
    P = {a: (P[a] * 1.2 + sum((P[b] for b in G[a]), Vector()) / len(G[a]) * .8) / 2 if FR[a] >= 0 and G[a] else P[a] for a in P}
def rad(n): return .011 + .0055 * n ** .5
sed, netin = set(), {'h': [], 'v': []}
haegri = lambda k: k[1] < 0 and k[0] != 'nari'
for i in upph:
    u = leid(i); b = []
    for a in u:
        b.append(a)
        if a in sed: break
        sed.add(a)
    if len(b) < 3: continue
    pt = [P[a] for a in b]; r = [rad(tal[a]) for a in b]; r[-1] = r[-2]
    netin['h' if haegri(HV[i]) else 'v'].append(rofi('a', pt, lambda w, r=r: r[min(len(r) - 1, int(w * (len(r) - 1)))] * (.75 + .25 * abs(math.sin(w * len(r) * 1.3))), 6, 2))

# ---------- Djúpu leiðirnar ----------
E = {s: tuple(MOT[s]) for s in MOT}
def m(s, L0): return [(s * x, y, z) for x, y, z in L0]
DJUP = {}
for s in (1, -1):
    DJUP[('hol', s)] = m(s, [(1.46, 3.98, .12), (1.36, 4.2, .0), (1.16, 4.45, .06), (.86, 4.7, .16)]) + [E[s]]
    DJUP[('hals', s)] = m(s, [(.46, 5.45, .1), (.42, 5.25, .1), (.4, 5.05, .14)]) + [E[s]]
KV = [(.66, -.36, .6), (.6, -.02, .4), (.52, .32, .1), (.36, .72, -.08), (.2, 1.15, -.14), (.1, 1.65, -.17), (.04, 2.1, -.2)]
RAS = [(.04, 2.1, -.2), (-.03, 2.6, -.26), (-.05, 3.2, -.32), (-.03, 3.75, -.36), (.06, 4.2, -.36), (.18, 4.6, -.28), (.27, 4.95, -.12), (.34, 5.12, .02)] + [E[1]]
for s in (1, -1): DJUP[('nari', s)] = m(s, KV[:-1]) + KV[-1:] + RAS[1:]
def slett(p, bil=.12):
    p = [Vector(x) for x in p]; u = []
    for i in range(len(p) - 1):
        a, b, c, d = p[max(0, i - 1)], p[i], p[i + 1], p[min(len(p) - 1, i + 2)]
        for k in range(8): t = k / 8; u.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    u.append(p[-1]); v = [u[0]]; s = 0
    for a, b in zip(u, u[1:]):
        l = (b - a).length
        while s + l >= bil: a = a + (b - a) * ((bil - s) / l); l = (b - a).length; v.append(a); s = 0
        s += l
    return v
stofn = {'h': [], 'v': []}
for (k, s), p in DJUP.items():
    if k != 'nari':
        for w, o in enumerate((0, .05, -.05)): stofn['h' if s < 0 else 'v'].append(rofi('a', [Vector(x) + Vector((o * .6, o, o)) * (1 if 0 < i < len(p) - 1 else 0) for i, x in enumerate(p)], .02, 8, 6))
for s in (1, -1):
    for o in (0, .06, -.06): stofn['v'].append(rofi('a', [Vector(x) + Vector((o, 0, o * .6)) * (1 if 0 < i < 6 else 0) for i, x in enumerate(m(s, KV[:-1]) + KV[-1:])], .021, 8, 6))
THARM = [(-.62, .75, .55), (-.3, .35, .62), (.12, .3, .68), (.5, .55, .62), (.72, 1.0, .58), (-.55, 1.25, .5), (.45, 1.35, .55), (.0, .9, .66)]; TL = []
for x in THARM: p = [x, (x[0] * .62, x[1] * .6 + .62, .42), (x[0] * .28, x[1] * .3 + 1.2, .18), (.03, 1.85, -.1), (.04, 2.1, -.2)]; TL.append(p); stofn['v'].append(rofi('a', p, lambda w: .012 + .012 * w, 7, 6))
for s in (1, -1): stofn['h' if s < 0 else 'v'].append(rofi('a', m(s, [(.55, 3.6, .1), (.3, 4.0, .05), (.27, 4.5, .1)]) + [E[s]], .015, 7, 6))
rofi('brjostras', RAS, lambda w: .046 + .01 * math.sin(w * 40) * .3, 14, 10)
rofi('haegriras', [Vector(E[-1]) + Vector(x) for x in ((-.2, .13, -.03), (-.09, .06, -.01), (0, 0, 0))], .046, 14, 10)
rofi('cisterna', [(.04, 1.86, -.17), (.04, 1.98, -.19), (.04, 2.12, -.2), (.03, 2.3, -.22)], lambda w: .03 + .075 * math.sin(math.pi * min(1, w * 1.05)) ** 1.3, 18, 8)
for k in 'hv': sameina('aedar_' + k, netin[k]); sameina('stofnar_' + k, stofn[k])
D.objects.remove(hud)

# ---------- Eitlar ----------
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1); baun = C.object; baun.data.transform(Matrix.Diagonal((1.35, .82, .8, 1)))
for v in baun.data.vertices: v.co.y += .3 * v.co.x ** 2 - .15
def eitlar(nafn, hop):
    L0 = []
    for (c, n, dr, r) in hop:
        for i in range(n):
            o = baun.copy(); o.data = baun.data.copy(); C.collection.objects.link(o); w = Vector((random.gauss(0, 1) * dr[0], random.gauss(0, 1) * dr[1], random.gauss(0, 1) * dr[2])); R = r * (.75 + .5 * random.random())
            o.data.transform(Matrix.Translation(Vector(c) + w) @ Matrix.Rotation(random.random() * 6.28, 4, Vector((random.random() - .5, random.random() - .5, 1))) @ Matrix.Scale(R, 4)); L0.append(o)
    o = sameina(nafn, L0)
    for p in o.data.polygons: p.use_smooth = True
def baedi(L0): return [x for s in (1, -1) for x in [((s * c[0], c[1], c[2]), n, d, r) for c, n, d, r in L0]]
eitlar('eitlar_kjalki', baedi([((.27, 5.78, .5), 3, (.05, .03, .06), .042)]))
eitlar('eitlar_hals', baedi([((.44, 5.52, .12), 4, (.03, .08, .05), .046), ((.41, 5.2, .11), 4, (.035, .07, .05), .046)]))
eitlar('eitlar_holhond', baedi([((1.4, 4.08, .06), 7, (.08, .1, .1), .06), ((1.1, 4.45, .08), 4, (.09, .06, .05), .052)]))
eitlar('eitlar_nari', baedi([((.7, -.3, .66), 7, (.1, .11, .04), .06)]))
eitlar('eitlar_mjodm', baedi([((.54, .28, .1), 4, (.04, .12, .06), .052), ((.24, 1.05, -.12), 3, (.04, .16, .03), .048)]))
eitlar('eitlar_gorn', [((x * .62, y * .6 + .62, .42), 2, (.06, .05, .04), .044) for x, y, z in THARM] + [((x * .3, y * .3 + 1.2, .2), 1, (.03, .03, .03), .048) for x, y, z in THARM])
eitlar('eitlar_brjost', baedi([((.24, 4.15, .08), 3, (.04, .12, .05), .045)]))
# hálskirtlar: kok, gómur, tungurót
eitlar('halskirtlar', [((s * .15, 5.98, .22), 1, (0, 0, 0), .075) for s in (1, -1)] + [((s * .08, 5.84, .2), 1, (0, 0, 0), .05) for s in (1, -1)] + [((0, 6.32, .06), 1, (0, 0, 0), .075)])
D.objects.remove(baun)

# ---------- Leiðir fyrir agnir ----------
L0, fj = [], {}
for i in sorted(upph, key=lambda i: random.random()):
    k = HV[i]
    if D0[i] < 1.4 or fj.get(k, 0) >= {'nari': 10, 'hol': 9, 'hals': 4}[k[0]]: continue
    fj[k] = fj.get(k, 0) + 1; p = [tuple(P[a]) for a in leid(i)][::2] + [tuple(x) for x in DJUP[k]]; L0.append({'h': int(haegri(k)), 's': k[0], 'p': [[round(q, 2) for q in x] for x in slett(p, .16)]})
for x in TL: L0.append({'h': 0, 's': 'gorn', 'p': [[round(q, 2) for q in y] for y in slett(x[:-1] + RAS, .16)]})
json.dump({'mot': {'v': [round(q, 3) for q in E[1]], 'h': [round(q, 3) for q in E[-1]]}, 'leidir': L0}, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/data/sogleidir.json'), 'w', newline='\n'), separators=(',', ':'))
print('leiðir', len(L0), fj)
vista(ut + '/sogaedar.glb')

# ==================== Eitill, miltavefur og þelfruma ====================
hreint(); D, C = mota.D, mota.C
def svid(nafn, f, mn, mx, h, hyrn, iso=0.):
    """Net úr fjarlægðarfalli: f < 0 er inni."""
    n = [int((b - a) / h) + 1 for a, b in zip(mn, mx)]; X, Y, Z = np.meshgrid(*[a + np.arange(k) * h for a, k in zip(mn, n)], indexing='ij'); G = np.clip(-f(X, Y, Z), -.3, .3).astype(np.float32)
    g = vdb.FloatGrid(background=-.3); g.copyFromArray(G); v, q = g.convertToQuads(iso); v = v * h + np.array(mn); o = net(nafn, v, [tuple(int(i) for i in p) for p in q]); virkja(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); t = 2 * len(o.data.polygons)
    if t > hyrn: breyta(o, 'DECIMATE', ratio=hyrn / t)
    for p in o.data.polygons: p.use_smooth = True
    return o
smin = lambda a, b, k: np.minimum(a, b) - np.maximum(k - np.abs(a - b), 0) ** 2 / (4 * k); smax = lambda a, b, k: -smin(-a, -b, k)
def alda(X, Y, Z, t, s=0): return (np.sin(X * t + s) * np.cos(Y * t * 1.13 + s * 2) + np.sin(Y * t * .9 + 1.7 + s) * np.cos(Z * t * 1.21) + np.sin(Z * t + s) * np.cos(X * t * .87 + 2)) / 3
def baunin(X, Y, Z): r = np.sqrt((X / 1.3) ** 2 + (Y / 1.8) ** 2 + (Z / 1.0) ** 2); d = (r - 1) * 1.25; return smax(d, .78 - np.sqrt((X - 1.72) ** 2 + (Y * .9) ** 2 + (Z * .8) ** 2), .3)
# eitilbú í berki, raðað eftir útlínu baunarinnar frá nafla til nafla
UTL = []
for i in range(720):
    w = math.radians(i / 2); r = .3
    while baunin(np.float64(r * math.cos(w)), np.float64(r * math.sin(w)), np.float64(0)) < 0 and r < 3: r += .01
    UTL.append(Vector((r * math.cos(w), r * math.sin(w), 0)))
BU = []; s = 0
for a, b in zip(UTL[78:643], UTL[79:643]):
    s += (b - a).length
    if s > .62 or not BU: BU.append(Vector(a)); s = 0
BU = [b + (Vector((.12, 0, 0)) - b).normalized() * .43 for b in BU]; print('eitilbú', [tuple(round(q, 2) for q in b[:2]) for b in BU])
z0 = .06; mn, mx = (-1.6, -2.1, -1.25), (1.6, 2.1, .5); h = .036
def bu(X, Y, Z, r): d = 9.; return np.minimum.reduce([np.sqrt((X - b.x) ** 2 + (Y - b.y) ** 2 + (Z - 0) ** 2) - r for b in BU])
def skilrum(X, Y, Z):
    u = []
    for a, b in zip(BU, BU[1:]): c = (a + b) / 2; d = (Vector((.12, 0, 0)) - c).normalized(); t = np.clip((X - c.x) * d.x + (Y - c.y) * d.y, -.7, .3); u.append(np.sqrt((X - c.x - t * d.x) ** 2 + (Y - c.y - t * d.y) ** 2) - .035)
    return np.minimum.reduce(u)
svid('eitill_hylki', lambda X, Y, Z: smax(np.minimum(np.abs(baunin(X, Y, Z) - .01) - .05, smax(skilrum(X, Y, Z), baunin(X, Y, Z), .05)), Z - z0, .03) + .008 * alda(X, Y, Z, 9), mn, mx, h, 26000)
svid('eitill_bu', lambda X, Y, Z: bu(X, Y, Z, .245) + .014 * alda(X, Y, Z, 17), mn, mx, .032, 16000)
svid('eitill_para', lambda X, Y, Z: smax(smax(smax(baunin(X, Y, Z) + .2, 1 - np.sqrt(((X - .62) / 1.0) ** 2 + (Y / .92) ** 2), .1), Z + .05, .06), -bu(X, Y, Z, .29), .06) + .02 * alda(X, Y, Z, 11), mn, mx, h, 16000)
ML = []
for i in range(17):
    w = L(-2.35, 2.35, i / 16) + math.pi; a = Vector((.12 + .52 * math.cos(w) * 1.05, .92 * math.sin(w), -.1 - .3 * random.random())); p = [a]
    for k in range(1, 6): t = k / 6; p.append(a.lerp(Vector((.86, .1 * math.sin(i * 2.1), -.12)), t) + Vector((random.uniform(-.06, .06), random.uniform(-.1, .1), random.uniform(-.14, .14))) * (1 - t))
    ML.append(rofi('a', p, lambda w: .062 - .02 * w, 9, 4))
sameina('eitill_mergur', ML)
# miltavefur: rauð kvika sem net strengja, hvít kvika sem slíður um slagæð
AE = [(-2.6, .5, -.15), (-1.5, .35, .0), (-.5, .05, .05), (.6, -.05, .0), (1.6, .3, -.05), (2.6, .2, -.2)]; AK = np.array([tuple(v) for v in slett(AE, .08)])
GRE = np.array([tuple(v) for v in slett([(-.5, .05, .05), (-.35, -.5, .1), (.0, -1.0, .1), (.1, -1.5, .0)], .08)])
def ferill(X, Y, Z, K):
    m0 = np.full(X.shape, 9., np.float32); mi = np.zeros(X.shape, np.int32)
    for i, p in enumerate(K): d = np.sqrt((X - p[0]) ** 2 + (Y - p[1]) ** 2 + (Z - p[2]) ** 2); k = d < m0; m0 = np.where(k, d, m0); mi = np.where(k, i, mi)
    return m0, mi / (len(K) - 1)
HN = [(-1.35, .62, .05, .5), (.75, -.42, .05, .54), (.02, -1.02, .1, .4), (1.75, .62, -.05, .4)]
def hvit(X, Y, Z):
    a, _ = ferill(X, Y, Z, AK); b, _ = ferill(X, Y, Z, GRE); d = smin(a - .26, b - .2, .1)
    for x, y, z, r in HN: d = smin(d, np.sqrt((X - x) ** 2 + (Y - y) ** 2 + (Z - z) ** 2) - r, .12)
    return d
kubbur = lambda X, Y, Z: smax(smax(np.abs(X) - 2.35, np.abs(Y) - 1.75, .5), np.abs(Z + .35) - .62, .25) + .05 * alda(X, Y, Z, 3)
def kvika(X, Y, Z): t = 8.2; x, y, z = X * t + .8 * np.sin(Y * 2), Y * t + .8 * np.sin(Z * 3 + X), Z * t; g = np.sin(x) * np.cos(y) + np.sin(y) * np.cos(z) + np.sin(z) * np.cos(x); return (np.abs(g + .35) - .5) / t * .75
svid('milta_raud', lambda X, Y, Z: smax(smax(kvika(X, Y, Z), kubbur(X, Y, Z), .05), .05 - hvit(X, Y, Z), .05), (-2.6, -2, -1.2), (2.6, 2, .5), .028, 70000)
svid('milta_hvit', lambda X, Y, Z: smax(smax(hvit(X, Y, Z), kubbur(X, Y, Z) - .04, .06), .1 - ferill(X, Y, Z, AK)[0], .03) + .012 * alda(X, Y, Z, 16), (-2.6, -2, -1.2), (2.6, 2, .7), .035, 26000)
rofi('milta_slagaed', AE, .085, 16, 10)
# þelfruma sogæðaháræðar: bylgjótt blað á hólki með radíus 1, löm í upphafspunkti
nr, nw, v, f = 14, 60, [], []
for s in (1, -1):
    for i in range(nr + 1):
        r = i / nr
        for j in range(nw):
            w = j / nw * 2 * math.pi; c, d = math.cos(w), math.sin(w); q = (abs(c) ** 3.2 + abs(d) ** 3.2) ** (-1 / 3.2) * (1 + .055 * math.sin(11 * w) * r ** 3); a = r * d * q * .66; R = 1 + s * .022 * (1 - r ** 6) ** .5 + (.12 * math.exp(-((r * c * .9) ** 2 * 9 + (a / .66) ** 2 * 7)) if s > 0 else 0); v.append(Vector((r * c * q * .92, R * math.cos(a), R * math.sin(a))))
for s in (0, 1):
    o = s * (nr + 1) * nw
    for i in range(nr):
        for j in range(nw): q = (o + i * nw + j, o + i * nw + (j + 1) % nw, o + (i + 1) * nw + (j + 1) % nw, o + (i + 1) * nw + j); f.append(q if s else q[::-1])
lom = Vector((0, math.cos(-.66), math.sin(-.66))); c = net('thelfruma', [p - lom for p in v], f); virkja(c); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.002); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
vista(ut + '/eitill.glb')
