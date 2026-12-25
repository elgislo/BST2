import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Garnir, MJO } from './efni'
import { SPURN } from './spurn'

const HORN: Horn = { fra: [0.4, 1.3, MJO ? 9 : 7.4], a: [0, MJO ? 0.2 : 0.7, 0] }
function Snuningur() {
  const r = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (r.current) r.current.rotation.y = 0.6 * Math.sin(t.current * 0.2) })
  return <group ref={r}><Garnir /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={HORN} hlidrun={0.12} ljomi={0.3} lysing="Þarmarnir snúast hægt"><Suspense fallback={null}><Snuningur /></Suspense></Strigi></Leiksvid>
}
