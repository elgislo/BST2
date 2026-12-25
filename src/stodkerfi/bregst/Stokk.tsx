import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { beygjuefni } from '../sameiginlegt/beinefni'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { pipa, saman, V } from '../sameiginlegt/form'

export type Kollagen = 'heilt' | 'minna' | 'gallad'
/** Stökk bein. haed 0–1 er fallhæð lóðsins, sleppa telur föllin og brotid segir hvort beinið fór. */
export const OI = { gerd: 'heilt' as Kollagen, haed: 0.4, sleppa: 0, brotid: false, lendir: 0 }
export const nyttOI = () => Object.assign(OI, { brotid: false, lendir: 0 })
/** Fallhæðin sem beinið þolir. */
const THOL: Record<Kollagen, number> = { heilt: 9, minna: 0.62, gallad: 0.16 }
const HL = 1.85, NS = 8, simi = matchMedia('(max-width: 760px)').matches
/** Þrefaldur gormur. Gallaður gormur vindst rétt fyrst en rofnar svo upp frá gallanum. */
function gormur(galli: number) {
  return saman([0, 1, 2].map((k) => pipa(Array.from({ length: 70 }, (_, i) => { const u = i / 69, x = -1.15 + 2.3 * u, d = Math.max(0, u - galli), w = Math.min(u, galli) * 24 + k * 2.094 + d * (3 + k * 2), r = 0.055 + d * (0.36 + 0.12 * k); return V(x, r * Math.cos(w), r * Math.sin(w) * 0.7) }), 0.036, 150, 9)))
}
export function Stokk() {
  const { nodes } = useLikanskra('./models/stod-bein.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const mB = useMemo(() => beygjuefni(HL, [0, 0, -1]), [])
  const F = useMemo(() => ({ kula: new THREE.SphereGeometry(0.3, 40, 28), hv: new THREE.TorusGeometry(0.1, 0.028, 12, 28), stod: saman([new THREE.CylinderGeometry(0.15, 0.15, 1.1, 30).rotateX(Math.PI / 2), new THREE.BoxGeometry(0.34, 1.3, 0.9).translate(0, -0.72, 0)]), brot: new THREE.TetrahedronGeometry(1, 0), heil: gormur(1), gol: [gormur(0.3), gormur(0.48), gormur(0.62)], galli: new THREE.IcosahedronGeometry(0.075, 1) }), [])
  const E = useMemo(() => ({ lod: efni('#3f4651', { metalness: 0.8, roughness: 0.28 }), stod: efni('#4c434b', { roughness: 0.65 }), brot: efni('#eadcc0'), kol: efni('#e98a86'), kolG: efni('#a8596a'), galli: efni('#ffd24a', { emissiveIntensity: 0.6 }) }), [])
  const lod = useRef<THREE.Group>(null), bein = useRef<THREE.Group>(null), s = useRef({ n: OI.sleppa, y: 1, v: 0, fellur: false, b: 0, bv: 0, r: 0, tb: 0, bid: 0, mjo: 1 }), kol = useRef<(THREE.Group | null)[]>([])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.033), c = s.current, u = mB.userData.u, g = OI.gerd, yh = 0.62 + OI.haed * 2.1
    if (OI.sleppa !== c.n) { c.n = OI.sleppa; if (!OI.brotid) { c.fellur = true; c.v = 0; c.bid = 0 } }
    const yf = 0.42 - c.b
    if (c.fellur) {
      c.v -= 15 * dt; c.y += c.v * dt
      if (!OI.brotid && c.y < yf && c.v < 0) {
        OI.lendir++
        if (OI.haed > THOL[g]) { OI.brotid = true; c.tb = 0 } else { c.bv += -c.v * 0.7; c.v = -c.v * 0.34; c.y = yf }
      }
      c.bid += dt; if (c.bid > (OI.brotid ? 2.4 : 1.7) && !OI.brotid) c.fellur = false
      if (c.y < -4) { c.y = -4; c.v = 0 }
    } else if (!OI.brotid) { c.y += (yh - c.y) * (1 - Math.exp(-dt * 6)); c.v = 0 } else c.y = -4
    if (!OI.brotid) { c.tb = 0; if (c.y <= -3.9 && !c.fellur) c.y = yh + 1 } else c.tb += dt
    const grunn = g === 'gallad' ? 0.2 : g === 'minna' ? 0.03 : 0, mark = OI.brotid ? 0.66 : grunn; c.bv += (-(c.b - mark) * (OI.brotid ? 60 : 420) - c.bv * (OI.brotid ? 9 : 11)) * dt; c.b += c.bv * dt; c.b = Math.min(0.9, c.b)
    c.r += ((OI.brotid ? 1 : 0) - c.r) * (1 - Math.exp(-dt * 24)); u.uB.value = c.b; u.uR.value = c.r; u.uS.value = Math.min(1, Math.abs(c.b - grunn) * 6) * (1 - c.r)
    c.mjo += ((g === 'gallad' ? 0.72 : g === 'minna' ? 0.9 : 1) - c.mjo) * (1 - Math.exp(-dt * 5)); bein.current!.scale.set(1, c.mjo, c.mjo)
    lod.current!.position.y = c.y; lod.current!.visible = c.y > -3.8
    kol.current.forEach((m, i) => { if (!m) return; const synt = g !== 'minna' || i % 2 === 0; m.scale.setScalar(m.scale.x + ((synt ? 1 : 0.0001) - m.scale.x) * (1 - Math.exp(-dt * 5))); const ill = g === 'gallad' && i % 4 !== 3; m.children[0].visible = !ill; m.children[1].visible = m.children[2].visible = ill })
  })
  return <>
    <group position={simi ? [-0.95, -0.45, 0] : [-1.05, -0.35, 0]} scale={simi ? 0.72 : 0.9}>
      <group ref={bein}><group rotation={[0, 0, Math.PI / 2]}><group rotation={[0, Math.PI / 2, 0]}><mesh geometry={nodes.laerleggur.geometry} material={mB} raycast={() => null} frustumCulled={false} /></group></group></group>
      {[-HL, HL].map((x) => <mesh key={x} geometry={F.stod} material={E.stod} position={[x, -0.33, 0]} raycast={() => null} />)}
      <group ref={lod}><mesh geometry={F.kula} material={E.lod} raycast={() => null} /><mesh geometry={F.hv} material={E.lod} position={[0, 0.36, 0]} raycast={() => null} /></group>
      <Eintok n={22} geo={F.brot} efni={E.brot} f={(i, o) => { if (!OI.brotid) return false; const t = s.current.tb, a = slembi(i) * 6.28, v = 0.7 + 2 * slembi(i, 1); o.position.set(Math.cos(a) * v * t * 0.8, -0.3 + slembi(i, 2) * 2.4 * t - 4.9 * t * t, Math.sin(a) * v * t); o.rotation.set(t * 6 * slembi(i, 3), t * 5, i); o.scale.setScalar(0.03 + 0.05 * slembi(i, 4)) }} />
    </group>
    <group position={simi ? [1.75, 0.35, 0.2] : [2.55, 0, 0.3]} scale={simi ? 0.72 : 0.92} rotation={[0, -0.25, 0]}>
      {Array.from({ length: NS }, (_, i) => <group key={i} ref={(e) => { kol.current[i] = e }} position={[(i % 2) * 0.22 - 0.1, 1.55 - i * 0.44, (i % 2) * -0.2]}><mesh geometry={F.heil} material={E.kol} raycast={() => null} /><mesh geometry={F.gol[i % 3]} material={E.kolG} raycast={() => null} /><mesh geometry={F.galli} material={E.galli} position={[-1.15 + 2.3 * [0.3, 0.48, 0.62][i % 3], 0.05, 0.06]} raycast={() => null} /></group>)}
      <Merki position={[0, 2.0, 0]} texti="Kollagen af gerð I" />
      <Merki position={[-0.45, 1.6, 0.1]} hlid={-34} flokkur="lina" texti="Stökkbreyting" breyta={(e) => { e.style.opacity = OI.gerd === 'gallad' && mjuk(0, 1, s.current.mjo) < 0.95 && !simi ? '1' : '0' }} />
    </group>
  </>
}
