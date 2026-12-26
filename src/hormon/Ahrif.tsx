import { nu } from '../svid/hradi'
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { Agnir, Fruma } from '../svid/Agnir'
import { glerefni, mjuk, slembi, Slanga } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Sena } from './gogn'
import { SX, Taug, TAUG, TY } from '../fitan/Taug'

/** Styrkur hormónsins: 0 ekkert, 0,5 eðlilegt, 1 mjög mikið. Stikan breytir k og senan eltir með m. */
export const STYRKUR = { k: 0.5, m: 0.5 }
type S = { litur: string; p?: string }
type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp, TAU = Math.PI * 2
const lina = (a: P3, b: P3, u: number, o: THREE.Vector3) => o.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u))
export const useGler = (litur: string, s: number) => useMemo(() => glerefni(litur, s), [litur, s])

/** Háræð þvert yfir sviðið með rauðum blóðkornum. */
export function Aedabutur({ y, r = 0.75, l = 13, korn = 14 }: { y: number; r?: number; l?: number; korn?: number }) {
  const m = useGler('#ff5a5a', 0.9)
  return (
    <group position={[0, y, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={m} renderOrder={4}><cylinderGeometry args={[r, r, l, 40, 1, true]} /></mesh>
      <Agnir n={korn} litur="#c8262c" f={(i, t, o) => { const u = ((i + slembi(i) * 0.6) / korn + t * 0.05) % 1; o.position.set((u - 0.5) * l, (slembi(i, 1) - 0.5) * r, (slembi(i, 2) - 0.5) * r); o.rotation.set(t * 0.7 + i, i * 2, 0); const s = r * 0.42 * mjuk(0, 0.05, u) * (1 - mjuk(0.95, 1, u)); o.scale.set(s, s * 0.45, s) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    </group>
  )
}
/** Hormónið berst að frumunum og stoppar þar. */
export function Bodberar({ litur, til, fra = -3.2, n = 26 }: { litur: string; til: (i: number) => P3; fra?: number; n?: number }) {
  return <Agnir n={n} litur={litur} r={0.09} ljos={0.9} f={(i, t, o) => { const u = (slembi(i) + t * 0.16) % 1; if (slembi(i, 5) > STYRKUR.m * 1.05) return false; const e = til(i); lina([e[0] * 0.8 + (slembi(i, 1) - 0.5) * 2, fra, e[2] + (slembi(i, 2) - 0.5)], e, mjuk(0, 0.6, u), o.position); o.scale.setScalar(1 - mjuk(0.9, 1, u)) }} />
}

// Kirtill: blaðra úr frumum sem losar annað hormón.
function KirtillSena({ litur, p }: S) {
  const N = 16, hemur = p === 'hemur', ut = '#ffe27a', magn = () => (hemur ? 1 - STYRKUR.m : STYRKUR.m)
  const fr = useMemo(() => Array.from({ length: N }, (_, i): P3 => { const a = (i / N) * TAU; return [Math.cos(a) * 2.05, Math.sin(a) * 2.05 + 0.5, 0] }), [])
  return (
    <group position={[0.4, 0, 0]}>
      {fr.map((s, i) => <Fruma key={i} stad={s} r={[0.5, 0.42, 0.5]} litur={hemur ? '#a5486c' : '#b8563f'} gegn={0.72} kjarni="#5b2a6e" f={(g, t) => { g.rotation.z = (i / N) * TAU; g.scale.setScalar(0.82 + magn() * 0.38 + 0.02 * Math.sin(t * 2)) }} />)}
      <Agnir n={90} litur={ut} r={0.075} ljos={0.6} f={(i, t, o) => { const d = 1.4 * Math.sqrt(slembi(i, 1)), a = i * 2.4 + t * 0.1; o.position.set(Math.cos(a) * d, 0.5 + Math.sin(a) * d, (slembi(i, 2) - 0.5) * 0.8); return i < 14 + magn() * 76 }} />
      <Agnir n={110} litur={ut} r={0.085} ljos={0.8} f={(i, t, o) => { const u = (slembi(i, 4) + t * 0.12) % 1, a = fr[i % N]; if (slembi(i, 6) > magn() * 1.05) return false; lina([a[0] * 1.1, (a[1] - 0.5) * 1.1 + 0.5, 0.3], [a[0] * 1.4 + 0.3, -2.9, 0], mjuk(0, 0.4, u), o.position); if (u >= 0.4) o.position.x += (u - 0.4) * 9 }} />
      <Bodberar litur={litur} til={(i) => { const a = fr[(i * 5) % N]; return [a[0] * 1.24, (a[1] - 0.5) * 1.24 + 0.5, 0.35] }} />
      <Aedabutur y={-2.9} r={0.55} />
      <Merki position={[1.1, 3.2, 0]} hlid={20} texti="Kirtilfrumur" flokkur="daufur" /><Merki position={[-3.4, -2.05, 0]} texti="Háræð" flokkur="daufur" />
    </group>
  )
}

const PIP: Record<string, { a: string; b?: string; ta: string; tb?: string; inn: (k: number) => number; vegg: string }> = {
  vatn: { a: '#49c6ff', ta: 'Vatn', inn: (k) => 0.04 + 0.92 * k, vegg: 'Safnrás í nýra' },
  natrium: { a: '#ffb347', b: '#b07bff', ta: 'Natríum', tb: 'Kalíum', inn: (k) => 0.15 + 0.8 * k, vegg: 'Safnrás í nýra' },
  kalk: { a: '#ffe9c4', b: '#8ee06a', ta: 'Kalk', tb: 'Fosfat', inn: (k) => 0.15 + 0.8 * k, vegg: 'Nýrapípla' },
  anp: { a: '#49c6ff', b: '#ffb347', ta: 'Vatn', tb: 'Natríum', inn: (k) => 0.9 - 0.75 * k, vegg: 'Nýrapípla' },
  tharmur: { a: '#ffe9c4', ta: 'Kalk', inn: (k) => 0.05 + 0.85 * k, vegg: 'Smáþarmar' },
}
// Vökvi rennur um pípu og efni fara um vegginn yfir í blóðið. Glasið sýnir það sem eftir er.
function Pipla({ litur, p = 'vatn' }: S) {
  const g = PIP[p], tharmur = p === 'tharmur', veggur = useGler(tharmur ? '#ff9a6a' : '#ffc08a', 0.8), glas = useGler('#cfe6ff', 0.8), vokvi = useRef<THREE.Mesh>(null)
  const inn = () => g.inn(STYRKUR.m)
  useFrame(() => { const h = 0.12 + 1.75 * (1 - (p === 'kalk' ? 0.5 : p === 'natrium' ? 0.25 + 0.5 * STYRKUR.m : inn())); if (vokvi.current) { vokvi.current.scale.y = h; vokvi.current.position.y = -2.95 + h / 2 } })
  const ferd = (i: number, t: number, o: THREE.Object3D, hlutfall: number) => {
    const u = (slembi(i) + t * 0.075) % 1, x0 = -5 + slembi(i, 4) * 6.4, ux = (x0 + 5.6) / 11.2, y = 1.3 + (slembi(i, 1) - 0.5), z = slembi(i, 2) - 0.5
    if (slembi(i, 3) >= hlutfall || u < ux * 0.6) {
      const x = -5.6 + (u / 0.6) * 11.2
      if (x <= 3.9) { o.position.set(x, y, z); return true }
      if (tharmur) return false
      const f = Math.min(1, (x - 3.9) / 6.5); o.position.set(4.35 + (slembi(i, 6) - 0.5) * 0.3, lerp(y, -2.8 + slembi(i, 7) * 0.4, f * f), z * 0.3); o.scale.setScalar(1 - mjuk(0.9, 1, f)); return true
    }
    const v = (u - ux * 0.6) / (1 - ux * 0.6), yf = mjuk(0, 0.45, v)
    o.position.set(x0 + v * 1.2 - Math.max(0, v - 0.45) * 6, lerp(y, -1.4 + (slembi(i, 8) - 0.5) * 0.6, yf), z * (1 - yf * 0.4)); o.scale.setScalar(1 - mjuk(0.9, 1, v)); return true
  }
  return (
    <group position={[0.3, 0.3, 0]}>
      <mesh position={[-0.8, 1.3, 0]} rotation={[0, 0, Math.PI / 2]} material={veggur} renderOrder={4}><cylinderGeometry args={[0.95, 0.95, 9.6, 48, 1, true]} /></mesh>
      {Array.from({ length: 11 }, (_, i) => <Fruma key={i} stad={[-5.1 + i * 0.86, 0.12, 0]} r={[0.42, 0.26, 0.8]} litur={tharmur ? '#c8613e' : '#b8704a'} gegn={0.85} kjarni="#5b2a6e" />)}
      <Agnir n={11} litur="#4f8fe8" f={(i, _t, o) => { o.position.set(-5.1 + i * 0.86, 0.36, 0.55); const k = inn(); o.scale.set(0.2 + k * 0.6, 1, 0.2 + k * 0.6) }}><torusGeometry args={[0.2, 0.07, 10, 20]} /></Agnir>
      <Agnir n={170} litur={g.a} r={0.085} ljos={0.4} f={(i, t, o) => ferd(i, t, o, inn())} />
      {g.b && <Agnir n={70} litur={g.b} r={0.08} ljos={0.4} f={(i, t, o) => {
        if (p !== 'natrium') return ferd(i + 300, t, o, p === 'kalk' ? 0.85 - 0.75 * STYRKUR.m : inn())
        if (slembi(i, 6) > 0.05 + 0.9 * STYRKUR.m) return false
        const u = (slembi(i, 9) + t * 0.09) % 1, x0 = -4.6 + slembi(i, 4) * 6
        o.position.set(x0 + mjuk(0.5, 1, u) * (4 - x0), lerp(-1.4, 1.2, mjuk(0.1, 0.5, u)), 0.4); o.scale.setScalar(mjuk(0, 0.08, u) * (1 - mjuk(0.92, 1, u)))
      }} />}
      <Bodberar litur={litur} n={22} fra={-1.4} til={(i) => [-5.1 + (i % 11) * 0.86, -0.22, 0.5]} />
      <Aedabutur y={-1.4} r={0.7} />
      {!tharmur && <><mesh position={[4.35, -1.95, 0]} material={glas} renderOrder={5}><cylinderGeometry args={[0.7, 0.62, 2, 36, 1, true]} /></mesh><mesh ref={vokvi} position={[4.35, -2.5, 0]}><cylinderGeometry args={[0.6, 0.6, 1, 32]} /><meshPhysicalMaterial color="#e8c14a" roughness={0.2} transparent opacity={0.85} /></mesh><Merki position={[4.35, -3.3, 0]} texti="Þvag" flokkur="daufur" /></>}
      <Merki position={[-3, 2.65, 0]} texti={g.vegg} /><Merki position={[-3, -2.5, 0]} texti="Blóð" flokkur="daufur" />
      <Merki position={[1, 2.65, 0]} texti={g.ta} flokkur="efni" breyta={(e) => { e.style.setProperty('--c', g.a) }} />{g.b && <Merki position={[2.7, 2.65, 0]} texti={g.tb!} flokkur="efni" breyta={(e) => { e.style.setProperty('--c', g.b!) }} />}
    </group>
  )
}

// Beinátfrumur éta sig niður í beinið og losa kalk.
function Beinsena({ litur, p }: S) {
  const virkni = () => (p === 'kalsitonin' ? 1 - 0.95 * STYRKUR.m : 0.08 + 0.92 * STYRKUR.m)
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(11, 4.4, 110, 44); g.rotateX(-Math.PI / 2); return g }, []), ny = useRef(0)
  const holur = useMemo(() => [-3.6, -1.3, 1.1, 3.4].map((x, i) => ({ x, z: i % 2 ? 0.5 : -0.4, d: 0 })), [])
  const fjoldi = () => 1 + virkni() * 3.2
  useFrame((_, dt) => {
    const v = virkni(), P = geo.attributes.position
    holur.forEach((h, i) => { h.d += ((i < fjoldi() ? 0.25 + v * 0.95 : 0.12) - h.d) * Math.min(1, dt * 1.2) })
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); let y = 0.08 * Math.sin(x * 2.1) * Math.cos(z * 2.7) + 0.04 * Math.sin(x * 6 + z * 5); for (const h of holur) y -= h.d * Math.exp(-((x - h.x) ** 2 + (z - h.z) ** 2) / 0.75); P.setY(i, y) }
    P.needsUpdate = true; if (++ny.current % 3 === 1) geo.computeVertexNormals()
  })
  return (
    <group position={[0.4, -0.9, 0]} rotation={[0.35, 0, 0]}>
      <mesh geometry={geo}><meshPhysicalMaterial color="#d9bf94" roughness={0.75} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -1.35, 0]}><boxGeometry args={[11, 0.7, 4.4]} /><meshPhysicalMaterial color="#a88a62" roughness={0.9} envMapIntensity={0.3} /></mesh>
      {holur.map((h, i) => <Fruma key={i} stad={[h.x, 0.2, h.z]} r={[0.95, 0.5, 0.8]} litur="#8a4fc4" gegn={0.85} kjarni="#3a1a66" f={(g, t) => { const m = i < fjoldi() ? 0.85 + 0.15 * virkni() : 0.001; g.scale.setScalar(lerp(g.scale.x, m, 0.06)); g.position.set(h.x + 0.08 * Math.sin(t * 1.7), 0.45 - h.d * 0.75 + 0.04 * Math.sin(t * 3), h.z) }} />)}
      <Agnir n={120} litur="#fff0c8" r={0.075} ljos={0.7} f={(i, t, o) => { if (slembi(i, 3) > virkni()) return false; const u = (slembi(i) + t * 0.1) % 1, h = holur[i % 4]; lina([h.x + (slembi(i, 1) - 0.5) * 1.2, -0.5, h.z + 0.6], [h.x + 1.5 + slembi(i, 2), 2.8, 0], mjuk(0, 0.6, u), o.position); o.position.x += Math.max(0, u - 0.55) * 6; o.scale.setScalar(1 - mjuk(0.9, 1, u)) }} />
      <Bodberar litur={litur} fra={2.8} til={(i) => { const h = holur[i % 4]; return [h.x + Math.cos(i) * 0.7, 0.75, h.z + Math.sin(i) * 0.5] }} />
      <Aedabutur y={2.8} r={0.55} />
      <Merki position={[-3.6, 1.35, 0]} texti="Beinátfruma" /><Merki position={[4.4, -0.6, 1.8]} texti="Bein" flokkur="daufur" /><Merki position={[2.6, 1.7, 0]} texti="Kalk" flokkur="efni" breyta={(e) => { e.style.setProperty('--c', '#fff0c8') }} />
    </group>
  )
}

