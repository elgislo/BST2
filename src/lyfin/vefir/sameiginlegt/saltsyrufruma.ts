import * as THREE from 'three'
import type { P3 } from './grunnur'

/** Veggur sem fylgir opinni línu, með þykkt og dýpt. */
export function veggur(pts: P3[], d: number, th = 0.13) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160), ut: THREE.Vector2[] = [], inn: THREE.Vector2[] = []
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l; ut.push(new THREE.Vector2(p.x + nx * th / 2, p.y + ny * th / 2)); inn.push(new THREE.Vector2(p.x - nx * th / 2, p.y - ny * th / 2)) })
  return new THREE.ExtrudeGeometry(new THREE.Shape([...ut, ...inn.reverse()]), { depth: d, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 })
}
/** Útlína saltsýrufrumu með rás ofan í miðjuna. */
export const SELLA: P3[] = ([[-0.62, 1.95], [-0.68, 1], [-0.62, 0], [-0.45, -0.75], [0, -1.05], [0.45, -0.75], [0.62, 0], [0.68, 1], [0.62, 1.95], [0.95, 2.2], [1.9, 2.25], [2.9, 1.95], [3.15, 0.8], [2.95, -1.2], [2.3, -2.5], [0, -2.75], [-2.3, -2.5], [-2.95, -1.2], [-3.15, 0.8], [-2.9, 1.95], [-1.9, 2.25], [-0.95, 2.2], [-0.62, 1.95]] as [number, number][]).map(([x, y]) => [x, y, 0] as P3)
