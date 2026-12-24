# Innri kynfæri konu. Mótað hér frá grunni eftir lýsingu bókarinnar og mældum hlutföllum. Heila útlitið er eigin uppsetning: leiðarar og stokkar halla út og eru ekki spegilmynd, æðarnar liggja í bogum.
# kven.glb: heil líffæri og sömu líffæri skorin í miðju, í sömu hnitum. kona.glb: heil líffæri fyrir líkamann, gisnara net.
# Stærðir: snípbolur 2,5 cm, armar og forgarðsklumbur 5,2 cm (Longhurst o.fl. 2023).
# blender -b -P scripts/build-kven.py -- likon
# Eining er 1 cm. Botn legs efst í y = 0, leggangaop í y = -14,8. z vísar að áhorfanda og skorið er í z = 0.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mota import *
import mota
from halli import beygja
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

LEG = spegla([(.7, .36), (1.4, .1), (2.05, -.4), (2.48, -1.15), (2.58, -1.95), (2.36, -2.8), (1.9, -3.65), (1.42, -4.45), (1.18, -5.2), (1.2, -5.9), (1.28, -6.6), (1.18, -7.1), (.8, -7.42)], (0, .45), (0, -7.52))
HOL = spegla([(.7, -1.36), (1.28, -1.28), (1.5, -1.22), (1.36, -1.5), (.98, -2.1), (.6, -2.95), (.31, -3.8), (.13, -4.45), (.085, -4.8), (.16, -5.3), (.235, -6.0), (.18, -6.75), (.1, -7.2), (.13, -7.7)], (0, -1.42), (0, -7.75))
UTAN = spegla([(1.2, -5.95), (1.6, -6.05), (1.86, -6.6), (1.86, -7.4), (1.7, -8.4), (1.54, -9.8), (1.46, -11.4), (1.36, -13), (1.2, -14.2), (1.08, -14.8), (1.05, -15.8)], (0, -5.9), (0, -16.2))
INNAN = spegla([(1.32, -6.22), (1.54, -6.42), (1.58, -6.95), (1.5, -7.6), (1.36, -8.5), (1.22, -9.9), (1.15, -11.5), (1.05, -13), (.88, -14.1), (.74, -14.8), (.72, -15.9)], (0, -6.2), (0, -16.4))

# ---------- Eggjaleiðari: miðlína í þrívídd, upp og yfir eggjastokkinn ----------
LEID = [(1.42, -1.2, 0), (1.85, -1.1, 0), (2.35, -1.02, 0), (3.2, -1.0, -.1), (4.1, -.85, -.25), (5.0, -.35, -.38), (5.72, .55, -.42), (5.98, 1.65, -.32), (5.62, 2.7, -.1), (4.85, 3.3, .1), (3.95, 3.35, .3), (3.25, 2.85, .4), (2.98, 2.15, .4)]
def ferill3(P, n): return np.concatenate([ferill([p[:2] for p in P], n), ferill([(p[2], 0) for p in P], n)[:, :1]], 1)
ML = ferill3(LEID, 14); ML[:, :2] += .05 * np.sin(np.arange(len(ML)) * .33)[:, None] * np.clip((np.arange(len(ML)) - 50) / 40, 0, 1)[:, None]
SL = np.concatenate([[0], np.cumsum(np.linalg.norm(ML[1:] - ML[:-1], axis=1))]); ENDI = float(SL[-1])
ein = lambda v: v / np.linalg.norm(v, axis=-1, keepdims=True)
TL = ein(np.gradient(ML, axis=0)); NL = ein(np.array([0, 0, 1.]) - TL * TL[:, 2:3]); BL = np.cross(TL, NL)  # NL snýr að áhorfanda
print('LEID', [[round(float(c), 2) for c in ML[i]] for i in range(0, len(ML), 14)], 'lengd', round(ENDI, 1))
gy = lambda s: bland([(0, .24), (1.4, .24), (3.4, .27), (5, .36), (7, .46), (9, .5), (ENDI - 1, .5), (ENDI, .72)], s)
gi = lambda s: bland([(0, .06), (1.4, .075), (3.2, .1), (4.8, .2), (7, .32), (9, .36), (ENDI - 1, .38), (ENDI, .6)], s)
def ror(nafn, geisli, a0, a1, m, s0=0., s1=1e9, inn=False):
    """Rör eða hálft rör eftir miðlínunni, báðum megin."""
    v, f = [], []; I = [i for i in range(len(ML)) if s0 <= SL[i] <= s1]
    for s in (1, -1):
        b0 = len(v)
        for i in I:
            for j in range(m + 1): a = a0 + (a1 - a0) * j / m; p = ML[i] + (BL[i] * math.cos(a) + NL[i] * math.sin(a)) * geisli(SL[i], a); v.append((s * p[0], p[1], p[2]))
        for i in range(len(I) - 1):
            for j in range(m): q = (b0 + i * (m + 1) + j, b0 + i * (m + 1) + j + 1, b0 + (i + 1) * (m + 1) + j + 1, b0 + (i + 1) * (m + 1) + j); f.append(q if (s > 0) == inn else q[::-1])
    return net(nafn, v, f)
