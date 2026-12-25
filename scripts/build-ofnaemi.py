# Líkön ofnæmiskaflans: IgE á viðtakanum FcεRI, birki- og eplavakinn, frjókorn, rykmaur, jarðhneta, broddur, þarmatotur, prikprófsnál og plástur.
# Próteinin eru reiknuð úr hnitum í Protein Data Bank (CC0), annað er mótað hér frá grunni.
# blender -b -P scripts/build-ofnaemi.py -- <mappa með 8YWA.pdb, 1FSK.pdb, 5MMU.pdb> likon [aðeins þessi hluti]
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mota; from mota import *
hreint(); ARG = sys.argv[sys.argv.index('--') + 1:]; PDB, UT = ARG[0], ARG[1]; random.seed(5); pi = math.pi; RNG = np.random.default_rng(5)
def lesa(f, k):
    a = []
    for l in open(f'{PDB}/{f}.pdb'):
        if l.startswith('ENDMDL'): break
        if l.startswith('ATOM') and l[21] in k and l[16] in ' A' and l[76:78].strip() != 'H' and l[12:16].strip()[0] != 'H': a.append((l[21], int(l[22:26]), l[12:16].strip(), float(l[30:38]), float(l[38:46]), float(l[46:54]), l[17:20]))
    return a
hnit = lambda a: np.array([x[3:6] for x in a]); taka = lambda a, f: [x for x in a if f(x)]
def ca(a): return {(x[1]): np.array(x[3:6]) for x in a if x[2] == 'CA'}
def kabsch(P, Q):
    a, b = P.mean(0), Q.mean(0); U, _, V = np.linalg.svd((P - a).T @ (Q - b)); R = U @ np.diag([1, 1, np.sign(np.linalg.det(U @ V))]) @ V; return R, b - a @ R
def yfirbord(nafn, P, sig, h, hyrn, iso=.95, skil=None):
    """Slétt yfirborð utan um atóm. skil: (gildi per atóm) klýfur netið í tvo hnúta."""
    r = sig * 2.7; mn = P.min(0) - r - 2 * h; n = np.ceil((P.max(0) + r + 2 * h - mn) / h).astype(int) + 1; G = np.zeros(n, np.float32); k = int(np.ceil(r / h)); q = np.arange(-k, k + 1)
    for p in P:
        u = (p - mn) / h; c = np.round(u).astype(int); e = [np.exp(-((c[i] + q - u[i]) * h) ** 2 / (2 * sig * sig)) for i in range(3)]; G[c[0] - k:c[0] + k + 1, c[1] - k:c[1] + k + 1, c[2] - k:c[2] + k + 1] += e[0][:, None, None] * e[1][None, :, None] * e[2][None, None, :]
    g = vdb.FloatGrid(background=0.); g.copyFromArray(G); v, f = g.convertToQuads(iso); v = v * h + mn; o = net(nafn, v, [tuple(int(i) for i in x)[::-1] for x in f]); t = 2 * len(o.data.polygons)
    if t > hyrn: breyta(o, 'DECIMATE', ratio=hyrn / t)
    me = o.data; virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    if skil is not None:
        T = KDTree(len(P)); [T.insert(p, i) for i, p in enumerate(P)]; T.balance(); a, b = [], []
        for p in me.polygons: (b if skil[T.find(p.center)[1]] else a).append(tuple(p.vertices))
        V = [v.co.copy() for v in me.vertices]; D.objects.remove(o); u = []
        for nn, F in ((nafn, a), (nafn + '_epi', b)):
            nr = {}; W = []
            for x in F:
                for i in x:
                    if i not in nr: nr[i] = len(W); W.append(V[i])
            u.append(net(nn, W, [tuple(nr[i] for i in x) for x in F]))
        return u
    return o
def faera(o, R, t, s):
    o.data.transform(Matrix([[*(R[:, i] * s), t[i] * s] for i in range(3)] + [[0, 0, 0, 1]])); o.data.update(); return o
