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
def hnefi(c, s=1.0, R=Matrix.Identity(3), thumall=True):
    """Krepptur hnefi utan um skaft sem liggur eftir z. Fingurnir koma utan frá (+x) og fram fyrir, þumallinn innan frá."""
    P = lambda *p: Vector(c) + R @ (Vector(p) * s); L = lambda p, r: lidir([P(*q) for q in p], [k * s for k in r])
    l = L([(-0.05, 0.05, -0.1), (-0.04, 0.05, 0.1)], [0.15, 0.15])
    for i in range(4):
        z = (i - 1.5) * 0.112; k = 0.02 if i in (0, 3) else 0
        l += L([(-0.02, 0.11, z), (0.13 - k, 0.08, z), (0.175 - k, -0.04, z), (0.1 - k, -0.15, z), (-0.03, -0.15, z)], [0.064] * 5)
    if thumall: l += L([(-0.13, 0.02, -0.06), (-0.15, -0.1, 0.03), (-0.08, -0.2, 0.1), (0.05, -0.225, 0.11)], [0.1, 0.085, 0.07, 0.062])
    return l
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

# --- T-drápsfruman: gult blóm með illt glott og hníf ---
l = [kula((0, 0.03, 0), (0.8, 0.55, 0.8)), kula((0, 0.25, 0), (0.74, 0.5, 0.74))]
l += separ(14, 0.55, 1.07, 0.2, 0.15, 0.0, 0.0, 1) + separ(11, 0.45, 0.98, 0.2, 0.155, 0.12, 0.6, 1, 0.5) + separ(6, 0.4, 0.93, 0.2, 0.16, 0.12, 1.1, 1)
drap = saman(l, 'drap', 0.02, 8, 15000)
REITT = [(0.1, 0.07), (0.3, 0.19), (0.5, 0.31), (0.55, 0.2), (0.5, 0.05), (0.36, -0.03), (0.2, -0.02), (0.12, 0.02)]
def reid(o, nafn, ut=0.02, sj=0.048, st=REITT, b=0.055):
    sam([flotur(o, ferill([(h * x, z) for x, z in st], 5), 'e', ut, 0.04) for h in (-1, 1)], nafn + '_augu')
    sam([flotur(o, hringur(h * 0.3, 0.085, sj), 's', ut + 0.012, 0, 3) for h in (-1, 1)] + [strik(o, [(h * 0.05, 0.035), (h * 0.3, 0.195), (h * 0.57, 0.35)], b, 'b', ut + 0.016) for h in (-1, 1)], nafn + '_strik')
