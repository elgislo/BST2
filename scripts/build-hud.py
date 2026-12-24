# Húðin í sneið: lögin, hár, kirtlar, nemar og æðar. Uppbygging eftir myndum 5.1 til 5.3 í bókinni. Yfirhúðin er teiknuð þykkari en hún er.
# blender -b -P scripts/build-hud.py -- public/models
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
hreint(); ut = sys.argv[sys.argv.index('--') + 1]; random.seed(8); pi = math.pi
XM, ZM = 3.4, 3.0
def alda(X, Y, Z, t, s=0): return (np.sin(X * t + s) * np.cos(Y * t * 1.13 + s * 2) + np.sin(Y * t * .9 + 1.7 + s) * np.cos(Z * t * 1.21) + np.sin(Z * t + s) * np.cos(X * t * .87 + 2)) / 3
def hylki(X, Y, Z, a, b, r):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1); return np.sqrt((X - a[0] - t * d[0]) ** 2 + (Y - a[1] - t * d[1]) ** 2 + (Z - a[2] - t * d[2]) ** 2) - r
def S(X, Z): return .035 * np.cos(Z * 5.2 + X * .6) + .03 * np.sin(X * 1.7 + Z)
def J(X, Z): return -.74 + .27 * np.cos(2 * pi * (X - .2) / .95) * np.cos(2 * pi * Z / 1.1)
def kassi(X, Z, r=.05): return smax(np.abs(X) - XM, smax(Z, -ZM - Z, r), r)
# hársekkur
H0, HM, H1 = (-1.25, .05, 0.), (-1.55, -2, 0.), (-2.0, -4.0, 0.)
def as_(X, Y, Z, r): return np.minimum(hylki(X, Y, Z, (-1.2, .3, 0), HM, r), hylki(X, Y, Z, HM, H1, r))
# sár: miðja, vídd og dýpt
def gigur(X, Y, Z, d, R=1.45, c=1.25): return (np.sqrt(((X - c) / R) ** 2 + ((Z + .35) / R) ** 2 + ((Y - .25) / (d + .25)) ** 2) - 1) * min(R, d) + .05 * alda(X, Y, Z, 4)
def bunga(X, Z): r2 = ((X - 1.25) ** 2 + (Z + .35) ** 2) / 1.7; return .62 * np.exp(-r2 ** 1.6)
YF = ((-XM - .1, -1.15, -ZM - .1), (XM + .1, .95, .1))
def yfirhud(e, breyt=None, h=.05, hyrn=14000):
    def lag(lo, hi):
        def f(X, Y, Z):
            Yb = Y - (bunga(X, Z) if breyt == 'b' else 0); s, j = S(X, Z), J(X, Z)
            d = smax(np.maximum(Yb - hi(s, j), lo(s, j) - Yb) * .8, kassi(X, Z), .03); d = smax(d, -as_(X, Y, Z, .16), .04)
            return smax(d, -gigur(X, Y, Z, 1.2), .05) if breyt == 'g' else d
        return f
    for n, lo, hi, k in (('hornlag', lambda s, j: s - .19, lambda s, j: s, 1), ('kornalag', lambda s, j: s - .29, lambda s, j: s - .19, .8), ('thyrnalag', lambda s, j: j + .12, lambda s, j: s - .29, 1), ('grunnlag', lambda s, j: j, lambda s, j: j + .12, 1)): svid(n + e, lag(lo, hi), *YF, h, int(hyrn * k))
yfirhud('', None, .036); yfirhud('_gat', 'g'); yfirhud('_blodra', 'b')
svid('blodruvokvi', lambda X, Y, Z: smax(smax(Y - J(X, Z) - bunga(X, Z) + .01, J(X, Z) + .02 - Y, .03), smax(Z + .02, .06 - bunga(X, Z), .02), .03), (-.8, -1.1, -2.6), (3.35, .6, .1), .05, 7000)
def ledur(lo, hi):
    def f(X, Y, Z):
        h = J(X, Z) if hi is None else hi + .05 * np.sin(X * 1.3 + Z * 2); l = lo + (.05 * np.sin(X * 1.3 + Z * 2) if lo > -3 else .12 * alda(X, 0 * Y, Z, 1.6)); return smax(smax(np.maximum(Y - h, l - Y) * .85, kassi(X, Z), .03), -as_(X, Y, Z, .27), .05)
    return f
