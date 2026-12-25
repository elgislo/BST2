import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { pipa, saman, V } from '../sameiginlegt/form'
import { rondefni } from '../sameiginlegt/rond'
import { kippaskref, KP } from '../samdrattur/Kippir'

export type Gerd = 'allar' | 'beina' | 'hjarta' | 'slettur'
/** Rauntími. Beinagrindarvöðvi: 0,1 s kippur. Hjarta: 0,3 s samdráttur og torleiðni á meðan. Sléttur: byrjar eftir 0,05 til 0,1 s og varir 1 til 3 s. */
export const G3 = { hz: 1, t: 1, b: { ...KP }, tH: 9, h: 0, hs: 0, bid: [] as number[], inn: 0, s: 0, ljos: 0, sleppt: 0, sB: [] as number[], sH: [] as number[], sS: [] as number[], ts: 0 }
export const nullG3 = () => Object.assign(G3, { t: 1, b: { ...KP, t: 0, ca: 0, f: 0, saga: [], sagaCa: [] }, tH: 9, h: 0, bid: [], inn: 0, s: 0, sB: [], sH: [], sS: [] })
const TORL = 0.28
function skref(dt: number) {
  const G = G3; G.b.hz = 1e-3; G.t += dt * G.hz; G.tH += dt
  let bod = false; if (G.t >= 1) { G.t -= 1; bod = true; G.ljos = 1 }
  if (bod) { G.b.ca += (1 - G.b.ca) * 0.72; if (G.tH > TORL) { G.tH = 0; G.sleppt = 0 } else G.sleppt = 1; G.bid.push(0.075) }
  G.b.t = 0; kippaskref(G.b, dt)
  const u = G.tH / 0.34; G.h = u < 1 ? Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 1.6) : 0
  G.bid = G.bid.map((x) => x - dt).filter((x) => { if (x <= 0) { G.inn += (1 - G.inn) * 0.6; return false } return true })
  G.inn *= Math.exp(-dt / 0.35); const m = Math.min(1, G.inn * 1.25); G.s += (m - G.s) * (dt / (m > G.s ? 0.22 : 0.42)); G.ljos *= Math.exp(-dt / 0.06)
}
const Y = [2.15, 0, -2.15], B = 7.4

function Slettar({ u }: { u: { value: number } }) {
  const n = 34, g = useMemo(() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 30; i++) { const k = i / 30; p.push(new THREE.Vector2(0.004 + 0.2 * Math.pow(Math.sin(Math.PI * k), 1.35), k - 0.5)) } const l = new THREE.LatheGeometry(p, 20); l.rotateZ(-Math.PI / 2); return l }, [])
  const m = useMemo(() => efni('#c4626a', { roughness: 0.5 }), []), kj = useMemo(() => new THREE.SphereGeometry(1, 18, 12), []), mK = useMemo(() => efni('#4b2f7d', { emissiveIntensity: 0.15 }), []), mD = useMemo(() => efni('#ffd0a8', { emissiveIntensity: 0.25 }), [])
  // Spólulaga frumur í röðum. Þykki hluti einnar liggur upp að mjóum enda þeirrar næstu.
  const S = useMemo(() => Array.from({ length: n }, (_, i) => { const r = i % 7, k = Math.floor(i / 7); return { x: -B / 2 + 0.75 + k * 1.5 + (r % 2) * 0.75, y: (r - 3) * 0.215, z: (slembi(i) - 0.5) * 0.3 + (r % 2) * 0.12 } }), [])
  const stada = (i: number, o: THREE.Object3D) => { const s = S[i], f = u.value; o.position.set(s.x * (1 - 0.42 * f), s.y * (1 + 0.42 * f), s.z); return f }
  return <>
    <Eintok n={n} geo={g} efni={m} f={(i, o) => { const f = stada(i, o); m.emissiveIntensity = 0.06 + 0.22 * f; o.scale.set(1.95 * (1 - 0.45 * f), 1 + 0.42 * f, 1 + 0.42 * f) }} />
    <Eintok n={n} geo={kj} efni={mK} f={(i, o) => { const f = stada(i, o); o.position.z += 0.17 * (1 + 0.42 * f); o.scale.set(0.19 * (1 - 0.35 * f), 0.07 * (1 + 0.3 * f), 0.06) }} />
    <Eintok n={n * 6} geo={kj} efni={mD} f={(j, o) => { const i = Math.floor(j / 6), k = j % 6, f = stada(i, o), a = (k - 2.5) * 0.155, b = 0.2 * Math.pow(Math.cos(a * Math.PI), 1.35) * (1 + 0.42 * f), w = 0.5 + slembi(j) * 2.1; o.position.x += a * 1.95 * (1 - 0.45 * f) * 0.95; o.position.y += Math.cos(w) * b; o.position.z += Math.sin(w) * b; o.scale.setScalar(0.024) }} />
  </>
}

