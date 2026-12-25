// Klippir berklinga í likon/loft.glb sem standa út úr lungnablöðunum í likon/ondun.glb. Keyrt eftir build-lungu.mjs ondun.
import { NodeIO } from '@gltf-transform/core'
import { prune } from '@gltf-transform/functions'
const io = new NodeIO(), L = await io.read('likon/ondun.glb'), d = await io.read('likon/loft.glb')
const na = (doc, n) => { const x = doc.getRoot().listNodes().find((q) => q.getName() === n), p = x.getMesh().listPrimitives()[0]; return { p, pos: p.getAttribute('POSITION').getArray(), idx: p.getIndices().getArray(), t: x.getTranslation(), s: x.getScale() } }
// Reitanet yfir xy-planið með þríhyrningum hvers blaðs. Talið er hve oft geisli eftir z sker yfirborðið.
const R = 0.04, blod = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => {
  const { pos, idx, t, s } = na(L, n), net = new Map(), T = [], v = (i) => [0, 1, 2].map((k) => pos[i * 3 + k] * s[k] + t[k])
  for (let i = 0; i < idx.length; i += 3) { const q = [v(idx[i]), v(idx[i + 1]), v(idx[i + 2])], m = T.push(q) - 1; const f = (k, h) => Math.floor(h(q[0][k], q[1][k], q[2][k]) / R); for (let x = f(0, Math.min); x <= f(0, Math.max); x++) for (let y = f(1, Math.min); y <= f(1, Math.max); y++) { const l = x + ',' + y; net.has(l) ? net.get(l).push(m) : net.set(l, [m]) } }
  return (x, y, z) => { x += 1.7e-6; y += 2.3e-6; let c = 0; for (const m of net.get(Math.floor(x / R) + ',' + Math.floor(y / R)) ?? []) { const [a, b, e] = T[m], D = (b[1] - e[1]) * (a[0] - e[0]) + (e[0] - b[0]) * (a[1] - e[1]); if (!D) continue; const u = ((b[1] - e[1]) * (x - e[0]) + (e[0] - b[0]) * (y - e[1])) / D, w = ((e[1] - a[1]) * (x - e[0]) + (a[0] - e[0]) * (y - e[1])) / D; if (u >= 0 && w >= 0 && u + w <= 1 && u * a[2] + w * b[2] + (1 - u - w) * e[2] > z) c++ } return c % 2 === 1 }
})
// Glufurnar á milli blaðanna teljast með, þess vegna er líka gáð aðeins til hliðar.
const V = 0.035, VIK = [[0, 0, 0], [V, 0, 0], [-V, 0, 0], [0, V, 0], [0, -V, 0], [0, 0, V], [0, 0, -V]]
for (const n of ['berklingar', 'smaberkjur', 'geiraberkjur']) {
  const { p, pos, idx, t, s } = na(d, n), N = pos.length / 3, inni = new Uint8Array(N), rot = Int32Array.from({ length: N }, (_, i) => i), finna = (i) => { while (rot[i] !== i) i = rot[i] = rot[rot[i]]; return i }
  for (let i = 0; i < N; i++) { const q = [0, 1, 2].map((k) => pos[i * 3 + k] * s[k] + t[k]); inni[i] = VIK.some((v) => blod.some((f) => f(q[0] + v[0], q[1] + v[1], q[2] + v[2]))) ? 1 : 0 }
  if (n !== 'berklingar') { console.log(n, 'utan blaða:', N - inni.reduce((a, b) => a + b, 0), 'af', N); continue }
  const ut = []; for (let i = 0; i < idx.length; i += 3) if (inni[idx[i]] && inni[idx[i + 1]] && inni[idx[i + 2]]) ut.push(idx[i], idx[i + 1], idx[i + 2])
  // Bútar sem losna frá trénu og eru örsmáir falla líka burt.
  for (let i = 0; i < ut.length; i += 3) { rot[finna(ut[i])] = finna(ut[i + 1]); rot[finna(ut[i + 1])] = finna(ut[i + 2]) }
  const st = new Map(); for (let i = 0; i < ut.length; i += 3) { const r = finna(ut[i]); st.set(r, (st.get(r) ?? 0) + 1) }
  const eftir = []; for (let i = 0; i < ut.length; i += 3) if (st.get(finna(ut[i])) > 5) eftir.push(ut[i], ut[i + 1], ut[i + 2])
  console.log(n, 'þríhyrningar', idx.length / 3, '->', ut.length / 3, '->', eftir.length / 3)
  p.getIndices().setArray(new Uint32Array(eftir))
}
await d.transform(prune()); await io.write('likon/loft.glb', d)
