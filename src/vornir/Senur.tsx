import { useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import stodvar from '../data/hvarfstodvar.json'
import { Aedabutur, useGler } from '../hormon/Ahrif'
import { useProtein } from '../melting/EnsimSenur'
import { Agnir, Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const TAU = Math.PI * 2, lerp = THREE.MathUtils.lerp
/** Litir frumnanna. Þeir eru eins í öllum kaflanum. */
export const FL = { th: '#4fa8ff', tc: '#ff5a55', b: '#b98aff', plasma: '#e07ae0', minni: '#ffc45a', syni: '#5ad0a0', dauf: '#f0dfae', stor: '#e8995a', nk: '#ff8ab8', bakt: '#9be060', veira: '#ff6a3d', mot: '#8fd8ff', ifn: '#66e0ff' }
export const EITILL = 24

/** Hópur frumna með himnu og kjarna. f skilar stærð, 0 felur frumuna. */
export function Hopur({ n, litur, r = 0.42, f, bungur = false }: { n: number; litur: string; r?: number; f: (i: number, t: number, p: THREE.Vector3) => number; bungur?: boolean }) {
  const st = useMemo(() => new Float32Array(n), [n])
  const leggja = (i: number, t: number, o: THREE.Object3D, dt: number) => { const s = f(i, t, o.position); st[i] += (s - st[i]) * Math.min(1, dt * 4); if (st[i] < 0.02) return false; o.rotation.set(t * 0.2 + i, i * 2, 0); o.scale.setScalar(st[i] * r) }
  return <>
    <Agnir n={n} litur={litur} ljos={0.12} gegn={0.42} f={leggja}><icosahedronGeometry args={[1, 5]} /></Agnir>
    {(bungur ? [0, 1, 2] : [0]).map((k) => <Agnir key={k} n={n} litur={new THREE.Color(litur).multiplyScalar(0.55).getStyle()} ljos={0.2} f={(i, t, o) => { f(i, t, o.position); if (st[i] < 0.02) return false; const a = i + k * 2.1; if (bungur) o.position.add(new THREE.Vector3(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.1).multiplyScalar(r * st[i])); o.scale.setScalar(st[i] * r * (bungur ? 0.34 : 0.58)) }}><icosahedronGeometry args={[1, 3]} /></Agnir>)}
  </>
}
/** Veira með göddum. */
function veirugeo() {
  const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, v = new THREE.Vector3(), d = new THREE.IcosahedronGeometry(1, 1).attributes.position, t: THREE.Vector3[] = []
  for (let i = 0; i < d.count; i++) t.push(new THREE.Vector3().fromBufferAttribute(d, i).normalize())
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const m = Math.max(...t.map((x) => x.dot(v))); p.setXYZ(i, ...(v.multiplyScalar(0.78 + 0.42 * mjuk(0.955, 0.985, m)).toArray() as P3)) }
  g.computeVertexNormals(); return g
}
function stjornugeo(angar = 14, l = 0.9) {
  const g = new THREE.IcosahedronGeometry(1, 14), p = g.attributes.position, v = new THREE.Vector3()
  const t = Array.from({ length: angar }, (_, i) => { const y = 1 - (2 * i + 1) / angar, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)) })
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let m = 0; t.forEach((x, k) => { m = Math.max(m, mjuk(0.9, 1, x.dot(v)) ** 2 * (0.6 + slembi(k) * 0.6)) }); p.setXYZ(i, ...(v.multiplyScalar(0.62 + l * m).toArray() as P3)) }
  g.computeVertexNormals(); return g
}

