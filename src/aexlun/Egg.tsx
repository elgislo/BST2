import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { gull, useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'
import { useGler } from '../hormon/Ahrif'
import { braut, ferd, HK, Kona, Sadfrumur } from './Liffaeri'
import { halla, hallaO, hallaP } from './halli'

const lerp = THREE.MathUtils.lerp
/** Fjöldi eggmóðurfrumna eftir aldri. Punktarnir eru úr bókinni, bls. 546 og 557. */
export function eggfjoldi(a: number) { const P: [number, number][] = [[0, 1e6], [12, 4e4], [35, 9e3], [45, 1200], [50, 60], [55, 0]]; let i = 0; while (i < P.length - 2 && P[i + 1][0] < a) i++; const [x, y] = [P[i], P[i + 1]], u = Math.min(1, (a - x[0]) / (y[0] - x[0])); return y[1] === 0 ? x[1] * (1 - u) : Math.exp(lerp(Math.log(x[1]), Math.log(y[1]), u)) }
/** Eggjastokkur sem glerhylki með eggmóðurfrumum. */
export function Aevi({ aldur }: { aldur: number }) {
  const A = useMjukt(aldur, 5), sk = useGler('#ffb8a0', 1.2), P = useMemo(() => gull(900).map((v, i) => { const r = 0.55 + 0.42 * Math.cbrt(slembi(i, 1)); return new THREE.Vector3(v.x * 3 * r, v.y * 1.9 * r, v.z * 1.6 * r) }), []), rod = useMemo(() => P.map((_, i) => slembi(i, 9)), [P]), r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (r.current) r.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.25) })
  return <group position={[0.7, 0.35, 0]}><group ref={r} rotation={[0, 0, 0.15]}>
    <mesh material={sk} scale={[3.3, 2.15, 1.85]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh>
    <Agnir n={900} litur="#ffd08a" ljos={0.35} f={(i, t, o) => { const n = 900 * (eggfjoldi(A.current) / 1e6) ** 0.42; if (rod[i] * 900 > n) return false; o.position.copy(P[i]); o.position.y += 0.02 * Math.sin(t + i); o.scale.setScalar(0.062) }}><sphereGeometry args={[1, 12, 10]} /></Agnir>
    <Agnir n={1} litur="#ffb03a" ljos={0.6} f={(_i, t, o) => { if (A.current < 12 || A.current > 49) return false; const u = (t * 0.22) % 1; o.position.set(lerp(1.7, 3.1, u), lerp(1, 2.9, u), 0.6); o.scale.setScalar(0.17 * Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
  </group>{aldur >= 12 && aldur < 50 && <Merki position={[2.9, 2.75, 0.6]} texti="Eitt egg í hverjum hring" />}<Merki position={[0, -2.55, 0.4]} texti="Eggjastokkur" flokkur="daufur" /></group>
}

const EB = braut([[3.73, 1.85, 0.1], [3.4, 1.55, 0.55], [3.02, 1.55, 0.75], [2.9, 2, 0.7], [3.02, 2.45, 0.6], [3.28, 2.87, 0.5], [3.95, 3.35, 0.4], [4.85, 3.3, 0.2], [5.62, 2.7, -0.02], [5.9, 2.1, -0.15]])
/** Egglos: eggið fer úr eggjastokknum um kögrið og inn í eggjaleiðarann. */
export function Egglos() {
  const T = useTimi(0), e = useRef<THREE.Group>(null), gler = useGler('#ffe2c8', 1.1)
  useFrame(() => { const q = e.current; if (!q) return; const u = (T.current % 9) / 8; EB.get(mjuk(0, 1, u), q.position); halla(q.position, HK); q.scale.setScalar(Math.min(1, u * 10, Math.max(0, 1.12 - u) * 8)); q.rotation.z = T.current })
  return <Kona egg={false} saedi={false} nofn={false}>
    <group ref={e}><mesh><sphereGeometry args={[0.17, 32, 24]} /><meshPhysicalMaterial color="#ffd98a" emissive="#ffb84a" emissiveIntensity={0.6} /></mesh><mesh material={gler} renderOrder={5}><sphereGeometry args={[0.23, 32, 24]} /></mesh><Agnir n={24} litur="#d9a8e6" ljos={0.2} f={(i, _t, o) => { const a = (i / 24) * 6.283; o.position.set(Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0) }}><sphereGeometry args={[0.045, 10, 8]} /></Agnir></group>
    <Agnir n={40} litur="#ffe9c4" ljos={0.5} r={0.035} f={(i, _t, o) => { const u = ((T.current % 9) / 8 - slembi(i) * 0.06) * 3.2; if (u < 0 || u > 1) return false; const a = 3.6 + (slembi(i, 1) - 0.5) * 1.5; o.position.set(3.6 + Math.cos(a) * u * 1.1, 1.75 + Math.sin(a) * u * 1.1, 0.35 + u * 0.3); hallaO(o, HK); o.scale.setScalar(1 - u) }} />
    <Merki position={hallaP([4.7, 0.75, 0.2], HK)} hlid={70} texti="Gulbú" flokkur="lina daufur" /><Merki position={hallaP([4.3, -0.15, 0.2], HK)} texti="Eggjastokkur" flokkur="daufur" /><Merki position={hallaP([4, 1.95, 0.2], HK)} hlid={96} texti="Þroskað eggbú" flokkur="lina" /><Merki position={hallaP([2.62, 1.5, 0.7], HK)} hlid={-40} texti="Kögur" flokkur="lina" /><Merki position={hallaP([5.1, 3.6, 0.2], HK)} hlid={50} texti="Eggjaleiðari" flokkur="lina" />
  </Kona>
}

const EGGR = 1.28
function Egg({ skaut = 1, kjarni = true, umsj = true }: { skaut?: number; kjarni?: boolean; umsj?: boolean }) {
  const m = useVef({ a: '#f2b45a', b: '#c07a28', tid: 4, hryf: 0.012, gljai: 0.6 }), z = useGler('#bfe0ff', 1.5), S = useMjukt(skaut, 1.2)
  return <><mesh material={m} raycast={() => null}><sphereGeometry args={[EGGR, 72, 54]} /></mesh>
    {umsj && <><mesh material={z} renderOrder={6} raycast={() => null}><sphereGeometry args={[1.72, 64, 48]} /></mesh><mesh renderOrder={5} raycast={() => null}><sphereGeometry args={[1.7, 64, 48]} /><meshPhysicalMaterial color="#bfe0ff" transparent opacity={0.13} roughness={0.1} depthWrite={false} /></mesh></>}
    <Agnir n={2} litur="#e89a4a" ljos={0.15} f={(i, _t, o) => { const s = Math.min(1, Math.max(0, S.current - i)), a = 1.35 - i * 0.42; if (s < 0.02) return false; o.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.45); o.scale.setScalar(0.19 * s) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    {kjarni && <mesh position={[0.3, 0.45, 1.02]} raycast={() => null}><sphereGeometry args={[0.36, 32, 24]} /><meshPhysicalMaterial color="#d8703a" emissive="#c04a1a" emissiveIntensity={0.35} roughness={0.4} /></mesh>}</>
}
/** Frjóvgun. Tíminn t: nálgast, gegnum kragann, gegnum hjúpinn, inn, kjarnar renna saman. */
const MIDJA = new THREE.Vector3(0.1, 0.14, 1.12), EGGL = new THREE.Color('#d8703a'), OKF = new THREE.Color('#b07ad8'), EGGE = new THREE.Color('#c04a1a'), OKE = new THREE.Color('#7a3ac0')
export function Frjovgun({ lota, onFasi }: { lota: number; onFasi: (f: number) => void }) {
  const g = useNet('sjuk'), T = useTimi(lota), kr = useMemo(() => gull(210).filter((v) => v.z < 0.42 && !(v.x < -0.75 && Math.abs(v.y - 0.1) < 0.2)), []), S = useMemo(() => gull(64).filter((v) => v.z > -0.5), []), sf = useRef(-1), kj = useRef<THREE.Mesh>(null), ke = useRef<THREE.Mesh>(null), blik = useRef<THREE.Mesh>(null), sk = useRef(1), z = useGler('#ffe08a', 2.2)
  useFrame(() => {
    const t = T.current, f = t < 3 ? 0 : t < 6 ? 1 : t < 8 ? 2 : t < 11.5 ? 3 : 4; if (f !== sf.current) { sf.current = f; onFasi(f) }
    const u = mjuk(8.2, 11.5, t); const u2 = mjuk(12, 14.5, t); if (kj.current) { kj.current.visible = t > 6.6 && u2 < 0.97; kj.current.position.set(lerp(-1.02, 0.02, u), lerp(0.1, 0.1, u), lerp(0.75, 1.22, Math.sin(Math.min(1, u) * 1.57))); kj.current.scale.setScalar(lerp(0.1, 0.3, u)); kj.current.position.lerp(MIDJA, u2) }
    if (ke.current) { ke.current.position.set(lerp(0.42, 0.22, u), lerp(0.42, 0.18, u), 1.1).lerp(MIDJA, u2); ke.current.scale.setScalar(1 + 0.25 * u2); const m = ke.current.material as THREE.MeshPhysicalMaterial; m.color.lerpColors(EGGL, OKF, u2); m.emissive.lerpColors(EGGE, OKE, u2) }
    if (blik.current) { const b = t - 8; blik.current.visible = b > 0 && b < 2; blik.current.scale.setScalar(1.72 + 0.12 * Math.sin(Math.min(1, b) * 3.14)) }
    sk.current = t > 8.2 ? 2 : 1
  })
  return <group position={[0.8, 0.2, 0]} scale={1.18}>
    <Egg kjarni={false} skaut={1} /><Skaut2 T={T} />
    <mesh ref={ke} raycast={() => null}><sphereGeometry args={[0.32, 32, 24]} /><meshPhysicalMaterial color="#d8703a" emissive="#c04a1a" emissiveIntensity={0.4} /></mesh><mesh ref={kj} visible={false} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color="#8fb0ff" emissive="#4a78ff" emissiveIntensity={0.6} /></mesh>
    <mesh ref={blik} material={z} visible={false} renderOrder={7} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh>
    <Agnir n={kr.length} litur="#e0a0d8" ljos={0.06} f={(i, t, o) => { const v = kr[i], opn = v.x < -0.4 ? mjuk(2, 5, T.current) * 0.12 : 0; o.position.copy(v).multiplyScalar(2.02 + 0.22 * slembi(i) + opn + 0.02 * Math.sin(t + i)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.2) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    <Sadfrumur n={34} f={(i, t, o) => {
      const T0 = T.current, k = 0.15
      if (i === 0) { const u = mjuk(0.5, 3.2, T0) * 0.45 + mjuk(3.2, 6.2, T0) * 0.55, x = lerp(-4.6, -1.32, u); if (T0 > 7.4) return false; o.position.set(x, 0.1 + 0.05 * Math.sin(t * 4), lerp(1.4, 0.62, u)); o.rotation.set(0, 0.3, 0); o.scale.setScalar(0.19 * (1 - mjuk(6.4, 7.4, T0))); return }
      const v = S[i % S.length], u = Math.min(1, (T0 + slembi(i) * 1.5) / 5), burt = mjuk(7, 10, T0) * (0.25 + 0.5 * slembi(i, 2)), r = lerp(5.2, 2.32, mjuk(0, 1, u)) + burt; o.position.copy(v).multiplyScalar(r); const h = Math.atan2(-v.y, -v.x); o.rotation.set(0, v.z * 0.5, h + 0.2 * Math.sin(t * 3 + i)); o.scale.setScalar(k * Math.min(1, u * 6))
    }} />
    <Agnir n={30} litur="#ffb45a" ljos={1} r={0.035} f={(i, t, o) => { const t0 = T.current; if (t0 < 3.4 || t0 > 6.6) return false; const u = (slembi(i) + t * 0.8) % 1, a = Math.PI + (slembi(i, 1) - 0.5) * 1.4; o.position.set(-1.85 - (1 - u) * 0.15 + Math.cos(a) * u * -0.3, 0.1 + Math.sin(a) * u * 0.5, 0.75); o.scale.setScalar(1 - u) }} />
    <Merki position={[1.35, -1.5, 0.6]} hlid={100} texti="Kragafrumur" flokkur="lina" /><Merki position={[1.6, 0.65, 0.4]} hlid={96} texti="Glærhjúpur" flokkur="lina" /><Merki position={[0.35, 1.55, 0.6]} hlid={130} texti="Skautfruma" flokkur="lina" />
  </group>
}
function Skaut2({ T }: { T: { current: number } }) { return <Agnir n={1} litur="#e89a4a" ljos={0.15} f={(_i, _t, o) => { const s = mjuk(8, 9.6, T.current); if (s < 0.02) return false; o.position.set(1.5 * Math.cos(0.92), 1.5 * Math.sin(0.92), 0.45); o.scale.setScalar(0.19 * s) }}><sphereGeometry args={[1, 24, 18]} /></Agnir> }

const RADIR = [1, 2, 4, 8, 16]
const HNIT = RADIR.map((n) => n === 1 ? [new THREE.Vector3()] : n === 2 ? [new THREE.Vector3(-0.66, 0, 0), new THREE.Vector3(0.66, 0, 0)] : n === 4 ? [[-0.62, 0.58, 0], [0.62, 0.58, 0], [-0.62, -0.58, 0.2], [0.62, -0.58, 0.1]].map((p) => new THREE.Vector3(...(p as P3))) : n === 8 ? [[-1, 1, 1], [1, 1, 1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [1, 1, -1], [-1, -1, -1], [1, -1, -1]].map((p, i) => new THREE.Vector3(...(p as P3)).multiplyScalar(0.5).applyAxisAngle(new THREE.Vector3(0.3, 1, 0).normalize(), i < 4 ? 0.35 : 0.1)) : [...gull(15).map((v) => v.clone().multiplyScalar(0.86)), new THREE.Vector3()])
const STR = [1.28, 0.94, 0.8, 0.64, 0.5]
/** Klofnun: 1, 2, 4, 8 og 16 frumur innan sama glærhjúps. */
export function Klofnun({ st }: { st: number }) {
  const m = useMemo(() => ['#f2b45a', '#f0a84e', '#eebe6e', '#e89e4a'].map((c) => new THREE.Color(c)), []), P = useMemo(() => Array.from({ length: 16 }, () => new THREE.Vector3()), []), R = useMemo(() => new Float32Array(16), []), z = useGler('#bfe0ff', 1.5), kj = useGler('#fff0c8', 1)
  useFrame((_, dt) => { const n = RADIR[st]; for (let i = 0; i < 16; i++) { const k = i < n ? i : i % n, inn = i < n; const q = HNIT[st][k]; P[i].lerp(q, Math.min(1, dt * 2.6)); R[i] += ((inn ? STR[st] * (st === 4 && i === 15 ? 0.9 : 1) : 0) - R[i]) * Math.min(1, dt * (inn ? 3 : 7)) } })
  return <group position={[0.8, 0.2, 0]} scale={1.35}>
    <Agnir n={16} litur="#fff" lita={(i, c) => { c.copy(m[i % 4]) }} f={(i, t, o) => { if (R[i] < 0.02) return false; o.position.copy(P[i]); o.position.multiplyScalar(1 + 0.012 * Math.sin(t * 1.3 + i)); o.scale.setScalar(R[i]) }}><sphereGeometry args={[1, 44, 32]} /></Agnir>
    <Agnir n={16} litur="#d8703a" ljos={0.4} f={(i, _t, o) => { if (R[i] < 0.02) return false; o.position.copy(P[i]); o.position.z += R[i] * 0.78; o.position.x += R[i] * 0.12; o.position.y += R[i] * 0.16; o.scale.setScalar(R[i] * 0.27) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={2} litur="#e89a4a" ljos={0.15} f={(i, _t, o) => { const a = 1.35 - i * 0.42; o.position.set(Math.cos(a) * 1.58, Math.sin(a) * 1.58, 0.4); o.scale.setScalar(0.15 * (1 - st * 0.14)) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    <mesh material={z} renderOrder={6} raycast={() => null}><sphereGeometry args={[1.76, 64, 48]} /></mesh><mesh material={kj} renderOrder={6} visible={false}><sphereGeometry args={[0.1]} /></mesh>
    <Merki position={[1.55, 0.75, 0.3]} hlid={86} texti="Glærhjúpur" flokkur="lina daufur" />
  </group>
}

const TR = gull(190), IN: THREE.Vector3[] = []
for (let i = 0; i < 700 && IN.length < 34; i++) { const p = new THREE.Vector3((slembi(i, 1) - 0.5) * 2.1, 0.55 + slembi(i, 2) * 0.85, (slembi(i, 3) - 0.5) * 1.9); if (p.length() < 1.42 && Math.hypot(p.x, (p.y - 1.25) * 1.15, p.z) < 0.98 && IN.every((q) => q.distanceTo(p) > 0.31)) IN.push(p) }
/** Blöðrustig í sundurskurði. fest: 0 laus, 1 á kafi í legslímu. */
export function Blastocysta({ s = 1, opin = true }: { s?: number; opin?: boolean }) {
  const g = useNet('sjuk'), vatn = useGler('#8fd0ff', 0.9)
  return <group scale={s}>
    <Agnir n={TR.length} litur="#7fb8e8" ljos={0.07} f={(i, t, o) => { const v = TR[i]; if (opin && v.z > 0.3) return false; o.position.copy(v).multiplyScalar(1.68 + 0.012 * Math.sin(t + i)); o.lookAt(0, 0, 0); o.scale.set(0.235, 0.235, 0.11) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Agnir n={IN.length} litur="#f0a04a" ljos={0.1} f={(i, t, o) => { o.position.copy(IN[i]); o.rotation.set(i, i * 2 + 0.05 * t, 0); o.scale.setScalar(0.225) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    <mesh material={vatn} renderOrder={6} raycast={() => null}><sphereGeometry args={[1.5, 48, 36]} /></mesh>
  </group>
}
export function Blodrustig() { return <group position={[0.8, 0.2, 0]} scale={1.3}><group rotation={[0.1, -0.25, 0.25]}><Blastocysta /></group><Merki position={[-0.55, 0.95, 0.7]} hlid={-90} texti="Innri frumumassi" flokkur="lina" /><Merki position={[1.35, -0.9, 0.3]} hlid={76} texti="Næringarhýði" flokkur="lina" /><Merki position={[0, -0.35, 0.5]} texti="Blöðruhol" flokkur="daufur" /></group> }
/** Bólfesta: innri frumumassinn snýr að legslímunni og næringarhýðið grefur sig inn. */
export function Bolfesta() {
  const g = useNet('sjuk'), T = useTimi(0), b = useRef<THREE.Group>(null), jord = useVef({ a: '#d9606a', b: '#9a2f3c', tid: 1.3, hryf: 0.03 }), K = useMemo(() => [-4.6, -2.9, 3.4, 5].map((x, k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => new THREE.Vector3(x + 0.22 * Math.sin(i * 0.8 + k), -0.75 - i * 0.105, 0.62))), 80, 0.2, 12)), []), A = useMemo(() => [-1.9, 0.9, 2.3].map((x, k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 50 }, (_, i) => new THREE.Vector3(x + 0.13 * Math.sin(i * 0.75 + k), -4 + i * 0.045, 0.62 + 0.06 * Math.cos(i * 0.75)))), 160, 0.075, 10)), [])
  const dy = () => { const t = T.current % 16; return { a: mjuk(0.5, 4.5, t), k: mjuk(5, 12, t), t } }
  useFrame(() => { const { a, k } = dy(); if (b.current) { b.current.position.set(lerp(2.2, 0, a) * (1 - k), lerp(3.4, 1.0, a) - 1.15 * k, 0.15); b.current.rotation.z = Math.PI + lerp(0.9, 0, a) } })
  return <group position={[0.7, 0.35, 0]}>
    <mesh material={jord} position={[0, -2.55, -1.55]} raycast={() => null}><boxGeometry args={[14.5, 3.9, 4.3]} /></mesh>
    <Agnir n={22 * 6} litur="#f0a0a0" ljos={0.05} f={(i, _t, o) => { const r = Math.floor(i / 22), x = ((i % 22) - 10.5 + (r % 2) * 0.5) * 0.62, z = 0.45 - r * 0.72, { k } = dy(), d = Math.hypot(x, z - 0.2); if (d < 1.55 * k) return false; o.position.set(x, -0.42, z); o.scale.setScalar(0.66) }}><primitive object={g.thekja} attach="geometry" /></Agnir>
    {K.map((x, i) => <mesh key={i} geometry={x} raycast={() => null}><meshPhysicalMaterial color="#7a1f4a" roughness={0.3} clearcoat={0.8} /></mesh>)}{A.map((x, i) => <mesh key={i} geometry={x} raycast={() => null}><meshPhysicalMaterial color="#ff3a3a" emissive="#c01010" emissiveIntensity={0.35} /></mesh>)}
    <mesh position={[0, -0.65, 0.62]} raycast={() => null}><circleGeometry args={[0.01, 8]} /><meshBasicMaterial /></mesh>
    <group ref={b}><Blastocysta s={0.72} /></group>
    <Agnir n={46} litur="#6aa8dc" ljos={0.12} f={(i, t, o) => { const { k } = dy(), a = Math.PI * (1.08 + 0.84 * ((i + 0.5) / 46)), r = 1.24 + (0.2 + 0.55 * slembi(i)) * k; if (k < 0.03) return false; o.position.set(Math.cos(a) * r, 1 - 1.15 * k + Math.sin(a) * r, 0.68); o.rotation.z = a - Math.PI / 2 + 0.1 * Math.sin(t + i); o.scale.set(0.5 * k, 0.9 * k, 0.4 * k) }}><capsuleGeometry args={[0.16, 0.42, 6, 12]} /></Agnir>
    <Agnir n={36} litur="#7fffd0" ljos={1} r={0.06} f={(i, t, o) => { const { k } = dy(); if (k < 0.6 || slembi(i, 4) > (k - 0.6) * 2.5) return false; const u = (slembi(i) + t * 0.12) % 1, x = [-1.9, 0.9, 2.3][i % 3]; o.position.set(lerp((slembi(i, 1) - 0.5) * 1.6, x, u), lerp(-1.2, -3.6, u), 0.85); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Merki position={[4.4, 0.25, 0.5]} texti="Legslíma" /><Merki position={[-3.05, -2, 0.8]} hlid={-10} texti="Legkirtill" flokkur="daufur" /><Merki position={[2.55, -2.5, 0.8]} hlid={60} texti="hCG út í blóð móður" flokkur="lina" />
  </group>
}
export { ferd }
