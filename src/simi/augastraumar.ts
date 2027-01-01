import { BL, KEILUR, YO } from '../auga/Litirnir'
import { HAED, NG, NODE, senux } from '../auga/Fokus'
import { aSjonu } from '../auga/Auga'
import { AUGA, HORN_X, MM } from '../auga/form'
import { KV } from '../auga/hlutar'
import { F } from '../auga/Likon'
import { rofslitur, svorun } from '../auga/litir'
import { stilla } from '../auga/ljosfraedi'
import { HAEKK, thvermal, VIDBRAGDSLEID } from '../auga/Ljosop'
import { BLA, BRAUTARKVARDI, BRAUTARMIDJA, brautarstopp, GUL, type Stadur } from '../auga/Sjonbrautin'
import { dyfi, HIMNUBREIDD, ryma } from '../auga/Sjonhimnan'
import { HORFT } from '../auga/Vodvar'
import { VIDNAM, VOKVALEID } from '../auga/Vokvi'
import type { Straumur } from '../svid/Agnahjupur'

/** Hvað agnirnar sýna á hverju spjaldi í Auganu: ljós, vökva, jónir eða taugaboð. Leiðirnar eru þær sömu og í senunum sjálfum. */
const LJOS = '#ffe08a', BOD = '#b79bff'
const TAUG = [[0.03, 0.028, -0.135], [0.067, 0.048, -0.199], [0.111, 0.075, -0.251], [0.133, 0.095, -0.284], [0.182, 0.123, -0.337], [0.217, 0.154, -0.378], [0.259, 0.192, -0.42], [0.27, 0.215, -0.49]].map((p) => p.map((x) => x * KV))

