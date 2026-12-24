# Fruman í sundurskurði með öllum helstu frumulíffærum. Uppbygging eftir myndum 3.1 og 3.12 til 3.17 í bókinni.
# blender -b -P scripts/build-fruma.py -- public/models
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
hreint(); D, C = mota.D, mota.C; ut = sys.argv[sys.argv.index('--') + 1]; random.seed(5)
def alda(X, Y, Z, t, s=0): return (np.sin(X * t + s) * np.cos(Y * t * 1.13 + s * 2) + np.sin(Y * t * .9 + 1.7 + s) * np.cos(Z * t * 1.21) + np.sin(Z * t + s) * np.cos(X * t * .87 + 2)) / 3
def frum(X, Y, Z): return (np.sqrt((X / 6) ** 2 + (Y / 4.7) ** 2 + (Z / 3.7) ** 2) - 1) * 4.2 + .07 * alda(X, Y, Z, 1.1)
KJ = np.array((1.5, .95, -.85)); KR = 1.62
def kula(X, Y, Z, c, r): return np.sqrt((X - c[0]) ** 2 + (Y - c[1]) ** 2 + (Z - c[2]) ** 2) - r
def hylki(X, Y, Z, a, b, r):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1); return np.sqrt((X - a[0] - t * d[0]) ** 2 + (Y - a[1] - t * d[1]) ** 2 + (Z - a[2] - t * d[2]) ** 2) - r
B = ((-6.5, -5.2, -4.1), (6.5, 5.2, .3))
svid('himna', lambda X, Y, Z: smax(np.abs(frum(X, Y, Z) - .1) - .085, Z - .0, .04), *B, .075, 30000)
# kjarni: tvöfalt hýði með götum, kjarnakorn og litni
GA = 2.399963; GOT = []
for i in range(150): y = 1 - (2 * i + 1) / 150; r = math.sqrt(1 - y * y); GOT.append((math.cos(i * GA) * r, y, math.sin(i * GA) * r))
def gatadyr(X, Y, Z):
    d = np.full(X.shape, 9.)
    for g in GOT: d = np.minimum(d, kula(X, Y, Z, KJ + KR * np.array(g), .085))
    return d
kb = (tuple(KJ - KR - .25), (KJ[0] + KR + .25, KJ[1] + KR + .25, .2))
svid('hjupur', lambda X, Y, Z: smax(smax(np.minimum(np.abs(kula(X, Y, Z, KJ, KR + .045)) - .026, np.abs(kula(X, Y, Z, KJ, KR - .055)) - .026), -gatadyr(X, Y, Z), .03), Z - .02, .02), *kb, .027, 42000, )
bolti('kjarnakorn', [(KJ[0] - .42, KJ[1] - .3, -.42, .34), (KJ[0] - .2, KJ[1] - .14, -.36, .26), (KJ[0] - .55, KJ[1] - .1, -.4, .22)], K=6, upplausn=.09, hryf=[(.03, 7), (.012, 18)], hyrn=5000)
L0 = []
for s in range(9):
    p = [KJ + np.array((random.uniform(-.9, .9), random.uniform(-.9, .9), random.uniform(-.7, .4)))]; v = np.array([random.gauss(0, 1) for _ in range(3)])
    for i in range(46):
        v = v * .72 + np.array([random.gauss(0, 1) for _ in range(3)]) * .5; q = p[-1] + v / np.linalg.norm(v) * .2; e = q - KJ; l = np.linalg.norm(e)
        if l > 1.36: q = KJ + e / l * 1.36; v = -v
        if q[2] > -.1: q[2] = -.1; v[2] = -abs(v[2])
        p.append(q)
    L0.append(rofi('a', [tuple(q) for q in p], lambda w: .034 + .014 * math.sin(w * 190), 6, 3))
sameina('litni', L0)
# kornótt frymisnet: flatir sekkir í lögum utan um kjarnann
def dk(X, Y, Z): return kula(X, Y, Z, KJ, KR)
def kornott(X, Y, Z):
    d = dk(X, Y, Z) + .13 * alda(X, Y, Z, 1.5, 1) + .04 * alda(X, Y, Z, 4); a = np.arctan2(Y - KJ[1], X - KJ[0]); w = np.abs(np.mod(d - .17, .31) - .155) - .055; w = smax(w, .3 - np.abs(np.sin(a * 5 + d * 4) + .5 * np.sin(Z * 3 + d * 9)) * 1.5 - .1, .06)
    reach = .95 + .75 * np.clip(np.cos(a + 1.9), -1, 1) + .1 * alda(X, Y, Z, 2.2)
    return smax(smax(smax(w, d - reach, .1), .15 - dk(X, Y, Z), .05), smax(Z - .02, frum(X, Y, Z) + .35, .1), .05)
svid('kornott', kornott, (-2.2, -2.6, -3.4), (5, 4.4, .2), .038, 60000)
# slétt frymisnet: pípunet
PT = []
while len(PT) < 40:
    q = np.array((random.uniform(-3.5, -.9), random.uniform(-.75, 1.65), random.uniform(-1.5, -.12)))
    if dk(*q) > .75 and all(np.linalg.norm(q - p) > .42 for p in PT): PT.append(q)
