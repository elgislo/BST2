import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, sexnet, stong, V } from '../sameiginlegt/form'

/** Tólf hreyfieiningar. Fjöldi þráða í hverri vex jafnt, samtals 331 þráður. */
export const STAERD = [3, 4, 6, 8, 11, 15, 20, 27, 36, 48, 65, 88], NE = STAERD.length, ALLS = 331
/** Hlutfall af mesta krafti þar sem einingin bætist við. Litlar einingar fyrst. */
const THROSK = STAERD.map((_, i) => 0.002 + 0.62 * Math.pow(i / (NE - 1), 2.1))
export const HE = { drif: 0.05, d: 0.05, med: 0, takt: false, val: -1, f: STAERD.map(() => 0), fa: STAERD.map((_, i) => i * 0.37 % 1), pul: STAERD.map(() => [] as number[]), saga: [] as number[], ts: 0, afl: 0 }
export const nullHE = () => { HE.saga = []; HE.val = -1 }
export const virkar = (d: number) => THROSK.filter((x) => d > x).length
const tidni = (i: number, d: number) => (d > THROSK[i] ? 7 + 26 * Math.min(1, (d - THROSK[i]) / 0.45) : 0)

/** Þræðir sömu einingar liggja dreifðir innan um þræði annarra. */
function skipta() {
  const P = sexnet(0.262, 12).sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, ALLS), eig = new Int8Array(P.length).fill(-1), laus = new Set(P.map((_, i) => i))
  for (let u = 0; u < NE; u++) {
    const w = slembi(u, 3) * 6.283, r = 1.5 * Math.sqrt(slembi(u, 5)) * (1 - u / NE), c = [r * Math.cos(w), r * Math.sin(w)], R = 0.55 + u * 0.24
    const L = [...laus].map((i) => ({ i, s: Math.hypot(P[i][0] - c[0], P[i][1] - c[1]) / R + slembi(i, u) * 1.7 })).sort((a, b) => a.s - b.s).slice(0, STAERD[u])
    for (const { i } of L) { eig[i] = u; laus.delete(i) }
  }
  return { P: P.map(([x, y], i) => [x + (slembi(i, 1) - 0.5) * 0.045, y + (slembi(i, 2) - 0.5) * 0.045]), eig }
}
const lit = (u: number, c = new THREE.Color()) => c.set('#8e1f2b').lerp(new THREE.Color('#d48c80'), Math.pow(u / (NE - 1), 0.8))
const MID = V(2, -0.55, 0), HALLI = new THREE.Euler(-0.5, -0.42, 0)
const SOMA = STAERD.map((_, i) => { const w = i / (NE - 1); return V(-3.6 + 2.6 * w + (i % 2 ? 0.16 : -0.16), 2.75 + 0.72 * Math.sin(i * 2.4) * 0.6 + (i % 2 ? 0.32 : -0.32), (i % 3 - 1) * 0.42) })
const RS = STAERD.map((_, i) => 0.13 + 0.155 * (i / (NE - 1)))