LB = lambda a, b: ((-XM - .1, a, -ZM - .1), (XM + .1, b, .1))
nab, net_ = ledur(-1.4, None), ledur(-3.75, -1.4)
svid('nabbalag', nab, *LB(-1.6, -.35), .045, 14000); svid('netlag', net_, *LB(-4, -1.25), .06, 14000)
for e, d in (('_1', 1.35), ('_2', 4.3)): svid('nabbalag' + e, lambda X, Y, Z: smax(nab(X, Y, Z), -gigur(X, Y, Z, d), .05), *LB(-1.6, -.35), .055, 9000)
svid('netlag_2', lambda X, Y, Z: smax(net_(X, Y, Z), -gigur(X, Y, Z, 4.3), .06), *LB(-4, -1.25), .06, 14000)
# húðbeður: fitusepar
FT = []
for _ in range(9000):
    p = (random.uniform(-XM, XM), random.uniform(-5.35, -3.95), random.uniform(-ZM, .15)); r = random.uniform(.3, .46)
    if all(sum((a - b) ** 2 for a, b in zip(p, q)) > ((r + s) * .86) ** 2 for q, s in FT): FT.append((p, r))
def fita(X, Y, Z):
    d = np.full(X.shape, 9.)
    for (a, b, c), r in FT: d = np.minimum(d, np.sqrt((X - a) ** 2 + (Y - b) ** 2 + (Z - c) ** 2) - r)
    return smax(smax(d, kassi(X, Z), .03), np.maximum(Y + 3.72 - .12 * alda(X, 0 * Y, Z, 1.6), -5.62 - Y), .05)
