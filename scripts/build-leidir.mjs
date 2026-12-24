// Finnur raunverulegar leiðir um æðalíkönin (stysta leið eftir yfirborði, dregin inn að miðlínu).
// Notkun: node scripts/build-leidir.mjs   -> src/data/leidir.json
import fs from 'node:fs'
import { NodeIO } from '@gltf-transform/core'
const io = new NodeIO()
const lesa = async (f, n, o = [0, 0, 0]) => { const d = await io.read(`public/models/${f}.glb`); const m = d.getRoot().listNodes().find((x) => x.getName() === n).getMesh().listPrimitives()[0]; const a = m.getAttribute('POSITION').getArray(); return { p: Float32Array.from(a, (x, i) => x + o[i % 3]), i: m.getIndices().getArray() } }
const saman = (...m) => { const p = [], i = []; for (const x of m) { const b = p.length / 3; for (const v of x.p) p.push(v); for (const v of x.i) i.push(v + b) } return { p: Float32Array.from(p), i } }
const R = 0.09
function net({ p, i }) {
  const n = p.length / 3, g = new Map(), k = (x, y, z) => `${Math.floor(x / R)},${Math.floor(y / R)},${Math.floor(z / R)}`
  for (let a = 0; a < n; a++) { const q = k(p[a * 3], p[a * 3 + 1], p[a * 3 + 2]); if (!g.has(q)) g.set(q, []); g.get(q).push(a) }
  const e = Array.from({ length: n }, () => [])
  const d = (a, b) => Math.hypot(p[a * 3] - p[b * 3], p[a * 3 + 1] - p[b * 3 + 1], p[a * 3 + 2] - p[b * 3 + 2])
  for (let t = 0; t < i.length; t += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const x = i[t + a], y = i[t + b]; e[x].push([y, d(x, y)]); e[y].push([x, d(x, y)]) }
  const nalaegt = (x, y, z, r) => { const u = [], m = Math.ceil(r / R); for (let a = -m; a <= m; a++) for (let b = -m; b <= m; b++) for (let c = -m; c <= m; c++) for (const v of g.get(k(x + a * R, y + b * R, z + c * R)) ?? []) { const l = Math.hypot(p[v * 3] - x, p[v * 3 + 1] - y, p[v * 3 + 2] - z); if (l < r) u.push([v, l]) } return u }
  // hlutar líkansins snertast ekki alltaf: tengja nálæga punkta á milli hluta með álagi
  const hl = new Int32Array(n).fill(-1); let h = 0
  for (let a = 0; a < n; a++) if (hl[a] < 0) { const s = [a]; hl[a] = h; while (s.length) for (const [b] of e[s.pop()]) if (hl[b] < 0) { hl[b] = h; s.push(b) } h++ }
  for (let a = 0; a < n; a++) for (const [b, l] of nalaegt(p[a * 3], p[a * 3 + 1], p[a * 3 + 2], R)) if (hl[a] !== hl[b]) e[a].push([b, l * 4 + 0.05])
  console.log('hlutar', h, 'punktar', n)
  return { p, e, n, d, nalaegt, naest: (q) => { let m = 9e9, u = 0; for (let a = 0; a < n; a++) { const l = Math.hypot(p[a * 3] - q[0], p[a * 3 + 1] - q[1], p[a * 3 + 2] - q[2]); if (l < m) { m = l; u = a } } return [u, m] } }
}
function dijkstra(N, s) {
  const D = new Float64Array(N.n).fill(Infinity), F = new Int32Array(N.n).fill(-1), q = [[0, s]]; D[s] = 0
  const upp = (i) => { while (i) { const j = (i - 1) >> 1; if (q[j][0] <= q[i][0]) break; [q[i], q[j]] = [q[j], q[i]]; i = j } }
  const nid = () => { let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < q.length && q[c][0] < q[m][0]) m = c; if (m === i) return; [q[i], q[m]] = [q[m], q[i]]; i = m } }
  while (q.length) { const [d, a] = q[0]; const l = q.pop(); if (q.length) { q[0] = l; nid() } if (d > D[a]) continue; for (const [b, w] of N.e[a]) if (d + w < D[b]) { D[b] = d + w; F[b] = a; q.push([D[b], b]); upp(q.length - 1) } }
  return { D, F }
}
function leid(N, dj, enda) {
  // nálægasti punktur sem næst frá hjartanu
  let m = 9e9, a = -1
  for (let v = 0; v < N.n; v++) if (dj.D[v] < Infinity) { const l = Math.hypot(N.p[v * 3] - enda[0], N.p[v * 3 + 1] - enda[1], N.p[v * 3 + 2] - enda[2]); if (l < m) { m = l; a = v } }
  const u = []; for (let v = a; v >= 0; v = dj.F[v]) u.push([...N.p.slice(v * 3, v * 3 + 3)])
  u.reverse()
  let q = jafna(u, 0.08)
  // miðlína: meðaltal nálægra punkta á sama æðarbúti
  q = q.map(([x, y, z], i) => { const f = q[Math.max(0, i - 2)], t = q[Math.min(q.length - 1, i + 2)], s = [t[0] - f[0], t[1] - f[1], t[2] - f[2]], l = Math.hypot(...s) || 1; const n = N.nalaegt(x, y, z, 0.16).filter(([v]) => Math.abs((N.p[v * 3] - x) * s[0] + (N.p[v * 3 + 1] - y) * s[1] + (N.p[v * 3 + 2] - z) * s[2]) / l < 0.05); if (!n.length) return [x, y, z]; const c = [0, 0, 0]; for (const [v] of n) for (let k = 0; k < 3; k++) c[k] += N.p[v * 3 + k] / n.length; return c })
  for (let r = 0; r < 4; r++) q = q.map((c, i) => i && i < q.length - 1 ? c.map((x, k) => (q[i - 1][k] + 2 * x + q[i + 1][k]) / 4) : c)
  return { p: jafna(q, 0.14).map((c) => c.map((x) => +x.toFixed(2))), bil: +m.toFixed(2) }
}
function jafna(u, s) { const o = [u[0]]; let r = 0; for (let i = 1; i < u.length; i++) { let a = u[i - 1]; const b = u[i]; let l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); while (r + l >= s && l > 0) { const t = (s - r) / l; a = a.map((x, k) => x + (b[k] - x) * t); o.push(a); l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); r = 0 } r += l } o.push(u.at(-1)); return o }

