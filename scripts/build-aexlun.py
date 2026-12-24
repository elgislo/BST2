# Æxlunarfæri karls í miðlínuskurði, fósturvísir og fóstur. Mótað hér frá grunni eftir lýsingu bókarinnar.
# blender -b -P scripts/build-aexlun.py -- likon/aexlun.glb
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mota import *
import mota, bmesh
hreint(); D, C = bpy.data, bpy.context; random.seed(4)
UT = sys.argv[sys.argv.index('--') + 1]
V = Vector
def kedja(a, b, ra, rb, n):
    a, b = V(a), V(b); return [(*a.lerp(b, i / (n - 1)), L(ra, rb, i / (n - 1))) for i in range(n)]
def skera(o, z=0, lok=True):
    """Skera burt allt framan við z. Skurðflöturinn verður sérstakt net."""
    bm = bmesh.new(); bm.from_mesh(o.data); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1), clear_outer=True)
    bm.to_mesh(o.data); bm.free(); o.data.update()
    for p in o.data.polygons: p.use_smooth = True
    return o
def flotur(nafn, ytri, innri=None, z=0.0, hl=140):
    """Skurðflötur milli tveggja lokaðra ferla í xy, eða fylltur."""
    v, f = [], []
    if innri is None:
        c = sum((V((p[0], p[1], 0)) for p in ytri), V()) / len(ytri); v = [(c.x, c.y, z)] + [(p[0], p[1], z) for p in ytri]; n = len(ytri); f = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    else:
        n = len(ytri); v = [(p[0], p[1], z) for p in ytri] + [(p[0], p[1], z) for p in innri]; f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    o = net(nafn, v, f); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for q in bm.faces:
        if q.normal.z < 0: q.normal_flip()
    bm.to_mesh(o.data); bm.free(); return o
def hringur(cx, cy, rx, ry, n=90, h=0, f=lambda a: 1):
    return [(cx + math.cos(a) * rx * f(a) * math.cos(h) - math.sin(a) * ry * f(a) * math.sin(h), cy + math.cos(a) * rx * f(a) * math.sin(h) + math.sin(a) * ry * f(a) * math.cos(h)) for a in [2 * math.pi * i / n for i in range(n)]]
def halfskel(nafn, ytri, dypt, n=90, hr=26, utan=True):
    """Hálf skel aftur frá lokuðum ferli, dypt er mesta dýpt."""
    c = sum((V((p[0], p[1], 0)) for p in ytri), V()) / len(ytri); v, f = [], []
    for j in range(hr + 1):
        t = j / hr * math.pi / 2
        for p in ytri: q = V((p[0], p[1], 0)); w = c + (q - c) * math.cos(t); v.append((w.x, w.y, -dypt * math.sin(t)))
    m = len(ytri)
    for j in range(hr):
        for i in range(m): a, b = j * m + i, j * m + (i + 1) % m; f.append((a, b, b + m, a + m))
    o = net(nafn, v, f); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    for p in o.data.polygons: p.use_smooth = True
    return o
def opid(nafn, y, i, dy, di):
    a = halfskel(nafn, y, dy); b = halfskel('i', i, di); return sameina(nafn, [a, b]), flotur(nafn + '_flotur', y, i)

