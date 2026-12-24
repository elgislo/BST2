/** Senur örvandi amfetamína: taugaendinn, hitinn, hjartað og tennurnar. Hjartað er úr BodyParts3D, annað er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { skifa, useVaegi, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
const useMjor = () => useThree((s) => s.size.width < s.size.height)
export const AMF = '#b6ff4a', DOPA = '#ff9ad0'
const V3 = (p: P3) => new THREE.Vector3(...p)
/** Bætir við formbreytingu sem er stýrt með morphTargetInfluences. */
function breyting(g: THREE.BufferGeometry, f: ((v: THREE.Vector3, i: number) => void)[]) {
  const p = g.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3()
  g.morphTargetsRelative = true
  g.morphAttributes.position = f.map((q) => { const a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { o.fromBufferAttribute(p, i); v.copy(o); q(v, i); v.sub(o).toArray(a, i * 3) } return new THREE.BufferAttribute(a, 3) })
  return g
}

/** Stillir formbreytingu j. Lögunin kemur á eftir möskvanum og því þarf að uppfæra hann í fyrsta sinn. */
function form(m: THREE.Mesh | null, j: number, w: number) { if (!m?.geometry.morphAttributes.position) return; if (!m.morphTargetInfluences) m.updateMorphTargets(); m.morphTargetInfluences![j] = w }

