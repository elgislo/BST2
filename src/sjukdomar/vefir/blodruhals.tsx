import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** st: stærð hnútanna. kl: hve þröng þvagrásin er. ef: þvag sem verður eftir. dht: hormónið sem örvar vöxt. */
const STIG = [
  { st: 0, kl: 0, ef: 0.04, dht: 0.35, merki: 'Þvagrásin er opin' },
  { st: 0.3, kl: 0.25, ef: 0.1, dht: 0.8, merki: 'Hnútar byrja að vaxa' },
  { st: 0.65, kl: 0.6, ef: 0.35, dht: 0.9, merki: 'Þvagrásin þrengist' },
  { st: 1, kl: 0.85, ef: 0.6, dht: 1, merki: 'Blaðran tæmist illa' },
  { st: 1, kl: 1, ef: 1, dht: 1, merki: 'Ekkert kemst út' },
  { st: 1, kl: 0.5, ef: 0.25, dht: 1, merki: 'Vöðvinn slaknar' },
  { st: 0.55, kl: 0.45, ef: 0.22, dht: 0.12, merki: 'Hnútarnir minnka' },
  { st: 0.75, kl: 0.05, ef: 0.06, dht: 0.9, merki: 'Vefur tekinn úr miðjunni' },
]
const HRING = 9, KY = -1.15, NY = 40, NX = 16, HAED = 1.18
/** Útlína þvagblöðrunnar frá hálsi upp á topp. */
const UTL = new THREE.SplineCurve([[0.2, 0], [0.55, 0.22], [1.3, 0.75], [1.72, 1.6], [1.55, 2.5], [0.85, 3.05], [0, 3.18]].map(([x, y]) => new THREE.Vector2(x, y)))
const geisli = (() => { const P = UTL.getPoints(120); return (y: number) => { for (let i = 1; i < P.length; i++) if (y <= P[i].y) return lerp(P[i - 1].x, P[i].x, (y - P[i - 1].y) / Math.max(1e-5, P[i].y - P[i - 1].y)); return 0 } })()
const HNUTAR = Array.from({ length: 18 }, (_, i) => { const m = i % 2 ? 1 : -1, r = Math.floor(i / 2); return { m, y: -0.78 + 0.2 * r + 0.08 * (slembi(i, 1) - 0.5), d: 0.12 + 0.55 * slembi(i, 2), r: 0.75 + 0.6 * slembi(i, 3), z: 0.05 + 0.1 * slembi(i, 4) } })
/** Þvagblaðra og blöðruhálskirtill skorin í tvennt. Blaðran fyllist og reynir að tæma sig aftur og aftur. */
export function Hvekkur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), ST = useMjukt(a.st, 0.5), KL = useMjukt(a.kl, 0.6), EF = useMjukt(a.ef, 0.6), D = useMjukt(a.dht, 0.7), T = useRef(0), h = useRef(0.4), sidast = useRef(NaN), bladra = useRef<THREE.Group>(null), bak = useRef<THREE.Mesh>(null), sidH = useRef(NaN)
  const veggur = useVef({ a: '#dc9484', b: '#a4544c', tid: 4, hryf: 0.04, gljai: 0.4, tvihlida: true }), kirtill = useVef({ a: '#c98a72', b: '#8a4a40', tid: 6, hryf: 0.03, gljai: 0.4, tvihlida: true }), hnutur = useVef({ a: '#f0c8a0', b: '#c08860', tid: 6, hryf: 0.05, gljai: 0.5 }), rasin = useVef({ a: '#e8a898', b: '#b06860', tid: 5, hryf: 0.03, tvihlida: true })
  const thvag = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0cc3a', transparent: true, opacity: 0.62, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const M = useMemo(() => {
    const ut = UTL.getPoints(50), th = 0.17, ytri = ut.map((p, i) => { const t = UTL.getTangent(i / 50); return new THREE.Vector2(Math.max(0, p.x + t.y * th), p.y - t.x * th) }), net = () => { const g = new THREE.BufferGeometry(), ix: number[] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const q = j * (NX + 1) + i; ix.push(q, q + 1, q + NX + 1, q + 1, q + NX + 2, q + NX + 1) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NX + 1) * (NY + 1) * 3), 3)); g.setIndex(ix); return g }
    return { veggur: new THREE.LatheGeometry([...ut, ...ytri.slice().reverse()], 64, Math.PI / 2, Math.PI), flotur: new THREE.ShapeGeometry(new THREE.Shape([...ut, ...ytri.slice().reverse()])), lobar: [net(), net()], vokvi: new THREE.LatheGeometry(Array.from({ length: 31 }, () => new THREE.Vector2()), 48), yfirb: new THREE.CircleGeometry(1, 48), rasin: new THREE.CylinderGeometry(0.17, 0.17, 1.9, 32, 1, true, Math.PI / 2, Math.PI) }
  }, [])
  /** Hálf vídd þvagrásar í kirtlinum og ytri mörk hans. */
  const vidd = (y: number) => lerp(0.17, 0.012, KL.current * (0.75 + 0.25 * Math.cos(y * 1.6))), staerd = () => 1 + 0.42 * ST.current, ytri = (y: number) => (0.12 + 1.12 * Math.sqrt(Math.max(0, 1 - (y / HAED) ** 2))) * staerd()
  const yf = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current % HRING, f = lerp(0.04, 0.72, EF.current), topp = lerp(0.62, 0.95, EF.current), tm = mjuk(4.6, 4.6 + lerp(2.2, 4.1, KL.current), t); h.current = lerp(f, topp, mjuk(0, 4.2, t)) * (1 - tm) + f * tm
    const sm = mjuk(4.4, 5, t) * (1 - mjuk(8.2, 9, t)); bladra.current?.scale.set(1 - 0.05 * sm + 0.05 * EF.current, 1 - 0.03 * sm + 0.04 * EF.current, 1)
    const Y = 0.1 + h.current * 2.75, L = Y; if (!(Math.abs(L - sidH.current) <= 0.004)) { sidH.current = L; const P = M.vokvi.attributes.position; for (let i = 0; i <= 48; i++) for (let j = 0; j <= 30; j++) { const y = lerp(0.02, Y, j / 30), r = Math.max(0.01, geisli(y) - 0.03), w = (i / 48) * Math.PI * 2; P.setXYZ(i * 31 + j, Math.sin(w) * r, y, Math.cos(w) * r * 0.62) } P.needsUpdate = true; M.vokvi.computeVertexNormals(); if (yf.current) { const r = geisli(Y) - 0.03; yf.current.position.y = Y; yf.current.scale.set(r, r * 0.62, 1) } }
    const k = KL.current + ST.current * 3; if (!(Math.abs(k - sidast.current) <= 0.002)) { sidast.current = k; M.lobar.forEach((g, n) => { const m = n ? 1 : -1, P = g.attributes.position; for (let j = 0; j <= NY; j++) { const y = lerp(-HAED, HAED, j / NY), i0 = vidd(y), i1 = Math.max(i0 + 0.01, ytri(y)); for (let i = 0; i <= NX; i++) { const u = i / NX; P.setXYZ(j * (NX + 1) + i, m * lerp(i0, i1, u), y, 0.06 * Math.sin(Math.PI * u)) } } P.needsUpdate = true; g.computeVertexNormals() }) }
    bak.current?.scale.set(1.22 * staerd(), HAED, 0.95 * staerd())
  })
  const streymir = () => { const t = T.current % HRING; return mjuk(4.5, 4.9, t) * (1 - mjuk(4.6 + lerp(2.2, 4.1, KL.current), 5 + lerp(2.2, 4.1, KL.current), t)) * (1 - mjuk(0.93, 1, KL.current)) }
  return <group position={sima ? [0.15, 0.72, 0] : [0.9, -0.15, 0]} rotation={[0.06, -0.16, 0]} scale={sima ? 0.54 : 1.02}>
    <group ref={bladra} position={[0, KY + 1.12, 0]}>
      <mesh geometry={M.veggur} material={veggur} raycast={() => null} />{[1, -1].map((m) => <mesh key={m} geometry={M.flotur} material={veggur} scale={[m, 1, 1]} raycast={() => null} />)}
      <mesh geometry={M.vokvi} material={thvag} renderOrder={4} frustumCulled={false} raycast={() => null} /><mesh ref={yf} geometry={M.yfirb} material={thvag} rotation={[-Math.PI / 2, 0, 0]} renderOrder={5} frustumCulled={false} raycast={() => null} />
    </group>
    {/* Blöðruhálskirtillinn umlykur þvagrásina */}
    <group position={[0, KY, 0]}>
      <mesh ref={bak} material={kirtill} raycast={() => null}><sphereGeometry args={[1, 56, 36, Math.PI, Math.PI]} /></mesh>
      {M.lobar.map((g, i) => <mesh key={i} geometry={g} material={kirtill} frustumCulled={false} raycast={() => null} />)}
      <Blodrur n={HNUTAR.length} e={hnutur} f={(i, t, o) => { const q = HNUTAR[i], k = mjuk(slembi(i, 5) * 0.55, slembi(i, 5) * 0.55 + 0.45, ST.current), R = 0.24 * q.r * 1.32 * k; o.position.set(q.m * (vidd(q.y) + R * 0.92 + q.d * staerd() * 0.62), q.y * 1.02, q.z); o.scale.set(1.32, 1.25, 0.85).multiplyScalar(Math.max(0.001, q.r * k * (1 + 0.012 * Math.sin(t * 1.5 + i)))) }} />
      {/* DHT berst að og örvar vöxtinn */}
      <Agnir n={56} litur="#ff9a3a" ljos={0.75} f={(i, t, o) => { if (slembi(i, 6) > D.current) return false; const m = i % 2 ? 1 : -1, u = (slembi(i, 7) + t * 0.13) % 1, q = HNUTAR[(i * 5) % 18], yy = q.y; o.position.set(m * lerp(2.9, 0.4 + q.d * 0.6, mjuk(0, 1, u)), yy + 0.5 * Math.sin(u * 3.1 + i) * (1 - u), 0.42); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    </group>
    <mesh geometry={M.rasin} material={rasin} position={[0, KY - HAED - 0.9, 0]} raycast={() => null} />
    {/* Bunan */}
    <Agnir n={80} litur="#ffe05a" ljos={0.6} f={(i, t, o) => { const b = streymir(); if (slembi(i, 8) > b * lerp(1, 0.28, KL.current)) return false; const u = (slembi(i, 9) + t * lerp(0.75, 0.4, KL.current)) % 1, y = lerp(KY + 1.35, KY - HAED - 1.8, u), w = Math.abs(y - KY) < HAED ? vidd(y - KY) : 0.13; o.position.set((slembi(i, 10) * 2 - 1) * w * 0.75, y, 0.14); o.scale.set(1, 1.5, 1).multiplyScalar(Math.min(1, u * 9, (1 - u) * 9) * lerp(1, 0.62, KL.current)) }}><sphereGeometry args={[0.068, 12, 9]} /></Agnir>
    <Merki position={[a.st > 0.5 ? 1.35 : 1, KY + 0.15, 0.4]} hlid={sima ? 0 : 60} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    <Merki position={[-1.4, 2.2, 0.2]} hlid={sima ? 0 : -46} texti="Þvagblaðra" flokkur={sima ? 'daufur' : 'lina daufur'} />
    {!sima && <><Merki position={[-1.15, KY - 0.35, 0.3]} hlid={-46} texti="Blöðruhálskirtill" flokkur="lina daufur" />{a.ef > 0.3 && <Merki position={[1.45, 1.1, 0.4]} hlid={60} texti="Þvag verður eftir" flokkur="lina" />}</>}
  </group>
}
