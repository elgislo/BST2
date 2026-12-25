import { useFrame } from '@react-three/fiber'
import { useState } from 'react'
import { Hivferill, Hivtimi, useTimi } from '../Senur'
import type { Senueigindi } from '../sena'
import type { Horn } from '../../svid/Leiksvid'
import { Naer } from './sameiginlegt/naer'

const G: Horn = { fra: [0.4, 0, 17.5], a: [0.9, -0.75, 0] }, H = { rna: { fra: [0.4, 1.3, 9], a: [0.75, 0.8, 0.3] }, kjarni: { fra: [2.6, -0.2, 9], a: [2.7, -0.75, 0.2] }, smidi: { fra: [2, 0.6, 11.5], a: [2, 0.2, 0.2] }, blod: { fra: [0, 0, 16], a: [0, 0, 0] } } satisfies Record<string, Horn>
/** Skrefin í Hivferill sem hvert stig sýnir og hve lengi hvert varir. */
const LEID: Record<number, [number, number][]> = { 1: [[0, 4], [1, 7]], 2: [[2, 99]], 3: [[3, 99]], 4: [[4, 7], [5, 7], [6, 8]], 8: [[5, 99]] }
const HORN = [G, G, H.rna, H.kjarni, H.smidi, H.smidi, G]
const BLOD: Record<number, { t4: number; veirur: number; sykingar: number }> = { 0: { t4: 0.95, veirur: 0, sykingar: 0 }, 5: { t4: 0.55, veirur: 0.35, sykingar: 0 }, 6: { t4: 0.08, veirur: 0.95, sykingar: 0.85 }, 9: { t4: 0.72, veirur: 0.02, sykingar: 0 } }
export function Fruma({ s }: Senueigindi) { return s ? <Hivferill skref={6} stopp={null} /> : <Hivferill skref={0} stopp={null} tomt /> }
export function Saga({ stig: n }: Senueigindi) {
  if (n in BLOD) return <Naer key="b" g={G} h={H.blod}><Hivtimi {...BLOD[n]} /></Naer>
  return <Ferli key={n} n={n} />
}
function Ferli({ n }: { n: number }) {
  const L = LEID[n], [i, setI] = useState(0), T = useTimi(i), skref = L[i][0]
  useFrame(() => { if (T.current > L[i][1]) setI((i + 1) % L.length) })
  return <Naer g={G} h={HORN[skref]}><Hivferill skref={skref} stopp={n === 8 ? 5 : null} /></Naer>
}