# ---- Karl, cm. x fram, y upp, z til hliðar. Skorið í miðlínu og horft á skurðinn.
bl_y = hringur(1.7, 6.6, 3.1, 2.55, 110, .12, lambda a: 1 + .1 * math.cos(a - 4.0) + .05 * math.cos(2 * a)); bl_i = hringur(1.72, 6.7, 2.62, 2.08, 110, .12, lambda a: 1 + .1 * math.cos(a - 4.0) + .05 * math.cos(2 * a) + .012 * math.cos(17 * a))
opid('thvagbladra', bl_y, bl_i, 2.6, 2.2)
bh = hringur(.35, 2.75, 1.65, 1.4, 90, -.3, lambda a: 1 + .06 * math.cos(3 * a)); halfskel('blodruhals', bh, 1.7); flotur('blodruhals_flotur', bh)
THV = [(.55, 4.35, 0), (.45, 3.4, 0), (.5, 2.4, 0), (.7, 1.2, 0), (1.0, .2, 0), (1.9, -.35, 0), (3.2, -.1, 0), (4.35, .1, 0), (5.3, -.7, 0), (5.75, -2.2, 0), (5.85, -4.2, 0), (5.85, -6.1, 0), (5.85, -7.0, 0)]
r = rofi('thvagras', [(x, y, .03) for x, y, z in THV], .16, 14, 10)
# Svampvefir: neðri líkaminn umlykur þvagrásina, efri liggja ofan á
skera(rofi('svampur', THV[4:-1] + [(5.85, -6.6, 0), (5.85, -7.15, 0)], lambda u: (.62 + .32 * math.exp(-((u - .06) / .09) ** 2) + .42 * mota.L(0, 1, min(1, max(0, (u - .72) / .1)))) * math.sqrt(max(.004, 1 - max(0, (u - .82) / .18) ** 2)) * min(1, .45 + 9 * u), 26, 12), 0)
skera(rofi('risvefur', [(1.6, 1.0, 0), (3.0, 1.15, 0), (4.6, 1.4, 0), (6.1, .5, 0), (6.95, -1.6, 0), (7.02, -3.6, 0), (6.75, -5.5, 0)], lambda u: .72 * min(1, .35 + 5 * u) * math.sqrt(max(.02, 1 - max(0, (u - .82) / .18) ** 2)), 26, 12), 0)
def fylla(o, nafn):
    bm = bmesh.new(); bm.from_mesh(o.data); e = [x for x in bm.edges if x.is_boundary and abs(x.verts[0].co.z) < 1e-3 and abs(x.verts[1].co.z) < 1e-3]; r = bmesh.ops.holes_fill(bm, edges=e, sides=0) if False else bmesh.ops.triangle_fill(bm, edges=e, use_beauty=True)
    g = [x for x in r['geom'] if isinstance(x, bmesh.types.BMFace)]; v, f, k = [], [], {}
    for x in g:
        t = []
        for y in x.verts:
            if y.index not in k: k[y.index] = len(v); v.append(tuple(y.co))
            t.append(k[y.index])
        f.append(t if x.normal.z > 0 else t[::-1])
    bm.free(); return net(nafn, v, f)
fylla(D.objects['svampur'], 'svampur_flotur'); fylla(D.objects['risvefur'], 'risvefur_flotur')
lb = hringur(4.15, 3.55, .95, 1.75, 70, -.35, lambda a: 1 + .05 * math.cos(3 * a)); halfskel('lifbein', lb, 1.1); flotur('lifbein_flotur', lb)
# Sáðblaðra: hlykkjóttur poki aftan við blöðruna
sb = [(-1.35 + -.55 * t * 2.4 + .34 * math.sin(t * 15), 4.35 + t * 3.6, .75 + .26 * math.cos(t * 15)) for t in [i / 22 for i in range(23)]]
fraga(rofi('sadblodrur', sb, lambda u: .2 + .3 * math.sin(math.pi * min(1, .15 + u * .8)), 16, 8), [(.05, 2.2)], 9000)
rofi('sadfallsras', [(-1.2, 4.3, .62), (-.6, 3.7, .3), (0, 3.1, .12), (.42, 2.65, .05)], .1, 12, 10)
kulur('klumbukirtill', [(.05, .55, .25, .36)], 3)
# Eista í skurði með sáðpíplum í hólfum
ex, ey = 3.05, -6.4; et = hringur(ex, ey, 1.75, 2.55, 100, .12); en = hringur(ex, ey, 1.58, 2.38, 100, .12); opid('eista', et, en, 1.6, 1.42)
P = []; miðja = V((ex - 1.45, ey + .5, -.1))
for h in range(9):
    a0 = -1.25 + h * .312; pt = []
    for i in range(64):
        t = i / 63; s = (t * 7) % 2; rr = .55 + 1.0 * (t ** .8) * 1.75; w = .15 * math.sin(t * 60) * (.4 + t); a = a0 + w
        x = miðja.x + math.cos(a) * rr * 1.02; y = miðja.y - .45 + math.sin(a) * rr * 1.42; z = -.28 + .16 * math.cos(t * 60)
        q = V((x - ex, y - ey, 0)); m = math.hypot(q.x / 1.45, q.y / 2.22)
        if m > 1: q /= m
        pt.append((ex + q.x, ey + q.y, z))
    P.append(rofi('p', pt, .115, 8, 4))
sameina('sadpiplur', P)
# Eistnalyppa: haus, bolur og hali aftan á eistanu, sáðrásin upp frá halanum
def lyppa(t): a = 2.0 + t * 2.35; return V((ex + math.cos(a) * (2.12 - .1 * math.sin(math.pi * t)), ey + math.sin(a) * 2.8, -.1))
pt = []
for i in range(260):
    t = i / 259; k = lyppa(t); a = 2.0 + t * 2.35; b = L(.62, .3, min(1, t * 1.8)) if t < .55 else L(.3, .4, (t - .55) / .45); s = math.sin(t * 118); pt.append((k.x + math.cos(a) * b * s * .62, k.y + math.sin(a) * b * s * .62, -.1 + .3 * math.cos(t * 59) * b * 1.6))
