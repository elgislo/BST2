import { mjuk } from '../../svid/Leiksvid'
/** Einfalt líkan af kalkbúskapnum. Öll hlutföll eru miðuð við 1 = eðlilegt. kalk í mat, dvit, est og kirtlar eru stillt af notandanum. */
export const BA = { kalk: 1, dvit: 1, est: 1, kirtlar: 1, C: 1, P: 1, D: 1, RL: 1, OPG: 1, OC: 1, OB: 1, massi: 100, x: -2.2, saga: [] as number[], tt: 0 }
export const nullBanki = () => Object.assign(BA, { kalk: 1, dvit: 1, est: 1, kirtlar: 1, C: 1, P: 1, D: 1, RL: 1, OPG: 1, OC: 1, OB: 1, massi: 100, x: -2.2, saga: [], tt: 0 })
export function skrefBanki(dt: number) {
  const b = BA, n = (v: number, m: number, t: number) => v + (m - v) * (1 - Math.exp(-dt / t)), kl = (v: number, a: number, c: number) => Math.min(c, Math.max(a, v))
  b.P = n(b.P, (b.kirtlar ? 1 : 0.03) * kl(1 + 14 * (1 - b.C), 0.15, 5), 0.6)
  b.D = n(b.D, b.dvit * (0.6 + 0.4 * Math.min(b.P, 3)), 1)
  b.RL = 0.5 * b.P + 0.5 * b.D; b.OPG = (b.est ? 1 : 0.45) / (0.7 + 0.3 * b.P)
  b.OC = n(b.OC, kl(b.RL / b.OPG, 0.12, 4), 3); b.OB = n(b.OB, 0.5 + 0.5 * b.OC, 4)
  const inn = 0.35 * b.kalk * b.D, ut = (0.35 * b.C * b.C) / (0.7 + 0.3 * b.P), hratt = 0.25 * (b.P - 1), beint = b.OC - b.OB, ur = 0.35 * beint * (beint < 0 ? 0.5 * b.C ** 4 : 1) + 0.3 * hratt * (hratt < 0 ? b.C ** 4 : 1)
  b.C = kl(b.C + dt * (0.5 * (inn - ut) + ur), 0.4, 1.4); b.massi = kl(b.massi - dt * (1.1 * beint + 0.35 * Math.max(0, hratt)), 35, 108)
  b.x += dt * 0.42 * (0.35 + 0.65 * Math.min(2.4, b.OC)); if (b.x > 7) b.x = -4.2
  b.tt += dt; if (b.tt > 0.05) { b.tt = 0; b.saga.push(b.C * 2.4); if (b.saga.length > 520) b.saga.shift() }
}
export const EIN = [{ x: 0, z: 0.75 }, { x: 2.5, z: -0.35 }, { x: -3.6, z: 0.35 }]
export const virkni = (i: number) => (i ? mjuk(0.5 + i * 0.35, 1.2 + i * 0.6, BA.OC) : 0.45 + 0.55 * mjuk(0.1, 1, BA.OC))
export const DYPT = 0.62
/** Dýpt gryfju á stað (x,z) og hvar í lotunni staðurinn er: u < 0 framan við beinbrjótinn, 0–1,2 í gryfjunni, 1,2–3,2 þar sem byggt er upp. */
export function gryfja(x: number, z: number) {
  let d = 0, u = -9; const fyll = Math.min(1, 0.25 + 0.75 * Math.pow(BA.OB / Math.max(0.3, BA.OC), 1.6)), lok = 1 - mjuk(5.6, 6.9, BA.x)
  for (let i = 0; i < 3; i++) {
    const v = virkni(i); if (v < 0.03) continue
    const q = BA.x + EIN[i].x - x, b = Math.exp(-(((z - EIN[i].z) / 0.72) ** 2)) * v, p = q < 0.35 ? mjuk(-0.62, 0.35, q) : 1 - fyll * mjuk(1.25, 3.3, q), e = DYPT * b * p * (q > 3 ? lok : 1)
    if (e > d) d = e; if (b > 0.35 && q > -0.7 && q < 3.4) u = Math.max(u, q)
  }
  return { d, u }
}