// Leggur beins með vaxtarlínum.
function Voxtur({ litur, p }: S) {
  const barn = p === 'barn', s = useRef({ l: 1.3, th: 1 }), leggur = useRef<THREE.Mesh>(null), efri = useRef<THREE.Group>(null), nedri = useRef<THREE.Group>(null)
  useEffect(() => { s.current = { l: barn ? 1.3 : 2.4, th: 1 } }, [barn])
  useFrame((_, dt) => {
    const x = s.current, k = STYRKUR.m
    x.l += ((barn ? 1.15 + k * 2 : 2.4) - x.l) * Math.min(1, dt * 0.9); x.th += ((barn ? 1 : 0.95 + 0.75 * mjuk(0.5, 1, k)) - x.th) * Math.min(1, dt * 0.9)
    leggur.current?.scale.set(x.th, x.l, x.th); efri.current?.position.setY(x.l); nedri.current?.position.setY(-x.l)
    for (const e of [efri.current, nedri.current]) e?.scale.set(x.th, 1, x.th)
  })
  const endi = (s: 1 | -1) => (
    <group ref={s > 0 ? efri : nedri}>
      <mesh position={[0, s * 0.1, 0]}><cylinderGeometry args={[0.56, 0.5, 0.2, 40]} /><meshPhysicalMaterial color={barn ? '#4fb6dc' : '#d9bf94'} emissive={barn ? '#2a8fc0' : '#000'} emissiveIntensity={0.35} roughness={0.35} envMapIntensity={0.3} /></mesh>
      {[-0.32, 0.32].map((x) => <mesh key={x} position={[x, s * 0.52, 0]} scale={[0.52, 0.4, 0.55]}><sphereGeometry args={[1, 36, 24]} /><meshPhysicalMaterial color="#d9bf94" roughness={0.6} envMapIntensity={0.3} /></mesh>)}
    </group>
  )
  return (
    <group position={[0.4, 0, 0]}>
      <mesh ref={leggur}><cylinderGeometry args={[0.42, 0.42, 2, 40, 8]} /><meshPhysicalMaterial color="#d9bf94" roughness={0.65} envMapIntensity={0.3} /></mesh>
      {endi(1)}{endi(-1)}
      <Bodberar litur={litur} fra={-3.8} n={34} til={(i) => [Math.cos(i * 2.4) * 0.62, (i % 2 ? 1 : -1) * s.current.l + (slembi(i) - 0.5) * 0.4, Math.sin(i * 2.4) * 0.62]} />
      <Merki position={[0.55, 0, 0]} hlid={20} texti="Leggur" flokkur="daufur" /><Merki position={[0.7, barn ? 2.1 : 2.5, 0]} hlid={20} texti={barn ? 'Vaxtarlína úr brjóski' : 'Lokuð vaxtarlína'} flokkur={barn ? '' : 'daufur'} />
    </group>
  )
}

