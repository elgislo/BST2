import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur, blodkorn, geoUr, useGler } from '../hormon/Ahrif'
import { Agnir, Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { EFRI, NEDRI, S, tif } from './likan'

type P3 = [number, number, number]
export const LIT = { g: '#7fe0b0', i: '#6aa8ff', k: '#ff9a3d' }
const Oct = ({ r = 0.15 }) => <octahedronGeometry args={[r]} />

function Liffaeri({ u, n, stad, s, litur, glod, snu = 0 }: { u: string; n: string; stad: P3; s: number; litur: string; glod: () => number; snu?: number }) {
  const { g, mid } = geoUr(u, n), m = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(() => { if (m.current) m.current.emissiveIntensity = 0.05 + glod() * 0.4 })
  return <group position={stad} scale={s} rotation={[0, snu, 0]}><mesh geometry={g[n]} position={mid[n].clone().negate()}><meshPhysicalMaterial ref={m} color={litur} emissive={litur} roughness={0.4} clearcoat={0.55} clearcoatRoughness={0.3} envMapIntensity={0.35} /></mesh></group>
}
/** Glýkógen: greinótt keðja úr glúkósa sem stækkar og minnkar. */
function Glykogen({ stad, magn, s = 1 }: { stad: P3; magn: () => number; s?: number }) {
  return <group position={stad} scale={s}><Agnir n={90} litur="#4fd49a" ljos={0.2} f={(i, _t, o) => { if (i >= magn() * 90) return false; const a = (i % 5) * 1.257 + Math.floor(i / 25) * 0.5, d = 0.14 + Math.floor(i / 5) * 0.05; o.position.set(Math.cos(a + d * 1.4) * d * 1.25, Math.sin(a + d * 1.4) * d, (slembi(i) - 0.5) * 0.3); o.rotation.set(i, i * 2, 0) }}><Oct r={0.1} /></Agnir></group>
}
const DYR = [1.1, 2.1, 3.1, 4.1]
function Dyr({ x }: { x: number }) {
  const a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => { const k = 0.1 + mjuk(0.03, 0.55, S.upptaka) * 0.16, m = Math.min(1, dt * 5); if (a.current && b.current) { a.current.position.x += (-k - a.current.position.x) * m; b.current.position.x += (k - b.current.position.x) * m } })
  return <group position={[x, -1.72 - Math.abs(x - 2.6) * 0.1, 0.3]}>{[a, b].map((r, i) => <mesh key={i} ref={r}><capsuleGeometry args={[0.1, 0.36, 8, 16]} /><meshPhysicalMaterial color="#c9a2ff" emissive="#7a4ad0" emissiveIntensity={0.25} roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>)}</group>
}

