import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Berklingur } from '../../ofnaemi/Leidir'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { grein, lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#4fd88a', ACH = '#ffd24a'
const leid = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))

/* ---------- Taugin og berkjan: asetýlkólín herpir vöðvann, lyfið situr á viðtökunum ---------- */
const BK: P3 = [1.7, -0.45, 0], KB = 1.12, VR = 2.62 * KB, HNUT = [2.75, 2.3, 1.85, 1.4], TR = VR + 1.05, TAKT = 2.6
const STOFN: P3[] = [[-5.2, -0.6, 0.2], [-4.2, -0.1, 0.25], [-3, 0.5, 0.2], ...HNUT.map((a) => [BK[0] + Math.cos(a) * TR, BK[1] + Math.sin(a) * TR, 0.25] as P3)]
export function Taugin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.6), n = HNUT.length
  const et = useVef({ a: '#e8c878', b: '#8a6230', tid: 3, hryf: 0.02, gljai: 0.5 }), kv = useMemo(() => leid(STOFN), []), taug = useMemo(() => grein(STOFN, 0.24, 0.13), [])
  /** Viðtakarnir liggja í þyrpingu framan við hvern taugahnapp. */
  const vid = (i: number) => HNUT[Math.floor(i / 3)] + ((i % 3) - 1) * 0.13
  return <group position={sima ? [0.15, 0.62, 0] : [0.85, 0.1, 0]} scale={sima ? 0.47 : 0.78}>
    <mesh geometry={taug} material={et} raycast={() => null} />
    {HNUT.map((a) => <mesh key={a} material={et} position={[BK[0] + Math.cos(a) * TR, BK[1] + Math.sin(a) * TR, 0.25]} raycast={() => null}><sphereGeometry args={[0.36, 32, 24]} /></mesh>)}
    {/* Taugaboð */}
    <Agnir n={6} litur="#fff3b0" ljos={0.9} r={0.13} f={(i, t, o) => { const u = ((t / TAKT) % 1) * 1.5 - i * 0.012; if (u < 0 || u > 1) return false; kv.getPoint(u, o.position); o.position.z += 0.22; o.scale.setScalar(1 - i * 0.12) }} />
    {/* Asetýlkólín yfir bilið. Með lyfinu hrekkur það frá. */}
    <Agnir n={120} litur={ACH} ljos={0.6} r={0.085} f={(i, t, o) => {
      const h = i % n, s = (t / TAKT) % 1 - 0.32 - h * 0.09, u = (s < 0 ? s + 1 : s) * 1.7 - slembi(i, 1350) * 0.35; if (u < 0 || u > 1) return false
      const a = HNUT[h] + (slembi(i, 1351) - 0.5) * 0.36, k = mjuk(0, 0.55, u), hop = L.current * mjuk(0.55, 1, u), r = lerp(TR - 0.36, VR + 0.16, k) + hop * 0.45, b = a + hop * (slembi(i, 1352) - 0.5) * 0.7
      o.position.set(BK[0] + Math.cos(b) * r, BK[1] + Math.sin(b) * r, 0.4 + 0.25 * hop); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 5))
    }} />
    <Berklingur p={BK} k={KB} op={() => lerp(0.36, 0.78, L.current)} slim={() => 0.5} />
    {/* M3-viðtakar og lyfið í þeim */}
    <Agnir n={n * 3} litur="#6f9ae0" ljos={0.12} f={(i, _t, o) => { const a = vid(i); o.position.set(BK[0] + Math.cos(a) * (VR - 0.1), BK[1] + Math.sin(a) * (VR - 0.1), 0.2); o.rotation.z = a - Math.PI / 2 }}><capsuleGeometry args={[0.13, 0.22, 10, 18]} /></Agnir>
    <Agnir n={n * 3} litur={LYF} ljos={0.45} f={(i, t, o) => { const u = mjuk(i * 0.04, i * 0.04 + 0.5, L.current), a = vid(i), r = VR + 0.17; if (u < 0.02) return false; o.position.set(BK[0] + Math.cos(a) * lerp(1.1, r, u), BK[1] + Math.sin(a) * lerp(1.1, r, u), 0.3 + 0.9 * Math.sin(u * Math.PI)); o.rotation.set((1 - u) * t, 0, a); o.scale.setScalar(Math.min(1, u * 3)) }}><octahedronGeometry args={[0.17, 0]} /></Agnir>
    <Merki position={[-3.7, sima ? 1.15 : 1.05, 0.4]} texti="Taug úr seftaugakerfinu" flokkur={sima ? 'daufur' : undefined} />
    <Merki position={[BK[0] - (sima ? 2.2 : 3.1), BK[1] - (sima ? 2.75 : 2.3), 0.5]} texti={lyf ? 'M3-viðtakar setnir' : 'Asetýlkólín á M3-viðtökum'} />
    <Merki position={[BK[0], BK[1] + 0.05, 1.9]} texti={lyf ? 'Vöðvinn slakar á' : 'Vöðvinn herpist'} flokkur="fremst" />
  </group>
}

