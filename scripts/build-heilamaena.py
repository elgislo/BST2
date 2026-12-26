# Photorealistic 3D heili tengdur við mænu, mænutaugar, mænutagl, heilataugar og æðar.
# Heili og sjóntaugar koma úr BodyParts3D (CC BY 4.0, í likon/heili.glb og likon/sjonbraut.glb).
# Mænan fylgir mænuganginum í src/maena/gongin.json; mæna, rætur, taugahnoð, mænutagl,
# heilataugar, skífufellingar litla heila og æðanet eru mótuð í Blender.
# Keyra: BLENDER_USER_RESOURCES=<tóm mappa> blender -b -P scripts/build-heilamaena.py -- likon

import sys, os, json, math, random, struct
import numpy as np
import bpy
import bmesh
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mota
from mota import hreint, virkja, net, sameina, rofi, breyta, lesa_glb

hreint()
D, C = bpy.data, bpy.context
ut = sys.argv[sys.argv.index('--') + 1]
random.seed(42)

# Miðja alls líkansins í hnitum likami.glb (1 eining = 10 cm):
# Heili efst y=7.80, mænutagl neðst y=-0.35 -> miðja y=3.72, z=-0.24
OFFSET = Vector((0.0, 3.72, -0.24))

def shift(p):
    return (p[0] - OFFSET.x, p[1] - OFFSET.y, p[2] - OFFSET.z)

# ---------- 1. Lesa líffærafræðilegan heila og sjóntaugar úr BodyParts3D GLB ----------
heili_raw = lesa_glb(os.path.join(ut, 'heili.glb'))
sjon_raw = lesa_glb(os.path.join(ut, 'sjonbraut.glb'))

def load_merged(raw, names, obj_name, weld=0.0025):
    verts, faces = [], []
    for n in names:
        if n not in raw:
            continue
        v, f = raw[n]
        base = len(verts)
        verts.extend(shift(p) for p in v)
        faces.extend((a + base, b + base, c + base) for (a, b, c) in f)
    o = net(obj_name, verts, faces)
    bm = bmesh.new()
    bm.from_mesh(o.data)
    if weld > 0:
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=weld)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data)
    bm.free()
    o.data.validate(verbose=False)
    for p in o.data.polygons:
        p.use_smooth = True
    return o

# Stóri heili (heilahvelin)
o_heili = load_merged(
    heili_raw,
    ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'gyrdill', 'hvelatengsl'],
    'heili',
    weld=0.003,
)
# Létt lífræn slétting og varðveisla á skorum + hófleg þríhyrningatala
breyta(o_heili, 'SMOOTH', factor=0.22, iterations=2)
n_tri = sum(len(p.vertices) - 2 for p in o_heili.data.polygons)
if n_tri > 46000:
    breyta(o_heili, 'DECIMATE', ratio=46000 / n_tri)

# Litli heili: auka upplausn og móta fínar láréttar fellingar (folia)
o_litli = load_merged(heili_raw, ['litliheili'], 'litliheili', weld=0.002)
breyta(o_litli, 'SUBSURF', levels=1, render_levels=1)
me = o_litli.data
me.update()
for v in me.vertices:
    p = v.co
    # Láréttar fellingar sem sveigjast náttúrulega með hliðum litla heila
    phase = p.y * 86.0 + 2.4 * math.cos(p.x * 3.8) + 1.6 * noise.noise(p * 4.5)
    folia = 0.0068 * math.sin(phase) + 0.0024 * math.sin(phase * 2.0 + 0.7)
    # Minnka dýpt framan við brúna svo tengingin sé hrein
    front_fade = min(1.0, max(0.25, (-p.z - 0.02) * 3.0))
    v.co = p + v.normal * (folia * front_fade)
me.update()
n_tri = sum(len(p.vertices) - 2 for p in o_litli.data.polygons)
if n_tri > 18000:
    breyta(o_litli, 'DECIMATE', ratio=18000 / n_tri)

# Heilastofn (miðheili, brú, mænukylfa)
o_stofn = load_merged(heili_raw, ['midheili', 'bru', 'maenukylfa'], 'heilastofn', weld=0.0025)
breyta(o_stofn, 'SMOOTH', factor=0.28, iterations=2)
# Fínar þverrendur á brúnni (transverse pontine fibers) og örlítil skora á mænukylfu
me = o_stofn.data
for v in me.vertices:
    p = v.co
    y_body = p.y + OFFSET.y
    z_body = p.z + OFFSET.z
    if 6.50 <= y_body <= 6.82 and z_body > -0.14:
        # Brú: láréttir trefjaþræðir
        w = math.sin(y_body * 110.0 + noise.noise(p * 8.0) * 1.4)
        v.co += v.normal * (0.0022 * w)
    elif 6.14 <= y_body < 6.50 and z_body > -0.25:
        # Mænukylfa: fremri miðskora milli píramídanna
        fiss = math.exp(-((p.x / 0.018) ** 2))
        v.co -= v.normal * (0.009 * fiss)