export function Gerdir({ val }: { val: Gerd }) {
  const uS = useMemo(() => ({ value: 0 }), []), gB = useRef<THREE.Group>(null), gH = useRef<THREE.Group>(null), r = useRef<(THREE.Group | null)[]>([]), raf = useRef<(THREE.Mesh | null)[]>([])
  const mB = useMemo(() => rondefni(0.13), []), mH = useMemo(() => rondefni(0.13, '#8c2130', '#dc9c8c'), []), kj = useMemo(() => new THREE.SphereGeometry(1, 18, 12), []), mK = useMemo(() => efni('#4b2f7d', { emissiveIntensity: 0.15 }), []), mD = useMemo(() => efni('#ffc45a', { emissiveIntensity: 0.35 }), [])
  const form = useMemo(() => {
    const syl = (y: number, z: number, R: number) => { const g = new THREE.CylinderGeometry(R, R, B, 32, 40); g.rotateZ(Math.PI / 2); g.translate(0, y, z); return g }
    const B1 = saman([syl(0.62, 0, 0.27), syl(0.05, 0.06, 0.29), syl(-0.54, 0, 0.27), syl(0.34, -0.42, 0.27), syl(-0.26, -0.42, 0.27)])
    // Hjartavöðvafrumur í keðjum sem greinast og sameinast aftur.
    const H: THREE.BufferGeometry[] = [], kjarnar: THREE.Vector3[] = [], skifur: { p: THREE.Vector3; w: number; r: number }[] = [], rod = [0.68, 0, -0.68]
    rod.forEach((y, j) => {
      const L = 1.85, p: THREE.Vector3[] = []; for (let k = 0; k <= 24; k++) p.push(V(-B / 2 + (k / 24) * B, y + 0.07 * Math.sin(k * 0.62 + j * 2), 0.05 * Math.cos(k * 0.5 + j)))
      H.push(pipa(p, 0.25, 120, 22)); const c = new THREE.CatmullRomCurve3(p)
      for (let s = (j % 2) * 0.9 - 0.3; s < B; s += L) { if (s > 0.15 && s < B - 0.15) skifur.push({ p: c.getPointAt(s / B), w: 0, r: 0.262 }); const m = s + L / 2; if (m > 0.3 && m < B - 0.3) kjarnar.push(c.getPointAt(m / B)) }
    })
    for (const [x, a, b] of [[-2.6, 0, 1], [0.75, 0, 1], [3, 1, 0], [-1.05, 1, 2], [1.9, 1, 2], [-3.2, 2, 1]] as const) { const y0 = rod[a], y1 = rod[b], q = [V(x, y0, 0), V(x + 0.28, y0 + (y1 - y0) * 0.3, 0.05), V(x + 0.6, y0 + (y1 - y0) * 0.7, 0.05), V(x + 0.9, y1, 0)]; H.push(pipa(q, 0.17, 30, 18)); skifur.push({ p: V(x + 0.45, (y0 + y1) / 2, 0.05), w: Math.atan2(y1 - y0, 0.62) * 0.9, r: 0.18 }) }
    const sk = new THREE.CylinderGeometry(1, 1, 0.035, 26); sk.rotateZ(Math.PI / 2)
    return { B1, H: saman(H), kjarnar, skifur, sk }
  }, [])
  const kB = useMemo(() => Array.from({ length: 26 }, (_, i) => { const j = i % 3, R = [0.27, 0.29, 0.27][j] + 0.005, w = 0.4 + slembi(i, 2) * 2.2; return { x: -B / 2 + 0.3 + (i / 26) * (B - 0.5), y: [0.62, 0.05, -0.54][j] + R * Math.cos(w), z: [0, 0.06, 0][j] + R * Math.sin(w), w } }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); for (let i = 0; i < 6; i++) skref(dt / 6)
    const G = G3; G.ts += dt; if (G.ts > 0.014) { G.ts = 0; for (const [s, v] of [[G.sB, Math.min(1, G.b.f)], [G.sH, G.h], [G.sS, Math.min(1, G.s)]] as const) { s.push(v); if (s.length > 520) s.shift() } }
    const f = Math.min(1, G.b.f), a = 1 - 0.24 * f, b = 1 - 0.17 * G.h; uS.value = Math.min(1, G.s)
    gB.current!.scale.set(a, 1 / Math.sqrt(a), 1 / Math.sqrt(a)); gH.current!.scale.set(b, 1 / Math.sqrt(b), 1 / Math.sqrt(b)); mB.userData.u.rV.value = f; mH.userData.u.rV.value = G.h
    const V0 = ['beina', 'hjarta', 'slettur']; r.current.forEach((g, i) => { if (!g) return; const v = val === 'allar' || val === V0[i]; g.visible = v; const y = val === 'allar' ? Y[i] : 0, s = val === 'allar' ? 1 : 1.18, k = 1 - Math.exp(-dt * 6); g.position.y += (y - g.position.y) * k; g.scale.setScalar(g.scale.x + (s - g.scale.x) * k) })
    raf.current.forEach((m, i) => { if (m) (m.material as THREE.MeshBasicMaterial).color.setRGB(0.25 + 2.4 * G.ljos * (i === 1 && G.sleppt ? 0.25 : 1), 0.2 + 1.5 * G.ljos * (i === 1 && G.sleppt ? 0.1 : 1), 0.2 + 0.3 * G.ljos) })
  })
  const rafskaut = (i: number) => <group position={[-B / 2 + 0.12, 0.94, 0.2]} rotation={[0, 0, 0.5]}><mesh ref={(m) => { raf.current[i] = m }}><sphereGeometry args={[0.075, 18, 14]} /><meshBasicMaterial toneMapped={false} /></mesh><mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.045, 0.02, 0.8, 14]} /><meshStandardMaterial color="#8d93a5" metalness={0.8} roughness={0.3} /></mesh></group>
  return (
    <group position={[0.2, 0, 0]}>
      <group ref={(g) => { r.current[0] = g }} position={[0, Y[0], 0]}>{rafskaut(0)}<group ref={gB}><mesh geometry={form.B1} material={mB} raycast={() => null} /><Eintok n={26} geo={kj} efni={mK} kyrr f={(i, o) => { const k = kB[i]; o.position.set(k.x, k.y, k.z); o.rotation.x = k.w - Math.PI / 2; o.scale.set(0.12, 0.05, 0.022) }} /></group><Merki position={[B / 2 - 1.1, 1.1, 0]} texti="Beinagrindarvöðvi" /></group>
      <group ref={(g) => { r.current[1] = g }} position={[0, Y[1], 0]}>{rafskaut(1)}<group ref={gH}><mesh geometry={form.H} material={mH} raycast={() => null} /><Eintok n={form.kjarnar.length} geo={kj} efni={mK} kyrr f={(i, o) => { o.position.copy(form.kjarnar[i]); o.position.z += 0.2; o.scale.set(0.17, 0.1, 0.08) }} /><Eintok n={form.skifur.length} geo={form.sk} efni={mD} kyrr f={(i, o) => { const s = form.skifur[i]; o.position.copy(s.p); o.rotation.z = s.w; o.scale.set(1, s.r, s.r) }} /></group><Merki position={[B / 2 - 1.1, 1.1, 0]} texti="Hjartavöðvi" /></group>
      <group ref={(g) => { r.current[2] = g }} position={[0, Y[2], 0]}>{rafskaut(2)}<Slettar u={uS} /><Merki position={[B / 2 - 1.1, 1.1, 0]} texti="Sléttur vöðvi" /></group>
    </group>
  )
}