/** Ljósið kemur inn um sjáaldrið og boðin fara út eftir sjóntauginni. */
export const heiltAuga = (): Straumur[] => [
  { p: [[0, 0, 11, 1.5], [0, 0, 5, 1.2], [0, 0, 2.6, 0.5]], beint: true, litur: LJOS, d: [0.9, 0.9, 0.2], hradi: 0.32, hluti: 1.2 },
  { p: TAUG, litur: BOD, d: 0.62, utan: true, hradi: 0.38, hluti: 1, staerd: 1.2 },
]
/** Sömu geislar og í senunni, reiknaðir við kyrrstöðu. */
export function geislar(a: { v: number; e?: number; g?: number; hamark: number }, gler = false): Straumur[] {
  const g = gler ? a.g ?? 0 : 0, r = stilla({ e: a.e, g, v: a.v, hamark: a.hamark }), x0 = senux(a.v, gler), xl = -7.9 * MM, op = (2.3 - 0.75 * Math.min(1, r.a / 14)) * MM, fjar = Math.min(1, Math.max(0, 1 - a.v / 1.2))
  return Array.from({ length: NG * 2 }, (_, i) => {
    const y0 = (i < NG ? 1 : -1) * HAED * 0.86, u = ((i % NG) / (NG - 1)) * 2 - 1, h = y0 / (NODE - x0), qx = NODE + r.mynd * MM, qy = -h * r.mynd * MM, yk = u * op * 1.12 - h * (HORN_X(2) * MM - NODE), xk = HORN_X(yk / MM) * MM, yf = y0 + fjar * u * op * 1.05
    const inn = (yk - yf) / (xk - x0), ut = (qy - yk) / (qx - xk), yl = yk + (inn * 0.33 + ut * 0.67) * (xl - xk), xg = -19.5 * MM, yg = yf + inn * (xg - x0) + (Math.abs(g) > 0.05 ? u * op * g * 0.016 : 0), xr = NODE + r.sjona * MM - 0.02
    return { p: [[x0, yf, 0.06], [xg, yg, 0.06], [xk, yk, 0.06], [xl, yl, 0.06], [xr, yl + ((qy - yl) * (xr - xl)) / (qx - xl), 0.06]], beint: true, litur: i < NG ? '#ff9a5a' : '#8ae86a', d: 0.03, hradi: 0.3, gegn: 0.26 }
  })
}
/** Því víðara sem sjáaldrið er, því fleiri ljósagnir komast inn. */
export const inn = (v: number): Straumur[] => { const r = (thvermal(1 - v, v) / 2) * MM; return [{ p: [[0.5, 0.9, 8, 1.25], [0.2, 0.4, 5, 1.05], [0, 0, 2.75, 0.92], [0, 0, 2.3, 0.85]], beint: true, litur: LJOS, magn: Math.max(0.05, (r / MM / 4) ** 2), d: [r, r, 0.1], hradi: 0.3 }] }
/** Ljósviðbragðið. ljos er -1 fyrir hægra auga og 1 fyrir vinstra. Rofin sjóntaug stöðvar boðin á leiðinni inn. */
export function vidbragd(ljos: number, skadi: 'enginn' | 'sjontaug' | 'taug3'): Straumur[] {
  const stopp = skadi === 'sjontaug' && ljos === -1, h = ljos || 1, L = VIDBRAGDSLEID, inn = HAEKK(L.inn(h)), kv = ljos ? 1 : 0, afram = kv && !stopp ? 1 : 0, skurdur = [inn[0], inn[0].map((x, i) => x + (inn[1][i] - x) * 0.45), inn[0].map((x, i) => x + (inn[1][i] - x) * 0.8)]
  const t = (p: number[][], litur: string, magn: number, d: number, hluti: number): Straumur => ({ p, litur, magn, d, utan: true, hradi: 0.42, hluti, staerd: 1.15 })
  return [{ p: [[h * 3.75, -2.1, 6.1, 0.5], [h * 3.75, -0.2, 2.9, 1]], beint: true, litur: LJOS, magn: kv, d: 0.7, hradi: 0.6, hluti: 1 },
    t(stopp ? skurdur : inn, '#ffe08a', kv, 0.27, 1.2), t(HAEKK(L.beint(h)), '#ffd37a', afram, 0.16, 0.4), t(HAEKK(L.kross(h)), '#ffd37a', afram, 0.16, 0.5), t(HAEKK(L.ut(1)), '#ffab7a', afram, 0.2, 1), t(HAEKK(L.ut(-1)), '#ffab7a', skadi === 'taug3' ? 0 : afram, 0.2, 1)]
}
/** Augnvökvinn. Rennslið út er þrýstingur deilt með viðnámi, eins og í senunni. */
export const vokvi = (p: number, mot: number): Straumur[] => [0.02, 0.45, 1.05, Math.PI - 1.05, Math.PI - 0.45, Math.PI - 0.02].map((h, i) => ({ p: VOKVALEID.map(([x, r]) => [x * MM, r * MM * Math.cos(h), -r * MM * Math.sin(h) + 0.05]), litur: '#9be6ff', magn: Math.min(1, Math.max(0.12, p / (VIDNAM * mot) / 2.5)), d: 0.05, hradi: 0.075, gegn: 0.34, hluti: i % 5 ? 0.7 : 1.3 }))
/** Ljósið niður að nemunum, svo boðin upp lögin og út eftir símunum. */
export function himna(n: number, grof: boolean): Straumur[] {
  const f = grof ? 1 : 0, W = HIMNUBREIDD, sulur = (grof ? [-2.4, -1, -0.35, 0.35, 1, 2.4] : [-3.9, -2.4, -0.9, 0.6, 2.1, 3.6])
  return [{ p: [[0, 5.4, 0.3], [0, -2.2, 0.3]], beint: true, litur: '#fff2b0', d: [grof ? 0.9 : 3.8, 0.5, 1.4], hluti: 1.6, skot: { n, bid: 0, lengd: 1.3, dreif: 0.5 }, staerd: 1.3 },
    ...sulur.map((x): Straumur => { const ut = x < 0 && grof ? -1 : 1, t = ryma(x, f, 1), h = ryma(x, f, 1.05), y = (u: number) => 3.1 - dyfi(u, f) * 1.12; return { p: [[x, -2, 0.5], [x, -1.3, 0.5], [ryma(x, f, 0.5), -0.62, 0.5], [t, 0.72 - dyfi(t, f) * 0.4, 0.5], [h, 2.25 - dyfi(h, f), 0.5], [h + 0.35 * ut, y(h + 0.35 * ut), 0.5], [ut * (W + 0.2), 3.1, 0.5]], litur: '#8ff0e0', d: [0.2, 0.1, 1.1], hluti: 0.8, skot: { n, bid: 1.3, lengd: 2.3, dreif: 0.8 }, staerd: 1.3 } })]
}
/** Stafurinn liggur á hlið í senunni. Hnitin hér eru eins og hann stæði og er snúið á eftir. */
export function stafur(cg: number, birta: number): Straumur[] {
  const YT = -1.35, opin = Math.min(1, Math.max(0, (cg - 0.05) / 0.9)), lagt = (p: number[][]) => p.map(([x, y, z, w = 1]) => [y, -x, z, w]), hr = [0.3, 1.35, 2.4, 3.45, 4.5, 5.55]
  return [...hr.map((a, i): Straumur => { const c = Math.cos(a), s = Math.sin(a), y = -5 + i * 0.62; return { p: lagt([[c * 2.5, y, s * 2.5, 2.2], [c * 1.25, y, s * 1.25], [c * 0.86, y + 0.3, s * 0.86], [c * 0.8, YT - 0.4, s * 0.8], [c * 0.26, YT + 0.28, s * 0.26, 0.5], [c * 0.72, YT + 1.1, s * 0.72], [c * 0.95, YT + 2, s * 0.95], [c * 2.3, YT + 2.3, s * 2.3, 2]]), litur: '#ffe066', magn: opin, d: 0.16, hradi: 0.17, hluti: 1 } }),
    { p: lagt([[0, 7.2, 0, 1.3], [0, -1.4, 0], [0, -5.2, 0]]), beint: true, litur: '#fff8d8', magn: birta, d: [0.3, 0.8, 0.8], hradi: 0.75, hluti: 1.6 },
    { p: lagt([[0, 5.95, 0, 0.7], [0, 6.5, 0], [0, 7.3, 0, 1.7]]), litur: '#ff8ab0', magn: 0.12 + 0.88 * opin, d: 0.6, hradi: 0.4, hluti: 1 }]
}
/** Hver keila fær sama ljósið en sendir mismikil boð. */
export const litir = (nm: number): Straumur[] => KEILUR.flatMap((k): Straumur[] => { const x = k.x * BL, l = `#${rofslitur(nm).getHexString()}`; return [
  { p: [[x, 7, 0, 1.4], [x, YO, 0], [x, -4.4, 0, 0.5]], beint: true, litur: l, d: 0.62, hradi: 0.36, hluti: 1, gegn: 0.55 },
  { p: [[x, -3, 0, 0.9], [x, YO, 0, 0.62], [x, 0.4, 0, 1.28], [x, 2, 0, 1.1], [x, 3.4, 0, 0.42], [x, 4.7, 0, 1.1]], litur: k.litur, magn: svorun(k.id, nm) / 100, d: 0.95, utan: true, hradi: 0.5, hluti: 1, staerd: 1.15 }] })
