"""Persónurnar í ónæmissögunni, mótaðar eftir teikningum notandans. Hver hluti er sér net svo hann fái eigin lit og hreyfingu.
blender -b -P scripts/build-saga.py            -> likon/saga-hjalp.glb
Framhliðin snýr að -Y í Blender, sem verður +Z á síðunni."""
import bpy, os, math, random
from mathutils import Vector, Matrix, Euler
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'likon')
bpy.ops.wm.read_factory_settings(use_empty=True)

def virkja(o):
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active = o
def beita(o, teg, **k):
    virkja(o); m = o.modifiers.new('m', teg)
    for a, b in k.items(): setattr(m, a, b)
    bpy.ops.object.modifier_apply(modifier='m')
def kula(p, s, snu=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, location=p, rotation=snu); o = bpy.context.object; o.scale = s; return o
def pylsa(a, b, ra, rb=None):
    """Hylki frá a til b með ólíkum radíus í endunum."""
    a, b = Vector(a), Vector(b); rb = rb or ra; n = max(2, int((b - a).length / (min(ra, rb) * 0.35)))
    return [kula(a.lerp(b, i / n), [ra + (rb - ra) * i / n] * 3) for i in range(n + 1)]
def saman(l, nafn, vox=0.03, slett=6, fletir=5000):
    """Sameinar form í eitt heilt, mjúkt net."""
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in l: o.select_set(True)
    bpy.context.view_layer.objects.active = l[0]
    if len(l) > 1: bpy.ops.object.join()
    o = bpy.context.object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if vox: beita(o, 'REMESH', mode='VOXEL', voxel_size=vox, use_smooth_shade=True); beita(o, 'SMOOTH', factor=0.5, iterations=slett)
    if len(o.data.polygons) * 2 > fletir: beita(o, 'DECIMATE', ratio=fletir / (len(o.data.polygons) * 2))
    for p in o.data.polygons: p.use_smooth = True
    o.name = o.data.name = nafn; print('SAGA', nafn, len(o.data.polygons)); return o
def kubbur(p, s, snu=(0, 0, 0), av=0.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p, rotation=snu); o = bpy.context.object; o.scale = s
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); beita(o, 'BEVEL', width=av, segments=3); return o
def sivalningur(a, b, r):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=d.length, location=(a + b) / 2, rotation=d.to_track_quat('Z', 'Y').to_euler()); o = bpy.context.object
    beita(o, 'BEVEL', width=r * 0.22, segments=2, limit_method='ANGLE'); return o
def net(v, f, nafn, thykkt=0.0):
    """Net úr punktum og flötum, þykkt inn á við."""
    m = bpy.data.meshes.new(nafn); m.from_pydata([tuple(p) for p in v], [], f); o = bpy.data.objects.new(nafn, m); bpy.context.collection.objects.link(o)
    virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    # Framhliðin á að snúa að -Y
    if sum(p.normal.y * p.area for p in m.polygons) > 0: m.flip_normals()
    if thykkt: beita(o, 'SOLIDIFY', thickness=thykkt, offset=-1)
    for p in o.data.polygons: p.use_smooth = True
    return o
def renna(p0, stefna, snid, nafn, n=28):
    """Rennt form eftir ás: snid er listi af (lengd, radíus)."""
    q = Vector(stefna).to_track_quat('Z', 'Y'); v = []; f = []
    for l, r in snid:
        for i in range(n): a = 2 * math.pi * i / n; v.append(Vector(p0) + q @ Vector((r * math.cos(a), r * math.sin(a), l)))
    for k in range(len(snid) - 1):
        for i in range(n): a, b = k * n + i, k * n + (i + 1) % n; f.append((a, b, b + n, a + n))
    f.append(tuple(range(n))[::-1]); f.append(tuple((len(snid) - 1) * n + i for i in range(n)))
    m = bpy.data.meshes.new(nafn); m.from_pydata([tuple(x) for x in v], [], f); o = bpy.data.objects.new(nafn, m); bpy.context.collection.objects.link(o)
    for p in m.polygons: p.use_smooth = len(p.vertices) == 4
    return o
