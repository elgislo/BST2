# blender -b -P scripts/build-loftvegir.py -- <úttaksmappa> <mappa með isa/ og po/>
# loft.glb: berkjutréð úr BodyParts3D flokkað eftir greinum, með berklingum sem eru reiknaðir inn í lungnablöðin.
# blodrur.glb: endaberklingur, öndunarberklingar, blöðrusytrur og lungnablöðrur með æðaneti. Eftir mynd 18.5 í bókinni.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mota; from mota import *
ut, bp = sys.argv[sys.argv.index('--') + 1:][:2]; ORG = Vector((0, 850, 90))
hreint(); D, C = bpy.data, bpy.context
H = {}
for f in ('isa_element_parts.txt', 'partof_element_parts.txt'):
    for l in open(bp + '/' + f, encoding='utf8'):
        a = l.rstrip('\n').split('\t')
        if len(a) == 3: H.setdefault(a[1], set()).add(a[2])
def obj(i):
    for d in ('isa/isa_BP3D_4.0_obj_99/', 'po/partof_BP3D_4.0_obj_99/'):
        p = bp + '/' + d + i + '.obj'
        if os.path.exists(p):
            v, f = [], []
            for l in open(p):
                if l.startswith('v '): x, y, z = map(float, l.split()[1:4]); v.append(Vector((x, z - 850, -y - 90)) / 100)
                elif l.startswith('f '): q = [int(k.split('/')[0]) - 1 for k in l.split()[1:]]; f += [(q[0], q[k], q[k + 1]) for k in range(1, len(q) - 1)]
            return v, f
def saman(nafn, ids, hyrn):
    v, f = [], []
    for i in ids: a, b = obj(i); n = len(v); v += a; f += [tuple(k + n for k in q) for q in b]
    o = net(nafn, v, f); virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0004); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); return fraga(o, [], hyrn)
g = lesa_glb(ut + '/ondun.glb'); vb = [Vector(p) for p in g['berkjur'][0]]; v0, _ = obj('FJ2541'); print('hnit', min(p.y for p in v0), max(p.y for p in v0), min(p.z for p in v0), max(p.z for p in v0), 'glb', min(p.y for p in vb), max(p.y for p in vb))
saman('barki', ['FJ2541'], 5200)
MEGIN = ['FJ2539', 'FJ2450']; KJ = Vector((0, 4.42, -.06))
for i, s in ((MEGIN[0], 'H'), (MEGIN[1], 'V')):
    v, f = obj(i); m = .27 if s == 'H' else .5; a = [q for q in f if min((v[k] - KJ).length for k in q) < m]; b = [q for q in f if q not in set(a)]
    for n, F in (('adalberkja' + s, a), ('bladberkjur' + s, b)):
        o = net(n, v, F); virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.delete_loose(); bpy.ops.mesh.remove_doubles(threshold=.0004); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); fraga(o)
sameina('bladberkjur', [D.objects['bladberkjurH'], D.objects['bladberkjurV']])
mv = [p for i in MEGIN for p in obj(i)[0]]; kd = KDTree(len(mv)); [kd.insert(p, i) for i, p in enumerate(mv)]; kd.balance()
rest = sorted(H['tracheobronchial tree'] - {'FJ2541', *MEGIN}); gei = [i for i in rest if min(kd.find(p)[2] for p in obj(i)[0]) < .025]; sma = [i for i in rest if i not in gei]; print('geirar', len(gei), 'smærri', len(sma))
saman('geiraberkjur', gei, 15000); saman('smaberkjur', sma, 13000)
# Berklingar: greinar vaxa að slembnum punktum inni í lungnablöðunum (space colonization).
random.seed(5); fra = [p for i in rest for p in obj(i)[0]][::5]; AT = []
for n in ('lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'):
    v, f = g[n]; T = BVHTree.FromPolygons([Vector(p) for p in v], f); lo = [min(p[k] for p in v) for k in range(3)]; hi = [max(p[k] for p in v) for k in range(3)]; rm = (hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2]); t = 0
    while t < rm * 620:
        t += 1; p = Vector([random.uniform(lo[k], hi[k]) for k in range(3)]); c, nn, _, d = T.find_nearest(p)
        if (p - c).dot(nn) < 0 and d > .05: AT.append(p)
print('mörk', len(AT)); HN = [(p, -1) for p in fra]; NR = len(HN); SK = .035
for um in range(60):
    kd = KDTree(len(HN)); [kd.insert(h[0], i) for i, h in enumerate(HN)]; kd.balance(); dr = {}; eft = []
    for a in AT:
        c, i, d = kd.find(a)
        if d < .06: continue
        eft.append(a)
        if d < .9: dr.setdefault(i, Vector()); dr[i] += (a - c).normalized()
    AT = eft; ny = 0
    for i, d in dr.items():
        if d.length > .05: HN.append((HN[i][0] + (d.normalized() + Vector([random.uniform(-.25, .25) for _ in '123'])).normalized() * SK, i)); ny += 1
    if not ny or len(HN) - NR > 17000: break
