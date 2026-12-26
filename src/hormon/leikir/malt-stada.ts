import { ENGIN, N, PAPILLA, RETTIR, nytt, type Inn, type Mal } from './malt-likan'
import { GALL, GFRUMUR, KIRTLAR, MRIO, PORTUR, iMaga, iSkeif, naestaSkeif, skeifStadur } from './malt-form'

/** Litir hormónanna og sýrukvarðinn. Þeir eru líka notaðir í CSS. */
export const LITIR = { gastrin: [1, 0.36, 0.7], sekretin: [0.3, 0.85, 1], cck: [0.62, 0.95, 0.3], syra: [1, 0.25, 0.12], fita: [1, 0.9, 0.42], ensim: [0.72, 0.55, 1], gull: [1, 0.82, 0.3] } as const
export type Lit = readonly number[]

/** Agnir sem fljúga um og hverfa. Fylkin eru notuð beint sem bufferar í Points. */
export const FX_MAX = 1100
export class Fx {
  n = 0; head = 0
  p = new Float32Array(FX_MAX * 3); v = new Float32Array(FX_MAX * 3); c = new Float32Array(FX_MAX * 4); s = new Float32Array(FX_MAX); l = new Float32Array(FX_MAX); m = new Float32Array(FX_MAX); g = new Float32Array(FX_MAX); k = new Float32Array(FX_MAX); a0 = new Float32Array(FX_MAX); s0 = new Float32Array(FX_MAX)
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, lit: Lit, size: number, life: number, grav = 0, drag = 0, alpha = 1, vaxa = 0) {
    const i = this.head; this.head = (this.head + 1) % FX_MAX; this.n = Math.min(FX_MAX, this.n + 1)
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz
    this.c[i * 4] = lit[0]; this.c[i * 4 + 1] = lit[1]; this.c[i * 4 + 2] = lit[2]; this.s0[i] = size; this.s[i] = size; this.l[i] = life; this.m[i] = life; this.g[i] = grav; this.k[i] = drag; this.a0[i] = alpha; this.c[i * 4 + 3] = alpha; void vaxa
  }
  reset() { this.n = 0; this.head = 0 }
  step(dt: number) {
    for (let i = 0; i < FX_MAX; i++) {
      if (this.l[i] <= 0) { this.c[i * 4 + 3] = 0; this.s[i] = 0; continue }
      this.l[i] -= dt; const f = Math.max(0, this.l[i] / this.m[i]), d = Math.exp(-this.k[i] * dt)
      this.v[i * 3] *= d; this.v[i * 3 + 1] = this.v[i * 3 + 1] * d + this.g[i] * dt; this.v[i * 3 + 2] *= d
      this.p[i * 3] += this.v[i * 3] * dt; this.p[i * 3 + 1] += this.v[i * 3 + 1] * dt; this.p[i * 3 + 2] += this.v[i * 3 + 2] * dt
      this.c[i * 4 + 3] = this.a0[i] * Math.min(1, f * 3) * (f > 0.96 ? (1 - f) * 25 : 1); this.s[i] = this.s0[i] * (0.4 + 0.6 * Math.min(1, f * 2))
    }
  }
}

/** Agnir sem fylgja skeifugörninni: bíkarbónat, gall og ensím. u er hlutfall af lengdinni. */
export interface Strom { u: number; v: number; lat: number; d: number; lif: number; hamark: number; lit: Lit; stor: number; mark?: number }

export type Svaedi = { t: 'g'; k: number } | { t: 'sprey'; s: number } | { t: 'gall' } | { t: 'portur' } | null
export interface Stada {
  M: Mal; t: number; fx: Fx; kv: Fx; strom: Strom[]; ppu: number; simi: boolean; unproj: (px: number, py: number) => [number, number]; proj: (x: number, y: number, z?: number) => [number, number]
  /** Hormónið: stöðu, markstað, hvort haldið er niðri og á hvað það stendur. */
  h: { x: number; y: number; tx: number; ty: number; nidri: boolean; sv: Svaedi; ljos: number; haus: number; vx: number; vy: number; blik: number; hopp: number }
  lyklar: Set<string>; skjalfti: number; flass: number; gv: number; gph: number; sagtVid: number; hnit: number; dis: { x: number; y: number; t: number; lit: Lit; vol: number } | null; kom: number; ljosMagi: number; ljosGull: number
  stjorn: boolean; lokT: number; ra: number
}
export const nystada = (fra?: number): Stada => ({
  M: nytt(fra), t: 0, fx: new Fx(), kv: new Fx(), strom: [], ppu: 80, simi: false, unproj: () => [0, 0], proj: () => [0, 0],
  h: { x: 0.2, y: 0.3, tx: 0.2, ty: 0.3, nidri: false, sv: null, ljos: 0, haus: 0, vx: 0, vy: 0, blik: 3, hopp: 0 },
  lyklar: new Set(), skjalfti: 0, flass: 0, gv: 0.1, gph: 4.5, sagtVid: 0, hnit: 0, dis: null, kom: 0, ljosMagi: 0, ljosGull: 0, stjorn: false, lokT: 0, ra: 1,
})

