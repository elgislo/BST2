# Lyfjamörk úr atómhnitum: hvert prótein skorið í sundur við lyfið. Skrifar likon/mark-<nafn>.glb og src/data/mork/<nafn>.json.
# blender -b -P scripts/build-lyfjamork.py -- <mappa með hnitaskrám> [nafn ...]
# Hnit: RCSB PDB (CC0). Lega í himnu: OPM.
import sys, os, json, re; sys.path.insert(0, os.path.dirname(__file__))
K = open(os.path.join(os.path.dirname(__file__), 'build-lyf.py'), encoding='utf8').read()
exec(K[:K.index('# Serótónínferja með')])          # sömu lesarar og yfirborðsreikningur og í build-lyf.py
VAL = sys.argv[sys.argv.index('--') + 2:]
AA = dict(ALA='A', ARG='R', ASN='N', ASP='D', CYS='C', GLN='Q', GLU='E', GLY='G', HIS='H', ILE='I', LEU='L', LYS='K', MET='M', PHE='F', PRO='P', SER='S', THR='T', TRP='W', TYR='Y', VAL='V')
def lesa(f): return pdb(f) if f.endswith('.pdb') else cif(f)
def leggja(A, B):
    """Leggur A ofan á B eftir röðun amínósýra."""
    ca = lambda A: [(AA.get(a[1], 'X'), a[6]) for a in A if a[0] == 'CA' and a[5]]
    p, q = ca(A), ca(B); n, m = len(p), len(q); s = np.array([[5 if x[0] == y[0] else -2 for y in q] for x in p]); F = np.zeros((n + 1, m + 1)); F[:, 0] = -6 * np.arange(n + 1); F[0] = -6 * np.arange(m + 1)
    for i in range(n):
        d = np.maximum(F[i, :-1] + s[i], F[i, 1:] - 6)
        for j in range(m): F[i + 1, j + 1] = max(d[j], F[i + 1, j] - 6)
    i, j, par = n, m, []
    while i and j:
        if F[i, j] == F[i - 1, j - 1] + s[i - 1, j - 1]: par.append((i - 1, j - 1)); i -= 1; j -= 1
        elif F[i, j] == F[i - 1, j] - 6: i -= 1
        else: j -= 1
    a = np.array([p[i][1] for i, _ in par]); b = np.array([q[j][1] for _, j in par]); ok = np.ones(len(a), bool)
    for _ in range(10): R, t = kabsch(a[ok], b[ok]); e = np.linalg.norm(a @ R + t - b, axis=1); ok = e < 4
    print('LEGA', ok.sum(), 'af', len(a), 'rmsd', round(float(np.sqrt((e[ok] ** 2).mean())), 2)); return med(A, X(A) @ R + t)
def sidur(A, l):
    """Snýr um lóðréttan ás svo lyfið snúi að áhorfanda og miðjar próteinið."""
    P = X([a for a in A if a[5]]); m = P.mean(0); d = X(l).mean(0) - m; return m, math.atan2(-d[0], d[2]) if math.hypot(d[0], d[2]) > 2 else 0
def gera(nafn, A, lyf, himna=True, hyrn=20000, fram=1.2, snu=None, miy=None, natt=None, skali=1, auka=0, fylgja=None, merki=None):
    """A er próteinið með lyfinu. lyf er fall sem velur atóm lyfsins."""
    global D, C, S
    hreint(); D, C = bpy.data, bpy.context
    S = skali / 17
    l = [a for a in A if lyf(a)]; assert l, nafn
    m, th = sidur(A, l); m = np.array([m[0], 0 if himna else m[1], m[2]]); A = med(A, X(A) - m)
    if snu is not None: th = snu
    th += math.radians(auka)          # 90 gráður setja lyfið á hlið svo miðásinn sjáist líka í skurðinum
    A = snua(A, th)
    fylgja = {k: snua(med(B, X(B) - m), th) for k, B in (fylgja or {}).items()}
    l = [a for a in A if lyf(a)]; pr = [a for a in A if a[5] and not lyf(a)]; z = X(l)[:, 2]
    yfirbord('mark', pr, hyrn, sker=float(z.mean()) + fram, h=1.2 if len(pr) > 7000 else 1.0)
    for n, B in fylgja.items(): yfirbord(n, B, 9000, h=1.2)
    P = X(pr); k = X(l).mean(0)
    ut = {'lyf': sameind(l), 'vasi': [round(float(q) * S, 3) for q in k], 'kassi': [[round(float(q) * S, 2) for q in P.min(0)], [round(float(q) * S, 2) for q in P.max(0)]]}
    if merki: ut['merki'] = {k: [round(float(q) * S, 3) for q in X([a for a in pr if f(a)]).mean(0)] for k, f in merki.items()}
    vista(os.path.abspath(f'likon/mark-{nafn}.glb')); os.makedirs('src/data/mork', exist_ok=True); json.dump(ut, open(f'src/data/mork/{nafn}.json', 'w'), separators=(',', ':'))
    print('MARK', nafn, len(pr), 'atóm, vasi', ut['vasi'], 'kassi', ut['kassi'])
def gprot(A, alfa, bg): return {'galfa': [a for a in A if a[2] == alfa and a[5]], 'gbeta': [a for a in A if a[2] in bg and a[5]]}
def vill(n): return not VAL or n in VAL
if vill('atorvastatin'):
    # HMG-CoA-redúktasi: virka einingin er tvíliða A og B. Lyfið situr á mótum þeirra.
    A = [a for a in lesa('1HWK.pdb') if a[2] in 'AB' and (a[5] or a[1] == '117')]; l = sorted({(a[2], a[3]) for a in A if a[1] == '117'}); print(l)
    gera('atorvastatin', A, lambda a: a[1] == '117' and (a[2], a[3]) == l[0], himna=False)
if vill('amlodipin'):
    B = [a for a in upp(lesa('opm_7jpx.pdb')) if a[2] == 'A']; A = [a for a in lesa('8WE8.cif') if a[5] or a[1] == '6UB']; alfa = max(set(a[2] for a in A if a[5]), key=lambda c: sum(a[2] == c for a in A)); A = [a for a in A if a[2] == alfa or a[1] == '6UB']; gera('amlodipin', leggja(A, B), lambda a: a[1] == '6UB', hyrn=24000, auka=90)
if vill('losartan'):
    B = upp(lesa('opm_4zud.pdb')); A = [a for a in lesa('8TH4.cif')]; l = [a for a in A if a[1] == 'LSN']; k = X(l).mean(0); vk = min(set(a[2] for a in A if a[5]), key=lambda c: np.linalg.norm(X([a for a in A if a[2] == c and a[5]]) - k, axis=1).min()); r = sorted({a[3] for a in A if a[2] == vk and a[5]}); print('keðja', vk, r[0], r[-1], len(r)); A = [a for a in A if (a[2] == vk and a[5] and not 227 <= int(a[3]) <= 341) or a[1] == 'LSN']  # 227 til 341 er bakteríuprótein úr tilrauninni
    gera('losartan', leggja(A, B), lambda a: a[1] == 'LSN')
if vill('salbutamol'):
    A = upp(lesa('opm_7dhi.pdb')); gera('salbutamol', [a for a in A if (a[2] == 'R' and a[5]) or a[1] == '68H'], lambda a: a[1] == '68H', fylgja=gprot(A, 'A', 'BG'))
if vill('morfin'):
    A = upp(lesa('opm_8ef6.pdb')); gera('morfin', [a for a in A if a[2] == 'R' and (a[5] or a[1] == 'MOI')], lambda a: a[1] == 'MOI', fylgja=gprot(A, 'A', 'BC'))
if vill('semaglutid'):
    A = upp(lesa('opm_7ki0.pdb')); gera('semaglutid', [a for a in A if a[2] in 'RP' and (a[5] or a[2] == 'P')], lambda a: a[2] == 'P', fylgja=gprot(A, 'A', 'BG'))
if vill('t3'):
    A = [a for a in lesa('3GWS.pdb') if a[5] or a[1] == 'T3']; gera('t3', A, lambda a: a[1] == 'T3', himna=False, skali=1.5)
if vill('omeprazol'):
    A = upp(lesa('opm_5ylu.pdb')); g = [a for a in A if a[2] == 'A' and a[3] == 813 and a[0] == 'SG'][0]; h = [a for a in A if a[1] == 'HKT']; print('Cys813', g[6], 'vonoprazan', X(h).mean(0)); o = [a for a in lesa('4KEW.cif') if a[1] == '1C6']; e = o[0]; o = [a for a in o if a[2] == e[2] and a[3] == e[3]]
    o = med(o, X(o) - X(o).mean(0) + X(h).mean(0)); A = [a for a in A if a[5]] + [a[:1] + ('OME',) + a[2:] for a in o]; gera('omeprazol', A, lambda a: a[1] == 'OME', hyrn=24000)
if vill('metformin'):
    # OCT1 með metformíni. Lega í himnu er tekin af náskyldri OCT-byggingu í OPM.
    B = [a for a in upp(lesa('opm_8et8.pdb')) if a[2] == 'A']; A = [a for a in lesa('8SC4.cif') if a[5] or a[1] == 'MF8']; gera('metformin', leggja(A, B), lambda a: a[1] == 'MF8')
if vill('metoprolol'):
    # β1-viðtakinn var leystur með karasólóli. Metóprólól hefur sömu keðju og sama fyrsta hring og er byggt ofan á þau atóm.
    A = [a for a in upp(lesa('opm_7bvq.pdb')) if a[2] == 'A' and ((a[5] and a[3] > 1053) or a[1] == 'CAU')]; c = {a[0]: np.array(a[6]) for a in A if a[1] == 'CAU'}
    ut = snid(c['C10'] - c['C13']); hl = snid(np.cross(np.cross(c['C12'] - c['C13'], c['C9'] - c['C13']), ut)); s60, c60 = math.sin(math.radians(35)), math.cos(math.radians(35)); q = [c['C10'] + ut * 1.51]
    for k, d in enumerate((1.52, 1.42, 1.41)): q.append(q[-1] + (ut * s60 + hl * c60 * (1 if k % 2 == 0 else -1)) * d)
    m = next(a for a in A if a[1] == 'CAU'); halda = 'O17 C16 C18 N19 C20 C21 C22 C15 O14 C13 C12 C11 C10 C8 C9'.split()
    A = [a for a in A if a[1] != 'CAU' or a[0] in halda] + [(n, 'CAU', 'A', m[3], e, False, tuple(x)) for n, e, x in zip(('CX1', 'CX2', 'OX', 'CX3'), 'CCOC', q)]
    pr = X([a for a in A if a[5]]); print('NÆST', [round(float(np.linalg.norm(pr - x, axis=1).min()), 1) for x in q])
    gera('metoprolol', A, lambda a: a[1] == 'CAU', auka=80, fram=0.4)
if vill('lisinopril'):
    A = [a for a in lesa('1O86.pdb') if a[2] == 'A' and (a[5] or a[1] == 'LPR')]; gera('lisinopril', A, lambda a: a[1] == 'LPR', himna=False, hyrn=24000, fram=0.4, auka=-60)
    print('LPR', X([a for a in A if a[1] == 'LPR']).std(0))
if vill('loratadin'):
    # H1-viðtaki með deslóratadíni, virka efninu sem lóratadín verður að. BRIL-bútnum er sleppt. Lega í himnu er tekin af sama viðtaka með histamíni.
    B = [a for a in upp(lesa('opm_7dfl.pdb')) if a[2] == 'R' and a[5]]; A = [a for a in lesa('8X64.pdb') if a[2] == 'B' and ((a[5] and not 300 < a[3] < 405) or a[1] == 'Y5R')]
    gera('loratadin', leggja(A, B), lambda a: a[1] == 'Y5R', fram=0.4, auka=0)
if vill('escitalopram'):
    A = [a for a in upp(lesa('opm_5i71.pdb')) if a[2] == 'A' and (a[5] or a[1] == '68P')]; gera('escitalopram', A, lambda a: a[1] == '68P', hyrn=24000, fram=0.4, auka=0)
    # Spegilmyndin R: sama sameind með x snúið við. Snúningurinn leggur flata hringakerfið í R ofan á það sama í S svo hinir armarnir lendi hvor á öðrum stað.
    p = 'src/data/mork/escitalopram.json'; d = json.load(open(p)); a = d['lyf']['a']; Q = np.array([x[1:4] for x in a]); Q -= Q.mean(0); T = [set() for _ in a]
    for i, j in d['lyf']['t']: T[i].add(j); T[j].add(i)
    m = next(i for i, x in enumerate(a) if x[0] == 'C' and len(T[i]) == 4 and any(a[j][0] == 'O' for j in T[i])); o = next(j for j in T[m] if a[j][0] == 'O'); c3 = next(j for j in T[o] if j != m)
    hr = next(j for j in T[m] if a[j][0] == 'C' and T[j] & T[c3] - {m, o}); c3a = next(iter(T[hr] & T[c3] - {m, o})); h = [m, o, c3, hr, c3a]
    leit = [j for j in T[hr] if j not in h] + [j for j in T[c3a] if j not in h]; h += leit; h += [k for j in leit for k in T[j] if k not in h and any(k in T[i] for i in leit)]
    R0 = Q * [-1, 1, 1]; R, t = kabsch(R0[h], Q[h]); e = np.linalg.norm(R0 @ R + t - Q, axis=1); print('SPEGILL', len(a), 'atóm, hringur', len(h), 'frávik í hring', round(float(e[h].max()) * 17, 2), 'mest annars', round(float(e.max()) * 17, 2))
    d['speg'] = {'S': [[a[i][0], *np.round(Q[i] * 17, 3).tolist()] for i in range(len(a))], 'b': [[i, j] for i, j in d['lyf']['t']], 'M': np.round(R, 4).tolist(), 't': np.round(t * 17, 3).tolist(), 'h': sorted(int(i) for i in h)}; json.dump(d, open(p, 'w'), separators=(',', ':'))
if vill('pillan'):
    # Hormónabindihluti prógesterónviðtaka úr mönnum með levónorgestreli.
    A = [a for a in lesa('3D90.pdb') if a[2] == 'A' and (a[5] or a[1] == 'NOG')]; gera('pillan', A, lambda a: a[1] == 'NOG', himna=False, skali=1.5, fram=0.4, auka=-40)
if vill('oseltamivir'):
    # Neuramínidasi N1 úr inflúensuveiru með virka formi oseltamivírs. Ein af fjórum eins einingum.
    A = [a for a in lesa('2HU4.pdb') if a[2] == 'A' and (a[5] or a[1] == 'G39')]; gera('oseltamivir', A, lambda a: a[1] == 'G39', himna=False, skali=1.4, fram=0.4, auka=20)
if vill('digoxin'):
    # Natríum-kalíumdælan úr svínsnýra með dígoxíni.
    A = upp(lesa('opm_7ddh.pdb')); gera('digoxin', [a for a in A if a[5] or a[1] == 'DGX'], lambda a: a[1] == 'DGX', hyrn=24000, fram=0.4, auka=-60)
if vill('dolutegravir'):
    # Integrasi HIV-1 á endum veiru-DNA með dólútegravíri. Sýnt er annað af tveimur eins sætum lyfsins.
    A = lesa('8FN7.cif'); kj = lambda c: [a for a in A if a[2] == c]; print({c: (len(kj(c)), kj(c)[0][1]) for c in sorted({a[2] for a in A})}); l = sorted({(a[2], a[3]) for a in A if a[1] == 'DLU'}); dna = [a for a in A if a[1] in ('DA', 'DC', 'DG', 'DT')]
    gera('dolutegravir', [a for a in A if (a[5] and a not in dna) or (a[1] == 'DLU' and (a[2], a[3]) == l[0])], lambda a: a[1] == 'DLU', himna=False, hyrn=24000, skali=0.8, fram=0.6, auka=72, fylgja={'dna': dna})
if vill('ondansetron'):
    # 5-HT3A-viðtaki úr mús með ondansetróni. Fimm eins einingar mynda göng í miðjunni og lyfið situr milli tveggja þeirra. Fjögur aukasæti eru tóm hér.
    A = [a for a in upp(lesa('opm_6w1m.pdb')) if a[2] in 'ABCDE' and (a[5] or a[1] == 'S87')]; er = lambda a: a[1] == 'S87' and a[2] == 'A'
    gera('ondansetron', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-112, skali=0.8, fylgja={'mitt': [a for a in A if a[5] and a[0] == 'CA' and abs(a[6][2]) < 8]})
    v = np.array([v.co for v in D.objects['mitt'].data.vertices]); print('MITT', np.round(v.mean(0), 2).tolist()); D.objects.remove(D.objects['mitt'])
if vill('loperamid'):
    # P-glýkóprótein úr mönnum, dælan sem hendir lóperamíði út úr æðaveggnum í heilanum. Aðeins sneitt af framhliðinni. Merkta sameindin er ATP, ekki lyfið.
    A = [a for a in upp(lesa('opm_6c0v.pdb')) if a[2] == 'A' and (a[5] or a[1] == 'ATP')]; gera('loperamid', A, lambda a: a[1] == 'ATP', fram=14, skali=0.6)
if vill('venlafaxin'):
    # LeuBAT (sjá fluoxetin) með desvenlafaxíni, virka niðurbrotsefninu sem lifrin býr til úr venlafaxíni.
    gera('venlafaxin', [a for a in upp(lesa('opm_4mm7.pdb')) if a[2] == 'A' and (a[5] or a[1] == '29J')], lambda a: a[1] == '29J', hyrn=24000, fram=0.4, auka=-30)
if vill('bupropion'):
    # Noradrenalínferja úr mönnum (8WTX) með búprópíóni, opin inn á við. Himnumiðjan er sett við miðvasann því OPM-lega fannst ekki.
    A = [a for a in lesa('8WTX.pdb') if a[2] == 'A' and (a[5] or a[1] == 'Y60')]; A = upp(med(A, X(A) - np.array([0, 0, 127]))); gera('bupropion', A, lambda a: a[1] == 'Y60', hyrn=24000, fram=0.4, auka=-10)
if vill('mirtazapin'):
    # H1-viðtaki úr mönnum með doxepíni (3RZE). Engin bygging fannst með mirtazapíni en merkt doxepín var notað til að mæla bindingu þess á sama stað. T4-lýsósímbútnum (1000+) er sleppt.
    A = [a for a in upp(lesa('opm_3rze.pdb')) if a[2] == 'A' and ((a[5] and a[3] < 1000) or a[1] == '5EH')]; gera('mirtazapin', A, lambda a: a[1] == '5EH', hyrn=24000, fram=0.4, auka=-75)
if vill('tiotropium'):   # M3-múskarínviðtaki úr rottu með tíótrópíum (4U15, 0HK), lagður í himnulegu OPM. Hjálparprótein (T4L) sleppt.
    B = upp(lesa('opm_4u15.pdb')); nr = {a[3] for a in B if a[5]}; A = leggja([a for a in lesa('4U15.cif') if a[2] == 'A' and (a[5] and a[3] in nr or a[1] == '0HK')], B); gera('tiotropium', A, lambda a: a[1] == '0HK', hyrn=24000, fram=0.4, auka=0)
if vill('budesonid'):   # Hormónabindihluti sykursteraviðtakans úr mönnum með búdesóníði (5NFP, 8W5)
    A = [a for a in lesa('5NFP.cif') if a[2] == 'A' and a[5] or a[1] == '8W5']; gera('budesonid', A, lambda a: a[1] == '8W5', himna=False, skali=1.5, fram=0.4)
if vill('montelukast'):   # CysLT1-viðtaki úr mönnum með zafírlúkasti (6RZ5), skyldu lyfi. Engin opin bygging fannst með montelúkasti. Samrunapróteininu BRIL (224–329 í OPM-skránni) er sleppt.
    A = [a for a in upp(lesa('opm_6rz5.pdb')) if a[2] == 'A' and (a[5] and not 224 <= a[3] <= 329 or a[1] == 'ZLK')]; gera('montelukast', A, lambda a: a[1] == 'ZLK', hyrn=24000, fram=0.4, auka=0)
if vill('lox'):   # 5-lípoxýgenasi úr mönnum (3O8Y), ensímið sem byrjar smíði leukótríena
    A = [a for a in lesa('3O8Y.cif') if a[2] == 'A' and a[5]]; q = X(A) - X(A).mean(0); R = np.linalg.svd(q, full_matrices=False)[2]; R[2] = np.cross(R[0], R[1]); A = med(A, q @ R.T); hreint(); D, C = bpy.data, bpy.context; S = 1 / 34; yfirbord('mark', A, 12000, h=1.5); q = X(A) * S; print('MARK lox', q.min(0), q.max(0)); vista(os.path.abspath('likon/mark-lox.glb'))
if vill('sildenafil'):   # Virki hluti PDE5 úr mönnum með síldenafíli (1TBF)
    A = [a for a in lesa('1TBF.cif') if a[5] or a[1] == 'VIA']; gera('sildenafil', A, lambda a: a[1] == 'VIA', himna=False, skali=1.4, fram=0.4)
