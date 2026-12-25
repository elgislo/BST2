import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import GOGN from '../../data/mork/finasterid.json'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Hvekkur } from '../../sjukdomar/vefir/blodruhals'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { renna } from './sameiginlegt/renna'

const LYF = '#5fe0b0', TES = '#8fc0ff', DHT = '#ff9a3a', NADP = '#b48cf0', ENS = '#c08a94', VIDT = '#c878b8'
const D = GOGN as unknown as { fin: Sameind; nadp: Sameind; tes: Sameind; dht: Sameind; himna: [number, number]; staedi: P3; tengi: P3[] }
const midja = (m: Sameind): P3 => [1, 2, 3].map((k) => m.a.reduce((s, a) => s + (a[k] as number), 0) / m.a.length) as P3
const faera = (m: Sameind, c: P3): Sameind => ({ ...m, a: m.a.map((a) => [a[0], a[1] - c[0], a[2] - c[1], a[3] - c[2]]) }) as Sameind
const MT = midja(D.tes), MF = midja(D.fin), T0 = faera(D.tes, MT), D0 = faera(D.dht, midja(D.dht)), F0 = faera(D.fin, MF), H0 = D.staedi

/* ---------- Ensímið: 5-alfa-redúktasi 2 í himnunni. Vetni fer af NADPH yfir á sterann. ---------- */
const HR = 8
/** Vetnið lendir á C5 í testósteróni. */
const H1: P3 = [D.tes.a[4][1], D.tes.a[4][2], D.tes.a[4][3]] as P3
export function Ensimid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-finasterid'), T = useTimi(lyf), e = useVef({ a: ENS, b: '#6a3040', tid: 2.4, hryf: 0.03 })
  const inn = useRef<THREE.Group>(null), ut = useRef<THREE.Group>(null), fin = useRef<THREE.Group>(null), nad = useRef<THREE.Group>(null), h = useRef<THREE.Mesh>(null), [st, setSt] = useState(0), sid = useRef(0)
  const vetni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff2a0', emissive: '#ffd84a', emissiveIntensity: 1.1, roughness: 0.4 }), [])
  const X0 = sima ? -2.3 : -3.4, X1 = sima ? 2.3 : 3.2
  useFrame(() => {
    const t = T.current, q = t % HR, k = (r: THREE.Group | null, x: number, y: number, z: number, s: number, v: number) => { if (!r) return; r.position.set(x, y, z); r.rotation.set(v * 0.6, v, v * 1.4); r.scale.setScalar(Math.max(0.001, s)) }
    if (lyf) {
      const u = mjuk(0.2, 2.2, t), f = 0.52 * mjuk(0.4, 2.2, q) * (1 - mjuk(2.8, 5.4, q))
      k(fin.current, lerp(X0, MF[0], u), lerp(0.4, MF[1], u), lerp(2.2, MF[2], mjuk(1, 2.2, t)), Math.min(1, t * 2), 1 - u)
      k(inn.current, lerp(X0, MT[0], f), lerp(0.9, MT[1], f), 1.9, t < 3.4 ? 0 : Math.min(1, q * 2) * (1 - mjuk(5, 5.6, q)), 0.9 - f); k(ut.current, 0, 0, 0, 0, 0)
      nad.current?.position.set(0, 0, 0)
    } else {
      const u = mjuk(0.2, 2, q), v = mjuk(4, 6.2, q), breytt = q > 3.3; k(fin.current, 0, 0, 0, 0, 0)
      k(inn.current, lerp(X0, MT[0], u), lerp(0.4, MT[1], u), lerp(2, MT[2], mjuk(0.8, 2, q)), breytt ? 0 : Math.min(1, q * 2.5), 1 - u)
      k(ut.current, lerp(MT[0], X1, v), lerp(MT[1], 0.3, v), lerp(MT[2], 2, mjuk(4, 5.2, q)), breytt ? 1 - mjuk(6.1, 6.7, q) : 0, v)
      const n = mjuk(4.4, 5.8, q) * (1 - mjuk(6.6, 7.8, q)); nad.current?.position.set(0.4 * n, -2.4 * n, 0.6 * n)
    }
    // Vetnið stekkur af NADPH á sterann eða lyfið
    if (h.current) { const w = lyf ? mjuk(2.7, 3.3, t) : mjuk(2.7, 3.3, q), s = lyf ? 1 - mjuk(4.2, 5, t) : 1 - mjuk(3.8, 4.1, q); h.current.position.set(lerp(H0[0], H1[0], w), lerp(H0[1], H1[1], w), lerp(H0[2], H1[2], w) + 0.32 * Math.sin(w * Math.PI) + 0.08); h.current.scale.setScalar(Math.max(0.001, s * (1 + 0.8 * Math.sin(w * Math.PI)))) }
    const n = lyf ? (t < 3.3 ? 0 : 1) : q < 2.6 ? 0 : q < 4 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  return <group position={sima ? [0.1, 1.25, 0] : [1, 0.35, 0]} rotation={[0.06, sima ? -0.1 : -0.16, 0]} scale={sima ? 0.52 : 0.98}>
    <Fitulag w={sima ? 6.4 : 9} d={1.6} k={1.5} gat={(x, z) => Math.abs(x) < 1.45 && z > -1.5} />
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f2d4d8" />
    <group ref={nad}><Lyfjasameind m={D.nadp} r={0.07} kol={NADP} /></group>
    <group ref={inn}><Lyfjasameind m={T0} r={0.085} kol={TES} /></group><group ref={ut}><Lyfjasameind m={D0} r={0.085} kol={DHT} /></group><group ref={fin}><Lyfjasameind m={F0} r={0.085} kol={LYF} /></group>
    <mesh ref={h} material={vetni} raycast={() => null}><sphereGeometry args={[0.11, 20, 14]} /></mesh>
    <Merki position={sima ? [1.1, -2.35, 0.8] : [0.75, 1.1, 0.6]} hlid={sima ? 0 : 110} texti="5-alfa-redúktasi" flokkur={sima ? '' : 'lina'} />
    <Merki position={lyf ? [MF[0], MF[1] - 0.1, 0.9] : [MT[0], MT[1] - 0.1, 0.9]} hlid={sima ? 30 : 160} texti={lyf ? (st ? 'Lyfið festist við NADP' : 'Fínasteríð') : st === 0 ? 'Testósterón' : st === 1 ? 'Vetni bætist við' : 'DHT verður til'} flokkur="lina fremst" />
    <Merki position={sima ? [-1.5, -1.9, 0.6] : [-0.42, -1.36, 0.5]} hlid={sima ? 0 : -130} texti={lyf && st ? 'NADP' : 'NADPH'} flokkur={sima ? 'daufur' : 'lina daufur'} />
    {!sima && <Merki position={[-3.6, -1.2, 0]} texti="Himna í frumunni" flokkur="daufur" />}
  </group>
}

/* ---------- Fruman: testósterón verður að DHT sem kveikir á genum í kjarnanum ---------- */
const KJ: P3 = [1.35, 0.1, -0.7], RE = 1.72, NAG = 64, ENZ = 7
const enz = (i: number): P3 => { const w = Math.PI * (0.72 + (0.56 * (i % ENZ)) / (ENZ - 1)); return [KJ[0] + Math.cos(w) * RE, KJ[1] + Math.sin(w) * RE, -0.35] }
const DNAF = (u: number, o: THREE.Vector3) => o.set(KJ[0] - 0.75 + 1.5 * u, KJ[1] + 0.12 * Math.sin(u * 6), 0.42 - 0.9 * (u - 0.5) ** 2)
export function Fruman({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), V = useMjukt(lyf ? 0.12 : 0.88, 0.6), S = useMjukt(lyf ? 0.12 : 1, 0.35), L = useMjukt(lyf ? 1 : 0, 0.8), net = useVef({ a: '#8f6fb8', b: '#4f3a78', tid: 4, hryf: 0.02, gljai: 0.4, tvihlida: true })
  const kj = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7a55b0', roughness: 0.45, clearcoat: 0.4, transparent: true, opacity: 0.55, depthWrite: false }), []), bond = useMemo(() => [1.35, 1.72, 2.05].map((r) => { const s = new THREE.Shape(); const a0 = Math.PI * 0.68, a1 = Math.PI * 1.32; s.absarc(0, 0, r + 0.06, a0, a1, false); s.absarc(0, 0, r - 0.06, a1, a0, true); return new THREE.ExtrudeGeometry(s, { depth: 0.95, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 30 }) }), [])
  const breytist = (i: number) => slembi(i, 1636) < V.current
  /** Leið hverrar sameindar: utan úr blóði að ensími og áfram inn í kjarna. Ef ensímið er stíflað fer hún aftur út. */
  const leid = (i: number, t: number, o: THREE.Object3D) => {
    const u = (slembi(i, 1637) + t * 0.075) % 1, E = enz(i), y0 = -1.7 + 3.4 * slembi(i, 1638), a = mjuk(0, 0.46, u), f = breytist(i)
    if (f || u < 0.46) { const b = mjuk(0.52, 0.86, u), w = slembi(i, 1639) * 1.5 - 0.75; o.position.set(lerp(lerp(-4, E[0] - 0.28, a), KJ[0] + w, b), lerp(lerp(y0, E[1], a), KJ[1] + 0.12 * Math.sin((w / 1.5 + 0.5) * 6) + 0.2, b), lerp(lerp(0.3, 0.55, a), 0.62, b)) }
    else { const b = mjuk(0.46, 1, u); o.position.set(lerp(E[0] - 0.28, -4, b), lerp(E[1], -y0, b), 0.55) }
    o.position.y += 0.05 * Math.sin(t * 2 + i); o.rotation.set(t + i, t * 0.7, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 8)); return u
  }
  return <group position={sima ? [0.2, 1.1, 0] : [1.05, 0, 0]} rotation={[0.05, -0.14, 0]} scale={sima ? 0.46 : 0.94}>
    <OpinFruma w={6.6} h={4.7} d={2} a="#7a4a58" b="#40222e" himna="#d8a08c" />
    <mesh position={KJ} material={kj} renderOrder={3} raycast={() => null}><sphereGeometry args={[1.12, 48, 32]} /></mesh>
    {bond.map((g, i) => <mesh key={i} geometry={g} material={net} position={[KJ[0], KJ[1], -1.4]} raycast={() => null} />)}
    <Agnir n={ENZ} litur={ENS} ljos={0.1} f={(i, t, o) => { o.position.set(...enz(i)); o.scale.set(1, 1.15, 1).multiplyScalar(1 + 0.03 * Math.sin(t * 2 + i)) }}><icosahedronGeometry args={[0.24, 4]} /></Agnir>
    {/* Lyfið situr í ensímunum */}
    <Agnir n={ENZ} litur={LYF} ljos={0.6} f={(i, _t, o) => { const p = enz(i), k = mjuk(i / 10, i / 10 + 0.4, L.current); if (k < 0.01) return false; o.position.set(p[0] - 0.5 * (1 - k), p[1], p[2] + 0.24); o.rotation.z = 0.6 + i; o.scale.setScalar(k) }}><capsuleGeometry args={[0.075, 0.16, 8, 14]} /></Agnir>
    <Agnir n={NAG} litur={TES} ljos={0.45} f={(i, t, o) => { const u = leid(i, t, o); if (u > 0.47 && breytist(i)) return false }}><octahedronGeometry args={[0.095, 0]} /></Agnir>
    <Agnir n={NAG} litur={DHT} ljos={0.7} f={(i, t, o) => { const u = leid(i, t, o); if (u <= 0.47 || !breytist(i)) return false }}><octahedronGeometry args={[0.105, 0]} /></Agnir>
    <Helix f={DNAF} n={44} litir={['#e0a070', '#f0c49a']} r={0.13} snun={24} k={0.045} />
    {/* Viðtakar á DNA með DHT í sér */}
    <Agnir n={4} litur={VIDT} ljos={0.1} f={(i, t, o) => { const k = mjuk(i * 0.2, i * 0.2 + 0.35, S.current); o.position.set(KJ[0] - 0.55 + i * 0.37, KJ[1] + 0.3 + 0.5 * (1 - k) + 0.02 * Math.sin(t * 2 + i), 0.5); o.scale.set(1, 1.2, 1).multiplyScalar(0.55 + 0.45 * k) }}><icosahedronGeometry args={[0.15, 4]} /></Agnir>
    {/* mRNA ber boð um vöxt út úr kjarnanum */}
    {[0, 1, 2, 3].map((j) => <MRNA key={j} j={j} S={S} />)}
    {!sima && <Merki position={[KJ[0], KJ[1] - 1.15, 0.3]} hlid={60} texti="Kjarni" flokkur="lina daufur" />}
    <Merki position={[-3, 1.75, 0.4]} texti="Testósterón" flokkur="" />
    <Merki position={[KJ[0] - 0.35, KJ[1] + (sima ? 1.1 : 0.75), 0.6]} hlid={sima ? 0 : 60} texti={lyf ? 'Lítið DHT' : 'DHT sest í viðtaka'} flokkur={sima ? 'fremst' : 'lina fremst'} />
    <Merki position={sima ? [-1.4, -1.5, 0] : [enz(5)[0], enz(5)[1], 0]} hlid={sima ? 0 : -60} texti={lyf ? 'Ensímið er stíflað' : '5-alfa-redúktasi'} flokkur={sima ? '' : 'lina'} />
    {!sima && <Merki position={[2.45, -1.7, 0.4]} texti={lyf ? 'Fá boð um vöxt' : 'Boð um vöxt'} flokkur={lyf ? 'daufur' : ''} />}
  </group>
}
function MRNA({ j, S }: { j: number; S: { current: number } }) {
  const g = useRef<THREE.Group>(null), T = useRef(j * 1.9)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const u = (T.current * 0.13) % 1, a = -1.15 + j * 0.45, k = mjuk(j * 0.2, j * 0.2 + 0.3, S.current); g.current?.position.set(KJ[0] + Math.cos(a) * lerp(0.4, 1.9, u), KJ[1] + Math.sin(a) * lerp(0.4, 1.75, u), 0.35); g.current?.scale.setScalar(Math.max(0.001, Math.min(1, u * 6, (1 - u) * 5) * k)) })
  return <group ref={g}><Helix f={(u, o) => o.set(-0.35 + 0.7 * u, 0.09 * Math.sin(u * 9), 0)} n={16} litir={['#ff9a5a', '#ff9a5a']} r={0.08} snun={14} einn k={0.045} /></group>
}