rofi('eistnalyppa', pt, .1, 9, 3)
SR = [pt[-1], (1.75, -9.5, .2), (.95, -8.4, .45), (.7, -6.6, .6), (.95, -4.2, .75), (1.7, -1.8, 1.0), (3.1, .8, 1.5), (4.5, 3.6, 2.1), (4.9, 6.6, 2.6), (3.6, 9.2, 2.8), (1.4, 9.75, 2.6), (-.7, 8.6, 2.0), (-1.25, 6.9, 1.1), (-1.05, 5.3, .7), (-1.2, 4.35, .62)]
rofi('sadras', SR, lambda u: .17 + .08 * math.exp(-((u - .95) / .05) ** 2), 14, 12)
print('LEID', [[round(c, 2) for c in p] for p in SR])

# Æxlunarfæri konu eru í build-kven.py.

# ---- Fóstur. Snýr í +x, bak í -x, z til hliða. Eining: höfuð um 1 á lengd hjá fullburða.
def fostur(nafn, hs, bol, lim, hyrn=16000, fing=1):
    """hs: stærð höfuðs, bol: gildleiki búks, lim: gildleiki útlima."""
    B = []; F = []; ho = V((-.1, 1.42 + .2 * hs)); cs, sn = math.cos(-.3), math.sin(-.3); h = lambda x, y, z, r: (ho.x + (x * cs - y * sn) * hs, ho.y + (x * sn + y * cs) * hs, z * hs, r * hs)
    B += [h(-.12, .95, 0, .86), h(-.38, .98, .0, .74), h(.2, 1.05, .16, .68), h(.2, 1.05, -.16, .68), h(.3, .62, .2, .5), h(.3, .62, -.2, .5), h(.42, .42, 0, .44), h(.5, .16, 0, .27), h(.42, .3, .33, .27), h(.42, .3, -.33, .27)]
    B += [h(.83, .5, 0, .1), h(.76, .62, 0, .09), h(.72, .74, 0, .1), h(.8, .3, 0, .1), h(.76, .2, 0, .09), h(.62, .66, .3, .17), h(.62, .66, -.3, .17)]
    B += kedja((-.18, 1.95, 0), (-.42, 1.35, 0), .4 * bol, .46 * bol, 4)
    for s in (-1, 1): B += kedja((-.45, 1.2, s * .26), (-.52, .2, s * .24), .52 * bol, .56 * bol, 6) + kedja((-.52, .2, s * .24), (-.22, -.75, s * .2), .56 * bol, .46 * bol, 5) + kedja((-.18, .75, s * .2), (-.08, .1, s * .2), .44 * bol, .46 * bol, 3)
    for s in (-1, 1):
        ol = V((.5, .42 + .12 * s, s * .82)); hn = V((.98, 1.02 + .1 * s, s * .28)); B += kedja((-.4, 1.28, s * .62), ol, .25 * lim, .2 * lim, 6) + kedja(ol, hn, .19 * lim, .13 * lim, 6) + [(*(hn + V((.06, .1, -s * .02))), .14 * lim)]
        for k in range(4): z = s * (.105 - k * .07); F.append(rofi('f', [hn + V((.02, .1, z)), hn + V((.14, .2, z)), hn + V((.24, .3 - abs(k - 1.4) * .015, z - s * .02)), hn + V((.23, .4 - abs(k - 1.4) * .03, z - s * .05))], lambda u: .05 * (.8 + .2 * lim) * (1 - .8 * max(0, (u - .82) / .18) ** 2), 10, 5))
        F.append(rofi('f', [hn + V((.0, .02, -s * .06)), hn + V((.05, .12, -s * .17)), hn + V((.12, .22, -s * .19))], lambda u: .055 * (1 - .8 * max(0, (u - .8) / .2) ** 2), 10, 5))
        kn = V((1.02, -.18 + .1 * s, s * .52)); ok = V((.42, -1.28 - .1 * s, s * .16)); B += kedja((-.2, -.75, s * .34), kn, .37 * lim, .27 * lim, 7) + kedja(kn, ok, .25 * lim, .16 * lim, 7) + kedja(ok, ok + V((.5, -.2, s * .05)), .15 * lim, .13 * lim, 5)
        for k in range(5): F.append(kulur('t', [(*(ok + V((.6 - k * .025, -.2, s * (-.07 + k * .06)))), .07 - k * .006)], 2))
    def laga(p):
        dx, dy = (p.x - ho.x) / hs, (p.y - ho.y) / hs; q = V((dx * cs + dy * sn, -dx * sn + dy * cs, p.z / hs))
        if q.x > .55 and abs(q.y - .25) < .035 and abs(q.z) < .17: p = p - V((.045 * hs * (1 - abs(q.y - .25) / .035), 0, 0))
        for s in (-1, 1):
            d = abs(q.y - .63 + .25 * (q.z * s - .3) ** 2)
            if q.x > .5 and d < .025 and .16 < q.z * s < .46: p = p - V((.03 * hs * (1 - d / .025), 0, 0))
        return p
    o = bolti(nafn, [(x, y, z, r * .92) for x, y, z, r in B], 10, .3, hryf=[(.004, 6)], hyrn=hyrn, mykt=3, f=laga)
    E = []
    for s in (-1, 1):
        c = V((h(-.12, .6, 0, 1)[0], h(-.12, .6, 0, 1)[1], s * .79 * hs)); E.append(rofi('e', [c + V((math.cos(a) * .1, math.sin(a) * .15, s * .03 * math.sin(a * .5))) * hs for a in [x * .5 - 1.2 for x in range(11)]], .038 * hs, 10, 5)); E.append(kulur('e', [(*(c - V((0, 0, s * .03 * hs))), .09 * hs)], 2))
    return sameina(nafn, [o] + E + F)
