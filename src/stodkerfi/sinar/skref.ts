import { mjuk } from '../../svid/Leiksvid'
import { HREYFINGAR } from '../vodvar/hreyfingar'
import { LENGD, stada, type Limir } from '../vodvar/likan'

export type Hradi = 'ganga' | 'skokk' | 'hlaup'
/** Mælingar á hásin ellefu manns: lengd skrefs (s), hluti þess á jörðu, mesta lenging (%), kraftur miðað við líkamsþyngd og orka sem skilar sér (J). */
export const HRADAR: Record<Hradi, { n: string; T: number; st: number; e: number; F: number; J: number }> = {
  ganga: { n: 'Ganga', T: 1.04, st: 0.58, e: 4.0, F: 2.7, J: 7.8 }, skokk: { n: 'Skokk', T: 0.766, st: 0.43, e: 4.5, F: 3.2, J: 9.5 }, hlaup: { n: 'Hlaup', T: 0.702, st: 0.4, e: 4.9, F: 3.5, J: 11.3 },
}
/** Orkan í sininni yfir skrefið, 0–1. Einfaldaður ferill. */
export function orka(h: Hradi, u: number) { const p = (((u % 1) + 1) % 1) / HRADAR[h].st, topp = h === 'ganga' ? 0.8 : 0.55; if (p >= 1) return 0; return (p < topp ? mjuk(0, topp, p) ** (h === 'ganga' ? 1.7 : 1.1) : 1 - mjuk(topp, 1, p)) }
/** Kraftur sem hlutfall af hámarki. Orka gorms vex með krafti í öðru veldi. */
export const spenna = (h: Hradi, u: number) => Math.sqrt(orka(h, u))

const HL = HREYFINGAR.find((h) => h.id === 'ganga')!.lyk, ut = new Float32Array(LENGD)
// Hlaup: mjöðm, hné, ökkli og tær á átta stöðum. Fóturinn fer af jörðu við 0,4.
const P = [0, 0.2, 0.4, 0.52, 0.68, 0.84, 1], M = [26, 14, -14, -6, 34, 40, 26], K = [14, 38, 14, 62, 92, 34, 14], O = [0, -17, 24, 12, 0, -4, 0], T = [0, 0, 20, 4, 0, 4, 0]
const les = (A: number[], u: number) => { const x = ((u % 1) + 1) % 1; let i = 0; while (P[i + 1] < x) i++; const k = (x - P[i]) / (P[i + 1] - P[i]); return A[i] + (A[i + 1] - A[i]) * (k * 0.35 + mjuk(0, 1, k) * 0.65) }
export function stelling(h: Hradi, u: number): Float32Array {
  if (h === 'ganga') { const n = HL.length - 1, x = (((u % 1) + 1) % 1) * n, i = Math.min(n - 1, Math.floor(x)), k = x - i, a = HL[i].s, b = HL[i + 1].s; for (let j = 0; j < LENGD; j++) ut[j] = a[j] + (b[j] - a[j]) * k; return ut }
  const m = h === 'hlaup' ? 1 : 0.8, st = HRADAR[h].st, x = ((u % 1) + 1) % 1
  const fotur = (v: number): Limir => { const w = v % 1, y = w < st ? (w / st) * 0.4 : 0.4 + ((w - st) / (1 - st)) * 0.6; return { mx: -les(M, y) * m, hne: 14 + (les(K, y) - 14) * m, okkli: les(O, y), ta: les(T, y), ox: les(M, v + 0.5) * -1.1 * m - 6, olnb: 92, velta: 84, fi: 42, kj: 52, oz: 9 } }
  // Báðir fætur eru á lofti í lok hvers hálfs skrefs.
  const f = x % 0.5, loft = f > st - 0.0 ? Math.sin(((f - st) / (0.5 - st)) * Math.PI) : 0, c = Math.cos(u * 6.283)
  return stada({ rot: [6, 8 * c, 0], bak: [4, -15 * c, 0], hofud: [-6, 6 * c, 0], laust: 3, upp: Math.max(0, loft) * 0.42 * m, v: fotur(x), h: fotur(x + 0.5) })
}
