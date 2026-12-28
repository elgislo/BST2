import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { GERD, Lag, MJO, Nagrannar, UTAN } from './efni'
import { HVILD, type Stada } from './form'
import { HLUTAR, HORN, Nafnasyn, Utan } from './Liffaerid'
import { SPURN } from './spurn'

const HORN_SNUN: Horn = { fra: MJO ? [0, 1, 17] : [0.8, 1.2, 14.5], a: [-0.2, 0, 0] }
function Snuningur() {
  const r = useRef<THREE.Group>(null), q = useRef<Stada>({ ...HVILD, bylgja: 0.7 }), t = useRef(0)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); t.current += d; q.current.fasi += d / 14; if (r.current) r.current.rotation.y = 0.55 * Math.sin(t.current * 0.22) })
  return <group ref={r}><Lag val={{ geisli: UTAN }} gerd={GERD.hala} stada={() => q.current} /><Nagrannar /></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<'spurningar' | 'nofn'>('spurningar'), nl = useNafnaleikur(HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b }))), leikur = ham === 'nofn' && nl.virkt
  const velja = (h: 'spurningar' | 'nofn') => { if (leikur && h === ham) return; nl.haetta(); setHam(h); if (h === 'nofn') nl.byrja() }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nöfnin á maganum']]} gildi={leikur ? 'nofn' : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? nl.lykill : ''}`} blad={blad}><Strigi horn={leikur ? HORN.utan : HORN_SNUN} hlidrun={0.12} ljomi={0.3} lysing={leikur ? 'Maginn í þrívídd' : 'Magi sem hreyfir sig hægt'}><Suspense fallback={null}>
    {leikur ? <><Utan onVelja={nl.smella} /><Nafnasyn valid={nl.lyst} alla={nl.finna && !nl.svarad} spurt={!nl.svarad} onSmell={nl.smella} /></> : <Snuningur />}
  </Suspense></Strigi></Leiksvid>
}