F_ = lambda X, Y, Z: fita(X, Y, Z)
svid('fita', F_, *LB(-5.8, -3.5), .052, 42000)
for e, d in (('_2', 4.3), ('_3', 6.2)): svid('fita' + e, lambda X, Y, Z: smax(F_(X, Y, Z), -gigur(X, Y, Z, d, 1.45 if d < 5 else 1.6), .06), *LB(-5.8, -3.5), .06, 30000)
svid('skilveggir', lambda X, Y, Z: smax(np.maximum(Y + 3.78, -5.6 - Y), smax(np.abs(X) - XM + .04, smax(Z + .07, -ZM - Z + .04, .03), .03), .03), *LB(-5.8, -3.5), .09, 3000)
svid('skilveggir_3', lambda X, Y, Z: smax(smax(np.maximum(Y + 3.78, -5.6 - Y), smax(np.abs(X) - XM + .04, smax(Z + .07, -ZM - Z + .04, .03), .03), .03), -gigur(X, Y, Z, 6.2, 1.6), .03), *LB(-5.8, -3.5), .08, 5000)
def vodvi(X, Y, Z): return smax(np.maximum(Y + 5.58, -6.55 - Y), kassi(X, Z), .06) + .05 * np.abs(np.sin(Z * 5.5 + .4 * np.sin(X * .8))) + .05 * np.abs(np.sin(Y * 5.5 + .4 * np.sin(X * .7 + 1)))
svid('vodvi', vodvi, *LB(-6.7, -5.45), .05, 16000); svid('vodvi_3', lambda X, Y, Z: smax(vodvi(X, Y, Z), -gigur(X, Y, Z, 6.2, 1.6), .05), *LB(-6.7, -5.45), .05, 16000)
# hár, hársekkur, fitukirtill, hárreisivöðvi
def sekk(X, Y, Z, u=0): return smin(as_(X, Y, Z, .2 - u), np.sqrt(((X + 2.02) / 1.0) ** 2 + ((Y + 4.0) / 1.15) ** 2 + Z ** 2) - .4 + u, .25)
hb = ((-2.6, -4.7, -.6), (-.85, -.02, .3))
svid('harsekkur', lambda X, Y, Z: smax(smax(smax(sekk(X, Y, Z), -sekk(X, Y, Z, .075), .03), Z - .06, .02), Y + .12, .03), *hb, .03, 14000)
rofi('harrot', [(-2.0, -3.92, .02), (-1.92, -3.5, .02), (-1.55, -2, .02), (-1.35, -.9, .02), (-1.21, .05, .02)], lambda w: .1 + .16 * max(0, 1 - w / .14) ** .8, 18, 10); rofi('harleggur', [(-1.22, -.02, .02), (-1.05, .8, .02), (-.62, 1.9, .05), (.1, 2.75, .1)], lambda w: .1 * (1 - .75 * w), 16, 12)
svid('harnabbi', lambda X, Y, Z: smax(np.sqrt(((X + 2.02) / .75) ** 2 + ((Y + 4.22) / 1.25) ** 2 + Z ** 2) - .2, Z - .22, .03), (-2.4, -4.7, -.4), (-1.6, -3.8, .4), .03, 1500)
bolti('fitukirtill', [(-1.12, -1.55, .1, .24), (-.93, -1.38, .1, .22), (-.98, -1.72, .14, .24), (-.75, -1.6, .12, .22), (-.8, -1.32, .02, .17), (-1.25, -1.35, .06, .15), (-1.3, -1.18, .04, .12)], K=8, upplausn=.07, hryf=[(.02, 9)], hyrn=6000)
L0 = [rofi('a', [(-1.68 + .05 * math.cos(w) * .5, -2.62, .08 + .06 * math.sin(w)), (-.9 + .1 * math.cos(w), -2.0 + .04 * math.sin(w), .1 + .09 * math.sin(w)), (.1 + .12 * math.cos(w), -1.12 + .06 * math.sin(w), .04 + .09 * math.sin(w))], .055, 8, 10) for w in [i / 7 * 2 * pi for i in range(7)]]; sameina('harreisir', L0)
# svitakirtlar
def hnykill(c, r, n, s): return [(c[0] + r * (math.sin(t * 1.7 + s) * .8 + .35 * math.sin(t * 3.1)), c[1] + r * (math.cos(t * 2.3 + s) * .7 + .3 * math.sin(t * 1.3)), c[2] + r * .55 * math.sin(t * 2.9 + s * 2)) for t in [i * .55 for i in range(n)]]
k = hnykill((1.75, -3.35, .12), .42, 30, 1.); rofi('svitakirtill', k + [(1.78, -2.7, .1), (1.62, -2, .08), (1.72, -1.4, .08), (1.6, -1.02, .06)] + [(1.62 + .075 * math.cos(t), -.95 + .155 * i / 2, .04 + .06 * math.sin(t)) for i, t in enumerate([j * pi / 2 for j in range(13)])] + [(1.62, .08, .02)], lambda w: .088 if w < .55 else .062, 12, 7)
k = hnykill((-.55, -4.15, .14), .5, 30, 2.4); rofi('apokrin', k + [(-.75, -3.4, .14), (-1.05, -2.6, .16), (-1.25, -1.9, .14), (-1.42, -1.25, .06)], lambda w: .115 if w < .74 else .062, 12, 7)
# nemar og taugar
svid('snertinemi', lambda X, Y, Z: np.sqrt(((X - 1.15) / .115) ** 2 + ((Y + .72) / .19) ** 2 + ((Z - .04) / .115) ** 2) * .115 - .115 + .016 * np.sin(Y * 62 + X * 8), (.95, -1, -.2), (1.4, -.45, .3), .014, 5000)
PC = (2.75, -4.45, .06)
def laukur(X, Y, Z): return np.sqrt(((X - PC[0]) / 1.25) ** 2 + (Y - PC[1]) ** 2 + (Z - PC[2]) ** 2)
svid('thrystinemi', lambda X, Y, Z: smax(smax(laukur(X, Y, Z) - .44, np.abs(np.mod(laukur(X, Y, Z), .075) - .0375) - .025, .01), Z - .1, .02), (2.1, -5, -.5), (3.4, -3.9, .3), .017, 20000)
TA = [[(3.38, -5.05, .1), (2.75, -4.95, .14), (2.0, -4.75, .16), (.9, -4.75, .14), (.2, -4.4, .12), (.35, -3.4, .1), (.65, -2.4, .1), (.95, -1.6, .1), (1.13, -.95, .08)], [(3.38, -5.05, .1), (3.32, -4.7, .1), (3.1, -4.47, .1), (2.75, -4.45, .1)], [(.35, -3.4, .1), (-.4, -3.1, .14), (-1.2, -2.95, .16), (-1.7, -2.95, .22)], [(.65, -2.4, .1), (.3, -1.8, .08), (-.1, -1.35, .08), (-.24, -1.02, .06), (-.27, -.6, .05), (-.3, -.42, .05)], [(-.1, -1.35, .08), (.1, -1.05, .08), (.22, -.7, .06)], [(.95, -1.6, .1), (2, -1.45, .08), (2.5, -1.2, .06), (2.58, -.9, .05), (2.6, -.6, .05)], [(2.0, -1.45, .08), (2.1, -1.1, .06), (2.12, -.8, .05)]]
L0 = [rofi('a', p, (lambda w, r=r: r * (1 - .45 * w)), 10, 8) for p, r in zip(TA, (.085, .05, .05, .04, .03, .04, .03))]
for q in (-2.72, -2.92, -3.12): cx = -1.55 + (q + 2) * .225; L0.append(rofi('a', [(cx + .27 * math.cos(w), q + .05 * math.cos(w), .27 * math.sin(w)) for w in [i / 14 * 2 * pi for i in range(15)]], .022, 6, 4))
sameina('taugar', L0)
# æðar
def aed(nafn, y, z, dx, r, hl):
    L = [rofi('a', [(-3.38, y, z), (-1.4, y + .1, z + .02), (.6, y - .08, z), (2.2, y + .08, z), (3.38, y, z)], r, 14, 10)]
    for x in (-2.75, -.35, 2.35): L.append(rofi('a', [(x, y, z), (x + dx, y + .5, z), (x + dx * .4, -2.4, z), (x + dx, -1.62, z * .8)], (lambda w: r * .62 * (1 - .4 * w)), 10, 8))
    L.append(rofi('a', [(-3.38, -1.62 + dx * .5, z * .8), (-2, -1.58 + dx * .5, z * .8), (0, -1.65 + dx * .5, z * .8), (2, -1.6 + dx * .5, z * .8), (3.38, -1.64 + dx * .5, z * .8)], r * .45, 10, 8))
    L.append(rofi('a', [(-2.75, y, z), (-2.6, y - .35, z), (-2.3, -4.35, z), (-2.05, -4.3, .12)], r * .35, 8, 6)); return sameina(nafn, L)
