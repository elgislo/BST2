# Lifrin í átta geirum með sínum eigin æðum og gallgöngum. blender -b -P scripts/build-lifur.py -- <úttaksmappa> <mappa með isa/ og po/>
# Allt nema böndin kemur beint úr BodyParts3D (CC BY 4.0). Geirarnir halda mældri lögun sinni og stöðu.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mota; from mota import *
ut, bp = sys.argv[sys.argv.index('--') + 1:][:2]
hreint(); D, C = bpy.data, bpy.context
S = .025; O = (-15, 1104, 105)   # mm -> líkan. x: vinstri hlið líkamans er +, y upp, z fram
def obj(i):
    for d in ('isa/isa_BP3D_4.0_obj_99/', 'po/partof_BP3D_4.0_obj_99/'):
        p = bp + '/' + d + i + '.obj'
        if os.path.exists(p):
            v, f = [], []
            for l in open(p):
                if l.startswith('v '): x, y, z = map(float, l.split()[1:4]); v.append(Vector(((x - O[0]) * S, (z - O[1]) * S, (-y - O[2]) * S)))
                elif l.startswith('f '): q = [int(k.split('/')[0]) - 1 for k in l.split()[1:]]; f += [(q[0], q[k], q[k + 1]) for k in range(1, len(q) - 1)]
            return v, f
    raise SystemExit('vantar ' + i)
def saman(nafn, ids, hyrn, mykt=0):
    v, f = [], []
    for i in ids.split(): a, b = obj(i); n = len(v); v += a; f += [tuple(k + n for k in q) for q in b]
    o = net(nafn, v, f); virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.002); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    o = fraga(o, [], hyrn, mykt=mykt); co = [x.co for x in o.data.vertices]
    print('HLUTUR', nafn, len(o.data.polygons), ' '.join('%.2f..%.2f' % (min(p[k] for p in co), max(p[k] for p in co)) for k in range(3))); return o
GEIRAR = {1: 'FJ2816', 2: 'FJ2818', 3: 'FJ2819', 4: 'FJ2820', 5: 'FJ2821', 6: 'FJ2822', 7: 'FJ2823', 8: 'FJ2824'}
G = {k: saman(f'g{k}', i, 5200) for k, i in GEIRAR.items()}
# Heil lifur: geirarnir þandir, bræddir og dregnir saman aftur svo raufarnar lokist.
h = sameina('heil', [afrit(o, 'a') for o in G.values()])
breyta(h, 'REMESH', mode='VOXEL', voxel_size=.045); breyta(h, 'DISPLACE', strength=.08, mid_level=0); breyta(h, 'REMESH', mode='VOXEL', voxel_size=.045); breyta(h, 'DISPLACE', strength=-.08, mid_level=0)
breyta(h, 'SMOOTH', factor=.5, iterations=8); breyta(h, 'REMESH', mode='VOXEL', voxel_size=.05); breyta(h, 'SMOOTH', factor=.5, iterations=4)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
L0 = [x for x in D.objects if x.name.startswith('heil')]; h = max(L0, key=lambda x: len(x.data.vertices)); [D.objects.remove(x) for x in L0 if x is not h]; h.name = 'heil'
h = breyta(h, 'DECIMATE', ratio=min(1, 26000 / (2 * len(h.data.polygons)))); print('heil', len(h.data.polygons))
# Æðatrén fjögur. 0 er stofninn utan geiranna.
PORT = {0: 'FJ3082 FJ3122 FJ3102', 1: 'FJ1914 FJ3124', 2: 'FJ3126', 3: 'FJ3125', 4: 'FJ3127 FJ3128', 5: 'FJ3074', 6: 'FJ3111', 7: 'FJ3112 FJ3113', 8: 'FJ3073'}
SLAG = {0: 'FJ3078 FJ3081 FJ3117 FJ3095', 1: 'FJ3077 FJ2386', 2: 'FJ3091 FJ3093', 3: 'FJ3092', 4: 'FJ3106 FJ3107', 5: 'FJ3075', 6: 'FJ3114', 7: 'FJ3115 FJ3116', 8: 'FJ3076'}
GALL = {0: 'FJ3079 FJ3080 FJ3123 FJ3096', 1: 'FJ1883 FJ3094', 2: 'FJ3088 FJ3090', 3: 'FJ3089', 4: 'FJ3103 FJ3104 FJ3105', 5: 'FJ3072', 6: 'FJ3108', 7: 'FJ3109 FJ3110', 8: 'FJ3071'}
# Merkingar geiranna á greinunum eru ónákvæmar í safninu (sama grein nær oft í tvo geira). Hver þríhyrningur fer því í þann geira sem hann liggur í,
# reiknað með vafningstölu, en aðeins milli geira sem deila stofni. Aðfærslan að geiranum fylgir greininni.
def vafningur(P, k):
    m = G[k].data; m.calc_loop_triangles(); V = np.array([v.co for v in m.vertices]); T = V[np.array([t.vertices for t in m.loop_triangles])]; w = np.zeros(len(P))
    for i in range(0, len(P), 400):
        A = T[None] - P[i:i + 400, None, None]; a, b, c = A[:, :, 0], A[:, :, 1], A[:, :, 2]; la, lb, lc = (np.linalg.norm(x, axis=2) for x in (a, b, c)); w[i:i + 400] = (2 * np.arctan2(np.einsum('ijk,ijk->ij', a, np.cross(b, c)), la * lb * lc + (a * b).sum(2) * lc + (b * c).sum(2) * la + (c * a).sum(2) * lb)).sum(1) / (4 * math.pi)
    return np.abs(w)