for nafn, skra, lit in (('pde6', '8UGB.cif', 'A'), ('sgc', '8HBH.cif', 'B')):   # PDE6 úr stöfum nautgripa og NO-viðtakinn (guanýlatsýklasi) úr mönnum. Upphaf keðjunnar vísar upp, virki hlutinn niður.
    if vill(nafn):
        A = [a for a in lesa(skra) if a[5]]; k = [a for a in A if a[2] in 'AB' and a[0] == 'CA']; m = {c: sorted(a[3] for a in k if a[2] == c) for c in 'AB'}; h = lambda a: a[3] < m[a[2]][len(m[a[2]]) // 2]
        u = X([a for a in k if h(a)]).mean(0) - X([a for a in k if not h(a)]).mean(0); u /= np.linalg.norm(u); q = X(k); q = q - q.mean(0); q -= np.outer(q @ u, u); x = np.linalg.svd(q, full_matrices=False)[2][0]; R = np.stack([x, u, np.cross(x, u)], 1)
        q = X(A) @ R; A = med(A, q - q.mean(0)); hreint(); D, C = bpy.data, bpy.context; S = 1 / 34; yfirbord('mark', A, 14000, h=1.5); q = X(A) * S; print('MARK', nafn, q.min(0), q.max(0)); vista(os.path.abspath(f'likon/mark-{nafn}.glb'))
if vill('spironolakton'):   # Hormónabindihluti aldósterónviðtakans (MR) úr mönnum með spírónólaktóni (3VHU, SNL)
    A = [a for a in lesa('3VHU.cif') if a[5] or a[1] == 'SNL']; gera('spironolakton', A, lambda a: a[1] == 'SNL', himna=False, skali=1.5, fram=0.4)
if vill('androgen'):   # Hormónabindihluti andrógenviðtakans úr mönnum með testósteróni (2AM9)
    A = [a for a in lesa('2AM9.cif') if a[2] == 'A' and a[5] or a[1] == 'TES']; gera('androgen', A, lambda a: a[1] == 'TES', himna=False, skali=1.5, fram=0.4)
if vill('enac'):   # Natríumgöngin ENaC úr mönnum (6WTH), hlutinn utan frumu. Endarnir sem snúa að himnunni vísa niður.
    A = [a for a in lesa('6WTH.cif') if a[2] in 'ABC' and a[5]]; ca = {c: X([a for a in A if a[2] == c and a[0] == 'CA']) for c in 'ABC'}
    u = np.mean([v.mean(0) for v in ca.values()], 0) - np.mean([(v[0] + v[-1]) / 2 for v in ca.values()], 0); u /= np.linalg.norm(u); x = np.cross(u, [0, 0, 1]); x /= np.linalg.norm(x); R = np.stack([x, u, np.cross(x, u)], 1)
    q = X(A) @ R; A = med(A, q - q.mean(0)); hreint(); D, C = bpy.data, bpy.context; S = 1 / 34; yfirbord('mark', A, 14000, h=1.5); q = X(A) * S; print('MARK enac', q.min(0), q.max(0)); vista(os.path.abspath('likon/mark-enac.glb'))
if vill('aripiprasol'):   # 7E2Z, 5-HT1A-viðtaki úr mönnum með aripíprasóli (9SC) og Gi-próteini
    A = upp(lesa('opm_7e2z.pdb')); gera('aripiprasol', [a for a in A if a[2] == 'R' and (a[5] or a[1] == '9SC')], lambda a: a[1] == '9SC', fylgja=gprot(A, 'A', 'BG'))
if vill('quetiapin'):
    # D2-viðtaki úr mönnum með risperidóni (6CM4), skyldu lyfi. Engin opin bygging fannst með quetíapíni. T4-lýsósímbútnum (1000+) er sleppt.
    A = [a for a in upp(lesa('opm_6cm4.pdb')) if a[2] == 'A' and ((a[5] and a[3] < 1000) or a[1] == '8NU')]; gera('quetiapin', A, lambda a: a[1] == '8NU', hyrn=24000, fram=0.4, auka=0)
if vill('metotrexat'):
    # Díhýdrófólatredúktasi úr mönnum (1U72) með metótrexati í virka setinu. Hjálparefnið NADPH í næsta vasa er sleppt svo lyfið sjáist.
    A = [a for a in lesa('1U72.pdb') if a[2] == 'A' and (a[5] or a[1] == 'MTX')]; gera('metotrexat', A, lambda a: a[1] == 'MTX', himna=False, skali=1.45, fram=0.5, auka=-20)
if vill('adalimumab'):
    # TNF úr mönnum (þrennd, 1TNF) með Fab-armi adalímúmabs (3WD5) lagðan á hverja einingu. TNF-viðtaki 1 er sóttur í 7KPB og lagður á sama TNF.
    ca = lambda B: {a[3]: np.array(a[6]) for a in B if a[0] == 'CA'}; kj = lambda B, c: [a for a in B if a[2] in c]
    def ofan(B, par):
        P, Q = [], []
        for x, y in par: u, v = ca(x), ca(y); n = sorted(set(u) & set(v)); P += [u[k] for k in n]; Q += [v[k] for k in n]
        P, Q = np.array(P), np.array(Q); ro, t = kabsch(P, Q); return med(B, X(B) @ ro + t), round(float(np.sqrt(((P @ ro + t - Q) ** 2).sum(1).mean())), 2)
    T, A, K = [[a for a in lesa(f) if a[5]] for f in ('1TNF.pdb', '3WD5.pdb', '7KPB.pdb')]; F = [ofan(kj(A, 'LH'), [(kj(A, 'A'), kj(T, c))]) for c in 'ABC']; print('FAB', [f[1] for f in F])
    vt = kj(K, 'E'); naer = sorted('ABC', key=lambda c: np.linalg.norm(X(kj(K, c))[:, None] - X(vt)[None, ::5], axis=2).min(0).mean())[:2]; V = sorted([ofan(vt, [(kj(K, naer[0]), kj(T, p)), (kj(K, naer[1]), kj(T, q))]) for p, q in ('AB', 'BA', 'BC', 'CB', 'CA', 'AC')], key=lambda v: v[1])[:3]; print('VIDTAKI', [v[1] for v in V])
    m = X(T).mean(0); fm = [X(f[0]).mean(0) for f in F]; as_ = snid(np.cross(fm[1] - fm[0], fm[2] - fm[0])); hali = lambda v: X(v)[-60:].mean(0) - m
    if hali(V[0][0]) @ as_ > 0: as_ = -as_          # himnuendi viðtakans vísar niður
    e1 = hali(V[0][0]); e1 = snid(e1 - as_ * (e1 @ as_)); B3 = np.stack([e1, as_, np.cross(e1, as_)], 1); g = lambda B: med(B, (X(B) - m) @ B3)
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, B, v in [('tnf', T, 16000)] + [(f'fab{k}', F[k][0], 9000) for k in range(3)] + [(f'vidtaki{k}', V[k][0], 5000) for k in range(3)]:
        B = g(B); P = X(B) * S; print('NET', n, P.min(0).round(2), P.max(0).round(2), 'hali', P[-60:].mean(0).round(2)); yfirbord(n, B, v, h=1.2)
    print('SKARAST', [int((np.linalg.norm(X(f[0])[:, None] - X(V[0][0])[None, ::3], axis=2).min(1) < 2.5).sum()) for f in F], 'atóm í Fab lenda á viðtaka'); vista(os.path.abspath('likon/mark-adalimumab.glb'))
if vill('hydroxyklorokin'):
    # TLR9 úr hesti, tvíliða með tveimur DNA-bútum (3WPC). Samhverfuásinn er lóðréttur og himnuendarnir vísa niður. Lyfið sjálft er ekki í skránni.
    A = lesa('3WPC.pdb'); pr = [a for a in A if a[2] in 'AB' and a[5]]; dna = [a for a in A if a[1] in ('DA', 'DC', 'DG', 'DT')]; c = {k: {a[3]: np.array(a[6]) for a in pr if a[2] == k and a[0] == 'CA'} for k in 'AB'}; n = sorted(set(c['A']) & set(c['B']))
    P, Q = np.array([c['A'][k] for k in n]), np.array([c['B'][k] for k in n]); m = (P.mean(0) + Q.mean(0)) / 2; v = snid(P.mean(0) - Q.mean(0)); as_ = (P + Q)[0] / 2 - m; R, t = kabsch(P, Q); w, U = np.linalg.eig(R); as_ = snid(np.real(U[:, np.argmin(abs(w - 1))])); hali = (P[-20:].mean(0) + Q[-20:].mean(0)) / 2 - m
    if hali @ as_ > 0: as_ = -as_
    v = snid(v - as_ * (v @ as_)); B3 = np.stack([v, as_, np.cross(v, as_)], 1); hreint(); D, C = bpy.data, bpy.context; S = 1 / 26
    for nafn, B, h in (('tlr', pr, 26000), ('dna', dna, 5000)): B = med(B, (X(B) - m) @ B3); print('NET', nafn, (X(B) * S).min(0).round(2), (X(B) * S).max(0).round(2)); yfirbord(nafn, B, h, h=1.3)
    vista(os.path.abspath('likon/mark-hydroxyklorokin.glb'))
if vill('sulfasalasin'):
    # Azóredúktasi úr bakteríu með balsalasíði, náskyldu lyfi með sama tengi (3LT5). NF-kB með IkB-alfa (1IKN) og NF-kB á DNA (1VKX). Lyfið er notað til að snúa ensíminu og ekki teiknað.
    as3 = lambda x, y: np.stack([x, y, np.cross(x, y)], 1); pca = lambda P: np.linalg.svd(P - P.mean(0), full_matrices=False)[2]
    E, N, G = lesa('3LT5.pdb'), lesa('1IKN.pdb'), lesa('1VKX.pdb'); pe = [a for a in E if a[5]]; l = X([a for a in E if a[1] == 'BLQ']); m = X(pe).mean(0); print('BLQ', len(l))
    fr = snid(X([a for a in E if a[1] == 'BLQ' and a[2] == [b for b in E if b[1] == 'BLQ'][0][2]]).mean(0) - m); x = pca(X(pe))[0]; x = snid(x - fr * (x @ fr)); be = np.stack([x, np.cross(fr, x), fr], 1)
    pn = [a for a in N if a[5]]; mn = X(pn).mean(0); ik = X([a for a in pn if a[2] == 'D']).mean(0) - X([a for a in pn if a[2] != 'D']).mean(0); y = snid(ik); x = pca(X(pn))[0]; x = snid(x - y * (x @ y)); bn = as3(x, y)
    pg = [a for a in G if a[5]]; dg = [a for a in G if a[1] in ('DA', 'DC', 'DG', 'DT')]; md = X(dg).mean(0); x = pca(X(dg))[0]; y = X(pg).mean(0) - md; y = snid(y - x * (x @ y)); bg = as3(x, y)
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, B, o, R, v in [('ensim', pe, m, be, 16000), ('nfkb', [a for a in pn if a[2] != 'D'], mn, bn, 14000), ('ikb', [a for a in pn if a[2] == 'D'], mn, bn, 8000), ('adna', pg, md, bg, 14000), ('dna', dg, md, bg, 5000)]:
        B = med(B, (X(B) - o) @ R); P = X(B) * S; print('NET', n, P.min(0).round(2), P.max(0).round(2)); yfirbord(n, B, v, h=1.2)
    vista(os.path.abspath('likon/mark-sulfasalasin.glb'))
if vill('tosilizumab'):
    # IL-6, IL-6R og gp130 í heilu lagi (8D82), Fab-armur tósílízúmabs á IL-6R (8J6F) lagður á sama viðtaka, og CRP-fimmliða (1B09). Annað IL-6R sést ekki í miðjum hópnum en er með. Hnit eru sameiginleg svo allt fellur saman.
    A = [a for a in lesa('8D82.pdb') if a[5]]; v = lambda c, lo=0, hi=9999: [a for a in A if a[2] in c and lo <= int(a[3]) <= hi]; mid = lambda B: X(B).mean(0)
    y = snid(mid(v('DH')) - mid(v('AE', 520))); x = mid(v('A', 520)) - mid(v('E', 520)); x = snid(x - y * (x @ y)); R = np.stack([x, y, np.cross(x, y)], 1); o = mid(v('AE', 520))
    F = [a for a in lesa('8J6F.pdb') if a[5]]; ca = lambda B: {int(a[3]): a[6] for a in B if a[0] == 'CA'}; p, q = ca([a for a in F if a[2] == 'I']), ca(v('C')); k = sorted(set(p) & set(q)); Rk, tk = kabsch(np.array([p[i] for i in k]), np.array([q[i] for i in k])); print('RMSD', len(k), np.sqrt((np.linalg.norm(np.array([p[i] for i in k]) @ Rk + tk - np.array([q[i] for i in k]), axis=1) ** 2).mean()).round(2))
    print('ENDI', ((ca(v('C'))[max(ca(v('C')))] - o) @ R / 17).round(2), ((ca(v('A'))[max(ca(v('A')))] - o) @ R / 17).round(2))
    Fb = [a for a in F if a[2] in 'HL']; Fb = med(Fb, X(Fb) @ Rk + tk); U = lesa('1B09.pdb'); U = [a for a in U if a[5]]; mu = mid(U); W = np.linalg.svd(X(U) - mu, full_matrices=False)[2]
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, B, oo, RR, h in [('gpa', v('A'), o, R, 11000), ('gpb', v('E'), o, R, 11000), ('ra', v('C'), o, R, 7000), ('rb', v('G'), o, R, 7000), ('il6a', v('D'), o, R, 5000), ('il6b', v('H'), o, R, 5000), ('fab', Fb, o, R, 9000), ('crp', U, mu, W.T, 12000)]:
        B = med(B, (X(B) - oo) @ RR); P = X(B) * S; print('NET', n, P.min(0).round(2), P.max(0).round(2)); yfirbord(n, B, h, h=1.2)
    vista(os.path.abspath('likon/mark-tosilizumab.glb'))
if vill('selekoxib'):
    # COX-2 (mús) með selekoxíbi, heil eining í sömu stöðu og önnur ensím.
    A = [a for a in lesa('3LN1.pdb') if a[2] == 'A']; er = lambda a: a[1] == 'CEL'
    gera('selekoxib', [a for a in A if a[5] or er(a)], er, himna=False, hyrn=24000, fram=0.4, auka=30, skali=1.2)
if vill('coxvasi'):
    # Nærmynd af vasanum í COX-2 (3LN1) og COX-1 (3N8Y, sauðfé) í sömu stöðu. Skurðurinn liggur í gegnum lyfið, hliðarvasann og sætið þar sem valín (COX-2) eða ísóleucín (COX-1) er.
    B = [a for a in lesa('3LN1.pdb') if a[2] == 'A']; O = [a for a in lesa('3N8Y.pdb') if a[2] == 'B' and a[5]]; O = leggja(O, [a for a in B if a[5]])
    l = [a for a in B if a[1] == 'CEL']; at = lambda A, r, n: np.array([a[6] for a in A if a[5] and a[3] == r and a[0] == n][0]); s = [np.array(a[6]) for a in l if a[4] == 'S'][0]; c = X(l).mean(0)
    print([(r, [a[1] for a in B if a[3] == r and a[0] == 'CA']) for r in (106, 371, 499, 509, 516)], [(r, [a[1] for a in O if a[3] == r and a[0] == 'CA']) for r in (120, 385, 513, 523, 530)])
    y = at(B, 371, 'CA') - at(B, 106, 'CA'); z = np.cross(s - c, y); z /= np.linalg.norm(z); y -= z * (y @ z); y /= np.linalg.norm(y); x = np.cross(y, z); R = np.stack([x, y, z], 1)
    n = lambda A: med(A, (X(A) - c) @ R); B, O, l = n(B), n(O), n(l); hreint(); D, C = bpy.data, bpy.context; S = 1 / 4.6
    naer = lambda A: [a for a in A if a[5] and math.hypot(a[6][0], a[6][1]) < 15 and abs(a[6][2]) < 9]; ut = {'lyf': sameind(l)}
    for nafn, A, r in (('cox2', B, 509), ('cox1', O, 523)):
        yfirbord(nafn, naer(A), 16000, sker=0.6, h=0.6, sig=1.45); h = [a for a in A if a[3] == r and a[5] and a[0] not in ('N', 'C', 'O')]; ut[nafn] = sameind(h); print(nafn, h[0][1], [np.round(np.array(a[6]) * S, 2).tolist() for a in h])
    vista(os.path.abspath('likon/mark-coxvasi.glb')); json.dump(ut, open('src/data/mork/coxvasi.json', 'w'), separators=(',', ':')); print('BRENNISTEINN', [round(float(q) * S, 2) for q in [a for a in l if a[4] == 'S'][0][6]])
if vill('interferon'):
    # IFNAR1 og IFNAR2 úr mönnum utan á himnunni (3SE4, þar er interferón omega á milli) og interferón beta úr mönnum (1AU1) lagt á sama stað. 81 kolefni fellur saman með 1,3 Å fráviki.
    A = [a for a in lesa('3SE4.pdb') if a[5]]; v = lambda c: [a for a in A if a[2] == c]; Rk = np.array([[-0.6073, 0.60338, 0.51683], [0.11151, 0.70884, -0.6965], [-0.78661, -0.36535, -0.49776]]); tk = np.array([65.267, -42.542, 6.027])
    B = [a for a in lesa('1AU1.pdb') if a[5] and a[2] == 'A']; B = med(B, X(B) @ Rk + tk); endi = lambda c: X(v(c)[-12:]).mean(0); eA, eC = endi('A'), endi('C')
    y = X(B).mean(0) - (eA + eC) / 2; y /= np.linalg.norm(y); x = eA - eC; x -= y * (x @ y); x /= np.linalg.norm(x); R = np.stack([x, y, np.cross(x, y)], 1); o = X(v('A') + v('C')).mean(0); S = 1 / 17
    hreint(); D, C = bpy.data, bpy.context; print('ENDAR', ((eA - o) @ R * S).round(2), ((eC - o) @ R * S).round(2))
    for n, Q, h in (('r1', v('A'), 11000), ('r2', v('C'), 9000), ('ifn', B, 9000)): Q = med(Q, (X(Q) - o) @ R); P = X(Q) * S; print('NET', n, P.min(0).round(2), P.max(0).round(2), P.mean(0).round(2)); yfirbord(n, Q, h, h=1.0)
    vista(os.path.abspath('likon/mark-interferon.glb'))
if vill('keap'):
    # BTB-hluti KEAP1 úr mönnum með dímetýlfúmarati fast á Cys151 (7X4W). Tvær keðjur saman, báðar Cys151 snúa að áhorfanda.
    A = [a for a in lesa('7X4W.pdb') if a[2] in 'AD' and (a[5] or a[1] == '9HB')]; l = {c: [a for a in A if a[1] == '9HB' and a[2] == c] for c in 'AD'}; pr = {c: [a for a in A if a[1] in AA and a[2] == c] for c in 'AD'}
    cy = {c: [a for a in pr[c] if a[3] == 151 and a[0] in ('CA', 'CB', 'SG') or a[3] == 151 and a[0] in ('N', 'C')] for c in 'AD'}; m = X(pr['A'] + pr['D']).mean(0)
    x = X(pr['D']).mean(0) - X(pr['A']).mean(0); x /= np.linalg.norm(x); z = (X(l['A']).mean(0) + X(l['D']).mean(0)) / 2 - m; print('Cys151 frá miðju', z, 'x', z @ x); z -= x * (z @ x); z /= np.linalg.norm(z); y = np.cross(z, x)
    c, s_ = math.cos(math.radians(35)), math.sin(math.radians(35)); z, y = z * c + y * s_, y * c - z * s_; R = np.stack([x, y, z], 1); n = lambda A: med(A, (X(A) - m) @ R)
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 12
    for k, c in (('fyrri', 'A'), ('seinni', 'D')): yfirbord(k, [a for a in n(pr[c])], 16000, h=0.9)
    q = X(n(pr['A'] + pr['D'])) * S; ut = {c: sameind(n(l[k])) for c, k in (('lyf1', 'A'), ('lyf2', 'D'))}; ut['s'] = [[round(float(v) * S, 3) for v in X(n([a for a in cy[k] if a[0] == 'SG']))[0]] for k in 'AD']; ut['kassi'] = [q.min(0).round(2).tolist(), q.max(0).round(2).tolist()]
    vista(os.path.abspath('likon/mark-keap.glb')); json.dump(ut, open('src/data/mork/keap.json', 'w'), separators=(',', ':')); print({k: ut[k] for k in ('s', 'kassi')}, len(ut['lyf1']['a']), len(ut['lyf2']['a']))
if vill('manngert'):
    # Heilt IgG1-mótefni úr mönnum (1HZH). Fastir hlutar, breytilegir hlutar og lykkjurnar sem snerta skotmarkið, hver í sínu neti. Fc-hlutinn vísar niður.
    A = [a for a in lesa('1HZH.pdb') if a[5] and a[1] in AA]; hl = {'fast': [], 'breyti': [], 'lykkjur': []}; kl = {}
    for c in 'HKLM':
        nr = []; [nr.append(a[3]) for a in A if a[2] == c and a[3] not in nr[-1:]]; r = ''.join(AA[next(a[1] for a in A if a[2] == c and a[3] == n)] for n in nr); th = c in 'HK'
        if th: w = r.index('W', 30); c3 = r.index('YYCAR') + 5; l3 = r.index('WGKG'); L = [(25, w), (w + 14, w + 31), (c3, l3)]; e = r.index('VIVSS') + 5
        else: w = r.index('W', 28); c3 = r.index('YYC') + 3; l3 = r.index('FGQG'); L = [(23, w), (w + 15, w + 22), (c3, l3)]; e = r.index('LERK') + 3
        print(c, [r[a:b] for a, b in L], r[:e][-8:]); kl[c] = ({nr[i] for a, b in L for i in range(a, b)}, set(nr[:e]))
    for a in A: hl['lykkjur' if a[3] in kl[a[2]][0] else 'breyti' if a[3] in kl[a[2]][1] else 'fast'].append(a)
    f1 = X([a for a in A if (a[2] == 'L' or a[2] == 'H' and a[3] < 230)]).mean(0); f2 = X([a for a in A if (a[2] == 'M' or a[2] == 'K' and a[3] < 230)]).mean(0); fc = X([a for a in A if a[2] in 'HK' and a[3] > 250]).mean(0)
    y = (f1 + f2) / 2 - fc; y /= np.linalg.norm(y); x = f2 - f1; x -= y * (x @ y); x /= np.linalg.norm(x); z = np.cross(x, y); R = np.stack([x, y, z], 1); m = X(A).mean(0)
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 24; n = lambda A: med(A, (X(A) - m) @ R)
    for k, h in (('fast', 26000), ('breyti', 12000), ('lykkjur', 9000)): yfirbord(k, n(hl[k]), h, h=1.2)
    q = X(n(A)) * S; oddur = [X(n([a for a in hl['lykkjur'] if a[2] in c])).mean(0) * S for c in ('HL', 'KM')]
    ut = {'kassi': [q.min(0).round(2).tolist(), q.max(0).round(2).tolist()], 'oddar': [o.round(2).tolist() for o in oddur]}
    vista(os.path.abspath('likon/mark-manngert.glb')); json.dump(ut, open('src/data/mork/manngert.json', 'w'), separators=(',', ':')); print(ut)
if vill('tenofovir'):
    # Bakriti HIV-1 með DNA og virku tenófóvíri (1T05). DNA liggur lárétt í lófa ensímsins og horft er inn í lófann. FTC-TP kemur úr 6UJX, í sömu stöðu.
    A = lesa('1T05.pdb'); E = [a for a in lesa('6UJX.pdb')]; p66 = [a for a in A if a[2] == 'A' and a[5] and a[1] in AA]; q66 = [a for a in E if a[2] == 'A' and (a[5] or a[1] == '1RY')]
    l = [a for a in A if a[1] == 'TNV']; f = [a for a in leggja(q66, p66) if a[1] == '1RY']; pr = [a for a in A if a[2] in 'AB' and a[5] and a[1] in AA]; T = [a for a in A if a[2] == 'T' and a[1] not in ('HOH', 'MG', 'GOL')]; P = [a for a in A if a[2] == 'P' and a[1] not in ('HOH', 'MG', 'GOL')]
    print('T', sorted({(a[3], a[1]) for a in T}), 'P', sorted({(a[3], a[1]) for a in P})); d = X(T + P); c = X(l).mean(0); x = np.linalg.svd(d - d.mean(0))[2][0]; x = x if (c - d.mean(0)) @ x > 0 else -x
    z = d.mean(0) - X(p66).mean(0); z -= x * (z @ x); z /= np.linalg.norm(z); y = np.cross(z, x); R = np.stack([x, y, z], 1); m = (d.mean(0) + c) / 2; n = lambda A: med(A, (X(A) - m) @ R)
    pr, T, P, l, f = map(n, (pr, T, P, l, f)); hreint(); D, C = bpy.data, bpy.context; S = 1 / 15
    yfirbord('mark', pr, 26000, h=1.3, sker=float(X(l)[:, 2].mean()) + 5); yfirbord('snid', T, 7000, h=0.8, sig=1.4); yfirbord('nyr', P, 7000, h=0.8, sig=1.4); q = X(pr) * S
    o3 = lambda A: max(A, key=lambda a: a[3])[3]; e = [a for a in P if a[3] == o3(P)]
    ut = {'lyf': sameind(l), 'ftc': sameind(f), 'endi': [round(float(v) * S, 3) for v in X(e).mean(0)], 'vasi': [round(float(v) * S, 3) for v in X(l).mean(0)], 'kassi': [q.min(0).round(2).tolist(), q.max(0).round(2).tolist()]}
    vista(os.path.abspath('likon/mark-tenofovir.glb')); json.dump(ut, open('src/data/mork/tenofovir.json', 'w'), separators=(',', ':')); print({k: ut[k] for k in ('endi', 'vasi', 'kassi')}, [a[0] for a in l], [a[0] for a in f])
if vill('kolkisin'):
    # Túbúlín (alfa 1B og beta 2B) með kolkisíni á mótum keðjanna (4O2B, keðjur A og B). Beta-einingin snýr upp, að plúsendanum. Kubbarnir pipa_a og pipa_b eru sama tvennd úr heilli örpíplu (6DPU), í hnitum þar sem x vísar út frá miðju píplunnar og y er lengdarásinn.
    A = [a for a in lesa('4O2B.pdb') if (a[2] in 'AB' and a[5]) or (a[1] == 'LOC' and a[2] == 'B')]; m = {k: X([a for a in A if a[2] == k and a[5]]).mean(0) for k in 'AB'}; y = snid(m['B'] - m['A']); x = snid(np.cross(y, [0.3, 0.5, 0.8])); A = med(A, X(A) @ np.stack([x, y, np.cross(x, y)], 1))
    gera('kolkisin', A, lambda a: a[1] == 'LOC', himna=False, skali=1.0, fram=0.6, auka=-40, hyrn=22000)
    B = [a for a in lesa('6DPU.pdb') if a[5]]; c = {k: {a[3]: a[6] for a in B if a[2] == k and a[0] == 'CA'} for k in sorted({a[2] for a in B})}; mm = {k: np.mean(list(v.values()), 0) for k, v in c.items()}; print('KEDJUR', {k: v.round(0).tolist() for k, v in mm.items()})
    def af(i, j): r = sorted(set(c[i]) & set(c[j])); return kabsch(np.array([c[i][q] for q in r]), np.array([c[j][q] for q in r]))
    al, be = 'ACEJKL', 'BDFGHI'; hl = []
    for i in al:
        for j in al:
            if i != j:
                R, tt = af(i, j); g = np.degrees(np.arccos(np.clip((np.trace(R) - 1) / 2, -1, 1))); d = mm[j] - mm[i]
                if abs(g) > 15 and np.linalg.norm(d) < 60: hl.append((i, j, R, tt, g))
                elif g < 5 and np.linalg.norm(d) < 95: ends = (i, j, d)
    i, j, d = ends; bn = min(be, key=lambda k: np.linalg.norm(mm[k] - mm[i])); ax = snid(d); ax = ax if (mm[bn] - mm[i]) @ ax > 0 else -ax; nb = [k for k in be if (mm[k] - mm[i]) @ ax > 0 and np.linalg.norm(mm[k] - mm[i]) < 60]; bn = min(nb, key=lambda k: np.linalg.norm((mm[k] - mm[i]) - ((mm[k] - mm[i]) @ ax) * ax))
    _, _, R, tt, g = hl[0]; M = np.eye(3) - R; pp = np.linalg.lstsq(M.T, tt, rcond=None)[0]; print('PIPA', 'horn', round(float(g), 1), 'endurtekning', round(float(np.linalg.norm(d)), 1), 'par', i, bn, 'hlid', [((mm[q[1]] - mm[q[0]]) @ ax).round(1) for q in hl])
    P = [a for a in B if a[2] in (i, bn)]; mi = X(P).mean(0); ut = mi - pp; ut -= (ut @ ax) * ax; print('RADIUS', round(float(np.linalg.norm(ut)), 1)); ut = snid(ut); print('SNUNINGUR', [(round(float((mm[q[1]] - mm[q[0]]) @ np.cross(ut, ax))), round(float((mm[q[1]] - mm[q[0]]) @ ax), 1)) for q in hl if q[0] == i]); F = np.stack([ut, ax, np.cross(ut, ax)], 1); P = med(P, (X(P) - mi) @ F); S = 1 / 17
    yfirbord('pipa_a', [a for a in P if a[2] == i], 900, h=1.8, sig=2.6, iso=0.7); yfirbord('pipa_b', [a for a in P if a[2] == bn], 900, h=1.8, sig=2.6, iso=0.7); print('PIPUBOX', (X(P).min(0) * S).round(2), (X(P).max(0) * S).round(2)); vista(os.path.abspath('likon/mark-kolkisin.glb'))
if vill('rituximab'):
    # CD20-tvíliða í himnu (6VJA, lega úr OPM) með tveimur Fab-örmum rítúxímabs, og gatið sem magnaprótein C9 mynda (5FMW, aðeins alfa-kolefni). Gatið er í eigin hnitum með miðás lóðréttan og himnuendann niður.
    A = upp(lesa('opm_6vja.pdb')); A = [a for a in A if a[5]]; m = X([a for a in A if a[2] in 'CD']).mean(0) * np.array([1, 0, 1]); f1 = X([a for a in A if a[2] in 'HL']).mean(0) - X([a for a in A if a[2] in 'IM']).mean(0); th = math.atan2(f1[2], f1[0]); A = snua(med(A, X(A) - m), th); print('FAB', X([a for a in A if a[2] in 'HL']).mean(0).round(1))
    N = [a for a in lesa('5FMW.pdb') if a[0] == 'CA']; k = lambda c: np.array([a[6] for a in N if a[2] == c]); R, _ = kabsch(k('A'), k('B')); w, V = np.linalg.eig(R); ax = np.real(V[:, np.argmin(abs(w - 1))]); mn = X(N).mean(0); r = X(N) - mn; h = r @ ax; bil = np.linalg.norm(r - np.outer(h, ax), axis=1); ax = ax * (-1 if bil[h > np.percentile(h, 85)].mean() < bil[h < np.percentile(h, 15)].mean() else 1); print('C9', np.degrees(np.arccos((np.trace(R) - 1) / 2)).round(1), h.min().round(0), h.max().round(0), bil.max().round(0))
    x = snid(np.cross(ax, [0.3, 0.5, 0.8])); B = np.stack([x, ax, np.cross(x, ax)], 1); P = [N[0]]
    for a, b in zip(N, N[1:]):
        if a[2] == b[2] and np.linalg.norm(np.subtract(a[6], b[6])) < 4.5: P.append(a[:6] + (tuple((np.array(a[6]) + b[6]) / 2),))
        P.append(b)
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, Q, h in [('cd20a', 'C', 7000), ('cd20b', 'D', 7000), ('fab1', 'HL', 9000), ('fab2', 'IM', 9000)]: Q = [a for a in A if a[2] in Q]; q = X(Q) * S; print('NET', n, q.min(0).round(2), q.max(0).round(2)); yfirbord(n, Q, h, h=1.2)
    P = med(P, (X(P) - mn) @ B); q = X(P) * S; print('NET c9', q.min(0).round(2), q.max(0).round(2)); yfirbord('c9', P, 26000, h=2.2, sig=3.2, iso=0.6)
    vista(os.path.abspath('likon/mark-rituximab.glb'))
if vill('tofasitinib'):
    # Kínasahluti JAK1 úr mönnum með tófasítíníbi í ATP-vasanum (3EYG).
    A = [a for a in lesa('3EYG.pdb') if a[5] or a[1] in ('MI1', 'PTR')]; gera('tofasitinib', [a if a[1] == 'MI1' else a[:5] + (True,) + tuple(a[6:]) for a in map(tuple, A)], lambda a: a[1] == 'MI1', himna=False, skali=1.35, fram=0.5, auka=30)
    # Boðið frá himnu að kjarna, hver hluti í eigin hnitum: IL-2 með viðtakanum (2B5I), JAK1 úr mús í heilu lagi á viðtakabút (7T6F) og STAT1-tvíliða á DNA (1BF5, líffræðileg samsetning).
    as3 = lambda x, y: np.stack([snid(x - snid(y) * (x @ snid(y))), snid(y), np.cross(snid(x - snid(y) * (x @ snid(y))), snid(y))], 1); mid = lambda B: X(B).mean(0)
    V = [a for a in lesa('2B5I.pdb') if a[5]]; v = lambda c, lo=0, hi=9999: [a for a in V if a[2] in c and lo <= int(a[3]) <= hi]; mv = mid(v('ABC')); bv = as3(mid(v('B', 105)) - mid(v('C', 130)), mid(v('A')) - (mid(v('B', 105)) + mid(v('C', 130))) / 2)
    J = [a for a in lesa('7T6F.pdb') if a[5]]; j = lambda c, lo=0, hi=9999: [a for a in J if a[2] in c and lo <= int(a[3]) <= hi]; mj = mid(j('AB')); bj = as3(mid(j('A')) - mid(j('B')), mid(j('AB', 0, 420)) - mid(j('AB', 860)))
    T = lesa('1BF5_ab.pdb'); tp = [a for a in T if a[5]]; td = [a for a in T if a[1] in ('DA', 'DC', 'DG', 'DT', 'A', 'C', 'G', 'T')]; md = mid(td); bt = as3(np.linalg.svd(X(td) - md, full_matrices=False)[2][0], mid(tp) - md); print('PTR', [((mid([a for a in T if a[1] == 'PTR' and a[0] == 'P' and a[2] == k]) - md) @ bt / 17).round(2) for k in 'AD'])
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, B, o, R, h in [('il2', v('A'), mv, bv, 5000), ('vb', v('B'), mv, bv, 7000), ('vg', v('C'), mv, bv, 7000), ('va', v('D'), mv, bv, 5000), ('jaka', j('AC'), mj, bj, 14000), ('jakb', j('BD'), mj, bj, 14000), ('stata', [a for a in tp if a[2] == 'A'], md, bt, 9000), ('statb', [a for a in tp if a[2] == 'D'], md, bt, 9000), ('sdna', td, md, bt, 5000)]:
        B = med(B, (X(B) - o) @ R); P = X(B) * S; print('NET', n, P.min(0).round(2), P.max(0).round(2)); yfirbord(n, B, h, h=1.2)
    vista(os.path.abspath('likon/mark-tofabod.glb'))
if vill('leflunomid'):
    # Díhýdróórótat-dehýdrógenasi úr mönnum með teríflúnómíði, virka formi leflúnómíðs, í göngunum (1D3H). Lega við innri himnu hvatberans úr OPM. Órótat og FMN sitja innar og eru ekki teiknuð.
    A = upp([a for a in lesa('opm_1d3h.pdb') if a[5] or a[1] == 'A26']); gera('leflunomid', A, lambda a: a[1] == 'A26', himna=False, skali=1.15, fram=0.6, auka=40)
if vill('litium'):
    # Inósítólmónófosfatasi úr mönnum (4AS4), tvíliða, með magnesíumjónum og fosfati. Litíum er sett á magnesíumstað II þar sem kjarnsegulgreining sýndi að það binst (Asp90, Asp93 og Asp220).
    A = [a for a in lesa('4AS4.pdb') if a[5] or (a[1] == 'MG' and a[2] == 'A' and str(a[3]) == '502')]; A = [a if a[5] else ('LI', 'LI', a[2], a[3], 'LI') + tuple(a[5:]) for a in A]; gera('litium', A, lambda a: a[1] == 'LI', himna=False, skali=1.0, fram=0.8, auka=0)
if vill('lamotrigin'):
    # Natríumgöng (NaV1.7) úr mönnum með tveimur sameindum af lamótrigíni, í miðholinu og undir hliðinu. Aðeins alfa-einingin. Himnumiðja er metin af fitusameindunum í skránni.
    A = [a for a in lesa('8THH.pdb') if a[2] == 'A' and (a[5] or a[1] == 'IYJ')]; A = upp(med(A, X(A) - np.array([0, 0, 132]))); gera('lamotrigin', A, lambda a: a[1] == 'IYJ', hyrn=24000, fram=0.4, auka=0)
if vill('donepezil'):
    # Asetýlkólínesterasi úr mönnum með dónepezíli í djúpri gróf niður að hvarfstaðnum. Önnur af tveimur eins keðjum.
    A = [a for a in lesa('4EY7.pdb') if a[2] == 'A' and (a[5] or a[1] == 'E20')]; gera('donepezil', A, lambda a: a[1] == 'E20', himna=False, skali=1.05, fram=0.5, auka=-60)
if vill('levodopa'):
    # DOPA-dekarboxýlasi úr mönnum með karbídópa. Virka einingin er tvíliða og hvarfstaðurinn á mótum keðjanna. Skráin er líffræðileg samsetning 9GNS með seinni keðjuna nefnda B.
    A = [a for a in lesa('9GNS_ab.pdb') if a[5] or (a[1] in ('142', 'PLP'))]; er = lambda a: a[1] == '142' and a[2] == 'A'
    gera('levodopa', [a for a in A if a[5] or er(a)], er, himna=False, skali=0.75, fram=0.6, auka=-70)
if vill('famotidin'):
    # H2-viðtaki úr mönnum með famótidíni, í óvirkri lögun. Mótefnisbútarnir (C, H, L) voru hjálpartæki í tilrauninni.
    A = [a for a in upp(lesa('opm_7ul3.pdb')) if a[2] == 'A' and (a[5] or a[1] == 'FO9')]; gera('famotidin', A, lambda a: a[1] == 'FO9', auka=0)
if vill('fingolimod'):
    # S1P1-viðtaki úr mönnum með virka formi fingólímóðs og Gi-próteini. Mótefnisbúturinn (keðja E) var hjálpartæki í tilrauninni.
    A = upp(lesa('opm_7eo2.pdb')); gera('fingolimod', [a for a in A if a[2] == 'A' and (a[5] or a[1] == 'J89')], lambda a: a[1] == 'J89', auka=-40, fylgja=gprot(A, 'B', 'CD'))
if vill('allopurinol'):
    # Xanþínoxídasi úr kúamjólk með oxýpúrínóli, virka formi allópúrínóls. Önnur af tveimur eins keðjum.
    A = [a for a in lesa('3BDJ.pdb') if a[2] == 'A' and (a[5] or a[1] == '141')]; gera('allopurinol', A, lambda a: a[1] == '141', himna=False, skali=0.85, fram=0.6, auka=80)
if vill('prednisolon'):
    # Hormónabindihluti sykursteraviðtaka með prednisólóni. Próteinið er endurgerður forveri mannsviðtakans, stöðugri í kristal.
    A = [a for a in lesa('6W9K.pdb') if a[2] == 'A' and (a[5] or a[1] == 'TUA')]; gera('prednisolon', A, lambda a: a[1] == 'TUA', himna=False, skali=1.5, fram=0.4)
    print('TUA', X([a for a in A if a[1] == 'TUA']).std(0))
if vill('xylometazolin'):
    # Alfa-2A-viðtaki með oxýmetazólíni. Xýlómetazólín er sama sameind án OH-hópsins, svo súrefnið er tekið burt.
    A = upp(lesa('opm_7ejk.pdb')); print('OXY', [a[0] for a in A if a[1] == 'J5C']); gera('xylometazolin', [a for a in A if a[2] == 'R' and (a[5] or (a[1] == 'J5C' and a[4] != 'O'))], lambda a: a[1] == 'J5C', fylgja=gprot(A, 'A', 'BG'), fram=0.4, auka=60)
if vill('amoxicillin'):
    # PBP3, ensím sem setur krosstengin í vegg bakteríunnar. Amoxicillín er fast tengt við serínið í virka setinu.
    gera('amoxicillin', [a for a in lesa('6I1E.pdb') if a[2] == 'A' and (a[5] or a[1] == 'AXL')], lambda a: a[1] == 'AXL', himna=False, fram=0.4, auka=0)
if vill('warfarin'):
    # VKOR í himnu frymisnetsins. GFP var skeytt við próteinið til að fá það til að kristallast og er sleppt hér.
    A = upp(lesa('opm_6wv3.pdb')); gera('warfarin', [a for a in A if (a[5] and 146 <= int(a[3]) <= 299) or a[1] == 'SWF'], lambda a: a[1] == 'SWF', fram=0.4, skali=1.5, auka=45)
if vill('apixaban'):
    # Storkuþáttur Xa: þung og létt keðja með apixabani í virka setinu.
    gera('apixaban', [a for a in lesa('2P16.pdb') if a[5] or a[1] == 'GG2'], lambda a: a[1] == 'GG2', himna=False, fram=0.4, skali=1.15, auka=0)
if vill('fluoxetin'):
    # LeuBAT: ferja úr bakteríu þar sem 13 amínósýrum í vasanum var breytt svo hann líkist serótónínferjunni.
    gera('fluoxetin', [a for a in upp(lesa('opm_4mm8.pdb')) if a[2] == 'A' and (a[5] or a[1] == 'RFX')], lambda a: a[1] == 'RFX', hyrn=24000, fram=0.4, auka=-60)
if vill('cyp2d6'):
    # Lifrarensímið CYP2D6. Kínidín markar vasann, heme-hópurinn fylgir sem eigið yfirborð.
    A = [a for a in lesa('4WNU.pdb') if a[2] == 'A']; l = sorted({a[1] for a in A if not a[5]}); print(l); q = [x for x in l if x not in ('HEM', 'HOH', 'ZN', 'GOL', 'DMS', 'CL', 'NA')][0]; k = [a[3] for a in A if a[1] == q][0]
    gera('cyp2d6', [a for a in A if a[5] or (a[1] == q and a[3] == k)], lambda a: a[1] == q, himna=False, fram=0.4, fylgja={'heme': [a for a in A if a[1] == 'HEM']})
if vill('zolpidem'):
    # GABA-A-viðtaki með zolpidemi á mótum alfa- og gamma-eininga. Mótefnabútum (I til L) og tveimur aukasameindum í himnunni er sleppt.
    A = [a for a in upp(lesa('opm_8dd2.pdb')) if a[2] in 'ABCDE' and (a[5] or a[1] in ('R5R', 'ABU'))]; n = len(X([a for a in A if a[1] == 'ABU']))
    P = [a for a in A if a[5] or (a[1] == 'R5R' and a[2] == 'D')]; gera('zolpidem', P, lambda a: a[1] == 'R5R', hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'gaba': [a for a in A if a[1] == 'ABU']})
    v = np.array([v.co for v in D.objects['gaba'].data.vertices]); print('GABA', v[:3], [np.round(v[v[:, 0] * s > 0].mean(0), 2).tolist() for s in (-1, 1) if (v[:, 0] * s > 0).any()])
