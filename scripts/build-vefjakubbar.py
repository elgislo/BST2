# Vefjasýni í kubbum: fita, brjósk, bein, vöðvar, liður, barki og magaveggur. Eftir töflum 4.3 til 4.5 og mynd 4.3 í bókinni. Beinið er eigin uppsetning.
# blender -b -P scripts/build-vefjakubbar.py -- likon
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
hreint(); ut = sys.argv[sys.argv.index('--') + 1]; random.seed(4); pi = math.pi
W, Y0, D_ = 2.6, 1.55, 2.3; R = random.uniform; sq = np.sqrt
def kassi(X, Y, Z, r=.06, y1=Y0, y0=-Y0): return smax(smax(np.abs(X) - W, np.maximum(Y - y1, y0 - Y), r), smax(Z, -D_ - Z, r), r)
B = ((-W - .15, -Y0 - .15, -D_ - .15), (W + .15, Y0 + .25, .15))
def ell(X, Y, Z, c, r): s = min(r); return (sq(((X - c[0]) / r[0]) ** 2 + ((Y - c[1]) / r[1]) ** 2 + ((Z - c[2]) / r[2]) ** 2) - 1) * s
def ellnet(nafn, L0, hl=2):
    """Margar sporbaugskúlur í einu neti: (miðja, geislar, snúningur um z)."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=hl, radius=1); k = C.object; V = [v.co.copy() for v in k.data.vertices]; F = [tuple(p.vertices) for p in k.data.polygons]; D_o = k; bpy.data.objects.remove(D_o); v, f = [], []
    for c, r, s in L0:
        n = len(v); M = Matrix.Rotation(s, 3, 'Z'); v += [M @ Vector((q.x * r[0], q.y * r[1], q.z * r[2])) + Vector(c) for q in V]; f += [tuple(i + n for i in p) for p in F]
    return net(nafn, v, f)
# --- fituvefur
FT = []
for _ in range(20000):
    p = (R(-W - .3, W + .3), R(-Y0 - .3, Y0 + .3), R(-D_, .35)); r = R(.42, .62)
    if all(sum((a - b) ** 2 for a, b in zip(p, q)) > ((r + s) * .8) ** 2 for q, s in FT): FT.append((p, r))
def frumur2(X, Y, Z, L0):
    d1 = np.full(X.shape, 9.); d2 = np.full(X.shape, 9.)
    for (a, b, c), r in L0: d = sq((X - a) ** 2 + (Y - b) ** 2 + (Z - c) ** 2) - r; m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); d1 = np.where(m, d, d1)
    return smax(d1 - .06, (d1 - d2) * .5 + .012, .1)
svid('fita_himna', lambda X, Y, Z: (lambda c: smax(smax(c, -(c + .055), .02), kassi(X, Y, Z), .02))(frumur2(X, Y, Z, FT)), *B, .036, 26000)
svid('fita_lipid', lambda X, Y, Z: smax(frumur2(X, Y, Z, FT) + .05, kassi(X, Y, Z) + .03, .04), *B, .055, 14000)
KJ = []
for (a, b, c), r in FT:
    if -r * .8 < c < r * .8 and abs(a) < W - .3 and abs(b) < Y0 - .2: rr = sq(max(.01, r * r - c * c)); w = R(0, 6.28); KJ.append(((a + math.cos(w) * rr * .87, b + math.sin(w) * rr * .87, .0), (.055, .13, .05), w))
ellnet('fita_kjarnar', KJ)
# --- brjósk
def bil(n, dmin, ymn, ymx, rod=False):
    L0 = []
    for _ in range(6000):
        w = random.random(); s = 'f' if w < .62 else 'h' if w < .8 else 't'; y = R(ymn, ymx); p = (R(-W + .2, W - .2), y, R(-.09, .0)) if s == 'f' else (W - .04, y, R(-D_ + .2, -.25)) if s == 'h' else (R(-W + .2, W - .2), ymx + .12, R(-D_ + .2, -.25))
        if all(sum((a - b) ** 2 for a, b in zip(p, q[0])) > dmin ** 2 for q in L0): L0.append((p, s))
        if len(L0) >= n: break
    return L0
def holur(L0, r, par):
    U = []
    for (x, y, z), s in L0:
        w = R(-.6, .6); k = R(.85, 1.15)
        if par and s != 'h' and random.random() < .65:
            e = r[0] * .98
            for t in (-1, 1): U.append(((x + math.cos(w) * e * t, y + math.sin(w) * e * t, z), tuple(q * k for q in (r[0] * .82, r[1], r[2]))))
        else: U.append(((x, y, z), tuple(q * k for q in r)))
    return U
def brjosk(nafn, L0, efst, rif=None):
    def f(X, Y, Z):
        d = kassi(X, Y, Z, .08, efst)
        if rif is not None: d = d + rif(X, Y, Z)
        for c, r in L0: d = smax(d, -ell(X, Y, Z, c, r), .03)
        return d
    svid(nafn + '_efni', f, *B, .045, 16000); ellnet(nafn + '_frumur', [(c, (r[0] * (.8 if c[0] < W - .12 else .5), r[1] * .78, r[2] * .7), 0) for c, r in L0], 2); ellnet(nafn + '_kjarnar', [((c[0], c[1], c[2] + (r[2] * .62 if c[0] < W - .12 else 0)), (r[0] * .33, r[1] * .36, r[2] * .3), 0) if c[0] < W - .12 else ((c[0] + r[0] * .4, c[1], c[2]), (r[0] * .2, r[1] * .36, r[2] * .33), 0) for c, r in L0])
brjosk('gler', holur(bil(34, .62, -1.35, 1.05), (.2, .17, .2), True), 1.22)
rif = lambda X, Y, Z: .05 * np.abs(np.sin((Y + .12 * np.sin(X * 1.7 + Z)) * 9.5)) - .02
brjosk('thrad', holur(bil(20, .8, -1.3, 1.25), (.2, .11, .14), False), Y0, rif)
brjosk('teygi', holur(bil(46, .52, -1.35, 1.1), (.18, .17, .19), False), 1.22)
svid('brjoskhimna', lambda X, Y, Z: smax(kassi(X, Y, Z, .05, 1.52, 1.26), 0 * X - 1, .01) + .018 * np.sin(Y * 60 + np.sin(X * 2) * 2), *B, .035, 12000)
# --- bein: kubburinn liggur eftir endilöngu beini. Beineiningar sjást langsum að framan og þversum á endanum, göng koma skáhallt inn frá yfirborðinu
STADA = random.getstate()
OS = [(.42, -.05, .8), (-1.02, -.3, .62), (.5, -1.62, .74), (-.88, -1.7, .66)]; LG = 5; BY = 1.32   # (y, z, geisli), beinhimnumegin er upp
INN = [(-1.5, 1.6, -.02), (-1.05, .95, -.03), (-.35, .42, -.05)]                                  # göng frá yfirborðinu inn í efstu beineininguna
def ylag(X, Z): return BY + .05 * np.sin(X * 1.3 + Z) + .03 * np.sin(X * 3.1 - Z * 2.3)
def pipa(X, Y, Z, P, r):
    f = np.full(X.shape, 9.)
    for a, b in zip(P, P[1:]):
        a, b = np.array(a), np.array(b); e = b - a; k = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1] + (Z - a[2]) * e[2]) / (e @ e), 0, 1); f = np.minimum(f, sq((X - a[0] - e[0] * k) ** 2 + (Y - a[1] - e[1] * k) ** 2 + (Z - a[2] - e[2] * k) ** 2) - r)
    return f
def bein(X, Y, Z):
    g = np.zeros(X.shape); canal = np.full(X.shape, 9.); inn = np.zeros(X.shape, bool)
    for a, c, r in OS:
        q = sq((Y - a) ** 2 + (Z - c) ** 2) / r; m = q < 1.03; inn |= m; g = np.where(m, .035 * np.exp(-((q * LG - np.round(q * LG)) * 9) ** 2), g); canal = np.minimum(canal, q * r - .13)
    yt = ylag(X, Z); ytri = (yt - Y) / .1; g = np.where(~inn & (ytri > 0) & (ytri < 3.5), .025 * np.exp(-((ytri - np.round(ytri)) * 5) ** 2), g)   # ytri beinlög samsíða yfirborðinu
    d = smax(smax(np.abs(X) - W, np.maximum(Y - yt, -Y0 - Y), .03), smax(Z, -D_ - Z, .03), .03) + g
    return smax(smax(d, -canal, .03), -pipa(X, Y, Z, INN, .1), .03)
svid('bein_efni', bein, (-W - .1, -Y0 - .1, -D_ - .1), (W + .1, 1.55, .12), 0.034, 26000)
BE, BL = [], []
for a, c, r in OS:   # þversnið á hægri endanum
    for k in range(1, LG):
        n = int(5 + k * 2.4)
        for j in range(n):
            w = (j + R(-.25, .25) + (k % 2) * .5) / n * 2 * pi; q = r * k / LG; y, z = a + math.cos(w) * q, c + math.sin(w) * q
            if -Y0 + .06 < y < BY - .06 and -D_ + .06 < z < -.06: BE.append((W + .005, y, z, w))
for a, c, r in OS[:2]:   # langskurður að framan
    for k in range(1, LG):
        h = math.sqrt(max(0, (r * k / LG) ** 2 - c * c))
        if h < .17: continue
        for s in (-1, 1):
            for j in range(10):
                x = -2.4 + j * .52 + (k % 2) * .24 + R(-.07, .07); y = a + s * h
                if abs(x) < W - .1 and -Y0 + .08 < y < BY - .1 and min(math.hypot(x - u[0], y - u[1]) for u in [tuple(L(INN[i][m], INN[i + 1][m], f / 6) for m in (0, 1)) for i in (0, 1) for f in range(7)]) > .2: BL.append((x, y, .008))
P = []
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1); k_ = C.object; V = [v.co.copy() for v in k_.data.vertices]; F = [tuple(p.vertices) for p in k_.data.polygons]; bpy.data.objects.remove(k_); vv, ff = [], []
for x, y, z, w in BE:
    n = len(vv); cw, sw = math.cos(w), math.sin(w); vv += [Vector((x + q.x * .02, y + q.y * .035 * cw - q.z * .085 * sw, z + q.y * .035 * sw + q.z * .085 * cw)) for q in V]; ff += [tuple(i + n for i in p) for p in F]
for x, y, z in BL: n = len(vv); vv += [Vector((q.x * .095, q.y * .035, q.z * .02)) + Vector((x, y, z)) for q in V]; ff += [tuple(i + n for i in p) for p in F]
net('bein_frumur', vv, ff)
for x, y, z, w in BE:
    for s in range(6): t = s / 6 * 2 * pi + .4; dy, dz = math.cos(t) * .11, math.sin(t) * .12; P.append(rofi('g', [(x, y, z), (x, y + dy * .5 + .01, z + dz * .55), (x, y + dy, z + dz)], .0055, 4, 1, False))
for x, y, z in BL:
    for s in range(6): t = s / 6 * 2 * pi; P.append(rofi('g', [(x, y, z), (x + math.cos(t) * .13, y + math.sin(t) * .12, z)], .0055, 4, 1, False))
sameina('bein_gong', P)
for nafn, dy, r in (('bein_slag', .045, .035), ('bein_bla', -.042, .042), ('bein_taug', .0, .018)):
    L0 = []
    for i, (a, c, r_) in enumerate(OS): z = c + (0 if dy else .05); L0.append(rofi('a', [(-W + .01, a + dy, z), (-.6, a + dy * 1.2, z), (.9, a + dy * .9, z), (W + .07, a + dy, z)], r, 10, 6))
    if dy: L0.append(rofi('a', [(-1.95 - dy * .6, 1.62 + dy * .2, -.02), (-1.52 + dy * .7, 1.5 + dy, -.02), (-1.05 + dy * .8, .95 + dy * .5, -.02), (-.62 + dy * .8, .62 + dy * .4, -.03), (-.3, .42 + dy, -.05)], r * .85, 9, 6))
    sameina(nafn, L0)
random.setstate(STADA); [random.random() for _ in range(332)]   # svo kubbarnir hér á eftir haldist óbreyttir
# --- vöðvar: þverrákóttar trefjar, greinóttur hjartavöðvi og spólulaga sléttar frumur
def trefjar(X, Y, Z, L0, bil_):
    d1 = np.full(X.shape, 9.); d2 = np.full(X.shape, 9.)
    for a, b, r in L0: d = sq((Y - a) ** 2 + (Z - b) ** 2) - r; m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); d1 = np.where(m, d, d1)
    return smax(d1 - .05, (d1 - d2) * .5 + bil_, .08)
TR = []
for _ in range(9000):
    p = (R(-1.35, 1.35), R(-2.0, -.1)); r = R(.36, .44)
    if all((p[0] - a) ** 2 + (p[1] - b) ** 2 > ((r + s) * .88) ** 2 for a, b, s in TR): TR.append((*p, r))
svid('beinagr', lambda X, Y, Z: smax(trefjar(X, Y, Z, TR, .02), np.abs(X) - W - .25 * np.sin(np.round(Y * 1.4) * 3 + np.round(Z * 1.4)), .06), (-W - .35, -1.95, -2.7), (W + .35, 1.95, .5), .05, 26000)
KB = []
for a, b, r in TR:
    if b > -.75:
        for j in range(4): w = R(-.7, .7); KB.append(((-2.2 + j * 1.35 + R(-.3, .3), a + math.sin(w) * r * .97, b + math.cos(w) * r * .97 + .03), (.19, .055, .035), 0))
ellnet('beinagr_kjarnar', [k for k in KB])
HT = []; ry = [-1.3, -.65, 0, .65, 1.3]
for lz in (-.05, -.75, -1.45):
    for i, y in enumerate(ry): HT.append((y + (.3 if lz == -.75 else 0), lz))
def hjartav(X, Y, Z):
    d = np.full(X.shape, 9.)
    for i, (y, z) in enumerate(HT): d = np.minimum(d, sq((Y - y - .07 * np.sin(X * 1.5 + i * 2.1)) ** 2 + (Z - z) ** 2) - .235)
    for i, (y, z) in enumerate(HT):
        if i % 5 == 4: continue
        for x0 in (-1.9 + (i * 1.3) % 1.5, .2 + (i * .9) % 1.7):
            t = np.clip((X - x0) / .9, 0, 1); d = smin(d, sq((Y - y - .65 * (t * t * (3 - 2 * t))) ** 2 + (Z - z) ** 2 + (np.maximum(np.maximum(x0 - X, X - x0 - .9), 0)) ** 2) - .17, .12)
    return smax(smax(d, np.abs(X) - W, .05), Z - .02, .03)
HB = ((-W - .15, -1.9, -1.9), (W + .15, 2.1, .2)); svid('hjartavodvi', hjartav, *HB, .045, 20000)
HX = [(i, x) for i in range(5) for x in (-2.0 + (i * .7) % .9, -.35 + (i * .55) % .9, 1.35 + (i * .8) % .9)]
def skifur(X, Y, Z):
    d = np.full(X.shape, 9.)
    for i, x in HX: y = ry[i]; d = np.minimum(d, np.maximum(np.abs(X - x - .035 * np.sign(np.sin((Y - y) * 26))) - .05, np.abs(Y - y) - .32))
    return np.maximum(np.maximum(d, hjartav(X, Y, Z) - .03), -Z - .5)
svid('hjarta_skifur', skifur, *HB, .024, 9000)
ellnet('hjarta_kjarnar', [((x + .72, y + .07 * math.sin((x + .72) * 1.5 + i * 2.1), .0), (.15, .085, .05), 0) for i, x in HX for y in [ry[i]] if abs(x + .72) < W - .15])
SL = []
for j in range(13):
    for k in range(6):
        for i in range(-2, 3): SL.append((i * 2.05 + (j % 2) * 1.02 + (k % 2) * .5 + R(-.12, .12), -1.5 + j * .25 + R(-.03, .03), -.03 - k * .24))
def slett(X, Y, Z):
    d = np.full(X.shape, 9.)
    for a, b, c in SL:
        if abs(a) > W + 1: continue
        t = np.clip(np.abs(X - a) / 1.12, 0, 1); d = np.minimum(d, (sq((Y - b - .05 * np.sin(X * 1.4)) ** 2 + (Z - c) ** 2) - (.135 * np.cos(t * pi / 2) ** .75 + 1e-3)) + np.maximum(np.abs(X - a) - 1.12, 0))
    return smax(smax(d, np.abs(X) - W, .03), Z - .02, .02)
svid('slettur', slett, (-W - .1, -1.85, -1.6), (W + .1, 1.85, .15), 0.04, 26000)
ellnet('slettur_kjarnar', [((a, b + .05 * math.sin(a * 1.4), .0), (.2, .058, .04), 0) for a, b, c in SL if c > -.1 and abs(a) < W - .2])
# --- liður í sneið: tvö beinenda, brjósk, liðhimna, hylki og liðvökvi
def endi(X, Y, Z, s, u=0):
    y = Y * s; hv = -.62 + .1 * X * X * (1 if s > 0 else -.55) if False else None
    k = sq((X / 1.28) ** 2 + ((y - 1.18) / .98) ** 2 + (Z / 1.28) ** 2) - 1; k = k * .98 + u; sk = np.maximum(sq(X ** 2 + Z ** 2) - .78 + u, .9 - y); return np.maximum(smin(k, sk, .35), y - 3)
LB = ((-2.3, -3.1, -2.2), (2.3, 3.1, .1)); sn = lambda d, Z: smax(d, Z, .02)
bh = lambda X, Y, Z: np.minimum(endi(X, Y, Z, 1), endi(X, Y, Z, -1)); mergur = lambda X, Y, Z: np.minimum(endi(X, Y, Z, 1, .14), endi(X, Y, Z, -1, .14))
svid('lid_bein', lambda X, Y, Z: sn(smax(bh(X, Y, Z), -mergur(X, Y, Z), .03), Z), *LB, .055, 12000)
svid('lid_mergur', lambda X, Y, Z: sn(mergur(X, Y, Z), Z + .02) + .035 * np.abs(np.sin(X * 9 + np.sin(Y * 5)) * np.sin(Y * 9 + np.sin(X * 6))), *LB, .055, 11000)
def lbrj(X, Y, Z): d = np.minimum(endi(X, Y, Z, 1, -.13), endi(X, Y, Z, -1, -.13)); return smax(smax(d, -bh(X, Y, Z), .02), np.abs(Y) - .82, .08)
svid('lid_brjosk', lambda X, Y, Z: sn(lbrj(X, Y, Z), Z), *LB, .04, 16000)
def poki(X, Y, Z, u): return sq((X / 1.72) ** 2 + (np.abs(Y) ** 2.6 / 1.42 ** 2.6) + (Z / 1.72) ** 2) - 1 + u
utan = lambda X, Y, Z: np.minimum(np.minimum(endi(X, Y, Z, 1, -.13), endi(X, Y, Z, -1, -.13)), 9)
svid('lid_hylki', lambda X, Y, Z: sn(smax(smax(poki(X, Y, Z, -.13), -poki(X, Y, Z, -.02), .02), -bh(X, Y, Z), .03), Z), *LB, .055, 9000)
def fell(X, Y, Z): return .055 * np.sin(np.arctan2(Y, X) * 34) * np.sin(Z * 9 + 1) - .035
svid('lid_himna', lambda X, Y, Z: sn(smax(smax(poki(X, Y, Z, -.02), -(poki(X, Y, Z, .085) + fell(X, Y, Z)), .02), -utan(X, Y, Z), .03), Z), *LB, .042, 15000)
svid('lid_vokvi', lambda X, Y, Z: sn(smax(poki(X, Y, Z, .1), -utan(X, Y, Z), .02), Z + .06), *LB, .06, 8000)
# --- barki í sneið, ásinn snýr að áhorfanda og aftari hliðin er niður
fl = lambda X, Y: sq(X ** 2 + np.where(Y < 0, (Y * 1.18) ** 2, Y ** 2)); horn = lambda X, Y: np.arctan2(X, Y)
def rorsn(X, Y, Z, a, b, z1, r=.03): q = fl(X, Y); return smax(smax(q - b, a - q, r), smax(Z - z1, -2.6 - Z, r), r)
TB = ((-2.1, -2.1, -2.75), (2.1, 2.1, .95))
svid('barki_thekja', lambda X, Y, Z: rorsn(X, Y, Z, 1.12 + .02 * np.sin(horn(X, Y) * 22), 1.24, .8), *TB, .045, 15000)
svid('barki_slima', lambda X, Y, Z: rorsn(X, Y, Z, 1.24, 1.42, .5), *TB, .05, 20000)
opid = lambda X, Y: np.abs(horn(X, -Y)) - .62
def hringir(X, Y, Z): zz = np.abs(((Z + 5.2 + .35) % .95) - .475) - .33; return smax(smax(fl(X, Y) - 1.74, 1.45 - fl(X, Y), .07), smax(smax(zz, Z - .25, .05), -opid(X, Y) * 1.4, .07), .07)
svid('barki_brjosk', hringir, *TB, .045, 15000)
svid('barki_vodvi', lambda X, Y, Z: smax(smax(smax(fl(X, Y) - 1.62, 1.45 - fl(X, Y), .05), opid(X, Y) * 1.4 - .1, .05), smax(Z - .25, -2.6 - Z, .04), .04) + .02 * np.abs(np.sin(Z * 17)), *TB, .035, 14000)
svid('barki_ytra', lambda X, Y, Z: smax(rorsn(X, Y, Z, 1.45, 1.86, -.05), -(hringir(X, Y, Z) - .02), .03) , *TB, .05, 13000)
L0 = []
for w in (2.2, 2.75, 3.45, 4.1): L0.append(rofi('t', [(math.sin(w) * 1.93, math.cos(w) * 1.93 * (.88 if math.cos(w) < 0 else 1), z) for z in (-2.55, -1.8, -1.1, -.4, .3)], .05, 10, 6)); L0 += [rofi('t', [(math.sin(w + q * .09) * (1.93 - q * .1), math.cos(w + q * .09) * (1.93 - q * .1) * .88, z + .04 * q) for q in range(7)], lambda u: .028 * (1 - .6 * u), 7, 5) for z in (-1.9, -.95, -.02)]
sameina('barki_taugar', L0)
# --- magaveggur í þrepum, holið er upp
def lag(X, Y, Z, y0, y1, x1, r=.04, yb=None): return smax(np.maximum(Y - y1, y0 - Y) if yb is None else np.maximum(Y - yb, y0 - Y), smax(smax(X - x1, -W - X, r), smax(Z, -D_ - Z, r), r), r)
grof = lambda X, Z: np.exp(-((((X + .0) % .42) - .21) ** 2 + (((Z + .21) % .42) - .21) ** 2) / .0065)
MB = ((-W - .1, -2.3, -D_ - .1), (W + .1, 2.0, .1)); hv = lambda X, Z: .1 * np.sin(X * 1.9 + .5) * np.cos(Z * 1.2)
def mth(X, Y, Z): h = hv(X, Z); g = grof(X, Z); return smax(np.maximum(Y - (1.75 + h - g * .62), (1.6 + h - g * .74) - Y) * .5, smax(smax(X - .3, -W - X, .04), smax(Z, -D_ - Z, .04), .04), .03)
svid('magi_thekja', mth, *MB, .03, 26000)
svid('magi_bandvefur1', lambda X, Y, Z: smax(np.maximum(Y - (1.58 + hv(X, Z) - grof(X, Z) * .76), .82 - Y) * .55, smax(smax(X - .5, -W - X, .04), smax(Z, -D_ - Z, .04), .04), .03), *MB, .04, 14000)
svid('magi_slimhudarvodvi', lambda X, Y, Z: lag(X, Y, Z, .66, .8, .7) + .015 * np.abs(np.sin(Z * 14)), *MB, .035, 9000)
svid('magi_bandvefur2', lambda X, Y, Z: lag(X, Y, Z, .08, .64, 1.0) + .025 * np.sin(X * 4 + Y * 9) * np.sin(Z * 5 + X), *MB, .045, 12000)
def vlag(X, Y, Z, y0, y1, x1, u): return lag(X, Y, Z, y0, y1, x1) + .045 * np.abs(np.sin(u * 8.5)) + .02 * np.abs(np.sin(Y * 11))
svid('magi_vodvi1', lambda X, Y, Z: vlag(X, Y, Z, -.42, .05, 1.35, (X * .72 + Z * .72)), *MB, .036, 20000)
svid('magi_vodvi2', lambda X, Y, Z: vlag(X, Y, Z, -.98, -.46, 1.75, X), *MB, .036, 20000)
svid('magi_vodvi3', lambda X, Y, Z: vlag(X, Y, Z, -1.66, -1.14, 2.2, Z), *MB, .036, 20000)
svid('magi_hala1', lambda X, Y, Z: lag(X, Y, Z, -1.86, -1.7, W), *MB, .045, 6000); svid('magi_hala2', lambda X, Y, Z: lag(X, Y, Z, -1.98, -1.88, W), *MB, .04, 6000)
L0 = []
for y, x1, r in ((-1.06, 1.95, .04), (.02, 1.15, .026)):
    N_ = {}; nx = int((x1 + W) / .6) + 1
    for i in range(nx):
        for j in range(5): N_[i, j] = (-W + .12 + i * .6 + R(-.1, .1) if i < nx - 1 else x1 - .02, y, -.02 - j * .5 + (R(-.08, .08) if j else 0))
    for (i, j), p in N_.items():
        for q in ((i + 1, j), (i, j + 1), (i + 1, j - 1)):
            if q in N_ and (q != (i + 1, j - 1) or random.random() < .4): b = N_[q]; L0.append(rofi('t', [p, ((p[0] + b[0]) / 2 + R(-.05, .05), y + R(-.01, .01), min(0, (p[2] + b[2]) / 2 + R(-.05, .05))), b], r, 7, 4))
        if random.random() < .75: L0.append(kulur('t', [(p[0], p[1], p[2], r * 2)], 2))
sameina('magi_taugar', L0)
# --- sjálfráðar taugar utan á hjartanu
v, f = lesa_glb(os.path.join(ut, 'hjarta.glb'))['sleglaveggur']; o = net('tmp', v, f); breyta(o, 'WELD', merge_threshold=.0005)
aedanet('hjarta_taugar', o, [((.12, .34, .42), (.2, -1, .3)), ((-.25, .3, .4), (-.4, -1, 0)), ((.4, .28, .2), (.5, -1, -.3)), ((0, .3, .45), (0, -1, .2)), ((.2, .3, -.3), (.1, -1, -.4))], .011, .03, 20, 3, .5, 1.1); D.objects.remove(o)
# --- frumur í stoðvef
def hylki(X, Y, Z, a, b, r0, r1):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1); return np.sqrt((X - a[0] - t * d[0]) ** 2 + (Y - a[1] - t * d[1]) ** 2 + (Z - a[2] - t * d[2]) ** 2) - (r0 + (r1 - r0) * t)
def fibro(X, Y, Z):
    d = ell(X, Y, Z, (0, 0, 0), (.62, .3, .17))
    for a, b, c in (((.3, .05, 0), (1.0, .28, .05), (1.55, .22, .1)), ((.35, -.05, 0), (.95, -.3, 0), (1.35, -.5, -.05)), ((-.3, .05, 0), (-.95, .22, 0), (-1.5, .45, .05)), ((-.3, -.05, 0), (-.9, -.2, .05), (-1.6, -.18, 0)), ((0, .15, 0), (.1, .5, 0), (.3, .8, .05))): d = smin(d, hylki(X, Y, Z, a, b, .13, .075), .16); d = smin(d, hylki(X, Y, Z, b, c, .075, .015), .05)
    return d
svid('fibroblast', fibro, (-1.8, -.8, -.4), (1.8, 1., .4), .035, 5000)
A0 = [((.0, .0, .0), .62), ((.45, .3, .1), .3), ((-.5, .2, 0), .32), ((.2, -.5, .1), .3), ((-.35, -.45, -.1), .28), ((.75, .5, .1), .15), ((-.85, .35, .05), .16), ((.35, -.85, .1), .14), ((.8, -.1, 0), .17), ((-.1, .65, .1), .2), ((-.75, -.55, 0), .13)]
def atf(X, Y, Z):
    d = np.full(X.shape, 9.)
    for c, r in A0: d = smin(d, np.sqrt((X - c[0]) ** 2 + (Y - c[1]) ** 2 + (Z - c[2]) ** 2) - r, .22)
    return d + .035 * np.sin(X * 11 + Y * 3) * np.sin(Y * 11 + Z * 2) * np.sin(Z * 10 + X)
svid('atfruma', atf, (-1.3, -1.3, -.9), (1.3, 1.2, .9), .045, 6000)
vista(os.path.join(ut, 'vefjakubbar.glb'), 'Hjartavöðvinn: ' + BP3D + '. Annað: Líkaminn')
