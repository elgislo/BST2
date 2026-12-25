import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'

const V = (p: number[][]) => p.map((q) => new THREE.Vector3(q[0], q[1], q[2])), S = THREE.MathUtils.smoothstep

/* ---------- Teygjuþráðurinn ---------- */
const NT = 12, NK = 54
/** Elastín í miðju og örþræðir úr fíbrillíni utan um. Þráðurinn teygist í takt við hjartsláttinn. */
export function Thradur({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.3), bitar = useRef<(THREE.Mesh | null)[]>([]), T = useRef(0)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const m = k.current, tog = 1 + (0.1 + 0.1 * m) * (0.5 + 0.5 * Math.sin(T.current * 2.6))
    bitar.current.forEach((b, i) => { if (!b) return; const u = (i - 3) / 3; b.position.set(u * 2.55 * tog, m * (slembi(i, 2) - 0.5) * 0.75, m * (slembi(i, 3) - 0.5) * 0.4); b.rotation.set(0, 0, Math.PI / 2 + m * (slembi(i, 4) - 0.5) * 0.9); b.scale.set(1 - 0.3 * m, (1 - 0.42 * m) * tog, 1 - 0.3 * m) })
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98} rotation={[0.25, 0, 0]}>
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} ref={(b) => { bitar.current[i] = b }} raycast={() => null}><capsuleGeometry args={[0.42, 0.75, 14, 32]} /><meshPhysicalMaterial color="#c08a3c" roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} /></mesh>)}
    <Agnir n={NT * NK} litur="#6fb8e8" ljos={0.12} r={0.085} f={(i, t, o) => {
      const m = k.current, n = Math.floor(i / NK), j = i % NK, u = j / (NK - 1), a = (n / NT) * Math.PI * 2 + 0.25 * Math.sin(u * 5 + n), tog = 1 + (0.1 + 0.1 * m) * (0.5 + 0.5 * Math.sin(t * 2.6)), slitinn = n % 2 === 1, rof = 0.3 + 0.4 * slembi(n, 6)
      if (slitinn && m > slembi(n, 7) * 0.8 + 0.1) return false
      const bil = m * S(Math.abs(u - rof), 0.13, 0.03); if (bil > 0.5) return false
      const R = 0.66 + m * (0.3 * slembi(n, 8) + 0.16 * Math.sin(u * 9 + n * 2 + t * 0.8))
      o.position.set((u - 0.5) * 6.1 * tog, Math.cos(a) * R, Math.sin(a) * R); o.scale.setScalar(j % 3 ? 0.62 : 1)
    }} />
    <Merki position={[-2.3, 1.45, 0]} texti="Fíbrillín" flokkur="daufur" /><Merki position={[2.3, 1.45, 0]} texti="Elastín" flokkur="daufur" />
    <Merki key={v} position={[0, -1.9, 0]} texti={v ? 'Grindin er gisin og slitin' : 'Teygist og skreppur saman'} flokkur="fremst" />
  </group>
}

