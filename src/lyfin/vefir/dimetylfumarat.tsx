import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import KEAP from '../../data/mork/keap.json'
import { Sneid } from '../../hudin/Sneid'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma, type P3 } from './sameiginlegt/grunnur'

export { Myli } from './fingolimod'
const LYF = '#f078c8', NRF = '#f0963a', VORN = '#5ad08a', K1 = '#4f8fc0', K2 = '#3f6fa0', [S1, S2] = KEAP.s as P3[]

/* ---------- KEAP1 með dímetýlfúmarati á Cys151 ---------- */
export function Skynjari({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-keap'), T = useTimi(lyf), l1 = useRef<THREE.Group>(null), l2 = useRef<THREE.Group>(null), h = useRef<THREE.Group>(null), t = useRef(0)
  const a = useVef({ a: K1, b: '#1c3f60', tid: 2, hryf: 0.02 }), b = useVef({ a: '#6aa8a0', b: '#24524e', tid: 2, hryf: 0.02 })
  const leid = useMemo(() => ([[-2.6, 2.2, 3], [2.6, 2, 3]] as P3[]).map((q) => new THREE.CatmullRomCurve3([new THREE.Vector3(...q), new THREE.Vector3(q[0] * 0.4, q[1] * 0.55, 1.7), new THREE.Vector3(0, 0, 0)])), [])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); if (h.current) h.current.rotation.y = 0.75 + 0.2 * Math.sin(t.current * 0.4)
    ;[l1, l2].forEach((l, i) => { const u = lyf ? mjuk(0.3 + i * 0.7, 2.2 + i * 0.7, T.current) : 1 - mjuk(0, 1, T.current); if (!l.current) return; l.current.visible = u > 0.02; leid[i].getPoint(u, l.current.position); l.current.scale.setScalar(Math.min(1, u * 5)) })
  })
  return <group position={sima ? [0.35, 1, 0] : [0.75, 0.3, 0]} scale={sima ? 0.52 : 1.05}>
    <group ref={h}>
      <mesh geometry={g.fyrri} material={a} raycast={() => null} /><mesh geometry={g.seinni} material={b} raycast={() => null} />
      {[S1, S2].map((s, i) => <mesh key={i} position={s} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /><meshStandardMaterial color="#e8c81e" roughness={0.45} emissive="#e8c81e" emissiveIntensity={0.15} /></mesh>)}
      <group ref={l1}><Lyfjasameind m={KEAP.lyf1 as unknown as Sameind} r={0.15} kol={LYF} /></group><group ref={l2}><Lyfjasameind m={KEAP.lyf2 as unknown as Sameind} r={0.15} kol={LYF} /></group>
      <Merki position={[S1[0], S1[1], S1[2] + 0.25]} hlid={sima ? -46 : -110} texti={lyf ? 'Lyfið fast á brennisteini' : 'Laus brennisteinn'} flokkur="lina fremst" />
    </group>
    <Merki position={[0.2, -1.95, 0.4]} texti="Tvö KEAP1-prótein saman" flokkur="daufur" />
  </group>
}

