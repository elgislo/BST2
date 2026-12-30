import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { HORN, MJO, Nefsnid, stadur } from './Likon'
import { EFST, ferill, hitun, Loft, MID, NEDST } from './Loft'

type Syn = 'hiti' | 'ryk' | 'thefa'
const SYNIR: [Syn, string][] = [['hiti', 'Hiti og raki'], ['ryk', 'Ryk'], ['thefa', 'Þefa']]
/** Loftið er innan við 0,6 °C frá líkamshita þegar það kemur að barkanum (Gu 474). */
const LOK = 36.4, hitastig = (uti: number, u: number) => LOK + (uti - LOK) * (1 - hitun(u) / hitun(1)), kvardi = (T: number) => Math.min(1, Math.max(0, (T + 15) / 51.4)), gr = (x: number) => `${x < 0 ? '−' : ''}${Math.abs(Math.round(x))} °C`
const andar = (t: number) => { const s = Math.sin(t * 1.35); return s > 0 ? 0.4 * s : 0.3 * s }

/** Rykagnir sem fylgja loftinu þar til þær rekast í vegginn. Stórar agnir ná ekki beygjunum. */
function Ryk({ um }: { um: number }) {
  const N = 130, L = useMemo(() => [ferill(MID), ferill(NEDST)], []), f = useRef(0), g = Math.log10(um)
  useFrame((_, dt) => { if (!HR.stopp) f.current += Math.min(dt, 0.05) * 0.2 })
  const r = 0.035 + 0.035 * g, veggur = um > 30 ? 0.86 : 0, fast = um > 6 ? 0.97 : 0.12 + 0.02 * um
  return <Agnir n={N} litur="#d8c08a" ljos={0.35} f={(i, t, o) => {
    const c = L[i % 2], u = (slembi(i, 1) + f.current * (0.85 + 0.3 * slembi(i, 2))) % 1, lota = Math.floor(slembi(i, 1) + f.current * (0.85 + 0.3 * slembi(i, 2))), hlut = slembi(i + lota * 131, 3)
    const st = hlut < veggur ? 0.13 + 0.1 * slembi(i, 4) : hlut < fast ? 0.24 + 0.42 * slembi(i + lota, 4) : 2, k = Math.min(u, st), a = Math.min(198, Math.floor(k * 199)); o.position.copy(c[a]).lerp(c[a + 1], k * 199 - a)
    const e = Math.min(1, Math.max(0, (u - st) * 12)); o.position.x += (slembi(i, 5) - 0.5) * 0.15 - e * (0.28 + 0.4 * slembi(i, 9)); o.position.y += (slembi(i, 6) - 0.5) * 0.3 + e * (slembi(i, 7) - 0.45) * 0.7; o.position.z += (slembi(i, 8) - 0.5) * 0.25 - Math.max(0, u - st) * 0.5; o.rotation.set(i, t + i, 0); o.scale.setScalar(r * Math.min(1, u * 14, (1 - u) * 8))
  }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
}
/** Hár fremst í nösinni. */
function Har() { const n = 46, q = useMemo(() => new THREE.Quaternion(), []); return <Agnir n={n} litur="#5a3a30" ljos={0.04} f={(i, t, o) => { const z = 105 + 9 * slembi(i, 1), y = -30 + 15 * slembi(i, 2); o.position.set(...stadur(z, y, -8.6 + 2 * slembi(i, 3))); o.quaternion.copy(q.setFromEuler(new THREE.Euler(0.4 * (slembi(i, 4) - 0.5) + 0.05 * Math.sin(t * 2 + i), 0, -1.25 + 0.5 * slembi(i, 5)))); o.scale.set(1, 0.7 + 0.6 * slembi(i, 6), 1) }}><coneGeometry args={[0.018, 0.55, 8]} /></Agnir> }
const RYK = (um: number) => um > 30 ? { h: 'Festist í nefinu', x: <>Hárin fremst grípa það stærsta. Hitt er of þungt til að ná beygjunum við nefskeljarnar og rekst í slímið. <H b="Gu 474" /></> } : um > 6 ? { h: 'Rekst í slímið', x: <>Loftið þarf að sveigja fyrir skeljarnar. Agnirnar eru þyngri en loftið, halda beint áfram og festast. Næstum ekkert stærra en 6 µm kemst niður í lungu um nefið. <H b="Gu 474" /></> } : um >= 1 ? { h: 'Kemst niður í berkjurnar', x: <>Agnir á milli 1 og 5 µm sleppa í gegnum nefið. Margar þeirra setjast í smæstu berkjurnar. <H b="Gu 474" /></> } : { h: 'Kemst alla leið', x: <>Svona litlar agnir fylgja loftinu. Sumar setjast á veggi lungnablaðranna. Agnir í tóbaksreyk eru um 0,3 µm. <H b="Gu 474" /></> }
export default function Loftid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hiti', 'ryk', 'thefa'] as const, 'hiti')), [uti, setUti] = useState(-10), [lg, setLg] = useState(1.3), [thef, setThef] = useState(true), um = 10 ** lg, r = RYK(um), T0 = useRef(0)
  const flaedi = syn === 'thefa' ? (t: number) => (thef ? ((t % 2.4) < 1.5 ? (((t % 0.5) < 0.32) ? 0.95 : 0.05) : -0.35) : andar(t)) : andar
  const hiti = (u: number, inn: boolean) => syn === 'hiti' ? kvardi(inn ? hitastig(uti, u) : LOK - (1 - Math.min(1, u * 1.6)) * (LOK - uti) * 0.25) : 0.12
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'ryk' ? r.h : ''}${thef}`} blad={<><Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={(k) => { T0.current = 0; setSyn(k) }} />
    {syn === 'hiti' && <><h2>{uti < 5 ? 'Frostið er farið úr loftinu' : uti > 30 ? 'Heitt loft þarf bara raka' : 'Loftið hitnar á leiðinni'}</h2><Mal>Lungun þola illa kalt og þurrt loft, svo nefið hitar það og rakar fyrst. Slímhúðin er heit og blaut og flöturinn stór, um 160 fersentimetrar. Þegar loftið kemur að barkanum munar innan við einni gráðu á því og líkamanum, og það er næstum fullmettað af raka. <H b="Gu 474" /></Mal>
      <Sledi n="Úti" v={uti} set={setUti} min={-15} max={35} step={1} gildi={gr(uti)} /><Mal className="smatt">Fólk sem andar um gat á barkanum missir af þessu. Þá þornar neðri hluti lungnanna og getur sýkst. Talan í miðju nefinu er reiknuð fyrir myndina, hinar koma úr bókinni. <H b="Gu 474" /></Mal></>}
    {syn === 'ryk' && <><h2>{r.h}</h2>{lg === 1.3 && <Mal className="smatt">Nefið er líka sía. Stærðin ræður því hvar ögnin festist. Dragðu sleðann og fylgdu henni. <H b="Gu 474" /></Mal>}<Mal>{r.x}</Mal><Sledi n="Stærð agnarinnar" v={lg} set={setLg} min={-0.7} max={2} step={0.02} gildi={`${um < 10 ? um.toFixed(1).replace('.', ',') : Math.round(um)} µm`} /><Mal className="smatt">Rautt blóðkorn er um 8 µm í þvermál. Agnirnar eru teiknaðar miklu stærri en þær eru. <H b="Gu 413" /></Mal></>}
    {syn === 'thefa' && <><h2>{thef ? 'Hvers vegna þefar þú?' : 'Andað rólega'}</h2><Mal>Lyktarsvæðið er efst, utan við aðalstrauminn. Í rólegri öndun fer að jafnaði um tuttugasti hluti loftsins þar upp. <H r={['jian22']} /></Mal>
      <div className="takkar"><button type="button" aria-pressed={thef} onClick={() => setThef(!thef)}>{thef ? 'Anda rólega' : 'Þefa'}</button></div>
      <Mal className="smatt">{thef ? <>Þegar þú þefar dregurðu loftið inn í stuttum, hröðum rykkjum og fleiri sameindir berast upp að svæðinu á hverri sekúndu. Hermun bendir til að það skipti samt meira máli hve lengi er þefað en hve fast. <H r={['zhao05']} /></> : <>Hlutfallið var reiknað eftir sneiðmyndum af 32 heilbrigðum fullorðnum. Það var aldrei meira en tíundi hluti. <H r={['jian22']} /></>}</Mal></>}</>}>
    <Strigi horn={HORN} hlidrun={0.13} min={5} max={80} ljomi={0.25} lysing="Loft streymir í gegnum nefið"><Suspense fallback={null}>
      <Nefsnid valid={syn === 'thefa' ? 'lykt' : ''} />
      <Loft key={`m${syn}`} leid={MID} n={syn === 'ryk' ? 46 : 130} flaedi={flaedi} hiti={hiti} /><Loft key={`n${syn}`} leid={NEDST} n={syn === 'ryk' ? 26 : 70} flaedi={flaedi} hiti={hiti} /><Loft key={`e${syn}`} leid={EFST} n={syn === 'thefa' ? (thef ? 34 : 12) : 14} flaedi={flaedi} hiti={hiti} r={syn === 'thefa' ? 0.065 : 0.05} />
      {syn === 'ryk' && <Ryk key={um > 30 ? 'a' : um > 6 ? 'b' : 'c'} um={um} />}<Har />
      {syn === 'hiti' && <><Merki position={stadur(118, -41, 0)} hlid={-170} texti={gr(uti)} flokkur="lina fremst" /><Merki position={stadur(82, -8, 0)} hlid={-120} texti={gr(hitastig(uti, 0.34))} flokkur="lina fremst" /><Merki position={stadur(19, -44, 0)} hlid={30} texti={`Um ${Math.round(LOK)} °C`} flokkur="lina fremst" /></>}
      {syn === 'ryk' && <><Merki position={stadur(109, -23, -4)} hlid={-160} texti="Nefhár" flokkur="lina" />{!MJO && <Merki position={stadur(20, -38, 0)} hlid={30} texti="Niður í lungu" flokkur="lina" />}</>}
      {syn === 'thefa' && <Merki position={stadur(64, 9, -2)} hlid={50} texti="Lyktarsvæði" flokkur="lina fremst" />}
    </Suspense></Strigi>
  </Leiksvid>
}
