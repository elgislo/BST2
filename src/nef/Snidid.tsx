import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { HLUTAR } from './hlutar'
import { HORN, MIDJA, MJO, Nefsnid, stadur, type Skil } from './Likon'
import { Loft, MID, NEDST } from './Loft'

function Hringur({ p }: { p: [number, number, number] }) {
  const r = useRef<THREE.Mesh>(null); useFrame(({ clock }) => { if (r.current) r.current.scale.setScalar(1 + 0.18 * Math.sin(clock.elapsedTime * 4)) })
  return <mesh ref={r} position={stadur(p[0], p[1], 6)} rotation={[0, Math.PI / 2, 0]} raycast={() => null} renderOrder={9}><torusGeometry args={[0.32, 0.04, 14, 50]} /><meshBasicMaterial color="#fff3b0" depthTest={false} transparent toneMapped={false} /></mesh>
}
const TEXTI: Record<Skil, React.ReactNode> = {
  burt: <>Skilrúmið á milli nasanna er tekið burt svo hliðarveggurinn sjáist. Skeljarnar þrjár skipta nefholinu í ganga og stækka flötinn sem loftið strýkst við. <H b="Gr 1070, 1071" /></>,
  slim: <>Miðsnesið skiptir nefinu í tvennt. Slímhúðin á því er eins og á hliðarveggnum, með þéttu neti af æðum. <H b="Gr 1076, 1083" /></>,
  bert: <>Undir slímhúðinni er brjósk fremst (blátt), þunn plata úr ethmoid-beininu efst og bein sem heitir vomer neðst og aftast. <H b="Gr 1076" /></>,
}
export default function Snidid({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState('nedri'), [skil, setSkil] = useState<Skil>('burt'), nl = useNafnaleikur(HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b })), { adeinsNafn: true })
  const s = nl.virkt ? 'burt' : skil, h = HLUTAR.find((x) => x.id === v)!, lyst = nl.virkt ? HLUTAR.find((x) => x.id === nl.lyst) : undefined, valid = nl.virkt ? nl.lyst ?? '' : v
  const nofn = HLUTAR.map((x) => ({ id: x.id, p: stadur(...x.p), texti: x.n, hlid: x.hl, bent: x.id === v }))
  const blad = nl.virkt ? nl.blad : <>{s === 'burt' ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} /></Mal></> : <><h2>Miðsnesi</h2><p className="latina">Septum nasi</p></>}
    <Mal className={s === 'burt' ? 'smatt' : undefined}>{TEXTI[s]}</Mal>
    <Takkar merki="Miðsnesi" kostir={[['burt', 'Án miðsnesis'], ['slim', 'Með miðsnesi'], ['bert', 'Brjósk og bein']]} gildi={s} velja={setSkil} />
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div></>
  return <Leiksvid {...ramma} lykill={`${v}${s}${nl.lykill}`} blad={blad}>
    <Strigi horn={HORN} hlidrun={0.145} min={5} max={80} ljomi={0.2} lysing="Nefið skorið í miðju"><Suspense fallback={null}>
      <Nefsnid valid={valid} onVelja={nl.virkt || s !== 'burt' ? undefined : setV} skil={s} />
      {s === 'burt' && <><Loft leid={MID} n={60} flaedi={(t) => 0.3 * Math.sin(t * 1.5)} hiti={() => 0.25} /><Loft leid={NEDST} n={34} flaedi={(t) => 0.3 * Math.sin(t * 1.5)} hiti={() => 0.25} /></>}
      {lyst && <Hringur p={lyst.p} />}
      {!nl.virkt && s === 'burt' && <Nofn listi={nofn.filter((x) => x.bent || !MJO)} onSmell={setV} jadar={30} bil={27} />}
      {s === 'bert' && <group position={MIDJA}><Merki position={[0.2, -1.2, 9.8]} hlid={-150} texti="Septal cartilage" flokkur="lina" /><Merki position={[0.2, 0.5, 6.6]} hlid={60} texti="Ethmoid" flokkur="lina" /><Merki position={[0.2, -1.6, 5.2]} hlid={40} texti="Vomer" flokkur="lina" /></group>}
    </Suspense></Strigi>
  </Leiksvid>
}
