# Líkamsholin: reiknuð út frá líffærunum sjálfum (BodyParts3D) sem mjúkur hjúpur utan um þau. Skipting eftir myndum 1.9 og 1.10 í bókinni.
# blender -b -P scripts/build-holin.py -- public/models
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
import pyopenvdb as vdb
hreint(); ut = sys.argv[sys.argv.index('--') + 1]; H = .035
mn, mx = np.array([-1.7, -1.4, -1.4]), np.array([1.7, 8.1, 1.7]); n = ((mx - mn) / H).astype(int) + 1
X, Y, Z = np.meshgrid(*[mn[i] + np.arange(n[i]) * H for i in range(3)], indexing='ij')
G = {k: lesa_glb(os.path.join(ut, k + '.glb')) for k in ('likami', 'liffaeri', 'atlas', 'ondun', 'karl', 'vefir', 'heili')}
def fjar(*L, hw=24):
    """Fjarlægð að yfirborði líffæra, neikvæð inni."""
    v, t = [], []
    for k, nafn in L: a, f = G[k][nafn]; o = len(v); v += a; t += [tuple(i + o for i in q) for q in f]
    g = vdb.FloatGrid.createLevelSetFromPolygons(np.array(v, float), triangles=np.array(t, int), transform=vdb.createLinearTransform(H), halfWidth=hw); A = np.zeros(tuple(n), np.float32); g.copyToArray(A, ijk=tuple(int(round(x / H)) for x in mn)); return fylla(A)
def fylla(A):
    """Hol líffæri (og tvöföld húð) eiga að teljast gegnheil: flæðir utan frá og allt sem flæðið nær ekki til er inni."""
    laust = A > .02; uti = np.zeros_like(laust)
    for s in (0, -1): uti[:, :, s] = laust[:, :, s]  # aðeins framan og aftan frá, annars færi flæðið inn um afskorna handleggi og læri
    while True:
        b = uti.copy()
        b[1:] |= uti[:-1]; b[:-1] |= uti[1:]; b[:, 1:] |= uti[:, :-1]; b[:, :-1] |= uti[:, 1:]; b[:, :, 1:] |= uti[:, :, :-1]; b[:, :, :-1] |= uti[:, :, 1:]; b &= laust
        if (b == uti).all(): break
        uti = b
    return np.where(uti, np.abs(A), -np.abs(A))
bolur = fjar(('likami', 'hud')); hjarta = fjar(('liffaeri', 'hjarta')); lungu = [fjar(*[('ondun', x) for x in L]) for L in (('lungaHE', 'lungaHM', 'lungaHN'), ('lungaVE', 'lungaVN'))]; heili = fjar(('liffaeri', 'heili')); thind = fjar(('ondun', 'thind'))
kvid = fjar(('likami', 'lifur'), ('likami', 'magi'), ('likami', 'milta'), ('liffaeri', 'smatharmar'), ('atlas', 'risristill'), ('atlas', 'thverristill'), ('atlas', 'fallristill'), ('likami', 'nyru'), ('likami', 'bris')); grind = fjar(('liffaeri', 'thvagbladra'), ('atlas', 'endatharmur'), ('karl', 'sadblodrur'))
def ut_(nafn, d, hyrn, mykt=6):
    d = np.maximum(d, .08 - np.abs(bolur));  # húðin sker frá það sem færi út fyrir; stakir bútar falla burt hér að neðan
    g = vdb.FloatGrid(background=-.3); g.copyFromArray(np.clip(-d, -.3, .3).astype(np.float32)); v, q = g.convertToQuads(0.); v = v * H + mn; o = net(nafn, v, [tuple(int(i) for i in p) for p in q]); virkja(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
    P = sorted(C.selected_objects, key=lambda o: -len(o.data.vertices)); [D.objects.remove(x) for x in P[1:]]; o = P[0]; o.name = o.data.name = nafn
    m = o.modifiers.new('s', 'SMOOTH'); virkja(o); m.factor = .5; m.iterations = mykt; bpy.ops.object.modifier_apply(modifier='s'); t = 2 * len(o.data.polygons)
    if t > hyrn: breyta(o, 'DECIMATE', ratio=hyrn / t)
    for p in o.data.polygons: p.use_smooth = True
lokun = lambda d, r: d - r  # þenur hjúpinn
kp = smin(heili - .06, np.sqrt((X / .6) ** 2 + ((Y - 7.02) / .68) ** 2 + ((Z + .1) / .86) ** 2) * .62 - .62, .12); ut_('kupuhol', kp, 9000, 14)
# mænugöng: slanga eftir hryggnum frá mænukylfu niður í spjaldhrygg
hr = np.array([v for v in G['ondun']['hryggur'][0]]); pt = []
for y in np.arange(6.15, .0, -.35):
    s = hr[np.abs(hr[:, 1] - y) < .2]
    if len(s) > 20: pt.append((0., y, float(np.percentile(s[:, 2], 42))))
print('HRYGGUR', [(round(p[1], 2), round(p[2], 2)) for p in pt]); rofi('maenugong', pt, .1, 14, 4)
gol = smax(hjarta - .07, 0 * X - 9, .01); ut_('gollurshus', gol, 7000, 8)
FL = [smax(l - .04, -(gol - .03), .05) for l in lungu]; ut_('fleidruhol_h', FL[0], 8000, 5); ut_('fleidruhol_v', FL[1], 8000, 5)
lung = np.minimum(FL[0], FL[1])
# miðmæti: á milli lungnanna, frá fyrsta rifi að þind
br = .34 + .16 * np.clip((4.9 - Y) / 1.2, 0, 1); mid = smax(smax(np.sqrt((X / br) ** 2 + ((Z - .2) / .7) ** 2) * br - br, np.maximum(Y - 5.25, 3.0 - Y), .12), -(lung + .0), .12); mid = np.minimum(mid, smax(gol - .05, -(lung - .03), .05)); ut_('midmaeti', mid, 9000, 14)
brj = smin(smin(lung - .05, mid, .3), gol - .04, .2); ut_('brjosthol', brj, 9000, 8)
kv = smin(kvid - .1, np.sqrt((X / 1.0) ** 2 + ((Y - 1.3) / 1.3) ** 2 + ((Z - .3) / .55) ** 2) * .55 - .55, .35); kv = smax(smax(kv, -(brj - .05), .05), .12 - Y, .1); ut_('kvidarhol', kv, 9000, 8)
gr = smin(grind - .12, np.sqrt((X / (.62 + .2 * np.clip(Y + .7, 0, 1))) ** 2 + ((Y + .25) / .72) ** 2 + ((Z + .05) / .62) ** 2) * .6 - .6, .3); gr = smax(gr, Y - .08, .08); ut_('grindarhol', gr, 6000, 8)
vista(os.path.join(ut, 'holin.glb'))
