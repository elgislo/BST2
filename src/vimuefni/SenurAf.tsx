/** Senur áfengis: hraðinn, boðin, niðurbrotið, lifrin, maginn og stóra táin. Allt eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useGler } from '../hormon/Ahrif'
import { Helix, useNet, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { Ferlar, skifa, useMjor, useVaegi, type Ferilgerd, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
export const ETOH = '#c79bff', ALD = '#ff5548', ACE = '#7ee0a0'

/* ---------- Hraðinn: áfengi í blóði eftir sama magn af hreinu áfengi ---------- */
const HAMARK = [[62, 50.3], [54, 61.7], [36, 77.4]]
const FER: Ferilgerd = {
  V: [{ n: 'Bjór', c: '#ffc24a' }, { n: 'Vín', c: '#e0466e' }, { n: 'Sterkt', c: '#8fd0ff' }], TX: 300, tikk: [0, 60, 120, 180, 240, 300], titill: 'Áfengi í blóði',
  // Hæð og tími hámarks eru meðaltöl úr rannsókninni. Lækkunin er einfölduð í beina línu.
  f: (t, k) => { const [T, m] = HAMARK[k]; return (t < T ? m * Math.sin((Math.PI / 2) * (t / T)) ** 1.15 : Math.max(0, m - ((t - T) / 60) * 15)) / 80 },
  hamark: (k) => HAMARK[k][0], merki: ['Hámark eftir um 62 mínútur', 'Hámark eftir um 54 mínútur', 'Hámark eftir um 36 mínútur'],
}

/* ---------- Sameindirnar ---------- */
const kula = (r: number, p: P3) => new THREE.SphereGeometry(r, 14, 10).translate(...p)
const teinn = (a: P3, b: P3) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(0.035, 0.035, d.length(), 8); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return g.translate(...A.add(B).multiplyScalar(0.5).toArray() as P3) }
const smid = (atom: [number, P3][], tengi: [number, number][]) => mergeGeometries([...atom.map(([r, p]) => kula(r, p)), ...tengi.map(([a, b]) => teinn(atom[a][1], atom[b][1]))])!
const etanol = () => smid([[0.13, [-0.24, -0.06, 0]], [0.13, [0, 0.1, 0]], [0.12, [0.23, -0.05, 0]], [0.07, [-0.4, 0.06, 0.08]], [0.07, [-0.27, -0.2, 0.1]], [0.07, [0.02, 0.24, 0.12]], [0.07, [0.38, 0.06, 0]]], [[0, 1], [1, 2], [0, 3], [0, 4], [1, 5], [2, 6]])
const asetaldehyd = () => smid([[0.13, [-0.2, -0.06, 0]], [0.13, [0.04, 0.06, 0]], [0.13, [0.28, -0.04, 0]], [0.07, [-0.36, 0.06, 0.08]], [0.07, [-0.24, -0.2, -0.08]], [0.07, [0.04, 0.23, 0]]], [[0, 1], [1, 2], [0, 3], [0, 4], [1, 5]])
const asetat = () => smid([[0.13, [-0.24, 0, 0]], [0.13, [0.02, 0, 0]], [0.12, [0.17, 0.2, 0]], [0.12, [0.17, -0.2, 0]], [0.07, [-0.36, 0.13, 0.06]], [0.07, [-0.36, -0.12, 0.06]]], [[0, 1], [1, 2], [1, 3], [0, 4], [0, 5]])

