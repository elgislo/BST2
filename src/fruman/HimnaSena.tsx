import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { mjuk, slembi, useVigra } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import Osmosa from './Osmosa'

export type Leid = 'heild' | 'einfalt' | 'gong' | 'ferja' | 'osmosa' | 'daela' | 'inn' | 'ut'
export interface HimnuStada { leid: Leid; hlid: boolean; insulin: boolean; lausn: -1 | 0 | 1; /** Innfrymun án viðtaka eða útfrymun með bótúlíneitri. */ stopp?: boolean }
/** Klukka dælunnar, svo textinn fylgi myndinni. */
export const daelan = { t: 0, LENGD: 12 }
export const LITIR_EINDA = { o2: '#ff4038', co2: '#9fb0d6', k: '#b07bff', na: '#ffb347', glu: '#7fe0b0', vatn: '#49c6ff', pi: '#fff27a', bodefni: '#ff9ad0' }
const LIT = LITIR_EINDA

const HX = 11, HZ = 5.6, BIL = 0.46
// Blaðra: flatur diskur með geisla RHO vefst í kúlu með sama flatarmáli (geisli RHO/2).
const RHO = 3.8, JADAR = 9
export function lipid() {
  const lita = (g: THREE.BufferGeometry, c: string) => {
    const l = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) l.toArray(a, i * 3)
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv')
    return g
  }
  const haus = lita(new THREE.SphereGeometry(0.225, 10, 8).translate(0, 1.05, 0), '#b8386a')
  const hali = (s: number) => lita(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[s * 0.07, 0.9, 0], [s * 0.12, 0.6, 0.03], [s * 0.08, 0.32, -0.03], [s * 0.13, 0.05, 0.02]].map((p) => new THREE.Vector3(p[0], p[1], p[2]))), 6, 0.05, 5), '#a8783a')
  return mergeGeometries([haus, hali(1), hali(-1)])!
}
/** Staða himnunnar við (x,z). k er hve langt blaðran er komin: 0 flöt himna, 1 lokuð blaðra. */
function flotur(x: number, z: number, k: number, laus: number, p: THREE.Vector3, n: THREE.Vector3) {
  const rho = Math.hypot(x, z), a = k * Math.PI * 0.999
  if (k < 0.004) { p.set(x, 0, z); n.set(0, 1, 0); return }
  const r = RHO / (2 * Math.sin(a / 2)), ux = rho ? x / rho : 1, uz = rho ? z / rho : 0
  if (rho <= RHO) {
    const th = 2 * Math.asin(Math.min(1, rho / (2 * r))), rr = r * Math.sin(th)
    p.set(ux * rr, r * (Math.cos(a) - Math.cos(th)) - laus, uz * rr)
    n.set(-ux * Math.sin(th), Math.cos(th), -uz * Math.sin(th))
  } else {
    const rim = r * Math.sin(a), rr = rho > JADAR ? rho : Math.sqrt(rim * rim + ((rho * rho - RHO * RHO) * (JADAR * JADAR - rim * rim)) / (JADAR * JADAR - RHO * RHO))
    p.set(ux * rr, 0, uz * rr); n.set(0, 1, 0)
  }
}
/** Staðir próteinanna þriggja í kynningunni. Í síma er þrengra á milli. */
export const BILID = innerWidth < 760 ? 3 : 4.2
const GOT: Record<Leid, number> = { heild: 1.45, einfalt: 0, gong: 1.35, ferja: 1.35, osmosa: 0, daela: 1.75, inn: 0, ut: 0 }
const FERJUR: [number, number][] = [[0, 0], [-3.6, 0], [3.6, 0], [1.9, -3], [-1.9, -3]]
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0)
const NF = 34, DZ = 1.6