// Slagæðlingur með sléttum vöðva.
function Aed({ litur, p }: S) {
  const r = () => (p === 'threngir' ? lerp(1.55, 0.62, STYRKUR.m) : lerp(0.75, 1.6, STYRKUR.m)), sl = useMemo(() => new Slanga(60, 40), []), gl = useGler('#ff7a6a', 1)
  useFrame(() => { for (let i = 0; i < 60; i++) { sl.p[i * 3] = -6 + (i / 59) * 12; sl.p[i * 3 + 1] = 0; sl.p[i * 3 + 2] = 0 } sl.uppfaera(r()) })
  return (
    <group position={[0.4, 0, 0]}>
      <mesh geometry={sl.geo} material={gl} frustumCulled={false} renderOrder={4} />
      <Agnir n={15} litur="#b8443c" ljos={0.1} f={(i, t, o) => { o.position.x = -5.4 + i * 0.77; o.rotation.set(Math.sin(t + i) * 0.02, Math.PI / 2, 0); o.scale.set(r() + 0.12, r() + 0.12, 1.2 + (1.6 - r()) * 0.7) }}><torusGeometry args={[1, 0.11, 14, 48, Math.PI * 1.55]} /></Agnir>
      <Agnir n={70} litur="#c8262c" f={(i, t, o) => { const R = r(), u = (slembi(i) + (t * 0.05) / 1) % 1, a = slembi(i, 1) * TAU, d = Math.sqrt(slembi(i, 2)) * Math.max(0.05, R - 0.3); if (i > 14 + R * 34) return false; o.position.set(-6 + u * 12, Math.cos(a) * d, Math.sin(a) * d); o.rotation.set(t + i, i, 0); o.scale.set(0.27, 0.13, 0.27) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
      <Bodberar litur={litur} n={36} til={(i) => { const a = i * 2.4; return [-5.4 + (i % 15) * 0.77, Math.cos(a) * (r() + 0.22), Math.sin(a) * (r() + 0.22)] }} />
      <Merki position={[-2.4, 2.15, 0]} texti="Sléttur vöðvi í æðavegg" flokkur="daufur" />
    </group>
  )
}

// Kirtilblaðra í brjósti.
function Mjolk({ litur, p }: S) {
  const magn = useRef(0.4), prl = p === 'prl', bl = useRef<THREE.Mesh>(null), g = useRef<THREE.Group>(null), gangur = useGler('#ff9ccf', 0.9)
  useFrame(({ clock }, dt) => {
    const k = STYRKUR.m, mark = prl ? k : lerp(0.95, 0.25, mjuk(0.15, 0.8, k)); magn.current += (mark - magn.current) * Math.min(1, dt * 1.3)
    bl.current?.scale.setScalar(0.25 + 1.15 * magn.current); g.current?.scale.setScalar(1 - (prl ? 0 : k * 0.12 * (0.5 + 0.5 * Math.sin(clock.elapsedTime * 2.6))))
  })
  const fr = useMemo(() => Array.from({ length: 40 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 40, s = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * s, y, Math.sin(a) * s).multiplyScalar(2) }).filter((v) => v.y > -1.55 && v.z < 1.1), [])
  return (
    <group position={[0.4, 0.7, 0]}>
      <group ref={g}>
        {fr.map((v, i) => <Fruma key={i} stad={v.toArray()} r={0.5} litur="#cf7488" kjarni="#7a3a80" />)}
        {!prl && [0, 1, 2, 3].map((i) => <mesh key={i} rotation={[i * 0.8, i * 0.9, 0.3]}><torusGeometry args={[2.5, 0.07, 10, 80]} /><meshPhysicalMaterial color="#c73a52" /></mesh>)}
        <mesh ref={bl}><sphereGeometry args={[1, 40, 28]} /><meshPhysicalMaterial color="#efe4cf" roughness={0.3} clearcoat={1} envMapIntensity={0.4} /></mesh>
      </group>
      <Agnir n={60} litur="#efe4cf" r={0.13} ljos={0.15} f={(i, t, o) => { if (slembi(i, 2) > (prl ? 0 : STYRKUR.m) * 1.1 - 0.08) return false; const u = (slembi(i) + t * 0.22) % 1; o.position.set((slembi(i, 3) - 0.5) * 0.35, -1 - u * 3.4, (slembi(i, 4) - 0.5) * 0.35) }} />
      {prl && <Agnir n={90} litur="#efe4cf" r={0.09} ljos={0.15} f={(i, t, o) => { if (slembi(i, 2) > STYRKUR.m) return false; const u = (slembi(i) + t * 0.18) % 1; o.position.copy(fr[i % fr.length]).multiplyScalar(lerp(0.85, 0.25, u)) }} />}
      <mesh position={[0, -3.2, 0]} material={gangur} renderOrder={4}><cylinderGeometry args={[0.42, 0.34, 2.6, 32, 1, true]} /></mesh>
      <Bodberar litur={litur} fra={-3.6} til={(i) => { const v = fr[(i * 7) % fr.length]; return [v.x * 1.28, v.y * 1.28, v.z * 1.28] }} />
      <Merki position={[1.9, 1.9, 0]} hlid={16} texti="Kirtilfrumur" flokkur="daufur" /><Merki position={[0, 0, 1.4]} texti="Mjólk" flokkur="daufur" /><Merki position={[0.4, -3.4, 0]} hlid={16} texti="Mjólkurgangur" flokkur="daufur" />
    </group>
  )
}

// Leg: samdrættir (oxýtósín) eða leghálsinn víkkar (relaxín).
const samdr = (t: number) => STYRKUR.m * 0.3 * Math.max(0, Math.sin(t * 2)) ** 2
function Legsena({ litur, p }: S) {
  const h = useRef<THREE.Mesh>(null), t = useRef(0), relaxin = p === 'relaxin', efni = useGler('#ff6f92', 1.25)
  const geo = useMemo(() => new THREE.LatheGeometry([[0.42, -2.6], [0.5, -2.1], [0.62, -1.6], [1.1, -0.9], [1.75, 0], [2, 1], [1.75, 1.9], [1.05, 2.5], [0.01, 2.7]].map(([x, y]) => new THREE.Vector2(x, y)), 72), [])
  const b = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo])
  useFrame((_, dt) => {
    t.current += dt * (relaxin ? 0.5 : 0.35 + STYRKUR.m * 1.5)
    const sl = relaxin ? 0.03 : samdr(t.current), P = geo.attributes.position, v = relaxin ? STYRKUR.m * 1.1 : 0
    for (let i = 0; i < P.count; i++) { const y = b[i * 3 + 1], q = (1 - sl * (0.7 + 0.3 * Math.sin(y * 2 - t.current * 4)) * mjuk(-1.8, 0.5, y)) * (1 + v * (1 - mjuk(-2.2, -0.9, y))); P.setXYZ(i, b[i * 3] * q, y * (1 - sl * 0.35), b[i * 3 + 2] * q) }
    P.needsUpdate = true; geo.computeVertexNormals(); h.current?.scale.setScalar(1 - sl * 0.35)
  })
  return (
    <group position={[0.4, 0.2, 0]}>
      <mesh geometry={geo} material={efni} renderOrder={4} />
      {!relaxin && Array.from({ length: 7 }, (_, i) => <VodvaBand key={i} y={-0.9 + i * 0.5} r={[1.1, 1.5, 1.82, 1.97, 1.98, 1.85, 1.5][i]} t={t} />)}
      <mesh ref={h} position={[0, 0.7, 0]}><sphereGeometry args={[1.05, 40, 28]} /><meshPhysicalMaterial color="#d99a80" roughness={0.5} emissive="#a0503a" emissiveIntensity={0.12} envMapIntensity={0.3} /></mesh>
      <Bodberar litur={litur} fra={-3.8} n={36} til={(i) => { const a = i * 2.4; return [Math.cos(a) * 1.95, -0.6 + (i % 9) * 0.32, Math.sin(a) * 1.95] }} />
      <Merki position={[1.95, 1.3, 0]} hlid={18} texti="Legvöðvi" flokkur={relaxin ? 'daufur' : ''} /><Merki position={[0.6, -2.4, 0]} hlid={18} texti="Legháls" flokkur={relaxin ? '' : 'daufur'} /><Merki position={[0, 0.7, 1.05]} texti="Fóstur" flokkur="daufur" />
    </group>
  )
}
function VodvaBand({ y, r, t }: { y: number; r: number; t: React.RefObject<number> }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(() => { const sl = samdr(t.current), b = r * (1 - sl * (0.7 + 0.3 * Math.sin(y * 2 - t.current * 4)) * mjuk(-1.8, 0.5, y)); m.current?.scale.set(b, b, 1 + sl * 4); m.current?.position.setY(y * (1 - sl * 0.35)) })
  return <mesh ref={m} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.02, 0.045, 10, 80]} /><meshPhysicalMaterial color="#d43a5c" roughness={0.4} /></mesh>
}

