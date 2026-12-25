/** Senur sem Turner og Klinefelter eiga saman: slökkt á X, hormónahringurinn og hundrað manns. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from '../lyfin/vefir/sameiginlegt/grunnur'
import { useMjukt, useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { litningsnet, litur, useSima } from './Litningar'

/* ---------- Slökkt á X ---------- */
/** Gen á X: hæð á litningnum frá -1 til 1. Fyrsta er SHOX, efst á stutta arminum. Þau sem sleppa eru virk á báðum. */
const GEN = [0.9, 0.62, 0.42, 0.06, -0.14, -0.32, -0.5, -0.68, -0.86], SLEPPA = [0, 2], KVARDI = 4.1
/** x er listi af kynlitningum, 23 fyrir X og 24 fyrir Y. Fyrsti X er virkur en á öðrum X er að mestu slökkt. */
export function Slokkt({ x }: { x: number[] }) {
  const sima = useSima(), gx = useMemo(() => litningsnet(23), []), gy = useMemo(() => litningsnet(24), []), n = x.length, bil = n > 2 ? 2.35 : 2.7
  const hx = 156 * 0.0053 * KVARDI / 2, hy = 57 * 0.0053 * KVARDI / 2
  const L = useMemo(() => x.map((nr, i) => ({ nr, px: (i - (n - 1) / 2) * bil, slokkt: nr === 23 && x.slice(0, i).includes(23) })), [x, n, bil])
  /** Staður og ástand hvers gens. Y er með eitt gen á myndinni: SHOX. */
  const G = useMemo(() => L.flatMap((c, i) => (c.nr === 24 ? [0] : GEN.map((_, j) => j)).map((j) => ({ i, j, x: c.px, y: c.nr === 24 ? hy * 0.8 : GEN[j] * hx, a: !c.slokkt || SLEPPA.includes(j) }))), [L, hx, hy])
  const e = useMemo(() => [23, 24].map((nr) => new THREE.MeshPhysicalMaterial({ color: litur(nr), vertexColors: true, roughness: 0.45, clearcoat: 0.4 })), []), dimm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7a5a78', vertexColors: true, roughness: 0.7 }), []), virkt = useMemo(() => new THREE.Color('#ffe066'), []), ovirkt = useMemo(() => new THREE.Color('#4a3a50'), [])
  const shox = L.length
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98}>
    {L.map((c, i) => <group key={`${n}${i}`}><mesh geometry={c.nr === 24 ? gy : gx} material={c.slokkt ? dimm : e[c.nr - 23]} position={[c.px, 0, 0]} scale={KVARDI} raycast={() => null} />
      <Merki position={[c.px, -(c.nr === 24 ? hy : hx) - 0.35, 0]} texti={c.nr === 24 ? 'Y' : c.slokkt ? 'Slökkt á mestu' : 'Virkur X'} flokkur="daufur" /></group>)}
    <Agnir key={`g${G.length}`} n={G.length} litur="#fff" ljos={0.25} lita={(i, c) => { c.copy(G[i].a ? virkt : ovirkt) }} f={(i, t, o) => { const g = G[i]; o.position.set(g.x, g.y, 0); o.rotation.x = Math.PI / 2; o.scale.setScalar(g.a ? 1 + 0.05 * Math.sin(t * 3 + i) : 0.94) }}><torusGeometry args={[0.345, 0.062, 12, 36]} /></Agnir>
    {/* mRNA streymir frá virkum genum */}
    <Agnir key={`m${G.length}`} n={G.length * 5} litur="#ffd84a" ljos={0.5} f={(i, t, o) => { const g = G[i % G.length]; if (!g.a) return false; const u = (slembi(i, 1) + t * 0.22) % 1, a = slembi(i, 2) * Math.PI * 2; o.position.set(g.x + Math.cos(a) * (0.4 + u * 0.75), g.y + 0.12 * Math.sin(u * 9 + i), Math.sin(a) * (0.4 + u * 0.75)); o.rotation.set(0, a, 1.2 + u * 3); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }}><capsuleGeometry args={[0.03, 0.12, 5, 10]} /></Agnir>
    {/* Þræðir RNA hjúpa litninginn sem slökkt er á */}
    {L.filter((c) => c.slokkt).map((c, k) => <Agnir key={`h${k}`} n={260} litur="#a884d8" f={(i, t, o) => { const y = (slembi(i, 4) * 2 - 1) * hx * 0.96, a = i * 2.4 + 0.15 * t; if (Math.abs(y - GEN[0] * hx) < 0.16 || Math.abs(y - GEN[2] * hx) < 0.16) return false; o.position.set(c.px + Math.cos(a) * 0.44, y, Math.sin(a) * 0.44); o.rotation.set(0, -a, 0.6); o.scale.setScalar(0.7 + 0.5 * slembi(i, 5)) }}><capsuleGeometry args={[0.03, 0.12, 4, 8]} /></Agnir>)}
    <Merki key={shox} position={[0, hx + 0.42, 0]} texti={`SHOX-genið: ${shox} ${shox === 1 ? 'eintak' : 'eintök'}`} flokkur="fremst" />
  </group>
}

