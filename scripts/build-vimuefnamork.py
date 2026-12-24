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
