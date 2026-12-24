# Mótar frumur, veirur og lungnavef fyrir sjúkdómakaflann. blender -b -P scripts/build-sjukdomar.py -- public/models
import sys, os; sys.path.insert(0, os.path.dirname(__file__)); import mota; from mota import *
hreint(); D, C = bpy.data, bpy.context; UT = sys.argv[sys.argv.index('--') + 1]; random.seed(11)
GA = 2.399963
def kula(nafn, r=1, hl=5):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=hl, radius=r); o = C.object; o.name = nafn; return o
def gull(n): return [Vector((math.cos(i * GA) * math.sqrt(1 - (1 - (2 * i + 1) / n) ** 2), 1 - (2 * i + 1) / n, math.sin(i * GA) * math.sqrt(1 - (1 - (2 * i + 1) / n) ** 2))) for i in range(n)]
def saeti(o, fall):
    for v in o.data.vertices: v.co = fall(v.co.copy())
    for p in o.data.polygons: p.use_smooth = True
    return o
def skera(o, box, gerd='DIFFERENCE'):
    virkja(o); m = o.modifiers.new('b', 'BOOLEAN'); m.operation = gerd; m.solver = 'EXACT'; m.object = box; bpy.ops.object.modifier_apply(modifier='b'); D.objects.remove(box); return o