me.update()
n_tri = sum(len(p.vertices) - 2 for p in o_stofn.data.polygons)
if n_tri > 11000:
    breyta(o_stofn, 'DECIMATE', ratio=11000 / n_tri)

# Heiladingull, undirstúka, heilaköngull + stilkur (infundibulum)
o_hormon_base = load_merged(heili_raw, ['undirstuka', 'heiladingull', 'heilakongull'], 'heiladingull_base', weld=0.0015)
stilkur = rofi(
    'stilkur',
    [shift((0.0, 6.91, 0.12)), shift((0.0, 6.86, 0.145)), shift((0.0, 6.81, 0.16))],
    lambda u: 0.016 * (1.0 - 0.25 * math.sin(u * math.pi)),
    hl=12, thettleiki=5,
)
o_hormon = sameina('heiladingull', [o_hormon_base, stilkur])
n_tri = sum(len(p.vertices) - 2 for p in o_hormon.data.polygons)
if n_tri > 5500:
    breyta(o_hormon, 'DECIMATE', ratio=5500 / n_tri)

# Sjóntaugar og sjónvíxl (BodyParts3D) + lyktarklumbur og helstu heilataugarætur
sjon_parts = [load_merged(sjon_raw, ['htaug', 'vtaug', 'vixl', 'vbraut', 'hbraut'], 'sjon_base', weld=0.0015)]

# Fínar skyn- og heilataugarætur: lyktarklumbur (CN I), þrenndartaug (CN V), heyrnar-/jafnvægistaug (CN VIII), flökkutaug (CN X)
cranial_tubes = []
for side in (-1.0, 1.0):
    # CN I: lyktarbraut og lyktarklumba undir ennisblaði
    cranial_tubes.append(rofi(
        'cn1',
        [shift((side * 0.055, 6.94, 0.18)), shift((side * 0.07, 6.91, 0.36)), shift((side * 0.068, 6.89, 0.54)), shift((side * 0.062, 6.88, 0.65))],
        lambda u: 0.011 + 0.014 * math.exp(-((u - 0.90) / 0.12) ** 2),
        hl=10, thettleiki=6,
    ))
    # CN V: þrenndartaug — stutt, þykk og náttúrulega sveigð út úr hlið brúarinnar
    cranial_tubes.append(rofi(
        'cn5',
        [shift((side * 0.15, 6.67, -0.06)), shift((side * 0.21, 6.66, 0.01)), shift((side * 0.25, 6.64, 0.08))],
        lambda u: 0.019 * (1.0 - 0.45 * u),
        hl=10, thettleiki=5,
    ))
    # CN VII / VIII: andlits- og jafnvægis-/heyrnartaug við mörk brúar og litla heila
    cranial_tubes.append(rofi(
        'cn8',
        [shift((side * 0.13, 6.53, -0.15)), shift((side * 0.22, 6.52, -0.11)), shift((side * 0.30, 6.51, -0.05))],
        lambda u: 0.014 * (1.0 - 0.42 * u),
        hl=10, thettleiki=5,
    ))
    # CN IX / X: fíngerðar rætur flökkutaugar við hlið mænukylfunnar (stuttar og hreinar)
    cranial_tubes.append(rofi(
        'cn10',
        [shift((side * 0.10, 6.42, -0.21)), shift((side * 0.16, 6.37, -0.19)), shift((side * 0.19, 6.30, -0.16))],
        lambda u: 0.011 * (1.0 - 0.50 * u),
        hl=8, thettleiki=5,
    ))

o_skyn = sameina('skyn', sjon_parts + cranial_tubes)
n_tri = sum(len(p.vertices) - 2 for p in o_skyn.data.polygons)
if n_tri > 10000:
    breyta(o_skyn, 'DECIMATE', ratio=10000 / n_tri)

# ---------- 2. Mænan: samfelld niður úr mænukylfunni eftir gongin.json ----------
gong = json.load(open('src/maena/gongin.json', 'r', encoding='utf-8'))
lidir = list(gong.values())

