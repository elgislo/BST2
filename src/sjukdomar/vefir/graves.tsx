import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aedabutur } from '../../hormon/Ahrif'
import { Blodrur, grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Lag } from './sameiginlegt/pipa'

/** ab: mótefni á TSH-viðtökum. t: skjaldkirtilshormón. tsh: boð frá heiladingli. h: hæð frumnanna. au: þroti á bak við augað. */
const STIG = [
  { ab: 0, t: 0.25, tsh: 0.6, h: 0, au: 0, merki: 'TSH stýrir kirtlinum' },
  { ab: 0.35, t: 0.5, tsh: 0.35, h: 0.3, au: 0, merki: 'Mótefni sest í viðtakann' },
  { ab: 1, t: 1, tsh: 0.03, h: 0.8, au: 0.1, merki: 'Alltaf kveikt á viðtakanum' },
  { ab: 1, t: 1, tsh: 0.02, h: 1, au: 0.5, merki: 'Eggbúið er ofvirkt' },
  { ab: 1, t: 1, tsh: 0.02, h: 1, au: 1, merki: 'Eggbúið er ofvirkt' },
]
const EGG: P3 = [-1.75, 0.75, 0], RE = 1.75, AED = -2.85, AUGA: P3 = [3.25, 0.75, 0], UPP = new THREE.Vector3(0, 1, 0), NV = 60, MV = 18
const FRUMUR = gull(190).filter((v) => v.z < 0.12), JADAR = Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2)
const IRIS = /* glsl */ `vec3 q=normalize(vO);float d=acos(clamp(q.x,-1.,1.)),n=vs(vec3(q.yz*22.,d*3.));vec3 lit=mix(vec3(.12,.3,.42),vec3(.35,.6,.66),n);
diffuseColor.rgb=mix(diffuseColor.rgb,lit,smoothstep(.56,.53,d));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.01),smoothstep(.24,.22,d));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.12,.1),smoothstep(.66,.76,vs(q*vec3(5.,15.,15.)))*smoothstep(.6,.9,d)*.7*kR);`
/** Augnvöðvar ofan og neðan við augað. Miðlínan er geymd svo hægt sé að breyta þykktinni. */
const VODVAR = [1, -1].map((m) => { const c = new THREE.CatmullRomCurve3(([[-1.55, 0.12 * m, -0.05], [-0.8, 0.62 * m, 0], [-0.2, 0.86 * m, 0], [0.3, 0.76 * m, 0]] as P3[]).map((p) => new THREE.Vector3(...p))); return { c, mid: Array.from({ length: NV + 1 }, (_, i) => c.getPointAt(i / NV)) } })
/** Eggbú sem mótefni halda stöðugt í gangi og auga sem þrýstist fram þegar vefurinn á bak við það þrútnar. */
export function Ofvirkni({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), A = useMjukt(a.ab, 0.7), H = useMjukt(a.t, 0.7), TS = useMjukt(a.tsh, 0.8), F = useMjukt(a.h, 0.5), AU = useMjukt(a.au, 0.5), kv = useRef<THREE.Mesh>(null), auga = useRef<THREE.Group>(null), lok = useRef<(THREE.Group | null)[]>([]), taug = useRef<THREE.Mesh>(null), T = useRef(0), sid = useRef(NaN)
  const fr = useMemo(() => new RoundedBoxGeometry(0.4, 1, 0.4, 4, 0.1), []), kj = useVef({ a: '#f0a83a', b: '#b8661e', tid: 1.6, hryf: 0.02, gljai: 0.9 }), fita = useVef({ a: '#f2cf72', b: '#c08a34', tid: 5, hryf: 0.03, gljai: 0.6 }), vodvi = useVef({ a: '#c0504a', b: '#7a2428', tid: 6, hryf: 0.04, gljai: 0.5 }), bein = useVef({ a: '#ead9bc', b: '#b89c74', tid: 4, hryf: 0.03, gljai: 0.3, tvihlida: true }), hud = useVef({ a: '#c98a6c', b: '#96583f', tid: 6, hryf: 0.03, gljai: 0.3, tvihlida: true }), taugin = useVef({ a: '#f0dc9a', b: '#b09048', tid: 5, hryf: 0.02, gljai: 0.4 })
  const { e: hvita, u: uh } = useBodefni({ a: '#f4efe6', b: '#dcc8bc', tid: 3, hryf: 0.004, gljai: 1 }, 'augnhvita', IRIS, { kR: 0 })
  const y = useMemo(() => { const c = (x: number, h: number, w: number) => new THREE.CapsuleGeometry(0.034, 0.2, 6, 10).rotateZ(w).translate(x, h, 0); return mergeGeometries([c(0, 0.1, 0), c(-0.08, -0.12, -0.6), c(0.08, -0.12, 0.6)]) }, [])
  const vg = useMemo(() => VODVAR.map((v) => { const g = new THREE.TubeGeometry(v.c, NV, 1, MV); return { g, f: Float32Array.from(g.attributes.position.array) } }), []), tg = useMemo(() => grein([[-1.7, 0, -0.1], [-1.2, 0.1, -0.1], [-0.4, 0, -0.05]], 0.13, 0.13), [])
  const haed = () => lerp(0.42, 0.78, F.current), innri = () => (RE - haed()) * lerp(0.99, 0.8, F.current)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const u = AU.current; kv.current?.scale.setScalar(innri()); auga.current?.position.set(0.55 * u, 0, 0); if (taug.current) taug.current.position.x = 0.35 * u; uh.kR.value = u
    const b = Math.exp(-((((T.current % 4.5) - 1) / 0.09) ** 2)) * (1 - 0.35 * u); lok.current.forEach((l, i) => { if (!l) return; l.rotation.z = (i ? -1 : 1) * lerp(0.6, 1.08, u) * (1 - b); l.position.x = 0.42 * u })
    if (Math.abs(u - sid.current) <= 0.002) return
    sid.current = u; vg.forEach(({ g, f }, m) => { const P = g.attributes.position; for (let i = 0; i <= NV; i++) { const q = i / NV, c = VODVAR[m].mid[i], r = lerp(0.06, 0.13, Math.sin(Math.PI * q)) * (1 + 1.25 * u * Math.sin(Math.PI * Math.min(1, q * 1.15))), dx = 0.55 * u * q; for (let j = 0; j <= MV; j++) { const n = i * (MV + 1) + j; P.setXYZ(n, c.x + (f[n * 3] - c.x) * r + dx, c.y + (f[n * 3 + 1] - c.y) * r, c.z + (f[n * 3 + 2] - c.z) * r) } } P.needsUpdate = true; g.computeVertexNormals() })
  })
  const v = useMemo(() => new THREE.Vector3(), []), setjaFrumu = (n: THREE.Vector3, i: number, t: number, o: THREE.Object3D) => { const h = haed(), r = RE - h / 2; o.position.set(EGG[0] + n.x * r, EGG[1] + n.y * r, n.z * r); o.quaternion.setFromUnitVectors(UPP, n); o.scale.set(1.02, h * (1 + 0.03 * F.current * Math.sin(t * 3 + i)), 1.02) }
  /** Viðtaki yst á jaðri eggbúsins sem snýr að áhorfanda. */
  const vidt = (i: number) => { const w = JADAR[i % 22]; return { w, x: EGG[0] + Math.cos(w) * RE, y: EGG[1] + Math.sin(w) * RE } }
  const tott = (u: number) => Math.sin((u * Math.PI) / 2)
  return <group position={sima ? [-0.15, 0.95, 0] : [0.75, 0.35, 0]} scale={sima ? 0.45 : 0.92}>
    <Agnir n={FRUMUR.length} litur="#e08a9a" ljos={0.05} f={(i, t, o) => setjaFrumu(FRUMUR[i], i, t, o)}><primitive object={fr} attach="geometry" /></Agnir>
    <Agnir n={22} litur="#e79aa6" ljos={0.05} f={(i, t, o) => setjaFrumu(v.set(Math.cos(JADAR[i]), Math.sin(JADAR[i]), 0.06).normalize(), i, t, o)}><primitive object={fr} attach="geometry" /></Agnir>
    <Agnir n={22} litur="#5a2f6e" ljos={0.04} f={(i, _t, o) => { const r = RE - haed() * 0.35; o.position.set(EGG[0] + Math.cos(JADAR[i]) * r, EGG[1] + Math.sin(JADAR[i]) * r, 0.27); o.scale.set(0.11, 0.11, 0.05) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <group position={EGG}><mesh ref={kv} rotation={[-Math.PI / 2, 0, 0]} material={kj} raycast={() => null}><sphereGeometry args={[1, 64, 30, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /></mesh><Kvika r={innri} f={() => F.current} /></group>
    <Agnir n={22} litur="#f4e2c0" ljos={0.2} f={(i, _t, o) => { const { w, x, y } = vidt(i); o.position.set(x, y, 0.16); o.rotation.z = w - Math.PI / 2 }}><cylinderGeometry args={[0.09, 0.045, 0.16, 16]} /></Agnir>
    {/* TSH kemur, kveikir og fer. Mótefnin sitja áfram. */}
    <Agnir n={34} litur="#5fe0e8" ljos={0.8} f={(i, t, o) => { if (slembi(i, 1) > TS.current) return false; const { w, x, y } = vidt(i * 5 + 2), u = (slembi(i, 2) + t * 0.12) % 1, d = u < 0.4 ? lerp(1.3, 0.14, mjuk(0, 1, u / 0.4)) : u < 0.55 ? 0.14 : lerp(0.14, 1.4, mjuk(0, 1, (u - 0.55) / 0.45)); o.position.set(x + Math.cos(w) * d, Math.max(-2.3, y + Math.sin(w) * d), 0.24); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Agnir n={22} litur="#a8e87a" ljos={0.45} f={(i, t, o) => { const k = mjuk(slembi(i, 3) * 0.75, slembi(i, 3) * 0.75 + 0.25, A.current); if (k < 0.02) return false; const { w, x, y } = vidt(i), d = lerp(1.8, 0.24, k); o.position.set(x + Math.cos(w) * d, y + Math.sin(w) * d, 0.24); o.rotation.set(0, 0, w - Math.PI / 2 + 0.1 * Math.sin(t * 2 + i)); o.scale.setScalar(k * 1.15) }}><primitive object={y} attach="geometry" /></Agnir>
    <Agnir n={16} litur="#a8e87a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 4) > A.current * 0.9) return false; o.position.set(EGG[0] + lerp(-2.7, 2.6, slembi(i, 5)) + 0.1 * Math.sin(t * 0.6 + i), lerp(-2.1, 3, slembi(i, 6)) + 0.1 * Math.cos(t * 0.5 + i), 0.5); if (Math.hypot(o.position.x - EGG[0], o.position.y - EGG[1]) < RE + 0.55) return false; o.rotation.z = i + 0.4 * Math.sin(t * 0.4 + i) }}><primitive object={y} attach="geometry" /></Agnir>
    <Aedabutur y={AED} r={0.5} l={16} korn={22} />
    <Agnir n={170} litur="#ffd84a" ljos={0.9} r={0.06} f={(i, t, o) => { if (slembi(i, 7) > H.current) return false; const u = (slembi(i, 8) + t * 0.085) % 1, w = -Math.PI / 2 + (slembi(i, 9) - 0.5) * 2.3, x = EGG[0] + Math.cos(w) * RE; if (u < 0.45) o.position.set(x, lerp(EGG[1] + Math.sin(w) * (RE - 0.3), AED, mjuk(0, 1, u / 0.45)), 0.45); else o.position.set(x + (u - 0.45) * 13, AED + (slembi(i, 10) - 0.5) * 0.65, 0.35); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Augntóttin séð frá hlið */}
    <group position={AUGA} rotation={[0.05, -1, 0]} scale={1.1}>
      <Lag x0={-1.75} x1={0.45} n={40} inn={(u) => lerp(0.3, 1.16, tott(u))} ut={(u) => lerp(0.46, 1.36, tott(u))} efni={bein} lykill={() => 1} />
      <Blodrur n={90} e={fita} f={(i, t, o) => { const u = slembi(i, 11) * 0.78, w = slembi(i, 12) * Math.PI * 2, q = Math.sqrt(slembi(i, 13)) * (lerp(0.3, 1.16, tott(u)) - 0.14); o.position.set(-1.75 + u * (2.2 + 0.18 * AU.current), Math.sin(w) * q, -Math.abs(Math.cos(w)) * q - 0.05); o.scale.setScalar(lerp(0.55, 0.95, AU.current) * (0.8 + 0.4 * slembi(i, 14)) * (1 + 0.01 * Math.sin(t + i))) }} />
      {vg.map((q, i) => <mesh key={i} geometry={q.g} material={vodvi} frustumCulled={false} raycast={() => null} />)}<mesh ref={taug} geometry={tg} material={taugin} raycast={() => null} />
      <group ref={auga}><mesh material={hvita} scale={0.72} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh><mesh position={[0.3, 0, 0]} raycast={() => null}><sphereGeometry args={[0.47, 40, 28]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.14} roughness={0.02} clearcoat={1} depthWrite={false} /></mesh></group>
      {[0, 1].map((i) => <group key={i} ref={(l) => { lok.current[i] = l }}><mesh material={hud} rotation={[0, i ? Math.PI : 0, 0]} scale={0.8} raycast={() => null}><Lok nedra={i === 1} /></mesh></group>)}
      <Agnir n={26} litur="#8f7ae8" ljos={0.2} r={0.075} f={(i, t, o) => { if (slembi(i, 15) > AU.current) return false; o.position.set(lerp(-1.3, -0.35, slembi(i, 16)) + 0.04 * Math.sin(t + i), (slembi(i, 17) - 0.5) * 1.1, 0.12 + 0.1 * slembi(i, 18)) }} />
      <Merki position={[-0.6, 1.3, 0.1]} hlid={0} texti={a.au > 0.3 ? 'Bólginn vefur ýtir auganu fram' : 'Augntótt frá hlið'} flokkur={a.au > 0.3 ? 'fremst' : 'daufur'} />
    </group>
    <Merki position={[EGG[0] - 1.2, EGG[1] + 1.35, 0.4]} hlid={sima ? 0 : -40} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />{!sima && <Merki position={[EGG[0], EGG[1], 0.5]} texti="Forði" flokkur="daufur" />}<Merki position={[2.2, AED, 0.7]} texti={a.t > 0.6 ? 'Mikið T₃ og T₄ í blóði' : 'T₃ og T₄ í blóði'} flokkur={a.t > 0.6 ? '' : 'daufur'} />
  </group>
}
/** Augnlok: fjórðungur úr kúluskel sem nær frá brúninni fram að miðju augans. Neðra lokið er spegilmynd. */
function Lok({ nedra }: { nedra: boolean }) {
  const g = useMemo(() => { const n = 30, m = 14, P: number[] = [], ix: number[] = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const h = (j / m) * 1.05, b = (i / n - 0.5) * 2.1, x = Math.cos(h) * Math.cos(b), y = Math.sin(h) * (nedra ? -1 : 1), z = Math.cos(h) * Math.sin(b); P.push(nedra ? -x : x, y, z) } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; ix.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1) } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(ix); q.computeVertexNormals(); return q }, [nedra])
  return <primitive object={g} attach="geometry" />
}
/** Skurðflötur forðans. Jaðarinn verður tenntur þegar frumurnar taka hratt úr honum. */
function Kvika({ r, f }: { r: () => number; f: () => number }) {
  const e = useVef({ a: '#ffc05a', b: '#d8842c', tid: 1.4, hryf: 0.01, gljai: 0.9 }), g = useMemo(() => new THREE.CircleGeometry(1, 180), []), sid = useRef(NaN)
  useFrame(() => { const k = r() * 10 + f(); if (Math.abs(k - sid.current) < 0.002) return; sid.current = k; const P = g.attributes.position; for (let i = 1; i < P.count; i++) { const w = ((i - 1) / 180) * Math.PI * 2, q = r() * (1 - 0.13 * f() * Math.abs(Math.sin(w * 11))); P.setXY(i, Math.cos(w) * q, Math.sin(w) * q) } P.needsUpdate = true })
  return <mesh geometry={g} material={e} position={[0, 0, 0.1]} raycast={() => null} />
}