export type Skrefid = 'rof' | 'bolga' | 'dauf' | 'stor' | 'hiti' | 'motefni' | 'vidgerd' | 'slim' | 'veira' | 'ifn' | 'nk' | 'drap' | 'aftur' | 'hratt' | 'syna' | 'hjalp' | 'plasma' | 'tdrap' | 'minni' | 'muna'
const BMAX = 44
const B = Array.from({ length: BMAX }, (_, i) => ({ p: new THREE.Vector3((slembi(i) - 0.5) * 1.2, 3.6, (slembi(i, 1) - 0.5)), a: 0, lifir: false, bid: i * 0.12, s: slembi(i, 2) * 9 }))
/** Húð með skurði, háræð undir og frumur sem elta bakteríurnar. */
export function Hudvefur({ id }: { id: Skrefid }) {
  const t0 = useRef(0), sid = useRef(''), aed = useRef<THREE.Group>(null), hud = useRef<THREE.MeshPhysicalMaterial>(null), stor = useMemo(() => stjornugeo(9, 0.35), []), mot = useProtein('motefni')
  const N = 9, D = useMemo(() => Array.from({ length: N + 3 }, (_, i) => ({ p: new THREE.Vector3((slembi(i, 3) - 0.5) * 7, -2.6, 0), v: 0 })), []), v = useMemo(() => new THREE.Vector3(), [])
  const fj: Partial<Record<Skrefid, number>> = { rof: 14, bolga: 34, dauf: 40, stor: 34, hiti: 26, motefni: 26, vidgerd: 0, aftur: 12, hratt: 14 }
  const daufir = ['dauf', 'stor', 'hiti', 'motefni'].includes(id), storar = ['stor', 'hiti', 'motefni', 'vidgerd', 'hratt'].includes(id), bolga = !['rof', 'vidgerd', 'aftur'].includes(id), motef = id === 'motefni' || id === 'hratt'
  const kl = (i: number, o: THREE.Vector3) => { const k = i % 3, a = i * 1.7; return o.set([-2.2, 0.6, 2.7][k] + Math.cos(a) * 0.55 * (1 + (i % 5) * 0.22), [-0.3, 0.3, -0.5][k] + Math.sin(a) * 0.5 * (1 + (i % 4) * 0.2), Math.sin(a * 1.3) * 0.5) }
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    if (sid.current !== id) { sid.current = id; t0.current = 0 }
    t0.current += dt
    const mark = fj[id] ?? 0, T = t0.current
    B.forEach((b, i) => {
      if (!b.lifir && i < mark && T > b.bid * (id === 'rof' ? 2 : 0.5) + 0.2 && (id !== 'motefni' && id !== 'hratt' || T < 3)) { b.lifir = true; b.p.set((slembi(i + T) - 0.5) * 0.9, 3.4 + slembi(i, 4), (slembi(i, 1) - 0.5)); if (id !== 'rof' && id !== 'aftur') b.p.set((slembi(i + T, 5) - 0.5) * 7.5, (slembi(i + T, 6) - 0.45) * 2.6, (slembi(i, 1) - 0.5) * 1.4) }
      if (b.lifir && i >= mark) b.lifir = false
      b.a += ((b.lifir ? 1 : 0) - b.a) * Math.min(1, dt * 5)
      if (!b.lifir) return
      if (motef) { kl(i, v); b.p.lerp(v, Math.min(1, dt * mjuk(1, 3, T) * 1.6)) } else {
        const mx = (slembi(i, 7) - 0.5) * 8, my = (slembi(i, 8) - 0.5) * 2.6 - 0.2
        b.p.y > 1.7 ? (b.p.y -= dt * 1.5, b.p.x *= 1 - dt) : (b.p.x += (mx - b.p.x) * dt * 0.35 + Math.sin(T * 1.3 + b.s) * dt * 0.35, b.p.y += (my - b.p.y) * dt * 0.35 + Math.cos(T * 1.1 + b.s * 2) * dt * 0.35)
      }
    })
    D.forEach((d, i) => {
      const st = i >= N, virk = st ? storar : daufir
      if (st && id === 'vidgerd') { d.p.lerp(v.set([-2.3, 0.4, 2.6][i - N], [-0.7, 0.3, -0.5][i - N] + Math.sin(T * 0.5 + i) * 0.15, 0), Math.min(1, dt)); d.v += (1 - d.v) * dt * 2; return }
      if (!virk) { d.p.lerp(v.set((slembi(i, 3) - 0.5) * 7, -3.1, 0), Math.min(1, dt)); d.v += (0 - d.v) * dt * 3; return }
      d.v += (1 - d.v) * dt * 2
      let naest: (typeof B)[0] | null = null, nd = 99
      B.forEach((b, k) => { if (!b.lifir || b.p.y > 1.8 || (k + i) % (st ? 3 : 4) !== 0) return; const q = b.p.distanceTo(d.p); if (q < nd) { nd = q; naest = b } })
      const n = naest as (typeof B)[0] | null
      if (n) { v.copy(n.p).sub(d.p); const L = v.length(); d.p.addScaledVector(v.normalize(), Math.min(L, dt * (st ? 0.75 : 1.15) * mjuk(0.3, 1.5, T))); if (L < (st ? 0.75 : 0.42) && (!motef || T > 4)) n.lifir = false } else d.p.addScaledVector(v.set(Math.sin(T * 0.4 + i), Math.cos(T * 0.5 + i * 2), 0), dt * 0.15)
    })
    if (aed.current) { const m = bolga ? 1.42 : 1; aed.current.scale.y += (m - aed.current.scale.y) * dt * 1.5; aed.current.scale.z = aed.current.scale.y }
    if (hud.current) hud.current.emissive.lerp(new THREE.Color(bolga ? '#a02a20' : '#000000'), dt * 1.5)
  })
  return (
    <group>
      <Agnir n={132} litur="#e3a58c" ljos={0.04} f={(i, _t, o) => { const y = Math.floor(i / 44), x = ((i % 44) % 22) - 10.5, z = Math.floor((i % 44) / 22), X = x * 0.86 + (y % 2) * 0.4, gat = id === 'vidgerd' ? 0 : 0.95 - y * 0.12, k = Math.max(0, gat - Math.abs(X)); o.position.set(X + Math.sign(X || 1) * k * 1.1, 2.15 + y * 0.42 - k * 0.3, -z * 0.8 + 0.2); o.scale.set(0.47, 0.19, 0.42) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
      <group ref={aed} position={[0, -3, 0]}><Aedabutur y={0} r={0.62} l={17} korn={20} /></group>
      <Agnir n={BMAX} litur={FL.bakt} ljos={0.35} f={(i, t, o) => { const b = B[i]; if (b.a < 0.03) return false; o.position.copy(b.p); o.rotation.set(0, 0, b.s + Math.sin(t * 2 + b.s) * 0.5); o.scale.setScalar(b.a) }}><capsuleGeometry args={[0.1, 0.24, 8, 16]} /></Agnir>
      <Hopur n={N} litur={FL.dauf} r={0.4} bungur f={(i, _t, p) => { p.copy(D[i].p); return D[i].v }} />
      <Agnir n={3} litur={FL.stor} ljos={0.12} f={(i, t, o) => { const d = D[N + i]; if (d.v < 0.03) return false; o.position.copy(d.p); o.rotation.set(t * 0.2, t * 0.15 + i, 0); o.scale.setScalar(d.v * (0.86 + Math.sin(t * 1.6 + i) * 0.04)) }}><primitive object={stor} attach="geometry" /></Agnir>
      <Agnir n={60} litur="#ffd23d" r={0.05} ljos={1} f={(i, t, o) => { if (id !== 'bolga') return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set(lerp(-1.6 + (i % 2) * 3.4, (slembi(i, 1) - 0.5) * 7, u), lerp(-0.4, -2.7, u), (slembi(i, 2) - 0.5)); o.scale.setScalar(mjuk(0, 0.1, u) * (1 - mjuk(0.9, 1, u))) }} />
      <Hopur n={2} litur="#8f6ad8" r={0.55} f={(i, _t, p) => { p.set(-1.6 + i * 3.4, -0.4, 0); return id === 'bolga' ? 1 : 0 }} />
      <Agnir n={70} litur="#ff8a3d" r={0.055} ljos={0.9} f={(i, t, o) => { if (id !== 'stor') return false; const b = B[i % 14]; if (!b.lifir) return false; const a = i * 0.9 + t * 0.5; o.position.copy(b.p); o.position.x += Math.cos(a) * 0.24; o.position.y += Math.sin(a) * 0.24 }}><torusGeometry args={[0.045, 0.022, 8, 14]} /></Agnir>
      <Agnir n={50} litur="#ff5a3d" r={0.06} ljos={1} f={(i, t, o) => { if (id !== 'hiti') return false; const u = (slembi(i) + t * 0.14) % 1, d = D[N + (i % 3)].p; o.position.set(lerp(d.x, d.x + 2 + u * 3, mjuk(0.4, 1, u)), lerp(d.y, -3, mjuk(0, 0.6, u)), 0.3); o.scale.setScalar(mjuk(0, 0.1, u) * (1 - mjuk(0.9, 1, u))) }} />
      <Agnir n={26} litur={FL.mot} ljos={0.25} f={(i, _t, o) => { if (!motef) return false; const u = mjuk(0.4 + i * 0.05, 2.6 + i * 0.05, t0.current); kl(i + 3, v); o.position.set(lerp((slembi(i) - 0.5) * 9, v.x + 0.15, u), lerp(-3, v.y + 0.12, u), v.z + 0.25); o.rotation.set(i, i * 1.7, i * 2.3); o.scale.setScalar(0.085 * mjuk(0, 0.15, u) * (1 - mjuk(9, 11, t0.current))) }}><primitive object={mot} attach="geometry" /></Agnir>
      <Merki position={[3.6, 3.75, 0]} texti="Húð" flokkur="daufur" /><Merki position={[3.4, -2.05, 0]} texti={bolga ? 'Háræðin víkkar og lekur' : 'Háræð'} flokkur="daufur" />
      {id !== 'vidgerd' && <Merki position={[1.6, 1.35, 0]} hlid={24} texti="Bakteríur" flokkur="efni" breyta={(e) => e.style.setProperty('--c', FL.bakt)} />}
      {id === 'bolga' && <><Merki position={[-1.6, 0.45, 0]} texti="Mastfruma" /><Merki position={[-3.2, -1.7, 0]} hlid={0} texti="Histamín" flokkur="efni" breyta={(e) => e.style.setProperty('--c', '#ffd23d')} /></>}
      {id === 'dauf' && <Elta d={D[0].p} texti="Daufkyrningur" />}{storar && id !== 'hratt' && <Elta d={D[N].p} texti="Stóræta" hatt={1} />}
      {id === 'stor' && <Merki position={[3.4, 1.35, 0]} hlid={40} texti="Þáttaprótein" flokkur="efni" breyta={(e) => e.style.setProperty('--c', '#ff8a3d')} />}
      {id === 'hiti' && <Merki position={[-1.6, innerWidth < 760 ? -1.35 : -1.9, 0]} hlid={-10} texti="Interleukin-1 til undirstúku" flokkur="efni" breyta={(e) => e.style.setProperty('--c', '#ff5a3d')} />}
      {motef && <Merki position={[-1.7, 1.35, 0]} texti="Mótefni" flokkur="efni" breyta={(e) => e.style.setProperty('--c', FL.mot)} />}
    </group>
  )
}
function Elta({ d, texti, hatt = 0.6 }: { d: THREE.Vector3; texti: string; hatt?: number }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { g.current?.position.set(d.x, d.y + hatt, d.z) })
  return <group ref={g}><Merki position={[0, 0, 0]} texti={texti} /></group>
}