# Miðlína mænugangsins: byrjar nákvæmlega í miðju neðri enda mænukylfunnar (y=6.15, z=-0.32)
# og rennur hnökralaust yfir í hálssveigju, brjóstsveigju, lendarsveigju og spjaldbein.
LINA = [
    (6.32, -0.275),
    (6.22, -0.305),
    (6.14, -0.320),
    (6.05, -0.312),
    *[(y, z) for (y, z, _d) in lidir[1:]],  # frá c2 niður að l5
    (0.55, -0.46),
    (0.30, -0.58),
    (0.05, -0.72),
    (-0.20, -0.80),
    (-0.42, -0.78),
]

def gangz(y):
    if y >= LINA[0][0]:
        return LINA[0][1]
    for i in range(1, len(LINA)):
        if y >= LINA[i][0]:
            y0, z0 = LINA[i - 1]
            y1, z1 = LINA[i]
            t = max(0.0, min(1.0, (y - y1) / (y0 - y1)))
            # Smoothstep fyrir mjúka sveigju
            ts = t * t * (3.0 - 2.0 * t)
            return z1 + (z0 - z1) * ts
    return LINA[-1][1]

ENDI = 1.82  # Conus medullaris endar við L1–L2
FILUM_END = -0.32

def cord_radii(y):
    """Líffærafræðileg þykkt mænunnar: hálsstækkun (C4-T1), lendarstækkun (T11-L1) og keila (conus)."""
    if y < ENDI:
        # Filum terminale: fíngerður þráður niður í spjaldbein
        t = max(0.0, min(1.0, (y - FILUM_END) / (ENDI - FILUM_END)))
        r = 0.0085 + 0.011 * (t ** 1.6)
        return r, r * 0.92
    b = lambda c, s: math.exp(-(((y - c) / s) ** 2))
    # Mjúk samfelld tenging við neðri enda mænukylfunnar við y=6.14..6.25 án þreps
    medulla_blend = math.exp(-(((y - 6.18) / 0.14) ** 2))
    top_taper = 1.0 - 0.18 * max(0.0, (y - 6.17) / 0.10)
    conus = min(1.0, max(0.0, (y - ENDI) / 0.48))
    k = math.sqrt(conus)
    rx = ((0.056 + 0.022 * b(5.52, 0.44) + 0.016 * b(2.48, 0.34) + 0.014 * medulla_blend) * top_taper) * k + 0.014 * (1.0 - k)
    rz = ((0.045 + 0.008 * b(5.52, 0.44) + 0.010 * b(2.48, 0.34) + 0.019 * medulla_blend) * top_taper) * k + 0.013 * (1.0 - k)
    return rx, rz

def build_spinal_cord():
    H = 220
    V = 44
    y_top = 6.25
    y_bot = FILUM_END
    verts = []
    faces = []
    for j in range(H + 1):
        u = j / H
        # Þéttari hringir við conus medullaris
        y = y_top + (y_bot - y_top) * u
        rx, rz = cord_radii(y)
        zc = gangz(y)
        # Dýpt skoranna minnkar við filum terminale
        groove = min(1.0, max(0.0, (y - ENDI) / 0.35))
        for k in range(V):
            a = (k / V) * 2.0 * math.pi
            # a = 0 -> +z (framan), a = pi -> -z (aftan), a = pi/2 -> +x
            sx = math.sin(a)
            cz = math.cos(a)
            # Fremri miðskora (anterior median fissure) og aftari miðskora (posterior median sulcus)
            ant_fiss = 0.24 * groove * math.exp(-((a if a < math.pi else 2 * math.pi - a) / 0.13) ** 2)
            post_sulc = 0.10 * groove * math.exp(-((a - math.pi) / 0.11) ** 2)
            # Örlítil hliðarskora þar sem ræturnar ganga út
            lat_sulc = 0.035 * groove * (
                math.exp(-((abs(a - 0.72 * math.pi)) / 0.14) ** 2)
                + math.exp(-((abs(a - 1.28 * math.pi)) / 0.14) ** 2)
            )
            # Fín lífræn hreyfing eftir lengd
            org = 1.0 + 0.018 * math.sin(y * 9.0 + sx * 3.0) + 0.010 * math.cos(a * 6.0 + y * 5.0)
            scale = (1.0 - ant_fiss - post_sulc - lat_sulc) * org
            px = sx * rx * scale
            pz = zc + cz * rz * scale
            verts.append(shift((px, y, pz)))
    for j in range(H):
        for k in range(V):
            a = j * V + k
            b = j * V + (k + 1) % V
            c = (j + 1) * V + (k + 1) % V
            d = (j + 1) * V + k
            faces.append((a, d, c, b))
    # Loka endum
    top_c = len(verts)
    verts.append(shift((0.0, y_top, gangz(y_top))))
    bot_c = len(verts)
    verts.append(shift((0.0, y_bot, gangz(y_bot))))
    for k in range(V):
        faces.append((top_c, k, (k + 1) % V))
        faces.append((bot_c, H * V + (k + 1) % V, H * V + k))
    o = net('maena', verts, faces)
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data)
    bm.free()
    o.data.validate(verbose=False)
    for p in o.data.polygons:
        p.use_smooth = True
    return o