function Himna({ s }: { s: HimnuStada }) {
  const ref = useRef<THREE.InstancedMesh>(null), inn = useRef<THREE.InstancedMesh>(null)
  const { o } = useVigra()
  const geo = useMemo(lipid, [])
  const st = useMemo(() => {
    const u: { x: number; z: number; r: number }[] = [], nx = Math.floor((2 * HX) / BIL), nz = Math.floor((2 * HZ) / (BIL * 0.87))
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) u.push({ x: -HX + (i + (j % 2) / 2) * BIL, z: -HZ + j * BIL * 0.87, r: slembi(i + j * 97, 3) * 6.28 })
    return u
  }, [])
  const kv = useMemo(() => ({ p: new THREE.Vector3(), n: new THREE.Vector3(), q: new THREE.Quaternion(), snu: new THREE.Quaternion(), t: 0, v: 0 }), [])
  const farmur = useMemo(() => Array.from({ length: NF }, (_, i) => new THREE.Vector3(slembi(i) - 0.5, slembi(i, 1) - 0.5, slembi(i, 2) - 0.5).normalize().multiplyScalar(Math.cbrt(slembi(i, 3)) * 0.72)), [])
  const erBladra = s.leid === 'inn' || s.leid === 'ut'
  useFrame((_, dt) => {
    const m = ref.current
    if (!m) return
    kv.t += Math.min(dt, 0.05)
    let k = 0, laus = 0
    if (erBladra) {
      const T = 9, u = (kv.t % T) / T, ut = s.leid === 'ut'
      // Sé leiðin stöðvuð bíður myndin þar sem hún festist: úti við himnuna eða í lokaðri bólu.
      if (s.stopp) { kv.v += ((ut ? 0.7 : 0.03) - kv.v) * Math.min(1, dt * 2.5); if (ut && kv.v < 0.5) kv.v = 0.7 } else kv.v = ut ? 1 - u : u
      const v = kv.v
      k = mjuk(0.08, 0.6, v); laus = mjuk(0.6, 0.92, v) * 2.6
      if (inn.current) {
        // Farmurinn er í vökvanum þar sem blaðran myndast og fylgir henni.
        const lokud = mjuk(0.2, 0.85, k), my = 1.9 * (1 - lokud) - (RHO / 2) * lokud - laus, breidd = 1 + 1.7 * (1 - lokud), hverf = s.stopp ? 1 : Math.min(1, v * 14, (1 - v) * 14)
        farmur.forEach((f, i) => { o.position.set(f.x * breidd, my + f.y * (1 + 0.4 * (1 - lokud)) + Math.sin(kv.t * 2 + i) * 0.05, f.z * breidd); o.rotation.set(0, 0, 0); o.scale.setScalar(0.17 * hverf + 0.0001); o.updateMatrix(); inn.current!.setMatrixAt(i, o.matrix) })
        inn.current.instanceMatrix.needsUpdate = true
      }
    }
    const got = GOT[s.leid], stadir = s.leid === 'ferja' ? FERJUR.slice(0, s.insulin ? 5 : 1) : s.leid === 'heild' ? [[-BILID, 0], [0, 0], [BILID, 0]] : [[0, 0]]
    let j = 0
    for (const q of st) {
      const gat = (s.leid !== 'einfalt' && q.z > 0.15) || got > 0 && stadir.some(([x, z]) => Math.hypot(q.x - x, q.z - z) < got)
      flotur(q.x, q.z, k, laus, kv.p, kv.n)
      if (!erBladra) kv.p.y = 0.13 * Math.sin(q.x * 0.7 + kv.t * 1.1) * Math.cos(q.z * 0.6 + kv.t * 0.8) * Math.min(1, Math.hypot(q.x, q.z) / 4)
      kv.q.setFromUnitVectors(AY, kv.n)
      for (let f = 0; f < 2; f++) {
        o.position.copy(kv.p); o.quaternion.copy(kv.q)
        if (f) o.quaternion.multiply(kv.snu.setFromAxisAngle(AX, Math.PI))
        o.quaternion.multiply(kv.snu.setFromAxisAngle(AY, q.r + kv.t * 0.2 * (f ? 1 : -1)))
        o.scale.setScalar(gat ? 0.0001 : 1); o.updateMatrix(); m.setMatrixAt(j++, o.matrix)
      }
    }
    m.instanceMatrix.needsUpdate = true
  })
  return (
    <>
      <instancedMesh ref={ref} args={[geo, undefined, st.length * 2]} frustumCulled={false}><meshPhysicalMaterial vertexColors roughness={0.42} clearcoat={0.35} envMapIntensity={0.4} /></instancedMesh>
      {erBladra && <instancedMesh key={s.leid} ref={inn} args={[undefined, undefined, NF]} frustumCulled={false}><sphereGeometry args={[1, 14, 10]} /><meshPhysicalMaterial color={s.leid === 'inn' ? LIT.vatn : LIT.bodefni} emissive={s.leid === 'inn' ? LIT.vatn : LIT.bodefni} emissiveIntensity={0.3} roughness={0.3} clearcoat={0.5} /></instancedMesh>}
    </>
  )
}

