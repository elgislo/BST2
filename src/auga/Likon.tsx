import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Hluti } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { MJO } from './Auga'
import { Framauga } from './Framauga'
import { KV, LOGIN, TOTT } from './hlutar'

/** Augað í augntóttinni og lögin dregin í sundur. Notað í kynningunni og í nafnaleiknum. */
export type Syn = 'tott' | 'log'
export const HORN: Record<Syn, Horn> = { tott: { fra: MJO ? [-18.4, 11.4, 23.4] : [-18, 9.6, 18.5], a: MJO ? [0.7, -1.5, -1.6] : [1.9, -0.8, -1] }, log: { fra: MJO ? [-40, 10, 30] : [-33, 9.9, 26.4], a: MJO ? [0, -5.6, 1.2] : [0, -0.6, 2.6] } }
export const F = MJO ? 0.8 : 1
export function Tott({ valid, onVelja }: { valid: string; onVelja: (id: string) => void }) {
  const g = useNet('auga'), r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; r.current?.rotation.set(0.04 * Math.sin(t * 0.5), 0.07 * Math.sin(t * 0.37), 0) })
  return <><group ref={r}><Framauga p={() => 2.2} lok={false} /></group>
    <group scale={KV}>{TOTT.map((h) => <Hluti key={h.id} geo={g[h.id]} gerd={h.gerd} birta={h.id === 'lokplotur' ? (valid === h.id ? 0.85 : 0.16) : 1} valid={valid === h.id} onVelja={() => onVelja(h.id)} />)}<Hluti geo={g.tararasir} gerd={TOTT.find((h) => h.id === 'tarapoki')!.gerd} valid={valid === 'tarapoki'} onVelja={() => onVelja('tarapoki')} /><Hluti geo={g.brartaugar} gerd={TOTT.find((h) => h.id === 'brarhnod')!.gerd} valid={valid === 'brarhnod'} onVelja={() => onVelja('brarhnod')} /></group></>
}
/** Lögin dragast sundur eftir sjónásnum. */
export function Login({ valid, onVelja }: { valid: string; onVelja: (id: string) => void }) {
  const g = useNet('auga'), as = useMemo(() => new THREE.CylinderGeometry(0.0012, 0.0012, 1.3 * F, 8).rotateX(Math.PI / 2), []), m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe9b0', transparent: true, opacity: 0.5 }), [])
  return <group scale={KV}>{LOGIN.map((h) => <Hluti key={h.id} geo={g[h.id]} gerd={h.gerd} birta={h.gler ? (valid === h.id ? h.gler + 0.15 : h.gler) : 1} stad={[0, 0, h.z * F]} valid={valid === h.id} onVelja={() => onVelja(h.id)} rod={h.gler ? 4 : 1}>{h.id === 'brarbaugur' && <mesh geometry={g.beltisthraedir} raycast={() => null}><meshStandardMaterial color="#e8ecf4" roughness={0.5} /></mesh>}</Hluti>)}<mesh geometry={as} material={m} raycast={() => null} /></group>
}
/** Nöfn á hlutunum. Með `spurt` sést aðeins hlutinn sem spurt er um, með spurningarmerki þar til búið er að svara. */
export function Nafnasyn({ syn, valid, onSmell, spurt }: { syn: Syn; valid: string; onSmell?: (id: string) => void; spurt?: 'nafn' | 'svar' }) {
  const adeins = MJO || !!spurt, texti = (n: string) => (spurt === 'nafn' ? '?' : n), smell = onSmell ?? (() => {})
  if (syn === 'tott') return <Nofn listi={TOTT.filter((h) => !adeins || h.id === valid).map((h) => ({ id: h.id, p: h.p.map((a) => a * KV) as P3, texti: texti(h.n), hlid: h.hl, bent: h.id === valid }))} onSmell={smell} jadar={44} />
  return <>{LOGIN.map((h, i) => (!adeins || h.id === valid) && <Merki key={h.id} position={[0, (i % 2 ? -1 : 1) * (h.m > 0.05 ? 2.9 : 3.7), (h.z * F + h.m) * KV]} texti={texti(h.n)} flokkur={h.id === valid ? 'valinn' : ''} onSmell={() => smell(h.id)} />)}</>
}
