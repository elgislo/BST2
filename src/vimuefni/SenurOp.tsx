/** Senur ópíóíða: öndunin, móteitrið, fíknin, hjartalokan og blandan. Lungu, þind og rif eru úr BodyParts3D, annað er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { skifa, useVaegi, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
const useMjor = () => useThree((s) => s.size.width < s.size.height)
export const OPI = '#ffc23d', NAL = '#5fd0ff', DOPA = '#ff9ad0', GABA = '#7ee0a0', CO2 = '#b7c0d8'

/* ---------- Öndunin: heilastofninn stýrir þindinni ---------- */
const NET = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'] as const
const MIDJA = new THREE.Vector3(0, 4.1, 0)
/** Einn andardráttur: hröð innöndun og hægari útöndun, svo hvíld. */
const andi = (f: number) => (f < 0.36 ? mjuk(0, 0.36, f) : 1 - mjuk(0.36, 0.8, f))
const TAUG = [-1, 1].map((s) => new THREE.CatmullRomCurve3([[0.06 * s, 6.55, -0.28], [0.12 * s, 5.95, -0.25], [0.3 * s, 5.4, 0.1], [0.24 * s, 4.6, 0.35], [0.42 * s, 3.7, 0.5], [0.62 * s, 3.05, 0.35]].map((p) => new THREE.Vector3(...(p as P3)))))
function stofn() {
  const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0.001, -0.95], [0.12, -0.94], [0.14, -0.5], [0.2, -0.25], [0.24, 0], [0.21, 0.12], [0.33, 0.3], [0.34, 0.52], [0.24, 0.68], [0.25, 0.9], [0.001, 0.98]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(80), 44)
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), b = Math.exp(-(((y - 0.42) / 0.2) ** 2)); p.setXYZ(i, x * (1 + 0.12 * b), y, z * (z > 0 ? 1 + 0.35 * b : 0.8)) }
  g.computeVertexNormals(); return g
}
function Ondun({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), { scene } = useLikanskra('./models/ondun.glb'), fasi = useRef(0), S = useRef(0)
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene])
  const heili = useMemo(stofn, []), taugar = useMemo(() => TAUG.map((c) => new THREE.TubeGeometry(c, 90, 0.026, 8)), [])
  const lungu = useRef<THREE.Group>(null), thind = useRef<THREE.Group>(null), rif = useRef<THREE.Group>(null), lit = useRef<THREE.MeshPhysicalMaterial>(null), stod = useRef<THREE.MeshPhysicalMaterial>(null)
  const beinE = useGler('#d9c9b0', 0.35), lj = useMemo(() => [new THREE.Color('#e58f8a'), new THREE.Color('#7a6f9c')], [])
  const W = () => [v.a.current, v.b.current, v.c.current], dypt = () => { const w = W(); return w[0] + 0.42 * w[1] + 0.05 * w[2] }, tidni = () => { const w = W(); return 0.2 * w[0] + 0.1 * w[1] + 0.05 * w[2] }
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); fasi.current += dt * tidni(); const s = andi(fasi.current % 1) * dypt(), w = W(); S.current = s
    lungu.current?.scale.set(1 + 0.05 * s, 1 + 0.09 * s, 1 + 0.07 * s); lungu.current?.position.set(0, -0.09 * s * 4.9, 0)
    thind.current?.scale.set(1, 1 - 0.17 * s, 1); thind.current?.position.set(0, 0.17 * s * 1.6, 0)
    rif.current?.scale.set(1 + 0.03 * s, 1, 1 + 0.06 * s)
    lit.current?.color.copy(lj[0]).lerp(lj[1], 0.35 * w[1] + w[2])
    if (stod.current) stod.current.emissiveIntensity = 0.1 + 2.2 * dypt() * Math.exp(-((((fasi.current % 1) - 0.06) / 0.09) ** 2))
  })
  return (
    <group position={[mjor ? 0 : 0.9, mjor ? -3.3 : -4.35, 0]} scale={mjor ? 0.8 : 1}>
      <group ref={lungu}><group>{NET.map((n) => <mesh key={n} geometry={g[n]} raycast={() => null}><meshPhysicalMaterial ref={n === 'lungaHE' ? lit : undefined} color={n === 'lungaHE' ? '#e58f8a' : undefined} roughness={0.55} clearcoat={0.35} envMapIntensity={0.3} /></mesh>)}</group><Litur ref0={lit} hopur={lungu} /></group>
      <group ref={thind}><mesh geometry={g.thind} raycast={() => null}><meshPhysicalMaterial color="#a8433c" roughness={0.5} clearcoat={0.35} envMapIntensity={0.35} side={THREE.DoubleSide} /></mesh></group>
      <group ref={rif}><mesh geometry={g.rif} material={beinE} renderOrder={5} raycast={() => null} /></group>
      <mesh geometry={g.barki} raycast={() => null}><meshPhysicalMaterial color="#d8c8c0" roughness={0.5} envMapIntensity={0.3} /></mesh>
      <mesh geometry={heili} position={[0, 6.85, -0.28]} raycast={() => null}><meshPhysicalMaterial color="#d9a79c" roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} /></mesh>
      <mesh position={[0, 6.72, -0.06]} raycast={() => null}><sphereGeometry args={[0.11, 24, 18]} /><meshPhysicalMaterial ref={stod} color="#ffb03a" emissive="#ff9a20" roughness={0.4} /></mesh>
      {taugar.map((t, i) => <mesh key={i} geometry={t} raycast={() => null}><meshPhysicalMaterial color="#e8d08a" roughness={0.45} envMapIntensity={0.3} /></mesh>)}
      {/* Boð niður þindartaugarnar í upphafi hvers andardráttar. */}
      <Agnir n={16} litur="#fff0a0" ljos={1.1} r={0.06} f={(i, _t, o) => { const f = fasi.current % 1, u = (f - (i >> 1) * 0.022) / 0.2; if (u < 0 || u > 1 || slembi(i, 4) > dypt() * 1.1) return false; TAUG[i % 2].getPoint(u, o.position) }} />
      {/* Ópíóíðinn á öndunarstöðinni. */}
      <Agnir n={18} litur={OPI} ljos={0.5} r={0.045} f={(i, t, o) => { const w = W(), m = w[1] * 0.4 + w[2]; if (slembi(i, 5) > m) return false; const a = i * 2.4 + 0.2 * t, r = 0.17 + 0.05 * Math.sin(t + i); o.position.set(Math.cos(a) * r, 6.72 + Math.sin(a) * r, 0.02 + 0.08 * slembi(i, 6)) }} />
      {/* Koltvísýringur safnast upp þegar ekki er andað frá sér. */}
      <Agnir n={90} litur={CO2} ljos={0.35} r={0.045} f={(i, t, o) => { const w = W(), m = 0.12 * w[0] + 0.45 * w[1] + w[2]; if (slembi(i, 7) > m) return false; const h = i % 2 ? 1 : -1; o.position.set(h * (0.3 + 0.75 * slembi(i, 8)), 3.1 + 1.6 * slembi(i, 9) + 0.05 * Math.sin(t + i), 0.95 + 0.25 * slembi(i, 10) + 0.04 * Math.cos(t * 1.3 + i)) }} />
      {/* Öndunarferillinn: síðustu andardrættir sem lína. */}
      {!mjor && <Agnir n={170} litur="#8fe0ff" ljos={0.25} r={0.032} f={(i, _t, o) => { const f = fasi.current - i * 0.055 * tidni(); if (f < 0) return false; o.position.set(4.3 - i * 0.0155, 5.9 + 0.95 * andi(f % 1) * dypt(), 0) }} />}
      <Merki position={[0.12, 6.72, 0]} hlid={70} texti={['Öndunarstöð', 'Stöðin hægir á sér', 'Stöðin þagnar'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[-0.3, 5.4, 0.1]} hlid={-90} texti="Þindartaug" flokkur="lina daufur" />
      <Merki position={[-0.9, 2.5, 0.9]} hlid={-90} texti="Þind" flokkur="lina" />
      <Merki position={[-0.8, 4.2, 0.8]} hlid={-90} texti={st === 2 ? 'Súrefnið klárast' : 'Lungu'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      {!mjor && <Merki position={[3, 5.55, 0]} texti={['Um 12 andardrættir á mínútu', 'Hæg og grunn öndun', 'Öndunin stöðvast'][st]} flokkur={st ? 'fremst' : 'daufur'} />}
    </group>
  )
}
/** Öll lungnablöðin fylgja lit fyrsta blaðsins. */
function Litur({ ref0, hopur }: { ref0: React.RefObject<THREE.MeshPhysicalMaterial | null>; hopur: React.RefObject<THREE.Group | null> }) {
  useFrame(() => { const c = ref0.current?.color; if (c) hopur.current?.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshPhysicalMaterial | undefined; if (m && m !== ref0.current) m.color.copy(c) }) })
  return null
}

