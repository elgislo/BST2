import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { glow, LITIR, type Bord } from './kalk-leid'
import { klemma } from './kalk-likan'
import { Fingur, ferill, Kort, Perlur, PerluHopur, Ror } from './KalkSam'

/** Nýrað: ein nýrnapípa. Kalk (ljósgult) og fosfat (appelsínugult) renna niður pípuna. Þegar þú heldur inni opnast göt á veggnum við hlið æðarinnar, kalkið fer aftur í blóðið og fosfatið heldur áfram út í þvagið (Gu 957, 964). */
const PIPA: [number, number, number][] = [[-0.3, 0.5, 0], [-0.3, 0.32, 0], [-0.16, 0.2, 0], [0.02, 0.16, 0], [0.16, 0.08, 0], [0.26, -0.06, 0], [0.28, -0.22, 0], [0.2, -0.38, 0], [0.02, -0.48, 0], [-0.06, -0.62, 0], [-0.06, -0.78, 0]]
const AED: [number, number, number][] = [[-0.05, 0.22, 0], [0.15, 0.16, 0], [0.3, 0.08, 0], [0.4, -0.06, 0], [0.42, -0.22, 0], [0.34, -0.38, 0], [0.16, -0.48, 0], [0.12, -0.62, 0], [0.18, -0.78, 0]]
const BAKGAT = 0.5, BAKGAT2 = 0.8, FOSFAT = 0.2
const TUBA = ferill(PIPA), CAP = ferill(AED)

