import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import SPEGGOGN from '../../data/mork/escitalopram.json'
import { type P3 } from './sameiginlegt/grunnur'

/* ---------- Spegilmyndir sítalóprams ---------- */
type SpAtom = [string, number, number, number]
const SPEG = (SPEGGOGN as unknown as { speg: { S: SpAtom[]; b: [number, number][]; M: number[][]; t: P3 } }).speg
const HETE: Record<string, string> = { N: '#5a8cff', O: '#ff4a4a', F: '#6be06b' }
/** Kúlur og stafir. ofug speglar hnitin um lóðréttan flöt. */
function Handmynd({ ofug, litur }: { ofug?: boolean; litur: string }) {
  const p = useMemo(() => SPEG.S.map((a) => new THREE.Vector3(ofug ? -a[1] : a[1], a[2], a[3])), [ofug]), s = useMemo(() => SPEG.b.map(([i, j]) => ({ m: p[i].clone().add(p[j]).multiplyScalar(0.5), l: p[i].distanceTo(p[j]), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p[j].clone().sub(p[i]).normalize()) })), [p]), c = useMemo(() => SPEG.S.map((a) => new THREE.Color(HETE[a[0]] ?? litur)), [litur])
  return <><Agnir n={p.length} litur="#fff" lita={(i, o) => { o.copy(c[i]) }} f={(i, _t, o) => { o.position.copy(p[i]) }}><sphereGeometry args={[0.42, 28, 20]} /></Agnir><Agnir n={s.length} litur={litur} ljos={0.15} f={(i, _t, o) => { o.position.copy(s[i].m); o.quaternion.copy(s[i].q); o.scale.set(1, s[i].l, 1) }}><cylinderGeometry args={[0.17, 0.17, 1, 14]} /></Agnir></>
}
/** Fyrst standa myndirnar hvor sínum megin við spegil. Svo er önnur lögð ofan á hina og aðeins hringirnir passa. */
export function Spegill({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 1.1), gs = useRef<THREE.Group>(null), gr = useRef<THREE.Group>(null), gl = useRef<THREE.Mesh>(null), tt = useRef(0)
  const M = useMemo(() => { const m = SPEG.M; return { q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(m[0][0], m[1][0], m[2][0], 0, m[0][1], m[1][1], m[2][1], 0, m[0][2], m[1][2], m[2][2], 0, 0, 0, 0, 1)), t: new THREE.Vector3(...SPEG.t) } }, [])
  const w = useMemo(() => ({ a: new THREE.Quaternion(), b: new THREE.Quaternion(), y: new THREE.Vector3(0, 1, 0), v: new THREE.Vector3() }), [])
  useFrame((_, dt) => {
    tt.current += Math.min(dt, 0.05); const k = L.current, u = mjuk(0, 1, k), h = 0.55 * Math.sin(tt.current * 0.5) + 0.35, bil = 6.7 * (1 - u), s = gs.current, r = gr.current
    if (!s || !r) return
    // Til hliðar snúast þær eins og alvöru spegilmynd, hvor í sína áttina. Saman snúast þær sem ein heild.
    w.a.setFromAxisAngle(w.y, h); s.quaternion.copy(w.a); s.position.set(-bil, 0, 0)
    w.b.setFromAxisAngle(w.y, -h); w.a.multiply(M.q); r.quaternion.slerpQuaternions(w.b, w.a, u)
    w.v.copy(M.t).applyAxisAngle(w.y, h).multiplyScalar(u); r.position.set(bil + w.v.x, w.v.y, w.v.z)
    if (gl.current) { const m = gl.current.material as THREE.MeshPhysicalMaterial; m.opacity = 0.2 * (1 - mjuk(0, 0.5, k)); gl.current.visible = m.opacity > 0.01 }
  })
  return <group position={[0.75, 0.15, 0]} scale={0.41}>
    <group ref={gs}><Handmynd litur="#8fb8ff" /></group><group ref={gr}><Handmynd ofug litur="#ff9d5c" /></group>
    <mesh ref={gl} raycast={() => null} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[9, 12]} /><meshPhysicalMaterial color="#cfe6ff" transparent opacity={0.2} roughness={0.05} metalness={0.2} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    {lyf ? <Merki position={[0, 6, 0]} texti="Hringirnir falla saman, armarnir ekki" flokkur="fremst" /> : <><Merki position={[-6.4, 5.9, 0]} texti="S-mynd: escítalópram" flokkur="fremst" /><Merki position={[6.4, 5.9, 0]} texti="R-mynd" /><Merki position={[0, -6.4, 0]} texti="Spegill" flokkur="daufur" /></>}
  </group>
}
