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