o_maena = build_spinal_cord()

# ---------- 3. Mænutaugar: 31 par af rótarþráðum, bakrótarhnoðum (DRG) og mænutagli ----------
BYRJA = [
    6.18, 6.04, 5.90, 5.76, 5.62, 5.48, 5.34, 5.21,  # C1-C8
    5.08, 4.90, 4.71, 4.52, 4.32, 4.12, 3.92, 3.72, 3.52, 3.33, 3.15, 2.98,  # T1-T12
    2.82, 2.70, 2.58, 2.47, 2.37,  # L1-L5
    2.27, 2.18, 2.10, 2.02, 1.94, 1.87, ENDI,  # S1-S5, Co1
]
def deildY(i):
    return 0.5 * (BYRJA[i] + BYRJA[i + 1])

def lidY(k):
    return lidir[k][0]

def utY(i):
    if i == 0:
        return 6.14
    if i <= 7:
        return 0.5 * (lidY(i - 1) + lidY(i))
    if i <= 23:
        return 0.5 * (lidY(i - 1) + lidY(i)) - 0.02
    if i == 24:
        return 0.66
    return [0.38, 0.20, 0.02, -0.14, -0.28, -0.36][i - 25]

def utX(i):
    if i <= 7:
        return 0.22
    if i <= 19:
        return 0.17
    if i <= 24:
        return 0.22
    return [0.22, 0.19, 0.16, 0.13, 0.09, 0.05][i - 25]

def build_spinal_nerves():
    nerve_objs = []
    drg_objs = []

    for i in range(31):
        y0 = deildY(i)
        y1 = utY(i)
        rx, rz = cord_radii(y0)
        x1 = utX(i)
        z0 = gangz(y0)
        z1 = gangz(y1) + (0.04 if i >= 25 else 0.025)
        dy = y0 - y1

        # Þykkt eftir svæði: armflækja (C5-T1) og lendar-/spjaldflækja (L3-S2) eru þykkari
        is_brachial = 4 <= i <= 8
        is_lumbar = 20 <= i <= 27
        r_root = 0.0155 if (is_brachial or is_lumbar) else (0.0085 if i >= 29 else 0.0115)

        for side in (-1.0, 1.0):
            # Bakrótarhnoð (DRG) staðsetning rétt við útgöngugatið
            drg_pos = Vector(shift((side * (x1 - 0.015), y1, z1 - 0.006)))

            # Tvær rótargreinar: bakrót (aftur) og framrót (framan) með fínum rótarþráðum næst mænunni
            for is_dorsal in (True, False):
                sign_z = -1.0 if is_dorsal else 1.0
                # 2 fíngerðir rótarþræðir sem koma saman í rótina (gefur ekta líffærafræðilega áferð)
                n_fil = 2 if i < 25 else 1
                for f_idx in range(n_fil):
                    yf_off = (f_idx - 0.5 * (n_fil - 1)) * (0.042 if i < 20 else 0.022)
                    yf = min(6.22, max(ENDI + 0.02, y0 + yf_off))
                    rxf, rzf = cord_radii(yf)
                    zf = gangz(yf)

                    pts = [shift((side * rxf * 0.80, yf, zf + sign_z * rzf * 0.72))]

                    # Mænutagl (cauda equina) þegar rótin fer langt niður frá lendarstækkun/keilu
                    if dy > 0.22:
                        # Fyrsti beygjupunktur við mænuna
                        pts.append(shift((side * (rxf * 1.15 + 0.018), yf - 0.08, zf + sign_z * (rzf * 0.75 + 0.01))))
                        n_mid = max(2, min(7, int(dy / 0.34)))
                        spread = 0.036 + 0.018 * ((i * 5 + f_idx) % 4) / 3.0
                        for m in range(1, n_mid):
                            t = m / n_mid
                            ym = y0 - dy * t
                            # Lífræn bylgja í mænutaglinu
                            wob_x = 0.012 * math.sin(i * 1.9 + m * 1.4 + f_idx)
                            wob_z = 0.012 * math.cos(i * 2.3 + m * 1.1)
                            xm = (spread * (0.7 + 0.6 * t) + wob_x) if ym < ENDI else (cord_radii(ym)[0] + 0.022 + 0.018 * t)
                            pts.append(shift((side * xm, ym, gangz(ym) + sign_z * 0.024 + wob_z)))
                    else:
                        pts.append(shift((side * (rxf + (x1 - rxf) * 0.45), 0.5 * (yf + y1), 0.5 * (zf + z1) + sign_z * 0.024)))

                    pts.append(shift((side * x1, y1, z1 + sign_z * 0.008)))

                    # Útgöngutaug út fyrir hnoðið (aðeins einu sinni á hvert par, á aðalþræði)
                    if not is_dorsal and f_idx == 0:
                        # Stuttar, tignarlegar greinar út: aðeins lengri við armflækju og lendarflækju
                        if is_brachial:
                            ext_x, ext_y, ext_z = 0.36 + 0.06 * math.sin((i - 4) * 0.8), -0.18, 0.06
                        elif is_lumbar:
                            ext_x, ext_y, ext_z = 0.34 + 0.05 * math.cos((i - 22) * 0.7), -0.26, 0.08
                        elif i >= 28:
                            ext_x, ext_y, ext_z = 0.12, -0.16, 0.06
                        else:
                            ext_x, ext_y, ext_z = 0.24, -0.10, 0.04
                        pts.append(shift((side * (x1 + ext_x * 0.52), y1 + ext_y * 0.48, z1 + ext_z * 0.5)))
                        pts.append(shift((side * (x1 + ext_x), y1 + ext_y, z1 + ext_z)))

                    r_use = r_root * (0.72 if n_fil > 1 else 0.92)
                    rad_fn = (lambda u, r0=r_use: r0 * (0.78 + 0.28 * math.sin(min(1.0, u * 1.4) * math.pi * 0.5)) * (1.0 - 0.38 * max(0.0, (u - 0.72) / 0.28)))
                    nerve_objs.append(rofi('rt', pts, rad_fn, hl=7, thettleiki=3))

            # Bakrótarhnoð (Dorsal Root Ganglion): sporöskjulaga bólga á bakrótinni
            bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=7, radius=1.0, location=drg_pos)
            g = C.object
            sx = r_root * 2.55
            sy = r_root * 1.75
            sz = r_root * 1.65
            # Snúa örlítið í stefnu taugarinnar og færa staðsetningu inn í netið
            g.scale = (sx, sy, sz)
            g.rotation_euler = (0.0, side * -0.15, side * (-0.35 if dy > 0.25 else -0.18))
            virkja(g)
            bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
            for p in g.data.polygons:
                p.use_smooth = True
            drg_objs.append(g)

    o_nerves = sameina('maenutaugar', nerve_objs)
    o_drg = sameina('taugahnod', drg_objs)
    return o_nerves, o_drg