aed('slagaed', -3.42, .2, .1, .12, 1); aed('blaaed', -3.75, .16, -.12, .14, -1); L1, L2 = [], []
for i in range(-3, 4):   # háræðalykkjur í nöbbunum
    x = .2 + .95 * i
    if i == 1 or abs(x + 1.25) < .3: continue
    L1.append(rofi('a', [(x + .12, -1.58, .1), (x + .1, -1.1, .07), (x + .08, -.72, .05), (x + .01, -.56, .045)], .034, 8, 7)); L2.append(rofi('a', [(x + .01, -.56, .045), (x - .07, -.72, .05), (x - .1, -1.1, .07), (x - .12, -1.68, .1)], .036, 8, 7))
sameina('haraed_a', L1); sameina('haraed_b', L2)
# stakar frumur
def stjarna(nafn, r, A, h=.03, hyrn=3500):
    def f(X, Y, Z):
        d = np.sqrt(X * X + (Y * 1.2) ** 2 + Z * Z) - r
        for p in A:
            for a, b, q in zip(p, p[1:], (.1, .07, .05, .04)): d = smin(d, hylki(X, Y, Z, a, b, q), .1)
        return d + .015 * alda(X, Y, Z, 6)
    return svid(nafn, f, (-1.2, -.7, -.6), (1.2, 1.5, .6), h, hyrn)
