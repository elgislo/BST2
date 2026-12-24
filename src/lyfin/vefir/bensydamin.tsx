import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { lerp } from './sameiginlegt/grunnur'

const LYFL = '#7fe9b8'

/* ---------- Taugasími með natríumgöngum ---------- */
const NG = 9, GX = (i: number) => -5.2 + i * 1.3, LOTA = 3.2, RT = 1.25, STOPP = 3
/** Boðið er við x = B(t). Með lyfinu deyr það við fjórðu göngin. */
const B = (t: number) => -7 + ((t % LOTA) / LOTA) * 15
export function Natrium({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), T = useTimi(0)
  const him = useVef({ a: '#c89a78', b: '#7a4f3a', tid: 3, hryf: 0.02, gljai: 0.35, tvihlida: true }), inni = useVef({ a: '#5a4a78', b: '#2a2040', tid: 1.5, hryf: 0.03, tvihlida: true }), hlid = useRef<(THREE.Group | null)[]>([])
  const gm = useMemo(() => Array.from({ length: NG }, () => new THREE.MeshPhysicalMaterial({ color: '#4f78c8', roughness: 0.35, clearcoat: 0.6, emissive: '#7aa8ff', emissiveIntensity: 0.1 })), [])
  /** Styrkur boðsins við x. */
  const styrkur = (x: number) => 1 - L.current * mjuk(GX(STOPP) - 1.4, GX(STOPP) + 0.4, x)
  const opin = (i: number) => { const d = B(T.current) - GX(i); return Math.exp(-((d - 0.3) ** 2) / 0.5) * styrkur(GX(i)) * (1 - 0.96 * L.current * (i >= STOPP - 1 ? 1 : 0)) }
  useFrame(() => { for (let i = 0; i < NG; i++) { const k = opin(i), g = hlid.current[i]; gm[i].emissiveIntensity = 0.1 + 0.9 * k; if (g) { g.children[0].position.x = -0.17 - 0.1 * k; g.children[1].position.x = 0.17 + 0.1 * k } } })
  return <group position={sima ? [0.1, 1.3, 0] : [0.85, 0.1, 0]} scale={sima ? 0.52 : 0.84}>
    {/* Taugasíminn, opnaður að framan */}
    <mesh rotation={[0, 0, Math.PI / 2]} material={him} raycast={() => null}><cylinderGeometry args={[RT, RT, 15, 64, 1, true, Math.PI * 0.62, Math.PI * 1.36]} /></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]} material={inni} raycast={() => null}><cylinderGeometry args={[RT - 0.14, RT - 0.14, 15, 64, 1, true, Math.PI * 0.62, Math.PI * 1.36]} /></mesh>
    {Array.from({ length: NG }, (_, i) => <group key={i} ref={(q) => { hlid.current[i] = q }} position={[GX(i), RT - 0.05, 0.12]}>
      {[-1, 1].map((s) => <mesh key={s} position={[0.17 * s, 0, 0]} rotation={[0, 0, -0.12 * s]} material={gm[i]} raycast={() => null}><capsuleGeometry args={[0.15, 0.5, 12, 24]} /></mesh>)}
    </group>)}
    {/* Natríum: bíður úti og streymir inn þegar göngin opnast */}
    <Agnir n={150} litur="#ffe27a" ljos={0.5} r={0.06} f={(i, t, o) => { const j = i % NG, s = slembi(i, 660), d = B(T.current) - GX(j) - s * 1.1, inn = opinInn(d, j), x0 = GX(j) + (slembi(i, 661) - 0.5) * 1.15, y0 = RT + 0.55 + slembi(i, 662) * 1.1; const k = inn; o.position.set(lerp(x0, k < 0.5 ? lerp(x0, GX(j), Math.min(1, k * 2.4)) : GX(j) + (slembi(i, 661) - 0.5) * 1.1 * (k - 0.5) * 2, k > 0 ? 1 : 0), k < 0.5 ? lerp(y0, RT + 0.05, k * 2) : lerp(RT + 0.05, 0.1 - 0.7 * slembi(i, 663), (k - 0.5) * 2), 0.15 + 0.3 * slembi(i, 664)); o.position.x += 0.05 * Math.sin(t * 1.4 + i); o.position.y += 0.04 * Math.cos(t * 1.2 + i * 2); o.scale.setScalar(d > 2.6 ? Math.max(0, 1 - (d - 2.6) * 1.5) + mjuk(3.6, 4.4, d) : 1) }} />
    {/* Boðið sjálft */}
    <Agnir n={48} litur="#ffd24a" ljos={1.2} r={0.055} f={(i, _t, o) => { const b = Math.floor(i / 16), a = Math.PI * (0.62 + 1.36 * ((i % 16) / 15)), x = B(T.current) - b * 0.16, k = styrkur(x); if (k < 0.05 || Math.abs(x) > 7.2) return false; o.position.set(x, -(RT - 0.2) * Math.sin(a + Math.PI) * 1, (RT - 0.2) * Math.cos(a)); o.scale.setScalar(k * (1 - b * 0.28)) }} />
    {lyf && <Agnir n={NG + 34} litur={LYFL} ljos={0.45} f={(i, t, o) => { if (i < NG) { if (i < STOPP - 1) return false; const k = mjuk(0, 1, (L.current - 0.05 * (i - STOPP)) / 0.6); o.position.set(GX(i), lerp(RT + 2.4, RT + 0.12, k), 0.2); o.rotation.set(0.4, i, 0.5); o.scale.setScalar(1.7 * mjuk(0, 0.2, k)); return } const u = (slembi(i, 665) + t * 0.06) % 1, x = lerp(-3.4, 6.4, slembi(i, 666)); o.position.set(x + 0.15 * Math.sin(t + i), lerp(3.6, RT + 0.55, u), 0.3 + 0.5 * slembi(i, 667)); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5) * L.current) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <Merki position={[-1.2, 2.95, 0.2]} texti="Utan við taugina" flokkur="daufur" />
    <Merki position={[GX(6), lyf ? 2.35 : 2.1, 0.3]} texti={lyf ? 'Lyfið lokar göngunum' : 'Natríum streymir inn'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[2.8, -1.85, 0.4]} texti={lyf ? 'Boðið deyr út' : 'Boð til heilans'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-3.4, -1.85, 0.4]} texti="Frá hálsinum" flokkur="daufur" />
  </group>
  /** 0 úti, 1 inni. */
  function opinInn(d: number, j: number) { if (L.current > 0.5 && j >= STOPP - 1) return 0; if (d > 3.4) return 0; return Math.min(1, Math.max(0, d / 0.9)) * styrkur(GX(j)) }
}