o_maenutaugar, o_taugahnod = build_spinal_nerves()

# ---------- 4. Fínar yfirborðsæðar (pial vasculature + anterior spinal artery) ----------
def build_vessels():
    vessel_objs = []
    # 4a) Fremri mænuslagæð (anterior spinal artery) hlykkjast niður fremri miðskoru mænunnar
    asa_pts = []
    for j in range(65):
        u = j / 64.0
        y = 6.24 + (ENDI + 0.05 - 6.24) * u
        rx, rz = cord_radii(y)
        zc = gangz(y)
        # Hlykkjast mjúklega inni í fremri skoru
        wx = 0.007 * math.sin(y * 14.0) + 0.004 * math.cos(y * 27.0)
        asa_pts.append(shift((wx, y, zc + rz * 0.84)))
    vessel_objs.append(rofi('asa', asa_pts, lambda u: 0.0068 * (1.0 - 0.35 * u), hl=6, thettleiki=2))

    # Fínar pial greinar sem faðma mænuna að hliðunum
    for k in range(18):
        y = 5.95 - k * 0.225
        rx, rz = cord_radii(y)
        zc = gangz(y)
        side = 1.0 if k % 2 == 0 else -1.0
        branch = []
        for s in range(7):
            ang = side * (s / 6.0) * 1.45
            yy = y - 0.035 * s + 0.012 * math.sin(s * 2.1 + k)
            branch.append(shift((math.sin(ang) * rx * 1.01, yy, zc + math.cos(ang) * rz * 1.01)))
        vessel_objs.append(rofi('asab', branch, lambda u: 0.0038 * (1.0 - 0.55 * u), hl=5, thettleiki=2))

    # 4b) Pial yfirborðsæðar á stóra heila sem renna eftir skorum (Sylvian fissure o.fl.)
    bvh = BVHTree.FromPolygons([v.co for v in o_heili.data.vertices], [p.vertices for p in o_heili.data.polygons])

    def grow_cortex_vessel(start, direction, r0, steps, depth):
        pts = []
        p = Vector(start)
        d = Vector(direction).normalized()
        for step in range(steps):
            loc, nor, _, _ = bvh.find_nearest(p)
            if loc is None:
                break
            # Stöðva ef punktur hoppar skyndilega yfir djúpa skoru (kemur í veg fyrir brýr í lofti)
            if pts and (loc - pts[-1]).length > 0.042:
                break
            r_cur = r0 * (1.0 - 0.58 * (step / steps))
            # Leggja æðina þétt við pia mater
            pts.append(loc + nor * (r_cur * 0.12))
            d = (d - nor * d.dot(nor))
            if d.length < 1e-5:
                break
            d.normalize()
            jitter = (random.random() - 0.5) * 0.34
            d = (Matrix.Rotation(jitter, 3, nor) @ d).normalized()
            p = loc + d * 0.022
            if depth > 0 and step > 6 and step < steps - 8 and random.random() < 0.12:
                ang = random.choice((-1.0, 1.0)) * (0.42 + random.random() * 0.40)
                bd = (Matrix.Rotation(ang, 3, nor) @ d).normalized()
                grow_cortex_vessel(p, bd, r_cur * 0.72, int(steps * 0.58), depth - 1)
        if len(pts) >= 5:
            vessel_objs.append(rofi('cv', pts, lambda u, rr=r0: rr * (1.0 - 0.65 * u), hl=5, thettleiki=2))

    # Upphafsstaðir frá hliðarskoru (miðheilaslagæð) á báðum hvelum
    for side in (-1.0, 1.0):
        seeds = [
            (shift((side * 0.52, 7.04, 0.14)), (0.08 * side, 0.45, -0.88)),
            (shift((side * 0.54, 7.08, 0.08)), (0.12 * side, 0.85, 0.42)),
            (shift((side * 0.58, 7.12, -0.18)), (0.05 * side, 0.72, -0.68)),
            (shift((side * 0.50, 7.00, 0.26)), (0.10 * side, 0.58, 0.80)),
            (shift((side * 0.56, 6.95, -0.22)), (0.04 * side, -0.28, -0.92)),
            (shift((side * 0.36, 7.56, 0.25)), (0.35 * side, 0.25, -0.88)),
        ]
        for s_pt, s_dir in seeds:
            grow_cortex_vessel(s_pt, s_dir, 0.0042, 40, 2)

    o_v = sameina('aedar', vessel_objs)
    return o_v