/* ---------- Boðin: GABA dempar og glútamat örvar ---------- */
const HV = (x: number, z: number) => 0.09 * Math.sin(x * 0.9 + 0.5) + 0.06 * Math.cos(z * 1.6 + x * 0.4) - 0.02 * x * x
/** Staður, og svo hvenær viðtakinn er til staðar: alltaf, aðeins áður (hverfur) eða aðeins eftir langa notkun (bætist við). */
const GAB: [number, number, 'alltaf' | 'hverfur'][] = [[-3.4, 0.7, 'alltaf'], [-2.2, 0.75, 'hverfur'], [-1, 0.7, 'alltaf'], [-2.8, -0.7, 'hverfur'], [-1.5, -0.75, 'alltaf']]
const NMD: [number, number, 'alltaf' | 'baetist'][] = [[1, 0.7, 'alltaf'], [2.2, 0.75, 'baetist'], [3.4, 0.7, 'alltaf'], [1.6, -0.75, 'baetist'], [2.8, -0.7, 'alltaf']]
function Bodin({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), him = useVef({ a: '#7a4a9a', b: '#3f2558', tid: 1.8, hryf: 0.04 }), W = () => [v.a.current, v.b.current, v.c.current], eta = useMemo(etanol, [])
  const g = useMemo(() => { const g = new THREE.BoxGeometry(9.4, 0.5, 4, 110, 4, 50), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + HV(p.getX(i), p.getZ(i))); g.computeVertexNormals(); return g }, [])
  const s1 = (k: number) => (GAB[k][2] === 'hverfur' ? 1 - v.c.current : 1), s2 = (k: number) => (NMD[k][2] === 'baetist' ? v.c.current : 1)
  const ljos = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(({ clock }) => { const m = ljos.current; if (!m) return; const [a, b, c] = W(), t = clock.elapsedTime, h = 1.2 * a + 0.35 * b + 5 * c; m.emissiveIntensity = (0.12 * a + 0.03 * b + 0.65 * c) * (0.4 + 0.6 * Math.max(0, Math.sin(t * h)) ** 4) })
  const jon = (V: readonly (readonly [number, number, string])[], s: (k: number) => number, op: () => number) => (i: number, t: number, o: THREE.Object3D) => {
    const k = i % V.length, u = (slembi(i, 1) + t * 0.5) % 1, p = V[k]; if (s(k) < 0.5 || slembi(i, 2) > op()) return false
    const d = mjuk(0.25, 0, u); o.position.set(p[0] + (slembi(i, 3) - 0.5) * (0.1 + 0.9 * d), HV(p[0], p[1]) + lerp(1.8, -1.5, u), p[1] + (slembi(i, 4) - 0.5) * (0.1 + 0.6 * d)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
  }
  return (
    <group position={[0.5, 0.2, 0]} scale={mjor ? 0.64 : 0.86}>
      <mesh geometry={g} material={him} raycast={() => null} />
      <mesh position={[0, -2.35, -0.4]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /><meshPhysicalMaterial ref={ljos} color="#5a3a86" emissive="#ffb0e0" emissiveIntensity={0.1} roughness={0.5} clearcoat={0.4} /></mesh>
      {/* GABA-viðtakar: fimm einingar í hring. Viðtakar glútamats: fjórar einingar. */}
      <Agnir n={GAB.length * 5} litur="#6fa4ec" ljos={0.15} f={(i, _t, o) => { const k = Math.floor(i / 5), a = ((i % 5) / 5) * Math.PI * 2 + 0.3, s = s1(k), r = 0.25 + 0.1 * v.b.current; if (s < 0.03) return false; const p = GAB[k]; o.position.set(p[0] + Math.cos(a) * r, HV(p[0], p[1]) + 0.25, p[1] + Math.sin(a) * r); o.scale.setScalar(s) }}><capsuleGeometry args={[0.16, 0.9, 8, 18]} /></Agnir>
      <Agnir n={NMD.length * 4} litur="#ff9a54" ljos={0.15} f={(i, _t, o) => { const k = Math.floor(i / 4), a = ((i % 4) / 4) * Math.PI * 2 + 0.6, s = s2(k), r = 0.26 - 0.04 * v.b.current; if (s < 0.03) return false; const p = NMD[k]; o.position.set(p[0] + Math.cos(a) * r, HV(p[0], p[1]) + 0.32, p[1] + Math.sin(a) * r); o.scale.setScalar(s) }}><capsuleGeometry args={[0.18, 1, 8, 18]} /></Agnir>
      <Agnir n={110} litur="#7ee0a0" ljos={0.6} r={0.075} f={jon(GAB, s1, () => { const w = W(); return 0.35 * w[0] + 0.95 * w[1] + 0.2 * w[2] })} />
      <Agnir n={110} litur="#ffe07a" ljos={0.6} r={0.075} f={jon(NMD, s2, () => { const w = W(); return 0.35 * w[0] + 0.07 * w[1] + 0.95 * w[2] })} />
      <Agnir n={46} litur={ETOH} ljos={0.35} f={(i, t, o) => { if (slembi(i, 8) > v.b.current) return false; o.position.set((slembi(i, 5) - 0.5) * 8.6 + 0.2 * Math.sin(t * 0.7 + i), 0.95 + slembi(i, 6) * 2 + 0.12 * Math.cos(t + i), (slembi(i, 7) - 0.4) * 2.8); o.rotation.set(t * 0.5 + i, i, t * 0.3); o.scale.setScalar(0.85) }}><primitive object={eta} attach="geometry" /></Agnir>
      <Merki position={[-3.4, 0.9, 0.8]} hlid={-50} texti={st === 2 ? 'Færri GABA-viðtakar' : 'GABA-viðtaki'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      <Merki position={[3.4, 0.9, 0.8]} hlid={50} texti={st === 2 ? 'Fleiri glútamatviðtakar' : 'Glútamatviðtaki'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      <Merki position={[0, 2.9, 0.5]} texti={['Jafnvægi', 'Áfengi', 'Áfengið er farið'][st]} flokkur={st ? 'fremst' : 'daufur'} />
      <Merki position={[1.05, -2.5, 0.6]} hlid={60} texti={['Fruman sendir eðlileg boð', 'Fruman er bæld', 'Fruman sendir allt of mörg boð'][st]} flokkur={st ? 'lina fremst' : 'lina daufur'} />
    </group>
  )
}

/* ---------- Niðurbrotið í lifrarfrumunni ---------- */
const E1 = -2.1, E2 = 2.1
function ensim(k: number) {
  const g = new THREE.TorusGeometry(0.86, 0.5, 40, 80), p = g.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * 4.1 + k * 3) * Math.sin(v.y * 4.6 + k) * Math.cos(v.z * 5 + k * 2) + 0.5 * Math.sin(v.x * 8 + v.y * 7 + k); const L = Math.hypot(v.x, v.y), c = new THREE.Vector3(v.x / L * 0.86, v.y / L * 0.86, 0), d = v.clone().sub(c); v.copy(c).addScaledVector(d, 1 + 0.17 * n); p.setXYZ(i, v.x, v.y, v.z) }
  g.computeVertexNormals(); return g.rotateY(Math.PI / 2)
}
/** teg vin: staða 1 er tilgátan um að kversetín úr rauðvíni hægi á seinna ensíminu. */
function Nidurbrot({ st, teg }: { st: number; teg: 'allt' | 'vin' }) {
  const mjor = useMjor(), v = useVaegi(st), vin = teg === 'vin', g = useMemo(() => [ensim(1), ensim(2)], []), m = useMemo(() => [etanol(), asetaldehyd(), asetat()], []), W = () => [v.a.current, v.b.current, v.c.current]
  // Magn etanóls í biðröð, asetaldehýðs á milli ensímanna og asetats sem fer út.
  const M = vin ? [[0.35, 0.35, 0.35], [0.12, 1, 1], [0.6, 0.18, 0.18]] : [[0, 1, 0.55], [0, 0.4, 1], [0, 0.6, 0.35]]
  const magn = (k: number) => { const w = W(); return M[k][0] * w[0] + M[k][1] * w[1] + M[k][2] * w[2] }
  const skemmd = (u: number) => !vin && v.c.current > 0.5 && ((u > 0.3 && u < 0.35) || (u > 0.58 && u < 0.64))
  return (
    <group position={[0.6, 0.35, 0]} scale={mjor ? 0.62 : 0.85}>
      <mesh geometry={g[0]} position={[E1, 0.7, 0]} raycast={() => null}><meshPhysicalMaterial color="#5f8ee0" roughness={0.45} clearcoat={0.4} envMapIntensity={0.4} /></mesh>
      <mesh geometry={g[1]} position={[E2, 0.7, 0]} raycast={() => null}><meshPhysicalMaterial color="#38a89a" roughness={0.45} clearcoat={0.4} envMapIntensity={0.4} /></mesh>
      {/* Etanól bíður eftir að komast að og fer í gegn eitt af öðru. */}
      <Agnir n={56} litur={ETOH} ljos={0.3} f={(i, t, o) => {
        if (i < 8) { if (magn(0) < 0.05 || i / 8 > 0.35 + magn(0)) return false; const u = (i / 8 + t * 0.16) % 1; o.position.set(lerp(-5.4, E1, u), 0.7 + (1 - u) * 0.9 * (slembi(i, 1) - 0.5), (1 - u) * (slembi(i, 2) - 0.5)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
        else { if (slembi(i, 9) > magn(0) * 1.02 - (vin ? 0.15 : 0)) return false; o.position.set(-5.3 + slembi(i, 3) * 2.3 + 0.1 * Math.sin(t * 1.3 + i), -0.7 + slembi(i, 4) * 3.2 + 0.1 * Math.cos(t + i), (slembi(i, 5) - 0.5) * 2) }
        o.rotation.set(t * 0.6 + i, i, t * 0.4)
      }}><primitive object={m[0]} attach="geometry" /></Agnir>
      <Agnir n={56} litur={ALD} ljos={0.35} f={(i, t, o) => {
        if (i < 8) { if (magn(1) < 0.05) return false; const u = (i / 8 + t * (0.17 - 0.1 * (vin ? v.b.current : v.c.current))) % 1; o.position.set(lerp(E1, E2, u), 0.7 + 0.3 * Math.sin(u * Math.PI) * (slembi(i, 1) - 0.5), 0.3 * (slembi(i, 2) - 0.5)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
        else { if (slembi(i, 9) > magn(1) - 0.12) return false; o.position.set(-0.9 + slembi(i, 3) * 1.9 + 0.12 * Math.sin(t * 1.5 + i), -1 + slembi(i, 4) * 3.4 + 0.12 * Math.cos(t * 1.2 + i), (slembi(i, 5) - 0.5) * 2) }
        o.rotation.set(t * 0.7 + i, i, t * 0.5)
      }}><primitive object={m[1]} attach="geometry" /></Agnir>
      <Agnir n={22} litur={ACE} ljos={0.3} f={(i, t, o) => { if (i / 22 >= magn(2)) return false; const u = (slembi(i, 6) + t * 0.14) % 1; o.position.set(lerp(E2, 5.6, u), 0.7 + u * 2.4 * (slembi(i, 7) - 0.5), u * 1.6 * (slembi(i, 8) - 0.5)); o.rotation.set(t * 0.6 + i, i, t * 0.4); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><primitive object={m[2]} attach="geometry" /></Agnir>
      {vin && <Agnir n={7} litur="#8a3fd0" ljos={0.35} f={(i, t, o) => { const s = v.b.current; if (s < 0.03) return false; const a = i * 0.9 + 0.1 * Math.sin(t + i); o.position.set(E2 + 0.05 - 0.35 * (1 - (i % 2)), 0.7 + Math.sin(a) * 0.3 + (1 - s) * 2.6, Math.cos(a) * 0.3 + 0.1); o.rotation.set(i, a, 0.5); o.scale.set(1.25 * s, s, 0.45 * s) }}><dodecahedronGeometry args={[0.22, 0]} /></Agnir>}
      {/* DNA frumunnar. Asetaldehýð rýfur þræðina. */}
      {!vin && <group position={[0, -2.15, 0.2]}><Helix f={(u, o) => { o.set(lerp(-4.6, 4.6, u), 0.16 * Math.sin(u * 7), 0) }} n={110} r={0.34} snun={34} k={0.085} syna={(u) => !skemmd(u)} /></group>}
      <Merki position={[E1, 1.95, 0]} texti="Alkóhóldehýdrógenasi" /><Merki position={[E2, 1.95, 0]} texti="Ensímið ALDH2" />
      {(vin || st > 0) && <Merki position={[-4.4, -1.15, 0.6]} texti="Etanól" flokkur="daufur" />}
      {(vin || st > 0) && <Merki position={[0, st === (vin ? 1 : 2) ? 2.85 : 1.35, 0.6]} texti={st === (vin ? 1 : 2) ? 'Asetaldehýð safnast upp' : 'Asetaldehýð'} flokkur={st === (vin ? 1 : 2) ? 'fremst' : 'daufur'} />}
      {(vin || st > 0) && <Merki position={[4.2, -0.6, 0.6]} texti="Asetat" flokkur="daufur" />}
      {vin && st === 1 && <Merki position={[E2 + 0.2, 0.55, 0.5]} hlid={70} texti="Kversetín" flokkur="lina fremst" />}
      {!vin && <Merki position={[-3.4, -2.75, 0.4]} texti="DNA" flokkur="daufur" />}{!vin && st === 2 && <Merki position={[1, -2.75, 0.4]} texti="Þræðirnir slitna" flokkur="fremst" />}
    </group>
  )
}

/* ---------- Lifrin ---------- */
/** Lifrin er brædd saman úr geirum BodyParts3D (scripts/build-lifrin.py). Hér fær hún þrjú útlit: heil, feit og hnútótt með örum (Worley-mynstur). */
function lifrarform(frum: THREE.BufferGeometry) {
  const g = mergeVertices(new THREE.BufferGeometry().setAttribute('position', frum.attributes.position).setIndex(frum.index), 0.001), u = g.index!; g.computeVertexNormals()
  const p = g.attributes.position, nn = g.attributes.normal, n = p.count, P = [0, 1, 2].map(() => new Float32Array(n * 3)), C = [0, 1, 2].map(() => new Float32Array(n * 3)), c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Vector3()
  const heil = new THREE.Color('#64201a'), heil2 = new THREE.Color('#7c2e25'), fita = new THREE.Color('#a67c46'), fita2 = new THREE.Color('#7f4a28'), hnut = new THREE.Color('#5c2c18'), hnut2 = new THREE.Color('#74421f'), or = new THREE.Color('#8a6a4c')
  const fr = Array.from({ length: 520 }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, Math.floor(slembi(i, 1) * n)))
  for (let k = 0; k < n; k++) {
    v.fromBufferAttribute(p, k); nm.fromBufferAttribute(nn, k)
    let f1 = 99, f2 = 99, h = 0; fr.forEach((q, i) => { const d = q.distanceToSquared(v); if (d < f1) { f2 = f1; f1 = d; h = i } else if (d < f2) f2 = d })
    const bol = mjuk(0, 0.22, Math.sqrt(f2) - Math.sqrt(f1)), kr = 0.5 + 0.5 * Math.sin(v.x * 9 + Math.sin(v.y * 7)) * Math.sin(v.z * 8 + v.y * 5)
    const set = (s: number, q: number, k2: number) => { P[s].set([v.x * k2 + nm.x * q, v.y * k2 + nm.y * q, v.z * k2 + nm.z * q], k * 3); C[s].set([c.r, c.g, c.b], k * 3) }
    c.copy(heil).lerp(heil2, kr); set(0, 0, 1)
    c.copy(fita).lerp(fita2, 0.75 * kr); set(1, 0.1, 1.04)
    c.copy(hnut).lerp(hnut2, slembi(h, 5)).lerp(or, 1 - bol); set(2, 0.13 * bol - 0.06, 0.92)
  }
  return { P, C, u }
}
function Lifrin({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), { scene } = useLikanskra('./models/lifrin.glb'), F = useMemo(() => { let m: THREE.BufferGeometry | null = null; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) m = (o as THREE.Mesh).geometry }); return lifrarform(m!) }, [scene]), sidast = useRef(''), gall = useVef({ a: '#6f9a4a', b: '#3f6a34', tid: 2, hryf: 0.01, gljai: 0.6 }), efni = useRef<THREE.MeshPhysicalMaterial>(null)
  const g = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(F.P[0].slice(), 3)); g.setAttribute('color', new THREE.BufferAttribute(F.C[0].slice(), 3)); g.setIndex(F.u); g.computeVertexNormals(); return g }, [F])
  useFrame(() => {
    const w = [v.a.current, v.b.current, v.c.current], s = w.map((q) => q.toFixed(3)).join(); if (s === sidast.current) return
    sidast.current = s
    const p = g.attributes.position.array as Float32Array, l = g.attributes.color.array as Float32Array, S = w[0] + w[1] + w[2]
    for (let i = 0; i < p.length; i++) { p[i] = (w[0] * F.P[0][i] + w[1] * F.P[1][i] + w[2] * F.P[2][i]) / S; l[i] = (w[0] * F.C[0][i] + w[1] * F.C[1][i] + w[2] * F.C[2][i]) / S }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals()
    if (efni.current) efni.current.roughness = 0.42 + 0.2 * w[2]
  })
  return (
    <group position={[mjor ? 0.5 : 0.9, 0.3, 0]} rotation={[0.12, -0.15, -0.05]} scale={mjor ? 0.8 : 1.02}>
      <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial ref={efni} vertexColors roughness={0.42} clearcoat={0.45} clearcoatRoughness={0.35} envMapIntensity={0.35} side={THREE.DoubleSide} /></mesh>
      <mesh material={gall} position={[-0.55, -1.12, 0.62]} rotation={[0.3, 0, 0.35]} scale={[0.36, 0.62, 0.36]} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh>
      <Merki position={[-1.7, 0.75, 1.1]} hlid={-110} texti={['Slétt og mjúk lifur', 'Fita í frumunum', 'Hnútar og ör'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[-0.6, -1.5, 0.8]} hlid={80} texti="Gallblaðra" flokkur="lina daufur" />
      <Merki position={[2.2, 0.85, 0.4]} hlid={60} texti="Vinstra blað" flokkur="lina daufur" />
    </group>
  )
}

/* ---------- Slímhúð magans ---------- */
const GIGUR = (x: number, z: number, m: number) => m * Math.exp(-((x / 1.05) ** 4) - (((z - 1.4) / 1.3) ** 4))
const fell = (x: number, z: number) => 0.2 * Math.sin(x * 1.35 + 0.4 * Math.sin(z * 1.2)) + 0.05 * Math.sin(x * 5.2) * Math.cos(z * 5)
const PX = 200, PZ = 56, PY = 48
function maginn() {
  const g = new THREE.BoxGeometry(9.6, 2.4, 3.6, PX, PY, PZ), p = g.attributes.position, n = p.count, P = [0, 1, 2].map(() => new Float32Array(n * 3)), C = [0, 1, 2].map(() => new Float32Array(n * 3)), c = new THREE.Color()
  const M = (a: number, dy: number) => mjuk(a - 0.09, a + 0.09, dy), slim = new THREE.Color('#f0a79a'), rod = new THREE.Color('#d2453e'), undir = new THREE.Color('#f0cdb8'), vod = new THREE.Color('#a8433c'), sar = new THREE.Color('#6d1418'), botn = new THREE.Color('#e8d9a0'), vv = new THREE.Color()
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), y0 = p.getY(i), z = p.getZ(i) , d = (y0 + 1.2) / 2.4
    for (let s = 0; s < 3; s++) {
      const gg = s === 2 ? GIGUR(x, z, 1.45) : s === 1 ? 0.12 * Math.max(0, Math.sin(x * 2.3 + 1) * Math.sin(z * 2.6)) : 0, top = 1.2 + fell(x, z) - gg, y = lerp(-1.2, top, d), dy = 1.2 + fell(x, z) - y
      P[s].set([x, y, z], i * 3)
      c.copy(slim).lerp(rod, s === 0 ? 0 : s === 1 ? 0.55 + 0.3 * Math.sin(x * 3) * Math.sin(z * 3) : 0.35).lerp(undir, M(0.75, dy)).lerp(vv.copy(vod).multiplyScalar(0.9 + 0.1 * Math.sin(x * 26)), M(1.35, dy))
      if (s === 2) { const b = GIGUR(x, z, 1); if (d > 0.93 && b > 0.15) c.lerp(b > 0.85 ? botn : sar, Math.min(1, b * 1.3) * 0.8) }
      C[s].set([c.r, c.g, c.b], i * 3)
    }
  }
  return { g, P, C }
}
function Maginn({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), F = useMemo(maginn, []), sidast = useRef(''), eta = useMemo(etanol, []), sk = useMemo(skifa, []), slim = useRef<THREE.Mesh>(null), W = () => [v.a.current, v.b.current, v.c.current]
  const g = useMemo(() => { F.g.setAttribute('color', new THREE.BufferAttribute(F.C[0].slice(), 3)); return F.g }, [F])
  const sg = useMemo(() => { const q = new THREE.PlaneGeometry(9.6, 3.6, 120, 40).rotateX(-Math.PI / 2), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 1.2 + fell(p.getX(i), p.getZ(i))); const u = q.clone(), r = u.attributes.position; for (let i = 0; i < r.count; i++) r.setY(i, r.getY(i) + 0.34 + 0.03 * Math.sin(r.getX(i) * 4)); q.computeVertexNormals(); u.computeVertexNormals(); return u }, [])
  useFrame(() => {
    const w = W(), S = w[0] + w[1] + w[2], s = w.map((q) => q.toFixed(3)).join()
    if (slim.current) { slim.current.position.y = -0.3 * (0.75 * w[1] + 0.55 * w[2]); (slim.current.material as THREE.MeshPhysicalMaterial).opacity = 0.42 * w[0] + 0.13 * w[1] + 0.18 * w[2] }
    if (s === sidast.current) return
    sidast.current = s
    const p = g.attributes.position.array as Float32Array, l = g.attributes.color.array as Float32Array
    for (let i = 0; i < p.length; i++) { p[i] = (w[0] * F.P[0][i] + w[1] * F.P[1][i] + w[2] * F.P[2][i]) / S; l[i] = (w[0] * F.C[0][i] + w[1] * F.C[1][i] + w[2] * F.C[2][i]) / S }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals()
  })
  const korn = (x0: number, dir: number) => (i: number, t: number, o: THREE.Object3D) => { const w = W(), hr = w[0] + 0.12 * w[1] + 0.8 * w[2], u = (i / 16 + t * 0.09 * hr * dir + 10) % 1; o.position.set(lerp(-4.7, 4.7, u) + x0, 0.32 + 0.1 * Math.sin(u * 14), 1.84); o.rotation.set(1.2 + 0.3 * Math.sin(i + t), t * 0.4 + i, 0); o.scale.setScalar(0.8 * Math.min(1, u * 14, (1 - u) * 14) * (Math.abs(lerp(-4.7, 4.7, u)) < 1.1 ? 1 - v.c.current : 1)) }
  return (
    <group position={[0.55, -0.4, 0]} rotation={[0.16, -0.12, 0]} scale={mjor ? 0.7 : 0.84}>
      <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.35} clearcoatRoughness={0.4} envMapIntensity={0.35} /></mesh>
      <mesh ref={slim} geometry={sg} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#dcebb8" transparent opacity={0.4} depthWrite={false} roughness={0.35} clearcoat={0.4} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
      <Agnir n={16} litur="#d8362f" ljos={0.15} f={korn(0, 1)}><primitive object={sk} attach="geometry" /></Agnir>
      <Agnir n={70} litur={ETOH} ljos={0.3} f={(i, t, o) => { if (slembi(i, 8) > v.b.current) return false; const x = (slembi(i, 1) - 0.5) * 9, z = (slembi(i, 2) - 0.5) * 3.2, u = (slembi(i, 3) + t * 0.12) % 1; o.position.set(x + 0.2 * Math.sin(t + i), lerp(4.1, 0.85 + fell(x, z), u), z); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(0.85 * Math.min(1, u * 6, (1 - u) * 5)) }}><primitive object={eta} attach="geometry" /></Agnir>
      {/* Blæðing úr sárinu. */}
      <Agnir n={46} litur="#c0141c" ljos={0.2} f={(i, t, o) => { if (slembi(i, 5) > v.c.current) return false; const u = (slembi(i, 6) + t * 0.16) % 1, a = i * 2.4; o.position.set(Math.cos(a) * (0.3 + 0.9 * u), 0 + u * 1.9 + 0.1 * Math.sin(t * 2 + i), 1.3 + Math.sin(a) * (0.2 + 0.5 * u)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.85 * Math.min(1, u * 8, (1 - u) * 4)) }}><primitive object={sk} attach="geometry" /></Agnir>
      <Merki position={[-3.3, 1.45, 1.6]} hlid={-40} texti={['Slímlag', 'Slímlagið þynnist', 'Slímlagið ver illa'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.7, 0.32, 1.85]} hlid={60} texti={st === 1 ? 'Blóðið stendur í stað' : 'Æð í slímhúð'} flokkur={st === 1 ? 'lina fremst' : 'lina'} />
      <Merki position={[2.7, -0.9, 1.85]} hlid={60} texti="Vöðvalag" flokkur="lina daufur" />
      {st > 0 && <Merki position={[0, 3.3, 0.4]} texti={['', 'Sterkt áfengi', 'Blæðandi sár'][st]} flokkur="fremst" />}
    </group>
  )
}