/* ---------- Móteitrið: naloxón ýtir ópíóíðanum af viðtakanum ---------- */
const VID: [number, number][] = [[-3.1, 0.5], [-1.5, -0.6], [0, 0.6], [1.5, -0.6], [3.1, 0.5]]
const HIM = (x: number, z: number) => 0.08 * Math.sin(x * 0.9 + 0.5) + 0.05 * Math.cos(z * 1.6 + x * 0.4) - 0.02 * x * x
function Moteitur({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), him = useVef({ a: '#7a4a9a', b: '#3f2558', tid: 1.8, hryf: 0.04 }), kula = useRef<THREE.MeshPhysicalMaterial>(null), f = useRef(0), W = () => [v.a.current, v.b.current, v.c.current]
  const g = useMemo(() => { const g = new THREE.BoxGeometry(9, 0.5, 3.8, 100, 4, 46), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + HIM(p.getX(i), p.getZ(i))); g.computeVertexNormals(); return g }, [])
  const heili = useMemo(stofn, []), eins = useMemo(() => { const g = new THREE.SphereGeometry(0.24, 32, 22), p = g.attributes.position, w = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { w.fromBufferAttribute(p, i); w.multiplyScalar(1 + 0.22 * Math.sin(w.x * 14) * Math.cos(w.y * 13 + 1)); p.setXYZ(i, w.x * 1.35, w.y, w.z * 0.85) } g.computeVertexNormals(); return g }, [])
  useFrame((_, dt) => { const w = W(), h = 0.03 * w[0] + 0.3 * w[1] + 0.1 * w[2]; f.current += Math.min(dt, 0.05) * h; if (kula.current) { const s = andi(f.current % 1) * (0.05 * w[0] + w[1] + 0.35 * w[2]); kula.current.emissiveIntensity = 0.04 + 2.4 * s } })
  /** Situr i. ögn í viðtaka? Hlutfall 0 til 1. */
  const iVid = (i: number, n: number, m: number) => mjuk(i / n - 0.02, i / n + 0.18, m)
  const reika = (i: number, t: number, k: number, o: THREE.Object3D) => o.position.set((slembi(i, k) - 0.5) * 8 + 0.25 * Math.sin(t * 0.6 + i), 1.75 + 1.7 * slembi(i, k + 1) + 0.15 * Math.cos(t * 0.8 + i * 2), (slembi(i, k + 2) - 0.45) * 2.6)
  const V = useMemo(() => new THREE.Vector3(), [])
  const ogn = (k: number, sest: () => number, fjoldi: () => number) => (i: number, t: number, o: THREE.Object3D) => {
    reika(i, t, k, o)
    if (i < VID.length) { const s = iVid(i, VID.length, sest()), p = VID[i]; V.set(p[0], HIM(p[0], p[1]) + 0.72, p[1]); o.position.lerp(V, s); if (slembi(i, k + 5) > fjoldi() && s < 0.05) return false; o.scale.setScalar(Math.max(s, slembi(i, k + 5) <= fjoldi() ? 1 : s)) }
    else if (slembi(i, k + 5) > fjoldi()) return false
    o.rotation.set(t * 0.3 + i, i, t * 0.2)
  }
  return (
    <group position={[0.55, 0.15, 0]} scale={mjor ? 0.64 : 0.88}>
      <mesh geometry={g} material={him} raycast={() => null} />
      <Agnir n={VID.length * 7} litur="#6fa4ec" ljos={0.12} f={(i, _t, o) => { const p = VID[Math.floor(i / 7)], j = i % 7, a = (j / 7) * Math.PI * 2; o.position.set(p[0] + Math.cos(a) * 0.36, HIM(p[0], p[1]) + 0.12, p[1] + Math.sin(a) * 0.36); o.rotation.set(0.14 * Math.sin(a), 0, -0.14 * Math.cos(a)) }}><capsuleGeometry args={[0.15, 0.95, 8, 18]} /></Agnir>
      <Agnir n={26} litur={OPI} ljos={0.3} f={ogn(20, () => { const w = W(); return w[0] * 1.2 + w[2] * 0.72 }, () => { const w = W(); return 0.8 * w[0] + 0.75 * w[1] + 0.6 * w[2] })}><primitive object={eins} attach="geometry" /></Agnir>
      <Agnir n={30} litur={NAL} ljos={0.35} f={ogn(40, () => v.b.current * 1.2, () => { const w = W(); return w[1] + 0.12 * w[2] })}><dodecahedronGeometry args={[0.25, 0]} /></Agnir>
      <mesh geometry={heili} position={[0, -2.35, -0.3]} scale={1.25} raycast={() => null}><meshPhysicalMaterial color="#d9a79c" roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} /></mesh>
      <mesh position={[0, -2.55, 0]} raycast={() => null}><sphereGeometry args={[0.17, 28, 20]} /><meshPhysicalMaterial ref={kula} color="#8a5a20" emissive="#ffa52a" emissiveIntensity={0.05} roughness={0.5} /></mesh>
      <Merki position={[-3.1, 0.75, 0.8]} hlid={-50} texti="Ópíóíðviðtaki" flokkur="lina" />
      <Merki position={[0, 3.6, 0.3]} texti={['Ópíóíði á öllum viðtökum', 'Naloxón ýtir honum burt', 'Naloxónið er að klárast'][st]} flokkur="fremst" />
      <Merki position={[0.15, -2.55, 0.1]} hlid={90} texti={['Öndunarstöðin þegir', 'Öndunin fer aftur af stað', 'Öndunin getur hægst aftur'][st]} flokkur={st === 1 ? 'lina' : 'lina fremst'} />
    </group>
  )
}