if vill('adrenalin'):
    # Beta-1-viðtaki úr mönnum með adrenalíni (7BTS). Mótefnabútnum er sleppt. Gs-prótein og lega í himnu úr 7DHI, náskyldum beta-2-viðtaka.
    B = upp(lesa('opm_7dhi.pdb')); A = [a for a in lesa('7BTS.pdb') if a[2] == 'A' and (a[5] and int(a[3]) > 1052 or a[1] == 'ALE')]; A = leggja(A, [a for a in B if a[2] == 'R' and a[5]])
    gera('adrenalin', A, lambda a: a[1] == 'ALE', hyrn=24000, fram=0.4, auka=80, fylgja=gprot(B, 'A', 'BG'))
if vill('insulin'):
    # Insúlínviðtakinn utan frumunnar (6PXV) í tveimur helmingum með fjórum insúlínum, virkir kínasar (1IR3) og insúlín í sexlingum með sinki (1ZNI). Tvífaldi samhverfuásinn er látinn standa lóðrétt.
    hreint(); D, C = bpy.data, bpy.context; S = 0.55 / 17
    A = [a for a in lesa('6PXV.pdb') if a[5]]; h = {k: {int(a[3]): a[6] for a in A if a[2] == k and a[0] == 'CA'} for k in 'AC'}; r = sorted(set(h['A']) & set(h['C'])); P, Q = np.array([h['A'][i] for i in r]), np.array([h['C'][i] for i in r])
    R, t = kabsch(P, Q); w, v = np.linalg.eig(R); y = np.real(v[:, np.argmin(abs(w - 1))]); y /= np.linalg.norm(y); m = (P.mean(0) + Q.mean(0)) / 2; nedst = np.mean([h['A'][i] for i in r if i > 850], 0) - m
    if nedst @ y > 0: y = -y
    x = Q.mean(0) - P.mean(0); x -= (x @ y) * y; x /= np.linalg.norm(x); M = np.stack([x, y, np.cross(x, y)], 1); A = med(A, (X(A) - m) @ M); print('SPEGLUN', round(float(np.trace(R)), 2), 'det', round(float(np.linalg.det(M)), 2))
    th = math.radians(-20); A = snua(A, th); lagst = min(X(A)[:, 1]); A = med(A, X(A) + [0, 27 - lagst, 0])
    mj = {k: X([a for a in A if a[2] == k]).mean(0) for k in 'DEFG'}; print('INS', {k: np.round(p * S, 2).tolist() for k, p in mj.items()})
    hop = {'mark': 'A', 'helft': 'C'}; vin = {k: [q for q in 'DEFG' if (mj[q][0] < 0) == (X([a for a in A if a[2] == c])[:, 0].mean() < 0)] for k, c in hop.items()}
    for n, c in hop.items(): yfirbord(n, [a for a in A if a[2] == c], 22000, h=1.3); yfirbord('ins_' + n, [a for a in A if a[2] in vin[n]], 5000, h=1.1)
    K = [a for a in lesa('1IR3.pdb') if a[5] and a[2] == 'A']; K = med(K, X(K) - X(K).mean(0)); yfirbord('kinasi', K, 9000, h=1.2)
    Z = [a for a in lesa('1ZNI.pdb') if a[5]]; c, q = -0.5, math.sqrt(3) / 2; B = [np.eye(3), np.array([[c, -q, 0], [q, c, 0], [0, 0, 1]]), np.array([[c, q, 0], [-q, c, 0], [0, 0, 1]])]
    S = 1.6 / 17; H = [z for b in B for z in med(Z, X(Z) @ b.T)]; mm = X(H).mean(0); H = med(H, X(H) - mm); yfirbord('sexlingur', H, 9000, h=1.2); E = [a for a in Z if a[2] in 'AB']; yfirbord('einlida', med(E, X(E) - X(E).mean(0)), 2600, h=1.0)
    vista(os.path.abspath('likon/mark-insulin.glb')); S = 0.55 / 17; P = X(A); json.dump({'lyf': {'a': [], 't': []}, 'vasi': [round(float(p) * S, 3) for p in mj[max(vin['helft'], key=lambda k: mj[k][1])]], 'kassi': [[round(float(q) * S, 2) for q in P.min(0)], [round(float(q) * S, 2) for q in P.max(0)]]}, open('src/data/mork/insulin.json', 'w'), separators=(',', ':')); print('MARK', vin, open('src/data/mork/insulin.json').read())
if vill('sumatriptan'):
    # 5-HT1B-viðtaki með dónítriptani, náskyldu triptani, og Go-próteini. Engin bygging fannst með súmatriptani.
    A = upp(lesa('opm_6g79.pdb')); gera('sumatriptan', [a for a in A if a[2] == 'S' and (a[5] or a[1] == 'EP5')], lambda a: a[1] == 'EP5', hyrn=24000, fram=0.4, fylgja=gprot(A, 'A', 'BG'))
if vill('diazepam'):
    # GABA-A-viðtaki með díazepami. Aðallyfið situr milli alfa- og gamma-eininga utan himnunnar (z yfir 20). Þrjú aukasæti í himnunni og mótefnabútum er sleppt.
    A = [a for a in upp(lesa('opm_6x3x.pdb')) if a[2] in 'ABCDE' and (a[5] or a[1] in ('DZP', 'ABU'))]; hd = {k: np.mean([a[6][1] for a in A if a[1] == 'DZP' and a[2] == k]) for k in 'ACDE'}; k = max(hd, key=hd.get); print('SAETI', hd, k)
    er = lambda a: a[1] == 'DZP' and a[2] == k; gera('diazepam', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'gaba': [a for a in A if a[1] == 'ABU']})
    v = np.array([v.co for v in D.objects['gaba'].data.vertices]); print('GABA', [np.round(v[v[:, 0] * s > 0].mean(0), 2).tolist() for s in (-1, 1) if (v[:, 0] * s > 0).any()])
if vill('magnyl'):
    # COX-1 (sauðfé) eftir að lyfið setti asetýlhópinn sinn á Ser530. Salisýlatið er hinn helmingur lyfsins. Heme-hópurinn fylgir. Keðja B, því í keðju A er annað lyf.
    er = lambda a: a[1] == 'SAL' or (a[1] == 'OAS' and a[0] in ('C2A', 'C1A', 'OAC'))
    A = [a for a in lesa('3N8Y.pdb') if a[2] == 'B']; gera('magnyl', [a for a in A if a[5] or er(a)], er, himna=False, hyrn=24000, fram=0.4, auka=30, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'HEM']})
if vill('furosemid'):
    # NKCC1 úr mönnum með fúrósemíði, náskyld ferjunni NKCC2 í nýrum. Aðeins himnuhlutinn úr keðju A. Kalíumjónin sem lokast inni með lyfinu fylgir því. Lega í himnu eftir 7SFL.
    er = lambda a: a[1] in ('FUN', 'K') and not a[0].startswith('H'); hl = lambda a: a[5] and 275 <= int(a[3]) <= 755
    B = [a for a in upp(lesa('opm_7sfl.pdb')) if a[2] == 'A' and hl(a)]; A = [a for a in lesa('9C0E.cif') if a[2] == 'A' and (hl(a) or er(a))]; print('ATOM', [a[:4] for a in A if er(a)][:25])
    gera('furosemid', leggja(A, B), er, hyrn=24000, fram=0.4, auka=60, skali=1.35)
if vill('empagliflozin'):
    # SGLT2 úr mönnum með empagliflózíni. Hjálparpróteinið MAP17 (keðja B) fylgir með.
    gera('empagliflozin', [a for a in upp(lesa('opm_7vsi.pdb')) if a[5] or a[1] == '7R3'], lambda a: a[1] == '7R3', hyrn=24000, fram=0.4, auka=-40, skali=1.1)
if vill('ribosom'):
    # Ríbósóm úr E. coli með doxýcýklíni, mRNA og tRNA í P-sæti (9PIH). tRNA í A-sæti er úr sams konar ríbósómi (7K00) og azitrómýcín úr 8E42. Skorið um göngin sem próteinkeðjan fer út um.
    import heapq
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    A = [a for a in lesa('9PIH.cif') if a[1] != 'HOH']; T7 = [a for a in lesa('7K00.cif') if a[2] in 'AY' and a[1] != 'HOH']; Z = [a for a in lesa('8E42.cif') if a[1] != 'HOH']
    c1 = lambda A, k: {a[3]: a[6] for a in A if a[2] == k and a[0] == "C1'"}
    def yfir(B, kb, ka, sk=lambda r: True):
        p, q = c1(B, kb), c1(A, ka); r = [i for i in p if i in q and sk(i)]; a, b = np.array([p[i] for i in r]), np.array([q[i] for i in r]); ok = np.ones(len(r), bool)
        for _ in range(8): R, t = kabsch(a[ok], b[ok]); e = np.linalg.norm(a @ R + t - b, axis=1); ok = e < 3
        print('YFIR', ok.sum(), 'af', len(r), round(float(np.sqrt((e[ok] ** 2).mean())), 2)); return med(B, X(B) @ R + t)
    trA = [a for a in yfir(T7, 'A', 'A') if a[2] == 'Y']; kz = max({a[2] for a in Z if a[0] == "C1'"}, key=lambda k: sum(a[2] == k for a in Z)); azi = [a for a in yfir(Z, kz, 'a') if a[1] == 'ZIT']; azi = [a for a in azi if a[2] == azi[0][2] and a[3] == azi[0][3]]
    dox = [a for a in A if a[1] == 'DXT' and a[2] == 'A']; trP = [a for a in A if a[2] == 'Z']; mr = [a for a in A if a[2] == 'X']; print('lyf', len(dox), len(azi), 'mRNA', sorted({a[3] for a in mr}))
    litil = [a for a in A if a[2] in 'ABCDEFGHIJKLMNOPQRSTU' and len(a[1]) > 0 and a[1] not in ('DXT', 'MG', 'K', 'ZN')]; stor = [a for a in A if (a[2].islower() or a[2] in '01234') and a[1] not in ('DXT', 'MG', 'K', 'ZN')]
    m = lambda A, r=None: X([a for a in A if r is None or a[3] in r]).mean(0); ptc = X([a for a in stor if a[2] == 'a' and a[3] in (2451, 2602)]).mean(0); ut = m([a for a in stor if a[2] in 'stx'])
    y = snid(ut - ptc); x = m(trP, (34, 35, 36)) - m(trA, (34, 35, 36)); x = snid(x - y * (x @ y)); z = np.cross(x, y); R = np.stack([x, y, z], 1); mid = X(litil + stor).mean(0); mid = mid + z * ((ptc - mid) @ z)
    f = lambda B: med(B, (X(B) - mid) @ R); litil, stor, trA, trP, mr, dox, azi = map(f, (litil, stor, trA, trP, mr, dox, azi)); g = lambda p: ((p - mid) @ R)
    print('dox', X(dox).mean(0).round(1), 'azi', X(azi).mean(0).round(1), 'ptc', g(ptc).round(1), 'út', g(ut).round(1), 'trA', X(trA).mean(0).round(1), 'trP', X(trP).mean(0).round(1), 'mr', X(mr).mean(0).round(1), 'kassi', X(litil + stor).min(0).round(), X(litil + stor).max(0).round())
    # Göngin: leiðin frá tengistaðnum út úr stóru einingunni þar sem mest er rýmið.
    H = 2.0; p0, p1 = g(ptc), g(ut); n0 = np.array([-34, -6, -34]) + p0; N = np.array([68, int(p1[1] - p0[1] + 46), 68]) // 2 + 1; V = np.full(N, 9.0, np.float32); Q = X([a for a in stor]); Q = Q[((Q > n0 - 10) & (Q < n0 + N * H + 10)).all(1)]; k = 5; r = np.arange(-k, k + 1); off = np.stack(np.meshgrid(r, r, r, indexing='ij'), -1).reshape(-1, 3)
    for q in Q:
        c = np.round((q - n0) / H).astype(int) + off; c = c[((c >= 0) & (c < N)).all(1)]; d = np.linalg.norm(c * H + n0 - q, axis=1); i = tuple(c.T); V[i] = np.minimum(V[i], d)
    a76 = X([a for a in trP if a[3] == 76]).mean(0); s = tuple(np.clip(np.round((a76 + [0, 6, 0] - n0) / H).astype(int), 0, N - 1)); print('A76', a76.round(1), 'byrjun', s, V[s]); fj = {s: 0.0}; fra = {}; bid = [(0.0, s)]; endi = None
    while bid:
        d, u = heapq.heappop(bid)
        if d > fj[u]: continue
        if u[1] == N[1] - 1: endi = u; break
        for w in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)):
            v = tuple(int(u[i] + w[i]) for i in range(3))
            if min(v) < 0 or any(v[i] >= N[i] for i in range(3)): continue
            e = d + 1 / max(0.3, min(V[v], 8)) ** 3
            if e < fj.get(v, 1e9): fj[v] = e; fra[v] = u; heapq.heappush(bid, (e, v))
    leid = [endi]
    while leid[-1] in fra: leid.append(fra[leid[-1]])
    leid = np.array(leid[::-1]) * H + n0; print('GÖNG', len(leid), 'minnst', round(float(min(V[tuple(np.round((q - n0) / H).astype(int))] for q in leid)), 1)); leid = leid[leid[:, 1] < p1[1] + 10]; lp = np.array([leid[max(0, i - 3):i + 4].mean(0) for i in range(0, len(leid), 4)]); print(lp.round(0).tolist())
    SK = float(np.median(lp[:, 2])) + 2; print('SKURÐUR z', round(SK, 1))
    hluti = lambda n, A, hy, sk=None, h=1.7, sig=2.5: yfirbord(n, A, hy, h=h, sig=sig, iso=1.5 if sig > 2 else .95, sker=sk)
    hluti('stor', stor, 44000, SK); hluti('litil', litil, 32000, float(X(dox)[:, 2].mean()) + 3); hluti('trna_a', trA, 6000, h=1.3, sig=2); hluti('trna_p', trP, 6000, h=1.3, sig=2); hluti('mrna', mr, 2500, h=1.1, sig=1.8)
    # Færslan úr A-sæti í P-sæti: P = R·a + t
    pa, pp = c1(trA, 'Y'), c1(trP, 'Z'); r = [i for i in pa if i in pp]; Rap, tap = kabsch(np.array([pa[i] for i in r]), np.array([pp[i] for i in r])); print('A í P', len(r), round(float(np.linalg.norm(np.array([pa[i] for i in r]) @ Rap + tap - np.array([pp[i] for i in r]), axis=1).mean()), 1))
    for o in list(D.objects):
        # Smáir lausir bútar verða eftir þegar skorið er. Þeim er eytt.
        import bmesh
        b = bmesh.new(); b.from_mesh(o.data); b.verts.ensure_lookup_table(); sed = set(); ut_ = []
        for v in b.verts:
            if v.index in sed: continue
            st = [v]; sed.add(v.index); h = []
            while st:
                w = st.pop(); h.append(w)
                for e in w.link_edges:
                    x_ = e.other_vert(w)
                    if x_.index not in sed: sed.add(x_.index); st.append(x_)
            if len(h) < (30 if 'flotur' in o.name else 700): ut_ += h
        if o.name.startswith(('stor', 'litil')) and len(ut_) < len(b.verts) * 0.6: bmesh.ops.delete(b, geom=ut_, context='VERTS'); b.to_mesh(o.data); print('HREINT', o.name, len(ut_))
        b.free()
    P = X(litil + stor); q = lambda p: [round(float(v) * S, 3) for v in p]
    json.dump({'dox': sameind(dox), 'azi': sameind(azi), 'gong': [q(p) for p in lp], 'ptc': q(p0), 'a76': q(a76), 'trA': q(X(trA).mean(0)), 'trP': q(X(trP).mean(0)), 'ap': [[round(float(v), 4) for v in Rap.T.reshape(-1)], q(tap)], 'mr': [q(X([a for a in mr if a[3] == i]).mean(0)) for i in sorted({a[3] for a in mr})], 'skurdur': round(SK * S, 3), 'kassi': [q(P.min(0)), q(P.max(0))]}, open('src/data/mork/ribosom.json', 'w'), separators=(',', ':'))
    vista(os.path.abspath('likon/mark-ribosom.glb'))

if vill('azitsaeti'):
    # Sæti azitrómýcíns í göngum ríbósómsins (8E42), vatnið sem heldur í lyfið (6XHX) og metýlhóparnir tveir á A2058 í ónæmri bakteríu (6XHV). Aðeins atóm, ekkert líkan.
    S = 1 / 4; Z = lesa('8E42.cif'); V = lesa('6XHX.cif'); M = lesa('6XHV.cif'); kz = max({a[2] for a in Z if a[0] == "C1'"}, key=lambda k: sum(a[2] == k for a in Z)); azi = [a for a in Z if a[1] == 'ZIT']; azi = [a for a in azi if a[3] == azi[0][3] and a[2] == azi[0][2]]
    NA = (2057, 2058, 2059, 2062, 2503, 2505, 2609, 2610, 2611); KJ = {"C1'", "C2'", "C3'", "C4'", "O4'", 'N9', 'N1', 'N3', 'C2', 'C4', 'C5', 'C6'}
    def naer(B, k):
        q = {(a[3], a[0]): a[6] for a in Z if a[2] == kz and a[3] in NA and a[0] in KJ}; p = {(a[3], a[0]): a[6] for a in B if a[2] == k and a[3] in NA and a[0] in KJ}; r = [i for i in p if i in q]; a, b = np.array([p[i] for i in r]), np.array([q[i] for i in r]); ok = np.ones(len(r), bool)
        for _ in range(6): R, t = kabsch(a[ok], b[ok]); e = np.linalg.norm(a @ R + t - b, axis=1); ok = e < 1.5
        print('YFIR', ok.sum(), 'af', len(r), round(float(np.sqrt((e[ok] ** 2).mean())), 2)); m = X([a for a in B if a[2] == k and a[3] in NA]).mean(0); H = [a for a in B if np.linalg.norm(np.array(a[6]) - m) < 30]; return med(H, X(H) @ R + t)
    v6, m6 = naer(V, '1A'), naer(M, '1A'); f = lambda B, r, n: next(np.array(a[6]) for a in B if a[3] == r and a[0] == n and a[1] != 'HOH' and a[2] in (kz, '1A'))
    n6 = f(Z, 2058, 'N6'); n3 = next(np.array(a[6]) for a in azi if a[0] == 'N3A'); vatn = sorted(((float(np.linalg.norm(np.array(a[6]) - n6)), a) for a in v6 if a[1] == 'HOH'), key=lambda x: x[0])[:4]
    for d, a in vatn: print('VATN', round(d, 2), 'til N3A', round(float(np.linalg.norm(np.array(a[6]) - n3)), 2), 'til OP', [round(float(np.linalg.norm(np.array(a[6]) - f(Z, 2505, k))), 2) for k in ('OP1', 'OP2')])
    vatn = min(vatn, key=lambda x: np.linalg.norm(np.array(x[1][6]) - n3) + x[0])[1]; me = [a for a in m6 if a[3] == 2058 and a[1] == 'MA6' and a[0] in ('C9', 'C10', 'N6')]; print('METÝL', [(a[0], [round(float(np.linalg.norm(np.array(a[6]) - q)), 2) for q in (n6, n3, np.array(vatn[6]))]) for a in me])
    kj = [a for a in Z if a[2] == kz and a[3] in NA]; mid = X(azi).mean(0); a58 = X([a for a in kj if a[3] == 2058 and a[0] in KJ]).mean(0)
    # Sýnin: x frá A2058 yfir að lyfinu, z þvert á planið með vatninu
    x = snid(mid - a58); z = np.cross(x, np.array(vatn[6]) - a58); z = snid(z); y = np.cross(z, x); R = np.stack([x, y, z], 1); o = (mid + a58) / 2; g = lambda B: med(B, (X(B) - o) @ R)
    ut = {'azi': sameind(g(azi)), 'vatn': [round(float(v) * S, 3) for v in X(g([vatn]))[0]], 'metyl': sameind(g([(a[0], a[1], a[2], a[3], a[0][0], *a[5:]) for a in me]))['a'], 'n': {str(r): sameind(g([a for a in kj if a[3] == r])) for r in NA}, 'nofn': {str(r): [a[0] for a in kj if a[3] == r] for r in (2058, 2505)}, 'azinofn': [a[0] for a in azi]}
    json.dump(ut, open('src/data/mork/azitsaeti.json', 'w'), separators=(',', ':')); print('AZITSÆTI', {k: [round(float(c) * S, 1) for c in X(g([a for a in kj if a[3] == int(k)])).mean(0)] for k in ut['n']})