/* ---------- Liðurinn við stóru tána ---------- */
const snidlina = (p: [number, number][]) => new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(70), 60).rotateZ(-Math.PI / 2)
function bein(k: number) {
  // k 0: framristarbeinið með kúlulaga enda. k 1: táarkjúkan með grunnri skál.
  const g = k ? snidlina([[0, -0.98], [0.5, -0.94], [0.95, -0.72], [1.02, -0.4], [0.78, 0.3], [0.62, 1.2], [0.62, 2], [0.75, 2.6], [0.6, 2.95], [0, 3.05]]) : snidlina([[0, -3.6], [0.62, -3.55], [0.66, -2.6], [0.62, -1.7], [0.78, -0.95], [1.05, -0.35], [1.02, 0.15], [0.72, 0.6], [0.35, 0.78], [0, 0.82]])
  return g
}
function Tain({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), B = useMemo(() => [bein(0), bein(1)], []), be = useVef({ a: '#b9a47c', b: '#8a744e', tid: 2.2, hryf: 0.03, gljai: 0.3 }), brj = useVef({ a: '#9fbcc6', b: '#6f93a3', tid: 1.4, hryf: 0.01, gljai: 0.7 }), hylki = useGler('#ff9a8a', 0.8), hud = useRef<THREE.MeshPhysicalMaterial>(null), poki = useRef<THREE.Mesh>(null), W = () => [v.a.current, v.b.current, v.c.current]
  const nal = useMemo(() => new THREE.ConeGeometry(0.028, 0.62, 5).translate(0, 0.31, 0), []), kross = useMemo(() => mergeGeometries([new THREE.CylinderGeometry(0.018, 0.018, 0.5, 5), new THREE.CylinderGeometry(0.018, 0.018, 0.5, 5).rotateZ(Math.PI / 2)])!, [])
  const huð = useMemo(() => { return new THREE.LatheGeometry(new THREE.SplineCurve([[1.62, -4.3], [1.7, -3], [1.82, -1.4], [1.95, 0], [1.72, 1.2], [1.42, 2.2], [1.45, 3.2], [1.38, 4.1], [0.98, 4.85], [0.4, 5.2], [0, 5.26]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(90), 72).rotateZ(-Math.PI / 2) }, [])
  useFrame(({ clock }) => { const w = W(), t = clock.elapsedTime, p = 1 + 0.03 * w[2] * Math.sin(t * 5); if (poki.current) poki.current.scale.set(1.35 * (1 + 0.12 * w[2]) * p, 1.42 * (1 + 0.24 * w[2]) * p, 1.42 * (1 + 0.24 * w[2]) * p); if (hud.current) { hud.current.color.set('#e8b09a').lerp(ROD, 0.75 * w[2]); hud.current.opacity = 0.14 + 0.14 * w[2]; hud.current.emissiveIntensity = 0.08 * w[2] * (0.7 + 0.3 * Math.sin(t * 5)) } })
  return (
    <group position={[0.55, 0.35, 0]} rotation={[0.1, -0.1, -0.06]} scale={mjor ? 0.6 : 0.78}>
      <mesh geometry={B[0]} material={be} position={[-0.75, 0, 0]} raycast={() => null} /><mesh geometry={B[1]} material={be} position={[1.0, 0, 0]} scale={[0.72, 0.95, 0.95]} raycast={() => null} /><mesh geometry={B[1]} material={be} position={[3.72, -0.05, 0]} scale={[0.38, 0.62, 0.72]} raycast={() => null} />
      <mesh material={brj} position={[-0.72, 0, 0]} raycast={() => null} rotation={[0, 0, -Math.PI / 2]}><sphereGeometry args={[1.02, 50, 24, 0, Math.PI * 2, 0, 1.15]} /></mesh>
      <mesh material={brj} position={[0.34, 0, 0]} raycast={() => null} rotation={[0, 0, -Math.PI / 2]} scale={[1, 0.4, 1]}><sphereGeometry args={[0.86, 50, 24]} /></mesh>
      <mesh ref={poki} material={hylki} position={[0.05, 0, 0]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 60, 40]} /></mesh>
      <mesh geometry={huð} position={[0, -0.05, 0]} scale={[1, 0.95, 1]} renderOrder={7} raycast={() => null}><meshPhysicalMaterial ref={hud} color="#e8b09a" emissive="#ff3020" emissiveIntensity={0} transparent opacity={0.14} depthWrite={false} roughness={0.5} side={THREE.FrontSide} /></mesh>
      <mesh position={[4.25, 0.98, 0]} rotation={[0, 0, -0.3]} scale={[0.72, 0.1, 0.82]} renderOrder={8} raycast={() => null}><sphereGeometry args={[1, 40, 24]} /><meshPhysicalMaterial color="#e8c4b4" transparent opacity={0.4} depthWrite={false} roughness={0.3} clearcoat={0.6} envMapIntensity={0.4} /></mesh>
      {/* Þvagsýra uppleyst í liðvökvanum og svo kristallar eins og nálar. */}
      <Agnir n={90} litur="#ffe9a8" ljos={0.4} r={0.045} f={(i, t, o) => { const w = W(); if (slembi(i, 1) > 0.12 * w[0] + w[1] + 0.4 * w[2]) return false; const a = slembi(i, 2) * 6.283 + 0.15 * t, r = 1.08 + 0.24 * slembi(i, 3); o.position.set(0.05 + (slembi(i, 4) - 0.5) * 1.6, Math.cos(a) * r, Math.sin(a) * r) }} />
      <Agnir n={150} litur="#fff6dc" ljos={0.25} f={(i, _t, o) => { const s = mjuk(slembi(i, 6) * 0.5, 0.5 + slembi(i, 6) * 0.5, v.c.current); if (s < 0.03) return false; const h = i % 5, a = 0.5 + h * 1.15 + (slembi(i, 7) - 0.5) * 0.35, x = (slembi(h, 8) - 0.5) * 0.7 + (slembi(i, 9) - 0.5) * 0.25, r = 1.02; o.position.set(0.1 + x, Math.cos(a) * r, Math.sin(a) * r); o.rotation.set(slembi(i, 10) * 6.283, slembi(i, 11) * 6.283, slembi(i, 12) * 6.283); o.scale.set(s, s * (0.6 + 0.7 * slembi(i, 13)), s) }}><primitive object={nal} attach="geometry" /></Agnir>
      <Agnir n={22} litur="#fff6dc" ljos={0.25} f={(i, t, o) => { const s = v.c.current; if (s < 0.05) return false; const a = i * 0.9 + 0.1 * t; o.position.set(0.05 + (slembi(i, 4) - 0.5) * 1.5, Math.cos(a) * 1.35, Math.sin(a) * 1.35); o.rotation.set(t * 0.3 + i, i, i); o.scale.setScalar(s * 0.8) }}><primitive object={kross} attach="geometry" /></Agnir>
      {/* Hvít blóðkorn streyma að. */}
      <Agnir n={34} litur="#cfd8ff" ljos={0.2} f={(i, t, o) => { if (slembi(i, 14) > v.c.current) return false; const u = (slembi(i, 15) + t * 0.1) % 1, a = slembi(i, 16) * 6.283, r = lerp(2, 1.2, u); o.position.set((slembi(i, 17) - 0.5) * 2.2, Math.cos(a) * r, Math.sin(a) * r); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><icosahedronGeometry args={[0.13, 3]} /></Agnir>
      <Merki position={[-3.2, 0.5, 0.4]} hlid={-30} texti="Framristarbein" flokkur="lina daufur" /><Merki position={[3.6, -0.5, 0.6]} hlid={40} texti="Stóra táin" flokkur="lina daufur" />
      <Merki position={[0.05, 1.3, 0.5]} hlid={90} texti={['Liðhylki', 'Meiri þvagsýra', 'Nálar úr þvagsýru'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[-0.1, -1, 1]} hlid={-100} texti={st === 2 ? 'Hvít blóðkorn' : 'Brjósk'} flokkur="lina" />
    </group>
  )
}
const ROD = new THREE.Color('#ff3b30')

/* ---------- Minnið: drekinn, stúkan og undirstúkan ---------- */
export const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa'], MS = 4.3
type Kjarni = 'dreki' | 'stuka' | 'undirstuka'
const KJARNAR: { n: Kjarni; c: string }[] = [{ n: 'dreki', c: '#3fd8c0' }, { n: 'stuka', c: '#ff944d' }, { n: 'undirstuka', c: '#ffcf5a' }]
const DAUTT = new THREE.Color('#4a4450')
/** Staður í heilanum, í hnitum líkansins með miðju heilans í núlli. */
export const HS = (x: number, y: number, z: number): P3 => [x * MS, (y - 7) * MS, (z + 0.08) * MS]
const DREKAR: P3[] = [HS(0.27, 6.87, -0.08), HS(-0.27, 6.87, -0.08)], STUKUR: P3[] = [HS(0.1, 7.04, -0.1), HS(-0.1, 7.04, -0.1)]
/** Staðir í berkinum þar sem minningar festast. */
const FAST = Array.from({ length: 80 }, (_, i): P3 => { const a = Math.acos(1 - 2 * (0.08 + 0.5 * slembi(i, 91))), b = slembi(i, 92) * 6.283; return HS(0.5 * Math.sin(a) * Math.cos(b), 7.02 + 0.44 * Math.cos(a), -0.1 + 0.66 * Math.sin(a) * Math.sin(b)) })
export function Minnid({ st, efni: vima = ETOH }: { st: number; efni?: string }) {
  const mjor = useMjor(), v = useVaegi(st), net = useNet('heili'), gler = useGler('#b9a4e8', 0.45)
  const efni = useMemo(() => KJARNAR.map(({ c }) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.3, roughness: 0.45, clearcoat: 0.4 })), []), litir = useMemo(() => KJARNAR.map(({ c }) => new THREE.Color(c)), [])
  useFrame(({ clock }) => {
    const p = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 2.4), a = v.a.current, b = v.b.current, c = v.c.current
    // Drekinn slokknar í óminni. Stúka og undirstúka visna við B1-skort.
    const dautt = [0.6 * b + 0.15 * c, 0, 0.85 * c], ljos = [a * (0.35 + 0.4 * p) + 0.04 * b + 0.25 * c, 0.22 * (1 - c), 0.22 * (1 - c)]
    dautt[1] = 0.8 * c
    efni.forEach((m, i) => { m.color.copy(litir[i]).lerp(DAUTT, dautt[i]); m.emissive.copy(m.color); m.emissiveIntensity = ljos[i] })
  })
  return (
    <group position={mjor ? [0, 0.75, 0] : [0.7, 0.25, 0]} scale={mjor ? 0.5 : 1} rotation={[0.08, -0.95, 0]}>
      <group scale={MS} position={[0, -7 * MS, 0.08 * MS]}>
        {BORKUR.map((n) => net[n] && <mesh key={n} geometry={net[n]} material={gler} renderOrder={6} raycast={() => null} />)}
        {KJARNAR.map(({ n }, i) => net[n] && <mesh key={n} geometry={net[n]} material={efni[i]} raycast={() => null} />)}
      </group>
      {/* Upplifun kemur að framan, fer í drekann og festist svo í berkinum. */}
      <Agnir n={70} litur="#ffe07a" ljos={1} r={0.075} f={(i, t, o) => {
        const w = v.b.current, c = v.c.current, u = (slembi(i, 70) + t * 0.11) % 1, d = DREKAR[i % 2], s = STUKUR[i % 2], m = FAST[i]
        const inn: P3 = [(slembi(i, 71) - 0.5) * 2.6, (slembi(i, 72) - 0.3) * 1.8, 4]
        if (u < 0.45) { const q = mjuk(0, 0.45, u); o.position.set(lerp(inn[0], d[0], q), lerp(inn[1], d[1], q), lerp(inn[2], d[2], q)); o.scale.setScalar(Math.min(1, u * 12) * (1 - w * mjuk(0.34, 0.45, u))); return }
        if (w > 0.5) return false
        const q = mjuk(0.45, 0.7, u), r = mjuk(0.7, 1, u)
        o.position.set(lerp(lerp(d[0], s[0], q), m[0], r), lerp(lerp(d[1], s[1], q), m[1], r), lerp(lerp(d[2], s[2], q), m[2], r)); o.scale.setScalar(1 - c * mjuk(0.6, 0.72, u))
      }} />
      <Agnir n={80} litur="#ffe07a" ljos={0.8} r={0.07} f={(i, t, o) => { const k = Math.max(0.3 * (i % 3 ? 0 : 1), v.a.current); if (k < 0.03) return false; o.position.set(...FAST[i]); o.scale.setScalar(k * (0.8 + 0.25 * Math.sin(t * 1.6 + i))) }} />
      <Agnir n={60} litur={vima} ljos={0.6} r={0.07} f={(i, t, o) => { if (slembi(i, 80) > v.b.current) return false; const d = DREKAR[i % 2], a = slembi(i, 81) * 6.283 + t * 0.35, r = 0.4 + slembi(i, 82) * 0.8; o.position.set(d[0] + Math.cos(a) * r * 0.7, d[1] + 0.5 * Math.sin(a * 1.3 + i), d[2] + Math.sin(a) * r * 1.4) }} />
      {!(mjor && st === 2) && <Merki position={DREKAR[0]} hlid={mjor ? 30 : 130} texti={['Dreki', 'Drekinn vistar ekkert', 'Dreki'][st]} flokkur={st === 1 ? 'lina fremst' : 'lina'} />}
      <Merki position={mjor ? HS(0.1, 7.2, -0.1) : STUKUR[0]} hlid={mjor ? 10 : 50} texti={st === 2 ? 'Frumur deyja í stúku' : 'Stúka'} flokkur={st === 2 ? 'lina fremst' : 'lina daufur'} />
      {st === 2 && <Merki position={HS(0, mjor ? 6.75 : 6.9, 0.1)} hlid={mjor ? 10 : -120} texti="Og í undirstúku" flokkur="lina fremst" />}
      {st !== 2 && <Merki position={HS(0.1, 7.42, 0.25)} hlid={mjor ? 0 : -40} texti={st ? 'Engin ný minning' : 'Minningin festist'} flokkur={st ? 'lina fremst' : 'lina'} />}
    </group>
  )
}

export const SENUR_AF: Senulisti = {
  minnid: { S: Minnid, horn: { fra: [1, 1.2, 14.2], a: [0.5, 0.1, 0] } },
  hradiAf: { S: ({ st }) => <Ferlar st={st} g={FER} />, horn: { fra: [1.4, 1.4, 14.5], a: [0.5, -0.1, 0] } },
  bodin: { S: Bodin, horn: { fra: [1.2, 3, 14.2], a: [0.5, 0, 0] } },
  nidurbrot: { S: ({ st }) => <Nidurbrot st={st} teg="allt" />, horn: { fra: [1.2, 1.6, 14.2], a: [0.5, 0, 0] } },
  nidurbrotVin: { S: ({ st }) => <Nidurbrot st={st} teg="vin" />, horn: { fra: [1.2, 1.6, 14.2], a: [0.5, 0.4, 0] } },
  lifrin: { S: Lifrin, horn: { fra: [0.6, 1, 13.6], a: [0.6, 0.1, 0] } },
  maginn: { S: Maginn, horn: { fra: [1, 2.6, 13.6], a: [0.5, 0.2, 0] } },
  tain: { S: Tain, horn: { fra: [1, 1.2, 13.4], a: [0.5, 0.1, 0] } },
}
