"""Leiðir blóðs um nýrað í sneið. Sömu ferlar og build-nyra.py málar í áferðina, vistaðir sem punktar.
blender -b -P scripts/nyra-aedar.py"""
import os, json, re, math, numpy as np
HER = os.path.dirname(os.path.abspath(__file__)); s = open(os.path.join(HER, 'build-nyra.py'), encoding='utf8').read()
l = s.split('\n'); f = lambda a: next(i for i, x in enumerate(l) if x.startswith(a))
exec('\n'.join(l[f('def bez'):f('def upp')]))
exec('\n'.join(l[f('C = np.array'):f('pyr = ')]))
def ferill(p, n=14):
    p = np.array(p, float); t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]
def leidir(slag):
    ut = []; o = .05 if slag else -.05; H1 = np.array([.72, .5 if slag else .3])
    for i in range(7):
        p, r = STR[i], STR[i + 1]; u = p[1] + r[1]; u /= np.linalg.norm(u); n = np.array([-u[1], u[0]]); base = C + u * ((np.linalg.norm(p[0] + p[1] * p[2] - C) + np.linalg.norm(r[0] + r[1] * r[2] - C)) / 2); off = n * o
        inn = C + u * (np.linalg.norm(base - C) - 1.25) + off; k = H1 + np.array([-.25, .55 if u[1] > 0 else -.5]) * abs(u[1])
        stofn = np.concatenate([ferill([H1, k, inn - u * .25, inn]), ferill([inn, inn + u * .35, base - u * .35 + off, base + off * .5])[1:]])
        for sn, q in ((1, r), (-1, p)):
            top = q[0] + q[1] * (q[2] * (1.04 if slag else 1.0)); bogi = ferill([base + off * .5, base + u * .06 + n * sn * .12, (base + top) / 2 + u * .1, top - n * sn * .1])[1:]
            e = bogi[7]; d = e - C; d /= np.linalg.norm(d); spor = [e + d * .16 + n * o * .4, e + d * .36 + n * o * .3]
            ut.append([[round(float(v), 3) for v in x] for x in np.concatenate([stofn, bogi[:8], spor])])
    return ut
json.dump({'slag': leidir(True), 'blaa': leidir(False)}, open(os.path.join(HER, '..', 'src', 'data', 'nyra-aedar.json'), 'w'))