born = {}
for i in range(NR, len(HN)): born.setdefault(HN[i][1], []).append(i)
sys.setrecursionlimit(20000); th = {}
for i in range(len(HN) - 1, -1, -1): th[i] = sum(th[k] for k in born.get(i, [])) or 1
R = lambda i: min(.013, .0036 * th[i] ** .38); v, f = [], []
def slanga(L0):
    """Ein grein sem fimmhyrnd slanga."""
    global v, f
    P = [HN[i][0] for i in L0]; n = Vector((.3, .9, .2)); m = len(v)
    for k, p in enumerate(P):
        t = (P[min(len(P) - 1, k + 1)] - P[max(0, k - 1)]).normalized(); n = (n - t * n.dot(t)).normalized(); b = t.cross(n); r = R(L0[k]) if k < len(P) - 1 else .002
        for j in range(5): w = j * 1.2566; v.append(p + n * math.cos(w) * r + b * math.sin(w) * r)
    for k in range(len(P) - 1):
        for j in range(5): a, b = m + k * 5 + j, m + k * 5 + (j + 1) % 5; f.append((a, b, b + 5, a + 5))
for r0 in range(len(HN)):
    ft = HN[r0][1]
    if r0 < NR or (ft >= NR and max(born[ft], key=lambda k: th[k]) == r0): continue
    L0 = [ft, r0]
    while L0[-1] in born: L0.append(max(born[L0[-1]], key=lambda k: th[k]))
    L1 = L0[:1] + L0[1::2] + ([L0[-1]] if len(L0) % 2 else []); slanga(L1)
print('berklingar', len(HN) - NR, len(f)); net('berklingar', v, f); vista(ut + '/loft.glb', BP3D)

# ---------- Lungnablöðrur ----------
hreint(); D, C = bpy.data, bpy.context; random.seed(21); V = lambda *a: Vector(a)
ENDA = [(-.5, 6.2, 0), (-.35, 5, .05), (-.15, 3.9, 0), (0, 3, 0)]
OND = [[(0, 3.1, 0), (-.5, 2.3, .1), (-1.2, 1.5, .15), (-1.9, .8, .1)], [(0, 3.1, 0), (.55, 2.4, 0), (1.3, 1.75, -.05), (2, 1.3, 0)]]
SYT = [[(-1.9, .8, .1), (-2.7, .5, .3), (-3.5, .1, .35)], [(-1.9, .8, .1), (-1.9, -.2, .4), (-1.6, -1.3, .6)], [(-1.75, .9, .05), (-2.5, 1.6, -.6), (-3.2, 2.3, -.8)], [(2, 1.3, 0), (2.9, 1.5, .1), (3.7, 1.75, .2)], [(2, 1.3, 0), (2.3, .3, .2), (2.5, -.8, .55)], [(1.9, 1.35, -.05), (1.3, .3, -.7), (.7, -.9, -.9)]]
OPIN = 4
def f3(P, t):
    x = t * (len(P) - 1); a = min(int(x), len(P) - 2); return V(*P[a]).lerp(V(*P[a + 1]), x - a)
def umhverfis(P, fj, r0, ut0, a, b, bil):
    u = []; tk = 0
    while len(u) < fj and tk < 9000:
        tk += 1; t = random.uniform(a, b); c = f3(P, t); d = (f3(P, min(1, t + .05)) - f3(P, max(0, t - .05))).normalized(); q = V(*[random.gauss(0, 1) for _ in '123']); q -= d * q.dot(d) * (.0 if t > .9 else 1)
        p = c + q.normalized() * ut0; r = r0 * random.uniform(.88, 1.12)
        if all((p - V(*k[:3])).length > bil * (r + k[3]) for k in u): u.append((*p, r))
    return u
BL = []
for i, P in enumerate(SYT): e = V(*P[-1]); BL.append(umhverfis(P, 22, .4, .5, .12, .95, .74) + umhverfis([tuple(e), tuple(e + V(*P[-1]) * .0001)], 13, .43, .55, 0, 1, .74))
OB = [umhverfis(P, 6, .3, .36, .4, .95, .95) for P in OND]
ror = [rofi('r', ENDA, lambda u: L(.46, .4, u), 28)] + [rofi('r', P, lambda u: L(.36, .3, u), 24) for P in OND]
rr = breyta(sameina('berklingur', ror), 'REMESH', mode='VOXEL', voxel_size=.045); fraga(rr, [(.012, 3), (.006, 9)], 14000, mykt=3)
for n, k in (('ondunarblodrur', [x for l in OB for x in l]), ('blodrur', [x for i, l in enumerate(BL) if i != OPIN for x in l])):
    o = kulur(n, k, 3)
    if n == 'blodrur': o = sameina(n, [o] + [rofi('s', P, .3, 18) for i, P in enumerate(SYT) if i != OPIN])
    breyta(o, 'REMESH', mode='VOXEL', voxel_size=.042); fraga(o, [(.018, 3), (.008, 9)], 42000 if n == 'blodrur' else 8000, mykt=1)