def kassi(x0, x1, y0, y1, z0, z1): bpy.ops.mesh.primitive_cube_add(size=1, location=((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); o = C.object; o.scale = (x1 - x0, y1 - y0, z1 - z0); bpy.ops.object.transform_apply(location=True, scale=True); return o
def tak(o, hyrn):
    n = sum(len(p.vertices) - 2 for p in o.data.polygons)
    return breyta(o, 'DECIMATE', ratio=hyrn / n) if n > hyrn else o

# Krabbameinsfrumur: óregluleg lögun með bungum. Heilbrigð þekjufruma: ávalur sexstrendingur.
for k in range(3):
    s = Vector((k * 7.3, 2, 5)); bl = [d for d in gull(26 + k * 5)]
    def f(v):
        n = v.normalized(); b = max(0, max((n.dot(d) - .955) / .045 for d in bl)); return n * (.84 + .16 * noise.noise(n * 1.5 + s) + .13 * math.sqrt(b) + .03 * noise.noise(n * 9 + s))
    tak(saeti(kula(f'krabbi{k}', 1, 6), f), 2600)
def sex(v):
    n = v.normalized(); a = math.atan2(n.z, n.x); h = math.cos(math.pi / 6) / math.cos((a % (math.pi / 3)) - math.pi / 6); p = 5; q = (abs(n.x) ** p + abs(n.y) ** p + abs(n.z) ** p) ** (-1 / p); r = math.hypot(n.x, n.z) * q
    k = min(1.0, L(1, h * 1.08, min(1, r))); return Vector((n.x * q * k * .5, n.y * q * .78 + (.07 * (1 - min(1, r) ** 2) if n.y > 0 else 0), n.z * q * k * .5))
tak(saeti(kula('thekja', 1, 5), sex), 1500)
# T-fruma með örtotum, og sama fruma opnuð með kjarna.
def totur(n0, thykkt, haed, s): 
    T = KDTree(n0); P = gull(n0); [T.insert(p, i) for i, p in enumerate(P)]; T.balance()
    return lambda n: haed * max(0, 1 - T.find(n)[2] / thykkt) ** .6 * (.6 + .4 * noise.noise(n * 3 + s))
t1 = totur(420, .062, .085, Vector((1, 2, 3)))
tak(saeti(kula('tfruma', 1, 7), lambda v: v.normalized() * (.95 + .05 * noise.noise(v * 1.8) + t1(v.normalized()))), 22000)
tak(afrit(D.objects['tfruma'], 'tfruma_sma'), 1800)
t2 = totur(620, .05, .06, Vector((4, 1, 3)))
def skel(nafn, r, th, ytra, hyrn, hl=7):
    a = saeti(kula(nafn, 1, hl), lambda v: v.normalized() * (r + ytra(v.normalized()))); b = kula('b', r - th, 6); skera(a, b); skera(a, kassi(-20, 20, -20, 20, 0, 20)); return tak(a, hyrn)
skel('fruma_opin', 5, .16, lambda n: 5 * (.02 * noise.noise(n * 2) + t2(n)), 42000)
G = [d for d in gull(70)]
def pora(n): return -.1 * max(0, max((n.dot(d) - .993) / .007 for d in G))
skel('kjarni_opinn', 1.9, .13, lambda n: .03 * noise.noise(n * 4) + pora(n), 14000)
# Mastfruma: opin, þakin fellingum.
fe = lambda n: .1 * abs(noise.noise(n * 5 + Vector((3, 1, 1)))) ** .5 + .05 * noise.noise(n * 11)
skel('mast_opin', 2.6, .1, lambda n: fe(n) * 1.4, 26000)
tak(saeti(kula('mast_kjarni', 1, 5), lambda v: v * (1 + .06 * noise.noise(v * 2))), 2500)
# HIV: hjúpur opnaður, gaddar, keilulaga hylki og tveir RNA-þræðir.
skel('hiv_hjupur', 1, .07, lambda n: .018 * noise.noise(n * 7), 9000, 6)
H = []
for d in gull(14):
    q = Vector((0, 1, 0)).rotation_difference(d); m = q.to_matrix().to_4x4()
    for k in range(3): a = k * 2.094; H += [tuple(m @ Vector((math.cos(a) * .075, 1.17, math.sin(a) * .075))) + (.085,)]
    H += [tuple(d * r) + (.035,) for r in (1.0, 1.04, 1.08)]
kulur('hiv_gaddar', H, 2)
def hylki(u, w): return 1 + .05 * math.cos(6 * w)
rofi('hiv_hylki', [(-.12, .62, -.02), (-.1, .5, -.02), (0, .1, 0), (.08, -.32, .02), (.12, -.6, .02)], lambda u: .14 + .27 * math.sin(min(1, .12 + u * .95) * math.pi / 2) if .02 < u < .97 else .1, 12, 6, True, hylki)
for k in (0, 1): rofi(f'hiv_rna{k}', [(math.sin(i * .9 + k * 2.6) * (.05 + .016 * min(i, 12)), .42 - i * .05, math.cos(i * .9 + k * 2.6) * (.05 + .016 * min(i, 12))) for i in range(19)], .018, 6, 5)
# Kórónuveira: hjúpur með M-próteinum.
Kn = totur(300, .05, .035, Vector((2, 2, 2)))
tak(saeti(kula('kov_hjupur', 1, 6), lambda v: v.normalized() * (1 + .03 * noise.noise(v * 2.4) + Kn(v.normalized()))), 9000)
# Lungnabólgubaktería: tvíkokkur, lensulaga.
bolti('bakt', [(0, .1 + .11 * i, 0, .34 - .035 * i) for i in range(5)] + [(0, -.1 - .11 * i, 0, .34 - .035 * i) for i in range(5)], K=10, upplausn=.5, hryf=[(.012, 6)], hyrn=1400)
saeti(D.objects['bakt'], lambda v: Vector((v.x * (.72 + .28 * min(1, abs(v.y) * 3.2)), v.y, v.z * (.72 + .28 * min(1, abs(v.y) * 3.2)))))
# Lungnavefur í sneið: blöðrur í klasa, háræðar í veggjunum.
B = [(0, 0, 0, 2.05), (-3.75, .9, -.3, 1.8), (3.7, -.6, -.2, 1.85), (-1.7, 3.45, -.4, 1.75), (2.25, 3.2, -.2, 1.8), (-2.2, -3.1, -.3, 1.75), (1.7, -3.6, -.4, 1.7), (5.7, 2.5, -.5, 1.7), (-5.5, -2.3, -.5, 1.7), (-5.3, 4.1, -.6, 1.6), (5.3, -3.9, -.5, 1.6), (5.1, 5.6, -.6, 1.5), (-7.4, 1.2, -.6, 1.6), (7.4, -.8, -.6, 1.6), (0, 6.5, -.6, 1.5), (-.3, -6.6, -.6, 1.5), (-4, -6, -.6, 1.4), (-3.6, 7, -.7, 1.4), (4.4, -6.9, -.7, 1.4), (-8.3, -1.9, -.7, 1.3), (8.6, 1.9, -.7, 1.3), (7.9, -3.8, -.7, 1.4), (-8.2, 4.4, -.7, 1.4), (8.1, 5, -.7, 1.4), (-7.2, -5, -.7, 1.4)]
g = kassi(-10.5, 10.5, -8.6, 8.6, -2.7, 0); breyta(g, 'REMESH', mode='VOXEL', voxel_size=.13)
for i, (x, y, z, r) in enumerate(B):
    s = saeti(kula('s', 1, 5), lambda v, i=i, r=r: v.normalized() * r * (1 + .07 * noise.noise(v * 1.7 + Vector((i * 3.1, 0, 0))))); s.location = (x, y, z); virkja(s); bpy.ops.object.transform_apply(location=True); skera(g, s)
HA = []
for i, a in enumerate(B[:12]):
    for b in B[:16]:
        d = math.dist(a[:2], b[:2])
        if a is b or d > a[3] + b[3] + .55 or (b, a) in [(p, q) for p, q, *_ in HA]: continue
        u = (a[3] + (d - a[3] - b[3]) / 2) / d; m = Vector((L(a[0], b[0], u), L(a[1], b[1], u), 0)); t = Vector((b[1] - a[1], a[0] - b[0], 0)).normalized(); HA.append((a, b, m, t))
import json
har = []
for a, b, m, t in HA:
    for k in (-.62, 0, .62):
        p = m + t * k
        if min(math.dist((p.x, p.y), q[:2]) - q[3] for q in B) < .02: continue
        har.append([round(p.x, 3), round(p.y, 3)])
rr = [min(.17, min(math.dist(p, q[:2]) - math.sqrt(max(0, q[3] ** 2 - q[2] ** 2)) for q in B) - .035) for p in har]; har = [p + [round(r, 3)] for p, r in zip(har, rr) if r > .07]
for x, y, r in har:
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=r, depth=1.4, location=(x, y, -.2)); skera(g, C.object)
g.name = 'lungnavefur'; tak(g, 70000)
json.dump({'blodrur': B, 'haraedar': har}, open(os.path.join(os.path.dirname(__file__), '../src/data/lungnavefur.json'), 'w')); print('haraedar', len(har))
vista(os.path.abspath(UT + '/sjuk.glb'))
