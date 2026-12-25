# Mörk vímuefna úr atómhnitum. Notar sömu föll og build-lyfjamork.py. Skrifar likon/mark-<nafn>.glb og src/data/mork/<nafn>.json.
# blender -b -P scripts/build-vimuefnamork.py -- <mappa með hnitaskrám> [nafn ...]
import os
Q = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-lyfjamork.py'), encoding='utf8').read()
exec(Q[:Q.index("if vill('atorvastatin')")])
if vill('kokain'):
    # Dópamínferja úr mönnum með kókaíni, 9EO4. Lega í himnu er tekin af náskyldri serótónínferju í OPM.
    B = [a for a in upp(lesa('opm_6awo.pdb')) if a[2] == 'A' and a[5]]; A = lesa('9EO4.cif'); k = max(set(a[2] for a in A if a[5]), key=lambda c: sum(a[2] == c for a in A)); l = [a for a in A if a[1] == 'COC']; print('KEDJA', k, 'COC', len(l))
    A = [a for a in A if a[2] == k and a[5]] + l; gera('kokain', leggja(A, B), lambda a: a[1] == 'COC', hyrn=24000, fram=0.4, auka=60)
if vill('nikotin'):
    # Nikótínviðtaki (alfa4-beta2) úr mönnum með nikótíni, 5KXI. Lega í himnu úr OPM.
    A = lesa('5KXI.cif'); B = [a for a in upp(lesa('opm_5kxi.pdb')) if a[5]]; print('NCT', sum(a[1] == 'NCT' for a in A), sorted(set(a[2] for a in A if a[5])), len(B))
    n = {}
    for a in A:
        if a[1] == 'NCT': n.setdefault((a[2], a[3]), []).append(a)
    print({k: len(v) for k, v in n.items()}); eitt = list(n.values())[0]
    A = [a for a in A if a[5]] + eitt; gera('nikotin', leggja(A, B), lambda a: a[1] == 'NCT', hyrn=30000, fram=0.4, auka=-90, skali=0.8)
if vill('afengi'):
    # Jónagöng úr bakteríu (GLIC, F14'A) með etanóli, 4HFE. Náskyld GABA-viðtakanum. Lega í himnu úr OPM.
    A = lesa('4HFE.cif'); B = [a for a in upp(lesa('opm_4hfe.pdb')) if a[5]]; K = sorted(set(a[2] for a in B)); print('EOH', [(a[2], a[3]) for a in A if a[1] == 'EOH' and a[0] == 'O'] if A else 0, K, len(B))
    n = {}
    for a in A:
        if a[1] == 'EOH': n.setdefault((a[2], a[3]), []).append(a)
    print({k: len(v) for k, v in n.items()}); l = [a for v in n.values() for a in v if a[2] in K]
    A = [a for a in A if a[5] and a[2] in K] + l; gera('afengi', leggja(A, B), lambda a: a[1] == 'EOH', hyrn=30000, fram=0.4, auka=-90, skali=0.8)
if vill('fentanyl'):
    # μ-ópíóíðviðtaki úr mönnum með fentanýli og G-próteini, 8EF5. Lega í himnu úr OPM.
    A = upp(lesa('opm_8ef5.pdb')); print('KEDJUR', {k: sum(a[2] == k for a in A) for k in sorted(set(a[2] for a in A))}, '7V7', sum(a[1] == '7V7' for a in A))
    gera('fentanyl', [a for a in A if a[2] == 'R' and (a[5] or a[1] == '7V7')], lambda a: a[1] == '7V7', fylgja=gprot(A, 'A', 'BC'))
if vill('metamfetamin'):
    # Dópamínferja úr ávaxtaflugu með metamfetamíni, 4XP6. Engin bygging er til úr mönnum. Lega í himnu úr OPM.
    A = [a for a in lesa('4XP6.cif') if a[2] == 'A']; B = [a for a in upp(lesa('opm_4xp6.pdb')) if a[2] == 'A' and a[5]]; print('B40', sum(a[1] == 'B40' for a in A), len(B))
    A = [a for a in A if a[5] or a[1] == 'B40']; gera('metamfetamin', leggja(A, B), lambda a: a[1] == 'B40', hyrn=24000, fram=0.4, auka=60)
