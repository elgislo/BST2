import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Hals, MJO } from './Likon'
import { SPURN } from './spurn'

const HORN: Horn = { fra: MJO ? [-6, 3, 38] : [-8, 3, 27], a: [0, MJO ? -4 : 0.2, 1] }
/** Hálsinn snýr sér í átt að bendlinum. */
function Snyst() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, s = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((s ? pointer.x * 0.5 : 0.25 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((s ? -pointer.y * 0.2 : 0.04 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><Hals /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={HORN} hlidrun={0.12} max={90} ljomi={0.2} lysing="Skjaldkirtill framan á barkanum"><Suspense fallback={null}><Snyst /></Suspense></Strigi></Leiksvid>
}
