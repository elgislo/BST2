import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { Andlitid, puls, svipur } from './Andlitid'
import { Fotleggir, type Vodvi } from './Fotur'
import gongin from './gongin.json'
import { gangz, hudgeiri, rotarleid } from './likan'
import { Hryggur, Hudin, Maena } from './Likon'

type Hvad = 'brjosklos' | 'ristill' | 'andlit' | 'verkur' | 'lomun'
const KOSTIR: [Hvad, string][] = [['brjosklos', 'Brjósklos'], ['ristill', 'Ristill'], ['andlit', 'Andlitslömun'], ['verkur', 'Þrenndartaugarverkur'], ['lomun', 'Slök eða stíf lömun']]

/* ---------- Brjósklos milli L4 og L5 ---------- */
const G = gongin as unknown as Record<string, [number, number, number]>, L4 = G.l4, L5 = G.l5, YD = (L4[0] + L5[0]) / 2 + 0.02, ZD = (L4[1] + L5[1]) / 2 + (L4[2] + L5[2]) / 2
function Utbungun({ v }: { v: number }) {
  const r = useRef<THREE.Group>(null), k = useRef(0), g = useMemo(() => { const s = new THREE.SphereGeometry(1, 48, 36), p = s.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = 1 + 0.12 * Math.sin(x * 4 + 1) * Math.cos(y * 5); p.setXYZ(i, x * 0.13 * q, y * 0.075 * q, z * 0.17 * q) } s.computeVertexNormals(); return s }, [])
  useFrame((_, dt) => { k.current += (v - k.current) * Math.min(1, dt * 3); r.current?.scale.set(0.3 + 0.7 * k.current, 0.4 + 0.6 * k.current, 0.05 + 0.95 * k.current) })
  return <group ref={r} position={[-0.14, YD, ZD + 0.04]}><Hluti geo={g} gerd={{ a: '#ff9a6a', b: '#b8503a', tid: 14, hryf: 0.02, gljai: 0.8 }} valid={v > 0.4} /></group>
}
function Bodin({ v }: { v: number }) {
  const k = useMemo(() => new THREE.CatmullRomCurve3(rotarleid(24, -1, true).map((p) => new THREE.Vector3(...(p as P3))), false, 'centripetal'), [])
  return <Agnir n={16} litur="#ff5040" ljos={1} f={(i, t, o) => { if (v < 0.4) return false; const u = (i / 16 + t * 0.22) % 1; k.getPointAt(0.45 + 0.55 * u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8) * (0.7 + 0.6 * v)) }}><sphereGeometry args={[0.018, 12, 10]} /></Agnir>
}