KA = set()
for i, p in enumerate(PT):
    for j in sorted(range(len(PT)), key=lambda j: np.linalg.norm(PT[j] - p))[1:4]: KA.add((min(i, j), max(i, j)))
def slett(X, Y, Z):
    d = np.full(X.shape, 9.)
    for i, j in KA: d = smin(d, hylki(X, Y, Z, PT[i], PT[j], .088), .14)
    return d + .012 * alda(X, Y, Z, 9)
svid('slett', slett, (-3.9, -1.2, -1.9), (-.4, 2.1, .3), .04, 26000)
# Golgi-kerfi: bogadregnir sekkir í stafla
def golgi(X, Y, Z, c=(-.75, -2.35, -.3), rot=.35):
    x, y, z = X - c[0], Y - c[1], Z - c[2]; u = x * math.cos(rot) + y * math.sin(rot); v = -x * math.sin(rot) + y * math.cos(rot); d = np.full(X.shape, 9.)
    for i in range(6):
        R = 1.28 - .07 * abs(i - 2) * 1.6; w = v - (i - 2.5) * .2 + .17 * (u * u + z * z) * (1 - i * .1) - .03 * np.sin(u * 3 + i); r = np.sqrt(u * u + (z * 1.25) ** 2); t = .032 + .055 * np.exp(-((r - R + .08) / .13) ** 2); d = np.minimum(d, smax((np.abs(w) - t) * .9, r - R, .06))
    return smax(d, Z - .35, .03)
svid('golgi', golgi, (-2.5, -3.9, -1.7), (1.1, -1.1, .5), .03, 36000)
# hvatberi í miðju kerfi, langás x
def hv_ytri(X, Y, Z): return hylki(X, Y + .1 * X * X, Z, (-.75, 0, 0), (.75, 0, 0), .56)
def felling(X, Y, Z):
    yy = Y + .1 * X * X; d = np.full(X.shape, 9.)
    for i in range(-5, 6): s = 1 if i % 2 else -1; h = .2 + .07 * math.sin(i * 2.3); d = np.minimum(d, smax(np.abs(X - i * .215 - .03 * np.sin(yy * 6 + i)) - .042, s * yy - .52 if False else -(s * yy) - h + .1, .04))
    return d
hvb = ((-1.5, -1, -.75), (1.5, .75, .75))
svid('hvat_ytri', lambda X, Y, Z: smax(np.abs(hv_ytri(X, Y, Z)) - .028, Z - .0, .02), *hvb, .024, 9000)
fylli = lambda X, Y, Z: smax(hv_ytri(X, Y, Z) + .1, -felling(X, Y, Z), .04)
svid('hvat_innri', lambda X, Y, Z: smax(np.abs(fylli(X, Y, Z)) - .022, Z - .03, .02), *hvb, .02, 26000)
svid('hvat_fylli', lambda X, Y, Z: smax(fylli(X, Y, Z) + .03, Z + .05, .03), *hvb, .03, 8000)
svid('hvat_heill', lambda X, Y, Z: hv_ytri(X, Y, Z) + .012 * np.sin(X * 24), *hvb, .045, 3200)
# deilikorn: níu þrenndir örpíplna
L0 = []
for i in range(9):
    a = i / 9 * 2 * math.pi
    for k in range(3): b = a + .16 * k; R = .3 - .035 * k * 0 + .055 * k; L0.append(rofi('a', [(-.42, R * math.cos(b), R * math.sin(b)), (0, R * math.cos(b), R * math.sin(b)), (.42, R * math.cos(b), R * math.sin(b))], .034, 8, 2))
sameina('deilikorn', L0)
# frumugrind
MT = np.array((-1.35, 2.75, -.45)); L0 = []
for i in range(34):
    w = 2 * math.pi * i / 34 + random.uniform(-.08, .08); e = np.array((math.cos(w) * 5.4, math.sin(w) * 4.1, random.uniform(-2.6, -.3)))
    k = .985
    while frum(*(e * k)) > -.2 and k > .3: k -= .02
    e = e * k; m1 = (MT + e) / 2 + np.array((random.uniform(-.4, .4), random.uniform(-.3, .3), -.5)); m1[2] = min(m1[2], -.2); dd = m1 - KJ; l = np.linalg.norm(dd)
    if l < 2.1: m1 = KJ + dd / l * 2.15; m1[2] = min(m1[2], -.3) - 1.2
    L0.append(rofi('a', [tuple(MT + (e - MT) * .06), tuple(m1), tuple(e)], .026, 6, 10))
sameina('orpiplur', L0); L0 = []
for i in range(130):   # örþræðir undir himnunni
    w = random.uniform(0, 6.28); z = random.uniform(-3, -.08); r = math.sqrt(max(.05, 1 - (z / 3.7) ** 2)) * .955; d = random.uniform(.12, .3); pt = []
    for k in range(4): a = w + d * k / 3; pt.append((6 * r * math.cos(a), 4.7 * r * math.sin(a), min(-.05, z + .25 * (k - 1.5) * random.uniform(-.6, .6))))
    L0.append(rofi('a', pt, .013, 5, 4))
