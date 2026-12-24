# Nýra í sneið: vefjaáferð, hæð og lögun reiknuð í Blender (numpy) og vistuð sem GLB og myndir.
# Notkun: blender -b -P scripts/build-nyra.py
import bpy, numpy as np, math, os
rng = np.random.default_rng(7)
UT = os.path.join(os.getcwd(), 'public')
R = 330; X0, X1, Y0, Y1 = -3.0, 1.4, -3.5, 3.5
W, H = int((X1 - X0) * R), int((Y1 - Y0) * R)
x = X0 + (np.arange(W) + .5) / R; y = Y0 + (np.arange(H) + .5) / R
X, Y = np.meshgrid(x.astype(np.float32), y.astype(np.float32))
ss = lambda a, b, v: (lambda k: k * k * (3 - 2 * k))(np.clip((v - a) / (b - a), 0, 1))
def noise(px, py, seed=0):
    g = np.random.default_rng(seed).random((256, 256), dtype=np.float32)
    ix, iy = np.floor(px).astype(int), np.floor(py).astype(int); fx, fy = px - ix, py - iy
    fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10); fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10)
    a, b, c, d = g[iy & 255, ix & 255], g[iy & 255, (ix + 1) & 255], g[(iy + 1) & 255, ix & 255], g[(iy + 1) & 255, (ix + 1) & 255]
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy
def fbm(px, py, n=4, seed=0): return sum(noise(px * 2 ** i + i * 17.3, py * 2 ** i + i * 9.1, seed + i) / 2 ** (i + 1) for i in range(n)) / (1 - .5 ** n)
def voronoi(px, py, seed=0):
    g = np.random.default_rng(seed).random((128, 128, 3), dtype=np.float32); ix, iy = np.floor(px).astype(int), np.floor(py).astype(int)
    f1 = np.full(px.shape, 9., np.float32); f2 = f1.copy(); idn = np.zeros_like(f1)
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            c = g[(iy + b) & 127, (ix + a) & 127]; d = np.hypot(ix + a + c[..., 0] - px, iy + b + c[..., 1] - py); m = d < f1
            f2 = np.where(m, f1, np.minimum(f2, d)); idn = np.where(m, c[..., 2], idn); f1 = np.where(m, d, f1)
    return f1, f2, idn
def blur(a, s):
    fy, fx = np.fft.fftfreq(H)[:, None], np.fft.rfftfreq(W)[None]
    return np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * (math.pi * s * R) ** 2 * (fx * fx + fy * fy)), s=a.shape).astype(np.float32)
