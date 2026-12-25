import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { litningsnet } from '../../heilkenni/Litningar'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Gangur } from '../../sjukdomar/vefir/brjostakrabbamein'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Bodkedja } from './sameiginlegt/bodkedja'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { HJH, HK, Hjartahluti } from './sameiginlegt/hjarta'

const LYF = '#6fd0f0', HER2 = '#f0a04a', HER3 = '#a08af0', GEN = '#ffe14a'
const useSima = () => useThree((q) => q.size.width < q.size.height)
const useEfni = () => ({ h2: useVef({ a: HER2, b: '#8a4a14', tid: 2.4, hryf: 0.04 }), h3: useVef({ a: HER3, b: '#46308a', tid: 2.4, hryf: 0.04 }), m: useVef({ a: LYF, b: '#1f6488', tid: 2.4, hryf: 0.04 }), fc: useVef({ a: '#b8e4f4', b: '#3a7a98', tid: 2.4, hryf: 0.04 }) })
type Efni = ReturnType<typeof useEfni>

/* ---------- Mótefnið heldur um tvo HER2 ---------- */
/** Snúningur viðtakans svo armur mótefnisins vísi til vinstri og HER3 til hægri. */
const TH = -0.95, sn = (p: P3, w: number): P3 => [p[0] * Math.cos(w) + p[2] * Math.sin(w), p[1], -p[0] * Math.sin(w) + p[2] * Math.cos(w)]
const ENDI = sn([-0.63, 2.5, 3.16], TH), MIDJA: P3 = [ENDI[0] * 1.3, 3.6, ENDI[2] * 1.3], HINN: P3 = [2 * MIDJA[0], 0, 2 * MIDJA[2]], ROT3: P3 = [1.48, -0.25, 0]
/** Himna með dökkum fleti fyrir aftan svo ekki sjáist í gegn á milli fitusameindanna. */
function Himna({ w, y, gat }: { w: number; y: number; gat?: (x: number, z: number) => boolean }) { return <><Fitulag w={w} d={5.2} y={y} k={1.45} gat={gat} /><mesh position={[0, y, -2.4]} raycast={() => null}><boxGeometry args={[w - 0.4, 1.5, 0.1]} /><meshStandardMaterial color="#4a3424" roughness={0.9} /></mesh></> }
/** Himnuhlutinn er einfaldaður gormur. Kínasinn hangir innan við himnuna. */
function Innri({ g, e, x = 0, w = 0 }: { g: THREE.BufferGeometry; e: THREE.Material; x?: number; w?: number }) {
  return <><mesh position={[x, -1.15, 0]} material={e} raycast={() => null}><capsuleGeometry args={[0.3, 2.3, 10, 20]} /></mesh><mesh geometry={g} material={e} position={[x * 1.4, -3.55, 0]} rotation={[0, w, 0]} scale={0.95} raycast={() => null} /></>
}
/** Tveir armar, hjarir og hali. hali er snúningur Fc-hlutans. */
function Motefni({ g, e, hali, hjor = MIDJA, vidtaki }: { g: Record<string, THREE.BufferGeometry>; e: Efni; hali: P3; hjor?: P3; vidtaki?: THREE.Material }) {
  const l = useMemo(() => [ENDI, [HINN[0] - ENDI[0], ENDI[1], HINN[2] - ENDI[2]] as P3].map((a, i) => { const s = i ? -1 : 1; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...a), new THREE.Vector3(lerp(a[0], hjor[0], 0.6), lerp(a[1], hjor[1], 0.35), lerp(a[2], hjor[2], 0.6)), new THREE.Vector3(hjor[0] + 0.12 * s, hjor[1] + 0.1, hjor[2])]), 24, 0.17, 12) }), [hjor])
  return <group>
    <group rotation={[0, TH, 0]}><mesh geometry={g.fab} material={e.m} raycast={() => null} /></group>
    <group position={HINN} rotation={[0, TH + Math.PI, 0]}><mesh geometry={g.fab} material={e.m} raycast={() => null} /></group>
    {l.map((q, i) => <mesh key={i} geometry={q} material={e.fc} raycast={() => null} />)}
    <group position={hjor} rotation={hali}><mesh geometry={g.fc} material={e.fc} raycast={() => null} />{vidtaki && <mesh geometry={g.fcr} material={vidtaki} raycast={() => null} />}</group>
  </group>
}

