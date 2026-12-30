# Lifrarbleðillinn (lobulus hepaticus) sem eitt líffæri. blender -b -P scripts/build-lifrarbledill.py -- <úttaksmappa> [mynd.png]
# Mótuð frá grunni eftir lýsingu í Guyton bls. 837: plötur lifrarfrumna ganga út frá miðbláæðinni, kvíslast og tengjast,
# með sínusum á milli. Portæðargrein, slagæðargrein og gallgangur í hverju horni. Sömu hnit og Bladka.tsx (RH = 5).
# Engar myndir: litur og hrjúfleiki eru reiknuð í skyggingunni.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mota; from mota import *
arg = sys.argv[sys.argv.index('--') + 1:]; ut = arg[0]; mynd = arg[1] if len(arg) > 1 else None
hreint(); D, C = bpy.data, bpy.context
TAU = 2 * math.pi; RH = 5.0; AP = RH * math.cos(math.pi / 6); TR = RH * 1.09; ZH = 1.15
HORN = [(math.cos(i * math.pi / 3) * TR, math.sin(i * math.pi / 3) * TR) for i in range(6)]
NORM = [(math.cos(math.pi / 6 + i * math.pi / 3), math.sin(math.pi / 6 + i * math.pi / 3)) for i in range(6)]
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
def gnoise(X, Y, Z, t):
    """Mjúkur hávaði úr sínusum, sami alls staðar."""
    return (np.sin(X * t + 1.3 * np.sin(Y * t * .7 + .4)) * np.sin(Y * t * 1.1 + .8 + .9 * np.sin(Z * t * .8)) * np.sin(Z * t * .9 + 2.1 + .7 * np.sin(X * t * .6)))

def plotur(X, Y, Z):
    r = np.sqrt(X * X + Y * Y) + 1e-6; th = np.arctan2(Y, X)
    # Plöturnar sveigjast aðeins, misjafnt eftir hæð, svo þær verði eins og vefur en ekki geislar á hjóli.
    thw = th + (.045 * np.sin(2.3 * r + 1.7 * Z + 1.1) + .025 * np.sin(5.1 * r - 2.3 * Z)) / np.maximum(1, r * .45)
    def bil(n):
        a = thw * n / TAU; return np.abs(a - np.round(a)) * TAU / n * r
    w = .1 + .03 * ss(.7, 1.8, r)
    g = bil(12) - w
    g = np.minimum(g, bil(24) - w * ss(1.55, 2.05, r) + .25 * (1 - ss(1.55, 2.05, r)))
    g = np.minimum(g, bil(48) - w * ss(3.25, 3.75, r) + .25 * (1 - ss(3.25, 3.75, r)))
    # Brýr: plöturnar tengjast hér og þar þvert yfir sínusinn.
    g = g + .35 * ss(.55, .75, gnoise(X * 1.3, Y * 1.3, Z * 2.2 + 3, 1))
    hx = np.max(np.stack([X * a + Y * b for a, b in NORM]), axis=0)
    d = smax(hx - (AP - .12), np.abs(Z) - ZH, .12)
    d = smax(d, -g, .09)
    d = smax(d, .62 - r, .06)
    for hx0, hy0 in HORN: d = smax(d, .95 - np.sqrt((X - hx0) ** 2 + (Y - hy0) ** 2), .08)
    # Stílfært: sléttir, ávalir fletir. Frumumörkin eru teiknuð í skyggingunni.
    return d
svid('plotur', plotur, (-AP - .1, -RH - .1, -ZH - .1), (AP + .1, RH + .1, ZH + .1), .03, 120000)

# Miðbláæðin: hólkur með götum þar sem sínusarnir tæmast inn.
def midja(X, Y, Z):
    r = np.sqrt(X * X + Y * Y); th = np.arctan2(Y, X); d = np.maximum(np.abs(r - .53) - .045, np.abs(Z) - 1.85)
    a = th * 12 / TAU; f = np.abs(a - np.round(a)) * TAU / 12 * .53; h = np.sqrt(f * f + ((Z / .46) - np.round(Z / .46)) ** 2 * .04) - .07
    h = np.maximum(h, np.abs(Z) - 1.05)
    return smax(d, -h, .03)