/** Þekja öndunarvegar með einni sýktri frumu. */
export function Ondunarvefur({ id }: { id: Skrefid }) {
  const gler = useGler('#ffb0a0', 0.9), t0 = useRef(0), sid = useRef(''), dead = useRef(0), vg = useMemo(veirugeo, []), kn = useRef<THREE.Group>(null), fr = useRef<(THREE.Group | null)[]>([])
  const X = [-4.6, -2.3, 0, 2.3, 4.6], drepin = id === 'nk' || id === 'drap', veirur = id === 'slim' ? 0 : id === 'veira' ? 40 : 34
  useFrame((_, dt) => {
    if (sid.current !== id) { sid.current = id; t0.current = 0 }
    t0.current += Math.min(dt, 0.05); const T = t0.current
    const m = drepin ? mjuk(4.2, 6, T) : 0; dead.current += (m - dead.current) * Math.min(1, dt * 6)
    const g = fr.current[2]; if (g) { const k = 1 - dead.current; g.scale.set(k + 0.0001, k + 0.0001, k + 0.0001); g.position.x = drepin && T > 3 && k > 0.1 ? Math.sin(T * 40) * 0.04 : 0 }
    if (kn.current) { kn.current.position.set(lerp(6, 0.3, mjuk(0.3, 2.6, T)), lerp(3.6, 2.35, mjuk(0.3, 2.6, T)) + mjuk(6.5, 9, T) * 0.8, 0.9); kn.current.visible = drepin }
  })
  return (
    <group position={[0, -0.6, 0]}>
      {X.map((x, i) => <group key={x} ref={(e) => { fr.current[i] = e }} position={[x, 0, 0]}>
        <mesh material={gler} renderOrder={4} scale={[1.12, 1.75, 1.05]}><sphereGeometry args={[1, 48, 32]} /></mesh>
        <mesh position={[0, -0.6, 0]}><sphereGeometry args={[0.45, 32, 24]} /><meshPhysicalMaterial color="#7a4a9a" roughness={0.5} envMapIntensity={0.3} /></mesh>
      </group>)}
      <Agnir n={120} litur="#ffd9cf" ljos={0.05} f={(i, t, o) => { const c = i % 5, k = Math.floor(i / 5), x = ((k % 8) - 3.5) * 0.17, z = (Math.floor(k / 8) - 1) * 0.3; if (c === 2 && dead.current > 0.5) return false; o.position.set(X[c] + x, 1.72 - x * x * 0.8 - z * z * 0.3, z); o.rotation.z = Math.sin(t * 5 - (X[c] + x) * 1.6) * 0.4; o.translateY(0.24) }}><capsuleGeometry args={[0.025, 0.42, 4, 8]} /></Agnir>
      <Agnir n={70} litur={FL.veira} ljos={0.25} f={(i, t, o) => {
        const u = (slembi(i) + t * 0.1) % 1
        if (id === 'slim') { if (i > 24) return false; o.position.set(-6 + u * 12, 2.45 + Math.sin(i * 3 + t) * 0.25 + slembi(i, 1) * 0.5, (slembi(i, 2) - 0.5) * 1.4); o.rotation.set(t, i, 0); o.scale.setScalar(0.13); return }
        if (i > veirur) return false
        const inni = i < veirur * 0.62, vex = id === 'veira' ? mjuk(i * 0.14, i * 0.14 + 0.6, t0.current) : 1
        if (inni) { if (dead.current > 0.5) return false; const a = i * 2.4 + t * 0.3; o.position.set(Math.cos(a) * (0.25 + slembi(i, 2) * 0.5), 0.25 + Math.sin(a * 1.3) * 0.75, Math.sin(a) * 0.55) } else { if (dead.current > 0.5 && id !== 'nk') return false; o.position.set((slembi(i, 1) - 0.5) * 2 + (slembi(i, 3) - 0.5) * u * 4, 1.6 + u * 1.8, (slembi(i, 2) - 0.5) * 1.6) }
        o.rotation.set(t + i, i, 0); o.scale.setScalar(0.14 * vex * (inni ? 1 : (1 - u)))
      }}><primitive object={vg} attach="geometry" /></Agnir>
      {id === 'slim' && <mesh position={[0, 2.75, 0]}><boxGeometry args={[13, 0.9, 2.2]} /><meshPhysicalMaterial color="#cfe8a8" transparent opacity={0.16} depthWrite={false} roughness={0.2} /></mesh>}
      <Agnir n={110} litur={FL.ifn} r={0.065} ljos={1} f={(i, t, o) => { if (id !== 'ifn') return false; const u = (slembi(i) + t * 0.16) % 1, h = i % 2 ? 1 : -1, l = (slembi(i, 1) > 0.5 ? 2.3 : 4.6) * h; o.position.set(lerp(h * 0.7, l, u), Math.sin(u * 3.1) * (0.6 + slembi(i, 2)) * (slembi(i, 3) > 0.5 ? 1 : -1), 0.9); o.scale.setScalar(mjuk(0, 0.1, u) * (1 - mjuk(0.9, 1, u))) }} />
      {id === 'ifn' && X.filter((x) => x).map((x) => <mesh key={x} position={[x, 0, 0]} scale={[1.24, 1.88, 1.16]} renderOrder={5}><sphereGeometry args={[1, 40, 28]} /><meshBasicMaterial color={FL.ifn} transparent opacity={0.09} depthWrite={false} /></mesh>)}
      <group ref={kn}><mesh><icosahedronGeometry args={[0.72, 8]} /><meshPhysicalMaterial color={id === 'nk' ? FL.nk : FL.tc} emissive={id === 'nk' ? FL.nk : FL.tc} emissiveIntensity={0.15} roughness={0.45} clearcoat={0.5} envMapIntensity={0.35} /></mesh><Merki position={[0, 1.1, 0]} texti={id === 'nk' ? 'NK-fruma' : 'T-drápsfruma'} /></group>
      <Agnir n={36} litur="#ffe27a" r={0.05} ljos={1.2} f={(i, _t, o) => { if (!drepin || t0.current < 2.5 || t0.current > 5.4) return false; const u = (slembi(i) + t0.current * 0.8) % 1; o.position.set(0.25 + (slembi(i, 1) - 0.5) * 0.7, lerp(1.9, 0.4, u), 0.8) }} />
      <Merki position={[0, -2.15, 0]} texti={id === 'slim' ? 'Þekja öndunarvegar' : dead.current > 0.5 ? 'Sýktu frumunni eytt' : 'Sýkt fruma'} flokkur={id === 'slim' ? 'daufur' : ''} breyta={(e) => { if (id !== 'slim') e.textContent = dead.current > 0.5 ? 'Sýktu frumunni eytt' : 'Sýkt fruma' }} />
      {id === 'slim' && <Merki position={[0, 3.55, 0]} texti="Slímið berst með bifhárum að koki" />}{id === 'ifn' && <Merki position={[-3.4, 2.7, 0]} texti="Nágrannar verjast" />}
      {id === 'ifn' && <Merki position={[1.2, 1.9, 1]} hlid={16} texti="Interferón" flokkur="efni" breyta={(e) => e.style.setProperty('--c', FL.ifn)} />}{id === 'veira' && <Merki position={[1, 2.8, 0]} hlid={16} texti="Nýjar veirur" flokkur="efni" breyta={(e) => e.style.setProperty('--c', FL.veira)} />}
    </group>
  )
}

