import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { MJO } from './Auga'
import './auga.css'
import { Framauga } from './Framauga'
import { KV, LOGIN, TOTT } from './hlutar'

type Syn = 'tott' | 'log'
const HORN: Record<Syn, Horn> = { tott: { fra: MJO ? [-15, 8, 19] : [-18, 9.6, 18.5], a: MJO ? [1.2, -3.9, -1.6] : [1.9, -0.8, -1] }, log: { fra: MJO ? [-40, 10, 30] : [-30, 9, 24], a: MJO ? [0, -5.6, 1.2] : [0, -0.6, 2.9] } }
const F = MJO ? 0.8 : 1
function Tott({ valid, onVelja }: { valid: string; onVelja: (id: string) => void }) {
  const g = useNet('auga'), r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; r.current?.rotation.set(0.04 * Math.sin(t * 0.5), 0.07 * Math.sin(t * 0.37), 0) })
  return <><group ref={r}><Framauga p={() => 2.2} lok={false} /></group>
    <group scale={KV}>{TOTT.map((h) => <Hluti key={h.id} geo={g[h.id]} gerd={h.gerd} birta={h.id === 'lokplotur' ? (valid === h.id ? 0.85 : 0.16) : 1} valid={valid === h.id} onVelja={() => onVelja(h.id)} />)}<Hluti geo={g.tararasir} gerd={TOTT.find((h) => h.id === 'tarapoki')!.gerd} valid={valid === 'tarapoki'} onVelja={() => onVelja('tarapoki')} /><Hluti geo={g.brartaugar} gerd={TOTT.find((h) => h.id === 'brarhnod')!.gerd} valid={valid === 'brarhnod'} onVelja={() => onVelja('brarhnod')} /></group></>
}
/** Lögin dragast sundur eftir sjónásnum. */
function Login({ valid, onVelja }: { valid: string; onVelja: (id: string) => void }) {
  const g = useNet('auga'), as = useMemo(() => new THREE.CylinderGeometry(0.0012, 0.0012, 1.3 * F, 8).rotateX(Math.PI / 2), []), m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe9b0', transparent: true, opacity: 0.5 }), [])
  return <group scale={KV}>{LOGIN.map((h) => <Hluti key={h.id} geo={g[h.id]} gerd={h.gerd} birta={h.gler ? (valid === h.id ? h.gler + 0.15 : h.gler) : 1} stad={[0, 0, h.z * F]} valid={valid === h.id} onVelja={() => onVelja(h.id)} rod={h.gler ? 4 : 1}>{h.id === 'brarbaugur' && <mesh geometry={g.beltisthraedir} raycast={() => null}><meshStandardMaterial color="#e8ecf4" roughness={0.5} /></mesh>}</Hluti>)}<mesh geometry={as} material={m} raycast={() => null} /></group>
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['tott', 'log'] as const, 'tott')), [v1, setV1] = useState('efriska'), [v2, setV2] = useState('lita')
  const nl = useNafnaleikur((syn === 'tott' ? TOTT : LOGIN).map(({ id, n, x, b }) => ({ id, n, x, b })))
  const valid = nl.virkt ? nl.lyst ?? '' : syn === 'tott' ? v1 : v2, set = syn === 'tott' ? setV1 : setV2, smella = (id: string) => (nl.virkt ? nl.smella(id) : set(id)), v = (syn === 'tott' ? TOTT : LOGIN).find((h) => h.id === (syn === 'tott' ? v1 : v2))!
  const nofn = TOTT.map((h) => ({ id: h.id, p: h.p.map((a) => a * KV) as P3, texti: h.n, hlid: h.hl, bent: h.id === valid }))
  const blad = nl.virkt ? nl.blad : <><Takkar merki="Sýn" kostir={[['tott', 'Í augntóttinni'], ['log', 'Lögin']]} gildi={syn} velja={setSyn} /><h2>{v.n}</h2><p className="latina">{v.l}</p><Mal>{v.x} <H b={v.b} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div>
    {syn === 'tott' ? <Mal className="smatt">Þetta er hægra augað. VI. heilataug er ekki í líkaninu en hún fer inn í hliðlæga beina vöðvann. <H b="Gr 943" /></Mal> : <Mal className="smatt">Veggur augans er þrjú lög. Yst eru hvítan og hornhimnan, í miðju æðan, brárbaugurinn og lithimnan og innst sjónhimnan. <H b="Gr 948" /></Mal>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${valid}${nl.lykill}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={5} max={70} ljomi={0.2} lysing={syn === 'tott' ? 'Hægra auga með vöðvum og taugum' : 'Lög augans dregin í sundur'}><Suspense fallback={null}>
      {syn === 'tott' ? <Tott valid={valid} onVelja={smella} /> : <Login valid={valid} onVelja={smella} />}
      {!nl.virkt && (syn === 'tott' ? <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={set} jadar={44} /> : LOGIN.map((h, i) => (!MJO || h.id === valid) && <Merki key={h.id} position={[0, (i % 2 ? -1 : 1) * (h.m > 0.05 ? 2.9 : 3.7), (h.z * F + h.m) * KV]} texti={h.n} flokkur={h.id === valid ? 'valinn' : ''} onSmell={() => set(h.id)} />))}
    </Suspense></Strigi>
  </Leiksvid>
}
