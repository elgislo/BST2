import { Suspense, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Rammi } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { LIT, pakka } from './efni'
import { SPURN } from './spurn'

const Z = new THREE.Vector3(0, 0, 1)
/** Fituvefur: frumur sem liggja þétt saman með kjarnann úti í jaðri. */
function Vefur() {
  const P = useMemo(() => pakka(60, [5, 4, 2.6], 0.62, 1.15, 3), []), hop = useRef<THREE.Group>(null), v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => { if (hop.current) hop.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.18) })
  return <group ref={hop}>
    <Agnir n={P.length} litur={LIT.fita} ljos={0.05} f={(i, t, o) => { o.position.copy(P[i].p); o.scale.setScalar(P[i].r * (1 + 0.01 * Math.sin(t * 1.2 + i))) }}><sphereGeometry args={[1, 48, 36]} /></Agnir>
    <Agnir n={P.length} litur={LIT.kjarni} ljos={0.06} f={(i, _t, o) => { const w = slembi(i, 6) * 6.283; v.set(Math.cos(w) * 0.8, Math.sin(w) * 0.8, 0.6).normalize(); o.position.copy(P[i].p).addScaledVector(v, P[i].r * 0.98); o.quaternion.setFromUnitVectors(Z, v); o.scale.set(0.2, 0.15, 0.06) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
  </group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={{ fra: [2, 1.6, 17], a: [0, 0, 0] }} hlidrun={0.12} max={40} ljomi={0.18} lysing="Fitufrumur sem liggja þétt saman"><Suspense fallback={null}><Vefur /></Suspense></Strigi></Leiksvid>
}