reid(drap, 'drap')
sam([strik(drap, [(-0.4, -0.2), (-0.2, -0.34), (0.05, -0.37), (0.28, -0.28), (0.46, -0.08)], 0.042, 'm'), strik(drap, [(0.38, -0.06), (0.47, -0.07), (0.53, -0.13)], 0.034, 'm'), strik(drap, [(-0.45, -0.24), (-0.4, -0.19), (-0.33, -0.17)], 0.03, 'm')], 'drap_munnur')
# Aðrir svipir: tennt glott þegar hnífurinn fer inn, og hlýðinn svipur þegar bælifruman róar hana
mm = lambda u: -0.27 - 0.13 * math.sin(math.pi * u) + 0.13 * u; mh = lambda u: 0.012 + 0.1 * math.sin(math.pi * u) ** 0.6 * (0.5 + 0.5 * u)
band(drap, -0.42, 0.48, lambda u: mm(u) - mh(u), lambda u: mm(u) + mh(u), 'drap_glott', 0.015)
band(drap, -0.42, 0.48, lambda u: mm(u) - max(0, mh(u) - 0.02), lambda u: mm(u) + max(0, mh(u) - 0.02), 'drap_glott_tennur', 0.03, 0)
sam([strik(drap, [(-0.42 + 0.9 * u, mm(u) - mh(u) * 0.9), (-0.42 + 0.9 * u, mm(u) + mh(u) * 0.9)], 0.016, 'b', 0.036, 6, False) for u in (0.2, 0.33, 0.46, 0.59, 0.72, 0.85)], 'drap_glott_bil')
sam([flotur(drap, ferill([(h * x, z) for x, z in [(0.14, 0.12), (0.34, 0.13), (0.54, 0.09), (0.52, -0.02), (0.35, -0.08), (0.18, -0.03)]], 5), 'e', 0.02) for h in (-1, 1)], 'drap_hlydin_augu')
sam([flotur(drap, hringur(h * 0.34 + 0.07, 0.07, 0.048), 's', 0.032, 0, 3) for h in (-1, 1)] + [strik(drap, [(h * 0.1, 0.15), (h * 0.34, 0.145), (h * 0.58, 0.08)], 0.05, 'b', 0.036) for h in (-1, 1)] + [strik(drap, [(-0.18, -0.29), (0, -0.27), (0.2, -0.31)], 0.042, 'm')], 'drap_hlydin_strik')
# Handleggurinn: öxlin í núlli, út til +x. Hnefinn heldur um skaftið í HNEFI.
HNEFI = (0.8, -0.02, 0.34)
saman(lidir([(-0.15, 0, 0.02), (0.2, 0, -0.17), (0.5, 0, -0.13), (0.68, 0.03, 0.14), (0.75, 0.04, 0.28)], [0.13, 0.125, 0.12, 0.11, 0.12]) + hnefi(HNEFI, 1.2), 'drap_armur', 0.013, 6, 12000)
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
l += lidir([(0.92, 0, -0.08), (1.03, 0, 0.22), (1.02, 0, 0.5), (1.0, 0, 0.72)], [0.24, 0.255, 0.19, 0.165])
l += hnefi((1.0, -0.02, 0.9), 1.55, Euler((0, -math.pi / 2, 0)).to_matrix())
saman(l, 'plasma_armur', 0.016, 6, 16000)

# --- Sýkta fruman: hrædd augu og gnístandi tennur, lögð á kúlu ---
A = [((-0.36, 0.3), 0.2, 0.25, 0.3, (-0.4, 0.26)), ((0.27, 0.42), 0.2, 0.29, -0.1, (0.31, 0.44))]
sam([flotur(K, hringur(*c, rx, rz, h), 'e', 0.02) for c, rx, rz, h, _ in A], 'sykt_augu')
sam([flotur(K, hringur(*s, 0.05), 's', 0.032, 0, 3) for *_, s in A], 'sykt_sjaldur')
mi = lambda u: -0.42 + 0.17 * math.sin(math.pi * u) + 0.08 * u; ha = lambda u: 0.02 + 0.17 * math.sin(math.pi * u) ** 0.55
sag = lambda u, n: abs(((u * n) % 1) * 2 - 1)
band(K, -0.42, 0.44, lambda u: mi(u) - ha(u), lambda u: mi(u) + ha(u), 'sykt_munnur', 0.015)
to = lambda u: mi(u) + max(0, ha(u) - 0.025); tn = lambda u: mi(u) - max(0, ha(u) - 0.025)
sam([band(K, -0.42, 0.44, lambda u: to(u) - (0.03 + 0.12 * sag(u, 7)) * min(1, ha(u) / 0.15), to, 't', 0.03, 0, 112), band(K, -0.42, 0.44, tn, lambda u: tn(u) + (0.03 + 0.12 * sag(u + 0.07, 7)) * min(1, ha(u) / 0.15), 't', 0.03, 0, 112)], 'sykt_tennur')

# --- Svipbrigði á kúlu með radíus 1. Hver svipur er hvítt, svart og stundum munnur og tennur ---
def svipur(nafn, hvitt=(), svart=(), munnur=None):
    if hvitt: sam([flotur(K, r, 'h', 0.02) for r in hvitt], nafn + '_hvitt')
    sam([flotur(K, r, 's', 0.034, 0, 3) if len(r) > 12 else strik(K, r, b, 's', 0.038) for r, b in svart], nafn + '_svart')
    if munnur:
        x0, x1, m, h, te, tn = munnur; band(K, x0, x1, lambda u: m(u) - h(u), lambda u: m(u) + h(u), nafn + '_munnur', 0.015)
        o = lambda u: m(u) + max(0, h(u) - 0.022); n = lambda u: m(u) - max(0, h(u) - 0.022); l = []
        if te: l.append(band(K, x0, x1, lambda u: max(n(u), o(u) - te(u)), o, 't', 0.03, 0, 96))
        if tn: l.append(band(K, x0, x1, n, lambda u: min(o(u), n(u) + tn(u)), 't', 0.03, 0, 96))
        if l: sam(l, nafn + '_tennur')
