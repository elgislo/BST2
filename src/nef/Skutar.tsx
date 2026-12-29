import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hofud } from '../eyra/Hofud'
import { Hluti, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Fljot } from '../svid/Agnir'
import { glerefni, Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Vefjagerd } from '../svid/vefur'
import { MJO } from './Likon'

type Hola = 'kinn' | 'enni' | 'sald' | 'fleyg' | 'tar'
const g = (a: string, b: string): Vefjagerd => ({ a, b, tid: 1.6, hryf: 0.008, gljai: 0.8 })
/** Punktar í [z, y, x] í mm, hægra megin. ut er leiðin úr holunni að opinu og aftur í nefkok. */
const HO: Record<Hola, { n: string; l: string; h: string; x: string; b: string; s: string; sb: string; sr?: string[]; mesh: string; gerd: Vefjagerd; p: P3; hl: number; ut: P3[] }> = {
  kinn: { n: 'Kinnhola', l: 'Sinus maxillaris', h: 'Stærst, og opið er uppi við þakið', x: 'Slímið rennur því ekki út af sjálfu sér þegar þú stendur. Bifhárin þurfa að bera það upp að opinu.', b: 'Gr 1076, 1080', s: 'Rætur efri jaxlanna eru rétt undir gólfinu. Þess vegna getur bólga í holunni líkst tannpínu.', sb: 'Gr 1076', sr: ['skut_max'], mesh: 'kinn', gerd: g('#f0a35c', '#a8602c'), p: [66, -16, -28], hl: -120, ut: [[66, -22, -30], [64, -10, -26], [62, -6, -18], [60, -8, -11], [48, -12, -6], [30, -18, -5]] },
  enni: { n: 'Ennishola', l: 'Sinus frontalis', h: 'Hola fyrir ofan augað', x: 'Stærðin er mjög breytileg á milli fólks. Úr henni liggur mjór gangur niður undir miðju nefskelina.', b: 'Gr 1075', s: 'Skilrúm er á milli hægri og vinstri holunnar.', sb: 'Gr 1074', mesh: 'enni', gerd: g('#7fc8f0', '#34789c'), p: [86, 32, -12], hl: 60, ut: [[86, 34, -10], [84, 20, -7], [78, 8, -9], [70, -4, -10], [56, -10, -6], [30, -18, -5]] },
  sald: { n: 'Ethmoidal cells', l: 'Cellulae ethmoidales', h: 'Mörg lítil hólf á milli augna og nefs', x: 'Næfurþunn beinplata skilur þau frá auganu. Þau fremri opnast undir miðju nefskelina og þau aftari undir þá efstu.', b: 'Gr 1075', s: 'Fjöldi hólfanna er misjafn. Þau teygja sig oft inn í beinin í kring.', sb: 'Gr 1075', mesh: 'sald', gerd: g('#8fdc9a', '#3c8a4c'), p: [66, 8, -12], hl: -60, ut: [[72, 8, -11], [68, 2, -11], [62, -4, -9], [50, -10, -6], [30, -18, -5]] },
  fleyg: { n: 'Fleygskúti', l: 'Sinus sphenoidalis', h: 'Dýpst í höfðinu', x: 'Heiladingullinn situr ofan á honum. Skurðlæknar fara inn um nefið og í gegnum skútann til að ná æxlum í heiladinglinum.', b: 'Gr 1076', s: 'Hann er eini skútinn sem opnast ekki út í hliðarvegginn heldur í þakið, aftast.', sb: 'Gr 1080', mesh: 'fleyg', gerd: g('#d49af0', '#7a44a0'), p: [31, 7, -6], hl: -150, ut: [[30, 6, -7], [36, 10, -5], [42, 6, -4], [38, -6, -4], [28, -18, -5]] },
  tar: { n: 'Táragöng', l: 'Ductus nasolacrimalis', h: 'Tárin enda í nefinu', x: 'Göngin eru ekki skúti en þau opnast líka út í nefið, undir neðstu skelinni. Þess vegna þarftu að snýta þér þegar þú grætur.', b: 'Gr 1079', s: 'Þau byrja í innri augnkróknum og liggja niður í gegnum beinið.', sb: 'Gr 1079', mesh: 'taragong', gerd: g('#8adcff', '#2c84b0'), p: [76, 0, -13], hl: 40, ut: [[78, 10, -15], [76, 0, -13], [76, -14, -11], [74, -21, -9], [58, -24, -6], [30, -22, -5]] },
}
const KEYS = Object.keys(HO) as Hola[], st = ([z, y, x]: P3): P3 => [x / 10, y / 10, z / 10]
const MID: P3 = [0, 0.6, 5.5]
function Senan({ v, onVelja }: { v: Hola; onVelja: (h: Hola) => void }) {
  const n = useNet('nefskutar'), nef = useMemo(() => glerefni('#ff8a90', 0.32), []), o = HO[v], leid = useMemo(() => o.ut.map(st), [o])
  return <group position={MID.map((x) => -x) as P3}>
    <Hofud gler styrkur={0.4} />
    {[1, -1].map((s) => <group key={s} scale={[s, 1, 1]}>
      <mesh geometry={n.nefhol} material={nef} raycast={() => null} renderOrder={5} />
      {KEYS.map((k) => <group key={k} scale={k === 'tar' ? [-1, 1, 1] : 1}><Hluti geo={n[HO[k].mesh]} gerd={{ ...HO[k].gerd, tvihlida: false }} birta={k === v ? 0.72 : 0.3} valid={k === v} onVelja={() => onVelja(k)} /></group>)}
      <Fljot key={v} leid={leid} n={34} litur={v === 'tar' ? '#c8f2ff' : '#eef2a0'} magn={() => 1} r={0.055} hradi={0.09} dreif={0.07} ljos={0.8} />
    </group>)}
    {KEYS.filter((k) => !MJO || k === v).map((k) => <Merki key={k} position={st(HO[k].p)} hlid={HO[k].hl} texti={HO[k].n} flokkur={k === v ? 'lina fremst' : 'lina daufur'} onSmell={() => onVelja(k)} />)}
  </group>
}
export default function Skutar({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState<Hola>('kinn'), o = HO[v]
  return <Leiksvid {...ramma} lykill={v} blad={<><Takkar merki="Hola" kostir={KEYS.map((k) => [k, HO[k].n] as [Hola, string])} gildi={v} velja={setV} /><h2>{o.h}</h2><p className="latina">{o.l}</p>
    <Mal>{o.x} <H b={o.b} r={o.sr} /></Mal><Mal className="smatt">{o.s} <H b={o.sb} /></Mal>
    {v !== 'tar' && <Mal className="smatt">Allir skútarnir eru loftfylltir og klæddir sömu slímhúð og nefið. Lokist opið getur orðið <a href="#/sjukdomar/skutabolga">skútabólga</a>. <H b="Gr 1075" /></Mal>}</>}>
    <Strigi horn={{ fra: MJO ? [-12, 3, 34] : [-15, 3.5, 24], a: [0, MJO ? -3 : 0, MJO ? 0 : -0.6] }} hlidrun={0.13} min={5} max={90} ljomi={0.25} lysing="Skútarnir í kringum nefið í gegnsæju höfði"><Suspense fallback={null}><Senan v={v} onVelja={setV} /></Suspense></Strigi>
  </Leiksvid>
}