/* ---------- Genið: eitt eintak á hvorum litningi, eða mörg í röð ---------- */
const H17 = 83 * 0.0053, KL = 7.2, YG = (H17 / 2 - 0.477 * H17) * KL, KULA = (i: number, n: number) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r) }, UPP = new THREE.Vector3(0, 1, 0), NV = 110
export function Genid({ lyf: ph }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-trastuzumab'), L = useMjukt(ph ? 1 : 0, 0.45), li = useMemo(() => litningsnet(17), []), le = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7ab4ff', vertexColors: true, roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.4 }), []), e = useEfni(), fr = useVef({ a: '#c06a92', b: '#5a2444', tid: 3, hryf: 0.05 }), f = useRef<THREE.Group>(null), pt = useMemo(() => Array.from({ length: NV }, (_, i) => KULA(i, NV)), []), LX = sima ? -1.7 : -2.35, FX = sima ? 1.75 : 2.05, NE = 14
  const rod = useMemo(() => Array.from({ length: NV }, (_, i) => slembi(i, 1676)), [])
  useFrame((_, dt) => { if (f.current) f.current.rotation.y += dt * 0.12 })
  return <group position={sima ? [0, 1.15, 0] : [0.75, 0.1, 0]} scale={sima ? 0.6 : 1.05}>
    {[-0.62, 0.62].map((x, k) => <group key={k} position={[LX + x, 0, 0]}><mesh geometry={li} material={le} scale={KL} raycast={() => null} /></group>)}
    {/* Genið sjálft. Í krabbameinsfrumunni hrannast eintökin upp á öðrum litningnum. */}
    <Eintok n={NE + 1} geo={useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 30), [])} efni={useMemo(() => new THREE.MeshStandardMaterial({ color: GEN, emissive: '#c08a10', emissiveIntensity: 0.3, roughness: 0.4 }), [])} f={(i, o, t) => {
      const s = L.current * (NE - 1), k = i === NE || i === 0 ? 1 : mjuk(i - 1, i, s); if (k < 0.02) return false
      const j = i === NE ? 0 : i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0; o.position.set(LX + (i === NE ? -0.62 : 0.62), YG + j * 0.155, 0); o.rotation.set(0, 0, 0); o.scale.set(0.47 * (0.6 + 0.4 * k) + 0.015 * Math.sin(t * 2 + i), 0.09, 0.47 * (0.6 + 0.4 * k)) }} />
    <group position={[FX, 0, 0]} rotation={[0.25, 0, 0]}><group ref={f}>
      <mesh material={fr} raycast={() => null}><sphereGeometry args={[1.42, 56, 40]} /></mesh>
      <Eintok n={NV} geo={g.smar} efni={e.h2} f={(i, o, t) => { const m = i < 10 ? 1 : mjuk(0.1 + rod[i] * 0.75, 0.25 + rod[i] * 0.75, L.current); if (m < 0.02) return false; o.position.copy(pt[(i * 37) % NV]).multiplyScalar(1.4); o.quaternion.setFromUnitVectors(UPP, pt[(i * 37) % NV]); o.rotateY(i * 1.7 + 0.1 * Math.sin(t + i)); o.scale.setScalar(0.078 * m) }} />
    </group></group>
    <Merki position={[LX, H17 * KL * 0.5 + 0.35, 0]} texti="Litningur 17" flokkur="daufur" />
    <Merki position={[LX + 0.62, ph ? YG - 1.25 : sima ? -H17 * KL * 0.5 - 0.35 : YG - 0.1, 0.4]} hlid={sima ? 0 : ph ? 0 : 60} texti={ph ? 'Mörg eintök af geninu' : 'HER2-genið'} flokkur={ph ? 'fremst' : sima ? '' : 'lina'} />
    <Merki position={[FX, sima ? -2.3 : 2.25, 0.3]} texti={ph ? 'Himnan þakin HER2' : 'Fáir HER2-viðtakar'} flokkur={ph ? 'fremst' : ''} />
  </group>
}

