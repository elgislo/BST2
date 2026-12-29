"""Einfaldaður líkami fyrir mannfjöldann í aukaverkunum. Húðin úr BodyParts3D (likon/likami.glb) með færri flötum.
blender -b -P scripts/build-folk.py"""
import bpy, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'likon')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(R, 'likami.glb'))
hud = next(o for o in bpy.data.objects if o.type == 'MESH' and o.name.split('/')[-1].startswith('hud'))
for o in list(bpy.data.objects):
    if o is not hud: bpy.data.objects.remove(o)
bpy.context.view_layer.objects.active = hud; hud.select_set(True)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
n0 = len(hud.data.polygons)
for nafn, mark in (('stor', 9000), ('mid', 1500), ('litil', 420)):
    k = hud.copy(); k.data = hud.data.copy(); bpy.context.collection.objects.link(k); k.name = k.data.name = nafn
    bpy.context.view_layer.objects.active = k
    s = k.modifiers.new('w', 'WELD'); s.merge_threshold = 1e-4; bpy.ops.object.modifier_apply(modifier='w')
    d = k.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, mark / len(k.data.polygons)); d.use_symmetry = False; bpy.ops.object.modifier_apply(modifier='d')
    k.data.materials.clear()
    for p in k.data.polygons: p.use_smooth = True
    print('FOLK', nafn, n0, '->', len(k.data.polygons), [round(x, 2) for x in k.dimensions])
bpy.data.objects.remove(hud)
bpy.ops.export_scene.gltf(filepath=os.path.join(R, 'folk.glb'), export_format='GLB', export_normals=True, export_texcoords=False, export_materials='NONE', export_copyright='BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt)')
