import * as THREE from 'three'

/** Liðir líkamans í hnitum likami.glb. Öll net í þeim hnitum (húð, æðar, vöðvar, taugar) fá sömu vigt og hreyfast því saman.
 * 0 grind, 1 kviður, 2 brjóst, 3 höfuð, 4–6 vinstri armur (upphandleggur, framhandleggur, hönd), 7–9 hægri, 10–13 vinstri fótur (læri, leggur, fótur, tær), 14–17 hægri. */
export const LIDIR = 18
type P3 = [number, number, number]
const FOR = [-1, 0, 1, 2, 2, 4, 5, 2, 7, 8, 0, 10, 11, 12, 0, 14, 15, 16]
const OXL: P3 = [1.62, 4.45, -0.14], OLN: P3 = [2.13, 1.68, -0.24], ULN: P3 = [2.48, -0.42, 0.2], FING: P3 = [2.7, -2, 0.85], MJ: P3 = [0.82, -0.45, -0.06], HNE: P3 = [0.74, -4.85, -0.1], OKL: P3 = [0.74, -8.55, -0.22], TA: P3 = [1.15, -9.2, 0.75]
const sp = (p: P3): P3 => [-p[0], p[1], p[2]]
export const MIDJUR: P3[] = [[0, 0, -0.2], [0, 1.1, -0.35], [0, 2.5, -0.35], [0, 5.25, -0.25], OXL, OLN, ULN, sp(OXL), sp(OLN), sp(ULN), MJ, HNE, OKL, TA, sp(MJ), sp(HNE), sp(OKL), sp(TA)]
export const GOLF = -9.62

const mj = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
/** Hve langt x er eftir línunni a→b (0 við a, 1 við b) og fjarlægð frá henni. */
function hlut(x: number, y: number, z: number, a: P3, b: P3): [number, number] {
  const u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], t = ((x - a[0]) * u + (y - a[1]) * v + (z - a[2]) * w) / (u * u + v * v + w * w), c = Math.min(1, Math.max(0, t))
  return [t, Math.hypot(x - a[0] - u * c, y - a[1] - v * c, z - a[2] - w * c)]
}
/** Vigt hvers liðar í punkti. Skrifar í I og W á stað j (4 gildi). */
export function vigta(x0: number, y: number, z: number, I: Float32Array, W: Float32Array, j: number) {
  const s = x0 >= 0, x = Math.abs(x0), k = new Float32Array(LIDIR), A = s ? 4 : 7, L = s ? 10 : 14
  const [tu, du] = hlut(x, y, z, OXL, OLN), [tf, df] = hlut(x, y, z, OLN, ULN), [th, dh] = hlut(x, y, z, ULN, FING)
  // Bolurinn er sporaskja sem mjókkar í mittið. Það sem er nær handleggnum en honum fylgir handleggnum.
  const hb = 1.28 + 0.12 * mj(1.5, 3.4, y) - 0.25 * mj(4.2, 5, y), bol = Math.hypot(Math.max(0, x - hb), 0.35 * Math.max(0, Math.abs(z) - 1)), arm = Math.min(du - 0.42, df - 0.34, dh - 0.3)
  let a = y > 5.3 ? 0 : mj(-0.12, 0.34, bol - Math.max(0, arm)) * mj(0.98, 1.6, x + 0.12 * Math.max(0, 4.2 - y))
  if (y < -0.6 && x > 1.95) a = 1
  if (a > 0) {
    const e = mj(0.86, 1.14, tu + (tf > 0 ? tf * 0.35 : 0)), u = mj(0.9, 1.1, tf + (th > 0 ? th * 0.3 : 0)) * e
    k[A] += a * (1 - e); k[A + 1] += a * (e - u); k[A + 2] += a * u
  }
  const b = 1 - a, fot = mj(0.15, -1.35, y - 0.42 * (x - 0.75)) * (y < 0.6 ? 1 : 0)
  if (b > 0) {
    const h = mj(-4.35, -5.3, y), o = mj(-8.2, -8.8, y), t = mj(0.5, 0.95, z) * o
    k[L] += b * fot * (1 - h); k[L + 1] += b * fot * (h - o * h); k[L + 2] += b * fot * h * (o - t); k[L + 3] += b * fot * h * t
    const r = b * (1 - fot), k1 = mj(0.3, 1.9, y), k2 = mj(1.7, 3.1, y), k3 = mj(4.9, 5.75, y + 0.25 * z)
    k[0] += r * (1 - k1); k[1] += r * (k1 - k1 * k2); k[2] += r * k1 * k2 * (1 - k3); k[3] += r * k1 * k2 * k3
  }
  // Fjórir stærstu.
  let sum = 0
  for (let n = 0; n < 4; n++) { let m = 0; for (let i = 1; i < LIDIR; i++) if (k[i] > k[m]) m = i; I[j + n] = m; W[j + n] = k[m]; sum += k[m]; k[m] = -1 }
  for (let n = 0; n < 4; n++) W[j + n] = Math.max(0, W[j + n]) / (sum || 1)
}
/** Sama net með liðum. Upprunalega netið er óbreytt því aðrir kaflar nota það líka. */
export function lidad(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const p = g.attributes.position, n = p.count, I = new Float32Array(n * 4), W = new Float32Array(n * 4), u = new THREE.BufferGeometry()
  for (let i = 0; i < n; i++) vigta(p.getX(i), p.getY(i), p.getZ(i), I, W, i * 4)
  for (const k of Object.keys(g.attributes)) u.setAttribute(k, g.attributes[k])
  u.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); u.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); u.setIndex(g.index); return u
}