export function Einingar() {
  const { P, eig } = useMemo(skipta, []), gr = useRef<THREE.Group>(null), Q = useMemo(() => new THREE.Quaternion().setFromEuler(HALLI), [])
  const thradur = useMemo(() => { const g = new THREE.CylinderGeometry(0.119, 0.119, 2.2, 7, 1); g.rotateX(Math.PI / 2); g.translate(0, 0, -1.1); return g }, [])
  const mTh = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.5, clearcoat: 0.45, envMapIntensity: 0.3 }), [])
  const slida = useMemo(() => { const g = new THREE.CylinderGeometry(2.66, 2.66, 2.16, 72, 1, true); g.rotateX(Math.PI / 2); g.translate(0, 0, -1.13); return g }, []), mSl = useMemo(() => efni('#c9a58f', { roughness: 0.6, side: THREE.DoubleSide }), [])
  const taug = useMemo(() => STAERD.map((n, u) => {
    // Taugafruman með gripluúlfum, síminn niður að vöðvanum og greinar út í hvern þráð.
    const c = SOMA[u], r = RS[u], G: THREE.BufferGeometry[] = [kula([c.x, c.y, c.z], [r, r * 1.08, r], 22, 16)]
    for (let k = 0; k < 7; k++) { const w = k * 0.9 + u, e = V(Math.cos(w), 0.25 + 0.75 * Math.sin(w * 1.7), Math.sin(w) * 0.8).normalize(), a = c.clone().addScaledVector(e, r * 0.8), b = c.clone().addScaledVector(e, r * 2.3).add(V(0.05 * Math.sin(k * 5), 0.06, 0)); G.push(stong(a, b, r * 0.24, 7, r * 0.1), stong(b, b.clone().addScaledVector(e, r * 0.9).add(V(0.07, 0.05 * (k % 2 ? 1 : -1), 0)), r * 0.1, 6, r * 0.04)) }
    const hn = V(1.05 + (u % 6 - 2.5) * 0.11, 2.35 - Math.floor(u / 6) * 0.13, 0.6 + (u % 3) * 0.07), leid = [c.clone(), c.clone().add(V(0.2, -0.75, 0.05)), V(-0.4 + 0.05 * u, 1.35 + 0.05 * (u % 4), 0.35), hn]
    G.push(pipa(leid, 0.018 + 0.024 * (u / NE), 60, 7))
    const p: number[] = [], v = new THREE.Vector3(), m = new THREE.Vector3()
    for (let i = 0; i < P.length; i++) if (eig[i] === u) { v.set(P[i][0], P[i][1], 0.02).multiplyScalar(0.84).applyQuaternion(Q).add(MID); m.copy(hn).lerp(v, 0.55).add(V(0, 0.2, 0.55)); const C = new THREE.QuadraticBezierCurve3(hn, m, v.clone()).getPoints(14); for (let k = 0; k < 14; k++) p.push(C[k].x, C[k].y, C[k].z, C[k + 1].x, C[k + 1].y, C[k + 1].z) }
    const gr = new THREE.BufferGeometry(); gr.setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
    return { g: saman(G), gr, leid: new THREE.CatmullRomCurve3(leid), m: efni('#e8c65a', { emissiveIntensity: 0.1 }), ml: new THREE.LineBasicMaterial({ color: '#ffd46b', transparent: true, opacity: 0.1, depthWrite: false, toneMapped: false }), n }
  }), [P, eig, Q])
  const ljos = useRef(STAERD.map(() => 0)), mp = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 1.3, 0.5), toneMapped: false }), []), kg = useMemo(() => new THREE.SphereGeometry(0.06, 14, 10), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05) * 0.3; let F = 0 // hægt á svo boðin sjáist
    // Heilinn eykur drifið þar til krafturinn nægir.
    if (!HE.takt) HE.d = HE.drif <= 0 ? 0 : Math.min(1.08, Math.max(0.003, HE.d + (HE.drif - HE.med) * dt * 3.5))
    for (let u = 0; u < NE; u++) {
      const h = HE.takt ? (HE.d > THROSK[u] ? 9 : 0) : tidni(u, HE.d)
      if (HE.takt) HE.fa[u] = HE.fa[0] + (u ? 0 : dt * h); else HE.fa[u] += dt * h
      if (HE.takt ? HE.fa[0] >= 1 : HE.fa[u] >= 1) { if (!HE.takt) HE.fa[u] -= 1; if (h) { HE.pul[u].push(0); ljos.current[u] = 1 } }
      HE.pul[u] = HE.pul[u].map((t) => t + dt / 0.09).filter((t) => { if (t >= 1) { HE.f[u] += (1 - HE.f[u]) * 0.62; return false } return true })
      HE.f[u] *= Math.exp(-dt / 0.1); F += HE.f[u] * STAERD[u]
      const l = (ljos.current[u] *= Math.exp(-dt / 0.02)), v = HE.val === u ? 1 : 0, b = HE.val >= 0 && !v ? 0.25 : 1
      taug[u].m.emissiveIntensity = 0.05 + l * 0.4 + v * 0.35; taug[u].m.color.set('#e8c65a').multiplyScalar(0.55 + 0.45 * b); taug[u].ml.opacity = (0.05 + HE.f[u] * 0.35) * b + v * 0.6
    }
    if (HE.takt && HE.fa[0] >= 1) HE.fa.fill(0)
    HE.afl = Math.min(1, F / ALLS / 0.72); HE.med += (HE.afl - HE.med) * (1 - Math.exp(-dt / 0.07)); HE.ts += dt; if (HE.ts > 0.004) { HE.ts = 0; HE.saga.push(HE.afl); if (HE.saga.length > 520) HE.saga.shift() }
  })
  const c1 = useMemo(() => new THREE.Color('#ffb04a'), [])
  return (
    <group>
      {taug.map((t, u) => <group key={u}>
        <mesh geometry={t.g} material={t.m} onClick={(e) => { if (e.delta < 6) { e.stopPropagation(); HE.val = HE.val === u ? -1 : u } }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
        <lineSegments geometry={t.gr} material={t.ml} raycast={() => null} renderOrder={3} />
      </group>)}
      <Eintok n={NE * 5} geo={kg} efni={mp} f={(i, o) => { const u = i % NE, t = HE.pul[u][Math.floor(i / NE)]; if (t === undefined) return false; taug[u].leid.getPoint(t, o.position); o.scale.setScalar(0.7 + 0.5 * (u / NE)) }} />
      <group ref={gr} position={MID} rotation={HALLI} scale={0.84}>
        <mesh geometry={slida} material={mSl} raycast={() => null} />
        <Eintok n={P.length} geo={thradur} efni={mTh} f={(i, o) => { const f = HE.f[eig[i]]; o.position.set(P[i][0], P[i][1], f * 0.12); o.scale.set(1 + 0.03 * f, 1 + 0.03 * f, 1) }}
          lita={(i, c) => { const u = eig[i], f = HE.f[u]; lit(u, c).lerp(c1, mjuk(0, 0.7, f) * 0.85); if (HE.val >= 0) c.multiplyScalar(HE.val === u ? 1.5 : 0.35) }} />
      </group>
      <Merki position={[-3.55, 1.75, 0]} texti="Litlar taugafrumur" /><Merki position={[SOMA[NE - 1].x + 0.3, SOMA[NE - 1].y + 0.1, 0]} hlid={40} flokkur="lina" texti="Stórar taugafrumur" />
      <Merki position={[2.7, 1.95, 0.3]} texti="Þverskurður af vöðva" />
    </group>
  )
}
