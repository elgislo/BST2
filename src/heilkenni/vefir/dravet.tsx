import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Glerheili, Punktar, Taugamot } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { Rammi, S, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const ORV = '#f0a040', HEM = '#5aa0e0', NA = '#f0c050', GONG = '#8a78d0', LOKA = '#d04a3c', GABA = '#5ab8c8'

/* ---------- Netið með og án hemils ---------- */
const NF = 40, FR: P3[] = Array.from({ length: NF }, (_, i) => { const a = i * 2.39996, r = 2.15 * Math.sqrt((i + 0.6) / NF); return [Math.cos(a) * r * 1.25, 0.2 + Math.sin(a) * r * 0.92, 0.3 * Math.sin(i * 1.9)] })
const hemill = (i: number) => i % 7 === 3
const TENGI = FR.flatMap((p, i) => FR.map((q, j) => [i, j, Math.hypot(p[0] - q[0], p[1] - q[1])] as const).filter(([a, b, d]) => (hemill(a) ? b !== a && d < 1.25 : b > a && !hemill(b) && d < 0.85)))
const PULSAR = TENGI.filter(([i]) => hemill(i))
export function Bremsan({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), T = useRef(0), a = useMemo(() => new THREE.Color('#6a5a80'), []), b = useMemo(() => new THREE.Color(ORV), []), c = useMemo(() => new THREE.Color(HEM), []), d = useMemo(() => new THREE.Color('#3a4a68'), []), up = useMemo(() => new THREE.Vector3(0, 1, 0), []), s = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  /* Rólegt: hver fruma á sínum tíma. Án hemils: bylgja fer um allt netið. */
  const virkni = (i: number) => {
    const t = T.current, ein = Math.max(0, Math.sin(t * 1.6 + slembi(i, 1341) * 40)) ** 14, bylgja = Math.max(0, Math.sin(t * 5 - 1.1 * Math.hypot(FR[i][0], FR[i][1]))) ** 2
    return ein * (1 - k.current) + bylgja * k.current
  }
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <Agnir n={TENGI.length} litur="#4a4468" f={(n, _t, o) => { const [i, j] = TENGI[n], p = FR[i], q = FR[j]; o.position.set((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); s.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); const L = s.length(); o.quaternion.setFromUnitVectors(up, s.normalize()); o.scale.set(1, L, 1) }}><cylinderGeometry args={[0.016, 0.016, 1, 8]} /></Agnir>
    <Agnir n={NF} litur="#fff" ljos={0} lita={(i, q) => { if (hemill(i)) q.copy(c).lerp(d, 0.8 * k.current); else q.copy(a).lerp(b, virkni(i)) }} f={(i, t, o) => { o.position.set(...FR[i]); o.rotation.set(i, t * 0.1 + i, 0); o.scale.setScalar(hemill(i) ? 0.25 : 0.17 * (1 + 0.35 * virkni(i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={PULSAR.length} litur={HEM} ljos={0.45} r={0.055} f={(n, t, o) => { if (slembi(n, 1342) < k.current * 0.85) return false; const [i, j] = PULSAR[n], u = (t * 0.7 + slembi(i, 1343)) % 1; o.position.set(FR[i][0] + (FR[j][0] - FR[i][0]) * u, FR[i][1] + (FR[j][1] - FR[i][1]) * u, 0.25); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Veik bremsa, boðin breiðast út' : 'Hamlandi frumur hægja á hinum'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Natríumgöngin ---------- */
const GX = [-2.8, -2, -1.2, -0.4, 0.4, 1.2, 2, 2.8], ROD = [1, 4, 6, 3, 0, 7, 2, 5]
/** opin: fjöldi ganga sem virka (0 til 8). loka: lyf sem sest í göngin. aso: lyf sem eykur framleiðsluna. */
function Himnan({ opin, loka = 0, aso = 0, merki, lykill }: { opin: number; loka?: number; aso?: number; merki: string; lykill: string }) {
  const n = useMjukt(opin, 0.7), L = useMjukt(loka, 0.8), A = useMjukt(aso, 0.7), til = (i: number) => S(n.current - ROD[i], 0, 1)
  const lokud = (i: number) => loka > 0 && ROD[i] % 2 === 0 && L.current > 0.6
  const vikur = (x: number) => GX.some((g, j) => Math.abs(x - g) < 0.24 * til(j))
  return <Rammi y={0.35} snu={[0.16, -0.16, 0]}>
    <Agnir n={252} litur="#b8a0c8" ljos={0.03} r={0.085} f={(i, t, o) => { const h = i % 2, m = Math.floor(i / 2), x = -3.4 + (m % 42) * 0.166, z = -0.35 + Math.floor(m / 42) * 0.35; if (vikur(x)) return false; o.position.set(x, (h ? 0.27 : -0.27) + 0.02 * Math.sin(t * 2 + i), z) }} />
    <Agnir n={252} litur="#7a6890" f={(i, _t, o) => { const h = i % 2, m = Math.floor(i / 2), x = -3.4 + (m % 42) * 0.166, z = -0.35 + Math.floor(m / 42) * 0.35; if (vikur(x)) return false; o.position.set(x, h ? 0.13 : -0.13, z) }}><capsuleGeometry args={[0.022, 0.18, 6, 8]} /></Agnir>
    {/* Fjórir hlutar í hverjum göngum */}
    <Agnir n={32} litur={GONG} ljos={0.08} f={(i, t, o) => { const g = Math.floor(i / 4), s = til(g); if (s < 0.03) return false; const w = (i % 4) * (Math.PI / 2) + 0.785; o.position.set(GX[g] + 0.17 * Math.cos(w), -1.5 * (1 - s) + 0.015 * Math.sin(t * 2 + g), 0.17 * Math.sin(w)); o.scale.setScalar(s) }}><capsuleGeometry args={[0.11, 0.55, 10, 18]} /></Agnir>
    <Agnir n={120} litur={NA} ljos={0.25} r={0.06} f={(i, t, o) => {
      const g = i % 8, u = (slembi(i, 1351) + t * 0.22) % 1
      if (i < 72) { if (til(g) < 0.9 || lokud(g)) return false; const q = Math.abs(1 - 2 * u); o.position.set(GX[g] + (slembi(i, 1352) - 0.5) * q, 1.7 - 3.3 * u, 0.25 + 0.2 * q); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }
      else o.position.set(-3.2 + 6.4 * slembi(i, 1353) + 0.12 * Math.sin(t + i), 0.75 + 1.3 * slembi(i, 1354), 0.4 * Math.sin(i))
    }} />
    <Agnir n={8} litur={LOKA} ljos={0.12} f={(i, t, o) => { if (loka === 0 || ROD[i] % 2 !== 0 || til(i) < 0.5 || L.current < 0.03) return false; o.position.set(GX[i], 0.42 + 1.5 * (1 - L.current), 0.2); o.rotation.y = t * 0.4; o.scale.setScalar(0.2) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
    <Agnir n={10} litur="#60c890" ljos={0.2} f={(i, t, o) => { if (A.current < 0.05) return false; o.position.set(-2.8 + i * 0.62 + 0.1 * Math.sin(t + i), -1.35 - 0.3 * (i % 2) + 0.08 * Math.cos(t * 1.3 + i), 0.5); o.rotation.set(0.4, t * 0.5 + i, 0.5 * Math.sin(i)); o.scale.setScalar(A.current) }}><torusKnotGeometry args={[0.13, 0.03, 70, 10, 1, 3]} /></Agnir>
    <Merki position={[-2.1, 2.35, 0]} texti="Utan frumu" flokkur="daufur" /><Merki position={[-2.1, -2.15, 0]} texti="Inni í frumu" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Gongin = ({ v }: Senueigindi) => <Himnan opin={v ? 4 : 8} lykill={'g' + v} merki={v ? 'Um helmingur ganganna' : 'Nóg af göngum'} />
export const Lokunin = ({ v }: Senueigindi) => <Himnan opin={4} loka={v} lykill={'l' + v} merki={v ? 'Lyfið lokar göngum sem eftir eru' : 'Fá göng en þau virka'} />
export const Genalyf = ({ v }: Senueigindi) => <Himnan opin={v ? 7 : 4} aso={v} lykill={'a' + v} merki={v ? 'Heila genið skilar fleiri göngum' : 'Um helmingur ganganna'} />

/* ---------- Hitinn ---------- */
export function Hitinn({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 0.6), sula = useRef<THREE.Mesh>(null)
  useFrame(() => { const h = 0.7 + 1.15 * k.current; if (sula.current) { sula.current.scale.y = h; sula.current.position.y = -1 + h / 2 } })
  return <>
    <Glerheili ljos={{ hreyfiborkur: [v ? 0.9 : 0.05, ORV], hvirfilblad: [v ? 0.7 : 0.05, ORV], stuka: [v ? 0.6 : 0.1, ORV] }} bolga={0}>
      <Agnir n={150} litur={v ? ORV : HEM} ljos={0.3} r={0.014} f={(i, t, o) => {
        if (slembi(i, 1363) > 0.2 + 0.8 * k.current) return false
        const u = (slembi(i, 1361) + t * 0.25) % 1, a = i * 2.4, y = slembi(i, 1362), r = 0.52 * Math.sqrt(1 - (y * 0.9) ** 2), f = 0.15 + 0.85 * u
        o.position.set(Math.cos(a) * r * f, 7.02 + y * 0.5 * f, -0.1 + Math.sin(a) * r * 1.2 * f); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6))
      }} />
    </Glerheili>
    <group position={sima ? [-1.25, 1.05, 0] : [-1.7, 0.4, 0]} scale={sima ? 0.5 : 1}>
      <mesh renderOrder={4} raycast={() => null}><capsuleGeometry args={[0.17, 2.2, 12, 28]} /><meshPhysicalMaterial color="#c8d0e0" transparent opacity={0.22} depthWrite={false} roughness={0.2} envMapIntensity={0.5} /></mesh>
      <mesh ref={sula} raycast={() => null}><cylinderGeometry args={[0.075, 0.075, 1, 20]} /><meshStandardMaterial color="#d84a40" emissive="#c03028" emissiveIntensity={0.35} /></mesh>
      <mesh position={[0, -1.2, 0]} raycast={() => null}><sphereGeometry args={[0.25, 32, 24]} /><meshStandardMaterial color="#d84a40" emissive="#c03028" emissiveIntensity={0.35} /></mesh>
      <Merki position={[0, 1.65, 0]} texti="Líkamshiti" flokkur="daufur" />
    </group>
    <Merki key={v} position={sima ? [0.1, -0.6, 0] : [1.05, -2.6, 0]} texti={v ? 'Hitinn getur komið flogi af stað' : 'Rólegt við venjulegan hita'} flokkur="fremst" />
  </>
}

/* ---------- Ævin, GABA og fjöldinn ---------- */
export const Aevin = ({ v }: Senueigindi) => <Ferlar v={v} dagar={[[0.02, 'Fæðing'], [0.25, '10 ára'], [0.5, '20 ára'], [0.75, '30 ára']]} l={[{ f: (u) => 0.9 * S(u, 0.01, 0.17) - 0.5 * S(u, 0.24, 0.8), c: ORV, n: 'Flog' }, { f: (u) => 0.08 + 0.72 * S(u, 0.35, 1), c: HEM, n: 'Erfið ganga' }]} merki={v ? 'Erfiðara verður að hreyfa sig' : 'Flogin eru tíðust í æsku'} />
export const Lyfin = ({ v }: Senueigindi) => <Taugamot m={v ? { magn: 0.9, ferja: 0.3, brot: 0.3, los: 0.8 } : { magn: 0.3, ferja: 0.8, brot: 1, los: 0.4 }} litur={GABA} vidt="#7a88c8" efni="GABA" vidtaki="GABA-viðtakar" lykill={v} merki={v ? 'Meira GABA og sterkari bremsa' : 'Lítið GABA í taugamótunum'} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={ORV} merki="Eitt barn í 16 svona hópum" />