def flytja_allt(nafn):
    for x in bpy.data.objects: x.data.materials.clear()
    bpy.ops.export_scene.gltf(filepath=os.path.join(R, nafn + '.glb'), export_format='GLB', export_normals=True, export_texcoords=False, export_materials='NONE')

# --- T-hjálparfruman ---
random.seed(7)
def andlit(x, z, ut=0.0):
    """Punktur á framhlið búksins."""
    y = math.sqrt(max(0.02, 1 - (x / 1.0) ** 2 - (z / 0.95) ** 2)) * 0.95
    n = Vector((x, -y, z)).normalized(); return Vector((x, -y, z)) + n * ut
hl = [kula((0, 0, -0.03), (1.0, 0.93, 0.98))]
for hrings, (n, hall, l, r) in enumerate([(9, -52, 0.62, 0.25), (11, -20, 0.42, 0.25)]):
    for i in range(n):
        a = 2 * math.pi * (i + 0.5 * hrings) / n + random.uniform(-0.06, 0.06); e = math.radians(hall - (6 if hrings == 0 and math.sin(a) < -0.3 else 0))
        # Engir separ framan á andlitinu svo munnur og gleraugu fái pláss.
        if hrings and -math.sin(a) > (0.62 if hrings == 1 else 0.3): continue
        st = 1
        d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        s = d * 0.72; b = s + (d + Vector((0, 0, -0.55 if hrings == 0 else -0.25))).normalized() * (0.18 + l * st * random.uniform(0.85, 1.12))
        hl += pylsa(s, b, r * 1.12, r * 0.86)
bolur = saman(hl, 'bolur', 0.024, 9, 26000)

# Hjálmurinn: snúið snið með útsveigðu barði
snid = [(0.0, 0.92), (0.22, 0.905), (0.45, 0.83), (0.66, 0.69), (0.84, 0.48), (0.97, 0.22), (1.05, -0.02), (1.1, -0.18), (1.2, -0.3), (1.3, -0.36)]
N = 72; v = [(0, 0, 0.92)]; f = []
for r, z in snid[1:]:
    for i in range(N):
        a = 2 * math.pi * i / N; v.append((r * math.cos(a), r * 0.98 * math.sin(a), z - 0.1 * max(0, -math.sin(a)) * (r > 1)))
for i in range(N): f.append((0, 1 + i, 1 + (i + 1) % N))
for k in range(len(snid) - 2):
    for i in range(N): a, b = 1 + k * N + i, 1 + k * N + (i + 1) % N; f.append((a, a + N, b + N, b))
m = bpy.data.meshes.new('hjalmur'); m.from_pydata(v, [], f); h = bpy.data.objects.new('hjalmur', m); bpy.context.collection.objects.link(h)
virkja(h); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
# Beygla hægra megin, eins og á teikningunni
for p in h.data.vertices:
    d = (p.co - Vector((0.58, -0.55, 0.5))).length
    if d < 0.26: p.co -= p.co.normalized() * 0.07 * (1 - d / 0.26) ** 1.0
beita(h, 'SOLIDIFY', thickness=0.07, offset=-1); beita(h, 'SUBSURF', levels=1)
for p in h.data.polygons: p.use_smooth = True
# T-ið er lagt að hjálminum
t = []
for (cx, cz, bx, bz) in ((0, 0.13, 0.36, 0.085), (0, -0.03, 0.085, 0.34)):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=14, y_subdivisions=14, size=1, location=(cx, -1.6, 0.3 + cz), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.scale = (bx, bz, 1); t.append(o)
for o in t: o.select_set(True)
bpy.context.view_layer.objects.active = t[0]; bpy.ops.object.join(); T = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
beita(T, 'SHRINKWRAP', target=h, wrap_method='PROJECT', use_project_y=True, use_positive_direction=True, use_negative_direction=True, offset=0.012)
beita(T, 'SOLIDIFY', thickness=0.03, offset=1); T.name = T.data.name = 'merki'
halli = Matrix.Translation((0.0, 0.04, 0.56)) @ Euler((math.radians(-7), math.radians(-12), math.radians(-14))).to_matrix().to_4x4() @ Matrix.Scale(1.04, 4)
for o in (h, T): o.data.transform(halli)