def rond(nafn, s0, s1):
    """Skurðfletir beggja vegna við opna rörið."""
    v, f = [], []; I = [i for i in range(len(ML)) if s0 <= SL[i] <= s1]
    for s in (1, -1):
        for h, a in ((1, 0.), (-1, math.pi)):
            b0 = len(v)
            for i in I:
                for g in (gin(SL[i], a), gut(SL[i], a)): p = ML[i] + BL[i] * h * g; v.append((s * p[0], p[1], p[2]))
            for i in range(len(I) - 1): q = (b0 + 2 * i, b0 + 2 * i + 1, b0 + 2 * i + 3, b0 + 2 * i + 2); f.append(q if s * h < 0 else q[::-1])
    return net(nafn, v, f)
gut = lambda s, a: float(gy(s)) * (1 + .035 * math.sin(s * 5.1) + .02 * math.sin(s * 11 + a * 2))
def gin(s, a): A = .32 * float(stig(3.6, 6.4, s)); return float(gi(s)) * (1 - A * (.5 + .5 * math.sin(a * 11 + .8 * math.sin(s * 1.7))) * (.75 + .25 * math.sin(s * 3.1)))
def leidari(X, Y, Z, fra=0, skref=2):
    """Fjarlægð frá miðlínu og lengd eftir henni."""
    x = np.abs(X); d = np.full(np.broadcast(X, Y, Z).shape, 1e9); s = np.zeros(d.shape); K = list(range(fra, len(ML), skref)); K += [len(ML) - 1] * (K[-1] != len(ML) - 1)
    for i, j in zip(K, K[1:]):
        a, b = ML[i], ML[j]; e = b - a; l = e @ e; t = np.clip(((x - a[0]) * e[0] + (Y - a[1]) * e[1] + (Z - a[2]) * e[2]) / l, 0, 1); n = (x - a[0] - e[0] * t) ** 2 + (Y - a[1] - e[1] * t) ** 2 + (Z - a[2] - e[2] * t) ** 2; m = n < d
        d = np.where(m, n, d); s = np.where(m, SL[i] + t * math.sqrt(l), s)
    return np.sqrt(d), s

def bolur(P, q):
    """Ávalt form úr útlínu: sporaskja í hverju þversniði og því engin brún þar sem miðlínan er. q er dýpt á móti breidd."""
    H = P[P[:, 0] > -1e-6]; H = H[np.argsort(H[:, 1])]; T = np.linspace(H[0, 1], H[-1, 1], 400); W = np.interp(T, H[:, 1], H[:, 0]) ** 2; W = np.convolve(np.pad(W, 4, mode='edge'), np.ones(9) / 9, 'valid'); W[0] = W[-1] = 0; G = np.gradient(W, T)
    def f(X, Y, Z):
        y = np.clip(Y, T[0], T[-1]); w = np.interp(y, T, W); g = np.interp(y, T, G); ut = np.abs(Y - y); F = X ** 2 + (Z / q) ** 2 - w; return F / np.sqrt(4 * X ** 2 + 4 * Z ** 2 / q ** 4 + g ** 2 + .25) + ut
    return f
LEGB = bolur(LEG, .78); GONGB = bolur(UTAN, .66)
def legform(X, Y, Z):
    A = np.abs(X); k = np.sqrt(np.maximum(0, A - 2.35) ** 2 + (Y + 1.02 + .12 * np.maximum(0, 2.35 - A)) ** 2 + Z ** 2) - .27; return smin(LEGB(X, Y, Z), k, .55)
def holform(X, Y, Z):
    x, y = X[..., 0], Y[..., 0]; s = fjarl(x, y, HOL); R = bland([(-1, .7), (-2.4, .6), (-3.8, .3), (-4.8, .09), (-6, .22), (-7.2, .1)], y)
    # Fellingar í leghálsgöngum ganga skáhallt út frá miðju.
    f = bolga(s, Z, R, np.where(y > -4.5, .5, .95)); f = f + (.028 * stig(-4.9, -5.3, y) * (.5 + .5 * np.sin((y - np.abs(x) * 1.1) * 26)))[..., None]
    A = np.abs(X); d = np.sqrt((Y - np.interp(A, [1.42, 1.85, 2.35, 2.9], [-1.2, -1.1, -1.02, -1.0])) ** 2 + Z ** 2); return np.minimum(f, np.where(A > 1.3, d - .065, 9))
