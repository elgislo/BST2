// node scripts/skoda-glb.mjs <glb> [hnútur] [ás y lágmark hámark skref] : stærð hnúta og sneiðar eftir hæð
import { NodeIO } from '@gltf-transform/core'
const [f, n, a, b, s] = process.argv.slice(2), d = await new NodeIO().read(f)
for (const nd of d.getRoot().listNodes()) { const m = nd.getMesh(); if (!m || (n && nd.getName() !== n)) continue; const A = m.listPrimitives()[0].getAttribute('POSITION'), v = [], q = []; for (let i = 0; i < A.getCount(); i++) v.push(A.getElement(i, q).slice())
  const bb = (v) => [0, 1, 2].map((k) => [Math.min(...v.map((p) => p[k])), Math.max(...v.map((p) => p[k]))].map((x) => x.toFixed(2)).join('..')).join('  ')
  console.log(nd.getName(), v.length, m.listPrimitives()[0].getIndices()?.getCount() / 3, bb(v)); if (a) for (let y = +a; y < +b; y += +s) { const w = v.filter((p) => p[1] >= y && p[1] < y + +s); if (w.length) console.log(' y', y.toFixed(2), bb(w)) } }
