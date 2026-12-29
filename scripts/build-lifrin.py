# Lifrin í heilu lagi fyrir Áfengi. Lifrin í likami.glb (BodyParts3D, CC BY 4.0) er í átta geirum með bili á milli.
# Hér eru þeir bræddir saman í eitt vatnshelt net svo hnútar og fita geti mótað það. blender -b -P scripts/build-lifrin.py
import bpy, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=R + '/likon/likami.glb')
o = next(x for x in bpy.data.objects if x.type == 'MESH' and x.name.split('.')[0] == 'lifur')
m = o.matrix_world.copy(); o.parent = None; o.matrix_world = m
for x in list(bpy.data.objects):
    if x is not o: bpy.data.objects.remove(x)
bpy.context.view_layer.objects.active = o; o.select_set(True)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS'); o.location = (0, 0, 0)
s = 6 / o.dimensions.x; o.scale = (s, s, s); bpy.ops.object.transform_apply(location=True, rotation=False, scale=True)
def mod(t, **k):
    d = o.modifiers.new('m', t)
    for a, b in k.items(): setattr(d, a, b)
    bpy.ops.object.modifier_apply(modifier='m')
# Þenja, bræða og draga saman aftur: lokar raufunum en heldur forminu.
mod('REMESH', mode='VOXEL', voxel_size=0.05)
mod('DISPLACE', strength=0.09, mid_level=0); mod('REMESH', mode='VOXEL', voxel_size=0.05); mod('DISPLACE', strength=-0.09, mid_level=0)
mod('SMOOTH', factor=0.5, iterations=14); mod('REMESH', mode='VOXEL', voxel_size=0.055); mod('SMOOTH', factor=0.5, iterations=6)
# Aðeins stærsta stykkið: innri holrúm falla burt.
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
b = max((x for x in bpy.data.objects), key=lambda x: len(x.data.vertices))
for x in list(bpy.data.objects):
    if x is not b: bpy.data.objects.remove(x)
b.name = 'lifrin'; b.data.materials.clear(); b.data.shade_smooth()
print('HNUTAR', len(b.data.vertices), b.dimensions)
bpy.ops.export_scene.gltf(filepath=R + '/likon/lifrin.glb', export_materials='NONE', export_texcoords=False, export_copyright='BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt)')