def slimform(X, Y, Z):
    # Legslíman er þykkust í botninum og endar við leghálsinn.
    x, y = X[..., 0], Y[..., 0]; th = .33 * stig(-4.75, -3.2, y) * (1 - .75 * stig(1.05, 1.6, np.abs(x))) + .012; return bolga(fjarl(x, y, HOL) - th, Z, np.full(y.shape, .9), .62)
RG = lambda y: bland([(-6, 1.7), (-8, 1.6), (-12, 1.35), (-15, 1.0)], y)
def gongutan(X, Y, Z): return np.maximum(GONGB(X, Y, Z), -14.8 - Y)
def gonginnan(X, Y, Z):
    x, y = X[..., 0], Y[..., 0]; n = np.sin(x * 2.1 + 1.3 * np.sin(y * 1.1)) * .5; rif = (.5 + .5 * np.sin((y + n * .3) * 7.6)) ** 1.6 * (.65 + .35 * np.sin(x * 4.6 + y * 1.9)); A = stig(-7.7, -8.6, y) * (1 - .5 * stig(-13.4, -14.6, y)) * (1 - stig(.95, 1.4, np.abs(x)))
    return bolga(fjarl(x, y, INNAN), Z, RG(y) * .86, .56) + (A * rif * .16)[..., None]

# ---------- Eggjastokkur með eggbúum ----------
OX, OY, OH = 4.3, 1.15, 1.66; oc, os_ = math.cos(OH), math.sin(OH)
o2h = lambda a, b: (OX + a * oc - b * os_, OY + a * os_ + b * oc)
# (langs, þvers, dýpt, geisli, veggur): frumeggbú yst, stærri með holi, eitt þroskað við yfirborðið
BU = [(-1.1, .3, -.05, .1, .04), (-.75, .52, -.02, .13, .05), (-.25, .62, -.05, .17, .055), (.8, -.42, -.04, .22, .06), (-1.1, -.15, -.04, .14, .05), (.25, -.62, -.03, .13, .045), (-.35, -.6, -.03, .11, .04)]
THR = (.72, .42, 0, .43, .07); GUL = (-.35, -.05, -.06, .4)
def kula(X, Y, Z, s, a, b, z, r): x, y = o2h(a, b); return np.sqrt((X - s * x) ** 2 + (Y - y) ** 2 + (Z - z) ** 2) - r
def stokkur(s, X, Y, Z):
    x = s * X - OX; y = Y - OY; a = x * oc + y * os_; b = -x * os_ + y * oc; w = .92 * (1 - .1 * a); f = (np.sqrt((a / 1.55) ** 2 + (b / w) ** 2 + (Z / .82) ** 2) - 1) * .8
    hr = .03 * np.sin(a * 9 + 2 * np.sin(Z * 5)) * np.sin(b * 8 + Z * 7 + a * 2) + .055 * np.sin(a * 5.3 + 1.7 * np.sin(b * 3.1)) * np.sin(b * 6.1 + 2 * np.sin(Z * 4) + a) ; return smin(f + hr, kula(X, Y, Z, s, *THR[:3], .4), .25)

# ---------- Kögur: blöð sem breiða úr sér frá opi trektarinnar ----------
def fingur(s):
    e, t, m, z = ML[-1], TL[-1], BL[-1], NL[-1]; u = []; n = 17
    for i in range(n):
        w = i / n * 2 * math.pi + .1; r = m * math.cos(w) + z * math.sin(w); l = .7 + .55 * random.random(); sv = random.random() * 6; hall = np.array([.3, -.1, 0])  # hallast að eggjastokknum
        P = [e - t * .5 + r * .42, e + r * .62, e + t * .32 * l + r * (.86 + .1 * l), e + t * .74 * l + r * (1.0 + .12 * math.sin(sv)) + hall * .4, e + t * 1.12 * l + r * (.95 + .2 * math.sin(sv + 1)) + hall]
        hlid = np.cross(t, r); u.append((ferill3([tuple(p) for p in P], 6) * np.array([s, 1, 1]), hlid * np.array([s, 1, 1]), .5 + .5 * random.random()))
    return u
FG = {s: fingur(s) for s in (1, -1)}
def kogurform(s, X, Y, Z):
    d, q = leidari(X, Y, Z, 126, 3); f = np.maximum(np.maximum(d - gy(q), gi(q) - d), ENDI - 1.0 - q); e, t = ML[-1], TL[-1]; f = np.maximum(f, (s * X - e[0]) * t[0] + (Y - e[1]) * t[1] + (Z - e[2]) * t[2]); f = np.where(s * X > 0, f, 9)
    for P, h, k in FG[s]:
        n = len(P) - 1
        for i in range(n):
            a, b = P[i], P[i + 1]; e = b - a; l = e @ e; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1] + (Z - a[2]) * e[2]) / l, 0, 1); v = (i + t) / n; qx, qy, qz = X - a[0] - e[0] * t, Y - a[1] - e[1] * t, Z - a[2] - e[2] * t
            hl = qx * h[0] + qy * h[1] + qz * h[2]; r2 = qx * qx + qy * qy + qz * qz; br = (.2 + .1 * k) * (1 - .55 * v ** 2) * (1 + .2 * np.sin(v * 17 + k * 9)); th = .085 * (1 - .35 * v)
            f = smin(f, (np.sqrt((hl / br) ** 2 + np.maximum(0, r2 - hl * hl) / th ** 2) - 1) * th * 1.3, .05)
    return f

