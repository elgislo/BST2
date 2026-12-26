import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { Eintokin } from './lifraumeni'
import { FRUMA } from './wiskottaldrich'

const SEPI = '#c05a62', APC = '#4fa8a0', CAT = '#e8a840', DESM = '#b8a890'

/* ---------- Ristillinn að innan ---------- */
const NU = 150, NV = 70
/** Punktur á innra borði opins ristils. u eftir lengdinni, w um hringinn. */
const bord = (u: number, w: number, o: THREE.Vector3) => { const f = Math.abs(Math.sin(u * Math.PI * 5 + 0.35 * Math.sin(w * 2))) ** 0.5, r = 1.55 + 0.32 * f; return o.set(-3.1 + 6.2 * u, Math.cos(w) * r * 1.12, 0.55 - Math.sin(w) * r) }
const RISTILL = (() => {
  const st: number[] = [], ho: number[] = [], q = new THREE.Vector3()
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) { bord(i / NU, Math.PI * (0.02 + 0.96 * (j / NV)), q); st.push(q.x, q.y, q.z) }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j; ho.push(a, a + 1, a + NV + 1, a + 1, a + NV + 2, a + NV + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(st, 3)); g.setIndex(ho); g.computeVertexNormals(); return g
})()
const HNUDUR = (() => { const k = new THREE.IcosahedronGeometry(1, 8), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.12 * Math.sin(v.x * 6 + v.y * 2) * Math.sin(v.y * 5 + v.z * 3) + 0.07 * Math.sin(v.z * 8 + v.x * 5); p.setXYZ(i, v.x * f, v.y * f, v.z * f) } k.computeVertexNormals(); return k })()
const NS = 230
export function Separnir({ v }: Senueigindi) {
  const t0 = useTimi(v), k = useMjukt(v, 1.2), q = useMemo(() => new THREE.Vector3(), [])
  return <Rammi y={0.35} snu={[0.06, -0.2, 0]}>
    <mesh geometry={RISTILL} raycast={() => null}><Mott c="#c88a80" /></mesh>
    <Agnir n={NS} litur={SEPI} ljos={0.06} f={(i, t, o) => {
      const a = v ? S(t0.current, 0.2 + 3.4 * slembi(i, 2001), 1.4 + 3.4 * slembi(i, 2001)) : k.current; if (a < 0.03) return false
      const u = 0.02 + 0.96 * ((i * 0.618034) % 1), w = Math.PI * (0.08 + 0.84 * ((i + 0.5) / NS)); bord(u, w, q)
      const s = 0.07 + 0.11 * slembi(i, 2002) ** 2
      o.position.set(q.x, q.y - Math.cos(w) * s * 0.7, q.z + Math.sin(w) * s * 0.7); o.rotation.set(i, i * 2, 0.06 * Math.sin(t + i)); o.scale.setScalar(s * a)
    }}><primitive object={HNUDUR} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Separ um allan ristilinn' : 'Slétt slímhúð'} flokkur="fremst" />
  </Rammi>
}

/* ---------- APC heldur β-catenin niðri ---------- */
/** v 0: APC-hópurinn brýtur β-catenin niður. v 1: hann vantar og β-catenin fer í kjarnann. */
export function Hemillinn({ v }: Senueigindi) {
  const k = useMjukt(v, 0.9), kj = useRef<THREE.MeshPhysicalMaterial>(null), hop = useRef<THREE.Group>(null), N = 26
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (kj.current) kj.current.emissiveIntensity = k.current * (0.55 + 0.2 * Math.sin(t * 3))
    if (hop.current) { hop.current.scale.setScalar(1 - 0.35 * k.current); hop.current.rotation.z = 0.1 * Math.sin(t * 1.3) + 0.9 * k.current; hop.current.position.y = -1.35 * k.current }
  })
  const ferd = (i: number, t: number) => (i / N + t * 0.075) % 1
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <mesh geometry={FRUMA} scale={[3.1, 2.15, 1.7]} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#9a88c0" transparent opacity={0.15} depthWrite={false} roughness={0.6} /></mesh>
    <mesh geometry={FRUMA} position={[1.75, 0.1, -0.15]} scale={0.98} renderOrder={4} raycast={() => null}><meshPhysicalMaterial ref={kj} color="#6a4a98" emissive="#c07828" emissiveIntensity={0} transparent opacity={0.6} depthWrite={false} roughness={0.5} /></mesh>
    <group ref={hop} position={[-0.35, 0, 0]}>{([[-0.42, 0.3, 0.46], [0.36, 0.4, 0.42], [0, -0.42, 0.5]] as P3[]).map(([x, y, r], i) => <mesh key={i} geometry={FRUMA} position={[x, y, 0]} scale={r} raycast={() => null}><Mott c={v ? '#5a6468' : APC} /></mesh>)}</group>
    <Agnir n={N} litur={CAT} ljos={0.15} f={(i, t, o) => {
      const u = ferd(i, t), y0 = 1.2 * (slembi(i, 2011) - 0.5), inn = v || k.current > 0.5
      if (inn) { const m = i % 3 === 0 && u > 0.7, w = i * 2.4 + t * 0.5; o.position.set(-2.6 + 4.35 * S(u, 0, 0.72), y0 * (1.3 - 0.8 * u) + 0.45 * Math.sin(Math.PI * Math.min(1, u * 1.4)), 0.4); if (m || u > 0.72) o.position.set(1.75 + 0.6 * Math.cos(w), 0.1 + 0.6 * Math.sin(w), 0.45); o.scale.setScalar(0.17 * Math.min(1, u * 10, (1 - u) * 14)) }
      else { if (u > 0.5) return false; o.position.set(-2.6 + 2.25 * S(u, 0, 0.46), y0 * (1 - 1.6 * u), 0.4); o.scale.setScalar(0.17 * Math.min(1, u * 14) * (1 - S(u, 0.44, 0.5))) }
    }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    {/* Brotin þegar próteinið er klippt sundur */}
    <Agnir n={N * 4} litur={CAT} ljos={0.1} r={0.05} f={(i, t, o) => { if (k.current > 0.5) return false; const u = ferd(i >> 2, t) - 0.46; if (u < 0 || u > 0.34) return false; const w = i * 1.9, r = 0.3 + 3.2 * u; o.position.set(-0.35 + Math.cos(w) * r, Math.sin(w) * r, 0.5); o.scale.setScalar(1 - u / 0.34) }} />
    <Merki position={[1.75, 1.45, 0]} texti="Kjarni" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'β-catenin safnast upp í kjarnanum' : 'APC-hópurinn eyðir β-catenin'} flokkur="fremst" />
  </Rammi>
}
export const Hoggin = Eintokin

