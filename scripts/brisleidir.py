# Miðlínur brisrásar og gallrása úr bris.glb. Skrifar src/data/brisleidir.json. Keyrt í Blender: blender -b -P scripts/brisleidir.py
import json, struct, numpy as np
import heapq
d = open('public/models/bris.glb', 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; J = json.loads(d[20:20 + n]); B = d[28 + n:]
T = {5126: ('<f4', 4), 5125: ('<u4', 4), 5123: ('<u2', 2)}
def lesa(i, k):
    a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; t, s = T[a['componentType']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride', s * k)
    return np.ndarray((a['count'], k), t, B, o, (st, s)).copy()
def net(nafn):
    m = next(m for m in J['meshes'] if m['name'] == nafn)['primitives'][0]; return lesa(m['attributes']['POSITION'], 3).astype(float), lesa(m['indices'], 1).reshape(-1, 3)
fjarl = lambda q, p: np.linalg.norm(q[:, None] - p[None], axis=2)
def leid(p, a, b, n=40, r=0.035, brua=0.13):
    """Stysta leið eftir hnitaneti með brúm milli lausra búta, dregin inn að miðju rásarinnar."""
    M = fjarl(p, p); i = np.argmin(np.linalg.norm(p - a, axis=1)); j = np.argmin(np.linalg.norm(p - b, axis=1)); D = np.full(len(p), np.inf); F = np.full(len(p), -1); D[i] = 0; K = [(0.0, i)]
    while K:
        d, x = heapq.heappop(K)
        if d > D[x]: continue
        for y in np.nonzero(M[x] < brua)[0]:
            e = d + M[x, y] ** 2.2 + 1e-9
            if e < D[y]: D[y] = e; F[y] = x; heapq.heappush(K, (e, y))
    assert np.isfinite(D[j]), 'rofin leið'
    l = [j]
    while l[-1] != i: l.append(F[l[-1]])
    q = p[l[::-1]]
    for _ in range(3): q = np.array([p[np.linalg.norm(p - x, axis=1) < r].mean(0) for x in q])
    for _ in range(12): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; u = np.linspace(0, s[-1], n); return np.stack([np.interp(u, s, q[:, k]) for k in range(3)], 1).round(3).tolist()
br, _ = net('brisras'); ga, _ = net('gallras'); sk, _ = net('skeifugorn'); bl, _ = net('gallbladra')
print('gall lægst', ga[ga[:, 1].argmin()], 'hæst', ga[ga[:, 1].argmax()], 'vinstrast', ga[ga[:, 0].argmin()])
print('brisrás x', br[br[:, 0].argmin()], br[br[:, 0].argmax()])
papilla = ga[ga[:, 1].argmin()]; f = np.linalg.norm(br - papilla, axis=1); print('nær papillu', br[f.argmin()], f.min())
hals = bl[fjarl(bl, ga).min(1).argmin()]; print('háls blöðru', hals)
ut = {'bris': leid(br, br[br[:, 0].argmax()], papilla), 'bladra': leid(ga, hals, papilla), 'lifur': leid(ga, ga[ga[:, 1].argmax()], papilla), 'inn': leid(ga, ga[ga[:, 1].argmax()], hals)}
# Skeifugörnin: sneiðar eftir C-boganum frá maga og niður fyrir opið.
m = (sk.max(0) + sk.min(0)) / 2; h = np.unwrap(np.arctan2(sk[:, 1] - m[1], sk[:, 0] - m[0] - 0.12) % (2 * np.pi)); ho = np.linspace(np.pi * 0.5, np.pi * 1.6, 14)
ut['skeifa'] = [sk[np.abs(h - x) < 0.16].mean(0).round(3).tolist() for x in ho if (np.abs(h - x) < 0.16).sum() > 8]
for k, v in ut.items(): print(k, len(v), v[0], v[len(v) // 2], v[-1])
json.dump(ut, open('src/data/brisleidir.json', 'w'), separators=(',', ':'))