/* ---------- Vaxtarboðin ---------- */
/** Örþræðir halda TGF-β föstu. Án þeirra losnar það og sest á frumuna fyrir neðan. */
export function Vaxtarbod({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1), kjarni = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(({ clock }) => { if (kjarni.current) kjarni.current.emissiveIntensity = 0.08 + 0.75 * S(k.current, 0.5, 1) * (0.7 + 0.3 * Math.sin(clock.elapsedTime * 4)) })
  const himna = (x: number, z: number) => -1.05 - 0.055 * x * x - 0.12 * z * z
  const thr = (n: number, u: number, t: number, o: THREE.Vector3) => o.set((u - 0.5) * 6.4, 1.75 - n * 0.55 + 0.1 * Math.sin(u * 7 + n * 2 + t * 0.6), (n - 1) * -0.35)
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.45 : 0.96}>
    <Agnir n={3 * 62} litur="#6fb8e8" ljos={0.12} r={0.09} f={(i, t, o) => { const n = Math.floor(i / 62), u = (i % 62) / 61, m = k.current; if (m * S(Math.abs(u - 0.28 - n * 0.22), 0.16, 0.05) > 0.5 || (n === 1 && m > 0.6 && u > 0.7)) return false; thr(n, u, t, o.position); o.scale.setScalar(i % 3 ? 0.65 : 1) }} />
    <Agnir n={24} litur="#ff9a4a" ljos={0.3} r={0.14} f={(i, t, o) => {
      const n = i % 3, u = 0.06 + 0.88 * ((i / 3 | 0) / 7), m = S(k.current, slembi(i, 2) * 0.4, 0.6 + slembi(i, 2) * 0.4); thr(n, u, t, o.position); o.position.y += 0.2; o.position.z += 0.1
      if (i % 4 === 0) { o.position.y += 0.02 * Math.sin(t * 3 + i); return }
      const x = -2.6 + (i % 12) * 0.47, z = (i % 2) * 0.5 + 0.35; o.position.lerp(new THREE.Vector3(x, himna(x, z) + 0.48, z), m); o.position.x += m * (1 - m) * 1.6 * Math.sin(i); o.position.y += 0.03 * Math.sin(t * 2.4 + i)
    }} />
    {/* Viðtakar á frumunni */}
    <Agnir n={12} litur="#b07ae8" ljos={0.12} f={(i, _t, o) => { const x = -2.6 + i * 0.47, z = (i % 2) * 0.5 + 0.35; o.position.set(x, himna(x, z) + 0.15, z) }}><capsuleGeometry args={[0.08, 0.32, 8, 16]} /></Agnir>
    <mesh position={[0, -2.75, 0]} scale={[3.9, 1.75, 1.6]} raycast={() => null}><sphereGeometry args={[1, 64, 40]} /><meshPhysicalMaterial color="#8a5a78" transparent opacity={0.42} depthWrite={false} roughness={0.6} envMapIntensity={0.25} /></mesh>
    <mesh position={[0, -2, 0.1]} scale={[0.95, 0.42, 0.5]} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /><meshPhysicalMaterial ref={kjarni} color="#7a4a9a" emissive="#ff8a3a" emissiveIntensity={0.08} roughness={0.6} /></mesh>
    <Merki position={[-2.5, 2.35, 0]} texti="Örþræðir" flokkur="daufur" /><Merki position={[2.6, -0.35, 0.4]} texti="Viðtakar" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0.5]} texti={v ? 'Fruman fær of mikil boð' : 'TGF-beta bíður á þráðunum'} flokkur="fremst" />
  </group>
}

