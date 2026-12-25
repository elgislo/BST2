import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import VASI from '../../data/mork/coxvasi.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Flotur, Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Magaslim } from './ibufen'
import { AEDX, OpinSlagaed, TKULA, TR } from './sameiginlegt/aedar'
import { lerp, type P3 } from './sameiginlegt/grunnur'

export { Sar } from './ibufen'
const LYF = '#ff7a9a', D = VASI as unknown as Record<'lyf' | 'cox1' | 'cox2', Sameind>

/* ---------- Sami vasi í COX-1 og COX-2 ---------- */
export function Hlidarvasi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-coxvasi'), T = useTimi(lyf), l = useRef<THREE.Group>(null)
  const tvo = useVef({ a: '#d88a52', b: '#8a4a22', tid: 1.6, hryf: 0.03 }), eitt = useVef({ a: '#6f8fc8', b: '#2f4478', tid: 1.6, hryf: 0.03 })
  const leid = useMemo(() => new THREE.CatmullRomCurve3(([[-1.4, -5, 2.6], [-0.7, -2.8, 1.5], [0, 0, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  // Í COX-1 rekst lyfið á stærri amínósýruna og fer aftur út.
  const inni = () => { if (lyf) return mjuk(0.3, 2.6, T.current); const c = (T.current % 7) / 7; return 0.8 * mjuk(0.05, 0.36, c) * (1 - mjuk(0.56, 0.84, c)) }
  useFrame(() => { const u = inni(), c = (T.current % 7) / 7, rekst = lyf ? 0 : mjuk(0.34, 0.38, c) * (1 - mjuk(0.52, 0.57, c)); if (l.current) { leid.getPoint(u, l.current.position); l.current.position.x += 0.07 * rekst * Math.sin(T.current * 16); l.current.rotation.set(0.5 * (1 - u), 0, -0.7 * (1 - u)); l.current.scale.setScalar(Math.min(1, 0.15 + u * 6)) } })
  const n = lyf ? 'cox2' : 'cox1', a = D[n].a[lyf ? 2 : 4]
  return <group position={sima ? [0, 0.95, 0] : [0.8, 0.5, 0]} scale={sima ? 0.5 : 0.9}>
    <mesh geometry={g[n]} material={lyf ? tvo : eitt} raycast={() => null} /><mesh geometry={g[`${n}_flotur`]} raycast={() => null}><Flotur c={lyf ? '#f0c49a' : '#b8c8ec'} /></mesh>
    <Lyfjasameind m={D[n]} r={0.15} kol="#ffd24a" /><group ref={l}><Lyfjasameind m={D.lyf} r={0.13} kol={LYF} /></group>
    {!lyf && <Agnir n={12} litur="#8fd0ff" ljos={0.4} f={(i, t, o) => { const u = (slembi(i, 1198) + t * 0.09) % 1, q = mjuk(0, 0.7, u); o.position.set(lerp(-2.6 + 3 * slembi(i, 1199), -0.3, q), lerp(-4.4, 0.9, q), lerp(2, 0.35, q)); o.rotation.z = 0.5 * Math.sin(t + i); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5) * (inni() > 0.3 && u > 0.25 ? 0 : 1)) }}><capsuleGeometry args={[0.075, 0.42, 6, 12]} /></Agnir>}
    <Merki position={[a[1], a[2], a[3] + 0.15]} hlid={sima ? 26 : 110} texti={lyf ? 'Valín, lítið' : 'Ísóleucín, stærra'} flokkur="lina fremst" />
    <Merki position={sima ? [-2.5, 3.1, 0.6] : [-3, 2.9, 0.6]} texti={lyf ? 'COX-2' : 'COX-1'} />
    <Merki position={[-0.7, 0.75, 0.4]} hlid={sima ? -20 : -110} texti="Göngin" flokkur="lina daufur" />
    <Merki position={sima ? [1.6, -3.3, 0.6] : [2.7, -2.9, 0.6]} texti={lyf ? 'Lyfið situr fast' : 'Lyfið losnar fljótt'} flokkur="daufur" />
  </group>
}

/** Sama magaslímhúð og hjá íbúfeni. Rofinn velur á milli lyfjanna tveggja. */
export const Magi = ({ lyf }: Senueigindi) => <Magaslim lyf={!lyf} />

/* ---------- Jafnvægið milli tromboxans og prostasýklíns ---------- */
const NFL = 46, KLASI = Array.from({ length: NFL }, (_, i) => { const p = TKULA(i, 1200); p.z = Math.abs(p.z) * (i % 4 ? 1 : -0.5); return p }).sort((a, b) => a.length() + a.y * 0.4 - b.length() - b.y * 0.4)
const botn = (z: number) => -Math.sqrt(Math.max(0.05, TR * TR - z * z))
export function Jafnvaegi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), L = useMjukt(lyf ? 1 : 0, 0.45), sar = useVef({ a: '#7c2430', b: '#4a1018', tid: 5, hryf: 0.05, gljai: 0.2 })
  const magn = () => lerp(0.17, 0.85, L.current), stad = (i: number, o: THREE.Vector3) => { const p = KLASI[i], z = p.z * 1.05; return o.set(AEDX + p.x * 1.25, botn(z) + 0.12 + p.y * 1.5, z) }
  return <group position={sima ? [0.2, 1, 0] : [0.7, 0.2, 0]} rotation={[0.16, -0.16, 0]} scale={sima ? 0.66 : 0.98}>
    <OpinSlagaed /><mesh position={[AEDX, -TR + 0.02, 0.1]} scale={[0.9, 0.05, 0.6]} material={sar} raycast={() => null}><sphereGeometry args={[1, 32, 16]} /></mesh>
    <Agnir n={70} litur="#b81a26" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 1204) + t * 0.05 * (0.8 + 0.4 * slembi(i, 1205))) % 1, a = slembi(i, 1206) * 6.283, q = Math.sqrt(slembi(i, 1207)) * (TR - 0.25), x = -6.2 + u * 12.4, dx = (x - AEDX) / 1.6, h = Math.abs(dx) < 1 ? botn(0) + 1.55 * magn() * Math.sqrt(1 - dx * dx) + 0.25 : -9; o.position.set(x, Math.max(h, Math.sin(a) * q), Math.cos(a) * q); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.24 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={NFL} litur="#d6a850" ljos={0.03} f={(i, _t, o) => { const k = Math.min(1, Math.max(0, (magn() * NFL - i) / 3)); if (k <= 0) return false; stad(i, o.position); o.position.x -= 1.8 * (1 - k); o.position.y += 0.8 * (1 - k); o.rotation.set(i * 1.3, i, i * 0.7); o.scale.setScalar(0.24 * Math.min(1, k * 3)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Agnir n={20} litur="#d6a850" ljos={0.03} f={(i, t, o) => { const u = (slembi(i, 1208) + t * 0.055) % 1, x = -6.2 + u * 12.4; o.position.set(x, 0.1 + 1.1 * slembi(i, 1209), 0.3 + 0.7 * slembi(i, 1210)); o.rotation.set(i + t * 0.5, i, i * 2); o.scale.setScalar(0.17 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    {/* Prostasýklín kemur úr æðaveggnum og heldur flögunum í skefjum. */}
    <Agnir n={110} litur="#4fb8ff" ljos={0.7} r={0.06} f={(i, t, o) => { if (slembi(i, 1211) < L.current * 0.78) return false; const u = (slembi(i, 1212) + t * 0.16) % 1, s = i % 2 ? 1 : -1, z = 0.2 + 0.9 * slembi(i, 1213), R = Math.sqrt(TR * TR - z * z); o.position.set((slembi(i, 1214) - 0.5) * 12 + 0.5 * u, s * lerp(R, 0.15 * R, u), z + 0.15 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Agnir n={46} litur="#ff5ad0" ljos={0.7} r={0.06} f={(i, t, o) => { const u = (slembi(i, 1215) + t * 0.26) % 1, a = (slembi(i, 1216) - 0.5) * 2.8; stad(Math.floor(slembi(i, 1217) * Math.max(4, magn() * NFL)), o.position); o.position.x += Math.sin(a) * u * 1.4; o.position.y = Math.min(TR - 0.1, o.position.y + Math.cos(a) * u * 0.9); o.position.z += 0.25 + 0.4 * u; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Merki position={[-2.7, 1.25, 0.8]} hlid={sima ? undefined : -60} texti={lyf ? 'Minna prostasýklín' : 'Prostasýklín úr æðaveggnum'} flokkur={sima ? '' : 'lina'} />
    <Merki position={[AEDX + 0.6, lyf ? -0.35 : -1.1, 0.95]} hlid={sima ? 20 : 70} texti="Tromboxan frá flögum" flokkur="lina daufur" />
    <Merki position={[AEDX - 0.4, -2.45, 0.9]} texti={lyf ? 'Fleiri flögur safnast að' : 'Fáar flögur loka sárinu'} flokkur="fremst" />
  </group>
}