// ---- Staða
/** Gráður. x fram, y snúningur, z til hliðar. */
export interface Armur { x: number; z: number; oln: number; inn: number }
export interface Fotur { mx: number; mz: number; hne: number; okl: number; ta: number }
export interface Stada { rot: P3; kvi: P3; brj: P3; hof: P3; a: [Armur, Armur]; f: [Fotur, Fotur]; upp: number; /** Færsla á rótinni, til dæmis við stökk eða fall. */ dz: number }
const lykkja = (L: [number, number][], u: number) => {
  const x = ((u % 1) + 1) % 1; let i = 0; while (i < L.length - 1 && L[i + 1][0] <= x) i++
  const p = (k: number): [number, number] => { const n = L.length, m = ((k % n) + n) % n; return [L[m][0] + Math.floor(k / n), L[m][1]] }
  const [t0, a] = p(i - 1), [t1, b] = p(i), [t2, c] = p(i + 1), [t3, d] = p(i + 2), h = t2 - t1, s = (x - t1) / h, m1 = ((c - a) / (t2 - t0)) * h, m2 = ((d - b) / (t3 - t1)) * h, s2 = s * s, s3 = s2 * s
  return (2 * s3 - 3 * s2 + 1) * b + (s3 - 2 * s2 + s) * m1 + (-2 * s3 + 3 * s2) * c + (s3 - s2) * m2
}
// Eitt skref vinstri fótar: 0 fóturinn lendir, 0,34 hann fer frá jörðu.
const MX: [number, number][] = [[0, 34], [0.12, 22], [0.24, 2], [0.34, -14], [0.44, -12], [0.56, 14], [0.7, 50], [0.8, 60], [0.9, 48]]
const HN: [number, number][] = [[0, 16], [0.13, 40], [0.25, 26], [0.34, 17], [0.44, 58], [0.57, 106], [0.7, 96], [0.82, 50], [0.92, 14]]
const OK: [number, number][] = [[0, -6], [0.13, -20], [0.25, -8], [0.35, 26], [0.46, 22], [0.62, 2], [0.8, -4]]
const TR: [number, number][] = [[0, 8], [0.12, 0], [0.24, 14], [0.33, 30], [0.42, 6], [0.6, 0]]
export interface Hlaup { /** Staður í skrefinu, 0–1. */ u: number; /** 0 stendur, 1 á fullri ferð. */ k: number; /** 0 frísk hreyfing, 1 örþreyta. */ t: number }
export const TOM = (): Stada => ({ rot: [0, 0, 0], kvi: [0, 0, 0], brj: [0, 0, 0], hof: [0, 0, 0], a: [{ x: 0, z: 0, oln: 0, inn: 0 }, { x: 0, z: 0, oln: 0, inn: 0 }], f: [{ mx: 0, mz: 0, hne: 0, okl: 0, ta: 0 }, { mx: 0, mz: 0, hne: 0, okl: 0, ta: 0 }], upp: 0, dz: 0 })
/** Hlaupandi líkami. Þreyta lækkar hnén, beygir bolinn og lætur höfuðið og hendurnar síga. */
export function hlaupa({ u, k, t }: Hlaup, tm: number, s: Stada) {
  const c = Math.cos(u * 6.283), n = Math.sin(u * 6.283), c2 = Math.cos(u * 12.566 + 0.6), lift = k * (1 - 0.42 * t)
  const an = Math.sin(tm * 1.7)
  s.rot[0] = 7 * k + 7 * t * k + c2 * 1.4 * k; s.rot[1] = -9 * c * k; s.rot[2] = 3.2 * n * k + 2 * t * n * k
  s.kvi[0] = 3 * k + 6 * t; s.kvi[1] = 9 * c * k; s.kvi[2] = -2 * n * k
  s.brj[0] = 2 * k + 9 * t + 1.2 * an * (1 - k); s.brj[1] = 13 * c * k; s.brj[2] = -2 * n * k - 3 * t * n * k
  s.hof[0] = -9 * k - 10 * t - c2 * 1.5 * k + 6 * t * Math.sin(u * 12.566); s.hof[1] = -12 * c * k; s.hof[2] = 1.5 * n * k + 7 * t * n * k
  for (const h of [0, 1] as const) {
    const v = u + h * 0.5, F = s.f[h], A = s.a[h], sv = Math.cos((v - 0.06) * 6.283)
    const hatt = lykkja(MX, v), m = hatt > 0 ? hatt * (0.55 + 0.45 * lift) : hatt * (0.6 + 0.4 * lift)
    F.mx = m * k; F.hne = lykkja(HN, v) * k * (0.62 + 0.38 * lift) + 4 * (1 - k); F.okl = lykkja(OK, v) * k; F.ta = lykkja(TR, v) * k; F.mz = 2 * (1 - k) - 3 * k
    // Handleggurinn sveiflast á móti fætinum sömu megin.
    A.x = (-sv * 42 * lift - 8 + 14 * t) * k + 2 * an * (1 - k); A.oln = (96 - 34 * t + 12 * sv) * k + 12 * (1 - k); A.z = 7 * k + 4 * (1 - k); A.inn = (18 - 10 * sv) * k
  }
  const f = (((u * 2) % 1) + 1) % 1; s.upp = f > 0.68 ? 0.95 * lift * Math.sin(((f - 0.68) / 0.32) * Math.PI) : 0; s.dz = 0
}