svid('midblaaed', midja, (-.7, -.7, -2), (.7, .7, 2), .02, 30000)

# Hornin: portæðargrein, slagæðargrein og gallgangur. Holar æðar með opnum endum svo holið sjáist.
# Portæðargreinin er stór og þunnveggja, slagæðargreinin lítil og þykkveggja og hlykkjast, gallgangurinn perlóttur.
def leid_sdf(P, R, vegg, X, Y, Z):
    """Hol slanga eftir punktum P (listi af (x, y, z)) með geisla R (listi). vegg er þykkt veggjar, 0 = heil."""
    d = np.full(X.shape, 9., dtype=np.float32)
    for k in range(len(P) - 1):
        a = np.array(P[k]); b = np.array(P[k + 1]); ab = b - a; l2 = ab @ ab
        t = np.clip(((X - a[0]) * ab[0] + (Y - a[1]) * ab[1] + (Z - a[2]) * ab[2]) / l2, 0, 1)
        q = np.sqrt((X - a[0] - t * ab[0]) ** 2 + (Y - a[1] - t * ab[1]) ** 2 + (Z - a[2] - t * ab[2]) ** 2) - (R[k] + (R[k + 1] - R[k]) * t)
        d = np.minimum(d, q)
    return np.maximum(d, -(d + vegg)) if vegg else d
Z0, Z1 = -2.35, 2.05
def lodrett(cx, cy, r, sveifla, fasi, n=26, perlur=0.):
    P, R = [], []
    for k in range(n + 1):
        z = Z0 - .2 + (Z1 - Z0 + .4) * k / n
        P.append((cx + sveifla * math.sin(z * 1.3 + fasi), cy + sveifla * math.cos(z * 1.1 + fasi * 1.7), z)); R.append(r * (1 + .06 * math.sin(z * 2.1 + fasi) + perlur * math.sin(z * 11 + fasi)))
    return P, R
HL = []
for i, (hx0, hy0) in enumerate(HORN):
    random.seed(30 + i); ut_w = math.atan2(hy0, hx0)
    cx, cy = hx0 * 1.02, hy0 * 1.02
    port = lodrett(cx, cy, .31, .06, i * 1.3)
    w = i * math.pi / 3 + 1.9; slag = lodrett(hx0 + math.cos(w) * .55, hy0 + math.sin(w) * .55, .1, .13, i * 2.1 + 1, n=40)
    w = i * math.pi / 3 - 1.9; gall = lodrett(hx0 + math.cos(w) * .56, hy0 + math.sin(w) * .56, .14, .05, i * .7 + 2, perlur=.09)
    mn, mx = (cx - .95, cy - .95, Z0 - .05), (cx + .95, cy + .95, Z1 + .05)
    cut = lambda f: (lambda X, Y, Z: np.maximum(f(X, Y, Z), np.maximum(Z0 - Z, Z - Z1)) + .0015 * gnoise(X, Y, Z, 13))
    HL.append((svid('port%d' % i, cut(lambda X, Y, Z, p=port: leid_sdf(*p, .05, X, Y, Z)), mn, mx, .02, 7000),
               svid('slag%d' % i, cut(lambda X, Y, Z, p=slag: leid_sdf(*p, .045, X, Y, Z)), mn, mx, .015, 4500),
               svid('gall%d' % i, cut(lambda X, Y, Z, p=gall: leid_sdf(*p, .04, X, Y, Z)), mn, mx, .015, 4500)))
