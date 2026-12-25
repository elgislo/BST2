import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Hofudid, MJO } from './Likon'
import { SPURN } from './spurn'

const HORN: Horn = { fra: MJO ? [-34, 4, 27] : [-28, 3, 21], a: [0, MJO ? -6 : -1, 0] }
/** Höfuðið snýr sér í átt að bendlinum. */
function Snyst() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, s = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((s ? pointer.x * 0.4 : 0.2 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((s ? -pointer.y * 0.2 : 0.04 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><Hofudid gangar={1} /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={HORN} hlidrun={0.12} max={110} ljomi={0.2} lysing="Höfuð með munnvatns- og tárakirtlum"><Suspense fallback={null}><Snyst /></Suspense></Strigi></Leiksvid>
}