E1 = dict(ALA='A', ARG='R', ASN='N', ASP='D', CYS='C', GLN='Q', GLU='E', GLY='G', HIS='H', ILE='I', LEU='L', LYS='K', MET='M', PHE='F', PRO='P', SER='S', THR='T', TRP='W', TYR='Y', VAL='V')
SK = 1 / 25  # 1 eining = 25 Å
gogn = {}
def protein():
    A = lesa('8YWA', 'HXhxABCD'); F = lesa('1FSK', 'ABC'); cd = [ca(taka(A, lambda x: x[0] == k)) for k in 'CD']
    upp = np.mean([np.mean([c[i] for i in range(22, 28)], 0) - np.mean([c[i] for i in range(46, 52)], 0) for c in cd], 0); upp /= np.linalg.norm(upp); mid = np.mean([p for c in cd for i, p in c.items() if 25 <= i <= 45], 0)
    arm = []  # breytilegu endarnir: Fab úr 1FSK lagt á föstu léttu keðjuna
    for l, H in (('h', 'H'), ('x', 'X')):
        # létta keðjan í 8YWA er lambda en kappa í 1FSK: pörun eftir varðveittum köflum í röðinni
        c, f = [taka(q, lambda x: x[0] == k and x[2] == 'CA') for q, k in ((A, l), (F, 'B'))]; rc, rf = [''.join(E1[x[6]] for x in q) for q in (c, f)]; p1, p2 = [], []
        for u, v, n in (('PSVTLFPPSS', 'PTVSIFPPSS', 37), ('YAASSYLSLT', 'YSMSSTLTLT', 30)): i, j = rc.index(u), rf.index(v); p1 += c[i:i + n]; p2 += f[j:j + n]
        P1, P2 = hnit(p1), hnit(p2); w = np.ones(len(P1), bool)
        for _ in range(5): R, t = kabsch(P2[w], P1[w]); d = np.sqrt(((P2 @ R + t - P1) ** 2).sum(1)); w = d < 3
        print('arm', l, 'rmsd %.2f' % np.sqrt((d[w] ** 2).mean()), w.sum(), 'samskeyti', [round(float(np.linalg.norm(np.array(next(x for x in F if x[0] == q and x[1] == n and x[2] == 'CA')[3:6]) @ R + t - np.array(next(x for x in A if x[0] == g and x[1] == m and x[2] == 'CA')[3:6]))), 1) for q, n, g, m in (('B', 108, l, 112), ('C', 117, H, 117))])
        ny = lambda a: [(*x[:3], *(np.array(x[3:6]) @ R + t), x[6]) for x in a]; arm.append((ny(taka(F, lambda x: x[0] == 'B' and x[1] <= 110)), ny(taka(F, lambda x: x[0] == 'C' and x[1] <= 116)), ny(taka(F, lambda x: x[0] == 'A'))))
    # upp er +y, og miðlína mótefnisins snýr í x
    m = hnit(taka(A, lambda x: x[0] in 'HX')).mean(0) - mid; vx = hnit(arm[0][2]).mean(0) - hnit(arm[1][2]).mean(0); vx -= upp * vx.dot(upp); vx /= np.linalg.norm(vx); R = np.array([vx, upp, np.cross(vx, upp)]).T; t = -mid @ R
    S = lambda n, a, hy, sig=2.1: faera(yfirbord(n, hnit(a), sig, 1.5, hy), R, t, SK)
    for n, k, hy in (('fceri_a', 'A', 9000), ('fceri_b', 'B', 5000), ('fceri_g', 'CD', 4000)): S(n, taka(A, lambda x: x[0] in k), hy)
    S('ige_thung', taka(A, lambda x: x[0] in 'HX') + arm[0][1] + arm[1][1], 16000); S('ige_lett', taka(A, lambda x: x[0] in 'hx') + arm[0][0] + arm[1][0], 9000)
    S('ige_litid', taka(A, lambda x: x[0] in 'HXhx') + arm[0][0] + arm[0][1] + arm[1][0] + arm[1][1], 1500, 4.); S('fceri_litid', taka(A, lambda x: x[0] in 'ABCD'), 700, 4.)
    # birki- og eplavakinn í sömu stellingu, með sameiginlega bindistaðnum merktum
    b = lesa('1FSK', 'A'); Pb = hnit(b); fab = hnit(taka(F, lambda x: x[0] in 'BC')); near = [np.sqrt(((fab - p) ** 2).sum(1).min()) < 4.6 for p in Pb]; epi = sorted({x[1] for x, q in zip(b, near) if q}); print('bindistaður', epi)
    e = lesa('5MMU', 'A'); cb, ce = ca(b), ca(e); s = [i for i in range(1, 160) if i in cb and i in ce]; P, Q = np.array([ce[i] for i in s]), np.array([cb[i] for i in s])
    w = np.ones(len(s), bool)
    for _ in range(6): Re, te = kabsch(P[w], Q[w]); d = np.sqrt(((P @ Re + te - Q) ** 2).sum(1)); w = d < 4
    print('epli á birki rmsd %.2f' % np.sqrt((d[w] ** 2).mean()), w.sum()); Pe = hnit(e) @ Re + te; c = Pb.mean(0); ut = np.mean([p for p, q in zip(Pb, near) if q], 0) - c; ut /= np.linalg.norm(ut)
    y = np.array([0, 0, 1.]); y -= ut * y.dot(ut); y /= np.linalg.norm(y); Rv = np.array([y, ut, np.cross(y, ut)]).T; S2 = 1 / 14
    for n, PP, at in (('birki', Pb, b), ('epli', Pe, e)):
        for o in yfirbord(n, PP, 1.75, 1.1, 14000, skil=[x[1] in epi for x in at]): faera(o, Rv, -c @ Rv, S2)
    same = sum(1 for i in epi if next(x[6] for x in b if x[1] == i) == next((x[6] for x in e if x[1] == i), '')); print('sömu amínósýrur í bindistað', same, 'af', len(epi))
    # armur mótefnisins (Fab úr 1FSK) í sömu hnitum og birkivakinn, svo hann sitji á bindistaðnum eins og mælt var
    for n, k in (('armur_thung', 'C'), ('armur_lett', 'B')): faera(yfirbord(n, hnit(taka(F, lambda x: x[0] == k)), 1.75, 1.1, 11000), Rv, -c @ Rv, S2)
    # soðið epli: sama keðja, en brotin upp í lausa lykkju
    q = np.array([ce[i] for i in sorted(ce)]) @ Re + te - c; g = np.array([noise.noise_vector(Vector((i * .21, 2.3, 7.7))) for i in range(len(q))]); g = np.cumsum(g - g.mean(0), 0); g -= g.mean(0); g *= 25 / np.sqrt((g ** 2).sum(1).mean()); p = [q[0] * .3 + g[0]]
    for i in range(1, len(q)): p.append(q[i] * .3 + g[i] * 1.15)
    fj = np.array([p[0] + 0 * p[0]] + p); T = [fj[i] + (fj[i + 1] - fj[i]) * k / 4 for i in range(len(fj) - 1) for k in range(4)]; T = np.array(T); hl = T + RNG.normal(0, 1.7, T.shape); o = yfirbord('epli_sodid', np.concatenate([T[::2], hl]), 1.7, 1.2, 14000); faera(o, Rv, 0 * c, S2)
    # staða birkivakans á hvorum armi, í hnitum mótefnisins
    f0 = hnit(taka(F, lambda x: x[0] == 'A'))
    for i, a in enumerate(arm):
        W = hnit(a[2]) @ R + t; gogn[f'vaki{i}'] = [round(float(x), 3) for x in W.mean(0) * SK]; faera(yfirbord(f'vaki{i}', hnit(a[2]), 2.1, 1.5, 5000), R, t, SK)
    gogn['fab'] = [[round(float(x), 3) for x in (np.concatenate([hnit(a[0]), hnit(a[1])]) @ R + t).mean(0) * SK] for a in arm]