for j, nafn in enumerate(('port', 'slag', 'gall')): sameina(nafn, [h[j] for h in HL])
# Greinar portæðar eftir brúnunum, með smágreinum sem opnast inn í sínusana.
def grein(X, Y, Z):
    d = np.full(X.shape, 9., dtype=np.float32)
    for i in range(6):
        a = np.array(HORN[i]) * 1.02; b = np.array(HORN[(i + 1) % 6]) * 1.02; m = (a + b) / 2; inn = -m / np.linalg.norm(m)
        P = [(*(a + (b - a) * t + inn * .05 * math.sin(t * math.pi)), .1 * math.sin(t * 7 + i)) for t in np.linspace(0, 1, 14)]
        R = [.11 - .05 * math.sin(t * math.pi) for t in np.linspace(0, 1, 14)]
        d = np.minimum(d, leid_sdf(P, R, 0, X, Y, Z))
        for k, t in enumerate((.18, .32, .5, .68, .82)):
            p0 = a + (b - a) * t + inn * .05 * math.sin(t * math.pi); zz = ((-1) ** k) * .12 + .05 * math.sin(i + k)
            Q = [(*p0, .1 * math.sin(t * 7 + i)), (*(p0 + inn * .25), zz * .6), (*(p0 + inn * .55), zz)]
            d = np.minimum(d, leid_sdf(Q, [.05, .04, .025], 0, X, Y, Z))
    return d + .004 * gnoise(X, Y, Z, 15)
svid('grein', grein, (-TR * 1.03 - .2, -TR * 1.03 - .2, -.6), (TR * 1.03 + .2, TR * 1.03 + .2, .6), .022, 22000)

vista(ut + '/lifrarbledill.glb', 'Líkaminn')

if mynd:
    LIT = {'plotur': ('#b0503e', '#7c3026'), 'midblaaed': ('#4a70c8', '#22407a'), 'port': ('#7c5cc8', '#4a3a8a'), 'slag': ('#d8383a', '#8a1c22'), 'gall': ('#9cc83a', '#5a7a1c'), 'grein': ('#7c5cc8', '#4a3a8a')}
    def hex2(c): c = c.lstrip('#'); return tuple((int(c[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)) + (1,)
    for o in list(D.objects):
        a, b = LIT[o.name]; m = D.materials.new(o.name); m.use_nodes = True; N = m.node_tree.nodes; Lk = m.node_tree.links; P = N['Principled BSDF']
        tx = N.new('ShaderNodeTexCoord'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.0; nz.inputs['Detail'].default_value = 6
        cr = N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = hex2(b); cr.color_ramp.elements[1].color = hex2(a); cr.color_ramp.elements[0].position = .35; cr.color_ramp.elements[1].position = .7
        Lk.new(tx.outputs['Object'], nz.inputs['Vector']); Lk.new(nz.outputs['Fac'], cr.inputs['Fac']); Lk.new(cr.outputs['Color'], P.inputs['Base Color'])
        P.inputs['Roughness'].default_value = .42; P.inputs['Coat Weight'].default_value = .45
        bm = N.new('ShaderNodeBump'); n2 = N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 40; bm.inputs['Strength'].default_value = .12
        Lk.new(tx.outputs['Object'], n2.inputs['Vector']); Lk.new(n2.outputs['Fac'], bm.inputs['Height']); Lk.new(bm.outputs['Normal'], P.inputs['Normal'])
        o.data.materials.append(m)
    S = C.scene; S.render.engine = 'CYCLES'; S.cycles.samples = 96; S.cycles.use_denoising = True; S.render.resolution_x, S.render.resolution_y = 1600, 1100
    w = D.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.012, .008, .01, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1
    cam = D.objects.new('cam', D.cameras.new('cam')); C.collection.objects.link(cam); cam.data.lens = 50; S.camera = cam
    cam.location = (3.5, -13.5, 10.5); d = Vector((0, -.4, 0)) - cam.location; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    for loc, e, s in (((-6, -6, 10), 900, 6), ((8, -4, 6), 500, 5), ((0, 8, 8), 400, 6)):
        l = D.objects.new('l', D.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = s; C.collection.objects.link(l); l.location = loc; l.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    S.render.filepath = mynd; bpy.ops.render.render(write_still=True); print('MYND', mynd)