/* ---------- Bandvefsæxli í vöðva ---------- */
const NF = 520, SPOL = Array.from({ length: NF }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / NF, h = i * 2.39996, r = Math.sqrt(1 - y * y), d = 0.35 + 0.65 * Math.cbrt(slembi(i, 2021)); return new THREE.Vector3(Math.cos(h) * r * d, y * d, Math.sin(h) * r * d) })
const VODVAR = Array.from({ length: 32 }, (_, i): [number, number] => [(Math.floor(i / 8) - 1.5) * 0.52 - 0.35, (i % 8 - 3.5) * 0.52 + (Math.floor(i / 8) % 2) * 0.26])
/** v 0: æxlið vex inn á milli vöðvaþráðanna. v 1: það stendur í stað eða minnkar. */
export function Desmoid({ v }: Senueigindi) {
  const t0 = useTimi(v), R = useRef(v ? 1.5 : 0.7), ut = useMemo(() => new THREE.Vector3(1, 0, 0), []), s = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { const m = v ? 1.5 - 0.55 * S(t0.current, 1, 6) : 0.7 + 0.95 * S(t0.current, 0.4, 6); R.current += (m - R.current) * Math.min(1, dt * 3) })
  return <Rammi y={0.35} snu={[0.2, -0.35, 0]}>
    <Agnir n={VODVAR.length * 12} litur="#a84a44" ljos={0.03} f={(i, t, o) => { const [z, y] = VODVAR[Math.floor(i / 12)], x = (i % 12 - 5.5) * 0.52, d = Math.hypot(x, y, z), p = 0.42 * S(R.current + 0.7 - d, 0, 0.9), l = Math.max(0.2, Math.hypot(y, z)); o.position.set(x, y + (y / l) * p, z + (z / l) * p + 0.012 * Math.sin(t + i)); o.rotation.z = Math.PI / 2; const g = 1 - 0.75 * S(R.current - d, 0, 0.5); if (g < 0.3) return false; o.scale.set(g, 1, g) }}><cylinderGeometry args={[0.2, 0.2, 0.535, 16]} /></Agnir>
    <Agnir n={NF} litur="#fff" ljos={0.04} lita={(i, c) => { c.set(DESM).multiplyScalar(0.7 + 0.45 * slembi(i, 2022)) }} f={(i, t, o) => { const p = SPOL[i], b = 1 + 0.28 * Math.sin(p.x * 5 + p.z * 3) * Math.sin(p.y * 6); o.position.copy(p).multiplyScalar(R.current * b); s.set(-p.y + 0.4 * Math.sin(p.z * 4), p.x, 0.5 * Math.sin(p.x * 5)).normalize(); o.quaternion.setFromUnitVectors(ut, s); const q = 0.75 + 0.35 * R.current + 0.03 * Math.sin(t * 1.5 + i); o.scale.set(0.34 * q, 0.085 * q, 0.085 * q) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    <Merki position={[-2.3, 2.3, 0]} texti="Vöðvi" flokkur="daufur" />
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Hættir að vaxa eða minnkar' : 'Vex inn í vöðvann'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Heilaæxlin ---------- */
export function Heilinn({ v }: Senueigindi) {
  const h = useNet('heili'), t0 = useTimi(v), ref = useRef<THREE.Mesh>(null)
  const p = useMemo(() => { const g = h[v ? 'ennisblad' : 'litliheili']; if (!g) return new THREE.Vector3(0, 7, 0); g.computeBoundingBox(); const c = g.boundingBox!.getCenter(new THREE.Vector3()); c.x = v ? c.x + 0.16 : 0; return c }, [h, v])
  useFrame(({ clock }) => { ref.current?.scale.setScalar(0.15 * S(t0.current, 0.2, 3) * (1 + 0.03 * Math.sin(clock.elapsedTime * 2)) + 0.001) })
  return <><Glerheili ljos={v ? {} : { litliheili: [0.3, '#8a70b0'] }}><mesh ref={ref} geometry={HNUDUR} position={p} renderOrder={20} raycast={() => null}><meshPhysicalMaterial color="#c04a48" transparent depthTest={false} roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh></Glerheili>
    <Undir k={v} texti={v ? 'Glíóblastóma í heilahveli' : 'Medulloblastoma í litla heila'} /></>
}

/* ---------- Aðgerðin ---------- */
const RISTLEID: P3[] = [[-1.75, -1.35, 0], [-1.85, -0.4, 0], [-1.75, 1.1, 0], [-1.3, 1.65, 0], [0, 1.35, 0.15], [1.3, 1.75, 0], [1.8, 1.15, -0.05], [1.85, -0.5, -0.05], [1.45, -1.3, 0], [0.75, -1.15, 0.15], [0.25, -1.65, 0], [0, -2.2, 0]]
const poki = (() => { const g = slanga(RISTLEID, 0.36, 260), p = g.attributes.position, n = g.attributes.normal, r = 17; for (let i = 0; i < p.count; i++) { const k = Math.floor(i / r), f = 0.09 * (Math.abs(Math.sin(k * 0.19)) ** 0.5 - 0.6); p.setXYZ(i, p.getX(i) + n.getX(i) * f, p.getY(i) + n.getY(i) * f, p.getZ(i) + n.getZ(i) * f) } g.computeVertexNormals(); return g })()
const smagirni = (endir: P3[]): P3[] => [[-0.6, 0.95, 0.2], [0.7, 0.9, 0.3], [1.15, 0.55, 0.1], [0.4, 0.4, 0.35], [-0.8, 0.5, 0.2], [-1.2, 0.1, 0.1], [-0.4, -0.05, 0.4], [0.7, 0, 0.25], [1.2, -0.35, 0.1], [0.3, -0.5, 0.35], [-0.6, -0.45, 0.3], ...endir]
const FYRIR = slanga(smagirni([[-1.1, -0.85, 0.15], [-1.7, -1, 0]]), 0.18, 260), EFTIR = slanga(smagirni([[-0.8, -0.95, 0.2], [-0.25, -1.35, 0.15], [0, -2.2, 0]]), 0.18, 260), ENDATHARMUR = slanga([[0, -1.9, 0], [0, -2.4, 0]], 0.3, 20)
export function Adgerdin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), r = useRef<THREE.Group>(null), a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null), e = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(() => { const q = k.current; if (r.current) { r.current.visible = q < 0.96; r.current.position.set(0, 1.6 * q * q, 1.2 * q) } if (e.current) e.current.opacity = 1 - q; if (a.current) a.current.visible = q < 0.6; if (b.current) b.current.visible = q >= 0.6 })
  const q = useMemo(() => new THREE.Vector3(), [])
  return <Rammi y={0.35} snu={[0.05, -0.2, 0]}>
    <group ref={r}><mesh geometry={poki} raycast={() => null}><meshPhysicalMaterial ref={e} color="#c07a6a" transparent roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
      <Agnir n={110} litur={SEPI} ljos={0.12} f={(i, _t, o) => { if (k.current > 0.7) return false; const p = poki.attributes.position, n = poki.attributes.normal, j = Math.floor(slembi(i, 2031) * p.count); if (n.getZ(j) < 0.1) return false; q.set(p.getX(j) + n.getX(j) * 0.02, p.getY(j) + n.getY(j) * 0.02, p.getZ(j) + n.getZ(j) * 0.02); o.position.copy(q); o.scale.setScalar((0.05 + 0.04 * slembi(i, 2032)) * (1 - k.current)) }}><primitive object={HNUDUR} attach="geometry" /></Agnir></group>
    <mesh ref={a} geometry={FYRIR} raycast={() => null}><Mott c="#d8a088" /></mesh><mesh ref={b} geometry={EFTIR} raycast={() => null}><Mott c="#d8a088" /></mesh>
    <mesh geometry={ENDATHARMUR} raycast={() => null}><Mott c="#b06a60" /></mesh>
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Ristillinn hefur verið tekinn' : 'Ristill með sepum'} flokkur="fremst" />
  </Rammi>
}

export const Aldurinn = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[50, 95][v]} lit={['#d89a6a', SEPI][v]} />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi rik v={v} nr={5} haed={-0.14} merki={['Heilt gen: 50% líkur', 'Breytt gen: 50% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={SEPI} merki="Einn í 7 til 30 svona hópum" />