/* ---------- Ristill á geira T5 ---------- */
const GEIRI = 13
function Bolur({ stig }: { stig: number }) {
  const g = useNet('likami'), s = useRef(stig); s.current = stig
  const { leid, blodrur } = useMemo(() => {
    const p = (g.hud as THREE.BufferGeometry).attributes.position, n = (g.hud as THREE.BufferGeometry).attributes.normal, P: { a: number; p: THREE.Vector3; n: THREE.Vector3 }[] = []
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (x > 0.02 || x < -1.72 || y < 2.4 || y > 4.7) continue; if (hudgeiri(x, y, z) === GEIRI) P.push({ a: Math.atan2(-x, -(z - 0.05)), p: new THREE.Vector3(x, y, z), n: new THREE.Vector3(n.getX(i), n.getY(i), n.getZ(i)) }) }
    const bil: THREE.Vector3[] = []; for (let k = 0; k < 14; k++) { const q = P.filter((e) => e.a >= (k / 14) * Math.PI && e.a < ((k + 1) / 14) * Math.PI); if (q.length) bil.push(q.reduce((m, e) => m.add(e.p).addScaledVector(e.n, 0.04), new THREE.Vector3()).divideScalar(q.length)) }
    const y0 = bil[0]?.y ?? 3.6, hnod = new THREE.Vector3(-0.2, y0 + 0.15, gangz(y0 + 0.15))
    const ix = (g.hud as THREE.BufferGeometry).index!, reitir: number[] = [], V = (i: number) => new THREE.Vector3().fromBufferAttribute(p, i)
    for (let i = 0; i < ix.count; i += 3) { const m = V(ix.getX(i)).add(V(ix.getX(i + 1))).add(V(ix.getX(i + 2))).divideScalar(3); if (m.x < 0 && m.x > -1.72 && m.y > 2.4 && m.y < 4.7 && hudgeiri(m.x, m.y, m.z) === GEIRI) reitir.push(i) }
    const blodrur: THREE.Vector3[] = []; for (let k = 0; k < 900 && blodrur.length < 170; k++) { const i = reitir[Math.floor(slembi(k, 1) * reitir.length)]; if (i === undefined) break; let u = slembi(k, 2), w = slembi(k, 3); if (u + w > 1) { u = 1 - u; w = 1 - w } const a = V(ix.getX(i)), q = a.clone().addScaledVector(V(ix.getX(i + 1)).sub(a), u).addScaledVector(V(ix.getX(i + 2)).sub(a), w), h = Math.atan2(-q.x, -q.z); if (Math.sin(h * 11 + 1) + 0.6 * Math.sin(h * 23) > -0.45 + 0.6 * (slembi(k, 4) - 0.5)) blodrur.push(q) }
    return { leid: new THREE.CatmullRomCurve3([hnod, new THREE.Vector3(-0.35, y0 + 0.1, gangz(y0) - 0.25), ...bil], false, 'centripetal'), blodrur }
  }, [g])
  const geo = useMemo(() => { const g = new THREE.SphereGeometry(1, 16, 12); return g }, []), vatn = useMemo(() => new THREE.Color('#ffb0a0'), []), skorpa = useMemo(() => new THREE.Color('#8a4a2c'), []), st = useRef(stig)
  useFrame((_, dt) => { st.current += (s.current - st.current) * Math.min(1, dt * 1.6) })
  return <><Hudin stada={(n, h) => (n === GEIRI && h === 'H' && stig > 0 ? 1.55 : 0.75)} daufur={0.3} />
    {stig < 3 && <Agnir n={26} litur="#8aff9a" ljos={0.9} f={(i, t, o) => { if (st.current < 0.5) { const w = i * 2.4 + t * 0.4; o.position.copy(leid.points[0]).add(new THREE.Vector3(Math.cos(w) * 0.07, Math.sin(w * 1.3) * 0.07, Math.sin(w) * 0.07)); return } const u = (i / 26 + t * 0.12) % 1; leid.getPointAt(u, o.position); o.position.y += (slembi(i, 5) - 0.5) * 0.14; o.scale.setScalar(Math.min(1, (1 - u) * 6)) }}><icosahedronGeometry args={[0.036, 1]} /></Agnir>}
    <Agnir n={blodrur.length} litur="#fff" lita={(i, c) => { c.copy(vatn).lerp(skorpa, mjuk(2.2, 3, st.current)); c.offsetHSL(0, 0, (slembi(i, 7) - 0.5) * 0.08) }} f={(i, _t, o) => { const k = mjuk(1.1 + 0.6 * slembi(i, 1), 1.5 + 0.6 * slembi(i, 1), st.current), b = blodrur[i]; if (k < 0.02) return false; o.position.copy(b); o.scale.setScalar((0.022 + 0.03 * slembi(i, 2)) * k * (1 - 0.3 * mjuk(2.2, 3, st.current))) }}><primitive object={geo} attach="geometry" /></Agnir></>
}
/** Veiran í dvala í mænuhnoðinu á T5. */
const HNOD = new THREE.CatmullRomCurve3(rotarleid(12, -1, true).map((p) => new THREE.Vector3(...(p as P3))), false, 'centripetal').getPointAt(0.8)
const Dvali = () => <><Hryggur birta={0.3} thofar={false} spjald={false} /><Maena litud={0.5} valid={12} /><Agnir n={22} litur="#8aff9a" ljos={0.9} f={(i, t, o) => { const w = i * 2.4 + t * 0.35, u = i * 1.3 + t * 0.21, r = 0.022 + 0.026 * slembi(i, 1); o.position.set(HNOD.x + Math.cos(w) * Math.sin(u) * r * 1.3, HNOD.y + Math.sin(w) * Math.sin(u) * r, HNOD.z + Math.cos(u) * r * 1.3) }}><icosahedronGeometry args={[0.011, 1]} /></Agnir><Merki position={[HNOD.x, HNOD.y, HNOD.z]} hlid={-90} texti="Mænuhnoð T5" flokkur="lina fremst" /></>
const RISTILL: [string, ReactNode][] = [
  ['Veiran felur sig í taugahnoði', <>Hlaupabóluveiran getur leynst í taugahnoði við mænuna í mörg ár eftir hlaupabólu. <H b="Gr 109; 261" /></>],
  ['Fyrst kemur verkur', <>Veiran vaknar og sýkir skyntaugafrumurnar. Hún ferðast svo eftir símunum út í húð. <H b="Gu 590" /></>],
  ['Svo koma blöðrur í belti', <>Útbrotin fylgja einum húðgeira og stoppa við miðlínuna, því hvor hlið hefur sína taug. <H b="Gu 590; Gr 109" /></>],
  ['Blöðrurnar þorna', <>Hrúður myndast á nokkrum dögum. <H b="Gu 590" /></>],
]

