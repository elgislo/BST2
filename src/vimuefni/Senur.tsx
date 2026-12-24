/** Það sem senur efnanna eiga sameiginlegt. Senur hvers efnis eru í eigin skrá: SenurKok, SenurNik og svo framvegis.
 *  Hver sena fær stöðuna st: 0 án efnis, 1 í vímu, 2 eftir langa notkun. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

export type Senulisti = Record<string, { S: (p: { st: number }) => ReactNode; horn: Horn }>
type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
/** Síminn er mjór, þá eru senurnar minnkaðar svo ekkert lendi utan við. */
export const useMjor = () => useThree((s) => s.size.width < s.size.height)
/** Þrjú vægi sem renna mjúklega á milli staða. */
export function useVaegi(st: number) {
  const a = useMjukt(st === 0 ? 1 : 0, 1.6), b = useMjukt(st === 1 ? 1 : 0, 1.6), c = useMjukt(st === 2 ? 1 : 0, 1.6)
  return { a, b, c }
}
/** Skífulaga rautt blóðkorn með dæld í miðju. */
export const skifa = () => new THREE.LatheGeometry([[0, -0.035], [0.08, -0.05], [0.15, -0.065], [0.2, -0.035], [0.21, 0], [0.2, 0.035], [0.15, 0.065], [0.08, 0.05], [0, 0.035]].map(([x, y]) => new THREE.Vector2(x, y)), 22)
/** Bætir við formbreytingu sem er stýrt með morphTargetInfluences. */
export function breyting(g: THREE.BufferGeometry, f: ((v: THREE.Vector3, i: number) => void)[]) {
  const p = g.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3()
  g.morphTargetsRelative = true
  g.morphAttributes.position = f.map((q) => { const a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { o.fromBufferAttribute(p, i); v.copy(o); q(v, i); v.sub(o).toArray(a, i * 3) } return new THREE.BufferAttribute(a, 3) })
  return g
}

/** Stillir formbreytingu j. Lögunin kemur á eftir möskvanum og því þarf að uppfæra hann í fyrsta sinn. */
export function form(m: THREE.Mesh | null, j: number, w: number) { if (!m?.geometry.morphAttributes.position) return; if (!m.morphTargetInfluences) m.updateMorphTargets(); m.morphTargetInfluences![j] = w }

