import { nu } from '../svid/hradi'
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches), cl = THREE.MathUtils.clamp
/** Hermun á þvagblöðru. v er rúmmál í ml, k samdráttur blöðruveggjar, i og e opnun innri og ytri hringvöðva. Fyllingin er mjög hröð svo bíða megi eftir henni. */
export const BL = { v: 90, k: 0, i: 0, e: 0, fl: 0, halda: true, barn: false, veik: false, hosti: 0, laeti: false, bunur: 0 }
export const nullaBl = (u: Partial<typeof BL> = {}) => Object.assign(BL, { v: 90, k: 0, i: 0, e: 0, fl: 0, halda: true, barn: false, veik: false, hosti: 0, laeti: false, bunur: 0 }, u)
export const hosta = () => { BL.hosti = 1 }
function tif(dt: number) {
  const B = BL
  if (!B.laeti) B.v += 26 * dt
  if (B.barn) B.halda = B.v < 260 && !B.laeti
  if (B.v > 790) B.halda = false
  if (!B.halda && B.v > 110) B.laeti = true
  if (B.laeti && (B.v < 12 || (B.halda && !B.barn))) { if (B.v < 12) B.bunur++; B.laeti = false; B.halda = true }
  const n = (x: number, m: number, t: number) => x + (m - x) * Math.min(1, dt / t)
  B.k = n(B.k, B.laeti ? 1 : B.v > 380 ? 0.16 + 0.12 * Math.sin(nu() * 2) : 0, 0.5); B.i = n(B.i, B.laeti ? 1 : 0, 0.4)
  B.hosti = Math.max(0, B.hosti - dt * 0.9); const leki = B.veik && B.hosti > 0.35 && B.v > 120
  B.e = n(B.e, B.laeti ? 1 : leki ? 0.35 : 0, 0.18); if (leki) B.i = Math.max(B.i, 0.4)
  B.fl = Math.min(B.i, B.e); B.v = Math.max(0, B.v - B.fl * 150 * dt)
}
/* ---------- Lögun ---------- */
const NT = 46, NP = 72, HB = -1.5, OP = 1.02
/** Radíus og hæð innra yfirborðs við t frá blöðruhálsi (0) að toppi (1). */
function lag(t: number, v: number, o: { r: number; y: number }) {
  const s = Math.cbrt(Math.max(8, v) / 760), f = mjuk(60, 420, v), R = 2.15 * s, H = R * (1.05 + 0.95 * f), hals = 0.11
  o.r = hals * (1 - mjuk(0, 0.12, t)) + R * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.82 + 0.1 * f)), 0.72) * mjuk(0, 0.1, t); if (t > 0.999) o.r = 0
  o.y = HB + H * (1 - Math.cos(Math.PI * t)) / 2
}
function Veggur() {
  const e = useVef({ a: '#e08a86', b: '#a8443f', tid: 7, hryf: 0.02, tvihlida: true }), th = useVef({ a: '#f0c4ac', b: '#d08a70', tid: 9, hryf: 0.012, tvihlida: true }), ur = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffc21a', emissive: '#c88a00', emissiveIntensity: 0.25, transparent: true, opacity: 0.5, roughness: 0.12, clearcoat: 1, depthWrite: false }), [])
  const [ut, inn, skurd, vok] = useMemo(() => {
    const net = (a: number, b: number) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(a * b * 3), 3)); const x: number[] = []; for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { const p = i * b + j; x.push(p, p + 1, p + b, p + 1, p + b + 1, p + b) } g.setIndex(x); return g }
    return [net(NT, NP), net(NT, NP), net(NT, 4), net(NT, NP)]
  }, [])
  const o = useMemo(() => ({ r: 0, y: 0 }), [])
  useFrame(({ clock }) => {
    const v = BL.v, th = 0.42 - 0.2 * mjuk(40, 700, v) + 0.1 * BL.k, fe = 0.12 * (1 - mjuk(40, 330, v)), sk = BL.k * 0.02 * Math.sin(clock.elapsedTime * 9), P = [ut, inn, skurd, vok].map((g) => g.attributes.position as THREE.BufferAttribute)
    for (let i = 0; i < NT; i++) {
      const t = i / (NT - 1); lag(t, v, o); const r = o.r * (1 + sk), y = o.y, T = th * mjuk(-0.1, 0.18, t), topp = mjuk(0.7, 1, t) * T
      for (let j = 0; j < NP; j++) {
        const u = j / (NP - 1), a = OP + (Math.PI * 2 - 2 * OP) * u, s = Math.sin(a), c = Math.cos(a), f = fe * Math.sin(a * 13 + 2.2 * Math.sin(y * 3)) * Math.sin(Math.PI * t) * Math.sin(u * Math.PI)
        P[0].setXYZ(i * NP + j, s * (r + T), y + topp, c * (r + T)); P[1].setXYZ(i * NP + j, s * (r + f), y, c * (r + f))
        const b = u * Math.PI * 2; P[3].setXYZ(i * NP + j, Math.sin(b) * r * 0.965, y - 0.01, Math.cos(b) * r * 0.965)
      }
      const s = Math.sin(OP), c = Math.cos(OP); P[2].setXYZ(i * 4, s * r, y, c * r); P[2].setXYZ(i * 4 + 1, s * (r + T), y + topp, c * (r + T)); P[2].setXYZ(i * 4 + 2, -s * r, y, c * r); P[2].setXYZ(i * 4 + 3, -s * (r + T), y + topp, c * (r + T))
    }
    // Miðreiturinn í skurðfletinum tengir hliðarnar saman og má ekki sjást.
    if (!skurd.userData.klippt) { const x = Array.from(skurd.index!.array), u: number[] = []; for (let q = 0; q < x.length; q += 6) if ((q / 6) % 3 !== 1) u.push(...x.slice(q, q + 6)); skurd.setIndex(u); skurd.userData.klippt = true }
    for (const g of [ut, inn, skurd, vok]) { g.attributes.position.needsUpdate = true; g.computeVertexNormals() }
  })
  return <><mesh geometry={ut} material={e} frustumCulled={false} /><mesh geometry={inn} material={th} frustumCulled={false} /><mesh geometry={skurd} material={e} frustumCulled={false} /><mesh geometry={vok} material={ur} renderOrder={5} frustumCulled={false} /></>
}
/** Hringvöðvi sem herpist utan um þvagrásina. */
function Hringur({ y, litur, opid, r }: { y: number; litur: string; opid: () => number; r: number }) {
  const g = useRef<THREE.Group>(null), e = useVef({ a: litur, b: '#6a1f22', tid: 12, hryf: 0.03 })
  useFrame((_, dt) => { if (!g.current) return; const m = 1 + 0.75 * opid(); g.current.scale.x += (m - g.current.scale.x) * Math.min(1, dt * 8); g.current.scale.z = g.current.scale.x })
  return <group ref={g} position={[0, y, 0]}><mesh material={e} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r, r * 0.62, 24, 48]} /></mesh></group>
}
const MAENA: P3 = [3.6, 2.7, -1.3]
const TAUG: Record<'inn' | 'ut' | 'ytri' | 'heili', P3[]> = { inn: [[1.5, 0.6, 0.2], [2.4, 1.5, -0.4], [3.6, 1.75, -1.3]], ut: [[3.6, 1.2, -1.3], [2.8, 0.1, -0.5], [1.3, -0.5, 0.3]], ytri: [[3.6, 0.7, -1.3], [2.8, -1.7, -0.4], [0.45, -2.75, 0.2]], heili: [[3.6, 1.9, -1.3], [3.65, 3.4, -1.3], [3.6, 5, -1.3]] }
/** Taug. Ef t er gefið fylgir endinn blöðruveggnum þegar blaðran stækkar og minnkar. */
function Taug({ l, litur, magn, t: vid, vixl, n = 12, hradi = 0.7 }: { l: P3[]; litur: string; magn: () => number; t?: number; vixl?: boolean; n?: number; hradi?: number }) {
  const net = useRef<THREE.Mesh>(null), sidast = useRef(-1), o = useMemo(() => ({ r: 0, y: 0 }), [])
  useFrame(() => {
    if (vid === undefined || !net.current || Math.abs(BL.v - sidast.current) < 3) return
    sidast.current = BL.v; lag(vid, BL.v, o); const R = o.r + 0.32
    q.points[vixl ? 0 : q.points.length - 1].set(R * 0.95, o.y, R * 0.3); q.updateArcLengths()
    net.current.geometry.dispose(); net.current.geometry = new THREE.TubeGeometry(q, 60, 0.04, 10)
  })
  const q = useMemo(() => new THREE.CatmullRomCurve3(l.map((p) => new THREE.Vector3(...p))), [l]), t = useMemo(() => new THREE.TubeGeometry(q, 60, 0.04, 10), [q])
  return <><mesh ref={net} geometry={t}><meshPhysicalMaterial color={litur} roughness={0.5} emissive={litur} emissiveIntensity={0.12} /></mesh><Agnir n={n} litur={litur} ljos={2} r={0.085} f={(i, s, o) => { if (slembi(i, 2) > magn()) return false; const u = (i / n + s * hradi) % 1; q.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} /></>
}
export function Bladra() {
  const ras = useMemo(() => glerefni('#ffb0a8', 1), []), mae = useVef({ a: '#f0dcb8', b: '#c8a878', tid: 6, hryf: 0.01 }), hop = useRef<THREE.Group>(null)
  useFrame((_, dt) => { tif(Math.min(dt, 0.05)); if (hop.current) hop.current.position.y = 0.3 - 0.1 * Math.sin(BL.hosti * 9) * BL.hosti })
  const teygja = () => mjuk(170, 420, BL.v) * (BL.laeti ? 0.6 : 1)
  return <group ref={hop} scale={MJO ? 0.62 : 1} position={[MJO ? -0.7 : 0, 0.3, 0]}>
    <Veggur />
    <mesh material={ras} position={[0, -2.55, 0]} renderOrder={4}><cylinderGeometry args={[0.15, 0.17, 2.1, 32, 1, true]} /></mesh>
    <Hringur y={-1.62} litur="#e88a8a" r={0.33} opid={() => BL.i} /><Hringur y={-2.75} litur="#d8322e" r={0.36} opid={() => BL.e} />
    {[1, -1].map((h) => <Taug0 key={h} h={h} />)}
    <Agnir n={70} litur="#ffcf3a" ljos={0.5} r={0.075} f={(i, t, o) => { if (slembi(i, 1) > BL.fl) return false; const u = (slembi(i) + t * 0.9) % 1; o.position.set((slembi(i, 2) - 0.5) * 0.14 * (1 + u * 2), -1.6 - u * 3.2, (slembi(i, 3) - 0.5) * 0.14 * (1 + u * 2)); o.scale.set(1, 1.7, 1).multiplyScalar(Math.min(1, (1 - u) * 6)) }} />
    <mesh material={mae} position={MAENA}><capsuleGeometry args={[0.42, 3.6, 16, 32]} /></mesh>
    <Taug l={TAUG.inn} t={0.55} vixl litur="#5ab8ff" magn={teygja} /><Taug l={TAUG.ut} t={0.3} litur="#7fe0b0" magn={() => BL.k} /><Taug l={TAUG.ytri} litur="#ff7a5a" magn={() => (BL.halda && !BL.barn && !BL.laeti ? 0.9 : 0)} /><Taug l={TAUG.heili} litur="#ffd84a" magn={() => (BL.barn ? 0 : cl(teygja() * 1.2, 0, 1))} />
    <Merki position={[-1.1, -1.62, 0]} hlid={-50} texti="Innri hringvöðvi" flokkur="lina" /><Merki position={[-0.5, -2.75, 0]} hlid={-86} texti="Ytri hringvöðvi" flokkur="lina" />
    <Merki position={[3.6, 5.3, -1.3]} texti="Til heilans" flokkur="daufur" /><Merki position={[4, 2.6, -1.2]} hlid={MJO ? 0 : 44} texti="Mæna" flokkur={MJO ? '' : 'lina'} />{!MJO && <Merki position={[-1.35, 0.5, 0.3]} hlid={-90} texti="Blöðruveggur" flokkur="lina" />}
  </group>
}
/** Þvagleiðari með dropum sem berast niður í blöðruna. */
function Taug0({ h }: { h: number }) {
  const q = useMemo(() => new THREE.CatmullRomCurve3([[h * 2.4, 4.6, -1.6], [h * 2.3, 2.4, -1.7], [h * 1.6, 0.2, -1.6], [h * 0.75, -0.75, -0.75]].map((p) => new THREE.Vector3(...(p as P3)))), [h]), g = useMemo(() => new THREE.TubeGeometry(q, 80, 0.17, 20), [q]), e = useMemo(() => glerefni('#ffb0a0', 1), [])
  return <><mesh geometry={g} material={e} renderOrder={3} /><Agnir n={7} litur="#ffcf3a" ljos={0.5} r={0.11} f={(i, t, o) => { const u = (i / 7 + t * 0.12) % 1; q.getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} /></>
}