# ---------- Net ----------
def skipta(o, nafn, as_=2):
    """Sker burt allt handan við núll á ás as_ (2: framhlutinn, 0: vinstri helmingur konunnar). Skurðflöturinn verður sérstakt net svo hann fái annan lit."""
    p, q = (as_ + 1) % 3, (as_ + 2) % 3; no = [0, 0, 0]; no[as_] = 1
    bm = bmesh.new(); bm.from_mesh(o.data); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-5, plane_co=(0, 0, 0), plane_no=no, clear_outer=True)
    e = [x for x in r['geom_cut'] if isinstance(x, bmesh.types.BMEdge) and x.is_boundary]; F = bmesh.ops.triangle_fill(bm, edges=e, use_beauty=True); v, f, k = [], [], {}; G = [x for x in F['geom'] if isinstance(x, bmesh.types.BMFace)]
    for x in G:
        t = []
        for y in x.verts:
            if y not in k: k[y] = len(v); c = list(y.co); c[as_] = 0.; v.append(tuple(c))
            t.append(k[y])
        a, b, c = [v[i] for i in t]; f.append(t if (b[p] - a[p]) * (c[q] - a[q]) - (b[q] - a[q]) * (c[p] - a[p]) > 0 else t[::-1])
    bmesh.ops.delete(bm, geom=G, context='FACES_ONLY'); o.name = nafn; bm.to_mesh(o.data); bm.free(); o.data.update()
    for x in o.data.polygons: x.use_smooth = True
    return net(nafn + '_flotur', v, f)
def halft(nafn, f, mn, mx, h, hyrn): return skipta(svid(nafn, f, mn, (*mx[:2], .2), h, hyrn), nafn)
hlid = lambda nafn, f, mn, mx, h, hyrn: skipta(svid(nafn, f, mn, (.2, *mx[1:]), h, hyrn), nafn, 0)
frad = lambda f, *g: (lambda X, Y, Z: np.maximum.reduce([f(X, Y, Z)] + [-k(X, Y, Z) for k in g]))
E = .012
halft('leg', frad(legform, slimform, holform), (-3.3, -7.9, -2.3), (3.3, .8, 0), .04, 34000)
halft('slima', frad(slimform, holform), (-2.1, -5.4, -1), (2.1, -.7, 0), .028, 20000)
halft('leggong', frad(gongutan, gonginnan, lambda X, Y, Z: legform(X, Y, Z) - E), (-2.3, -15.1, -1.4), (2.3, -5.5, 0), .04, 44000)
SB = 1.02; SE = ENDI - .9
ror('leidarar', gut, math.pi, 2 * math.pi, 18, SB, SE); o = ror('leidarar_inn', gin, math.pi, 2 * math.pi, 44, SB, SE, True); rond('leidarar_flotur', SB, SE)
ror('leidarar_heilir', gut, 0, 2 * math.pi, 30, .75, SE)
def baedi(nafn, f, mn, mx, h, hyrn, skorid=True):
    u = []
    for s in (1, -1):
        a, b = sorted((s * mn[0], s * mx[0])); u.append(svid(nafn + str(s), lambda X, Y, Z: f(s, X, Y, Z), (a, mn[1], mn[2]), (b, mx[1], .45 if skorid else mx[2]), h, hyrn))
    return sameina(nafn, u)
hol = lambda s, X, Y, Z: np.minimum.reduce([kula(X, Y, Z, s, *q[:4]) for q in BU + [THR]] + [kula(X, Y, Z, s, *GUL)])
skipta(baedi('stokkur', lambda s, X, Y, Z: np.maximum(stokkur(s, X, Y, Z), -hol(s, X, Y, Z)), (2.8, -.8, -1.1), (5.7, 3.1, 0), .032, 12000), 'stokkur')
skipta(baedi('eggbu', lambda s, X, Y, Z: np.minimum.reduce([np.maximum(kula(X, Y, Z, s, *q[:4]), -kula(X, Y, Z, s, *q[:3], q[3] - q[4])) for q in BU + [THR]]), (2.8, -.8, -.7), (5.7, 3.1, 0), .02, 9000), 'eggbu')
def gulbu(s, X, Y, Z): x, y = o2h(GUL[0], GUL[1]); a = np.arctan2(Y - y, s * X - x); return kula(X, Y, Z, s, *GUL), kula(X, Y, Z, s, *GUL[:3], .17) + .05 * np.sin(a * 7)
skipta(baedi('gulbu', lambda s, X, Y, Z: np.maximum(gulbu(s, X, Y, Z)[0], -gulbu(s, X, Y, Z)[1]), (3.6, .1, -.7), (5.1, 1.6, 0), .02, 3000), 'gulbu')
KG = ((1.2, -.2, -1.1), (4.9, 3.9, 1.9))
baedi('kogur', kogurform, *KG, .034, 30000, False)

