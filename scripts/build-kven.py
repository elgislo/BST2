# Innri kynfæri konu. Mótað hér frá grunni eftir lýsingu bókarinnar, engin mynd eða líkan að baki.
# kven.glb: skorið í miðju og horft framan á. kona.glb: sömu líffæri heil, fyrir líkamann.
# blender -b -P scripts/build-kven.py -- likon
# Eining er 1 cm. Botn legs efst í y = 0, leggangaop í y = -14,8. z vísar að áhorfanda og skorið er í z = 0.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mota import *
import mota
import numpy as np, bmesh
hreint(); D, C = bpy.data, bpy.context; random.seed(11)
UT = sys.argv[sys.argv.index('--') + 1]
stig = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
bland = lambda P, y: np.interp(y, *zip(*sorted(P)))

# ---------- Ferlar í skurðfletinum ----------
def ferill(P, n=14, lokad=False):
    P = [np.array(p, float) for p in P]; m = len(P); u = []
    for i in range(m if lokad else m - 1):
        a, b, c, d = [P[(i + k) % m] if lokad else P[min(m - 1, max(0, i + k))] for k in (-1, 0, 1, 2)]
        for k in range(n): t = k / n; u.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not lokad: u.append(P[-1])
    return np.array(u)
def spegla(H, topp=None, botn=None):
    """Samhverfur lokaður ferill úr hægri hlið, ofan frá og niður."""
    return ferill(([topp] if topp else []) + H + ([botn] if botn else []) + [(-x, y) for x, y in H[::-1]], 10, True)
def fjarl(X, Y, P):
    """Merkt fjarlægð í lokaðan feril, neikvæð inni."""
    d = np.full(X.shape, 1e9); inni = np.zeros(X.shape, bool)
    for a, b in zip(P, np.roll(P, -1, 0)):
        e = b - a; l = max(1e-12, e @ e); t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / l, 0, 1); d = np.minimum(d, (X - a[0] - e[0] * t) ** 2 + (Y - a[1] - e[1] * t) ** 2)
        if a[1] != b[1]: inni ^= ((a[1] > Y) != (b[1] > Y)) & (X < e[0] * (Y - a[1]) / e[1] + a[0])
    d = np.sqrt(d); return np.where(inni, -d, d)
def bolga(s, Z, R, q):
    """Þykkt á flatan feril: hringlaga þversnið með geisla R, flatt um q."""
    e = np.clip(-s, 0, R); t = np.sqrt(np.maximum(0, e * (2 * R - e))) * q
    h = q * (R - e) / np.maximum(1e-3, np.sqrt(np.maximum(0, e * (2 * R - e)))); k = np.sqrt(1 + h * h)  # deilt með halla svo fallið nálgist fjarlægð
    return np.where(s[..., None] < 0, (np.abs(Z) - t[..., None]) / k[..., None], np.sqrt(np.maximum(s, 0)[..., None] ** 2 + Z ** 2))

LEG = spegla([(1.3, -.08), (2.1, -.5), (2.42, -1.15), (2.3, -1.95), (1.92, -2.9), (1.5, -3.8), (1.2, -4.6), (1.13, -5.2), (1.24, -5.9), (1.3, -6.6), (1.22, -7.1), (.85, -7.45), (.32, -7.5)], (0, .03), (0, -7.42))
HOL = spegla([(.7, -1.36), (1.28, -1.28), (1.5, -1.22), (1.36, -1.5), (.98, -2.1), (.6, -2.95), (.31, -3.8), (.13, -4.45), (.085, -4.8), (.16, -5.3), (.235, -6.0), (.18, -6.75), (.1, -7.2), (.13, -7.7)], (0, -1.42), (0, -7.75))
UTAN = spegla([(1.2, -5.95), (1.6, -6.05), (1.86, -6.6), (1.86, -7.4), (1.7, -8.4), (1.54, -9.8), (1.46, -11.4), (1.36, -13), (1.2, -14.2), (1.08, -14.8), (1.05, -15.8)], (0, -5.9), (0, -16.2))
INNAN = spegla([(1.32, -6.22), (1.54, -6.42), (1.58, -6.95), (1.5, -7.6), (1.36, -8.5), (1.22, -9.9), (1.15, -11.5), (1.05, -13), (.88, -14.1), (.74, -14.8), (.72, -15.9)], (0, -6.2), (0, -16.4))

