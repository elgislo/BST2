import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { HOFUD } from './hlutar'
import { Hofudid, MJO } from './Likon'
import { HORN, kupa, Nafnasyn } from './Liffaerid'
import { SPURN } from './spurn'

const HORN_SNUN: Horn = { fra: MJO ? [-34, 4, 27] : [-28, 3, 21], a: [0, MJO ? -6 : -1, 0] }
/** Höfuðið snýr sér í átt að bendlinum. */
function Snyst() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, s = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((s ? pointer.x * 0.4 : 0.2 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((s ? -pointer.y * 0.2 : 0.04 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><Hofudid gangar={1} /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<'spurningar' | 'nofn'>('spurningar'), nl = useNafnaleikur(HOFUD.map(({ id, n, x, b }) => ({ id, n, x, b })), { lokatexti: 'Spurningar' }), leikur = ham === 'nofn' && nl.virkt
  const velja = (h: 'spurningar' | 'nofn') => { if (leikur && h === ham) return; nl.haetta(); setHam(h); if (h === 'nofn') nl.byrja() }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nöfnin á kirtlunum']]} gildi={leikur ? 'nofn' : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? nl.lykill : ''}`} blad={blad}>
    <Strigi key={leikur ? 'nofn' : 'spurningar'} horn={leikur ? HORN : HORN_SNUN} hlidrun={0.12} ljomi={0.2} min={leikur ? 6 : undefined} max={leikur ? 80 : 110} lysing={leikur ? 'Höfuð með munnvatnskirtlum, tárakirtli og táraleiðinni' : 'Höfuð með munnvatns- og tárakirtlum'}><Suspense fallback={null}>
      {leikur ? <><Hofudid valid={nl.lyst ?? ''} onVelja={nl.smella} kupa={kupa(nl.nu)} /><Nafnasyn valid={nl.lyst} alla={false} spurt={!nl.svarad} onSmell={nl.smella} /></> : <Snyst />}
    </Suspense></Strigi>
  </Leiksvid>
}
