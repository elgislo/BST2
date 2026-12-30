import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../svid/Merki'
import { VO } from '../stodkerfi/vodvar/Likami'
import { faera, lidfylki, stada } from '../stodkerfi/vodvar/likan'
import type { P3 } from '../stodkerfi/sameiginlegt/form'
import { BOLTI0, BOLTI_R, GOLF, MARK, THYNGD, STRENGIR, nyttLeikur, stadan, verk, type Atburdur, type Id, type Leikur } from './ut-likan'

// ---- Atburðir: hermunin lætur vita og hlutirnir bregðast við
const SKYRAR = new Set<(a: Atburdur) => void>()
export const sendaAtburd = (a: Atburdur) => SKYRAR.forEach((f) => f(a))
const useAtburd = (f: (a: Atburdur) => void) => { const r = useRef(f); r.current = f; useEffect(() => { const g = (a: Atburdur) => r.current(a); SKYRAR.add(g); return () => { SKYRAR.delete(g) } }, []) }

/** Hvar punktur á lið er í tiltekinni stöðu strengjanna. Hlutirnir eru settir þar sem höndin eða táin kemur. */
const F2: [THREE.Matrix4[], THREE.Matrix4[]] = [Array.from({ length: 17 }, () => new THREE.Matrix4()), Array.from({ length: 17 }, () => new THREE.Matrix4())], TMP = new THREE.Vector3()
export function stadur(a: Partial<Record<Id, number>>, lidur: number, p: P3, hl: 0 | 1 = 0): THREE.Vector3 {
  const L = nyttLeikur(); L.roleg = true; STRENGIR.forEach((s, i) => { L.a[i] = a[s.id] ?? 0 }); stadan(L, 0)
  lidfylki(stada({ laust: 2, bak: [L.bak, 0, 0], hofud: [L.hofud, 0, 0], upp: L.upp, v: { ...L.v }, h: { ...L.h } }), F2, TMP)
  return faera(F2, hl, lidur, p, new THREE.Vector3())
}
const HOND: P3 = [2.62, -2.95, 1.95]

const efni = {
  gull: new THREE.MeshStandardMaterial({ color: '#f0b93a', metalness: 0.8, roughness: 0.28, emissive: '#6a4300', emissiveIntensity: 0.35 }),
  tre: new THREE.MeshStandardMaterial({ color: '#8a5a34', roughness: 0.7 }), stal: new THREE.MeshStandardMaterial({ color: '#98a0b2', metalness: 0.75, roughness: 0.32 }),
  hvitt: new THREE.MeshStandardMaterial({ color: '#f4efe6', roughness: 0.4 }), postur: new THREE.MeshStandardMaterial({ color: '#f4f0ea', roughness: 0.35 }),
  bolli: new THREE.MeshStandardMaterial({ color: '#4f8792', roughness: 0.45, side: THREE.DoubleSide }), kaffi: new THREE.MeshStandardMaterial({ color: '#4a2a14', roughness: 0.25 }),
  epli: new THREE.MeshStandardMaterial({ color: '#d9322b', roughness: 0.4 }), lauf: new THREE.MeshStandardMaterial({ color: '#4fa14a', roughness: 0.6 }), brum: new THREE.MeshStandardMaterial({ color: '#6b4a2b', roughness: 0.8 }),
  gul: new THREE.MeshStandardMaterial({ color: '#ffd23a', roughness: 0.35 }), appels: new THREE.MeshStandardMaterial({ color: '#ff8a1e', roughness: 0.4 }), svart: new THREE.MeshStandardMaterial({ color: '#15101a', roughness: 0.3 }),
  stjarna: new THREE.MeshStandardMaterial({ color: '#ffd85a', emissive: '#ffb41e', emissiveIntensity: 0.9, metalness: 0.3, roughness: 0.3 }),
  net: new THREE.LineBasicMaterial({ color: '#dfe6ff', transparent: true, opacity: 0.38 }), skuggi: new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.4, depthWrite: false }),
}
const gr = (x: number) => (x * Math.PI) / 180