/* ---------- Lásinn: lyfið fer fljótt úr M2 en situr lengi í M3. Vísirinn fer einn hring á sólarhring. ---------- */
const VX = [-2.5, 2.5], DAGUR = 13, KM = 0.98, HOLA: P3 = [0, 0.234 * KM, 0.23 * KM + 0.32], KL: P3 = [0, 3.05, 0.4]
export function Lasinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 1.2), g = useNet('mark-tiotropium')
  const e = [useVef({ a: '#c98a6a', b: '#6e3a28', tid: 2.4, hryf: 0.03 }), useVef({ a: '#6f9ae0', b: '#2f4a8a', tid: 2.4, hryf: 0.03 })]
  /** Hve fast lyfið situr í viðtaka v á tíma dagsins u. */
  const inni = (v: number, u: number) => L.current * mjuk(0.02, 0.09, u) * (v ? 1 - mjuk(0.975, 1, u) : 1 - mjuk(0.22, 0.3, u))
  return <group position={sima ? [0.15, 0.55, 0] : [0.95, -0.1, 0]} scale={sima ? 0.49 : 0.8}>
    {[-4.15, 0, 4.15].map((x, i) => <group key={x} position={[x, 0, 0]}><Fitulag w={i === 1 ? 2.9 : 1.5} d={1.6} /></group>)}
    {VX.map((x, v) => <group key={x} position={[x, 0, 0]} scale={KM}><mesh geometry={g.mark} material={e[v]} raycast={() => null} /><Skurdur g={g.mark_flotur} litur={v ? '#c2d6f4' : '#f0cdb8'} /></group>)}
    {/* Klukka */}
    <mesh position={KL} raycast={() => null}><torusGeometry args={[0.55, 0.05, 14, 60]} /><meshPhysicalMaterial color="#efe6f4" roughness={0.3} clearcoat={0.6} /></mesh>
    <Agnir n={12} litur="#cbbfd6" ljos={0.2} r={0.035} f={(i, _t, o) => { const a = (i / 12) * 6.283; o.position.set(KL[0] + Math.cos(a) * 0.43, KL[1] + Math.sin(a) * 0.43, KL[2]) }} />
    <Agnir n={1} litur={LYF} ljos={0.6} f={(_, t, o) => { const a = Math.PI / 2 - ((t / DAGUR) % 1) * 6.283; o.position.set(KL[0] + Math.cos(a) * 0.2, KL[1] + Math.sin(a) * 0.2, KL[2] + 0.03); o.rotation.z = a - Math.PI / 2 }}><capsuleGeometry args={[0.035, 0.36, 6, 12]} /></Agnir>
    {/* Lyfið */}
    <Agnir n={2} litur={LYF} ljos={0.35} f={(v, t, o) => { const u = (t / DAGUR) % 1, s = inni(v, u); if (s < 0.02) return false; o.position.set(VX[v] + HOLA[0] + (1 - s) * (v ? 0.8 : -0.8), HOLA[1] + (1 - s) * 2.6, HOLA[2] + 0.5 * Math.sin(s * Math.PI)); o.rotation.set(0.3, 0.12 * Math.sin(t * 3) + (1 - s) * 3, 0.4); o.scale.setScalar(Math.min(1, s * 3)) }}><octahedronGeometry args={[0.32, 0]} /></Agnir>
    {/* Asetýlkólín: skammt inni, svo út. Kemst ekki inn þar sem lyfið situr. */}
    {VX.map((x, v) => <Agnir key={x} n={7} litur={ACH} ljos={0.55} r={0.17} f={(i, t, o) => {
      const w = (t * 0.42 + i / 7) % 1, s = inni(v, (t / DAGUR) % 1), nid = mjuk(0.05, 0.4, w) * (1 - mjuk(0.6, 0.95, w)), d = nid * (1 - 0.52 * Math.min(1, s * 1.5)), hl = w < 0.5 ? -1 : 1, x0 = (0.5 + slembi(i + v * 7, 1355)) * hl * (1 - d)
      o.position.set(x + x0, lerp(2.55, HOLA[1], d), HOLA[2] + 0.15); o.scale.setScalar(Math.min(1, w * 10, (1 - w) * 10))
    }} />)}
    <Merki position={[KL[0] + (sima ? 0 : 1.5), KL[1] + (sima ? -1.05 : 0), 0.5]} texti="Einn sólarhringur" flokkur="daufur" />
    <Merki position={[VX[0], -2.35, 0.6]} texti="M2 á tauginni" /><Merki position={[VX[1], -2.35, 0.6]} texti="M3 á vöðvanum" flokkur="fremst" />
  </group>
}
