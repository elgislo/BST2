import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { HLUTAR } from './hlutar'
import { HORN, MIDJA, MJO, Nefsnid, stadur, type Skil } from './Likon'
import { Loft, MID, NEDST } from './Loft'

/** Öll sneiðin. Í síma er myndavélin lengra frá svo nefið og hryggurinn sjáist. */
export const HORN_HEILD: Horn = MJO ? { fra: [36, 1.8, 5.9], a: [0, 0, 0] } : HORN

/** Ljós hringur á hlutnum sem spurt er um. */
export function Hringur({ p }: { p: [number, number, number] }) {
  const r = useRef<THREE.Mesh>(null); useFrame(({ clock }) => { if (r.current) r.current.scale.setScalar(1 + 0.18 * Math.sin(clock.elapsedTime * 4)) })
  return <mesh ref={r} position={stadur(p[0], p[1], 6)} rotation={[0, Math.PI / 2, 0]} raycast={() => null} renderOrder={9}><torusGeometry args={[0.32, 0.04, 14, 50]} /><meshBasicMaterial color="#fff3b0" depthTest={false} transparent toneMapped={false} /></mesh>
}
/** Nöfnin á hlutunum. Með `alla` sést hvert nafn, annars aðeins það sem er valið. Með `spurt` er nafnið falið með spurningarmerki. */
export function Nafnasyn({ valid, alla, spurt, onSmell }: { valid: string | null; alla: boolean; spurt: boolean; onSmell: (id: string) => void }) {
  const listi = HLUTAR.filter((x) => alla || x.id === valid).map((x) => ({ id: x.id, p: stadur(...x.p), texti: spurt ? '?' : x.n, hlid: x.hl, bent: x.id === valid }))
  return <Nofn listi={listi} onSmell={onSmell} jadar={30} bil={27} />
}
/** Loftið sem streymir um nefið. Sama í fyrsta flipanum og í nafnaleiknum. */
export function Lofti() {
  const flaedi = (t: number) => 0.3 * Math.sin(t * 1.5)
  return <><Loft leid={MID} n={60} flaedi={flaedi} hiti={() => 0.25} /><Loft leid={NEDST} n={34} flaedi={flaedi} hiti={() => 0.25} /></>
}
const TEXTI: Record<Skil, React.ReactNode> = {
  burt: <>Skilrúmið á milli nasanna er tekið burt svo hliðarveggurinn sjáist. Skeljarnar þrjár skipta nefholinu í ganga og stækka flötinn sem loftið strýkst við. <H b="Gr 1070, 1071" /></>,
  slim: <>Miðsnesið skiptir nefinu í tvennt. Slímhúðin á því hitar loftið og grípur ryk, eins og á hliðarveggnum. Skekkist það mikið, til dæmis eftir högg, getur nefið stíflast. <H b="Gu 474; Gr 1077" /></>,
  bert: <>Undir slímhúðinni er brjósk fremst (blátt) sem heldur nefinu opnu. Ofar er þunn plata úr sáldbeininu, og neðst og aftast er bein sem heitir vomer. <H b="Gr 1074, 1076" /></>,
}
export default function Snidid({ ramma }: { ramma: Rammi }) {
  const [valid, setValid] = useState('allt'), [skil, setSkil] = useState<Skil>('burt'), h = HLUTAR.find((x) => x.id === valid)
  // Sami hlutur smelltur aftur fer í heildina. Notað bæði fyrir smell á líkanið og á nöfnin.
  const smella = (id: string) => setValid(id === valid ? 'allt' : id)
  const skipta = (k: Skil) => { setSkil(k); setValid('allt') }
  const blad = <>
    <Takkar merki="Miðsnesi" kostir={[['burt', 'Án miðsnesis'], ['slim', 'Með miðsnesi'], ['bert', 'Brjósk og bein']]} gildi={skil} velja={skipta} />
    {skil !== 'burt' ? <><h2>Miðsnesi</h2><p className="latina">Septum nasi</p><Mal>{TEXTI[skil]}</Mal></>
      : h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal></>
        : <><h2>Nefið hitar loftið, hreinsar það og finnur lykt</h2>
          <Mal>Loftið fer hér um á leiðinni niður í lungun. Nefið hitar það, gerir það rakt og síar úr því ryk. Það skiptir máli, því ef loftið fer beint niður í barkann um slöngu þorna lungun og geta sýkst. <H b="430, 431; Gu 474" /></Mal>
          <Mal>Nefholið er á milli munnsins og heilans og opnast aftur í kok. Efst í því er lyktarsvæðið. Lyktin hjálpar þér að velja mat og varar þig við gasleka. Nefið gefur röddinni líka hljóm, og þess vegna breytist hún þegar þú ert með stíflað nef. <H b="430; Gu 475, 648, 650" /></Mal></>}
    {skil === 'burt' && MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Allt nefið'], ...HLUTAR.map((x) => [x.id, x.n] as [string, string])]} gildi={valid} velja={setValid} />}
    {skil === 'burt' && !MJO && h && <div className="takkar s-val"><button type="button" onClick={() => setValid('allt')}>Allt nefið</button></div>}
    {skil === 'burt' && !h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. {TEXTI.burt}</Mal>}</>
  return <Leiksvid {...ramma} lykill={`${valid}${skil}`} blad={blad}>
    <Strigi horn={HORN_HEILD} hlidrun={0.145} min={5} max={80} ljomi={0.2} lysing="Nefið skorið í miðju"><Suspense fallback={null}>
      <Nefsnid valid={valid} onVelja={skil === 'burt' ? smella : undefined} skil={skil} />
      {skil === 'burt' && <><Lofti /><Nafnasyn valid={valid} alla={!MJO} spurt={false} onSmell={smella} /></>}
      {skil === 'bert' && <group position={MIDJA}><Merki position={[0.2, -1.2, 9.8]} hlid={-150} texti="Septal cartilage" flokkur="lina" /><Merki position={[0.2, 0.5, 6.6]} hlid={60} texti="Sáldbein" flokkur="lina" /><Merki position={[0.2, -1.6, 5.2]} hlid={40} texti="Vomer" flokkur="lina" /></group>}
    </Suspense></Strigi>
  </Leiksvid>
}
