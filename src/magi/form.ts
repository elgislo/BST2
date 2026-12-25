import * as THREE from 'three'
import F from './form.json'
import S from './skeif.json'

/** Maginn sem reiknanlegt form. s er leiðin frá magabotni (0) að portverði (1), h er hornið: 0 framan á, 90° minni magabugðan, 270° sú stærri.
 *  Formið er lesið úr BodyParts3D með scripts/build-magi.mjs. Hreyfingin er reiknuð hér. */
export type P3 = [number, number, number]
const { nu: NU, nv: NV } = F, TAU = Math.PI * 2
/** Öfugt við BUKUR: magaformið sett inn í hnit líkamans. */
export const ILIKAMA = { position: F.midja as P3, scale: 1 / F.kvardi }
/** Sömu hnit og í likami.glb og atlas.glb: <group {...BUKUR}> */
export const BUKUR = { position: F.midja.map((x) => -x * F.kvardi) as P3, scale: F.kvardi }
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }

/** fylling 0 til 1, bylgja er styrkur vöðvabylgna, fasi er tími þeirra, port er hve opinn portvörðurinn er, spenna þrengir allan magann. */
export interface Stada { fylling: number; bylgja: number; fasi: number; port: number; spenna: number }
export const HVILD: Stada = { fylling: 0.45, bylgja: 0, fasi: 0, port: 0.25, spenna: 0 }
export const PORT = 0.915, BYLGJUR = 3, UPPHAF = 0.36
/** Miðja bylgju i á leið sinni niður magann. */
export const bylgjustadur = (i: number, fasi: number) => UPPHAF + (((fasi + i / BYLGJUR) % 1) + 1) % 1 * (PORT - 0.02 - UPPHAF)
export const dypt = (w: number) => mjuk(UPPHAF, UPPHAF + 0.12, w) * (0.13 + 0.52 * mjuk(0.55, 0.84, w)) * (1 - mjuk(PORT - 0.05, PORT - 0.02, w))

