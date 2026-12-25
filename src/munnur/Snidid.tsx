import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { HLUTAR } from './hlutar'
import { elta, HVILD, nyStada, type Stada } from './hreyfing'
import { MJO, Snid, stadur } from './Likon'
import { Loft, MUNNLEID, NEFLEID } from './Loft'

export const HORN: Horn = { fra: [34, 1.8, MJO ? 3 : 5], a: [0, MJO ? -1.6 : 0.3, MJO ? 0.4 : 0] }
type Ond = 'nef' | 'munnur'
const MUNNOND: Partial<Stada> = { varir: [2.4, 2.6, 0], kjalki: 0.07, tunga: [[1, -1], [1, -2], [0, -3], [0, -3], [0, -1]], gomur: [-3.4, 4.6] }
function Elt({ s, mark }: { s: React.MutableRefObject<Stada>; mark: Partial<Stada> }) { useFrame((_, dt) => elta(s.current, { ...HVILD, ...mark }, Math.min(1, dt * 5))); return null }
/** Ljós hringur á hlutnum sem spurt er um. */
function Hringur({ p }: { p: [number, number] }) {
  const r = useRef<THREE.Mesh>(null); useFrame(({ clock }) => { if (r.current) r.current.scale.setScalar(1 + 0.18 * Math.sin(clock.elapsedTime * 4)) })
  return <mesh ref={r} position={stadur(p[0], p[1], 6)} rotation={[0, Math.PI / 2, 0]} raycast={() => null} renderOrder={9}><torusGeometry args={[0.42, 0.05, 14, 50]} /><meshBasicMaterial color="#fff3b0" depthTest={false} transparent toneMapped={false} /></mesh>
}
export default function Snidid({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState('gomfilla'), [ond, setOnd] = useState<Ond>('nef'), s = useRef(nyStada()), nl = useNafnaleikur(HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b })), { adeinsNafn: true })
  const h = HLUTAR.find((x) => x.id === v)!, lyst = nl.virkt ? HLUTAR.find((x) => x.id === nl.lyst) : undefined, valid = nl.virkt ? nl.lyst ?? '' : v
  const nofn = HLUTAR.map((x) => ({ id: x.id, p: stadur(x.p[0], x.p[1], 1), texti: x.n, hlid: x.hl, bent: x.id === v }))
  const blad = nl.virkt ? nl.blad : <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} /></Mal>
    <Takkar merki="Öndun" kostir={[['nef', 'Anda um nef'], ['munnur', 'Anda um munn']]} gildi={ond} velja={setOnd} />
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div>
    <Mal className="smatt">{ond === 'nef' ? <>Mjúki gómurinn sígur niður að tungunni og lokar munninum aftanverðum. Þess vegna geturðu andað um nefið með fullan munn. <H b="Gr 1048" /></> : <>Loftið kemur nú inn yfir tunguna. Kokið er sameiginleg leið fyrir loft og mat. <H b="Gu 763" /></>}</Mal></>
  return <Leiksvid {...ramma} lykill={`${v}${ond}${nl.lykill}`} blad={blad}>
    <Strigi horn={HORN} hlidrun={0.145} min={7} max={90} ljomi={0.2} lysing="Höfuð og háls skorin í miðju"><Suspense fallback={null}>
      <Elt s={s} mark={ond === 'munnur' ? MUNNOND : HVILD} /><Snid s={s} valid={valid} onVelja={nl.virkt ? undefined : setV} />
      <Loft key={ond} leid={ond === 'nef' ? NEFLEID : MUNNLEID} hradi={(t) => 0.34 * Math.sin(t * 1.5)} />
      {lyst && <Hringur p={lyst.p} />}
      {!nl.virkt && <Nofn listi={nofn.filter((x) => x.bent || !MJO)} onSmell={setV} jadar={34} bil={27} />}
    </Suspense></Strigi>
  </Leiksvid>
}
