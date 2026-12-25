import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { HR } from '../svid/hradi'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { elta, HVILD, nyStada, type Stada } from './hreyfing'
import { MJO, Snid, stadur } from './Likon'
import { Loft, MUNNLEID, NEFLEID } from './Loft'
import { nyBond, Raddbond, STODUR, type Bond } from './Raddbond'
import { Rodd } from './rodd'
import { Andi, Fylgja, KV, ROP } from './Roddin'
import { HORN } from './Snidid'

const SYNIR = [['kaefi', 'Kæfisvefn'], ['hlutur', 'Aðskotahlutur'], ['eitlur', 'Kokeitlur'], ['hnutar', 'Raddhnútar'], ['lomun', 'Lömun'], ['krabb', 'Krabbamein']] as const
type Syn = (typeof SYNIR)[number][0]
const bl = (a: Partial<Stada>, b: Partial<Stada>, k: number): Partial<Stada> => ({ tunga: a.tunga!.map((x, i) => [x[0] + (b.tunga![i][0] - x[0]) * k, x[1] + (b.tunga![i][1] - x[1]) * k] as [number, number]), gomur: [0, 1].map((i) => a.gomur![i] + (b.gomur![i] - a.gomur![i]) * k) as [number, number] })
const LOKAD: Partial<Stada> = { tunga: [[-15.5, -2], [-15, -1], [-9, -3], [-3, -2], [0, 0]], gomur: [-9, -1.5] }

/* ---------- Kæfisvefn ---------- */
interface Svefn { o2: number; co2: number; lok: number; t: number; hle: boolean; rask: number }
function Svefninn({ s, x, cpap }: { s: MutableRefObject<Stada>; x: MutableRefObject<Svefn>; cpap: boolean }) {
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), a = x.current; a.t += dt
    if (cpap) a.hle = false; else if (!a.hle && a.t > 4.5) { a.hle = true; a.t = 0 } else if (a.hle && a.o2 < 0.3) { a.hle = false; a.t = 0; a.rask += 1 }
    const m = cpap ? 0 : a.hle ? 1 : a.t < 1.6 ? 0 : 0.55; a.lok += (m - a.lok) * Math.min(1, dt * (m < a.lok ? 6 : 2.2)); const loft = a.lok > 0.8 ? 0 : 1 - a.lok
    a.o2 += ((loft > 0 ? 0.92 : 0.12) - a.o2) * dt * (loft > 0 ? 0.9 : 0.2); a.co2 += ((loft > 0 ? 0.4 : 1) - a.co2) * dt * (loft > 0 ? 0.9 : 0.2)
    elta(s.current, { ...HVILD, ...bl(HVILD, LOKAD, a.lok) }, Math.min(1, dt * 12)); if (a.lok > 0.35 && a.lok < 0.8) s.current.gomur[1] += 0.9 * Math.sin(a.t * 46)
  })
  return null
}