// Sortufruma gefur melanínkorn til húðfrumna.
function Litfruma({ litur }: S) {
  const NX = 9, NY = 4, A = useMemo(() => new THREE.Color('#e0a582'), []), B = useMemo(() => new THREE.Color('#5a2e1c'), []), X = [-1.5, -0.8, 0, 0.8, 1.5]
  const armar = useMemo(() => X.map((x) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, -1.9, 0.4), new THREE.Vector3(x * 0.7, -1, 0.7), new THREE.Vector3(x * 1.5, 0.3 + (x ? 0 : 0.7), 0.75)]), 24, 0.09, 10)), [])
  return (
    <group position={[0.4, 0.4, 0]} rotation={[0.15, -0.2, 0]}>
      <Agnir n={NX * NY * 2} litur="#fff" lita={(i, l) => { l.copy(A).lerp(B, mjuk(0.35, 1, STYRKUR.m) * (0.75 + 0.25 * slembi(i))) }} f={(i, t, o) => { const y = Math.floor(i / NX) % NY, z = Math.floor(i / (NX * NY)); o.position.set(((i % NX) - 4) * 1.12 + (y % 2) * 0.5, y * 0.86 - 0.4, -z * 0.9 + Math.sin(t + i) * 0.02); o.scale.set(0.54, 0.4 - y * 0.05, 0.44) }}><sphereGeometry args={[1, 26, 18]} /></Agnir>
      <Fruma stad={[0, -1.9, 0.3]} r={[0.75, 0.5, 0.5]} litur="#7a4a9a" kjarni="#2a1238" />
      {armar.map((g, i) => <mesh key={i} geometry={g}><meshPhysicalMaterial color="#7a4a9a" roughness={0.4} envMapIntensity={0.3} /></mesh>)}
      <Agnir n={90} litur="#3a1a0e" r={0.075} ljos={0.05} f={(i, t, o) => { if (slembi(i, 3) > 0.12 + STYRKUR.m * 0.9) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set(X[i % 5] * 1.55 * u, lerp(-1.9, 0.6, u) + (slembi(i, 1) - 0.5) * 0.1, 0.62 + 0.3 * Math.sin(u * 3)) }} />
      <Bodberar litur={litur} fra={-4} til={(i) => [(slembi(i) - 0.5) * 1.3, -2.35, 0.5]} />
      <Merki position={[0.8, -2, 0.4]} hlid={16} texti="Sortufruma" /><Merki position={[3.6, 2.75, 0]} texti="Húðfrumur" flokkur="daufur" />
    </group>
  )
}

// Hvatberi notar súrefni og glúkósa.
function Bruni({ litur }: S) {
  const v = useRef(0), ut = useGler('#ff9a5a', 1.2), him = useGler('#ff8fa8', 0.7)
  const felling = useMemo(() => Array.from({ length: 7 }, (_, i) => { const s = i % 2 ? 1 : -1, x = -1.8 + i * 0.6; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x, s * 0.95, 0), new THREE.Vector3(x + 0.05, s * 0.2, 0.1), new THREE.Vector3(x + 0.02, -s * 0.45, 0)]), 20, 0.12, 12) }), [])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c4562a', emissive: '#ff5a1c', emissiveIntensity: 0.2, roughness: 0.4, envMapIntensity: 0.3 }), [])
  useFrame((_, dt) => { v.current += dt * (0.25 + STYRKUR.m * 1.6); m.emissiveIntensity = 0.1 + STYRKUR.m * 1.3 + Math.sin(v.current * 5) * 0.08 * STYRKUR.m })
  const flaedi = (i: number, o: THREE.Object3D, y: number) => { const u = (slembi(i) + v.current * 0.11) % 1; o.position.set(-5.5 + u * 5, y * (1 - u) + (slembi(i, 1) - 0.5) * 0.8, (slembi(i, 2) - 0.5) * 0.9 + 0.3); o.scale.setScalar(1 - mjuk(0.85, 1, u)) }
  return (
    <group position={[0.4, 0, 0]}>
      <mesh scale={[4.6, 3, 2.4]} material={him} renderOrder={5}><sphereGeometry args={[1, 64, 40]} /></mesh>
      <mesh scale={[2.6, 1.25, 1.15]} material={ut} renderOrder={4}><sphereGeometry args={[1, 48, 32]} /></mesh>
      {felling.map((g, i) => <mesh key={i} geometry={g} material={m} />)}
      <Agnir n={26} litur="#ff4038" r={0.12} f={(i, _t, o) => flaedi(i, o, 1.6)} /><Agnir n={22} litur="#7fe0b0" f={(i, _t, o) => flaedi(i + 50, o, -1.6)}><octahedronGeometry args={[0.17]} /></Agnir>
      <Agnir n={44} litur="#ffe45a" r={0.12} ljos={1.1} f={(i, _t, o) => { const u = (slembi(i, 4) + v.current * 0.13) % 1; o.position.set(1 + u * 4.4, (slembi(i, 5) - 0.5) * u * 3.5, 0.3); o.scale.setScalar(1 - mjuk(0.85, 1, u)) }} />
      <Bodberar litur={litur} til={(i) => [Math.cos(i * 2.4) * 1.2, Math.sin(i * 2.4) * 0.9 - 0.3, 1]} n={18} />
      <Merki position={[-4.4, 2.1, 0]} texti="Súrefni" flokkur="daufur" /><Merki position={[-4.4, -2.1, 0]} texti="Glúkósi" flokkur="daufur" /><Merki position={[4.4, 0.2, 0]} texti="ATP og hiti" /><Merki position={[0, 1.6, 0]} texti="Hvatberi" flokkur="daufur" />
    </group>
  )
}

// Glúkósi inn í vöðvafrumu eða út úr lifrarfrumu.
function Glukosi({ litur, p }: S) {
  const inn = p === 'insulin', nys = p === 'nysmida', birgdir = useRef(0.5), him = useGler(inn ? '#ff7a7a' : '#d47a4a', 0.95), hlid = [-3, -1.5, 0, 1.5, 3]
  useFrame((_, dt) => { birgdir.current += ((inn ? 0.08 + STYRKUR.m * 0.92 : nys ? 0.55 : 1 - STYRKUR.m * 0.92) - birgdir.current) * Math.min(1, dt * 0.8) })
  return (
    <group position={[0.4, 0, 0]}>
      <mesh position={[0, 1, 0]} scale={[4.6, 2, 1.8]} material={him} renderOrder={4}><sphereGeometry args={[1, 64, 40]} /></mesh>
      <mesh position={[-2.4, 1.4, -0.4]}><sphereGeometry args={[0.62, 32, 24]} /><meshPhysicalMaterial color="#6a3a9a" roughness={0.5} envMapIntensity={0.3} /></mesh>
      <Agnir n={110} litur="#4fd49a" ljos={0.15} f={(i, _t, o) => { if (i > birgdir.current * 110) return false; const a = (i % 5) * 1.257 + Math.floor(i / 25) * 0.5, d = 0.2 + Math.floor(i / 5) * 0.055; o.position.set(1.2 + Math.cos(a + d * 1.4) * d * 1.3, 1.2 + Math.sin(a + d * 1.4) * d, (slembi(i) - 0.5) * 0.7); o.rotation.set(i, i * 2, 0) }}><octahedronGeometry args={[0.15]} /></Agnir>
      {hlid.map((x) => <Hlid key={x} x={x} opin={() => (inn ? mjuk(0.05, 0.6, STYRKUR.m) : 0.25 + STYRKUR.m * 0.75)} />)}
      <Agnir n={130} litur="#7fe0b0" ljos={0.5} f={(i, t, o) => {
        const fl = 0.05 + STYRKUR.m * 0.95, u = (slembi(i) + t * 0.09) % 1, x0 = hlid[i % 5], y0 = -2.5 + (slembi(i, 1) - 0.5) * 0.8, geymsla: P3 = [1.2 + (slembi(i, 5) - 0.5), 1.1, 0]
        o.rotation.set(t + i, i, 0)
        if (inn && slembi(i, 3) > fl) { o.position.set(-6 + ((slembi(i, 4) + t * 0.05) % 1) * 12, y0, (slembi(i, 2) - 0.5) * 0.7); return slembi(i, 6) < 1.05 - STYRKUR.m * 0.75 }
        if (slembi(i, 3) > fl) return false
        if (inn) { if (u < 0.4) o.position.set(lerp(x0 - 2, x0, u / 0.4), lerp(y0, -1.35, mjuk(0.15, 0.4, u)), 0); else lina([x0, -1.35, 0], geymsla, mjuk(0.4, 1, u), o.position) }
        else if (u < 0.55) lina(geymsla, [x0, -1, 0], mjuk(0, 0.5, u), o.position)
        else o.position.set(x0 + (u - 0.55) * 8, lerp(-1, y0, mjuk(0.5, 0.75, u)), 0)
        o.scale.setScalar(mjuk(0, 0.06, u) * (1 - mjuk(0.92, 1, u)))
      }}><octahedronGeometry args={[0.16]} /></Agnir>
      {nys && <Agnir n={40} litur="#c79bff" r={0.11} f={(i, t, o) => { if (slembi(i, 3) > STYRKUR.m) return false; const u = (slembi(i) + t * 0.12) % 1; lina([-5.6, 2.6 - slembi(i, 2) * 2, 0], [1.1, 1.1, 0], u, o.position); o.scale.setScalar(1 - mjuk(0.9, 1, u)) }} />}
      <Bodberar litur={litur} fra={-2.5} n={24} til={(i) => { const x = -3.7 + (i % 6) * 1.5; return [x, -0.95 + Math.abs(x) * 0.14, 0.9] }} />
      <Aedabutur y={-2.5} r={0.7} />
      <Merki position={[1.2, 2.45, 0]} texti="Glýkógen" flokkur="daufur" /><Merki position={[-3, -3.5, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[-2.6, 3, 0]} texti={inn ? 'Vöðvafruma' : 'Lifrarfruma'} />{nys && <Merki position={[-4.4, 1.6, 0]} texti="Amínósýrur" flokkur="daufur" />}
    </group>
  )
}
function Hlid({ x, opin }: { x: number; opin: () => number }) {
  const a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null)
  useFrame(() => { const k = opin() * 0.17; a.current?.position.setX(-0.14 - k); b.current?.position.setX(0.14 + k) })
  return <group position={[x, -0.95 + Math.abs(x) * 0.17, 0]}>{[a, b].map((r, i) => <mesh key={i} ref={r}><capsuleGeometry args={[0.13, 0.42, 8, 16]} /><meshPhysicalMaterial color="#4f8fe8" emissive="#2a5fd0" emissiveIntensity={0.3} roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>)}</group>
}

