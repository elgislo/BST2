import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { MJO } from './Eyra'
import { Hofud, Voelundur } from './Hofud'
import { HLUTAR } from './hlutar'
import { HORN as HORN_N, Nafnasyn, Opid } from './Likon'
import { SPURN } from './spurn'

const HORN: Horn = { fra: MJO ? [-28, 8, 36] : [-22, 6, 28], a: [0, MJO ? -4 : 0.4, 0] }
/** Höfuðið hlustar og snýr sér í átt að bendlinum. */
function Hlustar() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, s = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((s ? pointer.x * 0.6 : 0.3 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((s ? -pointer.y * 0.25 : 0.05 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><Hofud gler styrkur={0.55} /><Voelundur hlid={-1} k={4} /><Voelundur hlid={1} k={4} /></group>
}
const HLUTIR = HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b }))
export default function Profa({ ramma }: { ramma: Rammi }) {
  const nl = useNafnaleikur(HLUTIR, { lokatexti: 'Spurningar' })
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nafnaleikur']]} gildi={nl.virkt ? 'nofn' : 'spurningar'} velja={(x) => { if (x === 'spurningar') nl.haetta(); else if (!nl.virkt) nl.byrja() }} />{nl.blad ?? <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${nl.lykill}`} blad={blad}><Strigi key={nl.virkt ? 'nofn' : 'prof'} horn={nl.virkt ? HORN_N.opid : HORN} hlidrun={0.12} min={1.5} max={110} ljomi={0.2} lysing={nl.virkt ? 'Hægra eyrað skorið opið' : 'Höfuð með innra eyrað stækkað beggja vegna'}><Suspense fallback={null}>
    {nl.virkt ? <><Opid syn="opid" valid={nl.lyst ?? ''} onVelja={nl.smella} />{nl.lyst && <Nafnasyn syn="opid" valid={nl.lyst} spurt={nl.svarad ? 'svar' : 'nafn'} />}</> : <Hlustar />}
  </Suspense></Strigi></Leiksvid>
}
