# Reiknar yfirborð lyfjamarka og veirupróteina úr atómhnitum. Skrifar public/models/lyf.glb og src/data/lyf.json.
# blender -b -P scripts/build-lyf.py -- <mappa með opm_6awo.pdb, 8Y2G.cif, opm_4ph9.pdb, 6VSB.pdb, opm_6m17.pdb>
import sys, os, json; sys.path.insert(0, os.path.dirname(__file__)); import mota; from mota import *
import numpy as np
try: import openvdb as vdb
except ImportError: import pyopenvdb as vdb
hreint(); D, C = bpy.data, bpy.context
SRC = sys.argv[sys.argv.index('--') + 1]; S = 1 / 17; UT = {}
def pdb(f):
    u = []
    for l in open(f'{SRC}/{f}'):
        if l[:6] in ('ATOM  ', 'HETATM') and l[16] in ' A' and l[17:20].strip() not in ('DUM', 'HOH') and l[76:78].strip() != 'H': u.append((l[12:16].strip(), l[17:20].strip(), l[21], int(l[22:26]), (l[76:78].strip() or l[12:16].strip()[0]).upper(), l[:4] == 'ATOM', (float(l[30:38]), float(l[38:46]), float(l[46:54]))))
    return u
def cif(f):
    u = []
    for l in open(f'{SRC}/{f}'):
        if l.startswith(('ATOM ', 'HETATM ')):
            q = l.split()
            if q[4] in '.A' and q[2] != 'H': u.append((q[3].strip('"'), q[5], q[18], int(q[16]), q[2], q[0] == 'ATOM', (float(q[10]), float(q[11]), float(q[12]))))
    return u
X = lambda A: np.array([a[6] for a in A], float)
def med(A, P): return [a[:6] + (tuple(p),) for a, p in zip(A, P)]
def kabsch(P, Q):
    """R, t þannig að P·R + t ≈ Q."""
    a, b = P.mean(0), Q.mean(0); U, _, V = np.linalg.svd((P - a).T @ (Q - b)); d = np.sign(np.linalg.det(U @ V)); R = U @ np.diag([1, 1, d]) @ V; return R, b - a @ R
def snid(v): v = np.array(v, float); return v / np.linalg.norm(v)
def yfirbord(nafn, A, hyrn, h=1.1, sig=1.75, iso=.95, sker=None):
    """Gaussþéttni kringum atómin, jafngildisflötur. sker = z þar sem framhlutinn er tekinn af."""
    P = X(A); R = sig * 2.6; mn = P.min(0) - R - 3; n = np.ceil((P.max(0) + R + 3 - mn) / h).astype(int) + 1; G = np.zeros(n, np.float32); k = int(math.ceil(R / h)); r = np.arange(-k, k + 1)
    for p in (P - mn) / h:
        c = np.floor(p).astype(int); d = [np.exp(-(((c[i] + r - p[i]) * h) ** 2) / (2 * sig * sig * .55)) for i in range(3)]; G[c[0] - k:c[0] + k + 1, c[1] - k:c[1] + k + 1, c[2] - k:c[2] + k + 1] += d[0][:, None, None] * d[1][None, :, None] * d[2][None, None, :]
    if sker is not None: z = mn[2] + np.arange(n[2]) * h; m = np.clip((sker - z) / h + .5, 0, 1); G = np.where(m[None, None, :] < 1, np.minimum(G, iso * 1.9 * m[None, None, :]), G)
    g = vdb.FloatGrid(); g.copyFromArray(G); v, q = g.convertToQuads(iso); v = (v * h + mn) * S
    o = net(nafn, v, [tuple(int(i) for i in f) for f in q]); virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    t = 2 * len(o.data.polygons)
    if t > hyrn: breyta(o, 'DECIMATE', ratio=hyrn / t)
    if sker is not None:
        # Skurðflöturinn verður sérstakur hlutur svo hann geti haft eigin lit.
        z0 = max(x.co.z for x in o.data.vertices); L = [p.index for p in o.data.polygons if all(o.data.vertices[i].co.z > z0 - .035 for i in p.vertices)]
        for p in o.data.polygons: p.select = False
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
        for i in L: o.data.polygons[i].select = True
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
        for x in C.selected_objects:
            if x is not o: x.name = nafn + '_flotur'
    return o
def sameind(A):
    P = X(A); return {'a': [[a[4], *[round(float(q) * S, 3) for q in p]] for a, p in zip(A, P)], 't': [[i, j] for i in range(len(A)) for j in range(i) if np.linalg.norm(P[i] - P[j]) < 1.95]}
def snua(A, th): c, s = math.cos(th), math.sin(th); P = X(A); return med(A, P @ np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]]))
def upp(A): P = X(A); return med(A, np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1))   # z í OPM er himnunormall, hér er hann y

# Serótónínferja með sertralíni og dópamínferja með metýlfenídati, í sömu stöðu.
se = upp(pdb('opm_6awo.pdb')); se = [a for a in se if a[2] == 'A']; da = cif('8Y2G.cif')
AA = dict(ALA='A', ARG='R', ASN='N', ASP='D', CYS='C', GLN='Q', GLU='E', GLY='G', HIS='H', ILE='I', LEU='L', LYS='K', MET='M', PHE='F', PRO='P', SER='S', THR='T', TRP='W', TYR='Y', VAL='V')
ca = lambda A: [(AA.get(a[1], 'X'), a[6]) for a in A if a[0] == 'CA' and a[5]]
p, q = ca(da), ca(se); n, m = len(p), len(q); F = np.zeros((n + 1, m + 1)); F[:, 0] = -6 * np.arange(n + 1); F[0] = -6 * np.arange(m + 1)
for i in range(n):
    for j in range(m): F[i + 1, j + 1] = max(F[i, j] + (5 if p[i][0] == q[j][0] else -2), F[i, j + 1] - 6, F[i + 1, j] - 6)