const STADIR = {
  heiladingull: [0, 6.75, 0.15], heili: [0.5, 7.2, 0], heilakongull: [0, 6.94, -0.25], hals: [0.15, 5.25, 0.35], halsh: [-0.15, 5.25, 0.35], hostarkirtill: [0, 4.5, 0.5], brjostv: [0.8, 3.9, 0.9], brjosth: [-0.8, 3.9, 0.9],
  hjarta: [0.4, 3.6, 0.5], lifur: [-0.3, 2.6, 0.3], magi: [0.4, 2.3, 0.4], bris: [0.12, 1.95, 0.25], milta: [0.75, 2.35, 0.05], nyrahettav: [0.6, 2.35, -0.05], nyrahettah: [-0.5, 2.3, -0.05], nyrav: [0.65, 1.9, -0.05], nyrah: [-0.65, 1.75, -0.05],
  tharmar: [0, 1, 0.5], leg: [0.05, -0.35, 0.1], eggjav: [0.5, 0.05, 0.1], eggjah: [-0.5, 0.05, 0.1], eistu: [-0.02, -1.4, 0.6], laeriv: [0.95, -2.6, 0], laerih: [-0.95, -2.6, 0], kalfiv: [1.2, -6, -0.1], kalfih: [-1.2, -6, -0.1], handv: [2.6, 1.6, 0.1], handh: [-2.6, 1.6, 0.1], fotv: [1.2, -8.6, 0.2], foth: [-1.2, -8.6, 0.2],
}
const Sl = net(await lesa('aedar', 'slagaedar')), Bl = net(saman(await lesa('aedar', 'blaaedar'))), Po = net(saman(await lesa('bris', 'portaed', [.12, 1.95, .3]), await lesa('bris', 'miltisblaaed', [.12, 1.95, .3]), await lesa('bris', 'hengisblaaed', [.12, 1.95, .3])))
const Ls = net(await lesa('aedar', 'lungnaslagaedar')), Lb = net(await lesa('aedar', 'lungnablaaedar'))
const O = {}
const fall = (N, fra, st) => { const [s, b] = N.naest(fra); console.log('upphaf', b.toFixed(2)); const dj = dijkstra(N, s); return Object.fromEntries(Object.entries(st).map(([n, q]) => { const l = leid(N, dj, q); console.log(' ', n, l.p.length, 'bil', l.bil); return [n, l.p] })) }
O.slag = fall(Sl, [0.19, 4.05, 0.27], STADIR)
O.blaa = Object.fromEntries(Object.entries(fall(Bl, [-0.13, 4.25, 0.28], STADIR)).map(([n, l]) => [n, l.reverse()]))
O.port = Object.fromEntries(Object.entries(fall(Po, [-0.2, 2.62, 0.5], { bris: [0.15, 2.1, 0.2], tharmar: [-0.45, 0.9, 0.45], milta: [0.95, 2.3, 0.05], magi: [0.4, 2.2, 0.2] })).map(([n, l]) => [n, l.reverse()]))
const LU = { h: [-0.85, 3.7, 0.1], v: [0.9, 3.7, 0.1], ho: [-0.7, 4.7, 0], vo: [0.7, 4.7, 0] }
O.lungut = fall(Ls, [0.25, 4.2, 0.5], LU)
O.lunginn = Object.fromEntries(Object.entries(fall(Lb, [0.14, 3.95, 0.05], LU)).map(([n, l]) => [n, l.reverse()]))
fs.writeFileSync('src/data/leidir.json', JSON.stringify(O)); console.log(fs.statSync('src/data/leidir.json').size)
