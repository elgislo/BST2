import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { GERD, Lag, MJO, Nagrannar, UTAN } from './efni'
import { HVILD, type Stada } from './form'
import { SPURN } from './spurn'

const HORN: Horn = { fra: MJO ? [0, 1, 17] : [0.8, 1.2, 14.5], a: [-0.2, 0, 0] }
function Snuningur() {
  const r = useRef<THREE.Group>(null), q = useRef<Stada>({ ...HVILD, bylgja: 0.7 }), t = useRef(0)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); t.current += d; q.current.fasi += d / 14; if (r.current) r.current.rotation.y = 0.55 * Math.sin(t.current * 0.22) })
  return <group ref={r}><Lag val={{ geisli: UTAN }} gerd={GERD.hala} stada={() => q.current} /><Nagrannar /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={HORN} hlidrun={0.12} ljomi={0.3} lysing="Magi sem hreyfir sig hægt"><Suspense fallback={null}><Snuningur /></Suspense></Strigi></Leiksvid>
}
