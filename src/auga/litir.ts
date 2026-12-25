import * as THREE from 'three'

export type Keila = 'raud' | 'graen' | 'bla'
/** Svörun keilanna eftir bylgjulengd í nm, lesin af ferlunum í Guyton (hámörk 570, 535 og 445). */
const F: Record<Keila, [number, number][]> = {
  raud: [[400, 0], [455, 0], [480, 12], [505, 31], [530, 58], [552, 83], [570, 100], [580, 99], [600, 83], [625, 48], [650, 18], [675, 4], [700, 0]],
  graen: [[400, 0], [450, 0], [470, 14], [490, 42], [505, 67], [520, 92], [535, 100], [552, 83], [565, 64], [580, 42], [600, 17], [620, 5], [645, 0], [700, 0]],
  bla: [[400, 38], [420, 74], [435, 97], [445, 100], [450, 97], [470, 82], [490, 56], [505, 36], [520, 14], [540, 2], [555, 0], [700, 0]],
}
/** Mjúkur ferill í gegnum punktana (einhalla Hermite). */
export function svorun(k: Keila, nm: number) {
  const p = F[k]; if (nm <= p[0][0]) return p[0][1]; const n = p.length; if (nm >= p[n - 1][0]) return p[n - 1][1]
  let i = 1; while (p[i][0] < nm) i++
  const h = (a: number) => (p[a + 1][1] - p[a][1]) / (p[a + 1][0] - p[a][0]), m = (a: number) => { if (a <= 0 || a >= n - 1) return 0; const x = h(a - 1), y = h(a); return x * y <= 0 ? 0 : (2 * x * y) / (x + y) }
  const [x0, y0] = p[i - 1], [x1, y1] = p[i], d = x1 - x0, t = (nm - x0) / d, t2 = t * t, t3 = t2 * t
  return Math.max(0, (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * d * m(i - 1) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * d * m(i))
}
/** Skjálitur sem líkist litrófslitnum. Skjár getur aldrei sýnt hann alveg réttan. */
export function rofslitur(nm: number, c = new THREE.Color()) {
  const [r, g, b] = nm < 440 ? [(440 - nm) / 50, 0, 1] : nm < 490 ? [0, (nm - 440) / 50, 1] : nm < 510 ? [0, 1, (510 - nm) / 20] : nm < 580 ? [(nm - 510) / 70, 1, 0] : nm < 645 ? [1, (645 - nm) / 65, 0] : [1, 0, 0], f = nm < 420 ? 0.45 + (0.55 * (nm - 400)) / 20 : nm > 660 ? 0.45 + (0.55 * (700 - nm)) / 40 : 1
  return c.setRGB(Math.min(1, r) * f, g * f, b * f, THREE.SRGBColorSpace)
}
export type Sjon = 'oll' | 'an-raudra' | 'an-graenna'
/* RGB í svörun keilanna þriggja og aftur til baka, eftir Viénot, Brettel og Mollon (1999). */
const A = new THREE.Matrix3().set(17.8824, 43.5161, 4.11935, 3.45565, 27.1554, 3.86714, 0.0299566, 0.184309, 1.46709), AI = A.clone().invert(), v = new THREE.Vector3()
/** Breytir lit í það sem sá sér sem vantar eina gerð keilna. Hvítur helst hvítur. */
export function littapa(c: THREE.Color, s: Sjon) {
  if (s === 'oll') return c
  v.set(c.r, c.g, c.b).applyMatrix3(A); if (s === 'an-raudra') v.x = 2.02344 * v.y - 2.52581 * v.z; else v.y = 0.494207 * v.x + 1.24827 * v.z
  v.applyMatrix3(AI); const f = (x: number) => Math.min(1, Math.max(0, x)); return c.setRGB(f(v.x), f(v.y), f(v.z))
}
