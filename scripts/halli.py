# Halli legs og legganga í líkamanum. Sama fall er í src/aexlun/halli.ts og tölurnar verða að vera eins.
# Leggöng 90°, 72° og 41° miðað við lárétt (Luo o.fl. 2016), leghálsinn um 80° fram miðað við þau (Appelbaum o.fl. 2022)
# og bolurinn beygður innan við 150° miðað við leghálsinn (Xholli o.fl. 2024).
import numpy as np
HALLI = [(-14.8, 0), (-12.5, -2), (-11, -14), (-9.2, -32), (-8.4, -35), (-7.4, 0), (-6.4, 33), (-5.4, 53), (-4.2, 65), (-2.6, 76)]
N, Y0, Y1 = 640, -14.8, -1.1
YT = np.linspace(Y0, Y1, N + 1); _a = np.interp(YT, *zip(*HALLI)); _p = np.pad(_a, 24, mode='edge'); TH = np.radians(np.convolve(_p, np.ones(49) / 49, 'valid'))
def tafla(k):
    t = TH * k; d = (Y1 - Y0) / N; c = np.zeros((N + 1, 2))
    for i in range(N): m = (t[i] + t[i + 1]) / 2; c[i + 1] = c[i] + d * np.array([np.cos(m), np.sin(m)])
    return t, c + [Y0, 0]
stig = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
STOKKHALLI, AEDAHALLI = np.radians(-20), np.radians(-25)
def beygja(P, k=1.):
    """P er n x 3 í beinu hnitunum. Skilar sömu punktum í líkamsstöðu."""
    P = np.asarray(P, float); t, c = tafla(k); x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]
    w = stig(3.1, 3.9, x) * (1 - stig(-2.4, -2., y)); s = np.clip(y, Y0, Y1); s = s + (np.minimum(s, -5.3) - s) * w
    a = np.maximum(stig(2.5, 3.4, x) * stig(-2.4, -2., y), stig(.45, .8, y)); s = s + (Y1 - s) * a
    h = np.interp(s, YT, t); h = h + (AEDAHALLI * k - h) * w; h = h + (STOKKHALLI * k - h) * a; cy, cz = np.interp(s, YT, c[:, 0]), np.interp(s, YT, c[:, 1]); d = y - s
    return np.stack([P[:, 0], cy + d * np.cos(h) - z * np.sin(h), cz + d * np.sin(h) + z * np.cos(h)], 1)