/** Prótein úr gormum í tveimur helmingum. halli > 0 opnast út úr frumunni, < 0 inn í hana. */
function Protein({ litur, r = 0.95, x = 0, z = 0, halli, op, gormar = 10 }: { litur: string; r?: number; x?: number; z?: number; halli?: () => number; op?: () => number; gormar?: number }) {
  const a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), ut = useRef<THREE.Group>(null), vex = useRef(0)
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.38, clearcoat: 0.5, envMapIntensity: 0.4 }), [litur])
  const g = useMemo(() => Array.from({ length: gormar }, (_, i) => { const w = ((i + 0.5) / gormar) * 6.283; return { w, l: 2.3 + slembi(i, 7) * 0.7, y: slembi(i, 8) * 0.4 - 0.2, hx: slembi(i, 9) * 0.3 - 0.15 } }), [gormar])
  useFrame((_, dt) => {
    const h = halli?.() ?? 0, p = op?.() ?? 0
    if (a.current && b.current) { a.current.rotation.z = -h; b.current.rotation.z = h; a.current.position.x = p; b.current.position.x = -p }
    vex.current = Math.min(1, vex.current + dt * 1.6); ut.current?.scale.setScalar(mjuk(0, 1, vex.current) + 0.0001)
  })
  const hluti = (haegri: boolean) => g.filter((q) => Math.cos(q.w) >= 0 === haegri && Math.sin(q.w) < 0.45).map((q, i) => <mesh key={i} material={m} position={[Math.cos(q.w) * r, q.y, Math.sin(q.w) * r]} rotation={[Math.sin(q.w) * 0.12, 0, q.hx]}><capsuleGeometry args={[((r * Math.PI) / gormar) * 1.08, q.l, 6, 14]} /></mesh>)
  return <group ref={ut} position={[x, 0, z]}><group ref={a}>{hluti(true)}</group><group ref={b}>{hluti(false)}</group></group>
}

