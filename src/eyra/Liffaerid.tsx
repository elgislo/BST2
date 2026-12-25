import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { latina } from '../data/nyheiti'
import { Hluti, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { vefjaefni } from '../svid/vefur'
import { cm, Himna, HUD, MJO, SPONG } from './Eyra'
import { BLADKA, HLUTAR, UMGJORD } from './hlutar'

type Syn = 'utan' | 'opid' | 'innra'
const HORN: Record<Syn, Horn> = {
  utan: { fra: [-20, 1.4, 5], a: MJO ? [-3.4, -0.9, 0.1] : [-3.4, 0, 0.1] },
  opid: { fra: MJO ? [-1.5, 1.6, 19] : [-1.5, 1.6, 14.5], a: MJO ? [-0.6, -1.6, 0] : [-0.6, -0.2, 0] },
  innra: { fra: MJO ? [0.2, 1, 7] : [-0.2, 1, 5.9], a: MJO ? [0.7, -0.35, 0] : [0.55, 0.15, 0] },
}
/** Blaðkan er skorin við z = 0 þegar eyrað er opnað og sárið fær lit brjósksins. */
function Bladka({ skurdur, valid, onVelja, syn }: { skurdur: boolean; syn: boolean; valid: boolean; onVelja: () => void }) {
  const g = useNet('eyra'), pl = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 3), []), m = useMemo(() => { const m = vefjaefni({ ...HUD, gegn: 0.99 }); m.clippingPlanes = [pl]; return m }, [pl]), sar = useMemo(() => new THREE.MeshBasicMaterial({ color: '#8fb4c0', side: THREE.BackSide, clippingPlanes: [pl] }), [pl])
  useFrame(({ gl }, dt) => { gl.localClippingEnabled = true; const k = Math.min(1, dt * 3); pl.constant += ((skurdur ? 0 : 3) - pl.constant) * k; m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.2 : 0.01) - m.emissiveIntensity) * k; m.opacity += ((syn ? 1 : 0) - m.opacity) * k; m.visible = m.opacity > 0.02; sar.visible = m.opacity > 0.5 })
  return <group><mesh geometry={g.eyrad} material={m} onClick={(e) => { if (e.delta < 6 && m.visible && e.point.z < pl.constant) { e.stopPropagation(); onVelja() } }} /><mesh geometry={g.eyrad} material={sar} raycast={() => null} /></group>
}
function Opid({ syn, valid, onVelja }: { syn: Syn; valid: string; onVelja: (id: string) => void }) {
  const g = useNet('eyra'), ut = syn === 'utan'
  return <group>
    <Bladka skurdur={!ut} syn={syn !== 'innra'} valid={!ut && valid === 'blodka'} onVelja={() => !ut && onVelja('blodka')} />
    <Hluti geo={g.bein} gerd={SPONG} birta={ut ? 0 : 1} />
    {UMGJORD.map(([k, e]) => <Hluti key={k} geo={g[k]} gerd={e} birta={ut ? 0 : 1} />)}
    {HLUTAR.slice(1).filter((h) => h.net.length).map((h) => h.net.map((n) => <Hluti key={n} geo={g[n]} gerd={h.gerd} birta={ut ? 0 : 1} valid={valid === h.id} onVelja={ut ? undefined : () => onVelja(h.id)} />))}
    {!ut && <Himna valid={valid === 'hljodhimna'} onVelja={() => onVelja('hljodhimna')} />}
  </group>
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['utan', 'opid', 'innra'] as const, 'opid')), [v0, setV] = useState('kudungur')
  const LISTI = syn === 'utan' ? BLADKA : HLUTAR, v = LISTI.some((x) => x.id === v0) ? v0 : LISTI[syn === 'utan' ? 2 : 9].id
  const nl = useNafnaleikur(HLUTAR.map(({ id, n, x, b }) => ({ id, n, x, b })))
  const valid = nl.virkt ? nl.lyst ?? '' : v, smella = (id: string) => (nl.virkt ? nl.smella(id) : setV(id)), h = LISTI.find((x) => x.id === v)!
  const nofn = LISTI.filter((x) => syn !== 'innra' || !['blodka', 'hlust', 'kokhlust', 'taug7'].includes(x.id)).map((x) => ({ id: x.id, p: cm(x.p), texti: x.n, hlid: x.hl, bent: x.id === valid }))
  const blad = nl.virkt ? nl.blad : <><Takkar merki="Sýn" kostir={[['utan', 'Utan frá'], ['opid', 'Opnað'], ['innra', 'Mið- og innra eyrað']]} gildi={syn} velja={setSyn} /><h2>{h.n}</h2><p className="latina">{latina(h.n, h.l)}</p><Mal>{h.x} <H b={h.b} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => { setSyn('opid'); nl.byrja() }}>Nafnaleikur</button></div>
    <Mal className="smatt">{syn === 'utan' ? 'Eyrnablaðkan er eitt samhangandi brjósk klætt húð.' : 'Þetta er hægra eyrað, skorið opið og séð framan frá. Mið- og innra eyrað liggja inni í gagnaugabeininu.'} <H b={syn === 'utan' ? 'Gr 954' : 'Gr 953'} /></Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${valid}${nl.lykill}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={1.5} max={50} ljomi={0.2} lysing="Hægra eyrað skorið opið"><Suspense fallback={null}>
      <Opid syn={syn} valid={valid} onVelja={smella} />
      {!nl.virkt && <Nofn listi={MJO ? nofn.filter((x) => x.bent) : nofn} onSmell={setV} jadar={44} />}
    </Suspense></Strigi>
  </Leiksvid>
}