const spiral = (i: number, r: number, p: THREE.Vector3) => { const a = i * 2.39996, d = Math.sqrt(i + 0.4) * r; return p.set(Math.cos(a) * d, Math.sin(a) * d * 0.8, Math.sin(i * 1.9) * 0.6) }
/** Eitill: sýnifruma kemur inn, rétta fruman finnst og fjölgar sér. */
export function Eitilsena({ id, veira, inn }: { id: Skrefid; veira: boolean; /** Hve langt sýnifruman er komin, 0 til 1. Ef því er sleppt kemur hún af sjálfri sér. */ inn?: number }) {
  const gler = useGler('#d8a0ff', 0.8), syni = useMemo(() => stjornugeo(15, 0.95), []), t0 = useRef(0), sid = useRef(''), apc = useRef<THREE.Group>(null), mot = useProtein('motefni')
  const TH: P3 = [-0.6, 0.35, 0.6], BF: P3 = veira ? [2.1, -0.6, 0.6] : [1.9, -0.3, 0.6]
  const eitill = useMemo(() => { const g = new THREE.SphereGeometry(1, 72, 48), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * 5.3, y * 3.3 + 0.9 - 0.9 * Math.cos(x * 1.4) * (y < 0 ? 1.4 : 0.55), p.getZ(i) * 2.2) } g.computeVertexNormals(); return g }, [])
  const rodin = ['syna', 'hjalp', 'plasma', 'tdrap', 'minni', 'muna'].indexOf(id), aktiv = (x: Skrefid) => id === x
  useFrame((_, dt) => {
    if (sid.current !== id) { sid.current = id; t0.current = 0 }
    t0.current += Math.min(dt, 0.05); const u = inn !== undefined ? inn : aktiv('syna') ? mjuk(0.2, 3.2, t0.current) : 1
    if (apc.current) { apc.current.position.set(lerp(-9.5, TH[0] - 1.55, u), lerp(1.6, TH[1] + 0.1, u), 0.6); apc.current.rotation.z = Math.sin(t0.current * 0.8) * 0.08; apc.current.visible = id === 'syna' || id === 'hjalp'; apc.current.scale.setScalar(0.95) }
  })
  const klon = (n: number, o: P3, r: number, tf: number) => (i: number, _t: number, p: THREE.Vector3) => { spiral(i, r, p); const k = mjuk(tf + i * 0.16, tf + 0.8 + i * 0.16, t0.current); p.multiplyScalar(k); p.x += o[0]; p.y += o[1]; p.z += o[2]; return i < n ? Math.max(i ? 0 : 1, k > 0.02 ? 1 : 0) : 0 }
  const V = useMemo(() => new THREE.Vector3(), [])
  return (
    <group position={[EITILL, 0, 0]}>
      <mesh geometry={eitill} material={gler} renderOrder={6} />
      <Hopur n={52} litur="#8790c8" r={0.27} f={(i, t, p) => { const a = i * 2.39996, d = Math.sqrt((i + 1) / 52); p.set(Math.cos(a) * d * 4.4, Math.sin(a) * d * 2.35 + 0.35, -0.9 + (slembi(i, 2) - 0.5) * 0.8); p.y += Math.sin(t * 0.7 + i) * 0.06; return 0.85 }} />
      <group ref={apc}><mesh geometry={syni}><meshPhysicalMaterial color={FL.syni} emissive={FL.syni} emissiveIntensity={0.1} roughness={0.45} clearcoat={0.5} envMapIntensity={0.35} /></mesh>
        <mesh position={[0.92, 0.12, 0.45]}><icosahedronGeometry args={[0.15, 0]} /><meshStandardMaterial color={veira ? FL.veira : FL.bakt} emissive={veira ? FL.veira : FL.bakt} emissiveIntensity={0.6} /></mesh>
        <Merki position={[-0.2, 1.35, 0]} texti="Sýnifruma" /><Merki position={[0.92, -0.35, 0.45]} texti="Mótefnavaki á MHC" flokkur="daufur" /></group>
      <Hopur n={9} litur={FL.th} r={0.5} f={(i, t, p) => { if (id === 'muna') return 0; const s = klon(id === 'syna' ? 1 : 9, TH, 0.62, 0.4)(i, t, p); return id === 'minni' ? (i % 4 ? 0 : 0) : (id === 'plasma' || id === 'tdrap') && i > 3 ? 0 : s }} />
      {(id === 'hjalp' || id === 'plasma' || id === 'tdrap') && <Agnir n={60} litur="#fff08a" r={0.055} ljos={1.1} f={(i, t, o) => { const u = (slembi(i) + t * 0.2) % 1, a = slembi(i, 1) * TAU, m = id === 'hjalp' ? 0 : 1; o.position.set(TH[0] + Math.cos(a) * u * 2 * (1 - m) + m * u * (BF[0] - TH[0]) + (slembi(i, 2) - 0.5) * m, TH[1] + Math.sin(a) * u * 1.7 * (1 - m) + (slembi(i, 3) - 0.5) * m + m * u * (BF[1] - TH[1]), 1); o.scale.setScalar(mjuk(0, 0.1, u) * (1 - mjuk(0.85, 1, u))) }} />}
      <Hopur n={14} litur={veira ? FL.tc : FL.plasma} r={veira ? 0.5 : 0.56} f={(i, t, p) => { const nu = id === 'plasma' || id === 'tdrap'; if (id === 'muna') { const s = klon(14, [0.4, 0.2, 0.6], 0.72, 0.9)(i, t, p); return t0.current > 1 && i % 5 ? s : 0 } if (!nu) { p.set(...BF); return i || rodin > 2 ? 0 : 0.8 } const s = klon(14, BF, 0.68, 0.9)(i, t, p); if (veira && i > 5) { const k = mjuk(4 + i * 0.25, 7 + i * 0.25, t0.current); p.x += k * 7; p.y += k * 0.6; return k > 0.97 ? 0 : s } return s }} />
      {!veira && <Agnir n={70} litur={FL.mot} ljos={0.25} f={(i, _t, o) => { if (id !== 'plasma' && id !== 'muna' || t0.current < 2.8) return false; const u = (slembi(i) + t0.current * 0.09) % 1; spiral(i % 14, 0.68, V); o.position.set(BF[0] + V.x + u * (3 + slembi(i, 1) * 3), BF[1] + V.y + (slembi(i, 2) - 0.5) * u * 2.4, 1 + slembi(i, 3) * 0.5); o.rotation.set(i + u * 4, i * 2 + u * 3, i); o.scale.setScalar(0.075 * mjuk(0, 0.1, u) * (1 - mjuk(0.85, 1, u))) }}><primitive object={mot} attach="geometry" /></Agnir>}
      <Hopur n={8} litur={FL.minni} r={0.46} f={(i, _t, p) => { p.set(-3 + (i % 4) * 1.9, 1.05 - Math.floor(i / 4) * 1.5, 0.9); return id === 'minni' ? mjuk(0.3 + i * 0.2, 0.8 + i * 0.2, t0.current) : id === 'muna' ? 1 : 0 }} />
      <Merki position={[0, 3.55, 0]} texti="Eitill" flokkur="daufur" />
      {rodin >= 0 && rodin < 4 && <Merki position={[TH[0], TH[1] - (id === 'syna' ? 0.95 : 1.9), 0.6]} texti="T-hjálparfruma" />}
      {(id === 'plasma') && <Merki position={[BF[0] + 0.4, BF[1] + 2.35, 0.6]} texti="B-fruma verður að plasmafrumum" />}{id === 'tdrap' && <Merki position={[BF[0] + 0.4, BF[1] + 2.35, 0.6]} texti="T-drápsfrumur fjölga sér" />}
      {(id === 'minni' || id === 'muna') && <Merki position={[-3, 1.95, 0.9]} texti="Minnisfrumur" />}{id === 'muna' && <Merki position={[1.8, -2.15, 0.6]} texti="Virkar frumur strax" />}
      {(id === 'hjalp' || id === 'plasma') && <Merki position={[-0.4, -2.3, 1]} texti="Interleukin-2" flokkur="efni" breyta={(e) => e.style.setProperty('--c', '#fff08a')} />}
    </group>
  )
}

