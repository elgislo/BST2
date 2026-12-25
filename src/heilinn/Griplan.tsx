/** Gripla með griplunöbbum. Nabbarnir sem geyma minninguna stækka við nám og upprifjun og rýrna þegar hún dofnar.
 * GL.s er styrkurinn núna, 0 til 1, og GL.blik er 1 rétt eftir upprifjun. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MJO } from '../lifur/efni'
import { useVef } from '../sjukdomar/Senur'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

export const GL = { s: 0, blik: 0 }
const N = MJO ? 15 : 24, HALF = MJO ? 3.1 : 5.6
const leid = new THREE.CatmullRomCurve3([[-9, -0.9, -1.2], [-5.6, -0.35, -0.2], [-2.4, 0.15, 0.25], [1, -0.1, 0], [4.2, 0.3, -0.3], [9, 0.9, -1.6]].map((p) => new THREE.Vector3(...p)), false, 'centripetal')
/** Hver nabbi: staður á griplunni, stefna, grunnstærð og hvort hann tilheyrir minningunni. */
const NABBAR = Array.from({ length: N }, (_, i) => {
  const x = -HALF + ((i + 0.5 + (slembi(i, 1) - 0.5) * 0.5) / N) * HALF * 2; let u = 0.5; for (let k = 0, a = 0, b = 1; k < 24; k++) { u = (a + b) / 2; if (leid.getPoint(u).x < x) a = u; else b = u }
  const p = leid.getPoint(u), a = (i % 2 ? 0.25 : Math.PI + 0.35) + (slembi(i, 2) - 0.5) * 1.1 + (i % 3 === 0 ? 0.9 : 0), n = new THREE.Vector3((slembi(i, 3) - 0.5) * 0.5, Math.cos(a), Math.sin(a)).normalize()
  if (n.z < -0.55) n.z *= -1
  return { p, q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n), g: 0.24 + slembi(i, 4) * 0.2, m: i % 3 === 1 || i % 7 === 2 }
})
const HALS = new THREE.CylinderGeometry(0.075, 0.13, 0.62, 18, 1, true).translate(0, 0.62, 0), HAUS = new THREE.SphereGeometry(1, 36, 28), STILKUR = new THREE.TubeGeometry(leid, 220, 0.4, 30, false)
export function Griplan() {
  const vefur = useVef({ a: '#c98aa8', b: '#7c466c', tid: 2.6, hryf: 0.02, gljai: 0.5 }), minn = useVef({ a: '#ffb45a', b: '#c2603a', tid: 5, hryf: 0.012, gljai: 0.6 }), h = useRef<(THREE.Mesh | null)[]>([]), si = useRef<(THREE.Group | null)[]>([]), s = useRef(0), sima = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8f9cff', emissive: '#8f9cff', emissiveIntensity: 0.1, roughness: 0.5, transparent: true, opacity: 0.6 }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); s.current += (GL.s - s.current) * Math.min(1, d * 3); GL.blik = Math.max(0, GL.blik - d * 0.9)
    minn.emissive.set('#ff9a3a'); minn.emissiveIntensity = 0.08 + 0.3 * s.current + 1.1 * GL.blik; sima.emissiveIntensity = 0.1 + 1.4 * GL.blik
    NABBAR.forEach((n, i) => { const m = h.current[i]; if (!m) return; const r = n.m ? 0.15 + 0.42 * Math.sqrt(s.current) : n.g; m.scale.set(r * 1.06, r * 0.86, r * 1.06); m.position.y = 0.88 + r * 0.5; const e = si.current[i]; if (e) e.position.y = 0.88 + r * 1.36 + 0.24 })
  })
  return <group position={MJO ? [0, 0.9, 0] : [0.9, 0.35, 0]}>
    <mesh geometry={STILKUR} material={vefur} raycast={() => null} />
    {NABBAR.map((n, i) => <group key={i} position={n.p} quaternion={n.q}><mesh geometry={HALS} material={n.m ? minn : vefur} raycast={() => null} /><mesh ref={(e) => { h.current[i] = e }} geometry={HAUS} material={n.m ? minn : vefur} raycast={() => null} />{n.m && <group ref={(e) => { si.current[i] = e }}><Simi i={i} efni={sima} /></group>}</group>)}
    <Merki position={leid.getPoint(MJO ? 0.62 : 0.74)} hlid={MJO ? 20 : 90} texti="Gripla" flokkur="lina daufur" /><Merki position={(() => { const n = NABBAR[MJO ? 4 : 7]; return new THREE.Vector3(0, 1.2, 0).applyQuaternion(n.q).add(n.p) })()} hlid={MJO ? -20 : -110} texti="Griplunabbi" flokkur="lina" />
  </group>
}
/** Símaendinn sem snertir nabbann. */
function Simi({ i, efni }: { i: number; efni: THREE.Material }) {
  const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.1, 0], [(slembi(i, 6) - 0.5) * 0.6, 0.75, 0.1], [(slembi(i, 7) - 0.5) * 2.4, 1.75, -0.5], [(slembi(i, 8) - 0.5) * 5, 3.6, -1.8], [(slembi(i, 8) - 0.5) * 9, 9, -5]].map((p) => new THREE.Vector3(...p))), 60, 0.045, 10), [i])
  return <><mesh geometry={g} material={efni} raycast={() => null} /><mesh scale={[0.24, 0.17, 0.24]} geometry={HAUS} material={efni} raycast={() => null} /></>
}