// ---- Agnir: lítil sprenging þegar eitthvað tekst
const NA = 90
const agnirA = { n: 0, p: new Float32Array(NA * 3), v: new Float32Array(NA * 3), l: new Float32Array(NA), c: new Float32Array(NA * 3) }
export function spraut(p: THREE.Vector3 | P3, litur: string, n = 26) {
  const c = new THREE.Color(litur), a = agnirA, q = Array.isArray(p) ? p : p.toArray()
  for (let i = 0; i < n; i++) { const k = a.n++ % NA, h = Math.random() * 6.28, u = 0.4 + Math.random() * 0.9; a.p.set(q, k * 3); a.v[k * 3] = Math.cos(h) * u * 6; a.v[k * 3 + 1] = 4 + Math.random() * 8; a.v[k * 3 + 2] = Math.sin(h) * u * 6; a.l[k] = 0.7 + Math.random() * 0.6; a.c.set([c.r, c.g, c.b], k * 3) }
}
const KULA = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!; const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(0.55, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c) })()
function Agnir({ G }: { G: RefObject<Leikur> }) {
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(agnirA.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(agnirA.c, 3)); return g }, [])
  useFrame((_, dt) => {
    const a = agnirA; dt = Math.min(dt, 0.05); if (G.current.roleg) a.l.fill(0)
    for (let i = 0; i < NA; i++) { if (a.l[i] <= 0) { a.p[i * 3 + 1] = -999; continue } a.l[i] -= dt; a.v[i * 3 + 1] -= 24 * dt; for (let k = 0; k < 3; k++) a.p[i * 3 + k] += a.v[i * 3 + k] * dt }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true
  })
  return <points geometry={geo} frustumCulled={false} raycast={() => null}><pointsMaterial size={0.4} map={KULA} alphaTest={0.05} vertexColors transparent depthWrite={false} sizeAttenuation toneMapped={false} /></points>
}

/** Staur sem hluturinn hangir í. */
function Galgi({ x, y, z, children }: { x: number; y: number; z: number; children?: ReactNode }) {
  const haed = y + 4.2 - GOLF, ut = x + 2.8
  return <group position={[0, 0, z]}>
    <mesh material={efni.tre} position={[ut, GOLF + haed / 2, 0]}><cylinderGeometry args={[0.2, 0.26, haed, 10]} /></mesh>
    <mesh material={efni.tre} position={[(x + ut) / 2, y + 4.2, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.15, 0.15, ut - x, 8]} /></mesh>
    <mesh material={efni.tre} position={[ut, GOLF + 0.15, 0]}><cylinderGeometry args={[1.1, 1.3, 0.3, 16]} /></mesh>
    <group position={[x, y, 0]}>{children}</group>
  </group>
}

// ---- 1. Bjallan
function Bjalla({ G }: { G: RefObject<Leikur> }) {
  const p = useMemo(() => stadur({ holhond: 0.9 }, 7, HOND), []), sveifla = useRef({ a: 0, v: 0 }), bj = useRef<THREE.Group>(null), hringir = useRef<THREE.Mesh>(null), tHr = useRef(9)
  const lath = useMemo(() => { const P: THREE.Vector2[] = [[0, 0], [0.55, 0.02], [0.9, 0.35], [1.05, 0.95], [1.0, 1.45], [0.72, 1.9], [0.32, 2.2], [0.3, 2.45], [0, 2.5]].map(([a, b]) => new THREE.Vector2(a, b)); return new THREE.LatheGeometry(P, 28) }, [])
  useAtburd((a) => { if (a === 'hringt') { sveifla.current.v = 7; tHr.current = 0; spraut([p.x, p.y + 1, p.z], '#ffd85a', 18) } })
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05); const s = sveifla.current; s.v += (-60 * s.a - 2.2 * s.v) * dt; s.a += s.v * dt; if (bj.current) bj.current.rotation.z = s.a * 0.35
    tHr.current += dt; const h = hringir.current; if (h) { const u = tHr.current / 0.8; h.visible = u < 1; h.scale.setScalar(1 + u * 2.4); (h.material as THREE.MeshBasicMaterial).opacity = (1 - u) * 0.8 }
  })
  return <Galgi x={p.x} y={p.y + 2.6} z={p.z}>
    <mesh material={efni.stal} position={[0, -0.05, 0]}><cylinderGeometry args={[0.06, 0.06, 0.9, 6]} /></mesh>
    <group ref={bj} position={[0, 0, 0]}><group position={[0, -2.6, 0]}><mesh geometry={lath} material={efni.gull} /><mesh material={efni.gull} position={[0, 0.4, 0]}><sphereGeometry args={[0.3, 12, 8]} /></mesh></group></group>
    <mesh ref={hringir} position={[0, -1.4, 0]} rotation={[Math.PI / 2, 0, 0]} visible={false}><torusGeometry args={[1, 0.06, 8, 40]} /><meshBasicMaterial color="#ffe08a" transparent toneMapped={false} /></mesh>
  </Galgi>
}

