import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { useGler } from '../hormon/Ahrif'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Fitulag } from '../lyfin/vefir/sameiginlegt/himna'
import { useMjukt, useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Bledlar, Efni, Glerlikami, lerp, LIT, Maelir, magnord, type Bledill } from './efni'

type Syn = 'hvar' | 'fruman' | 'himnan'
const HITI = '#ff7a3a'

/* ---------- Hvar hún er ---------- */
const BRUN: Bledill[] = (() => {
  const ut: Bledill[] = [], d = (i: number, k: number) => slembi(i, k) - 0.5
  for (let i = 0; i < 150; i++) { const h = i % 2 ? 1 : -1, u = slembi(i, 1); ut.push({ p: [h * lerp(0.34, 1.15, u) + 0.1 * d(i, 2), lerp(5.42, 4.9, u ** 0.7) + 0.2 * d(i, 3), lerp(0.02, 0.06, u) + 0.26 * d(i, 4)], r: 0.075 + 0.03 * slembi(i, 5), flatt: 0.85 }) } // háls og ofan við viðbein
  for (let i = 0; i < 90; i++) { const h = i % 2 ? 1 : -1, u = slembi(i, 6); ut.push({ p: [h * (0.25 + 0.06 * d(i, 7)), lerp(4.8, 2.4, u) + 0.1 * d(i, 8), -0.16 - 0.16 * Math.sin(Math.PI * (1 - u) ** 0.7) + 0.1 * d(i, 9)], r: 0.06 + 0.02 * slembi(i, 10), flatt: 0.85 }) } // meðfram hryggnum
  return ut
})()
function Hvar({ kalt }: { kalt: boolean }) {
  const S = useNet('hryggjarsula'), K = useMjukt(kalt ? 1 : 0, 1.4), bein = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#efe6d2', transparent: true, opacity: 0.5, roughness: 0.5, depthWrite: true }), [])
  return <group>
    <Glerlikami styrkur={0.6} />{Object.entries(S).filter(([k]) => /^[ct]\d/.test(k)).map(([k, g]) => <mesh key={k} geometry={g} material={bein} raycast={() => null} renderOrder={2} />)}
    <Bledlar b={BRUN} litur={LIT.brun} ljos={kalt ? 0.95 : 0.08} />
    {/* Varminn berst burt með blóðinu */}
    <Agnir n={150} litur={HITI} ljos={1.3} r={0.032} f={(i, t, o) => { if (slembi(i, 20) > K.current) return false; const p = BRUN[Math.floor(slembi(i, 21) * BRUN.length)].p, u = (slembi(i, 22) + t * 0.16) % 1; o.position.set(p[0] * (1 + 0.7 * u) + 0.1 * Math.sin(t * 2 + i), p[1] - u * (0.6 + 1.6 * slembi(i, 23)), p[2] + 0.35 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[0.9, 5.08, 0.2]} hlid={70} texti="Háls og ofan við viðbein" flokkur="lina" /><Merki position={[0.3, 3, -0.3]} hlid={90} texti="Meðfram hryggnum" flokkur="lina" />
  </group>
}

/* ---------- Tvær frumur ---------- */
const DROPAR = (() => { const ut: { p: THREE.Vector3; r: number }[] = [], p = new THREE.Vector3(); for (let i = 0; ut.length < 34 && i < 5000; i++) { const r = lerp(0.42, 0.2, ut.length / 34); p.set(slembi(i, 1) * 2 - 1, slembi(i, 2) * 2 - 1, slembi(i, 3) * 2 - 1); if (p.length() > 1) continue; p.multiplyScalar(1.85 - r); if (p.length() < 0.75) continue; if (ut.every((q) => q.p.distanceTo(p) > q.r + r + 0.1)) ut.push({ p: p.clone(), r }) } return ut })()
const HV = (() => { const ut: { p: THREE.Vector3; s: number }[] = [], p = new THREE.Vector3(); for (let i = 0; ut.length < (MJO ? 70 : 110) && i < 9000; i++) { p.set(slembi(i, 5) * 2 - 1, slembi(i, 6) * 2 - 1, slembi(i, 7) * 2 - 1); if (p.length() > 1) continue; p.multiplyScalar(1.88); if (p.length() < 0.7) continue; if (DROPAR.every((q) => q.p.distanceTo(p) > q.r + 0.1) && ut.every((q) => q.p.distanceTo(p) > 0.24)) ut.push({ p: p.clone(), s: slembi(i, 8) }) } return ut })()
function Frumur({ kalt }: { kalt: boolean }) {
  const K = useMjukt(kalt ? 1 : 0, 1.1), D = useMjukt(kalt ? 0.62 : 1, 0.22), gl1 = useGler('#ffe0a0', 0.9), gl2 = useGler('#e8a070', 0.9), hop = useRef<THREE.Group>(null), hvat = useMemo(() => new THREE.CapsuleGeometry(0.075, 0.17, 8, 14), []), c0 = useMemo(() => new THREE.Color('#a8442c'), []), c1 = useMemo(() => new THREE.Color('#ff8a3a'), [])
  useFrame(({ clock }) => { if (hop.current) hop.current.rotation.y = 0.25 * Math.sin(clock.elapsedTime * 0.25) })
  return <group>
    <group position={[-2.75, 0, 0]}>
      <mesh raycast={() => null}><sphereGeometry args={[2.02, 80, 60]} /><meshPhysicalMaterial color={LIT.fita} emissive={LIT.fita} emissiveIntensity={0.05} roughness={0.18} clearcoat={1} envMapIntensity={0.5} /></mesh><mesh material={gl1} raycast={() => null} renderOrder={5}><sphereGeometry args={[2.15, 80, 60]} /></mesh>
      <mesh position={[1.2, 1.32, 1.02]} rotation={[-0.8, 0.7, 0]} scale={[0.4, 0.36, 0.15]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><Efni c={LIT.kjarni} /></mesh>
      <Agnir n={7} litur="#a8442c" ljos={0.1} f={(i, _t, o) => { const a = 0.9 + i * 0.75; o.position.set(Math.cos(a) * 1.72, Math.sin(a) * 1.72, 1.14); o.rotation.z = a; o.scale.setScalar(0.62) }}><primitive object={hvat} attach="geometry" /></Agnir>
    </group>
    <group position={[2.55, 0, 0]}><group ref={hop}>
      <mesh raycast={() => null}><sphereGeometry args={[0.55, 40, 30]} /><Efni c={LIT.kjarni} /></mesh>
      <Agnir n={DROPAR.length} litur={LIT.fita} ljos={0.08} f={(i, t, o) => { o.position.copy(DROPAR[i].p); o.scale.setScalar(DROPAR[i].r * D.current * (1 + 0.02 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
      <Agnir n={HV.length} litur="#fff" lita={(i, c) => { c.copy(c0).lerp(c1, K.current * (0.6 + 0.4 * HV[i].s)) }} f={(i, t, o) => { o.position.copy(HV[i].p); o.rotation.set(i, i * 1.7, i * 0.6 + 0.12 * Math.sin(t + i)); o.scale.setScalar(1 + 0.12 * K.current * Math.sin(t * 5 + i)) }}><primitive object={hvat} attach="geometry" /></Agnir>
    </group><mesh material={gl2} raycast={() => null} renderOrder={5}><sphereGeometry args={[2.05, 80, 60]} /></mesh></group>
    {/* Taugar losa noradrenalín á brúnu frumuna í kulda og varminn streymir út */}
    <Agnir n={40} litur={LIT.adrenalin} ljos={1} f={(i, t, o) => { if (slembi(i, 30) > K.current) return false; const u = (slembi(i, 31) + t * 0.22) % 1, w = 0.4 + 0.9 * slembi(i, 32); o.position.set(2.55 + lerp(2.1 + slembi(i, 33), Math.cos(w) * 2.05, u), lerp(3.6, Math.sin(w) * 2.05, u), 0.6); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><icosahedronGeometry args={[0.085, 0]} /></Agnir>
    <Agnir n={120} litur={HITI} ljos={1.4} r={0.045} f={(i, t, o) => { if (slembi(i, 34) > K.current) return false; const u = (slembi(i, 35) + t * 0.2) % 1, a = slembi(i, 36) * 6.283, b = Math.acos(2 * slembi(i, 37) - 1), r = 2.1 + 1.5 * u; o.position.set(2.55 + Math.cos(a) * Math.sin(b) * r, Math.cos(b) * r, Math.sin(a) * Math.sin(b) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 3)) }} />
    <Merki position={[-2.75, -2.55, 0]} texti="Hvít fitufruma" flokkur="fremst" /><Merki position={[2.55, -2.55, 0]} texti="Brún fitufruma" flokkur="fremst" />{kalt && !MJO && <Merki position={[4.1, 2.75, 0.6]} hlid={-60} texti="Noradrenalín" flokkur="lina" />}
  </group>
}

/* ---------- Innri himna hvatbera ---------- */
const SX = -2.3, UX = 2.6, DX = -6.2
function Synthasi({ k }: { k: { current: number } }) {
  const r = useRef<THREE.Group>(null), h = useRef<THREE.Group>(null), w = useRef(0)
  useFrame((_, dt) => { w.current += Math.min(dt, 0.05) * 3.4 * k.current; if (r.current) r.current.rotation.y = w.current; h.current?.children.forEach((m, i) => m.scale.setScalar(1 + 0.07 * Math.max(0, Math.cos(w.current - (Math.floor(i / 2) / 3) * Math.PI * 2)))) })
  return <group position={[SX, 0, 0]} rotation={[Math.PI, 0, 0]} scale={2.1}>
    <group ref={r}>{Array.from({ length: 10 }, (_, i) => { const q = (i / 10) * Math.PI * 2; return <mesh key={i} position={[Math.cos(q) * 0.22, 0, Math.sin(q) * 0.22]} raycast={() => null}><capsuleGeometry args={[0.065, 0.46, 6, 12]} /><Efni c={i ? '#ff9a5a' : '#ffe07a'} /></mesh> })}<mesh position={[0.02, 0.55, 0]} raycast={() => null}><cylinderGeometry args={[0.055, 0.08, 0.66, 16]} /><Efni c="#ffd06a" /></mesh></group>
    <group ref={h} position={[0, 1.0, 0]}>{Array.from({ length: 6 }, (_, i) => { const q = (i / 6) * Math.PI * 2; return <mesh key={i} position={[Math.cos(q) * 0.21, 0, Math.sin(q) * 0.21]} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /><Efni c={i % 2 ? '#e8584e' : '#f2b04a'} /></mesh> })}</group>
    <mesh position={[0.4, 0.5, 0]} raycast={() => null}><capsuleGeometry args={[0.04, 1.15, 6, 12]} /><Efni c="#c94a6a" /></mesh>
  </group>
}
function Himnan({ opid }: { opid: boolean }) {
  const U = useMjukt(opid ? 1 : 0, 1.4), A = useMjukt(opid ? 0.18 : 1, 1.4), hlid = useRef<THREE.Group>(null), efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b06ae0', emissive: HITI, emissiveIntensity: 0, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.35 }), [])
  useFrame(({ clock }) => { efni.emissiveIntensity = 0.55 * U.current * (0.8 + 0.2 * Math.sin(clock.elapsedTime * 6)); hlid.current?.children.forEach((c, i) => { const q = (i / 6) * Math.PI * 2 + 0.3, r = lerp(0.3, 0.47, U.current); c.position.set(Math.cos(q) * r, 0, Math.sin(q) * r); c.rotation.set(0.16 * Math.sin(q), 0, -0.16 * Math.cos(q)) }) })
  /** Róteind á leið niður um gat við x. */
  const nidur = (i: number, u: number, x: number, o: THREE.Object3D) => { const x0 = x + (slembi(i, 3) - 0.5) * 4, x1 = x + (slembi(i, 4) - 0.5) * 3; if (u < 0.4) { const k = mjuk(0, 1, u / 0.4); o.position.set(lerp(x0, x, k), lerp(1.4 + 1.4 * slembi(i, 5), 0.75, k), 0.3 * (1 - k)) } else if (u < 0.6) o.position.set(x, lerp(0.75, -0.85, (u - 0.4) / 0.2), 0.05); else { const k = (u - 0.6) / 0.4; o.position.set(lerp(x, x1, k), lerp(-0.85, -2.6 - slembi(i, 6), k), 0.5 * k) } o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }
  return <group>
    <Fitulag w={19} d={2.4} k={0.92} gat={(x, z) => z > -0.85 && (Math.abs(x - SX) < 0.72 || Math.abs(x - UX) < 0.62 || Math.abs(x - DX) < 0.7)} />
    <Synthasi k={A} />
    <group position={[UX, 0, 0]} ref={hlid}>{Array.from({ length: 6 }, (_, i) => <mesh key={i} material={efni} raycast={() => null}><capsuleGeometry args={[0.18, 1.35, 10, 20]} /></mesh>)}</group>
    {/* Rafeindakeðjan dælir róteindum upp */}
    <group position={[DX, 0, 0]}>{[[0, 0.5, 0.5], [0, -0.3, 0.55], [0.36, 0.05, 0.38], [-0.38, 0.1, 0.36]].map(([x, y, r], i) => <mesh key={i} position={[x, y, 0]} raycast={() => null}><sphereGeometry args={[r, 32, 24]} /><Efni c={i % 2 ? '#3a78c8' : '#6fb6ff'} /></mesh>)}</group>
    <Agnir n={34} litur="#ff5a55" ljos={0.8} r={0.1} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.2) % 1; o.position.set(lerp(DX + (slembi(i, 7) - 0.5) * 1.4 * (1 - u), DX + slembi(i, 8) * 4, mjuk(0.5, 1, u)), lerp(-2.4, 1.6 + slembi(i, 9), u), 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={50} litur="#ff5a55" ljos={0.7} r={0.1} f={(i, t, o) => { o.position.set((slembi(i, 10) - 0.5) * 17 + 0.3 * Math.sin(t * 0.8 + i), 1.2 + slembi(i, 11) * 2 + 0.12 * Math.sin(t + i * 2), 0.4 - slembi(i, 12) * 2.4); o.scale.setScalar(slembi(i, 13) < 1 - 0.55 * U.current ? 1 : 0.0001) }} />
    <Agnir n={40} litur="#ff5a55" ljos={0.9} r={0.1} f={(i, t, o) => { if (slembi(i, 14) > A.current) return false; nidur(i, (slembi(i, 15) + t * 0.2) % 1, SX + 0.42, o) }} />
    <Agnir n={70} litur="#ff5a55" ljos={0.9} r={0.1} f={(i, t, o) => { if (slembi(i, 16) > U.current) return false; nidur(i, (slembi(i, 17) + t * 0.34) % 1, UX, o) }} />
    <Agnir n={26} litur="#ffe24a" ljos={0.8} f={(i, t, o) => { if (slembi(i, 18) > A.current) return false; const u = (slembi(i, 19) + t * 0.14) % 1; o.position.set(SX + (slembi(i, 20) - 0.5) * 3.4 * u, -2.7 - 1.5 * u, 0.6 + 0.4 * u); o.rotation.set(u * 4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.18, 0]} /></Agnir>
    <Agnir n={130} litur={HITI} ljos={1.4} r={0.05} f={(i, t, o) => { if (slembi(i, 21) > U.current) return false; const u = (slembi(i, 22) + t * 0.24) % 1, a = slembi(i, 23) * 6.283, r = 0.6 + 2.4 * u; o.position.set(UX + Math.cos(a) * r, Math.sin(a) * r * 0.9, 0.6 + 0.8 * slembi(i, 24)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 3)) }} />
    <Merki position={[SX, -3.35, 0.4]} hlid={MJO ? 0 : -60} texti="ATP-synþasi" flokkur={MJO ? 'daufur' : 'lina'} /><Merki position={[UX, 1.15, 0.5]} hlid={MJO ? 0 : 60} texti="UCP1" flokkur={MJO ? 'fremst' : 'lina fremst'} /><Merki position={[0.2, 3.3, 0]} texti="Róteindir safnast hér" flokkur="daufur" />{!MJO && <Merki position={[DX + 0.2, -1.2, 0.5]} hlid={0} texti="Dæla" flokkur="daufur" />}
  </group>
}

const HORN: Record<Syn, Horn> = MJO
  ? { hvar: { fra: [3.6, 4.6, 12], a: [0, 3.7, 0] }, fruman: { fra: [0, 0.8, 24], a: [0, 0, 0] }, himnan: { fra: [0.2, 1.6, 27], a: [0.2, -0.4, 0] } }
  : { hvar: { fra: [3.4, 4.6, 8.4], a: [0, 3.8, 0] }, fruman: { fra: [0.2, 0.8, 17], a: [0.2, 0, 0] }, himnan: { fra: [-1, 1.7, 20.5], a: [-1.4, -0.5, 0] } }
export default function Bruna({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hvar', 'fruman', 'himnan'] as const, 'hvar')), [k, setK] = useState(false)
  const blad = syn === 'hvar' ? <><h2>{k ? 'Kuldinn kveikir á henni' : 'Fita sem býr til hita'}</h2>
    <Mal>{k ? <>Fólk sat tvær klukkustundir í 19 °C. Brúna fitan lýstist upp í mynd hjá 17 af 32 ungum þátttakendum en aðeins 2 af 24 eldri. <H r={['saito09']} /></> : <>Fullorðnir eiga líka brúna fitu. Hún er helst á hálsi, ofan við viðbeinin og meðfram hryggnum. <H r={['nedergaard07']} /></>}</Mal>
    <div className="takkar"><button type="button" className="adal" aria-pressed={k} onClick={() => setK(!k)}>{k ? 'Hlýja aftur' : 'Kæla niður'}</button></div>
    <Mal>Ungbörn eiga hlutfallslega miklu meira af henni, meðal annars milli herðablaðanna. Þau geta allt að tvöfaldað hitamyndun sína án þess að skjálfa. <H b="Gu 873" r={['lidell13']} /></Mal>
    <Mal className="smatt">Hve margir fullorðnir eiga virka brúna fitu fer eftir því hvernig er mælt. Í skönnunum af öðru tilefni sást hún oftar hjá konum en körlum. <H r={['cypess09']} /></Mal></>
    : syn === 'fruman' ? <><h2>{k ? 'Hvatberarnir hitna' : 'Einn stór dropi eða margir smáir'}</h2>
      <Mal>{k ? <>Taugar losa noradrenalín á brúnu frumuna. Hún klýfur fituna sína og hvatberarnir brenna henni strax á staðnum. <H b="Gu 873; Al 462" /></> : <>Hvíta fruman geymir. Brúna fruman er full af smáum dropum og hvatberum. Þeir gefa henni litinn. <H b="Gu 873; RD 426" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" aria-pressed={k} onClick={() => setK(!k)}>{k ? 'Hlýja aftur' : 'Kæla niður'}</button><button type="button" onClick={() => setSyn('himnan')}>Sjá inn í hvatberann</button></div>
      <Mal className="smatt">Hvíta fruman svarar noradrenalíni líka en sendir fitusýrurnar út í blóðið í stað þess að brenna þeim. <H b="Gu 825" /></Mal></>
      : <><h2>{k ? 'Orkan verður að hita' : 'Orkan verður að ATP'}</h2>
        <Mal>{k ? <>UCP1 er opin leið í gegnum himnuna. Róteindirnar renna þar niður án þess að snúa ATP-synþasa og orkan losnar sem varmi. <H b="Al 462, 463; Gu 873" /></> : <>Hvatberinn dælir róteindum upp fyrir himnuna. Þær renna til baka um ATP-synþasa og snúa honum. Þannig verður ATP til. <H b="Al 462" /></>}</Mal>
        <div className="takkar"><button type="button" className="adal" aria-pressed={k} onClick={() => setK(!k)}>{k ? 'Loka UCP1' : 'Opna UCP1'}</button></div>
        <div className="lifrarmaelar"><Maelir n="ATP" v={k ? 0.15 : 0.85} texti={magnord(k ? 0.15 : 0.85)} c="#ffe24a" /><Maelir n="Varmi" v={k ? 0.92 : 0.25} texti={magnord(k ? 0.92 : 0.25)} c={HITI} /></div>
        <Mal className="smatt">Fitusýrurnar sem losna í kulda eru bæði eldsneytið og merkið sem opnar UCP1. <H r={['fedorenko12']} /></Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${k}`} blad={<><Takkar merki="Sýn" kostir={[['hvar', 'Hvar hún er'], ['fruman', 'Fruman'], ['himnan', 'Himnan']]} gildi={syn} velja={(x) => { setSyn(x); setK(false) }} />{blad}</>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={3} max={38} ljomi={0.26} lysing={syn === 'hvar' ? 'Gegnsær líkami með brúnni fitu á hálsi, við viðbein og meðfram hrygg' : syn === 'fruman' ? 'Hvít fitufruma við hlið brúnnar fitufrumu með mörgum hvatberum' : 'Innri himna hvatbera með ATP-synþasa og UCP1'}><Suspense fallback={null}>{syn === 'hvar' ? <Hvar kalt={k} /> : syn === 'fruman' ? <Frumur kalt={k} /> : <Himnan opid={k} />}</Suspense></Strigi>
  </Leiksvid>
}