interface Bit { a: boolean; u: number; p: boolean; kross: number; kt: number; v: number; fall: number; x: number; y: number }
export function Nyra({ B }: { B: Bord }) {
  const Ca = useMemo(() => new Perlur(110), []), Po = useMemo(() => new Perlur(80), []), Dr = useMemo(() => new Perlur(40), []), rb = useMemo(() => new Perlur(14), [])
  const bitar = useMemo(() => Array.from({ length: 190 }, (): Bit => ({ a: false, u: 0, p: false, kross: 0, kt: 0, v: 0, fall: 0, x: 0, y: 0 })), []), st = useRef({ naest: 0, naestP: 0, K: 0, t: 0 }), V = useMemo(() => new THREE.Vector3(), []), W = useMemo(() => new THREE.Vector3(), [])
  const hring = useRef<THREE.Mesh[]>([]), kl = useRef<THREE.Mesh>(null), tuft = useRef<THREE.Group>(null)
  const GAT = useMemo(() => [0.52, 0.58, 0.64, 0.7, 0.76].map((u) => ({ u, p: TUBA.getPointAt(u), q: CAP.getPointAt((u - 0.2) / 0.62) })), [])
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), S = B.S, q = st.current, t = clock.elapsedTime, K = S.K, f = B.fingur[1]
    q.K = K; q.t = t
    q.naest -= dt * 3.2; q.naestP -= dt * 2.4
    const spawn = (p: boolean) => { const b = bitar.find((x) => !x.a); if (b) Object.assign(b, { a: true, u: 0, p, kross: 0, kt: 0, v: 0, fall: 0 }) }
    if (q.naest < 0) { q.naest = 1; spawn(false) } if (q.naestP < 0) { q.naestP = 1; spawn(true) }
    let ci = 0, pi = 0, di = 0
    for (let i = 0; i < bitar.length; i++) {
      const b = bitar[i]; if (!b.a) continue
      if (b.fall > 0) { // þvagdropi
        b.fall += dt; b.y -= dt * (0.25 + 0.6 * b.fall); if (b.y < -0.82) { b.a = false; continue }
        if (di < 40) Dr.setja(di++, b.x, b.y, 0.02, 0.016, b.p ? LITIR.fosfat : LITIR.kalk); continue
      }
      if (b.kross === 0) {
        const u0 = b.u; b.u += dt * 0.13
        if (!b.p && u0 < BAKGAT && b.u >= BAKGAT && slembi(i + t * 91, 2) < 0.1 + 0.88 * K) { b.kross = 1; b.kt = 0 }
        if (b.p && u0 < FOSFAT && b.u >= FOSFAT && slembi(i + t * 57, 3) < 0.88 * (1 - 0.92 * K)) { b.kross = 1; b.kt = 0 }
        if (b.u >= 1) { b.fall = 0.01; TUBA.getPointAt(1, V); b.x = V.x; b.y = V.y; continue }
        TUBA.getPointAt(klemma(b.u), V)
        if (b.kross === 1) b.v = klemma((b.u - 0.2) / 0.62)
        if (b.p) { if (pi < 80) Po.setja(pi++, V.x + 0.012 * Math.sin(t * 5 + i), V.y, 0.0 + 0.012 * Math.cos(t * 4 + i), 0.019, LITIR.fosfat) } else if (ci < 110) Ca.setja(ci++, V.x + 0.012 * Math.sin(t * 5 + i), V.y, 0.012 * Math.cos(t * 4 + i), 0.02, LITIR.kalk)
      } else {
        b.kt += dt
        if (b.kt < 0.35) { const e = b.kt / 0.35, s = e * e * (3 - 2 * e); TUBA.getPointAt(klemma(b.u), V); CAP.getPointAt(b.v, W); V.lerp(W, s) }
        else { b.v += dt * 0.2; if (b.v >= 1) { b.a = false; continue } CAP.getPointAt(b.v, V) }
        if (b.p) { if (pi < 80) Po.setja(pi++, V.x, V.y, 0.0, 0.019, LITIR.fosfat) } else if (ci < 110) Ca.setja(ci++, V.x, V.y, 0.0, 0.02, LITIR.kalk)
      }
    }
    for (let i = ci; i < 110; i++) Ca.fela(i); for (let i = pi; i < 80; i++) Po.fela(i); for (let i = di; i < 40; i++) Dr.fela(i)
    Ca.lok(); Po.lok(); Dr.lok()
    for (let i = 0; i < 14; i++) { CAP.getPointAt((i / 14 + t * 0.07) % 1, V); rb.setja(i, V.x, V.y, 0.03, 0.022, '#c8283a') } rb.lok()
    hring.current.forEach((m, i) => { if (!m) return; const g = GAT[i], o = 0.12 + 0.88 * K; m.position.set((g.p.x + g.q.x) / 2, (g.p.y + g.q.y) / 2, 0.01); m.scale.set(0.5 + 0.8 * K, 0.5 + 0.8 * K, 1); m.rotation.z = Math.atan2(g.q.y - g.p.y, g.q.x - g.p.x) + Math.PI / 2; const mm = m.material as THREE.MeshStandardMaterial; mm.emissiveIntensity = 0.3 + 2.4 * K * (0.8 + 0.2 * Math.sin(t * 8 + i)); mm.opacity = o })
    if (kl.current) { const m = kl.current; m.visible = f.a > 0.02 || K > 0.05; m.scale.setScalar(0.75 + 0.25 * K); (m.material as THREE.MeshBasicMaterial).opacity = 0.5 * K }
    if (tuft.current) tuft.current.rotation.y = t * 0.5
  })
  return <group>
    <Kort litur="#6fd3c9" a="#173f4a" b="#08141c" virkt={B.inn.nyra ? 1 : 0} />
    <Ror punktar={AED} r={0.032} litur="#d03048" opacity={0.5} emissive={0.4} />
    <Ror punktar={PIPA} r={0.046} litur="#8de8dd" opacity={0.3} emissive={0.25} />
    <group position={[-0.3, 0.6, 0]}>
      <mesh><sphereGeometry args={[0.1, 20, 16]} /><meshStandardMaterial color="#8de8dd" transparent opacity={0.22} roughness={0.2} depthWrite={false} /></mesh>
      <group ref={tuft}>{Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[Math.cos(i * 2.4) * 0.04, Math.sin(i * 1.9) * 0.04, Math.sin(i * 2.4) * 0.03]}><sphereGeometry args={[0.032, 12, 10]} /><meshStandardMaterial color="#e8586a" emissive="#c02a44" emissiveIntensity={0.5} roughness={0.4} /></mesh>)}</group>
    </group>
    {GAT.map((_, i) => <mesh key={i} ref={(m) => { if (m) hring.current[i] = m }}><torusGeometry args={[0.03, 0.007, 8, 18]} /><meshStandardMaterial color="#7affd8" emissive="#3affc4" emissiveIntensity={0.3} transparent opacity={0.2} depthWrite={false} /></mesh>)}
    <mesh ref={kl} position={[0.29, -0.14, 0.12]} visible={false}><ringGeometry args={[0.17, 0.2, 40]} /><meshBasicMaterial color="#9fffe8" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    <PerluHopur P={Ca} litur={LITIR.kalk} emissive={2.4} /><PerluHopur P={Po} litur={LITIR.fosfat} emissive={2} /><PerluHopur P={Dr} litur="#ffffff" emissive={1.6} /><PerluHopur P={rb} litur="#c8283a" emissive={0.5} geo="diskur" radius={0.5} />
    <Fingur B={B} i={1} litur="#b8fff0" />
    <sprite position={[0.29, -0.14, 0.1]} scale={[0.5, 0.5, 1]}><spriteMaterial map={glow()} color="#6fd3c9" transparent opacity={0.15} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
  </group>
}