/* ---------- Ósæðin ---------- */
const FERILL = new THREE.CatmullRomCurve3(V([[-0.95, -2.2, 0.25], [-1, -1.2, 0.3], [-0.9, 0.1, 0.3], [-0.45, 1.25, 0.1], [0.35, 1.6, -0.15], [1.05, 1.1, -0.35], [1.25, 0, -0.4], [1.25, -2.4, -0.4]])), NU = 130, NV = 40
const RAMMAR = FERILL.computeFrenetFrames(NU, false), P = Array.from({ length: NU + 1 }, (_, i) => FERILL.getPointAt(i / NU))
/** Halli ferilsins er í sléttu, svo hliðin sem snýr að áhorfandanum er alltaf z. */
const HLID = P.map((_, i) => new THREE.Vector3(0, 0, 1).cross(RAMMAR.tangents[i]).normalize())
const geisli = (u: number, m: number) => 0.36 - 0.07 * u + 0.09 * Math.exp(-(((u - 0.07) / 0.05) ** 2)) + m * 0.62 * Math.exp(-(((u - 0.13) / 0.1) ** 2))
/** v = 0: dæmigerð. 1: rótin víkkar. 2: rof í innsta lagi og blóð á milli laga. 3: gervibútur. */
export function Osaedin({ v }: Senueigindi) {
  const sima = useSima(), vidd = useMjukt([0, 1, 1, 0][v], 1.3), rof = useMjukt(v === 2 ? 1 : 0, 0.55), butur = useMjukt(v === 3 ? 1 : 0, 1.6), graft = useRef<THREE.Group>(null), T = useRef(0)
  const G = useMemo(() => { const g = new THREE.BufferGeometry(), ix: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 1) * (NV + 1) * 3), 3)); for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; ix.push(a, b, a + 1, b, b + 1, a + 1) } g.setIndex(ix); return g }, [])
  const G2 = useMemo(() => G.clone(), [G]), fram = useMemo(() => new THREE.Vector3(0, 0, 1), []), q = useMemo(() => new THREE.Vector3(), [])
  const mota = (g: THREE.BufferGeometry, r: (u: number) => number, ur: (i: number, u: number, o: THREE.Vector3) => void) => {
    const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i <= NU; i++) { const u = i / NU, R = r(u), h = HLID[i]; ur(i, u, q); for (let j = 0; j <= NV; j++) { const a = (j / NV) * Math.PI * 2, c = Math.cos(a) * R, s = Math.sin(a) * R; p.setXYZ(i * (NV + 1) + j, q.x + h.x * c, q.y + h.y * c, q.z + s) } }
    p.needsUpdate = true; g.computeVertexNormals()
  }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const slag = (u: number) => 1 + 0.045 * Math.max(0, Math.sin(T.current * 4.4 - u * 3))
    mota(G, (u) => geisli(u, vidd.current) * slag(u), (i, _u, o) => o.copy(P[i]))
    const f = rof.current
    /* Falska holið: dökkt blóð sem ryður sér leið utan á innsta laginu, frá rofinu og niður eftir æðinni. */
    mota(G2, (u) => { const w = S(u, 0.15, 0.2) * (1 - S(u, 0.2 + 0.72 * f, 0.26 + 0.76 * f)); return Math.max(0.001, 0.2 * w * S(f, 0.02, 0.15)) }, (i, u, o) => { const a = 0.75 + u * 1.7, R = geisli(u, vidd.current); o.copy(P[i]).addScaledVector(HLID[i], Math.cos(a) * R).addScaledVector(fram, Math.sin(a) * R) })
    if (graft.current) { graft.current.visible = butur.current > 0.03; graft.current.scale.setScalar(1); graft.current.position.y = (1 - butur.current) * 1.2; graft.current.children.forEach((c, i) => c.scale.setScalar(Math.max(0.01, S(butur.current, i / 40, i / 40 + 0.4)))) }
  })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.2, 0]} scale={sima ? 0.46 : 0.98}>
    <mesh geometry={G} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#c85a52" transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    <mesh geometry={G2} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#5a1020" roughness={0.45} clearcoat={0.5} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh>
    {[[-0.5, 1.45, 0.1, 0.2], [-0.02, 1.8, -0.05, 0.02], [0.5, 1.8, -0.2, -0.18]].map(([x, y, z, h], i) => <mesh key={i} position={[x, y + 0.35, z]} rotation={[0, 0, h]} raycast={() => null}><cylinderGeometry args={[0.12, 0.14, 0.85, 28]} /><meshPhysicalMaterial color="#b04a44" roughness={0.6} clearcoat={0.2} envMapIntensity={0.3} /></mesh>)}
    <Agnir n={150} litur="#e0383c" ljos={0.12} r={0.07} f={(i, t, o) => { const u = (slembi(i, 1) + t * (0.1 + 0.03 * Math.max(0, Math.sin(t * 4.4)))) % 1, j = Math.min(NU, Math.floor(u * NU)), a = i * 2.4, R = geisli(u, vidd.current) * 0.72 * Math.sqrt(slembi(i, 2)); o.position.copy(P[j]).addScaledVector(HLID[j], Math.cos(a) * R); o.position.z += Math.sin(a) * R; o.scale.set(1, 1, 0.5) }} />
    <group ref={graft}>{Array.from({ length: 26 }, (_, i) => { const u = 0.035 + i * 0.0095, j = Math.round(u * NU), t = RAMMAR.tangents[j]; return <mesh key={i} position={P[j]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), t)} raycast={() => null}><torusGeometry args={[0.42, 0.055, 12, 44]} /><meshPhysicalMaterial color="#c8c8d0" roughness={0.8} envMapIntensity={0.25} /></mesh> })}</group>
    {!sima && <Merki position={[-0.95, -2.5, 0.3]} hlid={-78} texti="Frá hjarta" flokkur="daufur" />}{!sima && <Merki position={[1.6, -1.6, 0]} hlid={60} texti="Niður líkamann" flokkur="daufur" />}
    {v === 1 && <Merki position={[-1.9, -1, 0.3]} hlid={sima ? 0 : -40} texti="Ósæðarrót" flokkur="daufur" />}
    <Merki key={v} position={[0.15, -2.85, 0.3]} texti={['Jafnvíð æð', 'Rótin víkkar', 'Blóð á milli laga', 'Rörbútur í stað rótar'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Augað ---------- */
const NZ = 56
/** Augað séð framan frá. Linsan hangir í þráðum úr fíbrillíni. */
export function Augad({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.1), linsa = useRef<THREE.Group>(null), T = useRef(0), fra = useRef(new THREE.Vector3())
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const m = k.current, t = T.current; fra.current.set(0.36 * m + 0.05 * m * Math.sin(t * 2.2), 0.5 * m + 0.05 * m * Math.sin(t * 2.9), 0); linsa.current?.position.copy(fra.current) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.46 : 0.98} rotation={[-0.12, 0.3, 0]}>
    <mesh position={[0, 0, -0.5]} raycast={() => null}><circleGeometry args={[2.3, 80]} /><meshBasicMaterial color="#12060a" /></mesh>
    <mesh position={[0, 0, -0.1]} raycast={() => null}><torusGeometry args={[2.15, 0.3, 28, 110]} /><meshPhysicalMaterial color="#8a4438" roughness={0.7} clearcoat={0.2} envMapIntensity={0.25} /></mesh>
    <Agnir n={72} litur="#9a5040" ljos={0.05} f={(i, _t, o) => { const a = (i / 72) * Math.PI * 2; o.position.set(Math.cos(a) * 1.86, Math.sin(a) * 1.86, 0.02); o.rotation.z = a + Math.PI / 2 }}><capsuleGeometry args={[0.055, 0.02, 8, 14]} /></Agnir>
    <group ref={linsa}><mesh scale={[1, 1, 0.42]} renderOrder={6} raycast={() => null}><sphereGeometry args={[1.12, 64, 48]} /><meshPhysicalMaterial color="#a8c8d8" transparent opacity={0.42} roughness={0.12} clearcoat={1} envMapIntensity={0.7} depthWrite={false} /></mesh><mesh raycast={() => null}><torusGeometry args={[1.12, 0.028, 12, 90]} /><meshPhysicalMaterial color="#88b0c4" roughness={0.4} /></mesh></group>
    <Agnir n={NZ} litur="#d8d0b8" ljos={0.15} f={(i, t, o) => {
      const a = (i / NZ) * Math.PI * 2, m = k.current, c = fra.current, nedri = 0.5 - 0.5 * Math.cos(a - 0.94), slitinn = m > 0.15 && nedri > 0.45 && slembi(i, 3) < nedri * 1.1
      const x1 = Math.cos(a) * 1.86, y1 = Math.sin(a) * 1.86; let x0 = c.x + Math.cos(a) * 1.12, y0 = c.y + Math.sin(a) * 1.12
      if (slitinn) { const s = 0.45 * m; x0 = x1 + (x0 - x1) * (1 - s) + 0.1 * m * Math.sin(t * 2 + i); y0 = y1 + (y0 - y1) * (1 - s) }
      const dx = x1 - x0, dy = y1 - y0; o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (i % 2 ? 0.1 : -0.1)); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; o.scale.set(1, Math.hypot(dx, dy), 1)
    }}><cylinderGeometry args={[0.018, 0.018, 1, 8]} /></Agnir>
    <Merki position={[-0.1, 0.05, 0.7]} texti="Augasteinn" flokkur="daufur" /><Merki position={[-1.6, 2, 0.2]} texti="Festiþræðir" flokkur="daufur" />
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Augasteinninn færist til' : 'Augasteinninn er í miðju'} flokkur="fremst" />
  </group>
}