# Útlína
def bez(p, n=60):
    p = np.array(p, float); o = []
    for i in range(0, len(p) - 1, 3):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; o.append((1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * p[i + 1] + 3 * (1 - t) * t * t * p[i + 2] + t ** 3 * p[i + 3])
    return np.concatenate(o)
OUT = bez([(.62, .5), (.95, 1.0), (1.18, 1.5), (1.05, 2.1), (.9, 2.95), (.1, 3.25), (-.75, 3.12), (-2.05, 2.92), (-2.72, 1.5), (-2.72, .05), (-2.72, -1.5), (-2.1, -2.9), (-.8, -3.1), (.15, -3.25), (.95, -2.85), (1.02, -2.0), (1.1, -1.4), (.85, -1.0), (.6, -.55), (.42, -.2), (.42, .18), (.62, .5)])
ang = np.arctan2(OUT[:, 1], OUT[:, 0]); OUT = OUT * (1 + .012 * np.sin(ang * 9 + 1) * (np.abs(ang) > .5))[:, None]
def sdpoly(px, py, V):
    d = np.full(px.shape, 1e9); s = np.ones(px.shape); n = len(V)
    for i in range(n):
        a, b = V[i], V[i - 1]; e = b - a; wx, wy = px - a[0], py - a[1]; t = np.clip((wx * e[0] + wy * e[1]) / (e @ e), 0, 1)
        d = np.minimum(d, (wx - e[0] * t) ** 2 + (wy - e[1] * t) ** 2); c = np.stack([py >= a[1], py < b[1], e[0] * wy > e[1] * wx]); s = np.where(c.all(0) | (~c).all(0), -s, s)
    return s * np.sqrt(d)
def upp(a, q):  # tvílínuleg stækkun
    yy = np.clip((np.arange(H) + .5) / q - .5, 0, a.shape[0] - 1.001); xx = np.clip((np.arange(W) + .5) / q - .5, 0, a.shape[1] - 1.001); i, j = yy.astype(int), xx.astype(int); f, g = (yy - i)[:, None], (xx - j)[None]
    return ((a[i][:, j] * (1 - g) + a[i][:, j + 1] * g) * (1 - f) + (a[i + 1][:, j] * (1 - g) + a[i + 1][:, j + 1] * g) * f).astype(np.float32)
q = 4; lx, ly = np.meshgrid(X0 + (np.arange(W // q + 1) + .5) * q / R, Y0 + (np.arange(H // q + 1) + .5) * q / R)
SD = upp(sdpoly(lx, ly, OUT), q); D = -SD  # dýpt inn frá brún
wx = X + .05 * (fbm(X * 2.2, Y * 2.2, 3, 3) - .5); wy = Y + .05 * (fbm(X * 2.2 + 40, Y * 2.2, 3, 4) - .5)
# Strýtur
C = np.array([-.12, .02]); STR = []
for a, st in [(76, .86), (103, .95), (131, .9), (160, 1.), (191, 1.02), (221, .92), (249, .95), (277, .86)]:
    r = math.radians(a); u = np.array([math.cos(r), math.sin(r)]); T = np.linspace(.4, 3.6, 400); P = C + u * T[:, None]; dd = -sdpoly(P[:, 0], P[:, 1], OUT); k = T[np.max(np.nonzero(dd > min(.64, dd.max() - .001)))]
    L = 1.12 * st + .12 * (k - 1.8); STR.append((C + u * (k - L), u, L, .2, k * math.tan(math.radians(14.6)) * (.95 if st > .85 else .86)))
pyr = np.full(X.shape, -9., np.float32); fan = np.zeros_like(pyr); tt = np.zeros_like(pyr); botn = np.full(X.shape, 9., np.float32)
for A, u, L, wa, wb in STR:
    n = np.array([-u[1], u[0]]); t = ((wx - A[0]) * u[0] + (wy - A[1]) * u[1]) / L; s = (wx - A[0]) * n[0] + (wy - A[1]) * n[1]
    w = (wa + (wb - wa) * np.clip(t, 0, 1.2) ** .9) * np.sqrt(np.clip((t + .015) * 7, 0, 1)); f = s / np.maximum(w, .02); en = 1.02 - .16 * f * f
    ins = np.minimum(np.minimum((w - np.abs(s)) * .92, (en - t) * L), (t + .02) * L); m = ins > pyr; pyr = np.where(m, ins, pyr); fan = np.where(m, f + 3 * len(botn) * 0 + A[0] * 7, fan); tt = np.where(m, t, tt); botn = np.where(m, (en - t) * L, botn)
# Þvagvegir: opnir bikarar, skjóða og þvagleiðari
def hylki(a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); e = b - a; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / (e @ e), 0, 1); t = t.astype(np.float32); return np.hypot(X - a[0] - e[0] * t, Y - a[1] - e[1] * t) - (ra + (rb - ra) * t)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
M = [np.array([.12, 1.08]), np.array([-.28, -.02]), np.array([.1, -1.1])]; PV = np.array([.42, -.08]); GR = [0, 0, 0, 1, 1, 2, 2, 2]
cal = np.full(X.shape, 9., np.float32)
for (A, u, L, wa, wb), g in zip(STR, GR):
    kop = A + u * .1; hals = A - u * .24
    cal = smin(cal, smin(hylki(kop, A - u * .1, wa * 1.3, wa * .95), hylki(A - u * .08, hals, wa * .8, .1), .08), .05); cal = smin(cal, hylki(hals, M[g], .1, .15), .1)
for m in M: cal = smin(cal, hylki(m, PV, .16, .3), .14)
cal = smin(cal, hylki(PV, (.75, -.42), .33, .22), .15); cal = smin(cal, hylki((.75, -.42), (1.4, -1.35), .2, .15), .12)
cal += .018 * (fbm(X * 5, Y * 5, 3, 21) - .5)
# Sinus
sin_ = smin(hylki((.1, 1.15), (.1, -1.15), .62, .62), hylki((.1, 0), (1.3, 0), .75, .5), .3)
for A, u, *_ in STR: sin_ = smin(sin_, np.hypot(X - A[0], Y - A[1]) - .3, .22)
sin_ += .16 * (fbm(X * 2.6, Y * 2.6, 3, 31) - .5)
# Æðar
def aedar(slag):
    d = np.full(X.shape, 9., np.float32); r0 = np.zeros_like(d) + .03; o = .0 if slag else .12
    def bid(P, ra, rb):
        nonlocal d, r0
        P = np.array(P, float); n = len(P) - 1
        for i in range(n):
            a, b = P[i], P[i + 1]; e = b - a; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / (e @ e), 0, 1); rr = ra + (rb - ra) * (i + t) / n; k = np.hypot(X - a[0] - e[0] * t, Y - a[1] - e[1] * t) / rr; m = k < d; d = np.where(m, k, d).astype(np.float32); r0 = np.where(m, rr, r0).astype(np.float32)
    def ferill(p, n=22):
        p = np.array(p, float); t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]
    st = np.array([1.5, .62 if slag else .22]); H1 = np.array([.72, .5 if slag else .3]); bid([st, H1], .15 if slag else .19, .13 if slag else .17)
    gap = [(STR[i], STR[i + 1]) for i in range(7)]
    for i, (p, r) in enumerate(gap):
        u = p[1] + r[1]; u /= np.linalg.norm(u); n = np.array([-u[1], u[0]]); base = C + u * ((np.linalg.norm(p[0] + p[1] * p[2] - C) + np.linalg.norm(r[0] + r[1] * r[2] - C)) / 2); off = n * (.05 if slag else -.05)
        inn = C + u * (np.linalg.norm(base - C) - 1.25) + off; k = H1 + np.array([-.25, .55 if u[1] > 0 else -.5]) * abs(u[1])
        bid(ferill([H1, k, inn - u * .25, inn]), .085 if slag else .11, .05 if slag else .065); bid(ferill([inn, inn + u * .35, base - u * .35 + off, base + off * .5]), .05 if slag else .065, .022 if slag else .03)
        for s, q in ((1, r), (-1, p)):  # bogaæðar eftir botni strýtnanna
            top = q[0] + q[1] * (q[2] * (1.04 if slag else 1.0)); bid(ferill([base + off * .5, base + u * .06 + n * s * .12, (base + top) / 2 + u * .1, top - n * s * .1]), .022 if slag else .03, .012)
    return d, r0
sd, sr = aedar(True); vd, vr = aedar(False)
# Litir og hæð
rgb = lambda h: np.array([(int(h[i:i + 2], 16) / 255) ** 2.2 for i in (1, 3, 5)], np.float32)
def bl(c, d, m): return c + (d - c) * m[..., None]
n1 = fbm(X * 3, Y * 3, 5, 50); n2 = fbm(X * 26, Y * 26, 3, 60); n3 = fbm(X * 90, Y * 90, 2, 70); TH = np.arctan2(Y - C[1], (X - C[0]) * 1.15)
geisl = fbm(TH * 60 + n1 * 1.5, D * 2.2, 3, 80)
c = bl(np.broadcast_to(rgb('#a5483a'), X.shape + (3,)).copy(), rgb('#7e2f28'), np.clip((n1 - .3) * 1.4, 0, 1)); c = bl(c, rgb('#c9765c'), ss(.5, .8, geisl) * .4 * ss(.05, .2, D)); c = bl(c, rgb('#d08a6a'), ss(.5, .9, n2) * .16)
f1, f2, vi = voronoi(X * 17, Y * 17, 5); kn = ss(.3, .16, f1) * (vi > .45) * ss(.1, .2, D) * ss(-.02, -.12, pyr); c = bl(c, rgb('#5e1518'), kn * .75)  # æðahnoðrar
h = .0022 * (n3 - .5) + .005 * (n2 - .5) + kn * .006 + .02 * (n1 - .5)
rd = ss(.085, .05, D); c = bl(c, rgb('#e3c3a6'), ss(.05, .015, D) * .9); c = bl(c, rgb('#6e2420'), rd * ss(.03, .06, D) * .5)
# strýtur
pm = ss(-.012, .03, pyr); ran = fbm(fan * 17, tt * 1.6 + 5, 3, 90); fin = fbm(fan * 46, tt * 2.6, 2, 95)
pc = bl(np.broadcast_to(rgb('#6b1c2b'), X.shape + (3,)).copy(), rgb('#b4525a'), np.clip((ran - .38) * 2.4, 0, 1) * .85); pc = bl(pc, rgb('#3f0e1b'), ss(.5, .75, fin) * .5); pc = bl(pc, rgb('#d99a8e'), ss(.42, .0, tt) * .7); pc = bl(pc, rgb('#4d1020'), ss(.16, .02, botn) * .55)
c = bl(c, pc, pm); h = h * (1 - pm) + pm * (.03 + .018 * (ran - .5) + .006 * (fin - .5)) ; h += .05 * ss(.3, 0, tt) * pm
# sinus með fitu
sm = ss(.03, -.03, sin_) * (1 - pm); w2x = X + .1 * (n1 - .5); f1, f2, vi = voronoi(w2x * 7.5, Y * 7.5 + n1, 9); g1, g2, _ = voronoi(X * 19, Y * 19, 11); fe = ss(.0, .22, f2 - f1)
fc = bl(np.broadcast_to(rgb('#e9b64e'), X.shape + (3,)).copy(), rgb('#f6d98e'), vi * .7); fc = bl(fc, rgb('#a8651f'), (1 - fe) * .8); fc = bl(fc, rgb('#c98a3a'), ss(.12, 0, g2 - g1) * .35)
c = bl(c, fc, sm); hs = -.2 * ss(.02, -.35, sin_) + .1 * np.sqrt(np.clip(1 - (f1 / .75) ** 2, 0, 1)) * fe + .015 * ss(0, .2, g2 - g1); h = h * (1 - sm) + sm * hs
# æðar ofan á fitu, dofna inn í vefinn
for d, r, l1, l2 in ((vd, vr, '#3a4f9c', '#6d86cf'), (sd, sr, '#a8161c', '#e2503f')):
    m = ss(1.08, .9, d) * (1 - pm); kr = np.sqrt(np.clip(1 - d * d, 0, 1)); vc = bl(np.broadcast_to(rgb(l1), X.shape + (3,)).copy(), rgb(l2), kr * .8 * (.6 + .6 * n2)); m = m * (.8 + .2 * sm)
    c = bl(c, vc, m); h = h * (1 - m) + m * (h * .4 - .06 * sm + kr * r * 1.1)
# þvagvegir
cm = ss(.012, -.012, cal - .055) * (1 - pm); inn = np.clip(-cal, 0, .4); rim = np.exp(-((cal - .02) / .032) ** 2)
ae = ss(.045, .0, np.abs(fbm(X * 4.5, Y * 4.5, 4, 120) - .5)); kc = bl(np.broadcast_to(rgb('#e9c9ae'), X.shape + (3,)).copy(), rgb('#c98f78'), ss(.02, .22, inn) * .75); kc = bl(kc, rgb('#b9443c'), ae * .5 * ss(-.0, .05, inn)); kc = bl(kc, rgb('#fbe9d6'), rim * .85)
c = bl(c, kc, cm); h = h * (1 - cm) + cm * (.03 * rim - .02 - .3 * np.sqrt(np.clip(1 - (1 - np.clip(inn / .24, 0, 1)) ** 2, 0, 1)) + .01 * (n2 - .5))
# holuskuggi
ao = np.ones_like(h)
for s, k in ((.02, 4.), (.06, 2.6), (.16, 1.5)): ao -= np.clip(blur(h, s) - h, 0, 1) * k
ao = np.clip(ao, .28, 1); c = c * (ao ** 1.1)[..., None]; c *= (.93 + .14 * n1)[..., None]
gy, gx = np.gradient(h * R); N = np.stack([-gx, -gy, np.ones_like(gx) * 1.0], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True)
def vista(a, nafn, sr=True, q=88):
    im = bpy.data.images.new(nafn, W, H, alpha=False, float_buffer=False); im.colorspace_settings.name = 'sRGB' if sr else 'Non-Color'
    b = np.ones((H, W, 4), np.float32); b[..., :3] = np.clip(a, 0, 1); im.pixels.foreach_set(b.ravel()); im.filepath_raw = os.path.join(UT, 'myndir', nafn + '.webp'); im.file_format = 'WEBP'; im.save(quality=q); print(nafn, os.path.getsize(im.filepath_raw) // 1000, 'kB')
os.makedirs(os.path.join(UT, 'myndir'), exist_ok=True)
vista(np.clip(c, 0, 1) ** (1 / 2.2), 'nyra-litur'); vista(N * .5 + .5, 'nyra-vigur', False, 92)
# Númer svæðis í hverjum punkti, fyrir val og smell
ID = np.where((D > .66) & (sin_ > 0), 2, 0); ID = np.where(sm > .5, 7, ID); ID = np.where((vd < 1) & (pm < .5), 6, ID); ID = np.where((sd < 1) & (pm < .5), 5, ID); ID = np.where(cm > .5, np.where(np.hypot(X - .5, Y + .15) < .52, 4, 3), ID); ID = np.where((cm > .5) & (X > .62) & (Y < -.35), 4, ID); ID = np.where(pm > .5, 1, ID)
i2 = ID[::3, ::3]; im = bpy.data.images.new('n', i2.shape[1], i2.shape[0]); im.colorspace_settings.name = 'Non-Color'; b = np.ones(i2.shape + (4,), np.float32); b[..., :3] = (i2 * 30 / 255)[..., None]; im.pixels.foreach_set(b.ravel()); im.filepath_raw = os.path.join(UT, 'myndir', 'nyra-svaedi.png'); im.file_format = 'PNG'; im.save()
import json
json.dump({'svid': [X0, X1, Y0, Y1], 'leidir': [[[round(float(v), 3) for v in p] for p in (A + u * .05, A - u * .24, M[g], PV, (.75, -.42))] for (A, u, *_), g in zip(STR, GR)]}, open(os.path.join(UT, '..', 'src', 'data', 'nyra.json'), 'w'))
# Net: framhlið með hæð, bakhlið hvelfd
hm = blur(h, .012); S = .032; gxn, gyn = int((X1 - X0) / S), int((Y1 - Y0) / S); V, UV, F, idx = [], [], [], {}
SM = np.minimum(SD, np.maximum(cal - .055, X * .57 - Y * .82 - 1.17))
for d, q in ((sd, sr), (vd, vr)): SM = np.minimum(SM, np.maximum(np.maximum((d - 1) * q, X - 1.16), .35 - X))
SM = blur(SM.astype(np.float32), .008)
def sd_i(px, py):
    u, v = np.clip((px - X0) * R - .5, 0, W - 1.01), np.clip((py - Y0) * R - .5, 0, H - 1.01); i, j = int(u), int(v); f, g = u - i, v - j
    return float((SM[j, i] * (1 - f) + SM[j, i + 1] * f) * (1 - g) + (SM[j + 1, i] * (1 - f) + SM[j + 1, i + 1] * f) * g)
def pt(i, j):
    if (i, j) in idx: return idx[i, j]
    px, py = X0 + i * S, Y0 + j * S
    for _ in range(4):
        s = sd_i(px, py)
        if s <= 0 and not (s > -S * .5): break
        g = np.array([sd_i(px + .02, py) - sd_i(px - .02, py), sd_i(px, py + .02) - sd_i(px, py - .02)]); l = np.linalg.norm(g) or 1; px -= g[0] / l * s; py -= g[1] / l * s
    d = max(0., -sd_i(px, py)); z = float(hm[min(H - 1, int((py - Y0) * R)), min(W - 1, int((px - X0) * R))]) * ss(0, .1, np.float32(d)); idx[i, j] = len(V); V.append((px, py, float(z), d)); UV.append(((px - X0) / (X1 - X0), (py - Y0) / (Y1 - Y0))); return idx[i, j]
for j in range(gyn):
    for i in range(gxn):
        if sd_i(X0 + (i + .5) * S, Y0 + (j + .5) * S) < 0: a, b, k, d = pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1); F += [(a, b, k), (a, k, d)]
from collections import Counter
ct = Counter(tuple(sorted(e)) for t in F for e in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0]))); jad = {}
for (a, b), n in ct.items():
    if n == 1: jad.setdefault(a, []).append(b); jad.setdefault(b, []).append(a)
