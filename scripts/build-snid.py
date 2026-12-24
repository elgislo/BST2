# Gegnheill líkami og lungu fyrir sneiðmyndirnar: húðin í BodyParts3D er skel, hér er hún fyllt að innan.
# blender -b -P scripts/build-snid.py -- public/models
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
import pyopenvdb as vdb
hreint(); ut = sys.argv[sys.argv.index('--') + 1]
def fylla(L, H, mn, mx, thett, hw):
    mn = np.array(mn, float); n = ((np.array(mx) - mn) / H).astype(int) + 1; v, t = [], []
    for a, f in L: o = len(v); v += a; t += [tuple(i + o for i in q) for q in f]
    g = vdb.FloatGrid.createLevelSetFromPolygons(np.array(v, float), triangles=np.array(t, int), transform=vdb.createLinearTransform(H), halfWidth=hw); A = np.zeros(tuple(n), np.float32); g.copyToArray(A, ijk=tuple(int(round(x / H)) for x in mn))
    laust = np.abs(A) > thett; laust &= A > 0; uti = np.zeros_like(laust); uti[:, :, 0] = laust[:, :, 0]; uti[:, :, -1] = laust[:, :, -1]
    while True:
        b = uti.copy()
        b[1:] |= uti[:-1]; b[:-1] |= uti[1:]; b[:, 1:] |= uti[:, :-1]; b[:, :-1] |= uti[:, 1:]; b[:, :, 1:] |= uti[:, :, :-1]; b[:, :, :-1] |= uti[:, :, 1:]; b &= laust
        if (b == uti).all(): break
        uti = b
    # aftur út að sjálfu yfirborðinu: allt utan við skelina telst úti þótt það sé nær en þéttingin
    for _ in range(int(thett / H) + 2):
        b = uti.copy()
        b[1:] |= uti[:-1]; b[:-1] |= uti[1:]; b[:, 1:] |= uti[:, :-1]; b[:, :-1] |= uti[:, 1:]; b[:, :, 1:] |= uti[:, :, :-1]; b[:, :, :-1] |= uti[:, :, 1:]; uti = b & (A > 0)
    print('RUMMAL', round(float((~uti).sum()) * H ** 3, 1)); S = (~uti).astype(np.float32)
    for _ in range(2):  # mýkir þrepin
        for k in range(3): S = (np.roll(S, 1, k) + 2 * S + np.roll(S, -1, k)) / 4
    return (.5 - S) * 3 * H, mn
def mota_(nafn, d, H, mn, hyrn, mykt):
    d = np.pad(d, 1, constant_values=.2); g = vdb.FloatGrid(background=-.2); g.copyFromArray(np.clip(-d, -.2, .2).astype(np.float32)); v, q = g.convertToQuads(0.); v = (v - 1) * H + mn; o = net(nafn, v, [tuple(int(i) for i in p) for p in q]); virkja(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); m = o.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = mykt; bpy.ops.object.modifier_apply(modifier='s'); t = 2 * len(o.data.polygons)
    if t > hyrn: breyta(o, 'DECIMATE', ratio=hyrn / t)
    for p in o.data.polygons: p.use_smooth = True
hud = lesa_glb(os.path.join(ut, 'likami.glb'))['hud']; on = lesa_glb(os.path.join(ut, 'ondun.glb'))
d, mn = fylla([hud], .04, (-3.6, -9.5, -1.7), (3.6, 8.15, 1.9), .1, 8); mota_('bolur', d, .04, mn, 60000, 3)
for n, L in (('lungaH', ('lungaHE', 'lungaHM', 'lungaHN')), ('lungaV', ('lungaVE', 'lungaVN'))): d, mn = fylla([on[k] for k in L], .025, (-1.5, 2.5, -1), (1.5, 5.4, 1.3), .03, 8); mota_(n, d, .025, mn, 16000, 1)
vista(os.path.join(ut, 'snid.glb'))