/* ---------- Fíknin: bremsan á dópamínfrumunni ---------- */
type Tr = { p: P3[]; r: number }
function fruma(r: number, tre: Tr[], fr: number) {
  const g = new THREE.SphereGeometry(r, 72, 52), p = g.attributes.position, v = new THREE.Vector3(), rot = tre.map((t) => new THREE.Vector3(...t.p[0]).normalize())
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); let b = 0; for (const q of rot) b += Math.max(0, n.dot(q) - 0.72) * 1.5; v.multiplyScalar(1 + b + 0.03 * Math.sin(v.x * 5 + fr) * Math.sin(v.y * 6)); p.setXYZ(i, v.x, v.y, v.z) }
  g.computeVertexNormals()
  const pip = tre.map((t) => { const c = new THREE.CatmullRomCurve3(t.p.map((q) => new THREE.Vector3(...q))), n = 60, k = new THREE.TubeGeometry(c, n, 1, 12), a = k.attributes.position, m = new THREE.Vector3(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, m); const s = t.r * (1 - 0.6 * (i / n)) * (1 + 1.4 * Math.exp(-i / 5)); for (let j = 0; j <= 12; j++) { const q = i * 13 + j; v.fromBufferAttribute(a, q).sub(m).multiplyScalar(s).add(m); a.setXYZ(q, v.x, v.y, v.z) } } k.computeVertexNormals(); return k })
  return [g, ...pip]
}
const G0: P3 = [-2.7, 1.35, 0], D0: P3 = [0.75, -0.75, 0]
const GAX = new THREE.CatmullRomCurve3([[-2.1, 1.1, 0], [-1.3, 0.75, 0.2], [-0.7, 0.2, 0.15], [-0.22, -0.2, 0.1]].map((p) => new THREE.Vector3(...(p as P3))))
const DAX = new THREE.CatmullRomCurve3([[1.5, -0.65, 0], [2.4, -0.2, 0.15], [3.3, 0.6, 0.1], [4.1, 1.25, 0]].map((p) => new THREE.Vector3(...(p as P3))))
const afst = (c: THREE.CatmullRomCurve3, o: P3) => c.points.map((q) => [q.x - o[0], q.y - o[1], q.z - o[2]] as P3)
function Hemill({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], fg = useRef(0), fd = useRef(0), mg = useRef<THREE.MeshPhysicalMaterial>(null), md = useRef<THREE.MeshPhysicalMaterial>(null)
  const gab = useMemo(() => fruma(0.72, [{ p: afst(GAX, G0), r: 0.11 }, { p: [[-0.5, 0.4, 0], [-1, 0.95, 0.2], [-1.5, 1.15, 0]], r: 0.12 }, { p: [[-0.6, -0.3, 0.1], [-1.2, -0.7, 0.2], [-1.7, -0.75, 0]], r: 0.12 }, { p: [[0.1, 0.65, 0.1], [0.4, 1.2, 0], [0.9, 1.55, 0.1]], r: 0.11 }], 1), [])
  const dop = useMemo(() => fruma(0.9, [{ p: afst(DAX, D0), r: 0.13 }, { p: [[-0.6, -0.6, 0], [-1.2, -1.2, 0.2], [-1.9, -1.4, 0]], r: 0.14 }, { p: [[0.3, -0.8, 0.1], [0.6, -1.4, 0], [1.2, -1.8, 0.1]], r: 0.13 }, { p: [[0.2, 0.85, -0.1], [0.4, 1.4, -0.2], [0.2, 2, -0.2]], r: 0.12 }], 2), [])
  const hrG = () => { const w = W(); return 0.6 * w[0] + 0.03 * w[1] + 1.5 * w[2] }, hrD = () => { const w = W(); return 0.4 * w[0] + 1.5 * w[1] + 0.08 * w[2] }
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); fg.current += dt * hrG(); fd.current += dt * hrD(); const b = (f: number) => Math.exp(-((((f % 1) - 0.08) / 0.07) ** 2)); if (mg.current) mg.current.emissiveIntensity = 0.06 + 0.7 * b(fg.current); if (md.current) md.current.emissiveIntensity = 0.06 + 0.8 * b(fd.current) })
  const bod = (c: THREE.CatmullRomCurve3, f: React.RefObject<number>, hr: () => number) => (i: number, _t: number, o: THREE.Object3D) => { const u = ((f.current % 1) - 0.08 - i * 0.02) / 0.5; if (u < 0 || u > 1 || hr() < 0.06) return false; c.getPoint(u, o.position); o.scale.setScalar(1 - i * 0.12) }
  return (
    <group position={[mjor ? 0.1 : 0.45, 0.25, 0]} scale={mjor ? 0.66 : 0.95}>
      <group position={G0}>{gab.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><meshPhysicalMaterial ref={i ? undefined : mg} color="#5f8ee0" emissive="#9fd0ff" emissiveIntensity={0.05} roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} /></mesh>)}</group>
      <group position={D0}>{dop.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><meshPhysicalMaterial ref={i ? undefined : md} color="#c2558e" emissive="#ffb0dc" emissiveIntensity={0.05} roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} /></mesh>)}</group>
      <mesh position={[-0.2, -0.22, 0.1]} scale={[0.2, 0.17, 0.2]} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#5f8ee0" roughness={0.5} clearcoat={0.4} /></mesh>
      <mesh position={[4.15, 1.3, 0]} scale={[0.2, 0.2, 0.2]} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#c2558e" roughness={0.5} clearcoat={0.4} /></mesh>
      <Agnir n={4} litur="#fff0a0" ljos={1.1} r={0.12} f={bod(GAX, fg, hrG)} /><Agnir n={4} litur="#fff0a0" ljos={1.1} r={0.13} f={bod(DAX, fd, hrD)} />
      {/* GABA lendir á dópamínfrumunni og hemur hana. */}
      <Agnir n={46} litur={GABA} ljos={0.6} r={0.06} f={(i, t, o) => { const w = W(); if (slembi(i, 1) > 0.45 * w[0] + 0.02 * w[1] + w[2]) return false; const u = (slembi(i, 2) + t * 0.45) % 1, a = slembi(i, 3) * 6.283, r = 0.12 + 0.4 * u; o.position.set(-0.14 + 0.34 * u + Math.cos(a) * r * 0.55, -0.26 - 0.2 * u + Math.sin(a) * r * 0.55, 0.12 + 0.55 * u * slembi(i, 4) + 0.1); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
      <Agnir n={90} litur={DOPA} ljos={0.6} r={0.07} f={(i, t, o) => { const w = W(); if (slembi(i, 5) > 0.2 * w[0] + w[1] + 0.03 * w[2]) return false; const u = (slembi(i, 6) + t * 0.22) % 1, a = slembi(i, 7) * 6.283, b = slembi(i, 8) * 1.4; o.position.set(4.2 + u * 0.75 * Math.cos(b), 1.35 + u * 1.2 * Math.sin(a) * Math.sin(b) + 0.35 * u, u * 1.2 * Math.cos(a) * Math.sin(b)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
      {/* Ópíóíðinn sest á GABA-frumuna. */}
      <Agnir n={26} litur={OPI} ljos={0.45} f={(i, t, o) => { if (slembi(i, 9) > v.b.current) return false; const a = Math.acos(1 - 2 * slembi(i, 10)), b = slembi(i, 11) * 6.283, r = 0.82 + (1 - v.b.current) * 1.5; o.position.set(G0[0] + Math.sin(a) * Math.cos(b) * r, G0[1] + Math.cos(a) * r, Math.abs(Math.sin(a) * Math.sin(b)) * r); o.rotation.set(i, t * 0.3, i * 2) }}><dodecahedronGeometry args={[0.12, 0]} /></Agnir>
      <Merki position={[-3.2, 1.9, 0.4]} hlid={mjor ? 0 : -30} texti={['Fruman sem hemur', 'Bremsan þögguð', 'Bremsan í botni'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[0.9, -1.35, 0.8]} hlid={mjor ? 0 : 90} texti="Dópamínfruma" flokkur="lina" />
      <Merki position={[4.1, mjor ? 2.4 : 2.75, 0]} texti={['Dópamín', 'Flóð af dópamíni', 'Næstum ekkert dópamín'][st]} flokkur={st ? 'fremst' : 'daufur'} />
    </group>
  )
}

/* ---------- Þríblöðkulokan ---------- */
const LU = 26, LR = 16, HRI = 2.25
const VORTA = Array.from({ length: 22 }, (_, i) => ({ b: i % 2 ? 0 : 1, u: 0.22 + 0.56 * slembi(i, 1), r: 0.12 + 0.3 * slembi(i, 2), s: 0.16 + 0.2 * slembi(i, 3) }))
/** Punktur á blöðku b. u eftir hringnum, r frá miðju (0) að festingu (1), o er opnun. */
function bladka(b: number, u: number, r: number, o: number, ut: THREE.Vector3) {
  const a = ((b + 0.03 * o + (1 - 0.06 * o) * u) / 3) * Math.PI * 2 + 0.5, mid = 1 - Math.abs(2 * u - 1) ** 2.2, frjals = 1 - r
  const R = HRI * lerp(lerp(0.012, 1, r), lerp(0.62 + 0.3 * (1 - mid), 1, r ** 0.8), o), y = 0.3 * Math.sin(r * Math.PI) * (1 - o) - 0.22 * frjals * (1 - o) - o * mid * 1.75 * frjals ** 0.85
  return ut.set(Math.cos(a) * R, y + 0.03 * Math.sin(u * 19 + b) * frjals, Math.sin(a) * R)
}
function Loka({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), W = () => [v.a.current, v.b.current, v.c.current], f = useRef(0), opn = useRef(0), fl = useRef(0), m = useMemo(() => new THREE.Vector3(), []), sk = useMemo(skifa, []), vod = useVef({ a: '#a8433c', b: '#5e1f20', tid: 1.6, hryf: 0.05 })
  const g = useMemo(() => { const n = 3 * (LU + 1) * (LR + 1), g = new THREE.BufferGeometry(), u: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); for (let b = 0; b < 3; b++) for (let i = 0; i < LU; i++) for (let j = 0; j < LR; j++) { const k = b * (LU + 1) * (LR + 1) + i * (LR + 1) + j; u.push(k, k + LR + 1, k + 1, k + 1, k + LR + 1, k + LR + 2) } g.setIndex(u); return g }, [])
  const veggur = useMemo(() => { const g = new THREE.CylinderGeometry(HRI + 0.18, 1.75, 3, 90, 20, true, Math.PI * 0.32, Math.PI * 1.36), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = 1 + 0.03 * Math.sin(Math.atan2(z, x) * 14 + y * 3); p.setXYZ(i, x * q, y, z * q) } g.computeVertexNormals(); return g }, [])
  const vortuG = useMemo(() => { const g = new THREE.SphereGeometry(1, 40, 28), p = g.attributes.position, q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); q.multiplyScalar(1 + 0.2 * Math.sin(q.x * 6) * Math.sin(q.y * 7 + 1) + 0.12 * Math.sin(q.z * 12)); p.setXYZ(i, q.x, q.y, q.z) } g.computeVertexNormals(); return g }, [])
  const heil = useMemo(() => new THREE.Color('#e8b6a6'), []), sjuk = useMemo(() => new THREE.Color('#c8463c'), [])
  useFrame((_, dt) => {
    f.current += Math.min(dt, 0.05) * (0.42 + 0.22 * v.c.current); const x = f.current % 1; opn.current = mjuk(0.05, 0.2, x) * (1 - mjuk(0.58, 0.68, x))
    fl.current += Math.min(dt, 0.05) * (0.012 + 0.5 * opn.current)
    // Sýkt loka lokast ekki alveg.
    const o = lerp(opn.current, Math.max(opn.current, 0.28), v.c.current), p = g.attributes.position as THREE.BufferAttribute, c = g.attributes.color as THREE.BufferAttribute; let k = 0
    for (let b = 0; b < 3; b++) for (let i = 0; i <= LU; i++) for (let j = 0; j <= LR; j++, k++) { bladka(b, i / LU, j / LR, o, m); p.setXYZ(k, m.x, m.y, m.z); const s = b < 2 ? v.c.current * (1 - j / LR) ** 0.8 : 0.2 * v.c.current; c.setXYZ(k, lerp(heil.r, sjuk.r, s), lerp(heil.g, sjuk.g, s), lerp(heil.b, sjuk.b, s)) }
    p.needsUpdate = true; c.needsUpdate = true; g.computeVertexNormals()
  })
  const op = () => lerp(opn.current, Math.max(opn.current, 0.28), v.c.current), strengur = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), n: new THREE.Vector3(0, 1, 0) }), [])
  const klasi = useMemo(() => { const k = Array.from({ length: 5 }, (_, i) => new THREE.SphereGeometry(0.075, 10, 8).translate((slembi(i, 41) - 0.5) * 0.2, (slembi(i, 42) - 0.5) * 0.2, (slembi(i, 43) - 0.5) * 0.2)); const p: number[] = [], n: number[] = [], u: number[] = []; k.forEach((q) => { const s = p.length / 3; p.push(...q.attributes.position.array); n.push(...q.attributes.normal.array); u.push(...Array.from(q.index!.array).map((x) => x + s)) }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(u); return g }, [])
  return (
    <group position={[mjor ? 0.2 : 0.95, 0.55, 0]} rotation={[0.62, 0, 0]} scale={mjor ? 0.72 : 1.02}>
      <mesh geometry={veggur} material={vod} position={[0, -1.5, 0]} raycast={() => null} />
      <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[HRI + 0.1, 0.2, 24, 90]} /><meshPhysicalMaterial color="#c98a7a" roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} /></mesh>
      <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.45} clearcoat={0.45} envMapIntensity={0.35} side={THREE.DoubleSide} /></mesh>
      {/* Sinastrengir halda í jaðra blaðkanna. */}
      <Agnir n={18} litur="#f0dcc4" ljos={0.08} f={(i, _t, o) => { const b = i % 3, k = Math.floor(i / 3), s = strengur; bladka(b, 0.2 + 0.12 * k, 0.03, op(), s.a); const h = ((b + (k < 3 ? 0.1 : 0.9)) / 3) * Math.PI * 2 + 0.5; s.b.set(Math.cos(h) * 1.6, -2.85, Math.sin(h) * 1.6); const l = s.a.distanceTo(s.b); o.position.copy(s.a).add(s.b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(s.n, s.b.clone().sub(s.a).normalize()); o.scale.set(1, l, 1) }}><cylinderGeometry args={[0.022, 0.022, 1, 6]} /></Agnir>
      <Agnir n={60} litur="#d8362f" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 11) + fl.current) % 1, a = slembi(i, 12) * 6.283, r = 1.5 * Math.sqrt(slembi(i, 13)) * (1 - 0.35 * Math.sin(u * Math.PI)); const y = lerp(2.6, -3, u); if (y > -0.45 && y < 0.35 && op() < 0.12) return false; o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.rotation.set(t + i, i, t * 0.5); o.scale.multiplyScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* Bakteríur í klösum eins og stafýlókokkar. */}
      <Agnir n={34} litur="#ffd23d" ljos={0.35} f={(i, t, o) => { const w = W(); if (slembi(i, 21) > w[1] + 0.35 * w[2]) return false; const u = (slembi(i, 22) + fl.current * 0.8) % 1, a = slembi(i, 23) * 6.283, r = 1.7 * Math.sqrt(slembi(i, 24)); o.position.set(Math.cos(a) * r, lerp(2.7, -2.6, u), Math.sin(a) * r); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={klasi} attach="geometry" /></Agnir>
      {/* Hrúður af bakteríum, blóðflögum og fíbríni á jöðrunum. */}
      <Agnir n={VORTA.length} litur="#d8b070" ljos={0.05} f={(i, _t, o) => { const q = VORTA[i], s = v.c.current * q.s; if (s < 0.01) return false; bladka(q.b, q.u, q.r, op(), o.position); o.position.y += 0.07; o.rotation.set(i, i * 2, i * 3); o.scale.set(s, s * 0.8, s) }}><primitive object={vortuG} attach="geometry" /></Agnir>
      <Agnir n={9} litur="#d8b070" ljos={0.05} f={(i, t, o) => { if (v.c.current < 0.5) return false; const u = (i / 9 + t * 0.09) % 1, a = i * 2.1; o.position.set(Math.cos(a) * 0.7, lerp(0, -3.2, u * u), Math.sin(a) * 0.7 + 0.4); o.rotation.set(t + i, t, i); o.scale.setScalar(0.13 * Math.min(1, u * 6, (1 - u) * 6)) }}><primitive object={vortuG} attach="geometry" /></Agnir>
      <Merki position={[-1.9, 0.1, 1.2]} hlid={mjor ? -10 : -90} texti="Þríblöðkuloka" flokkur="lina" />
      <Merki position={[0.7, 0.2, 0.5]} hlid={mjor ? 40 : 130} texti={['Blöðkurnar lokast þétt', 'Bakteríur í blóðinu', 'Hrúður og skemmd'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[1.1, -2.2, 1]} hlid={mjor ? 20 : 90} texti={st === 2 ? 'Brot berast til lungna' : 'Sinastrengir'} flokkur={st === 2 ? 'lina fremst' : 'lina daufur'} />
    </group>
  )
}

/* ---------- Ójöfn blanda: töflur sem líta eins út ---------- */
const TOFLUR = Array.from({ length: 8 }, (_, i) => [(i % 4) * 1.95 - 2.95, i < 4 ? 1.05 : -1.15] as [number, number])
const JAFNT = 9, OJAFNT = [3, 26, 0, 12, 44, 6, 1, 31], KORN = 50, MIKID = 24
function Blanda({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), gler = useRef<THREE.MeshPhysicalMaterial[]>([]), gegn = useMjukt(st === 1 ? 0 : 1, 1.4)
  const tafla = useMemo(() => new THREE.LatheGeometry(new THREE.SplineCurve([[0, -0.3], [0.5, -0.27], [0.76, -0.17], [0.8, 0], [0.76, 0.17], [0.5, 0.27], [0, 0.3]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(60), 60).rotateX(Math.PI / 2), [])
  const lit = useMemo(() => [new THREE.Color('#7f93aa'), new THREE.Color('#ff5a48')], [])
  useFrame(() => gler.current.forEach((m, i) => { if (!m) return; m.opacity = lerp(1, 0.24, gegn.current); m.depthWrite = gegn.current < 0.3; m.color.copy(lit[0]).lerp(lit[1], OJAFNT[i] > MIKID ? v.c.current * 0.9 : 0) }))
  return (
    <group position={[mjor ? 0.3 : 0.85, 0.15, 0]} rotation={[-0.12, mjor ? 0 : -0.22, 0]} scale={mjor ? 0.52 : 0.98}>
      {TOFLUR.map(([x, y], i) => <group key={i} position={[x, y, 0]}>
        <mesh geometry={tafla} renderOrder={6} raycast={() => null}><meshPhysicalMaterial ref={(m) => { if (m) gler.current[i] = m }} color="#7f93aa" transparent roughness={0.35} clearcoat={0.5} envMapIntensity={0.35} /></mesh>
        <mesh position={[0, 0, 0.285]} renderOrder={7} raycast={() => null}><boxGeometry args={[0.95, 0.035, 0.03]} /><meshPhysicalMaterial color="#8fa3ba" roughness={0.6} transparent opacity={0.6} /></mesh>
      </group>)}
      <Agnir n={8 * KORN} litur={OPI} ljos={0.55} r={0.045} f={(i, _t, o) => {
        const k = Math.floor(i / KORN), j = i % KORN, w = v.a.current, fj = w > 0.5 ? JAFNT : OJAFNT[k]; if (j >= fj || gegn.current < 0.1) return false
        // Jafnt: korn í reglulegum hring. Ójafnt: hrúgast þar sem þau lentu.
        const a = w > 0.5 ? (j / JAFNT) * 6.283 : slembi(i, 1) * 6.283, r = w > 0.5 ? (j ? 0.45 : 0) : 0.62 * Math.sqrt(slembi(i, 2))
        o.position.set(TOFLUR[k][0] + Math.cos(a) * r, TOFLUR[k][1] + Math.sin(a) * r, w > 0.5 ? 0 : (slembi(i, 3) - 0.5) * 0.28); o.scale.setScalar(gegn.current)
      }} />
      <Merki position={[0, 2.35, 0]} texti={['Jafnt magn í hverri töflu', 'Allar líta eins út', 'Lítið í einni, banvænt í næstu'][st]} flokkur={st ? 'fremst' : 'daufur'} />
      {st === 2 && <Merki position={[TOFLUR[4][0], TOFLUR[4][1] - 0.7, 0.3]} hlid={mjor ? 20 : -30} texti="Banvænt magn" flokkur="lina fremst" />}
      {st === 2 && <Merki position={[TOFLUR[2][0], TOFLUR[2][1] - 0.75, 0.3]} hlid={40} texti="Ekkert fentanýl" flokkur="lina daufur" />}
    </group>
  )
}

export const SENUR_OP: Senulisti = {
  ondun: { S: Ondun, horn: { fra: [1.4, 0.9, 13.4], a: [0.9, 0.05, 0] } },
  moteitur: { S: Moteitur, horn: { fra: [1.2, 2.6, 14], a: [0.5, 0.2, 0] } },
  hemill: { S: Hemill, horn: { fra: [0.8, 0.9, 13.4], a: [0.6, 0.2, 0] } },
  loka: { S: Loka, horn: { fra: [1, 1.4, 13.2], a: [0.7, 0, 0] } },
  blanda: { S: Blanda, horn: { fra: [1, 0.6, 13.2], a: [0.6, 0.1, 0] } },
}