/** Þarmar, lifur, bris og vöðvi tengd með einni æð. */
export function Stjornbord() {
  const vodvi = useGler('#ff7a7a', 0.95), korn = useMemo(blodkorn, []), st = useMemo(() => new Float32Array(190), [])
  useFrame((_, dt) => tif(Math.min(dt, 0.05)))
  return (
    <group position={[0.5, 0, 0]}>
      <Liffaeri u="./models/liffaeri.glb" n="smatharmar" stad={[-3.3, -2.75, 0]} s={1.05} litur="#c98a7a" glod={() => S.inn} />
      <Liffaeri u="./models/likami.glb" n="lifur" stad={[-2.9, 2.55, -0.4]} s={1.65} litur="#8a3527" glod={() => Math.max(S.losun, S.i) * 0.6} />
      <Liffaeri u="./models/likami.glb" n="bris" stad={[2.7, 2.35, 0]} s={2.5} litur="#d8a850" glod={() => Math.max(S.i, S.k)} />
      <group position={[2.6, -2.75, 0]}>
        <mesh scale={[2.7, 1.05, 1.1]} material={vodvi} renderOrder={4}><sphereGeometry args={[1, 64, 40]} /></mesh>
        {[-0.45, 0, 0.45].map((y) => <mesh key={y} position={[0, y, -0.2]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.13, 0.13, 4.2 - Math.abs(y) * 1.6, 16]} /><meshPhysicalMaterial color="#a3333c" roughness={0.5} envMapIntensity={0.3} /></mesh>)}
      </group>
      <Glykogen stad={[-3.1, 2.5, 1.25]} magn={() => S.lifur} s={1.15} /><Glykogen stad={[2.7, -2.85, 0.75]} magn={() => S.vodvi} s={0.85} />
      {DYR.map((x) => <Dyr key={x} x={x} />)}
      <Aedabutur y={0} r={0.72} l={12.5} korn={0} />
      <Agnir n={16} litur="#c8262c" f={(i, t, o) => { const u = ((i + slembi(i) * 0.6) / 16 + t * 0.045) % 1; o.position.set((u - 0.5) * 12, (slembi(i, 1) - 0.5) * 0.7, (slembi(i, 2) - 0.5) * 0.7); o.rotation.set(t * 0.7 + i, i * 2, 0); o.scale.setScalar(0.95 * mjuk(0, 0.05, u) * (1 - mjuk(0.95, 1, u))) }}><primitive object={korn} attach="geometry" /></Agnir>
      <Agnir n={190} litur={LIT.g} ljos={0.45} f={(i, t, o, dt) => { st[i] += ((i < S.g * 73 ? 1 : 0) - st[i]) * Math.min(1, dt * 4); if (st[i] < 0.02) return false; const u = (slembi(i) + t * 0.045) % 1; o.position.set((u - 0.5) * 12, (slembi(i, 1) - 0.5) * 1.05, (slembi(i, 2) - 0.5) * 1.05); o.rotation.set(t + i, i, 0); o.scale.setScalar(st[i] * mjuk(0, 0.05, u) * (1 - mjuk(0.95, 1, u))) }}><Oct /></Agnir>
      <Fljot leid={[[-3.1, -2.3, 0.8], [-3, -1.3, 0.7], [-2.2, -0.3, 0.2]]} n={36} litur={LIT.g} magn={() => S.inn} hradi={0.3}><Oct /></Fljot>
      <Fljot leid={[[-4.4, 0.2, 0], [-3.9, 1, 0.6], [-3.3, 2.1, 1.1]]} n={34} litur={LIT.g} magn={() => S.i * 1.1 * (S.madur === 't2' ? 0.28 : 1)} hradi={0.26} dreif={0.14}><Oct /></Fljot>
      <Fljot leid={[[-2.7, 2.1, 1.1], [-1.9, 1.1, 0.6], [-1.3, 0.2, 0]]} n={40} litur={LIT.g} magn={() => S.losun} hradi={0.28} dreif={0.14}><Oct /></Fljot>
      {DYR.map((x) => <Fljot key={x} leid={[[x - 0.8, 0, 0.2], [x, -1, 0.35], [x, -1.75, 0.3], [2.7 + (x - 2.7) * 0.3, -2.7, 0.7]]} n={14} litur={LIT.g} magn={() => S.upptaka * 1.15} hradi={0.24} dreif={0.06}><Oct /></Fljot>)}
      <Fljot leid={[[2.6, 1.9, 0.4], [2.1, 0.9, 0.5], [2.4, 0, 0.4], [3, -0.8, 0.7], [2.6, -1.5, 0.8]]} n={44} litur={LIT.i} ljos={1} magn={() => S.i} hradi={0.17} dreif={0.5} r={0.085} />
      <Fljot leid={[[1.6, 2.1, 0.4], [0.6, 0.8, 0.5], [-0.8, 0.1, 0.4], [-1.6, 0.8, 0.8], [-2.4, 1.9, 1.1]]} n={44} litur={LIT.k} ljos={0.9} magn={() => S.k} hradi={0.17} dreif={0.16} r={0.095} />
      <Fljot leid={[[1.9, 2, 0.4], [0.2, 0.6, 0.6], [-2.5, 0.2, 0.5], [-3.8, 1, 0.9], [-3.6, 1.9, 1.2]]} n={36} litur={LIT.i} ljos={1} magn={() => S.i} hradi={0.15} dreif={0.16} r={0.085} />
      <Merki position={[-3, 4.1, 0]} texti="Lifur" breyta={(e) => { e.textContent = `Lifur: glýkógen ${Math.round(S.lifur * 100)}%` }} />
      <Merki position={[2.7, 3.55, 0]} texti="Bris" /><Merki position={[2.7, -4.1, 0]} texti="Vöðvi" breyta={(e) => { e.textContent = `Vöðvi: glýkógen ${Math.round(S.vodvi * 100)}%` }} /><Merki position={[-3.3, -4.55, 0]} texti="Smáþarmar" />
      <Merki position={[4.9, 1.05, 0]} texti="Blóð" flokkur="daufur" />
      <Merki position={[2.1, 1.15, 0.6]} hlid={34} texti="Insúlín" flokkur="efni bla" breyta={(e) => { e.style.setProperty('--c', LIT.i); e.style.opacity = String(mjuk(0.05, 0.2, S.i)) }} />
      <Merki position={[0.5, 1.25, 0.6]} hlid={-34} texti="Glúkagon" flokkur="efni" breyta={(e) => { e.style.setProperty('--c', LIT.k); e.style.opacity = String(mjuk(0.08, 0.25, S.k)) }} />
    </group>
  )
}
export const astandG = () => (S.g > EFRI ? 'hatt' : S.g < NEDRI ? 'lagt' : 'edlilegt')