export function geoUr(u: string, n: string) {
  const { scene } = useLikanskra(u)
  return useMemo(() => { const r: Record<string, THREE.BufferGeometry> = {}, m: Record<string, THREE.Vector3> = {}; scene.traverse((o) => { if (n.split(' ').includes(o.name)) { const g = (o as THREE.Mesh).geometry; g.computeBoundingBox(); r[o.name] = g; m[o.name] = g.boundingBox!.getCenter(new THREE.Vector3()) } }); return { g: r, mid: m } }, [scene, n])
}
// Sól og tungl yfir heilakönglinum.
function Klukkusena({ litur }: S) {
  const sol = useRef<THREE.Group>(null), h = useRef<THREE.MeshPhysicalMaterial>(null), { g, mid } = geoUr('./models/likami.glb', 'heilakongull')
  const m = useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec3 q;void main(){q=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float k;varying vec3 q;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float y=q.y*.5+.5;vec3 d=mix(vec3(.42,.3,.24),vec3(.12,.26,.5),y),n=mix(vec3(.05,.03,.1),vec3(.01,.01,.04),y);float st=step(.998,h(floor(q*70.)))*k;gl_FragColor=vec4(mix(d,n,k)+st*.6,1.);\n#include <colorspace_fragment>\n}' }), [])
  useFrame(() => { m.uniforms.k.value = mjuk(0.3, 0.75, STYRKUR.m); sol.current?.rotation.set(0, 0, 1.2 - STYRKUR.m * Math.PI); if (h.current) h.current.emissiveIntensity = 0.1 + STYRKUR.m * 0.8 })
  return (
    <group position={[0.4, 0, 0]}>
      <mesh material={m} renderOrder={-1}><sphereGeometry args={[40, 48, 32]} /></mesh>
      <group ref={sol} position={[0, -1.4, -4]}>
        <mesh position={[5.2, 0, 0]}><sphereGeometry args={[0.8, 40, 28]} /><meshBasicMaterial color={[2.2, 1.6, 0.8]} toneMapped={false} /></mesh>
        <mesh position={[-5.2, 0, 0]}><sphereGeometry args={[0.6, 40, 28]} /><meshStandardMaterial color="#c4ccec" emissive="#aab8ff" emissiveIntensity={0.4} roughness={0.9} /></mesh>
      </group>
      <group scale={16} position={[0, -0.8, 0]}><mesh geometry={g.heilakongull} position={mid.heilakongull.clone().negate()}><meshPhysicalMaterial ref={h} color={litur} emissive={litur} roughness={0.4} clearcoat={0.5} envMapIntensity={0.3} /></mesh></group>
      <Agnir n={170} litur={litur} r={0.08} ljos={1} f={(i, t, o) => { if (slembi(i, 3) > STYRKUR.m * 1.05 - 0.04) return false; const u = (slembi(i) + t * 0.09) % 1, a = slembi(i, 1) * TAU; o.position.set(Math.cos(a) * (0.5 + u * 5), -0.8 + (slembi(i, 2) - 0.5) * 2 * (0.5 + u * 2.4), Math.sin(a) * (0.5 + u * 2.4)); o.scale.setScalar(1 - mjuk(0.7, 1, u)) }} />
      <Merki position={[0, -2.1, 0]} texti="Heilaköngull" />
    </group>
  )
}
// Hjarta og berkjur.
function Hjartasena({ litur }: S) {
  const { g, mid } = geoUr('./models/liffaeri.glb', 'hjarta berkjur'), h = useRef<THREE.Mesh>(null), f = useRef(0)
  const { b, vidd } = useMemo(() => { const vidd = { value: 0 }, b = new THREE.MeshPhysicalMaterial({ color: '#c4b07f', roughness: 0.5, transparent: true, opacity: 0.6, depthWrite: false, envMapIntensity: 0.3 }); b.onBeforeCompile = (s) => { s.uniforms.vidd = vidd; s.vertexShader = 'uniform float vidd;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position+normal*vidd;') }; return { b, vidd } }, [])
  useFrame((_, dt) => { const k = STYRKUR.m; f.current += (dt * (60 + k * 100)) / 60; const s = 1 - (0.05 + k * 0.08) * Math.sin(Math.min(1, (f.current % 1) / 0.45) * Math.PI); vidd.value = k * 0.04 - 0.006; h.current?.scale.setScalar(s); h.current?.position.copy(mid.hjarta).multiplyScalar(1 - s) })
  return (
    <group scale={2.5} position={[0.2, -9.9, 0]}>
      <mesh ref={h} geometry={g.hjarta}><meshPhysicalMaterial color="#b82c34" roughness={0.35} clearcoat={0.6} envMapIntensity={0.35} emissive="#7a0a14" emissiveIntensity={0.2} /></mesh>
      <mesh geometry={g.berkjur} material={b} renderOrder={2} />
      <group scale={0.4} position={mid.hjarta}><Bodberar litur={litur} fra={-4} n={34} til={(i) => [Math.cos(i * 2.4) * 1.3, Math.sin(i * 2.4) * 1.1, 1.1]} /></group>
      <Merki position={[-0.75, 4.7, 0]} texti="Berkjur" flokkur="daufur" /><Merki position={[0.8, 3.45, 0.5]} texti="Hjarta" flokkur="daufur" />
    </group>
  )
}

const kulupunktar = (n: number) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r) })
// Eggbú sem vex og rofnar.
function Eggbu({ litur, p }: S) {
  const lh = p === 'lh', g = useRef<THREE.Group>(null), egg = useRef<THREE.Group>(null), gb = useRef<THREE.Mesh>(null), s = useRef({ x: 0, los: 0 }), stokk = useGler('#ff8fc8', 0.9), hj = useGler('#ffd0a0', 1.3), fr = useMemo(() => kulupunktar(70), []), fe = useMemo(() => kulupunktar(26), [])
  useFrame((_, dt) => {
    const k = STYRKUR.m, x = s.current; x.x += ((lh ? 1 + mjuk(0.3, 0.75, k) * 0.25 : 0.25 + k * 0.85) - x.x) * Math.min(1, dt * 1.6); x.los += ((lh && k > 0.82 ? 1 : 0) - x.los) * Math.min(1, dt * (k > 0.82 ? 0.9 : 3))
    g.current?.scale.setScalar(x.x * (1 - x.los * 0.5)); egg.current?.position.set(0.8 + x.los * 3, 0.45 + x.los * 2.1, 0.5); gb.current?.scale.setScalar(x.los * 0.95 + 0.001)
  })
  return (
    <group position={[-0.2, -0.3, 0]}>
      <mesh scale={[3.9, 2.7, 2]} material={stokk} renderOrder={5}><sphereGeometry args={[1, 64, 40]} /></mesh>
      {[[-2.4, 0.7, 0.4], [-2.6, -0.6, 0.35], [-1.4, -1.5, 0.3], [0, -1.8, 0.25], [-1.2, 1.5, 0.3]].map(([x, y, r], i) => <Fruma key={i} stad={[x, y, 0]} r={r} litur="#d98a72" kjarni="#ffe9c4" f={(m) => m.scale.setScalar(lh ? 0.8 : 0.7 + STYRKUR.m * (i === 1 ? 1.1 : 0.6))} />)}
      <group position={[1.1, 0.5, 0]}>
        <group ref={g}><mesh material={hj} renderOrder={3}><sphereGeometry args={[1.35, 48, 32]} /></mesh><Agnir n={70} litur="#d9805f" ljos={0.1} r={0.17} f={(i, _t, o) => { o.position.copy(fr[i]).multiplyScalar(1.35) }} /></group>
        <mesh ref={gb}><icosahedronGeometry args={[1.05, 4]} /><meshPhysicalMaterial color="#e8b43a" roughness={0.6} emissive="#a86a00" emissiveIntensity={0.2} envMapIntensity={0.3} /></mesh>
      </group>
      <group ref={egg}><mesh><sphereGeometry args={[0.36, 36, 24]} /><meshPhysicalMaterial color="#f0dcb8" roughness={0.3} clearcoat={0.8} envMapIntensity={0.3} /></mesh><Agnir n={26} litur="#d9805f" ljos={0.1} r={0.1} f={(i, _t, o) => { o.position.copy(fe[i]).multiplyScalar(0.45) }} /><Merki position={[0, 0.75, 0]} texti="Eggfruma" flokkur="daufur" /></group>
      <Agnir n={90} litur={lh ? '#ffce4a' : '#ff8fc8'} r={0.07} ljos={0.9} f={(i, t, o) => { if (slembi(i, 3) > (lh ? s.current.los : STYRKUR.m)) return false; lina([1.1 + (slembi(i, 1) - 0.5) * 2, 0.5 + (slembi(i, 2) - 0.5) * 2, 0], [slembi(i, 4) * 8 - 4, -3, 0], (slembi(i) + t * 0.12) % 1, o.position) }} />
      <Bodberar litur={litur} fra={-3.8} til={(i) => [1.1 + Math.cos(i * 2.4) * 1.6, 0.5 + Math.sin(i * 2.4) * 1.6, 0.3]} />
      <Merki position={[-3, 2.2, 0]} texti="Eggjastokkur" flokkur="daufur" /><Merki position={[1.1, -1.35, 0.8]} texti={lh ? 'Fullþroska eggbú' : 'Eggbú í vexti'} breyta={(e) => { const t = lh && s.current.los > 0.5 ? 'Gulbú' : lh ? 'Fullþroska eggbú' : 'Eggbú í vexti'; if (e.textContent !== t) e.textContent = t }} />
    </group>
  )
}