# ---------- Eggjaleiðari: miðlína í z = 0 ----------
LEID = [(1.42, -1.2), (1.8, -1.04), (2.15, -.9), (2.9, -.52), (3.75, -.05), (4.6, .5), (5.2, .98), (5.85, 1.02), (6.45, 1.3), (7.15, 1.22), (7.7, .82), (8.22, .32), (8.3, -.35), (8.32, -1.0), (7.98, -1.62), (7.55, -2.1), (7.2, -2.45)]
ML = ferill(LEID, 14); SL = np.concatenate([[0], np.cumsum(np.hypot(*(ML[1:] - ML[:-1]).T))]); ENDI = SL[14 * 14]
print('LEID', [[round(float(c), 2) for c in ML[i]] for i in range(0, len(ML), 14)], 'lengd', round(float(ENDI - SL[28]), 1))
gy = lambda s: bland([(0, .24), (1.2, .24), (3.2, .27), (4.6, .36), (6, .46), (8, .52), (9.6, .56), (ENDI - .9, .6), (ENDI, .86), (ENDI + 1, 1.0)], s)
gi = lambda s: bland([(0, .06), (1.2, .075), (3, .1), (4.4, .19), (6, .31), (8, .37), (9.6, .41), (ENDI - .9, .46), (ENDI, .76), (ENDI + 1, .95)], s)
def leidari(X, Y):
    """Fjarlægð frá miðlínu, lengd eftir henni og hliðarfrávik (spegluð hlið fyrir x < 0)."""
    x = np.abs(X); d = np.full(X.shape, 1e9); s = np.zeros(X.shape); h = np.zeros(X.shape)
    for i in range(len(ML) - 1):
        a, b = ML[i], ML[i + 1]; e = b - a; l = e @ e; t = np.clip(((x - a[0]) * e[0] + (Y - a[1]) * e[1]) / l, 0, 1); qx = x - a[0] - e[0] * t; qy = Y - a[1] - e[1] * t; n = qx * qx + qy * qy; m = n < d
        d = np.where(m, n, d); s = np.where(m, SL[i] + t * math.sqrt(l), s); h = np.where(m, np.sign(e[0] * qy - e[1] * qx), h)
    return np.sqrt(d), s, h
def rorut(X, Y, Z):
    d, s, h = leidari(X[..., 0], Y[..., 0]); r = np.sqrt(d[..., None] ** 2 + Z ** 2); return np.maximum(r - gy(s)[..., None] * (1 + .035 * np.sin(s * 5.1) + .02 * np.sin(s * 11))[..., None], (s - ENDI)[..., None])
def rorinni(X, Y, Z):
    # Slímhúðin liggur í löngum fellingum sem stækka út í víða hlutann.
    d, s, h = leidari(X[..., 0], Y[..., 0]); r = np.sqrt(d[..., None] ** 2 + Z ** 2); a = np.arctan2(Z, (h * d)[..., None]); A = (stig(3.4, 6.2, s) * .3)[..., None]
    return r - gi(s)[..., None] * (1 - A * (.5 + .5 * np.sin(a * 11 + .8 * np.sin(s * 1.7)[..., None])) * (.75 + .25 * np.sin(s * 3.1)[..., None]))

RL = lambda Y: bland([(0, 2.1), (-2, 2.1), (-3.5, 1.7), (-4.8, 1.18), (-7.6, 1.24)], Y)
def legform(X, Y, Z):
    x, y = X[..., 0], Y[..., 0]; f = bolga(fjarl(x, y, LEG), Z, RL(y), .64); d, s, _ = leidari(x, y)
    k = np.maximum(np.sqrt(d[..., None] ** 2 + Z ** 2) - .27, (s - 1.35)[..., None]); return smin(f, k, .5)
