# Frumurnar sex við sínusinn í lifrinni. blender -b -P scripts/build-lifrarfrumur.py -- <úttaksmappa>
# Mótað frá grunni eftir lýsingu í Guyton bls. 837 og Goldfrank bls. 327. Sínusinn liggur eftir x og er opinn að framan.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mota; from mota import *
ut = sys.argv[sys.argv.index('--') + 1]; hreint(); D, C = bpy.data, bpy.context; random.seed(4)
N3 = lambda X, Y, Z, t, a: a * (np.sin(X * t + 1.3 * np.sin(Y * t * .7)) * np.sin(Y * t * 1.1 + .8) * np.sin(Z * t * .9 + 2.1))
# Æðaþelið: þunn slanga með götum í þyrpingum. Framhliðin er opin.
R, LG = 1.12, 6.4; GOT = []
for k in range(34):
    x0, w0 = -LG + .35 + (k + random.random() * .5) * (2 * LG - .7) / 34, random.uniform(.75, 5.5)
    for _ in range(random.randint(5, 9)): GOT.append((x0 + random.gauss(0, .19), w0 + random.gauss(0, .17), random.uniform(.035, .066)))
def thel(X, Y, Z):
    r = np.sqrt(Y * Y + Z * Z); R1 = R + .045 * np.sin(X * 1.7) + .03 * np.sin(X * 4.1 + 1); d = np.abs(r - R1) - .042
    w = np.arctan2(Y, Z) % (2 * np.pi)
    for x, a, q in GOT:
        dw = (w - a + np.pi) % (2 * np.pi) - np.pi; g = np.sqrt((X - x) ** 2 + (dw * r) ** 2) - q; d = smax(d, -g, .03)
    d = smax(d, Z - .42 - .05 * np.sin(X * 2.3), .05); return smax(d, np.abs(X) - LG, .04)
svid('thel', thel, (-LG - .1, -1.3, -1.3), (LG + .1, 1.3, .62), .036, 46000)
# Lifrarfruma: hol skel, opin að framan, með örtotum á hliðinni sem snýr að sínusnum (-y) og gallrennu efst (+y).
TOT = [(random.uniform(-.92, .92), random.uniform(-.9, .5), random.uniform(.1, .24)) for _ in range(120)]
def kassi(X, Y, Z, a, b, c, r):
    x, y, z = np.abs(X) - a + r, np.abs(Y) - b + r, np.abs(Z) - c + r; return np.sqrt(np.maximum(x, 0) ** 2 + np.maximum(y, 0) ** 2 + np.maximum(z, 0) ** 2) + np.minimum(np.maximum(np.maximum(x, y), z), 0) - r
def hep(X, Y, Z):
    y = kassi(X, Y, Z, 1.03, .98, 1.05, .3) + N3(X, Y, Z, 3.1, .03); y = smax(y, -(np.sqrt((Y - 1.02) ** 2 + X ** 2 * .0 + (Z + .1) ** 2) - .17), .06)
    for x, z, h in TOT: y = smin(y, np.maximum(np.sqrt((X - x) ** 2 + (Z - z) ** 2) - .036, np.maximum(-.9 - Y - h * .9 - .02, Y + .85)), .04)
    y = smax(y, -(kassi(X, Y, Z, .955, .9, .97, .26)), .02); return smax(y, Z - .5, .03)
svid('hepat', hep, (-1.2, -1.3, -1.2), (1.2, 1.12, .6), .03, 15000)
# Sama fruma heil og smá fyrir blaðkuna.
svid('hepatsma', lambda X, Y, Z: kassi(X, Y, Z, 1, 1, 1, .42) + N3(X, Y, Z, 3.3, .07), (-1.2,) * 3, (1.2,) * 3, .1, 190)
# Kupffer-fruma: stjörnulaga átfruma sem situr innan á þelinu og teygir arma í blóðið.
A = [(0, 0, 0, .34), (.2, .06, .05, .27), (-.2, .02, .08, .28), (.05, .2, .02, .24)]
for k in range(11):
    w = k / 11 * 6.283 + random.random() * .4; l = random.uniform(.62, 1.05); u = random.uniform(-.1, .5); p = Vector((0, 0, 0)); d = Vector((math.cos(w), .1 + u * .5, math.sin(w) * .8)).normalized()
    for j in range(10): p = p + d * l / 10; d = (d + Vector([random.gauss(0, .13) for _ in '123'])).normalized(); A.append((*p, L(.17, .055, j / 9)))
bolti('kupffer', A, upplausn=.24, hryf=[(.016, 6), (.008, 15)], hyrn=9000)
# Ito-fruma: liggur utan á þelinu með langa arma sem faðma það.
A = [(x, 1.36 + .02 * math.cos(x * 6), 0, .25 - abs(x) * .12) for x in (-.5, -.35, -.2, 0, .2, .35, .5)]
for x0, sn in ((-.55, -1), (-.2, -1), (.3, -1), (-.45, 1), (.05, 1), (.55, 1)):
    x = x0
    for j in range(26): w = j / 25 * 2.1; x += random.gauss(0, .012) + (.028 if x0 > 0 else -.028); A.append((x, 1.3 * math.cos(w), 1.3 * math.sin(w) * sn if sn < 0 else 1.3 * math.sin(min(w, .42)) , L(.13, .05, j / 25)))
for s in (-1, 1):
    for j in range(22): A.append((s * (.5 + j * .06), 1.33 + .03 * math.sin(j * .7), .05 * math.sin(j * .5), L(.17, .05, j / 21)))
bolti('ito', A, upplausn=.24, hryf=[(.01, 7)], hyrn=9000)
# Pit-fruma (náttúruleg drápsfruma): hnöttótt með stuttum totum.
A = [(0, 0, 0, .42)]
for k in range(26): y = 1 - 2 * (k + .5) / 26; r = math.sqrt(1 - y * y); w = k * 2.39996; A += [(math.cos(w) * r * q, y * q, math.sin(w) * r * q, e) for q, e in ((.36, .1), (.43, .07))]
bolti('pit', A, upplausn=.22, hryf=[(.01, 9)], hyrn=5000)
vista(ut + '/lifrarfrumur.glb')
