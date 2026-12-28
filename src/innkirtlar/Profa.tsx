import { Suspense, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { FALID, Hals, HORN as HORN_N, Kvidur, LISTAR, MJO, Nafnasyn } from './Likon'
import { SPURN } from './spurn'

const HORN: Horn = { fra: MJO ? [-6, 3, 38] : [-8, 3, 27], a: [0, MJO ? -4 : 0.2, 1] }
/** Hálsinn snýr sér í átt að bendlinum. */
function Snyst() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, s = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((s ? pointer.x * 0.5 : 0.25 * Math.sin(t * 0.5)) - g.current.rotation.y) * k; g.current.rotation.x += ((s ? -pointer.y * 0.2 : 0.04 * Math.sin(t * 0.8)) - g.current.rotation.x) * k })
  return <group ref={g}><Hals /></group>
}
/** Snýr líkaninu mjúklega svo bakhliðin snúi að myndavélinni. Nöfnin eru inni í hópnum og fylgja snúningnum. */
function Snuningur({ bak, children }: { bak: boolean; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += ((bak ? Math.PI : 0) - g.current.rotation.y) * Math.min(1, dt * 4) })
  return <group ref={g}>{children}</group>
}
type Hamur = 'spurningar' | 'hals' | 'kvidur'
const hlutir = (s: 'hals' | 'kvidur') => LISTAR[s].map(({ id, n, x, b }) => ({ id, n, x, b }))
export default function Profa({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<Hamur>('spurningar'), hals = useNafnaleikur(hlutir('hals'), { lokatexti: 'Spurningar' }), kvidur = useNafnaleikur(hlutir('kvidur'), { lokatexti: 'Spurningar' })
  // Þegar hætt er í leiknum taka spurningarnar við.
  const nl = ham === 'kvidur' ? kvidur : hals, leikur = ham !== 'spurningar' && nl.virkt, syn = ham === 'kvidur' ? 'kvidur' : 'hals'
  // Kalkkirtlarnir og vélindað sjást ekki framan frá, svo hálsinn snýst þegar spurt er um þau.
  const bak = leikur && syn === 'hals' && !!nl.nu && FALID.includes(nl.nu)
  const velja = (h: Hamur) => { if (leikur && h === ham) return; hals.haetta(); kvidur.haetta(); setHam(h); if (h !== 'spurningar') (h === 'hals' ? hals : kvidur).byrja() }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['hals', 'Nöfnin í hálsinum'], ['kvidur', 'Nöfnin við nýrnahetturnar']]} gildi={leikur ? ham : 'spurningar'} velja={velja} />{leikur ? nl.blad : <Prof spurningar={SPURN} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? ham + nl.lykill : ''}`} blad={blad}><Strigi key={leikur ? syn : 'prof'} horn={leikur ? HORN_N[syn] : HORN} hlidrun={0.12} max={90} ljomi={0.2} lysing={leikur ? (syn === 'hals' ? 'Hálsinn og hlutar hans' : 'Nýrnahettur ofan á nýrum') : 'Skjaldkirtill framan á barkanum'}><Suspense fallback={null}>
    {!leikur ? <Snyst /> : <Snuningur bak={bak}>{syn === 'hals' ? <Hals valid={nl.lyst ?? ''} onVelja={nl.smella} /> : <Kvidur valid={nl.lyst ?? ''} onVelja={nl.smella} />}{nl.lyst && <Nafnasyn syn={syn} valid={nl.lyst} spurt={nl.svarad ? 'svar' : 'nafn'} aftan={bak} />}</Snuningur>}
  </Suspense></Strigi></Leiksvid>
}