// ---- 2. Bollinn
function Bolli({ G }: { G: RefObject<Leikur> }) {
  const mark = useMemo(() => stadur({ vodvahud: 1, geisla: 1 }, 7, [2.62, -2.65, 1.85]), []), bolli = useRef<THREE.Group>(null), kaffi = useRef<THREE.Mesh>(null), hringur = useRef<THREE.Mesh>(null), sopi = useRef(0), dropar = useRef<{ p: THREE.Vector3; v: THREE.Vector3; l: number }[]>([])
  const dr = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), v1 = useMemo(() => new THREE.Vector3(), [])
  useAtburd((a) => { if (a === 'verk') spraut(mark, '#8dffa0', 22) })
  useFrame((st, dt) => {
    dt = Math.min(dt, 0.05); const L = G.current, b = bolli.current; if (!b) return
    faera(VO.F, 0, 7, [2.62, -2.65, 1.85], b.position); const hl = Math.min(80, Math.max(0, ((L.v.olnb - 18) * 0.5 - Math.max(0, L.v.ux + 12) * 0.9))); sopi.current += ((L.buid ? 1 : 0) - sopi.current) * Math.min(1, dt * 3); b.rotation.set(-gr(28) * sopi.current, 0, -gr(hl))
    if (L.buid) L.kaffi = Math.max(0.35, L.kaffi - dt * 0.25)
    if (kaffi.current) { kaffi.current.scale.y = Math.max(0.001, L.kaffi); kaffi.current.position.y = -0.52 + 0.5 * L.kaffi; kaffi.current.visible = L.kaffi > 0.02 }
    if (hl > 26 && L.kaffi > 0.02) for (let i = 0; i < 2; i++) if (dropar.current.length < 40) { const q = v1.set(0.45, 0.55, 0); b.localToWorld(q); b.parent!.worldToLocal(q); dropar.current.push({ p: q.clone(), v: new THREE.Vector3(2 + Math.random() * 3, 1 + Math.random() * 2, (Math.random() - 0.5) * 2), l: 1.2 }) }
    const D = dropar.current; for (const d of D) { d.l -= dt; d.v.y -= 30 * dt; d.p.addScaledVector(d.v, dt); if (d.p.y < GOLF) d.l = 0 }
    dropar.current = D.filter((d) => d.l > 0); const m = dr.current; if (m) { m.count = dropar.current.length; dropar.current.forEach((d, i) => { o.position.copy(d.p); o.scale.setScalar(0.5); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }); m.instanceMatrix.needsUpdate = true }
    const h = hringur.current; if (h) { h.visible = !L.buid; const pp = 1 + 0.08 * Math.sin(st.clock.elapsedTime * 4); h.scale.setScalar(pp); (h.material as THREE.MeshBasicMaterial).color.set(L.p > 0.2 ? '#8dffa0' : '#ffd24a') }
  })
  return <>
    <group ref={bolli}><mesh material={efni.bolli}><cylinderGeometry args={[0.52, 0.42, 1.1, 24, 1, true]} /></mesh><mesh material={efni.bolli} position={[0, -0.55, 0]}><cylinderGeometry args={[0.42, 0.42, 0.05, 24]} /></mesh>
      <mesh material={efni.kaffi} ref={kaffi} position={[0, 0, 0]}><cylinderGeometry args={[0.45, 0.37, 1, 24]} /></mesh>
      <mesh material={efni.bolli} position={[0.62, 0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.3, 0.07, 8, 16, Math.PI]} /></mesh></group>
    <mesh ref={hringur} position={mark} rotation={[0, 0.5, 0]} raycast={() => null}><torusGeometry args={[1.05, 0.06, 8, 40]} /><meshBasicMaterial color="#ffd24a" transparent opacity={0.8} toneMapped={false} depthWrite={false} /></mesh>
    <instancedMesh ref={dr} args={[undefined, undefined, 40]} frustumCulled={false}><sphereGeometry args={[0.2, 6, 5]} /><meshStandardMaterial color="#4a2a14" /></instancedMesh>
  </>
}