const rod = (s: number) => { let k = 0; while (k < NU - 2 && F.s[k + 1] < s) k++; return [k, Math.min(1, Math.max(0, (s - F.s[k]) / (F.s[k + 1] - F.s[k] || 1)))] as const }
const cr = (a: number, b: number, c: number, d: number, t: number) => b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))
const les = (L: number[], k: number, t: number, j: number, n: number) => { const g = (i: number) => L[Math.min(NU - 1, Math.max(0, i)) * n + j]; return cr(g(k - 1), g(k), g(k + 1), g(k + 2), t) }
export interface Hringur { s: number; c: THREE.Vector3; a: THREE.Vector3; b: THREE.Vector3; r: Float32Array }
/** Þversnið við s: miðja, tveir ásar og hvíldargeisli í hverju horni. */
export function hringur(s: number, h: number[] | Float32Array): Hringur {
  const [k, t] = rod(s), v = (L: number[]) => new THREE.Vector3(les(L, k, t, 0, 3), les(L, k, t, 1, 3), les(L, k, t, 2, 3)), r = new Float32Array(h.length)
  for (let i = 0; i < h.length; i++) { const x = ((((h[i] / TAU) % 1) + 1) % 1) * NV, j = Math.floor(x), f = x - j; r[i] = Math.max(0.03, les(F.r, k, t, j % NV, NV) * (1 - f) + les(F.r, k, t, (j + 1) % NV, NV) * f) }
  return { s, c: v(F.c), a: v(F.a).normalize(), b: v(F.b).normalize(), r }
}
/** Vélindað er fast við magaopið, svo veggurinn þar færist ekki þótt maginn þenjist. */
export const festa = (s: number, h: number) => { const d = (s - 0.17) / 0.09; if (Math.abs(d) > 2.6) return 0; const e = (((h - 1.75) % TAU) + TAU + Math.PI) % TAU - Math.PI; return Math.exp(-d * d - (e / 0.75) ** 2) }
/** Hvað geislinn margfaldast með. Efri hlutinn tekur við mestu og bylgjurnar eru sterkastar neðst. */
export function tothi(s: number, q: Stada) {
  const o = 1 - mjuk(0.38, 0.78, s), p = mjuk(0.8, 0.9, s)
  let m = (0.66 + q.fylling * (0.24 + 0.42 * o)) * (1 - p) + p * 0.92
  if (q.bylgja > 0.001) for (let i = 0; i < BYLGJUR; i++) { const w = bylgjustadur(i, q.fasi), d = (s - w) / 0.032; if (Math.abs(d) < 4) m *= 1 - q.bylgja * dypt(w) * Math.exp(-d * d) }
  return m * (1 - 0.35 * q.spenna * (1 - p))
}
const fast = (s: number, h: number, q: Stada, T = tothi(s, q)) => { const f = festa(s, h); return f ? T + (tothi(s, HVILD) - T) * f : T }
export const op = (q: Stada) => 0.035 + 0.2 * q.port
export const VEGGUR = 0.3
const felling = (s: number, h: number) => { const w = h * 11 + 1.3 * Math.sin(s * 19 + h * 2) + 0.8 * Math.sin(s * 37 - h * 3), k = 0.5 + 0.5 * Math.cos(w); return k * k * (0.75 + 0.25 * Math.sin(s * 60 + h * 7)) }
/** Innri geisli: veggþykkt, magafellingar og hringvöðvi portvarðarins. */
export function innri(s: number, h: number, R: number, q: Stada, thykkt = VEGGUR) {
  const f = 0.42 * (1 - 0.92 * mjuk(0.1, 0.85, q.fylling)) * mjuk(0.02, 0.14, s) * (1 - mjuk(0.78, 0.9, s)), g = Math.exp(-(((s - PORT) / 0.022) ** 2)), i = Math.max(0.05, R - Math.min(thykkt, R * 0.4) - f * Math.min(1, R / 1.3) * felling(s, h))
  return i + (op(q) - i) * g
}
/** Staður inni í maganum: k er 0 í miðju og 1 við innri vegginn. */
export function innan(s: number, h: number, k: number, q: Stada, ut: THREE.Vector3) {
  const H = hringur(s, [h]), r = innri(s, h, H.r[0] * fast(s, h, q), q) * k
  return ut.copy(H.c).addScaledVector(H.a, Math.cos(h) * r).addScaledVector(H.b, Math.sin(h) * r)
}
export function utan(s: number, h: number, q: Stada, ut = new THREE.Vector3(), aukid = 0): THREE.Vector3 {
  const H = hringur(s, [h]), r = H.r[0] * fast(s, h, q) + aukid
  return ut.copy(H.c).addScaledVector(H.a, Math.cos(h) * r).addScaledVector(H.b, Math.sin(h) * r)
}