/* ---------- Nrf2 í frumunni ---------- */
const N = 12, HUS: P3[] = [[-3.05, 1.55, 0.35], [-3.15, 0.05, 0.35], [-2.9, -1.45, 0.35]], KJ: P3 = [2.35, 0.55, -0.75], TAET: P3 = [0.15, -1.75, 0.3], LOTA = 6.5
const dna = (u: number, o: THREE.Vector3) => { o.set(KJ[0] - 1.05 + 2.1 * u, KJ[1] + 0.12 * Math.sin(u * 5), 0.75 + 0.18 * Math.sin(u * Math.PI)) }
export function Nrf2({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-keap'), L = useMjukt(lyf ? 1 : 0, 0.6), h = useMemo(() => new THREE.Vector3(), [])
  const a = useVef({ a: K1, b: '#1c3f60', tid: 2, hryf: 0.02 }), b = useVef({ a: K2, b: '#1a3350', tid: 2, hryf: 0.02 }), tt = useVef({ a: '#9a86a8', b: '#4c3c5c', tid: 3, hryf: 0.03 })
  return <group position={sima ? [0.05, 1, 0] : [0.8, 0.25, 0]} scale={sima ? 0.46 : 0.88}>
    <OpinFruma w={9} h={5.9} d={1.8} a="#34506a" b="#1a2a3c" himna="#6a9ac0" />
    <Kjarni p={KJ} r={1.45} />
    <Helix f={dna} n={60} snun={20} r={0.17} k={0.05} />
    {HUS.map((q, i) => <group key={i} position={q} scale={0.27} rotation={[0, 0, 0.15 * (i - 1)]}><mesh geometry={g.fyrri} material={a} raycast={() => null} /><mesh geometry={g.seinni} material={b} raycast={() => null} /></group>)}
    {/* Lyfið á KEAP1 */}
    <Agnir n={6} litur={LYF} ljos={0.4} f={(i, _t, o) => { const q = HUS[i >> 1], s = i % 2 ? S2 : S1, k = mjuk(0.1 + i * 0.06, 0.4 + i * 0.06, L.current); if (k < 0.02) return false; o.position.set(q[0] + s[0] * 0.27, q[1] + s[1] * 0.27 + (1 - k) * 1.2, q[2] + s[2] * 0.27 + 0.12 + (1 - k)); o.scale.setScalar(k) }}><sphereGeometry args={[0.12, 20, 16]} /></Agnir>
    {/* Próteasómið */}
    <group position={TAET} rotation={[0, 0, Math.PI / 2]}>{[-0.48, -0.16, 0.16, 0.48].map((y, j) => <group key={y} position={[0, y, 0]} rotation={[0, j * 0.45, 0]}>{Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[Math.cos((i / 7) * 6.283) * 0.4, 0, Math.sin((i / 7) * 6.283) * 0.4]} material={tt} raycast={() => null}><sphereGeometry args={[0.2, 24, 18]} /></mesh>)}</group>)}</group>
    {/* Nrf2: situr á KEAP1 og fer í próteasómið. Með lyfinu fer það í kjarnann. */}
    <Agnir n={N} litur={NRF} ljos={0.15} f={(i, t, o) => {
      const q = HUS[i % 3], u = (i / N + t / (LOTA * 1.7)) % 1, k = L.current, eydd = slembi(i, 1220) > k * 1.15, x0 = q[0] + 0.25, y0 = q[1] - 0.45, z0 = 0.85
      if (eydd) { const v = mjuk(0.35, 0.8, u); o.position.set(lerp(x0, TAET[0] - 0.75, v), lerp(y0, TAET[1], v), lerp(z0, TAET[2], v)); if (u > 0.8) { o.position.x += (u - 0.8) * 3 } o.rotation.z = Math.PI / 2 + 0.25 * Math.sin(t * 1.4 + i) * (1 - v); o.scale.setScalar(Math.min(1, u * 10) * (1 - mjuk(0.82, 0.93, u))) }
      else { const v = mjuk(0.08, 0.5, u); dna(((i * 5) % N + 0.5) / N, h); o.position.set(lerp(x0, h.x, v), lerp(y0, h.y + 0.28 * (i % 2 ? 1 : -1), v) + 0.7 * Math.sin(v * Math.PI) * (i % 2 ? 1 : 0.4), lerp(z0, h.z + 0.25, v)); o.rotation.z = Math.PI / 2 + 0.6 * Math.sin(t * 0.8 + i) * (1 - v); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }
    }}><capsuleGeometry args={[0.13, 0.26, 8, 18]} /></Agnir>
    {/* Bútar úr próteasóminu */}
    <Agnir n={18} litur={NRF} ljos={0.1} f={(i, t, o) => { if (slembi(i, 1221) < L.current * 1.05) return false; const u = (slembi(i, 1222) + t * 0.14) % 1; o.position.set(TAET[0] + 0.75 + u * 1.5, TAET[1] + (slembi(i, 1223) - 0.5) * 1.1 * u, 0.35 + 0.3 * u); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }}><sphereGeometry args={[0.06, 12, 10]} /></Agnir>
    {/* Varnarprótein sem genin gefa af sér */}
    <Agnir n={22} litur={VORN} ljos={0.12} f={(i, t, o) => { if (slembi(i, 1224) > 0.12 + 0.95 * mjuk(0.5, 1, L.current)) return false; const u = (slembi(i, 1225) + t * 0.055) % 1, v = mjuk(0, 0.8, u), e = slembi(i, 1226), x1 = -1.9 + 5.6 * slembi(i, 1227), y1 = e > 0.5 ? 1.75 + 0.75 * (e - 0.5) : -0.75 - 1.2 * e; o.position.set(lerp(KJ[0] + (slembi(i, 1228) - 0.5) * 1.4, x1, v), lerp(KJ[1], y1, v), lerp(0.7, 0.75, v)); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><dodecahedronGeometry args={[0.15, 1]} /></Agnir>
    <Merki position={[HUS[0][0], HUS[0][1] + 0.62, 0.8]} texti={lyf ? 'KEAP1 með lyfinu' : 'KEAP1 heldur í Nrf2'} flokkur="fremst" />
    <Merki position={[TAET[0], TAET[1] - 0.75, 0.8]} texti={lyf ? 'Próteasóm' : 'Nrf2 er klippt niður'} flokkur={lyf ? 'daufur' : ''} />
    <Merki position={[KJ[0] - (sima ? 0.5 : 0), KJ[1] + (sima ? -1.55 : 1.25), 0.9]} texti={lyf ? 'Nrf2 kveikir á genum' : 'Slökkt á flestum varnargenum'} flokkur={lyf ? 'fremst' : 'daufur'} />
    {lyf && !sima && <Merki position={[3.1, -1.75, 0.9]} texti="Varnarprótein" flokkur="daufur" />}
  </group>
}

/* ---------- Roði í húð ---------- */
const HITI = { hiti: 1, thurr: true } as const, KYRR = {}
export function Rodinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7)
  return <group position={sima ? [0, 1.4, 0] : [0.8, 1.25, 0]} scale={sima ? 0.34 : 0.68}>
    <Sneid syn={lyf ? HITI : KYRR} merki={sima ? [] : [{ p: [3.4, -0.45, 0], t: 'Yfirhúð' }, { p: [3.4, -2.4, 0], t: 'Leðurhúð' }]} />
    {/* Prostaglandín frá yfirhúð niður að æðunum */}
    <Agnir n={46} litur="#ffd23a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 1229) > L.current) return false; const u = (slembi(i, 1230) + t * 0.16) % 1; o.position.set((slembi(i, 1231) - 0.5) * 6.2 + 0.12 * Math.sin(t + i), lerp(-0.42, -1.5, u), 0.24); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[0.06, 14, 10]} /></Agnir>
    <Merki position={[-2.2, 0.75, 0.3]} texti={lyf ? 'Húðin roðnar og hitnar' : 'Venjulegur húðlitur'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-1.2, -1.75, 0.4]} hlid={sima ? 10 : -60} texti={lyf ? 'Æðarnar víkka' : 'Æðar í leðurhúð'} flokkur="lina" />
  </group>
}