S = lambda u: math.sin(math.pi * u); par = lambda f: [f(h) for h in (-1, 1)]; sp = lambda h, st: ferill([(h * x, z) for x, z in st], 5)
LETT = [(0.12, 0.13), (0.34, 0.17), (0.58, 0.2), (0.6, 0.06), (0.48, -0.08), (0.3, -0.1), (0.15, -0.02)]
BRATT = [(0.1, 0.06), (0.34, 0.2), (0.58, 0.34), (0.62, 0.16), (0.52, -0.03), (0.34, -0.1), (0.17, -0.05)]
# sigurviss: hálflokuð augu og skakkt glott með tönnum
svipur('glott', par(lambda h: sp(h, LETT)), par(lambda h: (hringur(h * 0.36 + 0.05, 0.06, 0.065), 0)) + par(lambda h: ([(h * 0.08, 0.13), (h * 0.34, 0.185), (h * 0.64, 0.2)], 0.065)) + [([(0.2, 0.36), (0.42, 0.47), (0.64, 0.4)], 0.06)], (-0.3, 0.5, lambda u: -0.46 + 0.24 * u * u, lambda u: 0.015 + 0.13 * S(u) ** 0.6 * (0.45 + 0.55 * u), lambda u: 0.055 + 0.05 * sag(u, 6), None))
svipur('reid', par(lambda h: sp(h, BRATT)), par(lambda h: (hringur(h * 0.33, 0.05, 0.062), 0)) + par(lambda h: ([(h * 0.04, 0.02), (h * 0.34, 0.21), (h * 0.66, 0.4)], 0.085)) + [([(-0.3, -0.52), (-0.12, -0.38), (0.12, -0.38), (0.3, -0.52)], 0.065)])
svipur('hissa', par(lambda h: hringur(h * 0.32, 0.14, 0.21, 0.25)), par(lambda h: (hringur(h * 0.31, 0.14, 0.06), 0)) + par(lambda h: ([(h * 0.14, 0.52), (h * 0.33, 0.6), (h * 0.52, 0.51)], 0.055)), (-0.13, 0.13, lambda u: -0.42, lambda u: 0.01 + 0.15 * S(u) ** 0.5, None, None))
svipur('hraedd', par(lambda h: hringur(h * 0.33, 0.14, 0.23, 0.28, -h * 0.12)), par(lambda h: (hringur(h * 0.29, 0.1, 0.04), 0)) + par(lambda h: ([(h * 0.12, 0.58), (h * 0.36, 0.52), (h * 0.62, 0.38)], 0.055)), (-0.38, 0.38, lambda u: -0.5 + 0.09 * S(u), lambda u: 0.02 + 0.13 * S(u) ** 0.45, lambda u: 0.03 + 0.085 * sag(u, 6), lambda u: 0.03 + 0.085 * sag(u + 0.08, 6)))
svipur('glad', (), par(lambda h: ([(h * 0.18, 0.06), (h * 0.35, 0.22), (h * 0.52, 0.06)], 0.07)) + [([(-0.32, -0.2), (-0.17, -0.36), (0.0, -0.41), (0.17, -0.36), (0.32, -0.2)], 0.06)])
svipur('slapp', par(lambda h: sp(h, [(0.14, 0.1), (0.36, 0.09), (0.58, 0.02), (0.54, -0.12), (0.36, -0.17), (0.18, -0.1)])), par(lambda h: (hringur(h * 0.36, -0.03, 0.055), 0)) + par(lambda h: ([(h * 0.1, 0.13), (h * 0.36, 0.11), (h * 0.62, 0.0)], 0.06)) + par(lambda h: ([(h * 0.24, -0.25), (h * 0.36, -0.27), (h * 0.48, -0.24)], 0.03)) + [([(-0.32, -0.46), (-0.18, -0.4), (-0.05, -0.47), (0.08, -0.4), (0.22, -0.47), (0.32, -0.42)], 0.05)])
svipur('daud', (), par(lambda h: ([(h * 0.18, -0.03), (h * 0.34, 0.12), (h * 0.5, 0.27)], 0.075)) + par(lambda h: ([(h * 0.18, 0.27), (h * 0.34, 0.12), (h * 0.5, -0.03)], 0.075)) + [([(-0.28, -0.4), (0, -0.38), (0.28, -0.41)], 0.055)])
flotur(K, ferill([(0.06, -0.39), (0.25, -0.4), (0.26, -0.56), (0.17, -0.63), (0.07, -0.56)], 5), 'daud_munnur', 0.02)
bpy.data.objects.remove(K)