def ico(n, r=1):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=n, radius=r); o = C.object; return o
def frjokorn():
    # birki: slétt kúla með þremur opum í miðbaug, hvert á lágum hól
    o = ico(7); o.name = 'frjo_birki'; op = [Vector((math.cos(a), 0, math.sin(a))) for a in (.4, .4 + 2 * pi / 3, .4 + 4 * pi / 3)]
    for v in o.data.vertices:
        n = v.co.normalized(); r = 1 + .006 * noise.noise(n * 26) - .02 * abs(n.y) ** 3
        for q in op: d = n.angle(q); r += .16 * math.exp(-(d / .24) ** 2.4) - .2 * math.exp(-(d / .09) ** 4)
        v.co = n * r
    breyta(o, 'DECIMATE', ratio=.22)
    # ambrósía: stuttir gaddar
    o = ico(7); o.name = 'frjo_ambrosia'; G = []
    for i in range(150): y = 1 - (2 * i + 1) / 150; r = math.sqrt(1 - y * y); a = i * 2.39996; G.append(Vector((math.cos(a) * r, y, math.sin(a) * r)))
    T = KDTree(150); [T.insert(g, i) for i, g in enumerate(G)]; T.balance()
    for v in o.data.vertices: n = v.co.normalized(); d = T.find(n)[2]; v.co = n * (.93 + .15 * max(0, 1 - d / .085) ** 1.3)
    breyta(o, 'DECIMATE', ratio=.24)