if vill('gyrasi'):
    # DNA-gýrasi (kjarninn, M. tuberculosis) með klofnu DNA og tveimur cíprófloxacín-sameindum (5BTC). Hvor helmingur er sér svo hliðið geti opnast. DNA-endarnir eru lengdir með sama skrúfgangi.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    A = [a for a in lesa('5BTC.cif') if a[1] != 'HOH']; cp = [a for a in A if a[1] == 'CPF']; mg = [a for a in A if a[1] == 'MG' and a[2] in 'AC' ]
    dna = lambda k, r=None: [a for a in A if a[2] == k and a[1] in ('DA', 'DC', 'DG', 'DT') and (r is None or a[3] in r)]
    hv = [dna('E', range(3, 11)) + dna('F', range(11, 23)), dna('E', range(11, 23)) + dna('F', range(3, 11))]
    m = X(cp).mean(0); x = snid(X(dna('E', (21, 22)) + dna('F', (3, 4))).mean(0) - X(dna('E', (3, 4)) + dna('F', (21, 22))).mean(0)); y = m - X([a for a in A if a[2] in 'AC']).mean(0); y = snid(y - x * (x @ y)); z = np.cross(x, y); R = np.stack([x, y, z], 1); f = lambda B: med(B, (X(B) - m) @ R)
    # Lenging: síðustu níu basapörin færð áfram um átta, tvisvar hvorum megin
    def lengja(k1, k2, ut, n=2):
        c = lambda k, r: next(np.array(a[6]) for a in dna(k, (r,)) if a[0] == "C1'"); p1 = lambda k, r: next(np.array(a[6]) for a in dna(k, (r,)) if a[0] == "C4'")
        par = lambda i: (i, 25 - i); s = -1 if ut else 1; e = 3 if ut else 22      # endapar á k1; k2 er 25 - i
        g = lambda i: [q(k, r) for k, r in ((k1, i), (k2, 25 - i)) for q in (c, p1)]
        R1, t1 = kabsch(np.array(g(e - s * 7)), np.array(g(e))); bl = [a for a in A if a[1] in ('DA', 'DC', 'DG', 'DT') and ((a[2] == k1 and a[3] in [e - s * j for j in range(0, 7)]) or (a[2] == k2 and a[3] in [25 - e + s * j for j in range(0, 7)]))]; ut_ = []; B = bl
        for _ in range(n): B = med(B, X(B) @ R1 + t1); ut_ += B
        return ut_
    v, h = f(lengja('E', 'F', True)), f(lengja('E', 'F', False)); hv = [f(hv[0]) + v, f(hv[1]) + h]; pr = {'a_v': 'A', 'a_h': 'C', 'b_v': 'B', 'b_h': 'D'}; P = {n: f([a for a in A if a[2] == k and a[5]]) for n, k in pr.items()}; cp, mg = f(cp), f(mg)
    for n, B in {**P, 'dna_v': hv[0], 'dna_h': hv[1]}.items(): print('GÝR', n, X(B).mean(0).round(1), X(B).min(0).round(), X(B).max(0).round())
    print('LYF', X(cp[:len(cp) // 2]).mean(0).round(1), X(cp[len(cp) // 2:]).mean(0).round(1), 'MG', X(mg).round(1).tolist())
    SK = 9.0
    for n, B in P.items():
        if n != 'b_h': yfirbord(n, B, 16000, h=1.2, sig=1.9, sker=SK)
    yfirbord('dna_v', hv[0], 9000, h=.8, sig=1.3); yfirbord('dna_h', hv[1], 9000, h=.8, sig=1.3)
    # T-hlutinn: beint DNA lagt þvert á, 24 basapör með 34,5 gráðu snúningi og 3,3 Å hækkun
    par = f(dna('E', (18,)) + dna('F', (7,))); q18 = X(par); c18 = q18.mean(0); ax = snid(X(f(dna('E', (19, 20)) + dna('F', (5, 6)))).mean(0) - X(f(dna('E', (16, 17)) + dna('F', (8, 9)))).mean(0)); e1 = snid(np.cross(ax, [0, 1, 0])); e2 = np.cross(ax, e1); L = np.stack([(q18 - c18) @ e1, (q18 - c18) @ e2, (q18 - c18) @ ax], 1); T = []
    for i in range(-14, 15): c_, s_ = math.cos(i * .602), math.sin(i * .602); T += med(par, np.stack([L[:, 0] * c_ - L[:, 1] * s_, L[:, 0] * s_ + L[:, 1] * c_, L[:, 2] + i * 3.3], 1))
    yfirbord('dna_t', T, 9000, h=.8, sig=1.3)
    n1 = len(cp) // 2
    json.dump({'lyf': [sameind([a for a in cp if a[3] == r]) for r in (101, 102)], 'mg': [[round(float(c) * S, 3) for c in p] for p in X(mg)], 'skurdur': round(SK * S, 3)}, open('src/data/mork/gyrasi.json', 'w'), separators=(',', ':'))
    vista(os.path.abspath('likon/mark-gyrasi.glb'))
if vill('herpes'):
    # DNA-fjölliðari herpesveiru (UL30 með UL42) með DNA og aciclóvírþrífosfati (8V1T). DNA er sér svo það geti skrúfast áfram um eitt basapar í einu.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    A = [a for a in lesa('8V1T.cif') if a[1] != 'HOH']; av = [a for a in A if a[1] == 'AVP']; NT = ('DA', 'DC', 'DG', 'DT', 'DOC'); p_ = [a for a in A if a[2] == 'P' and a[1] in NT]; t_ = [a for a in A if a[2] == 'T' and a[1] in NT]
    c1 = lambda B: {a[3]: np.array(a[6]) for a in B if a[0] == "C1'"}; P1, T1 = c1(p_), c1(t_); print('RAÐIR', sorted(P1), sorted(T1))
    par = {i: min(T1, key=lambda j: abs(np.linalg.norm(T1[j] - P1[i]) - 10.6)) for i in P1}; en = max(P1); print('PÖR', par)
    mg = [a for a in A if a[1] == 'MG' and np.linalg.norm(np.array(a[6]) - X(av).mean(0)) < 12]
    # Skrúfgangurinn: basapar i lagt ofan á i - 1
    su = int(np.median([i + j for i, j in par.items()])); c4 = lambda B: {a[3]: np.array(a[6]) for a in B if a[0] == "C4'"}; P4, T4 = c4(p_), c4(t_); r = [i for i in range(en - 13, en - 1) if i in P1 and su - i in T1]
    q = lambda i: [P1[i], P4[i], T1[su - i], T4[su - i]]; R1, t1 = kabsch(np.array([x for i in r[1:] for x in q(i)]), np.array([x for i in r[1:] for x in q(i - 1)]))
    th = math.acos((np.trace(R1) - 1) / 2); w, V = np.linalg.eig(R1.T); ax = snid(np.real(V[:, np.argmin(abs(w - 1))])); ris = t1 @ ax
    if ris < 0: ax, ris = -ax, -ris
    pt = np.linalg.lstsq((np.eye(3) - R1).T, t1 - ax * ris, rcond=None)[0]
    print('SKRÚFA', round(math.degrees(th), 1), 'gráður', round(float(ris), 2), 'Å')
    pr = [a for a in A if a[2] == 'A' and a[5]]; m = X(av).mean(0); x = -ax; ut = X(pr).mean(0) - m; ut -= x * (ut @ x); z = snid(-ut); z = snid(z - x * (z @ x)); y = np.cross(z, x); R = np.stack([x, y, z], 1); f = lambda B: med(B, (X(B) - m) @ R)
    # Jafnt DNA: eitt vel myndað basapar endurtekið með skrúfganginum
    i0 = en - 7; ein = [a for a in p_ if a[3] == i0]; mot = [a for a in t_ if a[3] == su - i0]
    def rod(B, a, b):
        ut = []
        for k in range(a, b):
            Q = X(B)
            for _ in range(abs(k)): Q = Q @ R1 + t1 if k > 0 else (Q - t1) @ R1.T
            ut += med(B, Q)
        return ut
    vor, mal = f(rod(ein, -7, 22)), f(rod(mot, -7, 22)); laust = f([a for a in t_ if a[3] < su - en]); print('LAUST', len(laust))
    # Venjulegt kirni í stað lyfsins: næstsíðasta kirni nýja strengsins fært aftur á bak um tvö sæti
    kd = [a for a in p_ if a[3] == en - 1]; Q = X(kd)
    for _ in range(2): Q = (Q - t1) @ R1.T
    kd = f(med(kd, Q)); oh = next(a[6] for a in kd if a[0] == "O3'"); oe = next(a[6] for a in f(med([a for a in p_ if a[3] == en - 1], (X([a for a in p_ if a[3] == en - 1]) - t1) @ R1.T)) if a[0] == "O3'"); print('KIRNI', kd[0][1], len(kd), oh, oe)
    pa, pb = f(pr), f([a for a in A if a[2] == 'B' and a[5]]); av = f(av); mg = f(mg); o = (pt - m) @ R
    # rétt átt skrúfunnar í nýju hnitunum
    Rn = R.T @ R1 @ R; a_ = np.array([1., 0, 0]) if False else (ax @ R); s_ = np.array([0, 1., 0]) if abs(a_[1]) < .9 else np.array([1., 0, 0]); s_ = snid(s_ - a_ * (s_ @ a_)); hr = math.atan2(np.cross(s_, s_ @ Rn) @ a_, s_ @ (s_ @ Rn))
    for n, B in {'pol': pa, 'ul42': pb, 'vor': vor, 'mal': mal, 'lyf': av}.items(): print('HERPES', n, X(B).mean(0).round(1), X(B).min(0).round(), X(B).max(0).round())
    yfirbord('pol', pa, 26000, h=1.2, sig=1.9, sker=-3.0); yfirbord('ul42', pb, 9000, h=1.2, sig=1.9)
    yfirbord('vor', vor, 9000, h=.8, sig=1.3); yfirbord('mal', mal, 9000, h=.8, sig=1.3); yfirbord('laust', laust, 3000, h=.8, sig=1.3)
    json.dump({'lyf': sameind(av), 'kirni': sameind(kd), 'oh': [round(float(c) * S, 3) for c in oh], 'oe': [round(float(c) * S, 3) for c in oe], 'mg': [[round(float(c) * S, 3) for c in p] for p in X(mg)], 'as': [round(float(c), 4) for c in a_], 'mid': [round(float(c) * S, 3) for c in o], 'snun': round(hr, 4), 'ris': round(float(ris) * S, 4)}, open('src/data/mork/herpes.json', 'w'), separators=(',', ':'))
    print('SNÚN', hr, a_, o); vista(os.path.abspath('likon/mark-herpes.glb'))
if vill('kinasi'):
    # Þýmidínkínasi herpesveiru með aciclóvíri (2KI5), tvennd. Lítill hlutur inni í frumu.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    A = lesa('2KI5.cif'); lf = [a for a in A if a[1] == 'AC2']; m = X([a for a in A if a[5]]).mean(0); f = lambda B: med(B, X(B) - m); print([(a[2], a[3]) for a in lf][::16])
    for n, k in (('kin_a', 'A'), ('kin_b', 'B')): yfirbord(n, f([a for a in A if a[2] == k and a[5]]), 3000, h=1.4, sig=2.1)
    vista(os.path.abspath('likon/mark-kinasi.glb'))
if vill('hylki'):
    # Próteinhylki herpesveiru (5ZAP) með öllum 60 samhverfuaðgerðunum. Fáar kúlur á hvert prótein, svo hexónin sjáist.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 600; txt = open(os.path.join(VAL and sys.argv[sys.argv.index('--') + 1], '5ZAP.cif')).read().split('\n')
    import shlex
    i = next(k for k, l in enumerate(txt) if l.startswith('_pdbx_struct_oper_list.vector[3]')) + 1; M = []; buf = []
    while not txt[i].startswith('#'):
        buf += shlex.split(txt[i]); i += 1
    for k in range(0, len(buf), 16):
        if not buf[k].isdigit(): continue          # P er aðeins hnitaskipti, ekki eintak
        v = [float(q) for q in buf[k + 4:k + 16]]; M.append((np.array([v[0:3], v[4:7], v[8:11]]), np.array([v[3], v[7], v[11]])))
    M = [x for i, x in enumerate(M) if not any(np.allclose(x[0], y[0]) and np.allclose(x[1], y[1]) for y in M[:i])]; print('AÐGERÐIR', len(M)); A = [a for a in lesa('5ZAP.cif') if a[0] == 'CA']; G_ = {}
    for a in A: G_.setdefault(a[2], []).append(a[6])
    pk = np.array([np.mean(B[j:j + 13], 0) for B in G_.values() for j in range(0, len(B), 13)]); allt = np.concatenate([pk @ Rm.T + tv for Rm, tv in M]); m = allt.mean(0); allt -= m; print('HYLKI', len(allt), np.linalg.norm(allt, axis=1).max())
    for n, tris in (('hylki', 26000), ('hylki_sma', 2600)): yfirbord(n, [('CA', 'X', 'A', 0, 'C', True, tuple(p)) for p in allt], tris, h=9, sig=10, iso=1.1)
    vista(os.path.abspath('likon/mark-hylki.glb'))
if vill('sterol'):
    # Lanósteról-14α-demetýlasi úr gersvepp, öll sameindin með himnuhelixinum: flúkónazól (4WMZ) og lanósteról (4LXJ) í sama vasa. Lega í himnu: OPM.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    A = [a for a in upp(pdb('opm_4wmz.pdb')) if a[1] != 'HOH']; L = [a for a in upp(pdb('opm_4lxj.pdb')) if a[1] != 'HOH']; L = leggja(L, A)
    fl, lan, hem = [a for a in A if a[1] == 'TPF'], [a for a in L if a[1] == 'LAN'], [a for a in A if a[1] == 'HEM']; pr = [a for a in A if a[5]]; print('STER', len(pr), len(fl), len(lan), len(hem), X(pr).mean(0).round(1))
    if X(pr).mean(0)[1] < 0: f0 = lambda B: med(B, X(B) * np.array([1, -1, -1])); pr, fl, lan, hem = map(f0, (pr, fl, lan, hem))
    # Snúið um lóðréttan ás svo hem-hópurinn sé á rönd og bæði hann og lyfið sjáist í skurðinum
    fe = X([a for a in hem if a[0] == 'FE'])[0]; k = X(fl).mean(0); d = k - fe; H = X(hem) - X(hem).mean(0); n = np.linalg.svd(H)[2][2]; m = np.array([X(pr).mean(0)[0], 0, X(pr).mean(0)[2]])
    best = None
    for g in range(0, 360, 5):
        t = math.radians(g); B = snua(med(fl + hem, X(fl + hem) - m), t); q = X(B); ut = X(snua(med(pr, X(pr) - m), t)); framan = (ut[:, 2] > q[:, 2].mean()).sum(); breidd = np.ptp(q[:, 2]); v = breidd * 1.0 + framan / len(pr) * 14
        if best is None or v < best[0]: best = (v, g, breidd, framan)
    print('SNÚN', best); t = math.radians(best[1]); f = lambda B: snua(med(B, X(B) - m), t); pr, fl, lan, hem = map(f, (pr, fl, lan, hem)); z = X(fl + hem)[:, 2].mean()
    for n_, B in {'pr': pr, 'fl': fl, 'lan': lan, 'hem': hem}.items(): print(n_, X(B).mean(0).round(1), X(B).min(0).round(), X(B).max(0).round())
    yfirbord('mark', pr, 24000, sker=float(z) + .5, h=1.0)
    fe = next(a[6] for a in hem if a[0] == 'FE'); i14 = next(i for i, a in enumerate(lan) if a[0] == 'C8')
    json.dump({'lyf': sameind(fl), 'lan': sameind(lan), 'metyl': i14, 'hem': sameind([a for a in hem if a[0] != 'FE']), 'fe': [round(float(c) * S, 3) for c in fe]}, open('src/data/mork/sterol.json', 'w'), separators=(',', ':'))
    vista(os.path.abspath('likon/mark-sterol.glb'))
if vill('vatpasi'):
    # Róteindadæla í safabólu gersvepps (7FDA). Snúðurinn er sér svo hann geti snúist. Framhluti statorsins er skorinn frá. Lega í himnu: OPM.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 30
    A = [a for a in upp(pdb('opm_7fda.pdb')) if a[5]]; kd = {}
    for a in A: kd.setdefault(a[2], []).append(a)
    print('KEÐJUR', {k: len([1 for a in B if a[0] == 'CA']) for k, B in kd.items()}); SN = 'MNSTUVWXYZabce'
    if X(A).mean(0)[1] < 0: A = med(A, X(A) * np.array([1, -1, -1])); print('SNÚIÐ VIÐ')
    ring = [a for a in A if a[2] in 'VWXYZabcTU']; a_ = [a for a in A if a[2] == 'Q' and abs(a[6][1]) < 18]; m = X(ring).mean(0); m[1] = 0; d = X(a_).mean(0) - m; t = math.atan2(d[2], d[0]) - math.radians(-15); f = lambda B: snua(med(B, X(B) - m), t)
    A = f(A); q = X([a for a in A if a[2] == 'Q' and abs(a[6][1]) < 18]).mean(0); print('a-eining', q)
    # Hallinn á miðás snúðsins miðað við lóðrétt
    rot = [a for a in A if a[2] in SN]; st = [a for a in A if a[2] not in SN]
    for y0, y1 in ((-20, 20), (20, 60), (60, 110), (110, 170)): h = [a for a in rot if y0 < a[6][1] < y1]; print('ÁS', y0, len(h), X(h).mean(0).round(1) if h else '')
    a3 = [a for a in A if a[2] in 'ABCDEF']; print('A3B3', X(a3).mean(0).round(1), 'kassi', X(A).min(0).round(), X(A).max(0).round())
    yfirbord('stator', st, 26000, h=1.6, sig=2.4, sker=1.0); yfirbord('snudur', rot, 16000, h=1.6, sig=2.4)
    vista(os.path.abspath('likon/mark-vatpasi.glb'))
if vill('glucl'):
    # Klóríðgöng úr þráðormi: opin með ívermektíni og glútamati (3RIF), lokuð (4TNV). Þrjár af fimm einingum, svo sjáist inn í gatið. Hver eining er tveir stífir hlutar sem hreyfast milli mynda. Lega í himnu: OPM.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 20
    A = [a for a in upp(pdb('opm_3rif.pdb')) if a[2] in 'ABCDE' and a[1] not in ('HOH', 'DUM')]; B = [a for a in upp(pdb('opm_4tnv.pdb')) if a[2] in 'ABCDE' and a[5]]
    pa = lambda M: {(a[2], int(a[3])): a[6] for a in M if a[0] == 'CA' and a[5]}
    p, q = pa(A), pa(B); best = None
    for d in (1, -1):
        for s in range(5):
            kort = {c: 'ABCDE'[(s + d * i) % 5] for i, c in enumerate('ABCDE')}; k = [x for x in p if (kort[x[0]], x[1]) in q]; P = np.array([q[(kort[x[0]], x[1])] for x in k]); Q = np.array([p[x] for x in k]); R, t = kabsch(P, Q); e = float(np.sqrt(((P @ R + t - Q) ** 2).sum(1).mean()))
            if best is None or e < best[0]: best = (e, kort, R, t)
    e, kort, R, t = best; print('OPIÐ Á LOKAÐ rmsd', round(e, 2)); q = {k: v @ R + t for k, v in q.items()}
    pr = [a for a in A if a[5] and not (a[1] == 'GLU' and False)]; prk = {(a[2], a[3]) for a in A if a[0] == 'CA' and a[5]}
    ivm = [a for a in A if a[1] == 'IVM']; m = X([a for a in pr if a[0] == 'CA']).mean(0); m[1] = 0
    midj = {c: X([a for a in pr if a[2] == c and a[0] == 'CA']).mean(0) - m for c in 'ABCDE'}; horn = {c: math.degrees(math.atan2(v[2], v[0])) % 360 for c, v in midj.items()}; print('HORN', {k: round(v) for k, v in horn.items()})
    # Snúið þannig að tvær einingar séu fremst (z > 0) og teknar burt
    rod = sorted('ABCDE', key=lambda c: horn[c]); g = math.radians(horn[rod[0]] - 54); f = lambda M: snua(med(M, X(M) - m), g); fv = lambda v: X(snua(med([ivm[0]], np.array([v - m])), g))[0]
    pr, iv = f(pr), f(ivm); mz = {c: X([a for a in pr if a[2] == c]).mean(0) for c in 'ABCDE'}; aftur = sorted('ABCDE', key=lambda c: mz[c][2])[:3]; aftur.sort(key=lambda c: mz[c][0]); print('AFTARI', aftur, {c: mz[c].round(1).tolist() for c in 'ABCDE'})
    ut = {'ein': []}
    for i, c in enumerate(aftur):
        for h, (r0, r1) in {'u': (-9, 210), 'n': (210, 999)}.items():
            M = [a for a in pr if a[2] == c and r0 <= int(a[3]) <= r1]; yfirbord(f'{h}{i}', M, 6000, h=1.1, sig=2.2)
            k = [x for x in p if x[0] == c and r0 <= x[1] <= r1 and (kort[c], x[1]) in q]; P = np.array([fv(p[x]) for x in k]); Q = np.array([fv(q[(kort[c], x[1])]) for x in k]); cc = P.mean(0); R, t = kabsch(P - cc, Q - cc); an = math.acos(max(-1, min(1, (np.trace(R) - 1) / 2))); ax = np.array([R[1][2] - R[2][1], R[2][0] - R[0][2], R[0][1] - R[1][0]]) / (2 * math.sin(an) or 1)
            print(h, c, 'horn', round(math.degrees(an), 1), 't', t.round(1), 'rmsd', round(float(np.sqrt((((P - cc) @ R + t - (Q - cc)) ** 2).sum(1).mean())), 2)); ut['ein'].append({'n': f'{h}{i}', 'c': (cc * S).round(3).tolist(), 'as': ax.round(4).tolist(), 'horn': round(an, 4), 't': (t * S).round(4).tolist()})
    hop = {}
    for a in iv: hop.setdefault((a[2], a[3]), []).append(a)
    glu = {}
    for a in f([a for a in A if not a[5]]): 
        if a[1] == 'GLU': glu.setdefault((a[2], a[3]), []).append(a)
    print('IVM', {k: (len(v), X(v).mean(0).round(1).tolist()) for k, v in hop.items()}); print('GLU', {k: (len(v), X(v).mean(0).round(1).tolist()) for k, v in glu.items()})
    json.dump({**ut, 'ivm': [sameind(v) for v in hop.values()], 'glu': [sameind(v) for v in glu.values()]}, open('src/data/mork/glucl.json', 'w'), separators=(',', ':'))
    vista(os.path.abspath('likon/mark-glucl.glb'))
if vill('hemo'):
    # Blóðrauði (2DN2), keðjurnar fjórar hver fyrir sig svo þær geti losnað sundur, og plasmepsín II (1SME), ensím malaríusníkilsins sem klippir hann. Hem og artemeter sem atóm í eigin kvarða.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 20
    A = [a for a in cif('2DN2.cif') if a[1] != 'HOH']; pr = [a for a in A if a[5]]; hem = [a for a in A if a[1] == 'HEM']; kd = sorted({a[2] for a in pr}); print('KEÐJUR', kd, sorted({(a[2], a[3]) for a in hem}))
    ca = {(a[2], a[3]): a[6] for a in pr if a[0] == 'CA'}; par = {kd[0]: kd[2], kd[1]: kd[3], kd[2]: kd[0], kd[3]: kd[1]}; k = [x for x in ca if (par[x[0]], x[1]) in ca]; P, Q = np.array([ca[x] for x in k]), np.array([ca[(par[x[0]], x[1])] for x in k]); R, t = kabsch(P, Q)
    w, v = np.linalg.eig(R); as_ = np.real(v[:, np.argmin(abs(w - 1))]); as_ /= np.linalg.norm(as_); m = X(pr).mean(0); z = as_; x = np.array([1., 0, 0]) - z[0] * z; x /= np.linalg.norm(x); y = np.cross(z, x); M = np.array([x, y, z]).T; f = lambda B: med(B, (X(B) - m) @ M); pr, hem = f(pr), f(hem)
    ut = {'midj': [], 'hemst': []}
    for i, c in enumerate(kd):
        B = [a for a in pr if a[2] == c]; q = X(B).mean(0); ut['midj'].append((q * S).round(3).tolist()); yfirbord(f'hb{i}', med(B, X(B) - q), 5200, h=1.1, sig=2.0)
        H = sorted((a for a in hem), key=lambda a: np.linalg.norm(a[6] - q)); r = (H[0][2], H[0][3]); H = [a for a in hem if (a[2], a[3]) == r]; ut['hemst'].append(sameind(med(H, X(H) - q)))
    F = [a for a in cif('1SME.cif') if a[5]]; c0 = sorted({a[2] for a in F})[0]; F = [a for a in F if a[2] == c0]; q = X(F).mean(0); hv = [a[6] for a in F if a[1] == 'ASP' and a[0] == 'CG' and str(a[3]) in ('34', '214')]; print('PLAS', len(F), len(hv))
    d = np.mean(hv, 0) - q; ps = [a for a in cif('1SME.cif') if a[2] != c0 and not a[5]]; U = np.linalg.svd(X([a for a in F if a[0] == 'CA']) - q)[2]; x = U[0]; y = -np.cross(x, U[1]); y = y if y @ d > 0 else -y; M = np.array([x, y, np.cross(x, y)]).T; F = med(F, (X(F) - q) @ M); print('KLAUF', (d @ M).round(1), np.ptp(X(F), 0).round())
    yfirbord('plasm', F, 8000, h=1.0, sig=2.0)
    # Hem í eigin sléttu: járnið í núlli, sléttan er xy
    H = [a for a in hem if (a[2], a[3]) == (hem[0][2], hem[0][3])]; fe = next(a[6] for a in H if a[0] == 'FE'); K = X(H) - fe; U = np.linalg.svd(X([a for a in H if a[0] in ('NA', 'NB', 'NC', 'ND', 'CHA', 'CHB', 'CHC', 'CHD')]) - fe)[2]; n = U[2]; pp = X([a for a in H if a[0] in ('CGA', 'CGD')]).mean(0) - fe; y = -(pp - (pp @ n) * n); y /= np.linalg.norm(y); M = np.array([np.cross(y, n), y, n]).T; H = med(H, K @ M); S = 1 / 8
    ut['hem'] = sameind([a for a in H if a[0] != 'FE']); ut['meso'] = [round(float(c) * S, 3) for c in next(a[6] for a in H if a[0] == 'CHA')]
    L = open('vinna/pdb2/artemether.sdf').read().split('\n'); na, nb = int(L[3][:3]), int(L[3][3:6]); at = [l.split() for l in L[4:4 + na]]; tg = [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in L[4 + na:4 + na + nb]]; hv = [i for i, a in enumerate(at) if a[3] != 'H']; nr = {i: j for j, i in enumerate(hv)}; tg = [(nr[a], nr[b]) for a, b in tg if a in nr and b in nr]; el = [at[i][3] for i in hv]
    P = np.array([[float(c) for c in at[i][:3]] for i in hv]); oo = next(b for b in tg if el[b[0]] == el[b[1]] == 'O'); mm = P[list(oo)].mean(0); d = P.mean(0) - mm; y = d / np.linalg.norm(d); x = P[oo[1]] - P[oo[0]]; x -= (x @ y) * y; x /= np.linalg.norm(x); P = (P - mm) @ np.array([x, y, np.cross(x, y)]).T * S
    ut['lyf'] = {'a': [[e, *p.round(3).tolist()] for e, p in zip(el, P)], 't': tg}; ut['oo'] = list(oo); print('O-O', oo, 'stærð', np.ptp(P, 0))
    json.dump(ut, open('src/data/mork/hemo.json', 'w'), separators=(',', ':')); vista(os.path.abspath('likon/mark-hemo.glb'))
if vill('berklar'):
    # Berklabakterían: InhA með INH-NAD-hnútnum (2IDZ) og með NAD og fitusýru (1BVR), KatG (2CCA) og RNA-pólýmerasi með rífampisíni (5UHC). Ferill DNA og RNA er úr 8E74, lagður á 5UHC.
    hreint(); D, C = bpy.data, bpy.context; ut = {}
    S = 1 / 13
    A = [a for a in cif('2IDZ.cif') if a[1] != 'HOH']; B = [a for a in cif('1BVR.cif') if a[1] != 'HOH']; pa = [a for a in A if a[5]]; ka = pa[0][2]; pa = [a for a in pa if a[2] == ka]; er = [a for a in A if a[1] == 'ZID']
    kb = sorted({a[2] for a in B if a[5]}); L = None
    for k in kb:
        p = [a for a in B if a[5] and a[2] == k]; m = X([a for a in p if a[0] == 'CA']).mean(0); l = {}
        for a in B:
            if a[1] in ('NAD', 'THT'): l.setdefault((a[1], a[2], a[3]), []).append(a)
        n = [v for q, v in l.items() if min(np.linalg.norm(X([a for a in p if a[0] == 'CA']) - X(v).mean(0), axis=1)) < 7]; print(k, [q[0][1] for q in n])
        if {'NAD', 'THT'} <= {q[0][1] for q in n}: L = p + [a for v in n for a in v]; break
    L = leggja(L, pa); nad, fita = [a for a in L if a[1] == 'NAD'], [a for a in L if a[1] == 'THT']; m = X(pa).mean(0)
    H = X(er + fita); k = H.mean(0); best = None
    U = np.linalg.svd(H - k)[2]
    # Sjónásinn er sá sem gerir hnútinn og fituna flöt og hefur sem minnst prótein framan við
    for i in range(400):
        y = 1 - (2 * i + 1) / 400; r = math.sqrt(1 - y * y); z = np.array([r * math.cos(i * 2.39996), y, r * math.sin(i * 2.39996)]); d = np.ptp((H - k) @ z); fr = ((X(pa) - k) @ z > 1).mean(); v = d * 1.0 + fr * 16
        if best is None or v < best[0]: best = (v, z, d, fr)
    print('INHA', best); z = best[1]; x = U[0] - (U[0] @ z) * z; x /= np.linalg.norm(x); M = np.array([x, np.cross(z, x), z]).T; f = lambda V: med(V, (X(V) - m) @ M); pa, er, nad, fita = map(f, (pa, er, nad, fita)); zz = X(er + fita)[:, 2].mean()
    yfirbord('inha', pa, 9000, h=0.9, sig=1.8, sker=float(zz) + 0.8); ut['hnutur'], ut['nad'], ut['fita'] = sameind(er), sameind(nad), sameind(fita); nn = {q[0] for q in nad}; ut['inhi'] = [i for i, q in enumerate(er) if q[0] not in nn]; print('INH-HLUTI', len(er), len(nad), [er[i][0] for i in ut['inhi']], sorted(nn - {q[0] for q in er}), X(pa).min(0) / 13, X(pa).max(0) / 13)
    F = [a for a in cif('2CCA.cif') if a[2] == 'A' and a[5]]; hm = [a for a in cif('2CCA.cif') if a[1] == 'HEM']; hm = [a for a in hm if a[2] == hm[0][2]]; d0 = X(hm).mean(0) - X(F).mean(0); print('KATG', len(F), np.linalg.norm(d0)); S = 1 / 26; q = X(F).mean(0); z = d0 / np.linalg.norm(d0); x = np.cross([0, 1., 0], z); x /= np.linalg.norm(x); M = np.array([x, np.cross(z, x), z]).T; yfirbord('katg', med(F, (X(F) - q) @ M), 7000, h=1.1, sig=2.2)
    SD = open('vinna/pdb2/isoniazid.sdf').read().split('\n'); na, nb = int(SD[3][:3]), int(SD[3][3:6]); at = [l.split() for l in SD[4:4 + na]]; tg = [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in SD[4 + na:4 + na + nb]]; hv = [i for i, a in enumerate(at) if a[3] != 'H']; nr = {i: j for j, i in enumerate(hv)}; P = np.array([[float(c) for c in at[i][:3]] for i in hv]); P -= P.mean(0); P = P @ np.linalg.svd(P)[2].T / 13
    ut['inh'] = {'a': [[at[i][3], *p.round(3).tolist()] for i, p in zip(hv, P)], 't': [(nr[a], nr[b]) for a, b in tg if a in nr and b in nr]}
    # RNA-pólýmerasinn
    S = 1 / 26
    A = [a for a in cif('5UHC.cif')]; pr = [a for a in A if a[5] and a[2] in 'ABCDE']; rif = [a for a in A if a[1] == 'RFP']; B = cif('8E74.cif'); kj = {}
    for a in B: kj.setdefault(a[2], []).append(a)
    pr = [a for a in pr if a[1] not in ('DA', 'DC', 'DG', 'DT', 'A', 'C', 'G', 'U')]; lengd = {k: len([1 for a in v if a[0] == 'CA']) for k, v in kj.items()}; bk = [k for k, n in lengd.items() if 1000 < n < 1145]; print('LENGD', lengd, bk)
    B = leggja(B, [a for a in pr if a[2] == 'C']) if False else B
    def rod(v): return {int(a[3]): a[6] for a in v if a[0] == 'CA'}
    best = None
    c = rod([a for a in pr if a[2] == 'C'])
    for k in bk:
        q = rod(kj[k])
        for s in range(-12, 13):
            r = [i for i in c if i + s in q]
            if len(r) < 300: continue
            P, Q = np.array([q[i + s] for i in r]), np.array([c[i] for i in r]); R, t = kabsch(P, Q); e = np.sqrt((((P @ R + t) - Q) ** 2).sum(1)); g = e < np.median(e) * 1.5; R, t = kabsch(P[g], Q[g]); e = float(np.median(np.sqrt((((P @ R + t) - Q) ** 2).sum(1))))
            if best is None or e < best[0]: best = (e, k, s, R, t)
    e, k, s, R, t = best; print('8E74 Á 5UHC', round(e, 2), k, s); B = med(B, X(B) @ R + t)
    ks = {}
    for a in B:
        if a[0] == "C1'": ks.setdefault((a[2], a[1] in ('A', 'C', 'G', 'U')), []).append((int(a[3]), a[6]))
    print('KJARNSÝRUR', {k: (len(v), v[0][0], v[-1][0]) for k, v in ks.items()}); rk = next(k for k in ks if k[1]); rna = np.array([v for _, v in sorted(ks[rk])]); dk = [k for k in ks if not k[1]]; dna = [np.array([v for _, v in sorted(ks[k])]) for k in dk]
    k = X(rif).mean(0); H = np.concatenate([rna[-10:], X(rif)]); mm = X(pr).mean(0); best = None
    for i in range(500):
        y = 1 - (2 * i + 1) / 500; r = math.sqrt(1 - y * y); z = np.array([r * math.cos(i * 2.39996), y, r * math.sin(i * 2.39996)]); d = np.ptp((H - H.mean(0)) @ z); fr = ((X(pr) - H.mean(0)) @ z > 3).mean(); v = d + fr * 45
        if best is None or v < best[0]: best = (v, z, d, fr)
    print('RNAP', best); z = best[1]; x = rna[-10] - rna[-1]; x -= (x @ z) * z; x /= np.linalg.norm(x); M = np.array([x, np.cross(z, x), z]).T; g = lambda V: (V - mm) @ M; zz = g(H)[:, 2].mean()
    yfirbord('rnap', med(pr, g(X(pr))), 26000, h=1.5, sig=2.4, sker=float(zz) + 2.5)
    ut['rif'] = sameind(med(rif, g(X(rif)))); ut['rna'] = (g(rna) * S).round(3).tolist(); ut['dna'] = [(g(d) * S).round(3).tolist() for d in dna]; ut['kassi'] = [(g(X(pr)).min(0) * S).round(2).tolist(), (g(X(pr)).max(0) * S).round(2).tolist()]; ut['skurdur'] = round(float((zz + 2.5) * S), 3); print(ut['kassi'], ut['skurdur'], 'RIF', (g(X(rif)).mean(0) * S).round(2), 'RNA3', ut['rna'][-1], ut['rna'][-4])
    json.dump(ut, open('src/data/mork/berklar.json', 'w'), separators=(',', ':')); vista(os.path.abspath('likon/mark-berklar.glb'))
if vill('hcv'):
    # RNA-pólýmerasi lifrarbólguveiru C (NS5B, 4WTG) með RNA og virka formi sófosbúvírs. Tvöfaldi RNA-gormurinn er lengdur út úr ensíminu með sama skrúfgangi og í byggingunni.
    hreint(); ut = {}; S = 1 / 15
    def sdf(f):
        q = open('vinna/pdb2/' + f).read().split('\n'); na, nb = int(q[3][:3]), int(q[3][3:6]); at = [l.split() for l in q[4:4 + na]]; hv = [i for i, a in enumerate(at) if a[3] != 'H']; nr = {i: j for j, i in enumerate(hv)}
        return {'a': [[at[i][3], *(round(float(c) / 13, 3) for c in at[i][:3])] for i in hv], 't': [(nr[a], nr[b]) for a, b in [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in q[4 + na:4 + na + nb]] if a in nr and b in nr]}
    for k in ('sofosbuvir', 'utp', 'softp'):
        ut[k] = sdf(k + '.sdf'); print(k, [(i, a[0], [y if x == i else x for x, y in ut[k]['t'] if i in (x, y)]) for i, a in enumerate(ut[k]['a'])])
    A = [a for a in cif('4WTG.cif') if a[1] != 'HOH']; pr = [a for a in A if a[5] and a[2] == 'A']; ly = [a for a in A if a[1] == '6GS']; mn = [a for a in A if a[1] == 'MN']; Y = X(pr)
    def ferill(k): return {int(a[3]): np.array(a[6]) for a in A if a[5] and a[2] == k and a[0] == "C1'"}
    print({k: sorted({int(a[3]) for a in A if a[5] and a[2] == k}) for k in 'PT'}); p, t = ferill('P'), ferill('T'); k = X(ly).mean(0); print('LYF-P', {i: round(float(np.linalg.norm(v - k)), 1) for i, v in p.items()}, 'LYF-T', {i: round(float(np.linalg.norm(v - k)), 1) for i, v in t.items()})
    # Pör: innsti endi vísisins er næst lyfinu
    # CAAAAUUU er sjálfsamsvarandi: kirni i í nýja strengnum parast við 9 - i í þeim sem er lesinn (vetnistengi mæld). A2 parast við lyfið.
    par = [(p[i], t[9 - i]) for i in (6, 5, 4, 3, 2)]; print('PÖR', [round(float(np.linalg.norm(a - b)), 1) for a, b in par])
    F = np.array([v for q in par[:-1] for v in q]); G = np.array([v for q in par[1:] for v in q]); R, T = kabsch(F, G); a1, b1 = par[-1]; l1, l2 = [q[0] for q in par], [q[1] for q in par]
    for _ in range(18): a1, b1 = a1 @ R + T, b1 @ R + T; l1.append(a1); l2.append(b1)
    print('BIL Í PRÓTEIN', [round(float(min(np.linalg.norm(Y - v, axis=1).min() for v in q)), 1) for q in zip(l1, l2)])
    laus = [t[2]]; print('LAUS', len(laus), [round(float(np.linalg.norm(v - k)), 1) for v in laus])
    e = laus[-1]; stefn = np.array([[math.sqrt(1 - y * y) * math.cos(i * 2.39996), y, math.sqrt(1 - y * y) * math.sin(i * 2.39996)] for i in range(700) for y in [1 - (2 * i + 1) / 700]]); fj = [min(np.linalg.norm(Y - (e + d * s), axis=1).min() for s in range(6, 44, 2)) for d in stefn]; od = np.argsort(fj)[::-1][:12]; print('LEIÐ INN', [(round(float(fj[i]), 1), stefn[i].round(2).tolist()) for i in od])
    inn = stefn[od[0]]; H = np.concatenate([np.array(l1[:6]), np.array(l2[:6]), np.array(laus), X(ly)]); hm = H.mean(0); as_ = np.array(l1[12]) + l2[12] - l1[0] - l2[0]; as_ /= np.linalg.norm(as_); mm = Y.mean(0); best = None
    for i in range(900):
        y = 1 - (2 * i + 1) / 900; r = math.sqrt(1 - y * y); z = np.array([r * math.cos(i * 2.39996), y, r * math.sin(i * 2.39996)]); fr = ((Y - hm) @ z > 4).mean(); v = fr * 40 + abs(as_ @ z) * 14 + abs(inn @ z) * 6
        if best is None or v < best[0]: best = (v, z, fr, as_ @ z, inn @ z)
    print('SÝN', best); z = best[1]; x = as_ - (as_ @ z) * z; x /= np.linalg.norm(x); M = np.array([x, np.cross(z, x), z]).T; g = lambda V: (np.array(V) - mm) @ M; zz = g(H)[:, 2]; print('DÝPT', zz.min(), zz.max(), g(Y).min(0), g(Y).max(0))
    sk = float(g(X(ly))[:, 2].max()) + 0.6; yfirbord('ns5b', med(pr, g(Y)), 16000, h=1.0, sig=1.9, sker=sk)
    ut['ly'] = sameind(med(ly, g(X(ly)))); ut['mn'] = (g(X(mn)) * S).round(3).tolist(); ut['ny'] = (g(l1) * S).round(3).tolist(); ut['mot'] = (g(l2) * S).round(3).tolist(); ut['laus'] = (g(laus) * S).round(3).tolist(); ut['inn'] = (inn @ M).round(3).tolist(); print('LY', (g(k) * S).round(2), 'NY', ut['ny'][0], ut['ny'][-1], 'LAUS', ut['laus'], 'INN', ut['inn'], 'SKER', round(sk * S, 2))
    json.dump(ut, open('src/data/mork/hcv.json', 'w'), separators=(',', ':')); vista(os.path.abspath('likon/mark-hcv.glb'))
if vill('gabapentin'):
    # Kalsíumgöng CaV1.2 með α2δ-1 og β3 og gabapentíni (8FD7). Lega í himnu: OPM. Myndflöturinn sker rétt framan við lyfið svo vasinn sjáist.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 20
    A = [a for a in upp(pdb('opm_8fd7.pdb')) if a[1] not in ('HOH', 'DUM')]; pr = [a for a in A if a[5]]; L = [a for a in A if a[1] == 'GBN']
    ein = {'alfa1': [a for a in pr if a[2] == 'K'], 'beta': [a for a in pr if a[2] == 'C'], 'a2d': [a for a in pr if a[2] == 'D']}; print({k: (len(v), X(v).mean(0).round().tolist(), np.ptp(X(v), 0).round().tolist()) for k, v in ein.items()}, 'LYF', len(L), X(L).mean(0).round(1))
    # Miðja: gatið í himnunni. Snúningur: lyfið og gatið í sama fleti, α2δ hægra megin
    tm = [a for a in ein['alfa1'] if abs(a[6][1]) < 12 and a[0] == 'CA']; m = X(tm).mean(0); m[1] = 0; l = X(L).mean(0) - m; q2 = X(ein['a2d']).mean(0) - m; print('LYF frá gati', l.round(1), 'α2δ', q2.round(1))
    g = math.radians(215); f = lambda M: snua(med(M, X(M) - m), g); L = f(L); lz = float(X(L)[:, 2].max()) + 0.8; ein = {k: f(v) for k, v in ein.items()}; c = X(L).mean(0); print('LYF', c.round(1), 'SKURÐUR', round(lz, 1))
    yfirbord('alfa1', ein['alfa1'], 26000, h=1.4, sig=2.4, sker=1.0); yfirbord('beta', ein['beta'], 5000, h=1.4, sig=2.4); yfirbord('a2d', ein['a2d'], 22000, h=1.2, sig=2.0, sker=lz)
    ca = f([a for a in A if a[0] == 'CA' and a[1] == 'CA']); print('CA', [(a[2], np.array(a[6]).round(1).tolist()) for a in ca])
    naer = sorted({(a[1], a[3]) for a in ein['a2d'] if np.linalg.norm(X(L) - np.array(a[6]), axis=1).min() < 4}); print('NÁLÆGT', naer)
    json.dump({'lyf': sameind(med(L, X(L) - c)), 'c': (c * S).round(3).tolist(), 'ca': [(np.array(a[6]) * S).round(3).tolist() for a in ca]}, open('src/data/mork/gabapentin.json', 'w'), separators=(',', ':'))
    # Burðarpróteinið LAT1 með 4F2hc (6IRT), opið inn á við, skorið um miðjuna svo gangurinn sjáist
    B = [a for a in upp(pdb('opm_6irt.pdb')) if a[5]]; T = [a for a in B if a[2] == 'B']; m = X([a for a in T if a[0] == 'CA']).mean(0); m[1] = 0; h = X([a for a in B if a[2] == 'A' and abs(a[6][1]) < 12]).mean(0) - m; h[1] = 0; g = next(g for g in np.linspace(0, 6.28, 360) if (lambda v: v[2] < 0 and abs(v[0]) < 1.5)(X(snua(med([B[0]], np.array([h])), g))[0])); f = lambda M: snua(med(M, X(M) - m), g); print('LAT1', len(T), h.round(), X(f(B)).mean(0).round(), np.ptp(X(f(B)), 0).round())
    yfirbord('lat', f(T), 12000, h=1.0, sig=1.7, sker=0.0); yfirbord('hc', f([a for a in B if a[2] == 'A']), 6000, h=1.3, sig=2.2)
    vista(os.path.abspath('likon/mark-gabapentin.glb'))
if vill('alginat'):
    # Pólýgúlúrónat reiknað úr einni sykrueiningu (LGU í PDB): tvíföld skrúfa með 8,7 Å endurtekningu (Sikorski 2007). Tvær gagnstæðar keðjur halda svo utan um kalsíum í holunum á milli sín.
    q = open('vinna/pdb2/LGU.sdf').read().split('\n'); E = [(l.split()[3], np.array([float(c) for c in l.split()[:3]])) for l in q[4:17]]; P = np.array([x for _, x in E]); C1, O2, O3, C4, O4, O5, O6B, O6A, O1 = 0, 2, 4, 5, 6, 8, 10, 11, 12; print('O1-O4', round(float(np.linalg.norm(P[O1] - P[O4])), 2)); P = P - P.mean(0)
    TENGI = [(0, 1), (0, 8), (0, 12), (1, 2), (1, 3), (3, 4), (3, 5), (5, 6), (5, 7), (7, 8), (7, 9), (9, 10), (9, 11)]; r = np.random.default_rng(7)
    def skr(v): u = np.array([math.sin(v[0]) * math.cos(v[1]), math.sin(v[0]) * math.sin(v[1]), math.cos(v[0])]); p = np.array(v[2:5]); return u, p, lambda x: 2 * ((x - p) @ u)[..., None] * u - (x - p) + p + 4.35 * u
    def tap(v):
        u, p, T = skr(v); Q = T(P); a, b = P[C1] - P[O1], Q[C4] - P[O1]; h = a @ b / np.linalg.norm(a) / np.linalg.norm(b); K = [i for i in range(13) if i not in (O1, C1)]; J = [i for i in range(13) if i not in (O4, C4)]; d = np.linalg.norm(P[K][:, None] - Q[J][None], axis=-1); return 20 * ((Q[O4] - P[O1]) ** 2).sum() + 6 * (h - math.cos(math.radians(117))) ** 2 + (np.clip(2.9 - d, 0, None) ** 2).sum()
    def leita(f, lag, hag, n, s0): # slembin leit og svo fínstilling
        lag, hag = np.array(lag, float), np.array(hag, float); b = None
        for _ in range(n):
            v = lag + r.random(len(lag)) * (hag - lag); e = f(v); s = s0
            for k in range(700):
                w = v + r.normal(size=len(v)) * s * (hag - lag); y = f(w)
                if y < e: v, e = w, y
                else: s = max(s * 0.985, 1e-5)
            if b is None or e < b[0]: b = (e, v)
        return b
    e, v = leita(tap, [0, 0, -4, -4, -4], [math.pi, 2 * math.pi, 4, 4, 4], 60, 0.12); u, p, T = skr(v); print('KEÐJA', round(e, 3), 'O4-O1', round(float(np.linalg.norm(T(P)[O4] - P[O1])), 2))
    # Keðjan lögð eftir x-ás um núll
    x = u; y = np.cross(x, [0, 0, 1.]); y /= np.linalg.norm(y); M = np.array([x, y, np.cross(x, y)]).T; A0 = (P - p) @ M; N = 8; K1 = np.concatenate([A0 * (np.array([1, 1, 1]) if i % 2 == 0 else np.array([1, -1, -1])) + [4.35 * i, 0, 0] for i in range(N)])
    print('ATHUGA', round(float(np.linalg.norm(K1[13 + O4] - K1[O1])), 2), round(float(np.linalg.norm(K1[O4] - K1[13 + O1])), 2)); K1[:, 0] -= K1[:, 0].mean(); SUR = [13 * i + j for i in range(N) for j in (O2, O3, O5, O6A, O6B, O4)]
    def par(v): # v: snúningur um keðjuna, bil milli ása, hliðrun eftir ásnum, kalsíum út frá miðju
        c, s = math.cos(v[0]), math.sin(v[0]); A = K1 @ np.array([[1, 0, 0], [0, c, -s], [0, s, c]]).T; A = A + [v[2], -v[1] / 2, 0]; B = A * [-1, -1, 1]; return A, B, np.array([[0, 0, v[3]]])
    def tap2(v):
        A, B, c = par(v); d = np.sort(np.linalg.norm(A[SUR] - c, axis=1)); m = np.linalg.norm(A[:, None] - B[None], axis=-1); h = [i for i in range(len(A)) if i not in SUR]; return ((d[:4] - 2.5) ** 2).sum() + 3 * (np.clip(2.35 - d, 0, None) ** 2).sum() + 0.6 * (np.clip(2.9 - m, 0, None) ** 2).sum() + (np.clip(3.0 - np.linalg.norm(A[h] - c, axis=1), 0, None) ** 2).sum()
    e, v = leita(tap2, [0, 4.5, -4.35, -3], [2 * math.pi, 9.5, 4.35, 3], 80, 0.1); A, B, c = par(v); print('EGGJABAKKI', round(e, 3), 'bil', round(v[1], 2), 'O-Ca', np.sort(np.linalg.norm(A[SUR] - c, axis=1))[:6].round(2), 'næst milli keðja', round(float(np.linalg.norm(A[:, None] - B[None], axis=-1).min()), 2))
    ca = [[8.7 * k, 0, float(c[0][2])] for k in range(-1, 2)]; k = 1 / 6; tg = [(13 * i + a, 13 * i + b) for i in range(N) for a, b in TENGI if not (b == O1 and i < N - 1)] + [(13 * i, 13 * (i + 1) + O4) for i in range(N - 1)]
    # Súrefnið í O1 er sameiginlegt með O4 á næstu einingu og er því sleppt nema á endanum
    hv = [j for j in range(13 * N) if not (j % 13 == O1 and j // 13 < N - 1)]; nr = {j: n for n, j in enumerate(hv)}; g = lambda Z, y0: {'a': [[E[j % 13][0], *((Z[j] - [0, y0, 0]) * k).round(3).tolist()] for j in hv], 't': [(nr[a], nr[b]) for a, b in tg]}
    json.dump({'a': g(A, -v[1] / 2), 'b': g(B, v[1] / 2), 'bil': round(v[1] * k, 3), 'ca': [[round(q * k, 3) for q in z] for z in ca]}, open('src/data/mork/alginat.json', 'w'), separators=(',', ':'))
if vill('mpro'):
    # Aðalpróteasi SARS-CoV-2, tvíliða með nirmatrelvíri (7SI9). Peptíðið sem ensímið klippir er úr 7N89, lagt ofan á eftir próteininu. Kvosin snýr að áhorfanda og peptíðið liggur lárétt.
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    A = [a for a in cif('7SI9a.cif') if a[1] != 'HOH']; L = [a for a in A if a[1] == '4WI' and a[2] == 'A']; e1, e2 = [a for a in A if a[5] and a[2] == 'A'], [a for a in A if a[5] and a[2] == 'A-2']; print(len(e1), len(e2), len(L), sorted({a[2] for a in A}))
    B = [a for a in cif('7N89a.cif') if a[1] != 'HOH']; ca = lambda M, k: {int(a[3]): np.array(a[6]) for a in M if a[0] == 'CA' and a[5] and a[2] == k}; ref = ca(e1, 'A'); best = None
    for k in 'AB':
        q = ca(B, k); r = sorted(set(q) & set(ref)); R, t = kabsch(np.array([q[i] for i in r]), np.array([ref[i] for i in r])); B2 = med(B, X(B) @ R + t)
        for p in 'CD':
            P = [a for a in B2 if a[2] == p and a[5]]; d = float(np.linalg.norm(X(P).mean(0) - X(L).mean(0))); e = float(np.sqrt((np.linalg.norm(np.array([q[i] for i in r]) @ R + t - np.array([ref[i] for i in r]), axis=1) ** 2).mean()))
            if best is None or d < best[0]: best = (d, P, k, p, round(e, 2))
    P = best[1]; print('PEPTÍÐ', best[0], best[2:], [(a[3], a[1]) for a in P if a[0] == 'CA'])
    Y = X(e1 + e2); l = X(L).mean(0); pc = np.array([a[6] for a in P if a[0] == 'CA']); x0 = pc[-1] - pc[0]; x0 /= np.linalg.norm(x0); best = None
    for i in range(1500):
        y = 1 - (2 * i + 1) / 1500; r = math.sqrt(1 - y * y); z = np.array([r * math.cos(i * 2.39996), y, r * math.sin(i * 2.39996)]); H = X(L + P); v = 0
        for h in H: d = Y - h; fr = d @ z; v += ((fr > 3) & (np.linalg.norm(d - fr[:, None] * z, axis=1) < 4)).sum()
        v = v / len(H) + 6 * abs(x0 @ z)
        if best is None or v < best[0]: best = (float(v), z)
    z = best[1]; x = x0 - (x0 @ z) * z; x /= np.linalg.norm(x); M = np.array([x, np.cross(z, x), z]).T; g = lambda V: (np.array(V) - l) @ M; print('SÝN', best, 'HELFT 2', g(X(e2)).mean(0).round(), 'ALLT', g(Y).min(0).round(), g(Y).max(0).round())
    f = lambda N: med(N, g(X(N))); yfirbord('mark', f(e1), 22000, h=1.0, sig=1.6); yfirbord('helft', f(e2), 14000, h=1.2, sig=2.0)
    cys = [a for a in e1 if a[3] == 145 and a[0] == 'SG'][0]; his = [a for a in e1 if a[3] == 41 and a[0] == 'NE2'][0]; print('CYS-LYF', round(float(np.linalg.norm(X(L) - np.array(cys[6]), axis=1).min()), 2))
    nr = sorted({int(a[3]) for a in P}); q = [a for a in P if a[1] == 'GLN']; k = int(q[0][3]); print('RÖÐ', nr, 'klippt á eftir', k)
    pep = {'fyrir': sameind(f([a for a in P if int(a[3]) <= k])), 'eftir': sameind(f([a for a in P if int(a[3]) > k]))}
    ut = {'lyf': sameind(f(L)), **pep, 'ca': (g(pc) * S).round(3).tolist(), 'cys': (g([cys[6]])[0] * S).round(3).tolist(), 'his': (g([his[6]])[0] * S).round(3).tolist()}; json.dump(ut, open('src/data/mork/mpro.json', 'w'), separators=(',', ':')); print('CA', ut['ca'], 'CYS', ut['cys'], 'HIS', ut['his']); vista(os.path.abspath('likon/mark-mpro.glb'))
if vill('cyp3a4'):
    # Lifrarensímið CYP3A4 með rítónavíri (3NXU). Tíasólhringur lyfsins situr á járninu í hem-hópnum.
    A = [a for a in lesa('3NXU.cif') if a[1] not in ('HOH', 'DMS')]; pr = [a for a in A if a[5] and a[2] == 'A']; m = X(pr).mean(0); n = lambda c: min({a[2] for a in A if a[1] == c}, key=lambda k: np.linalg.norm(X([a for a in A if a[2] == k and a[1] == c]).mean(0) - m)); r, h = n('RIT'), n('HEM'); H = [a for a in A if a[2] == h and a[1] == 'HEM']; L = [a for a in A if a[2] == r and a[1] == 'RIT']; fe = [a for a in H if a[0] == 'FE'][0]; print('Fe-lyf', round(float(np.linalg.norm(X(L) - np.array(fe[6]), axis=1).min()), 2))
    gera('cyp3a4', pr + L, lambda a: a[1] == 'RIT', himna=False, fram=0.6, fylgja={'heme': H})
if vill('alendronat'):
    # Farnesýldífosfatsynþasi úr mönnum með alendrónati (2F92). FPP lagt í sama sæti eftir fosfórunum tveimur.
    A = [a for a in lesa('2F92.cif') if a[5] or a[1] == 'AHD']; gera('alendronat', A, lambda a: a[1] == 'AHD', himna=False, hyrn=20000, fram=0.8, skali=1.15)
    d = json.load(open('src/data/mork/alendronat.json')); P = np.array([a[1:4] for a in d['lyf']['a']]) * 17 / 1.15; el = [a[0] for a in d['lyf']['a']]; print(el)
    def sdf(f):
        q = open('vinna/pdb2/' + f).read().split('\n'); na, nb = int(q[3][:3]), int(q[3][3:6]); at = [l.split() for l in q[4:4 + na]]; hv = [i for i, a in enumerate(at) if a[3] != 'H']; nr = {i: j for j, i in enumerate(hv)}
        return [at[i][3] for i in hv], np.array([[float(c) for c in at[i][:3]] for i in hv]), [(nr[a], nr[b]) for a, b in [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in q[4 + na:4 + na + nb]] if a in nr and b in nr]
    k = lambda E, Q, T, s: {'a': [[e, *(np.array(p) * s).round(3).tolist()] for e, p in zip(E, Q)], 't': T}
    for f in ('GPP', 'IPE', 'FPP'):
        E, Q, T = sdf(f + '.sdf'); d[f.lower()] = k(E, Q - Q.mean(0), T, 1.15 / 17); print(f, len(E), np.ptp(Q, 0).round(1))
    # Steinefni beina: hýdroxýapatít (COD 9001233), flöturinn (010) vísar upp. Alendrónat leitar að kalsíum á yfirborðinu.
    t = open('vinna/pdb2/hap.cif').read().split('_atom_site_U_iso_or_equiv')[1].split('loop_')[0].split('\n'); at = [l.split() for l in t if len(l.split()) >= 4 and l[0].isalpha()]; f0 = lambda s: float(s.split('(')[0]); print([a[:4] for a in at])
    sym = [lambda x, y, z: (x, y, z), lambda x, y, z: (-y, x - y, z), lambda x, y, z: (y - x, -x, z), lambda x, y, z: (-x, -y, z + .5), lambda x, y, z: (y, y - x, z + .5), lambda x, y, z: (x - y, x, z + .5)]; sym += [lambda x, y, z, g=g: tuple(-q for q in g(x, y, z)) for g in list(sym)]
    ein = []
    for a in at:
        e = 'Ca' if a[0].startswith('Ca') else a[0][0]
        for g in sym:
            p = tuple(round(q % 1, 4) % 1 for q in g(*(f0(v) for v in a[1:4])))
            if not any(e == b[0] and all(min(abs(u - v), 1 - abs(u - v)) < 0.02 for u, v in zip(p, b[1])) for b in ein): ein.append((e, p))
    ein = [b for b in ein if b[0] in ('Ca', 'P', 'O')]; print('EINING', {e: sum(b[0] == e for b in ein) for e in ('Ca', 'P', 'O')}); a_, c_ = 9.4166, 6.8745; W, DZ, H = 31, 13, 9.5
    pt = {e: np.array([[a_ * (p[0] + i) - a_ / 2 * (p[1] + j), a_ * math.sqrt(3) / 2 * (p[1] + j), c_ * (p[2] + k)] for q, p in ein if q == e for i in range(-9, 9) for j in range(-4, 4) for k in range(-4, 5)]) for e in ('Ca', 'P', 'O')}
    inni = lambda Q: Q[(abs(Q[:, 0]) < W) & (abs(Q[:, 2]) < DZ) & (Q[:, 1] < 0.6) & (Q[:, 1] > -H)]; ca, p = inni(pt['Ca']), inni(pt['P']); o = pt['O']; o = o[np.array([np.linalg.norm(p - q, axis=1).min() < 1.7 for q in o])]; print('STEINN', len(ca), len(p), len(o), 'hæst', ca[:, 1].max().round(1), o[:, 1].max().round(1))
    E, Q, T = sdf('AHD.sdf'); ip = [i for i, e in enumerate(E) if e == 'P']; n_ = E.index('N'); r = np.random.default_rng(3); os_ = [i for i, e in enumerate(E) if e == 'O']; Q = Q - Q.mean(0); S0 = np.concatenate([ca, p, o]); r0 = np.array([2.35] * len(ca) + [3.3] * len(p) + [2.75] * len(o)); lyf = []
    def snu3(v): a, b, c = v; R = lambda i, w: np.roll(np.roll(np.array([[1, 0, 0], [0, math.cos(w), -math.sin(w)], [0, math.sin(w), math.cos(w)]]), i, 0), i, 1); return R(0, a) @ R(1, b) @ R(2, c)
    for x, z in ((-23, 2), (-14.5, -5), (-7, 5), (1, -2), (9, 6), (16, -4), (24, 3)):
        nær = S0[np.linalg.norm(S0 - [x, 0, z], axis=1) < 16]; rn = r0[np.linalg.norm(S0 - [x, 0, z], axis=1) < 16]; cn = ca[np.linalg.norm(ca - [x, 0, z], axis=1) < 16]; best = None; ut = np.concatenate([Q0 for Q0 in lyf]) if lyf else np.array([[99., 99, 99]])
        def orka(v):
            M = Q @ snu3(v[:3]).T + v[3:]; D_ = np.linalg.norm(M[:, None] - nær[None], axis=-1); c = np.sort(np.linalg.norm(M[os_][:, None] - cn[None], axis=-1).min(1))[:4]; return ((c - 2.4) ** 2).sum() * 2 + (np.clip(rn - D_, 0, None) ** 2).sum() * 2 - 0.12 * (M[n_, 1] - M[ip, 1].mean()) + (np.clip(4 - np.linalg.norm(M[:, None] - ut[None], axis=-1), 0, None) ** 2).sum()
        for _ in range(26):
            v = np.array([*(r.random(3) * 6.28), x + r.normal() * 2, 4 + r.random() * 2, z + r.normal() * 2]); e = orka(v); s = 0.5
            for _ in range(500):
                w = v + r.normal(size=6) * s * [1, 1, 1, 2, 2, 2]; y = orka(w)
                if y < e: v, e = w, y
                else: s = max(s * 0.985, 1e-3)
            if best is None or e < best[0]: best = (e, v)
        M = Q @ snu3(best[1][:3]).T + best[1][3:]; lyf.append(M); print('LYF', round(best[0], 2), 'O-Ca', np.sort(np.linalg.norm(M[os_][:, None] - cn[None], axis=-1).min(1))[:4].round(2), 'N yfir P', round(float(M[n_, 1] - M[ip, 1].mean()), 1))
    s = 1 / 9; g = lambda V: (V * s).round(3).tolist(); d['steinn'] = {'ca': g(ca), 'p': g(p), 'o': g(o)}; d['a_steini'] = [{'c': g(M.mean(0)), 'm': k(E, M - M.mean(0), T, s)} for M in lyf]
    json.dump(d, open('src/data/mork/alendronat.json', 'w'), separators=(',', ':')); print('VASI', d['vasi'], d['kassi'], os.path.getsize('src/data/mork/alendronat.json'))
if vill('rar'):
    # Viðtakaparið RAR-beta og RXR-alfa á DNA með A-vítamínsýru (5UAN). DNA liggur lárétt og er framlengt með sama skrúfgangi í báðar áttir. RAR er skorið við lyfið. 13-cis formið er fengið með því að snúa um C13=C14 í sameindinni sjálfri.
    A = [a for a in lesa('5UAN.cif') if a[1] != 'HOH']; pr = lambda k: [a for a in A if a[2] == k and (a[5] or a[1] == 'ZN')]; L = [a for a in A if a[1] == 'REA']; dna = [a for a in A if a[2] in 'EF' and a[1][0] == 'D']; print(len(pr('A')), len(pr('B')), len(L), len(dna), sorted({a[1] for a in dna}))
    pca = lambda P: np.linalg.svd(P - P.mean(0), full_matrices=False)[2]; o = X(dna).mean(0); x = pca(X(dna))[0]; y = X(pr('A') + pr('B')).mean(0) - o; y = snid(y - x * (x @ y)); z = np.cross(x, y)
    if (X(L).mean(0) - X(pr('A') + pr('B')).mean(0)) @ z < 0: x, z = -x, -z
    M = np.stack([x, y, z], 1); g = lambda V: (np.array(V) - o) @ M; f = lambda N: med(N, g(X(N)))
    nr = lambda k: sorted({int(a[3]) for a in dna if a[2] == k}); e, h = nr('E'), nr('F'); print('DNA', e, h)
    bak = {(a[2], int(a[3]), a[0]): np.array(a[6]) for a in f(dna)}; n = 4; m = len(e) - n
    par = [(('E', e[i], b), ('E', e[i + m], b)) for i in range(n) for b in ("C1'", "C3'", "C4'")] + [(('F', h[-1 - i], b), ('F', h[-1 - i - m], b)) for i in range(n) for b in ("C1'", "C3'", "C4'")]; par = [q for q in par if q[0] in bak and q[1] in bak]
    R, t = kabsch(np.array([bak[a] for a, _ in par]), np.array([bak[b] for _, b in par])); print('SKRÚFA', len(par), np.sqrt((np.linalg.norm(np.array([bak[a] for a, _ in par]) @ R + t - np.array([bak[b] for _, b in par]), axis=1) ** 2).mean()).round(2), t.round(1))
    D0 = f(dna); ut = {i: k for k, i in enumerate(e)}; uth = {i: len(h) - 1 - k for k, i in enumerate(h)}; bp = lambda a: ut[int(a[3])] if a[2] == 'E' else uth[int(a[3])]
    fr = med([a for a in D0 if bp(a) >= n], X([a for a in D0 if bp(a) >= n]) @ R + t); af = [a for a in D0 if bp(a) < m]; af = med(af, (X(af) - t) @ R.T); D1 = D0 + fr + af; print('DNA X', X(D1).min(0).round(), X(D1).max(0).round())
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17; rx, ra = f(pr('A')), f(pr('B')); lz = float(X(f(L))[:, 2].max())
    for q, B in (('rxr', rx), ('rar', ra), ('dna', D0), ('lyf', f(L))): P = X(B) * S; print(q, P.min(0).round(2), P.max(0).round(2), P.mean(0).round(2))
    yfirbord('rxr', rx, 20000, h=1.0, sig=1.7); yfirbord('rar', ra, 24000, h=1.0, sig=1.7, sker=lz + 1.5); yfirbord('dna', D1, 26000, h=0.9, sig=1.2)
    q = open('vinna/pdb2/REA.sdf').read().split('\n'); na, nb = int(q[3][:3]), int(q[3][3:6]); at = [l.split() for l in q[4:4 + na]]; hv = [i for i, a in enumerate(at) if a[3] != 'H']; E = [at[i][3] for i in hv]; Q = np.array([[float(c) for c in at[i][:3]] for i in hv]); T = [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in q[4 + na:4 + na + nb]]; T = [t for t in T if max(t) < len(hv)]
    # C13 er nr. 12 og C14 nr. 13 í skránni: atómin handan tengisins (C14, C15 og sýruhópurinn) snúast.
    Q = Q - Q[12]; s = 0.11; json.dump({'lyf': sameind(f(L)), 'midja': (X(f(L)).mean(0) * S).round(3).tolist(), 'trans': {'a': [[e_, *(p * s).round(3).tolist()] for e_, p in zip(E, Q)], 't': T}}, open('src/data/mork/rar.json', 'w'), separators=(',', ':'))
    print('C12', E[11], (Q[11]).round(2), 'C13', Q[12], 'C14', Q[13].round(2), 'HANDAN', [i for i in T if 13 in i or 12 in i or 14 in i]); vista(os.path.abspath('likon/mark-rar.glb'))
if vill('tamoxifen'):
    # Bindihluti estrógenviðtakans (ER-alfa): með estradíóli og bút úr hjálparpróteini (1GWR) og með 4-hýdroxýtamoxífeni (3ERT). Tólfta helixið er sér net svo það geti færst milli stöðunnar tveggja.
    A = [a for a in lesa('1GWR.cif') if a[1] != 'HOH']; B = [a for a in lesa('3ERT.cif') if a[1] != 'HOH']; ca = lambda M, k: {int(a[3]): np.array(a[6]) for a in M if a[0] == 'CA' and a[5] and a[2] == k}; p, q = ca(A, 'A'), ca(B, 'A')
    r = [i for i in range(310, 526) if i in p and i in q]; R, t = kabsch(np.array([q[i] for i in r]), np.array([p[i] for i in r])); B = med(B, X(B) @ R + t); q = ca(B, 'A'); d = {i: float(np.linalg.norm(p[i] - q[i])) for i in p if i in q}; print('RMSD', len(r), round(float(np.sqrt(np.mean([d[i] ** 2 for i in r]))), 2), {i: round(d[i]) for i in d if i > 524})
    bita = lambda M, a, b: [x for x in M if x[5] and x[2] == 'A' and a <= int(x[3]) <= b]; K = bita(A, 306, 531); h1, h2 = bita(A, 536, 547), bita(B, 536, 547); E, L, P = [a for a in A if a[1] == 'EST' and a[2] == 'A'], [a for a in B if a[1] == 'OHT'], [a for a in A if a[5] and a[2] == 'C']
    o = X(K).mean(0); m1, m2, mp, ml = (X(v).mean(0) for v in (h1, h2, P, E)); print('BIL', round(float(np.linalg.norm(m1 - m2)), 1), 'peptíð að stöðu 2', round(float(np.linalg.norm(mp - m2)), 1), 'nær C eða D', [round(float(np.linalg.norm(X([a for a in A if a[5] and a[2] == c]).mean(0) - m2)), 1) for c in 'CD'])
    z = snid((m1 + m2) / 2 - o); x = m2 - m1; x = snid(x - z * (x @ z)); y = np.cross(z, x); M = np.stack([x, y, z], 1); g = lambda V: (np.array(V) - o) @ M; f = lambda N: med(N, g(X(N))); S = 1 / 12
    for n, v in (('kjarni', K), ('h1', h1), ('h2', h2), ('pep', P), ('est', E), ('oht', L)): w = g(X(v)) * S; print(n, w.min(0).round(2), w.max(0).round(2), w.mean(0).round(2))
    hreint(); D, C = bpy.data, bpy.context; c1 = g(X(h1)).mean(0); H = med(h1, g(X(h1)) - c1); s = [i for i in range(537, 545) if i in p and i in q]; Rh, th = kabsch(g([p[i] for i in s]) - c1, g([q[i] for i in s])); print('H12 RMSD', round(float(np.sqrt((np.linalg.norm((g([p[i] for i in s]) - c1) @ Rh + th - g([q[i] for i in s]), axis=1) ** 2).mean())), 2))
    yfirbord('mark', f(K), 30000, h=0.8, sig=1.7, sker=7.0); yfirbord('h12', H, 6000, h=0.7, sig=1.5); yfirbord('hjalp', f(P), 5000, h=0.7, sig=1.5)
    # Viðtakinn heill á geninu: tvíliðan (1GWR) ofan á DNA-bindihlutunum (1HCQ). Hengslin á milli sjást í engri byggingu, svo bilið er áætlað.
    N = [a for a in lesa('1HCQ.cif') if a[1] != 'HOH']; dn = lambda c: [a for a in N if a[2] == c and a[1] in ('DA', 'DC', 'DG', 'DT')]; pk = lambda c: [a for a in N if a[2] == c and (a[5] or a[1] == 'ZN') and a[1] not in ('DA', 'DC', 'DG', 'DT')]; ks = sorted({a[2] for a in N}); dk = [c for c in ks if dn(c)]; prk = [c for c in ks if len(pk(c)) > 200]; c0, c1_ = dk[0], min(dk[1:], key=lambda c: np.linalg.norm(X(dn(c)).mean(0) - X(dn(dk[0])).mean(0))); od = X(dn(c0) + dn(c1_)).mean(0); prk = sorted(prk, key=lambda c: np.linalg.norm(X(pk(c)).mean(0) - od))[:2]; print('DNA', c0, c1_, 'PRÓTEIN', prk)
    dna, db = dn(c0) + dn(c1_), pk(prk[0]) + pk(prk[1]); xd = np.linalg.svd(X(dna) - od, full_matrices=False)[2][0]; yd = X(db).mean(0) - od; yd = snid(yd - xd * (xd @ yd)); Md = np.stack([xd, yd, np.cross(xd, yd)], 1); gd = lambda V: (np.array(V) - od) @ Md; fd = lambda v: med(v, gd(X(v)))
    e, h = sorted({int(a[3]) for a in dn(c0)}), sorted({int(a[3]) for a in dn(c1_)}); bak = {(a[2], int(a[3]), a[0]): np.array(a[6]) for a in fd(dna)}; n = 4; m = len(e) - n; par = [((c0, e[i], b), (c0, e[i + m], b)) for i in range(n) for b in ("C1'", "C3'", "C4'")] + [((c1_, h[-1 - i], b), (c1_, h[-1 - i - m], b)) for i in range(n) for b in ("C1'", "C3'", "C4'")]; par = [v for v in par if v[0] in bak and v[1] in bak]
    R2, t2 = kabsch(np.array([bak[a] for a, _ in par]), np.array([bak[b] for _, b in par])); D0 = fd(dna); ut_, uth = {i: k for k, i in enumerate(e)}, {i: len(h) - 1 - k for k, i in enumerate(h)}; bp = lambda a: ut_[int(a[3])] if a[2] == c0 else uth[int(a[3])]; fr = [a for a in D0 if bp(a) >= n]; af = [a for a in D0 if bp(a) < m]; D1 = D0 + med(fr, X(fr) @ R2 + t2) + med(af, (X(af) - t2) @ R2.T); print('DNA', len(e), X(D1).min(0).round(), X(D1).max(0).round())
    a1, b1 = ca(A, 'A'), ca(A, 'B'); r = sorted(set(a1) & set(b1)); Rt, tt = kabsch(np.array([a1[i] for i in r]), np.array([b1[i] for i in r])); w, V = np.linalg.eig(Rt.T); ax = np.real(V[:, np.argmin(abs(w - 1))]); tv = [a for a in A if a[5] and a[2] in 'AB' and int(a[3]) <= 547]; ot = X(tv).mean(0); kt = np.array([(a1[306] + b1[306]) / 2 - ot, (a1[531] + b1[531]) / 2 - ot]) if 306 in a1 else np.zeros((1, 3)); ax = ax if ax @ kt[0] < 0 else -ax; xt = X([a for a in tv if a[2] == 'B']).mean(0) - X([a for a in tv if a[2] == 'A']).mean(0); xt = snid(xt - ax * (xt @ ax)); Mt = np.stack([xt, ax, np.cross(xt, ax)], 1); gt = lambda V: (np.array(V) - ot) @ Mt; TV = med(tv, gt(X(tv))); print('TVÍLIÐA', np.degrees(np.arccos((np.trace(Rt) - 1) / 2)).round(), X(TV).min(0).round(), X(TV).max(0).round(), 'DBD', X(fd(db)).min(0).round(), X(fd(db)).max(0).round())
    upp_ = X(fd(db))[:, 1].max() - X(TV)[:, 1].min() + 5; TV = med(TV, X(TV) + [0, upp_, 0]); S = 1 / 17; yfirbord('er', TV, 22000, h=1.0, sig=1.8); yfirbord('dbd', fd(db), 10000, h=0.9, sig=1.6); yfirbord('dna', D1, 24000, h=0.9, sig=1.2); S = 1 / 12; print('ER hæð', round(float(upp_ / 17), 2))
    import mathutils; kv = mathutils.Matrix(Rh.T.tolist()).to_quaternion(); ut = {'est': sameind(f(E)), 'oht': sameind(f(L)), 'h1': (c1 * S).round(3).tolist(), 'h2': (th * S).round(3).tolist(), 'q2': [round(v, 4) for v in (kv.x, kv.y, kv.z, kv.w)], 'festa': (g([p[531]])[0] * S).round(3).tolist(), 'byrjun': ((g([p[536]])[0] - c1) * S).round(3).tolist(), 'hjalp': (g(X(P)).mean(0) * S).round(3).tolist()}
    json.dump(ut, open('src/data/mork/tamoxifen.json', 'w'), separators=(',', ':')); print({k: v for k, v in ut.items() if k not in ('est', 'oht')}); vista(os.path.abspath('likon/mark-tamoxifen.glb'))
if vill('finasterid'):
    # 5-alfa-redúktasi 2 úr mönnum (7BW1, lega í himnu úr OPM). Í byggingunni er finasteríð tengt við NADP. Testósterón og DHT eru lögð ofan á sterahringi lyfsins, atóm fyrir atóm.
    A = [a for a in upp(lesa('7bw1_opm.pdb')) if a[5] or a[1] == 'NDX']; N = [a for a in A if a[1] == 'NDX']; hn = {a[0]: np.array(a[6]) for a in N}; print('NDX', len(N), 'prótein', len(A) - len(N))
    PAR = {'C1': 'C1', 'C2': 'C2', 'C3': 'C3', 'O3': 'O1', 'C4': 'N1', 'C5': 'C4', 'C6': 'C5', 'C7': 'C6', 'C8': 'C7', 'C9': 'C8', 'C10': 'C9', 'C11': 'C10', 'C12': 'C11', 'C13': 'C12', 'C14': 'C13', 'C15': 'C14', 'C16': 'C15', 'C17': 'C16', 'C18': 'C17', 'C19': 'C18'}
    ut = []
    for l in ('TES', 'DHT'):
        q = [r.split() for r in open(f'vinna/pdb2/{l}.cif') if r.startswith(l + ' ') and len(r.split()) > 15]; q = [r for r in q if r[3] != 'H']; P = np.array([[float(v) for v in r[12:15]] for r in q]); nm = [r[1] for r in q]; i = [k for k, n in enumerate(nm) if n in PAR]; R, t = kabsch(P[i], np.array([hn[PAR[nm[k]]] for k in i])); P = P @ R + t
        print(l, len(nm), 'RMSD', round(float(np.sqrt((np.linalg.norm(P[i] - np.array([hn[PAR[nm[k]]] for k in i]), axis=1) ** 2).mean())), 2)); ut += [(n, l, 'A', '900', r[3], False, tuple(p)) for n, r, p in zip(nm, q, P)]
    B = [a for a in A if a[1] != 'NDX'] + N + ut; gera('finasterid', B, lambda a: a[1] in ('NDX', 'TES', 'DHT'), hyrn=22000, fram=1.0, skali=1.35)
    d = json.load(open('src/data/mork/finasterid.json')); L = d.pop('lyf'); fin = 27; hop = {'fin': (0, fin), 'nadp': (fin, 75), 'tes': (75, 75 + len(ut) // 2), 'dht': (75 + len(ut) // 2, 75 + len(ut))}
    for n, (a, b) in hop.items(): d[n] = {'a': L['a'][a:b], 't': [[i - a, j - a] for i, j in L['t'] if a <= i < b and a <= j < b]}; print(n, b - a, len(d[n]['t']), np.array([v[1:] for v in d[n]['a']], float).mean(0).round(2))
    d['tengi'] = [L['a'][i][1:] for i, j in L['t'] if (i < fin) != (j < fin) and max(i, j) < 75]; d['himna'] = [round(13.3 * S, 2), round(-13.3 * S, 2)]; d['staedi'] = L['a'][[a[0] for a in N].index('C4N')][1:]
    json.dump(d, open('src/data/mork/finasterid.json', 'w'), separators=(',', ':')); print(d['tengi'], d['himna'], d['kassi'], d['staedi'])
if vill('imatinib'):
    # Hliðarkeðju 315 er sleppt úr yfirborðinu svo hún sjáist sér í vasanum.
    # Kínasahluti ABL: virkur (2GQG, dasatínib sleppt) og með ímatíníbi (2HYY). Virknilykkjan 381 til 402 er dregin sem þráður sem færist milli stöðunnar tveggja. ATP og hvarfpeptíð eru lögð inn úr insúlínviðtakakínasa (1IR3) eftir sömu varðveittu bútum. Ile315 er úr 2V7A. BCR-endarnir fjórir eru úr 1K1F.
    ca = lambda M, k: {int(a[3]): np.array(a[6]) for a in M if a[0] == 'CA' and a[2] == k}; hr = lambda f, k: [a for a in lesa(f) if a[1] != 'HOH' and a[2] in k]
    A, B, V, I = hr('2HYY.cif', 'A'), hr('2GQG.cif', 'A'), hr('2V7A.cif', 'A'), hr('1IR3.cif', 'AB'); q = ca(B, 'A'); fast = list(range(313, 378)) + list(range(405, 498))
    def a_virkt(M):
        p = ca(M, 'A'); r = [i for i in fast if i in p and i in q]; R, t = kabsch(np.array([p[i] for i in r]), np.array([q[i] for i in r])); return med(M, X(M) @ R + t)
    A, V = a_virkt(A), a_virkt(V); k = ca(I, 'A'); par = [(i, i + 769) for i in range(355, 390)] + [(i, i + 761) for i in range(313, 323)] + [(i, i + 759) for i in range(268, 274)]; par = [(a, b) for a, b in par if a in q and b in k]; ok = par
    for _ in range(6): R, t = kabsch(np.array([k[b] for a, b in ok]), np.array([q[a] for a, b in ok])); ok = [(a, b) for a, b in par if np.linalg.norm(k[b] @ R + t - q[a]) < 2.5]
    I = med(I, X(I) @ R + t); L = [a for a in A if a[1] == 'STI']; N = [('O3A' if a[0] == 'N3B' else a[0], *a[1:4], 'O' if a[0] == 'N3B' else a[4], *a[5:]) for a in I if a[1] == 'ANP']; P = [a for a in I if a[2] == 'B']
    K = [a for a in B if a[1] != '1N1' and a[5] and not 381 <= int(a[3]) <= 402]; o = X(L).mean(0); x = np.linalg.svd(X(L) - o, full_matrices=False)[2][0]; nl = X([a for a in K if int(a[3]) < 313]).mean(0) - X([a for a in K if int(a[3]) > 325]).mean(0); y = snid(nl - x * (nl @ x)); z = np.cross(x, y)
    if (X(P).mean(0) - o) @ z < 0: x, z = -x, -z
    M = np.stack([x, y, z], 1); g = lambda W: (np.array(W) - o) @ M; f = lambda W: med(W, g(X(W))); S = 1 / 14; hreint(); D, C = bpy.data, bpy.context
    for n, W in (('kjarni', K), ('lyf', L), ('atp', N), ('pep', P)): w = g(X(W)) * S; print(n, w.min(0).round(2), w.max(0).round(2), w.mean(0).round(2))
    yfirbord('mark', f([a for a in K if int(a[3]) != 315 or a[0] in ('N', 'CA', 'C', 'O')]), 30000, h=0.8, sig=1.6, sker=-1.0); heill = f([a for a in B if a[1] != '1N1']); yfirbord('kin', med(heill, X(heill) - X(heill).mean(0)), 7000, h=1.4, sig=2.0)
    H = [a for a in lesa('1K1F.cif') if a[2] in 'ABCD' and a[1] != 'HOH']; h = X(H).mean(0); u = np.linalg.svd(X(H) - h, full_matrices=False)[2]; u[2] = np.cross(u[0], u[1]); H = med(H, (X(H) - h) @ u.T); yfirbord('bcr', H, 8000, h=1.2, sig=1.9); print('BCR', (X(H) * S).min(0).round(2), (X(H) * S).max(0).round(2))
    lk = lambda W: [(g([ca(W, 'A')[i]])[0] * S).round(3).tolist() for i in range(379, 405)]; hl = lambda W: sameind(f([a for a in W if int(a[3]) == 315 and a[5] and a[0] in ('CA', 'CB', 'OG1', 'CG1', 'CG2', 'CD1')]))
    ut = {'lyf': sameind(f(L)), 'atp': sameind(f(N)), 'pep': sameind(f(P)), 'thr': hl(A), 'ile': hl(V), 'opin': lk(B), 'lokud': lk(A), 'oh': next((g([a[6]])[0] * S).round(3).tolist() for a in P if a[1] == 'TYR' and a[0] == 'OH'), 'pg': next((g([a[6]])[0] * S).round(3).tolist() for a in N if a[0] == 'PG')}
    print('OH-PG', ut['oh'], ut['pg'], 'thr', ut['thr'], 'ile', ut['ile']['a']); json.dump(ut, open('src/data/mork/imatinib.json', 'w'), separators=(',', ':')); vista(os.path.abspath('likon/mark-imatinib.glb'))
if vill('trastuzumab'):
    # HER2 og HER3 með vaxtarþætti (NRG1b) og Fab-armi trastúzúmabs (7MN8), lóðrétt á himnuna með rót HER2 í núllpunkti og HER3 í +x. Fc-halinn og viðtaki NK-frumu (7URU): hjarir í núllpunkti, halinn upp og viðtakinn í +x. Kínasi HER2 (3PP0).
    A = [a for a in lesa('7MN8.cif') if a[5]]; U = [a for a in lesa('7URU.cif') if a[5]]; K = [a for a in lesa('3PP0.cif') if a[5] and a[2] == 'A']; kj = lambda B, c: [a for a in B if a[2] in c]
    def rammi(u, x, m): u = snid(u); x = snid(x - u * (x @ u)); B = np.stack([x, u, np.cross(x, u)], 1); return lambda Q: med(Q, (X(Q) - m) @ B)
    e2, e3 = X(kj(A, 'B'))[-8:].mean(0), X(kj(A, 'A'))[-8:].mean(0); f = rammi(X(kj(A, 'AB')).mean(0) - (e2 + e3) / 2, e3 - e2, e2)
    hn, ct = [np.mean([s(X(kj(U, c))) for c in 'AB'], 0) for s in (lambda p: p[:8].mean(0), lambda p: p[-8:].mean(0))]; h = rammi(ct - hn, X(kj(U, 'C')).mean(0) - hn, hn)
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, Q, v in [('her2', f(kj(A, 'B')), 9000), ('her3', f(kj(A, 'A')), 9000), ('nrg', f(kj(A, 'H')), 2500), ('fab', f(kj(A, 'CD')), 8000), ('fc', h(kj(U, 'AB')), 8000), ('fcr', h(kj(U, 'C')), 5000), ('kin', med(K, X(K) - X(K).mean(0)), 5000), ('smar', f(kj(A, 'B')), 420)]:
        P = X(Q) * S; print('NET', n, P.min(0).round(2), P.max(0).round(2), 'endi', P[-8:].mean(0).round(2)); yfirbord(n, Q, v, h=1.2)
    print('CH1', [(X([a for a in f(kj(A, c))])[-8:].mean(0) * S).round(2) for c in 'CD'], 'hjarir', [(X(h(kj(U, c)))[:8].mean(0) * S).round(2) for c in 'AB'], 'HER3', (X(f(kj(A, 'A')))[-8:].mean(0) * S).round(2))
    vista(os.path.abspath('likon/mark-trastuzumab.glb'))
if vill('pembrolizumab'):
    # T-frumuviðtaki með CD3 og MHC-sameind með bút úr sortuæxli (7PHR, lega úr OPM). PD-1 og PD-L1 (4ZQK, allur utanfrumuhluti PD-L1 úr 3BIK): rót PD-1 í núllpunkti og PD-L1 upp. Allt mótefnið (5DK3) lagt á PD-1 eftir 5GGS.
    A = [a for a in upp(lesa('opm_7phr.pdb')) if a[5]]; P = lambda f: [a for a in lesa(f) if a[5]]; kj = lambda B, c: [a for a in B if a[2] in c]; ca = lambda B: {int(a[3]): np.array(a[6]) for a in B if a[0] == 'CA'}
    def ofan(B, p, q):
        u, v = ca(p), ca(q); n = ok = sorted(set(u) & set(v))
        for _ in range(6): R, t = kabsch(np.array([u[k] for k in ok]), np.array([v[k] for k in ok])); e = {k: np.linalg.norm(u[k] @ R + t - v[k]) for k in n}; ok = [k for k in n if e[k] < 3]
        print('OFAN', len(ok), 'af', len(n), round(float(np.mean([e[k] for k in ok])), 2)); return med(B, X(B) @ R + t)
    Z, G, M = P('4ZQK.cif'), P('5GGS.cif'), P('5DK3.cif'); L3 = kj(P('3BIK.cif'), 'A'); L3 = ofan(L3, L3, kj(Z, 'A')); p1 = kj(Z, 'B'); r = X(p1)[-8:].mean(0); u = snid(X(L3)[-8:].mean(0) - r); x = X(L3).mean(0) - X(p1).mean(0); x = -snid(x - u * (x @ u)); B3 = np.stack([x, u, np.cross(x, u)], 1); f = lambda Q: med(Q, (X(Q) - r) @ B3)
    H = ofan(kj(G, 'ABZ'), kj(G, 'Z'), p1); lag = lambda B: [a for a in B if int(a[3]) < 118]; W = f(ofan(M, lag(kj(M, 'G')), lag(kj(H, 'A')))); arm = lambda a: a[2] in 'AF' or int(a[3]) < 221
    m = X(kj(A, 'AB')).mean(0) * np.array([1, 0, 1]); T = med(A, X(A) - m); hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    for n, Q, v in [('tcr', kj(T, 'AB'), 8000), ('cd3', kj(T, 'CDEZez'), 9000), ('mhc', kj(T, 'HL'), 7000), ('pep', kj(T, 'P'), 1500), ('pd1', f(p1), 3500), ('pdl1', f(L3), 5000), ('armar', [a for a in W if arm(a)], 12000), ('fc', [a for a in W if not arm(a)], 7000), ('mhcs', kj(T, 'HL'), 420)]:
        q = X(Q) * S; print('NET', n, q.min(0).round(2), q.max(0).round(2), 'midja', q.mean(0).round(2), 'endi', q[-8:].mean(0).round(2)); yfirbord(n, Q, v, h=1.2 if n != 'pep' else 0.7)
    print('MHC-rot', (X([a for a in T if a[2] == 'H'])[-8:].mean(0) * S).round(2), 'PDL1-rot', (X(f(L3))[-8:].mean(0) * S).round(2)); vista(os.path.abspath('likon/mark-pembrolizumab.glb'))
if vill('naloxon'):
    # μ-viðtaki með fentanýli og G-próteini (8EF5, lega úr OPM) og með naloxóni (9PXU). Innri helmingur 6. himnuhelixins er sérstakur hlutur svo hann geti lokast.
    A = [a for a in upp(lesa('opm_8ef5.pdb')) if a[2] in 'RABC']; B = [a for a in lesa('9PXU.cif') if a[2] == 'R']; ca = lambda Q: {int(a[3]): np.array(a[6]) for a in Q if a[0] == 'CA' and a[5]}; R0 = [a for a in A if a[2] == 'R' and a[5]]
    u, v = ca(B), ca(R0); n = ok = sorted(set(u) & set(v))
    for _ in range(10): R, t = kabsch(np.array([u[k] for k in ok]), np.array([v[k] for k in ok])); e = {k: np.linalg.norm(u[k] @ R + t - v[k]) for k in n}; ok = [k for k in n if e[k] < 1.6]
    B = med(B, X(B) @ R + t); fen = [a for a in A if a[1] == '7V7' and a[2] == 'R']; nal = [a for a in B if a[1] == 'A1APV']; print('LAGT', len(ok), len(n), len(fen), len(nal))
    m, th = sidur(R0 + fen, fen); m = np.array([m[0], 0, m[2]]); th = max((math.radians(q) for q in range(0, 360, 10)), key=lambda q: X(snua([a for a in R0 if int(a[3]) == 272 and a[0] == 'CA'], q))[0] @ np.array([1, 0, 0.25])); f = lambda Q: snua(med(Q, X(Q) - m), th)
    R0, B, fen, nal, G = f(R0), f(B), f(fen), f(nal), f([a for a in A if a[2] in 'ABC' and a[5]]); B = [a for a in B if a[5]]; h6 = lambda a: 266 <= int(a[3]) <= 293
    hreint(); D, C = bpy.data, bpy.context; S = 1 / 17; z = float(X(fen).mean(0)[2]) + 1.6
    yfirbord('kropp', [a for a in R0 if not h6(a)], 18000, sker=z, h=0.9); yfirbord('tm6', [a for a in R0 if 263 <= int(a[3]) <= 296], 5000, h=0.9); yfirbord('galfa', [a for a in G if a[2] == 'A'], 9000, h=1.2); yfirbord('gbeta', [a for a in G if a[2] in 'BC'], 10000, h=1.2); yfirbord('smar', B, 1800, h=1.6, sig=2.4)
    a6, b6 = ca(R0), ca(B); K = list(range(268, 293)); P, Q = (np.array([q[k] for k in K]) for q in (a6, b6)); R, t = kabsch(P, Q); print('TM6 rmsd', np.sqrt(((P @ R + t - Q) ** 2).sum(1).mean()).round(2), 'fall', np.linalg.norm(P - Q, axis=1).round(1))
    q = X(R0) * S; ut = {'fen': sameind(fen), 'nal': sameind(nal), 'tm6': {'r': [round(float(c), 5) for c in R.reshape(-1)], 't': (t * S).round(4).tolist()}, 'vasi': (X(fen).mean(0) * S).round(3).tolist(), 'vasin': (X(nal).mean(0) * S).round(3).tolist(), 'kassi': [q.min(0).round(2).tolist(), q.max(0).round(2).tolist()], 'g': (X(G).mean(0) * S).round(2).tolist()}
    json.dump(ut, open('src/data/mork/naloxon.json', 'w'), separators=(',', ':')); print({k: w for k, w in ut.items() if k not in ('fen', 'nal')}); vista(os.path.abspath('likon/mark-naloxon.glb'))

if vill('tamsulosin'):
    # α1A-viðtaki með tamsúlósíni (7YMJ) og með noradrenalíni (7YMH). Lega í himnu er tekin af náskyldum α1B-viðtaka í OPM (7B6W).
    O = [a for a in upp(lesa('opm_7b6w.pdb')) if a[2] == 'A' and a[5]]; A = leggja([a for a in lesa('7YMJ.cif') if a[2] == 'A' and ((a[5] and a[3] < 400) or a[1] == 'JGX')], O); N = leggja([a for a in lesa('7YMH.cif') if a[2] == 'A' and ((a[5] and a[3] < 400) or a[1] == 'E5E')], A)
    n = [a for a in N if a[1] == 'E5E']; l = [a for a in A if a[1] == 'JGX']; print('BIL', np.linalg.norm(X(n).mean(0) - X(l).mean(0)).round(1), 'næst', np.linalg.norm(X(n)[:, None] - X(l)[None], axis=2).min().round(1))
    gera('tamsulosin', A, lambda a: a[1] == 'JGX')

if vill('klopidogrel'):
    # P2Y12-viðtaki úr mönnum með 2MeSADP (4PXZ), nánum ættingja ADP. Samrunaprótein (1000+) er sleppt. Cys17 og Cys270 eru utan á viðtakanum, þar sem virka umbrotsefnið festist (Ding o.fl. 2003).
    A = [a for a in upp(lesa('opm_4pxz.pdb')) if a[2] == 'A' and ((a[5] and a[3] < 1000) or a[1] == '6AD')]
    cys = lambda n: (lambda a: a[1] == 'CYS' and a[3] == n and a[0] == 'SG')
    gera('klopidogrel', A, lambda a: a[1] == '6AD', fram=1.5, auka=0, merki={'c17': cys(17), 'c270': cys(270)})
    q = [a for a in lesa('3ME6.cif') if a[1] == 'CGE']; q = [a for a in q if a[2] == q[0][2] and a[3] == q[0][3]]; j = json.load(open('src/data/mork/klopidogrel.json')); j['forlyf'] = sameind(med(q, X(q) - X(q).mean(0))); print('FORLYF', len(q), j['merki'])
    json.dump(j, open('src/data/mork/klopidogrel.json', 'w'), separators=(',', ':'))
if vill('cyp2c19'):   # Lifrarensímið CYP2C19 úr mönnum (4GQS). Hemillinn markar vasann og sést ekki á síðunni.
    A = [a for a in lesa('4GQS.cif') if a[2] == 'A']
    gera('cyp2c19', [a for a in A if a[5] or a[1] == '0XV'], lambda a: a[1] == '0XV', himna=False, fram=0.4, fylgja={'heme': [a for a in A if a[1] == 'HEM']})
if vill('ces1'):   # Esterasinn CES1 úr mannslifur (1MX1). Takrín markar vasann og sést ekki á síðunni.
    A = [a for a in lesa('1MX1.cif') if a[2] == 'A']; gera('ces1', [a for a in A if a[5] or a[1] == 'THA'], lambda a: a[1] == 'THA', himna=False, hyrn=14000, fram=0.4)
if vill('solifenacin'):
    # M3-múskarínviðtaki úr mönnum (5ZHP) með sértækum hemli (9EC). Engin opin bygging er til með sólífenacíni. Samrunaprótein er ekki í skránni.
    A = [a for a in upp(lesa('opm_5zhp.pdb')) if a[2] == 'A' and ((a[5] and a[3] < 1000) or a[1] == '9EC')]
    print('KEDJUR', {a[2] for a in A}, len([a for a in A if a[1] == '9EC']))
    gera('solifenacin', A, lambda a: a[1] == '9EC', hyrn=24000, fram=0.4, auka=0)
if vill('vareniklin'):
    # Nikótínviðtaki (alfa4-beta2) úr mönnum með vareniklíni, 6UR8. Lega í himnu úr OPM. Sýnt er annað af tveimur eins sætum lyfsins.
    A = upp(lesa('opm_6ur8.pdb')); l = sorted({(a[2], a[3]) for a in A if a[1] == 'QMR'}); print('QMR', l); er = lambda a: a[1] == 'QMR' and (a[2], a[3]) == l[0]
    gera('vareniklin', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'mitt': [a for a in A if a[5] and a[0] == 'CA' and abs(a[6][2]) < 8]})
    v = np.array([v.co for v in D.objects['mitt'].data.vertices]); print('MITT', np.round(v.mean(0), 2).tolist()); D.objects.remove(D.objects['mitt'])
if vill('lidokain'):
    # Natríumgöng (NaV1.7) úr mönnum með búpívakaíni, 8I5B. Engin opin bygging er til með lídókaíni í göngunum. Aðeins alfa-einingin. Lögð ofan á 8THH svo legan í himnunni sé sú sama og hjá lamótrigíni.
    O = [a for a in lesa('8THH.pdb') if a[2] == 'A' and a[5]]; O = upp(med(O, X(O) - np.array([0, 0, 132]))); A = leggja([a for a in lesa('8I5B.cif') if a[2] == 'A' and (a[5] or a[1] == 'OJ0')], O)
    gera('lidokain', A, lambda a: a[1] == 'OJ0', hyrn=24000, fram=0.4, auka=0)
    q = [a for a in lesa('3JQZ.cif') if a[1] == 'LQZ']; q = [a for a in q if a[2] == q[0][2] and a[3] == q[0][3]]; j = json.load(open('src/data/mork/lidokain.json')); j['lido'] = sameind(med(q, X(q) - X(q).mean(0))); print('LIDO', len(q))
    json.dump(j, open('src/data/mork/lidokain.json', 'w'), separators=(',', ':'))   # lídókaínið sjálft, lögunin úr 3JQZ
if vill('nitroglyserin'):
    # Aldehýðdehýdrógenasi 2 úr mönnum með nítróglýseríni, 4FR8. Ein af fjórum einingum ensímsins. Þrjár amínósýrur í setinu eru stökkbreyttar svo ensímið haldi lyfinu.
    A = lesa('4FR8.cif'); l = [a for a in A if a[1] == 'TNG'][0]; print('TNG', l[2], l[3]); gera('nitroglyserin', [a for a in A if a[2] == l[2] and (a[5] or a[1] == 'TNG')], lambda a: a[1] == 'TNG', himna=False, skali=1.15, fram=0.4, auka=-40)
if vill('hydroklortiazid'):
    # NCC úr mönnum með hýdróklórtíazíði (9BWT). Aðeins himnuhlutinn úr einingunni sem heldur lyfinu. Lega í himnu eftir náskyldri ferju, 7SFL í OPM.
    er = lambda a: a[1] == 'HCZ' and not a[0].startswith('H'); ca = lambda Q: np.array([a[6] for a in Q if a[0] == 'CA'])
    A = [a for a in lesa('9BWT.cif') if a[2] == 'A' and ((a[5] and 132 <= int(a[3]) <= 610) or er(a))]; O = [a for a in upp(lesa('opm_7sfl.pdb')) if a[2] == 'A' and a[5] and 275 <= int(a[3]) <= 755]
    # Raðirnar eru ólíkar að númerum: samröðun á amínósýrum fyrst (þrír-í-einn stafur, einföld Needleman-Wunsch).
    sq = lambda Q: [(a[1], a[6]) for a in Q if a[0] == 'CA']; p, q = sq(A), sq(O); n, m = len(p), len(q); F = np.zeros((n + 1, m + 1)); F[:, 0] = -2 * np.arange(n + 1); F[0] = -2 * np.arange(m + 1)
    for i in range(1, n + 1):
        for j in range(1, m + 1): F[i, j] = max(F[i-1, j-1] + (4 if p[i-1][0] == q[j-1][0] else -1), F[i-1, j] - 2, F[i, j-1] - 2)
    i, j, par = n, m, []
    while i and j:
        if F[i, j] == F[i-1, j-1] + (4 if p[i-1][0] == q[j-1][0] else -1): par.append((i-1, j-1)); i -= 1; j -= 1
        elif F[i, j] == F[i-1, j] - 2: i -= 1
        else: j -= 1
    a, b = np.array([p[i][1] for i, _ in par]), np.array([q[j][1] for _, j in par]); ok = np.ones(len(a), bool)
    for _ in range(12): R, t = kabsch(a[ok], b[ok]); e = np.linalg.norm(a @ R + t - b, axis=1); ok = e < max(3, np.percentile(e, 40))
    print('YFIR', ok.sum(), 'af', len(a), 'eins', sum(p[i][0] == q[j][0] for i, j in par), round(float(np.sqrt((e[ok] ** 2).mean())), 2))
    gera('hydroklortiazid', med(A, np.array([a[6] for a in A]) @ R + t), er, hyrn=24000, fram=0.4, auka=0, skali=1.35)
if vill('heparin'):
    # Antiþrombín og þrombín á sömu heparínkeðjunni (1TB6), allt úr mönnum nema keðjan sem er smíðuð eftirlíking. Þáttur Xa og fimm sykrur (2GD4) eru lagðar ofan á sama antiþrombín.
    A = lesa('1TB6.cif'); B = lesa('2GD4.cif'); at = [a for a in A if a[2] == 'I' and a[5]]; tr = [a for a in A if a[2] in 'HL' and a[5]]; prot = {a[2]: 1 for a in B if a[5]}; print('KEDJUR', prot, {(a[1], a[2]) for a in A if not a[5]})
    SYK = ('GU0', 'GU1', 'GU2', 'GU3', 'GU4', 'GU5', 'GU6', 'GU8', 'GU9'); hep = [a for a in A if a[1] in SYK]; fim = ('BDP', 'IDS', 'SGN', 'SUS', 'ZDO'); PRO = [a for a in B if a[2] in 'HLI' and a[5]]
    # 2GD4 hefur tvö eintök: velja þátt Xa og sykrur sem snerta antiþrombínið í keðju I.
    I = [a for a in B if a[2] == 'I' and a[5]]; Xi = X(I)[::6]; naer = lambda k: np.linalg.norm(X([a for a in B if a[2] == k and a[5]])[:, None] - Xi[None], axis=2).min(); print('NAER', {k: round(float(naer(k)), 1) for k in 'ABHL'})
    fr = {}
    for a in B:
        if a[1] in fim: fr.setdefault(a[2], []).append(a)
    print('SYKRUR', {k: (len(v), round(float(np.linalg.norm(X(v)[:, None] - Xi[None], axis=2).min()), 1)) for k, v in fr.items()}); ks = min(fr, key=lambda k: np.linalg.norm(X(fr[k])[:, None] - Xi[None], axis=2).min()); hk = min('BH', key=naer); lk = min('AL', key=naer); print('VALID', ks, hk, lk)
    G = [a for a in B if (a[5] and a[2] in ('I', hk, lk))] + fr[ks]
    ca = lambda Q, k: {int(a[3]): np.array(a[6]) for a in Q if a[0] == 'CA' and a[2] == k and a[5]}; u, v = ca(G, 'I'), ca(A, 'I'); n = ok = sorted(set(u) & set(v))
    for _ in range(8): R, t = kabsch(np.array([u[k] for k in ok]), np.array([v[k] for k in ok])); e = {k: np.linalg.norm(u[k] @ R + t - v[k]) for k in n}; ok = [k for k in n if e[k] < 3]
    print('YFIR', len(ok), 'af', len(n)); G = med(G, X(G) @ R + t); xa = [a for a in G if a[5] and a[2] in (hk, lk)]; fimm = [a for a in G if not a[5]]
    r = sorted({a[3] for a in hep}); mid = {k: X([a for a in hep if a[3] == k]).mean(0) for k in r}; x = snid(mid[r[-1]] - mid[r[0]]); ph = X(at).mean(0) * 0.5 + X(tr).mean(0) * 0.5; mh = X(hep).mean(0); y = ph - mh; y = snid(y - x * (x @ y)); z = np.cross(x, y); M = np.stack([x, y, z], 1); o = ph * 0.6 + mh * 0.4; f = lambda Q: med(Q, (X(Q) - o) @ M)
    if X(f(at)).mean(0)[0] > 0: x, z = -x, -z; M = np.stack([x, y, z], 1)
    at, tr, xa, hep, fimm = map(f, (at, tr, xa, hep, fimm)); hreint(); D, C = bpy.data, bpy.context; S = 1 / 17
    yfirbord('at', at, 16000, h=1.1); yfirbord('trombin', tr, 11000, h=1.1); yfirbord('xa', xa, 11000, h=1.1); v3 = lambda q: (np.asarray(q) * S).round(3).tolist()
    ser = lambda Q, ks: v3(X([a for a in Q if a[2] in ks and a[3] == 195 and a[0] == 'CB'])[0]); json.dump({'hep': sameind(hep), 'fimm': sameind(fimm), 'midjur': [v3(X([a for a in hep if a[3] == k]).mean(0)) for k in r], 'at': v3(X(at).mean(0)), 'tr': v3(X(tr).mean(0)), 'xa': v3(X(xa).mean(0)), 'str': ser(tr, 'H'), 'sxa': ser(xa, hk)}, open('src/data/mork/heparin.json', 'w'), separators=(',', ':'))
    j = json.load(open('src/data/mork/heparin.json')); print({k: w for k, w in j.items() if k not in ('hep', 'fimm')}); print('KASSI', *[(X(q) * S).min(0).round(1).tolist() + (X(q) * S).max(0).round(1).tolist() for q in (at, tr, xa, hep, fimm)]); vista(os.path.abspath('likon/mark-heparin.glb'))
if vill('verapamil'):
    # Kalsíumgöng CaV1.1 úr kanínu með verapamíli í miðju opinu, 6JPA. Aðeins alfa-einingin. Lega í himnu eftir 7JPX í OPM.
    B = [a for a in upp(lesa('opm_7jpx.pdb')) if a[2] == 'A']; A = [a for a in lesa('6JPA.cif') if a[2] == 'A' and (a[5] or a[1] == '4YH')]; gera('verapamil', leggja(A, B), lambda a: a[1] == '4YH', hyrn=24000, fram=0.4, auka=70)
if vill('propranolol'):
    # Beta2-viðtaki úr mönnum með própranólóli (SNP), 6PS5. T4-lýsósím (1002 til 1161) úr tilrauninni er tekið burt. Lega í himnu eftir 7DHI í OPM.
    B = [a for a in upp(lesa('opm_7dhi.pdb')) if a[2] == 'R' and a[5]]; A = [a for a in lesa('6PS5.cif') if (a[2] == 'A' and a[5] and int(a[3]) < 1000) or a[1] == 'SNP']
    gera('propranolol', leggja(A, B), lambda a: a[1] == 'SNP', hyrn=22000, auka=-80)
if vill('ezetimib'):
    # NPC1L1 úr mönnum með ezetimíbi (H56) í sterólskynjaranum, 7DFZ. Legan í himnu kemur beint úr OPM.
    A = [a for a in upp(lesa('opm_7dfz.pdb')) if a[5] or a[1] == 'H56']; gera('ezetimib', A, lambda a: a[1] == 'H56', hyrn=26000, fram=0.6, auka=0)
if vill('sakubitril'):
    # Neprilýsín úr mönnum með sakúbítrílati (6LD) í virka sætinu, 5JMY. Keðja A af tveimur eins í kristallinum. Þetta er utanfrumuhluti ensímsins.
    A = [a for a in lesa('5JMY.cif') if a[2] == 'A' and (a[5] or a[1] == '6LD')]; gera('sakubitril', A, lambda a: a[1] == '6LD', himna=False, hyrn=24000, auka=80)
if vill('rivaroxaban'):
    # Storkuþáttur Xa úr mönnum með rívaroxabani (RIV) í virka setinu, 2W26. Báðar keðjur, þung (A) og létt (B).
    gera('rivaroxaban', [a for a in lesa('2W26.cif') if a[5] or a[1] == 'RIV'], lambda a: a[1] == 'RIV', himna=False, fram=0.4, skali=1.15, auka=-40)
if vill('tikagrelor'):
    # P2Y12-viðtaki úr mönnum, 4NTJ, með hemlinum AZD1283 (AZJ) í sætinu við hliðina á ADP-blettinum. Tíkagrelor sjálft hefur ekki verið leyst með viðtakanum. Legan í himnu kemur beint úr OPM.
    A = [a for a in upp(lesa('opm_4ntj.pdb')) if a[2] == 'A' and (a[5] or a[1] == 'AZJ')]; gera('tikagrelor', A, lambda a: a[1] == 'AZJ', fram=0.4, auka=-30)
if vill('ent1'):
    # ENT1 úr mönnum, 6OB7, með dílazepi (8DZ) í gangveginum. Aðeins yfirborðið er notað í senunni; sameindin sjálf er ekki sýnd.
    A = [a for a in upp(lesa('opm_6ob7.pdb')) if a[2] == 'A' and (a[5] or a[1] == '8DZ')]; gera('ent1', A, lambda a: a[1] == '8DZ', fram=0.4, auka=0)
if vill('tirzepatid'):
    # GIP-viðtaki úr mönnum, 7FIY, með tirzepatíði (keðja P) og G-próteini. Legan í himnu kemur úr OPM.
    A = upp(lesa('opm_7fiy.pdb')); gera('tirzepatid', [a for a in A if a[2] in 'RP' and (a[5] or a[2] == 'P')], lambda a: a[2] == 'P', fylgja=gprot(A, 'A', 'BG'))
if vill('sitagliptin'):
    # DPP-4 úr mönnum með sítagliptíni (715) í virka setinu, 1X70. Keðja A af tveimur eins í kristallinum. Þetta er utanfrumuhluti ensímsins; stilkurinn gegnum himnuna er ekki í byggingunni.
    A = [a for a in lesa('1X70.pdb') if a[2] == 'A' and (a[5] or a[1] == '715')]; gera('sitagliptin', A, lambda a: a[1] == '715', himna=False, hyrn=24000, fram=0.4, auka=0)
if vill('amiodaron'):
    # Kalsíumgöng CaV1.3 úr mönnum með amíódaróni, 8E59. Aðeins alfa-einingin. Lega í himnu eftir náskyldum göngum, 7JPX í OPM.
    B = [a for a in upp(lesa('opm_7jpx.pdb')) if a[2] == 'A']; A = [a for a in lesa('8E59.cif') if a[2] == 'A' and (a[5] or a[1] == 'BBI')]; gera('amiodaron', leggja(A, B), lambda a: a[1] == 'BBI', hyrn=24000, fram=0.4, auka=-60)
if vill('glimepirid'):
    # KATP-göng úr músum/hömstrum, 6BAA: fjögur Kir6.2 (A til D) og fjögur SUR1 (E til H), með glíbenklamíði (GBM) og ATP. Glímepíríð sjálft hefur ekki verið leyst í byggingu; glíbenklamíð er náskylt súlfónýlúrealyf í sama sæti. Aðeins lyfið í SUR1 E er sýnt. Lega í himnu úr OPM. 90 gráður setja lyfið á hlið svo gangurinn í miðjunni sést í skurðinum.
    A = [a for a in upp(lesa('opm_6baa.pdb')) if a[5] or (a[1] == 'GBM' and a[2] == 'E')]; gera('glimepirid', A, lambda a: a[1] == 'GBM', hyrn=32000, fram=0, auka=90)
if vill('pioglitazon'):
    # Bindihluti PPARγ úr mönnum með píóglítazóni (P1B), 2XKW. Keðja B af tveimur í kristallinum, með einni sameind lyfsins.
    A = [a for a in lesa('2XKW.pdb') if a[2] == 'B' and (a[5] or a[1] == 'P1B')]; gera('pioglitazon', A, lambda a: a[1] == 'P1B', himna=False, skali=1.5, auka=80)
def belti(A, nut=False):
    """Lega í himnu fyrir prótein sem OPM hefur ekki: ásinn sem setur flestar vatnsfælnar amínósýrur í 30 Å belti. N-endinn fer í umfrymið (neikvætt z eins og í OPM), eða út ef nut (G-próteinviðtakar)."""
    H = dict(ALA=.31, ILE=1.8, LEU=1.7, MET=1.2, PHE=1.8, VAL=1.5, TRP=.9, CYS=.6, PRO=-.7, THR=-.2, SER=-.6, HIS=-1.5, GLU=-2.5, GLN=-1.8, ASP=-2.6, ASN=-1.8, LYS=-2.8, ARG=-3.0)
    c = [a for a in A if a[0] == 'CA' and a[5]]; P = X(c); h = np.array([H.get(a[1], 0) for a in c]); m = P.mean(0); P = P - m; b = None
    for th in np.linspace(0, math.pi / 2, 46):
        for ph in np.linspace(0, 2 * math.pi, 120, endpoint=False):
            n = np.array([math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)]); z = P @ n
            for k in np.arange(-15, 15.1, 1.5):
                s = h[np.abs(z - k) < 15].sum()
                if b is None or s > b[0]: b = (s, n, k)
    _, n, k = b
    if ((P @ n - k)[int(np.argmin([a[3] for a in c]))] > 0) != nut: n, k = -n, -k
    e = snid(np.cross(n, [1, 0, 0])); R = np.stack([e, np.cross(n, e), n]); return med(A, (X(A) - m - k * n) @ R.T)
if vill('levetirasetam'):
    # SV2A úr mönnum með levetírasetami (UKX), 9OKG. OPM hefur ekki SV2A, svo legan í himnu er reiknuð með belti(). 90 gráður setja lyfið á hlið svo holrúmið í miðjunni sést.
    A = upp(belti([a for a in lesa('9OKG.pdb') if a[5] or a[1] == 'UKX'])); gera('levetirasetam', A, lambda a: a[1] == 'UKX', auka=90)
if vill('amitriptylin'):
    # Noradrenalínferja úr mönnum með amitriptýlíni (TP0), 8Y93, opin út á við. Ein keðja af tveimur. Lega í himnu tekin af serótónínferjunni í OPM (5I71), sem er náskyld.
    B = [a for a in upp(lesa('opm_5i71.pdb')) if a[2] == 'A']; A = lesa('8Y93.cif'); l = [a for a in A if a[1] == 'TP0']; k = X(l[:21]).mean(0)
    vk = min(set(a[2] for a in A if a[5]), key=lambda c: np.linalg.norm(X([a for a in A if a[2] == c and a[5]]) - k, axis=1).min()); print('keðja', vk, sorted({(a[2], a[3]) for a in l}))
    A = [a for a in A if (a[2] == vk and a[5]) or (a[1] == 'TP0' and np.linalg.norm(np.array(a[6]) - k) < 12)]
    gera('amitriptylin', leggja(A, B), lambda a: a[1] == 'TP0', hyrn=24000, fram=0.4)
if vill('haloperidol'):
    # D2-viðtaki úr mönnum með halóperídóli (GMJ), 6LUQ. Lega í himnu úr OPM.
    A = [a for a in upp(lesa('opm_6luq.pdb')) if a[5] or a[1] == 'GMJ']; gera('haloperidol', A, lambda a: a[1] == 'GMJ', hyrn=24000, fram=0.4, auka=0)
if vill('klozapin'):
    # Histamínviðtakinn H4 úr mönnum með klózapíni (VBU), 8JXV. Eina opna byggingin með lyfinu. G-próteininu er sleppt. OPM hefur hana ekki, svo legan er reiknuð með belti().
    A = upp(belti([a for a in lesa('8JXV.cif') if a[2] == 'R' and (a[5] or a[1] == 'VBU')], nut=True)); gera('klozapin', A, lambda a: a[1] == 'VBU', hyrn=24000, fram=0.4)
if vill('memantin'):
    # NMDA-viðtaki úr mönnum (GluN1a og GluN2B) með memantíni (377) í gangi gangsins, 7SAD. Aðeins hlutinn í himnunni og rétt ofan hennar (undir 30 Å) er hafður, svo gangurinn sjáist. Lega í himnu úr OPM.
    A = [a for a in upp(lesa('opm_7sad.pdb')) if (a[5] and a[6][1] < 30) or a[1] == '377']; gera('memantin', A, lambda a: a[1] == '377', hyrn=32000, fram=0, auka=90)
if vill('melatonin'):
    # Melatónínviðtakinn MT1 úr mönnum með 2-joðmelatóníni (ML2) og Gi-próteini, 7VGY. Engin bygging er til með melatóníni sjálfu í MT1; 2-joðmelatónín er melatónín með einu joðatómi. Lega í himnu úr OPM.
    A = upp(lesa('opm_7vgy.pdb')); gera('melatonin', [a for a in A if a[2] == 'A' and (a[5] or a[1] == 'ML2')], lambda a: a[1] == 'ML2', fylgja=gprot(A, 'B', 'CD'))
if vill('suvorexant'):
    # Orexínviðtakinn OX2 úr mönnum með súvórexanti (SUV), 4S0V. Lega í himnu úr OPM.
    A = [a for a in upp(lesa('opm_4s0v.pdb')) if a[5] or a[1] == 'SUV']; gera('suvorexant', A, lambda a: a[1] == 'SUV', hyrn=24000, fram=0.4)
if vill('erenumab'):
    # CGRP-viðtakinn úr mönnum, CLR (R) og RAMP1 (E), í himnu úr OPM (6E3Y). CGRP og G-prótein tekin frá. Fab-armur erenúmabs (6UMG) lagður á viðtakann eftir utanfrumuhluta CLR (C) og RAMP1 (R).
    B = [a for a in upp(lesa('opm_6e3y.pdb')) if a[5] and a[2] in 'RE']; F = [a for a in lesa('6UMG.pdb') if a[5] and a[2] in 'CRHL']
    ca = lambda A: {(a[2], int(a[3])): np.array(a[6]) for a in A if a[0] == 'CA'}; p, q = ca(F), ca(B); n = ok = [k for k in p if k[0] in 'CR' and ({'C': 'R', 'R': 'E'}[k[0]], k[1]) in q]
    for _ in range(6): R, t = kabsch(np.array([p[k] for k in ok]), np.array([q[({'C': 'R', 'R': 'E'}[k[0]], k[1])] for k in ok])); e = {k: np.linalg.norm(p[k] @ R + t - q[({'C': 'R', 'R': 'E'}[k[0]], k[1])]) for k in n}; ok = [k for k in n if e[k] < 3]
    print('OFAN', len(ok), 'af', len(n), round(float(np.mean([e[k] for k in ok])), 2))
    Fb = [a for a in F if a[2] in 'HL']; Fb = med(Fb, X(Fb) @ R + t); P = X(B)
    snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('erenumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], hyrn=24000, fram=3, auka=90, fylgja={'fab': Fb})
if vill('botulin'):
    # SV2A úr mönnum með bindihluta bótúlín eiturs A2 (keðja B) á holrýmishlutanum, 8JLC. Legan í himnu er reiknuð með belti() á SV2A einu og sama færsla sett á eitrið.
    A = [a for a in lesa('8JLC.cif') if a[5]]; S2 = [a for a in A if a[2] == 'A']; Bt = [a for a in A if a[2] == 'B']; S2b = belti(S2)
    R, t = kabsch(X(S2), X(S2b)); Bt = med(Bt, X(Bt) @ R + t); P = X(S2b); print('KEDJUR', len(S2), len(Bt))
    snert = [a for a in Bt if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    A = upp(S2b + [(*a[:5], False, *a[6:]) for a in snert] + Bt); n = len(S2b) + len(snert)
    gera('botulin', A[:n], lambda a: not a[5], hyrn=24000, fram=3, auka=90, fylgja={'fab': A[n:]})
if vill('propofol'):
    # GABA-A-viðtaki úr mönnum með GABA og própófóli (PFL), 6X3T, lega úr OPM. Própófól situr í himnunni milli beta- og alfa-einingar, í tveimur sætum. Annað er valið. Mótefnabútum er sleppt.
    A = [a for a in upp(lesa('opm_6x3t.pdb')) if a[2] in 'ABCDE' and (a[5] or a[1] in ('PFL', 'ABU'))]
    er = lambda a: a[1] == 'PFL' and a[2] == 'B'; gera('propofol', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'gaba': [a for a in A if a[1] == 'ABU']})
if vill('ketamin'):
    # NMDA-viðtaki úr mönnum (GluN1 og GluN2A) með S-ketamíni (JC9) í gangi gangsins, 7EU7. Skorið eins og memantín: aðeins hlutinn undir 30 Å. Lega í himnu úr OPM.
    A = [a for a in upp(lesa('opm_7eu7.pdb')) if (a[5] and a[6][1] < 30) or a[1] == 'JC9']; gera('ketamin', A, lambda a: a[1] == 'JC9', hyrn=32000, fram=0, auka=90)
if vill('morfin'):
    # μ-ópíóíðviðtaki úr mönnum með morfíni (MOI) og Gi-próteini, 8EF6. Lega í himnu úr OPM. Viðtakinn sem situr á G-próteininu (keðja A) er valinn.
    A = upp(lesa('opm_8ef6.pdb')); ga = X([a for a in A if a[2] == 'A' and a[5]]); vk = min('RM', key=lambda c: np.linalg.norm(X([a for a in A if a[2] == c and a[5] and a[0] == 'CA'])[:, None] - ga[None, ::20], axis=2).min()); print('VIDTAKI', vk)
    gera('morfin', [a for a in A if a[2] == vk and (a[5] or a[1] == 'MOI')], lambda a: a[1] == 'MOI', fylgja=gprot(A, 'A', 'BC'))
if vill('testosteron'):
    # Hormónabindihluti andrógenviðtaka úr mönnum með testósteróni (TES), 2AM9. Sama staða og prógesterónviðtakinn.
    A = [a for a in lesa('2AM9.pdb') if a[2] == 'A' and (a[5] or a[1] == 'TES')]; gera('testosteron', A, lambda a: a[1] == 'TES', himna=False, skali=1.5, fram=0.4, auka=-40)
if vill('karbimazol'):
    # Laktóperoxíðasi úr kú með metímazóli (MMZ), 5FF1. Ensímið er náskylt peroxíðasa skjaldkirtilsins, sem engin bygging er til af með lyfinu. Metímazólið næst hemjárninu er valið.
    A = [a for a in lesa('5FF1.pdb') if a[2] == 'A']; fe = [np.array(a[6]) for a in A if a[1] == 'HEM' and a[0] == 'FE'][0]
    k = min({a[3] for a in A if a[1] == 'MMZ'}, key=lambda r: min(np.linalg.norm(np.array(a[6]) - fe) for a in A if a[1] == 'MMZ' and a[3] == r)); print('MMZ', k)
    er = lambda a: a[1] == 'MMZ' and a[3] == k; gera('karbimazol', [a for a in A if a[5] or er(a)], er, himna=False, hyrn=24000, fram=0.4, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'HEM']})
if vill('oxytosin'):
    # Oxýtósínviðtaki úr mönnum með oxýtósíni (keðja L, peptíð) og Gq-próteini, 7RYC. Lega í himnu úr OPM.
    A = upp(lesa('opm_7ryc.pdb')); gera('oxytosin', [a for a in A if a[2] in 'OL'], lambda a: a[2] == 'L', fylgja=gprot(A, 'D', 'C'))
if vill('desmopressin'):
    # V2-vasópressínviðtaki úr mönnum með vasópressíni (keðja C, peptíð) og Gs-próteini, 7DW9. Engin bygging er til með desmópressíni, sem er breytt vasópressín. Lega í himnu úr OPM.
    A = upp(lesa('opm_7dw9.pdb')); gera('desmopressin', [a for a in A if a[2] in 'RC' and a[5]], lambda a: a[2] == 'C', fylgja=gprot(A, 'A', 'BY'))
if vill('trimetoprim'):
    # Díhýdrófólatredúktasi úr E. coli með trímetóprími (TOP) og NADPH, keðja A úr 7MYM. NADPH er sýnt sem fylgihlutur.
    A = [a for a in lesa('7MYM.pdb') if a[2] == 'A']; gera('trimetoprim', [a for a in A if a[5] or a[1] == 'TOP'], lambda a: a[1] == 'TOP', himna=False, hyrn=16000, fram=0.4, skali=1.35, fylgja={'heme': [a for a in A if a[1] == 'NAP']})
if vill('nitrofurantoin'):
    # NfsA, nítróredúktasi úr E. coli, með nítrófúrantóíni (U6Z) og FMN, 7NB9. Ensímið virkjar lyfið. FMN er sýnt sem fylgihlutur.
    A = [a for a in lesa('7NB9.pdb') if a[2] == 'A']; gera('nitrofurantoin', [a for a in A if a[5] or a[1] == 'U6Z'], lambda a: a[1] == 'U6Z', himna=False, hyrn=18000, fram=0.4, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'FMN']})
if vill('baklofen'):
    # Utanfrumuhluti GABA-B-viðtakans úr mönnum (4MS4): GB1 (A) með baklófeni (2C0) og GB2 (B). Himnuhlutinn er ekki í byggingunni.
    A = [a for a in lesa('4MS4.pdb') if a[2] in 'AB' and (a[5] or a[1] == '2C0')]; gera('baklofen', A, lambda a: a[1] == '2C0', himna=False, hyrn=24000, fram=0.4)
if vill('hydrokortison'):
    # Hormónabindihluti sykursteraviðtakans úr mönnum með kortisóli (4P6X). Hýdrókortisón er sama efni og kortisól.
    A = [a for a in lesa('4P6X.pdb') if a[2] == 'A' and (a[5] or a[1] == 'HCY')]; gera('hydrokortison', A, lambda a: a[1] == 'HCY', himna=False, skali=1.5, fram=0.4)
if vill('dvitamin'):
    # D-vítamínviðtaki úr mönnum (1DB1) með virka hormóninu kalsítríóli (VDX) í vasanum.
    A = [a for a in lesa('1DB1.pdb') if a[2] == 'A' and (a[5] or a[1] == 'VDX')]; gera('dvitamin', A, lambda a: a[1] == 'VDX', himna=False, skali=1.45, fram=0.5, auka=-20)
if vill('b12'):
    # Innri þáttur (intrinsic factor) úr mönnum með B12-vítamíni (2PMV). Keðjur A og B eru tveir hlutar sama próteins og B12 situr á milli þeirra.
    A = [a for a in lesa('2PMV.pdb') if a[2] in 'AB' and (a[5] or a[1] == 'B12')]; gera('b12', A, lambda a: a[1] == 'B12', himna=False, hyrn=24000, fram=0.4)
if vill('folinsyra'):
    # Díhýdrófólatredúktasi úr mönnum (1DHF) með fólínsýru í virka setinu, sama sæti og metótrexat situr í (1U72).
    A = [a for a in lesa('1DHF.pdb') if a[2] == 'A' and (a[5] or a[1] == 'FOL')]; gera('folinsyra', A, lambda a: a[1] == 'FOL', himna=False, skali=1.45, fram=0.5, auka=-20)
if vill('jarn'):
    # Transferrín úr blóði manna með tveimur járnatómum (FE) og karbónati (CO3), 3QYT. Eitt járn í hvorum helmingi.
    A = [a for a in lesa('3QYT.pdb') if a[2] == 'A']; gera('jarn', [a for a in A if a[5] or a[1] in ('FE', 'CO3')], lambda a: a[1] in ('FE', 'CO3'), himna=False, hyrn=24000, fram=0.4)
if vill('metronidazol'):
    # NimA úr Deinococcus radiodurans með metrónídazóli (2MN) og pýrúvati, 1W3R. Prótein sem veldur ónæmi fyrir nítróímídasólum. Ein keðja.
    A = [a for a in lesa('1W3R.pdb') if a[2] == 'A']; gera('metronidazol', [a for a in A if a[5] or a[1] == '2MN'], lambda a: a[1] == '2MN', himna=False, hyrn=18000, fram=0.4, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'PYR']})