/* ---------- Hormónahringurinn ---------- */
interface Hringstada { bod: number; hormon: number; lyf?: number; merki: string }
const NIDUR: P3[] = [[-0.25, 1.5, 0.35], [-1.7, 1.05, 0.3], [-2.05, -0.3, 0.2], [-1.35, -1.55, 0.1], [-0.55, -1.75, 0]], UPP: P3[] = [[0.55, -1.75, 0], [1.45, -1.5, 0.1], [2.05, -0.2, 0.2], [1.65, 1.05, 0.3], [0.3, 1.5, 0.35]], INN: P3[] = [[4, -2, 0.4], [3.1, -1.5, 0.3], [2.25, -0.6, 0.2], [1.75, 0.9, 0.3], [0.3, 1.5, 0.35]], UT: P3[] = [[0.6, -1.85, 0], [1.6, -2, 0.2], [2.9, -1.4, 0.3], [4, -0.6, 0.3]]
/** Heiladingull sendir LH og FSH, kynkirtill svarar með hormóni sem heldur aftur af heiladinglinum. bod, hormon og lyf eru hlutföll frá 0 til 1. */
export function Hringur({ s, kirtill, nafn, hormon, lit }: { s: Hringstada; kirtill: 'eista' | 'eggjastokkur'; nafn: string; hormon: string; lit: string }) {
  const sima = useSima(), h = useNet('heili'), b = useMjukt(s.bod, 1.6), k = useMjukt(s.hormon, 1.6), l = useMjukt(s.lyf ?? 0, 1.6), dingull = useRef<THREE.Mesh>(null), kula = useRef<THREE.Group>(null)
  const F = useMemo(() => [NIDUR, UPP, INN, UT].map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), heili = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d0a0b8', transparent: true, opacity: 0.16, roughness: 0.75, depthWrite: false }), []), w = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (dingull.current) { dingull.current.scale.setScalar(1 + 0.35 * b.current * (0.7 + 0.3 * Math.sin(t * 4))); (dingull.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.2 + 0.9 * b.current } if (kula.current) kula.current.scale.setScalar(0.72 + 0.28 * Math.min(1, k.current * 1.6) + 0.015 * Math.sin(t * 2)) })
  const straumur = (kv: number, hve: () => number, n: number) => (i: number, t: number, o: THREE.Object3D) => { if ((i + 0.5) / n > hve()) return false; const u = (slembi(i, 7 + kv) + t * 0.16) % 1; F[kv].getPointAt(u, w); o.position.copy(w); o.position.x += (slembi(i, 8) - 0.5) * 0.34; o.position.y += (slembi(i, 9) - 0.5) * 0.3; o.position.z += (slembi(i, 10) - 0.5) * 0.3; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0.25, 0]} scale={sima ? 0.48 : 0.98}>
    <group position={[0, 2.05, 0]} rotation={[0, -0.9, 0]} scale={1.75}><group position={[0, -7.02, 0.08]}>{['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'midheili', 'bru', 'maenukylfa'].map((n) => <mesh key={n} geometry={h[n]} material={heili} renderOrder={4} raycast={() => null} />)}</group></group>
    <mesh ref={dingull} position={[0, 1.55, 0.3]} raycast={() => null}><sphereGeometry args={[0.17, 32, 24]} /><meshPhysicalMaterial color="#6fb8ff" emissive="#6fb8ff" emissiveIntensity={0.4} roughness={0.4} clearcoat={0.5} /></mesh>
    <group ref={kula} position={[0, -1.85, 0]} rotation={[0, 0, kirtill === 'eista' ? 0.25 : 1.4]}>
      <mesh scale={[0.52, 0.7, 0.5]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /><meshPhysicalMaterial color={kirtill === 'eista' ? '#e8b8a0' : '#f0b0a8'} roughness={0.5} clearcoat={0.5} transparent opacity={kirtill === 'eista' ? 0.95 : 0.45} depthWrite={false} /></mesh>
      {kirtill === 'eista' ? <mesh position={[-0.42, 0.14, 0]} rotation={[0, 0, -0.35]} raycast={() => null}><capsuleGeometry args={[0.13, 0.85, 10, 20]} /><meshPhysicalMaterial color="#c98a78" roughness={0.5} clearcoat={0.4} /></mesh>
        : <Agnir n={26} litur="#ffd0a0" ljos={0.2} f={(i, t, o) => { if ((i + 0.5) / 26 > k.current * 1.3) return false; const a = i * 2.4, r = Math.sqrt((i + 0.5) / 26); o.position.set(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.56, 0.12); o.scale.setScalar(0.06 + 0.07 * slembi(i, 3) + 0.004 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>}
    </group>
    <Agnir n={110} litur="#6fb8ff" ljos={0.3} r={0.075} f={straumur(0, () => b.current, 110)} />
    <Agnir n={60} litur={lit} ljos={0.3} r={0.085} f={straumur(1, () => k.current, 60)} />
    <Agnir n={60} litur={lit} ljos={0.3} r={0.085} f={straumur(3, () => k.current, 60)} />
    <Agnir n={60} litur="#b8f08a" ljos={0.3} r={0.085} f={straumur(2, () => l.current, 60)} />
    <Merki position={[-2.1, 0.55, 0.3]} hlid={sima ? 0 : -14} texti="LH og FSH" flokkur="daufur" /><Merki position={[2.15, 0.35, 0.3]} hlid={sima ? 0 : 14} texti={s.lyf ? `${hormon} úr lyfi` : hormon} flokkur="daufur" />
    <Merki position={[0, 1.15, 0.5]} texti="Heiladingull" flokkur="daufur" /><Merki position={[0, -2.75, 0]} texti={nafn} flokkur="daufur" />
    <Merki key={s.merki} position={[0, -0.25, 0.4]} texti={s.merki} flokkur="fremst" />
  </group>
}

/* ---------- Hundrað manns ---------- */
const ROD = (() => { const u = new Array<number>(100); Array.from({ length: 100 }, (_, i) => ({ i, r: slembi(i, 135) })).sort((a, b) => a.r - b.r).forEach((q, n) => { u[q.i] = n }); return u })()
/** Mannsmynd án kyneinkenna: búkur og höfuð rennd í einu lagi. */
const MYND = [[0.01, -8.4], [1.7, -8.4], [1.9, -7.8], [1.7, -3], [2.3, 1.8], [2.35, 3], [1.6, 3.9], [0.75, 4.3], [0.75, 4.7], [1.45, 5.5], [1.65, 6.6], [1.4, 7.7], [0.8, 8.3], [0.01, 8.5]]
/** Hundrað manns á gólfi. fjoldi þeirra lýsir. hlutlaust sýnir mannsmyndir án kyneinkenna. */
export function Hundrad({ fjoldi, lit = '#ffc45a', hlutlaust = false }: { fjoldi: number; lit?: string; hlutlaust?: boolean }) {
  const sima = useSima(), g = useNet('folk'), mynd = useMemo(() => new THREE.LatheGeometry(new THREE.CatmullRomCurve3(MYND.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(64).map((q) => new THREE.Vector2(Math.max(0.001, q.x), q.y)), 24), []), S = useRef(new Float32Array(100)), ja = useMemo(() => new THREE.Color(lit), [lit]), nei = useMemo(() => new THREE.Color('#6a5a7a'), [])
  useFrame((_, dt) => { for (let i = 0; i < 100; i++) S.current[i] += ((ROD[i] < fjoldi ? 1 : 0) - S.current[i]) * Math.min(1, Math.min(dt, 0.05) * 3) })
  return <group position={sima ? [0.2, 0.6, 0] : [0.8, -0.8, 0]} scale={sima ? 0.52 : 0.9}>
    <Agnir n={100} litur="#fff" lita={(i, c) => { c.copy(nei).lerp(ja, S.current[i]) }} f={(i, t, o) => { const k = 0.072; o.position.set(((i % 10) - 4.5 + (slembi(i, 92) - 0.5) * 0.2) * 0.72, 8.4 * k + 0.05 * S.current[i] * (1 + Math.sin(t * 2 + i)), (4.5 - Math.floor(i / 10) + (slembi(i, 93) - 0.5) * 0.2) * 0.82); o.rotation.y = (slembi(i, 94) - 0.5) * 0.5; o.scale.setScalar(k) }}><primitive object={hlutlaust ? mynd : g.mid} attach="geometry" /></Agnir>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} raycast={() => null}><circleGeometry args={[6, 72]} /><shaderMaterial transparent depthWrite={false} vertexShader="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader="varying vec2 u;void main(){gl_FragColor=vec4(.2,.12,.26,.8*smoothstep(.5,.2,length(u-.5)));}" /></mesh>
  </group>
}