def rykmaur():
    def bol(X, Y, Z):
        a = np.sqrt((X / 1.28) ** 2 + ((Y - .05) / .66) ** 2 + (Z / .86) ** 2) - 1; a = a * .66
        b = np.sqrt(((X + 1.32) / .3) ** 2 + ((Y + .1) / .2) ** 2 + (Z / .22) ** 2) - 1; d = smin(a, b * .2, .16)
        return d + .012 * np.sin(18 * X + 3.2 * np.cos(Z * 2.4)) * np.clip(1.1 - abs(X * .5), 0, 1) + .05 * np.exp(-((X + .35) / .07) ** 2) * (Y > -.3)
    L_ = [svid('m', bol, (-1.9, -.9, -1.1), (1.6, 1, 1.1), .03, 16000)]
    for s in (-1, 1):
        for x, fr, u in ((-1.0, -.55, .62), (-.72, -.2, .72), (.25, .35, .74), (.55, .7, .66)):
            p = [(x, -.32, s * .5), (x + fr * .35, -.12, s * (.5 + u * .55)), (x + fr * .8, -.42, s * (.5 + u * 1.05)), (x + fr * 1.15, -.85, s * (.5 + u * 1.3)), (x + fr * 1.3, -.92, s * (.5 + u * 1.45))]
            L_.append(rofi('f', p, lambda w: .11 * (1 - .62 * w) * (1 + .16 * abs(math.sin(w * 11))), 12, 8))
    for i in range(22):
        s = random.choice([-1, 1]); a = random.uniform(-.9, 1.2); z = s * random.uniform(.15, .7); y = .05 + .6 * math.sqrt(max(0, 1 - (a / 1.28) ** 2 - (z / .86) ** 2)); L_.append(rofi('h', [(a, y - .03, z), (a + .12, y + .16, z * 1.12), (a + .34, y + .24, z * 1.3)], lambda w: .013 * (1 - .8 * w), 6, 4))
    sameina('rykmaur', L_)
def hneta():
    def f(X, Y, Z):
        a = np.sqrt((X + .62) ** 2 + (Y * 1.05) ** 2 + Z ** 2) - .62; b = np.sqrt((X - .6) ** 2 + (Y * 1.05 - .06) ** 2 + Z ** 2) - .7; w = np.arctan2(Z, Y); r = .03 * np.abs(np.sin(w * 5 + .3 * np.sin(X * 4))) ** .6 + .022 * np.abs(np.sin(X * 8 + .7 * np.sin(w * 5))) ** .6
        return smin(a, b, .5) - r
    svid('hneta', f, (-1.5, -1, -1), (1.6, 1, 1), .025, 15000)
def broddur():
    r = lambda w: .12 * (1 - w) ** .8 + .006
    a = rofi('b', [(0, 0, 0), (.05, -.8, 0), (.02, -1.7, 0), (0, -2.5, 0)], r, 16, 14); L_ = [a]
    for i in range(9): y = -1.25 - i * .125; s = 1 if i % 2 else -1; k = r(-y / 2.5); L_.append(rofi('g', [(s * k * .6, y, 0), (s * (k + .07), y + .07, 0), (s * (k + .1), y + .15, 0)], lambda w: .035 * (1 - .9 * w), 8, 4))
    L_.append(bolti('s', [(0, .5, 0, .4), (0, .16, 0, .24), (.05, .82, 0, .3)], K=6, upplausn=.08, hyrn=4000)); sameina('broddur', L_)