/** Hvar er bendillinn: eftir forgangi G-frumur, gallblaðra, portvörður, skeifugörn. Radíus er í heimseiningum og aldrei minni en fingurinn. */
export function svaedi(x: number, y: number, ppu: number, simi: boolean): Svaedi {
  const fing = (simi ? 34 : 26) / ppu
  let b = -1, bd = 1e9
  GFRUMUR.forEach((p, k) => { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; b = k } })
  if (bd < Math.max(0.4, fing * 1.15)) return { t: 'g', k: b }
  if (Math.hypot(GALL.x - x, GALL.y - y) < Math.max(0.62, fing * 1.2)) return { t: 'gall' }
  if (Math.hypot(PORTUR.x - x, PORTUR.y - y) < Math.max(0.5, fing * 1.1)) return { t: 'portur' }
  const s = naestaSkeif(x, y)
  if (s.d < Math.max(0.55, fing * 1.15)) return { t: 'sprey', s: Math.min(0.999, s.u) }
  return null
}
/** Inn í hermunina úr stöðu hormónsins. */
export function innUr(S: Stada, opnir: boolean): Inn {
  const h = S.h; if (!opnir || !h.nidri || !h.sv) return ENGIN
  const lang = Math.hypot(h.x - h.tx, h.y - h.ty) > 0.9; if (lang) return ENGIN
  const z = h.sv
  return { gastrin: z.t === 'g' ? z.k : null, sprey: z.t === 'sprey' ? z.s : null, kreista: z.t === 'gall', portur: z.t === 'portur' }
}

const rnd = (a = 1) => (Math.random() - 0.5) * 2 * a
/** Sýrukvarði alheimsvísis: pH 1 rautt yfir í pH 8 blátt. */
export function vistLitur(ph: number): [number, number, number] {
  const T: [number, number, number, number][] = [[1, 0.84, 0.1, 0.11], [2.5, 0.94, 0.27, 0.16], [4, 0.99, 0.68, 0.23], [5, 0.97, 0.88, 0.29], [6, 0.66, 0.86, 0.31], [7, 0.22, 0.76, 0.45], [8, 0.17, 0.62, 0.85]]
  const x = Math.min(8, Math.max(1, ph)); let i = 1; while (i < T.length - 1 && T[i][0] < x) i++
  const [a, r0, g0, b0] = T[i - 1], [b, r1, g1, b1] = T[i], f = (x - a) / (b - a)
  return [r0 + (r1 - r0) * f, g0 + (g1 - g0) * f, b0 + (b1 - b0) * f]
}