/* ---------- Aðskotahlutur ---------- */
type Hvar = 'fast' | 'hosti' | 'nidri'
const UPPLEID: [number, number][] = [[23.5, -97], [20, -84], [15, -70], [17, -57], [30, -45], [58, -38], [98, -46], [134, -52]], NIDURLEID: [number, number][] = [[23.5, -97], [24, -108], [21, -122], [15, -145], [8, -172]]
function Hluturinn({ s, hvar, t, thr, setHvar }: { s: MutableRefObject<Stada>; hvar: Hvar; t: MutableRefObject<number>; thr: MutableRefObject<number>; setHvar: (h: Hvar) => void }) {
  const r = useRef<THREE.Mesh>(null), k = useMemo(() => [UPPLEID, NIDURLEID].map((l) => new THREE.CatmullRomCurve3(l.map(([z, y]) => new THREE.Vector3(...stadur(z, y, -3))), false, 'centripetal')), []), geo = useMemo(() => { const g = new THREE.SphereGeometry(1, 40, 30), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * 0.36, y * 0.55 * (1 - 0.14 * Math.exp(-((y / 0.3) ** 2))), z * (0.42 - 0.08 * Math.exp(-((y / 0.25) ** 2)))) } g.computeVertexNormals(); return g }, [])
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); t.current += dt; const u = t.current, h = hvar === 'hosti', lokad = h && u > 0.9 && u < 2.3
    thr.current += ((lokad ? 1 : 0) - thr.current) * Math.min(1, dt * (lokad ? 2.2 : 12)); elta(s.current, { ...HVILD, radd: lokad ? 1 : 0, ...(h && u > 2.2 && u < 4 ? { gomur: [-6.4, 9] as [number, number], varir: [4, 4, 0] as [number, number, number], kjalki: 0.12, tunga: [[2, -2], [2, -4], [0, -5], [0, -5], [0, -3]] as [number, number][] } : {}) }, Math.min(1, dt * 10))
    if (r.current) { const v = h ? Math.max(0, Math.min(1, (u - 2.35) / 0.7)) : hvar === 'nidri' ? Math.min(1, u / 1.6) : 0, c = k[h ? 0 : 1]; c.getPoint(v ** (h ? 1.3 : 2), r.current.position); r.current.rotation.x = v * 9; r.current.visible = !(v >= 1) }
    if (h && u > 5) { t.current = 0; setHvar('hosti'); t.current = 9 }
  })
  return <mesh ref={r} geometry={geo} raycast={() => null}><meshPhysicalMaterial color="#d8a45a" roughness={0.6} clearcoat={0.4} envMapIntensity={0.4} emissive="#d8a45a" emissiveIntensity={0.08} /></mesh>
}

/* ---------- Kokeitlur ---------- */
const eitlunet = () => { const x = new THREE.IcosahedronGeometry(1, 24), P = x.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + 0.11 * Math.sin(v.x * 7 + 1) * Math.sin(v.y * 6) + 0.07 * Math.sin(v.z * 9 + v.y * 4); P.setXYZ(i, v.x * k, v.y * k, v.z * k) } x.computeVertexNormals(); return x }
const EITILL = { a: '#e88a78', b: '#b0504a', tid: 2, hryf: 0.03, blodrur: 0.7, btid: 3, gljai: 0.6 }
function Eitlurnar({ e }: { e: MutableRefObject<number> }) {
  const g = useMemo(eitlunet, []), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null)
  useFrame(() => { const v = e.current; a.current?.scale.set(0.7, 0.28 + 0.62 * v, 0.34 + 0.6 * v); a.current?.position.set(...stadur(18 + 3 * v, -15 - 6 * v, -6)); b.current?.scale.set(0.45, 0.75 + 0.5 * v, 0.42 + 0.36 * v); b.current?.position.set(...stadur(31, -51, -9 + 3 * v)) })
  return <><group ref={a}><Hluti geo={g} gerd={EITILL} /></group><group ref={b}><Hluti geo={g} gerd={EITILL} /></group></>
}
function Eltir({ s, mark, e, til }: { s: MutableRefObject<Stada>; mark: Partial<Stada>; e: MutableRefObject<number>; til: number }) { useFrame((_, dt) => { elta(s.current, { ...HVILD, ...mark }, Math.min(1, dt * 5)); e.current += (til - e.current) * Math.min(1, dt * 5) }); return null }