if vill('gentamicin'):
    # Litla eining netkorns úr E. coli með gentamícíni (LLL), 8CGU. Gentamícínið í A-sætinu, um 9 Å frá A1408 í 16S-RNA, er valið. Aðeins það sem er innan 32 Å frá lyfinu er tekið með, breyttir kirnisgrunnar líka.
    A = [a for a in lesa('8CGU.cif') if a[1] not in ('HOH', 'MG', 'K')]; er = lambda a: a[1] == 'LLL' and a[2] == 'A' and a[3] == 1603; m = X([a for a in A if er(a)]).mean(0)
    gera('gentamicin', [a for a in A if er(a) or (a[1] != 'LLL' and np.linalg.norm(np.array(a[6]) - m) < 32)], er, himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('omalizumab'):
    # IgE-Fc úr mönnum (keðjur G og I) með Fab-armi ómalízúmabs (A og B), 5HYS. Aðrir Fab-armar í kristallinum snerta Fc-hlutann lítið (talið innan 4,5 Å) og eru ekki með. Fab-armurinn er teiknaður sem mótefnið.
    A = [a for a in lesa('5HYS.pdb') if a[5]]; B = [a for a in A if a[2] in 'GI']; P = X(B)
    Fb = [a for a in A if a[2] in 'AB']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('omalizumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('teofyllin'):
    # A2A-adenósínviðtaki úr mönnum (stöðgaður, StaR2) með þeófýllíni (TEP), 5MZJ. Lega í himnu úr OPM, þar sem bRIL-hlutinn er ekki með.
    gera('teofyllin', [a for a in upp(lesa('opm_5mzj.pdb')) if a[5] or a[1] == 'TEP'], lambda a: a[1] == 'TEP', hyrn=22000, fram=0.4)
if vill('laktasi'):
    # Beta-galaktósíðasi (laktasi) úr myglusveppnum Aspergillus oryzae með galaktósa (GAL) í virka setinu, 4IUG. Þetta ensím er notað í laktasatöflur. Sykrur á yfirborðinu (NAG, BMA, MAN, M6D) eru sýndar sem hluti próteinsins.
    A = [a for a in lesa('4IUG.pdb') if a[1] not in ('HOH', 'CD')]; gal = sorted({(a[2], a[3]) for a in A if a[1] == 'GAL'})[0]; er = lambda a: a[1] == 'GAL' and (a[2], a[3]) == gal
    gera('laktasi', [a for a in A if a[2] == gal[0] and (a[5] or er(a) or a[1] in ('NAG', 'BMA', 'MAN', 'M6D', 'SEP'))], er, himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('latanoprost'):
    # FP-viðtaki (PTGFR) úr mönnum með latanóprostsýru (7WT), virka forminu, og Gq-próteini, 8XJM. OPM hefur ekki færsluna, svo legan í himnu er reiknuð með belti() á viðtakanum og sama færsla sett á allt.
    A = lesa('8XJM.cif'); R0 = [a for a in A if a[2] == 'R' and a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('latanoprost', [a for a in A if (a[2] == 'R' and a[5]) or a[1] == '7WT'], lambda a: a[1] == '7WT', fylgja=gprot(A, 'A', 'BC'))
if vill('erytropoietin'):
    # Erýtrópóíetín úr mönnum (keðja A) á utanfrumuhlutum tveggja EPO-viðtaka (B og C), 1EER. Hormónið er teiknað sem yfirborð (fab), viðtakarnir sem próteinið. Himnan er ekki í byggingunni.
    A = [a for a in lesa('1EER.pdb') if a[5]]; B = [a for a in A if a[2] in 'BC']; E = [a for a in A if a[2] == 'A']; P = X(B)
    snert = [a for a in E if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('erytropoietin', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': E})
if vill('ciklosporin'):
    # Kalsíneurín úr mönnum (A og B) með cýklófílíni A (C) og cíklósporíni (D, hringpeptíð með breyttum amínósýrum), 1M63. Cíklósporín er lyfið, cýklófílínið er sýnt sem hluti próteinsins.
    A = [a for a in lesa('1M63.pdb') if a[2] in 'ABCD' and a[1] not in ('HOH',)]; er = lambda a: a[2] == 'D'
    gera('ciklosporin', [a for a in A if a[5] or er(a) or a[1] in ('ZN', 'FE')], er, himna=False, hyrn=24000, fram=0.4, skali=0.7)
if vill('mykofenolat'):
    # IMP-dehýdrógenasi af gerð II úr hamstri með mýkófenólsýru (MOA), keðja A úr 1JR1. IMP í sama seti er ekki sýnt.
    A = [a for a in lesa('1JR1.pdb') if a[2] == 'A']; gera('mykofenolat', [a for a in A if a[5] or a[1] == 'MOA'], lambda a: a[1] == 'MOA', himna=False, hyrn=18000, fram=0.4, skali=1.0)
if vill('bevacizumab'):
    # VEGF-A úr mönnum (tvennd, keðjur V og W) með tveimur Fab-örmum mennskaða mótefnisins (L+H og J+K), 1BJ1. Fab-armarnir eru teiknaðir sem mótefnið.
    A = [a for a in lesa('1BJ1.pdb') if a[5]]; B = [a for a in A if a[2] in 'VW']; P = X(B)
    Fb = [a for a in A if a[2] in 'LHJK']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('bevacizumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('bortesomib'):
    # 20S-próteasóm úr mönnum með bortesómíbi (BO2), 5LF3. Bortesómíbið í beta-5-einingunni (keðja K) er valið. Aðeins það sem er innan 30 Å frá lyfinu er tekið með.
    A = [a for a in lesa('5LF3.cif') if a[1] not in ('HOH', 'MG', 'CL', 'K', 'NA')]; er = lambda a: a[1] == 'BO2' and a[2] == 'K'; m = X([a for a in A if er(a)]).mean(0)
    print('BO2', len([a for a in A if er(a)]))
    gera('bortesomib', [a for a in A if er(a) or (a[5] and np.linalg.norm(np.array(a[6]) - m) < 30)], er, himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('lenalidomid'):
    # Cereblon úr mönnum (keðja B) með lenalídómíði (LVY) og CK1-alfa (keðja C) sem lyfið dregur að, 5FQD. DDB1 (keðja A) er ekki sýnt. CK1-alfa er sýnt sem hluti próteinsins.
    A = [a for a in lesa('5FQD.pdb') if a[2] in 'BC' and a[1] not in ('HOH',)]; er = lambda a: a[1] == 'LVY'
    gera('lenalidomid', [a for a in A if a[5] or er(a)], er, himna=False, hyrn=22000, fram=0.4, skali=0.85)
if vill('atropin'):
    # M1-múskarínviðtaki úr mönnum með atrópíni (A1EBT), 9UAZ. Í stað innri lykkju 3 er hannað prótein (leifar 216 til 366); það er tekið út. Legan í himnu er reiknuð með belti().
    A = [a for a in lesa('9UAZ.cif') if a[2] == 'B' and (not a[5] or not 216 <= a[3] <= 366)]; R0 = [a for a in A if a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('atropin', A, lambda a: not a[5], hyrn=22000, fram=0.4)
if vill('mirabegron'):
    # Beta-3-viðtaki úr hundi (R) með mírabegróni (H6U) og Gs-próteini (A, B og G), 7DH5. Nanóbody (N) er ekki sýnt. Legan í himnu er reiknuð með belti().
    A = lesa('7DH5.pdb'); R0 = [a for a in A if a[2] == 'R' and a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('mirabegron', [a for a in A if (a[2] == 'R' and a[5]) or a[1] == 'H6U'], lambda a: a[1] == 'H6U', fylgja=gprot(A, 'A', 'BG'))
if vill('timolol'):
    # Beta2-viðtaki úr mönnum með tímólóli (TIM), 3D4S. T4-lýsósím (1002 til 1161) er tekið burt. Lega í himnu eftir 7DHI í OPM, eins og própranólól.
    B = [a for a in upp(lesa('opm_7dhi.pdb')) if a[2] == 'R' and a[5]]; A = [a for a in lesa('3D4S.pdb') if (a[2] == 'A' and a[5] and int(a[3]) < 1000) or a[1] == 'TIM']
    gera('timolol', leggja(A, B), lambda a: a[1] == 'TIM', hyrn=22000, auka=-80)
if vill('tranexamsyra'):
    # Kringla 1 úr plasmínógeni manna með tranexamsýru (AMH) í lýsínvasanum, 1CEB.
    A = [a for a in lesa('1CEB.pdb') if a[2] == 'A' and (a[5] or a[1] == 'AMH')]; gera('tranexamsyra', A, lambda a: a[1] == 'AMH', himna=False, skali=2.4, fram=8, auka=-20)
if vill('kvitamin'):
    # VKOR úr mönnum með K1-vítamínepoxíði (UAV), 6WV5. GFP sem var skeytt við próteinið er sleppt eins og í warfarínlíkaninu. Lagt ofan á 6WV3 í OPM.
    B = [a for a in upp(lesa('opm_6wv3.pdb')) if a[5] and 146 <= int(a[3]) <= 299]; A = [a for a in lesa('6WV5.cif') if (a[5] and 146 <= int(a[3]) <= 299) or a[1] == 'UAV']
    gera('kvitamin', leggja(A, B), lambda a: a[1] == 'UAV', fram=0.4, skali=1.5, auka=45)
if vill('flekainid'):
    # Natríumgöng hjartans (NaV1.5) úr rottu með flekaíníði (K4D) í göngunum, 6UZ0. Aðeins alfa-einingin. Lögð ofan á 8THH eins og lídókaín.
    O = [a for a in lesa('8THH.pdb') if a[2] == 'A' and a[5]]; O = upp(med(O, X(O) - np.array([0, 0, 132]))); A = leggja([a for a in lesa('6UZ0.cif') if a[2] == 'A' and (a[5] or a[1] == 'K4D')], O)
    gera('flekainid', A, lambda a: a[1] == 'K4D', hyrn=24000, fram=0.4, auka=0)
if vill('evolokumab'):
    # PCSK9 úr mönnum (keðjur A og B) með Fab-armi mótefnis sem keppir við LDL-viðtakann (L og H), 3H42. Ekki evolókúmab sjálft. Fab-armurinn er teiknaður sem mótefnið.
    A = [a for a in lesa('3H42.pdb') if a[5]]; B = [a for a in A if a[2] in 'AB']; P = X(B)
    Fb = [a for a in A if a[2] in 'LH']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('evolokumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('ivabradin'):
    # HCN4-göng (fjórar keðjur A til D) með ívabradíni (VNZ) í göngunum, 8OFI. Legan í himnu er reiknuð með belti().
    A = [a for a in lesa('8OFI.cif') if (a[2] in 'ABCD' and a[5]) or a[1] == 'VNZ']; R0 = [a for a in A if a[5]]; Rb = belti(R0); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('ivabradin', A, lambda a: a[1] == 'VNZ', hyrn=24000, fram=0.4, auka=0)
if vill('dobutamin'):
    # Beta1-viðtaki úr kalkún með dóbútamíni (Y00), 2Y00, keðja A. Lega í himnu eftir mennska beta1-viðtakanum 7BVQ í OPM.
    B = [a for a in upp(lesa('opm_7bvq.pdb')) if a[2] == 'A' and a[5] and a[3] > 1053]; A = [a for a in lesa('2Y00.cif') if a[2] == 'A' and (a[5] or a[1] == 'Y00')]
    gera('dobutamin', leggja(A, B), lambda a: a[1] == 'Y00', hyrn=22000, auka=-80)
if vill('meropenem'):
    # PBP3 úr Pseudomonas aeruginosa með merópenemi (MER) föstu á seríni virka setsins, 3PBR.
    gera('meropenem', [a for a in lesa('3PBR.cif') if a[2] == 'A' and (a[5] or a[1] == 'MER')], lambda a: a[1] == 'MER', himna=False, fram=0.4, auka=0)
if vill('klindamycin'):
    # Stóra eining netkorns úr Cutibacterium acnes með klindamýcíni (CLY) í peptíðtengingarsetinu, 9C4G. Aðeins það sem er innan 32 Å frá lyfinu er tekið með.
    A = [a for a in lesa('9C4G.cif') if a[1] not in ('HOH', 'MG', 'MN', 'K', 'NA', 'ZN')]; er = lambda a: a[1] == 'CLY'; m = X([a for a in A if er(a)]).mean(0)
    gera('klindamycin', [a for a in A if er(a) or (a[1] != 'CLY' and np.linalg.norm(np.array(a[6]) - m) < 32)], er, himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('vaxtarhormon'):
    # Vaxtarhormón úr mönnum (keðja A) á utanfrumuhluta tveggja vaxtarhormónsviðtaka (B og C), 3HHR. Hormónið er teiknað eins og mótefnin.
    A = [a for a in lesa('3HHR.pdb') if a[5]]; B = [a for a in A if a[2] in 'BC']; P = X(B)
    Fb = [a for a in A if a[2] == 'A']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('vaxtarhormon', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('leuprorelin'):
    # GnRH-viðtaki úr svíni (R) með náttúrulegu GnRH (keðja F) og Gq, 9U4W. Ekki leuprórelín sjálft, sem er breytt GnRH. Legan í himnu er reiknuð með belti().
    A = lesa('9U4W.cif'); R0 = [a for a in A if a[2] == 'R' and a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('leuprorelin', [a for a in A if (a[2] == 'R' and a[5]) or a[2] == 'F'], lambda a: a[2] == 'F', fylgja=gprot(A, 'A', 'BG'))
if vill('teriparatid'):
    # PTH1-viðtaki úr mönnum (R) með PTH(1-34), sem er teriparatíð sjálft (P), og Gs, 8FLQ. Legan í himnu er reiknuð með belti().
    A = lesa('8FLQ.cif'); R0 = [a for a in A if a[2] == 'R' and a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('teriparatid', [a for a in A if (a[2] == 'R' and a[5]) or (a[2] == 'P' and a[5])], lambda a: a[2] == 'P', fylgja=gprot(A, 'A', 'BG'))
if vill('oktreotid'):
    # Sómatóstatínviðtaki 2 úr mönnum (R) með oktreótíði (P) og Gi3, 7T11. Legan í himnu er reiknuð með belti().
    A = lesa('7T11.cif'); R0 = [a for a in A if a[2] == 'R' and a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('oktreotid', [a for a in A if (a[2] == 'R' and a[5]) or a[2] == 'P'], lambda a: a[2] == 'P', fylgja=gprot(A, 'A', 'BC'))
if vill('progesteron'):
    # Bindihluti prógesterónviðtakans úr mönnum með prógesteróni (STR), 1A28, keðja A.
    A = [a for a in lesa('1A28.pdb') if a[2] == 'A' and (a[5] or a[1] == 'STR')]; gera('progesteron', A, lambda a: a[1] == 'STR', himna=False, skali=1.5, fram=0.4, auka=-40)
if vill('fludrokortison'):
    # Bindihluti aldósterónviðtakans úr mönnum með aldósteróni (AS4), 2AA2, keðja A. Ekki flúdrókortisón sjálft.
    A = [a for a in lesa('2AA2.pdb') if a[2] == 'A' and (a[5] or a[1] == 'AS4')]; gera('fludrokortison', A, lambda a: a[1] == 'AS4', himna=False, skali=1.5, fram=0.4, auka=-40)
if vill('azatioprin'):
    # Þíópúrín-S-metýltransferasi (TPMT) úr mús með 6-merkaptópúríni (PM6), 3BGD, keðja A. SAH (hjálparsameindin) er sleppt. Ekki azatíóprín sjálft.
    A = [a for a in lesa('3BGD.pdb') if a[2] == 'A' and (a[5] or a[1] == 'PM6')]; gera('azatioprin', A, lambda a: a[1] == 'PM6', himna=False, skali=1.45, fram=0.5, auka=-20)
if vill('palbociklib'):
    # Sýklínháður kínasi 6 (CDK6) úr mönnum með palbósíklíbi (LQQ) í ATP-vasanum, 5L2I, keðja A. Sýklín D er ekki í byggingunni.
    A = [a for a in lesa('5L2I.pdb') if a[2] == 'A' and (a[5] or a[1] == 'LQQ')]; gera('palbociklib', A, lambda a: a[1] == 'LQQ', himna=False, hyrn=18000, fram=0.4, skali=1.0)
if vill('olaparib'):
    # Hvatahluti PARP1 úr mönnum með ólaparíbi (09L) í NAD+-vasanum, 7KK4, keðja A. DNA er ekki í byggingunni.
    A = [a for a in lesa('7KK4.pdb') if a[2] == 'A' and (a[5] or a[1] == '09L')]; gera('olaparib', A, lambda a: a[1] == '09L', himna=False, hyrn=18000, fram=0.4, skali=1.0)
if vill('sekukinumab'):
    # IL-17A úr mönnum (keðja C) með breytilegum hluta sekúkínúmabs (Fv, keðjur A og B), 9SFX. Annað mótefni (H og L) sem var notað til að kristalla er sleppt.
    A = [a for a in lesa('9SFX.pdb') if a[5]]; B = [a for a in A if a[2] == 'C']; P = X(B)
    Fb = [a for a in A if a[2] in 'AB']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('sekukinumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('rokuronium'):
    # Nikótínviðtaki úr vöðvalíffæri rafskötu (Torpedo, fimm keðjur) með rókúróníum (RBR) í tveimur sætum asetýlkólíns, 8ESK. Lega í himnu reiknuð með belti(). Sýnt er annað sætið.
    A = lesa('8ESK.cif'); R0 = [a for a in A if a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    er = lambda a: a[1] == 'RBR' and a[2] == 'A'
    gera('rokuronium', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'mitt': [a for a in A if a[5] and a[0] == 'CA' and abs(a[6][2]) < 8]})
    v = np.array([v.co for v in D.objects['mitt'].data.vertices]); print('MITT', np.round(v.mean(0), 2).tolist()); D.objects.remove(D.objects['mitt'])
if vill('elexakaftor'):
    # CFTR úr mönnum með F508del, fosfórað og með ATP, og lyfin þrjú, 8EIQ. Lega í himnu úr OPM. Aðeins elexakaftor (WJX) er sýnt sem lyf; tezakaftor (CV6) og ívakaftor (VX7) er sleppt.
    A = upp([a for a in lesa('opm_8eiq.pdb') if a[5] or a[1] == 'WJX'])
    gera('elexakaftor', A, lambda a: a[1] == 'WJX', hyrn=30000, fram=0.4, auka=-90, skali=0.7)
if vill('brisensim'):
    # Lípasi úr brisi manna (keðja B) með kólípasa úr svíni (keðja A) og fitulíku hemilsefni (MUP) í virka setinu, 1LPB. Lokið á ensíminu er opið eins og þegar það vinnur á fitu.
    A = [a for a in lesa('1LPB.pdb') if a[1] not in ('HOH', 'BOG', 'CA')]
    gera('brisensim', [a for a in A if a[5] or a[1] == 'MUP'], lambda a: a[1] == 'MUP', himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('minoxidil'):
    # SUR2B, stýrihluti kalíumganga (K-ATP) í sléttum vöðvum æða, úr mönnum, með P1075 (ESV), opnara skyldum pínasidíli, 7VLS. Ekki mínoxídíl: bygging með mínoxídílsúlfati er ekki til. Lega í himnu úr OPM.
    A = upp([a for a in lesa('opm_7vls.pdb') if a[5] or a[1] == 'ESV'])
    gera('minoxidil', A, lambda a: a[1] == 'ESV', hyrn=30000, fram=0.4, auka=-90, skali=0.7)
if vill('kaffin'):
    # A2A-adenósínviðtaki úr mönnum (stöðgaður) með kaffíni (CFF), 5MZP. Lega í himnu úr OPM.
    gera('kaffin', [a for a in upp(lesa('opm_5mzp.pdb')) if a[5] or a[1] == 'CFF'], lambda a: a[1] == 'CFF', hyrn=22000, fram=0.4)
if vill('mmr'):
    # Hemagglútínín mislingaveirunnar (H, tvenna, keðjur D og F) með Fab-hluta hlutleysandi mótefnis úr manni, 1C02 (keðjur A og B), 9Q1Z. Seinni Fab-hlutanum (C, E) og sykrum er sleppt.
    A = [a for a in lesa('9Q1Z.cif') if a[5]]; B = [a for a in A if a[2] in 'DF']; P = X(B)
    Fb = [a for a in A if a[2] in 'AB']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('mmr', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('influbolu'):
    # Hemagglútínín inflúensuveirunnar frá 1918 (H1, ein eining, HA1 keðja A og HA2 keðja B) með Fab-hluta mótefnisins CR6261 úr manni (keðjur H og L), 3GBN. Sykrum og leysiefnum er sleppt.
    A = [a for a in lesa('3GBN.pdb') if a[5]]; B = [a for a in A if a[2] in 'AB']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('influbolu', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('covid'):
    # Bindihluti (RBD) gaddapróteins SARS-CoV-2 (keðja A) með Fab-hluta mótefnisins B38 úr manni sem hafði náð sér (keðjur H og L), 7BZ5. Sykrum og leysiefnum er sleppt.
    A = [a for a in lesa('7BZ5.pdb') if a[5]]; B = [a for a in A if a[2] == 'A']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('covid', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('dtap'):
    # Bindihluti (HC) stífkrampaeiturs (keðja A) með Fab-hluta hlutleysandi mótefnis úr manni (keðjur Z og B), 7CE2. Vatni og leysiefnum er sleppt.
    A = [a for a in lesa('7CE2.pdb') if a[5]]; B = [a for a in A if a[2] == 'A']; P = X(B)
    Fb = [a for a in A if a[2] in 'ZB']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('dtap', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('hpv'):
    # Fimm L1-prótein HPV16 í einni fimmund hylkisins (keðjur A til E) með Fab-hluta mótefnisins B25M05 úr bólusettum manni (keðjur H og L), 9ML3.
    A = [a for a in lesa('9ML3.cif') if a[5]]; B = [a for a in A if a[2] in 'ABCDE']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('hpv', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=40000, fram=3, fylgja={'fab': Fb})
if vill('hepb'):
    # Tvö eintök af yfirborðspróteini lifrarbólguveiru B (HBsAg, keðjur A og B) með Fab-hluta hlutleysandi mótefnisins H006 (keðjur H og L), 9IYY.
    A = [a for a in lesa('9IYY.cif') if a[5]]; B = [a for a in A if a[2] in 'AB']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('hepb', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('pneumo'):
    # Fab-hluti mótefnisins 5.6 úr mús (keðjur H og L) með þremur sykrueiningum úr hylki pneumókokka af gerð 3 (BGC og BDP), 7JVD.
    gera('pneumo', [a for a in lesa('7JVD.pdb') if a[5] or a[1] in ('BGC', 'BDP')], lambda a: a[1] in ('BGC', 'BDP'), himna=False, hyrn=22000, fram=0.6)
if vill('hlaupabola'):
    # Glýkóprótein B hlaupabóluveirunnar (þrenna, keðjur A, B og C) með breytilegum hluta mótefnisins 93k úr manni (keðjur H og L, ein af þremur), 6VN1.
    A = [a for a in lesa('6VN1.cif') if a[5]]; B = [a for a in A if a[2] in 'ABC']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('hlaupabola', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=40000, fram=3, fylgja={'fab': Fb})
if vill('rotaveira'):
    # VP7 úr ytra hylki rótaveiru úr apa (keðja A, eitt eintak af þremur) með Fab-hluta hlutleysandi mótefnisins 4F8 úr mús (keðjur H og L), 3FMG. Kalsíum og leysiefnum er sleppt.
    A = [a for a in lesa('3FMG.pdb') if a[5]]; B = [a for a in A if a[2] == 'A']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('rotaveira', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('polio'):
    # Ein eining úr hylki mænusóttarveiru af gerð 1 (VP1 til VP4, keðjur 1 til 4) með Fab-hluta mótefnisins 9H2 úr manni (keðjur H og L), 8E8L.
    A = [a for a in lesa('8E8L.cif') if a[5]]; B = [a for a in A if a[2] in ('1', '2', '3', '4')]; P = X(B)
    Fb = [a for a in A if a[2] in ('H', 'L')]; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert), len(B))
    gera('polio', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('meningo'):
    # Factor H-bindiprótein (fHbp) meningókokka (keðja D) með Fab-hluta mótefnisins 4B3 úr bólusettum manni (keðjur H og L), 6XZW.
    A = [a for a in lesa('6XZW.pdb') if a[5]]; B = [a for a in A if a[2] == 'D']; P = X(B)
    Fb = [a for a in A if a[2] in 'HL']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('meningo', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=30000, fram=3, fylgja={'fab': Fb})
if vill('takrolimus'):
    # Kalsíneurín úr nautgripum (A og B) með FKBP12 (C) og takrólímusi (FK5), 1TCO. Takrólímus er lyfið, FKBP12 er sýnt sem hluti próteinsins.
    A = [a for a in lesa('1TCO.pdb') if a[2] in 'ABC' and a[1] not in ('HOH', 'PO4', 'MYR', 'CA')]; er = lambda a: a[1] == 'FK5'
    gera('takrolimus', [a for a in A if a[5] or er(a) or a[1] in ('ZN', 'FE')], er, himna=False, hyrn=24000, fram=0.4, skali=0.7)
if vill('nikotin'):
    # Nikótínviðtaki (alfa4-beta2) úr mönnum með nikótíni (NCT), 5KXI. Lega í himnu úr OPM. Sýnt er annað af tveimur sætum.
    A = upp(lesa('opm_5kxi.pdb')); l = sorted({(a[2], a[3]) for a in A if a[1] == 'NCT'}); print('NCT', l); er = lambda a: a[1] == 'NCT' and (a[2], a[3]) == l[0]
    gera('nikotin', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'mitt': [a for a in A if a[5] and a[0] == 'CA' and abs(a[6][2]) < 8]})
    v = np.array([v.co for v in D.objects['mitt'].data.vertices]); print('MITT', np.round(v.mean(0), 2).tolist()); D.objects.remove(D.objects['mitt'])
if vill('glukagon'):
    A = upp(lesa('opm_6lmk.pdb')); gera('glukagon', [a for a in A if a[2] in 'RE' and a[5]], lambda a: a[2] == 'E', fylgja=gprot(A, 'A', 'BC'))
if vill('fusidin'):
    # Netkorn úr Staphylococcus aureus með lengingarþætti G (EF-G) sem fúsidínsýra (FUA) læsir á netkorninu, 8P2H. Aðeins það sem er innan 34 Å frá lyfinu er tekið með.
    A = [a for a in lesa('8P2H.cif') if a[1] not in ('HOH', 'MG', 'MN', 'K', 'NA', 'ZN', 'SPD', 'GDP', 'GNP')]; er = lambda a: a[1] == 'FUA'; m = X([a for a in A if er(a)]).mean(0)
    gera('fusidin', [a for a in A if er(a) or (a[1] != 'FUA' and np.linalg.norm(np.array(a[6]) - m) < 34)], er, himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('kalsipotriol'):
    # Bindihluti D-vítamínviðtakans með kalsípótríóli (MC9), 1S19.
    A = [a for a in lesa('1S19.pdb') if a[2] == 'A' and (a[5] or a[1] == 'MC9')]; gera('kalsipotriol', A, lambda a: a[1] == 'MC9', himna=False, skali=1.45, fram=0.5, auka=-20)
if vill('filgrastim'):
    # G-CSF úr mönnum (A) á utanfrumuhluta G-CSF-viðtakans (B), 2D9Q. Hitt parið í 2:2 flókinu er búið til með BIOMT-samhverfunni úr skránni (x, -y, -z + 35,156). G-CSF er teiknað sem yfirborð, viðtakarnir sem próteinið.
    A = [a for a in lesa('2D9Q.pdb') if a[5] and a[2] in 'AB']; S = [(*a[:2], {'A': 'C', 'B': 'D'}[a[2]], *a[3:6], (a[6][0], -a[6][1], -a[6][2] + 35.156)) for a in A]; A = A + S
    B = [a for a in A if a[2] in 'BD']; E = [a for a in A if a[2] in 'AC']; P = X(B)
    snert = [a for a in E if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('filgrastim', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': E})
if vill('skopolamin'):
    # M3-múskarínviðtaki úr rottu með metýlskópólamíni (3C0), 4U16. T4-lýsósím í innri lykkju 3 (leifar 1000 til 1199) er tekið út. Legan í himnu er reiknuð með belti().
    A = [a for a in lesa('4U16.pdb') if a[2] == 'A' and ((a[5] and not 1000 <= a[3] <= 1199) or a[1] == '3C0')]; R0 = [a for a in A if a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('skopolamin', A, lambda a: a[1] == '3C0', hyrn=22000, fram=0.4)
if vill('karbamazepin'):
    # Natríumgöng (NaV1.7) úr mönnum með karbamazepíni (N6W) undir innra hliðinu, 8S9C. Aðeins alfa-einingin. Legan í himnu er reiknuð með belti().
    A = [a for a in lesa('8S9C.cif') if a[2] == 'A' and (a[5] or a[1] == 'N6W')]; R0 = [a for a in A if a[5]]; Rb = belti(R0); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('karbamazepin', A, lambda a: a[1] == 'N6W', hyrn=24000, fram=0.4, auka=0)
if vill('pregabalin'):
    # Engin bygging er til af pregabalíni á α2δ. Sýnd er α2δ-1-einingin (keðja D) úr 8FD7 með gabapentíni (GBN) í vasanum, sem pregabalín deilir.
    A = [a for a in lesa('8FD7.cif') if a[2] == 'D' and (a[5] or a[1] == 'GBN')]
    gera('pregabalin', A, lambda a: a[1] == 'GBN', himna=False, hyrn=22000, fram=0.4, skali=0.8)
if vill('duloxetin'):
    # LeuBAT (sjá fluoxetin) með (S)-dúloxetíni (29E), 4MM6. Lega í himnu: OPM.
    gera('duloxetin', [a for a in upp(lesa('opm_4mm6.pdb')) if a[2] == 'A' and (a[5] or a[1] == '29E')], lambda a: a[1] == '29E', hyrn=24000, fram=0.4, auka=-30)
if vill('pramipexol'):
    # D3-dópamínviðtaki úr mönnum (keðja R) með pramipexóli (G6L) og Gi-próteini (A, B og C), 7CMU. Lega í himnu: OPM. scFv-mótefnið (E) er ekki sýnt.
    A = upp(lesa('opm_7cmu.pdb'))
    gera('pramipexol', [a for a in A if (a[2] == 'R' and a[5]) or a[1] == 'G6L'], lambda a: a[1] == 'G6L', fylgja=gprot(A, 'A', 'BC'))
if vill('atomoxetin'):
    # Noradrenalínferja (NET) úr mönnum með atómoxetíni (A1LX4), 8Z1L. OPM hefur ekki færsluna, svo legan í himnu er reiknuð með belti().
    A = [a for a in lesa('8Z1L.cif') if a[5] or a[1] == 'A1LX4']; R0 = [a for a in A if a[5]]; Rb = belti(R0); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('atomoxetin', A, lambda a: a[1] == 'A1LX4', hyrn=24000, fram=0.4, auka=-30)
if vill('natalizumab'):
    # Haus α4-integríns (keðja A) með Fab-armi natalízúmabs (L og H), 4IRZ. Beta-einingin er ekki í byggingunni. Fab-armurinn er teiknaður sem mótefnið.
    A = [a for a in lesa('4IRZ.pdb') if a[5]]; B = [a for a in A if a[2] == 'A']; P = X(B)
    Fb = [a for a in A if a[2] in 'LH']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('natalizumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('fentanyl'):
    # μ-ópíóíðviðtaki úr mönnum með fentanýli (7V7) og Gi-próteini, 8EF5. Lega í himnu úr OPM. Viðtakinn sem situr á G-próteininu (keðja A) er valinn, eins og hjá morfíni.
    A = upp(lesa('opm_8ef5.pdb')); ga = X([a for a in A if a[2] == 'A' and a[5]]); vk = min('RM', key=lambda c: np.linalg.norm(X([a for a in A if a[2] == c and a[5] and a[0] == 'CA'])[:, None] - ga[None, ::20], axis=2).min()); print('VIDTAKI', vk)
    gera('fentanyl', [a for a in A if a[2] == vk and (a[5] or a[1] == '7V7')], lambda a: a[1] == '7V7', fylgja=gprot(A, 'A', 'BC'))
if vill('diklofenak'):
    # COX-2 (mús) með díklófenaki (DIF), keðja A úr 1PXX, í sömu stöðu og selekoxíb. Hem er sýnt sem fylgihlutur.
    A = [a for a in lesa('1PXX.pdb') if a[2] == 'A']; er = lambda a: a[1] == 'DIF'
    gera('diklofenak', [a for a in A if a[5] or er(a)], er, himna=False, hyrn=24000, fram=0.4, auka=30, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'HEM']})
if vill('estradiol'):
    # Bindihluti estrógenviðtakans (ER-alfa) úr mönnum með estradíóli (1GWR, keðja A).
    A = [a for a in lesa('1GWR.cif') if a[2] == 'A' and (a[5] or a[1] == 'EST')]; gera('estradiol', A, lambda a: a[1] == 'EST', himna=False, skali=1.5, fram=0.4, auka=-40)
if vill('letrozol'):
    # Arómatasi (CYP19A1) úr fylgju manna með exemestani (EXM), skyldu lyfi. Engin bygging er til með letrózóli. Hem er sýnt sem fylgihlutur.
    A = [a for a in lesa('3S7S.cif') if a[1] != 'HOH']; er = lambda a: a[1] == 'EXM'; print({c for c in (a[2] for a in A)})
    gera('letrozol', [a for a in A if a[5] or er(a)], er, himna=False, hyrn=24000, fram=0.4, auka=30, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'HEM']})
if vill('cefalexin'):
    # PBP1 úr Staphylococcus aureus með cefalexíni (63U) föstu á seríninu í virka setinu (8VBV). Ein af tveimur keðjum.
    A = [a for a in lesa('8VBV.cif') if a[1] != 'HOH']; print(sorted({(a[2], a[1]) for a in A if not a[5]})); k = [a[2] for a in A if a[1] == '63U'][0]; er = lambda a: a[1] == '63U'
    gera('cefalexin', [a for a in A if a[2] == k and (a[5] or er(a))], er, himna=False, fram=0.4, auka=0)
if vill('linezolid'):
    # Stóra eining netkorns úr Staphylococcus aureus með linezólíði (ZLD) í peptíðtengingarsetinu, 4WFA. Aðeins það sem er innan 32 Å frá lyfinu er tekið með.
    A = [a for a in lesa('4WFA.cif') if a[1] not in ('HOH', 'MG', 'MN', 'K', 'NA', 'SPD', 'MPD', 'EPE', 'EOH')]; er = lambda a: a[1] == 'ZLD'; m = X([a for a in A if er(a)]).mean(0)
    gera('linezolid', [a for a in A if er(a) or (a[1] != 'ZLD' and np.linalg.norm(np.array(a[6]) - m) < 32)], er, himna=False, hyrn=24000, fram=0.4, skali=0.75)
if vill('terbinafin'):
    # Skvalenepoxíðasi úr mönnum (hvatahlutinn) með FAD og NB-598 (EMV), allýlamíni skyldu terbínafíni, 6C6P. Engin bygging er til með terbínafíni.
    A = [a for a in lesa('6C6P.cif') if a[1] not in ('HOH', 'CPS')]; print(sorted({(a[2], a[1]) for a in A if not a[5]})); k = [a[2] for a in A if a[1] == 'EMV'][0]; er = lambda a: a[1] == 'EMV'
    gera('terbinafin', [a for a in A if a[2] == k and (a[5] or er(a))], er, himna=False, hyrn=24000, fram=0.4, auka=30, skali=1.2, fylgja={'heme': [a for a in A if a[1] == 'FAD' and a[2] == k]})
if vill('mebendazol'):
    # Túbúlín-tvíliða (alfa og beta) úr nautgripum með mebendazóli (V95) á beta-túbúlíni, 7ODN. DARPin-próteinið sem hélt tvíliðunni í kristallinum er tekið burt.
    A = [a for a in lesa('7ODN.cif') if a[1] not in ('HOH', 'GOL', 'SO4', 'CL', 'MG')]; print(sorted({(a[2], a[1]) for a in A if not a[5]}), {c: sum(1 for a in A if a[2] == c and a[5]) for c in sorted({a[2] for a in A})})
    er = lambda a: a[1] == 'V95'; gera('mebendazol', [a for a in A if (a[5] and a[2] in 'AB') or er(a)], er, himna=False, hyrn=24000, fram=0.4, skali=0.9)
if vill('formoterol'):
    # Beta-2-viðtaki úr mönnum (R) með formóteróli (H98) og Gs-próteini (A, B og G), 7BZ2. Lega í himnu: OPM. Nanóbody (N) er ekki sýnt.
    A = upp(lesa('opm_7bz2.pdb')); gera('formoterol', [a for a in A if (a[2] == 'R' and a[5]) or a[1] == 'H98'], lambda a: a[1] == 'H98', fylgja=gprot(A, 'A', 'BG'))
if vill('dupilumab'):
    # IL-4-viðtaki alfa úr mönnum (C) með Fab-armi dúpílúmabs (A og B), 6WGL. Fab-armurinn er teiknaður sem mótefnið.
    A = [a for a in lesa('6WGL.pdb') if a[5]]; B = [a for a in A if a[2] == 'C']; P = X(B)
    Fb = [a for a in A if a[2] in 'AB']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('dupilumab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('infliximab'):
    # Ein eining TNF úr mönnum (C) með Fab-armi ínflixímabs (L og H), 4G3Y. Í líkamanum er TNF þrennd. Fab-armurinn er teiknaður sem mótefnið.
    A = [a for a in lesa('4G3Y.pdb') if a[5]]; B = [a for a in A if a[2] == 'C']; P = X(B)
    Fb = [a for a in A if a[2] in 'LH']; snert = [a for a in Fb if a[0] == 'CA' and np.linalg.norm(P - np.array(a[6]), axis=1).min() < 8]; print('SNERT', len(snert))
    gera('infliximab', B + [(*a[:5], False, *a[6:]) for a in snert], lambda a: not a[5], himna=False, hyrn=24000, fram=3, fylgja={'fab': Fb})
if vill('tretinoin'):
    # Bindihluti RAR-gamma úr mönnum með all-trans retínósýru, sem er tretínóín (REA), 2LBD.
    A = [a for a in lesa('2LBD.cif') if a[1] != 'HOH']; gera('tretinoin', A, lambda a: a[1] == 'REA', himna=False, skali=1.5, fram=0.4, auka=-40)
if vill('fluorouracil'):
    # Týmidýlatsyntasi úr mönnum með FdUMP (UFP), virka formi flúoróúrasíls, 6QXG. Ein keðja af tveimur í tvíliðunni.
    A = [a for a in lesa('6QXG.cif') if a[1] not in ('HOH', 'SO4')]; print(sorted({(a[2], a[1]) for a in A if not a[5]})); k = [a[2] for a in A if a[1] == 'UFP'][0]; er = lambda a: a[1] == 'UFP'
    gera('fluorouracil', [a for a in A if a[2] == k and (a[5] or er(a))], er, himna=False, fram=0.4, auka=30, skali=1.2)
if vill('osimertinib'):
    # Týrósínkínasahluti EGFR úr mönnum með osimertíníbi (YY3) föstu á cysteini 797, 4ZAU.
    A = [a for a in lesa('4ZAU.cif') if a[1] != 'HOH']; er = lambda a: a[1] == 'YY3'; k = [a[2] for a in A if er(a)][0]
    gera('osimertinib', [a for a in A if a[2] == k and (a[5] or er(a))], er, himna=False, fram=0.4, auka=30, skali=1.2)
if vill('flumazenil'):
    # GABA-A-viðtaki úr mönnum (alfa1, beta2, gamma2) með flúmazeníli (FYP) milli alfa- og gamma-einingar og GABA (ABU), 6D6U. Lega í himnu: OPM. Sykrum og mótefnabútum er sleppt.
    A = [a for a in upp(lesa('opm_6d6u.pdb')) if a[2] in 'ABCDE' and (a[5] or a[1] in ('FYP', 'ABU'))]; print({c: sum(1 for a in A if a[2] == c) for c in 'ABCDE'})
    er = lambda a: a[1] == 'FYP'; gera('flumazenil', [a for a in A if a[5] or er(a)], er, hyrn=30000, fram=0.4, auka=-90, skali=0.8, fylgja={'gaba': [a for a in A if a[1] == 'ABU']})
if vill('elvansevmat'):
    # VMAT2 úr mönnum með dexamfetamíni (1WE), 9W8F (óbirt færsla). OPM hefur hana ekki, svo legan er reiknuð með belti(). nut=True snýr umfryminu upp, svo flutningurinn sést ofan frá og niður í blöðruna.
    A = [a for a in lesa('9W8F.cif') if a[5] or a[1] == '1WE']; R0 = [a for a in A if a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('elvansevmat', A, lambda a: a[1] == '1WE', hyrn=24000, fram=0.4, auka=-30)
if vill('elvansetaar'):
    # TAAR1 úr mönnum (R) með dexamfetamíni (1WE) og Gs-próteini (A, B og Y), 8JSO. scFv (S) er ekki sýnt. OPM hefur hana ekki, svo legan er reiknuð með belti() á viðtakanum og sama færsla sett á allt.
    A = lesa('8JSO.cif'); R0 = [a for a in A if a[2] == 'R' and a[5]]; Rb = belti(R0, nut=True); Ro, t = kabsch(X(R0), X(Rb)); A = upp(med(A, X(A) @ Ro + t))
    gera('elvansetaar', [a for a in A if (a[2] == 'R' and a[5]) or a[1] == '1WE'], lambda a: a[1] == '1WE', fylgja=gprot(A, 'A', 'BY'))
