# blender -b -P scripts/build-kirtlar.py -- <úttaksmappa>
# Skjaldkirtill, kalkkirtlar, heiladingull með portæðum (kirtlar.glb). Innri kynfæri konu eru í build-kven.py.
# Þetta vantar í BodyParts3D. Hlutföll eru úr námsbókinni: skjaldkirtill 314, heiladingull 309, leg og eggjaleiðarar 584 til 588.
import bpy, math, random, sys
from mathutils import Vector, noise, Matrix
from mathutils.bvhtree import BVHTree
ut = sys.argv[sys.argv.index('--') + 1]
def hreint():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bpy.data, bpy.context
D, C = hreint()
def virkja(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); C.view_layer.objects.active = o
def fraga(o, hryf=[], hyrn=8000, f=None, mykt=0):
    s = Vector((sum(map(ord, o.name)) % 97, 3, 1)) * .37; me = o.data
    if mykt: virkja(o); m = o.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = mykt; bpy.ops.object.modifier_apply(modifier='s')
    if f:
        for v in me.vertices: v.co = f(v.co.copy())
        me.update()
    nm = [v.normal.copy() for v in me.vertices]
    for v, n in zip(me.vertices, nm): v.co += n * sum(a * noise.noise(v.co * t + s) for a, t in hryf)
    n = sum(len(p.vertices) - 2 for p in me.polygons)
    if n > hyrn: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = hyrn / n; virkja(o); bpy.ops.object.modifier_apply(modifier='d')
    for p in o.data.polygons: p.use_smooth = True
    return o
def bolti(nafn, kulur, K=10, upplausn=.05, **x):
    mb = D.metaballs.new(nafn); mb.resolution = mb.render_resolution = upplausn; mb.threshold = .6; o = D.objects.new(nafn, mb); C.collection.objects.link(o)
    for (a, b, c, r) in kulur: e = mb.elements.new(); e.co = (a * K, b * K, c * K); e.radius = r * K * 1.75
    C.view_layer.update(); virkja(o); bpy.ops.object.convert(target='MESH'); o = C.object; o.name = nafn; o.data.transform(Matrix.Scale(1 / K, 4)); return fraga(o, **x)
def rofi(nafn, pt, r, hl=16, thettleiki=8, lok=True, form=None):
    """Slanga eftir ferli með breytilegum geisla. form(u, w) margfaldar geislann."""
    P = [Vector(p) for p in pt]; Q = []
    for i in range(len(P) - 1):
        a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]
        for k in range(thettleiki): t = k / thettleiki; Q.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    Q.append(P[-1]); v, f = [], []; n = Vector((.31, .92, .24)); N = len(Q)
    for i, q in enumerate(Q):
        t = (Q[min(N - 1, i + 1)] - Q[max(0, i - 1)]).normalized(); n = (n - t * n.dot(t)).normalized(); b = t.cross(n); u = i / (N - 1); R = r(u) if callable(r) else r
        for j in range(hl): w = j / hl * 2 * math.pi; k = R * (form(u, w) if form else 1); v.append(q + n * math.cos(w) * k + b * math.sin(w) * k)
    for i in range(N - 1):
        for j in range(hl): a, b = i * hl + j, i * hl + (j + 1) % hl; f.append((a, b, b + hl, a + hl))
    if lok: f.append(tuple(range(hl))[::-1]); f.append(tuple(range((N - 1) * hl, N * hl)))
    me = D.meshes.new(nafn); me.from_pydata(v, [], f); o = D.objects.new(nafn, me); C.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    return o
def sameina(nafn, L):
    bpy.ops.object.select_all(action='DESELECT')
    for o in L: o.select_set(True)
    C.view_layer.objects.active = L[0]; bpy.ops.object.join(); o = C.object; o.name = nafn; o.data.name = nafn; return o
def tre(o): o.data.update(); return BVHTree.FromPolygons([v.co for v in o.data.vertices], [p.vertices for p in o.data.polygons])
def aedanet(nafn, o, upphaf, r0, skref=.02, lengd=22, dypt=4, sveigja=.55, sokkva=.35):
    """Greinóttar æðar sem vaxa eftir yfirborði líffæris."""
    T = tre(o); L = []
    def vaxa(p, d, r, n, dp):
        pt = []
        for i in range(n):
            c, nor, _, _ = T.find_nearest(p); r1 = r * (1 - .45 * i / n); pt.append(c + nor * r1 * sokkva); d = (d - nor * d.dot(nor)).normalized(); d = (Matrix.Rotation((random.random() - .5) * sveigja, 3, nor) @ d).normalized(); p = c + d * skref
            if dp > 0 and i > 2 and random.random() < .2: vaxa(p, Matrix.Rotation(random.choice([-1, 1]) * (.5 + random.random() * .6), 3, nor) @ d, r1 * .72, int(n * .62), dp - 1)
        if len(pt) > 3: L.append(rofi('a', pt, lambda u: r * (1 - .55 * u), 7, 3))
    for p, d in upphaf: vaxa(Vector(p), Vector(d), r0, lengd, dypt)
    return sameina(nafn, L)
def vista(skra): bpy.ops.export_scene.gltf(filepath=ut + '/' + skra, export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=False); print('BUID', skra, [(o.name, len(o.data.polygons)) for o in D.objects])
L = lambda a, b, t: a + (b - a) * t
def brot(P, n):
    u = []
    for i in range(n): x = i / (n - 1) * (len(P) - 1); a = min(int(x), len(P) - 2); u.append(tuple(L(P[a][k], P[a + 1][k], x - a) for k in range(4)))
    return u

