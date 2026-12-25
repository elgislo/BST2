"""Sameiginleg mótunarföll fyrir persónurnar í ónæmissögunni. Framhliðin snýr að -Y í Blender, sem verður +Z á síðunni."""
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
FINGUR = [0]
def fing(i, l):
    """Merkir form sem fingur númer i (1-5), svo penninn dragi alltaf heila línu á milli fingra en aldrei við rótina."""
    for o in l: o['fingur'] = i
    return l
def kula(p, s, snu=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, location=p, rotation=snu); o = bpy.context.object; o.scale = s; o['fingur'] = FINGUR[0]; return o
def pylsa(a, b, ra, rb=None):
    """Hylki frá a til b með ólíkum radíus í endunum."""
    a, b = Vector(a), Vector(b); rb = rb or ra; n = max(2, int((b - a).length / (min(ra, rb) * 0.35)))
    return [kula(a.lerp(b, i / n), [ra + (rb - ra) * i / n] * 3) for i in range(n + 1)]
def saman(l, nafn, vox=0.03, slett=6, fletir=5000):
    """Sameinar form í eitt heilt, mjúkt net."""
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in l: o.select_set(True)
    bpy.context.view_layer.objects.active = l[0]
    kort = [(o.location.copy(), sum(o.scale) / 3, o.get('fingur', 0)) for o in l] if any(o.get('fingur', 0) for o in l) else None
    if len(l) > 1: bpy.ops.object.join()
    o = bpy.context.object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if vox: beita(o, 'REMESH', mode='VOXEL', voxel_size=vox, use_smooth_shade=True); beita(o, 'SMOOTH', factor=0.5, iterations=slett)
    if len(o.data.polygons) * 2 > fletir: beita(o, 'DECIMATE', ratio=fletir / (len(o.data.polygons) * 2))
    for p in o.data.polygons: p.use_smooth = True
    if kort:
        import numpy as np
        c = np.array([k[0] for k in kort]); r = np.array([k[1] for k in kort]); f = np.array([k[2] for k in kort]); v = np.array([p.co for p in o.data.vertices])
        d = np.linalg.norm(v[:, None] - c[None], axis=2) - r; D = np.stack([d[:, f == i].min(axis=1) if (f == i).any() else np.full(len(v), 9.0) for i in range(6)], axis=1)
        # x: hvaða fingur er næstur, y: hvort það er fingur eða lófi. Gildin líða mjúklega yfir mörkin svo línan verði slétt.
        q = np.argsort(D[:, 1:], axis=1); n = np.arange(len(v)); i, j = q[:, 0] + 1, q[:, 1] + 1; w = 0.03
        x = i + (j - i) * np.clip(0.5 - (D[n, j] - D[n, i]) / (2 * w), 0, 0.5) / np.maximum(1, np.abs(j - i)); y = np.clip(0.5 + (D[:, 0] - D[n, i]) / (2 * w), 0, 1)
        o.data.attributes.new('_fingur', 'FLOAT2', 'POINT').data.foreach_set('vector', np.stack([x / 8, y], axis=1).astype(np.float32).ravel())
    o.name = o.data.name = nafn; print('SAGA', nafn, len(o.data.polygons)); return o
def kubbur(p, s, snu=(0, 0, 0), av=0.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p, rotation=snu); o = bpy.context.object; o.scale = s
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); av and beita(o, 'BEVEL', width=av, segments=3); return o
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
    bpy.ops.export_scene.gltf(filepath=os.path.join(R, nafn + '.glb'), export_format='GLB', export_normals=True, export_texcoords=False, export_materials='NONE', export_attributes=True)
def lidir(p, r):
    """Fingur í gegnum liðina p, með radíus r í hverjum lið."""
    return sum((pylsa(p[i], p[i + 1], r[i], r[i + 1]) for i in range(len(p) - 1)), [])