/* ---------- Andlitslömun ---------- */
type Lom = 'taug' | 'heili'
function Lomun({ l }: { l: Lom }) {
  const t = useRef(0), s = useMemo(svipur, [])
  return <group scale={0.2}><Andlitid f={(dt) => { t.current = (t.current + dt) % 8; const T = t.current, a = puls(T, 0.4, 2.5), b = puls(T, 2.9, 4.9), c = puls(T, 5.3, 7.4), k = l === 'taug' ? 0 : 1; s.bros = [0, a]; s.brun = [b * k, b]; s.lok = [k ? c : 0.12 * c, c]; s.sig = [k ? 0.62 : 1, 0]; return s }} /><Merki position={[-6.2, -1, 4]} hlid={-46} texti="Hægri hlið" flokkur="lina" /></group>
}

/* ---------- Þrenndartaugarverkur ---------- */
function Verkur({ grein }: { grein: 33 | 34 }) {
  const t = useRef(0), f = useRef<THREE.Mesh>(null), a = useRef(0), p: P3 = grein === 33 ? [-0.36, 6.34, 0.9] : [-0.3, 5.82, 0.82]
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 5; const T = t.current, k = T > 1.1 && T < 3.4 ? 1 : 0; a.current = k * (0.45 + 0.55 * Math.max(0, Math.sin(T * 23) * Math.sin(T * 9.7))); f.current?.position.set(p[0] - 0.5 * (1 - puls(T, 0.5, 1.7, 0.5)), p[1], p[2] + 0.9 * (1 - puls(T, 0.5, 1.7, 0.5))) })
  return <><Hudin stada={(n, h) => (h === 'H' && n === grein ? 1 + a.current * 1.6 : 0.8)} daufur={0.22} /><mesh ref={f} raycast={() => null}><sphereGeometry args={[0.055, 24, 18]} /><meshStandardMaterial color="#ffd06a" emissive="#ffb030" emissiveIntensity={0.7} /></mesh>
    <Merki key={grein} position={p} hlid={-60} texti={grein === 33 ? 'V2, kinnkjálkagrein' : 'V3, kjálkagrein'} flokkur="lina" /></>
}

/* ---------- Slök og stíf lömun: hnéviðbragðið borið saman ---------- */
type Teg = 'heil' | 'slok' | 'stif'
const VODVAR: Vodvi[] = [{ a: [-0.92, -0.9, 0.42], b: [-0.85, -4.2, 0.34], r: 0.38, litur: '#ffb648' }]
function Hnevidbragd({ teg }: { teg: Teg }) {
  const t = useRef(0), ham = useRef<THREE.Group>(null), hald = useMemo(() => vefjaefni({ a: '#5a4038', b: '#33221e', tid: 3 }), []), gumm = useMemo(() => vefjaefni({ a: '#c85a48', b: '#8a342a', tid: 3 }), []), bekkur = useMemo(() => new THREE.BoxGeometry(4.6, 0.3, 4.4), [])
  const svar = () => { const u = t.current - 1.25; if (u < 0) return 0; if (teg === 'slok') return 0.02 * Math.exp(-u * 4) * Math.sin(u * 14); if (teg === 'heil') return 0.42 * Math.sin(Math.min(1, u / 0.8) * Math.PI) * Math.exp(-u * 0.9); return Math.exp(-u * 0.42) * (0.55 + 0.45 * Math.cos(u * 7.5 + Math.PI)) * 0.95 * mjuk(0, 0.15, u) }
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05)) % 6; const T = t.current; if (ham.current) ham.current.rotation.x = -0.9 + 0.9 * mjuk(0.95, 1.22, T) - 0.9 * mjuk(1.32, 1.9, T) })
  // Lærið er lárétt og leggurinn hangir. Hreyfingin er allt um hnéð.
  return <group position={[0, 0.8, 0]}><Fotleggir f={() => ({ mjodm: 1.45, hne: 1.5 - svar() - (teg === 'stif' ? 0.16 : 0) })} vodvar={VODVAR} vodvi={() => (teg === 'slok' ? 0 : Math.min(1, svar() * 2 + (teg === 'stif' ? 0.4 : 0.05)))} hud={0.9} />
    <mesh geometry={bekkur} position={[-0.2, -1.5, 0.9]} raycast={() => null}><meshPhysicalMaterial color="#4a3a3a" roughness={0.6} transparent opacity={0.55} /></mesh>
    <group ref={ham} position={[-0.86, 1.15, 5.2]}><mesh position={[0, -1.2, 0]} material={hald} raycast={() => null}><cylinderGeometry args={[0.05, 0.07, 2.5, 16]} /></mesh><mesh position={[0, -2.45, 0]} rotation={[Math.PI / 2, 0, 0]} material={gumm} raycast={() => null}><capsuleGeometry args={[0.17, 0.4, 10, 20]} /></mesh></group></group>
}