def tota():
    """Sneið úr þarmavegg: þekja og bandvefur. heil: háar totur, stuttar kirtilholur. seliak: engar totur, djúpar holur."""
    XM, ZM = 3.3, 1.5
    def yta(seliak):
        def h(X, Z):
            if seliak: return .12 * np.cos(X * 3.1 + 1) * np.cos(Z * 3.4) + .06 * np.sin(X * 1.7 + Z)
            return 0 * X
        def f(X, Y, Z):
            d = Y - h(X, Z)
            if not seliak:
                for i, j, t in ((-2.6, -.05, 2.7), (-1.3, -.1, 3.0), (0, -.03, 2.85), (1.3, -.1, 3.05), (2.6, -.05, 2.75), (-1.95, -1.05, 2.8), (-.65, -1.1, 2.95), (.65, -1.05, 2.75), (1.95, -1.1, 2.9)):
                    a = np.clip(Y, -.2, t - .36); br = .3 + .1 * np.sin(np.clip(Y / t, 0, 1) * 2.6 + .4); q = np.sqrt((X - i - .1 * np.sin(Y * 1.6 + i * 3)) ** 2 + (Z - j) ** 2 + (Y - a) ** 2) - br; d = smin(d, q, .22)
            for i in range(-6, 7):
                for j in (0, -1.05):
                    x = i * (.66 if seliak else 1.3) + (.33 if seliak else .65) + (.3 if j else 0); dy = 1.95 if seliak else .75
                    if abs(x) > 3.2: continue
                    a = np.clip(Y, -dy, .3); q = np.sqrt((X - x - .05 * np.sin(Y * 4 + i)) ** 2 + (Z - j) ** 2 + (Y - a) ** 2) - .115; d = smax(d, -q, .1)
            return d
        return f
    bx = lambda X, Y, Z: smax(np.abs(X) - XM, smax(Z, -ZM - Z, .05), .05)
    for e, s in (('heil', 0), ('seliak', 1)):
        f = yta(s); lo, hi = (-XM - .1, -2.9, -ZM - .1), (XM + .1, 1 if s else 3.6, .1)
        svid('tota_thekja_' + e, lambda X, Y, Z: smax(np.maximum(f(X, Y, Z), -f(X, Y, Z) - .17), smax(bx(X, Y, Z), -2.3 - Y, .04), .03), lo, hi, .032, 60000)
        svid('tota_ledur_' + e, lambda X, Y, Z: smax(f(X, Y, Z) + .185, smax(bx(X, Y, Z) + .02, -2.4 - Y, .04), .03), lo, hi, .042, 26000)
    svid('tota_vodvi', lambda X, Y, Z: smax(np.maximum(Y + 2.42, -2.95 - Y), bx(X, Y, Z), .05) + .03 * np.abs(np.sin(Z * 7 + .5 * np.sin(X))), (-XM - .1, -3.1, -ZM - .1), (XM + .1, -2.3, .1), .04, 9000)
def hlutir():
    # prikprófsnál: haldfang, háls og stuttur oddur
    a = rofi('n', [(0, 0, 0), (0, .14, 0)], lambda w: .004 + .05 * w, 20, 6); b = rofi('n', [(0, .14, 0), (0, .5, 0), (0, .62, 0), (0, 2.1, 0), (0, 2.2, 0)], lambda w: .05 + .1 * min(1, max(0, (w - .2) / .12)) - (.05 if w > .97 else 0), 72, 8, form=lambda u, w: 1 + (.03 * max(0, math.cos(w * 12)) if u > .4 else 0)); sameina('prik_nal', [a, b])
    # plástur með hólfum
    def pl(X, Y, Z): return smax(smax(np.abs(X) - 1.9, np.abs(Z) - .62, .18), np.abs(Y - .02 * np.sin(X * 2)) - .022, .02)
    svid('plastur', pl, (-2, -.12, -.75), (2, .12, .75), .022, 9000); L_ = []
    for i in range(4):
        x = -1.35 + i * .9; q = lambda X, Y, Z: smax(smax(np.sqrt((X - x) ** 2 + Z ** 2) - .3, np.abs(Y + .06) - .055, .02), -smax(np.sqrt((X - x) ** 2 + Z ** 2) - .25, Y + .03, .02) , .01); L_.append(svid('h', q, (x - .4, -.2, -.4), (x + .4, .08, .4), .02, 3500))
    sameina('plastur_holf', L_)
HL = dict(protein=protein, frjokorn=frjokorn, rykmaur=rykmaur, hneta=hneta, broddur=broddur, tota=tota, hlutir=hlutir)
for n, f in HL.items():
    if len(ARG) < 3 or n in ARG[2:]: f()
print(json.dumps(gogn)); vista(f'{UT}/ofnaemi{"" if len(ARG) < 3 else "-" + ARG[2]}.glb')
