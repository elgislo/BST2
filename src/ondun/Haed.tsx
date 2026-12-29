import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { BLODIN } from './geirar'
import { Berkjur, Elta } from './Likon'

const SYNIR = [['fjall', 'Upp á fjall'], ['haf', 'Niður í hafið']] as const
type Syn = (typeof SYNIR)[number][0]
type R = MutableRefObject<number>
/* Tafla 43-1 í Guyton (bls. 528): hæð, loftþrýstingur, súrefni í lofti, súrefni í blöðrum og mettun. Seinni tölurnar eiga við eftir hæðaraðlögun. */
const TAFLA = [[0, 760, 159, 104, 97, 104, 97], [3048, 523, 110, 67, 90, 77, 92], [6096, 349, 73, 40, 73, 53, 85], [9144, 226, 47, 18, 24, 30, 38]]
const lesa = (m: number, k: number) => { const i = m <= 3048 ? 0 : m <= 6096 ? 1 : 2, a = TAFLA[i], b = TAFLA[i + 1], u = (m - a[0]) / (b[0] - a[0]); return k === 1 ? a[1] * (b[1] / a[1]) ** u : a[k] + (b[k] - a[k]) * u }
const TOPPUR = 8848, HA = 6.4

/* ---------- Fjallið ---------- */
const sud = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }
const nv = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), s = (t: number) => t * t * (3 - 2 * t), u = s(x - i), v = s(z - j), a = sud(i, j) + (sud(i + 1, j) - sud(i, j)) * u, b = sud(i, j + 1) + (sud(i + 1, j + 1) - sud(i, j + 1)) * u; return a + (b - a) * v }
function hed(x: number, z: number) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x), hryggur = 0.5 + 0.5 * Math.cos(a * 3 + 0.9 + 0.5 * Math.sin(r * 0.9))
  let n = 0, m = 1, t = 0.62
  for (let i = 0; i < 5; i++) { n += (1 - Math.abs(2 * nv(x * t + 11 + i * 3, z * t + 5) - 1)) * m; m *= 0.5; t *= 2.1 }
  const g = Math.max(0, 1 - r / (4.6 + 1.9 * hryggur)), h1 = Math.max(0, 1 - Math.hypot(x + 4.4, z + 1.8) / 3.4) * 0.52, h2 = Math.max(0, 1 - Math.hypot(x - 4.6, z + 2.6) / 3.2) * 0.44, v = Math.max(g ** 1.25, h1, h2)
  return HA * (v * (0.8 + 0.2 * Math.exp(-r * 3)) + (n / 1.94 - 0.5) * 0.3 * Math.min(1, v * 3) * Math.min(1, r * 1.4)) + 0.18 * nv(x * 1.3, z * 1.3)
}
function fjallsnet() {
  const g = new THREE.PlaneGeometry(17, 13, 260, 200); g.rotateX(-Math.PI / 2)
  const p = g.attributes.position, c = new Float32Array(p.count * 3), k = new THREE.Color(), [kl, gr, sn, da] = ['#6f665f', '#5f7440', '#f2f6ff', '#3f3a3a'].map((x) => new THREE.Color(x)), S = THREE.MathUtils.smoothstep
  for (let i = 0; i < p.count; i++) p.setY(i, hed(p.getX(i), p.getZ(i)))
  g.computeVertexNormals(); const n = g.attributes.normal
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / HA, b = n.getY(i), q = nv(p.getX(i) * 5, p.getZ(i) * 5) - 0.5; k.copy(gr).lerp(kl, S(y + q * 0.1, 0.1, 0.26)).lerp(da, S(0.75 - b, 0, 0.35) * 0.7).lerp(sn, S(y + q * 0.16, 0.42, 0.6) * S(b, 0.38, 0.62)); c.set([k.r, k.g, k.b], i * 3) }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g
}
function Fjall({ m }: { m: R }) {
  const g = useMemo(fjallsnet, [])
  // Göngumaðurinn eltir hæðina upp hrygginn sem snýr að okkur.
  const leid = useMemo(() => { const q: THREE.Vector3[] = []; let h = -1; for (let i = 0; i <= 500; i++) { const r = 6.2 * (1 - i / 500), a = 1.12 + 0.16 * Math.sin(r * 2.4), x = Math.cos(a) * r, z = Math.sin(a) * r, y = hed(x, z); if (y > h) { h = y; q.push(new THREE.Vector3(x, y, z)) } } return q }, []), madur = useRef<THREE.Group>(null), t = useRef(0), sidast = useRef(0), efst = leid.at(-1)!.y
  const agnir = useMemo(() => Array.from({ length: 420 }, (_, i) => { const y = (-Math.log(1 - slembi(i) * (1 - Math.exp(-1.9))) / 1.9) * 8.6, x = (slembi(i, 1) - 0.5) * 15, z = 1 + slembi(i, 2) * 4.5; return y < hed(x, z) + 0.1 ? null : [x, y, z] }).filter((x) => x) as number[][], [])
  useFrame((_, dt) => { t.current += dt; const h = (m.current / TOPPUR) * efst; let i = leid.findIndex((v) => v.y >= h); if (i < 0) i = leid.length - 1; const o = madur.current; if (!o) return; o.position.lerp(leid[i], Math.min(1, dt * 6)); const f = Math.abs(m.current - sidast.current); sidast.current = m.current; o.rotation.z = f > 1 ? 0.08 * Math.sin(t.current * 14) : 0 })
  const efni = (l: string, e = 0.35) => <meshPhysicalMaterial color={l} roughness={0.5} emissive={l} emissiveIntensity={e} />
  return <group position={[0, -2.9, 0]}><mesh geometry={g} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.85} envMapIntensity={0.35} /></mesh>
    <group ref={madur} position={leid[0].toArray()} scale={1.25}><mesh position={[0, 0.17, 0.03]}><capsuleGeometry args={[0.055, 0.13, 8, 16]} />{efni('#ff4a2e')}</mesh><mesh position={[0, 0.34, 0.03]}><sphereGeometry args={[0.058, 18, 14]} />{efni('#ffd45a')}</mesh><mesh position={[0, 0.19, -0.05]}><boxGeometry args={[0.1, 0.14, 0.06]} />{efni('#2f5fb8', 0.1)}</mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.03, 0.05, 0.03]}><capsuleGeometry args={[0.02, 0.08, 6, 10]} />{efni('#20222e', 0)}</mesh>)}</group>
    <Agnir n={agnir.length} litur="#8fd8ff" ljos={0.5} f={(i, q, o) => { const [x, y, z] = agnir[i]; o.position.set(x + 0.25 * Math.sin(q * 0.5 + i), y + 0.18 * Math.sin(q * 0.7 + i * 2), z); o.scale.setScalar(0.8 + 0.4 * slembi(i, 4)) }}><sphereGeometry args={[0.03, 8, 6]} /></Agnir></group>
}

