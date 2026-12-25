import * as THREE from 'three'

const PN = 5.2, kula = new THREE.SphereGeometry(1, 22, 16)
/** Ávöl fruma. Hún fyllir reitinn u, v, w á bilinu -1 til 1 og kort beygir hann á sinn stað. */
export function pudi(kort: (u: number, v: number, w: number, ut: THREE.Vector3) => void) {
  const g = kula.clone(), P = g.attributes.position, N = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3(), n = new THREE.Vector3(), e = 0.02
  const f = (q: number) => Math.sign(q) * Math.abs(q) ** (PN - 1)
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), l = (Math.abs(x) ** PN + Math.abs(y) ** PN + Math.abs(z) ** PN) ** (1 / PN), u = x / l, v = y / l, w = z / l
    kort(u, v, w, a); kort(u + e, v, w, b); kort(u, v + e, w, c); kort(u, v, w + e, d); b.sub(a); c.sub(a); d.sub(a)
    n.set(0, 0, 0).addScaledVector(b, f(u) / b.lengthSq()).addScaledVector(c, f(v) / c.lengthSq()).addScaledVector(d, f(w) / d.lengthSq()).normalize()
    P.setXYZ(i, a.x, a.y, a.z); N.setXYZ(i, n.x, n.y, n.z)
  }
  // Kort sem speglar snýr þríhyrningunum við.
  kort(0, 0, 0, a); kort(e, 0, 0, b); kort(0, e, 0, c); kort(0, 0, e, d); b.sub(a); c.sub(a); d.sub(a)
  if (b.cross(c).dot(d) < 0) { const I = g.index!; for (let i = 0; i < I.count; i += 3) { const t = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, t) } }
  return g
}
