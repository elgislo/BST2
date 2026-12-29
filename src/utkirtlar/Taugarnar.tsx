import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hofud } from '../eyra/Hofud'
import { Aed, Hluti, ror, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { BEIN, KJALKAGANGUR, LIT, VANGAGANGUR } from './hlutar'
import { GERDIR, MJO } from './Likon'
import { Fljot } from '../svid/Agnir'

type Leid = 'tar' | 'kjalka' | 'vanga' | 'semja'
/** Leiðir tauganna í hnitum höfuðsins. for er fyrri taugafruman og eftir sú sem fer frá hnoðinu í kirtilinn. */
const LEIDIR: Record<Leid, { fyrir: P3[]; eftir: P3[][]; hnod: P3; hn: string; litur: string }> = {
  tar: { fyrir: [[-0.7, -0.2, -0.6], [-2, 0.3, -0.5], [-3, 0.5, 0], [-2.7, 0.75, 1.1], [-2.1, 0.2, 2.6], [-1.9, -0.4, 4.1]], eftir: [[[-1.9, -0.4, 4.1], [-2.7, -0.2, 5], [-3.9, 0.4, 5.9], [-4.4, 1.3, 6.6], [-4.2, 2, 7.1]]], hnod: [-1.9, -0.4, 4.1], hn: 'Vængkjálkahnoð', litur: '#5ab8ff' },
  kjalka: { fyrir: [[-0.7, -0.3, -0.7], [-2, 0.15, -0.6], [-3.3, 0.35, -0.2], [-3.7, -0.4, 0.5], [-3.3, -2.2, 2.2], [-3, -3.8, 3.5], [-2.4, -4.8, 4.7]], eftir: [[[-2.4, -4.8, 4.7], [-2.5, -5.3, 4.7], [-2.4, -5.8, 4.8]], [[-2.4, -4.8, 4.7], [-1.9, -5, 5.8], [-1.6, -5.7, 6.7]]], hnod: [-2.4, -4.8, 4.7], hn: 'Kjálkabarðshnoð', litur: '#ff9a5a' },
  vanga: { fyrir: [[-0.7, -1.2, -0.9], [-2, -1.6, -0.6], [-2.8, -1.4, 0.2], [-2.9, -0.7, 1.2], [-2.7, -1.2, 2.2]], eftir: [[[-2.7, -1.2, 2.2], [-3.6, -1.6, 1.6], [-4.5, -1.9, 0.9], [-5.4, -2.6, 1.6]]], hnod: [-2.7, -1.2, 2.2], hn: 'Eyrnahnoð', litur: '#ffd84a' },
  semja: { fyrir: [[-1.5, -12, -0.6], [-1.9, -9, -0.6], [-2.2, -6.2, 0]], eftir: [[[-2.2, -6.2, 0], [-2.9, -5, 1], [-4.2, -4, 1.4], [-5.2, -3.4, 1.7]], [[-2.2, -6.2, 0], [-2.4, -6.6, 2], [-2.5, -6, 4.2]], [[-2.2, -6.2, 0], [-2.3, -3, 0.6], [-2, -0.6, 2.4], [-2, -0.5, 4.2], [-3.9, 0.3, 5.8], [-4.4, 1.9, 6.9]]], hnod: [-2.2, -6.2, 0], hn: 'Efsta hálshnoð', litur: '#ff6a9a' },
}
interface Areiti { n: string; h: string; x: string; b: string; m: number; t: number; s?: number; mt: string; tt?: string }
/** m er munnvatn og t tár, 0 til 1. Orðin í mt og tt standa á mælunum. */
const AREITI: Areiti[] = [
  { n: 'Hvíld', h: 'Kirtlarnir seytla', x: 'Vakandi manneskja losar um hálfan millilítra af munnvatni á mínútu, að mestu slím. Tárakirtillinn seytlar líka stöðugt.', b: 'Gu 776; Gr 932', m: 0.1, t: 0.12, mt: 'um 0,5 ml á mínútu' },
  { n: 'Súrt', h: 'Sítróna fær munninn til að fyllast', x: 'Sýra er sterkasta bragðáreitið. Rennslið verður oft 8 til 20 sinnum meira en í hvíld.', b: 'Gu 776', m: 1, t: 0.12, mt: '8 til 20 sinnum hvíld' },
  { n: 'Uppáhaldsmatur', h: 'Lyktin ein dugar', x: 'Heilinn sendir boð niður í munnvatnskjarnana. Lykt af góðum mat kveikir meira á þeim en lykt af mat sem þér líkar illa.', b: 'Gu 776', m: 0.55, t: 0.12, mt: 'meira en í hvíld' },
  { n: 'Slétt steinvala', h: 'Sléttur hlutur kveikir á rennslinu', x: 'Snerting í munni telur líka. Hrjúfur hlutur kveikir minna á því og hamlar því stundum.', b: 'Gu 776', m: 0.5, t: 0.12, mt: 'meira en í hvíld' },
  { n: 'Ógleði', h: 'Munnvatn á undan uppköstum', x: 'Erting í maga og efst í þörmum kveikir á kirtlunum. Munnvatnið sem þú kyngir þynnir og mildar það sem ertir.', b: 'Gu 776', m: 0.6, t: 0.12, mt: 'meira en í hvíld' },
  { n: 'Svefn', h: 'Næstum þurrt á nóttunni', x: 'Lítið munnvatn rennur í svefni. Þá skolast bakteríur síður burt.', b: 'Gu 776', m: 0.02, t: 0.05, mt: 'mjög lítið', tt: 'lítil' },
  { n: 'Ryk í auga', h: 'Augað skolar sig', x: 'Erting fær tárakirtilinn til að losa miklu meira. Tárin þynna og skola burt því sem ertir.', b: '286', m: 0.1, t: 1, mt: 'um 0,5 ml á mínútu', tt: 'mikil' },
  { n: 'Grátur', h: 'Tilfinningar kveikja á sömu taug', x: 'Hjáveitutaugin fær tárakirtilinn til að losa svo mikið að tárin renna yfir hvarminn og niður í nefið.', b: '286', m: 0.1, t: 1, mt: 'um 0,5 ml á mínútu', tt: 'mikil' },
  { n: 'Semjutaugin', h: 'Semjutaugin hjálpar aðeins', x: 'Hún eykur munnvatn lítillega, miklu minna en hjáveitutaugin. Taugarnar koma úr efsta hálshnoðinu og fylgja æðunum.', b: 'Gu 776', m: 0.2, t: 0.12, s: 1, mt: 'aðeins meira' },
]
const TAUG: Record<Exclude<Leid, 'semja'>, { n: string; x: string; b: string }> = {
  vanga: { n: 'IX til vangakirtils', x: 'Tungu- og koktaugin (IX) ber boðin að eyrnahnoði. Þaðan fara þau með grein af þrenndartaug í vangakirtilinn.', b: 'Gr 912, 1104' },
  kjalka: { n: 'VII niður í munnbotn', x: 'Grein af andlitstaug (VII) slæst í för með tungutauginni. Hún nær til kjálkabarðs- og tungudalskirtils.', b: 'Gr 1104, 1105' },
  tar: { n: 'VII upp í tárakirtil', x: 'Önnur grein af andlitstaug (VII) skiptir um taugafrumu í vængkjálkahnoði og endar í tárakirtlinum.', b: 'Gr 933' },
}
function Senan({ a, valin }: { a: Areiti; valin: Leid | null }) {
  const g = useNet('utkirtlar'), h = useNet('heili'), kul = useMemo(() => new THREE.SphereGeometry(1, 28, 20), [])
  const L = useMemo(() => (Object.keys(LEIDIR) as Leid[]).map((k) => ({ k, f: ror(LEIDIR[k].fyrir, 0.085, 90, 10), e: mergeGeometries(LEIDIR[k].eftir.map((p) => ror(p, 0.055, 60, 9)))! })), []), gg = useMemo(() => mergeGeometries([ror(VANGAGANGUR, 0.13, 60, 12), ror(KJALKAGANGUR, 0.11, 50, 12)])!, [])
  const styrk = (k: Leid) => (k === 'semja' ? a.s ?? 0 : k === 'tar' ? a.t : a.m), sja = (k: Leid) => (k === 'semja' ? (a.s ? 1 : 0) : !valin || valin === k ? 1 : 0.18)
  return <group>
    <Hofud gler styrkur={0.34} /><Hluti geo={g.kupa} gerd={BEIN} birta={0.1} rod={5} /><Hluti geo={g.kjalki} gerd={BEIN} birta={0.12} rod={5} /><Hluti geo={g.tunga} gerd={{ a: '#cf7a78', b: '#96484c', tid: 3 }} birta={0.4} />
    <group scale={10} position={[0, -65.76, 0.74]}>{(['bru', 'maenukylfa', 'midheili'] as const).map((n) => <Hluti key={n} geo={h[n]} gerd={{ a: '#e8c8a8', b: '#a87e60', tid: 9 }} birta={0.5} />)}</group>
    <Hluti geo={g.vangakirtill} gerd={GERDIR.vanga} birta={0.8} valid={a.m > 0.4} /><Hluti geo={g.kjalkakirtill} gerd={GERDIR.kjalka} valid={a.m > 0.4} /><Hluti geo={g.tungudalskirtill} gerd={GERDIR.tungu} valid={a.m > 0.4} /><Hluti geo={g.tarakirtill} gerd={GERDIR.tar} valid={a.t > 0.4} />{(['tarapoki', 'taragangur', 'tarapiplur'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#66b8e8', b: '#3a78a8', tid: 3 }} />)}
    <Aed geo={gg} litur={LIT.gangur} dokk="#c8964a" ljos="#fff6d0" puls={a.m * 1.4} hradi={0.3 + a.m * 2.2} />
    {L.map(({ k, f, e }) => <group key={k}><Aed geo={f} litur={LEIDIR[k].litur} birta={sja(k)} puls={styrk(k) * 1.5} hradi={0.5 + styrk(k) * 1.6} /><Aed geo={e} litur={LEIDIR[k].litur} dokk="#fff0e0" birta={sja(k)} puls={styrk(k) * 1.5} hradi={0.5 + styrk(k) * 1.6} />{(k !== 'semja' || !!a.s) && <mesh geometry={kul} position={LEIDIR[k].hnod} scale={0.24} raycast={() => null}><meshPhysicalMaterial color={LEIDIR[k].litur} emissive={LEIDIR[k].litur} emissiveIntensity={0.25} roughness={0.4} transparent opacity={sja(k)} /></mesh>}</group>)}
    <Fljot leid={[[-3.1, -3.95, 5.8], [-2.6, -4.6, 6.2], [-1.8, -5.2, 6.8]]} n={60} litur="#bfe6ff" magn={() => a.m} r={0.07} hradi={0.35} dreif={0.22} /><Fljot leid={[[-0.25, -5.2, 7.8], [-0.5, -4.9, 8.2], [-1, -5.1, 8.4]]} n={50} litur="#bfe6ff" magn={() => a.m} r={0.07} hradi={0.3} dreif={0.2} /><Fljot leid={[[-4.1, 1.9, 7.4], [-3.4, 1.9, 8], [-2.6, 1.2, 8.3], [-1.9, 0.8, 8.2]]} n={60} litur="#8fdcff" magn={() => a.t} r={0.06} hradi={0.3} dreif={0.18} />
    {!MJO && <>{(Object.keys(LEIDIR) as Leid[]).filter((k) => sja(k) > 0.5).map((k) => <Merki key={k} position={LEIDIR[k].hnod} hlid={k === 'tar' ? 130 : k === 'kjalka' ? 170 : k === 'semja' ? -110 : 210} texti={LEIDIR[k].hn} flokkur="lina" />)}<Merki position={[-0.7, -0.5, -0.8]} hlid={-190} texti="Munnvatnskjarnar" flokkur="lina" /></>}
  </group>
}
export default function Taugarnar({ ramma }: { ramma: Rammi }) {
  const [i, setI] = useState(1), [v, setV] = useState<Leid | null>(null), a = AREITI[i], T = v && v !== 'semja' ? TAUG[v] : null
  return <Leiksvid {...ramma} lykill={`${i}${v}`} blad={<><h2>{T ? T.n : a.h}</h2><Mal>{T ? <>{T.x} <H b={T.b} /></> : <>{a.x} <H b={a.b} /></>}</Mal>
    <div className="lifrarmaelar"><div><span>Munnvatn</span><i><em style={{ width: `${a.m * 100}%`, background: '#ffd84a', opacity: 0.6, transition: 'width .5s' }} /></i><span><b style={{ color: '#ffe9b0' }}>{a.mt}</b></span></div><div><span>Tár</span><i><em style={{ width: `${a.t * 100}%`, background: '#5ab8ff', opacity: 0.6, transition: 'width .5s' }} /></i><span><b style={{ color: '#bfe6ff' }}>{a.tt ?? 'jafnt seytl'}</b></span></div></div>
    <div className="valkostir i-rod" role="group" aria-label="Áreiti">{AREITI.map((x, k) => <button key={x.n} type="button" aria-pressed={k === i && !v} onClick={() => { setI(k); setV(null) }}>{x.n}</button>)}</div>
    <Mal className="smatt">Skoðaðu hverja taug fyrir sig:</Mal><div className="valkostir i-rod" role="group" aria-label="Taugar">{(Object.keys(TAUG) as (keyof typeof TAUG)[]).map((k) => <button key={k} type="button" aria-pressed={v === k} onClick={() => { setV(v === k ? null : k); if (k === 'tar' ? AREITI[i].t < 0.5 : AREITI[i].m < 0.4) setI(k === 'tar' ? 6 : 1) }}>{k === 'vanga' ? 'Vanga' : k === 'kjalka' ? 'Munnbotn' : 'Tár'}</button>)}</div></>}>
    <Strigi horn={{ fra: MJO ? [-27, 1, 19] : [-23, 1, 17], a: MJO ? [-2, -5.6, 2.6] : [-2, -2.2, 2.6] }} hlidrun={0.12} min={6} max={80} ljomi={0.28} lysing="Taugar frá heilastofni að munnvatns- og tárakirtlum"><Suspense fallback={null}><Senan a={a} valin={v} /></Suspense></Strigi>
  </Leiksvid>
}
