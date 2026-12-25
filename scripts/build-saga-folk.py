"""Hinar persónurnar í ónæmissögunni, mótaðar eftir teikningum notandans.
blender -b -P scripts/build-saga-folk.py -> likon/saga-folk.glb"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from saga_form import *
from mathutils import geometry
random.seed(11)

# --- Hjálparföll fyrir andlit: flatir og strik sem leggjast að yfirborði hlutar ---
def aa(o, x, z, ut):
    ok, p, n, _ = o.ray_cast(Vector((x, -4, z)), Vector((0, 1, 0)))
    if not ok: raise Exception('SAGA hittir ekki %s %.2f %.2f' % (o.name, x, z))
    return Vector((x, p.y - ut, z))
def ferill(p, n=8, lokad=True):
    u = []; k = len(p); V = lambda i: Vector(p[i % k]) if lokad else Vector(p[max(0, min(k - 1, i))])
    for i in range(k if lokad else k - 1):
        a, b, c, d = (V(i + j) for j in (-1, 0, 1, 2))
        for q in range(n): t = q / n; u.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not lokad: u.append(Vector(p[-1]))
    return u
def flotur(o, rond, nafn, ut=0.02, thykkt=0.04, hringir=8):
    """Fylltur flötur sem fylgir yfirborðinu. rond þarf að sjást öll úr miðjunni."""
    n = len(rond); mid = sum((Vector(p) for p in rond), Vector((0, 0))) / n; v = [aa(o, mid.x, mid.y, ut)]; f = []
    for h in range(1, hringir + 1): v += [aa(o, *(mid + (Vector(p) - mid) * h / hringir), ut) for p in rond]
    f += [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    for h in range(hringir - 1):
        for i in range(n): a, b = 1 + h * n + i, 1 + h * n + (i + 1) % n; f.append((a, a + n, b + n, b))
    return net(v, f, nafn, thykkt)
def fylla(o, rond, nafn, ut=0.03, thykkt=0.04):
    """Eins og flotur en fyrir hvaða útlínu sem er."""
    t = geometry.tessellate_polygon([[Vector((x, z, 0)) for x, z in rond]]); m = bpy.data.meshes.new(nafn); m.from_pydata([(x, 0, z) for x, z in rond], [], [tuple(k) for k in t]); q = bpy.data.objects.new(nafn, m); bpy.context.collection.objects.link(q)
    beita(q, 'SUBSURF', levels=3, subdivision_type='SIMPLE'); v = [aa(o, p.co.x, p.co.z, ut) for p in q.data.vertices]; f = [tuple(k.vertices) for k in q.data.polygons]; bpy.data.objects.remove(q); return net(v, f, nafn, thykkt)
def strik(o, p, b, nafn, ut=0.03, n=10, mjokkar=True):
    """Pennastrik með breidd b sem mjókkar í endana."""
    q = ferill(p, n, False); v = []; f = []; m = len(q) - 1
    for i, c in enumerate(q):
        d = (q[min(m, i + 1)] - q[max(0, i - 1)]).normalized(); w = b / 2 * (max(0.12, math.sin(math.pi * i / m) ** 0.45) if mjokkar else 1); k = Vector((-d.y, d.x)) * w
        v += [aa(o, *(c + k), ut), aa(o, *c, ut), aa(o, *(c - k), ut)]
    for i in range(m):
        for j in (0, 1): a = i * 3 + j; f.append((a, a + 3, a + 4, a + 1))
    return net(v, f, nafn)
def hringur(cx, cz, rx, rz=None, halli=0, n=28):
    rz = rz or rx; c, s = math.cos(halli), math.sin(halli)
    return [(cx + rx * math.cos(a) * c - rz * math.sin(a) * s, cz + rx * math.cos(a) * s + rz * math.sin(a) * c) for a in (2 * math.pi * i / n for i in range(n))]
def band(o, x0, x1, nedri, efri, nafn, ut, thykkt=0.04, nu=72, nw=6):
    v = []; f = []
    for i in range(nu + 1):
        u = i / nu; a, b = nedri(u), efri(u); v += [aa(o, x0 + (x1 - x0) * u, a + (b - a) * k / nw, ut) for k in range(nw + 1)]
    for i in range(nu):
        for k in range(nw): a = i * (nw + 1) + k; f.append((a, a + nw + 1, a + nw + 2, a + 1))
    return net(v, f, nafn, thykkt)
def sam(l, nafn): return saman(l, nafn, 0, 0, 90000)
def plata(p, dypt, nafn, av=0.02):
    """Útlína í (x, z) með þykkt í y."""
    n = len(p); v = [(x, -dypt / 2, z) for x, z in p] + [(x, dypt / 2, z) for x, z in p]
    t = geometry.tessellate_polygon([[Vector((x, z, 0)) for x, z in p]])
    f = [tuple(k) for k in t] + [tuple(i + n for i in k[::-1]) for k in t] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    m = bpy.data.meshes.new(nafn); m.from_pydata(v, [], f); o = bpy.data.objects.new(nafn, m); bpy.context.collection.objects.link(o)
    virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    if av: beita(o, 'BEVEL', width=av, segments=2, limit_method='ANGLE', angle_limit=0.6)
    return o
def skarpt(o, horn=0.7):
    virkja(o); bpy.ops.object.shade_smooth_by_angle(angle=horn); return o
def hnefi(c, s=1.0, R=Matrix.Identity(3), hnui=False):
    """Krepptur hnefi utan um skaft eftir z. Vísifingur er efstur (+z), hnúarnir út (+x), fingurgómar fram (-y) og þumallinn liggur þvert yfir þá. Úlnliðurinn kemur inn frá -x."""
    P = lambda *p: Vector(c) + R @ (Vector(p) * s); L = lambda p, r: lidir([P(*q) for q in p], [k * s for k in r])
    l = L([(-0.08, 0.03, -0.12), (-0.08, 0.03, 0.13)], [0.15, 0.16])
    for i in range(4):
        z = 0.183 - i * 0.12; k = (0.01, 0, 0.012, 0.035)[i]; r = 0.07 if i < 3 else 0.064
        l += L([(-0.06, 0.09, z), (0.0 if hnui else 0.12 - k, 0.09, z)], [r, r]) + (fing(i + 1, L([(0.03, 0.095, z), (0.12 - k, 0.095, z)], [r, r])) if hnui else []) + fing(i + 1, L([(0.12 - k, 0.09, z), (0.185 - k, 0.0, z), (0.17 - k, -0.11, z), (0.07, -0.17, z), (-0.05, -0.16, z)], [r] * 5))
    return l + L([(-0.2, 0.03, 0.12), (-0.2, -0.1, 0.17)], [0.11, 0.1]) + fing(5, L([(-0.2, -0.1, 0.17), (-0.13, -0.225, 0.13), (-0.08, -0.265, 0.0), (-0.07, -0.265, -0.06)], [0.1, 0.085, 0.078, 0.072]))
def spegla(o):
    """Bætir við spegilmynd hinum megin (y)."""
    m = o.data; n = len(m.vertices); v = [tuple(p.co) for p in m.vertices]; f = [tuple(p.vertices) for p in m.polygons]; q = bpy.data.meshes.new(o.name)
    q.from_pydata(v + [(x, -y, z) for x, y, z in v], [], f + [tuple(i + n for i in k[::-1]) for k in f]); o.data = q
    for p in q.polygons: p.use_smooth = True
    return o
def separ(n, r0, r1, rot, end, y, hall, lengd, fasi=0.0, sveigja=0.0, sk=0.06):
    l = []
    for i in range(n):
        a = 2 * math.pi * (i + fasi) / n + random.uniform(-0.05, 0.05); L = lengd * random.uniform(1 - sk, 1 + sk); c, s = math.cos(hall), math.sin(hall)
        e = lambda q, da=0: Vector((math.cos(a + da) * q * c, y + q * s, math.sin(a + da) * q * c))
        l += lidir([e(r0), e((r0 + r1 * L) / 2, sveigja * 0.4), e(r1 * L, sveigja)], [rot, (rot + end) / 2 * 1.05, end])
    return l
def auga(o, h, nafn, stig, sjaldur, ut=0.02):
    """Reitt auga öðru megin við miðju, h = -1 eða 1."""
    return flotur(o, [(h * x, z) for x, z in stig], nafn, ut, 0.04)

sag = lambda u, n: abs(((u * n) % 1) * 2 - 1)
def svipur(nafn, hvitt=(), svart=(), munnur=None, o=None, q=1.0, auka=()):
    """Eitt svipbrigði: _hvitt (augu), _svart (augasteinar og brúnir), _lina (munnstrik), _munnur og _tennur. q er stærð andlitsins."""
    o = o or K; sc = lambda r: [(x * q, z * q) for x, z in r]; G = lambda r, b: flotur(o, sc(r), 's', 0.034, 0, 3) if len(r) > 12 else strik(o, sc(r), b * q, 's', 0.038)
    if hvitt: sam([flotur(o, sc(r), 'h', 0.02) for r in hvitt], nafn + '_hvitt')
    a = [k for k in svart if max(z for _, z in k[0]) > -0.15]; b = [k for k in svart if k not in a]
    sam([G(*k) for k in a], nafn + '_svart')
    if b or auka: sam([G(*k) for k in b] + list(auka), nafn + '_lina')
    if munnur:
        x0, x1, m, h, te, tn = munnur; x0, x1 = x0 * q, x1 * q; M = lambda u: m(u) * q; H = lambda u: h(u) * q; band(o, x0, x1, lambda u: M(u) - H(u), lambda u: M(u) + H(u), nafn + '_munnur', 0.015)
        e = lambda u: M(u) + max(0, H(u) - 0.022); n = lambda u: M(u) - max(0, H(u) - 0.022); l = []
        if te: l.append(band(o, x0, x1, lambda u: max(n(u), e(u) - te(u) * q), e, 't', 0.03, 0, 96))
        if tn: l.append(band(o, x0, x1, n, lambda u: min(e(u), n(u) + tn(u) * q), 't', 0.03, 0, 96))
        if l: sam(l, nafn + '_tennur')

# --- T-drápsfruman: gult blóm með illt glott og hníf ---
l = [kula((0, 0.03, 0), (0.8, 0.55, 0.8)), kula((0, 0.25, 0), (0.74, 0.5, 0.74))]
l += separ(14, 0.55, 1.07, 0.2, 0.15, 0.0, 0.0, 1) + separ(11, 0.45, 0.98, 0.2, 0.155, 0.12, 0.6, 1, 0.5) + separ(6, 0.4, 0.93, 0.2, 0.16, 0.12, 1.1, 1)
drap = saman(l, 'drap', 0.02, 8, 15000)
# Augun eru alltaf eins, stór og reið. Aðeins augasteinarnir og munnurinn breytast, svo hún verði aldrei sakleysisleg.
REITT = [(0.09, 0.0), (0.27, 0.13), (0.46, 0.265), (0.63, 0.385), (0.655, 0.23), (0.58, 0.05), (0.43, -0.07), (0.27, -0.09), (0.14, -0.05)]
AUGU = [ferill([(h * x, z) for x, z in REITT], 5) for h in (-1, 1)]
SJ = lambda dx=0.0, dz=0.0: [(hringur(h * 0.36 + dx, 0.1 + dz, 0.054), 0) for h in (-1, 1)]
BRUN = [([(h * 0.03, -0.045), (h * 0.33, 0.175), (h * 0.69, 0.435)], 0.075) for h in (-1, 1)]
def drapsvipur(nafn, linur=(), munnur=None, sj=(0, 0), rim=()): svipur('drap_' + nafn, AUGU, SJ(*sj) + BRUN, munnur, drap, 1, [strik(drap, p, b, 'm') for p, b in linur] + [strik(drap, p, 0.018, 'b', 0.036, 6, False) for p in rim])
drapsvipur('venju', [([(-0.4, -0.27), (-0.2, -0.4), (0.05, -0.43), (0.28, -0.34), (0.47, -0.17)], 0.046), ([(-0.45, -0.31), (-0.4, -0.26), (-0.33, -0.24)], 0.032), ([(0.39, -0.14), (0.48, -0.16), (0.54, -0.22)], 0.036)])
mm = lambda u: -0.34 - 0.12 * math.sin(math.pi * u) + 0.11 * u; mh = lambda u: 0.012 + 0.1 * math.sin(math.pi * u) ** 0.6 * (0.5 + 0.5 * u)
drapsvipur('glott', (), (-0.42, 0.48, mm, mh, lambda u: 9, None), rim=[[(-0.42 + 0.9 * u, mm(u) - mh(u) * 0.9), (-0.42 + 0.9 * u, mm(u) + mh(u) * 0.9)] for u in (0.2, 0.33, 0.46, 0.59, 0.72, 0.85)])
drapsvipur('leitar', [([(-0.26, -0.36), (0.0, -0.39), (0.22, -0.35), (0.36, -0.27)], 0.048), ([(0.3, -0.24), (0.38, -0.26), (0.42, -0.32)], 0.032)], sj=(0.08, -0.055))
# Heróp: gapandi kjaftur með vígtönnum
drapsvipur('oskur', (), (-0.36, 0.36, lambda u: -0.35, lambda u: 0.015 + 0.16 * math.sin(math.pi * u) ** 0.42, lambda u: 0.03 + 0.085 * sag(u, 6), lambda u: 0.025 + 0.07 * sag(u + 0.08, 6)))
# Sigurglott: breitt og oddhvasst
drapsvipur('sigur', (), (-0.5, 0.5, lambda u: -0.19 - 0.2 * math.sin(math.pi * u), lambda u: 0.012 + 0.105 * math.sin(math.pi * u) ** 0.6, lambda u: 0.02 + 0.1 * sag(u, 8), lambda u: 0.02 + 0.08 * sag(u + 0.0625, 8)))
# Fýla: hlýðir en er ekki sátt
drapsvipur('fyla', [([(-0.3, -0.42), (-0.12, -0.33), (0.1, -0.33), (0.3, -0.43)], 0.05), ([(-0.35, -0.38), (-0.3, -0.43), (-0.23, -0.45)], 0.03)], sj=(0.08, -0.05))
# Handleggurinn: öxlin í núlli, út til +x. Hnefinn heldur um skaftið í HNEFI.
HNEFI = (0.8, -0.02, 0.36)
saman(lidir([(-0.2, 0, 0.0), (0.18, 0, -0.17), (0.46, 0, -0.12), (0.62, 0.02, 0.12), (0.7, 0.02, 0.3)], [0.13, 0.13, 0.125, 0.125, 0.14]) + hnefi(HNEFI, 1.2, Euler((0, 0.12, 0)).to_matrix()), 'drap_armur', 0.012, 9, 16000)
# Hnífurinn: skaftið í núlli, blaðið upp
skarpt(plata([(-0.17, 0.3), (0.13, 0.3), (0.15, 1.05), (0.1, 1.32), (-0.02, 1.52), (-0.17, 1.66)], 0.09, 'hnif_blad', 0.02))
saman([plata(ferill([(-0.215, 1.0), (-0.14, 0.9), (-0.08, 1.02), (-0.02, 0.84), (0.05, 0.8), (0.09, 0.98), (0.17, 1.02), (0.19, 1.12), (0.14, 1.36), (0.02, 1.56), (-0.17, 1.74), (-0.22, 1.66)], 5), 0.17, 'x', 0)] + lidir([(-0.2, -0.0, 1.6), (-0.21, 0, 1.32), (-0.2, 0, 1.22)], [0.05, 0.045, 0.065]), 'hnif_slim', 0.013, 7, 3000)
saman([kula((-0.02, 0, 0.29), (0.25, 0.13, 0.05))], 'hnif_hlif', 0, 0, 900)
saman(pylsa((0, 0, -0.4), (0, 0, 0.26), 0.088, 0.08), 'hnif_skaft', 0.016, 4, 1500)

# --- T-bælifruman: rauð og oddhvöss, sólgleraugu og róandi lófi ---
l = [kula((0, 0.03, 0), (0.8, 0.55, 0.8)), kula((0, 0.25, 0), (0.72, 0.5, 0.72))]
l += separ(14, 0.55, 1.14, 0.23, 0.045, 0.0, 0.0, 1, 0.3, 0.09, 0.09) + separ(11, 0.45, 1.05, 0.2, 0.05, 0.12, 0.6, 1, 0.5, 0.09) + separ(7, 0.4, 0.98, 0.2, 0.06, 0.12, 1.1, 1, 0, 0.09)
baeli = saman(l, 'baeli', 0.018, 6, 15000)
GL = [(0.05, 0.27), (0.3, 0.31), (0.56, 0.33), (0.62, 0.22), (0.54, 0.05), (0.38, -0.03), (0.2, 0.0), (0.1, 0.13)]
sam([flotur(baeli, ferill([(h * x, z + h * x * 0.12) for x, z in GL], 6), 'g', 0.07, 0.07) for h in (-1, 1)] + [flotur(baeli, [(-0.1, 0.16), (0.1, 0.18), (0.1, 0.275), (-0.1, 0.25)], 'g', 0.066, 0.05, 3)], 'baeli_gler')
sam([strik(baeli, [(x, z), (x + 0.05, z + 0.1)], 0.035, 'g', 0.078) for x, z in ((-0.42, 0.08), (-0.34, 0.09), (0.3, 0.17), (0.38, 0.18))], 'baeli_glampi')
sam([strik(baeli, [(-0.28, -0.4), (-0.1, -0.31), (0.1, -0.29), (0.26, -0.22)], 0.042, 'm'), strik(baeli, [(0.2, -0.17), (0.28, -0.2), (0.31, -0.28)], 0.032, 'm')], 'baeli_munnur')
l = [kula((0, 0, 0), (0.25, 0.13, 0.25)), kula((0.0, 0, -0.12), (0.2, 0.13, 0.2))]
for x, h, r in ((-0.165, 0.42, 0.075), (-0.045, 0.49, 0.078), (0.08, 0.46, 0.076), (0.195, 0.36, 0.068)): l += lidir([(x * 0.85, 0, 0.05), (x * 1.08, -0.01, h * 0.6), (x * 1.22, -0.03, h)], [r * 1.1, r, r * 0.95])
l += lidir([(-0.06, -0.03, -0.14), (-0.26, -0.05, -0.04), (-0.4, -0.06, 0.1)], [0.12, 0.095, 0.078])
saman(l, 'baeli_hond', 0.012, 6, 9000)

# --- B-fruman og plasmafruman: stafurinn lagður á kúluna og vöðvastæltur handleggur ---
K = kula((0, 0, 0), (1, 1, 1)); saman([K], 'mot', 0, 0, 90000)
STB = ferill([(-0.3, 0.5), (0.0, 0.52), (0.27, 0.45), (0.32, 0.24), (0.15, 0.04), (0.38, -0.08), (0.4, -0.32), (0.18, -0.52), (-0.06, -0.58), (-0.13, -0.42), (-0.1, 0.0), (-0.17, 0.32)], 5)
fylla(K, STB, 'stafur_b'); fylla(K, [(0.02 + x * 0.78, 0.26 + z * 0.78) for x, z in STB], 'stafur_p')
# Handskrifað PLASMA. Hver stafur er strik í reit sem er 1 á hæð.
ST = {'P': (0.6, [[(0.05, 0), (0.0, 1)], [(-0.05, 0.95), (0.4, 1), (0.55, 0.75), (0.35, 0.5), (0.05, 0.45)]]), 'L': (0.5, [[(0.05, 1), (0.02, 0)], [(0.0, 0.03), (0.42, 0.04)]]), 'A': (0.7, [[(0.0, 0), (0.3, 1.0)], [(0.28, 1.0), (0.6, 0)], [(0.12, 0.36), (0.5, 0.36)]]), 'S': (0.55, [[(0.48, 0.88), (0.25, 1.0), (0.05, 0.78), (0.25, 0.52), (0.45, 0.25), (0.25, 0.0), (0.0, 0.12)]]), 'M': (0.85, [[(0.0, 0), (0.1, 1)], [(0.1, 1), (0.38, 0.35)], [(0.38, 0.35), (0.66, 1)], [(0.66, 1), (0.74, 0)]])}
x0 = 0; l = []
for t in 'PLASMA':
    for q in ST[t][1]:
        r = [Vector((-0.5 + 0.245 * (x0 + x), -0.56 + 0.24 * z)) for x, z in q]; l.append(strik(K, [(p.x, p.y + 0.16 * p.x + 0.22 * p.x ** 2) for p in r], 0.046, 's', 0.02, 8))
    x0 += ST[t][0] + 0.12
sam(l, 'plasma_nafn')
l = lidir([(-0.2, 0, 0.0), (0.12, 0, 0.05), (0.42, 0, 0.17), (0.72, 0, 0.0), (0.92, 0, -0.08)], [0.25, 0.27, 0.31, 0.25, 0.24]) + [kula((0.42, 0.02, -0.12), (0.36, 0.25, 0.2)), kula((0.44, -0.08, 0.2), (0.28, 0.25, 0.27))]
l += lidir([(0.92, 0, -0.08), (1.03, 0, 0.2), (1.02, 0, 0.45), (1.0, 0.02, 0.72)], [0.24, 0.255, 0.21, 0.2])
l += hnefi((1.0, -0.02, 0.96), 1.55, Euler((0, -math.pi / 2, 0)).to_matrix())
saman(l, 'plasma_armur', 0.014, 10, 20000)

# --- Svipbrigði á kúlu með radíus 1. Hver svipur er hvítt, svart og stundum munnur og tennur ---
S = lambda u: math.sin(math.pi * u); par = lambda f: [f(h) for h in (-1, 1)]; sp = lambda h, st: ferill([(h * x, z) for x, z in st], 5)
# Augað er alltaf sama sporaskjan. Lokin (efra og neðra) skera af henni, svo augun opnast og lokast en stækka aldrei.
def augad(h, efra=lambda x: 9, nedra=lambda x: -9):
    p = [Vector((h * x, max(nedra(x), min(efra(x), z)))) for x, z in hringur(0.35, 0.11, 0.225, 0.23, 0, 144)][::h]; L = [0]
    for a, b in zip(p, p[1:] + p[:1]): L.append(L[-1] + (b - a).length)
    # Jafnt bil á milli punkta, annars verða flísar í hornunum
    u = []; i = 0
    for k in range(40):
        t = L[-1] * k / 40
        while L[i + 1] < t: i += 1
        u.append(tuple(p[i].lerp(p[(i + 1) % len(p)], (t - L[i]) / max(1e-9, L[i + 1] - L[i]))))
    return u
# sigurviss: hálflokuð augu og skakkt glott með tönnum
lok = lambda f, b, a=0.09, e=0.62: par(lambda h: ([(h * x, f(x)) for x in (a, (a + e) / 2, e)], b)); sjald = lambda dx=0.0, z=0.07, r=0.06, x=0.33: par(lambda h: (hringur(h * x + dx, z, r), 0))
f = lambda x: 0.15 + 0.1 * (x - 0.1)
svipur('glott', par(lambda h: augad(h, f)), sjald(0.05) + lok(f, 0.065) + [([(0.2, 0.4), (0.42, 0.5), (0.64, 0.42)], 0.06)], (-0.3, 0.5, lambda u: -0.46 + 0.24 * u * u, lambda u: 0.015 + 0.13 * S(u) ** 0.6 * (0.45 + 0.55 * u), lambda u: 0.055 + 0.05 * sag(u, 6), None))
f = lambda x: 0.03 + 0.62 * (x - 0.12)
svipur('reid', par(lambda h: augad(h, f)), sjald(0, 0.04) + lok(f, 0.085, 0.04, 0.64) + [([(-0.3, -0.54), (-0.12, -0.4), (0.12, -0.4), (0.3, -0.54)], 0.065)])
svipur('hissa', par(lambda h: augad(h)), sjald(0, 0.11) + par(lambda h: ([(h * 0.16, 0.47), (h * 0.35, 0.55), (h * 0.54, 0.46)], 0.055)), (-0.13, 0.13, lambda u: -0.42, lambda u: 0.01 + 0.15 * S(u) ** 0.5, None, None))
svipur('hraedd', par(lambda h: augad(h)), sjald(0, 0.08, 0.048, 0.3) + par(lambda h: ([(h * 0.12, 0.54), (h * 0.36, 0.48), (h * 0.62, 0.34)], 0.055)), (-0.38, 0.38, lambda u: -0.5 + 0.09 * S(u), lambda u: 0.02 + 0.13 * S(u) ** 0.45, lambda u: 0.03 + 0.085 * sag(u, 6), lambda u: 0.03 + 0.085 * sag(u + 0.08, 6)))
svipur('glad', (), par(lambda h: ([(h * 0.15, 0.04), (h * 0.35, 0.22), (h * 0.55, 0.04)], 0.07)) + [([(-0.32, -0.2), (-0.17, -0.36), (0.0, -0.41), (0.17, -0.36), (0.32, -0.2)], 0.06)])
f = lambda x: 0.14 - 0.22 * (x - 0.12)
svipur('slapp', par(lambda h: augad(h, f)), sjald(0, 0.0) + lok(f, 0.06, 0.1) + par(lambda h: ([(h * 0.24, -0.2), (h * 0.36, -0.22), (h * 0.48, -0.19)], 0.03)) + [([(-0.32, -0.46), (-0.18, -0.4), (-0.05, -0.47), (0.08, -0.4), (0.22, -0.47), (0.32, -0.42)], 0.05)])
svipur('daud', (), par(lambda h: ([(h * 0.17, -0.05), (h * 0.35, 0.12), (h * 0.53, 0.29)], 0.075)) + par(lambda h: ([(h * 0.17, 0.29), (h * 0.35, 0.12), (h * 0.53, -0.05)], 0.075)) + [([(-0.28, -0.4), (0, -0.38), (0.28, -0.41)], 0.055)])
flotur(K, ferill([(0.06, -0.39), (0.25, -0.4), (0.26, -0.56), (0.17, -0.63), (0.07, -0.56)], 5), 'daud_munnur', 0.02)
bpy.data.objects.remove(K)

# --- Sýnifruman: ský með tenntan kjaft til hægri ---
l = [kula((x, 0, z), (r, r * 0.8, r)) for x, z, r in ((0.72, 0.12, 0.62), (0.3, 0.42, 0.52), (-0.22, 0.5, 0.5), (-0.75, 0.36, 0.45), (-1.25, 0.12, 0.42), (-1.0, -0.28, 0.42), (-0.42, -0.44, 0.45), (0.15, -0.46, 0.45), (0.66, -0.36, 0.46), (-0.3, 0, 0.62), (-0.8, 0.02, 0.5), (0.25, 0, 0.62), (0.05, 0, 0.62))]
syni = saman(l, 'syni', 0.022, 8, 14000)
def afrit(o): q = o.copy(); q.data = o.data.copy(); bpy.context.collection.objects.link(q); return q
def fleygur(d): return plata([(0.22 + d * 2, -0.13), (0.42 + d, 0.0 - d), (1.8, 0.5 - d), (1.8, -0.86 + d), (0.42 + d, -0.24 + d)], 4, 'fleygur', 0)
def sker(o, k, adferd): beita(o, 'BOOLEAN', operation=adferd, object=k, solver='EXACT'); bpy.data.objects.remove(k)
heil = afrit(syni); gomur = afrit(syni); mh0 = Vector((0.72, 0, 0.12))
for p in gomur.data.vertices: p.co = mh0 + (p.co - mh0) * 0.93
sker(syni, fleygur(0), 'DIFFERENCE'); skarpt(syni, 0.6)
sker(gomur, fleygur(0), 'INTERSECT'); sker(gomur, fleygur(0.035), 'DIFFERENCE'); 
# Kokið lokar munnvikinu svo ekki sjáist í gegnum frumuna þar
kok = afrit(heil)
for p in kok.data.vertices: p.co.y *= 0.76
sker(kok, plata([(0.24, -0.13), (0.42, -0.02), (0.72, 0.09), (0.72, -0.35), (0.42, -0.22)], 4, 'k', 0), 'INTERSECT'); skarpt(sam([gomur, kok], 'syni_gomur'), 0.6)
# Tennurnar í hvorum skolti eru eitt sagtennt stykki sem fylgir vörinni. Ræturnar eru inni í skoltinum og lengdin fer eftir opinu, svo þær rekast aldrei í.
def tanngard(z0, halla, att, fj, mest, hlutf, inn, nafn, hal=2.2, q=16, nz=6):
    c = Vector((0.78, 0, z0 + halla * 0.36)); r = []
    for i in range(241):
        a = -hal + 2 * hal * i / 240; d = Vector((math.cos(a), math.sin(a), halla * math.cos(a))); ok, p, n, _ = heil.ray_cast(c, d.normalized()); k = Vector((c.x - p.x, -p.y, 0)); r.append(p + k.normalized() * inn)
    L = [0]
    for a, b in zip(r, r[1:]): L.append(L[-1] + (b - a).length)
    def a_boga(t):
        t *= L[-1]; i = max(1, next((i for i, x in enumerate(L) if x >= t), len(L) - 1)); return r[i - 1].lerp(r[i], (t - L[i - 1]) / max(1e-6, L[i] - L[i - 1]))
    N = fj * q; v = []; f = []; W = nz + 1
    for lag in (0, 1):
        for i in range(N + 1):
            p = a_boga(i / N); s = (i / q) % 1; op = 0.24 + 0.811 * max(0, p.x - 0.42); l = min(mest, op * hlutf) * (0.1 + 0.9 * (1 - abs(2 * s - 1)) ** 0.65); k = Vector((c.x - p.x, -p.y, 0)).normalized()
            for j in range(W): t = j / nz; v.append(p + Vector((0, 0, att * (-0.07 + (l + 0.07) * t))) + k * (0.05 * lag * (1 - 0.75 * t) + 0.02 * t))
    M = (N + 1) * W
    for i in range(N):
        for j in range(nz): a = i * W + j; f += [(a, a + 1, a + W + 1, a + W), (M + a, M + a + W, M + a + W + 1, M + a + 1)]
        for a in (i * W, i * W + nz): f.append((a, a + W, M + a + W, M + a))
    for i in (0, N): f += [(i * W + j, i * W + j + 1, M + i * W + j + 1, M + i * W + j) for j in range(nz)]
    m = bpy.data.meshes.new(nafn); m.from_pydata([tuple(p) for p in v], [], f); o = bpy.data.objects.new(nafn, m); bpy.context.collection.objects.link(o)
    virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); return skarpt(o, 0.7)
tanngard(0.0, 0.362, -1, 9, 0.3, 0.44, 0.05, 'syni_efri', 2.05); tanngard(-0.24, -0.449, 1, 5, 0.28, 0.38, 0.05, 'syni_nedri', 1.75)
saman([kula((0.62, 0, -0.3), (0.34, 0.2, 0.085), (0, 0.42, 0)), kula((0.76, 0, -0.36), (0.19, 0.18, 0.085), (0, 0.42, 0))], 'syni_tunga', 0.02, 4, 2000)
bpy.data.objects.remove(heil)
AU = ferill([(0.36, 0.45), (0.6, 0.38), (0.85, 0.25), (0.86, 0.38), (0.76, 0.52), (0.6, 0.58), (0.44, 0.55)][::-1], 5)
spegla(flotur(syni, AU, 'syni_auga', 0.02))
spegla(sam([flotur(syni, hringur(0.68, 0.42, 0.052), 's', 0.034, 0, 3), strik(syni, [(0.3, 0.5), (0.6, 0.4), (0.92, 0.22)], 0.07, 's', 0.038)], 'syni_strik'))
spegla(sam([flotur(syni, hringur(x, z, a, b, 0.1), 'd', 0.008, 0, 4) for x, z, a, b in ((-0.1, 0.08, 0.17, 0.07), (-0.62, 0.1, 0.12, 0.06), (0.15, -0.42, 0.1, 0.05), (-0.95, -0.2, 0.1, 0.05))], 'syni_blettir'))

# --- Mótefnið í yfirstærð: kórónan sjálf með handleggi, hönd yfir augum og byssu ---
hetja = saman([plata([(-1.05, -0.95), (1.02, -0.95), (1.0, 0.2), (0.86, 1.2), (0.76, 1.24), (0.1, 0.52), (-0.42, 1.22), (-0.54, 1.18), (-0.86, 0.1)], 0.62, 'x', 0)], 'hetja', 0.03, 10, 9000)
HA = [(0.12, -0.02), (0.36, 0.05), (0.62, 0.14), (0.68, 0.02), (0.6, -0.14), (0.4, -0.2), (0.2, -0.14)]
sam([flotur(hetja, ferill([(h * x + 0.04, z - 0.12) for x, z in HA], 5), 'e', 0.02) for h in (-1, 1)], 'hetja_augu')
s = [flotur(hetja, hringur(h * 0.36 + 0.04, -0.13, 0.055), 's', 0.032, 0, 3) for h in (-1, 1)] + [strik(hetja, [(h * 0.05 + 0.04, -0.17), (h * 0.36 + 0.04, -0.06), (h * 0.72 + 0.04, 0.05)], 0.06, 's', 0.036) for h in (-1, 1)]
s += [strik(hetja, [(-0.34, -0.72), (-0.15, -0.55), (0.08, -0.51), (0.3, -0.56), (0.46, -0.73)], 0.05, 's', 0.02), strik(hetja, [(-0.4, -0.67), (-0.33, -0.73), (-0.24, -0.74)], 0.034, 's', 0.02), strik(hetja, [(0.36, -0.74), (0.45, -0.74), (0.52, -0.68)], 0.034, 's', 0.02)]
sam(s, 'hetja_strik')
# Skugginn af hendinni á enninu
flotur(hetja, ferill([(-0.62, 0.34), (-0.25, 0.44), (0.25, 0.36), (0.5, 0.24), (0.44, 0.09), (0.18, 0.0), (-0.18, -0.02), (-0.5, 0.05), (-0.66, 0.17)], 5), 'hetja_skuggi', 0.012, 0)
# Hönd yfir augum: lófinn vísar niður og handarbakið upp og fram. Vísifingur er næst enninu og litli fingur fremstur.
# Axlirnar eru jafnháar báðum megin og handleggirnir vöðvastæltir: öxl, tvíhöfði, þríhöfði og framhandleggur.
OXL = -0.2
l = lidir([(-0.7, 0.08, OXL), (-1.14, 0.06, OXL - 0.06), (-1.62, -0.14, -0.66)], [0.3, 0.32, 0.29]) + lidir([(-1.62, -0.16, -0.66), (-1.6, -0.36, -0.28), (-1.34, -0.56, 0.1), (-1.06, -0.68, 0.36)], [0.29, 0.31, 0.25, 0.205])
l += [kula((-1.17, 0.08, OXL + 0.05), (0.34, 0.36, 0.34)), kula((-1.3, -0.16, -0.22), (0.32, 0.27, 0.22), (0, -0.7, 0)), kula((-1.42, 0.0, -0.62), (0.36, 0.28, 0.24), (0, -0.7, 0)), kula((-1.66, -0.34, -0.3), (0.29, 0.3, 0.42), (0, 0.25, 0))]
A = Vector((0.975, 0.03, -0.12)).normalized(); W = Vector((-0.12, -0.74, -0.6)); W = (W - A * W.dot(A)).normalized(); N = A.cross(W); N = N if N.z > 0 else -N
UL = Vector((-1.06, -0.68, 0.36)); HN = Vector((-0.44, -0.78, 0.45)); l += lidir([UL, UL.lerp(HN, 0.5)], [0.205, 0.2])
for i, (bak, L, r) in enumerate(((0.0, 0.74, 0.104), (0.05, 0.84, 0.108), (0.02, 0.76, 0.104), (-0.07, 0.57, 0.092))):
    w = i - 1.5; k = HN + W * (w * 0.172) + A * bak + N * (0.035 - 0.016 * w * w); a = (A + W * w * 0.05).normalized()
    l += lidir([UL + W * w * 0.05, UL.lerp(k, 0.6) - N * 0.01, k], [0.19, 0.15, r * 1.12])
    p1 = k + (a - N * 0.05) * L * 0.42; p2 = p1 + (a - N * 0.28).normalized() * L * 0.33; p3 = p2 + (a - N * 0.55).normalized() * L * 0.25
    l += fing(i + 1, lidir([k + a * 0.1, p1, p2, p3], [r * 1.04, r, r * 0.94, r * 0.76]))
l += fing(5, lidir([UL + A * 0.16 - W * 0.14 - N * 0.08, HN - W * 0.2 - N * 0.13 - A * 0.05, HN - W * 0.14 - N * 0.16 + A * 0.2], [0.13, 0.11, 0.085]))
saman(l, 'hetja_skima', 0.014, 10, 24000)
# Byssuarmurinn. Byssan er mótuð í eigin hnitum: hlaupið eftir +x, upp er +z og skeftið í núlli, og hnefinn situr í sömu hnitum.
g = Vector((0.72, 0.69, 0)).normalized(); BR = Matrix(((0, g.y, -g.x), (0, -g.x, -g.y), (-1, 0, 0))); BC = Vector((1.6, -0.14, -1.5)); BS = 1.55
l = lidir([(0.75, 0.08, OXL), (1.16, 0.06, OXL - 0.06), (1.62, -0.02, -0.66)], [0.3, 0.32, 0.29]) + lidir([(1.62, -0.02, -0.66), (1.66, -0.08, -0.95), (1.6, -0.12, -1.28)], [0.29, 0.29, 0.215])
l += [kula((1.22, 0.08, OXL + 0.05), (0.34, 0.36, 0.34)), kula((1.46, -0.1, -0.33), (0.36, 0.28, 0.25), (0, 0.8, 0)), kula((1.24, 0.0, -0.55), (0.34, 0.27, 0.2), (0, 0.8, 0)), kula((1.76, -0.08, -0.88), (0.24, 0.29, 0.36), (0, 0.12, 0)), kula((1.52, -0.08, -0.9), (0.2, 0.27, 0.3))] + hnefi(BC, BS, BR, True)
saman(l, 'hetja_armur', 0.014, 10, 26000)
def i_hond(o): skarpt(o); o.data.transform(Matrix.Translation(BC) @ BR.to_4x4() @ Matrix.Scale(BS, 4)); return o
def hlid(p, b, nafn, av=0.02): return plata(p, b, nafn, av)
i_hond(sam([hlid([(-0.27, 0.3), (0.72, 0.3), (0.75, 0.33), (0.75, 0.47), (0.7, 0.52), (-0.22, 0.52), (-0.28, 0.46)], 0.17, 's', 0.035)], 'byssa'))
hringur_g = [(0.12 + 0.13 * math.cos(a) + 0.08, 0.2 + 0.11 * math.sin(a)) for a in [math.pi * k / 10 for k in range(10, 21)]]
bogi = hringur_g + [(0.2 + 0.095 * math.cos(a), 0.2 + 0.075 * math.sin(a)) for a in [math.pi * k / 10 for k in range(20, 9, -1)]]
i_hond(sam([hlid([(-0.2, 0.31), (0.64, 0.31), (0.64, 0.23), (0.3, 0.2), (0.1, 0.18), (0.03, -0.36), (-0.2, -0.36), (-0.13, 0.12), (-0.25, 0.24)], 0.13, 's', 0.02), hlid(bogi, 0.06, 's', 0.006), hlid([(0.62, 0.52), (0.69, 0.52), (0.68, 0.565), (0.63, 0.565)], 0.035, 's', 0.004), hlid([(-0.2, 0.52), (-0.13, 0.52), (-0.14, 0.56), (-0.19, 0.56)], 0.1, 's', 0.004), sivalningur((0.745, 0, 0.41), (0.775, 0, 0.41), 0.05)] + [hlid([(-0.2 + 0.045 * k, 0.34), (-0.185 + 0.045 * k, 0.34), (-0.185 + 0.045 * k, 0.48), (-0.2 + 0.045 * k, 0.48)], 0.178, 's', 0) for k in range(5)], 'byssa_skefti'))

# --- Beinið: efri endi lærleggs, opnaður að framan svo mergurinn sjáist ---
random.seed(5)
B = lidir([(-0.1, 0, -3.3), (-0.12, 0, -1.4), (-0.35, 0, 0.35)], [0.6, 0.64, 1.05]) + lidir([(-0.35, 0, 0.35), (-1.25, 0, 0.88)], [1.05, 0.84]) + lidir([(-0.2, 0, 0.8), (1.35, 0, 1.68)], [0.72, 0.68]) + [kula((1.38, 0, 1.7), (0.9, 0.9, 0.9)), kula((-1.3, 0, 0.95), (0.86, 0.86, 0.86))]
for o in B: o.location.y *= 0.7; o.scale.y *= 0.7
bein = saman(B, 'bein', 0.045, 9, 12000); sker(bein, kubbur((0, 0, -3.6), (4, 4, 1.4), av=0), 'DIFFERENCE')
heilt = afrit(bein)
MG = [(-1.72, 0.55), (-1.52, 1.22), (-0.95, 1.3), (-0.55, 1.08), (0.05, 1.12), (0.5, 1.5), (0.95, 2.08), (1.55, 2.2), (1.9, 1.75), (1.75, 1.25), (1.15, 1.18), (0.5, 0.45), (0.22, -0.9), (-0.08, -2.15), (-0.48, -1.0), (-0.95, 0.02)]
def fram(p, y0, nafn): o = plata(p, 3, nafn, 0); o.data.transform(Matrix.Translation((0, y0 - 1.5, 0))); return o
sker(bein, fram(MG, 0.05, 'k'), 'DIFFERENCE'); skarpt(bein, 0.7)
def inni(x, z, m=0.13):
    n = len(MG); h = False; d = 9
    for i in range(n):
        (a, b), (c, e) = MG[i], MG[(i + 1) % n]
        if (b > z) != (e > z) and x < (c - a) * (z - b) / (e - b) + a: h = not h
        t = max(0, min(1, ((x - a) * (c - a) + (z - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = min(d, math.hypot(x - a - t * (c - a), z - b - t * (e - b)))
    return h and d > m
q = []
while len(q) < 95:
    x, z = random.uniform(-1.8, 1.9), random.uniform(-2.1, 2.2)
    if inni(x, z, 0.1) and all(math.hypot(x - a, z - b) > 0.17 for a, b in q): q.append((x, z))
b = plata([(x, z) for x, z in MG], 0.3, 'x', 0); saman([b] + [kula((x, -0.14, z), (0.15, 0.1, 0.15)) for x, z in q], 'mergur', 0.03, 3, 9000)
# Frauðbeinið: grind úr bjálkum sem tengjast í net, með mergnum í holunum
hn = []; t = 0
while len(hn) < 60 and t < 9000:
    t += 1; x, z = random.uniform(-1.8, 1.9), random.uniform(-2.1, 2.2)
    if inni(x, z, 0.16) and all(math.hypot(x - a, z - b) > 0.4 for a, b in hn): hn.append((x, z))
jad = []
for i in range(len(MG)):
    a, b = Vector(MG[i]), Vector(MG[(i + 1) % len(MG)]); k = max(1, round((b - a).length / 0.42)); jad += [tuple(a.lerp(b, (h + 0.5) / k)) for h in range(k)]
al = hn + jad; l = []; D = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
for i, a in enumerate(al):
    for j, b in enumerate(al[:i]):
        if i >= len(hn) and j >= len(hn): continue
        if D(a, b) < 0.85 and not any(max(D(a, c), D(b, c)) < D(a, b) for c in al if c is not a and c is not b):
            P = Vector((a[0], -0.27, a[1])); Q = Vector((b[0], -0.27, b[1])); m = (P + Q) / 2 + Vector((0, 0.05, 0)); l += lidir([P, m, Q], [0.078, 0.042, 0.078])
saman(l, 'mergur_net', 0.022, 4, 16000)
# Bláæðastokkur sem greinist upp í gegnum merginn og ber nýju frumurnar burt
l = []
for p, r in (([(-0.09, -1.95), (-0.18, -1.2), (-0.05, -0.4), (-0.28, 0.35), (0.1, 0.85), (0.75, 1.35), (1.35, 1.75)], [0.03, 0.06, 0.09, 0.1, 0.09, 0.075, 0.05]), ([(-0.28, 0.35), (-0.75, 0.55), (-1.15, 0.98), (-1.45, 1.05)], [0.1, 0.08, 0.06, 0.04]), ([(-0.05, -0.4), (0.15, 0.1), (0.42, 0.62)], [0.08, 0.055, 0.035])):
    l += lidir([(x, -0.2, z) for x, z in p], r)
saman(l, 'mergur_aed', 0.024, 6, 5000)
v = []
for x, z in q:
    if inni(x, z, 0.13) and all(D((x, z), c) > 0.13 for c in hn) and all(D((x, z), c) > 0.3 for c in v): v.append((x, z))
sam([kula((x, -0.27, z), (0.075, 0.04, 0.075), (random.uniform(-0.5, 0.5), 0, random.uniform(-0.6, 0.6))) for x, z in v], 'mergur_raud')
sam([strik(heilt, p, 0.035, 's', 0.012) for p in ([(-0.42, -1.9), (-0.36, -2.2), (-0.4, -2.45)], [(0.2, -1.9), (0.24, -2.2), (0.2, -2.6)], [(-0.05, -2.45), (0.0, -2.8)], [(-1.98, 0.7), (-1.88, 0.75)], [(-1.55, 1.52), (-1.42, 1.42)], [(0.42, 1.75), (0.55, 1.72)], [(2.02, 1.35), (2.12, 1.4)], [(0.62, 0.3), (0.52, 0.18)], [(0.42, -0.6), (0.36, -0.75)], [(-1.2, -0.02), (-1.1, -0.14)])], 'bein_strik')
bpy.data.objects.remove(heilt)
# --- Hóstarkirtillinn: tvö blöð úr mörgum smábleðlum, annað hærra ---
def blad(as_, rod, nafn):
    l = []
    for (x, z, r), (x2, z2, r2) in zip(as_, as_[1:]):
        for k in range(9): t = k / 8; l.append(kula((x + (x2 - x) * t, 0, z + (z2 - z) * t), (r + (r2 - r) * t, 0.5 * (r + (r2 - r) * t) + 0.14, r + (r2 - r) * t)))
    for x, z, a, b, h in rod: l.append(kula((x, -0.2, z), (a, 0.34, b), (0, h, 0)))
    return saman(l, nafn, 0.026, 5, 9000)
ka = blad([(-0.62, 0.98, 0.33), (-0.68, 0.42, 0.54), (-0.72, -0.35, 0.68), (-0.6, -0.92, 0.6)], [(-0.36, 0.42, 0.34, 0.24, 0.5), (-0.98, 0.32, 0.36, 0.26, -0.4), (-1.08, -0.2, 0.36, 0.28, -0.2), (-1.0, -0.78, 0.4, 0.3, 0.15), (-0.62, -1.2, 0.5, 0.28, 0.05)], 'kirtill_a')
kb = blad([(0.5, 1.5, 0.35), (0.52, 0.9, 0.52), (0.56, 0.0, 0.7), (0.6, -0.8, 0.64)], [(0.84, 1.0, 0.32, 0.26, -0.5), (0.98, 0.4, 0.36, 0.28, -0.5), (1.06, -0.25, 0.36, 0.3, -0.45), (0.3, -1.12, 0.36, 0.24, 0.2), (0.95, -0.85, 0.36, 0.28, -0.3)], 'kirtill_b')
# Málaðar skorur milli smábleðlanna, eins og á teikningunni
sam([strik(o, p, b, 's', 0.012) for o, l in ((ka, [([(-1.12, 0.12), (-0.95, 0.04), (-0.78, 0.06)], 0.05), ([(-0.66, 0.55), (-0.5, 0.63), (-0.38, 0.6)], 0.05), ([(-1.2, -0.48), (-1.0, -0.56), (-0.8, -0.5)], 0.05), ([(-0.6, -0.15), (-0.42, -0.05), (-0.25, -0.08)], 0.05), ([(-0.7, -0.75), (-0.5, -0.65), (-0.3, -0.7)], 0.05)]), (kb, [([(0.35, 1.3), (0.5, 1.36), (0.62, 1.33)], 0.05), ([(0.78, 0.68), (0.62, 0.6), (0.5, 0.62)], 0.05), ([(0.12, 0.42), (0.3, 0.34), (0.44, 0.38)], 0.05), ([(1.1, 0.08), (0.88, -0.02), (0.68, 0.04)], 0.055), ([(0.15, -0.35), (0.36, -0.45), (0.55, -0.38)], 0.05), ([(1.12, -0.55), (0.9, -0.65), (0.72, -0.6)], 0.055)])) for p, b in l], 'kirtill_strik')
# --- Búkur sýkilsins: kúla sem heldur andlitinu sléttu en er hnúðótt á jaðrinum og að aftan ---
l = [kula((0, 0, 0), (1, 1, 1))]
for i in range(12):
    a = 2 * math.pi * (i + 0.5) / 12; d = Vector((math.cos(a), 0.12, math.sin(a))).normalized(); l.append(kula(d * 0.87, (0.2, 0.2, 0.2)))
for i in range(9): a = 2 * math.pi * i / 9; d = Vector((math.cos(a) * 0.62, 0.78, math.sin(a) * 0.62)).normalized(); l.append(kula(d * 0.87, (0.22, 0.22, 0.22)))
saman(l, 'veira', 0.024, 5, 9000)

for o in bpy.data.objects: o.data.name = o.name
flytja_allt('saga-folk')
