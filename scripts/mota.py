# Sameiginleg föll fyrir líkön sem eru mótuð í Blender.
import bpy, math, random, sys
from mathutils import Vector, noise, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
D, C = bpy.data, bpy.context
def hreint():
    global D, C
    bpy.ops.wm.read_factory_settings(use_empty=True); D, C = bpy.data, bpy.context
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
BP3D = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt)'
def vista(slod, leyfi=''): bpy.ops.export_scene.gltf(filepath=slod, export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=False, export_copyright=leyfi); print('BUID', slod.split('/')[-1], [(o.name, len(o.data.polygons)) for o in D.objects])
L = lambda a, b, t: a + (b - a) * t
def net(nafn, v, f):
    me = D.meshes.new(nafn); me.from_pydata([tuple(x) for x in v], [], f); o = D.objects.new(nafn, me); C.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    return o
def breyta(o, gerd, **x):
    virkja(o); m = o.modifiers.new('m', gerd)
    for k, v in x.items(): setattr(m, k, v)
    bpy.ops.object.modifier_apply(modifier='m')
    for p in o.data.polygons: p.use_smooth = True
    return o
def kulur(nafn, L0, hl=2):
    """Margar kúlur í einu neti: (x, y, z, r)."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=hl, radius=1); k = C.object; V = [v.co.copy() for v in k.data.vertices]; F = [tuple(p.vertices) for p in k.data.polygons]; D.objects.remove(k); v, f = [], []
    for (x, y, z, r) in L0: n = len(v); v += [q * r + Vector((x, y, z)) for q in V]; f += [tuple(i + n for i in p) for p in F]
    return net(nafn, v, f)
def afrit(o, nafn): c = o.copy(); c.data = o.data.copy(); c.name = nafn; C.collection.objects.link(c); return c
def lesa_glb(slod):
    import json, struct
    b = open(slod, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); d = b[28 + n:]; u = {}
    def fylki(a):
        A = j['accessors'][a]; B = j['bufferViews'][A['bufferView']]; o = B.get('byteOffset', 0) + A.get('byteOffset', 0); c, s = {5126: ('f', 4), 5125: ('I', 4), 5123: ('H', 2)}[A['componentType']]; m = {'VEC3': 3, 'SCALAR': 1}[A['type']]; st = B.get('byteStride', s * m); return [struct.unpack_from('<' + c * m, d, o + i * st) for i in range(A['count'])]
    for x in j['nodes']:
        if 'mesh' in x: p = j['meshes'][x['mesh']]['primitives'][0]; v = fylki(p['attributes']['POSITION']); i = [q[0] for q in fylki(p['indices'])]; u[x['name']] = (v, [tuple(i[k:k + 3]) for k in range(0, len(i), 3)])
    return u
import numpy as np
try: import openvdb as vdb
except ImportError: import pyopenvdb as vdb
def svid(nafn, f, mn, mx, h, hyrn, iso=0.):
    """Net úr fjarlægðarfalli: f < 0 er inni."""
    n = [int((b - a) / h) + 1 for a, b in zip(mn, mx)]; X, Y, Z = np.meshgrid(*[a + np.arange(k) * h for a, k in zip(mn, n)], indexing='ij'); G = np.clip(-f(X, Y, Z), -.3, .3).astype(np.float32)
    g = vdb.FloatGrid(background=-.3); g.copyFromArray(G); v, q = g.convertToQuads(iso); v = v * h + np.array(mn); o = net(nafn, v, [tuple(int(i) for i in p) for p in q]); virkja(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); t = 2 * len(o.data.polygons)
    if t > hyrn: breyta(o, 'DECIMATE', ratio=hyrn / t)
    for p in o.data.polygons: p.use_smooth = True
    return o
smin = lambda a, b, k: np.minimum(a, b) - np.maximum(k - np.abs(a - b), 0) ** 2 / (4 * k); smax = lambda a, b, k: -smin(-a, -b, k)