o_aedar = build_vessels()

# ---------- 5. Reikna raunverulega Raycast Ambient Occlusion & vefjaliti (COLOR_0) ----------
# Búa til sameinað BVHTree af helstu hlutum svo skuggar myndist líka á mótum heila, litla heila og mænu!
all_v, all_f = [], []
for obj in (o_heili, o_litli, o_stofn, o_hormon, o_maena):
    base = len(all_v)
    all_v.extend(v.co.copy() for v in obj.data.vertices)
    for p in obj.data.polygons:
        vs = list(p.vertices)
        for k in range(1, len(vs) - 1):
            all_f.append((base + vs[0], base + vs[k], base + vs[k + 1]))
SCENE_BVH = BVHTree.FromPolygons(all_v, all_f)

# Fibonacci hálfkúlu-stefnur fyrir mjúka, jafna AO án suðs
def hemi_dirs(n=40):
    dirs = []
    ga = math.pi * (3.0 - math.sqrt(5.0))
    for i in range(n):
        z = (i + 0.5) / n  # 0..1 upp með normal
        r = math.sqrt(max(0.0, 1.0 - z * z))
        phi = i * ga
        dirs.append((math.cos(phi) * r, math.sin(phi) * r, z))
    return dirs

HEMI = hemi_dirs(44)

def compute_ao(obj, max_dist=0.22, eps=0.0035, power=1.35):
    me = obj.data
    me.update()
    n_verts = len(me.vertices)
    ao = np.ones(n_verts, dtype=np.float32)
    inv_n = 1.0 / len(HEMI)
    for idx, v in enumerate(me.vertices):
        nor = v.normal.normalized()
        # Orthonormal grunnur utan um normal
        up = Vector((0.0, 1.0, 0.0)) if abs(nor.y) < 0.9 else Vector((1.0, 0.0, 0.0))
        tan = up.cross(nor).normalized()
        bitan = nor.cross(tan)
        orig = v.co + nor * eps
        occ = 0.0
        for hx, hy, hz in HEMI:
            d = tan * hx + bitan * hy + nor * hz
            hit, _, _, dist = SCENE_BVH.ray_cast(orig, d, max_dist)
            if hit is not None:
                # Nálægari veggur (djúp skora) dekkir meira
                occ += (1.0 - dist / max_dist) ** 1.15
        val = max(0.0, min(1.0, 1.0 - occ * inv_n * 1.45))
        ao[idx] = val ** power
    # Eitt skref af jöfnun yfir nágrannapunkta til að fá silkimjúka skoruskugga
    adj = [[] for _ in range(n_verts)]
    for e in me.edges:
        a, b = e.vertices
        adj[a].append(b)
        adj[b].append(a)
    ao2 = ao.copy()
    for i in range(n_verts):
        if adj[i]:
            ao2[i] = 0.62 * ao[i] + 0.38 * (sum(ao[j] for j in adj[i]) / len(adj[i]))
    return ao2

