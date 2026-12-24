import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp } from './sameiginlegt/grunnur'

const SER = '#ffd24a', LYFL = '#ffa8d0', kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))

/* ---------- Þarmaþekja með frumum sem losa serótónín ---------- */
const NS = 19, FX = (i: number) => -6.1 + i * 0.68, EC = [4, 9, 14], YB = -0.55, NOD: P3[] = EC.map((e) => [FX(e), YB - 0.62, 0.35])
export function Thekjan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), T = useTimi(0)
  const fr = useVef({ a: '#dd9a92', b: '#8a464c', tid: 2.4, hryf: 0.025, gljai: 0.4 }), ec = useVef({ a: '#d98a3a', b: '#7a3f12', tid: 2.4, hryf: 0.03, gljai: 0.4 }), undir = useVef({ a: '#b86a70', b: '#5c2430', tid: 1.4, hryf: 0.05, gljai: 0.2 }), taug = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b08a30', roughness: 0.45, clearcoat: 0.4, emissive: '#ffcf4a', emissiveIntensity: 0.1 }), []), vt = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4fae92', roughness: 0.4, clearcoat: 0.5 }), [])
  const g = useMemo(() => {
    const sula = new THREE.CapsuleGeometry(0.31, 1.75, 14, 28); sula.scale(1, 1, 1.1)
    const e = new THREE.LatheGeometry([[0, -1.2], [0.36, -1.12], [0.42, -0.85], [0.36, -0.4], [0.22, 0.3], [0.13, 0.95], [0.1, 1.16], [0, 1.2]].map((q) => new THREE.Vector2(q[0], q[1])), 40)
    const stofn = new THREE.TubeGeometry(kurva([[-6.8, -2.55, 0.5], [-3.6, -2.35, 0.55], [0, -2.5, 0.55], [3.4, -2.35, 0.55], [7, -2.7, 0.5]]), 120, 0.17, 18)
    const gr = NOD.map((n) => new THREE.TubeGeometry(kurva([[n[0] + 0.9, -2.42, 0.55], [n[0] + 0.45, -2, 0.6], [n[0] + 0.05, -1.6, 0.5], [n[0], n[1] - 0.12, 0.35]]), 40, 0.085, 14))
    return { sula, e, stofn, gr }
  }, [])
  useFrame(() => { const p = Math.max(0, Math.sin(T.current * 6)); taug.emissiveIntensity = 0.06 + 0.5 * p * (1 - Math.min(1, L.current * 1.1)) })
  return <group position={sima ? [0.1, 1.35, 0] : [0.85, 0.3, 0]} scale={sima ? 0.52 : 0.86}>
    <mesh material={undir} position={[0, -2.35, -0.6]} raycast={() => null}><boxGeometry args={[13.4, 2, 1.4, 40, 10, 4]} /></mesh>
    {Array.from({ length: NS }, (_, i) => EC.includes(i) ? <mesh key={i} geometry={g.e} material={ec} position={[FX(i), 0.45, 0.12]} raycast={() => null} /> : <mesh key={i} geometry={g.sula} material={fr} position={[FX(i), 0.55, -0.1]} raycast={() => null} />)}
    {/* Örtotur og kjarnar */}
    <Agnir n={NS * 12} litur="#f0c0b4" ljos={0.08} f={(i, t, o) => { const c = Math.floor(i / 12), j = i % 12; if (EC.includes(c)) return false; o.position.set(FX(c) - 0.22 + (j % 6) * 0.088, 1.84, 0.12 - Math.floor(j / 6) * 0.2); o.rotation.set(0, 0, 0.06 * Math.sin(t * 1.4 + c + j)); o.scale.setScalar(1) }}><capsuleGeometry args={[0.03, 0.22, 6, 10]} /></Agnir>
    <Agnir n={NS} litur="#7a4aa0" ljos={0.1} f={(i, _t, o) => { o.position.set(FX(i), EC.includes(i) ? 0.55 : -0.05, EC.includes(i) ? 0.32 : 0.2); o.scale.set(EC.includes(i) ? 0.6 : 0.95, 1.25, 0.6) }}><sphereGeometry args={[0.2, 24, 18]} /></Agnir>
    {/* Serótónínkorn í frumunum */}
    <Agnir n={EC.length * 14} litur={SER} ljos={0.4} r={0.05} f={(i, t, o) => { const e = Math.floor(i / 14); o.position.set(FX(EC[e]) + (slembi(i, 680) - 0.5) * 0.56, -0.62 + slembi(i, 681) * 0.75 + 0.02 * Math.sin(t * 2 + i), 0.47 + 0.05 * slembi(i, 682)); o.scale.setScalar(1.1) }} />
    <mesh geometry={g.stofn} material={taug} raycast={() => null} />{g.gr.map((q, i) => <mesh key={i} geometry={q} material={taug} raycast={() => null} />)}
    {NOD.map((n, e) => <group key={e} position={n}><mesh material={taug} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /></mesh>{[-0.5, 0, 0.5].map((a) => <mesh key={a} position={[Math.sin(a) * 0.23, Math.cos(a) * 0.19, 0.08]} rotation={[0, 0, -a]} material={vt} raycast={() => null}><cylinderGeometry args={[0.07, 0.05, 0.16, 18]} /></mesh>)}</group>)}
    {/* Serótónín losnar */}
    <Agnir n={EC.length * 18} litur={SER} ljos={0.8} r={0.05} f={(i, t, o) => { const e = Math.floor(i / 18), u = (slembi(i, 683) + t * 0.32) % 1, n = NOD[e], a = (slembi(i, 684) - 0.5), bl = L.current > 0.5, k = mjuk(0, bl ? 0.5 : 0.8, u), w = bl ? mjuk(0.5, 1, u) : 0; o.position.set(FX(EC[e]) + a * 0.55 + (n[0] + (i % 3 - 1) * 0.12 - FX(EC[e]) - a * 0.55) * k * (bl ? 0.5 : 1) + w * a * 2.4, lerp(YB - 0.12, n[1] + (bl ? 0.42 : 0.26), k) + 0.02 * w, 0.45 + 0.35 * w); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Boð eftir tauginni */}
    <Agnir n={36} litur="#fff0a0" ljos={1.2} r={0.06} f={(i, t, o) => { const u = (Math.floor(i / 6) / 6 + t * 0.3) % 1 - (i % 6) * 0.012; if (u < 0 || slembi(Math.floor(i / 6), 685) < L.current * 1.1 - 0.05) return false; const x = lerp(-3.2, 6.9, u); o.position.set(x, -2.42 - 0.03 * Math.abs(x - 1), 0.74); o.scale.setScalar(Math.min(1, u * 10) * (1.1 - (i % 6) * 0.14)) }} />
    {/* Veirur í þarmaholinu */}
    <Agnir n={13} litur="#8a9cff" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 686) + t * 0.03) % 1; o.position.set(-6 + ((i * 1.03 + t * 0.12) % 12.4), lerp(3.4, 2.25, 0.5 + 0.5 * Math.sin(u * 6.28 + i)), 0.4 + 0.4 * slembi(i, 687)); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(1) }}><icosahedronGeometry args={[0.17, 1]} /></Agnir>
    {lyf && <Agnir n={9 + 24} litur={LYFL} ljos={0.5} f={(i, t, o) => { if (i < 9) { const e = Math.floor(i / 3), a = (i % 3 - 1) * 0.5, n = NOD[e], k = mjuk(0, 1, (L.current - 0.03 * i) / 0.6); o.position.set(lerp(n[0] + 2, n[0] + Math.sin(a) * 0.36, k), lerp(-3.2, n[1] + Math.cos(a) * 0.32, k), lerp(1.4, 0.45, k)); o.rotation.set(0.3, i, 0.4); o.scale.setScalar(1.15 * mjuk(0, 0.2, k)); return } const u = (slembi(i, 688) + t * 0.07) % 1; o.position.set((slembi(i, 689) - 0.5) * 11, lerp(-3.4, -1.3, u), 0.9); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5) * L.current) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <Merki position={[-1.6, 2.95, 0.6]} texti="Veirur í þarminum" flokkur="daufur" />
    <Merki position={[FX(EC[2]), 1.95, 0.5]} hlid={55} texti="Serótónínfruma" flokkur="lina" />
    <Merki position={[NOD[1][0] + 1.5, -1.45, 0.7]} texti={lyf ? 'Lyfið situr á viðtökunum' : 'Serótónín kveikir á tauginni'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[3.9, -3.15, 0.7]} texti={lyf ? 'Engin boð til heilans' : 'Boð til heilans'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Uppkastaviðbragðið ---------- */
const UPP: P3[] = [[0.05, 1.75, 0.55], [0.3, 2.35, 0.3], [0.2, 3.2, 0.12], [0.22, 4.5, 0.16], [0.24, 5.5, 0.1], [0.07, 6.36, -0.2]], NID: P3[] = [[-0.07, 6.2, -0.24], [-0.24, 5.5, -0.1], [-0.3, 4.4, 0.1], [-0.12, 3.3, 0.35], [0.35, 2.75, 0.75]], VEL: P3[] = [[0.4, 2.35, 0.55], [0.18, 2.75, 0.1], [0.05, 3.6, -0.08], [0, 4.6, 0], [0, 5.5, 0.1], [0.02, 6, 0.3], [0.05, 6.1, 0.85], [0.1, 5.6, 1.9], [0.12, 4.6, 2.4]], LOTA = 4.6
export function Uppkast({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), k = useNet('likami'), at = useNet('atlas'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(lyf), magi = useRef<THREE.Group>(null)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 3, hryf: 0.02, gljai: 0.3 }), mg = useVef({ a: '#d98a80', b: '#7c3a3c', tid: 2.4, hryf: 0.03, gljai: 0.5 }), smth = useVef({ a: '#cf9a88', b: '#7a4a42', tid: 3, hryf: 0.03, gljai: 0.4 })
  const m = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#d8a0b0', transparent: true, opacity: 0.13, roughness: 0.4, depthWrite: false }), vel: new THREE.MeshPhysicalMaterial({ color: '#d99a94', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), mk: new THREE.MeshPhysicalMaterial({ color: '#c07a50', emissive: '#ff9a3a', emissiveIntensity: 0.1, roughness: 0.45, clearcoat: 0.3 }), t1: new THREE.MeshStandardMaterial({ color: '#8a6a20', roughness: 0.6 }), t2: new THREE.MeshStandardMaterial({ color: '#8f4a28', roughness: 0.6 }) }), [])
  const c = useMemo(() => { const u = kurva(UPP), n = kurva(NID), v = kurva(VEL); return { u, n, v, ug: new THREE.TubeGeometry(u, 90, 0.026, 10), ng: new THREE.TubeGeometry(n, 70, 0.026, 10) } }, [])
  const s = () => T.current % LOTA, virk = () => 1 - Math.min(1, L.current * 1.15)
  useFrame(() => { const t = s(), b = mjuk(0.6, 1.9, t) * (1 - mjuk(2.3, 3.2, t)), kr = mjuk(2.35, 2.6, t) * (1 - mjuk(2.9, 3.7, t)) * virk(); m.mk.emissiveIntensity = 0.1 + 1.2 * b * Math.max(0.1, virk()); if (magi.current) magi.current.scale.set(1 - 0.16 * kr, 1 - 0.1 * kr, 1 - 0.2 * kr) })
  return <group position={sima ? [0, 1.55, 0] : [0.6, 0.45, 0]} scale={sima ? 0.58 : 0.86}><group position={[0, -4.35, 0]}>
    {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((q) => h[q] && <mesh key={q} geometry={h[q]} material={m.gler} raycast={() => null} renderOrder={3} />)}
    {['midheili', 'bru', 'stuka'].map((q) => h[q] && <mesh key={q} geometry={h[q]} material={stofn} raycast={() => null} />)}{h.maenukylfa && <mesh geometry={h.maenukylfa} material={m.mk} raycast={() => null} />}
    {at.tunga && <mesh geometry={at.tunga} material={mg} raycast={() => null} />}{at.velinda && <mesh geometry={at.velinda} material={m.vel} raycast={() => null} renderOrder={3} />}{['skeifugorn', 'asgorn'].map((q) => at[q] && <mesh key={q} geometry={at[q]} material={smth} raycast={() => null} />)}
    <group ref={magi} position={[0.4, 2.5, 0.5]}><mesh geometry={k.magi} material={mg} position={[-0.4, -2.5, -0.5]} raycast={() => null} /></group>
    <mesh geometry={c.ug} material={m.t1} raycast={() => null} /><mesh geometry={c.ng} material={m.t2} raycast={() => null} />
    {/* Serótónín í smáþörmum */}
    <Agnir n={40} litur={SER} ljos={0.7} r={0.035} f={(i, t, o) => { const u = (slembi(i, 690) + t * 0.25) % 1, a = slembi(i, 691) * 6.283; o.position.set(-0.15 + Math.cos(a) * (0.35 + 0.3 * u), 1.65 + Math.sin(a) * (0.25 + 0.25 * u), 0.75 + 0.15 * slembi(i, 692)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Agnir n={24} litur={SER} ljos={1.1} r={0.055} f={(i, _t, o) => { const b = Math.floor(i / 4), u = (s() - b * 0.3) / 1 - (i % 4) * 0.035; if (u < 0 || u > 1 || (b !== 0 && virk() < 0.5) || (b === 0 && virk() < 0.5 && u > 0.35)) return false; c.u.getPoint(u, o.position); o.scale.setScalar(1.1 - (i % 4) * 0.2) }} />
    <Agnir n={12} litur="#ff9a5a" ljos={1.1} r={0.055} f={(i, _t, o) => { const u = (s() - 1.95 - Math.floor(i / 4) * 0.12) / 0.55 - (i % 4) * 0.04; if (u < 0 || u > 1 || virk() < 0.5) return false; c.n.getPoint(u, o.position); o.scale.setScalar(1.1 - (i % 4) * 0.2) }} />
    {/* Magainnihaldið fer upp */}
    <Agnir n={90} litur="#c9b04a" ljos={0.12} f={(i, _t, o) => { const u = (s() - 2.5 - slembi(i, 693) * 0.75) / 1.1; if (u < 0 || u > 1 || virk() < 0.5) return false; c.v.getPoint(u, o.position); const d = u < 0.62 ? 0.09 : 0.09 + (u - 0.62) * 0.9; o.position.x += (slembi(i, 694) - 0.5) * d; o.position.y += (slembi(i, 695) - 0.5) * d; o.position.z += (slembi(i, 696) - 0.5) * d; o.scale.setScalar((0.7 + 0.6 * slembi(i, 697)) * Math.min(1, (1 - u) * 5)) }}><sphereGeometry args={[0.055, 16, 12]} /></Agnir>
    {lyf && <Agnir n={26} litur={LYFL} ljos={0.5} f={(i, t, o) => { const a = slembi(i, 698) * 6.283 + t * 0.2, r = 0.25 + 0.55 * slembi(i, 699); o.position.set(-0.05 + Math.cos(a) * r, 1.7 + Math.sin(a) * r * 0.8, 0.95); o.rotation.set(t + i, i, 0); o.scale.setScalar(L.current) }}><octahedronGeometry args={[0.055, 0]} /></Agnir>}
    <Merki position={[0.12, 6.3, -0.15]} hlid={75} texti={lyf ? 'Uppkastastöðin er róleg' : 'Uppkastastöð í mænukylfu'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0.24, 4.5, 0.16]} hlid={95} texti="Flökkutaug" flokkur="lina daufur" />
    <Merki position={[1, 2.6, 0.6]} hlid={95} texti={lyf ? 'Maginn heldur sínu' : 'Maginn er kreistur'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0.5, 1.4, 0.9]} hlid={95} texti="Serótónín losnar" flokkur="lina" />
  </group></group>
}
