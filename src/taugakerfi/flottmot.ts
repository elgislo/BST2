import * as THREE from 'three'

/** Form úr hylkjum og kúlum sem renna mjúklega saman og verða að einu neti með liðum (surface nets). Hundurinn og skórnir eru smíðaðir hér. */
export type P3 = [number, number, number]
export interface Bitur { a: P3; b: P3; r: number; s?: number; /** Flatar kúluna: skalar fjarlægð á hverjum ás. */ k?: P3; lidur: number; litur: string; /** Mýkt samrunans. */ m?: number; hopur?: number }
interface B2 { ax: number; ay: number; az: number; dx: number; dy: number; dz: number; l2: number; r: number; s: number; kx: number; ky: number; kz: number; km: number; lidur: number; c: THREE.Color; m: number; hopur: number }
const fjar = (p: B2, x: number, y: number, z: number) => {
  const X = (x - p.ax) * p.kx, Y = (y - p.ay) * p.ky, Z = (z - p.az) * p.kz, t = p.l2 ? Math.min(1, Math.max(0, (X * p.dx + Y * p.dy + Z * p.dz) / p.l2)) : 0
  return (Math.hypot(X - p.dx * t, Y - p.dy * t, Z - p.dz * t) - p.r - (p.s - p.r) * t) / p.km
}
const smin = (a: number, b: number, k: number) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25 }
export function mota(bitar: Bitur[], fra: P3, til: P3, mask: number, hrjuft?: (x: number, y: number, z: number) => number, skera?: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const P: B2[] = bitar.map((q) => { const k = q.k ?? [1, 1, 1]; const dx = (q.b[0] - q.a[0]) * k[0], dy = (q.b[1] - q.a[1]) * k[1], dz = (q.b[2] - q.a[2]) * k[2]; return { ax: q.a[0], ay: q.a[1], az: q.a[2], dx, dy, dz, l2: dx * dx + dy * dy + dz * dz, r: q.r, s: q.s ?? q.r, kx: k[0], ky: k[1], kz: k[2], km: Math.max(...k), lidur: q.lidur, c: new THREE.Color(q.litur), m: q.m ?? 0.35, hopur: q.hopur ?? 0 } })
  const D = (x: number, y: number, z: number) => { let d = 9; for (const p of P) d = smin(d, fjar(p, x, y, z), p.m); if (hrjuft && Math.abs(d) < 0.5) d += hrjuft(x, y, z); return skera ? Math.max(d, skera(x, y, z)) : d }
  const N = [0, 1, 2].map((i) => Math.ceil((til[i] - fra[i]) / mask) + 1), [nx, ny, nz] = N, F = new Float32Array(nx * ny * nz), id = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  // Grófar blokkir fyrst: þar sem ekkert er nærri þarf ekki að reikna hvern punkt.
  const BL = 4
  for (let k = 0; k < nz; k += BL) for (let j = 0; j < ny; j += BL) for (let i = 0; i < nx; i += BL) {
    const h = BL * mask * 0.5, d = D(fra[0] + i * mask + h, fra[1] + j * mask + h, fra[2] + k * mask + h), langt = Math.abs(d) > h * 2.9 + 0.3
    for (let c = k; c < Math.min(nz, k + BL); c++) for (let b = j; b < Math.min(ny, j + BL); b++) for (let a = i; a < Math.min(nx, i + BL); a++) F[id(a, b, c)] = langt ? d : D(fra[0] + a * mask, fra[1] + b * mask, fra[2] + c * mask)
  }
  const V: number[] = [], I: number[] = [], M = new Int32Array(nx * ny * nz).fill(-1)
  const HORN = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], BRUN = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let s = 0; const g = HORN.map(([a, b, c], n) => { const f = F[id(i + a, j + b, k + c)]; if (f < 0) s |= 1 << n; return f }); if (s === 0 || s === 255) continue
    let x = 0, y = 0, z = 0, n = 0
    for (const [a, b] of BRUN) if ((g[a] < 0) !== (g[b] < 0)) { const t = g[a] / (g[a] - g[b]); x += HORN[a][0] + t * (HORN[b][0] - HORN[a][0]); y += HORN[a][1] + t * (HORN[b][1] - HORN[a][1]); z += HORN[a][2] + t * (HORN[b][2] - HORN[a][2]); n++ }
    M[id(i, j, k)] = V.length / 3; V.push(fra[0] + (i + x / n) * mask, fra[1] + (j + y / n) * mask, fra[2] + (k + z / n) * mask)
  }
  const flot = (a: number, b: number, c: number, d: number, snua: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (snua) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d) }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const f = F[id(i, j, k)] < 0
    if (f !== F[id(i + 1, j, k)] < 0) flot(M[id(i, j - 1, k - 1)], M[id(i, j, k - 1)], M[id(i, j, k)], M[id(i, j - 1, k)], !f)
    if (f !== F[id(i, j + 1, k)] < 0) flot(M[id(i - 1, j, k - 1)], M[id(i - 1, j, k)], M[id(i, j, k)], M[id(i, j, k - 1)], !f)
    if (f !== F[id(i, j, k + 1)] < 0) flot(M[id(i - 1, j - 1, k)], M[id(i, j - 1, k)], M[id(i, j, k)], M[id(i - 1, j, k)], !f)
  }
  const n = V.length / 3, NO = new Float32Array(n * 3), C = new Float32Array(n * 3), SI = new Float32Array(n * 4), SW = new Float32Array(n * 4), e = mask * 0.6, lit = new THREE.Color()
  for (let i = 0; i < n; i++) {
    const x = V[i * 3], y = V[i * 3 + 1], z = V[i * 3 + 2], gx = D(x + e, y, z) - D(x - e, y, z), gy = D(x, y + e, z) - D(x, y - e, z), gz = D(x, y, z + e) - D(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1
    NO.set([gx / l, gy / l, gz / l], i * 3)
    const w = new Map<number, number>(); let sum = 0, best = 9; lit.setRGB(0, 0, 0)
    for (const p of P) best = Math.min(best, fjar(p, x, y, z))
    for (const p of P) { const d = fjar(p, x, y, z) - best; if (d > 1.4) continue; const v = Math.exp(-d * 5.5), vc = Math.exp(-d * 11); w.set(p.lidur, (w.get(p.lidur) ?? 0) + v); sum += vc; lit.r += p.c.r * vc; lit.g += p.c.g * vc; lit.b += p.c.b * vc }
    C.set([lit.r / sum, lit.g / sum, lit.b / sum], i * 3)
    const r = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4), t = r.reduce((a, q) => a + q[1], 0); r.forEach(([b, q], j) => { SI[i * 4 + j] = b; SW[i * 4 + j] = q / t })
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('normal', new THREE.BufferAttribute(NO, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3))
  g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.setIndex(I); return g
}
/** Net með liðum sem fylkin í F stýra beint. Engin beinagrind þarf að vera í senunni. */
export function lidanet(g: THREE.BufferGeometry, m: THREE.Material, sk: THREE.Skeleton) { const x = new THREE.SkinnedMesh(g, m); x.bindMode = 'detached'; x.bind(sk, new THREE.Matrix4()); x.frustumCulled = false; x.raycast = () => {}; return x }
export function beinagrind(n: number) { const bein = Array.from({ length: n }, () => new THREE.Bone()), sk = new THREE.Skeleton(bein, bein.map(() => new THREE.Matrix4())); return { sk, stilla: (F: THREE.Matrix4[]) => bein.forEach((b, i) => b.matrixWorld.copy(F[i])) } }