export const LOGUN: [string, ReactNode][] = [
  ['kúla', <sphereGeometry args={[0.2, 24, 18]} />], ['teningur', <boxGeometry args={[0.32, 0.32, 0.32]} />], ['keila', <coneGeometry args={[0.22, 0.42, 24]} />], ['hringur', <torusGeometry args={[0.18, 0.075, 14, 28]} />], ['demantur', <octahedronGeometry args={[0.26]} />],
  ['skífa', <cylinderGeometry args={[0.24, 0.24, 0.1, 28]} />], ['hylki', <capsuleGeometry args={[0.1, 0.32, 8, 18]} />], ['fjórflötungur', <tetrahedronGeometry args={[0.29]} />], ['sexhyrningur', <cylinderGeometry args={[0.24, 0.24, 0.26, 6]} />],
]
const AT = Array.from({ length: 10 }, (_, i) => { const y = 1 - (2 * i + 1) / 10, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)) })
const Y = new THREE.Vector3(0, 1, 0)
function Bfruma({ i, stad, rett = [1.1, 0, 0], log, ham, onVelja }: { i: number; stad: P3; /** Þar sem rétta fruman bindur vakann. */ rett?: P3; log: number; ham: 'bid' | 'rangt' | 'rett' | 'hverfur'; onVelja: () => void }) {
  const g = useRef<THREE.Group>(null), t = useRef(i), [yfir, setYfir] = useState(false), m = useGler(FL.b, 1)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const e = g.current; if (!e) return; const k = Math.min(1, dt * 4); e.visible = ham !== 'hverfur' || e.scale.x > 0.02; const mark = ham === 'rett' ? 1.35 : ham === 'hverfur' ? 0.0001 : yfir ? 1.12 : 1; e.scale.setScalar(lerp(e.scale.x, mark, k)); e.position.x = lerp(e.position.x, ham === 'rett' ? rett[0] : stad[0], k) + (ham === 'rangt' ? Math.sin(t.current * 34) * 0.05 : 0); e.position.y = lerp(e.position.y, ham === 'rett' ? rett[1] : stad[1] + Math.sin(t.current + i) * 0.05, k); e.rotation.y = Math.sin(t.current * 0.4 + i) * 0.35 })
  return (
    <group ref={g} position={stad} onClick={(e) => { e.stopPropagation(); if (ham === 'bid' || ham === 'rangt') onVelja() }} onPointerOver={(e) => { e.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' }} onPointerOut={() => { setYfir(false); document.body.style.cursor = '' }}>
      <mesh material={m} renderOrder={3}><sphereGeometry args={[0.72, 36, 26]} /></mesh><mesh><sphereGeometry args={[0.42, 28, 20]} /><meshPhysicalMaterial color={ham === 'rett' ? FL.minni : '#7a52c8'} roughness={0.45} envMapIntensity={0.3} /></mesh>
      {AT.map((v, k) => <group key={k} position={v.clone().multiplyScalar(0.72)} quaternion={new THREE.Quaternion().setFromUnitVectors(Y, v)}><mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.035, 0.035, 0.2, 10]} /><meshStandardMaterial color="#e8dcff" /></mesh><mesh position={[0, 0.3, 0]} scale={0.82}>{LOGUN[log][1]}<meshPhysicalMaterial color="#e8dcff" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} /></mesh></group>)}
    </group>
  )
}
export type KlonStig = 'leita' | 'bundin' | 'fjolgun' | 'motefni' | 'bilud'
/** Klónval: smelltu á B-frumuna sem hefur viðtaka sem passar við mótefnavakann. */
const KLONB = { a: [-4, 0] as const, b: [-1.35, 0] as const, rett: [1.1, 0, 0] as P3, kl: [2.4, 0] as const, st: (i: number): P3 => [0.4 + (i % 3) * 2.15, (1 - Math.floor(i / 3)) * 2.25, (slembi(i) - 0.5) * 0.6], nafn: [2.55, 3.5, 0] as P3, nv: -1.85 }
/** Sama sena fyrir síma: sýkillinn er efst og frumurnar undir honum. */
const KLONL = { a: [0, 3] as const, b: [0, 2.1] as const, rett: [0, -0.35, 0] as P3, kl: [0, -1.2] as const, st: (i: number): P3 => [(i % 3 - 1) * 2.1, 0.35 - Math.floor(i / 3) * 2.15, (slembi(i) - 0.5) * 0.4], nafn: [0, -3.45, 0] as P3, nv: 1.65 }
export function Klonsena({ vaki, rod, stig, rangt, onVelja, lodrett }: { lodrett?: boolean; vaki: number; rod: number[]; stig: KlonStig; rangt: number | null; onVelja: (i: number) => void }) {
  const L = lodrett ? KLONL : KLONB, t0 = useRef(0), sid = useRef(''), mot = useProtein('motefni'), syk = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (sid.current !== stig) { sid.current = stig; t0.current = 0 } t0.current += Math.min(dt, 0.05); if (syk.current) { syk.current.rotation.y += dt * 0.35; const n = stig === 'leita' ? L.a : L.b, kk = Math.min(1, dt * 2.4); syk.current.position.x += (n[0] - syk.current.position.x) * kk; syk.current.position.y += (n[1] - syk.current.position.y) * kk; const s = stig === 'motefni' ? 1 - mjuk(5, 7, t0.current) : 1; syk.current.scale.setScalar(s + 0.0001) } })
  const V = useMemo(() => new THREE.Vector3(), [])
  return (
    <group>
      <group ref={syk} position={[stig === 'leita' ? L.a[0] : L.b[0], L.a[1], 0]}><mesh><icosahedronGeometry args={[1, 10]} /><meshPhysicalMaterial color="#6fae3a" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh>{AT.map((v, k) => <group key={k} position={v.clone().multiplyScalar(1)} quaternion={new THREE.Quaternion().setFromUnitVectors(Y, v)}><mesh position={[0, 0.2, 0]} scale={1.15}>{LOGUN[vaki][1]}<meshPhysicalMaterial color="#ffd23d" emissive="#ffb03d" emissiveIntensity={0.25} roughness={0.35} clearcoat={0.6} envMapIntensity={0.35} /></mesh></group>)}</group>
      {rod.map((l, i) => <Bfruma key={`${vaki}-${i}`} i={i} log={l} stad={L.st(i)} rett={L.rett} ham={stig === 'leita' ? (rangt === i ? 'rangt' : 'bid') : l === vaki && (stig === 'bundin' || stig === 'bilud') ? 'rett' : 'hverfur'} onVelja={() => onVelja(i)} />)}
      <Hopur n={22} litur={FL.plasma} r={0.5} f={(i, _t, p) => { if (stig !== 'fjolgun' && stig !== 'motefni') return 0; const k = stig === 'motefni' ? 1 : mjuk(0.1 + i * 0.14, 0.9 + i * 0.14, t0.current); spiral(i, 0.72, p).multiplyScalar(k); p.x += L.kl[0]; p.y += L.kl[1]; return i % 5 === 2 ? 0 : 1 }} />
      <Hopur n={22} litur={FL.minni} r={0.46} f={(i, _t, p) => { if (stig !== 'fjolgun' && stig !== 'motefni') return 0; const k = stig === 'motefni' ? 1 : mjuk(0.1 + i * 0.14, 0.9 + i * 0.14, t0.current); spiral(i, 0.72, p).multiplyScalar(k); p.x += L.kl[0]; p.y += L.kl[1]; return i % 5 === 2 ? 1 : 0 }} />
      {stig === 'motefni' && <Agnir n={60} litur={FL.mot} ljos={0.25} f={(i, _t, o) => { const u = mjuk(i * 0.04, 1.6 + i * 0.05, t0.current), v = AT[i % 10]; spiral(i % 22, 0.72, V); o.position.set(lerp(L.kl[0] + V.x, L.b[0] + v.x * 1.5, u), lerp(L.kl[1] + V.y, L.b[1] + v.y * 1.5, u) + Math.sin(u * 3) * 0.6, lerp(V.z, v.z * 1.5, u)); o.rotation.set(i, i * 1.6 + u * 3, i * 2.2); o.scale.setScalar(0.12 * mjuk(0, 0.1, u) * (1 - mjuk(5, 7, t0.current))) }}><primitive object={mot} attach="geometry" /></Agnir>}
      {stig === 'fjolgun' && <Fljot leid={[[L.kl[0], L.kl[1] + 3.6, 0.8], [L.kl[0], L.kl[1] + 1.8, 0.8], [L.kl[0], L.kl[1], 0.8]]} n={40} litur="#fff08a" r={0.07} ljos={1} magn={() => 1} hradi={0.4} dreif={0.7} />}
      <Merki position={lodrett ? [stig === 'leita' ? L.a[0] : L.b[0], (stig === 'leita' ? L.a[1] : L.b[1]) + L.nv, 0] : [stig === 'leita' ? -4 : -1.35, L.nv, 0]} texti="Mótefnavaki" />
      {stig === 'leita' ? <Merki position={L.nafn} texti="B-frumur, hver með sinn viðtaka" flokkur={lodrett ? 'daufur i-leik' : 'daufur'} /> : stig === 'bundin' || stig === 'bilud' ? <Merki position={lodrett ? [0, -1.75, 0] : [1.1, 1.5, 0]} texti="Rétta B-fruman" /> : <><Merki position={lodrett ? [-1.5, -4.1, 0] : [2.4, -3.2, 0]} hlid={-10} texti="Plasmafrumur" flokkur="efni" breyta={(e) => e.style.setProperty('--c', FL.plasma)} /><Merki position={lodrett ? [1.5, -4.1, 0] : [2.4, -3.2, 0]} hlid={10} texti="Minnisfrumur" flokkur="efni" breyta={(e) => e.style.setProperty('--c', FL.minni)} /></>}
    </group>
  )
}