/* ---------- Kafarinn ---------- */
type Uppi = 'nei' | 'hratt' | 'haegt'
function Haf({ d, kutur, uppi }: { d: R; kutur: boolean; uppi: Uppi }) {
  const g = useNet('ondun'), l = useNet('likami'), sv = useThree((s) => s.scene), lungu = useRef<(THREE.Group | null)[]>([]), yfir = useRef<THREE.Mesh>(null), v = useRef(1), bb = useRef(0), t = useRef(0)
  const gl = useMemo(() => glerefni('#7fc8e8', 0.75), []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d98a80', roughness: 0.5, clearcoat: 0.6, envMapIntensity: 0.35 }), []), c = useMemo(() => [new THREE.Color('#0a4a6e'), new THREE.Color('#020812'), new THREE.Color()], [])
  useFrame((_, dt) => {
    t.current += dt; const til = kutur ? (uppi === 'hratt' ? 1.12 : 1) : 1 / (1 + d.current / 10.1); v.current += (til - v.current) * Math.min(1, dt * 4); bb.current += ((uppi === 'hratt' && d.current < 6 ? 1 : 0) - bb.current) * Math.min(1, dt * 0.8)
    const k = Math.cbrt(v.current) * (1 + 0.015 * (kutur ? Math.sin(t.current * 1.4) : 0)); lungu.current.forEach((o, i) => { if (!o) return; o.scale.setScalar(k); o.position.set((i ? 1 : -1) * 0.42 * (1 - k), 4.05 * (1 - k), 0) })
    sv.background = c[2].copy(c[0]).lerp(c[1], Math.min(1, d.current / 55)); if (yfir.current) yfir.current.position.y = 7.4 + d.current * 0.75
  })
  // Uppleyst köfnunarefni í handleggjum, fótleggjum og bol. Við hraða uppferð stækka agnirnar í bólur.
  const vefur = (i: number, o: THREE.Object3D) => { const s = slembi(i) < 0.5 ? -1 : 1, w = slembi(i, 1), j = i % 3; if (j === 0) o.position.set(s * (0.95 + 0.42 * w), 4.7 - w * 2.6, 0.1 * (slembi(i, 2) - 0.5)); else if (j === 1) o.position.set(s * (0.3 + 0.28 * slembi(i, 4)), 1.4 - w * 3.4, 0.2 * (slembi(i, 2) - 0.5)); else o.position.set((slembi(i, 5) - 0.5) * 0.9, 1.6 + w * 1.2, 0.3 + 0.2 * slembi(i, 6)) }
  return <group><mesh geometry={l.hud} material={gl} renderOrder={5} raycast={() => null} />{(['H', 'V'] as const).map((h, i) => <group key={h} ref={(o) => { lungu.current[i] = o }}>{BLODIN.filter((x) => x.hlid === h).map((x) => <mesh key={x.id} geometry={g[x.id]} material={m} raycast={() => null} />)}</group>)}<Berkjur smaar={false} />
    <mesh ref={yfir} rotation={[-Math.PI / 2, 0, 0]} position={[0, 7.4, 0]}><planeGeometry args={[70, 70]} /><meshPhysicalMaterial color="#8fd8ff" transparent opacity={0.45} side={THREE.DoubleSide} roughness={0.1} emissive="#4ab0e0" emissiveIntensity={0.35} /></mesh>
    <Agnir n={150} litur="#a8d8f0" ljos={0.3} f={(i, q, o) => { o.position.set((slembi(i) - 0.5) * 16, ((slembi(i, 1) * 12 + d.current * 0.75 + q * 0.05) % 12) - 2, (slembi(i, 2) - 0.7) * 9); o.scale.setScalar(0.5 + slembi(i, 3)) }}><sphereGeometry args={[0.022, 8, 6]} /></Agnir>
    {kutur && <><group position={[0, 4, -1]}><mesh><capsuleGeometry args={[0.36, 1.7, 14, 30]} /><meshPhysicalMaterial color="#7f8fa8" roughness={0.35} clearcoat={0.8} /></mesh><mesh position={[0, 1.35, 0]}><cylinderGeometry args={[0.1, 0.1, 0.3, 16]} /><meshPhysicalMaterial color="#9aa4b8" metalness={0.6} roughness={0.35} /></mesh></group>
      <Agnir n={34} litur="#e8f8ff" ljos={0.25} gegn={0.8} f={(i, q, o) => { const u = (slembi(i) + q * 0.16) % 1; o.position.set(0.05 + (slembi(i, 1) - 0.5) * 0.9 * (0.3 + u), 6.1 + u * 4.5, 1.1 + (slembi(i, 2) - 0.5) * 0.7); o.scale.setScalar((0.5 + 0.9 * slembi(i, 4)) * Math.min(1, u / 0.05)) }}><sphereGeometry args={[0.09, 12, 9]} /></Agnir>
      <Agnir n={130} litur="#c8a8ff" ljos={0.5} f={(i, q, o) => { const b = bb.current; if (slembi(i, 9) > (b > 0.05 ? 0.7 : Math.min(1, (1 + d.current / 10.1) / 6))) return false; vefur(i, o); o.position.y += 0.04 * Math.sin(q + i); o.scale.setScalar(0.7 + 1.9 * b * (0.5 + slembi(i, 7))) }}><sphereGeometry args={[0.035, 12, 9]} /></Agnir></>}</group>
}
const HF: Horn = { fra: [0.5, 2.6, 17.5], a: [0, 0.2, 0] }, HH: Horn = { fra: [1.6, 4.6, 13.5], a: [0, 4, 0] }
const T1 = (x: number) => x.toFixed(1).replace('.', ',')

export default function Haed({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'fjall')), [m, setM] = useState(0), [von, setVon] = useState(false), [d, setD] = useState(0), [kutur, setKutur] = useState(false), [uppi, setUppi] = useState<Uppi>('nei'), mr = useRef(0), dr = useRef(0), s = lesa(m, von ? 6 : 4)
  useEffect(() => { setUppi('nei') }, [syn, kutur])
  const T: Record<Syn, ReactNode> = {
    fjall: <><h2>{m < 1500 ? 'Nóg súrefni við sjávarmál' : m < 3600 ? 'Loftið þynnist en blóðið er enn nær fullt' : von ? (m < 7000 ? 'Líkaminn hefur lagað sig að' : 'Við mörk þess sem hægt er') : m < 5500 ? 'Þreyta, höfuðverkur og ógleði' : m < 7000 ? 'Krampar geta komið fram' : 'Óvant fólk missir meðvitund'}</h2>
      <Mal>{m < 1500 ? <>Súrefni er alltaf um 21% loftsins. Með hæðinni fellur þrýstingurinn og þá verður minna af öllu í hverjum andardrætti. <H b="Gu 527" /></> : von ? <>Öndunin hefur um það bil fimmfaldast, rauðu blóðkornunum fjölgað og æðum í vefjum líka. Þess vegna er mettunin hærri í sömu hæð. <H b="Gu 528, 529" /></> : m < 3600 ? <>Hér hjálpar flati hluti súrefnisferilsins. Þrýstingurinn hefur fallið mikið en mettunin lítið. <H b="Gu 498, 528" /></> : m < 7000 ? <>Einkenni byrja í um 3700 metrum hjá óvönum: syfja, þreyta og stundum höfuðverkur. Dómgreind og minni versna. <H b="Gu 528" /></> : <>Yfir 7000 metrum er mettunin komin niður undir 50%. Fólk sem er ekki vant hæðinni missir meðvitund og deyr fljótt eftir það. <H b="Gu 528" /></>}</Mal>
      <Sledi n="Hæð" v={m} set={setM} min={0} max={TOPPUR} step={8} gildi={`${Math.round(m).toLocaleString('de-DE')} m`} /><Takkar merki="Aðlögun" kostir={[['n', 'Á fyrsta degi'], ['j', 'Eftir margar vikur']]} gildi={von ? 'j' : 'n'} velja={(x) => setVon(x === 'j')} />
      <Maelar merki={[['Loftþrýstingur', '#8fd8ff'], ['Súrefni í blöðrum', '#ff7a6a'], ['Mettun blóðrauða', '#7fe0b0']]} f={() => { const q = mr.current, o = lesa(q, von ? 5 : 3); return [[lesa(q, 1) / 760, `${Math.round(lesa(q, 1))} mmHg`], [o / 104, `${Math.round(o)} mmHg`], [s / 100, `${Math.round(s)}%`]] }} />
      <Mal className="smatt">{m > 2400 && !von ? <>Sumir sem fara of hratt upp fá bjúg í heila eða lungu. Það er lífshættulegt. <H b="Gu 530" /></> : <>Tölur á milli hæðanna í töflu Guytons eru áætlaðar. <H b="Gu 528" /></>}</Mal></>,
    haf: <><Takkar merki="Köfun" kostir={[['f', 'Halda í sér andanum'], ['k', 'Með loftkút']]} gildi={kutur ? 'k' : 'f'} velja={(x) => setKutur(x === 'k')} /><h2>{uppi === 'hratt' ? 'Köfnunarefnið myndar loftbólur' : uppi === 'haegt' ? 'Köfnunarefnið nær að fara út um lungun' : d < 2 ? 'Við yfirborðið' : kutur ? (d > 36 ? 'Köfnunarefnið slævir hugann' : 'Kúturinn heldur lungunum þöndum') : d > 28 ? 'Lungun eru orðin fjórðungur' : 'Lungun skreppa saman'}</h2>
      <Mal>{uppi === 'hratt' ? <>Gasið var uppleyst undir þrýstingi og losnar nú eins og þegar gosflaska er opnuð. Bólurnar stífla litlar æðar og flestir fá mikla verki í liði og vöðva. <H b="Gu 538" /></> : uppi === 'haegt' ? <>Um tveir þriðju hlutar þess fara á einni klukkustund. Þess vegna stoppa kafarar á leiðinni upp. <H b="Gu 538" /></> : d < 2 ? <>Hverjir 10 metrar af sjó þrýsta jafn mikið og allur lofthjúpurinn. Dragðu sleðann niður. <H b="Gu 535" /></> : kutur ? <>Loftið úr kútnum hefur sama þrýsting og sjórinn. Því dýpra sem þú ferð, því meira köfnunarefni leysist upp í vefjunum. {d > 36 && 'Frá um 37 metrum getur það virkað líkt og áfengi. '}<H b="Gu 535, 537" /></> : <>Tvöfaldur þrýstingur þýðir helmingi minna loft. Þetta er lögmál Boyles. <H b="Gu 535" /></>}</Mal>
      <Sledi n="Dýpi" v={d} set={(x) => { setD(x); setUppi('nei') }} min={0} max={60} step={0.5} gildi={`${d.toFixed(0)} m`} /><Maelar key={String(kutur)} merki={[['Þrýstingur', '#8fd8ff'], [kutur ? 'Uppleyst köfnunarefni' : 'Loft í lungum', kutur ? '#c8a8ff' : '#ff9a8a']]} f={() => { const p = 1 + dr.current / 10.1; return [[p / 7, `${T1(p)} loftþyngdir`], kutur ? [p / 7, `${T1(p)}-falt`] : [1 / p, `${T1(5.8 / p)} L`]] }} />
      {kutur && <div className="takkar"><button type="button" className="adal" disabled={d < 10} onClick={() => { setUppi('hratt'); setD(0) }}>Fara hratt upp</button><button type="button" disabled={d < 10} onClick={() => { setUppi('haegt'); setD(0) }}>Hægt með stoppum</button></div>}
      <Mal className="smatt">{kutur ? <>Loftið í lungunum þenst út á leiðinni upp. Sá sem heldur þá niðri í sér andanum getur rifið lungnaæð og fengið loft í blóðið. <H b="Gu 540" /></> : <>Hér er miðað við full lungu við yfirborð, 5,8 lítra. <H b="Gu 469, 535" /></>}</Mal></>,
  }
  return <Leiksvid {...ramma} lykill={syn + (syn === 'haf' ? `${kutur}${uppi}` : von)} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'fjall' && <Mal className="smatt">Það er jafn hátt hlutfall af súrefni í loftinu á fjallstindi og við sjó. Samt verður fólk veikt þar uppi. Færðu göngumanninn upp og sjáðu af hverju. <H b="Gu 527, 528" /></Mal>}{T[syn]}</>}>
    <Strigi key={syn} horn={syn === 'fjall' ? HF : HH} bakgrunnur={syn === 'fjall' ? '#16233f' : '#0a4a6e'} hlidrun={0.13} min={4} max={34} ljomi={0.2} lysing={syn === 'fjall' ? 'Fjall með göngumanni og loftsameindum sem fækkar með hæð' : 'Kafari í sjó og lungu sem minnka með dýpi'}><Suspense fallback={null}><Elta r={mr} til={m} hradi={3} /><Elta r={dr} til={d} hradi={uppi === 'haegt' ? 0.5 : 3} />
      {syn === 'fjall' ? <><Fjall m={mr} />{!MJO && <Merki position={[0.05, 3.2, 0]} hlid={90} texti="8848 m" flokkur="lina daufur" />}</> : <Haf d={dr} kutur={kutur} uppi={uppi} />}
    </Suspense></Strigi>
  </Leiksvid>
}