/** Blaðran og blöðruhálskirtillinn úr Sjúkdómum: hnútar án lyfs og minni kirtill með lyfi. */
export const Kirtill = ({ lyf }: Senueigindi) => <Hvekkur s={1} stig={lyf ? 6 : 3} />

/* ---------- Hársekkirnir: hver nýr hárhringur gefur þynnra hár án lyfs ---------- */
const NS = 6, CY = 4.2, SXB = 1.35
const upphaf = (i: number) => 0.62 + 0.3 * slembi(i, 1640), fasi = (i: number) => (i < NS ? 0.35 : 0.95) * slembi(i, 1641)
/** Stærð hársekksins í hárhring c. */
const staerd = (i: number, c: number, lyf: boolean) => (lyf ? Math.min(1, upphaf(i) + 0.045 * Math.min(c, 4)) : Math.max(0.24, upphaf(i) - 0.13 * Math.min(c, 5)))
/** Hárið í hringnum: lengd (0 til 1), hve langt það er losnað (0 til 1) og stærð sekksins. */
const har = (i: number, t: number, lyf: boolean): [number, number, number] => { const q = t / CY + fasi(i), c = Math.floor(q), u = q - c, l = c === 0 ? lerp(0.75, 1, mjuk(0, 0.6, u)) : mjuk(0.02, 0.62, u); return [l, mjuk(0.78, 0.97, u), lerp(staerd(i, c, lyf), staerd(i, c + 1, lyf), mjuk(0.84, 1, u))] }
export function Harin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), R = useRef<(THREE.Group | null)[]>([]), H = useRef<(THREE.Group | null)[]>([]), [c, setC] = useState(1), sid = useRef(1), Q = useMjukt(lyf ? 0.35 : 1, 0.5)
  const veggur = useVef({ a: '#d98a80', b: '#8a4248', tid: 4, hryf: 0.02, gljai: 0.45, tvihlida: true }), hud = useVef({ a: '#e9b596', b: '#c07f68', tid: 3, hryf: 0.02, gljai: 0.35 }), ledur = useVef({ a: '#b06a62', b: '#7a3a40', tid: 2.4, hryf: 0.03, gljai: 0.25 }), fita = useVef({ a: '#d8a850', b: '#a8742c', tid: 5, hryf: 0.05, gljai: 0.4 }), strik = useVef({ a: '#6a4024', b: '#3a2010', tid: 7, hryf: 0.01, gljai: 0.7 }), vort = useVef({ a: '#ff8a9a', b: '#b0405a', tid: 5, hryf: 0.03, gljai: 0.5 })
  const M = useMemo(() => {
    const bugt = (u: number): [number, number] => [0.34 * u * u, 2.1 * u], P: number[] = [], ix: number[] = [], N = 26, K = 12
    for (let j = 0; j <= N; j++) { const u = j / N, [x, y] = bugt(u), r = 0.085 * (1 - 0.72 * mjuk(0.45, 1, u)); for (let k = 0; k <= K; k++) { const w = (k / K) * Math.PI * 2; P.push(x + Math.cos(w) * r, y, Math.sin(w) * r) } }
    for (let j = 0; j < N; j++) for (let k = 0; k < K; k++) { const q = j * (K + 1) + k; ix.push(q, q + K + 1, q + 1, q + 1, q + K + 1, q + K + 2) }
    const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); h.setIndex(ix); h.computeVertexNormals()
    return { h, sekkur: renna((u) => [0, lerp(-2.45, 0.02, u)], (u) => 0.23 + 0.17 * mjuk(0.3, 0.06, u), 0.1), hud: new RoundedBoxGeometry(10, 0.34, 2.4, 6, 0.08), ledur: new THREE.BoxGeometry(10, 2.3, 2.2, 60, 14, 1), fita: new THREE.BoxGeometry(10, 0.7, 2.3, 60, 6, 1) }
  }, [])
  const X = (i: number) => (i - (NS - 1) / 2) * SXB
  useFrame(() => {
    const t = T.current
    for (let i = 0; i < NS; i++) {
      const [l, los, s] = har(i, t, lyf), g = R.current[i], h = H.current[i]
      if (g) g.scale.set(lerp(0.4, 1.05, s), lerp(0.3, 1, s) * (1 - 0.28 * los * (1 - mjuk(0.97, 1, los))), lerp(0.4, 1.05, s))
      if (h) { const d = lerp(0.3, 1, s) * 2.2; h.position.set(X(i) + 0.1 * los, -d + (d + 1.4) * los, 0.02); h.scale.set(lerp(0.28, 1.1, s), Math.max(0.001, (l * lerp(0.1, 1.05, s) * 2.1 + d) / 2.1) * (1 - 0.35 * los), lerp(0.28, 1.1, s)).multiplyScalar(los > 0.98 ? 0.001 : 1 - 0.7 * mjuk(0.7, 1, los)); h.rotation.z = -0.5 * los }
    }
    const n = Math.min(5, 1 + Math.floor(t / CY + 0.17)); if (n !== sid.current) { sid.current = n; setC(n) }
  })
  return <group position={sima ? [0.15, 0.85, 0] : [1.05, -0.05, 0]} rotation={[0.2, -0.2, 0]} scale={sima ? 0.42 : 0.86}>
    <mesh geometry={M.hud} material={hud} position={[0, -0.17, -1.55]} raycast={() => null} /><mesh geometry={M.ledur} material={ledur} position={[0, -1.45, -1.5]} raycast={() => null} /><mesh geometry={M.fita} material={fita} position={[0, -2.95, -1.5]} raycast={() => null} />
    {Array.from({ length: NS }, (_, i) => <group key={i}>
      <group ref={(g) => { R.current[i] = g }} position={[X(i), 0, 0]}><mesh geometry={M.sekkur} material={veggur} raycast={() => null} /><mesh position={[0, -2.4, 0]} scale={[0.36, 0.3, 0.26]} material={veggur} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh><mesh position={[0, -2.36, 0.2]} scale={[0.14, 0.2, 0.12]} material={vort} raycast={() => null}><sphereGeometry args={[1, 24, 16]} /></mesh></group>
      <group ref={(g) => { H.current[i] = g }}><mesh geometry={M.h} material={strik} raycast={() => null} /></group>
    </group>)}
    {/* Hárin fyrir aftan fara eftir sömu reglu */}
    <Eintok n={66} geo={M.h} efni={strik} f={(i, o) => { const [l, los, s] = har(i + 9, T.current, lyf); if (los > 0.98) return false; o.position.set(-4.7 + 9.4 * slembi(i, 1642), 0.8 * los, -0.75 - 1.75 * slembi(i, 1643)); o.rotation.set(0, 0.8 * (slembi(i, 1644) - 0.5), -0.5 * los); const b = lerp(0.28, 1.05, s) * (1 - 0.7 * mjuk(0.7, 1, los)); o.scale.set(b, Math.max(0.001, l * lerp(0.1, 1.05, s)) * (1 - 0.35 * los), b) }} />
    {/* DHT berst að rót hársins */}
    <Agnir n={60} litur={DHT} ljos={0.6} f={(i, t, o) => { if (slembi(i, 1645) > Q.current) return false; const j = i % NS, s = har(j, T.current, lyf)[2], u = (slembi(i, 1646) + t * 0.12) % 1, w = slembi(i, 1647) * 6.283, r = lerp(0.95, 0.12, u); o.position.set(X(j) + Math.cos(w) * r, -2.4 * lerp(0.3, 1, s) + Math.sin(w) * r * 0.6, 0.42); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>
    <Merki position={[X(sima ? 1 : 2) - 0.4, 2.75, 0]} texti={c + '. hárhringur'} flokkur="fremst" />
    <Merki position={[X(4), -1.15, 0.4]} hlid={sima ? 0 : 66} texti={lyf ? 'Hársekkurinn heldur sér' : c < 3 ? 'Hársekkur' : 'Hársekkurinn minnkar'} flokkur={sima ? '' : 'lina'} />
    <Merki position={[X(0) - 0.5, -2.75, 0.5]} hlid={sima ? 0 : -20} texti={lyf ? 'Lítið DHT' : 'DHT'} flokkur="daufur" />
  </group>
}

/** DHT í blöðruhálskirtli eftir sjö daga: hlutfall af því sem mældist með lyfleysu. */
export function DhtMagn() {
  return <svg viewBox="0 0 340 96" className="ferilgraf" role="img" aria-label="DHT í blöðruhálskirtli eftir sjö daga. Lyfleysa 100, fínasteríð 15 eða minna.">
    <text x="14" y="14" style={{ fill: '#fff' }}>DHT í kirtlinum eftir 7 daga</text>
    {([['Lyfleysa', 100, '#9aa4b8', '100'], ['Lyfið', 15, LYF, '15 eða minna']] as [string, number, string, string][]).map(([n, v, l, t], i) => <g key={n}><text x="14" y={40 + i * 30}>{n}</text><rect x="78" y={29 + i * 30} width={v * 1.9} height="14" rx="7" fill={l} /><text x={86 + v * 1.9} y={40 + i * 30} style={{ fill: l }}>{t}</text></g>)}
  </svg>
}
