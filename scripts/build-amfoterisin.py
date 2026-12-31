# Amfóterisín B og ergósteról sem þrívíðar sameindir -> src/data/mork/amfoterisin.json
# SMILES úr PubChem (CID 5280965 og 444679, almenningseign). PubChem á ekki þrívídd af
# amfóterisíni, svo hún er reiknuð hér með RDKit (ETKDG og MMFF). Langi ásinn verður lóðréttur.
# python scripts/build-amfoterisin.py
import json
import numpy as np
from rdkit import Chem
from rdkit.Chem import AllChem

SAM = {
    'amb': 'C[C@H]1/C=C/C=C/C=C/C=C/C=C/C=C/C=C/[C@@H](C[C@H]2[C@@H]([C@H](C[C@](O2)(C[C@H](C[C@H]([C@@H](CC[C@H](C[C@H](CC(=O)O[C@H]([C@@H]([C@@H]1O)C)C)O)O)O)O)O)O)O)C(=O)O)O[C@H]3[C@H]([C@H]([C@@H]([C@H](O3)C)O)N)O',
    'erg': 'C[C@H](/C=C/[C@H](C)C(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3C2=CC=C4[C@@]3(CC[C@@H](C4)O)C)C',
}


def smida(smi, n=30):
    m = Chem.AddHs(Chem.MolFromSmiles(smi))
    p = AllChem.ETKDGv3(); p.randomSeed = 7; p.useMacrocycleTorsions = True
    ids = AllChem.EmbedMultipleConfs(m, n, p)
    AllChem.MMFFOptimizeMoleculeConfs(m, maxIters=2000)
    # Lengsta (beinasta) sköpulagið: amfóterisín er stíf stöng
    best = max(ids, key=lambda c: np.ptp(m.GetConformer(c).GetPositions() @ np.linalg.svd(m.GetConformer(c).GetPositions() - m.GetConformer(c).GetPositions().mean(0))[2][0]))
    h = [a.GetIdx() for a in m.GetAtoms() if a.GetSymbol() != 'H']
    X = m.GetConformer(best).GetPositions()[h]; X -= X.mean(0)
    v = np.linalg.svd(X)[2]; X = X @ np.array([v[1], v[0], v[2]]).T  # langi ásinn á y
    O = [i for i, k in enumerate(h) if m.GetAtomWithIdx(k).GetSymbol() == 'O']
    if X[O, 1].mean() < 0: X[:, 1] *= -1; X[:, 0] *= -1  # súrefnisríkari endinn upp
    t = [[h.index(b.GetBeginAtomIdx()), h.index(b.GetEndAtomIdx())] for b in m.GetBonds() if b.GetBeginAtomIdx() in h and b.GetEndAtomIdx() in h]
    return {'a': [[m.GetAtomWithIdx(k).GetSymbol(), *[round(float(c), 3) for c in X[i]]] for i, k in enumerate(h)], 't': t}, float(np.ptp(X[:, 1]))


ut = {}
for k, s in SAM.items():
    ut[k], L = smida(s); print(k, len(ut[k]['a']), 'atóm, lengd', round(L, 1), 'Å')
json.dump(ut, open('src/data/mork/amfoterisin.json', 'w'), separators=(',', ':'))