def holform(X, Y, Z):
    x, y = X[..., 0], Y[..., 0]; s = fjarl(x, y, HOL); R = bland([(-1, .7), (-2.4, .6), (-3.8, .3), (-4.8, .09), (-6, .22), (-7.2, .1)], y)
    # Fellingar í leghálsgöngum ganga skáhallt út frá miðju.
    f = bolga(s, Z, R, np.where(y > -4.5, .5, .95)); f = f + (.028 * stig(-4.9, -5.3, y) * (.5 + .5 * np.sin((y - np.abs(x) * 1.1) * 26)))[..., None]
    d, q, _ = leidari(x, y); return np.minimum(f, np.sqrt(d[..., None] ** 2 + Z ** 2) - .06)
def slimform(X, Y, Z):
    # Legslíman er þykkust í botninum og endar við leghálsinn.
    x, y = X[..., 0], Y[..., 0]; th = .33 * stig(-4.75, -3.2, y) * (1 - .75 * stig(1.05, 1.6, np.abs(x))) + .012; return bolga(fjarl(x, y, HOL) - th, Z, np.full(y.shape, .9), .62)
RG = lambda y: bland([(-6, 1.7), (-8, 1.6), (-12, 1.35), (-15, 1.0)], y)
def gongutan(X, Y, Z): x, y = X[..., 0], Y[..., 0]; return np.maximum(bolga(fjarl(x, y, UTAN), Z, RG(y), .62), -14.8 - Y)
def gonginnan(X, Y, Z):
    x, y = X[..., 0], Y[..., 0]; n = np.sin(x * 2.1 + 1.3 * np.sin(y * 1.1)) * .5; rif = (.5 + .5 * np.sin((y + n * .3) * 7.6)) ** 1.6 * (.65 + .35 * np.sin(x * 4.6 + y * 1.9)); A = stig(-7.7, -8.6, y) * (1 - .5 * stig(-13.4, -14.6, y)) * (1 - stig(.95, 1.4, np.abs(x)))
    return bolga(fjarl(x, y, INNAN), Z, RG(y) * .86, .56) + (A * rif * .16)[..., None]

# ---------- Eggjastokkur með eggbúum ----------
OX, OY, OH = 5.35, -1.55, -.2; oc, os_ = math.cos(OH), math.sin(OH)
o2h = lambda a, b: (OX + a * oc - b * os_, OY + a * os_ + b * oc)
# (langs, þvers, dýpt, geisli, veggur): frumeggbú yst, stærri með holi, eitt þroskað við yfirborðið
BU = [(-.95, .38, -.05, .1, .04), (-.55, .52, -.02, .13, .05), (-.1, .5, -.05, .17, .055), (.42, .36, -.04, .25, .06), (-1.0, -.08, -.04, .15, .05), (-.2, -.5, -.03, .12, .045)]
THR = (1.02, .3, 0, .42, .07); GUL = (-.42, -.12, -.06, .36)
def kula(X, Y, Z, s, a, b, z, r): x, y = o2h(a, b); return np.sqrt((X - s * x) ** 2 + (Y - y) ** 2 + (Z - z) ** 2) - r
def stokkur(s, X, Y, Z):
    x = s * X - OX; y = Y - OY; a = x * oc + y * os_; b = -x * os_ + y * oc; w = .82 * (1 - .1 * a); f = (np.sqrt((a / 1.55) ** 2 + (b / w) ** 2 + (Z / .72) ** 2) - 1) * .75
    hr = .035 * np.sin(a * 5.3 + 1.7 * np.sin(b * 3.1)) * np.sin(b * 6.1 + 2 * np.sin(Z * 4) + a) ; return smin(f + hr, kula(X, Y, Z, s, *THR[:3], .4), .25)