# ---------- Heil líffæri, æðar og snípur ----------
def heilt(h, n):
    leg = svid('leg_heilt', legform, (-3.6, -7.9, -2.4), (3.6, .9, 2.4), h, n)
    svid('leggong_heil', frad(lambda X, Y, Z: gongutan(X, Y, Z) + .03 * np.sin(Y * 5 + np.sin(X * 3)) * stig(-7, -8.5, Y), gonginnan), (-2.3, -15.1, -1.5), (2.3, -5.5, 1.5), h, n)
    return leg, baedi('stokkur_heill', stokkur, (2.8, -.8, -1.2), (5.7, 3.1, 1.2), h, n, False)
leg, stk = heilt(.05, 26000)
def hylki(X, Y, Z, P):
    """Mjúk samsetning kúluhylkja með breytilegum geisla: (x, y, z, r)."""
    f = np.full(X.shape, 9.)
    for (*a, ra), (*b, rb) in zip(P, P[1:]):
        a, b = np.array(a), np.array(b); e = b - a; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1] + (Z - a[2]) * e[2]) / (e @ e), 0, 1); f = smin(f, np.sqrt((X - a[0] - e[0] * t) ** 2 + (Y - a[1] - e[1] * t) ** 2 + (Z - a[2] - e[2] * t) ** 2) - (ra + (rb - ra) * t * t * (3 - 2 * t)), .12)
    return f
ARMUR = [(0, -13.2, 2.2, .4), (.8, -13.3, 2.0, .43), (2.0, -13.8, 1.35, .4), (3.1, -14.5, .5, .32), (4.0, -15.3, -.4, .16)]
BOLUR = [(0, -13.2, 2.2, .42), (0, -13.05, 2.75, .45), (0, -13.6, 3.1, .43), (0, -14.4, 2.9, .33), (0, -14.62, 2.8, .3)]
KLUMBA = [(.22, -13.95, 1.95, .16), (.85, -14.1, 1.5, .32), (1.5, -14.7, .8, .5), (1.7, -15.5, .3, .54), (1.4, -16.2, -.05, .42), (1.05, -16.5, -.15, .22)]
svid('snipur', lambda X, Y, Z: smin(hylki(np.abs(X), Y, Z, ARMUR), hylki(X, Y, Z, BOLUR), .2), (-4.7, -16, -1.3), (4.7, -12.3, 3.8), .045, 14000)
svid('klumbur', lambda X, Y, Z: hylki(np.abs(X), Y, Z, KLUMBA), (-2.6, -17.1, -1), (2.6, -13.5, 2.4), .045, 8000)

# ---------- Miðjusnið, séð frá hlið ----------
hlid('leg_h', frad(legform, slimform, holform), (-3.6, -7.9, -2.4), (0, .9, 2.4), .04, 22000)
hlid('slima_h', frad(slimform, holform), (-2.1, -5.4, -1.2), (0, -.7, 1.2), .026, 9000)
hlid('leggong_h', frad(gongutan, gonginnan, lambda X, Y, Z: legform(X, Y, Z) - E), (-2.3, -15.1, -1.5), (0, -5.5, 1.5), .04, 24000)
hlid('snipur_h', lambda X, Y, Z: smin(hylki(np.abs(X), Y, Z, ARMUR), hylki(X, Y, Z, BOLUR), .2), (-4.7, -16, -1.3), (0, -12.3, 3.8), .045, 8000)
# Nágrannarnir eru mótaðir beint í líkamsstöðu og beygjast ekki með.
def kulubolur(X, Y, Z, m, r, snu=0.):
    y, z = Y - m[1], Z - m[2]; c, s = math.cos(snu), math.sin(snu); y, z = y * c - z * s, y * s + z * c; return (np.sqrt((X / r[0]) ** 2 + (y / r[1]) ** 2 + (z / r[2]) ** 2) - 1) * min(r)