/** Losun insúlíns úr beta-frumu. stig er glúkósi í blóði, 0 til 1. */
export const BETA = { g: 0.2, m: 0.2 }
export function Betafruma({ skref }: { skref: number }) {
  const him = useGler('#ffcf7a', 0.95), hv = useGler('#ff9a5a', 1.1), pump = useRef<THREE.Group>(null), kg = useRef<THREE.Group>(null), cg = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    BETA.m += (BETA.g - BETA.m) * Math.min(1, dt * 1.4)
    const o = BETA.m, k = 0.24 - 0.13 * mjuk(0.35, 0.62, o), c = 0.1 + 0.14 * mjuk(0.5, 0.72, o)
    kg.current?.children.forEach((x, i) => x.position.setX((i ? 1 : -1) * k)); cg.current?.children.forEach((x, i) => x.position.setX((i ? 1 : -1) * c))
  })
  const G = () => 0.12 + BETA.m * 0.88, atp = () => mjuk(0.25, 0.7, BETA.m), ka = () => 1 - mjuk(0.35, 0.62, BETA.m), ca = () => mjuk(0.5, 0.75, BETA.m), los = () => mjuk(0.58, 0.85, BETA.m)
  const Gong = ({ r, litur, stad, snu }: { r: React.RefObject<THREE.Group | null>; litur: string; stad: P3; snu: number }) => <group ref={r} position={stad} rotation={[0, 0, snu]}>{[-1, 1].map((i) => <mesh key={i} position={[i * 0.2, 0, 0]}><capsuleGeometry args={[0.16, 0.5, 8, 18]} /><meshPhysicalMaterial color={litur} emissive={litur} emissiveIntensity={0.2} roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>)}</group>
  const f = (i: number) => (skref === i ? '' : 'daufur')
  return (
    <group position={[0.5, 0.35, 0]}>
      <mesh scale={[4.3, 2.7, 2.1]} material={him} renderOrder={4}><sphereGeometry args={[1, 72, 48]} /></mesh>
      <mesh position={[-0.2, 1.1, -0.9]}><sphereGeometry args={[0.75, 36, 28]} /><meshPhysicalMaterial color="#6a3a9a" roughness={0.5} envMapIntensity={0.3} /></mesh>
      <group position={[-0.9, -0.55, 0.3]} rotation={[0, 0, 0.15]}><mesh scale={[1.15, 0.55, 0.55]} material={hv} renderOrder={3}><sphereGeometry args={[1, 48, 32]} /></mesh>{[-0.7, -0.35, 0, 0.35, 0.7].map((x) => <mesh key={x} position={[x, 0, 0]} scale={[0.05, 0.38 * Math.sqrt(1.1 - x * x), 0.3]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#f0823a" emissive="#f0823a" emissiveIntensity={0.3} /></mesh>)}</group>
      <Gong r={pump} litur="#c9a2ff" stad={[-4.15, -0.4, 0.3]} snu={Math.PI / 2 - 0.15} /><Gong r={kg} litur="#6adfe0" stad={[-1.7, 2.45, 0.3]} snu={0.22} /><Gong r={cg} litur="#ff7fb0" stad={[2.5, 2.15, 0.3]} snu={-0.45} />
      <Agnir n={46} litur={LIT.g} ljos={0.45} f={(i, t, o) => { if (i > G() * 46) return false; const u = (slembi(i) + t * 0.05) % 1; o.position.set(-5.6 + Math.sin(t * 0.6 + i) * 0.35 + slembi(i, 2) * 0.7, -3.3 + u * 6.6, (slembi(i, 1) - 0.5) * 1.4); o.rotation.set(t + i, i, 0) }}><Oct /></Agnir>
      {skref >= 0 && <Fljot leid={[[-5.5, -0.5, 0.3], [-4.1, -0.4, 0.3], [-2.8, -0.3, 0.3], [-1.6, -0.6, 0.3]]} n={26} litur={LIT.g} magn={G} hradi={0.2} dreif={0.06}><Oct /></Fljot>}
      <Fljot leid={[[-0.2, -0.3, 0.4], [-0.6, 0.9, 0.5], [-1.6, 2.1, 0.4]]} n={26} litur="#ffd84a" ljos={0.9} magn={atp} hradi={0.22} dreif={0.12} />
      <Fljot leid={[[-0.9, 0.9, 0.4], [-1.65, 2.2, 0.3], [-2, 3.7, 0.3]]} n={24} litur="#6adfe0" magn={ka} hradi={0.26} dreif={0.06} />
      <Fljot leid={[[3.4, 3.7, 0.3], [2.5, 2.2, 0.3], [2, 1, 0.3], [2.3, -0.6, 0.3]]} n={34} litur="#ff7fb0" ljos={0.8} magn={ca} hradi={0.26} dreif={0.1} />
      <Agnir n={26} litur={LIT.i} ljos={0.35} f={(i, t, o) => { const heima: P3 = [1 + slembi(i) * 2.3, -0.2 - slembi(i, 1) * 1.2, (slembi(i, 2) - 0.5) * 1.6]; const u = (slembi(i, 3) + t * 0.1) % 1, fer = slembi(i, 4) < los(); if (!fer) { o.position.set(...heima); o.position.y += Math.sin(t + i) * 0.05; return } const yb = -2.7 * Math.sqrt(1 - (heima[0] / 4.3) ** 2) + 0.2; o.position.set(heima[0], THREE.MathUtils.lerp(heima[1], yb, mjuk(0, 0.6, u)), heima[2] * (1 - u)); o.scale.setScalar(1 - mjuk(0.6, 0.72, u)) }}><sphereGeometry args={[0.2, 24, 18]} /></Agnir>
      <Agnir n={110} litur={LIT.i} ljos={0.9} f={(i, t, o) => { if (slembi(i, 4) > los()) return false; const u = (slembi(i) + t * 0.13) % 1, x = 1 + slembi(i, 1) * 2.4; o.position.set(x + u * (slembi(i, 5) - 0.2) * 2.4, -2.25 - mjuk(0, 0.7, u) * (0.9 + slembi(i, 2) * 0.8), (slembi(i, 3) - 0.5) * (0.4 + u)); o.scale.setScalar(mjuk(0, 0.08, u) * (1 - mjuk(0.85, 1, u))) }}><sphereGeometry args={[0.065, 12, 10]} /></Agnir>
      <Aedabutur y={-3.6} r={0.6} l={12.5} korn={12} />
      <Merki position={[-4.3, 0.35, 0.4]} texti="GLUT1 og GLUT2" flokkur={f(0)} /><Merki position={[-2.4, -0.95, 0.4]} texti="Glúkókínasi" flokkur={f(1)} /><Merki position={[-0.7, -1.4, 0.4]} texti="Hvatberi myndar ATP" flokkur={f(2)} />
      <Merki position={[-2.6, 3, 0.3]} texti="K⁺-göng" flokkur={f(3)} breyta={(e) => { e.textContent = `K⁺-göng: ${ka() > 0.5 ? 'opin' : 'lokuð'}` }} />
      <Merki position={[0.4, 3.05, 0]} texti="Himnuspenna" flokkur={f(4)} breyta={(e) => { e.textContent = ca() > 0.4 ? 'Himnan er afskautuð' : 'Himnan er í hvíld' }} />
      <Merki position={[3.7, 2.75, 0.3]} texti="Ca²⁺ streymir inn" flokkur={f(5)} breyta={(e) => { e.textContent = ca() > 0.4 ? 'Ca²⁺ streymir inn' : 'Lítið Ca²⁺ í frumunni' }} /><Merki position={[3.5, -1.1, 0.6]} texti="Seytikorn með insúlíni" flokkur={f(6)} />
      <Merki position={[-3, -4.45, 0]} texti="Blóð" flokkur="daufur" />
    </group>
  )
}

export type Teg = 'b' | 'a' | 'd' | 'x'
export const TLIT: Record<Teg, string> = { b: LIT.i, a: LIT.k, d: '#e06ab0', x: '#a9a3bd' }
/** Briseyja sem klasi frumna, opnuð með sneiðingu. */
export function Eyja({ teg, valin, sneid }: { teg: 'madur' | 'mus'; valin: Teg | null; sneid: number }) {
  const g = useRef<THREE.Group>(null)
  const fr = useMemo(() => {
    const p: THREE.Vector3[] = []
    for (let k = 0; p.length < 620 && k < 60000; k++) { const v = new THREE.Vector3(slembi(k) * 2 - 1, slembi(k, 1) * 2 - 1, slembi(k, 2) * 2 - 1); if (v.length() > 1) continue; v.multiplyScalar(2.9); if (p.every((q) => q.distanceToSquared(v) > 0.2)) p.push(v) }
    const rod = p.map((v, i) => ({ v, t: 'b' as Teg, k: teg === 'mus' ? -v.length() + slembi(i, 9) * 0.25 : slembi(i, 9) })).sort((a, b) => a.k - b.k), n = rod.length
    const hl: [Teg, number][] = teg === 'madur' ? [['a', 0.326], ['d', 0.102]] : [['a', 0.18], ['x', 0.05]], ytri = rod.slice(0, Math.round(n * (hl[0][1] + hl[1][1]))).sort((a, b) => slembi(a.v.x * 9.1) - slembi(b.v.x * 9.1))
    let j = 0; for (const [t, h] of hl) for (let i = 0; i < Math.round(h * n) && j < ytri.length; i++) ytri[j++].t = t
    return rod
  }, [teg])
  const lit = useMemo(() => Object.fromEntries(Object.entries(TLIT).map(([k, v]) => [k, new THREE.Color(v)])) as Record<Teg, THREE.Color>, []), st = useMemo(() => new Float32Array(700).fill(1), [])
  const pip = useMemo(() => [[[-3.4, -1.6, 0.4], [-1.6, -0.5, -0.4], [0, 0.5, 0.3], [1.5, 0.3, -0.3], [3.5, 1.6, 0.3]], [[-1.6, -0.5, -0.4], [-0.6, -1.3, 0.3], [0.9, -1, 0.2], [1.5, 0.3, -0.3]], [[0, 0.5, 0.3], [0.3, 1.8, -0.2], [1.1, 3.3, 0.1]]].map((q) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q.map((x) => new THREE.Vector3(...(x as P3)))), 60, 0.13, 12)), [])
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * 0.12 * (sneid > 0.02 ? 0 : 1) })
  return (
    <group position={[0.4, 0, 0]}><group ref={g}>
      <Agnir key={teg} n={fr.length} litur="#fff" lita={(i, c) => { c.copy(lit[fr[i].t]).multiplyScalar(0.75 + slembi(i, 4) * 0.25); if (valin && fr[i].t !== valin) c.multiplyScalar(0.16) }} f={(i, _t, o, dt) => {
        const f = fr[i], v = f.v; st[i] += ((v.z < 3 - sneid * 3.2 ? 1 : 0) - st[i]) * Math.min(1, dt * 7)
        if (st[i] < 0.02) return false
        o.position.copy(v); o.position.z += (1 - st[i]) * 2; o.scale.setScalar(st[i])
      }}><icosahedronGeometry args={[0.27, 3]} /></Agnir>
      {pip.map((x, i) => <mesh key={i} geometry={x}><meshPhysicalMaterial color="#d23238" roughness={0.35} clearcoat={0.6} envMapIntensity={0.35} /></mesh>)}
    </group><Merki position={[2.5, 2.6, 0]} texti="Háræð" flokkur="daufur" /></group>
  )
}
