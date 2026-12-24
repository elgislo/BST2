import { useMemo } from 'react'
import * as THREE from 'three'
import { useVef } from '../../../sjukdomar/Senur'
import type { P2 } from './grunnur'

/** Holur snúningsbolur með þykkan vegg, opinn að framan. Skurðfletirnir fylgja með. */
function skel(pk: P2[], th: number, op: number) {
  const s = new THREE.CatmullRomCurve3(pk.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(90), inn: THREE.Vector2[] = [], ut: THREE.Vector2[] = []
  s.forEach((p, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; ut.push(new THREE.Vector2(Math.max(0, p.x), p.y)); inn.push(new THREE.Vector2(Math.max(0, p.x + ((b.y - a.y) / l) * th), p.y - ((b.x - a.x) / l) * th)) })
  const form = [...ut, ...inn.reverse()], g = new THREE.LatheGeometry([...form, form[0]], 110, op, Math.PI * 2 - 2 * op), lok = new THREE.ShapeGeometry(new THREE.Shape(form))
  return { g, lok }
}
const OPID = 1.15
/** Útlínur taugaendans að ofan og frumunnar sem tekur við að neðan. */
export const FYRRI: P2[] = [[0, 0.28], [1.1, 0.3], [1.85, 0.5], [2.3, 1.05], [2.15, 1.75], [1.35, 2.4], [0.72, 2.95], [0.55, 3.7], [0.55, 6]]
export const SEINNI: P2[] = [[0.6, -7], [0.6, -4.2], [0.85, -3.5], [1.7, -2.75], [2.5, -2.05], [2.75, -1.35], [2.35, -0.78], [1.3, -0.62], [0, -0.6]]
export function Skel({ pk, a, b }: { pk: P2[]; a: string; b: string }) {
  const e = useVef({ a, b, tid: 2.2, hryf: 0.012, gljai: 0.5 }), { g, lok } = useMemo(() => skel(pk, 0.13, OPID), [pk])
  useMemo(() => { e.side = THREE.DoubleSide }, [e])
  return <><mesh geometry={g} material={e} raycast={() => null} />{[OPID, -OPID].map((f) => <mesh key={f} geometry={lok} material={e} rotation={[0, f - Math.PI / 2, 0]} raycast={() => null} />)}</>
}