# ---------- Kögur: blöð sem breiða úr sér frá opi trektarinnar ----------
def fingur(s):
    e = np.array([*ML[14 * 14], 0]); t = ML[14 * 14] - ML[14 * 14 - 6]; t = np.array([*(t / np.hypot(*t)), 0]); m = np.array([-t[1], t[0], 0]); z = np.array([0, 0, 1.]); u = []; n = 19
    for i in range(n):
        w = i / n * 2 * math.pi + .1; r = m * math.cos(w) + z * math.sin(w);
        if r[2] > .5: continue
        l = .75 + .5 * random.random(); sv = random.random() * 6; lang = r @ np.array([-1, .1, 0]) > .8
        P = [e - t * .5 + r * .5, e + r * .74, e + t * .3 * l + r * (.95 + .1 * l), e + t * .72 * l + r * (1.08 + .12 * math.sin(sv)), e + t * 1.12 * l + r * (1.0 + .2 * math.sin(sv + 1)) + np.array([0, .08 * math.sin(sv), -.12])]
        if lang: P = [e - t * .5 + r * .5, e + r * .74, np.array([6.95, -1.75, -.1]), np.array([6.6, -1.62, -.1])]  # eggjastokkskögrið nær að stokknum
        hlid = np.cross(t, r); u.append((ferill([p * np.array([s, 1, 1]) for p in P], 6), hlid * np.array([s, 1, 1]), .5 + .5 * random.random()))
    return u
FG = {s: fingur(s) for s in (1, -1)}
def kogurform(s, X, Y, Z):
    f = np.maximum(rorut(X, Y, Z), -rorinni(X, Y, Z)); d2, q, _ = leidari(X[..., 0], Y[..., 0]); f = np.maximum(f, (ENDI - .75 - q)[..., None]); f = np.where(s * X > 0, f, 9)
    for P, h, k in FG[s]:
        n = len(P) - 1
        for i in range(n):
            a, b = P[i], P[i + 1]; e = b - a; l = e @ e; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1] + (Z - a[2]) * e[2]) / l, 0, 1); v = (i + t) / n; qx, qy, qz = X - a[0] - e[0] * t, Y - a[1] - e[1] * t, Z - a[2] - e[2] * t
            hl = qx * h[0] + qy * h[1] + qz * h[2]; r2 = qx * qx + qy * qy + qz * qz; br = (.2 + .1 * k) * (1 - .55 * v ** 2) * (1 + .2 * np.sin(v * 17 + k * 9)); th = .085 * (1 - .35 * v)
            f = smin(f, (np.sqrt((hl / br) ** 2 + np.maximum(0, r2 - hl * hl) / th ** 2) - 1) * th * 1.3, .05)
    return f