sameina('orthraedir', L0); L0 = []
for i in range(26):   # milliþræðir frá kjarna út að himnu
    y = random.uniform(-1, 1); w = random.uniform(0, 6.28); e = np.array((math.cos(w) * 5.55, math.sin(w) * 4.3, random.uniform(-2.3, -.4)))
    while frum(*e) > -.12: e = e * .985
    a = KJ + (e - KJ) / np.linalg.norm(e - KJ) * 1.68; pt = [tuple(a + (e - a) * t + np.array((.22 * math.sin(t * 9 + i), .22 * math.cos(t * 7 + i), .1 * math.sin(t * 11))) * math.sin(t * math.pi)) for t in np.linspace(0, 1, 9)]; pt = [(p[0], p[1], min(p[2], -.12)) for p in pt]; L0.append(rofi('a', pt, .019, 5, 4))
sameina('millithraedir', L0); L0 = []
for i in range(26):   # örtotur á himnunni
    w = math.radians(118 + i // 2 * 4.6 + random.uniform(-1, 1)); z = -.2 - .42 * (i % 2) - random.uniform(0, .1); r = math.sqrt(1 - (z / 3.7) ** 2); a = np.array((6.05 * r * math.cos(w), 4.75 * r * math.sin(w), z)); n = np.array((math.cos(w) / 6, math.sin(w) / 4.7, 0)); n /= np.linalg.norm(n); l = random.uniform(.62, .78); L0.append(rofi('a', [tuple(a - n * .1), tuple(a + n * l * .5), tuple(a + n * l)], lambda q: .088 * (1 if q < .85 else max(.05, 1 - ((q - .85) / .15) ** 2) ** .5), 9, 6))
sameina('ortotur', L0)
# netkorn: tvær einingar
b0 = ((-1.2, -1.2, -1.1), (1.2, 1.3, 1.1))
svid('netkorn_stor', lambda X, Y, Z: smax(smin(kula(X * .82, Y - .22, Z * .95, (0, 0, 0), .74), smin(kula(X, Y, Z, (-.72, .62, 0), .24), kula(X, Y, Z, (.7, .72, .05), .2), .2), .25), -.14 - Y - .12 * np.cos(X * 2.4), .08) + .05 * alda(X, Y, Z, 7) + .025 * alda(X, Y, Z, 15), *b0, .045, 7000)
svid('netkorn_smar', lambda X, Y, Z: smax(kula(X * .78, (Y + .42) * 1.45, Z, (0, 0, 0), .64), Y + .2 + .1 * np.cos(X * 2.4), .08) + .045 * alda(X, Y, Z, 8, 2) + .02 * alda(X, Y, Z, 16), *b0, .045, 5000)
# próteasóm: fjórir hringir með sjö einingum
kulur('proteasom', [(.42 * math.cos((i + .5 * (k in (1, 2))) / 7 * 6.2832), (k - 1.5) * .34, .42 * math.sin((i + .5 * (k in (1, 2))) / 7 * 6.2832), .215) for k in range(4) for i in range(7)], 2)
# tRNA: L-laga
def trna(X, Y, Z):
    d = np.full(X.shape, 9.); H = [((0, -.75, 0), (0, .15, 0)), ((0, .15, 0), (.62, .42, 0))]
    for k, (a, b) in enumerate(H):
        a, b = np.array(a, float), np.array(b, float); e = (b - a) / np.linalg.norm(b - a); n = np.array((-e[1], e[0], 0)); q = np.array((0, 0, 1.))
        for s in (0, math.pi):
            pr = [a + (b - a) * t + (n * math.cos(t * 8.2 + s) + q * math.sin(t * 8.2 + s)) * .125 for t in np.linspace(0, 1, 13)]
            for u, v in zip(pr, pr[1:]): d = smin(d, hylki(X, Y, Z, u, v, .062), .05)
        for t in np.linspace(.08, .92, 7 - k): c = a + (b - a) * t; w = n * math.cos(t * 8.2) + q * math.sin(t * 8.2); d = smin(d, hylki(X, Y, Z, c - w * .12, c + w * .12, .03), .03)
    return d
svid('trna', trna, (-.4, -1.05, -.4), (1, .75, .4), .026, 6000)
# RNA-pólýmerasi: tveir kjálkar utan um DNA
svid('polymerasi', lambda X, Y, Z: smax(kula(X * .8, Y * .95, Z, (0, 0, 0), .95), .34 - np.sqrt((Y + .12) ** 2 + (Z - .1) ** 2), .12) + .06 * alda(X, Y, Z, 5) + .03 * alda(X, Y, Z, 11), (-1.5, -1.3, -1.3), (1.5, 1.3, 1.3), .055, 8000)
vista(ut + '/fruma.glb')