type Radd = 'rodd' | 'ondun'
const val = (...s: Syn[]) => SYNIR.filter((x) => s.includes(x[0])) as unknown as [Syn, string][]
const MUNNUR = val('kaefi', 'eitlur'), RODD = val('hnutar', 'lomun', 'krabb', 'hlutur')
export const Munnbilun = ({ ramma }: { ramma: Rammi }) => <Bilun ramma={ramma} synir={MUNNUR} />
export const Raddbilun = ({ ramma }: { ramma: Rammi }) => <Bilun ramma={ramma} synir={RODD} />
function Bilun({ ramma, synir }: { ramma: Rammi; synir: [Syn, string][] }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(synir.map((x) => x[0]), synir[0][0])), [cpap, setCpap] = useState(false), [hvar, setHvar] = useState<Hvar>('fast'), [p, setP] = useState(0.8), [radd, setRadd] = useState<Radd>('rodd'), [hljod, setHljod] = useState(false)
  const s = useRef(nyStada()), sv = useRef<Svefn>({ o2: 0.92, co2: 0.4, lok: 0, t: 0, hle: false, rask: 0 }), tt = useRef(0), thr = useRef(0), e = useRef(0.8), b = useRef(nyBond()), r = useRef<Rodd | null>(null)
  const setSyn = (x: Syn) => { setSyn0(x); setP(0.8); setHvar('fast'); setRadd('rodd'); setHljod(false); setCpap(false); s.current = nyStada(); sv.current = { o2: 0.92, co2: 0.4, lok: 0, t: 0, hle: false, rask: 0 } }
  const band = syn === 'hnutar' || syn === 'lomun' || syn === 'krabb', titrar = band && radd === 'rodd', hasi = syn === 'lomun' ? 0.55 : syn === 'hnutar' ? 0.35 * p : 0.6 * p, munnur = syn === 'eitlur' && p > 0.6
  useEffect(() => { if (hljod && titrar) { r.current ??= new Rodd(130, [700, 1200, 2600], 0.5); r.current.hasi(hasi); r.current.tidni(130 - (syn === 'krabb' ? 25 * p : 0)) } else { r.current?.haetta(); r.current = null } }, [hljod, titrar, hasi, syn, p])
  useEffect(() => () => r.current?.haetta(), [])
  const mark: Partial<Bond> = { ...(titrar ? STODUR.rodd : STODUR.ondun), teygja: 0.3, hradi: 1.1, slag: titrar ? 1 : 0, hnutar: syn === 'hnutar' ? p : 0, lomun: syn === 'lomun' ? 1 : 0, aexli: syn === 'krabb' ? p : 0, ...(titrar && syn === 'krabb' ? { op: 0.1 + 1.8 * p } : {}) }
  const hnappar = <><Takkar merki="Hvað er gert" kostir={[['rodd', 'Tala'], ['ondun', 'Anda']]} gildi={radd} velja={setRadd} />{titrar && <div className="takkar"><button type="button" className="adal" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>{hljod ? 'Slökkva á hljóðinu' : 'Heyra'}</button></div>}</>
  const B: Record<Syn, ReactNode> = {
    kaefi: <><h2>{cpap ? 'Loftþrýstingur heldur kokinu opnu' : 'Kokið leggst saman í svefni'}</h2><Mal>{cpap ? <>Vél blæs lofti um grímu alla nóttina. Þrýstingurinn heldur mjúka vefnum frá svo kokið lokast ekki. <H b="Gu 513" /></> : <>Vöðvarnir í kokinu slakna og í þröngu koki lokast leiðin alveg. Þegar súrefnið er orðið nógu lágt rumskar líkaminn og opnar með hrotu. <H b="Gu 513" /></>}</Mal>
      <Maelar merki={[['Súrefni', '#8fd4ff'], ['Koltvísýringur', '#ffb38a'], ['Opið kok', '#ffd0d0']]} f={() => [[sv.current.o2], [sv.current.co2], [1 - sv.current.lok]]} /><div className="takkar"><button type="button" className="adal" onClick={() => setCpap(!cpap)}>{cpap ? 'Taka grímuna af' : 'Setja grímu á'}</button></div>
      <Mal className="smatt">Hléin vara í 10 sekúndur eða lengur og geta orðið 300 til 500 á nóttu. Fólk er þreytt á daginn og blóðþrýstingurinn hækkar. Hér er tímanum hraðað. <H b="Gu 513" /></Mal></>,
    hlutur: <><h2>{hvar === 'fast' ? 'Hneta situr á raddböndunum' : hvar === 'hosti' ? 'Loftið kastar henni út' : 'Hnetan fer niður í lunga'}</h2><Mal>{hvar === 'fast' ? <>Slímhúðin í barkakýlinu er mjög næm. Ein lítil snerting kveikir á hóstanum. <H b="Gu 473" /></> : hvar === 'hosti' ? <>Raddböndin lokast og þrýstingurinn fyrir neðan fer í 100 mmHg eða meira. Svo opnast þau skyndilega. <H b="Gu 473" /></> : <>Hægri aðalberkjan er víðari og brattari en sú vinstri. Þess vegna festast aðskotahlutir oftar hægra megin. <H b="Gr 172, 173" /></>}</Mal>
      <Maelar merki={[['Þrýstingur í lungum', '#ff8a6a']]} f={() => [[thr.current, `${Math.round(thr.current * 100)} mmHg`]]} /><div className="takkar">{hvar === 'fast' ? <><button type="button" className="adal" onClick={() => { tt.current = 0; setHvar('hosti') }}>Hósta</button><button type="button" onClick={() => { tt.current = 0; setHvar('nidri') }}>Draga andann</button></> : <button type="button" className="adal" onClick={() => { tt.current = 0; setHvar('fast') }}>Byrja aftur</button>}</div>
      <Mal className="smatt">Ef hluturinn lokar alveg kemst ekkert loft inn og ekki er hægt að hósta. Í neyð er hægt að opna öndunarveginn í gegnum bandið neðan við skjaldbrjóskið. <H b="Gr 1057, 1065" /></Mal></>,
    eitlur: <><h2>{p < 0.3 ? 'Loftið kemst vel um nefið' : p < 0.6 ? 'Leiðin þrengist' : 'Eina leiðin er um munninn'}</h2><Mal>{p < 0.6 ? <>Kokeitlan situr efst í nefkokinu og er hluti af vörnum líkamans. Þar mætir hún því sem berst inn með loftinu. <H b="Gr 1046, 1048" /></> : <>Kokeitlan er svo stór að hún lokar nefkokinu. Þá þarf að anda með opinn munn. <H b="Gr 1046" /></>}</Mal>
      <Sledi n="Stærð eitlanna" v={p} set={setP} gildi={p < 0.3 ? 'venjuleg' : p < 0.6 ? 'stækkuð' : 'mjög stór'} /><Mal className="smatt">Stækkuð kokeitla er oft kölluð nefkirtlar. Gómeitlurnar á hliðum koksins geta líka stækkað og ýtt undir kæfisvefn. <H b="Gr 1048; Gu 513" /></Mal></>,
    hnutar: <><h2>{p < 0.15 ? 'Heil raddbönd' : 'Böndin ná ekki alveg saman'}</h2><Mal>{p < 0.15 ? <>Brúnirnar eru sléttar og mætast eftir allri lengdinni. <H b="Gr 1065" /></> : <>Hnútarnir eru sléttir og oftast minni en hálfur sentimetri. Loft lekur sitt hvorum megin við þá og röddin verður hás. <H b="Ro 513" /></>}</Mal><Sledi n="Stærð hnúta" v={p} set={setP} />{hnappar}<Mal className="smatt">Þeir koma helst hjá þeim sem reykja mikið og hjá söngvurum, því bandið verður fyrir stöðugu áreiti. Þetta er ekki krabbamein. <H b="Ro 513" /></Mal></>,
    lomun: <><h2>Vinstra raddbandið situr fast</h2><Mal>Taugin sem stýrir vöðvunum er rofin. Bandið færist hvorki inn né út og röddin verður hás og loftkennd. <H b="Gr 221, 1062" /></Mal>{hnappar}
      <Mal className="smatt">Vinstri taugin fer alla leið niður í brjósthol og undir ósæðarbogann. Þar geta stækkaðir eitlar vegna lungnakrabbameins þrýst á hana. Þess vegna getur hæsi verið merki um sjúkdóm í lunga. <H b="Gr 221" /></Mal></>,
    krabb: <><h2>{p < 0.15 ? 'Heil raddbönd' : 'Æxli á raddbandinu'}</h2><Mal>{p < 0.15 ? <>Bandið er slétt og titrar frjálst. <H b="Gr 1065" /></> : <>Æxlið stífir bandið svo það titrar illa. Hæsin kemur því snemma og um 90% þessara æxla finnast áður en þau fara út fyrir barkakýlið. <H b="Ro 514" /></>}</Mal><Sledi n="Stærð æxlis" v={p} set={setP} />{hnappar}
      <Mal className="smatt">Nær allir sem veikjast hafa reykt. Um 95% eru flöguþekjukrabbamein. <H b="Ro 514" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={`${syn}${cpap}${hvar}${radd}`} blad={<><Takkar merki="Vandi" kostir={synir} gildi={syn} velja={setSyn} />{B[syn]}</>}>
    <Strigi key={band ? 'band' : 'snid'} horn={band ? ROP : HORN} hlidrun={band ? 0.12 : 0.145} min={5} max={90} ljomi={0.2} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>
      {band ? <group scale={KV}><Fylgja s={b} mark={mark} /><Raddbond s={b}><Andi s={b} att={() => 0.35} magn={() => (titrar ? 0.5 + 0.4 * hasi : 1)} />
        {syn === 'hnutar' && p > 0.2 && <Merki position={[0.06, 0.32, 0.1]} hlid={130} texti="Raddhnútur" flokkur="lina" />}{syn === 'lomun' && <Merki position={[-0.3, 0, 0.1]} hlid={-150} texti="Lamað raddband" flokkur="lina" />}{syn === 'krabb' && p > 0.2 && <Merki position={[-0.24, 0.3, 0.2]} hlid={-150} texti="Æxli" flokkur="lina" />}</Raddbond></group>
        : <><Snid s={s} />
          {syn === 'kaefi' && <><Svefninn s={s} x={sv} cpap={cpap} /><Loft leid={NEFLEID} hradi={(t) => (cpap ? 0.18 : 0) + 0.34 * Math.sin(t * 1.5) * (sv.current.lok > 0.8 ? 0.02 : 1)} magn={() => (cpap ? 1 : 1 - 0.6 * sv.current.lok)} />{!MJO && <Merki position={stadur(16, -48, 4)} hlid={90} texti={cpap ? 'Kokið helst opið' : 'Hér lokast leiðin'} flokkur="lina" />}</>}
          {syn === 'hlutur' && <><Hluturinn s={s} hvar={hvar} t={tt} thr={thr} setHvar={setHvar} /><Loft key={hvar} leid={MUNNLEID} hradi={(t) => (hvar === 'hosti' ? (tt.current < 0.9 ? 0.5 : tt.current < 2.3 ? 0 : tt.current < 3.4 ? -2.4 : 0.3 * Math.sin(t * 1.5)) : 0.3 * Math.sin(t * 1.5))} magn={() => (hvar === 'fast' ? 0.25 : 0.9)} />{!MJO && hvar === 'fast' && <Merki position={stadur(23.5, -97, 4)} hlid={90} texti="Hneta" flokkur="lina" />}</>}
          {syn === 'eitlur' && <><Eltir s={s} e={e} til={p} mark={munnur ? { varir: [2.4, 2.6, 0], kjalki: 0.07, tunga: [[1, -1], [1, -2], [0, -3], [0, -3], [0, -1]], gomur: [-3.4, 4.6] } : HVILD} /><Eitlurnar e={e} /><Loft key={String(munnur)} leid={munnur ? MUNNLEID : NEFLEID} hradi={(t) => 0.34 * Math.sin(t * 1.5)} magn={() => (munnur ? 1 : 1 - 1.1 * p)} />{!MJO && <><Merki position={stadur(20, -20, 3)} hlid={90} texti="Kokeitla" flokkur="lina" /><Merki position={stadur(31, -51, 3)} hlid={90} texti="Gómeitla" flokkur="lina" /></>}</>}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
