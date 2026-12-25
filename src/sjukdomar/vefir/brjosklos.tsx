import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** sp: hve langt rifan nær. ut: útbungun. la: hlaup sem er komið út. vn: vatn í kjarnanum. bo: bólga. kl: klemmd taugarót. at: átfrumur éta hlaupið. */
const STIG = [
  { sp: 0, ut: 0, la: 0, vn: 1, bo: 0, kl: 0, at: 0, merki: 'Mjúkur kjarni', rot: 'Taugarótin er frjáls' },
  { sp: 0.4, ut: 0.12, la: 0, vn: 0.75, bo: 0, kl: 0, at: 0, merki: 'Sprungur í hringjunum', rot: 'Taugarótin er frjáls' },
  { sp: 0.78, ut: 1, la: 0, vn: 0.7, bo: 0.25, kl: 0.45, at: 0, merki: 'Þófinn bungar út', rot: 'Þrengir að rótinni' },
  { sp: 1, ut: 0.75, la: 1, vn: 0.55, bo: 1, kl: 1, at: 0.15, merki: 'Hlaupið lekur út', rot: 'Klemmd og bólgin rót' },
  { sp: 1, ut: 0.35, la: 0.3, vn: 0.5, bo: 0.3, kl: 0.25, at: 1, merki: 'Bitinn skreppur saman', rot: 'Rótin losnar' },
  { sp: 1, ut: 0.15, la: 0, vn: 0.5, bo: 0.15, kl: 0, at: 0, merki: 'Bitinn er farinn', rot: 'Rótin er laus' },
]
const TAU = Math.PI * 2, WT = 0.94, HRINGIR = 8, NW = 150
/** Útlína þófans séð ofan frá. Horn 0 er til hægri og 90° snýr aftur að mænugöngunum. */
const E = (w: number, ut: number) => { const c = Math.cos(w), si = Math.sin(w), b = si > 0 ? 0.74 : 0.92, r = 1 / (Math.abs(c / 1.2) ** 2.4 + Math.abs(si / b) ** 2.4) ** (1 / 2.4); const d = Math.atan2(Math.sin(w - Math.PI / 2), Math.cos(w - Math.PI / 2)), e = Math.atan2(Math.sin(w - WT), Math.cos(w - WT)); return r - 0.07 * Math.exp(-((d / 0.4) ** 2)) + 0.2 * ut * Math.exp(-((e / 0.3) ** 2)) }
const kr = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2])))
const ROT = kr([[0.3, 0.5, 1.24], [0.5, 0.2, 1.16], [0.82, -0.12, 1.02], [1.25, -0.5, 0.98], [1.9, -1.05, 1.08], [2.6, -1.75, 1.3]]), KLEMMD = kr([[0.3, 0.5, 1.26], [0.56, 0.24, 1.3], [0.98, -0.02, 1.32], [1.36, -0.44, 1.16], [1.92, -1.03, 1.12], [2.6, -1.75, 1.3]]), HIN = kr([[-0.3, 0.5, 1.24], [-0.5, 0.2, 1.16], [-0.82, -0.12, 1.02], [-1.25, -0.5, 0.98], [-1.9, -1.05, 1.08], [-2.6, -1.75, 1.3]])
const NR = 60, MR = 14
export function Thofinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), hr = useNet('stod-hryggur'), bf = useNet('blodfrumur'), SP = useMjukt(a.sp, 0.8), UT = useMjukt(a.ut, 0.8), LA = useMjukt(a.la, 0.7), VN = useMjukt(a.vn, 0.8), BO = useMjukt(a.bo, 0.8), KL = useMjukt(a.kl, 0.8), AT = useMjukt(a.at, 0.8), T = useRef(0), alag = useRef(0), gel = useRef<THREE.Mesh>(null), ras = useRef<THREE.Mesh>(null), biti = useRef<THREE.Mesh>(null), p0 = useMemo(() => new THREE.Vector3(), [])
  const bein = useVef({ a: '#c8b48e', b: '#86704c', tid: 9, hryf: 0.004, gljai: 0.25, tvihlida: true }), ljost = useVef({ a: '#a8bcc0', b: '#6c8890', tid: 5, hryf: 0.006, gljai: 0.55, tvihlida: true }), dokkt = useVef({ a: '#7c9ca8', b: '#48687a', tid: 5, hryf: 0.006, gljai: 0.55, tvihlida: true })
  const e = useMemo(() => ({ gel: new THREE.MeshPhysicalMaterial({ color: '#4cb0b8', roughness: 0.22, clearcoat: 0.6, emissive: '#0c4a54', emissiveIntensity: 0.5 }), taug: new THREE.MeshPhysicalMaterial({ color: '#c8a848', roughness: 0.42, clearcoat: 0.4 }), rot: new THREE.MeshPhysicalMaterial({ color: '#c8a848', roughness: 0.42, clearcoat: 0.4 }), sekkur: new THREE.MeshPhysicalMaterial({ color: '#8c7cb0', transparent: true, opacity: 0.34, roughness: 0.4, side: THREE.DoubleSide, depthWrite: false }), at: new THREE.MeshPhysicalMaterial({ color: '#b8a0e0', emissive: '#4a3080', emissiveIntensity: 0.3, roughness: 0.5 }) }), [])
  const LIT = useMemo(() => ({ gul: new THREE.Color('#c8a848'), raud: new THREE.Color('#d0402c'), vott: new THREE.Color('#4cb0b8'), thurrt: new THREE.Color('#7a8c6c') }), [])
  const form = useMemo(() => {
    const net = (nu: number, nv: number) => { const g = new THREE.BufferGeometry(), W = nu + 1, ix: number[] = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = j * W + i; ix.push(q, q + W, q + 1, q + 1, q + W, q + W + 1) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(W * (nv + 1) * 3), 3)); g.setIndex(ix); return g }
    const moli = new THREE.SphereGeometry(1, 56, 40), p = moli.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.13 * Math.sin(v.x * 3.1 + 1) * Math.sin(v.y * 3.7 + 0.5) + 0.06 * Math.sin(v.z * 7 + v.x * 5)); p.setXYZ(i, v.x, v.y, v.z) } moli.computeVertexNormals()
    const kjarni = moli.clone(); kjarni.scale(1, 0.62, 1)
    return { hringir: Array.from({ length: HRINGIR }, () => net(NW, 5)), rot: net(MR, NR), moli, kjarni, hin: new THREE.TubeGeometry(HIN, 70, 0.115, 16), thradur: new THREE.CylinderGeometry(0.036, 0.036, 2.5, 10) }
  }, [])
  const Y = 0.16
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; alag.current = 0.5 - 0.5 * Math.cos(T.current * 1.25); const A = alag.current
    form.hringir.forEach((g, k) => {
      const f0 = 0.5 + (k / HRINGIR) * 0.5, f1 = 0.5 + ((k + 0.9) / HRINGIR) * 0.5, P = g.attributes.position.array as Float32Array, opin = mjuk((k - 0.4) / HRINGIR, (k + 0.6) / HRINGIR, SP.current); let q = 0
      for (let j = 0; j <= 5; j++) for (let i = 0; i <= NW; i++) { const w = (i / NW) * TAU, R = E(w, UT.current * (0.85 + 0.15 * A) * f0 ** 3), dw = Math.atan2(Math.sin(w - WT), Math.cos(w - WT)) + 0.05 * Math.sin(k * 2.4), rifa = opin * Math.exp(-((dw / 0.1) ** 4)), topp = lerp(Y + 0.015 * Math.sin(w * 9 + k * 2) - 0.03 * (1 - VN.current), -0.3, rifa), r = R * [f0, f0, lerp(f0, f1, 0.25), lerp(f0, f1, 0.75), f1, f1][j], y = [-0.42, topp - 0.03, topp, topp, topp - 0.03, -0.42][j]; P[q++] = Math.cos(w) * r; P[q++] = y; P[q++] = Math.sin(w) * r }
      g.attributes.position.needsUpdate = true; g.computeVertexNormals()
    })
    const vn = VN.current, puls = 1 + 0.03 * A; gel.current?.scale.set(lerp(0.42, 0.56, vn) * puls, lerp(0.3, 0.5, vn) * (1 - 0.08 * A), lerp(0.32, 0.41, vn) * puls); e.gel.color.copy(LIT.thurrt).lerp(LIT.vott, vn); e.gel.emissiveIntensity = 0.5 * vn
    const c = Math.cos(WT), si = Math.sin(WT), RU = E(WT, UT.current), len = Math.max(0.001, mjuk(0.15, 1, SP.current) * (LA.current > 0.05 ? 1 : 0.85) * (RU - 0.3)); if (ras.current) { ras.current.position.set(c * (0.3 + len / 2), -0.02, si * (0.3 + len / 2)); ras.current.scale.set(0.085, 0.13, len * 0.56); ras.current.rotation.y = Math.PI / 2 - WT; ras.current.visible = SP.current > 0.18 }
    if (biti.current) { const L = LA.current; biti.current.visible = L > 0.03; biti.current.position.set(c * (RU + 0.08 * L) + 0.03, 0, si * (RU + 0.1 * L)); biti.current.scale.set(0.34 * L, 0.25 * L, 0.27 * L).multiplyScalar(1 + 0.03 * A) }
    const P = form.rot.attributes.position.array as Float32Array, k = KL.current; let q = 0; for (let j = 0; j <= NR; j++) { const u = j / NR; ROT.getPoint(u, p0); const x0 = p0.x, y0 = p0.y, z0 = p0.z; KLEMMD.getPoint(u, p0); const x = lerp(x0, p0.x, k), y = lerp(y0, p0.y, k), z = lerp(z0, p0.z, k), g = Math.exp(-(((u - 0.36) / 0.09) ** 2)), bol = Math.exp(-(((u - 0.55) / 0.14) ** 2)), r = 0.115 * (1 - 0.42 * k * g + 0.55 * BO.current * bol); for (let i = 0; i <= MR; i++) { const w = (i / MR) * TAU, X = Math.cos(w) * r, Z = Math.sin(w) * r; P[q++] = x + X * 0.55; P[q++] = y + X * 0.83; P[q++] = z + Z * (1 + 0.3 * k * g) } }
    form.rot.attributes.position.needsUpdate = true; form.rot.computeVertexNormals(); e.rot.color.copy(LIT.gul).lerp(LIT.raud, BO.current * 0.85)
  })
  const rotarstadur = (u: number, o: THREE.Vector3) => { ROT.getPoint(u, o); KLEMMD.getPoint(u, p0); o.lerp(p0, KL.current) }, bx = Math.cos(WT) * 1.05, bz = Math.sin(WT) * 1.05, sjukt = stig > 0 || s > 0
  return <group position={sima ? [0.05, 1.15, 0] : [0.95, 0.35, 0]} scale={sima ? 0.92 : 1.62}>
    <group rotation={[0.98, 0, 0]}>
      {/* Hryggjarliðurinn fyrir neðan þófann, hrygglægi hlutinn snýr að okkur */}
      <group rotation={[0, Math.PI, 0]} scale={4.7}><group rotation={[-0.26, 0, 0]}>{hr.l4 && <mesh geometry={hr.l4} material={bein} position={[0, 0.172, -0.9]} raycast={() => null} />}</group></group>
      {form.hringir.map((g, i) => <mesh key={i} geometry={g} material={i % 2 ? dokkt : ljost} frustumCulled={false} raycast={() => null} />)}
      <mesh ref={gel} geometry={form.kjarni} material={e.gel} position={[0, 0.02, 0.02]} raycast={() => null} /><mesh ref={ras} geometry={form.kjarni} material={e.gel} raycast={() => null} /><mesh ref={biti} geometry={form.moli} material={e.gel} raycast={() => null} />
      {/* Mænusekkurinn með taugaþráðum og ræturnar sem fara út */}
      <Eintok n={16} geo={form.thradur} efni={e.taug} f={(i, o, t) => { const w = i * 2.4, r = 0.28 * Math.sqrt((i + 0.4) / 16); o.position.set(Math.cos(w) * r * 1.15 + 0.01 * Math.sin(t + i), -0.75 + 0.05 * slembi(i, 1), 1.34 + Math.sin(w) * r * 0.8) }} />
      <mesh position={[0, -0.7, 1.34]} scale={[1.2, 1, 0.86]} material={e.sekkur} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 2.5, 48, 1, true]} /></mesh>
      <mesh geometry={form.hin} material={e.taug} raycast={() => null} /><mesh geometry={form.rot} material={e.rot} frustumCulled={false} raycast={() => null} />
      {/* Eðlileg boð um heilu rótina, verkjaboð frá klemmunni */}
      <Agnir n={9} litur="#8fd8ff" ljos={0.8} r={0.045} f={(i, t, o) => { const u = (i / 9 + t * 0.16) % 1; HIN.getPoint(1 - u, o.position); o.position.y += 0.12; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      <Agnir n={12} litur="#8fd8ff" ljos={0.8} r={0.045} f={(i, t, o) => { if (slembi(i, 2) < KL.current * 1.1) return false; const u = (i / 12 + t * 0.16) % 1; rotarstadur(1 - u, o.position); o.position.y += 0.12; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      <Agnir n={46} litur="#ff5a3a" ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 3) > KL.current * 0.95) return false; const v = (slembi(i, 4) + t * 0.42) % 1, u = i % 3 ? 0.38 + v * 0.6 : 0.36 * (1 - v); rotarstadur(u, o.position); o.position.y += 0.13; o.position.x += 0.04 * (slembi(i, 5) - 0.5); o.scale.setScalar(Math.min(1, v * 8, (1 - v) * 5)) }} />
      {/* Bólguefni úr hlaupinu */}
      <Agnir n={60} litur="#ffa04a" ljos={0.6} r={0.028} f={(i, t, o) => { if (slembi(i, 6) > BO.current) return false; const u = (slembi(i, 7) + t * 0.2) % 1, w = slembi(i, 8) * TAU, r = 0.2 + 0.45 * u; o.position.set(bx + Math.cos(w) * r, 0.12 + 0.25 * slembi(i, 9), bz + Math.sin(w) * r * 0.8); o.scale.setScalar(Math.sin(Math.PI * u)) }} />
      <Eintok n={9} geo={bf.einkirningur} efni={e.at} f={(i, o, t) => { if (slembi(i, 10) > AT.current) return false; const w = i * 0.7 + 0.15 * Math.sin(t * 0.5 + i), r = 0.2 + 0.22 * LA.current; o.position.set(bx + Math.cos(w) * r, 0.16 + 0.1 * slembi(i, 11), bz + Math.sin(w) * r * 0.85); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.15 * Math.min(1, AT.current * 1.5)) }} />
      <Merki position={sima ? [0, 0.3, -1.2] : [-0.25, 0.4, -0.1]} hlid={sima ? 0 : -120} texti={a.merki} flokkur={sima ? (sjukt ? 'fremst' : '') : sjukt ? 'lina fremst' : 'lina'} />
      <Merki position={sima ? [1.55, -0.75, 1.6] : [1.2, 0.05, 1.25]} hlid={sima ? 0 : 60} texti={a.rot} flokkur={sima ? (a.kl > 0.3 ? '' : 'daufur') : a.kl > 0.3 ? 'lina' : 'lina daufur'} />
      {!sima && <><Merki position={[-0.2, 0.55, 1.4]} hlid={-90} texti="Taugar úr mænunni" flokkur="lina daufur" /><Merki position={[0.75, 0.2, -0.62]} hlid={70} texti="Trefjahringir" flokkur="lina daufur" /></>}
    </group>
  </group>
}