/** Þrjú ljós í einu á hverja keilu. */
export const blanda = (rgb: number[], svor: number[]): Straumur[] => KEILUR.flatMap((k, i): Straumur[] => { const x = k.x * BL; return [
  ...['#ff3a2a', '#3aff5a', '#4a6aff'].map((litur, j): Straumur => ({ p: [[x, 7, 0, 1.4], [x, YO, 0], [x, -4.4, 0, 0.5]], beint: true, litur, magn: rgb[j], d: 0.62, hradi: 0.36, hluti: 0.45, gegn: 0.55 })),
  { p: [[x, -3, 0, 0.9], [x, YO, 0, 0.62], [x, 0.4, 0, 1.28], [x, 2, 0, 1.1], [x, 3.4, 0, 0.42], [x, 4.7, 0, 1.1]], litur: k.litur, magn: svor[i] / 100, d: 0.95, utan: true, hradi: 0.5, hluti: 1, staerd: 1.15 }] })
/** Ljósið í gegnum lögin sem eru dregin í sundur. */
export const login: Straumur[] = [{ p: [[0, 0, 0.9 * F * KV, 1.5], [0, 0, 0.3 * F * KV, 0.9], [0, 0, (-0.13 * F - 0.08) * KV, 0.7]], beint: true, litur: LJOS, d: 0.3, hradi: 0.3, hluti: 1, gegn: 0.6 }]
/** Boðin eftir símum hnoðfrumnanna út um doppuna. Þeim fækkar þegar símarnir deyja. */
export function thraedir(eftir: number): Straumur[] {
  const n = (v: number[]) => { const l = Math.hypot(...v); return v.map((x) => x / l) }, D = n([...aSjonu(0.46, Math.PI / 2, 1)]), t2 = n([D[2], 0, -D[0]])
  return Array.from({ length: 10 }, (_, i): Straumur => { const s = (i / 10) * Math.PI * 2, at = (r: number, R: number) => D.map((d, j) => (d * Math.cos(r) + (j === 1 ? Math.sin(r) * Math.cos(s) : 0) - t2[j] * Math.sin(r) * Math.sin(s)) * R * MM)
    return { p: [...[4, 3, 2, 1].map((k) => at(0.1 + 0.12 * k, AUGA.SJ - 0.14)).filter((q) => q[2] < -0.03), at(0.08, AUGA.SJ - 0.1), at(0.05, AUGA.AE + 0.4), at(0.05, AUGA.R + 3.4)], litur: BOD, magn: eftir, d: 0.03, hradi: 0.3, gegn: 0.6 } })
}
/** Ljósið frá fiðrildinu inn um bæði sjáöldrin. Leiðirnar fylgja augunum. */
export const sjonlinur: Straumur[] = [0, 1].map(() => ({ p: [[0, 0, 6.2], [0, 0, 3]], beint: true, litur: '#ffc46a', d: 0.2, hradi: 0.5, gegn: 0.3 }))
export const sjonleidir = () => ([0, 1] as const).map((h) => { const [ab, el] = HORFT.augu[h], s = h ? 1 : -1; return [[HORFT.px * 6.6, HORFT.py * 5, 6.2, 1.8], [s * 5.3 + s * Math.sin(ab) * Math.cos(el) * 3.05, Math.sin(el) * 3.05, Math.cos(ab) * Math.cos(el) * 3.05, 1]] })
/** Boðin eftir sjónbrautinni stöðvast þar sem hún er rofin. */
export function sjonbraut(c: Stadur | null): Straumur[] {
  const K = BRAUTARKVARDI, O = BRAUTARMIDJA
  return ([-1, 1] as const).flatMap((s) => [false, true].map((nasal): Straumur => {
    const h = (nasal ? -s : s) as 1 | -1, stopp = brautarstopp({ auga: s, nasal, hvel: h, svid: -h } as Parameters<typeof brautarstopp>[0], c), v = nasal ? 0.012 : 0
    const t = [[s * 0.307, 6.722, 0.505], [s * 0.285, 6.732, 0.47], [s * 0.18, 6.765, 0.36], [s * 0.077, 6.838, 0.24], [nasal ? s * 0.012 : s * 0.05, 6.888, 0.165]], b = [[nasal ? h * 0.045 : h * 0.07, 6.905, 0.125], [h * 0.178, 6.911, 0.062], [h * (0.222 - v), 6.908, 0], [h * (0.234 - v), 6.902, -0.06], [h * (0.222 - v), 6.894, -0.115], [h * 0.205, 6.902, -0.15]], g = [[h * 0.27, 6.92, -0.2, 2], [h * 0.345, 6.945, -0.36, 4], [h * 0.33, 6.955, -0.55, 4.5], [h * 0.2, 6.955, -0.72, 3], [h * 0.055, 6.95, -0.82, 2.5]]
    const p = stopp === 0 ? t.slice(0, 2) : stopp === 1 && c === 'vixl' ? t : stopp === 1 ? [...t, ...b.slice(0, 3)] : stopp === 2 ? [...t, ...b, ...g.slice(0, 4)] : [...t, ...b, ...g]
    return { p: p.map(([x, y, z, w = 1]) => [(x - O[0]) * K, (y - O[1]) * K, (z - O[2]) * K, w]), litur: -h > 0 ? BLA : GUL, d: 0.17, hradi: 0.2, magn: stopp === 0 ? 0.25 : 1, staerd: 1.15 }
  }))
}