export interface Skelval { nu?: number; nv?: number; h?: [number, number]; s?: [number, number]; geisli: (s: number, h: number, R: number, q: Stada) => number; snua?: boolean; hvolf?: number }
const V2 = new THREE.Vector3()
/** Yfirborð sem fylgir forminu. geisli segir hvar flöturinn er miðað við ytra borðið. hv er hvíldarstaðurinn, svo áferðin renni ekki til. */
export class Skel {
  geo = new THREE.BufferGeometry(); private n: number; private m: number; private H: Hringur[]; private h: Float32Array; private lokad: boolean
  constructor(private v: Skelval) {
    const nu = v.nu ?? 110, nv = v.nv ?? 84, [h0, h1] = v.h ?? [0, TAU], [s0, s1] = v.s ?? [0.004, 0.954]
    this.n = nu; this.m = nv; this.lokad = Math.abs(h1 - h0 - TAU) < 1e-4
    this.h = Float32Array.from({ length: nv + 1 }, (_, j) => h0 + ((h1 - h0) * j) / nv)
    this.H = Array.from({ length: nu + 1 }, (_, k) => { const x = k / nu; return hringur(s0 + (s1 - s0) * (x - (s0 < 0.05 ? 0.1 * Math.sin(x * TAU) : 0)), this.h) })
    const N = (nu + 1) * (nv + 1), i: number[] = [], uv = new Float32Array(N * 2)
    for (const k of ['position', 'normal', 'hv']) this.geo.setAttribute(k, new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    for (let k = 0; k <= nu; k++) for (let j = 0; j <= nv; j++) { const q = k * (nv + 1) + j; uv[q * 2] = this.H[k].s; uv[q * 2 + 1] = this.h[j]; if (k < nu && j < nv) { const a = q, b = q + 1, c = q + nv + 1, d = c + 1; if (v.snua) i.push(a, b, c, b, d, c); else i.push(a, c, b, b, c, d) } }
    this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); this.geo.setIndex(i)
    this.uppfaera(HVILD); (this.geo.attributes.hv.array as Float32Array).set(this.geo.attributes.position.array)
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9)
  }
  uppfaera(q: Stada, yMork = Infinity) {
    const P = this.geo.attributes.position.array as Float32Array, V = this.geo.attributes.normal.array as Float32Array, { n, m, H, h } = this, w = m + 1
    for (let k = 0; k <= n; k++) {
      const { s, c, a, b, r } = H[k], T = tothi(s, q), nal = Math.abs(s - 0.17) < 0.23
      for (let j = 0; j <= m; j++) { const R = k === 0 && s < 0.05 ? 0.002 : this.v.geisli(s, h[j], r[j] * (nal ? fast(s, h[j], q, T) : T), q), co = Math.cos(h[j]) * R, si = Math.sin(h[j]) * R, i = (k * w + j) * 3; P[i] = c.x + a.x * co + b.x * si; P[i + 1] = Math.min(yMork, c.y + a.y * co + b.y * si); P[i + 2] = c.z + a.z * co + b.z * si }
    }
    const e = this.v.snua ? -1 : 1
    for (let k = 0; k <= n; k++) for (let j = 0; j <= m; j++) {
      const i = (k * w + j) * 3, a = (Math.max(0, k - 1) * w + j) * 3, b = (Math.min(n, k + 1) * w + j) * 3, c = (k * w + (j ? j - 1 : this.lokad ? m - 1 : 0)) * 3, d = (k * w + (j < m ? j + 1 : this.lokad ? 1 : m)) * 3
      const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2]
      let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = (e * Math.hypot(x, y, z)) || 1; x /= l; y /= l; z /= l
      V[i] = x; V[i + 1] = y; V[i + 2] = z
    }
    // Endinn efst er einn punktur: þar gildir meðaltal næsta hrings
    if (H[0].s < 0.05) { V2.set(0, 0, 0); for (let j = 0; j < m; j++) { const i = (w + j) * 3; V2.x += V[i]; V2.y += V[i + 1]; V2.z += V[i + 2] } V2.normalize(); for (let j = 0; j <= m; j++) V2.toArray(V, j * 3) }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true
  }
}
/** Innra borðið byrjar aðeins neðar en það ytra svo veggurinn haldi þykkt sinni efst í botninum. */
export const TOPPUR = 0.03
const TM = hringur(TOPPUR, [0])
/** Sárkantur á milli tveggja flata í sama horni. */
export class Kantur {
  geo = new THREE.BufferGeometry(); private H: Hringur[]
  constructor(private h: number, private ytri: Skelval['geisli'], private inn: Skelval['geisli'], private n = 110, private lag = 6, s: [number, number] = [0.004, 0.954]) {
    this.H = Array.from({ length: n + 1 }, (_, k) => { const x = k / n; return hringur(s[0] + (s[1] - s[0]) * (x - (s[0] < 0.02 ? 0.1 * Math.sin(x * TAU) : 0)), [h]) })
    const N = (n + 1) * (lag + 1), i: number[] = [], uv = new Float32Array(N * 2), w = lag + 1
    for (const k of ['position', 'normal', 'hv']) this.geo.setAttribute(k, new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    for (let k = 0; k <= n; k++) for (let j = 0; j <= lag; j++) { const q = k * w + j; uv[q * 2] = this.H[k].s; uv[q * 2 + 1] = j / lag; if (k < n && j < lag) { if (h % TAU >= Math.PI) i.push(q, q + 1, q + w, q + 1, q + w + 1, q + w); else i.push(q, q + w, q + 1, q + 1, q + w, q + w + 1) } }
    this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); this.geo.setIndex(i); this.uppfaera(HVILD); (this.geo.attributes.hv.array as Float32Array).set(this.geo.attributes.position.array); this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9)
  }
  uppfaera(q: Stada) {
    const P = this.geo.attributes.position.array as Float32Array, V = this.geo.attributes.normal.array as Float32Array, w = this.lag + 1, co = Math.cos(this.h), si = Math.sin(this.h)
    for (let k = 0; k <= this.n; k++) { const { s, c, a, b, r } = this.H[k], R = r[0] * fast(s, this.h, q), o = this.ytri(s, this.h, R, q), n = this.inn(s, this.h, R, q); for (let j = 0; j < w; j++) { const u = j / this.lag, lok = s < TOPPUR, x = k === 0 ? 0.002 : lok ? o * (1 - u) : o + (n - o) * u, i = (k * w + j) * 3; for (const [d, e] of ['x', 'y', 'z'].entries()) { const f = e as 'x'; P[i + d] = (lok ? c[f] + (TM.c[f] - c[f]) * u : c[f]) + (a[f] * co + b[f] * si) * x; V[i + d] = (-a[f] * si + b[f] * co) * (this.h % TAU < Math.PI ? -1 : 1) } } }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true
  }
}