interface Eind { g: number; x: number; y: number; z: number; vx: number; vy: number; vz: number; k: number }
const FJOLDI: Record<Leid, number> = { heild: 0, einfalt: 150, gong: 110, ferja: 100, daela: 150, osmosa: 0, inn: 0, ut: 0 }
/** Sameindir á slembigöngu. Reglurnar fara eftir leiðinni yfir himnuna. */
function Eindir({ s }: { s: HimnuStada }) {
  const ref = useRef<THREE.InstancedMesh>(null), naest = useRef(0)
  const { o, l } = useVigra()
  const fj = FJOLDI[s.leid]
  const lit = useMemo(() => ({ o2: new THREE.Color(LIT.o2), co2: new THREE.Color(LIT.co2), k: new THREE.Color(LIT.k), na: new THREE.Color(LIT.na), glu: new THREE.Color(LIT.glu) }), [])
  const e = useMemo(() => Array.from({ length: fj }, (_, i): Eind => {
    const w = slembi(i, 5), g = i % 2
    // Hlutfall utan frumu: meira O2, Na+ og glúkósi úti, meira CO2 og K+ inni.
    const uti = s.leid === 'einfalt' ? (g ? 0.2 : 0.8) : s.leid === 'gong' ? 0.12 : s.leid === 'ferja' ? 0.8 : g ? 0.12 : 0.88
    return { g, x: (slembi(i) * 2 - 1) * HX * 0.85, y: (w < uti ? 1 : -1) * (1.9 + slembi(i, 1) * 4), z: (slembi(i, 2) * 2 - 1) * HZ * 0.9, vx: 0, vy: 0, vz: 0, k: -1 }
  }), [s.leid, fj])
  useFrame((_, dt0) => {
    const m = ref.current
    if (!m) return
    const dt = Math.min(dt0, 0.05)
    naest.current -= dt
    if (s.leid === 'gong' && s.hlid && naest.current < 0) {
      // Sú K+ jón sem er næst opinu að innanverðu fer út.
      let b: Eind | null = null, bd = 1e9
      for (const q of e) if (q.k < 0 && q.y < 0) { const d = q.x * q.x + q.z * q.z + (q.y + 1.8) ** 2; if (d < bd) { bd = d; b = q } }
      if (b) { b.k = 0; b.vx = b.x; b.vy = b.y; b.vz = b.z }
      naest.current = 0.35
    }
    e.forEach((q, i) => {
      if (q.k >= 0) {
        q.k += dt * 0.6
        const a = mjuk(0, 0.4, q.k)
        q.x = q.vx * (1 - a); q.z = q.vz * (1 - a); q.y = q.k < 0.4 ? q.vy + (-1.9 - q.vy) * a : -1.9 + 4.6 * mjuk(0.4, 1, q.k)
        if (q.k >= 1) { q.k = -1; q.vx = q.vz = 0; q.vy = 1.5 }
      } else {
        const h = (s.leid === 'einfalt' ? 9 : 7) * 6 * dt, d = Math.exp(-dt * 2.2), y0 = q.y
        q.vx = (q.vx + (Math.random() - 0.5) * h) * d; q.vy = (q.vy + (Math.random() - 0.5) * h) * d; q.vz = (q.vz + (Math.random() - 0.5) * h) * d
        q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt
        if (Math.abs(q.x) > HX * 0.9) { q.x = Math.sign(q.x) * HX * 0.9; q.vx *= -1 }
        if (Math.abs(q.z + DZ) > HZ - DZ) { q.z = Math.sign(q.z + DZ) * (HZ - DZ) - DZ; q.vz *= -1 }
        if (s.leid === 'einfalt') {
          // Fruman notar súrefni og myndar koltvísýring en blóðið færir og fjarlægir. Þannig helst styrkfallandinn.
          if (q.y < -6) { if (q.g) { q.y = -5.9; q.vy = 1.5 } else { q.y = 5.9; q.vy = -0.5 } }
          if (q.y > 6) { if (q.g) { q.y = -5.9; q.vy = 0.5 } else { q.y = 5.9; q.vy = -1.5 } }
        } else {
          if (Math.abs(q.y) < 1.65) { q.y = Math.sign(y0) * 1.65; q.vy = Math.sign(y0) * Math.abs(q.vy) }
          if (Math.abs(q.y) > 6) { q.y = Math.sign(q.y) * 6; q.vy *= -1 }
          if (s.leid === 'gong' && q.y > 5.6 && Math.random() < dt * 0.6) q.y = -5.9
        }
      }
      o.position.set(q.x, q.y, q.z); o.scale.setScalar(s.leid === 'ferja' ? 0.21 : 0.15); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      m.setColorAt(i, l.copy(s.leid === 'einfalt' ? (q.g ? lit.co2 : lit.o2) : s.leid === 'gong' ? lit.k : s.leid === 'ferja' ? lit.glu : q.g ? lit.k : lit.na))
    })
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[undefined, undefined, fj]} frustumCulled={false}><sphereGeometry args={[1, 16, 12]} /><meshPhysicalMaterial roughness={0.3} clearcoat={0.5} envMapIntensity={0.5} /></instancedMesh>
}

/** Glúkósi binst, próteinið skiptir um lögun og sleppir honum inn í frumuna. */
function Ferja({ x, z, bid }: { x: number; z: number; bid: number }) {
  const t = useRef(bid), g = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    t.current = (t.current + Math.min(dt, 0.05) / 4.2) % 1
    const u = t.current
    if (!g.current) return
    g.current.position.set(x, 4.2 - 4 * mjuk(0, 0.3, u) - 0.4 * mjuk(0.35, 0.6, u) - 3.6 * mjuk(0.62, 0.9, u), z)
    g.current.scale.setScalar(0.3 * Math.max(0.0003, Math.min(1, u * 12, (0.92 - u) * 12)))
  })
  return (
    <>
      <Protein litur="#7d6bff" x={x} z={z} gormar={12} halli={() => 0.2 * (1 - 2 * (mjuk(0.35, 0.55, t.current) - mjuk(0.9, 1, t.current)))} op={() => 0.1} />
      <mesh ref={g}><icosahedronGeometry args={[1, 1]} /><meshPhysicalMaterial color={LIT.glu} emissive={LIT.glu} emissiveIntensity={0.35} roughness={0.3} /></mesh>
    </>
  )
}

