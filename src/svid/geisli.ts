import type * as THREE from 'three'

/** Finnur hvar geisli beint á móti áhorfandanum (niður z-ásinn) lendir fyrst á neti. Þríhyrningunum er raðað í reiti einu sinni, svo mörg hundruð leitir taki enga stund.
 *  Aðeins framhliðar teljast og ekkert ofan við efst. Skilar z eða null. */
export function geislaleit(g: THREE.BufferGeometry, efst = Infinity): (x: number, y: number) => number | null {
  const P = g.attributes.position, ix = g.index, T = Math.floor((ix ? ix.count : P.count) / 3), n = 96
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
  const kx = n / (x1 - x0 || 1), ky = n / (y1 - y0 || 1), R: number[][] = Array.from({ length: n * n }, () => []), r = (v: number) => Math.max(0, Math.min(n - 1, Math.floor(v)))
  for (let t = 0; t < T; t++) {
    const [a, b, c] = [0, 1, 2].map((k) => (ix ? ix.getX(t * 3 + k) : t * 3 + k)), ax = P.getX(a), ay = P.getY(a), bx = P.getX(b), by = P.getY(b), cx = P.getX(c), cy = P.getY(c)
    if ((bx - ax) * (cy - ay) - (cx - ax) * (by - ay) <= 0) continue
    const i1 = r((Math.max(ax, bx, cx) - x0) * kx), j1 = r((Math.max(ay, by, cy) - y0) * ky), i0 = r((Math.min(ax, bx, cx) - x0) * kx)
    for (let j = r((Math.min(ay, by, cy) - y0) * ky); j <= j1; j++) for (let i = i0; i <= i1; i++) R[j * n + i].push(a, b, c)
  }
  return (x, y) => {
    if (x < x0 || x > x1 || y < y0 || y > y1) return null
    const L = R[r((y - y0) * ky) * n + r((x - x0) * kx)]; let z = -Infinity
    for (let i = 0; i < L.length; i += 3) {
      const a = L[i], b = L[i + 1], c = L[i + 2], ax = P.getX(a) - x, ay = P.getY(a) - y, bx = P.getX(b) - x, by = P.getY(b) - y, cx = P.getX(c) - x, cy = P.getY(c) - y
      const u = bx * cy - cx * by, v = cx * ay - ax * cy, w = ax * by - bx * ay
      if (u < 0 || v < 0 || w < 0) continue
      const q = (u * P.getZ(a) + v * P.getZ(b) + w * P.getZ(c)) / (u + v + w); if (q > z && q <= efst) z = q
    }
    return z === -Infinity ? null : z
  }
}
