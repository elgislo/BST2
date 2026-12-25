import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** sol: útfjólublátt ljós. d: hlutfall deyjandi frumna. dna: laust kjarnaefni. ab: mótefni. fl: flækjur í æðavegg. hv: hvít blóðkorn. */
const STIG = [
  { sol: 0, d: 0.12, dna: 0.1, ab: 0, fl: 0, hv: 0.15, merki: 'Átfruma hreinsar leifar' },
  { sol: 1, d: 0.6, dna: 0.6, ab: 0.1, fl: 0, hv: 0.15, merki: 'DNA losnar úr frumum' },
  { sol: 0.5, d: 0.6, dna: 0.9, ab: 0.9, fl: 0.3, hv: 0.3, merki: 'Mótefni grípa DNA' },
  { sol: 0.3, d: 0.6, dna: 1, ab: 1, fl: 1, hv: 1, merki: 'Flækjur sitja í veggnum' },
  { sol: 0, d: 0.2, dna: 0.25, ab: 0.35, fl: 0.25, hv: 0.3, merki: 'Bólgan sest' },
]
const NX = 13, NR = 2, NF = NX * NR, YF = 2.35, R0 = 0.98, YA = -1.35, UPP = new THREE.Vector3(0, 1, 0)
const fx = (i: number) => ((i % NX) - 6) * 0.98 + (Math.floor(i / NX) % 2) * 0.45, fy = (i: number) => YF - Math.floor(i / NX) * 1.02
const HEIL = new THREE.Color('#e39a86'), DAUD = new THREE.Color('#7a5068')
/** Flækjurnar sitja á fóðri æðarinnar, þéttast um miðjuna. */
const FL = Array.from({ length: 26 }, (_, i) => ({ x: lerp(-4.9, 4.9, (i + 0.5) / 26) + (slembi(i, 1) - 0.5) * 0.3, k: 0.08 + 0.84 * slembi(i, 2), m: slembi(i, 3) }))
/** Húðfrumur í sól efst og lítil æð undir. Mótefni og DNA flækjast saman og festast í æðaveggnum. */
export function Fellingar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bl = useNet('blodfrumur')
  const L = useMjukt(a.sol, 0.8), D = useMjukt(a.d, 0.5), N = useMjukt(a.dna, 0.6), A = useMjukt(a.ab, 0.6), F = useMjukt(a.fl, 0.5), H = useMjukt(a.hv, 0.6), T = useRef(0)
  const veggur = useVef({ a: '#c86a5c', b: '#843834', tid: 4, hryf: 0.03, gljai: 0.4, tvihlida: true }), fodur = useVef({ a: '#f0b0a0', b: '#c87468', tid: 3, hryf: 0.02, gljai: 0.8, tvihlida: true })
  const fruma = useMemo(() => new RoundedBoxGeometry(0.94, 0.94, 0.9, 5, 0.24), [])
  const y = useMemo(() => { const c = (x: number, h: number, w: number) => new THREE.CapsuleGeometry(0.036, 0.2, 6, 10).rotateZ(w).translate(x, h, 0); return mergeGeometries([c(0, 0.1, 0), c(-0.08, -0.12, -0.6), c(0.08, -0.12, 0.6)]) }, [])
  /** Stuttur bútur af tvöfaldri helix með þrepum. */
  const helix = useMemo(() => { const p = (f: number) => new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => new THREE.Vector3(Math.cos(i * 0.75 + f) * 0.1, (i / 12 - 0.5) * 0.62, Math.sin(i * 0.75 + f) * 0.1))); const q = [p(0), p(Math.PI * 0.85)], thr = Array.from({ length: 9 }, (_, i) => { const u = (i + 0.5) / 9, b = q[0].getPoint(u), c = q[1].getPoint(u), v = c.clone().sub(b); return new THREE.CylinderGeometry(0.014, 0.014, v.length(), 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UPP, v.clone().normalize())).translate((b.x + c.x) / 2, (b.y + c.y) / 2, (b.z + c.z) / 2) }); return mergeGeometries([...q.map((c) => new THREE.TubeGeometry(c, 40, 0.032, 8)), ...thr]) }, [])
  const geislar = useMemo(() => new THREE.MeshBasicMaterial({ color: '#b08aff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); geislar.opacity = 0.11 * L.current * (0.85 + 0.15 * Math.sin(T.current * 2)) })
  const daud = (i: number) => mjuk(slembi(i, 4), slembi(i, 4) + 0.08, D.current * 1.05)
  /** Æðin þrengist og veggurinn þykknar þar sem flækjurnar sitja. */
  const inn = (x: number) => R0 * (1 - 0.32 * F.current * Math.exp(-((x / 3.4) ** 2)) * (0.8 + 0.2 * Math.sin(x * 5))), X = (u: number) => lerp(-6.4, 6.4, u)
  const l = () => F.current
  const flaekja = (i: number, o: THREE.Object3D) => { const q = FL[i], k = mjuk(q.m * 0.7, q.m * 0.7 + 0.3, F.current * 1.02); if (k < 0.03) return 0; const p = iPipu(q.x, BOGI(q.k), inn(q.x) - 0.1); o.position.set(p[0], p[1], p[2] + 0.1); return k }
  return <group position={sima ? [0.1, 1, 0] : [0.8, 0.35, 0]} scale={sima ? 0.5 : 0.92}>
    {[-3.2, -1, 1.2, 3.4].map((x) => <mesh key={x} material={geislar} position={[x + 0.7, 3.7, 0.5]} rotation={[0, 0, -0.22]} raycast={() => null}><planeGeometry args={[0.75, 3]} /></mesh>)}
    {/* Húðfrumur. Þær sem deyja dökkna og skreppa saman */}
    <Agnir n={NF} litur="#fff" lita={(i, c) => { c.copy(HEIL).lerp(DAUD, daud(i)) }} f={(i, t, o) => { const d = daud(i); o.position.set(fx(i), fy(i), 0); o.rotation.z = d * 0.25 * Math.sin(i); o.scale.setScalar(lerp(1, 0.74, d) * (1 + 0.01 * Math.sin(t + i))) }}><primitive object={fruma} attach="geometry" /></Agnir>
    <Agnir n={NF} litur="#5a2f6e" ljos={0.05} f={(i, _t, o) => { const d = daud(i); o.position.set(fx(i), fy(i), 0.42); o.scale.set(0.24, 0.24, 0.09).multiplyScalar(lerp(1, 0.55, d)) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
    {/* Kjarnaefni losnar og berst niður í æðina */}
    <Agnir n={46} litur="#5aa8ff" ljos={0.4} f={(i, t, o) => { if (slembi(i, 5) > N.current) return false; const j = Math.floor(slembi(i, 6) * NF); if (daud(j) < 0.4) return false; const u = (slembi(i, 7) + t * 0.055) % 1, x = fx(j); if (u < 0.5) o.position.set(x, lerp(fy(j), YA + 0.5, mjuk(0, 1, u * 2)), 0.65); else o.position.set(x + (u - 0.5) * 7, YA + 0.5 * Math.cos(u * 9 + i), 0.45); o.rotation.set(t * 0.5 + i, i, t * 0.3 + i); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }}><primitive object={helix} attach="geometry" /></Agnir>
    {/* Æðin skorin að framan */}
    <group position={[0, YA, 0]}>
      <Lag x0={-6.4} x1={6.4} n={120} inn={(u) => inn(X(u))} ut={(u) => inn(X(u)) + 0.13} efni={fodur} lykill={l} /><Lag x0={-6.4} x1={6.4} n={120} inn={(u) => inn(X(u)) + 0.13} ut={() => R0 + 0.36} efni={veggur} lykill={l} />
      <Agnir n={44} litur="#d23a3e" ljos={0.06} f={(i, t, o) => { const u = (slembi(i, 8) + t * lerp(0.05, 0.03, F.current)) % 1, x = X(u), p = iPipu(x, BOGI(0.1 + 0.8 * slembi(i, 9)), Math.max(0.02, inn(x) - 0.36) * Math.sqrt(slembi(i, 10))); o.position.set(p[0], p[1], p[2] + 0.05); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.21) }}><primitive object={bl.raudkorn_ein} attach="geometry" /></Agnir>
      <Agnir n={52} litur="#a8e87a" ljos={0.4} f={(i, t, o) => { if (slembi(i, 11) > A.current) return false; const u = (slembi(i, 12) + t * 0.035) % 1, x = X(u), p = iPipu(x, BOGI(0.08 + 0.84 * slembi(i, 13)), Math.max(0.03, inn(x) - 0.25) * Math.sqrt(slembi(i, 14))); o.position.set(p[0], p[1], p[2] + 0.35); o.rotation.z = i + 0.5 * Math.sin(t * 0.8 + i) }}><primitive object={y} attach="geometry" /></Agnir>
      {/* Flækjur: DNA með mótefnum allt um kring */}
      <Agnir n={FL.length} litur="#5aa8ff" ljos={0.35} f={(i, _t, o) => { const k = flaekja(i, o); if (!k) return false; o.rotation.set(i, i * 2, i); o.scale.setScalar(k * 0.85) }}><primitive object={helix} attach="geometry" /></Agnir>
      <Agnir n={FL.length * 4} litur="#a8e87a" ljos={0.35} f={(i, t, o) => { const k = flaekja(Math.floor(i / 4), o); if (!k) return false; const w = (i % 4) * 1.57 + i; o.position.x += Math.cos(w) * 0.2; o.position.y += Math.sin(w) * 0.17; o.position.z += 0.08; o.rotation.set(0, 0, w + Math.PI / 2 + 0.08 * Math.sin(t * 2 + i)); o.scale.setScalar(k * 0.8) }}><primitive object={y} attach="geometry" /></Agnir>
      {/* Hvít blóðkorn og átfruma */}
      <Agnir n={15} litur="#e8dcf4" ljos={0.12} f={(i, t, o) => { const k = mjuk(slembi(i, 15) * 0.7, slembi(i, 15) * 0.7 + 0.3, H.current); if (k < 0.03) return false; const x = lerp(-4.8, 4.8, (i + 0.5) / 15) + 0.2 * Math.sin(t * 0.4 + i), p = iPipu(x, BOGI(0.18 + 0.64 * slembi(i, 16)), Math.max(0.05, inn(x) - 0.4)); o.position.set(p[0], p[1], p[2] + 0.45); o.rotation.set(0.2 * t, i, 0); o.scale.setScalar(0.46 * k) }}><primitive object={bl.neutrofill} attach="geometry" /></Agnir>
    </group>
    <Agnir n={3} litur="#f0c8a0" ljos={0.15} f={(i, t, o) => { o.position.set([-2.7, 1, 4.2][i] + 0.35 * Math.sin(t * 0.35 + i * 2), 0.5 + 0.12 * Math.sin(t * 0.6 + i), 0.45); o.rotation.set(0.1 * t, i, 0); o.scale.setScalar(0.62) }}><primitive object={bl.einkirningur} attach="geometry" /></Agnir>
    <Merki position={a.fl >= 0.9 ? [0, YA - 0.75, 0.7] : a.ab > 0.8 ? [-1.5, YA + 0.35, 0.8] : a.d > 0.5 ? [-1.96, 1.05, 0.7] : [-2.7, 0.55, 0.9]} hlid={sima ? 0 : -70} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />{!sima && <Merki position={[3.9, 2.9, 0.5]} texti={a.sol > 0.4 ? 'Húðfrumur í sól' : 'Húðfrumur'} flokkur="daufur" />}<Merki position={[4.3, YA - 0.9, 0.9]} texti="Lítil æð" flokkur="daufur" />
  </group>
}