def srgb_to_linear(c):
    return tuple(((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c)

def lerp3(a, b, t):
    t = max(0.0, min(1.0, t))
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)

def paint_object(obj, color_fn, ao=None):
    me = obj.data
    col_attr = me.color_attributes.new(name='Col', type='BYTE_COLOR', domain='CORNER')
    verts = me.vertices
    for poly in me.polygons:
        for loop_idx in poly.loop_indices:
            vi = me.loops[loop_idx].vertex_index
            v = verts[vi]
            a = float(ao[vi]) if ao is not None else 1.0
            r, g, b = color_fn(v.co, v.normal, a)
            # glTF BYTE_COLOR geymir línulegt RGB í Blender 4 color_attributes
            lr, lg, lb = srgb_to_linear((max(0.0, min(1.0, r)), max(0.0, min(1.0, g)), max(0.0, min(1.0, b))))
            col_attr.data[loop_idx].color = (lr, lg, lb, 1.0)
    me.color_attributes.active_color = col_attr

print('Reikna Raycast AO...')
ao_heili = compute_ao(o_heili, max_dist=0.20, power=1.25)
ao_litli = compute_ao(o_litli, max_dist=0.14, power=1.20)
ao_stofn = compute_ao(o_stofn, max_dist=0.18, power=1.15)
ao_hormon = compute_ao(o_hormon, max_dist=0.15, power=1.10)
ao_maena = compute_ao(o_maena, max_dist=0.14, power=1.15)

# Líffærafræðileg, raunveruleg vefjalitun (ekki pastell-diagramm!)
# 1) Stóri heili: hlýr ljósbleik-drappaður heilabörkur á kollum, djúp rauðbrún æðalitun í skorum
C_CORTEX_TOP = (0.87, 0.72, 0.67)
C_CORTEX_MID = (0.76, 0.53, 0.49)
C_CORTEX_SULC = (0.38, 0.14, 0.15)
def col_heili(p, n, a):
    m = 0.5 + 0.5 * noise.noise(p * 3.8)
    micro = 0.5 + 0.5 * noise.noise(p * 14.0 + Vector((4.1, 2.3, 1.7)))
    # Mjúk litbrigði í yfirborðsvef
    top = lerp3(C_CORTEX_TOP, (0.91, 0.76, 0.71), m * 0.6)
    base = lerp3(C_CORTEX_SULC, C_CORTEX_MID, min(1.0, a * 1.55))
    c = lerp3(base, top, max(0.0, (a - 0.36) / 0.64))
    # Örlítil æðahlýja og lífrænn breytileiki
    c = lerp3(c, (c[0] * 0.94, c[1] * 0.87, c[2] * 0.86), micro * 0.22)
    return c

# 2) Litli heili: hlýrri rósabrúnn með dökkum skorum milli folia-fellinga
C_CER_TOP = (0.82, 0.62, 0.57)
C_CER_GROOVE = (0.43, 0.20, 0.20)
def col_litli(p, n, a):
    phase = p.y * 86.0 + 2.4 * math.cos(p.x * 3.8) + 1.6 * noise.noise(p * 4.5)
    f = 0.5 + 0.5 * math.sin(phase)  # 0 í skoru, 1 á hrygg
    t = a * (0.42 + 0.58 * (f ** 0.8))
    return lerp3(C_CER_GROOVE, C_CER_TOP, t)

# 3) Heilastofn: perlukenndur hvítur mýelínvefur (hlýr fílabeinslitur), hlýrri við mótin
C_WHITE_TOP = (0.91, 0.85, 0.76)
C_WHITE_DEEP = (0.62, 0.50, 0.44)
def col_stofn(p, n, a):
    m = 0.5 + 0.5 * noise.noise(p * 5.2)
    y_body = p.y + OFFSET.y
    # Hlýrri bleikur blær efst í miðheila
    top = lerp3(C_WHITE_TOP, (0.88, 0.77, 0.70), max(0.0, min(1.0, (y_body - 6.65) / 0.30)) * 0.45)
    c = lerp3(C_WHITE_DEEP, top, 0.22 + 0.78 * a)
    return lerp3(c, (c[0] * 0.95, c[1] * 0.93, c[2] * 0.90), m * 0.18)

# 4) Mæna: samfelldur perlukenndur fílabeinslitur (hvíta efnið að utan), hlý dekkri skora að framan
C_CORD_TOP = (0.92, 0.87, 0.78)
C_CORD_FISS = (0.58, 0.44, 0.39)
def col_maena(p, n, a):
    y_body = p.y + OFFSET.y
    # Dýpka fremri miðskoruna og aftari skoruna sjónrænt líka
    fiss = math.exp(-((p.x / 0.022) ** 2)) * (1.0 if p.z > -0.05 else 0.45) * min(1.0, max(0.0, (y_body - ENDI) / 0.4))
    m = 0.5 + 0.5 * noise.noise(p * 6.0)
    t = max(0.0, min(1.0, (0.25 + 0.75 * a) * (1.0 - 0.42 * fiss)))
    c = lerp3(C_CORD_FISS, C_CORD_TOP, t)
    return lerp3(c, (c[0] * 0.96, c[1] * 0.93, c[2] * 0.89), m * 0.16)

# 5) Mænutaugar og skyn/heilataugar: silkimjúkur ljósgulur/fílabeins mýelínlitur
C_NERVE_HI = (0.93, 0.87, 0.73)
C_NERVE_LO = (0.70, 0.59, 0.45)
def col_taug(p, n, a):
    m = 0.5 + 0.5 * noise.noise(p * 9.0)
    # Örlítil dýpt nálægt miðlínu (þar sem þræðir liggja þétt saman í mænutagli)
    prox = min(1.0, abs(p.x) / 0.18)
    t = 0.42 + 0.45 * prox + 0.13 * m
    return lerp3(C_NERVE_LO, C_NERVE_HI, t)

# 6) Bakrótarhnoð (DRG): hlýrri ferskju-gulbrúnn tónn (frumubolir = grátt efni)
def col_drg(p, n, a):
    m = 0.5 + 0.5 * noise.noise(p * 16.0)
    return lerp3((0.76, 0.56, 0.43), (0.90, 0.73, 0.58), 0.35 + 0.65 * m)

# 7) Heiladingull & undirstúka: hlýr rósrauður kirtilvefur
def col_hormon(p, n, a):
    m = 0.5 + 0.5 * noise.noise(p * 12.0)
    return lerp3((0.55, 0.25, 0.26), (0.88, 0.58, 0.55), (0.3 + 0.7 * a) * (0.85 + 0.15 * m))

# 8) Æðar (pia mater): mjúk vínrauð æðalitun sem fellur náttúrulega inn í skoruvefinn
def col_aedar(p, n, a):
    m = 0.5 + 0.5 * noise.noise(p * 14.0)
    return lerp3((0.50, 0.14, 0.16), (0.68, 0.22, 0.24), m)

paint_object(o_heili, col_heili, ao_heili)
paint_object(o_litli, col_litli, ao_litli)
paint_object(o_stofn, col_stofn, ao_stofn)
paint_object(o_hormon, col_hormon, ao_hormon)
paint_object(o_maena, col_maena, ao_maena)
paint_object(o_maenutaugar, col_taug)
paint_object(o_taugahnod, col_drg)
paint_object(o_skyn, col_taug)
paint_object(o_aedar, col_aedar)

# Staðfesta slétta skuggun og hreina útgáfu
for o in D.objects:
    if o.type == 'MESH':
        o.data.validate(verbose=False)
        for p in o.data.polygons:
            p.use_smooth = True

out_path = os.path.join(ut, 'heilamaena.glb')
bpy.ops.export_scene.gltf(
    filepath=out_path,
    export_format='GLB',
    export_yup=False,
    export_materials='NONE',
    export_texcoords=False,
    export_attributes=True,
    export_vertex_color='ACTIVE',
    export_copyright='BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt: heili og sjóntaugar úr BodyParts3D; mæna, mænutaugar, heilataugar og æðar mótaðar í Blender)',
)

print('BUID heilamaena.glb', f'{os.path.getsize(out_path) / 1e6:.2f} MB')
for o in D.objects:
    if o.type == 'MESH':
        xs = [v.co.x for v in o.data.vertices]
        ys = [v.co.y for v in o.data.vertices]
        zs = [v.co.z for v in o.data.vertices]
        tris = sum(len(p.vertices) - 2 for p in o.data.polygons)
        print(f'  {o.name:14s} tri={tris:6d}  x={min(xs):+.2f}..{max(xs):+.2f}  y={min(ys):+.2f}..{max(ys):+.2f}  z={min(zs):+.2f}..{max(zs):+.2f}')
