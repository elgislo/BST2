import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { Takkar, type Rammi } from '../lifur/efni'
import { Utlina } from '../magi/Likami'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { Garnir, MJO } from './efni'
import { ALLIR, framan, KVIDUR, Magi, Nafnasyn, smellanlegt } from './Liffaerid'
import { SPURN } from './spurn'

const HORN_SNUN: Horn = { fra: [0.4, 1.3, MJO ? 9 : 7.4], a: [0, MJO ? 0.2 : 0.7, 0] }
function Snuningur() {
  const r = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (r.current) r.current.rotation.y = 0.6 * Math.sin(t.current * 0.2) })
  return <group ref={r}><Garnir /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<'spurningar' | 'nofn'>('spurningar'), nl = useNafnaleikur(ALLIR.map(({ id, n, x, b2 }) => ({ id, n, x, b: b2 })), { lokatexti: 'Spurningar' }), leikur = ham === 'nofn' && nl.virkt
  const velja = (h: 'spurningar' | 'nofn') => { if (leikur && h === ham) return; nl.haetta(); setHam(h); if (h === 'nofn') nl.byrja() }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nöfnin á þörmunum']]} gildi={leikur ? 'nofn' : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? nl.lykill : ''}`} blad={blad}>
    <Strigi key={leikur ? 'nofn' : 'spurningar'} horn={leikur ? KVIDUR : HORN_SNUN} hlidrun={0.12} ljomi={leikur ? undefined : 0.3} min={leikur ? 2 : undefined} max={leikur ? 70 : undefined} lysing={leikur ? 'Þarmarnir í þrívídd' : 'Þarmarnir snúast hægt'}><Suspense fallback={null}>
      {leikur ? <><Utlina styrkur={0.22} /><Garnir valid={nl.lyst ?? ''} onVelja={nl.smella} birta={framan(nl.nu)} smellanlegt={smellanlegt(nl.nu)} /><Magi birta={0.24} /><Nafnasyn valid={nl.lyst} alla={false} spurt={!nl.svarad} onSmell={nl.smella} /></> : <Snuningur />}
    </Suspense></Strigi></Leiksvid>
}
