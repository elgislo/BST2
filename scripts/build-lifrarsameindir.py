# Lyf og afleiður þeirra í afeitrun lifrarinnar, hnit úr PubChem (almenningseign) -> src/data/lifrarsameindir.json
# Þrep í sömu röð eru lögð hvert ofan á annað svo aðeins hópurinn sem bætist við eða losnar hreyfist. Þarf numpy (t.d. python úr Blender): python scripts/build-lifrarsameindir.py <mappa með .sdf>
import sys, json, numpy as np
RADIR = {'kodin': [5284371, 5288826, 5484731], 'magnyl': [2244, 338, 3084023], 'enalapril': [5388962, 5462501], 'prednison': [5865, 5755], 'parasetamol': [1983, 83944], 'napqi': [1983, 39763], 'gsh': [124886], 'bilirubin': [5280352]}
def lesa(cid):
    L = open(f'{sys.argv[1]}/{cid}.sdf').read().split('\n'); assert L[0].strip() == str(cid); n, b = int(L[3][:3]), int(L[3][3:6])
    A = [(l[31:34].strip(), np.array([float(l[:10]), float(l[10:20]), float(l[20:30])])) for l in L[4:4 + n]]; B = [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in L[4 + n:4 + n + b]]
    G = {i: set() for i in range(n)}
    for i, j in B: G[i].add(j); G[j].add(i)
    halda = [i for i in range(n) if A[i][0] != 'H' or any(A[j][0] in 'ON' for j in G[i])]; nr = {i: k for k, i in enumerate(halda)}  # aðeins vetni á O og N sjást
    return [A[i] for i in halda], [(nr[i], nr[j]) for i, j in B if i in nr and j in nr]
def netid(m): G = {i: set() for i in range(len(m[0]))}; [(G[i].add(j), G[j].add(i)) for i, j in m[1]]; return G
def kabsch(P, Q): a, b = P.mean(0), Q.mean(0); U, _, V = np.linalg.svd((P - a).T @ (Q - b)); d = np.sign(np.linalg.det(U @ V)); R = U @ np.diag([1, 1, d]) @ V; return R, b - a @ R
def varpanir(s, S, hamark=4000):
    """Allar leiðir til að finna minni sameindina inni í þeirri stærri, þung atóm eingöngu."""
    g, G = netid(s), netid(S); T = [i for i in g if s[0][i][0] != 'H']; r = [T[0]]
    while len(r) < len(T): r.append(next(i for i in T if i not in r and g[i] & set(r)))
    ut = []
    def f(k, v):
        if len(ut) >= hamark: return
        if k == len(r): ut.append(dict(v)); return
        i = r[k]; nb = [v[j] for j in g[i] if j in v]; kand = set.intersection(*(G[x] for x in nb)) if nb else set(G)
        for x in kand:
            if x not in v.values() and S[0][x][0] == s[0][i][0]: v[i] = x; f(k + 1, v); del v[i]
    f(0, {}); return ut
UT = {}
for n, R in RADIR.items():
    M = [lesa(c) for c in R]; c = np.mean([p for _, p in M[0][0]], axis=0); M[0] = ([(e, p - c) for e, p in M[0][0]], M[0][1]); u = []
    for k, m in enumerate(M):
        ny = []
        if k:
            f = M[k - 1]; th = lambda q: sum(e != 'H' for e, _ in q[0]); minni = th(f) <= th(m); V = varpanir(f, m) if minni else [{b: a for a, b in v.items()} for v in varpanir(m, f)]; best = None
            assert V, (n, k)
            for v in V:
                P = np.array([m[0][b][1] for b in v.values()]); Q = np.array([f[0][a][1] for a in v]); Rm, t = kabsch(P, Q); e = np.sqrt((((P @ Rm + t) - Q) ** 2).sum(1).mean())
                if best is None or e < best[0]: best = (e, Rm, t, v)
            e, Rm, t, v = best; M[k] = m = ([(q, p @ Rm + t) for q, p in m[0]], m[1]); ny = [i for i in range(len(m[0])) if i not in v.values() and m[0][i][0] != 'H']; u[-1]['fer'] = [i for i in range(len(f[0])) if i not in v and f[0][i][0] != 'H']
            print(n, k, 'rmsd %.2f' % e, 'ný', len(ny), 'fara', len(u[-1]['fer']))
        u.append({'a': [[e.upper(), *[round(float(x), 2) for x in p]] for e, p in m[0]], 't': [list(b) for b in m[1]], 'ny': ny, 'fer': []})
    UT[n] = u
json.dump(UT, open('src/data/lifrarsameindir.json', 'w'), separators=(',', ':')); print({k: [len(x['a']) for x in v] for k, v in UT.items()})