/* ---------- Taugaendinn: ferjan snýst við ---------- */
const FERJUR: [number, boolean][] = [[-2.25, false], [-1.45, true], [-0.72, false], [0.72, true], [1.45, false], [2.25, true]]
const BOTN = (x: number) => -0.95 + 0.075 * x * x
const BLODRUR = Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, r = 0.42 + 0.36 * Math.sqrt(i); return [Math.cos(a) * r * 1.25, 0.75 + Math.sin(a) * r * 0.72, (slembi(i, 3) - 0.5) * 1.1] as P3 })
/** Sami taugaendi fyrir öll efni sem snúa ferjunni við. Boðefnið, efnið og merkin koma frá hverju efni. */
export interface Losunargerd { bod: string; efni: string; bladra: [string, string, string] }
export function Losun({ st, m }: { st: number; m: Losunargerd }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], him = useGler('#9f8cf0', 0.55), kul = useGler('#8fd0ff', 0.5), klukka = useRef(0), vid = useVef({ a: '#4a5fa8', b: '#26305e', tid: 1.7, hryf: 0.05 }), s = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { klukka.current += Math.min(dt, 0.05) * 0.28 })
  const poki = useMemo(() => { const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, -0.95], [0.8, -0.9], [1.7, -0.75], [2.55, -0.4], [2.95, 0.35], [2.7, 1.25], [1.8, 2], [0.85, 2.45], [0.5, 3], [0.46, 4.6]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(90), 72), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 0.62); g.computeVertexNormals(); return g }, [])
  const nedri = useMemo(() => { const g = new THREE.BoxGeometry(7.4, 0.55, 2.9, 90, 4, 36), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.03 * p.getX(i) ** 2 + 0.05 * Math.sin(p.getX(i) * 2 + p.getZ(i))); g.computeVertexNormals(); return g }, [])
  const opid = (i: number) => (FERJUR[i][1] ? 1 - v.c.current : 1)
  // Dópamín út um ferjur: úr umfrymi, gegnum ferjuna og niður í taugamótin.
  const gegnum = (i: number, u: number, inn: boolean, o: THREE.Object3D) => { const x = FERJUR[i % 6][0], q = inn ? 1 - u : u, y = lerp(0.35, -1.75, q) + 0.075 * x * x, d = Math.abs(q - 0.5) * 2; o.position.set(x + (slembi(i, 1) - 0.5) * 1.3 * d * d, y, 0.75 + (slembi(i, 2) - 0.5) * 0.9 * d * d) }
  return (
    <group position={[mjor ? 0.1 : 0.8, mjor ? 1.05 : 0.42, 0]} scale={mjor ? 0.52 : 0.86}>
      <mesh geometry={poki} material={him} renderOrder={5} raycast={() => null} />
      <mesh geometry={nedri} material={vid} position={[0, -2.75, 0]} raycast={() => null} />
      {BLODRUR.map((b, i) => <mesh key={i} position={b} material={kul} renderOrder={4} raycast={() => null}><sphereGeometry args={[0.31, 28, 20]} /></mesh>)}
      {/* Dópamín í blöðrum. Það lekur út í umfrymið í vímu og birgðirnar eru litlar eftir langa notkun. */}
      <Agnir n={BLODRUR.length * 9} litur={m.bod} ljos={0.35} r={0.062} f={(i, t, o) => { const k = Math.floor(i / 9), w = W(); if (slembi(i, 4) > w[0] + 0.45 * w[1] + 0.35 * w[2]) return false; const b = BLODRUR[k], a = Math.acos(1 - 2 * slembi(i, 5)), c = slembi(i, 6) * 6.283 + t * 0.2, r = 0.19; o.position.set(b[0] + r * Math.sin(a) * Math.cos(c), b[1] + r * Math.cos(a), b[2] + r * Math.sin(a) * Math.sin(c)) }} />
      <Agnir n={60} litur={m.bod} ljos={0.45} r={0.065} f={(i, t, o) => { if (slembi(i, 7) > v.b.current) return false; const b = BLODRUR[i % BLODRUR.length], u = (slembi(i, 8) + t * 0.25) % 1, x = FERJUR[i % 6][0]; o.position.set(lerp(b[0], x, u), lerp(b[1], BOTN(x) + 0.8, u) + 0.2 * Math.sin(u * 3.1), lerp(b[2] + 0.3, 0.75, u)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
      {/* Ferjurnar. Annar helmingurinn hverfur eftir langa notkun. */}
      <Agnir n={36} litur="#5f8ee0" ljos={0.12} f={(i, _t, o) => { const k = Math.floor(i / 6), j = i % 6, q = opid(k); if (q < 0.03) return false; const x = FERJUR[k][0], a = (j / 6) * 6.283; o.position.set(x + Math.cos(a) * 0.2, BOTN(x) + 0.1, 0.75 + Math.sin(a) * 0.2); o.rotation.set(0.12 * Math.sin(a), 0, -0.12 * Math.cos(a)); o.scale.setScalar(q) }}><capsuleGeometry args={[0.1, 0.55, 8, 14]} /></Agnir>
      {/* Venjulegt boð: gusa niður í taugamótin og svo aftur inn um ferjurnar. */}
      <Agnir n={54} litur={m.bod} ljos={0.6} r={0.075} f={(i, _t, o) => { const w = W(), m = w[0] + 0.28 * w[2]; if (slembi(i, 9) > m) return false; const f = (klukka.current + 0.04 * slembi(i, 10)) % 1; if (f < 0.4) { const u = f / 0.4; s.set((slembi(i, 11) - 0.5) * 4.2 * mjuk(0, 1, u), lerp(-0.95, -2.2, mjuk(0, 0.7, u)), 0.55 + (slembi(i, 12) - 0.3) * 0.9 * u); o.position.copy(s) } else { const k = i % 6; if (opid(k) < 0.5) return false; gegnum(i, mjuk(0.45, 0.85, f), true, o); s.set((slembi(i, 11) - 0.5) * 4.2, -2.2, 0.55 + (slembi(i, 12) - 0.3) * 0.9); o.position.lerp(s, 1 - mjuk(0.4, 0.58, f)); if (f > 0.9) o.scale.setScalar((1 - f) * 10) } }} />
      <Agnir n={120} litur={m.bod} ljos={0.6} r={0.075} f={(i, t, o) => { if (slembi(i, 13) > v.b.current) return false; const u = (slembi(i, 14) + t * 0.3) % 1; if (i % 3) { gegnum(i, u, false, o) } else o.position.set((slembi(i, 15) - 0.5) * 6 + 0.1 * Math.sin(t + i), -2 + 0.45 * (slembi(i, 16) - 0.5) + 0.05 * Math.cos(t * 2 + i), 0.5 + slembi(i, 17)); o.scale.setScalar(i % 3 ? Math.min(1, u * 7, (1 - u) * 5) : 1) }} />
      {/* Efnið fer inn um sömu ferjur. */}
      <Agnir n={26} litur={m.efni} ljos={0.6} f={(i, t, o) => { if (slembi(i, 18) > v.b.current) return false; const u = (slembi(i, 19) + t * 0.13) % 1; gegnum(i, u, true, o); o.position.z += 0.18; if (u > 0.6) o.position.y += (u - 0.6) * 3; o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
      <Merki position={[-1.6, 1.7, 0.6]} hlid={mjor ? -10 : -80} texti={m.bladra[st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.35, BOTN(2.25) + 0.15, 0.9]} hlid={mjor ? 0 : 70} texti={['Ferjan sýgur upp', 'Ferjan gengur öfugt', 'Færri ferjur'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.4, -2.45, 1.3]} hlid={mjor ? 0 : 90} texti="Næsta taugafruma" flokkur="lina daufur" />
    </group>
  )
}

/* ---------- Ferlar: magn í blóði eftir tíma (nikótín og áfengi) ---------- */
/** Lýsing á ferlum: vörur, tímaás í mínútum og fall sem gefur hlutfallslegt magn. */
export interface Ferilgerd { V: { n: string; c: string }[]; TX: number; tikk: number[]; titill: string; f: (t: number, k: number) => number; hamark: (k: number) => number; merki: string[]; /** Texti við tímaásinn. Mínútur ef ekkert er gefið. */ eining?: (t: number) => string }
const HX = (t: number, TX: number) => -3.3 + (t / TX) * 7.4, HY = (m: number) => -2 + m * 3.7
function Ferill({ k, valid, g: G }: { k: number; valid: boolean; g: Ferilgerd }) {
  const q = G.V[k], TX = G.TX, z = 0.9 - k * 0.9, kula = useRef<THREE.Mesh>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), b = useMjukt(valid ? 1 : 0, 3)
  const { rod, veggur } = useMemo(() => {
    const p = Array.from({ length: 121 }, (_, i) => { const t = (i / 120) ** 1.6 * TX; return new THREE.Vector3(HX(t, TX), HY(G.f(t, k)), 0) })
    const s = new THREE.Shape([new THREE.Vector2(HX(0, TX), HY(0) - 0.12), ...p.map((v) => new THREE.Vector2(v.x, v.y)), new THREE.Vector2(HX(TX, TX), HY(0) - 0.12)])
    return { rod: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'centripetal'), 300, 0.055, 10), veggur: new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: false }).translate(0, 0, -0.17) }
  }, [G, k, TX])
  const t = useRef(0)
  useFrame((_, dt) => {
    t.current = (t.current + Math.min(dt, 0.05) * TX * 0.075) % (TX * 1.12); const u = Math.min(t.current, TX)
    kula.current?.position.set(HX(u, TX), HY(G.f(u, k)), 0)
    if (efni.current) { efni.current.opacity = lerp(0.12, 0.42, b.current); efni.current.emissiveIntensity = lerp(0.02, 0.06, b.current) }
  })
  return (
    <group position={[0, 0, z]}>
      <mesh geometry={veggur} renderOrder={3 + k} raycast={() => null}><meshPhysicalMaterial ref={efni} color={q.c} emissive={q.c} transparent opacity={0.3} depthWrite={false} roughness={0.4} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={rod} position={[0, 0, 0.17]} raycast={() => null}><meshPhysicalMaterial color={q.c} emissive={q.c} emissiveIntensity={valid ? 0.35 : 0.1} roughness={0.4} /></mesh>
      <mesh ref={kula} raycast={() => null}><sphereGeometry args={[valid ? 0.19 : 0.11, 24, 18]} /><meshPhysicalMaterial color="#fff" emissive={q.c} emissiveIntensity={valid ? 1.1 : 0.4} /></mesh>
    </group>
  )
}
export function Ferlar({ st, g }: { st: number; g: Ferilgerd }) {
  const mjor = useMjor()
  return (
    <group position={mjor ? [0.1, 0.5, 0] : [0.6, 0.3, 0]} rotation={[0.1, -0.18, 0]} scale={mjor ? 0.55 : 0.95}>
      {g.V.map((_, k) => <Ferill key={k} k={k} g={g} valid={k === st} />)}
      <mesh position={[HX(g.TX / 2, g.TX), -2.2, 0]} raycast={() => null}><boxGeometry args={[7.9, 0.08, 3]} /><meshPhysicalMaterial color="#3a2440" roughness={0.6} /></mesh>
      {g.tikk.map((t) => <Merki key={t} position={[HX(t, g.TX), -2.55, 1.5]} texti={t ? g.eining?.(t) ?? `${t} mín.` : '0'} flokkur="daufur" />)}
      <Merki key={st} position={[HX(g.hamark(st), g.TX), HY(g.f(g.hamark(st), st)) + 0.42, 0.9 - st * 0.9]} texti={g.merki[st]} flokkur="fremst" />
      <Merki position={[HX(g.TX * 0.93, g.TX), HY(0.8), 0]} texti={g.titill} flokkur="daufur" />
    </group>
  )
}