# Opinn klasi: hol blöðrurnar opnast inn í sameiginlega sytru.
P = SYT[OPIN]; k = BL[OPIN]; yt = sameina('opinn', [kulur('a', k, 3), rofi('s', P, .3, 18)]); breyta(yt, 'REMESH', mode='VOXEL', voxel_size=.034)
inn = sameina('inn', [kulur('b', [(*(V(*x[:3]) + (f3(P, .6) - V(*x[:3])) * .035), x[3] - .045) for x in k], 3), rofi('s', [(2, 1.3, 0)] + P[1:], .32, 18), kulur('c', [(*f3(P, t), .4) for t in (.45, .6, .75, .9, 1)], 3)]); breyta(inn, 'REMESH', mode='VOXEL', voxel_size=.034)
breyta(yt, 'BOOLEAN', operation='DIFFERENCE', object=inn, solver='FAST'); D.objects.remove(inn)
bpy.ops.mesh.primitive_cube_add(size=6, location=(2.6, -.6, 3.62)); ku = C.object; breyta(yt, 'BOOLEAN', operation='DIFFERENCE', object=ku, solver='FAST'); D.objects.remove(ku); fraga(yt, [], 26000)
# Sléttur vöðvi vefst í gorma utan um berklingana.
def gormur(P, r, sn, a, b, f0): return [tuple(f3(P, L(a, b, i / 60)) + (lambda d, n: n * math.cos(w) * r(L(a, b, i / 60)) + d.cross(n) * math.sin(w) * r(L(a, b, i / 60)))((f3(P, min(1, L(a, b, i / 60) + .04)) - f3(P, max(0, L(a, b, i / 60) - .04))).normalized(), V(0, 0, 1))) for i in range(61) for w in [f0 + sn * i / 60 * 6.2832]]
VO = [rofi('v', gormur(ENDA, lambda t: L(.485, .43, t), s * 5, .02, .97, q), .055, 8, 2) for s in (-1, 1) for q in (0, 2.1, 4.2)] + [rofi('v', gormur(P, lambda t: L(.385, .33, t), s * 3, .12, .8, q), .04, 7, 2) for P in OND for s in (-1, 1) for q in (0, 3.1)]
sameina('vodvi', VO)
# Æðar: slagæðlingur (súrefnissnautt), bláæðlingur (súrefnisríkt) og háræðanet.
def med(P, h, r): return [tuple(V(*p) + V(h * .62, .1, r)) for p in P]
sameina('slagaedlingur', [rofi('a', med(ENDA, -1, .35) + [(-1.2, 2.2, .75), (-2.1, 1.35, .85)], lambda u: L(.17, .08, u), 14)] + [rofi('a', p, lambda u: L(.085, .035, u), 10) for p in ([(-2.1, 1.35, .85), (-2.8, 1.05, 1.05), (-3.6, .75, 1.05)], [(-2.1, 1.35, .85), (-2.3, .2, 1.2), (-2, -1.1, 1.5)], [(-.72, 3.1, .4), (.4, 2.75, .6), (1.7, 2.05, .6), (2.7, 2.1, .85), (3.6, 2.3, 1)], [(-2.1, 1.35, .85), (-2.9, 2, .4), (-3.5, 2.7, 0)])])
sameina('blaaedlingur', [rofi('b', med(ENDA, 1, .3) + [(.95, 2.5, .6), (1.55, 1.5, .75)], lambda u: L(.18, .09, u), 14)] + [rofi('b', p, lambda u: L(.09, .035, u), 10) for p in ([(1.55, 1.5, .75), (2.6, 1.25, 1), (3.6, 1.2, 1.05)], [(.7, 2.9, .4), (-.3, 1.6, .75), (-1.1, .3, 1), (-1.1, -1, 1.35)], [(-.3, 1.6, .75), (-1.6, .5, 1), (-2.9, .2, 1.15)], [(1.55, 1.5, .75), (1.2, .5, .5), (.7, -.4, .1)])])
bl = D.objects['blodrur']; h = afrit(bl, 'haraedar'); breyta(h, 'DECIMATE', ratio=3300 / (2 * len(h.data.polygons)) if len(h.data.polygons[0].vertices) == 4 else 3300 / len(h.data.polygons))
for x in h.data.vertices: x.co += x.normal * .012
breyta(h, 'WIREFRAME', thickness=.045, offset=0, use_boundary=True); breyta(h, 'SMOOTH', factor=.5, iterations=2)
vista(ut + '/blodrur.glb')
