import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Hofud } from '../eyra/Hofud'
import { Hluti, type Rammi } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { BEIN, BRJOSK, MJO } from './Likon'
import { SPURN } from './spurn'

/** Höfuðið snýr sér í átt að bendlinum. Nefbeinin og brjóskið sjást í gegnum húðina. */
function Senan() {
  const g = useRef<THREE.Group>(null), n = useNet('nefytra'), s = useNet('nefskutar')
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, m = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((m ? pointer.x * 0.6 : 0.3 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((m ? -pointer.y * 0.25 : 0.05 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><group position={[0, 0, -4]}><Hofud gler styrkur={0.5} /><Hluti geo={n.nefbein} gerd={BEIN} /><Hluti geo={n.brjosk} gerd={BRJOSK} birta={0.85} /><Hluti geo={n.midbrjosk} gerd={BRJOSK} />{[1, -1].map((x) => <group key={x} scale={[x, 1, 1]}><Hluti geo={s.kinn} gerd={{ a: '#f0a35c', b: '#a8602c' }} birta={0.5} /><Hluti geo={s.enni} gerd={{ a: '#7fc8f0', b: '#34789c' }} birta={0.5} /></group>)}</group></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={{ fra: MJO ? [-20, 5, 40] : [-14, 4, 27], a: [0, MJO ? -4 : 0.4, 0] }} hlidrun={0.12} max={110} ljomi={0.2} lysing="Gegnsætt höfuð með nefbeinum, brjóski og skútum"><Suspense fallback={null}><Senan /></Suspense></Strigi></Leiksvid>
}