/** Fæða í miðju skurðarins: flötur þvert í gegnum magann sem sýnir hvernig lögin leggjast. x er -1 við stærri bugðuna og 1 við þá minni. */
export class Plata {
  geo = new THREE.BufferGeometry(); private H: Hringur[]; private n = 90; private m = 44
  constructor() {
    const { n, m } = this, N = (n + 1) * (m + 1), i: number[] = [], w = m + 1, uv = new Float32Array(N * 2)
    this.H = Array.from({ length: n + 1 }, (_, k) => hringur(0.01 + (PORT - 0.012) * (k / n), [Math.PI / 2, Math.PI * 1.5]))
    for (const k of ['position', 'normal', 'hv']) this.geo.setAttribute(k, new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    for (let k = 0; k <= n; k++) for (let j = 0; j <= m; j++) { const q = k * w + j; uv[q * 2] = this.H[k].s; uv[q * 2 + 1] = (j / m) * 2 - 1; if (k < n && j < m) i.push(q, q + 1, q + w, q + 1, q + w + 1, q + w) }
    this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); this.geo.setIndex(i); this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9)
  }
  uppfaera(q: Stada, y: number) {
    const P = this.geo.attributes.position.array as Float32Array, V = this.geo.attributes.normal.array as Float32Array, W = this.geo.attributes.hv.array as Float32Array, w = this.m + 1
    for (let k = 0; k <= this.n; k++) { const { s, c, a, b, r } = this.H[k], u = innri(s, Math.PI / 2, r[0] * fast(s, Math.PI / 2, q), q), l = innri(s, Math.PI * 1.5, r[1] * fast(s, Math.PI * 1.5, q), q)
      for (let j = 0; j <= this.m; j++) { const x = (j / this.m) * 2 - 1, R = x * (x > 0 ? u : l) * 1.01, kv = 0.22 * (1 - x * x) * Math.min(u, l), i = (k * w + j) * 3; P[i] = c.x + b.x * R + a.x * kv; P[i + 1] = Math.min(y, c.y + b.y * R + a.y * kv); P[i + 2] = c.z + b.z * R + a.z * kv; W[i] = P[i]; W[i + 1] = P[i + 1]; W[i + 2] = P[i + 2]; V[i] = a.x - b.x * 0.3 * x; V[i + 1] = a.y - b.y * 0.3 * x; V[i + 2] = a.z - b.z * 0.3 * x } }
    for (const k of ['position', 'normal', 'hv']) this.geo.attributes[k].needsUpdate = true
  }
}