/* ---------- Parið: HER2 og HER3 kveikja hvort á öðru, eða mótefnið heldur um HER2 ---------- */
export function Parid({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-trastuzumab'), e = useEfni(), T = useTimi(lyf), h3 = useRef<THREE.Group>(null), mo = useRef<THREE.Group>(null), V = useMjukt(lyf ? 0 : 1, 0.55), D = useMjukt(lyf ? 1 : 0, 0.5), [st, setSt] = useState(0), sid = useRef(0)
  useFrame(({ clock }) => {
    const t = T.current, c = clock.elapsedTime, u = lyf ? mjuk(0.3, 2.6, t) : 0, d = lyf ? mjuk(2.2, 4.6, t) * D.current : D.current
    if (mo.current) { mo.current.visible = lyf; mo.current.position.set(-3.4 * (1 - u), 4.6 * (1 - u) + 0.04 * Math.sin(c), 0); mo.current.rotation.z = 0.3 * (1 - u); mo.current.scale.setScalar(Math.max(0.001, Math.min(1, u * 3))) }
    if (h3.current) h3.current.position.set(1.9 * d + 0.03 * Math.sin(c * 1.2), 0, 0.4 * d)
    const n = !lyf ? 0 : t < 2.4 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const S = sima ? 0.26 : 0.4
  return <group position={sima ? [0.5, 0.95, 0] : [1.25, 0.15, 0]}>
    <group scale={S} position={[0, 0, -0.6]}>
      <Himna w={sima ? 21 : 27} y={-1.15} gat={(x, z) => Math.hypot(x, z + 0.2) < 0.55 || Math.hypot(x - 1.2, z + 0.6) < 0.5} />
      <group rotation={[0, TH, 0]}><mesh geometry={g.her2} material={e.h2} raycast={() => null} /><Innri g={g.kin} e={e.h2} w={0.6} /></group>
      <group ref={h3}><group rotation={[0, TH, 0]}><mesh geometry={g.her3} material={e.h3} raycast={() => null} /><group position={ROT3}><Innri g={g.kin} e={e.h3} x={0.55} w={2.2} /></group></group></group>
      <group position={HINN} rotation={[0, TH + Math.PI, 0]}><mesh geometry={g.her2} material={e.h2} raycast={() => null} /><Innri g={g.kin} e={e.h2} w={2} /></group>
      <group ref={mo}><Motefni g={g} e={e} hali={[0, 0.5, 0.12]} /></group>
      <Agnir n={6} litur={GEN} ljos={0.7} r={0.24} f={(i, t, o) => { const v = V.current; if (v < 0.05) return false; const w = i * 1.05 + t * 0.4; o.position.set(1 + 2.4 * Math.cos(w), -3.7 + 1.4 * Math.sin(w), 2 + 0.6 * Math.sin(w * 2)); o.scale.setScalar(v) }} />
    </group>
    <group scale={sima ? 0.62 : 0.74} position={sima ? [0.2, -1.35, 0.3] : [0.75, -1.75, 0.3]}><Bodkedja fra={sima ? [0.25, -0.1, 0] : [0.35, -0.15, 0]} til={sima ? [1.5, -0.7, 0] : [1.95, -0.6, 0]} kjarni={sima ? [1.6, -1.55, -0.6] : [3.1, -0.75, -0.5]} n={sima ? 3 : 4} virk={() => V.current} /></group>
    <Merki position={sima ? [-1.95, 2.05, 0.4] : [-3.05, 2.95, 0.6]} texti="HER2" flokkur="" /><Merki position={lyf ? (sima ? [1.05, 2.0, 0.3] : [2, 1.5, 0.4]) : sima ? [-0.1, 2.05, 0.3] : [0.05, 2.95, 0]} texti={st === 2 ? 'HER3 losnar frá' : 'HER3'} flokkur={st === 2 ? 'fremst' : ''} />
    {lyf && <Merki position={sima ? [-0.9, 2.6, 0.4] : [-1.6, 3.2, 0.3]} texti="Trastúzúmab" flokkur="fremst" />}
    {!sima && <Merki position={[-1.45, -1.5, 0.3]} texti="Inni í frumunni" flokkur="daufur" />}
    <Merki position={sima ? [1.1, -3.1, 0.5] : [3.05, -1.15, 0.6]} texti={lyf ? 'Boðin dofna' : 'Skiptu þér!'} flokkur="fremst" />
  </group>
}

/* ---------- Drápið: halinn á mótefninu er handfang fyrir NK-frumu ---------- */
const HJ: P3 = [MIDJA[0], 5.1, MIDJA[2]], NKY = 7.9, GX = 4.8, LOTA = 11
export function Drapid({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-trastuzumab'), c9 = useNet('mark-rituximab').c9, e = useEfni(), T = useTimi(lyf), nk = useVef({ a: '#8fd86a', b: '#3a6a20', tid: 2.4, hryf: 0.04 }), ga = useVef({ a: '#e07a6a', b: '#6a2430', tid: 2, hryf: 0.02, tvihlida: true }), kn = useVef({ a: '#b85a3a', b: '#5a2414', tid: 3, hryf: 0.03, gljai: 0.6 }), mo = useRef<THREE.Group>(null), up = useRef<THREE.Group>(null), po = useRef<THREE.Group>(null), fr = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0), N = useRef(0)
  const lota = () => (T.current < 4 ? -1 : (T.current - 4) % LOTA)
  useFrame(({ clock }) => {
    const t = T.current, c = clock.elapsedTime, u = lyf ? mjuk(0.2, 1.9, t) : 0; N.current = lyf ? mjuk(1.8, 3.8, t) : lerp(N.current, 0, 0.05)
    if (mo.current) { mo.current.visible = lyf; mo.current.position.set(0, 4.5 * (1 - u), 0); mo.current.scale.setScalar(Math.max(0.001, Math.min(1, u * 3))) }
    up.current?.position.set(0, 1.7 * (1 - N.current) + 0.05 * Math.sin(c * 1.1), 0)
    if (fr.current) fr.current.position.set(HJ[0] + 1.1 * (1 - N.current), HJ[1], HJ[2])
    const l = lota(), p = lyf && l > 0 ? mjuk(3.4, 4.8, l) * (1 - mjuk(10, 10.9, l)) : 0; if (po.current) { po.current.scale.setScalar(Math.max(0.001, 0.36 * p)); po.current.visible = p > 0.01 }
    const n = !lyf ? 0 : t < 3.8 ? 1 : l < 3.6 ? 2 : 3; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const S = sima ? 0.275 : 0.4, dx = sima ? 0.6 : 1
  return <group position={sima ? [0.85, 0.05, 0] : [1.65, -1.85, 0]} scale={S}><group position={[0, 0, -1.5]}>
    <Himna w={sima ? 22 : 27} y={-1.15} gat={(x, z) => (Math.hypot(x, z + 0.2) < 0.55) || Math.hypot(x - GX * dx, z + 0.5) < 1.5} />
    <group rotation={[0, TH, 0]}><mesh geometry={g.her2} material={e.h2} raycast={() => null} /></group><group position={HINN} rotation={[0, TH + Math.PI, 0]}><mesh geometry={g.her2} material={e.h2} raycast={() => null} /></group>
    <group ref={mo}><Motefni g={g} e={e} hjor={HJ} hali={[0, -0.75, Math.PI / 2]} /></group>
    <group ref={up}>
      <Himna w={sima ? 22 : 27} y={NKY + 1.05} />
      <group ref={fr} position={HJ}><group rotation={[0, -0.75, Math.PI / 2]}><mesh geometry={g.fcr} material={nk} raycast={() => null} /><mesh position={[4, -0.58, -1.04]} rotation={[0, 0, Math.PI / 2]} material={nk} raycast={() => null}><capsuleGeometry args={[0.28, 2.6, 10, 20]} /></mesh></group></group>
      {/* Drápskornin opnast og innihaldið fellur á krabbameinsfrumuna */}
      {[0, 1, 2].map((i) => <Korn key={i} i={i} efni={kn} lota={() => (lyf ? lota() : -1)} dx={dx} />)}
    </group>
    <group ref={po} position={[GX * dx, 0.2, -0.4]}><mesh geometry={c9} material={ga} raycast={() => null} /></group>
    <Agnir n={46} litur="#ff7a4a" ljos={0.7} r={0.17} f={(i, _t, o) => { const l = lyf ? lota() : -1, a = 1.6 + slembi(i, 1677) * 4.8, u = (l - a) / 3; if (u <= 0 || u >= 1) return false; const x = GX * dx + (slembi(i, 1678) - 0.5) * 3 * (1 - 0.75 * mjuk(0.3, 0.75, u)); o.position.set(x, lerp(NKY + 0.2, -4, u), -0.3 + (slembi(i, 1679) - 0.5) * 0.9); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={sima ? [-3.2, -2.9, 0] : [3.6, -2.9, 0]} texti="Krabbameinsfruma" flokkur="daufur" /><Merki position={sima ? [-5.4, NKY + 2.7, 0] : [-5.4, NKY + 2.7, 0]} texti="NK-fruma" flokkur="" />
    {lyf ? st < 3 && <Merki position={[HJ[0] + (st === 2 ? 0.4 : -0.6), HJ[1] + (st === 2 ? 1.9 : -2), 2.5]} hlid={sima ? (st === 2 ? 20 : 0) : -90} texti={st === 2 ? 'Viðtakinn grípur halann' : 'Mótefnið sest á HER2'} flokkur={sima && st !== 2 ? 'fremst' : 'lina fremst'} /> : <Merki position={[HJ[0], HJ[1] - 1, 2]} texti="Ekkert til að grípa í" flokkur="fremst" />}
    {st === 3 && <Merki position={[GX * dx - (sima ? 0.6 : 0), 3.3, 1]} texti="Perforín gerir gat" flokkur="fremst" />}
  </group></group>
}
function Korn({ i, efni, lota, dx }: { i: number; efni: THREE.Material; lota: () => number; dx: number }) {
  const r = useRef<THREE.Mesh>(null), x = (GX + [0, -1.7, 1.5][i]) * dx, y0 = NKY + [3.6, 3.9, 3.8][i]
  useFrame(({ clock }) => { const o = r.current, l = lota(); if (!o) return; const s = i * 0.8, u = mjuk(0.2 + s, 1.7 + s, l), v = mjuk(1.7 + s, 2.6 + s, l), n = mjuk(9.2, 10.8, l); o.position.set(x, lerp(y0, NKY + 2.2, u * (1 - n)) + 0.07 * Math.sin(clock.elapsedTime + i), -0.5); o.scale.setScalar(Math.max(0.05, 1 - 0.95 * v * (1 - n))) })
  return <mesh ref={r} position={[x, y0, -0.5]} material={efni} raycast={() => null}><sphereGeometry args={[0.72, 28, 20]} /></mesh>
}

/* ---------- Meinið ---------- */
export const Meinid = ({ lyf }: Senueigindi) => <Gangur s={1} stig={lyf ? 7 : 3} />
/** HERA: tíu ár án meins og tólf ára lifun, með og án lyfs í eitt ár. */
export function Lifun() {
  const X = (n: number) => 40 + n * 2.05, R: [string, number, number][] = [['Lausar við mein eftir 10 ár', 63, 69], ['Á lífi eftir 12 ár', 73, 79]]
  return <svg viewBox="0 0 340 150" className="ferilgraf" role="img" aria-label="Af hverjum 100. Lausar við mein eftir 10 ár: 63 án lyfs og 69 með lyfi. Á lífi eftir 12 ár: 73 án lyfs og 79 með lyfi.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Af hverjum 100 konum</text>
    {R.map(([t, a, b], i) => { const y = 38 + i * 58; return <g key={t}><text x="14" y={y - 5}>{t}</text>{([[a, '#9aa4b8', 'án lyfs'], [b, LYF, 'með lyfi']] as [number, string, string][]).map(([v, c, m], j) => <g key={m}><rect x="14" y={y + j * 18} width={X(v) - 40} height="13" rx="6" fill={c} /><text x={X(v) - 18} y={y + 11 + j * 18} style={{ fill: c }}>{v} {m}</text></g>)}</g> })}
  </svg>
}

/* ---------- Hjartað: HER2 ver hjartavöðvafrumurnar ---------- */
export function Hjartad({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('hjarta'), p = useNet('mark-trastuzumab'), e = useEfni(), L = useMjukt(lyf ? 1 : 0, 0.6), s = useRef({ sl: 0, ga: 0 }), t = useRef(0), vid = useRef<THREE.Group>(null), mo = useRef<THREE.Group>(null), nr = useRef<THREE.Mesh>(null), her4 = useVef({ a: '#7fd8a0', b: '#2a6a48', tid: 2.4, hryf: 0.04 }), gul = useVef({ a: '#ffd24a', b: '#a8741a', tid: 3, hryf: 0.03 })
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const T = t.current, q = T % 0.95, l = L.current
    s.current.sl = lerp(0.1, 0.05, l) * (mjuk(0.12, 0.26, q) - mjuk(0.36, 0.56, q)) - 0.05 * l; s.current.ga = 0.05 * (mjuk(0, 0.08, q) - mjuk(0.12, 0.24, q))
    if (vid.current) vid.current.position.set(1.6 * l, 0, 0); if (mo.current) { mo.current.visible = l > 0.03; mo.current.position.set(-3 * (1 - l), 2.4 * (1 - l), 0); mo.current.scale.setScalar(Math.max(0.001, Math.min(1, l * 2))) }
    nr.current?.position.set(1.5 * l, 0.05 * Math.sin(T) + 0.9 * l, 0.5 * l)
  })
  const V: P3 = sima ? [0.5, -4.3, 0.6] : [3.15, -0.6, 0.6]
  return <group position={sima ? [0, 1.6, 0] : [0.55, 0, 0]} scale={sima ? 0.62 : 0.86}>
    <group rotation={[0.05, -0.1, 0]} position={sima ? [0.1, 0.75, 0] : [0, 0, 0]}><group scale={HK * (sima ? 0.86 : 1)}>{Object.keys(HJH).filter((n) => g[n] && !/^lungna.*aedar/.test(n)).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group></group>
    {/* Himna hjartavöðvafrumu, stækkuð */}
    <group position={V} scale={sima ? 0.33 : 0.34}>
      <Fitulag w={sima ? 13 : 13} d={3.6} y={-1.15} k={1.45} gat={(x, z) => Math.hypot(x, z + 0.2) < 0.55} />
      <group rotation={[0, TH, 0]}><mesh geometry={p.her2} material={e.h2} raycast={() => null} /></group>
      <group ref={vid}><group rotation={[0, TH, 0]}><mesh geometry={p.her3} material={her4} raycast={() => null} /><mesh ref={nr} geometry={p.nrg} material={gul} raycast={() => null} /></group></group>
      <group ref={mo}><group rotation={[0, TH, 0]}><mesh geometry={p.fab} material={e.m} raycast={() => null} /></group></group>
    </group>
    <Merki position={[V[0] + (lyf ? (sima ? -0.6 : -0.35) : 0.85), V[1] + (sima ? 2.6 : 2.7), 1]} texti="HER2" flokkur="" /><Merki position={[V[0] + (lyf ? 1.2 : sima ? -0.6 : -0.35), V[1] + (sima ? 2.4 : 2.45), 1]} texti="HER4" flokkur="" />
    <Merki position={[V[0], V[1] - (sima ? 1 : 1.1), 1]} texti={lyf ? 'Verndarboðin dofna' : 'Verndarboð'} flokkur="fremst" />
    <Merki position={sima ? [-1.5, 3, 0.8] : [-2.1, 2.7, 0.8]} texti={lyf ? 'Slagkrafturinn minnkar' : 'Fullur slagkraftur'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
