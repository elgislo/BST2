# Keyrt í Blender: blender -b -P scripts/build-taug.py -- <úttaksmappa>
# Býr til taugafrumu: bol, griplur með totum, síma, símaenda og mýelínslíður.
import bpy, math, random, sys
from mathutils import Vector, noise
ut = sys.argv[sys.argv.index('--') + 1]
random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
D, C = bpy.data, bpy.context
def simi(x): return Vector((x, 0.35 * math.sin(x * .45), -0.25 * math.sin(x * .3)))
cu = D.curves.new('c', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 5; cu.use_fill_caps = True; cu.resolution_u = 4
def thradur(p, r):
    s = cu.splines.new('POLY'); s.points.add(len(p) - 1)
    for i, (a, b) in enumerate(zip(p, r)): s.points[i].co = (*a, 1); s.points[i].radius = b
kulur = []
def grein(p, d, r, l, stig):
    n = max(6, int(l / .13)); P = [p.copy()]; R = [r]
    for i in range(n):
        d = (d + Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))) * .115).normalized()
        p = p + d * (l / n); P.append(p.copy()); R.append(r * (1 - .42 * (i + 1) / n))
        if stig > 0 and random.random() < .5:
            o = d.cross(Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1)))).normalized(); q = p + o * (R[-1] + .1)
            thradur([p, q], [.026, .024]); kulur.append((q, .047))
    if stig == 3: R[-1] = .02
    thradur(P, R)
    if stig < 3:
        a = d.cross(Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1)))).normalized(); w = random.uniform(.36, .6)
        for s in (1, -1): grein(p, (d * math.cos(w) + a * math.sin(w) * s).normalized(), R[-1] * (.9 if s > 0 else .78), l * random.uniform(.68, .92), stig + 1)
ST = [(-.75, .75, .2), (-1, -.15, .35), (-.55, -.85, .15), (.15, 1, -.25), (.12, -1, -.2), (-.55, .25, -.85), (-.3, -.25, .95)]
for s in ST:
    d = Vector(s).normalized(); grein(d * .55, d, .27, random.uniform(1.15, 1.45), 0)
# sími
N = 130; P = []; R = []
for i in range(N + 1):
    x = .3 + i / N * 12.9; P.append(simi(x)); R.append(.115 + .36 * math.exp(-(x - .3) / .42))
thradur(P, R)
e = simi(13.2)
for k in range(6):
    w = k / 6 * 6.283 + .4; d = Vector((1, .72 * math.cos(w), .72 * math.sin(w))).normalized(); p = e.copy(); Q = [p.copy()]; r = [.105]
    for i in range(16):
        d = (d + Vector((.07, random.gauss(0, .1), random.gauss(0, .1)))).normalized(); p = p + d * (.11 + .035 * (k % 3)); Q.append(p.copy()); r.append(.105 - .045 * min(1, i / 8))
    thradur(Q, r); kulur.append((p, .2))
o = D.objects.new('c', cu); C.collection.objects.link(o); C.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target='MESH')
hl = [o]
def kula(p, r, s=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=18, radius=r, location=p, scale=s); hl.append(C.object)
kula((0, 0, 0), .84, (1.02, .96, .92))
for p, r in kulur: kula(p, r)
bpy.ops.object.select_all(action='DESELECT')
for h in hl: h.select_set(True)
C.view_layer.objects.active = o; bpy.ops.object.join(); o.name = 'bolur'
def keyra(o, t, **k):
    m = o.modifiers.new('m', t)
    for a, b in k.items(): setattr(m, a, b)
    C.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier=m.name)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
keyra(o, 'REMESH', mode='VOXEL', voxel_size=.028)
keyra(o, 'SMOOTH', factor=.5, iterations=7)
for v in o.data.vertices:
    v.co += v.normal * (.012 * noise.noise(v.co * 5) + .018 * noise.noise(v.co * 1.7))
print('hyrningar', len(o.data.polygons)); keyra(o, 'DECIMATE', ratio=min(1, 95000 / (2 * len(o.data.polygons))))
bpy.ops.object.shade_smooth()
# mýelín
v = []; f = []; HR = 36
BYRJ, LEN, BIL, FJ = 1.55, 1.5, .2, 7
for k in range(FJ):
    a = BYRJ + k * (LEN + BIL); n = 46; b0 = len(v)
    for i in range(n + 1):
        u = i / n; x = a + u * LEN; c = simi(x); t = (simi(x + .01) - simi(x - .01)).normalized(); n1 = t.cross(Vector((0, 0, 1))).normalized(); n2 = t.cross(n1)
        e = min(u, 1 - u) * LEN; r = .13 + .19 * (1 - math.exp(-(e / .085) ** 1.3)) if e > 0 else .118
        for j in range(HR):
            w = j / HR * 6.283; q = c + (n1 * math.cos(w) + n2 * math.sin(w)) * (r * (1 + .05 * noise.noise(Vector((x * 1.6, math.cos(w), math.sin(w) + k)))) + (.012 * math.sin(e * 60) if e < .16 else 0))
            v.append(q)
        if i:
            for j in range(HR): f.append((b0 + (i - 1) * HR + j, b0 + (i - 1) * HR + (j + 1) % HR, b0 + i * HR + (j + 1) % HR, b0 + i * HR + j))
    # kjarni Schwann-frumunnar sem bunga
    m = a + LEN * (.42 + .16 * random.random()); w0 = random.uniform(.6, 2.4)
    for q in range(b0, len(v)):
        d = v[q] - simi(m); ax = abs(d.x) / .3; ang = math.atan2(d.z, d.y) - w0 + 0.0; g = math.exp(-ax * ax - (ang / .55) ** 2); v[q] = v[q] + (v[q] - simi(v[q].x)).normalized() * .085 * g
me = D.meshes.new('slidur'); me.from_pydata([tuple(x) for x in v], [], f); s = D.objects.new('slidur', me); C.collection.objects.link(s)
bpy.ops.object.select_all(action='DESELECT'); s.select_set(True); C.view_layer.objects.active = s; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.shade_smooth()
bpy.ops.export_scene.gltf(filepath=ut + '/taug.glb', export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=False, export_apply=True)
print('BUID', len(o.data.polygons), len(me.polygons))
