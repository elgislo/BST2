import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { svampefni } from '../stodkerfi/sameiginlegt/svampefni'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Brjostid, MJO } from './Likon'

type Syn = 'dagurinn' | 'kalkid'
/** Grömm í lítra. Tafla 82-1 í Guyton: fita 3,3%, mjólkursykur 6,8% og steinefni 0,2%. */
const FITA = 33, SYKUR = 68, KALK = 2, KKAL = 700, komma = (x: number, n = 1) => x.toFixed(n).replace('.', ',')

/* ---------- Einn dagur í réttum stærðum, 1 eining = 1 cm ---------- */
const FL = 5, HAED = (1500 / (Math.PI * FL * FL))
/** Hrúga af kornum: keila sem heldur lögun sinni og fær rétt rúmmál. */
function hruga(n: number, k: number) { return Array.from({ length: n }, (_, i) => { const h = slembi(i, k + 1), r = (1 - h) * Math.sqrt(slembi(i, k + 2)) * 1, w = slembi(i, k + 3) * 6.283; return new THREE.Vector3(Math.cos(w) * r, h * 0.62, Math.sin(w) * r) }) }
function Hruga({ x, z = 0, rum, litur, korn, k }: { x: number; z?: number; /** cm³ */ rum: number; litur: string; korn: number; k: number }) {
  const P = useMemo(() => hruga(korn, k), [korn, k]), V = useMjukt(rum, 4), g = useMemo(() => new THREE.ConeGeometry(1, 0.62, 48, 1).translate(0, 0.31, 0), []), kj = useRef<THREE.Mesh>(null)
  /** Rúmmál keilu er π r² h / 3 og hæðin er 0,62 r. */
  const r = () => Math.cbrt((3 * Math.max(0.02, V.current)) / (Math.PI * 0.62))
  useFrame(() => kj.current?.scale.setScalar(r()))
  return <group position={[x, 0, z]}><mesh ref={kj} geometry={g} raycast={() => null}><meshPhysicalMaterial color={litur} roughness={0.75} envMapIntensity={0.25} /></mesh>
    <Agnir n={korn} litur={litur} ljos={0.06} f={(i, _t, o) => { const s = r(); o.position.copy(P[i]).multiplyScalar(s); o.rotation.set(i, i * 2, i * 3); o.scale.setScalar(Math.min(0.24, s * 0.055) * (0.7 + 0.6 * slembi(i, k + 5))) }}><boxGeometry args={[1, 1, 1]} /></Agnir></group>
}
function Dagurinn({ l }: { l: number }) {
  const M = useMjukt(l, 4), m = useRef<THREE.Mesh>(null), f = useRef<THREE.Mesh>(null)
  useFrame(() => { if (m.current) { m.current.scale.y = HAED * M.current / 1.5; m.current.position.y = m.current.scale.y / 2 + 0.15 } f.current?.scale.setScalar(Math.cbrt((M.current * FITA) / 0.92) / 2) })
  const smjor = useMemo(() => new THREE.BoxGeometry(2.6, 1.45, 2.12, 1, 1, 1), [])
  return <group position={[0, -7, 0]}>
    <group position={[-6.6, 0, 0]}>
      <mesh ref={m} raycast={() => null}><cylinderGeometry args={[FL * 0.97, FL * 0.97, 1, 64]} /><meshPhysicalMaterial color="#f6ecd8" roughness={0.35} clearcoat={0.5} envMapIntensity={0.3} /></mesh>
      <mesh position={[0, HAED * 0.55, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[FL, FL, HAED * 1.1, 64, 1, true]} /><meshPhysicalMaterial color="#cfe4f4" transparent opacity={0.14} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      {[0.5, 1, 1.5].map((x) => <group key={x} position={[0, 0.15 + HAED * x / 1.5, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[FL, 0.045, 8, 80]} /><meshBasicMaterial color="#e4f2ff" transparent opacity={0.4} /></mesh><Merki position={[-FL, 0, 0]} hlid={MJO ? 0 : -14} texti={`${komma(x)} l`} flokkur="daufur" /></group>)}
    </group>
    {/* Fitan er höfð eins og smjörstykki af sömu þyngd */}
    <group position={[1.6, 0, 2.4]}><mesh ref={f} raycast={() => null}><primitive object={smjor} attach="geometry" /><meshPhysicalMaterial color="#ffd25a" roughness={0.45} clearcoat={0.35} envMapIntensity={0.35} /></mesh></group>
    <Hruga x={6.9} rum={(l * SYKUR) / 0.8} litur="#c4cad6" korn={900} k={10} />
    <Hruga x={12.4} z={2} rum={(l * KALK) / 0.9} litur="#b8d8e8" korn={140} k={30} />
    <mesh position={[1, -0.35, 0]} raycast={() => null}><cylinderGeometry args={[17, 17, 0.6, 90]} /><meshPhysicalMaterial color="#3a2c40" roughness={0.7} envMapIntensity={0.2} /></mesh>
    <Merki position={[1.6, 3.2, 2.4]} texti="Fita" flokkur="daufur" /><Merki position={[6.9, 5, 0]} texti="Mjólkursykur" flokkur="daufur" /><Merki position={[12.4, 1.9, 2]} texti="Kalsíumfosfat" flokkur="daufur" />
  </group>
}

/* ---------- Kalkið ---------- */
const BL: P3[] = [[-4.8, -0.6, 1.2], [-3.6, -2.6, 0.8], [-1.2, -3.4, 0.4], [1.2, -2.8, 0.3], [3.2, -0.6, 0.5]]
function Kalkid({ gjof }: { gjof: boolean }) {
  const T = useMjukt(gjof ? 1 : 0, 0.35), sv = useMemo(() => { const m = svampefni(4.2, 2.2); m.userData.u.sM.value = 0.5; return m }, []), kj = useMemo(() => new THREE.CylinderGeometry(2.1, 2.1, 4.2, 72, 1), []), skel = useMemo(() => new THREE.TorusGeometry(2.1, 0.12, 14, 80), []), ae = useMemo(() => ror(BL, 0.42, 110, 18), []), g = useRef<THREE.Group>(null)
  useFrame((_, dt) => { const u = sv.userData.u; u.sW.value = 0.5 - 0.17 * T.current; u.sA.value = 0.42 * T.current; if (g.current) g.current.rotation.y += Math.min(dt, 0.05) * 0.12 })
  return <group>
    <group position={[-6, 0.8, 0]} rotation={[0.18, 0, 0.05]}><group ref={g}><mesh geometry={kj} material={sv} raycast={() => null} /></group>{[2.1, -2.1].map((y) => <group key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><Hluti geo={skel} gerd={{ a: '#d8c8a8', b: '#a08a68', tid: 2, hryf: 0.01 }} /></group>)}</group>
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.5} hradi={0.7} att={gjof ? 1 : -1} birta={0.5} />
    <group position={[4.8, 0.4, -0.4]} rotation={[0, Math.PI / 2, 0]} scale={0.72}><Brjostid stig={{ gangar: 1, bledlar: gjof ? 0.9 : 0.35, mjolk: gjof ? 1 : 0.1, rennsli: gjof ? 1 : 0 }} /></group>
    <Fljot key={`${gjof}`} leid={gjof ? BL : [...BL].reverse().slice(1)} n={gjof ? 90 : 45} litur="#c8f0ff" magn={() => 1} r={0.1} hradi={0.1} dreif={0.26} ljos={0.8} />
    {gjof && <Fljot leid={[[9.3, -0.3, 0], [10.6, -0.9, 0.1], [11.4, -2.8, 0.2], [11.6, -5, 0.2]]} n={50} litur="#fff2d8" magn={() => 1} r={0.11} hradi={0.35} dreif={0.1} ljos={0.35} />}
    <Merki position={[-6, -2.4, 0]} texti="Frauðbein" flokkur="daufur" /><Merki position={[-1.4, -4.4, 0.4]} texti={gjof ? 'Kalk á leið í mjólkina' : 'Kalk á leið í beinin'} flokkur="daufur" />
  </group>
}

const HORN: Record<Syn, Horn> = { dagurinn: { fra: MJO ? [1.8, 19, 92] : [1.6, 10, 47], a: [MJO ? 1.8 : 1, MJO ? -4 : 1.4, 0] }, kalkid: { fra: MJO ? [1.8, 4, 62] : [1.8, 3, 35], a: [1.6, MJO ? -3 : -0.4, 0] } }
export default function Modirin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['dagurinn', 'kalkid'] as const, 'dagurinn')), [l, setL] = useState(0.8), [gjof, setGjof] = useState(true)
  const M: [string, string, number, string][] = [['Orka', `${Math.round((l * KKAL) / 10) * 10} kkal`, (l * KKAL) / 1050, '#ff9d5a'], ['Fita', `${Math.round(l * FITA)} g`, l / 1.5, '#ffd25a'], ['Mjólkursykur', `${Math.round(l * SYKUR)} g`, l / 1.5, '#e8f0fa'], ['Kalsíumfosfat', `um ${komma(l * KALK)} g`, l / 1.5, '#b8d8e8']]
  return <Leiksvid {...ramma} lykill={`${syn}${gjof}${l > 1.2}`} blad={<><Takkar merki="Sýn" kostir={[['dagurinn', 'Einn dagur'], ['kalkid', 'Kalkið úr beinunum']]} gildi={syn} velja={setSyn} />
    {syn === 'dagurinn' ? <><h2>{l > 1.2 ? 'Þegar framleiðslan er mest' : 'Þetta gefur móðirin á einum degi'}</h2>
      <Mal>{l > 1.2 ? <>Á hátindi brjóstagjafar getur mjólkin orðið einn og hálfur lítri á dag, og meiri ef börnin eru tvö. <H b="Gu 1016" /></> : <>Allt kemur úr blóði móðurinnar. Mjólkursykurinn er búinn til úr glúkósa sem hún hefði annars notað sjálf. <H b="Gu 1016" /></>}</Mal>
      <Sledi n="Mjólk á dag" v={l} set={setL} min={0.2} max={1.5} step={0.05} gildi={`${komma(l, 2)} l`} />
      <div className="lifrarmaelar">{M.map(([n, t, v, c]) => <div key={n}><span>{n}</span><i><em style={{ width: `${v * 100}%`, background: c, opacity: 0.65, transition: 'width .3s' }} /></i><span><b style={{ color: c }}>{t}</b></span></div>)}</div>
      <Mal className="smatt">Myndin er í réttum stærðum, glasið er 10 cm breitt. Tölurnar eru reiknaðar úr meðalsamsetningu mjólkur. Börn sem fengu eingöngu brjóstamjólk drukku að meðaltali tæpa 0,8 lítra á dag í einni rannsókn. <H b="Gu 1016" r={['daniels19']} /></Mal></>
      : <><h2>{gjof ? 'Beinin lána kalk' : 'Lánið er greitt til baka'}</h2>
        <Mal>{gjof ? <>Meira kalk fer út með mjólkinni en móðirin fær oft úr matnum. Kalkkirtlarnir stækka og beinin gefa frá sér það sem vantar. <H b="Gu 1016" /></> : <>Þegar brjóstagjöf lýkur bæta beinin aftur við sig. Konur sem höfðu gengið með fjögur börn eða fleiri voru ekki með þynnri bein en þær sem áttu tvö eða færri. <H r={['kalkwarf97', 'karlsson01']} /></>}</Mal>
        <div className="takkar"><button type="button" className="adal" onClick={() => setGjof(!gjof)}>{gjof ? 'Hætta brjóstagjöf' : 'Hefja brjóstagjöf'}</button></div>
        <Mal className="smatt">Munurinn á beininu er ýktur á myndinni. Beinþéttni í lendhrygg lækkaði um 4% á fyrstu fimm mánuðunum hjá konum sem gáfu brjóst lengur en í hálft ár. Kalktöflur komu ekki í veg fyrir það. <H r={['karlsson01', 'kalkwarf97']} /></Mal></>}</>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={8} max={110} ljomi={0.18} lysing={syn === 'dagurinn' ? 'Glas með mjólk eins dags og við hliðina fitan, sykurinn og kalkið úr henni í réttum stærðum' : 'Frauðbein og brjóst tengd með æð sem ber kalk á milli'}><Suspense fallback={null}>{syn === 'dagurinn' ? <Dagurinn l={l} /> : <Kalkid gjof={gjof} />}</Suspense></Strigi>
  </Leiksvid>
}
