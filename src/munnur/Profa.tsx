import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { nyStada } from './hreyfing'
import { Snid } from './Likon'
import { Loft, NEFLEID } from './Loft'
import { HORN } from './Snidid'

/** Sneiðin andar og snýr sér aðeins í átt að bendlinum. */
function Snyst() {
  const g = useRef<THREE.Group>(null), s = useRef(nyStada())
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, a = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((a ? pointer.x * 0.35 : 0.18 * Math.sin(t * 0.5)) - g.current.rotation.y) * k })
  return <group ref={g}><Snid s={s} /><Loft leid={NEFLEID} hradi={(t) => 0.34 * Math.sin(t * 1.5)} /></group>
}
export default function Profa({ ramma, spurningar }: { ramma: Rammi; spurningar: Spurn[] }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={spurningar} />}><Strigi horn={HORN} hlidrun={0.145} max={90} ljomi={0.2} lysing="Höfuð og háls skorin í miðju"><Suspense fallback={null}><Snyst /></Suspense></Strigi></Leiksvid>
}
