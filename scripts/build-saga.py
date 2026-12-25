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
def flytja_allt(nafn):
    for x in bpy.data.objects: x.data.materials.clear()
    bpy.ops.export_scene.gltf(filepath=os.path.join(R, nafn + '.glb'), export_format='GLB', export_normals=True, export_texcoords=False, export_materials='NONE')

# --- T-hjálparfruman ---
random.seed(7)
def andlit(x, z, ut=0.0):
    """Punktur á framhlið búksins."""
    y = math.sqrt(max(0.02, 1 - (x / 1.0) ** 2 - (z / 0.95) ** 2)) * 0.95
    n = Vector((x, -y, z)).normalized(); return Vector((x, -y, z)) + n * ut
hl = [kula((0, 0, 0), (1.0, 0.93, 0.95))]
for hrings, (n, hall, l, r) in enumerate([(9, -52, 0.62, 0.25), (11, -20, 0.42, 0.25), (12, -4, 0.16, 0.2)]):
    for i in range(n):
        a = 2 * math.pi * (i + 0.5 * hrings) / n + random.uniform(-0.06, 0.06); e = math.radians(hall)
        # Engir separ framan á andlitinu svo munnur og gleraugu fái pláss.
        if hrings and -math.sin(a) > (0.62 if hrings == 1 else 0.3): continue
        st = 1
        d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        s = d * 0.72; b = s + (d + Vector((0, 0, -0.55 if hrings == 0 else -0.25))).normalized() * (0.18 + l * st * random.uniform(0.85, 1.12))
        hl += pylsa(s, b, r * 1.12, r * 0.86)
saman(hl, 'bolur', 0.032, 5, 9000)

# Hjálmurinn: snúið snið með útsveigðu barði
snid = [(0.0, 0.92), (0.22, 0.905), (0.45, 0.83), (0.66, 0.69), (0.84, 0.48), (0.97, 0.22), (1.05, -0.02), (1.1, -0.18), (1.2, -0.3), (1.3, -0.36)]
N = 56; v = [(0, 0, 0.92)]; f = []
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

# Sólgleraugun, stór og sveigð
def gler(h_):
    l = []
    for (x, z, s) in ((0.24, 0.13, 0.17), (0.42, 0.13, 0.2), (0.6, 0.12, 0.16), (0.3, -0.03, 0.17), (0.48, -0.06, 0.18), (0.42, -0.13, 0.14)):
        p = andlit(h_ * x, z - 0.05, 0.1); l.append(kula(p, (s, 0.085, s), (0, 0, math.atan2(-p.x, -p.y) * -1)))
    return l
saman(gler(-1) + gler(1) + pylsa(andlit(-0.14, 0.12, 0.13), andlit(0.14, 0.12, 0.13), 0.07) + pylsa(andlit(-0.62, 0.12, 0.08), (-0.99, -0.15, 0.2), 0.055) + pylsa(andlit(0.62, 0.12, 0.08), (0.99, -0.15, 0.2), 0.055), 'gleraugu', 0.022, 4, 3600)
gl = []
for x in (-0.36, 0.52):
    p = andlit(x, 0.02, 0.185); gl.append(kula(p, (0.055, 0.02, 0.05), (0, 0, math.atan2(p.x, -p.y))))
saman(gl, 'glampi', 0, 0, 600)

# Munnurinn: skakkt glott með tennur og vindil
halla = math.radians(-16)
def m_(u, w, ut=0.0):
    x = 0.1 + u * math.cos(halla) + w * math.sin(-halla) * 0; z = -0.44 - u * math.sin(halla) + w; return andlit(x, z, ut)
l = []
for i in range(9):
    u = -0.34 + 0.68 * i / 8; k = 0.055 + 0.075 * (i / 8) ** 0.8
    p = m_(u, 0, 0.0); l.append(kula(p, (0.06, 0.05, k), (0, 0, math.atan2(p.x, -p.y))))
saman(l, 'munnur', 0.018, 3, 1400)
l = []
for rod in (1, -1):
    for i in range(5):
        u = -0.24 + 0.12 * i; k = 0.03 + 0.05 * ((i + 1) / 5); p = m_(u, rod * k * 0.72, 0.045)
        l.append(kubbur(p, (0.112, 0.05, k * 1.25), (0, -halla * -1, math.atan2(p.x, -p.y)), 0.014))
saman(l, 'tennur', 0, 0, 3000)
a = m_(0.27, 0.0, -0.02); b = a + Vector((0.36, -0.52, 0.12))
sivalningur(a, a.lerp(b, 0.86), 0.092).name = 'vindill'
sivalningur(a.lerp(b, 0.42), a.lerp(b, 0.56), 0.1).name = 'bordi'
sivalningur(a.lerp(b, 0.85), b, 0.086).name = 'aska'
print('SAGA vindilendi', [round(x, 3) for x in (b.x, b.z, -b.y)])

# Höndin: hnefi með vísifingur á lofti. Úlnliðurinn er í núlli.
l = pylsa((-0.12, 0, 0), (0.16, 0, 0.02), 0.17, 0.24) + [kula((0.24, 0, 0.0), (0.27, 0.2, 0.25))]
l += pylsa((0.17, -0.02, 0.18), (0.34, -0.03, 0.66), 0.115, 0.105)
saman(l, 'hond', 0.024, 4, 2600)
l = []
for i, (x, z) in enumerate(((0.4, 0.16), (0.46, 0.0), (0.42, -0.14))): l += pylsa((x - 0.02, 0.1, z + 0.02), (x - 0.03, -0.17, z), 0.095, 0.09)
saman(l, 'fingur', 0.022, 2, 2200)
saman(pylsa((0.08, -0.17, -0.06), (0.27, -0.27, 0.09), 0.085, 0.08), 'thumall', 0.022, 3, 900)
for o in bpy.data.objects:
    for p in o.data.polygons: p.use_smooth = o.name not in ('tennur',)
    o.data.name = o.name
flytja_allt('saga-hjalp')
