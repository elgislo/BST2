# blender -b -P scripts/build-blodfrumur.py -- <úttaksmappa>
# Kjarnar hvítra blóðkorna, risakjarnafruma, blóðflaga og rautt blóðkorn.
import bpy, math, random, sys
from mathutils import Vector, noise
ut = sys.argv[sys.argv.index('--') + 1]; bpy.ops.wm.read_factory_settings(use_empty=True); D, C = bpy.data, bpy.context
def bolti(nafn, kulur, hryf=.03, tid=3, hyrn=5200, upplausn=.045):
    mb = D.metaballs.new(nafn); mb.resolution = upplausn; mb.render_resolution = upplausn; mb.threshold = .6; o = D.objects.new(nafn, mb); C.collection.objects.link(o)
    for (x, y, z, r) in kulur: e = mb.elements.new(); e.co = (x, y, z); e.radius = r * 1.75
    C.view_layer.update(); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); C.view_layer.objects.active = o; bpy.ops.object.convert(target='MESH'); o = C.object; o.name = nafn; fraga(o, hryf, tid, hyrn)
def fraga(o, hryf, tid, hyrn):
    s = Vector((hash(o.name) % 97, 3, 1)) * .37
    for v in o.data.vertices: v.co += v.normal * hryf * (noise.noise(v.co * tid + s) + .5 * noise.noise(v.co * tid * 2.3 + s))
    n = 2 * len(o.data.polygons)
    if n > hyrn: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = hyrn / n; C.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='d')
    for p in o.data.polygons: p.use_smooth = True
def bogi(n, r, a, b, s, zf=0): return [(r * math.cos(a + (b - a) * i / (n - 1)), r * math.sin(a + (b - a) * i / (n - 1)), zf * math.sin(i * 1.7), s(i)) for i in range(n)]
def tengja(p, m=5, t=.1):
    u = list(p)
    for a, b in zip(p, p[1:]):
        for i in range(1, m): k = i / m; u.append(tuple(a[j] + (b[j] - a[j]) * k for j in range(3)) + (t,))
    return u
bolti('neutrofill', tengja([(-.42, .18, .1, .25), (-.12, .42, -.08, .23), (.28, .28, .1, .25), (.36, -.14, -.08, .22), (.04, -.36, .08, .24)], 6, .085))
bolti('eosinofill', tengja([(-.34, .14, 0, .33), (.36, .06, .05, .34)], 5, .13))
bolti('basofill', tengja([(-.26, .1, 0, .34), (.24, -.12, .06, .36), (.1, .24, -.1, .22)], 4, .2))
bolti('einkirningur', bogi(9, .4, .5, 4.4, lambda i: .3 + .05 * math.sin(i), .05), .04)
bolti('eitilfruma', [(0, 0, 0, .66), (.16, .1, .08, .55)], .035, 2.4)
bolti('stofnfruma', [(0, 0, 0, .58), (-.1, .1, .05, .5)], .03, 2)
random.seed(4); bolti('risakjarni', tengja([(math.cos(i * 1.9) * .45 * (1 + .3 * (i % 2)), math.sin(i * 1.9) * .42, .32 * math.sin(i * 2.7), .27 + .07 * random.random()) for i in range(9)], 4, .17), .04, 3, 8000)
# Rautt blóðkorn: tvíhvolf skífa með mældum hlutföllum (þvermál 2, þykkt 0,5).
def snua(nafn, f, hyrn=5000, hryf=.012):
    v, fa = [], []; N, M = 60, 72
    for i in range(N + 1):
        w = math.pi * i / N
        for j in range(M): t = j / M * 2 * math.pi; r, z = f(w); v.append((r * math.cos(t), r * math.sin(t), z))
    for i in range(N):
        for j in range(M): a, b = i * M + j, i * M + (j + 1) % M; fa.append((a, a + M, b + M, b))
    me = D.meshes.new(nafn); me.from_pydata(v, [], fa); o = D.objects.new(nafn, me); C.collection.objects.link(o); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); C.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0004); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); fraga(o, hryf, 1.6, hyrn)
def korn(w):
    r = math.sin(w); q = r * r; h = .5 * math.sqrt(max(0, 1 - q)) * (.207 + 2.003 * q - 1.123 * q * q); return r, math.copysign(h * 1.0, math.cos(w)) if h > 0 else 0
snua('raudkorn', korn)
snua('raudkorn_ein', korn, 700, .01)
snua('flaga', lambda w: (math.sin(w), .34 * math.cos(w) * (1 - .12 * math.sin(w))), 1200, .07)
bpy.ops.export_scene.gltf(filepath=ut + '/blodfrumur.glb', export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=False)
print('BUID', [(o.name, len(o.data.polygons)) for o in D.objects])