# --- Sýnifruman: ský með tenntan kjaft til hægri ---
l = [kula((x, 0, z), (r, r * 0.8, r)) for x, z, r in ((0.72, 0.12, 0.62), (0.3, 0.42, 0.52), (-0.22, 0.5, 0.5), (-0.75, 0.36, 0.45), (-1.25, 0.12, 0.42), (-1.0, -0.28, 0.42), (-0.42, -0.44, 0.45), (0.15, -0.46, 0.45), (0.66, -0.36, 0.46), (-0.3, 0, 0.62), (-0.8, 0.02, 0.5), (0.25, 0, 0.62), (0.05, 0, 0.62))]
syni = saman(l, 'syni', 0.022, 8, 14000)
e = [(0.5, -0.12), (0.7, 0.12), (0.76, -0.0), (0.9, 0.17), (0.95, 0.04), (1.08, 0.23), (1.13, 0.1), (1.26, 0.3), (1.7, 0.4)]; n = [(1.7, -0.62), (1.14, -0.5), (1.08, -0.33), (0.97, -0.46), (0.91, -0.28), (0.8, -0.39), (0.72, -0.2)]
k = plata(e + n, 4, 'kjaftur', 0); beita(syni, 'BOOLEAN', operation='DIFFERENCE', object=k, solver='EXACT'); bpy.data.objects.remove(k); skarpt(syni, 0.6)
flotur(syni, ferill([(0.42, 0.42), (0.58, 0.36), (0.76, 0.25), (0.74, 0.4), (0.62, 0.5), (0.48, 0.5)][::-1], 5), 'syni_auga', 0.02)
sam([flotur(syni, hringur(0.66, 0.38, 0.04), 's', 0.032, 0, 3), strik(syni, [(0.36, 0.47), (0.58, 0.37), (0.83, 0.2)], 0.05, 's', 0.036)], 'syni_strik')
sam([flotur(syni, hringur(x, z, a, b, 0.1), 'd', 0.008, 0, 4) for x, z, a, b in ((0.02, 0.02, 0.17, 0.07), (-0.62, 0.1, 0.12, 0.06), (0.3, -0.42, 0.1, 0.05), (-0.95, -0.2, 0.1, 0.05))], 'syni_blettir')

