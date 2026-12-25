import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { aedarlag } from './sameiginlegt/aedar'
import { lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#4f8dff', NO = '#ff8a5c', CG = '#ffd84a'
const kula = (i: number, k: number): P3 => { const a = slembi(i, k) * 6.283, d = Math.sqrt(slembi(i, k + 1)); return [Math.cos(a) * d, Math.sin(a) * d, slembi(i, k + 2)] }
const Atthyrningur = ({ r }: { r: number }) => <octahedronGeometry args={[r, 0]} />

/* ---------- Vöðvafruma í æðavegg. NO-boðið kemur og fer á víxl svo sjáist að lyfið gerir lítið án þess. ---------- */
const T = 15, KVEIKT = 8.5, KL: P3 = [-3.75, 0.55, 0.55], EN: P3[] = [[-1.75, -1.05, 0.5], [-0.1, 0.5, 0.5], [1, -1.15, 0.5]], NC = 64, HX = 4.35
const HEIM = Array.from({ length: NC }, (_, i): P3 => [lerp(-4.3, 1.5, slembi(i, 1301)), lerp(-1.75, 1.35, slembi(i, 1302)), 0.65 + 0.5 * slembi(i, 1303)])
export function Bodin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), sgc = useNet('mark-sgc'), pde = useNet('mark-sildenafil'), [a, setA] = useState(true)
  const es = useVef({ a: '#6fae9a', b: '#28594c', tid: 2.4, hryf: 0.03 }), ep = useVef({ a: '#b48ad0', b: '#5a3480', tid: 2.4, hryf: 0.03 }), ev = useVef({ a: '#c8564e', b: '#7a2430', tid: 2.2, hryf: 0.035, gljai: 0.45 }), et = useVef({ a: '#eaa596', b: '#b8605c', tid: 2, hryf: 0.012, gljai: 0.7 })
  const kl = useRef(0), magn = useRef(0.15), st = useRef(new Float32Array(NC)), hr = useRef<THREE.Group>(null), vidd = useRef(0.6)
  const thel = useMemo(() => new THREE.CapsuleGeometry(0.2, 1.05, 8, 20).rotateZ(Math.PI / 2), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); kl.current += dt; const on = kl.current % T < KVEIKT
    if (on !== a) setA(on)
    magn.current += ((on ? 0.36 : 0) - magn.current * lerp(0.95, 0.37, L.current)) * dt
    vidd.current += (lerp(0.55, 1.5, mjuk(0.05, 0.95, magn.current)) - vidd.current) * dt * 1.6
    if (hr.current) { const k = vidd.current + 0.3; hr.current.scale.set(k, k, 1.9 - k * 0.35) }
  })
  return <group position={sima ? [0.18, 0.68, 0] : [0.6, 0.05, 0]} scale={sima ? 0.46 : 0.76}>
    <OpinFruma x={-1.4} w={6.7} h={4.2} d={1.9} y={-0.2} a="#8a3a44" b="#4c1a24" himna="#e0989a" />
    {/* Æðaþelið sem gefur frá sér NO */}
    {[-3.9, -2.25, -0.6, 1.05].map((x) => <mesh key={x} geometry={thel} material={et} position={[x, 3.15, 0.2]} raycast={() => null} />)}
    <mesh geometry={sgc.mark} material={es} position={KL} scale={0.52} raycast={() => null} />
    {EN.map((p, i) => <group key={i} position={p} scale={0.32}><mesh geometry={pde.mark} material={ep} raycast={() => null} /><Skurdur g={pde.mark_flotur} litur="#d8c0ea" /></group>)}
    <Agnir n={3} litur={LYF} ljos={0.3} f={(i, t, o) => { const s = L.current; if (s < 0.03) return false; const p = EN[i]; o.position.set(p[0], lerp(p[1] - 2, p[1] - 0.2, s), p[2] + 0.75); o.rotation.set(0.4, t * 0.6 + i, 0); o.scale.setScalar(s) }}><Atthyrningur r={0.27} /></Agnir>
    {/* NO fer í gegnum himnuna að viðtakanum */}
    <Agnir n={34} litur={NO} ljos={0.7} r={0.1} f={(i, t, o) => {
      const u = (slembi(i, 1304) + t * 0.17) % 1, fedd = kl.current - u / 0.17
      if (fedd < 0 || fedd % T > KVEIKT) return false
      const x = lerp(-4.4, 1.4, slembi(i, 1305)); o.position.set(lerp(x, KL[0] + 0.5 * (slembi(i, 1306) - 0.5), mjuk(0.15, 0.9, u)), lerp(3, KL[1] + 0.6, u), 0.9); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7))
    }} />
    {/* cGMP verður til hjá viðtakanum og hverfur hjá PDE5 */}
    <Agnir n={NC} litur={CG} ljos={0.55} r={0.115} f={(i, t, o, dt) => {
      const S = st.current, vill = (i + 0.5) / NC < magn.current; S[i] += ((vill ? 1 : 0) - S[i]) * Math.min(1, dt * 1.7); const s = S[i]; if (s < 0.03) return false
      const h = HEIM[i], q = vill ? KL : EN[i % 3], k = mjuk(0, 0.9, s); o.position.set(lerp(q[0], h[0], k) + 0.12 * Math.sin(t * 1.1 + i), lerp(q[1] - (vill ? 0.7 : 0.1), h[1], k) + 0.12 * Math.cos(t * 0.9 + i * 2), lerp(1, h[2], k)); o.scale.setScalar(Math.min(1, s * 2))
    }} />
    {/* Þverskurður af æðinni sem frumurnar mynda */}
    <group position={[HX, 0, 0]}>
      <group ref={hr}><mesh material={ev} raycast={() => null}><torusGeometry args={[1, 0.24, 24, 80]} /></mesh><mesh material={et} raycast={() => null}><torusGeometry args={[0.8, 0.05, 14, 80]} /></mesh></group>
      <Agnir n={46} litur="#d02a32" ljos={0.12} f={(i, t, o) => { const p = kula(i, 1307), r = vidd.current; if (i > lerp(12, 46, mjuk(0.5, 1.45, r))) return false; const u = (p[2] + t * 0.3) % 1; o.position.set(p[0] * (r - 0.14), p[1] * (r - 0.14), -1.6 + 3 * u); o.rotation.set(t + i, i * 2, 0); o.scale.set(0.21, 0.09, 0.21).multiplyScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    </group>
    <Merki position={[0.2, sima ? 4.1 : 3.95, 0.6]} texti={a ? 'NO-boð berst' : 'Ekkert NO-boð núna'} flokkur={a ? 'fremst' : 'daufur'} />
    <Merki position={[KL[0], KL[1] + 0.1, 1.2]} hlid={sima ? -34 : -60} texti="NO-viðtaki" flokkur="lina" />
    <Merki position={[EN[2][0], EN[2][1] - 0.4, 1.1]} hlid={sima ? 40 : 60} texti={lyf ? 'PDE5 lokað' : 'PDE5 eyðir cGMP'} flokkur="lina" />
    <Merki position={[HX, 2.45, 0.4]} texti="Æðin" flokkur="daufur" />
  </group>
}

/* ---------- Nítrat í æð, eitt sér eða með síldenafíli. Mælirinn sýnir fall blóðþrýstings. ---------- */
const GX = 4.75, GH = 4.4, FALL = [25, 52]
export function Nitrot({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), geo = useMemo(() => [aedarlag(1, 1.08), aedarlag(1.08, 1.45)], [])
  const a = useVef({ a: '#e8a096', b: '#b05a58', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), b = useVef({ a: '#b04a4e', b: '#6e2430', tid: 6, hryf: 0.03, gljai: 0.25, tvihlida: true })
  const v = useRef<THREE.Group>(null), s = useRef<THREE.Mesh>(null), r = () => lerp(1.12, 1.72, L.current), h = () => GH * (1 - lerp(FALL[0], FALL[1], L.current) / 100)
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', transparent: true, opacity: 0.16, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  useFrame(() => { v.current?.scale.set(0.56, r(), r()); if (s.current) { s.current.scale.y = h(); s.current.position.y = -GH / 2 + h() / 2 } })
  return <group position={sima ? [0.2, 1.05, 0] : [0.62, 0.1, 0]} scale={sima ? 0.45 : 0.76}>
    <group position={[-0.55, 0, 0]}>
      <group ref={v}>{geo.map((g, i) => <mesh key={i} geometry={g} material={[a, b][i]} raycast={() => null} />)}</group>
      <Agnir n={70} litur="#d02a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1310) + t * (0.05 + 0.03 * slembi(i, 1311))) % 1, p = kula(i, 1312), q = r() - 0.32; o.position.set((u - 0.5) * 7.4, p[1] * q, p[0] * q * 0.8); o.rotation.set(t * 0.7 + i, i * 2, 0); o.scale.set(0.27, 0.11, 0.27).multiplyScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
      {/* NO úr nítratinu fer úr blóðinu í vegginn */}
      <Agnir n={46} litur={NO} ljos={0.6} r={0.1} f={(i, t, o) => { const u = (slembi(i, 1315) + t * 0.13) % 1, w = i % 2 ? 1 : -1; const k = mjuk(0, 0.9, u); o.position.set(lerp(-3.4, 3.2, slembi(i, 1316)) + 0.3 * u, w * lerp(0.1, r() * (w > 0 ? 1.2 : 0.82), k), w > 0 ? 0.75 : lerp(0.75, r() * 0.95, k)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
      {/* cGMP í vöðvanum */}
      <Agnir n={96} litur={CG} ljos={0.6} r={0.1} f={(i, t, o) => { const k = mjuk(0, 1, (lerp(26, 97, L.current) - i) / 5); if (k < 0.02) return false; const w = i % 2 ? 1 : -1; const q = r() * lerp(1.12, 1.4, slembi(i, 1318)), z = 0.25 * slembi(i, 1319); o.position.set(lerp(-3.5, 3.5, slembi(i, 1317)) + 0.08 * Math.sin(t + i), w > 0 ? q : -q * 0.67, w > 0 ? 0.62 + z : q * 0.74 + 0.05 + z * 0.4); o.scale.setScalar(k) }} />
      <Agnir n={12} litur={LYF} ljos={0.3} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false; const w = i % 2 ? 1 : -1; const q = r() * lerp(0.3, 1.27, k); o.position.set(-3 + i * 0.54, w > 0 ? q : -q * 0.67, w > 0 ? 0.95 : q * 0.74 + 0.2); o.rotation.set(0.4, t * 0.6 + i, 0); o.scale.setScalar(k) }}><Atthyrningur r={0.21} /></Agnir>
      <Merki position={[-1.9, sima ? 3.15 : 2.95, 0.5]} texti={lyf ? 'Mikið cGMP' : 'Nítrat gefur NO'} flokkur={lyf ? 'fremst' : 'daufur'} />
    </group>
    {/* Mælirinn */}
    <group position={[GX, 0, 0.2]}>
      <mesh material={gler} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.34, 0.34, GH, 48, 1, true]} /></mesh>
      <mesh position={[0, -GH / 2 - 0.2, 0]} raycast={() => null}><sphereGeometry args={[0.5, 32, 24]} /><meshPhysicalMaterial color="#b8202c" roughness={0.3} clearcoat={0.7} /></mesh>
      <mesh ref={s} raycast={() => null}><cylinderGeometry args={[0.26, 0.26, 1, 40]} /><meshPhysicalMaterial color="#d8303a" emissive="#d8303a" emissiveIntensity={0.15} roughness={0.3} clearcoat={0.7} /></mesh>
      {[0, 0.25, 0.5, 0.75, 1].map((k) => <mesh key={k} position={[0.42, -GH / 2 + GH * k, 0]} raycast={() => null}><boxGeometry args={[0.18, 0.035, 0.05]} /><meshBasicMaterial color="#e8dff5" /></mesh>)}
      <Merki position={[sima ? -0.2 : 0, GH / 2 + 0.55, 0]} texti="Þrýstingur" flokkur="daufur" />
      <Merki position={[-0.1, lerp(-GH / 2, GH / 2, 1 - FALL[lyf ? 1 : 0] / 100), 0.4]} hlid={-46} texti={`−${FALL[lyf ? 1 : 0]} mmHg`} flokkur={lyf ? 'lina fremst' : 'lina'} />
    </group>
  </group>
}

/* ---------- Stafur í sjónhimnu með PDE6 á skífunum og það sem sést ---------- */
const SK = [-1.95, -1.15, -0.35, 0.45, 1.25, 2.05], P6: [number, number][] = [[-0.85, -1.15], [0.75, -0.35], [-0.75, 0.45], [0.8, 1.25]], LJ = 6, MX = 3.35
/** Magn cGMP eftir ljósblossa: fellur hratt og nær sér svo. */
const blossi = (t: number, L: number) => { const u = t % LJ; return 1 - lerp(0.85, 0.6, L) * mjuk(0.9, 1.5, u) * (1 - mjuk(2.4, 5.4, u)) }
export function Auga({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = useNet('mark-pde6'), e = useVef({ a: '#d89a6a', b: '#7c4426', tid: 2.4, hryf: 0.03 })
  const himna = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b89ae8', transparent: true, opacity: 0.17, roughness: 0.15, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const m = useMemo(() => ['#bfe0f5', '#ffe9a0', '#8cc070', '#5f9a52', '#b8564a', '#f2ede0'].map((c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false })), []), grunn = useMemo(() => m.map((x) => x.color.clone()), [m]), bla = useMemo(() => ['#7fb0ff', '#d5e6ff', '#6a9fd0', '#4a78b8', '#7a62b0', '#cfe0ff'].map((c) => new THREE.Color(c)), [])
  const [haed1, haed2, thak] = useMemo(() => {
    const haed = (y: number, k: number, f: number) => { const s = new THREE.Shape(), R = 1.5, a0 = Math.asin(y / R); s.absarc(0, 0, R, a0, Math.PI - a0, true); for (let i = 0; i <= 30; i++) { const x = lerp(-Math.cos(a0) * R, Math.cos(a0) * R, i / 30); s.lineTo(x, y + k * Math.sin((i / 30) * Math.PI) * (1 + 0.4 * Math.sin(i * f))) } return new THREE.ShapeGeometry(s, 40) }
    const t = new THREE.Shape(); t.moveTo(-0.36, 0); t.lineTo(0, 0.3); t.lineTo(0.36, 0); t.closePath(); return [haed(-0.35, 0.4, 0.2), haed(-0.7, 0.28, 0.13), new THREE.ShapeGeometry(t)]
  }, [])
  useFrame(() => m.forEach((x, i) => x.color.copy(grunn[i]).lerp(bla[i], L.current * 0.7)))
  return <group position={sima ? [0.1, 0.85, 0] : [0.7, 0.25, 0]} scale={sima ? 0.45 : 0.74}>
    <group position={[-1.7, 0, 0]}>
      <mesh material={himna} renderOrder={4} raycast={() => null}><capsuleGeometry args={[1.95, 3.2, 20, 56]} /></mesh>
      {SK.map((y) => <mesh key={y} position={[0, y, -0.2]} raycast={() => null}><cylinderGeometry args={[1.62, 1.62, 0.13, 64]} /><meshPhysicalMaterial color="#6a4fae" roughness={0.45} clearcoat={0.5} envMapIntensity={0.4} /></mesh>)}
      {P6.map(([x, y], i) => <mesh key={i} geometry={g.mark} material={e} position={[x, y + 0.33, 0.95]} scale={0.155} raycast={() => null} />)}
      <Agnir n={1} litur={LYF} ljos={0.3} f={(_, t, o) => { const k = L.current; if (k < 0.03) return false; o.position.set(P6[1][0] + 1.5 * (1 - k), P6[1][1] + 0.22, 1.32); o.rotation.set(0.4, t * 0.6, 0); o.scale.setScalar(k) }}><Atthyrningur r={0.2} /></Agnir>
      <Agnir n={84} litur={CG} ljos={0.55} r={0.075} f={(i, t, o) => { const k = mjuk(0, 1, (blossi(t, L.current) * 84 - i) / 4); if (k < 0.02) return false; const a = slembi(i, 1320) * Math.PI, d = lerp(0.3, 1.6, Math.sqrt(slembi(i, 1321))); o.position.set(Math.cos(a) * d + 0.05 * Math.sin(t + i), SK[i % 5] + lerp(0.2, 0.62, slembi(i, 1322)), Math.sin(a) * d * 0.9 + 0.1); o.scale.setScalar(k) }} />
      {/* Ljósið kemur að ofan í blossum */}
      <Agnir n={16} litur="#fff6c8" ljos={1} f={(i, t, o) => { const u = (t % LJ) - slembi(i, 1323) * 0.35; if (u < 0 || u > 1.1) return false; o.position.set(lerp(-1.2, 1.2, slembi(i, 1324)), lerp(4.2, SK[i % 6] + 0.1, Math.min(1, u)), 0.7); o.scale.setScalar(Math.min(1, u * 8, (1.1 - u) * 8)) }}><capsuleGeometry args={[0.03, 0.42, 6, 10]} /></Agnir>
      <Merki position={[P6[3][0] + 0.15, P6[3][1] + 0.4, 1.2]} hlid={sima ? 34 : 56} texti="PDE6" flokkur="lina" />
      {!sima && <Merki position={[-1.6, -1.95, 0.9]} hlid={-40} texti="Skífa í staf" flokkur="lina" />}
      {lyf && <Merki position={[P6[1][0] + 0.1, P6[1][1] + 0.2, 1.4]} hlid={sima ? 40 : 60} texti="Lyfið" flokkur="lina fremst" />}
    </group>
    {/* Það sem augað sér */}
    <group position={[MX, 0.1, 0.4]}>
      <mesh material={m[0]} raycast={() => null}><circleGeometry args={[1.5, 64]} /></mesh><mesh material={m[1]} position={[0.62, 0.68, 0.01]} raycast={() => null}><circleGeometry args={[0.27, 40]} /></mesh>
      <mesh material={m[2]} geometry={haed1} position={[0, 0, 0.02]} raycast={() => null} /><mesh material={m[5]} position={[-0.35, -0.2, 0.03]} raycast={() => null}><planeGeometry args={[0.56, 0.42]} /></mesh><mesh material={m[4]} geometry={thak} position={[-0.35, 0.01, 0.04]} raycast={() => null} /><mesh material={m[3]} geometry={haed2} position={[0, 0, 0.05]} raycast={() => null} />
      <mesh raycast={() => null}><torusGeometry args={[1.52, 0.07, 16, 80]} /><meshPhysicalMaterial color="#3c2c58" roughness={0.35} clearcoat={0.7} /></mesh>
      <Merki position={[0, -2, 0.2]} texti={lyf ? 'Bláleitur blær' : 'Það sem sést'} flokkur={lyf ? 'fremst' : ''} />
    </group>
  </group>
}

/* Síldenafíl helmingast á um 4 tímum en tadalafíl á 17,5. Hámark eftir um 1 og 2 tíma. */
const kurfa = (th: number, ka: number, n: number) => (t: number) => n * (Math.exp((-Math.LN2 * t) / th) - Math.exp(-ka * t))
export const Timar = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: kurfa(4, 2.6, 1.15), litur: LYF, nafn: 'Síldenafíl' }, { f: kurfa(17.5, 1.7, 0.95), litur: '#ffb85a', nafn: 'Tadalafíl', strik: true }]} lysing="Síldenafíl nær hámarki eftir um klukkutíma og er að mestu horfið eftir hálfan sólarhring. Tadalafíl endist fram á næsta dag" vinstri="8:00" haegri="23:30" />