# ---------- Skjaldkirtill ----------
random.seed(3)
def barki(y): return -.004, L(.075, .12, (y - 4.9) / .5), (.122 if y < 5.4 else L(.122, .19, min(1, (y - 5.4) / .2)))
def af_barka(p):
    cx, cz, r = barki(p.y); d = Vector((p.x - cx, 0, p.z - cz)); l = d.length
    if l < r + .012: d = d.normalized() * (r + .012 + .15 * (l - r)) if l > 1e-6 else d; return Vector((cx + d.x, p.y, cz + d.z))
    return p
K = []
for s in (-1, 1):
    K += brot([(s * .185, 5.56 + .02 * s, .075, .022), (s * .19, 5.47, .085, .045), (s * .18, 5.36, .1, .066), (s * .168, 5.25, .105, .078), (s * .16, 5.14, .1, .076), (s * .155, 5.04 - .01 * s, .085, .055)], 15)
    K += brot([(s * .13, 5.2, .15, .06), (s * .1, 5.18, .205, .04), (0, 5.17, .222, .034)], 6)
skj = bolti('skjaldkirtill', K, upplausn=.055, hyrn=16000, f=af_barka, hryf=[(.012, 16), (.007, 38), (.0035, 80)], mykt=2)
aedanet('skjaldaedar', skj, [((s * .19, 5.56, .1), (s * .2, -1, .25)) for s in (-1, 1)] + [((s * .19, 5.5, .12), (-s * .2, -1, .5)) for s in (-1, 1)] + [((s * .16, 5.0, .05), (s * .3, 1, .2)) for s in (-1, 1)] + [((s * .15, 5.02, .12), (-s * .1, 1, .5)) for s in (-1, 1)], .0085, .018, 20, 4)
T = tre(skj); L4 = []
for i, (x, y) in enumerate([(.175, 5.37), (-.18, 5.39), (.165, 5.12), (-.158, 5.1)]):
    c, n, _, _ = T.ray_cast(Vector((x, y, -1)), Vector((0, 0, 1))); o = bolti('k%d' % i, [(0, 0, 0, .026), (.004, .012, 0, .021), (-.003, -.011, .002, .022)], 40, .06, hyrn=1800, hryf=[(.003, 70), (.0015, 150)])
    q = n.to_track_quat('Z', 'Y').to_matrix().to_4x4(); o.data.transform(Matrix.Translation(c + n * .008) @ q @ Matrix.Diagonal((1, 1.25, .55, 1))); L4.append(o)
kk = sameina('kalkkirtlar', L4); aedanet('kalkaedar', kk, [((x, y - .02, z), (.1, 1, 0)) for x, y, z in [(.175, 5.37, 0), (-.18, 5.39, 0), (.165, 5.12, 0), (-.158, 5.1, 0)]], .0028, .005, 11, 3)

# ---------- Heiladingull ----------
fram = bolti('framhluti', [(s * x, y, z, r) for s in (-1, 1) for x, y, z, r in [(.012, 6.768, .197, .034), (.034, 6.77, .188, .033), (.05, 6.77, .168, .027), (.056, 6.772, .15, .018)]] + [(0, 6.752, .2, .03)], 40, .07, hyrn=9000, hryf=[(.004, 45), (.0022, 110)])
aftur = bolti('afturhluti', [(0, 6.772, .128, .034), (.013, 6.768, .122, .027), (-.013, 6.768, .122, .027), (0, 6.785, .13, .024)], 40, .07, hyrn=5000, hryf=[(.0025, 40), (.001, 120)])
stilk = rofi('stilkur', [(0, 6.783, .137), (0, 6.81, .14), (.001, 6.84, .134), (0, 6.868, .122), (0, 6.892, .11)], lambda u: .0135 + .001 * math.sin(u * 9) + .034 * max(0, (u - .55) / .45) ** 2.2, 26); fraga(stilk, [(.0012, 90)], 6000)
hylki = rofi('hylki', [(0, 6.79, .153), (0, 6.815, .152), (0, 6.838, .145)], lambda u: .0135 * (1 - .55 * u * u), 18); fraga(hylki, [(.002, 80)], 3000)
L5 = []
for i in range(11):  # Portæðar: háræðalykkjur efst, langar æðar niður stilkinn, net yfir framhlutann.
    w = -1.75 + 3.5 * i / 10; c, s = math.cos(w), math.sin(w); q = random.random
    L5.append(rofi('p', [(s * .034, 6.888, .113 + c * .034), (s * .026, 6.872 + .004 * q(), .121 + c * .026), (s * .0175, 6.852, .131 + c * .019), (s * .0165, 6.83, .139 + c * .02), (s * .019, 6.812, .145 + c * .022), (s * .028, 6.8, .155 + c * .028)], .0024 + .0008 * q(), 8, 8))
for y, R, z in [(6.884, .031, .114), (6.874, .0265, .12), (6.862, .0215, .126)]:
    L5.append(rofi('p', [(math.sin(a / 16 * 6.2832) * R * (1 + .05 * (a % 2)), y + .002 * (a % 3), z + math.cos(a / 16 * 6.2832) * R) for a in range(17)], .0018, 7, 4))
sameina('portnet', L5)
aedanet('framaedar', fram, [((s * .02 * k, 6.8, .2), (s * .3 * k, -1, .4)) for s in (-1, 1) for k in (.4, 1.2, 2)], .0026, .005, 18, 4)
aedanet('afturaedar', aftur, [((s * .02, 6.745, .11), (s * .2, 1, -.3)) for s in (-1, 1)], .0024, .005, 13, 3)
vista('kirtlar.glb')
