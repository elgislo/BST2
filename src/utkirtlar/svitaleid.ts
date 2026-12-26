// Miðlína svitakirtilsins. Bæði líkanið (scripts/build-svitakirtill.mjs) og agnirnar á síðunni fylgja henni.
export type V3 = [number, number, number]
/** Yfirborð húðarinnar og neðri brún yfirhúðar. */
export const YFIRB = 7.1, NEDRIB = 5.5
export const yfirbord = (x: number, z: number) => YFIRB + 0.06 * Math.sin(x * 1.7 + z) + 0.05 * Math.cos(z * 2.1 + x * 0.6)
export const nedribrun = (x: number, z: number) => NEDRIB + 0.24 * Math.cos((2 * Math.PI * (x - 0.9)) / 1.8) * Math.cos((2 * Math.PI * z) / 2.1)
const aflaga = ([x, y, z]: V3): V3 => [x + 0.16 * Math.sin(y * 1.5 + z * 0.8), y + 0.14 * Math.sin(x * 1.3 + z * 1.1), z + 0.12 * Math.sin(y * 1.2 + x)]
const t2 = Math.PI * 2
function smida(): { p: V3[]; hnykill: number } {
  const p: V3[] = [], bl = (a: number, b: number, t: number) => { const k = Math.min(1, Math.max(0, t)); return a + (b - a) * k * k * (3 - 2 * k) }
  // Lokaði endinn: innri gormur niður, síðan út og ytri gormur upp.
  for (let i = 0; i <= 56; i++) { const w = (i / 20) * t2; p.push(aflaga([0.7 * Math.cos(w), 1.1 - (i / 56) * 3.7, 0.7 * Math.sin(w)])) }
  const w0 = 2.8 * t2
  for (let i = 1; i <= 90; i++) { const u = i / 90, w = w0 + u * 3.7 * t2, r = bl(0.7, 2.05, u * 4.6) * (1 - 0.1 * bl(0, 1, (u - 0.75) * 4)); p.push(aflaga([r * Math.cos(w), -2.6 - 0.75 * Math.sin(Math.PI * Math.min(1, u * 4.6)) * (u < 0.22 ? 1 : 0) + u * 4.85, r * Math.sin(w)])) }
  const hnykill = p.length, e = p[p.length - 1]
  // Gangurinn: inn að miðju, upp og snúningur í gegnum yfirhúðina.
  for (let i = 1; i <= 34; i++) { const u = i / 34, y = e[1] + 0.55 * Math.sin(Math.min(1, u * 5) * Math.PI / 2) + u * (NEDRIB - e[1] - 0.55); p.push([bl(e[0], 0.14 * Math.sin(y * 1.6), u * 3.4), y, bl(e[2], 0, u * 3.4)]) }
  const s = p[p.length - 1]
  for (let i = 1; i <= 24; i++) { const u = i / 24, w = u * 1.6 * t2; p.push([s[0] * (1 - u) + 0.13 * Math.sin(w), NEDRIB + u * (YFIRB + 0.05 - NEDRIB), 0.1 * (1 - Math.cos(w))]) }
  return { p, hnykill }
}
const S = smida()
export const LEID = S.p
const L = LEID.map(() => 0); for (let i = 1; i < LEID.length; i++) L[i] = L[i - 1] + Math.hypot(...LEID[i].map((v, k) => v - LEID[i - 1][k]) as V3)
export const LENGD = L[L.length - 1]
/** Hlutfall lengdar þar sem hnykillinn endar og gangurinn tekur við, og þar sem hann fer inn í yfirhúðina. */
export const U_GANGUR = L[S.hnykill - 1] / LENGD, U_HUD = L[LEID.length - 25] / LENGD, U_OPNAST = 0.3
export const HLUTFALL = L.map((x) => x / LENGD)
/** Ytri og innri geisli rörsins á hverjum stað. */
export const ytri = (u: number) => (u < U_GANGUR ? 0.58 : 0.58 - 0.02 * Math.min(1, (u - U_GANGUR) * 20))
export const innri = (u: number) => (u < U_GANGUR ? 0.31 : 0.3)