/* ---------- Taugaendinn: ferjan snýst við ---------- */
const FERJUR: [number, boolean][] = [[-2.25, false], [-1.45, true], [-0.72, false], [0.72, true], [1.45, false], [2.25, true]]
const BOTN = (x: number) => -0.95 + 0.075 * x * x
const BLODRUR = Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, r = 0.42 + 0.36 * Math.sqrt(i); return [Math.cos(a) * r * 1.25, 0.75 + Math.sin(a) * r * 0.72, (slembi(i, 3) - 0.5) * 1.1] as P3 })
function Losun({ st }: { st: number }) {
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
      <Agnir n={BLODRUR.length * 9} litur={DOPA} ljos={0.35} r={0.062} f={(i, t, o) => { const k = Math.floor(i / 9), w = W(); if (slembi(i, 4) > w[0] + 0.45 * w[1] + 0.35 * w[2]) return false; const b = BLODRUR[k], a = Math.acos(1 - 2 * slembi(i, 5)), c = slembi(i, 6) * 6.283 + t * 0.2, r = 0.19; o.position.set(b[0] + r * Math.sin(a) * Math.cos(c), b[1] + r * Math.cos(a), b[2] + r * Math.sin(a) * Math.sin(c)) }} />
      <Agnir n={60} litur={DOPA} ljos={0.45} r={0.065} f={(i, t, o) => { if (slembi(i, 7) > v.b.current) return false; const b = BLODRUR[i % BLODRUR.length], u = (slembi(i, 8) + t * 0.25) % 1, x = FERJUR[i % 6][0]; o.position.set(lerp(b[0], x, u), lerp(b[1], BOTN(x) + 0.8, u) + 0.2 * Math.sin(u * 3.1), lerp(b[2] + 0.3, 0.75, u)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
      {/* Ferjurnar. Annar helmingurinn hverfur eftir langa notkun. */}
      <Agnir n={36} litur="#5f8ee0" ljos={0.12} f={(i, _t, o) => { const k = Math.floor(i / 6), j = i % 6, q = opid(k); if (q < 0.03) return false; const x = FERJUR[k][0], a = (j / 6) * 6.283; o.position.set(x + Math.cos(a) * 0.2, BOTN(x) + 0.1, 0.75 + Math.sin(a) * 0.2); o.rotation.set(0.12 * Math.sin(a), 0, -0.12 * Math.cos(a)); o.scale.setScalar(q) }}><capsuleGeometry args={[0.1, 0.55, 8, 14]} /></Agnir>
      {/* Venjulegt boð: gusa niður í taugamótin og svo aftur inn um ferjurnar. */}
      <Agnir n={54} litur={DOPA} ljos={0.6} r={0.075} f={(i, _t, o) => { const w = W(), m = w[0] + 0.28 * w[2]; if (slembi(i, 9) > m) return false; const f = (klukka.current + 0.04 * slembi(i, 10)) % 1; if (f < 0.4) { const u = f / 0.4; s.set((slembi(i, 11) - 0.5) * 4.2 * mjuk(0, 1, u), lerp(-0.95, -2.2, mjuk(0, 0.7, u)), 0.55 + (slembi(i, 12) - 0.3) * 0.9 * u); o.position.copy(s) } else { const k = i % 6; if (opid(k) < 0.5) return false; gegnum(i, mjuk(0.45, 0.85, f), true, o); s.set((slembi(i, 11) - 0.5) * 4.2, -2.2, 0.55 + (slembi(i, 12) - 0.3) * 0.9); o.position.lerp(s, 1 - mjuk(0.4, 0.58, f)); if (f > 0.9) o.scale.setScalar((1 - f) * 10) } }} />
      <Agnir n={120} litur={DOPA} ljos={0.6} r={0.075} f={(i, t, o) => { if (slembi(i, 13) > v.b.current) return false; const u = (slembi(i, 14) + t * 0.3) % 1; if (i % 3) { gegnum(i, u, false, o) } else o.position.set((slembi(i, 15) - 0.5) * 6 + 0.1 * Math.sin(t + i), -2 + 0.45 * (slembi(i, 16) - 0.5) + 0.05 * Math.cos(t * 2 + i), 0.5 + slembi(i, 17)); o.scale.setScalar(i % 3 ? Math.min(1, u * 7, (1 - u) * 5) : 1) }} />
      {/* Efnið fer inn um sömu ferjur. */}
      <Agnir n={26} litur={AMF} ljos={0.6} f={(i, t, o) => { if (slembi(i, 18) > v.b.current) return false; const u = (slembi(i, 19) + t * 0.13) % 1; gegnum(i, u, true, o); o.position.z += 0.18; if (u > 0.6) o.position.y += (u - 0.6) * 3; o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
      <Merki position={[-1.6, 1.7, 0.6]} hlid={mjor ? -10 : -80} texti={['Blöðrur með dópamíni', 'Blöðrurnar leka', 'Litlar birgðir'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.35, BOTN(2.25) + 0.15, 0.9]} hlid={mjor ? 0 : 70} texti={['Ferjan sýgur upp', 'Ferjan gengur öfugt', 'Færri ferjur'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.4, -2.45, 1.3]} hlid={mjor ? 0 : 90} texti="Næsta taugafruma" flokkur="lina daufur" />
    </group>
  )
}

/* ---------- Hitinn: vöðvar framleiða varma sem kemst ekki út ---------- */
const AEDAR = [-0.85, 0, 0.85].map((z, k) => new THREE.CatmullRomCurve3([[-3.7, 0.15, z], [-2.4, 0.55, z], [-1.2, 1.15 + 0.1 * k, z + 0.1], [0, 1.0, z], [1.2, 1.2, z - 0.1], [2.4, 0.6, z], [3.7, 0.2, z]].map((p) => V3(p as P3))))
const lag = (y: number, h: number, alda: number) => { const g = new THREE.BoxGeometry(7.4, h, 3, 90, 6, 36), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, p.getY(i) + y + alda * (Math.sin(x * 2.3) * 0.5 + Math.sin(x * 1.1 + z * 2) * 0.5)) } g.computeVertexNormals(); return g }
function Hiti({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], aedM = useRef<(THREE.Mesh | null)[]>([]), vodM = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), sk = useMemo(skifa, []), hudGler = useGler('#f0b49a', 0.6)
  const hud = useMemo(() => lag(1.95, 0.22, 0.07), []), fita = useMemo(() => lag(0.72, 2.1, 0.05), []), fitaE = useGler('#f3d28a', 0.35)
  const aedar = useMemo(() => AEDAR.map((c) => { const g = new THREE.TubeGeometry(c, 110, 0.25, 18); const m = new THREE.Vector3(); return breyting(g, [(p, i) => { c.getPointAt(Math.floor(i / 19) / 110, m); p.sub(m).multiplyScalar(0.3).add(m) }]) }), [])
  // Vöðvaþræðir. Í ofhitnun slitna þeir í sundur.
  const thraedir = useMemo(() => Array.from({ length: 12 }, (_, k) => [0, 1].map((h) => { const g = new THREE.CylinderGeometry(0.29, 0.29, 3.7, 22, 44); g.rotateZ(Math.PI / 2); const p = g.attributes.position, brot = 0.5 * (slembi(k, 1) - 0.5), f = h ? 1 : -1; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + f * 1.85, r = 1 + 0.045 * Math.sin(x * 16); p.setXYZ(i, x, p.getY(i) * r, p.getZ(i) * r) } g.computeVertexNormals(); return breyting(g, [(q) => { const d = Math.abs(q.x), t = Math.exp(-(d * d) / 0.5); q.x += f * (0.45 + 0.3 * slembi(k, 2)) * t + brot * t * f; q.y += 0.14 * t * Math.sin(q.z * 20 + k); q.z += 0.1 * t * Math.cos(q.y * 24) }]) })), [])
  const TH = (k: number): P3 => [0, -0.75 - 0.52 * Math.floor(k / 6) - 0.05 * (k % 2), -1.32 + 0.53 * (k % 6)]
  const tM = useRef<(THREE.Mesh | null)[]>([]), kaldur = useMemo(() => new THREE.Color('#a8433c'), []), heitur = useMemo(() => new THREE.Color('#ff6a2a'), []), grar = useMemo(() => new THREE.Color('#8a5a4a'), [])
  useFrame((c) => { const w = W(), t = c.clock.elapsedTime; aedM.current.forEach((m) => form(m, 0, w[1] + 0.9 * w[2])); tM.current.forEach((m, i) => { if (!m) return; form(m, 0, w[2] * (0.75 + 0.25 * slembi(i >> 1, 3))); m.scale.y = m.scale.z = 1 + w[1] * 0.05 * Math.sin(t * 7 + (i >> 1)) }); vodM.current.forEach((m, i) => { if (m) { m.color.copy(kaldur).lerp(grar, w[2] * 0.6); m.emissive.copy(heitur); m.emissiveIntensity = 0.02 + 0.28 * w[1] * (0.7 + 0.3 * Math.sin(t * 7 + (i >> 1))) + 0.22 * w[2] } }) })
  return (
    <group position={[mjor ? 0.1 : 0.85, mjor ? 0.1 : -0.35, 0]} rotation={[0.1, -0.32, 0]} scale={mjor ? 0.56 : 0.9}>
      <mesh geometry={fita} material={fitaE} renderOrder={5} raycast={() => null} /><mesh geometry={hud} material={hudGler} renderOrder={6} raycast={() => null} />
      {aedar.map((g, i) => <mesh key={i} geometry={g} ref={(m) => { aedM.current[i] = m }} raycast={() => null}><meshPhysicalMaterial color="#d8403a" roughness={0.45} clearcoat={0.4} envMapIntensity={0.35} transparent opacity={0.62} depthWrite={false} /></mesh>)}
      {thraedir.flatMap((h, k) => h.map((g, j) => <mesh key={`${k}-${j}`} geometry={g} position={TH(k)} ref={(m) => { tM.current[k * 2 + j] = m }} raycast={() => null}><meshPhysicalMaterial ref={(m) => { vodM.current[k * 2 + j] = m }} color="#a8433c" roughness={0.5} clearcoat={0.35} envMapIntensity={0.3} /></mesh>))}
      <Agnir n={54} litur="#ff5a4e" ljos={0.15} f={(i, t, o) => { const w = W(); if (slembi(i, 4) > w[0] + 0.3 * w[1] + 0.3 * w[2]) return false; AEDAR[i % 3].getPointAt((slembi(i, 5) + t * 0.09) % 1, o.position); const m = w[0]; o.position.y += (slembi(i, 6) - 0.5) * 0.26 * m; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.45 + 0.1 * m) }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* Varmi. Venjulega sleppur hann út um húðina. Í vímu safnast hann fyrir. */}
      <Agnir n={150} litur="#ff9a3a" ljos={0.8} r={0.055} f={(i, t, o) => { const w = W(); if (slembi(i, 7) > 0.28 * w[0] + 0.75 * w[1] + w[2]) return false; const u = (slembi(i, 8) + t * 0.12) % 1, x = (slembi(i, 9) - 0.5) * 7, z = (slembi(i, 10) - 0.5) * 2.8, ut = lerp(-0.7, 3.6, u), inni = -0.9 + 2.55 * slembi(i, 11) + 0.18 * Math.sin(t * 2.2 + i); o.position.set(x + 0.12 * Math.sin(t * 1.7 + i), lerp(inni, ut, w[0]), z + 0.5); o.scale.setScalar(lerp(1, Math.min(1, u * 8, (1 - u) * 5), w[0])) }} />
      <Agnir n={26} litur="#9fdcff" ljos={0.25} f={(i, t, o) => { const w = W(); if (slembi(i, 12) > w[0] + 0.7 * w[1] + 0.12 * w[2]) return false; const u = (slembi(i, 13) + t * 0.12) % 1; o.position.set((slembi(i, 14) - 0.5) * 6.8, 2.1, (slembi(i, 15) - 0.3) * 2); o.scale.setScalar(0.14 * mjuk(0, 0.5, u) * (1 - mjuk(0.85, 1, u))) }}><sphereGeometry args={[1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></Agnir>
      {/* Myóglóbín lekur úr slitnum vöðva og upp í æðarnar. */}
      <Agnir n={90} litur="#8a3fd0" ljos={0.5} r={0.07} f={(i, t, o) => { if (slembi(i, 16) > v.c.current) return false; const u = (slembi(i, 17) + t * 0.1) % 1, x = (slembi(i, 18) - 0.5) * 1.6; if (u < 0.55) o.position.set(x, lerp(-0.6, 0.95, u / 0.55), 0.4 + (slembi(i, 19) - 0.5) * 2); else { AEDAR[i % 3].getPointAt(0.5 + (u - 0.55) * 1.08, m0); o.position.set(x * (1 - (u - 0.55) * 2.2) + (m0.x), m0.y, m0.z + 0.05) } o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      <Merki position={[-2.2, 2.1, 1.3]} hlid={mjor ? 10 : -50} texti={['Varminn sleppur út', 'Varminn kemst ekki út', 'Líkaminn ofhitnar'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.2, 0.75, 1.2]} hlid={mjor ? 0 : 70} texti={['Víðar húðæðar', 'Æðarnar herpast', 'Æðarnar herpast'][st]} flokkur="lina" />
      <Merki position={[0.9, -1.1, 1.6]} hlid={mjor ? 20 : 120} texti={['Vöðvi í hvíld', 'Vöðvarnir vinna stöðugt', 'Vöðvaþræðir brotna niður'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
    </group>
  )
}
const m0 = new THREE.Vector3()

/* ---------- Hjartað: þykkt, víkkað og veikt ---------- */
const HLUTAR: [string, string][] = [['sleglaveggur', '#b5443e'], ['vgattveggur', '#a84a48'], ['hgattveggur', '#a84a48'], ['osaed', '#d86a5c'], ['lungnastofn', '#6f86c8'], ['efriholaed', '#6f86c8'], ['vkransaed', '#e8584c'], ['hkransaed', '#e8584c'], ['hjartablaaedar', '#5f74b8']]
const HM = new THREE.Vector3(0.1, -0.08, 0.05), OSAED = new THREE.CatmullRomCurve3([[0.0, 0.1, 0], [-0.02, 0.35, 0], [-0.02, 0.62, -0.02], [0.08, 0.85, -0.12], [0.22, 0.95, -0.28]].map((p) => V3(p as P3)))
function Hjartad({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), { scene } = useLikanskra('./models/hjarta.glb'), M = useRef<(THREE.Mesh | null)[]>([]), fasi = useRef(0), litR = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), sk = useMemo(skifa, []), hop = useRef<THREE.Group>(null), W = () => [v.a.current, v.b.current, v.c.current]
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); const vaegi = (y: number) => mjuk(0.28, -0.05, y); return HLUTAR.map(([n]) => breyting(u[n].clone(), [(p) => { const w = vaegi(p.y); p.x += (HM.x - p.x) * 0.13 * w; p.z += (HM.z - p.z) * 0.13 * w; p.y += (0.15 - p.y) * 0.09 * w }, (p) => { const w = vaegi(p.y); p.x += (p.x - HM.x) * 0.36 * w; p.z += (p.z - HM.z) * 0.32 * w; p.y += (p.y - 0.2) * 0.1 * w }])) }, [scene])
  const folur = useMemo(() => new THREE.Color('#9a6a66'), []), rett = useMemo(() => HLUTAR.map(([, c]) => new THREE.Color(c)), [])
  useFrame((_, dt) => {
    const w = W(); fasi.current += Math.min(dt, 0.05) * (1.1 * w[0] + 2.4 * w[1] + 1.5 * w[2]); const f = fasi.current % 1, s = mjuk(0, 0.16, f) * (1 - mjuk(0.3, 0.6, f)) * (w[0] + 1.25 * w[1] + 0.3 * w[2])
    M.current.forEach((m, i) => { if (m) { form(m, 0, s); form(m, 1, w[2]); if (i < 3) litR.current[i]?.color.copy(rett[i]).lerp(folur, w[2] * 0.6) } })
  })
  return (
    <group ref={hop} position={[mjor ? 0 : 0.7, mjor ? 0.1 : -0.35, 0]} rotation={[0.05, -0.15, 0]} scale={mjor ? 2.3 : 3.45}>
      {g.map((q, i) => <mesh key={i} geometry={q} ref={(m) => { M.current[i] = m }} raycast={() => null}><meshPhysicalMaterial ref={(m) => { litR.current[i] = m }} color={HLUTAR[i][1]} roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} transparent={HLUTAR[i][0] === 'osaed'} opacity={HLUTAR[i][0] === 'osaed' ? 0.45 : 1} depthWrite={HLUTAR[i][0] !== 'osaed'} /></mesh>)}
      <Agnir n={46} litur="#ff5a4e" ljos={0.2} f={(i, t, o) => { const w = W(); if (slembi(i, 1) > 0.65 * w[0] + w[1] + 0.22 * w[2]) return false; const u = (slembi(i, 2) + fasi.current * 0.28) % 1; OSAED.getPointAt(u, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.12; o.position.z += (slembi(i, 4) - 0.5) * 0.12; o.rotation.set(t * 2 + i, i, 0); o.scale.setScalar(0.11 * Math.min(1, u * 6, (1 - u) * 6)) }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* Noradrenalín á vöðvanum. */}
      <Agnir n={190} litur="#ffd23d" ljos={0.6} r={0.014} f={(i, t, o) => { const w = W(); if (slembi(i, 5) > 0.06 * w[0] + w[1] + 0.35 * w[2]) return false; const q = g[0].attributes.position, m = g[0].morphAttributes.position![1], k = Math.floor(slembi(i, 6) * q.count), y = 1 + 0.03 * Math.sin(t * 3 + i); o.position.set(HM.x + (q.getX(k) + m.getX(k) * w[2] - HM.x) * (y + 0.07), q.getY(k) + m.getY(k) * w[2], HM.z + (q.getZ(k) + m.getZ(k) * w[2] - HM.z) * (y + 0.07)) }} />
      <Merki position={[-0.02, 0.62, 0.05]} hlid={mjor ? 40 : 110} texti={['Nóg blóð út í ósæð', 'Hraður og harður sláttur', 'Lítið blóð kemst út'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[0.5, -0.25, 0.3]} hlid={mjor ? 20 : 90} texti={['Sterkur vöðvi', 'Noradrenalín knýr hjartað', 'Vöðvinn teygður og veikur'][st]} flokkur="lina" />
    </group>
  )
}

/* ---------- Tennurnar ---------- */
type Tonn = { x: number; w: number; h: number; odd: number; skemmd: number; brot: number }
const TENNUR: Tonn[] = [[-2.72, 0.66, 1.1, 0.35, 0.75, 0.1], [-2.02, 0.74, 1.35, 0.8, 0.6, 0], [-1.25, 0.7, 1.22, 0.12, 0.95, 0.35], [-0.43, 0.88, 1.45, 0.05, 1, 0.12], [0.45, 0.88, 1.45, 0.05, 1, 0.5], [1.27, 0.7, 1.22, 0.12, 0.9, 0], [2.04, 0.74, 1.35, 0.8, 0.7, 0.05], [2.74, 0.66, 1.1, 0.35, 0.8, 0.45]].map(([x, w, h, odd, skemmd, brot]) => ({ x, w, h, odd, skemmd, brot }))
const BOGI = (x: number) => -0.115 * x * x
const hav = (x: number, y: number, k: number) => 0.5 + 0.28 * Math.sin(x * 7 + k * 3) * Math.cos(y * 6 + k) + 0.22 * Math.sin(x * 15 + y * 13 + k * 5)
function tonn(t: Tonn, k: number) {
  const N = 48, L = 52, g = new THREE.BufferGeometry(), p: number[] = [], u: number[] = [], c: number[] = []
  for (let j = 0; j <= L; j++) { const s = j / L, y = lerp(0.95, -t.h, s), q = Math.max(0, -y / t.h); for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), br = (t.w / 2) * lerp(0.68, 1, mjuk(0, 0.7, q)) * (1 - 0.75 * mjuk(0, 0.95, y)), th = lerp(0.34, 0.1, mjuk(0.1, 1, q)) * (1 - 0.6 * mjuk(0, 0.95, y)), lok = 1 - mjuk(0.965, 1, s) * 0.96, n = 0.72
    const x = Math.sign(ca) * Math.abs(ca) ** n * br * lok, z = Math.sign(sa) * Math.abs(sa) ** n * th * lok + 0.06 * Math.sin(q * 2.6), yy = y + (q > 0 ? t.odd * 0.42 * (Math.abs(x) / (t.w / 2)) ** 1.3 * mjuk(0.6, 1, q) : 0)
    p.push(x, yy, z); const m = 1 - 0.1 * mjuk(0.5, 0, q), gul = 0.1 * mjuk(0.6, 0, q); c.push(0.68 * m, 0.64 * m - gul * 0.45, 0.55 * m - gul * 1.1)
  } }
  for (let j = 0; j < L; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; u.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1) }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(u); g.computeVertexNormals()
  const d = new Float32Array(p.length / 3)
  for (let i = 0; i < d.length; i++) { const x = p[i * 3], y = p[i * 3 + 1], q = -y / t.h; d[i] = Math.min(1, t.skemmd * Math.max(mjuk(0.72, 0.1, q + 0.45 * (hav(x, y, k) - 0.5)) * mjuk(-0.35, 0, q), 0.85 * mjuk(0.75, 1, Math.abs(x) / (t.w / 2) + 0.4 * (hav(x, y, k) - 0.5)))) }
  breyting(g, [(v, i) => { const s = d[i] * (0.35 + 0.65 * hav(v.x * 2, v.y * 2, k)); v.x *= 1 - 0.22 * s; v.z *= 1 - 0.38 * s; const nedst = -t.h * (1 - t.brot * (0.75 + 0.5 * hav(v.x * 1.4, 0.3, k + 2))); if (v.y < nedst) v.y = nedst + (v.y - nedst) * 0.06 }])
  g.userData = { heil: Float32Array.from(c), d }; return g
}
/** Tannhold sem bylgjast um hvern tannháls og hörfar þegar það bólgnar. */
function gomur() {
  const N = 240, L = 26, g = new THREE.BufferGeometry(), p: number[] = [], u: number[] = []
  const brun = (x: number) => { let d = 9, n = TENNUR[0]; for (const t of TENNUR) { const q = Math.abs(x - t.x) / t.w; if (q < d) { d = q; n = t } } return -0.34 * Math.min(1, d * 1.85) ** 2.4 * (n.h / 1.4) + 0.04 }
  for (let i = 0; i <= N; i++) { const x = lerp(-3.35, 3.35, i / N), b = brun(x); for (let j = 0; j <= L; j++) { const s = j / L, a = s * Math.PI, y = b + (1 - Math.cos(a)) * 0.5 * (1.55 - b), z = 0.46 * Math.sin(a) ** 0.55 + 0.05 * Math.sin(x * 9) * Math.sin(a) + 0.02; p.push(x, y, BOGI(x) + z - 0.06) } }
  for (let i = 0; i < N; i++) for (let j = 0; j < L; j++) { const a = i * (L + 1) + j; u.push(a, a + L + 1, a + 1, a + 1, a + L + 1, a + L + 2) }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(u); g.computeVertexNormals()
  return breyting(g, [(v) => { const w = mjuk(0.9, -0.3, v.y); v.y += 0.3 * w * (0.7 + 0.3 * Math.sin(v.x * 3)); v.z += 0.07 * w * Math.sin(v.x * 5 + 1) }])
}
function Tennur({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], g = useMemo(() => TENNUR.map(tonn), []), gom = useMemo(gomur, []), M = useRef<(THREE.Mesh | null)[]>([]), E = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), gM = useRef<THREE.Mesh>(null), gE = useRef<THREE.MeshPhysicalMaterial>(null), sidast = useRef(-1)
  const bleikur = useMemo(() => new THREE.Color('#d97a80'), []), raudur = useMemo(() => new THREE.Color('#a82c38'), [])
  useFrame(() => {
    const w = W(), s = w[2] + 0.1 * w[1]; E.current.forEach((m) => { if (m) { m.clearcoat = 0.15 + 0.75 * w[0]; m.roughness = 0.6 - 0.35 * w[0] } }); if (gE.current) { gE.current.color.copy(bleikur).lerp(raudur, 0.25 * w[1] + 0.9 * w[2]); gE.current.clearcoat = 0.15 + 0.7 * w[0]; gE.current.roughness = 0.65 - 0.3 * w[0] }
    if (Math.abs(s - sidast.current) < 0.002) return
    sidast.current = s; form(gM.current, 0, w[2])
    M.current.forEach((m, k) => { if (!m) return; form(m, 0, w[2]); const c = g[k].attributes.color as THREE.BufferAttribute, { heil, d } = g[k].userData as { heil: Float32Array; d: Float32Array }; for (let i = 0; i < d.length; i++) { const q = Math.min(1, d[i] * s * 1.7), z = q * q; c.setXYZ(i, lerp(heil[i * 3], 0.09, 0.45 * q + 0.55 * z), lerp(heil[i * 3 + 1], 0.045, 0.6 * q + 0.4 * z), lerp(heil[i * 3 + 2], 0.02, 0.85 * q + 0.15 * z)) } c.needsUpdate = true })
  })
  const a = (i: number): [Tonn, number] => { const t = TENNUR[i % 8]; return [t, (slembi(i, 1) - 0.5) * t.w * 0.8] }
  return (
    <group position={[mjor ? 0 : 0.85, mjor ? 0.35 : 0.1, 0]} rotation={[-0.08, -0.12, 0]} scale={mjor ? 0.6 : 1.08}>
      <mesh ref={gM} geometry={gom} raycast={() => null}><meshPhysicalMaterial ref={gE} color="#d97a80" roughness={0.4} clearcoat={0.6} envMapIntensity={0.4} side={THREE.DoubleSide} /></mesh>
      {TENNUR.map((t, k) => <mesh key={k} ref={(m) => { M.current[k] = m }} geometry={g[k]} position={[t.x, 0, BOGI(t.x)]} rotation={[0, -0.21 * t.x, 0]} raycast={() => null}><meshPhysicalMaterial ref={(m) => { E.current[k] = m }} vertexColors roughness={0.3} clearcoat={0.8} envMapIntensity={0.4} side={THREE.DoubleSide} /></mesh>)}
      {/* Munnvatn skolar tennurnar. */}
      <Agnir n={56} litur="#9fdcff" ljos={0.25} f={(i, t, o) => { const w = W(); if (slembi(i, 2) > w[0] + 0.08 * w[1] + 0.08 * w[2]) return false; const [q, x] = a(i), u = (slembi(i, 3) + t * 0.14) % 1; o.position.set(q.x + x, lerp(0.5, -q.h - 0.7, u), BOGI(q.x + x) + lerp(0.5, 0.26, mjuk(0, 0.7, u))); o.scale.set(0.05, 0.05 + 0.05 * u, 0.04).multiplyScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
      {/* Bakteríur sem mynda sýru. */}
      <Agnir n={120} litur="#7ee05a" ljos={0.4} f={(i, t, o) => { const w = W(); if (slembi(i, 4) > 0.08 * w[0] + 0.6 * w[1] + w[2]) return false; const [q, x] = a(i), y = 0.05 - q.h * 0.75 * slembi(i, 5) ** 1.5; o.position.set(q.x + x + 0.02 * Math.sin(t + i), y + 0.02 * Math.cos(t * 1.3 + i), BOGI(q.x + x) + 0.36 - 0.12 * slembi(i, 5)); o.rotation.set(i, i * 2, i * 3) }}><capsuleGeometry args={[0.028, 0.07, 6, 10]} /></Agnir>
      <Merki position={[-1.9, 0.9, 0.3]} hlid={mjor ? 0 : -60} texti={st === 2 ? 'Tannholdið bólgnar og hörfar' : 'Tannhold'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      <Merki position={[0.6, -0.6, 0.5]} hlid={mjor ? 20 : 150} texti={['Munnvatn skolar og ver', 'Munnurinn þornar', 'Tennurnar tærast og brotna'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
    </group>
  )
}

export const SENUR_AMF: Senulisti = {
  losun: { S: Losun, horn: { fra: [1, 0.9, 13.4], a: [0.7, 0.1, 0] } },
  hiti: { S: Hiti, horn: { fra: [1.2, 2.6, 13], a: [0.7, 0.1, 0] } },
  hjartad: { S: Hjartad, horn: { fra: [0.9, 0.6, 13.2], a: [0.6, 0, 0] } },
  tennur: { S: Tennur, horn: { fra: [0.8, 0.2, 13], a: [0.6, 0, 0] } },
}