# --- Mótefnið í yfirstærð: kórónan sjálf með handleggi, hönd yfir augum og byssu ---
hetja = saman([plata([(-1.05, -0.95), (1.02, -0.95), (1.0, 0.2), (0.86, 1.2), (0.76, 1.24), (0.1, 0.52), (-0.42, 1.22), (-0.54, 1.18), (-0.86, 0.1)], 0.62, 'x', 0)], 'hetja', 0.03, 10, 9000)
HA = [(0.12, -0.02), (0.36, 0.05), (0.62, 0.14), (0.68, 0.02), (0.6, -0.14), (0.4, -0.2), (0.2, -0.14)]
sam([flotur(hetja, ferill([(h * x + 0.04, z - 0.12) for x, z in HA], 5), 'e', 0.02) for h in (-1, 1)], 'hetja_augu')
s = [flotur(hetja, hringur(h * 0.36 + 0.04, -0.13, 0.055), 's', 0.032, 0, 3) for h in (-1, 1)] + [strik(hetja, [(h * 0.05 + 0.04, -0.17), (h * 0.36 + 0.04, -0.06), (h * 0.72 + 0.04, 0.05)], 0.06, 's', 0.036) for h in (-1, 1)]
s += [strik(hetja, [(-0.34, -0.72), (-0.15, -0.55), (0.08, -0.51), (0.3, -0.56), (0.46, -0.73)], 0.05, 's', 0.02), strik(hetja, [(-0.4, -0.67), (-0.33, -0.73), (-0.24, -0.74)], 0.034, 's', 0.02), strik(hetja, [(0.36, -0.74), (0.45, -0.74), (0.52, -0.68)], 0.034, 's', 0.02)]
sam(s, 'hetja_strik')
sam([strik(hetja, [(x, 0.42), (x + 0.06, 0.2 - 0.05 * (i % 3))], 0.022, 's', 0.02) for i, x in enumerate([-0.42 + 0.075 * j for j in range(11)])], 'hetja_skuggi')
l = lidir([(-0.75, 0.0, -0.62), (-1.25, -0.1, -0.72), (-1.52, -0.28, -0.6)], [0.24, 0.27, 0.27]) + lidir([(-1.52, -0.28, -0.6), (-1.32, -0.48, -0.05), (-1.0, -0.62, 0.35), (-0.72, -0.66, 0.52)], [0.27, 0.27, 0.21, 0.16])
l += lidir([(-0.72, -0.66, 0.52), (-0.45, -0.68, 0.58), (-0.3, -0.68, 0.58)], [0.16, 0.17, 0.16])
for i, (x, z, y) in enumerate(((0.12, 0.73, -0.56), (0.27, 0.62, -0.62), (0.26, 0.505, -0.68), (0.1, 0.41, -0.72))): l += lidir([(-0.35, y, 0.58 + (z - 0.57) * 0.75), (-0.05, y, z + 0.015), (x, y + 0.02, z - 0.03)], [0.085, 0.078, 0.066])
l += lidir([(-0.68, -0.7, 0.47), (-0.5, -0.8, 0.36), (-0.32, -0.82, 0.33)], [0.12, 0.085, 0.07])
saman(l, 'hetja_skima', 0.016, 6, 15000)
l = lidir([(0.85, 0, -0.1), (1.2, -0.03, -0.17), (1.46, -0.08, -0.48), (1.55, -0.12, -0.72)], [0.24, 0.27, 0.22, 0.2]) + lidir([(1.55, -0.12, -0.72), (1.63, -0.16, -0.98), (1.63, -0.18, -1.2)], [0.215, 0.2, 0.15])
l += [kula((1.13, -0.04, -0.12), (0.3, 0.29, 0.27)), kula((1.6, -0.14, -0.85), (0.235, 0.24, 0.27))]
l += hnefi((1.62, -0.22, -1.38), 1.35, Euler((0, math.pi / 2, 0)).to_matrix())
saman(l, 'hetja_armur', 0.016, 6, 14000)
skarpt(sam([kubbur((1.3, -0.24, -1.72), (0.24, 0.22, 1.0), (0, 0, 0), 0.035)], 'byssa'))
skarpt(sam([kubbur((1.5, -0.22, -1.38), (0.56, 0.17, 0.22), (0, 0, 0), 0.03), sivalningur((1.3, -0.24, -2.2), (1.3, -0.24, -2.25), 0.07), kubbur((1.3, -0.24, -1.72), (0.245, 0.06, 0.86), (0, 0, 0), 0.01), kubbur((1.52, -0.23, -1.62), (0.24, 0.05, 0.045), (0, 0, 0), 0.01)], 'byssa_skefti'))

for o in bpy.data.objects: o.data.name = o.name
flytja_allt('saga-folk')