fostur('fostur1', 1.15, .84, .92, 15000); fostur('fostur2', .97, .92, .98, 17000); fostur('fostur3', .84, 1.06, 1.08, 18000)
# Fósturvísir um 6 vikna: C-laga, stórt höfuð, útlimabrumar og hali
B = kedja((-.1, 1.5, 0), (.35, 1.35, 0), .62, .6, 3) + kedja((.35, 1.35, 0), (.72, .95, 0), .56, .44, 3) + [(.62, .55, .12, .26), (.62, .55, -.12, .26)] + kedja((-.5, 1.25, 0), (-.95, .5, 0), .46, .44, 4) + kedja((-.95, .5, 0), (-.9, -.5, 0), .46, .46, 5) + kedja((-.9, -.5, 0), (-.3, -1.2, 0), .4, .28, 5) + kedja((-.3, -1.2, 0), (.35, -1.15, 0), .24, .13, 5) + kedja((.35, -1.15, 0), (.6, -.8, 0), .12, .07, 4) + [(-.25, .25, 0, .46), (-.3, -.3, 0, .44)]
for s in (-1, 1): B += kedja((-.7, .35, s * .4), (-.2, .05, s * .7), .19, .17, 4) + [(-.1, -.02, s * .72, .19)] + kedja((-.55, -.72, s * .3), (-.1, -.85, s * .52), .18, .15, 4)
def lidir(p):
    d = p.x + .55 + .3 * abs(p.y) ** 1.6
    if d < 0 and abs(p.z) < .4 and -1 < p.y < 1.05: p = p + V((-.022 * math.cos(p.y * 34), 0, 0))
    return p
o = bolti('fosturvisir', [(x, y, z, r * .92) for x, y, z, r in B], 10, .28, hryf=[(.012, 3)], hyrn=12000, mykt=3, f=lidir)
kulur('fosturvisir_augu', [(.5, 1.28, s * .5, .1) for s in (-1, 1)], 3)
# Fylgja: skífa með hnúðum, flöt hlið að fóstri (-y er að fóstri)
v = []; n1, n2 = 34, 90
def fyl(r, a, ne): R = 1 + .05 * math.sin(a * 5) + .03 * math.sin(a * 9 + 1); q = V((math.cos(a) * r * R, 0, math.sin(a) * r * R)); hh = .2 * math.sqrt(max(0, 1 - r ** 4)); q.y = (hh * (1 + .45 * abs(noise.noise(q * 5.2)) * 2)) if ne else -hh * .45; return q
f = []
for ne in (1, 0):
    b = len(v)
    for i in range(n1 + 1):
        for j in range(n2): v.append(fyl(i / n1, j / n2 * 2 * math.pi, ne))
    for i in range(n1):
        for j in range(n2): q = (b + i * n2 + j, b + i * n2 + (j + 1) % n2, b + (i + 1) * n2 + (j + 1) % n2, b + (i + 1) * n2 + j); f.append(q if not ne else q[::-1])
net('fylgja', v, f)
E = []
for i in range(9):
    a = i / 9 * 6.283; pt = [(0, -.1, 0)] + [(math.cos(a + .25 * math.sin(k)) * k * .15, -.1 + .03 * (k / 6) ** 2, math.sin(a + .25 * math.sin(k)) * k * .15) for k in range(1, 7)]; E.append(rofi('a', pt, lambda u: .035 * (1 - .75 * u), 8, 5))
sameina('fylgjuaedar', E)
for o in list(D.objects):
    if o.type != 'MESH': D.objects.remove(o)
vista(UT)