function Kula({ c }: { c: string }) { return <mesh scale={0.0001}><sphereGeometry args={[1, 20, 16]} /><meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={0.45} roughness={0.3} /></mesh> }
/** Na⁺-K⁺ dælan, fjögur skref bókarinnar. Þrjár Na⁺ út, tvær K⁺ inn. */
function Daela() {
  const na = useRef<THREE.Group>(null), k = useRef<THREE.Group>(null), pi = useRef<THREE.Mesh>(null), atp = useRef<THREE.Group>(null), sidasta = useRef<THREE.Mesh>(null), merki = (e: HTMLElement) => { const u = daelan.t; e.textContent = u > 0.27 ? 'ADP' : 'ATP'; e.style.opacity = u > 0.07 && u < 0.43 ? '1' : '0' }
  useFrame((_, dt) => {
    daelan.t = (daelan.t + Math.min(dt, 0.05) / daelan.LENGD) % 1
    const u = daelan.t
    na.current?.children.forEach((m, i) => {
      const s = mjuk(0.02 + i * 0.04, 0.14 + i * 0.04, u)
      m.position.set((i - 1) * (0.42 + 1.8 * (1 - s) + 1.6 * mjuk(0.42, 0.55, u)), -4 + 3.7 * s + 0.6 * mjuk(0.27, 0.36, u) + 4 * mjuk(0.38 + i * 0.02, 0.52 + i * 0.02, u), i === 1 ? 0.35 : 0)
      m.scale.setScalar(0.24 * Math.min(1, u * 20) * (1 - mjuk(0.54, 0.6, u)) + 0.0001)
    })
    k.current?.children.forEach((m, i) => {
      const s = mjuk(0.48 + i * 0.05, 0.62 + i * 0.05, u)
      m.position.set((i - 0.5) * (0.6 + 2.4 * (1 - s) + 1.5 * mjuk(0.86, 0.98, u)), 4 - 3.8 * s - 0.6 * mjuk(0.72, 0.81, u) - 3.8 * mjuk(0.83 + i * 0.02, 0.96 + i * 0.02, u), 0.1)
      m.scale.setScalar(0.27 * mjuk(0.44, 0.5, u) * (1 - mjuk(0.97, 1, u)) + 0.0001)
    })
    const klofn = mjuk(0.25, 0.29, u), burt = mjuk(0.3, 0.45, u), n = mjuk(0.08, 0.24, u)
    atp.current?.position.set(4.6 - 1.2 * n + 2.5 * burt, -2.6 + 0.6 * n - 1.5 * burt, 0.5)
    atp.current?.scale.setScalar(mjuk(0.05, 0.1, u) * (1 - mjuk(0.42, 0.46, u)) + 0.0001)
    sidasta.current?.scale.setScalar(1 - klofn + 0.0001)
    const f = mjuk(0.68, 0.76, u)
    pi.current?.position.set(1.75 + f * 2.5, -1.95 - f * 2, 0.55)
    pi.current?.scale.setScalar(0.28 * klofn * (1 - mjuk(0.78, 0.84, u)) + 0.0001)
  })
  const gult = <meshPhysicalMaterial color={LIT.pi} emissive={LIT.pi} emissiveIntensity={0.6} />
  return (
    <>
      <Protein litur="#4f86e8" r={1.15} gormar={12} halli={() => -0.24 + 0.48 * (mjuk(0.27, 0.36, daelan.t) - mjuk(0.72, 0.81, daelan.t))} op={() => 0.2} />
      <group ref={na}>{[0, 1, 2].map((i) => <Kula key={i} c={LIT.na} />)}</group>
      <group ref={k}>{[0, 1].map((i) => <Kula key={i} c={LIT.k} />)}</group>
      <group ref={atp}>
        <mesh><sphereGeometry args={[0.36, 20, 14]} /><meshPhysicalMaterial color="#d9d3ff" roughness={0.4} /></mesh>
        {[0.5, 0.92, 1.34].map((x, i) => <mesh key={x} ref={i === 2 ? sidasta : undefined} position={[-x, 0, 0]}><sphereGeometry args={[0.24, 18, 14]} />{gult}</mesh>)}
        <Merki position={[0, -0.75, 0]} texti="ATP" breyta={merki} />
      </group>
      <mesh ref={pi} scale={0.0001}><sphereGeometry args={[1, 18, 14]} />{gult}</mesh>
    </>
  )
}