// Sáðpípla: frumur þroskast inn að holinu.
function Saedi({ litur }: S) {
  const m = useGler('#a7b4ff', 0.9), N = 26
  const sad = useMemo(() => { const a = new THREE.SphereGeometry(0.1, 14, 10).scale(0.75, 0.6, 1.2), b = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => new THREE.Vector3(Math.sin(i * 1.1) * 0.03, 0, -0.1 - i * 0.075))), 16, 0.022, 6), n = new THREE.BufferGeometry(), A = a.toNonIndexed(), B = b.toNonIndexed(); for (const k of ['position', 'normal']) { const x = A.attributes[k].array as Float32Array, y = B.attributes[k].array as Float32Array, z = new Float32Array(x.length + y.length); z.set(x); z.set(y, x.length); n.setAttribute(k, new THREE.BufferAttribute(z, 3)) } return n }, [])
  return (
    <group position={[0.4, 0.1, 0]} rotation={[0.25, -0.35, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m} renderOrder={5}><cylinderGeometry args={[2.9, 2.9, 2, 64, 1, true]} /></mesh>
      {Array.from({ length: N }, (_, i) => { const a = (i / N) * TAU; return <Fruma key={i} stad={[Math.cos(a) * 2.55, Math.sin(a) * 2.55, 0]} r={0.32} litur="#5a69c0" kjarni="#2a2a78" /> })}
      <Agnir n={60} litur="#8f9ee8" ljos={0.1} f={(i, _t, o) => { if (slembi(i, 2) > 0.1 + STYRKUR.m) return false; const u = (slembi(i) + _t * 0.035) % 1, a = (i / 60) * TAU * 7, r = lerp(2.2, 1.15, u); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.1); o.scale.setScalar(0.27 - u * 0.12) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
      <Agnir n={46} litur="#e8dcc0" ljos={0.25} f={(i, t, o) => { if (slembi(i, 4) > STYRKUR.m * 1.1) return false; const u = (slembi(i, 5) + t * 0.06) % 1, a = i * 2.4 + t * 0.15, r = 1 - 0.7 * u; o.position.set(Math.cos(a) * r, Math.sin(a) * r, u * 2.4 - 0.2); o.rotation.set(Math.sin(t * 9 + i) * 0.35, Math.cos(t * 9 + i) * 0.35, a) }}><primitive object={sad} attach="geometry" /></Agnir>
      <Bodberar litur={litur} fra={-3.9} n={34} til={(i) => [Math.cos(i * 2.4) * 2.95, Math.sin(i * 2.4) * 2.95, 0.5]} />
      <Merki position={[2.2, 2.2, 0]} hlid={14} texti="Stofnfrumur í vegg" flokkur="daufur" /><Merki position={[0, -0.9, 1.4]} texti="Sáðfrumur" />
    </group>
  )
}

export const blodkorn = () => new THREE.LatheGeometry([[0, 0.035], [0.12, 0.045], [0.24, 0.1], [0.3, 0.07], [0.32, 0], [0.3, -0.07], [0.24, -0.1], [0.12, -0.045], [0, -0.035]].map(([x, y]) => new THREE.Vector2(x, y)), 24)
// Beinmergur sendir rauð blóðkorn út í blóðið.
function Mergsena({ litur }: S) {
  const bit = useMemo(blodkorn, []), aed = useGler('#ff5a5a', 0.9)
  return (
    <group position={[0.4, 0.2, 0]}>
      {[[-3.6, 1.7, 0.7], [-1.2, 2.3, -0.5], [1.4, 1.6, -0.6], [3.7, 2.1, 0.6], [0.2, 0.6, -1]].map(([x, y, r], i) => <mesh key={i} position={[x, y, -0.9]} rotation={[0, 0, r]}><capsuleGeometry args={[0.32, 1.9, 10, 24]} /><meshPhysicalMaterial color="#d9bf94" roughness={0.7} envMapIntensity={0.3} /></mesh>)}
      <Agnir n={36} litur="#8a2a4a" f={(i, t, o) => { if (slembi(i, 2) > 0.2 + STYRKUR.m * 0.85) return false; o.position.set((slembi(i) - 0.5) * 9, 0.3 + slembi(i, 1) * 2.4, (slembi(i, 3) - 0.5) * 1.2); o.scale.setScalar(0.34 + 0.05 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
      <Agnir n={130} litur="#c8262c" ljos={0.2} f={(i, t, o) => { if (slembi(i, 4) > 0.12 + STYRKUR.m * 0.9) return false; const u = (slembi(i, 5) + t * 0.07) % 1, x = (slembi(i, 6) - 0.7) * 9; if (u < 0.45) lina([x, 1 + slembi(i, 7) * 1.4, 0], [x + 0.6, -2.2, 0], mjuk(0, 0.45, u), o.position); else o.position.set(x + 0.6 + (u - 0.45) * 11, -2.2 + (slembi(i, 8) - 0.5) * 0.9, (slembi(i, 9) - 0.5) * 0.9); o.rotation.set(t + i, i * 1.7, t * 0.5); o.scale.setScalar(mjuk(0, 0.1, u) * (1 - mjuk(0.92, 1, u))) }}><primitive object={bit} attach="geometry" /></Agnir>
      <Bodberar litur={litur} fra={-2.2} til={(i) => [(slembi(i, 11) - 0.5) * 8, 0.6 + slembi(i, 12) * 1.8, 0.4]} />
      <mesh position={[0, -2.2, 0]} rotation={[0, 0, Math.PI / 2]} material={aed} renderOrder={4}><cylinderGeometry args={[0.8, 0.8, 13, 40, 1, true]} /></mesh>
      <Merki position={[-2.8, 3.2, 0]} texti="Rauður beinmergur" /><Merki position={[3.4, -3.25, 0]} texti="Blóð" flokkur="daufur" />
    </group>
  )
}

// Hvít blóðkorn skríða út úr æð að bakteríum.
function Bolga({ litur }: S) {
  const v = () => 1 - STYRKUR.m * 0.95, hiti = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(() => { if (hiti.current) hiti.current.emissiveIntensity = 0.03 + v() * 0.6 })
  return (
    <group position={[0.4, 0, 0]}>
      {[-3.2, 3.2].map((x) => <mesh key={x} position={[x, 2.4, -0.4]}><boxGeometry args={[4.6, 0.9, 2.4]} /><meshPhysicalMaterial ref={x < 0 ? hiti : undefined} color="#b57a68" emissive="#ff2a1c" emissiveIntensity={0.25} roughness={0.7} envMapIntensity={0.3} /></mesh>)}
      <Agnir n={34} litur="#8ee06a" f={(i, t, o) => { o.position.set((slembi(i) - 0.5) * 4, 0.7 + slembi(i, 1) * 1.5, 0.3 + (slembi(i, 2) - 0.5)); o.rotation.set(i, i * 2, t * 0.3 + i) }}><capsuleGeometry args={[0.07, 0.2, 6, 12]} /></Agnir>
      <Agnir n={34} litur="#d8d0ee" ljos={0.05} f={(i, t, o) => { if (slembi(i, 3) > v()) return false; const u = (slembi(i) + t * 0.045) % 1, x = (slembi(i, 4) - 0.5) * 5; if (u < 0.35) o.position.set(lerp(-6, x, u / 0.35), -2.2 + 0.3 * slembi(i, 6), 0); else lina([x, -2.2, 0], [x * 0.7, 0.7 + slembi(i, 7), 0.4], mjuk(0.35, 0.9, u), o.position); o.scale.setScalar(0.36 * (1 - mjuk(0.93, 1, u))); o.scale.x *= 1 + 0.15 * Math.sin(t * 3 + i) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
      <Bodberar litur={litur} fra={-2.2} til={(i) => [(slembi(i) - 0.5) * 8, -0.9 + slembi(i, 1), 0.7]} />
      <Aedabutur y={-2.2} r={0.85} korn={18} />
      <Merki position={[0, 2.9, 0]} texti="Bakteríur í sári" flokkur="daufur" /><Merki position={[3.4, -0.4, 0]} texti="Hvít blóðkorn" /><Merki position={[-3, -3.35, 0]} texti="Háræð" flokkur="daufur" />
    </group>
  )
}

// Meltingarfærin sjálf: magi, gallblaðra, bris og skeifugörn.
function Melting({ litur, p }: S) {
  const { g, mid } = geoUr('./models/bris.glb', 'magi gallbladra bris skeifugorn gallras brisras'), r = useRef<Record<string, THREE.Mesh | null>>({}), gastrin = p === 'gastrin', cck = p === 'cck'
  const skala = (n: string, s: number) => { r.current[n]?.scale.setScalar(s); r.current[n]?.position.copy(mid[n]).multiplyScalar(1 - s) }
  useFrame(({ clock }) => { const t = clock.elapsedTime, k = STYRKUR.m; if (gastrin) skala('magi', 1 + k * 0.05 * Math.sin(t * 2.4)); if (cck) skala('gallbladra', 1.05 - k * 0.42 + k * 0.03 * Math.sin(t * 3)) })
  const L: Record<string, [string, number]> = { magi: ['#b8574f', gastrin ? 0.42 : 0.1], gallbladra: ['#4f9a3c', 1], bris: ['#d99a48', gastrin ? 0.2 : 0.75], skeifugorn: ['#c26d58', 0.35], gallras: ['#7ab84a', 0.9], brisras: ['#e8c860', 0.9] }
  const [GA, BR] = useMemo(() => { const c = (...a: P3[]) => new THREE.CatmullRomCurve3(a.map((x) => new THREE.Vector3(...x))); return [c(mid.gallbladra.toArray(), [-0.25, 0.45, 0.2], [-0.28, 0.05, 0.1], [-0.32, -0.2, 0.1], [-0.38, -0.45, 0.1], [0, -0.55, 0.1]), c([0.55, 0.15, -0.05], [0.2, 0.08, 0.05], [-0.1, 0, 0.08], [-0.32, -0.18, 0.1], [-0.35, -0.45, 0.1], [0.05, -0.55, 0.1])] }, [mid])
  const a = (c: THREE.CatmullRomCurve3) => (i: number, t: number, o: THREE.Object3D) => { if (slembi(i, 3) > STYRKUR.m * 1.05 - 0.03) return false; c.getPoint((slembi(i) + t * 0.12) % 1, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.07; o.position.y += (slembi(i, 2) - 0.5) * 0.07; o.position.z += 0.12 }
  return (
    <group scale={2.9} position={[0.2, -0.5, 0]}>
      {Object.keys(L).map((n) => <mesh key={n} ref={(m) => { r.current[n] = m }} geometry={g[n]} renderOrder={L[n][1] < 0.5 ? 3 : 1}><meshPhysicalMaterial color={L[n][0]} roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} transparent opacity={L[n][1]} depthWrite={L[n][1] > 0.7} /></mesh>)}
      {gastrin && <Agnir n={110} litur="#d8ff6a" r={0.028} ljos={0.8} f={(i, t, o) => { if (slembi(i, 3) > STYRKUR.m * 1.05) return false; const u = (slembi(i) + t * 0.14) % 1; o.position.copy(mid.magi); o.position.x += (slembi(i, 1) - 0.5) * 0.7; o.position.y += 0.35 - u * 0.75; o.position.z += (slembi(i, 2) - 0.5) * 0.5; o.scale.setScalar(1 - mjuk(0.85, 1, u)) }} />}
      {cck && <Agnir n={70} litur="#a8e04a" r={0.03} ljos={0.6} f={a(GA)} />}{!gastrin && <Agnir n={80} litur={cck ? '#ffcf5a' : '#8ed8ff'} r={0.028} ljos={0.6} f={a(BR)} />}
      <group scale={0.35} position={gastrin ? mid.magi : cck ? mid.gallbladra : [0.1, 0, 0]}><Bodberar litur={litur} fra={-3.6} til={(i) => [Math.cos(i * 2.4) * 1.1, Math.sin(i * 2.4) * 0.9, 0.9]} /></group>
      <Merki position={[0.65, 0.85, 0.5]} hlid={14} texti="Magi" flokkur={gastrin ? '' : 'daufur'} /><Merki position={[-0.65, 0.3, 0.4]} hlid={-14} texti="Gallblaðra" flokkur={cck ? '' : 'daufur'} /><Merki position={[0.55, 0.05, 0.1]} hlid={14} texti="Bris" flokkur={p === 'sekretin' ? '' : 'daufur'} /><Merki position={[-0.5, -0.5, 0.1]} hlid={-10} texti="Skeifugörn" flokkur="daufur" />
    </group>
  )
}

// T-frumur þroskast í hóstarkirtli.
function Tfruma({ litur }: S) {
  const m = useGler('#8fd0c3', 0.9), u = (i: number) => (slembi(i) + nu() * 0.04) % 1
  return (
    <group position={[0.4, 0.2, 0]}>
      <mesh scale={[3.4, 2.6, 1.6]} material={m} renderOrder={5}><sphereGeometry args={[1, 64, 40]} /></mesh>
      <Agnir n={46} litur="#fff" lita={(i, c) => { c.set(u(i) > 0.5 ? '#3f94e8' : '#8a8098') }} f={(i, _t, o) => { const x = u(i); if (x > 0.5 ? slembi(i, 3) > STYRKUR.m * 1.1 : slembi(i, 4) > 0.75) return false; o.position.set(-5.4 + x * 10.8, Math.sin(i * 2.4) * 1.7 * Math.sin(x * Math.PI), Math.cos(i * 2.4) * 0.9 * Math.sin(x * Math.PI)); o.scale.setScalar(0.3 + 0.06 * mjuk(0.4, 0.6, x)) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
      <Agnir n={60} litur={litur} r={0.07} ljos={0.9} f={(i, t, o) => { if (slembi(i, 2) > STYRKUR.m) return false; const a = i * 2.4 + t * 0.2, d = 0.4 + slembi(i) * 2; o.position.set(Math.cos(a) * d * 1.2, Math.sin(a) * d * 0.9, (slembi(i, 1) - 0.5) * 1.5) }} />
      <Merki position={[-3.6, 1.7, 0]} texti="Óþroskuð fruma" flokkur="daufur" /><Merki position={[4, 1.5, 0]} texti="T-fruma" /><Merki position={[0, 2.9, 0]} texti="Hóstarkirtill" flokkur="daufur" />
    </group>
  )
}

// Legslímhúð sem þykknar eða losnar.
function Slimhud({ litur, p }: S) {
  const NX = 34, NZ = 7, s = useRef(0.4), prog = p === 'progesteron', visir = useRef<THREE.Group>(null), fe = useMemo(() => kulupunktar(60), [])
  useFrame(({ clock }, dt) => {
    s.current += ((prog ? 0.25 + 0.75 * mjuk(0.05, 0.45, STYRKUR.m) : 0.15 + 0.85 * STYRKUR.m) - s.current) * Math.min(1, dt * 1.2)
    const k = mjuk(0.55, 0.9, STYRKUR.m); visir.current?.position.set(1.4, 3.4 - k * 1.9, 0.9 + 0.05 * Math.sin(clock.elapsedTime)); visir.current?.scale.setScalar(prog ? mjuk(0.45, 0.55, STYRKUR.m) * 0.5 + 0.001 : 0.001)
  })
  const h = (i: number) => (0.5 + 2.9 * s.current) * (0.85 + 0.15 * Math.sin((i % NX) * 0.7 + Math.floor(i / NX))), stad = (i: number, y: number, o: THREE.Object3D) => o.position.set(((i % NX) - NX / 2 + 0.5) * 0.32, y, (Math.floor(i / NX) - 3) * 0.46)
  return (
    <group position={[0.4, -0.4, 0]} rotation={[0.25, 0, 0]}>
      <mesh position={[0, -2.3, 0]}><boxGeometry args={[11, 1.5, 3.4]} /><meshPhysicalMaterial color="#8e2f45" roughness={0.6} envMapIntensity={0.3} /></mesh>
      <Agnir n={NX * NZ} litur="#d4607c" ljos={0.05} f={(i, t, o) => { stad(i, -1.6 + h(i) / 2, o); o.scale.set(1, h(i), 1); o.rotation.z = 0.02 * Math.sin(t + (i % NX)) }}><cylinderGeometry args={[0.15, 0.17, 1, 10]} /></Agnir>
      <Agnir n={NX * NZ} litur="#e58a9e" ljos={0.05} f={(i, _t, o) => { stad(i, -1.6 + h(i), o) }}><sphereGeometry args={[0.19, 14, 10]} /></Agnir>
      {prog && <Agnir n={110} litur="#c8202c" r={0.12} f={(i, t, o) => { if (slembi(i, 3) > 1 - STYRKUR.m * 3.2) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set((slembi(i, 1) - 0.5) * 10, 0.4 + u * 2.6, (slembi(i, 2) - 0.5) * 2.6 + 0.6); o.scale.set(1.5, 0.8, 1).multiplyScalar(1 - mjuk(0.8, 1, u)) }} />}
      <group ref={visir}><Agnir n={60} litur="#e8c69a" ljos={0.1} r={0.2} f={(i, _t, o) => { o.position.copy(fe[i]) }} /></group>
      <Bodberar litur={litur} fra={-3.8} n={32} til={(i) => [(slembi(i) - 0.5) * 9.5, -1.4 + slembi(i, 1) * 1.6, 1.7]} />
      <Merki position={[-3, 2.6, 0]} texti="Legslímhúð" /><Merki position={[-3, -2.4, 1.7]} texti="Legvöðvi" flokkur="daufur" />
    </group>
  )
}

// Undirstúkan: leptín örvar frumuna sem dregur úr svengd og hemur þá sem eykur hana.
function Svengd({ litur }: S) {
  const v = useMemo(() => new THREE.Vector3(), [])
  return (
    <group position={[-1.1, 0.1, 0]} scale={1.2}>
      <Aedabutur y={2.35} r={0.5} l={15} />
      <Agnir n={90} litur={litur} ljos={0.9} r={0.09} f={(i, t, o) => {
        if (slembi(i, 5) > STYRKUR.m) return false
        const u = (slembi(i) + t * 0.09) % 1, k = i % 2, h = slembi(i, 1) * TAU, x = TAUG[k].x, z = 0.5 * (slembi(i, 2) - 0.5)
        if (u < 0.6) o.position.set(lerp(-6, x, u / 0.6), 2.35 + 0.5 * (slembi(i, 3) - 0.5), z)
        else o.position.set(x, 2.35 + 0.5 * (slembi(i, 3) - 0.5), z).lerp(v.set(x + Math.cos(h) * 0.42, TY + Math.abs(Math.sin(h)) * 0.38, 0.35), mjuk(0.6, 0.85, u))
        o.scale.setScalar(mjuk(0, 0.06, u) * (1 - mjuk(0.93, 1, u)))
      }} />
      <Taug k={0} virkni={() => STYRKUR.m} /><Taug k={1} virkni={() => 1 - STYRKUR.m} />
      <Merki position={[TAUG[0].x - 0.45, TY - 0.1, 0.3]} hlid={-30} texti="Dregur úr svengd" ord="POMC" /><Merki position={[TAUG[1].x + 0.45, TY - 0.1, 0.3]} hlid={30} texti="Eykur svengd" ord="NPY" />
      <Merki position={[SX, -2.35, 0.2]} texti="Undirstúka" flokkur="daufur" />
    </group>
  )
}

/** Viðtakinn: vatnsleysanlegt hormón stoppar við himnuna en fituleysanlegt fer inn í kjarna. */
export function Vidtaki({ litur, vatn, skref }: { litur: string; vatn: boolean; skref: number }) {
  const him = useGler('#8fa6ff', 1), kj = useGler('#b07bff', 1), horm = useRef<THREE.Mesh>(null), vid = useRef<THREE.Group>(null), v = useMemo(() => new THREE.Vector3(), [])
  const ljos = useMemo(() => new THREE.Color(litur).multiplyScalar(1.4), [litur]), upp: P3 = [-4.4, 2.4, 0.5], end: P3 = vatn ? [-2.12, 1.05, 0.6] : [0.75, -0.1, 0.55]
  useFrame(({ clock }, dt) => { horm.current?.position.lerp(v.set(...(skref ? end : upp)), 1 - Math.exp(-dt * 1.7)); vid.current?.scale.setScalar(1 + (skref ? 0.06 * Math.sin(clock.elapsedTime * 4) : 0)) })
  return (
    <group position={[1, 0, 0]}>
      <mesh scale={[3.6, 2.6, 2]} material={him} renderOrder={5}><sphereGeometry args={[1, 72, 48]} /></mesh>
      <mesh position={[1, -0.2, 0]} material={kj} renderOrder={4}><sphereGeometry args={[1.1, 48, 32]} /></mesh>
      <group position={[1, -0.2, 0]}><Dna virk={!vatn && skref >= 2} /></group>
      <group ref={vid} position={vatn ? [-1.95, 1.0, 0.55] : [0.55, -0.2, 0.55]}>
        <mesh rotation={[0, 0, vatn ? 0.9 : 0]}><torusGeometry args={[0.3, 0.13, 16, 32, 4.4]} /><meshPhysicalMaterial color="#4f8fe8" emissive="#2a6fff" emissiveIntensity={skref >= 1 ? 0.8 : 0.15} roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>
        {vatn && <mesh position={[0.32, -0.2, 0]} rotation={[0, 0, 1]}><capsuleGeometry args={[0.13, 0.5, 8, 16]} /><meshPhysicalMaterial color="#4f8fe8" roughness={0.4} envMapIntensity={0.3} /></mesh>}
      </group>
      <mesh ref={horm} position={upp}><icosahedronGeometry args={[0.24, 3]} /><meshBasicMaterial color={ljos} toneMapped={false} /></mesh>
      {vatn ? <Agnir n={46} litur="#fff27a" r={0.09} ljos={0.9} f={(i, t, o) => { if (skref < 2) return false; const u = (slembi(i) + t * 0.16) % 1; lina([-1.6, 0.8, 0.5], [0.6 + slembi(i, 1) * 2.4, -1.4 + slembi(i, 2) * 2.4, 0.6], mjuk(0, 0.8, u), o.position); o.scale.setScalar(1 - mjuk(0.9, 1, u)) }} />
        : <Agnir n={18} litur="#8ee06a" ljos={0.4} f={(i, t, o) => { if (skref < 2) return false; lina([1.2, -0.2, 0.5], [2.6, -1.3 + slembi(i, 1) * 2.2, 0.6], (slembi(i) + t * 0.1) % 1, o.position); o.rotation.z = Math.sin(t * 2 + i) * 0.5 }}><capsuleGeometry args={[0.035, 0.34, 6, 8]} /></Agnir>}
      <Agnir n={16} litur="#ff9a5a" ljos={skref >= 3 ? 0.7 : 0.05} f={(i, t, o) => { if (!vatn && skref < 3) return false; o.position.set(1.8 + Math.cos(i * 2.4) * 1.1, Math.sin(i * 2.4) * 1.5 - 0.1, 0.9 + (skref >= 3 ? 0.08 * Math.sin(t * 6 + i) : 0)); o.scale.setScalar(0.2) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Merki position={vatn ? [-2.3, 1.7, 0.5] : [0.3, -0.75, 0.6]} hlid={-10} texti="Viðtaki" /><Merki position={[1, 1.15, 0]} texti="Kjarni" flokkur="daufur" /><Merki position={[2.6, 2.4, 0]} texti="Markfruma" flokkur="daufur" />
      {skref >= 2 && <Merki position={vatn ? [-0.5, -1.2, 0.6] : [2.7, 0.9, 0.6]} texti={vatn ? 'cAMP' : 'mRNA'} />}{skref >= 3 && <Merki position={[1.8, -1.9, 0.9]} texti={vatn ? 'Virkjuð prótein' : 'Ný prótein'} />}
    </group>
  )
}
function Dna({ virk }: { virk: boolean }) {
  const g = useMemo(() => [0, Math.PI].map((f) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => new THREE.Vector3(Math.cos(i * 0.5 + f) * 0.2, -0.8 + i * 0.041, Math.sin(i * 0.5 + f) * 0.2))), 80, 0.045, 8)), []), r = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (r.current) r.current.rotation.y += dt * (virk ? 1.2 : 0.25) })
  return <group ref={r}>{g.map((x, i) => <mesh key={i} geometry={x}><meshPhysicalMaterial color={i ? '#ff7fb0' : '#8ed0ff'} emissive={i ? '#ff3f80' : '#3f90ff'} emissiveIntensity={virk ? 0.8 : 0.15} envMapIntensity={0.3} /></mesh>)}</group>
}

const SENUR: Record<Sena, (s: S) => React.ReactNode> = { kirtill: KirtillSena, pipla: Pipla, bein: Beinsena, voxtur: Voxtur, aed: Aed, mjolk: Mjolk, leg: Legsena, litfruma: Litfruma, bruni: Bruni, glukosi: Glukosi, klukka: Klukkusena, hjarta: Hjartasena, eggbu: Eggbu, saedi: Saedi, mergur: Mergsena, bolga: Bolga, melting: Melting, tfruma: Tfruma, slimhud: Slimhud, svengd: Svengd }
export function Ahrifasena({ s, litur, p }: { s: Sena; litur: string; p?: string }) {
  useFrame((_, dt) => { STYRKUR.m += (STYRKUR.k - STYRKUR.m) * (1 - Math.exp(-dt * 3)) })
  const K = SENUR[s]
  return <K litur={litur} p={p} />
}