SYST = {5: (5, 8, 6, 7), 8: (5, 8, 6, 7), 6: (6, 7, 5, 8), 7: (6, 7, 5, 8), 2: (2, 3), 3: (2, 3), 4: (4,), 1: (1,)}
for n, T, hy in (('p', PORT, 2600), ('s', SLAG, 1500), ('r', GALL, 1500)):
    saman(f'{n}0', T[0], 5200); safn = {k: ([], []) for k in GEIRAR}
    for k in GEIRAR:
        for i in T[k].split():
            v, f = obj(i); c = np.array([sum((v[q] for q in t), Vector()) / 3 for t in f]); M = SYST[k]; w = np.stack([vafningur(c, j) for j in M]); j = np.where(w.max(0) > .5, np.array(M)[w.argmax(0)], k)
            for g in set(j.tolist()):
                F = [t for t, q in zip(f, j) if q == g]; V0, F0 = safn[g]; nr = {}
                for t in F:
                    for q in t:
                        if q not in nr: nr[q] = len(V0); V0.append(v[q])
                    F0.append(tuple(nr[q] for q in t))
    for k, (v, f) in safn.items():
        o = net(f'{n}{k}', v, f); virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.002); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); fraga(o, [], hy); print('TRE', n, k, len(o.data.polygons), ' '.join('%.2f..%.2f' % (min(p[q] for p in v), max(p[q] for p in v)) for q in range(3)))
saman('lifrarblaaedar', 'FJ2414 FJ2415 FJ2416 FJ3083 FJ3084 FJ3085 FJ3086 FJ1867 FJ3097 FJ3098 FJ3099 FJ3100 FJ3101 FJ3118 FJ3119 FJ3120 FJ3121', 11000)
saman('gallbladra', 'FJ2817', 3600, 2)
# Holæðin er stytt niður undir lifrina.
v, f = [], []
for i in ('FJ3441', 'FJ3659'):
    a, b = obj(i); n = len(v); v += a; f += [tuple(k + n for k in q) for q in b if all(-3 < a[k].y < 3.2 for k in q)]
o = net('holaed', v, f); virkja(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.002); bpy.ops.mesh.delete_loose(); bpy.ops.object.mode_set(mode='OBJECT'); fraga(o, [], 4200)
# Portæðarkerfið utan lifrar.
for n, i, hy in (('milta_v', 'FJ3641', 1500), ('hengi_v', 'FJ3647', 1800), ('nedri_v', 'FJ3443', 1400), ('maga_v', 'FJ3500', 900), ('enda_v', 'FJ3657', 1400)): saman(n, i, hy)
# Sigðbandið: blað sem rís af framfletinum á mörkum fjórða geira og vinstri geiranna. Neðri brúnin geymir ringbandið.
T4, T23, TH = tre(G[4]), (tre(G[2]), tre(G[3])), tre(h); mork = []
for k in range(26):
    y = 2.1 - k * .15; best = None
    for j in range(80):
        x = -1. + j * .04; q, nn, _, _ = TH.ray_cast(Vector((x, y, 6)), Vector((0, 0, -1)))
        if q is None: continue
        d = abs(T4.find_nearest(q)[3] - min(t.find_nearest(q)[3] for t in T23))
        if T4.find_nearest(q)[3] < .25 and (best is None or d < best[0]): best = (d, q.copy(), nn.copy())
    if best and best[0] < .12: mork.append(best[1:])