const D = Math.PI / 180, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1)
const q = new THREE.Quaternion(), r = new THREE.Quaternion(), v = new THREE.Vector3(), m = new THREE.Matrix4()
const SNERT: P3[] = [[0.74, -9.5, -0.7], [1.2, -9.52, 0.7], [1.3, -9.5, 1.42]]
export const FYLKI = () => Array.from({ length: LIDIR }, () => new THREE.Matrix4())
/** Reiknar fylki allra liða. Lægri fóturinn ræður hæðinni svo enginn sökkvi í jörðina. */
export function lidfylki(s: Stada, F: THREE.Matrix4[], fast = true) {
  const set = (i: number, x: number, y: number, z: number) => {
    const c = MIDJUR[i]; q.setFromAxisAngle(Y, y * D).multiply(r.setFromAxisAngle(X, x * D)).multiply(r.setFromAxisAngle(Z, z * D))
    v.set(-c[0], -c[1], -c[2]).applyQuaternion(q); m.makeRotationFromQuaternion(q).setPosition(v.x + c[0], v.y + c[1], v.z + c[2])
    if (FOR[i] < 0) F[i].copy(m); else F[i].multiplyMatrices(F[FOR[i]], m)
  }
  set(0, ...s.rot); set(1, ...s.kvi); set(2, ...s.brj); set(3, ...s.hof)
  for (const h of [0, 1] as const) {
    const g = h ? -1 : 1, A = s.a[h], T = s.f[h], a = h ? 7 : 4, l = h ? 14 : 10
    set(a, A.x, 0, A.z * g); set(a + 1, -A.oln, -A.inn * g, 0); set(a + 2, -A.oln * 0.08, 0, 0)
    set(l, -T.mx, 0, T.mz * g); set(l + 1, T.hne, 0, 0); set(l + 2, T.okl, 0, 0); set(l + 3, -T.ta, 0, 0)
  }
  let y = Infinity
  if (fast) for (const h of [0, 1]) for (let i = 0; i < 3; i++) { const p = SNERT[i]; v.set(h ? -p[0] : p[0], p[1], p[2]).applyMatrix4(F[(h ? 14 : 10) + (i ? 3 : 2)]); y = Math.min(y, v.y) }
  m.makeTranslation(0, (fast ? GOLF - y : 0) + s.upp, s.dz)
  for (const f of F) f.premultiply(m)
}
/** Lengd eins skrefs (tveir fætur) í einingum líkansins, svo fæturnir renni ekki á jörðinni. */
export const skreflengd = (k: number, t: number) => 25 * (0.62 + 0.38 * k * (1 - 0.42 * t))
