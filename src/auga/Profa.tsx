import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { MJO } from './Auga'
import { Framauga } from './Framauga'
import { LOGIN, TOTT } from './hlutar'
import { HORN as HORN_N, Login, Nafnasyn, Tott } from './Likon'
import { SPURN } from './spurn'

const HORN: Horn = { fra: [0, 0.6, MJO ? 17 : 14], a: [0, MJO ? -2.6 : 0, 0] }
/** Augað lítur í kringum sig og eltir bendilinn þegar hann hreyfist. */
function Horfandi() {
  const g = useRef<[number, number]>([0, 0]), m = useRef<[number, number]>([0, 0]), t = useRef(0)
  useFrame(({ pointer }, dt) => {
    t.current -= dt; if (t.current < 0) { t.current = 0.9 + Math.random() * 1.8; m.current = pointer.lengthSq() > 0 ? [-pointer.x * 0.5, pointer.y * 0.35] : [(Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.4] }
    const k = Math.min(1, dt * 18); g.current[0] += (m.current[0] - g.current[0]) * k; g.current[1] += (m.current[1] - g.current[1]) * k
  })
  return <Framauga p={() => 2.6} snu={() => g.current} />
}
type Hamur = 'spurningar' | 'tott' | 'log'
const hlutir = (L: { id: string; n: string; x: string; b: string }[]) => L.map(({ id, n, x, b }) => ({ id, n, x, b }))
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<Hamur>('spurningar'), tott = useNafnaleikur(hlutir(TOTT), { lokatexti: 'Spurningar' }), log = useNafnaleikur(hlutir(LOGIN), { lokatexti: 'Spurningar' })
  // Þegar hætt er í leiknum taka spurningarnar við.
  const nl = ham === 'tott' ? tott : log, leikur = ham !== 'spurningar' && nl.virkt, syn = ham === 'log' ? 'log' : 'tott'
  const velja = (h: Hamur) => { if (leikur && h === ham) return; tott.haetta(); log.haetta(); setHam(h); if (h !== 'spurningar') (h === 'tott' ? tott : log).byrja() }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['tott', 'Nöfnin í augntóttinni'], ['log', 'Nöfn laganna']]} gildi={leikur ? ham : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? ham + nl.lykill : ''}`} blad={blad}><Strigi key={leikur ? syn : 'auga'} horn={leikur ? HORN_N[syn] : HORN} hlidrun={0.12} max={70} ljomi={0.2} lysing={leikur ? 'Augað og hlutar þess' : 'Auga sem horfir á þig'}><Suspense fallback={null}>
    {!leikur ? <Horfandi /> : <>{syn === 'tott' ? <Tott valid={nl.lyst ?? ''} onVelja={nl.smella} /> : <Login valid={nl.lyst ?? ''} onVelja={nl.smella} />}{nl.lyst && <Nafnasyn syn={syn} valid={nl.lyst} spurt={nl.svarad ? 'svar' : 'nafn'} />}</>}
  </Suspense></Strigi></Leiksvid>
}