/* ---------- Bólgin slímhúð í koki ---------- */
const DALK = 22, RAD = 5
export function Slimhud({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.4), bandv = useVef({ a: '#c9707a', b: '#6e2a3a', tid: 1.6, hryf: 0.05, gljai: 0.25 }), aed = useVef({ a: '#b8323c', b: '#5c1018', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), hv = useVef({ a: '#cfc4ee', b: '#7c6ab0', tid: 3, hryf: 0.04, gljai: 0.4 }), taug = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e8c04a', emissive: '#ffb020', emissiveIntensity: 0.3, roughness: 0.5 }), [])
  const botn = useRef<THREE.Mesh>(null), ae = useRef<THREE.Group>(null), T = useRef(0)
  const g = useMemo(() => { const k = (p: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 60, r, 12); return [k([[5.8, -1.1, 0.95], [4.6, -0.95, 0.95], [3.4, -0.7, 0.95], [2.9, 0.25, 0.9]], 0.07), k([[4.6, -0.95, 0.95], [4.7, -0.5, 0.95], [4.2, 0.3, 0.9]], 0.05), k([[3.4, -0.7, 0.95], [2.2, -0.5, 0.95], [1.7, 0.2, 0.9]], 0.05)] }, [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const k = L.current; if (botn.current) botn.current.scale.y = lerp(1.08, 0.98, k); if (ae.current) { const s = lerp(1.15, 0.82, k); ae.current.scale.set(1, s, s) } taug.emissiveIntensity = lerp(0.35 + 0.5 * Math.max(0, Math.sin(T.current * 5)), 0.05, k) })
  const thr = () => lerp(0.32, 0, L.current)
  return <group position={sima ? [0.1, 1.3, 0] : [0.9, 0, 0]} scale={sima ? 0.52 : 0.86}>
    {/* Þekjan: flatar frumur í lögum, eins og í koki */}
    <Agnir n={DALK * RAD * 2} litur="#fff" lita={(i, c) => { c.set(Math.floor(i / DALK) % RAD === 0 ? '#e8a8a4' : '#d98a88').offsetHSL(0, 0, (slembi(i, 670) - 0.5) * 0.06) }} f={(i, t, o) => { const d = i % DALK, l = Math.floor(i / DALK) % RAD, b = i >= DALK * RAD ? 1 : 0, x = -6.4 + d * 0.61 + (l % 2) * 0.3; o.position.set(x, 1.62 - l * 0.27 + thr() + 0.02 * Math.sin(t + x), 0.55 - b * 0.7); o.scale.set(1, lerp(0.42, 0.85, l / 4), 1); o.rotation.set(0, 0, 0) }}><sphereGeometry args={[0.32, 24, 16]} /></Agnir>
    <mesh ref={botn} material={bandv} position={[0, -1.35, -0.35]} raycast={() => null}><boxGeometry args={[13.2, 3.3, 1.5, 40, 14, 6]} /></mesh>
    {g.map((q, i) => <mesh key={i} geometry={q} material={taug} raycast={() => null} />)}
    {/* Háræð */}
    <group ref={ae} position={[0, -1.9, 1.05]}><mesh rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.62, 0.62, 13.2, 48, 1, true, Math.PI / 2, Math.PI]} /></mesh></group>
    <Agnir n={26} litur="#d83038" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 671) + t * 0.05) % 1; o.position.set(lerp(-6.3, 6.3, u), -1.9 + (slembi(i, 672) - 0.5) * 0.7, 1.1); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><torusGeometry args={[0.13, 0.08, 12, 24]} /></Agnir>
    {/* Hvít blóðkorn sem koma úr æðinni */}
    {Array.from({ length: 8 }, (_, i) => <Korn key={i} i={i} e={hv} L={L} />)}
    {/* TNF-alfa og MCP-1 */}
    <Agnir n={80} litur="#ff7a6a" ljos={0.6} r={0.045} f={(i, t, o) => { const u = (slembi(i, 673) + t * 0.16) % 1, j = i % 8, a = slembi(i, 674) * 6.283; if (slembi(i, 675) < L.current * 0.88) return false; const r = 0.4 + 1.5 * u; o.position.set(KX(j) + Math.cos(a) * r, KY(j) + Math.sin(a) * r * 0.7, 0.95 + 0.15 * slembi(i, 676)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 3)) }} />
    {lyf && <Agnir n={90} litur={LYFL} ljos={0.45} f={(i, t, o) => { const u = (slembi(i, 677) + t * 0.07) % 1, x = (slembi(i, 678) - 0.5) * 12; o.position.set(x + 0.1 * Math.sin(t + i), u < 0.3 ? lerp(3.1, 2.1, u / 0.3) : lerp(2.1, -1, (u - 0.3) / 0.7), 0.98); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5) * L.current) }}><octahedronGeometry args={[0.09, 0]} /></Agnir>}
    <Merki position={[-2.4, 2.65, 0.6]} texti="Yfirborð koksins" flokkur="daufur" />
    <Merki position={[2.9, 2.55, 0.8]} texti={lyf ? 'Minni þroti' : 'Bólgin slímhúð'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-0.8, -0.95, 1.2]} texti={lyf ? 'Færri boðefni' : 'Boðefni kalla á fleiri'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[4.6, -0.25, 1.1]} texti="Taugaendi" flokkur="daufur" />
  </group>
}
const KX = (j: number) => -4.6 + (j % 4) * 1.75 + (j > 3 ? 0.7 : 0), KY = (j: number) => (j > 3 ? -0.05 : -0.75) + 0.1 * (j % 3)
function Korn({ i, e, L }: { i: number; e: THREE.Material; L: React.RefObject<number> }) {
  const r = useRef<THREE.Mesh>(null), T = useRef(i), g = useMemo(() => { const q = new THREE.SphereGeometry(0.33, 36, 24), a = q.attributes.position, v = new THREE.Vector3(); for (let k = 0; k < a.count; k++) { v.fromBufferAttribute(a, k); const m = 1 + 0.06 * Math.sin(v.x * 11 + i) * Math.sin(v.y * 12) * Math.sin(v.z * 10); a.setXYZ(k, v.x * m, v.y * m, v.z * m) } q.computeVertexNormals(); return q }, [i])
  // Með lyfinu eru færri frumur eftir í vefnum.
  useFrame((_, dt) => { const m = r.current; if (!m) return; T.current += Math.min(dt, 0.05); const t = T.current, k = i % 2 && i > 1 ? mjuk(0.2 + i * 0.05, 0.55 + i * 0.05, L.current ?? 0) : 0; m.position.set(KX(i) + 0.12 * Math.sin(t * 0.5 + i), lerp(KY(i) + 0.08 * Math.cos(t * 0.6 + i), -1.9, k), 0.85); m.rotation.set(t * 0.1, t * 0.15, 0); m.scale.setScalar(1 - k) })
  return <mesh ref={r} geometry={g} material={e} raycast={() => null} />
}