/** Raunverulegt mótefni með breytilegu endana lýsta. */
export function Motefnasena({ hluti }: { hluti: 'heild' | 'endar' | 'stofn' | 'bundid' }) {
  const geo = useProtein('motefni'), s = stodvar.motefni as { endar: number[][]; fc: number[] }, u = useMemo(() => ({ uE: { value: 0 }, uF: { value: 0 }, a: { value: new THREE.Vector3(...(s.endar[0] as P3)) }, b: { value: new THREE.Vector3(...(s.endar[1] as P3)) }, c: { value: new THREE.Vector3(...(s.fc as P3)) } }), [s])
  const m = useMemo(() => { const m = new THREE.MeshPhysicalMaterial({ color: '#5f9fd8', roughness: 0.42, clearcoat: 0.45, envMapIntensity: 0.35 }); m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, u); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=position;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vQ;uniform vec3 a,b,c;uniform float uE,uF;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat e=max(smoothstep(2.1,1.2,distance(vQ,a)),smoothstep(2.1,1.2,distance(vQ,b)));float f=smoothstep(2.4,1.7,distance(vQ,c));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.6,.12),e*uE);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.35,.9),f*uF);diffuseColor.rgb*=1.-.6*(max(uE*(1.-e),uF*(1.-f)))*step(.02,max(uE*(1.-.0)*.5,uF));') }; return m }, [u])
  const g = useRef<THREE.Group>(null), bk = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => { const k = Math.min(1, dt * 3); u.uE.value += ((hluti === 'endar' || hluti === 'bundid' ? 0.95 : 0.25) - u.uE.value) * k; u.uF.value += ((hluti === 'stofn' ? 0.95 : 0) - u.uF.value) * k; if (g.current) g.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.35; bk.current?.children.forEach((c) => c.scale.setScalar(lerp(c.scale.x, hluti === 'bundid' ? 1 : 0.0001, k))) })
  return (
    <group ref={g} position={[1.1, -0.3, 0]} scale={0.64}>
      <mesh geometry={geo} material={m} />
      <group ref={bk}>{s.endar.map((e, i) => { const v = new THREE.Vector3(...(e as P3)), d = v.clone().sub(new THREE.Vector3(...(s.fc as P3))).normalize(); return <mesh key={i} position={v.addScaledVector(d, 2.1)} scale={0.0001}><icosahedronGeometry args={[1.5, 10]} /><meshPhysicalMaterial color="#6fae3a" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh> })}</group>
      {s.endar.map((e, i) => <Merki key={i} position={e as P3} hlid={i ? 60 : -60} texti="Bindistaður" flokkur={hluti === 'endar' || hluti === 'bundid' ? 'lina' : 'daufur lina'} />)}
    </group>
  )
}

