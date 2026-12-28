import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { HLUTAR } from './hlutar'
import type { Nofnin } from './Profa'
import { elta, HVILD, nyStada, type Stada } from './hreyfing'
import { MJO, Snid, stadur } from './Likon'
import { Loft, MUNNLEID, NEFLEID } from './Loft'

export const HORN: Horn = { fra: [34, 1.8, MJO ? 3 : 5], a: [0, MJO ? -1.6 : 0.3, MJO ? 0.4 : 0] }
/** Öll sneiðin. Í síma er myndavélin lengra frá en í HORN svo nefið og hryggurinn sjáist. */
const HORN_HEILD: Horn = MJO ? { fra: [45, 1.8, 5.5], a: [0, -0.6, 0.2] } : HORN
type Ond = 'nef' | 'munnur'
const MUNNOND: Partial<Stada> = { varir: [2.4, 2.6, 0], kjalki: 0.07, tunga: [[1, -1], [1, -2], [0, -3], [0, -3], [0, -1]], gomur: [-3.4, 4.6] }
function Elt({ s, mark }: { s: React.MutableRefObject<Stada>; mark: Partial<Stada> }) { useFrame((_, dt) => elta(s.current, { ...HVILD, ...mark }, Math.min(1, dt * 5))); return null }
/** Ljós hringur á hlutnum sem spurt er um. */
function Hringur({ p }: { p: [number, number] }) {
  const r = useRef<THREE.Mesh>(null); useFrame(({ clock }) => { if (r.current) r.current.scale.setScalar(1 + 0.18 * Math.sin(clock.elapsedTime * 4)) })
  return <mesh ref={r} position={stadur(p[0], p[1], 6)} rotation={[0, Math.PI / 2, 0]} raycast={() => null} renderOrder={9}><torusGeometry args={[0.42, 0.05, 14, 50]} /><meshBasicMaterial color="#fff3b0" depthTest={false} transparent toneMapped={false} /></mesh>
}
/** Nöfnin á hlutunum. Með `alla` sést hvert nafn, annars aðeins það sem er valið. Með `spurt` er nafnið falið með spurningarmerki. */
function Nafnasyn({ valid, alla, spurt, onSmell }: { valid: string | null; alla: boolean; spurt: boolean; onSmell: (id: string) => void }) {
  const listi = HLUTAR.filter((x) => alla || x.id === valid).map((x) => ({ id: x.id, p: stadur(x.p[0], x.p[1], 1), texti: spurt ? '?' : x.n, hlid: x.hl, bent: x.id === valid }))
  return <Nofn listi={listi} onSmell={onSmell} jadar={34} bil={27} />
}
/** Sneiðin kyrr, hringur og nafn á hlutnum sem spurt er um. */
function Sena({ valid, alla, spurt, smella }: { valid: string | null; alla: boolean; spurt: boolean; smella: (id: string) => void }) {
  const s = useRef(nyStada()), p = HLUTAR.find((x) => x.id === valid)
  return <><Snid s={s} valid={valid ?? ''} /><Loft leid={NEFLEID} hradi={(t) => 0.34 * Math.sin(t * 1.5)} />{p && <Hringur p={p.p} />}<Nafnasyn valid={valid} alla={alla} spurt={spurt} onSmell={smella} /></>
}
/** Nafnaleikurinn í Prófa mig. Kaflinn sendir hann inn í Munnur.tsx. */
export const NOFN: Nofnin = { titill: 'Nöfnin í munni og koki', hlutar: HLUTAR, horn: HORN_HEILD, lysing: 'Höfuð og háls skorin í miðju', adeinsNafn: true, Sena }

export default function Snidid({ ramma }: { ramma: Rammi }) {
  const [valid, setValid] = useState('allt'), [ond, setOnd] = useState<Ond>('nef'), s = useRef(nyStada())
  const h = HLUTAR.find((x) => x.id === valid)
  // Sami hlutur smelltur aftur fer í heildina. Notað bæði fyrir smell á líkanið og á nöfnin.
  const smella = (id: string) => setValid(id === valid ? 'allt' : id)
  const blad = <>
    {h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} /></Mal></>
      : <><h2>Munnurinn og kokið koma mat niður í maga og lofti niður í lungu</h2>
        <Mal>Tennurnar mala matinn og tungan hnoðar hann saman við munnvatn. Úr verður mjúkur biti sem auðvelt er að kyngja. Tyggingin flýtir líka meltingunni, því ensímin vinna bara á yfirborði matarins. <H b="461; Gu 763" /></Mal>
        <Mal>Kokið er trektlaga pípa úr vöðvum, aftan við nefið, munninn og barkakýlið. Bæði matur og loft fara þar um, svo öndunin stöðvast rétt á meðan þú kyngir. Lokist öndunarvegurinn ekki fer maturinn ofan í lungun. <H b="432, 462; Gu 765, 799" /></Mal></>}
    {MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Öll sneiðin'], ...HLUTAR.map((x) => [x.id, x.n] as [string, string])]} gildi={valid} velja={setValid} />}
    {!MJO && h && <div className="takkar s-val"><button type="button" onClick={() => setValid('allt')}>Öll sneiðin</button></div>}
    <Takkar merki="Öndun" kostir={[['nef', 'Anda um nef'], ['munnur', 'Anda um munn']]} gildi={ond} velja={setOnd} />
    <Mal className="smatt">{!h && <>Smelltu á hluta til að sjá hvað hann gerir. </>}{ond === 'nef' ? <>Mjúki gómurinn sígur niður að tungunni og lokar munninum aftanverðum. Þess vegna geturðu andað um nefið með fullan munn. <H b="Gr 1048" /></> : <>Loftið kemur nú inn yfir tunguna. Kokið er sameiginleg leið fyrir loft og mat. <H b="Gu 763" /></>}</Mal></>
  return <Leiksvid {...ramma} lykill={`${valid}${ond}`} blad={blad}>
    <Strigi horn={HORN_HEILD} hlidrun={0.145} min={7} max={90} ljomi={0.2} lysing="Höfuð og háls skorin í miðju"><Suspense fallback={null}>
      <Elt s={s} mark={ond === 'munnur' ? MUNNOND : HVILD} /><Snid s={s} valid={valid} onVelja={smella} />
      <Loft key={ond} leid={ond === 'nef' ? NEFLEID : MUNNLEID} hradi={(t) => 0.34 * Math.sin(t * 1.5)} />
      <Nafnasyn valid={valid} alla={!MJO} spurt={false} onSmell={smella} />
    </Suspense></Strigi>
  </Leiksvid>
}
