// Sameiginleg reiknirit fyrir líkön sem eru reiknuð úr formúlum: fjarlægðarföll, yfirborðsnet, mýking og skipting þríhyrninga.
/* ---------- Fjarlægðarföll ---------- */
/** Þéttir punktarunu með Catmull-Rom svo pípurnar verði mjúkar. */
export const thetta = (p, k = 6) => { const u = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; u.push(b.map((_, m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))) } } u.push(p.at(-1)); return u }
export const pipa = (p, auka = 0, k = 6) => { const q = thetta(p, k), n = q.length - 1; return (x, y, z) => { let m = 1e9; for (let i = 0; i < n; i++) { const a = q[i], b = q[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = Math.max(0, Math.min(1, (px * ex + py * ey + pz * ez) / (ex * ex + ey * ey + ez * ez + 1e-9))), d = Math.hypot(px - ex * t, py - ey * t, pz - ez * t) - a[3] - (b[3] - a[3]) * t; if (d < m) m = d } return m - auka } }
export const baugur = ({ m, r }, auka = 0) => { const R = r.map((x) => x + auka), l = Math.min(...R); return (x, y, z) => { const q = Math.hypot((x - m[0]) / R[0], (y - m[1]) / R[1], (z - m[2]) / R[2]), g = Math.hypot((x - m[0]) / R[0] ** 2, (y - m[1]) / R[1] ** 2, (z - m[2]) / R[2] ** 2); return q < 1e-4 ? -l : (q * (q - 1)) / g } }
export const smin = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25 }
export const saman = (k, ...f) => (x, y, z) => { let m = 1e9; for (const g of f) m = k ? smin(m, g(x, y, z), k) : Math.min(m, g(x, y, z)); return m }
export const haus = (x, y, z) => { const i = [x, y, z].map(Math.floor), f = [x, y, z].map((v, k) => { const t = v - i[k]; return t * t * (3 - 2 * t) }), h = (a, b, c) => { const s = Math.sin((i[0] + a) * 127.1 + (i[1] + b) * 311.7 + (i[2] + c) * 74.7) * 43758.5453; return s - Math.floor(s) }, l = (a, b, t) => a + (b - a) * t; return l(l(l(h(0, 0, 0), h(1, 0, 0), f[0]), l(h(0, 1, 0), h(1, 1, 0), f[0]), f[1]), l(l(h(0, 0, 1), h(1, 0, 1), f[0]), l(h(0, 1, 1), h(1, 1, 1), f[0]), f[1]), f[2]) }

/** Yfirborðsnet (surface nets). f er neikvætt inni í hlutnum. */
export function net(f, lo, hi, s) {
  const n = lo.map((a, k) => Math.ceil((hi[k] - a) / s) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k)
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const jadar = !i || !j || !k || i === nx - 1 || j === ny - 1 || k === nz - 1; D[I(i, j, k)] = jadar ? s : f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s) }
  const H = new Map(), P = [], T = []
  const r = (i, j, k) => { const c = I(i, j, k); if (H.has(c)) return H.get(c); const q = [0, 0, 0]; let m = 0
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let e = 0; e < 2; e++) for (const [u, v, w] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { if (a + u > 1 || b + v > 1 || e + w > 1) continue; const A = D[I(i + a, j + b, k + e)], B = D[I(i + a + u, j + b + v, k + e + w)]; if (A < 0 !== B < 0) { const t = A / (A - B); q[0] += a + u * t; q[1] += b + v * t; q[2] += e + w * t; m++ } }
    const id = P.length / 3; P.push(lo[0] + (i + q[0] / m) * s, lo[1] + (j + q[1] / m) * s, lo[2] + (k + q[2] / m) * s); H.set(c, id); return id }
  const g = (a, b, c, d, v) => v ? T.push(a, b, c, a, c, d) : T.push(a, c, b, a, d, c)
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const v = D[I(i, j, k)] < 0
    if (v !== D[I(i + 1, j, k)] < 0) g(r(i, j - 1, k - 1), r(i, j, k - 1), r(i, j, k), r(i, j - 1, k), v)
    if (v !== D[I(i, j + 1, k)] < 0) g(r(i - 1, j, k - 1), r(i - 1, j, k), r(i, j, k), r(i, j, k - 1), v)
    if (v !== D[I(i, j, k + 1)] < 0) g(r(i - 1, j - 1, k), r(i, j - 1, k), r(i, j, k), r(i - 1, j, k), v) }
  return { pos: new Float32Array(P), idx: new Uint32Array(T) }
}
export const mykja = ({ pos, idx }, umf) => { const nag = Array.from({ length: pos.length / 3 }, () => new Set()); for (let i = 0; i < idx.length; i += 3) for (let a = 0; a < 3; a++) { nag[idx[i + a]].add(idx[i + (a + 1) % 3]); nag[idx[i + a]].add(idx[i + (a + 2) % 3]) } const P = pos.slice(); for (let u = 0; u < umf; u++) { const Q = P.slice(), m = u % 2 ? -0.52 : 0.5; nag.forEach((N, i) => { for (let c = 0; c < 3; c++) { let s = 0; for (const n of N) s += Q[n * 3 + c]; P[i * 3 + c] = Q[i * 3 + c] + m * (s / N.size - Q[i * 3 + c]) } }) } return { pos: P, idx } }
/** Loop-skipting: hver þríhyrningur verður að fjórum og yfirborðið mýkist. */
export function loop({ pos, idx }) {
  const P = [], E = new Map(), n = pos.length / 3, nag = Array.from({ length: n }, () => new Map()), a3 = (i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], lyk = (a, b) => (a < b ? a + '_' + b : b + '_' + a)
  for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) { const a = idx[i + k], b = idx[i + (k + 1) % 3], c = idx[i + (k + 2) % 3], l = lyk(a, b); if (!E.has(l)) E.set(l, { a, b, o: [] }); E.get(l).o.push(c) }
  for (const { a, b, o } of E.values()) { nag[a].set(b, o.length); nag[b].set(a, o.length) }
  for (let i = 0; i < n; i++) { const p = a3(i), jad = [...nag[i]].filter(([, c]) => c !== 2).map(([k]) => k); if (jad.length === 2) { const [q, w] = jad.map(a3); P.push(...p.map((x, k) => 0.75 * x + 0.125 * (q[k] + w[k]))) } else { const m = nag[i].size, b = m === 3 ? 3 / 16 : 3 / (8 * m), s = [0, 0, 0]; for (const k of nag[i].keys()) a3(k).forEach((x, c) => { s[c] += x }); P.push(...p.map((x, c) => (1 - m * b) * x + b * s[c])) } }
  for (const e of E.values()) { const A = a3(e.a), B = a3(e.b); e.id = P.length / 3; if (e.o.length === 2) { const C = a3(e.o[0]), D = a3(e.o[1]); P.push(...A.map((x, k) => 0.375 * (x + B[k]) + 0.125 * (C[k] + D[k]))) } else P.push(...A.map((x, k) => 0.5 * (x + B[k]))) }
  const T = []; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]], x = E.get(lyk(a, b)).id, y = E.get(lyk(b, c)).id, z = E.get(lyk(c, a)).id; T.push(a, x, z, x, b, y, z, y, c, x, y, z) }
  return { pos: new Float32Array(P), idx: new Uint32Array(T) }
}
export function vigrar(pos, idx) { const n = new Float32Array(pos.length); for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => idx[i + k] * 3), u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const p of [a, b, c]) for (let k = 0; k < 3; k++) n[p + k] += x[k] } for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; for (let k = 0; k < 3; k++) n[i + k] /= l } return n }
