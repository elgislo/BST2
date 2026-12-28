import { Suspense, useRef, useState, type ComponentType } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur, type Hlutur } from '../svid/Nafnaleikur'
import { Prof, type Spurn } from '../svid/Prof'
import { nyStada } from './hreyfing'
import { Snid } from './Likon'
import { Loft, NEFLEID } from './Loft'
import { HORN } from './Snidid'

/** Nafnaleikur kaflans. Kafli sem sendir hann ekki fær aðeins spurningarnar. */
export interface Nofnin { titill: string; hlutar: Hlutur[]; /** Sjónarhornið má ráðast af hlutnum sem spurt er um. */ horn: Horn | ((id: string | null) => Horn); lysing: string; adeinsNafn?: boolean; Sena: ComponentType<{ valid: string | null; alla: boolean; spurt: boolean; smella: (id: string) => void }> }

/** Sneiðin andar og snýr sér aðeins í átt að bendlinum. */
function Snyst() {
  const g = useRef<THREE.Group>(null), s = useRef(nyStada())
  useFrame(({ pointer, clock }, dt) => { if (!g.current) return; const t = clock.elapsedTime, a = pointer.lengthSq() > 0, k = Math.min(1, dt * 2.5); g.current.rotation.y += ((a ? pointer.x * 0.35 : 0.18 * Math.sin(t * 0.5)) - g.current.rotation.y) * k })
  return <group ref={g}><Snid s={s} /><Loft leid={NEFLEID} hradi={(t) => 0.34 * Math.sin(t * 1.5)} /></group>
}
export default function Profa({ ramma, spurningar, nofn }: { ramma: Rammi; spurningar: Spurn[]; nofn?: Nofnin }) {
  const [ham, setHam] = useState<'spurningar' | 'nofn'>('spurningar'), nl = useNafnaleikur(nofn?.hlutar ?? [], { adeinsNafn: nofn?.adeinsNafn, lokatexti: 'Spurningar' }), leikur = !!nofn && ham === 'nofn' && nl.virkt
  const velja = (h: 'spurningar' | 'nofn') => { if (leikur && h === ham) return; nl.haetta(); setHam(h); if (h === 'nofn') nl.byrja() }
  const blad = <>{nofn && <Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', nofn.titill]]} gildi={leikur ? 'nofn' : 'spurningar'} velja={velja} />}{leikur ? nl.blad : <Prof spurningar={spurningar} />}</>
  return <Leiksvid {...ramma} lykill={`prof${leikur ? nl.lykill : ''}`} blad={blad}><Strigi horn={leikur && nofn ? (typeof nofn.horn === 'function' ? nofn.horn(nl.nu) : nofn.horn) : HORN} hlidrun={0.145} max={90} ljomi={0.2} lysing={leikur && nofn ? nofn.lysing : 'Höfuð og háls skorin í miðju'}><Suspense fallback={null}>
    {leikur && nofn ? <nofn.Sena valid={nl.lyst ?? null} alla={nl.finna && !nl.svarad} spurt={!nl.svarad} smella={nl.smella} /> : <Snyst />}
  </Suspense></Strigi></Leiksvid>
}