RAS = [(0, -10.2, 2.2, .36), (0, -11.6, 1.75, .34), (0, -13.2, 1.5, .33), (0, -14.6, 1.45, .32)]
blut = lambda X, Y, Z: smin(kulubolur(X, Y, Z, (0, -8.75, 3.55), (2.7, 1.4, 2.35), -.16), hylki(X, Y, Z, RAS), .5)
binn = lambda X, Y, Z: smin(kulubolur(X, Y, Z, (0, -8.75, 3.55), (2.32, 1.02, 1.97), -.16) + .03 * np.sin(Y * 7 + X * 3) * np.sin(Z * 6), hylki(X, Y, Z, [(x, y - (i == 3) * .6, z, .085) for i, (x, y, z, r) in enumerate(RAS)]), .35)
hlid('bladra_h', lambda X, Y, Z: np.maximum(np.maximum(blut(X, Y, Z), -binn(X, Y, Z)), -14.7 - Y), (-3, -14.9, .8), (0, -7, 6.4), .04, 18000)
TH = [(0, -15.6, -3.3, .75), (0, -14.4, -2.85, .78), (0, -12.7, -2.35, .85), (0, -11.2, -3.2, 1.2), (0, -9.2, -4.3, 1.4), (0, -6.8, -5.2, 1.3), (0, -4.2, -5.4, 1.15), (0, -2.2, -4.9, 1.1), (0, -1.2, -4.6, 1.1)]
TH = [(0, y, z, float(np.interp(i / 6, range(len(TH)), [p[3] for p in TH]))) for i, (y, z) in enumerate(ferill([p[1:3] for p in TH], 6))]
thinn = lambda X, Y, Z: hylki(X, Y, Z, [(x, y - (i == 0) * .8, z, r - float(np.interp(i / 6, [0, 1, 2, 3, 9], [.62, .62, .5, .32, .28]))) for i, (x, y, z, r) in enumerate(TH)]) + .05 * np.sin(Y * 3.1 + Z)
hlid('endatharmur_h', lambda X, Y, Z: np.maximum(np.maximum(np.maximum(hylki(X, Y, Z, TH), -thinn(X, Y, Z)), -15.4 - Y), Y + 1.6), (-1.8, -15.7, -7), (0, -1.4, -1.2), .045, 20000)
hlid('sambryskja_h', lambda X, Y, Z: kulubolur(X, Y, Z, (0, -11.4, 4.75), (1.9, 1.95, .8), .45), (-2.2, -13.8, 3), (0, -9, 6.6), .06, 5000)

def yfirbord(o): T = tre(o); return lambda p, r: (lambda c, n: c + n * r)(*T.find_nearest(Vector(p))[:2])
def aedar(nafn, frae, r, hlidrun):
    """Stofnar beggja vegna, fyrir skorna líkanið."""
    random.seed(frae); L0, h = [], hlidrun; K = yfirbord(leg)
    for s in (1, -1):
        q = lambda P, d=0: [(s * x, y, z) for x, y, z in P]
        # Legæð kemur inn við leghálsinn og hlykkjast upp með hlið legsins að eggjaleiðaranum.
        LA = [(5.6, -2.6 - h, -.9), (4.3, -4.2 - h, -.7), (2.9, -5.25 - h, -.45), (1.75, -5.3 - h, -.25)]
        for i in range(24): y = -4.9 + i * .155; c = K((s * 4, y, -.12), r * .9); LA.append((abs(c.x) + h * .55 + .09 * math.sin(i * 1.45 + h * 9), y, -.14 - h * .5 + .1 * math.cos(i * 1.45)))
        LA += [(2.95, -1.42 - h * .5, -.2), (3.7, -1.3 - h * .5, -.3), (4.6, -.95 - h * .5, -.4)]; L0.append(rofi('a', q(LA), lambda u: r * (1 - .45 * u) * min(1, .5 + u * 60), 9, 4))
        # Eggjastokksæð kemur að ofan og utan, með hlykkjum til stokksins og leiðarans.
        ES = [(7.4 + h, 4.6, -1.1), (7.0 + h, 3.2, -1.0), (6.75 + h, 1.8, -.95), (6.3 + h, .6, -.9), (5.6 + h * .5, -.1, -.75), (4.9, -.5 - h * .6, -.55), (4.6, -.95 - h * .5, -.4)]; ES = [tuple(p) for p in ferill3(ES, 5)]; ES = [(x + .1 * math.sin(i * 1.3), y, z + .08 * math.cos(i * 1.3)) for i, (x, y, z) in enumerate(ES)]; L0.append(rofi('a', q(ES), lambda u: r * .85 * min(1, .15 + u * 10), 8, 3))
        for i in range(13):
            a = ES[6 + int(i * 1.7)]; b = ML[int(40 + (13 - i) * 6)] if i % 2 else np.array([4.95 + .25 * random.random(), .1 + (13 - i) * .15, -.35]); m = [(a[k] + b[k]) / 2 + .22 * (random.random() - .5) for k in range(3)]; m2 = [(m[k] + b[k]) / 2 + .16 * (random.random() - .5) for k in range(3)]; L0.append(rofi('a', q([a, m, m2, tuple(b)]), lambda u: r * (.45 - .2 * u), 6, 6))
    return sameina(nafn, L0)