stjarna('sortufruma', .33, [[(0, .1, 0), (-.35, .55, .05), (-.75, .8, 0), (-.85, 1.15, 0)], [(0, .1, 0), (-.1, .7, .1), (-.2, 1.25, .05)], [(0, .1, 0), (.35, .55, 0), (.4, 1, .1), (.6, 1.3, .1)], [(0, .1, 0), (.55, .3, .1), (1, .6, .1)], [(0, 0, 0), (-.6, .15, .1), (-1.0, .35, 0)]])
stjarna('langerhans', .3, [[(0, 0, 0), (math.cos(w) * .45, math.sin(w) * .35, .1 * math.sin(w * 2)), (math.cos(w + .2) * .85, math.sin(w + .2) * .55, .1), (math.cos(w + .05) * 1.05, math.sin(w + .05) * .66, .05)] for w in (.3, 1.4, 2.5, 3.6, 4.6, 5.6)])
# blettir: venjulegur og sortuæxli, séðir ofan frá
svid('blettur', lambda X, Y, Z: (np.sqrt((X / 1) ** 2 + (Z / .95) ** 2 + (Y / .28) ** 2) - 1) * .28 + .015 * alda(X, Y, Z, 5), (-1.2, -.1, -1.2), (1.2, .4, 1.2), .035, 5000)
def sortu(X, Y, Z):
    w = np.arctan2(Z, X); r = np.sqrt(X * X + Z * Z); R = 1.35 + .3 * np.sin(w * 2 + .7) + .2 * np.sin(w * 3 + 2) + .13 * np.sin(w * 7) + .07 * np.sin(w * 13 + 1); return (np.sqrt((r / R) ** 2 + (Y / (.3 + .12 * alda(X, 0 * Y, Z, 3))) ** 2) - 1) * .28
svid('sortuaexli', sortu, (-2.1, -.1, -2.1), (2.1, .6, 2.1), .04, 12000)
# æxli í sneið
bolti('aexli_grunn', [(0, 0, 0, .3), (.25, -.15, 0, .28), (-.25, -.12, .05, .26), (.05, -.4, .05, .3), (.35, -.45, 0, .2), (-.3, -.5, 0, .22), (0, .25, 0, .2)], K=8, upplausn=.08, hryf=[(.03, 6)], hyrn=4000)
bolti('aexli_flogu', [(0, .2, 0, .35), (.3, .35, 0, .26), (-.32, .38, .02, .28), (0, .55, 0, .28), (.05, -.25, .05, .28), (-.2, -.6, .05, .17), (.3, -.5, .02, .16), (.18, .7, 0, .18), (-.2, .72, 0, .16)], K=8, upplausn=.08, hryf=[(.07, 8), (.03, 17)], hyrn=6000)
bolti('aexli_sortu', [(0, 0, 0, .28), (-.35, .05, 0, .24), (.4, .02, 0, .26), (0, -.4, .03, .26), (.25, -.8, .03, .22), (-.2, -.85, .02, .2), (.05, -1.25, .05, .2), (-.45, -1.2, 0, .13), (.5, -1.3, 0, .12), (0, .3, 0, .2)], K=8, upplausn=.08, hryf=[(.05, 7), (.02, 15)], hyrn=6000)
vista(ut + '/hud.glb')