// ---- 3. Boltinn og markið
const MYNSTUR = (() => { if (typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')!; x.fillStyle = '#f6f2ea'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#23202a'; const P: [number, number][] = [[32, 40], [96, 24], [160, 40], [224, 24], [64, 100], [128, 88], [192, 100], [0, 100], [256, 100], [128, 8], [128, 120]]; for (const [a, b] of P) { x.beginPath(); for (let i = 0; i < 5; i++) { const t = (i / 5) * 6.283 - 1.57; x.lineTo(a + Math.cos(t) * 15, b + Math.sin(t) * 15) } x.fill() } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t })()
function Bolti({ G }: { G: RefObject<Leikur> }) {
  const b = useRef<THREE.Group>(null), sk = useRef<THREE.Mesh>(null), net = useMemo(() => {
    const P: number[] = [], W = MARK.breidd, H = MARK.haed, D = 3.6
    for (let i = 0; i <= 12; i++) { const x = -W / 2 + (W * i) / 12; P.push(x, 0, D, x, H, D, x, H, 0, x, H, D) }
    for (let j = 0; j <= 8; j++) { const y = (H * j) / 8; P.push(-W / 2, y, D, W / 2, y, D, -W / 2, y, 0, -W / 2, y, D, W / 2, y, 0, W / 2, y, D) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g
  }, [])
  const flass = useRef(0), nr = useRef<THREE.Mesh>(null)
  useAtburd((a) => { if (a === 'mark') { flass.current = 1; spraut([MARK.x, GOLF + 4, MARK.z], '#8dffa0', 40) } else if (a === 'sparkad') spraut([BOLTI0[0], GOLF + 1, BOLTI0[2]], '#ffffff', 10) })
  useFrame((_, dt) => {
    const B = G.current.bolti, g = b.current; if (!g) return
    g.position.set(B.x, B.y, B.z); g.rotation.x = B.snuningur / BOLTI_R
    if (sk.current) { const h = Math.max(0, B.y - (GOLF + BOLTI_R)); sk.current.position.set(B.x, GOLF + 0.02, B.z); sk.current.scale.setScalar(Math.max(0.2, 1 - h / 14)); (sk.current.material as THREE.MeshBasicMaterial).opacity = 0.4 * Math.max(0.15, 1 - h / 12) }
    flass.current = Math.max(0, flass.current - dt * 1.5); if (nr.current) (nr.current.material as THREE.LineBasicMaterial).opacity = 0.38 + flass.current * 0.6
  })
  const hv = MARK.breidd / 2, ha = MARK.haed
  return <>
    <group ref={b}><mesh><sphereGeometry args={[BOLTI_R, 24, 16]} /><meshStandardMaterial map={MYNSTUR} roughness={0.45} /></mesh></group>
    <mesh ref={sk} rotation={[-Math.PI / 2, 0, 0]} material={efni.skuggi} raycast={() => null}><circleGeometry args={[BOLTI_R * 1.1, 20]} /></mesh>
    <group position={[MARK.x, GOLF, MARK.z]}>
      {[-hv, hv].map((x) => <mesh key={x} material={efni.postur} position={[x, ha / 2, 0]}><cylinderGeometry args={[0.2, 0.2, ha, 10]} /></mesh>)}
      <mesh material={efni.postur} position={[0, ha, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.2, 0.2, MARK.breidd + 0.4, 10]} /></mesh>
      <lineSegments ref={nr as unknown as RefObject<THREE.LineSegments>} geometry={net} material={efni.net} />
    </group>
  </>
}

// ---- Hlutir sem falla og skoppa
const GR = GOLF
function fallandi(p: THREE.Vector3, v: THREE.Vector3, r: number, dt: number) { v.y -= THYNGD * dt; p.addScaledVector(v, dt); if (p.y < GR + r) { p.y = GR + r; v.y = v.y < -3 ? -v.y * 0.42 : 0; v.x *= 0.96; v.z *= 0.96 } }

// ---- 4. Eplið
function Epli({ G }: { G: RefObject<Leikur> }) {
  const p0 = useMemo(() => stadur({ holhond: 1, skoflungs: 1 }, 7, [2.62, -2.2, 1.7]).add(new THREE.Vector3(0.5, 0.65, 0)), []), e = useRef<THREE.Group>(null), st = useRef({ p: p0.clone(), v: new THREE.Vector3(), fellur: false })
  useAtburd((a) => { if (a === 'eplid_fellur') { st.current.fellur = true; st.current.v.set(0.6, 1.5, 1); spraut(st.current.p, '#ff6a4a', 20) } })
  useFrame((s, dt) => { dt = Math.min(dt, 0.05); const S = st.current; if (S.fellur) fallandi(S.p, S.v, 0.75, dt); else S.p.y = p0.y + 0.12 * Math.sin(s.clock.elapsedTime * 1.5 + 1) * (G.current.roleg ? 0 : 1); if (e.current) { e.current.position.copy(S.p); if (S.fellur) e.current.rotation.z += S.v.x * dt * 0.8 } })
  const lim = (p0.y + 3.2)
  return <>
    <group ref={e}><mesh material={efni.epli} scale={[1, 0.92, 1]}><sphereGeometry args={[0.75, 20, 14]} /></mesh><mesh material={efni.brum} position={[0, 0.78, 0]} rotation={[0, 0, 0.2]}><cylinderGeometry args={[0.05, 0.06, 0.5, 6]} /></mesh><mesh material={efni.lauf} position={[0.34, 0.95, 0]} rotation={[0, 0, -0.6]} scale={[1, 0.25, 0.6]}><sphereGeometry args={[0.38, 10, 8]} /></mesh></group>
    <group>
      <mesh material={efni.brum} position={[p0.x + 3.4, lim - 0.4, p0.z]} rotation={[0, 0, 0.12]}><cylinderGeometry args={[0.28, 0.4, 8.2, 8]} /></mesh>
      <mesh material={efni.brum} position={[p0.x + 7.2, (lim + GOLF) / 2, p0.z]}><cylinderGeometry args={[0.75, 1.0, lim - GOLF, 10]} /></mesh>
      {[[0, 0.1], [1.9, 0.5], [-1.6, 0.4], [3.4, -0.1], [-2.8, 0.2]].map(([dx, dy], i) => <mesh key={i} material={efni.lauf} position={[p0.x + 0.7 + dx + 2.2, lim + 0.6 + dy, p0.z + (i % 2 ? 0.8 : -0.6)]} scale={[1.25, 0.5, 0.9]}><sphereGeometry args={[1.1, 10, 8]} /></mesh>)}
    </group>
  </>
}

// ---- 5. Öndin
function Ond({ G }: { G: RefObject<Leikur> }) {
  const h = useRef<THREE.Group>(null), kv = useRef(0), [kvak, setKvak] = useState(0), sj = useRef({ p: new THREE.Vector3(), v: new THREE.Vector3(), laus: false, q: new THREE.Quaternion() }), tmp = useMemo(() => new THREE.Matrix4(), [])
  useAtburd((a) => {
    if (a === 'ond_kvak') { kv.current = 0.5; setKvak((n) => n + 1); spraut(sj.current.p, '#ffe14a', 14) }
    if (a === 'ond_dettur') { const S = sj.current, g = h.current!; S.laus = true; S.p.copy(g.position); S.v.set(2.4, 3, 1) }
    if (a === 'ond_aftur') sj.current.laus = false
  })
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05); const L = G.current, g = h.current, S = sj.current; if (!g) return
    if (!S.laus) { faera(VO.F, 0, 7, [2.62, -2.75, 1.95], g.position); tmp.copy(VO.F[0][7]); g.quaternion.setFromRotationMatrix(tmp); S.p.copy(g.position) }
    else { fallandi(g.position, S.v, 0.75, dt); g.rotation.z += S.v.x * dt * 1.2; S.p.copy(g.position) }
    kv.current = Math.max(0, kv.current - dt); const sq = Math.min(1, Math.max(0, (L.v.fi - 22) / 40)) * (S.laus ? 0 : 1), pop = kv.current > 0 ? Math.sin((kv.current / 0.5) * 3.14) * 0.25 : 0
    g.scale.set(1 + 0.18 * sq + pop, 1 - 0.3 * sq - pop * 0.6, 1 + 0.18 * sq)
  })
  return <group ref={h}>
    <mesh material={efni.gul} scale={[1, 0.78, 0.8]}><sphereGeometry args={[0.7, 20, 14]} /></mesh>
    <mesh material={efni.gul} position={[0, 0.78, 0.25]}><sphereGeometry args={[0.42, 16, 12]} /></mesh>
    <mesh material={efni.appels} position={[0, 0.7, 0.72]} rotation={[Math.PI / 2, 0, 0]} scale={[1.3, 1, 0.6]}><coneGeometry args={[0.2, 0.4, 8]} /></mesh>
    {[-0.17, 0.17].map((x) => <mesh key={x} material={efni.svart} position={[x, 0.9, 0.58]}><sphereGeometry args={[0.07, 8, 6]} /></mesh>)}
    <mesh material={efni.gul} position={[0, 0.3, -0.62]} rotation={[-0.6, 0, 0]} scale={[1, 0.5, 1]}><coneGeometry args={[0.3, 0.5, 8]} /></mesh>
    {kvak > 0 && <Merki key={kvak} position={[0, 1.8, 0]} texti="Kvak!" flokkur="ut-merki" />}
  </group>
}

// ---- 6. Stjarnan
function Stjarna({ G }: { G: RefObject<Leikur> }) {
  const p = useMemo(() => stadur({ laer: 1, dalks: 1 }, 14, [0.9, -10.6, 1.72]).add(new THREE.Vector3(0, 0.55, 0.1)), []), s = useRef<THREE.Group>(null), snuner = useRef(0)
  const form = useMemo(() => { const f = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.45 : 1.05, t = (i / 10) * 6.283 + 1.57; f.lineTo(Math.cos(t) * r, Math.sin(t) * r); if (i === 0) f.moveTo(Math.cos(t) * r, Math.sin(t) * r) } f.closePath(); return new THREE.ExtrudeGeometry(f, { depth: 0.3, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }) }, [])
  useAtburd((a) => { if (a === 'stjarna') { snuner.current = 12; spraut(p, '#ffe98a', 34) } })
  useFrame((st, dt) => { dt = Math.min(dt, 0.05); snuner.current = Math.max(0, snuner.current - dt * 6); if (s.current) { s.current.rotation.y += (0.5 + snuner.current) * dt; s.current.rotation.z = 0.08 * Math.sin(st.clock.elapsedTime * 1.4) * (G.current.roleg ? 0 : 1) } })
  return <Galgi x={p.x} y={p.y + 1.6} z={p.z}>
    <mesh material={efni.stal} position={[0, -0.8, 0]}><cylinderGeometry args={[0.05, 0.05, 1.6, 6]} /></mesh>
    <group ref={s} position={[0, -1.6, 0]}><mesh geometry={form} material={efni.stjarna} position={[0, 0, -0.15]} /></group>
  </Galgi>
}

export function Hlutir({ G }: { G: RefObject<Leikur> }) {
  const [lykill, setLykill] = useState(''), id = lykill.split('|')[0]
  useFrame(() => { const L = G.current, n = L.fasi === 'spil' ? `${verk(L).id}|${L.umf}` : ''; if (n !== lykill) setLykill(n) })
  return <>
    {id === 'bjalla' && <Bjalla key={lykill} G={G} />}{id === 'bolli' && <Bolli key={lykill} G={G} />}{id === 'bolti' && <Bolti key={lykill} G={G} />}{id === 'epli' && <Epli key={lykill} G={G} />}{id === 'ond' && <Ond key={lykill} G={G} />}{id === 'stjarna' && <Stjarna key={lykill} G={G} />}
    <Agnir G={G} />
  </>
}