aedar('slagaedar', 1, .1, 0); aedar('blaaedar', 2, .125, .26)

# ---------- Heila útlitið ----------
HALLUR = {1: (math.radians(-20), math.radians(16), .93), -1: (math.radians(-31), math.radians(26), .9)}   # niður og út, aftur, stærð. Hliðarnar eru ekki eins
def utstada(P):
    """Leiðari og stokkur sveigja út og aftur frá legshorninu. Ekkert breytist næst leginu."""
    P = np.asarray(P, float).copy()
    for s, (a, b, k) in HALLUR.items():
        m = s * P[:, 0] > 2.3; x, y, z = s * P[m, 0] - 2.4, P[m, 1] + 1.05, P[m, 2]; w = stig(2.3, 3.3, x + 2.4); a_, b_, k_ = a * w, b * w, 1 + (k - 1) * w
        x1, y1 = x * np.cos(a_) - y * np.sin(a_), x * np.sin(a_) + y * np.cos(a_); x2, z2 = x1 * np.cos(b_) + z * np.sin(b_), z * np.cos(b_) - x1 * np.sin(b_); P[m] = np.stack([s * (x2 * k_ + 2.4), y1 * k_ - 1.05, z2 * k_], 1)
    return P
def faera(o, f):
    n = len(o.data.vertices); c = np.empty(n * 3, np.float32); o.data.vertices.foreach_get('co', c); o.data.vertices.foreach_set('co', f(c.reshape(-1, 3)).astype(np.float32).ravel()); o.data.update(); return o
def bogaaedar(nafn, K, r, frae, bil_, hl=1., s_=(1, -1)):
    """Bogaæðar: hver grein fer þvert yfir legið frá hliðinni og þynnist að miðju, bæði framan og aftan á."""
    random.seed(frae); L0 = []
    for s in s_:
        for m, fi in enumerate((-62, -28, 8, 44) if s > 0 else (-48, -10, 30, 64)):   # greinar yfir hvelfinguna
            fi = math.radians(fi); lengd = random.uniform(.7, 1.02); fas = random.random() * 6; pt = []
            for j in range(13): w = .12 + j / 12 * lengd * 1.4; b = .1 * math.sin(j * 1.3 + fas); pt.append(tuple(K((s * 3 * math.cos(w), -1.15 + 2.9 * math.sin(w) * math.cos(fi + b * .6), 3 * math.sin(w) * math.sin(fi + b * .6)), r * .3)))
            L0.append(rofi('a', pt, lambda u: r * (1 - .68 * u), 7, 4))
            for k in (4, 7, 9): a, b = Vector(pt[k]), Vector(pt[k + 1]); t = (b - a).normalized(); n = Vector(K(pt[k], 1.)) - Vector(K(pt[k], 0.)); h = n.cross(t) * (1 if (k + m) % 2 else -1); L0.append(rofi('a', [tuple(K(tuple(a + t * .16 * e + h * (.13 * e + .012 * e * e)), r * .12)) for e in range(5)], lambda u: r * (.5 - .3 * u), 6, 4))
        for fr in (1, -1):
            for i, y0 in enumerate(bil_):
                y = y0 + (.1 if s > 0 else -.12) + random.uniform(-.07, .07); lengd = random.uniform(.6, .92); pt = []; fas = random.random() * 6
                for j in range(12):
                    u = j / 11 * lengd; w = u * math.pi / 2; x = 3 * math.cos(w); z = fr * 3 * math.sin(w); yy = y + .28 * math.sin(u * 2.4) * (1 if y > -3 else .5) + .035 * math.sin(j * 1.9 + fas); pt.append(tuple(K((s * x, yy, z), r * .18 * (1 - u))))
                L0.append(rofi('a', pt, lambda u: r * (1 - .72 * u), 7, 4))
                for g in range(2):   # stuttar hliðargreinar
                    k = 3 + g * 4 + random.randrange(2); a, b = Vector(pt[k]), Vector(pt[k + 1]); t = (b - a).normalized(); upp = 1 if (i + g) % 2 else -1; gr = [tuple(K(tuple(a + t * .17 * e + Vector((0, upp * (.13 * e + .012 * e * e), 0))), r * .1)) for e in range(5)]; L0.append(rofi('a', gr, lambda u: r * (.5 - .3 * u), 6, 4))
    return sameina(nafn, L0)