/** Nokkrar K⁺ sem leka út um göngin í kynningunni. */
function Leki({ x }: { x: number }) {
  const g = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) * 0.22; g.current?.children.forEach((m, i) => { const u = (t.current + i / 5) % 1, b = 1 - mjuk(0, 0.35, u) + mjuk(0.65, 1, u); m.position.set((i - 2) * 0.55 * b, -4.2 + 8.4 * u, Math.sin(i * 2.4) * 0.4 * b); m.scale.setScalar(0.18 * Math.min(1, u * 10, (1 - u) * 10) + 0.0001) }) })
  return <group ref={g} position={[x, 0, 0]}>{[0, 1, 2, 3, 4].map((i) => <Kula key={i} c={LIT.k} />)}</group>
}
const FLAEDI: HimnuStada = { leid: 'einfalt', hlid: true, insulin: false, lausn: 0 }

export default function HimnaSena({ s }: { s: HimnuStada }) {
  const op = useRef(0)
  useFrame((_, dt) => { op.current += ((s.hlid ? 1 : 0) - op.current) * (1 - Math.exp(-dt * 6)) })
  if (s.leid === 'osmosa') return <Osmosa lausn={s.lausn} />
  const bladra = s.leid === 'inn' || s.leid === 'ut'
  return (
    <>
      <Himna s={s} />
      {!bladra && <Eindir key={s.leid} s={s.leid === 'heild' ? FLAEDI : s} />}
      {s.leid === 'heild' && <><group position={[-BILID, 0, 0]}><Protein litur="#5f8cff" r={0.85} op={() => 0.18} /></group><Leki x={-BILID} /><Ferja x={0} z={0} bid={0} /><group position={[BILID, 0, 0]}><Daela /></group></>}
      {s.leid === 'gong' && <Protein litur="#5f8cff" r={0.85} halli={() => -0.1 * (1 - op.current)} op={() => -0.12 + 0.3 * op.current} />}
      {s.leid === 'ferja' && FERJUR.slice(0, s.insulin ? 5 : 1).map(([x, z], i) => <Ferja key={i} x={x} z={z} bid={i * 0.23} />)}
      {s.leid === 'daela' && <Daela />}
      {([[2.9, 'Utan frumu'], [-2.9, 'Innan frumu']] as const).map(([y, t]) => <Merki key={t} position={s.leid === 'heild' ? [BILID * 0.5, y * 1.35, 0] : [4.6, y, 0]} flokkur="daufur" texti={t} />)}
    </>
  )
}