/* ---------- Hlutföllin ---------- */
/** Mannsmynd með útrétta arma. Kassinn er jafnbreiður og hann er hár. */
export function Hlutfoll({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.2), g = useRef<THREE.Group>(null), H = 4.7
  const lidir = useRef<Record<string, THREE.Mesh | null>>({}), strik = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => {
    const m = k.current, t = clock.elapsedTime, a = 0.03 * Math.sin(t * 1.3), fadmur = H * (1 + 0.1 * m), h = 0.36, arm = fadmur / 2 - h
    const set = (n: string, x: number, y: number, l: number, r: number, z: number) => { const q = lidir.current[n]; if (q) { q.position.set(x, y, 0); q.rotation.z = z; q.scale.set(r, l + 0.14, r) } }
    const fotur = 2.2 + 0.18 * m, mjodm = -H / 2 + fotur
    for (const s of [-1, 1]) {
      const upp = arm * 0.42, fram = arm * 0.36, hond = arm * 0.22, y = H / 2 - 0.98 + a
      set('u' + s, s * (h + upp / 2 - 0.05), y, upp + 0.1, 0.13 - 0.02 * m, Math.PI / 2); set('f' + s, s * (h + upp + fram / 2), y, fram, 0.105 - 0.015 * m, Math.PI / 2)
      for (let i = 0; i < 4; i++) set('h' + s + i, s * (h + upp + fram + hond / 2 - 0.07), y + (i - 1.5) * 0.075, hond, 0.032, Math.PI / 2 + s * (i - 1.5) * 0.1)
      set('l' + s, s * 0.24, mjodm - fotur * 0.27, fotur * 0.5, 0.18 - 0.03 * m, 0); set('k' + s, s * 0.24, mjodm - fotur * 0.75, fotur * 0.5, 0.13 - 0.015 * m, 0)
    }
    strik.current.forEach((q, i) => { if (q) q.position.x = (i ? 1 : -1) * (H / 2) })
    if (g.current) g.current.rotation.y = 0.12 * Math.sin(t * 0.5)
  })
  const stykki = ['u-1', 'u1', 'f-1', 'f1', 'l-1', 'l1', 'k-1', 'k1', ...[-1, 1].flatMap((s) => [0, 1, 2, 3].map((i) => 'h' + s + i))], efni = <meshPhysicalMaterial color="#9a78c8" roughness={0.6} clearcoat={0.2} envMapIntensity={0.3} />
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.35, 0]} scale={sima ? 0.42 : 0.96}>
    <group ref={g}>
      {stykki.map((n) => <mesh key={n} ref={(q) => { lidir.current[n] = q }} geometry={KEFLI} raycast={() => null}>{efni}</mesh>)}
      <mesh position={[0, H / 2 - 0.36, 0]} scale={[0.29, 0.37, 0.31]} raycast={() => null}><sphereGeometry args={[1, 36, 28]} />{efni}</mesh>
      <mesh position={[0, H / 2 - 0.78, 0]} raycast={() => null}><capsuleGeometry args={[0.11, 0.2, 10, 20]} />{efni}</mesh>
      <mesh position={[0, 0.62, 0]} scale={[1, 1, 0.62]} raycast={() => null}><capsuleGeometry args={[0.41, 0.95, 16, 32]} />{efni}</mesh>
    </group>
    {/* Kassinn: jafn langur á alla kanta */}
    {[0, 1].map((i) => <mesh key={i} ref={(q) => { strik.current[i] = q }} raycast={() => null}><boxGeometry args={[0.025, H, 0.025]} /><meshBasicMaterial color="#8a7a98" /></mesh>)}
    {[-H / 2, H / 2].map((y) => <mesh key={y} position={[0, y, 0]} raycast={() => null}><boxGeometry args={[H, 0.025, 0.025]} /><meshBasicMaterial color="#8a7a98" /></mesh>)}
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Faðmurinn er lengri en hæðin' : 'Faðmur og hæð eru svipuð'} flokkur="fremst" />
  </group>
}
/** Útlimur af lengdinni 1 og þykktinni 1 með ávölum endum. */
const KEFLI = new THREE.LatheGeometry(Array.from({ length: 25 }, (_, i) => { const u = i / 24, e = Math.min(1, Math.min(u, 1 - u) / 0.1); return new THREE.Vector2(Math.max(0.001, Math.sqrt(1 - (1 - e) ** 2)), u - 0.5) }), 24)

export const Hundradid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[75, 25, 96][v]} lit={['#8fb0ff', '#ffc45a', '#ff8a7a'][v]} />
export const Lyfin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Án lyfs', h: 0.8, c: '#ff8a7a' }, { n: 'Með lyfi', h: v === 2 ? 0.26 : 0.4, c: '#7ad8b0' }]} merki="Hve hratt ósæðarrótin víkkar" />
