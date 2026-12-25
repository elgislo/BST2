import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Aed, GALLGERD, Hluti, LIFRARGERD, LITIR, MJO, useLifur, type Rammi } from './efni'
import { SPURN } from './spurn'

function Snuningur() {
  const g = useLifur(), r = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (r.current) r.current.rotation.y += Math.min(dt, 0.05) * 0.16 })
  return <group ref={r}><Hluti geo={g.heil} gerd={LIFRARGERD} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /><Aed geo={g.p0} litur={LITIR.port} /><Aed geo={g.s0} litur={LITIR.slag} hradi={1.7} /><Aed geo={g.r0} litur={LITIR.gall} att={-1} hradi={0.45} /><Aed geo={g.holaed} litur={LITIR.blaaed} /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={{ fra: MJO ? [0, 1, 15.5] : [0.8, 1.6, 13.5], a: [0, -0.2, 0] }} hlidrun={0.11} ljomi={0.3} min={5} max={40} lysing="Lifur sem snýst hægt"><Suspense fallback={null}><Snuningur /></Suspense></Strigi></Leiksvid>
}