for _ in range(4):
    ny = {a: tuple(V[a][k] * .5 + sum(V[b][k] for b in n) / len(n) * .5 for k in (0, 1)) for a, n in jad.items()}
    for a, p in ny.items(): V[a] = (p[0], p[1], 0., 0.); UV[a] = ((p[0] - X0) / (X1 - X0), (p[1] - Y0) / (Y1 - Y0))
def net(nafn, verts, faces, uvs=None):
    me = bpy.data.meshes.new(nafn); me.from_pydata(verts, [], faces); me.update()
    if uvs: l = me.uv_layers.new(); l.data.foreach_set('uv', np.array([uvs[v] for f in faces for v in f], np.float32).ravel())
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(nafn, me); bpy.context.collection.objects.link(ob); return ob
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
net('snid', [v[:3] for v in V], F, UV)
bak = [(v[0], v[1], -1.32 * math.sqrt(max(0, 1 - (1 - min(1, v[3] / 1.75)) ** 2.2)) + (0 if v[3] > 0 else 0)) for v in V]; net('bak', bak, [f[::-1] for f in F], UV)
bpy.ops.export_scene.gltf(filepath=os.path.join(UT, '..', 'likon', 'nyra.glb'), export_yup=False, export_materials='NONE', export_apply=True)
print('net', len(V), len(F))