/* ---------- Skeifugörnin ---------- */
const v3 = (L: number[], k: number) => new THREE.Vector3(L[k * 3], L[k * 3 + 1], L[k * 3 + 2])
/** Miðlína skeifugarnarinnar frá portverðinum. */
export const SKEIF = new THREE.CatmullRomCurve3(Array.from({ length: S.nu + 1 }, (_, k) => v3(S.c, k)), false, 'centripetal')
/** Skeifugörnin sem pípa. h er glugginn að framan í radíönum, 0 er heil pípa. k margfaldar geislann. */
export function pipa(h = 0, k = 1, snua = false, kantur = false) {
  const n = S.nu, m = kantur ? 1 : 40, g = new THREE.BufferGeometry(), P: number[] = [], V: number[] = [], U: number[] = [], i: number[] = [], z = new THREE.Vector3(0, 0, 1)
  const rada = (f: (c: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, r: (h: number) => number, kk: number) => void) => { for (let q = 0; q <= n; q++) {
    const c = v3(S.c, q), A = v3(S.a, q).normalize(), B = v3(S.b, q).normalize(), t = A.clone().cross(B).normalize(), a = z.clone().addScaledVector(t, -z.dot(t)).normalize(), b = t.clone().cross(a), h0 = Math.atan2(a.dot(B), a.dot(A))
    f(c, a, b, (w) => { const x = ((((w + h0) / TAU) % 1) + 1) % 1 * S.nv, j = Math.floor(x), e = x - j; return S.r[q * S.nv + (j % S.nv)] * (1 - e) + S.r[q * S.nv + ((j + 1) % S.nv)] * e }, q)
  } }
  const setja = (o: number) => { for (let q = 0; q < n; q++) for (let j = 0; j < m; j++) { const a = o + q * (m + 1) + j, c = a + m + 1; if (!snua) i.push(a, a + 1, c, a + 1, c + 1, c); else i.push(a, c, a + 1, a + 1, c, c + 1) } }
  if (kantur) for (const w of [h, TAU - h]) { const o = P.length / 3; rada((c, a, b, r, q) => { for (let j = 0; j < 2; j++) { const R = r(w) * (j ? k : 1), d = a.clone().multiplyScalar(Math.cos(w)).addScaledVector(b, Math.sin(w)), e = a.clone().multiplyScalar(-Math.sin(w)).addScaledVector(b, Math.cos(w)).multiplyScalar(w < Math.PI ? -1 : 1), p = c.clone().addScaledVector(d, R); P.push(p.x, p.y, p.z); V.push(e.x, e.y, e.z); U.push(q / n, j) } }); const l = i.length; setja(o); if (w < Math.PI) for (let q = l; q < i.length; q += 3) { const x = i[q]; i[q] = i[q + 1]; i[q + 1] = x } }
  else { rada((c, a, b, r, q) => { for (let j = 0; j <= m; j++) { const w = h + ((TAU - 2 * h) * j) / m, d = a.clone().multiplyScalar(Math.cos(w)).addScaledVector(b, Math.sin(w)), p = c.clone().addScaledVector(d, r(w) * k); P.push(p.x, p.y, p.z); V.push(d.x * (snua ? -1 : 1), d.y * (snua ? -1 : 1), d.z * (snua ? -1 : 1)); U.push(q / n, w) } }); setja(0) }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(i)
  return g
}