print('mork', len(mork), [tuple(round(c, 2) for c in m[0]) for m in mork])
bpy.ops.object.select_all(action='DESELECT')
if len(mork) > 6:
    n = len(mork); P = [m[0] for m in mork]
    for _ in range(4): P = [P[0]] + [(P[i - 1] + 2 * P[i] + P[i + 1]) / 4 for i in range(1, n - 1)] + [P[-1]]
    v, f, K = [], [], 9
    for i, p in enumerate(P):
        u = i / (n - 1); b = .22 + .75 * math.sin(math.pi * min(1, u * .62)) ** 1.2
        for j in range(K): w = j / (K - 1); v.append(p + Vector((.10 * w + .05 * math.sin(u * 9) * w, .12 * w, -.06 + b * w)))
    for i in range(n - 1):
        for j in range(K - 1): a = i * K + j; f.append((a, a + 1, a + K + 1, a + K))
    o = net('sigdband', v, f); breyta(o, 'SOLIDIFY', thickness=.03, offset=0); breyta(o, 'SUBSURF', levels=1); fraga(o, [(.02, 3)], 3000)
    e = P[-1]; ut0 = v[-1]; rofi('ringband', [e + Vector((0, .1, -.25)), (e + ut0) / 2 + Vector((0, -.05, 0)), ut0 + Vector((0, -.06, .02)), ut0 + Vector((.05, -.6, .12)), ut0 + Vector((.1, -1.3, .1))], .055, 12)
# Fjarlægð frá upptökum hvers æðatrés eftir æðinni sjálfri. Geymd í u-hniti svo blóðið geti runnið eftir greinunum.
import heapq
def fjarlaegd(nofn, upphaf, brua=.2):
    V, N, off = [], [], {}
    for n in nofn:
        o = D.objects[n]; off[n] = len(V); m0 = len(V); V += [v.co.copy() for v in o.data.vertices]; N += [set() for _ in o.data.vertices]
        for e in o.data.edges: a, b = e.vertices; N[m0 + a].add(m0 + b); N[m0 + b].add(m0 + a)
    kd = KDTree(len(V)); [kd.insert(p, i) for i, p in enumerate(V)]; kd.balance(); hop = [-1] * len(V); h = 0
    for i in range(len(V)):
        if hop[i] >= 0: continue
        st = [i]; hop[i] = h
        while st:
            for b in N[st.pop()]:
                if hop[b] < 0: hop[b] = h; st.append(b)
        h += 1
    DI = [1e9] * len(V); K = []
    for i in (upphaf(V) if callable(upphaf) else upphaf): DI[i] = 0; K.append((0., i))
    heapq.heapify(K); sed = set()
    def ganga():
        while K:
            d, x = heapq.heappop(K)
            if d > DI[x]: continue
            sed.add(hop[x])
            for y in list(N[x]) + [i for _, i, _ in kd.find_range(V[x], .05) if hop[i] != hop[x]]:
                e = d + (V[x] - V[y]).length
                if e < DI[y]: DI[y] = e; heapq.heappush(K, (e, y))
    ganga()
    while len(sed) < h:   # lausir bútar tengjast næstu grein
        L1 = [(kd2, i) for i in range(len(V)) if hop[i] not in sed for kd2 in [min(((V[i] - V[j]).length + 0, DI[j], j) for _, j, _ in kd.find_n(V[i], 60) if hop[j] in sed) if any(hop[j] in sed for _, j, _ in kd.find_n(V[i], 60)) else None] if kd2]
        if not L1: print('LAUST', nofn[0], h - len(sed)); break
        (d, d0, j), i = min(L1); DI[i] = d0 + d; K.append((DI[i], i)); ganga()
    mx = max(x for x in DI if x < 1e9); print('LEID', nofn[0], 'hámark %.2f' % mx, 'bútar', h)
    for n in nofn:
        me = D.objects[n].data; u = me.uv_layers.new(name='l')
        for l in me.loops: u.data[l.index].uv = (min(DI[off[n] + l.vertex_index], mx) / 10, 0)
nedst = lambda V: [min(range(len(V)), key=lambda i: V[i].y)]
for n in 'pr': fjarlaegd([f'{n}{k}' for k in range(9)], nedst)
fjarlaegd([f's{k}' for k in range(9)], lambda V: [max(range(len(V) if False else len(D.objects['s0'].data.vertices)), key=lambda i: V[i].x - V[i].y)])
KH = tre(D.objects['holaed']); fjarlaegd(['lifrarblaaedar'], lambda V: sorted(range(len(V)), key=lambda i: KH.find_nearest(V[i])[3])[:12])
fjarlaegd(['milta_v'], lambda V: [min(range(len(V)), key=lambda i: V[i].x)]); fjarlaegd(['hengi_v', ], lambda V: [max(range(len(V)), key=lambda i: V[i].y)])
fjarlaegd(['nedri_v'], lambda V: [max(range(len(V)), key=lambda i: V[i].y)]); fjarlaegd(['enda_v'], lambda V: [max(range(len(V)), key=lambda i: V[i].y)]); fjarlaegd(['maga_v'], lambda V: [min(range(len(V)), key=lambda i: V[i].y)]); fjarlaegd(['holaed'], nedst)
bpy.ops.export_scene.gltf(filepath=ut + '/lifur.glb', export_format='GLB', export_yup=False, export_materials='NONE', export_texcoords=True, export_copyright=BP3D + '. Böndin: Líkaminn'); print('BUID')