def hlidaraedar(nafn, K, r, h, frae):
    """Legæð upp með hliðinni og grein með leiðaranum, dregin sem ein samfelld æð."""
    random.seed(frae); L0 = []
    for s in (1, -1):
        f = 1.9 if s > 0 else 2.6; LA = [(3.9, -6.6 - h, -1.0), (3.0, -6.1 - h, -.75), (2.1, -5.7 - h, -.45)]
        for i in range(34): y = -5.35 + i * .118; c = K((s * 4, y, -.1), r * .8); LA.append((abs(c.x) + h * .5 + .07 * math.sin(i * f * .62 + h * 7), y, -.12 - h * .55 + .08 * math.cos(i * f * .62)))
        L0.append(rofi('a', [(s * x, y, z) for x, y, z in LA], lambda u: r * (1 - .4 * u) * min(1, .4 + u * 40), 9, 4))
        BR = [(2.55, -1.35 - h * .5, -.3), (3.2, -1.42 - h * .5, -.42), (4.0, -1.3 - h * .4, -.6), (4.9, -.85 - h * .3, -.75), (5.55, -.1, -.8), (5.75, .8 - h, -.75), (5.5, 1.7 - h, -.55)]; L0.append(rofi('a', [(s * x, y, z) for x, y, z in BR], lambda u: r * (.62 - .4 * u), 7, 6))
        for x, y in ((3.9, -.55), (4.5, -.2), (4.95, .6), (4.9, 1.5)): b = min(BR, key=lambda p: (p[0] - x) ** 2 + (p[1] - y) ** 2); L0.append(rofi('a', [(s * b[0], b[1], b[2]), (s * (b[0] * .5 + x * .5), (b[1] + y) / 2 + .08, -.62), (s * x, y, -.42)], lambda u: r * (.34 - .16 * u), 6, 5))
    return sameina(nafn, L0)
YB = [-1.35, -1.95, -2.55, -3.2, -3.95]
K = yfirbord(leg); sameina('slagaedar_net', [hlidaraedar('h', K, .095, 0, 3), bogaaedar('b', K, .058, 4, YB)]); sameina('blaaedar_net', [hlidaraedar('h', K, .115, .24, 5), bogaaedar('b', K, .05, 6, [-1.68, -2.9, -4.35])])
o = breyta(afrit(D.objects['kogur'], 'kogur_ut'), 'DECIMATE', ratio=.6)
sameina('stokkbond', [rofi('b', [(s * 2.3, -1.45, -.35), (s * 3.0, -1.35, -.32), (s * 3.75, -.9, -.2), (s * 4.25, -.25, -.05)], .15, 14) for s in (1, -1)])
afrit(D.objects['stokkbond'], 'stokkbond_ut')
for x in ('leidarar', 'stokkur'): o = afrit(D.objects[{'leidarar': 'leidarar_heilir', 'stokkur': 'stokkur_heill'}[x]], x + '_hlid')   # hliðarsýnin notar óhreyfðu stöðuna, annars hverfa þeir bak við legið
for x in ('kogur_ut', 'stokkbond_ut', 'leidarar_heilir', 'stokkur_heill', 'slagaedar_net', 'blaaedar_net'): faera(D.objects[x], utstada)
MP = [(5.75, 2.3, .2), (-2.7, 1.9, .8), (4.5, .6, .6), (-3.1, -1.3, -.1), (-4.6, 3.35, 0), (-2.8, 1.8, .8), (-4.75, 1, .35)]; print('MERKI', [[round(float(c), 2) for c in p] for p in utstada(MP)])
bpy.ops.export_scene.gltf(filepath=UT + '/kven.glb', export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=False); print('BUID kven', sum(len(o.data.polygons) for o in D.objects), [(o.name, len(o.data.polygons)) for o in D.objects])

# ---------- Heil líffæri fyrir líkamann ----------
HALDA = {'stokkbond': 'stokkbond', 'leidarar_heilir': 'eggjaleidarar'}   # leiðararnir eru þegar færðir út
for o in list(D.objects):
    if o.name not in HALDA: D.objects.remove(o)
for a, b in HALDA.items(): D.objects[a].name = b
random.seed(8); leg, stk = heilt(.075, 11000)
for a, b in (('leg_heilt', 'leg'), ('leggong_heil', 'leggong'), ('stokkur_heill', 'eggjastokkar')): D.objects[a].name = b
baedi('kogur', kogurform, *KG, .055, 8000, False)
K = yfirbord(leg); bogaaedar('legaedar', K, .06, 4, YB)
aedanet('stokkaedar', stk, [((s * 4.5, -.3, .3 * k), (0, 1, .1)) for s in (-1, 1) for k in (-1, 1)], .035, .1, 20, 3)
for o in D.objects: faera(o, beygja if o.name == 'eggjaleidarar' else lambda P: beygja(utstada(P)))
vista(UT + '/kona.glb')
