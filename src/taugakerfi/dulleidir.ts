import { kedja, maena, TAUGALEIDIR } from './flottaleidir'
import type { P3 } from './flottmot'
import type { Org } from './dulherma'

/** Taugaleiðirnar í líffærin tíu. Drif kemur úr mænunni um hnoð við hrygginn, sef úr heilastofninum eða spjaldhlutanum. */
const KYLFA: P3 = [0.06, 6.5, -0.12], CEL: P3 = [0.08, 2.5, 0.12]
const flokku = (h: number): P3[] => [[h * 0.08, 6.48, -0.1], [h * 0.26, 5.9, 0.06], [h * 0.24, 5.1, 0.1]], nidur = (h: number): P3[] => [...flokku(h), [h * 0.16, 4.3, -0.02], [h * 0.12, 3.4, 0.1]]
const haus = (h: number, y: number): P3[] => [maena(y), kedja(y, h), kedja(5, h), kedja(5.5, h)], T = (k: keyof typeof TAUGALEIDIR) => TAUGALEIDIR[k].map((x) => x.p), par = (f: (h: number) => P3[]) => [1, -1].map(f)
export const LEIDIR: Record<Org, { drif: P3[][]; sef: P3[][] }> = {
  auga: { drif: par((h) => [...haus(h, 4.5), [h * 0.42, 6.1, 0], [h * 0.4, 6.55, 0.4], [h * 0.34, 6.66, 0.58]]), sef: par((h) => [[h * 0.05, 6.66, -0.04], [h * 0.18, 6.72, 0.3], [h * 0.32, 6.7, 0.6]]) },
  munnvatn: { drif: par((h) => [...haus(h, 4.4), [h * 0.42, 5.95, 0], [h * 0.5, 6.15, 0.2]]), sef: par((h) => [[h * 0.06, 6.52, -0.08], [h * 0.34, 6.45, 0.05], [h * 0.5, 6.2, 0.26]]) },
  hjarta: { drif: T('hjarta'), sef: [[...flokku(1), [0.27, 4.6, 0.16], [0.2, 4.05, 0.4]], [...flokku(-1), [-0.12, 4.6, 0.16], [0.04, 4.1, 0.34]]] },
  berkjur: { drif: T('berkjur'), sef: par((h) => [...flokku(h), [h * 0.34, 4.35, 0.04], [h * 0.7, 3.75, 0.08]]) },
  lifur: { drif: T('lifur'), sef: [[...nidur(-1), [-0.2, 2.95, 0.3], [-0.6, 2.75, 0.48]]] },
  magi: { drif: [...T('melting'), ...T('aedar')], sef: [[...nidur(1), [0.3, 2.85, 0.35], [0.5, 2.4, 0.6]], [...nidur(-1), [0, 2.4, 0.3], [-0.15, 1.5, 0.45], [-0.3, 0.9, 0.6]]] },
  bris: { drif: [[maena(3.1), kedja(3, 1), CEL, [0.14, 2.05, 0.3]]], sef: [[...nidur(1), [0.2, 2.6, 0.25], [0.16, 2.05, 0.34]]] },
  bladra: { drif: [[maena(2.1), kedja(2, 1), [0.12, 1.2, 0.05], [0.1, 0.6, 0.02], [0.06, 0.12, 0.16]]], sef: [[maena(1.3), maena(0.6), [0.2, 0.15, -0.42], [0.08, 0, 0.05]]] },
  merg: { drif: T('mergur'), sef: [] },
  sviti: { drif: par((h) => [maena(4.4), kedja(4.5, h), [h * 0.75, 4.85, -0.12], [h * 1.35, 4.6, 0.1], [h * 1.55, 4.1, 0.25]]), sef: [] },
}
export { KYLFA }