if vill('mdma'):
    # Mónóamínferja blaðranna (VMAT2) úr mönnum með MDMA, 9W8D. Lega í himnu er úr PDBTM fyrir 8WLJ, sama prótein. Snúið svo umfrymið sé uppi og blaðran niðri.
    M = json.load(open(os.path.join(sys.argv[sys.argv.index('--') + 1], 'pdbtm_8wlj.json')))['additional_entry_annotations']['membrane']['transformation_matrix']
    R = np.array([[M[r][c] for c in 'xyz'] for r in ('rowx', 'rowy', 'rowz')]); t = np.array([M[r]['t'] for r in ('rowx', 'rowy', 'rowz')])
    B = [a for a in lesa('8WLJ.cif') if a[2] == 'A' and a[5]]; B = med(B, X(B) @ R.T + t); lykkja = X([a for a in B if 45 <= int(a[3]) <= 125])[:, 2].mean(); print('LYKKJA', lykkja)
    if lykkja > 0: B = med(B, X(B) * np.array([1, -1, -1]))
    A = lesa('9W8D.cif'); print('B41', sum(a[1] == 'B41' for a in A), sorted(set(a[2] for a in A if a[5])))
    A = [a for a in A if a[5] or a[1] == 'B41']; gera('mdma', leggja(A, upp(B)), lambda a: a[1] == 'B41', hyrn=24000, fram=0.4, auka=60)
if vill('kannabis'):
    # Kannabisviðtaki 1 úr mönnum með HU-210 og G-próteini, 9ERX. Engin mæling er til af CB1 með THC sjálfu.
    # HU-210 hefur sömu grind og THC og fimm atóm umfram: tvö metýl og tvö kolefni á halanum og eitt súrefni. Þau eru tekin burt og eftir stendur THC á mælda staðnum. Lega í himnu er úr OPM fyrir 8GHV, sama prótein.
    A = [a for a in lesa('9ERX.cif') if not (a[1] == 'A1H66' and a[0] in ('C1', 'C2', 'C8', 'C9', 'O2'))]; print('THC, 23 atóm:', sum(a[1] == 'A1H66' for a in A)); B = upp(lesa('opm_8ghv.pdb')); telja = lambda A: {k: (sum(a[2] == k and a[0] == 'CA' for a in A), min(int(a[3]) for a in A if a[2] == k), max(int(a[3]) for a in A if a[2] == k)) for k in sorted(set(a[2] for a in A if a[5]))}
    print('9ERX', telja(A), '8GHV', telja(B)); er = lambda a: a[1] == 'A1H66'
    r = 'R'; V = [a for a in A if a[2] == r and a[5]]; W = leggja(V, [a for a in B if a[2] == 'D' and a[5]]); Q_, t = kabsch(X(V), X(W)); A = med(A, X(A) @ Q_ + t)
    gera('kannabis', [a for a in A if (a[2] == r and a[5]) or er(a)], er, hyrn=24000, fram=0.4, fylgja=gprot(A, 'A', 'BC'))
if vill('lsd'):
    # Serótónínviðtaki 5-HT2A úr mönnum með G-próteini, 6WHA. Lega í himnu úr OPM. LSD er mælt í sama viðtaka í 6WGT og er lagt á sinn stað með því að fella viðtakana saman.
    B = upp(lesa('opm_6wha.pdb')); V = [a for a in B if a[2] == 'A' and a[5] and 70 <= int(a[3]) <= 410]; A = [a for a in lesa('6WGT.pdb') if a[2] == 'A' and ((a[5] and 70 <= int(a[3]) <= 410) or a[1] == '7LD')]
    L = [a for a in leggja(A, V) if a[1] == '7LD']; print('7LD', len(L), 'næst próteini', min(np.linalg.norm(X(V) - x, axis=1).min() for x in X(L)))
    gera('lsd', V + L, lambda a: a[1] == '7LD', hyrn=24000, fram=0.4, fylgja=gprot(B, 'B', 'CD'))
if vill('salvia'):
    # Kappa-ópíóíðviðtaki úr mönnum með efni sem er smíðað úr salvinoríni (momSalB) og G-próteini, 8DZP. Lega í himnu úr OPM.
    A = upp(lesa('opm_8dzp.pdb')); print('U99', sum(a[1] == 'U99' for a in A)); gera('salvia', [a for a in A if a[2] == 'A' and (a[5] or a[1] == 'U99')], lambda a: a[1] == 'U99', hyrn=24000, fram=0.4, fylgja=gprot(A, 'B', 'CD'))