# Sólgleraugun: tvö heil gler á sléttum boga utan við andlitið, svo þau skerist hvorki við það né hjálminn
def bogi(x, z, ut=0.0): return Vector((x, -(0.09 + ut + 0.95 * math.sqrt(max(0.01, 1 - (x / 1.08) ** 2 - (z * 0.55) ** 2))), z))
def ferill(p, n):
    """Lokaður, mjúkur ferill í gegnum punktana."""
    u = []; k = len(p)
    for i in range(k):
        a, b, c, d = (Vector(p[(i + j) % k]) for j in (-1, 0, 1, 2))
        for q in range(n): t = q / n; u.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return u
def gler(rond, nafn, ut, kant, thykkt, hringir=10):
    mid = sum(rond, Vector((0, 0))) / len(rond); n = len(rond); v = [bogi(mid.x, mid.y, ut)]; f = []
    for h in range(1, hringir + 1):
        k = math.sin(h / hringir * math.pi / 2); v += [bogi(*(mid + (q - mid) * k), ut - kant * k ** 8) for q in rond]
    f += [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    for h in range(hringir - 1):
        for i in range(n): a, b = 1 + h * n + i, 1 + h * n + (i + 1) % n; f.append((a, a + n, b + n, b))
    return net(v, f, nafn, thykkt)
rond = [(0.09, 0.2), (0.36, 0.25), (0.68, 0.24), (0.78, 0.12), (0.72, -0.1), (0.55, -0.26), (0.33, -0.25), (0.17, -0.1), (0.1, 0.05)]
G = [gler(ferill([(h * x, z) for x, z in rond], 8), 'g', 0.05, 0.045, 0.09) for h in (-1, 1)]
G += pylsa(bogi(-0.13, 0.15, 0.0), bogi(0.13, 0.15, 0.0), 0.045)
# Spangirnar ganga aftur með höfðinu og hverfa inn undir hjálminn
for h in (-1, 1): G += pylsa(bogi(h * 0.72, 0.17, -0.02), (h * 0.99, -0.3, 0.24), 0.05) + pylsa((h * 0.99, -0.3, 0.24), (h * 0.88, 0.25, 0.32), 0.05)
saman(G, 'gleraugu', 0, 0, 40000)
def blettur(cx, cz, r): return gler([Vector((cx + r * math.cos(a), cz + r * 0.85 * math.sin(a))) for a in [2 * math.pi * i / 28 for i in range(28)]], 'b', 0.056, 0.0, 0.0, 3)
saman([blettur(-0.3, 0.09, 0.055), blettur(0.6, 0.09, 0.055)], 'glampi', 0, 0, 40000)

# Munnurinn: opið, skakkt glott sem víkkar til hægri og bítur í vindilinn.
# Efri og neðri tennur eru hvor sitt heila stykkið og bilin eru máluð ofan á.
X0, X1 = -0.34, 0.5
def midl(u): return -0.6 + 0.15 * u
def halfh(u): return (0.035 + 0.15 * u ** 0.9) * min(1, math.sqrt(max(0, u) / 0.07)) * (math.sqrt(max(0, 1 - ((u - 0.86) / 0.14) ** 2)) if u > 0.86 else 1)
def yfirbord(x, z, ut):
    ok, p, n, _ = bolur.ray_cast(Vector((x, -3, z)), Vector((0, 1, 0))); return Vector((x, p.y - ut, z)) if ok else andlit(x, z, ut)
def band(u0, u1, nedri, efri, ut, nafn, thykkt, nu=56, nw=8):
    v = []; f = []
    for i in range(nu + 1):
        u = u0 + (u1 - u0) * i / nu; a, b = nedri(u), efri(u)
        for k in range(nw + 1): v.append(yfirbord(X0 + (X1 - X0) * u, a + (b - a) * k / nw, ut))
    for i in range(nu):
        for k in range(nw): a = i * (nw + 1) + k; f.append((a, a + nw + 1, a + nw + 2, a + 1))
    return net(v, f, nafn, thykkt)
band(0, 1, lambda u: midl(u) - halfh(u), lambda u: midl(u) + halfh(u), 0.02, 'munnur', 0.08)
JADAR = 0.018
def e0(u): return midl(u) + halfh(u) * 0.3
def e1(u): return max(e0(u) + 0.002, midl(u) + halfh(u) - JADAR)
def n0(u): return min(n1(u) - 0.002, midl(u) - halfh(u) + JADAR)
def n1(u): return midl(u) - halfh(u) * 0.38
band(0.08, 0.92, e0, e1, 0.055, 'efri', 0.05); band(0.12, 0.9, n0, n1, 0.05, 'nedri', 0.05)
B = [band(u - 0.006, u + 0.006, e0, e1, 0.058, 'b', 0, 2, 6) for u in (0.24, 0.41, 0.58, 0.75)] + [band(u - 0.006, u + 0.006, n0, n1, 0.053, 'b', 0, 2, 6) for u in (0.32, 0.5, 0.68)]
saman(B, 'bil', 0, 0, 40000)
# Vindillinn liggur á milli tannanna og út úr munninum
uv = 0.8; p0 = yfirbord(X0 + (X1 - X0) * uv, midl(uv) - 0.005, -0.06); st = Vector((0.66, -0.52, 0.12)).normalized()
renna(p0, st, [(0, 0.07), (0.04, 0.085), (0.25, 0.1), (0.5, 0.108), (0.68, 0.1)], 'vindill')
renna(p0, st, [(0.36, 0.107), (0.37, 0.113), (0.46, 0.116), (0.47, 0.11)], 'bordi')
renna(p0, st, [(0.665, 0.103), (0.675, 0.108), (0.7, 0.108), (0.705, 0.1)], 'glod')
renna(p0, st, [(0.7, 0.098), (0.74, 0.1), (0.8, 0.088), (0.825, 0.06)], 'aska')
b = p0 + st * 0.82; print('SAGA vindilendi', [round(x, 3) for x in (b.x, b.z, -b.y)])
saman([kula((x, 0, z), (r, r * 0.8, r)) for x, z, r in ((-0.45, -0.1, 0.5), (0.35, -0.2, 0.55), (0.0, 0.38, 0.52), (0.62, 0.22, 0.34))], 'reykur', 0.06, 3, 1800)

# Bendandi hönd: handleggur, hnefi og vísifingur í einni línu eftir +X. Lófinn snýr fram, þumallinn upp. Öxlin er í núlli.
def lidir(p, r):
    """Fingur í gegnum liðina p, með radíus r í hverjum lið."""
    return sum((pylsa(p[i], p[i + 1], r[i], r[i + 1]) for i in range(len(p) - 1)), [])
l = lidir([(-0.1, 0.06, -0.02), (0.3, 0.03, 0), (0.5, 0.02, 0)], [0.15, 0.135, 0.16])
l += lidir([(0.62, 0.02, 0.14), (0.86, 0.03, 0.14)], [0.17, 0.15]) + lidir([(0.6, 0.02, -0.14), (0.84, 0.04, -0.17)], [0.17, 0.13]) + [kula((0.72, 0.02, 0), (0.24, 0.16, 0.24))]
l += lidir([(0.84, 0.0, 0.18), (1.14, -0.02, 0.235), (1.44, -0.02, 0.225)], [0.15, 0.155, 0.135])
saman(l, 'hond', 0.018, 8, 9000)
for i, (x, z, r) in enumerate(((1.06, 0.01, 0.105), (1.03, -0.155, 0.1), (0.97, -0.305, 0.09))):
    saman(lidir([(0.84, 0.08, z * 0.95), (x, 0.03, z), (x, -0.13, z), (0.76, -0.19, z * 0.95)], [r, r, r, r * 0.92]), 'fingur%d' % (i + 1), 0.016, 4, 2600)
saman(lidir([(0.55, -0.06, 0.1), (0.74, -0.24, 0.15), (0.98, -0.29, 0.07)], [0.12, 0.105, 0.095]), 'thumall', 0.016, 4, 3000)
for o in bpy.data.objects: o.data.name = o.name
flytja_allt('saga-hjalp')