/** Einfalt líkan af mótefnasvari. Sýnir lögun ferilsins á bls. 421, ekki mæld gildi. */
const MI0 = () => ({ p: 0, v: 0, m: 0, g: 0, minni: 0, r: -1, hratt: false, saga: [] as [number, number, number][], t: 0, veik: 0 })
export const MI = MI0()
export const nullaMinni = () => { Object.assign(MI, MI0()) }
/** Hnykkur: byrjar við a, endar við b. */
const hnykk = (r: number, a: number, b: number) => (r > a && r < b ? Math.sin(((r - a) / (b - a)) * Math.PI) : 0)
export function tifMinni(dt: number) {
  const h = dt, man = MI.minni > 0.3
  if (MI.r < 0 && (MI.v > 0 || MI.p > (man ? 0 : 0.1))) { MI.r = 0; MI.hratt = man }
  const r = MI.r
  if (r >= 0) MI.r += h
  // Fyrsta svar: nokkurra daga bið, IgM á undan IgG. Seinna svar: nær strax og mest IgG.
  MI.m = Math.max(0, MI.m + ((MI.hratt ? hnykk(r, 0.6, 3.4) * 0.28 : hnykk(r, 3, 6.6) * 0.34) - MI.m * 0.28) * h)
  MI.g = Math.max(0, MI.g + ((MI.hratt ? hnykk(r, 0.5, 4.4) * 1.05 : hnykk(r, 5, 9.4) * 0.28) - MI.g * (MI.hratt ? 0.06 : 0.1)) * h)
  if (!MI.hratt && r > 5) MI.minni = Math.min(1, MI.minni + h * 0.28)
  if (r > (MI.hratt ? 5 : 10)) MI.r = -1
  if (MI.p > 0) { MI.p = Math.min(1, MI.p + MI.p * (1.05 * (1 - MI.p) - (MI.m + MI.g) * 4.2) * h); if (MI.p < 0.004) MI.p = 0 }
  MI.v = Math.max(0, MI.v - h * 0.14); MI.veik = MI.p > 0.3 ? 1 : 0; MI.t += h
  if (MI.t > 0.12) { MI.t = 0; MI.saga.push([MI.m, MI.g, MI.p]); if (MI.saga.length > 300) MI.saga.shift() }
}
export function Minnissena() {
  const mot = useProtein('motefni')
  useFrame((_, dt) => tifMinni(Math.min(dt, 0.05)))
  const st = useMemo(() => ({ p: new Float32Array(60), g: new Float32Array(90) }), [])
  return (
    <group position={[0.4, 0.4, 0]}>
      <Aedabutur y={0} r={2.1} l={13} korn={16} />
      <Agnir n={60} litur={FL.bakt} ljos={0.35} f={(i, t, o, dt) => { st.p[i] += ((i < MI.p * 62 ? 1 : 0) - st.p[i]) * Math.min(1, dt * 4); if (st.p[i] < 0.03) return false; const u = (slembi(i) + t * 0.03) % 1; o.position.set((u - 0.5) * 12, (slembi(i, 1) - 0.5) * 3 + Math.sin(t + i) * 0.1, (slembi(i, 2) - 0.5) * 2.4); o.rotation.z = i + Math.sin(t * 2 + i) * 0.4; o.scale.setScalar(st.p[i] * 1.2 * mjuk(0, 0.04, u) * (1 - mjuk(0.96, 1, u))) }}><capsuleGeometry args={[0.1, 0.24, 8, 16]} /></Agnir>
      <Agnir n={90} litur="#fff" lita={(i, c) => { const h = MI.m / (MI.m + MI.g + 0.001); c.set(slembi(i, 6) < h ? '#ff9ac8' : FL.mot) }} f={(i, t, o, dt) => { st.g[i] += ((i < (MI.m + MI.g) * 62 ? 1 : 0) - st.g[i]) * Math.min(1, dt * 3); if (st.g[i] < 0.03) return false; const u = (slembi(i, 3) + t * 0.045) % 1; o.position.set((u - 0.5) * 12, (slembi(i, 4) - 0.5) * 3.2, (slembi(i, 5) - 0.5) * 2.6 + 0.4); o.rotation.set(t * 0.5 + i, i * 2, i); o.scale.setScalar(0.1 * st.g[i] * mjuk(0, 0.04, u) * (1 - mjuk(0.96, 1, u))) }}><primitive object={mot} attach="geometry" /></Agnir>
      <Hopur n={7} litur={FL.minni} r={0.5} f={(i, t, p) => { p.set(-4.2 + i * 1.4, 3.15 + Math.sin(t + i) * 0.08, 0); return i < MI.minni * 7 ? 1 : 0 }} />
      <Merki position={[0, 2.45, 0]} texti="" breyta={(e) => { e.textContent = MI.minni > 0.3 ? 'Minnisfrumur tilbúnar' : 'Engar minnisfrumur' }} />
    </group>
  )
}