i, j, par = n, m, []
while i and j:
    if F[i, j] == F[i - 1, j - 1] + (5 if p[i - 1][0] == q[j - 1][0] else -2): par.append((i - 1, j - 1)); i -= 1; j -= 1
    elif F[i, j] == F[i - 1, j] - 6: i -= 1
    else: j -= 1
a = np.array([p[i][1] for i, _ in par]); b = np.array([q[j][1] for _, j in par]); ok = np.ones(len(a), bool)
for _ in range(8): R, t = kabsch(a[ok], b[ok]); e = np.linalg.norm(a @ R + t - b, axis=1); ok = e < 3.5
print('DAT á SERT:', ok.sum(), 'af', len(a), 'rmsd', round(float(np.sqrt((e[ok] ** 2).mean())), 2)); da = med(da, X(da) @ R + t)
for nafn, A, lyf in (('sert', se, 'SRE'), ('dat', da, 'A1D5U')):
    mid = X([a for a in A if a[5]]).mean(0); A = med(A, X(A) - [mid[0], 0, mid[2]]); l = [a for a in A if a[1] == lyf]; assert l, lyf; k = X(l).mean(0)
    A = snua(A, 0); l = [a for a in A if a[1] == lyf]; yfirbord(nafn, [a for a in A if a[5]], 16000, sker=X(l)[:, 2].mean() + 1.2)
    UT[nafn] = {'lyf': sameind(l), 'jonir': [[a[1], *[round(float(q) * S, 3) for q in a[6]]] for a in A if a[1] in ('NA', 'CL')]}; print(nafn, 'y', X(A)[:, 1].min(), X(A)[:, 1].max(), 'lyf', k - mid)
# Sýklóoxýgenasi 2 með íbúprófeni. Tvíliðan snýr þannig að báðir vasarnir lenda í skurðinum.
A = upp(pdb('opm_4ph9.pdb')); l = [a for a in A if a[1] == 'IBP']; k = sorted({(a[2], a[3]) for a in l}); print('IBP', k); c = [X([a for a in l if (a[2], a[3]) == q]).mean(0) for q in k]
if len(c) > 1: d = c[1] - c[0]; A = snua(A, math.atan2(d[2], d[0]))
P = X([a for a in A if a[5]]); A = med(A, X(A) - P.mean(0)); l = [a for a in A if a[1] == 'IBP']; z = X(l)[:, 2]; print('IBP z', z.min(), z.max())
yfirbord('cox', [a for a in A if a[5]], 22000, sker=z.mean() + 1.4)
UT['cox'] = {'lyf': [sameind([a for a in l if (a[2], a[3]) == q]) for q in k], 'hem': [sameind([a for a in A if a[1] == 'HEM' and a[2] == q]) for q in sorted({a[2] for a in A if a[1] == 'HEM'})]}
# Gaddur kórónuveirunnar og ACE2. Bundna staðan fæst með því að leggja bindisvæðin saman.
G = [a for a in pdb('6VSB.pdb') if a[5]]; P = X(G); mid = P.mean(0); w, V = np.linalg.eigh(np.cov((P - mid).T)); ax = V[:, 2]
if (X([a for a in G if a[3] > 1050]).mean(0) - mid) @ ax > 0: ax = -ax
x = snid(np.cross(ax, [.3, .2, .9])); B = np.stack([x, ax, np.cross(x, ax)], 1); G = med(G, (P - mid) @ B); G0 = X(G)[:, 1].min(); G = med(G, X(G) - [0, G0, 0])
o = yfirbord('gaddur', G, 9000, h=1.6, sig=2.4, iso=.95); c = afrit(o, 'gaddur_smar'); breyta(c, 'DECIMATE', ratio=700 / max(1, sum(len(p.vertices) - 2 for p in c.data.polygons)))
A = upp(pdb('opm_6m17.pdb')); rbd = {(a[3]): a[6] for a in A if a[2] == 'E' and a[0] == 'CA'}; best = None
for k in 'ABC':
    s = {a[3]: a[6] for a in G if a[2] == k and a[0] == 'CA' and 333 <= a[3] <= 526}; y = np.mean([v[1] for v in s.values()]); best = max(best or (-1e9,), (y, k, s), key=lambda q: q[0])
sam = [i for i in best[2] if i in rbd]; R, t = kabsch(np.array([best[2][i] for i in sam]), np.array([rbd[i] for i in sam])); e = np.linalg.norm(np.array([best[2][i] for i in sam]) @ R + t - np.array([rbd[i] for i in sam]), axis=1); print('RBD', best[1], len(sam), 'rmsd', round(float(np.sqrt((e ** 2).mean())), 2))
ac = [a for a in A if a[2] in 'BD' and a[5]]; m0 = X([a for a in ac if a[2] == 'B']).mean(0); m0[1] = 0; ac = med(ac, X(ac) - m0); yfirbord('ace2', [a for a in ac if a[2] == 'B'], 9000, h=1.4, sig=2)
UT['gaddur'] = {'R': [[round(float(q), 5) for q in r] for r in R.T], 't': [round(float(q) * S, 4) for q in (t - m0)], 'haed': round(float(X(G)[:, 1].max() * S), 3)}
vista(os.path.abspath('public/models/lyf.glb')); json.dump(UT, open('src/data/lyf.json', 'w'), separators=(',', ':'))