const HORN = (h: Hvad, s: string): Horn => {
  const k = MJO ? 1.4 : 1
  if (h === 'brjosklos') return s === 'likami' ? { fra: [-14, -2, 20 * k], a: [-0.3, -4.2, 0] } : { fra: [-1.7 * k, YD + 0.75, ZD - 2.5 * k], a: [-0.02, YD - 0.04, ZD - 0.05] }
  if (h === 'ristill') return s === '0' ? { fra: [HNOD.x - 1.1, HNOD.y + 0.5, HNOD.z - 2 * k], a: [HNOD.x + 0.08, HNOD.y - 0.03, HNOD.z] } : { fra: [-10, 4.1, 8.6 * k], a: [-0.1, 3.3, 0] }
  if (h === 'andlit') return { fra: [0, 0, 12.2 * k], a: [0, 0, 0.6] }
  if (h === 'verkur') return { fra: [-1.7, 6.6, 6.2 * k], a: [0, 6.45, 0.2] }
  return { fra: [-16, 2.5, 17 * k], a: [0, -1.4, 1.6] }
}
export default function Bilun({ ramma }: { ramma: Rammi }) {
  const [h, setH] = useState<Hvad>(() => undirslod(KOSTIR.map((x) => x[0]), 'brjosklos')), [b, setB] = useState(1), [syn, setSyn] = useState<'hryggur' | 'likami'>('hryggur'), [st, setSt] = useState(2), [l, setL] = useState<Lom>('taug'), [gr, setGr] = useState<'33' | '34'>('33'), [teg, setTeg] = useState<Teg>('slok'), und = { brjosklos: syn, ristill: String(Math.min(1, st)), andlit: '', verkur: '', lomun: '' }[h]
  const blad: Record<Hvad, ReactNode> = {
    brjosklos: <><h2>{b < 0.4 ? 'Þófinn er heill' : 'Þófinn þrýstir á taugarrót'}</h2><Mal>{b < 0.4 ? <>Mjúkur kjarni situr innan í sterkum trefjahring og dempar höggin. <H b="Gr 79" /></> : <>Trefjahringurinn rifnar og kjarninn þrýstist aftur. Þófinn á milli L4 og L5 lendir oftast á L5, rótinni sem er á leið niður. <H b="Gr 79" /></>}</Mal><Sledi n="Útbungun" v={b} set={setB} gildi={b < 0.1 ? 'engin' : b < 0.4 ? 'lítil' : 'mikil'} /><Takkar merki="Sýn" kostir={[['hryggur', 'Hryggurinn'], ['likami', 'Hvar finnst það?']]} gildi={syn} velja={setSyn} /><Mal className="smatt">{syn === 'likami' ? <>Verkurinn finnst í svæði taugarinnar þótt vandinn sé í bakinu. Þetta er oft kallað ískías. Það finnst helst í rasskinninni og utan og aftan á fótleggnum. <H b="Gr 35, 118; 262" /></> : <>Sömu einkenni koma þegar þrengir að tauginni af öðrum ástæðum. <H b="262" /></>}</Mal></>,
    ristill: <><h2>{RISTILL[st][0]}</h2><Mal>{RISTILL[st][1]}</Mal><Takkar merki="Stig" kostir={[['0', 'Í dvala'], ['1', 'Verkur'], ['2', 'Blöðrur'], ['3', 'Hrúður']]} gildi={String(st)} velja={(x) => setSt(+x)} /><Mal className="smatt">Hér er það taug T5 hægra megin. Á íslensku heitir þetta ristill eins og hluti þarmanna, en það er allt annar hlutur.</Mal></>,
    andlit: <><h2>{l === 'taug' ? 'Allt andlitið öðrum megin' : 'Aðeins neðri hlutinn'}</h2><Mal>{l === 'taug' ? <>Andlitstaugin sjálf er bólgin, oftast eftir veirusýkingu. Þetta kallast Bell-lömun. Ennið hrukkast ekki og augað lokast ekki. <H b="Gr 921; 194" /></> : <>Hér er skaðinn í heilanum, til dæmis eftir blóðtappa hinum megin. Ennið og augað virka því efri hluti andlitsins fær boð frá báðum heilahvelum. <H b="Gr 921" /></>}</Mal><Takkar merki="Hvar er skaðinn" kostir={[['taug', 'Í tauginni'], ['heili', 'Í heilanum']]} gildi={l} velja={setL} /><Mal className="smatt">{l === 'taug' ? <>Um 80 af hverjum 100 ná sér alveg á nokkrum vikum eða mánuðum. <H b="194" /></> : <>Skyndileg lömun í andliti getur verið heilaslag og þá á að hringja strax í 112.</>}</Mal></>,
    verkur: <><h2>Létt snerting kveikir á verknum</h2><Mal>Verkurinn er eins og rafstuð og varir oft aðeins í nokkrar sekúndur. Hann er öðrum megin í andlitinu og fylgir einni grein þrenndartaugarinnar. <H b="Gu 590; Gr 921" /></Mal><Takkar merki="Grein" kostir={[['33', 'Kinnkjálkagrein'], ['34', 'Kjálkagrein']]} gildi={gr} velja={setGr} /><Mal className="smatt">Orsökin er oft óþekkt. Stundum liggur æð upp við taugina. Að tala, tyggja eða snerta kinnina getur dugað til að kveikja á verknum. <H b="Gu 590; Gr 921" /></Mal></>,
    lomun: <><h2>{teg === 'heil' ? 'Heil taugabraut' : teg === 'slok' ? 'Slök lömun' : 'Stíf lömun'}</h2><Mal>{teg === 'heil' ? <>Slegið er á sinina undir hnéskelinni. Vöðvinn kippist einu sinni og fóturinn sparkar fram. <H b="Gr 547; Gu 660" /></> : teg === 'slok' ? <>Hreyfitaugin úr mænunni í vöðvann er sködduð. Vöðvinn er máttlaus og viðbragðið hverfur. Þetta er sömu megin og skaðinn. <H b="256" /></> : <>Brautin úr heilanum er sködduð en mænan er heil. Heilinn heldur ekki lengur aftur af viðbragðinu og það verður of sterkt. <H b="256" /></>}</Mal><Takkar merki="Skaði" kostir={[['heil', 'Enginn'], ['slok', 'Taug í vöðva'], ['stif', 'Braut úr heila']]} gildi={teg} velja={setTeg} /><Mal className="smatt">{teg === 'stif' ? <>Skaði í heilaberki veldur lömun hinum megin í líkamanum. <H b="256" /></> : <>Í hreyfitaugahrörnun, eða ALS, deyja báðar gerðir taugafrumna. Þá sjást merki um bæði slaka og stífa lömun. <H b="Ro 841" /></>}</Mal></>,
  }
  return <Leiksvid {...ramma} lykill={`${h}${und}${h === 'ristill' ? st : h === 'andlit' ? l : h === 'lomun' ? teg : h === 'brjosklos' ? b < 0.4 : ''}`} blad={<><Takkar merki="Bilun" kostir={KOSTIR} gildi={h} velja={setH} />{blad[h]}</>}>
    <Strigi key={h} horn={HORN(h, und)} hlidrun={0.12} min={1} max={50} ljomi={0.25} lysing="Það sem fer úrskeiðis í mænu og taugum"><Suspense fallback={null}>
      {h === 'brjosklos' ? (syn === 'hryggur' ? <><Hryggur birtaF={(id) => (id === 'thofar' ? 0.9 : id === 'l4' || id === 'l5' ? 0.34 : id === 'spjald' || id === 'l3' ? 0.22 : 0)} /><Maena litud={0.55} valid={b > 0.4 ? 24 : null} /><Utbungun v={b} /><Bodin v={b} /><Merki position={[-0.14, YD, ZD - 0.1]} hlid={-90} texti="Þófi" flokkur="lina" />{b > 0.4 && !MJO && <Merki position={[-0.28, YD - 0.42, ZD - 0.1]} hlid={-100} texti="Rót L5" flokkur="lina fremst" />}</> : <Hudin stada={(n, s) => (n === 25 && s === 'H' && b > 0.4 ? 2 : 0.8)} daufur={0.2} />)
        : h === 'ristill' ? (st ? <Bolur stig={st} /> : <Dvali />) : h === 'andlit' ? <Lomun l={l} /> : h === 'verkur' ? <Verkur grein={+gr as 33 | 34} /> : <Hnevidbragd teg={teg} />}
    </Suspense></Strigi>
  </Leiksvid>
}