/** Breytir atburðum hermunarinnar í ljós, agnir og skjálfta. */
export function atburdir(S: Stada, dt: number) {
  const { M, fx, kv } = S
  for (const a of M.atvik) {
    if (a.t === 'g') { if (Math.random() < 0.5) { const p = GFRUMUR[a.k]; fx.add(p.x, p.y, p.z + 0.1, rnd(0.8), rnd(0.8), 0.6, LITIR.gastrin, 0.1, 0.5, 0, 2) } }
    else if (a.t === 'kirtill') {
      const k = Math.floor(Math.random() * KIRTLAR.length), p = KIRTLAR[k]
      fx.add(p.x, p.y, p.z + 0.1, 0, 0, 0.2, LITIR.gull, 0.5, 0.35, 0, 0, 0.9)
      for (let i = 0; i < 9; i++) fx.add(p.x + rnd(0.1), p.y + rnd(0.1), p.z + 0.12, rnd(0.5), -0.2 + rnd(0.3), 0.3 + Math.random() * 0.4, LITIR.syra, 0.07 + Math.random() * 0.05, 1.1, -1.1, 0.5)
      S.ljosMagi = 1
    } else if (a.t === 'mat') { const r = RETTIR[a.i], lit = hex(r.litur); S.dis = { x: MRIO.getPointAt(0).x, y: MRIO.getPointAt(0).y, t: 0, lit, vol: r.vol }; S.kom = a.i + 1 }
    else if (a.t === 'sundra') { const p = skeifStadur(a.s); for (let i = 0; i < 7; i++) fx.add(p.x + rnd(0.1), p.y + rnd(0.1), -0.1, rnd(0.6), rnd(0.6), 0.3, LITIR.cck, 0.07, 0.5, 0, 2) }
    else if (a.t === 'melt') { const p = skeifStadur(a.s); for (let i = 0; i < 5; i++) fx.add(p.x + rnd(0.1), p.y + rnd(0.1), -0.05, rnd(0.4), 0.4 + Math.random() * 0.4, 0.2, LITIR.gull, 0.06, 0.8, 0, 1.5) }
    else if (a.t === 'fitaut') { const p = skeifStadur(0.99); for (let i = 0; i < 10; i++) fx.add(p.x, p.y, 0.05, rnd(1), rnd(1), 0.4, LITIR.syra, 0.09, 0.9, 0.3, 1.5); S.skjalfti = Math.max(S.skjalfti, 0.5); S.flass = 1 }
    else if (a.t === 'sar') { const p = skeifStadur((a.i + 0.5) / N); for (let i = 0; i < 18; i++) fx.add(p.x, p.y, 0.05, rnd(1.2), rnd(1.2), 0.4, LITIR.syra, 0.1, 1, 0.2, 1.2); S.skjalfti = 1; S.flass = 1 }
    else if (a.t === 'lok') S.skjalfti = Math.max(S.skjalfti, 0.3)
  }
  M.atvik.length = 0
  // skammtar af gastríni fljúga úr G-frumu í kirtla
  for (const p of M.pakkar) {
    const f = Math.min(1, p.t / 1.1), a = GFRUMUR[p.k], b = KIRTLAR[(p.k + Math.floor(p.t * 3)) % KIRTLAR.length], x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f + Math.sin(f * Math.PI) * 0.45
    kv.add(x, y, 0.05, 0, 0, 0, LITIR.gastrin, 0.17 + 0.1 * p.q, 1, 0, 0, 1)
  }
  // bíkarbónatið, gallið og ensímin fylgja skeifugörninni
  const sv = S.h.sv, sp = S.M.inn.sprey
  if (sp !== null && sv?.t === 'sprey') { const n = Math.round(1 + 3 * M.sec); for (let i = 0; i < n; i++) S.strom.push({ u: PAPILLA, v: (sp - PAPILLA) * (1.3 + Math.random()) + (Math.random() - 0.5) * 0.02, lat: rnd(0.55), d: Math.random() * 0.6, lif: 0, hamark: Math.abs(sp - PAPILLA) / Math.max(0.05, Math.abs((sp - PAPILLA) * 1.6)) + 0.2, lit: LITIR.sekretin, stor: 0.075 + Math.random() * 0.04, mark: sp }) }
  if (M.inn.kreista && M.gb > 0.01) for (let i = 0; i < 3; i++) S.strom.push({ u: PAPILLA + rnd(0.03), v: 0.05 + Math.random() * 0.03, lat: rnd(0.5), d: Math.random() * 0.7, lif: 0, hamark: 2.4, lit: Math.random() < 0.6 ? LITIR.cck : LITIR.ensim, stor: 0.065, mark: undefined })
  for (let i = S.strom.length - 1; i >= 0; i--) {
    const q = S.strom[i]; q.lif += dt; q.u += q.v * dt
    if (q.mark !== undefined && ((q.v > 0 && q.u >= q.mark) || (q.v < 0 && q.u <= q.mark))) { q.u = q.mark; q.v = 0; q.mark = undefined; q.hamark = q.lif + 0.35; if (Math.random() < 0.5) { const p = iSkeif(q.u, q.lat, q.d); fx.add(p.x, p.y, p.z, rnd(0.2), 0.5 + Math.random() * 0.5, 0.1, [0.9, 0.98, 1], 0.05, 0.8, 0, 0.5, 0.8) } }
    if (q.lif > q.hamark || q.u > 1 || q.u < 0) { S.strom.splice(i, 1); continue }
    const p = iSkeif(q.u, q.lat, q.d), f = 1 - q.lif / q.hamark
    kv.add(p.x, p.y, p.z, 0, 0, 0, q.lit, q.stor * (0.6 + 0.4 * f), 1, 0, 0, 0.55 + 0.4 * f)
  }
  if (S.strom.length > 420) S.strom.splice(0, S.strom.length - 420)
  void iMaga
}
export const hex = (h: string): [number, number, number] => { const n = parseInt(h.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] }
