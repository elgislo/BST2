import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Hofud } from '../eyra/Hofud'
import { Hluti, Takkar, type Rammi } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { HLUTAR } from './hlutar'
import { BEIN, BRJOSK, MJO, Nefsnid } from './Likon'
import { Hringur, HORN_HEILD, Lofti, Nafnasyn } from './Snidid'
import { SPURN } from './spurn'

/** Höfuðið snýr sér í átt að bendlinum. Nefbeinin og brjóskið sjást í gegnum húðina. */
function Senan() {
  const g = useRef<THREE.Group>(null), n = useNet('nefytra'), s = useNet('nefskutar')
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, m = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((m ? pointer.x * 0.6 : 0.3 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((m ? -pointer.y * 0.25 : 0.05 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><group position={[0, 0, -4]}><Hofud gler styrkur={0.5} /><Hluti geo={n.nefbein} gerd={BEIN} /><Hluti geo={n.brjosk} gerd={BRJOSK} birta={0.85} /><Hluti geo={n.midbrjosk} gerd={BRJOSK} />{[1, -1].map((x) => <group key={x} scale={[x, 1, 1]}><Hluti geo={s.kinn} gerd={{ a: '#f0a35c', b: '#a8602c' }} birta={0.5} /><Hluti geo={s.enni} gerd={{ a: '#7fc8f0', b: '#34789c' }} birta={0.5} /></group>)}</group></group>
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<'spurningar' | 'nofn'>('spurningar'), nl = useNafnaleikur(HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b })), { adeinsNafn: true, lokatexti: 'Spurningar' }), leikur = ham === 'nofn' && nl.virkt
  const velja = (h: 'spurningar' | 'nofn') => { if (leikur && h === ham) return; nl.haetta(); setHam(h); if (h === 'nofn') nl.byrja() }
  const lyst = HLUTAR.find((x) => x.id === nl.lyst)
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nöfnin í nefinu']]} gildi={leikur ? 'nofn' : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? nl.lykill : ''}`} blad={blad}>
    <Strigi key={leikur ? 'nofn' : 'spurningar'} horn={leikur ? HORN_HEILD : { fra: MJO ? [-20, 5, 40] : [-14, 4, 27], a: [0, MJO ? -4 : 0.4, 0] }} hlidrun={leikur ? 0.145 : 0.12} min={leikur ? 5 : undefined} max={leikur ? 80 : 110} ljomi={0.2} lysing={leikur ? 'Nefið skorið í miðju' : 'Gegnsætt höfuð með nefbeinum, brjóski og skútum'}><Suspense fallback={null}>
      {leikur ? <><Nefsnid valid={nl.lyst ?? ''} skil="burt" /><Lofti />{lyst && <Hringur p={lyst.p} />}<Nafnasyn valid={nl.lyst ?? null} alla={nl.finna && !nl.svarad} spurt={!nl.svarad} onSmell={nl.smella} /></> : <Senan />}
    </Suspense></Strigi>
  </Leiksvid>
}