# ---------- Net ----------
def skipta(o, nafn):
    """Sker burt allt framan við z = 0. Skurðflöturinn verður sérstakt net svo hann fái annan lit."""
    bm = bmesh.new(); bm.from_mesh(o.data); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-5, plane_co=(0, 0, 0), plane_no=(0, 0, 1), clear_outer=True)
    e = [x for x in r['geom_cut'] if isinstance(x, bmesh.types.BMEdge) and x.is_boundary]; q = bmesh.ops.triangle_fill(bm, edges=e, use_beauty=True); v, f, k = [], [], {}; G = [x for x in q['geom'] if isinstance(x, bmesh.types.BMFace)]
    for x in G:
        t = []
        for y in x.verts:
            if y not in k: k[y] = len(v); v.append((y.co.x, y.co.y, 0.))
            t.append(k[y])
        a, b, c = [v[i] for i in t]; f.append(t if (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0 else t[::-1])
    bmesh.ops.delete(bm, geom=G, context='FACES_ONLY'); o.name = nafn; bm.to_mesh(o.data); bm.free(); o.data.update()
    for x in o.data.polygons: x.use_smooth = True
    return net(nafn + '_flotur', v, f)
def halft(nafn, f, mn, mx, h, hyrn): return skipta(svid(nafn, f, mn, (*mx[:2], .2), h, hyrn), nafn)
frad = lambda f, *g: (lambda X, Y, Z: np.maximum.reduce([f(X, Y, Z)] + [-k(X, Y, Z) for k in g]))
E = .012
halft('leg', frad(legform, slimform, holform), (-3.3, -7.9, -1.6), (3.3, .4, 0), .04, 34000)
halft('slima', frad(slimform, holform), (-2.1, -5.4, -1), (2.1, -.7, 0), .028, 20000)
halft('leggong', frad(gongutan, gonginnan, lambda X, Y, Z: legform(X, Y, Z) - E), (-2.3, -15.1, -1.4), (2.3, -5.5, 0), .04, 44000)
halft('leidarar', frad(rorut, rorinni, lambda X, Y, Z: legform(X, Y, Z) - E, lambda X, Y, Z: (ENDI - .74 - leidari(X[..., 0], Y[..., 0])[1])[..., None] + Z * 0), (-9.3, -3.0, -1.1), (9.3, 2.1, 0), .036, 70000)
def baedi(nafn, f, mn, mx, h, hyrn, skorid=True):
    u = []
    for s in (1, -1):
        a, b = sorted((s * mn[0], s * mx[0])); u.append(svid(nafn + str(s), lambda X, Y, Z: f(s, X, Y, Z), (a, mn[1], mn[2]), (b, mx[1], .45 if skorid else mx[2]), h, hyrn))
    return sameina(nafn, u)
hol = lambda s, X, Y, Z: np.minimum.reduce([kula(X, Y, Z, s, *q[:4]) for q in BU + [THR]] + [kula(X, Y, Z, s, *GUL)])
skipta(baedi('stokkur', lambda s, X, Y, Z: np.maximum(stokkur(s, X, Y, Z), -hol(s, X, Y, Z)), (3.5, -2.8, -1.1), (7.4, -.3, 0), .032, 12000), 'stokkur')
skipta(baedi('eggbu', lambda s, X, Y, Z: np.minimum.reduce([np.maximum(kula(X, Y, Z, s, *q[:4]), -kula(X, Y, Z, s, *q[:3], q[3] - q[4])) for q in BU + [THR]]), (3.5, -2.8, -.7), (7.4, -.3, 0), .02, 9000), 'eggbu')
def gulbu(s, X, Y, Z): x, y = o2h(GUL[0], GUL[1]); a = np.arctan2(Y - y, s * X - x); return kula(X, Y, Z, s, *GUL), kula(X, Y, Z, s, *GUL[:3], .17) + .05 * np.sin(a * 7)
skipta(baedi('gulbu', lambda s, X, Y, Z: np.maximum(gulbu(s, X, Y, Z)[0], -gulbu(s, X, Y, Z)[1]), (4.3, -2.3, -.6), (5.6, -1.0, 0), .02, 3000), 'gulbu')
baedi('kogur', lambda s, X, Y, Z: np.maximum(kogurform(s, X, Y, Z), Z - .3 * stig(ENDI - .1, ENDI + .3, leidari(X[..., 0], Y[..., 0])[1])[..., None]), (5.9, -4.2, -1.7), (9.7, -.2, .5), .034, 26000, False)

# Bönd og æðar aftan við. Breiðbandið er þunn himna frá legi út að mjaðmagrind.
U, F = [], []; NA, NB = 90, 34
for s in (1, -1):
    b0 = len(U); T = ferill([(1.9, -1.0), (3.2, -.35), (4.7, .5), (6.3, 1.15), (7.5, .85), (8.1, .2), (8.25, -.9)], 20); B = ferill([(1.0, -5.7), (1.7, -5.9), (2.9, -5.6), (4.4, -4.9), (6.0, -4.0), (7.4, -2.9), (8.2, -1.6)], 20)
    for i in range(NA + 1):
        p, q = [K[int(round(i / NA * (len(K) - 1)))] for K in (T, B)]
        for j in range(NB + 1): t = j / NB; x, y = p + (q - p) * t; U.append((s * x, y, -.62 - .3 * math.sin(t * 3.14) - .07 * math.sin(x * 2.3 + y * 1.4)))
    F += [tuple(b0 + k for k in ((i * (NB + 1) + j), (i * (NB + 1) + j + 1), ((i + 1) * (NB + 1) + j + 1), ((i + 1) * (NB + 1) + j))[::s]) for i in range(NA) for j in range(NB)]
net('breidband', U, F)
def aedar(nafn, z, r, faersla, frae):
    random.seed(frae); L0 = []; q = lambda P: [(s * (x + faersla), y - faersla * .4, z - .05 * math.sin(x * 3)) for x, y in P]
    for s in (1, -1):
        # Legæð hlykkjast upp með leginu og mætir eggjastokksæðinni undir eggjaleiðaranum.
        LA = [(3.6, -5.35), (2.6, -5.3), (1.75, -5.15)] + [(bland([(-5, 1.45), (-4, 1.72), (-3, 2.2), (-2, 2.62), (-1.4, 2.7)], y) + .13 * math.sin(y * 7.5), y) for y in np.linspace(-4.8, -1.5, 22)] + [(3.1, -1.2), (3.9, -.95), (4.6, -.55), (5.5, -.2), (6.4, -.1), (7.3, -.55), (7.9, -1.5), (8.6, -2.0), (9.2, -1.75)]
        L0.append(rofi('a', q(LA), lambda u: r * (1 - .35 * math.sin(u * 3.14)) * min(1, .1 + u * 9, .1 + (1 - u) * 9), 8, 4))
        for x, y, x1, y1 in [(3.4, -1.1, 3.5, -.35), (4.2, -.8, 4.35, .15), (5.0, -.38, 5.1, .7), (5.8, -.15, 6.0, .85), (6.6, -.15, 6.8, .95), (7.3, -.55, 7.85, .35), (4.3, -.75, 4.7, -1.1), (5.3, -.25, 5.3, -.9), (6.2, -.1, 6.0, -.85), (2.2, -3, 1.7, -2.8), (2.55, -2.1, 2.0, -1.8), (1.7, -4, 1.3, -3.9)]:
            m = ((x + x1) / 2 + .12 * (random.random() - .5), (y + y1) / 2 + .1 * random.random()); L0.append(rofi('a', q([(x, y), m, (x1, y1)]), lambda u: r * (.55 - .25 * u), 6, 5))
    return sameina(nafn, L0)
aedar('slagaedar', -.42, .075, 0, 1); aedar('blaaedar', -.5, .1, .2, 2)
sameina('stokkbond', [rofi('b', [(s * 2.2, -1.5, -.35), (s * 2.7, -1.68, -.3), (s * 3.4, -1.6, -.28), (s * 4.0, -1.35, -.3)], .13, 14) for s in (1, -1)])
bpy.ops.export_scene.gltf(filepath=UT + '/kven.glb', export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=False); print('BUID kven', sum(len(o.data.polygons) for o in D.objects), [(o.name, len(o.data.polygons)) for o in D.objects])

# ---------- Heil líffæri fyrir líkamann ----------
for o in list(D.objects):
    if o.name != 'stokkbond': D.objects.remove(o)
for v in D.objects['stokkbond'].data.vertices: v.co.z += .28
random.seed(8)
leg = svid('leg', legform, (-3.3, -7.9, -1.6), (3.3, .4, 1.6), .06, 14000); fraga(leg, [(.03, 1.3)], 14000)
svid('leggong', frad(gongutan, gonginnan, lambda X, Y, Z: legform(X, Y, Z) - E), (-2.3, -15.1, -1.4), (2.3, -5.5, 1.4), .07, 12000)
leid = svid('eggjaleidarar', frad(rorut, rorinni, lambda X, Y, Z: legform(X, Y, Z) - E, lambda X, Y, Z: (ENDI - .74 - leidari(X[..., 0], Y[..., 0])[1])[..., None] + Z * 0), (-9.3, -3.0, -1.1), (9.3, 2.1, 1.1), .06, 16000)
kog = baedi('kogur', kogurform, (5.9, -4.2, -1.7), (9.7, -.2, 1.4), .05, 7000, False)
stk = baedi('eggjastokkar', stokkur, (3.5, -2.8, -1.1), (7.4, -.3, 1.1), .05, 7000, False)
aedanet('legaedar', leg, [((s * 1.2, -5.6, .3 * k), (s * .1, 1, .2 * k)) for s in (-1, 1) for k in (-1, 1)] + [((s * 2.2, -1.8, .3), (-s * .6, -.5, .4)) for s in (-1, 1)], .06, .17, 26, 3)
aedanet('stokkaedar', stk, [((s * 4.4, -1.5, .3), (s, .2, .3)) for s in (-1, 1)] + [((s * 4.4, -1.5, -.3), (s, .2, -.3)) for s in (-1, 1)], .035, .09, 20, 3)
vista(UT + '/kona.glb')