if vill('ketamin'):
    # NMDA-viðtaki (GluN1-GluN2A) úr mönnum með S-ketamíni, 7EU7. Lega í himnu úr OPM. Ketamín situr inni í göngunum.
    A = upp(lesa('opm_7eu7.pdb')); print('JC9', sum(a[1] == 'JC9' for a in A), X([a for a in A if a[1] == 'JC9']).mean(0), X(A).min(0), X(A).max(0))
    gera('ketamin', [a for a in A if a[5] or a[1] == 'JC9'], lambda a: a[1] == 'JC9', hyrn=36000, fram=0.4, auka=0, skali=0.8)
if vill('ghb'):
    # GABA-B-viðtaki úr mönnum með G-próteini, 7EB2. Lega í himnu úr OPM. Engin mæling er til af viðtakanum með GHB sjálfu.
    # Baklófen situr í vasanum. Það er sama kolefniskeðja og GHB að viðbættum klórfenýlhring. Hringurinn er tekinn burt og amínhópnum skipt út fyrir hýdroxýl. Eftir stendur GHB á mælda staðnum.
    HR = ('CL', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10'); A = [a for a in upp(lesa('opm_7eb2.pdb')) if not (a[1] == '2C0' and a[0] in HR)]
    A = [(a[0], a[1], a[2], a[3], 'O', *a[5:]) if a[1] == '2C0' and a[0] == 'N' else a for a in A]; print('GHB, 7 atóm:', [a[4] for a in A if a[1] == '2C0'])
    gera('ghb', [a for a in A if a[2] in 'CD' and (a[5] or a[1] == '2C0')], lambda a: a[1] == '2C0', hyrn=30000, fram=0.4, skali=0.8, fylgja=gprot(A, 'A', 'BY'))
if vill('sterar'):
    # Hormónabindihluti andrógenviðtaka úr mönnum með testósteróni, 2AM9.
    A = [a for a in lesa('2AM9.pdb') if a[2] == 'A' and (a[5] or a[1] == 'TES')]; print('TES', sum(a[1] == 'TES' for a in A)); gera('sterar', A, lambda a: a[1] == 'TES', himna=False, skali=1.5, fram=0.4)
if vill('koffin'):
    # A2A-adenósínviðtaki úr mönnum með koffíni, 5MZP. Lega í himnu úr OPM, sem heldur aðeins viðtakanum eftir; bRIL-samruninn úr tilrauninni fylgir ekki með.
    A = upp(lesa('opm_5mzp.pdb')); r = sorted({a[3] for a in A if a[2] == 'A' and a[5]}); print('CFF', sum(a[1] == 'CFF' for a in A), 'leifir', r[0], r[-1], len(r))
    gera('koffin', [a for a in A if a[2] == 'A' and (a[5] or a[1] == 'CFF')], lambda a: a[1] == 'CFF', hyrn=24000, fram=0.4)
if vill('adenosin'):
    # Sami viðtaki með adenósíni sjálfu, 2YDO. Þar er enginn samruni, en engin lega í himnu heldur, svo byggingin er lögð á 5MZP.
    # Gs-próteinið er úr 6GDG, mælingu á sama viðtaka með G-próteini. Viðtakinn þar er felldur að 2YDO og G-próteinið fylgir með. Nanólíkaminn úr tilrauninni (keðja E) fylgir ekki.
    B = [a for a in upp(lesa('opm_5mzp.pdb')) if a[2] == 'A' and a[5]]
    A = leggja([a for a in lesa('2YDO.cif') if (a[2] == 'A' and a[5]) or a[1] == 'ADN'], B); print('ADN', sum(a[1] == 'ADN' for a in A))
    G = lesa('6GDG.cif'); V = [a for a in G if a[2] == 'A' and a[5]]; W = leggja(V, [a for a in A if a[5]]); Q_, t = kabsch(X(V), X(W)); G = med(G, X(G) @ Q_ + t)
    gera('adenosin', A, lambda a: a[1] == 'ADN', hyrn=24000, fram=0.4, fylgja=gprot(G, 'D', 'BC'))
