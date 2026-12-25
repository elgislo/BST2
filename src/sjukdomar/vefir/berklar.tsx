import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lungnavefur, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** m: stóra átfruman. b: bakteríur. r: stærð hnúðsins. dr: ostkennt drep. ve: bandvefsveggur. ka: kalk. ho: holrými. ut: bakteríur á leið út um loftveginn. inn: bakteríur á leið inn. */
const STIG = [
  { m: 1, b: 0, r: 0, dr: 0, ve: 0, ka: 0, ho: 0, ut: 0, inn: 0, merki: 'Átfruma á verði' },
  { m: 1, b: 0.55, r: 0, dr: 0, ve: 0, ka: 0, ho: 0, ut: 0, inn: 1, merki: 'Bakteríur í átfrumu' },
  { m: 0, b: 0.75, r: 0.86, dr: 0.5, ve: 0.2, ka: 0, ho: 0, ut: 0, inn: 0, merki: 'Ostkennt drep' },
  { m: 0, b: 0.16, r: 0.8, dr: 0.8, ve: 1, ka: 1, ho: 0, ut: 0, inn: 0, merki: 'Bakteríur í dvala' },
  { m: 0, b: 1, r: 1, dr: 1, ve: 0.55, ka: 0.2, ho: 1, ut: 1, inn: 0, merki: 'Holrými' },
  { m: 0, b: 0, r: 0.5, dr: 0.7, ve: 1, ka: 0.8, ho: 0, ut: 0, inn: 0, merki: 'Ör eftir hnúðinn' },
]
const RM = 2.55, NR = 46, NH = 132, C: P3 = [0.9, -0.35, 0.35]
const sud = (w: number, k: number) => 0.055 * Math.sin(w * 3 + k) + 0.035 * Math.sin(w * 7 + k * 2.3) + 0.018 * Math.sin(w * 13 + k)
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
/** Loftvegurinn liggur niður að hnúðnum. Holrýmið opnast út í hann. */
const LOFT = kr([[0.1, 0.35, 0.15], [0.55, 1.5, 0.35], [1.2, 2.6, 0.25], [1.9, 4.3, -0.1]])
/** Frumur í þversniði hnúðsins: stórætur innst og T-frumur yst. */
const FRUMUR = (() => { const u: { r: number; w: number; z: number; T: boolean }[] = []; for (let i = 0; i < 2600 && u.length < 230; i++) { const r = lerp(0.44, 1.02, slembi(i, 1) ** 0.7), w = slembi(i, 2) * 6.283, T = r > 0.8, x = r * Math.cos(w), y = r * Math.sin(w); if (u.every((q) => Math.hypot(q.r * Math.cos(q.w) - x, q.r * Math.sin(q.w) - y) > (T && q.T ? 0.085 : 0.115))) u.push({ r, w, z: slembi(i, 3), T }) } return u })()
const ST = FRUMUR.filter((f) => !f.T), TF = FRUMUR.filter((f) => f.T), RISI = [0.5, 2.1, 3.7, 5.3]
export function Hnudur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), M = useMjukt(a.m, 0.9), B = useMjukt(a.b, 0.7), R = useMjukt(a.r, 0.6), D = useMjukt(a.dr, 0.6), V = useMjukt(a.ve, 0.6), KA = useMjukt(a.ka, 0.6), H = useMjukt(a.ho, 0.55), U = useMjukt(a.ut, 0.8), I = useMjukt(a.inn, 0.9), sid = useRef(NaN), fruma = useRef<THREE.Group>(null), hnudur = useRef<THREE.Mesh>(null)
  const st = useVef({ a: '#f0a888', b: '#b4604c', tid: 4, hryf: 0.05, gljai: 0.5 }), tf = useVef({ a: '#a88af0', b: '#5a3aa4', tid: 5, hryf: 0.04, gljai: 0.5 }), risi = useVef({ a: '#f4b894', b: '#c07058', tid: 3, hryf: 0.05, gljai: 0.5 }), kjarni = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 4, hryf: 0.03, gljai: 0.4 })
  const e = useMemo(() => ({ sneid: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, clearcoat: 0.35, clearcoatRoughness: 0.5, side: THREE.DoubleSide }), atfruma: new THREE.MeshPhysicalMaterial({ color: '#f09a6c', emissive: '#a04a20', emissiveIntensity: 0.25, transparent: true, opacity: 0.72, roughness: 0.25, clearcoat: 0.9, depthWrite: false }), loft: new THREE.MeshPhysicalMaterial({ color: '#f2b0a8', transparent: true, opacity: 0.32, roughness: 0.3, clearcoat: 0.7, side: THREE.DoubleSide, depthWrite: false }) }), [])
  const g = useMemo(() => {
    const g = new THREE.BufferGeometry(), W = NH + 1, ix: number[] = []
    for (let j = 0; j < NR; j++) for (let i = 0; i < NH; i++) { const q = j * W + i; ix.push(q, q + W, q + 1, q + 1, q + W, q + W + 1) }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NR + 1) * W * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((NR + 1) * W * 3), 3)); g.setIndex(ix); return g
  }, [])
  const pipa = useMemo(() => new THREE.TubeGeometry(LOFT, 60, 0.42, 26, false), []), L = useMemo(() => ({ ostur: new THREE.Color('#f0e2b4'), ostur2: new THREE.Color('#c9b070'), vefur: new THREE.Color('#d88474'), ytri: new THREE.Color('#9a4c5a'), hol: new THREE.Color('#7a2a2c'), c: new THREE.Color(), d: new THREE.Color() }), [])
  /** Hæð þversniðsins. r er hlutfall af geislanum. Í miðjunni er ostkennt drep sem verður að holrými. */
  const drep = (w: number) => 0.44 * D.current * (1 + sud(w, 5) * 2)
  const haed = (r: number, w: number) => {
    const k = drep(w), inni = mjuk(k + 0.05, k - 0.05, r), rim = 0.32 * Math.sqrt(Math.max(0, 1 - r ** 4)) - 0.9 * Math.max(0, r - 0.93) / 0.07 * 0.8
    const ost = 0.09 + 0.05 * Math.sin(r * 26 + w * 3) * Math.sin(w * 6 + r * 11) + 0.03 * Math.sin(r * 47 + w * 11), hol = -1.15 * Math.sqrt(Math.max(0, 1 - (r / (k + 0.05)) ** 2)) + 0.05 * Math.sin(w * 9 + r * 20)
    return rim + inni * lerp(ost, hol, H.current)
  }
  useFrame((_, dt) => {
    if (fruma.current) { fruma.current.scale.setScalar(Math.max(0.001, M.current)); fruma.current.rotation.z += dt * 0.06; fruma.current.visible = M.current > 0.02 }
    if (hnudur.current) { hnudur.current.scale.set(RM * R.current, RM * R.current, RM * Math.min(1, R.current * 1.2)); hnudur.current.visible = R.current > 0.02 }
    const l = D.current + H.current * 3; if (Math.abs(l - sid.current) < 0.002) return; sid.current = l
    const P = g.attributes.position.array as Float32Array, K = g.attributes.color.array as Float32Array; let q = 0
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NH; i++) {
      const r = j / NR, w = (i / NH) * 6.28319, f = r * (1 + sud(w, 1)); P[q] = Math.cos(w) * f; P[q + 1] = Math.sin(w) * f; P[q + 2] = haed(r, w)
      const k = drep(w), inni = mjuk(k + 0.04, k - 0.03, r); L.c.copy(L.vefur).lerp(L.ytri, mjuk(0.7, 0.95, r)); L.d.copy(L.ostur).lerp(L.ostur2, 0.5 + 0.5 * Math.sin(r * 31 + w * 5) * Math.sin(w * 8 - r * 14)).lerp(L.hol, H.current * mjuk(k, k * 0.5, r) * 0.85); L.c.lerp(L.d, inni); K[q] = L.c.r; K[q + 1] = L.c.g; K[q + 2] = L.c.b; q += 3
    }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals()
  })
  const v = useMemo(() => new THREE.Vector3(), []), setja = (o: THREE.Object3D, r: number, w: number, upp: number) => { const f = r * (1 + sud(w, 1)) * RM * R.current; o.position.set(Math.cos(w) * f, Math.sin(w) * f, haed(r, w) * RM * Math.min(1, R.current * 1.2) + upp) }
  return <group position={sima ? [-0.2, 1.1, 0] : [0.55, 0.3, 0]} rotation={[0.05, -0.1, 0]} scale={sima ? 0.5 : 0.92}>
    <group position={[0, 0, -1.35]} scale={sima ? 1.6 : 1.12}><Lungnavefur s={{ bakt: 0, veirur: 0, dauf: 0, vokvi: 0, bolga: a.r ? 0.35 : 0 }} nofn={false} /></group>
    <group position={C}>
      <mesh geometry={pipa} material={e.loft} renderOrder={4} raycast={() => null} />
      {/* Hringir úr brjóski utan um loftveginn */}
      <Agnir n={7} litur="#dfe6ee" ljos={0.05} gegn={0.75} f={(i, _t, o) => { const u = 0.3 + i * 0.1; LOFT.getPointAt(u, o.position); LOFT.getTangentAt(u, v); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), v) }}><torusGeometry args={[0.45, 0.055, 10, 40]} /></Agnir>
      {/* Stóra átfruman í upphafi */}
      <group ref={fruma} position={[0, 0, 0.35]}>
        <Atfruma e={e.atfruma} />
        <mesh position={[-0.42, 0.42, 0.05]} material={kjarni} scale={[0.42, 0.33, 0.3]} raycast={() => null}><sphereGeometry args={[1, 30, 22]} /></mesh>
      </group>
      {/* Hnúðurinn í þversniði */}
      <mesh ref={hnudur} geometry={g} material={e.sneid} frustumCulled={false} raycast={() => null} />
      <Eintok n={ST.length} geo={bf.einkirningur} efni={st} f={(i, o, t) => { const f = ST[i]; if (R.current < 0.04 || f.r < drep(f.w) + 0.06) return false; setja(o, f.r, f.w, 0.06); o.position.x += 0.012 * Math.sin(t + i); o.rotation.set(f.z * 0.6 - 0.3, f.z * 0.8 - 0.4, i); o.scale.setScalar(0.215 * mjuk(0.1, 0.7, R.current) * (0.9 + 0.3 * f.z)) }} />
      <Eintok n={TF.length} geo={bf.eitilfruma} efni={tf} f={(i, o, t) => { const f = TF[i], k = mjuk(slembi(i, 4) * 0.4, slembi(i, 4) * 0.4 + 0.4, R.current); if (k < 0.03) return false; setja(o, lerp(1.5, f.r, k), f.w, 0.08); o.position.y += 0.015 * Math.sin(t * 1.1 + i); o.rotation.set(i, t * 0.1 + i, 0); o.scale.setScalar(0.15 * k * (0.9 + 0.25 * f.z)) }} />
      {/* Risafrumur með marga kjarna í skeifu */}
      <Eintok n={4} geo={useMemo(() => new THREE.SphereGeometry(1, 34, 22), [])} efni={risi} f={(i, o, t) => { if (R.current < 0.3) return false; setja(o, 0.64, RISI[i], 0.08); o.rotation.z = RISI[i]; o.scale.set(0.34, 0.42, 0.16).multiplyScalar(mjuk(0.3, 0.8, R.current) * (1 + 0.02 * Math.sin(t + i))) }} />
      <Agnir n={36} litur="#5a3a94" ljos={0.12} f={(i, _t, o) => { const k = i % 9, j = Math.floor(i / 9); if (R.current < 0.35) return false; setja(o, 0.64, RISI[j], 0.2); const w = RISI[j] - 1.9 + (k / 8) * 3.8; o.position.x += Math.cos(w) * 0.22; o.position.y += Math.sin(w) * 0.27; o.scale.setScalar(mjuk(0.35, 0.8, R.current)) }}><sphereGeometry args={[0.062, 14, 10]} /></Agnir>
      {/* Bandvefsþræðir loka hnúðinn af */}
      <Agnir n={150} litur="#dfe8f6" ljos={0.12} f={(i, _t, o) => { const w = slembi(i, 5) * 6.283, k = mjuk(slembi(i, 6) * 0.8, slembi(i, 6) * 0.8 + 0.2, V.current); if (k < 0.04 || R.current < 0.2) return false; if (H.current > 0.3 && Math.abs(w - 1.5) < 0.24) return false; const r = (1.03 + 0.12 * slembi(i, 7)) * (1 + sud(w, 1)) * RM * R.current; o.position.set(Math.cos(w) * r, Math.sin(w) * r, -0.35 + 0.55 * slembi(i, 8)); o.rotation.set(0, 0, w + (slembi(i, 9) - 0.5) * 0.3); o.scale.set(k, k, k) }}><capsuleGeometry args={[0.028, 0.7, 6, 10]} /></Agnir>
      {/* Kalk */}
      <Agnir n={40} litur="#ffffff" ljos={0.2} f={(i, _t, o) => { const k = mjuk(slembi(i, 10) * 0.8, slembi(i, 10) * 0.8 + 0.2, KA.current), w = slembi(i, 11) * 6.283; if (k < 0.04 || R.current < 0.2) return false; setja(o, 0.36 * D.current * Math.sqrt(slembi(i, 12)), w, 0.03); o.rotation.set(i, i * 2, 0); o.scale.set(1, 0.7, 0.6).multiplyScalar(k * (0.6 + 0.8 * slembi(i, 13))) }}><dodecahedronGeometry args={[0.09, 0]} /></Agnir>
      {/* Berklabakteríur: í átfrumunni, í drepinu og á leið út eða inn */}
      <Agnir n={70} litur="#8fe05a" lita={(i, c) => { c.set('#8fe05a').lerp(L.ytri, KA.current * 0.35 * slembi(i, 14)) }} f={(i, t, o) => {
        const k = Math.min(1, Math.max(0, B.current * 70 - i)); if (k < 0.02) return false; const w = slembi(i, 15) * 6.283, q = Math.sqrt(slembi(i, 16)), h = a.ka > 0.5 ? 0 : 1
        if (M.current > R.current) o.position.set(0.15 + Math.cos(w) * q * 0.62, -0.12 + Math.sin(w) * q * 0.6, 0.45 + 0.35 * slembi(i, 17)); else setja(o, drep(w) * 0.85 * q, w, 0.09)
        o.position.x += 0.03 * h * Math.sin(t * 1.4 + i); o.position.y += 0.03 * h * Math.cos(t * 1.2 + i); o.rotation.set(0.3 * Math.sin(i), 0, i + 0.3 * h * Math.sin(t * 0.8 + i)); o.scale.setScalar(k)
      }}><capsuleGeometry args={[0.04, 0.2, 6, 12]} /></Agnir>
      <Agnir n={44} litur="#a8f070" ljos={0.5} f={(i, t, o) => { const ut = U.current > I.current, m = Math.max(U.current, I.current); if (slembi(i, 18) > (ut ? m : m * 0.3)) return false; const u = (slembi(i, 19) + t * 0.11) % 1, r = 0.26 * Math.sqrt(slembi(i, 20)), w = slembi(i, 21) * 6.283; LOFT.getPointAt(ut ? u : 1 - u, o.position); o.position.x += Math.cos(w) * r; o.position.y += Math.sin(w) * r * 0.4; o.position.z += Math.sin(w) * r; o.rotation.set(i, 0, t * 0.7 + i); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.04, 0.2, 6, 12]} /></Agnir>
      <Blodrur n={10} e={st} f={(i, t, o) => { const w = i * 0.63 + 0.05 * t; o.position.set(Math.cos(w) * (2.9 + 0.4 * slembi(i, 22)), Math.sin(w) * (2.2 + 0.4 * slembi(i, 23)), -0.55); o.scale.setScalar(Math.max(0.001, 0.75 * (0.25 + 0.75 * M.current) * (i < 4 || a.b > 0 ? 1 : 0))) }} />
      <Merki position={a.r ? [0, a.ho ? -0.25 : 0, 0.7] : [0, -1, 0.5]} hlid={a.r ? 0 : sima ? 26 : 90} texti={a.merki} flokkur={a.r ? 'fremst' : stig || s ? 'lina fremst' : 'lina'} />
      {a.r > 0.6 && <Merki position={[1.42 * a.r, -0.95 * a.r, 0.6]} hlid={sima ? 0 : 70} texti="Stórætur" flokkur={sima ? '' : 'lina'} />}
      {a.r > 0.6 && <Merki position={[-1.75 * a.r, -1.5 * a.r, 0.6]} hlid={sima ? 0 : -60} texti="T-frumur yst" flokkur={sima ? '' : 'lina'} />}
      {(a.ut > 0 || a.inn > 0 || (!stig && !s)) && <Merki position={[1.15, 2.35, 0.7]} hlid={sima ? 0 : 60} texti={a.ut ? 'Bakteríur út með hósta' : a.inn ? 'Bakteríur með úða' : 'Loftvegur'} flokkur={sima ? '' : a.ut || a.inn ? 'lina' : 'lina daufur'} />}
    </group>
  </group>
}
/** Átfruma með ójöfnu yfirborði sem sér í gegnum. */
function Atfruma({ e }: { e: THREE.Material }) {
  const g = useMemo(() => { const g = new THREE.IcosahedronGeometry(1.05, 24), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.07 * Math.sin(x * 5 + y * 3) + 0.06 * Math.sin(y * 6 - z * 4) + 0.03 * Math.sin(x * 13 + z * 9); P.setXYZ(i, x * k * 1.1, y * k, z * k * 0.8) } g.computeVertexNormals(); return g }, [])
  return <mesh geometry={g} material={e} renderOrder={3} raycast={() => null} />
}
