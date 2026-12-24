import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, OpinFruma, Kjarni, lerp } from './sameiginlegt/grunnur'

/* ---------- Saltsýrufruma í maga ---------- */
/** Veggur sem fylgir opinni línu, með þykkt og dýpt. */
function veggur(pts: P3[], d: number, th = 0.13) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160), ut: THREE.Vector2[] = [], inn: THREE.Vector2[] = []
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l; ut.push(new THREE.Vector2(p.x + nx * th / 2, p.y + ny * th / 2)); inn.push(new THREE.Vector2(p.x - nx * th / 2, p.y - ny * th / 2)) })
  return new THREE.ExtrudeGeometry(new THREE.Shape([...ut, ...inn.reverse()]), { depth: d, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 })
}
const UTL: P3[] = ([[-0.62, 1.95], [-0.68, 1], [-0.62, 0], [-0.45, -0.75], [0, -1.05], [0.45, -0.75], [0.62, 0], [0.68, 1], [0.62, 1.95], [0.95, 2.2], [1.9, 2.25], [2.9, 1.95], [3.15, 0.8], [2.95, -1.2], [2.3, -2.5], [0, -2.75], [-2.3, -2.5], [-2.95, -1.2], [-3.15, 0.8], [-2.9, 1.95], [-1.9, 2.25], [-0.95, 2.2], [-0.62, 1.95]] as [number, number][]).map(([x, y]) => [x, y, 0] as P3)
const DAELUR: { p: P3; a: number }[] = [...[1.45, 0.65, -0.15].flatMap((y) => [{ p: [-0.78, y, -0.3] as P3, a: -Math.PI / 2 }, { p: [0.78, y, -0.3] as P3, a: Math.PI / 2 }]), { p: [-0.36, -1.02, -0.3], a: -0.5 }, { p: [0.36, -1.02, -0.3], a: 0.5 }]
export function Syra({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-omeprazol'), L = useMjukt(lyf ? 1 : 0, 0.7), hm = useVef({ a: '#e0a0b8', b: '#a5567a', tid: 3, hryf: 0.012, gljai: 0.6 }), um = useVef({ a: '#7c3a58', b: '#4a1f3a', tid: 1.4, hryf: 0.03, gljai: 0.2 }), da = useVef({ a: '#f0c25a', b: '#9a6a1e', tid: 2.4, hryf: 0.03 }), litur = useMemo(() => [new THREE.Color('#f0c25a'), new THREE.Color('#75707e')], [])
  const vg = useMemo(() => veggur(UTL, 1.5), []), bak = useMemo(() => new THREE.ShapeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(UTL.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160).map((p) => new THREE.Vector2(p.x, p.y)))), [])
  useFrame(() => { da.color.copy(litur[0]).lerp(litur[1], L.current) })
  return <group position={[0.75, -0.15, 0]}>
    <mesh geometry={bak} material={um} position={[0, 0, -1.45]} raycast={() => null} /><mesh geometry={vg} material={hm} position={[0, 0, -1.5]} raycast={() => null} />
    {[-6.5, 6.5].map((x) => <OpinFruma key={x} x={x} y={-0.25} w={6.2} h={5} d={1.5} a="#7c3a58" b="#4a1f3a" himna="#d794ae" />)}
    <Kjarni p={[-1.75, -1.5, -0.75]} r={0.62} />
    {DAELUR.map((d, i) => <group key={i} position={d.p} rotation={[0, 0, d.a]} scale={0.115}><mesh geometry={g.mark} material={da} raycast={() => null} /></group>)}
    {/* Sýran fer upp rásina og út í magann */}
    <Agnir n={150} litur="#e6ff4a" ljos={0.9} r={0.07} f={(i, t, o) => {
      if (slembi(i, 6) < L.current * 0.84) return false; const d = DAELUR[i % 8], u = (slembi(i) + t * 0.1) % 1, s = Math.sign(d.p[0]), x0 = d.p[0] - s * 0.35, q = mjuk(0, 0.25, u)
      if (u < 0.55) o.position.set(lerp(x0, (slembi(i, 1) - 0.5) * 0.7, q), lerp(d.p[1], 2.4, mjuk(0.08, 0.55, u)), -0.1 + slembi(i, 2) * 0.3)
      else { const w = (u - 0.55) / 0.45; o.position.set((slembi(i, 1) - 0.5) * (0.7 + w * 13), 2.4 + w * 1.9 * (0.4 + slembi(i, 3)), (slembi(i, 2) - 0.6) * 2 * w) }
      o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6))
    }} />
    {/* Lyfið kemur úr blóðinu, gegnum frumuna og út í rásina */}
    <Agnir n={36} litur="#c48aff" ljos={0.9} r={0.09} f={(i, t, o) => {
      if (L.current < 0.05) return false; const d = DAELUR[i % 8], s = Math.sign(d.p[0])
      if (i < 16) { const k = mjuk(0.45, 0.95, L.current); if (k < 0.02) return false; o.position.set(d.p[0] - s * 0.3, d.p[1] + (i < 8 ? 0.09 : -0.09), 0.1); o.scale.setScalar(k * 1.15); return }
      const u = (slembi(i) + t * 0.09) % 1, x = (slembi(i, 1) - 0.5) * 4; o.position.set(lerp(x, (slembi(i, 4) - 0.5) * 0.6, mjuk(0.35, 0.85, u)), lerp(-3.4, 0.6 + slembi(i, 3), mjuk(0.05, 1, u)), 0.25); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7) * Math.min(1, L.current * 2))
    }} />
    <group position={[0, -3.35, -0.4]}><Aedabutur y={0} r={0.5} l={15} korn={26} /></group>
    <Merki position={[-3.2, 3.05, 0]} texti={lyf ? 'Minni magasýra' : 'Magasýra'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[2.5, -1.7, 0.1]} texti="Saltsýrufruma" flokkur="daufur" /><Merki position={[0.95, 0.65, 0.1]} hlid={70} texti={lyf ? 'Dælurnar eru lokaðar' : 'Prótónudælur'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[3.4, -3.35, 0.2]} texti="Háræð" flokkur="daufur" />
  </group>
}
