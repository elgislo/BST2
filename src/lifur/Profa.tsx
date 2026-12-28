import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import type * as THREE from 'three'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { Aed, GALLGERD, Hluti, LIFRARGERD, LITIR, MJO, Takkar, useLifur, type Rammi } from './efni'
import { HLUTAR, HORN, Lifrin, Nafnasyn } from './Liffaerid'
import { SPURN } from './spurn'

function Snuningur() {
  const g = useLifur(), r = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (r.current) r.current.rotation.y += Math.min(dt, 0.05) * 0.16 })
  return <group ref={r}><Hluti geo={g.heil} gerd={LIFRARGERD} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /><Aed geo={g.p0} litur={LITIR.port} /><Aed geo={g.s0} litur={LITIR.slag} hradi={1.7} /><Aed geo={g.r0} litur={LITIR.gall} att={-1} hradi={0.45} /><Aed geo={g.holaed} litur={LITIR.blaaed} /></group>
}
const HLUTIR = HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b }))
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<'spurningar' | 'nofn'>('spurningar'), nl = useNafnaleikur(HLUTIR, { adeinsNafn: true, lokatexti: 'Spurningar' }), leikur = ham === 'nofn' && nl.virkt
  // Hlutir á neðra borði og aftan á lifrinni sjást ekki framan frá, svo myndavélin fer þangað þegar spurt er um þá.
  const bak = leikur && !!HLUTAR.find((h) => h.id === nl.nu)?.aftan
  const velja = (h: 'spurningar' | 'nofn') => { if (leikur && h === ham) return; nl.haetta(); setHam(h); if (h === 'nofn') nl.byrja() }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nöfnin á lifrinni']]} gildi={leikur ? 'nofn' : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? nl.lykill : ''}`} blad={blad}><Strigi horn={leikur ? (bak ? HORN.aftan : HORN.framan) : { fra: MJO ? [0, 1, 15.5] : [0.8, 1.6, 13.5], a: [0, -0.2, 0] }} hlidrun={0.11} ljomi={0.3} min={5} max={40} lysing={leikur ? 'Lifrin í þrívídd með æðum, gallgöngum og gallblöðru' : 'Lifur sem snýst hægt'}><Suspense fallback={null}>
    {leikur ? <><Lifrin syn="yfirlit" valid={nl.lyst} onVelja={() => {}} />{nl.lyst && <Nafnasyn valid={nl.lyst} aftan={bak} spurt={nl.svarad ? 'svar' : 'nafn'} />}</> : <Snuningur />}
  </Suspense></Strigi></Leiksvid>
}
