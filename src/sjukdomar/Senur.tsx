import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { Aedabutur } from '../hormon/Ahrif'
import { Agnir, Fljot } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { HR } from '../svid/hradi'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { useProtein } from '../melting/EnsimSenur'

export type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
export function useNet(skra: string) {
  const { scene } = useLikanskra(`./models/${skra}.glb`)
  return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene])
}
export const useVef = (v: Vefjagerd) => useMemo(() => vefjaefni(v), [])
/** Gildi sem eltir markgildi mjúklega. Það gengur líka í pásu svo smellir skili sér. */
export function useMjukt(mark: number, hradi = 1.4) { const r = useRef(mark); useFrame((_, dt) => { r.current += (mark - r.current) * Math.min(1, Math.min(HR.stopp ? HR.raun : dt, 0.05) * hradi) }); return r }
/** Tími síðan lykill breyttist. */
export function useTimi(lykill: unknown) { const r = useRef(0), s = useRef(lykill); useFrame((_, dt) => { if (s.current !== lykill) { s.current = lykill; r.current = 0 } r.current += Math.min(dt, 0.05) }); return r }
/** DNA eða RNA eftir ferli: f(u) gefur miðlínu. */
export function Helix({ f, n = 60, litir = ['#5aa8ff', '#ffb45a'], r = 0.16, snun = 26, einn = false, syna, k = 0.05 }: { f: (u: number, o: THREE.Vector3) => void; n?: number; litir?: [string, string]; r?: number; snun?: number; einn?: boolean; syna?: (u: number) => boolean; k?: number }) {
  const a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), []), h = useMemo(() => new THREE.Vector3(), []), z = useMemo(() => new THREE.Vector3(), []), m = einn ? 1 : 2
  const L = useMemo(() => litir.map((x) => new THREE.Color(x)), [litir.join()])
  const stad = (u: number, p: number, o: THREE.Vector3) => { f(u, a); f(Math.min(1, u + 0.01), b); b.sub(a).normalize(); h.set(0.2, 0.1, 1).cross(b).normalize(); z.copy(b).cross(h); const w = u * snun + p * Math.PI; return o.copy(a).addScaledVector(h, Math.cos(w) * r * (einn ? 0.35 : 1)).addScaledVector(z, Math.sin(w) * r * (einn ? 0.35 : 1)) }
  return <>
    <Agnir n={n * m} litur="#fff" lita={(i, c) => { c.copy(L[i % m]) }} f={(i, _t, o) => { const u = Math.floor(i / m) / (n - 1); if (syna && !syna(u)) return false; stad(u, i % m, o.position) }}><sphereGeometry args={[k, 10, 8]} /></Agnir>
    {!einn && <Agnir n={Math.floor(n / 2)} litur="#c9c0dc" ljos={0.1} f={(i, _t, o) => { const u = (i * 2) / (n - 1); if (syna && !syna(u)) return false; f(u, a); f(Math.min(1, u + 0.01), b); b.sub(a).normalize(); h.set(0.2, 0.1, 1).cross(b).normalize(); z.copy(b).cross(h); const w = u * snun; h.multiplyScalar(Math.cos(w)).addScaledVector(z, Math.sin(w)); o.position.copy(a); o.quaternion.setFromUnitVectors(z.set(0, 1, 0), h); o.scale.set(1, r * 2, 1) }}><cylinderGeometry args={[k * 0.4, k * 0.4, 1, 6]} /></Agnir>}
  </>
}
const GA = 2.399963
export const gull = (n: number) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(i * GA) * r, y, Math.sin(i * GA) * r) })

/* ---------- Krabbamein ---------- */
export type Hogg = 'tjara' | 'utfjolu' | 'hpv'
const UPPI: { p: THREE.Vector3; d: number }[] = [], NIDRI: { p: THREE.Vector3; d: number }[] = []
for (let i = 0; i < 2600; i++) { const p = new THREE.Vector3((slembi(i, 1) - 0.5) * 7.4, slembi(i, 2) * 3 - 0.35, -slembi(i, 3) * 3 + 0.25), d = Math.hypot(p.x / 3.1, (p.y + 0.2) / 2.5, (p.z + 1.1) / 2.4); if (d < 1 && UPPI.every((q) => q.p.distanceTo(p) > 0.56)) UPPI.push({ p, d }) }
for (let i = 0; i < 2000; i++) { const p = new THREE.Vector3((slembi(i, 4) - 0.5) * 6, -0.75 - slembi(i, 5) * 1.9, -slembi(i, 6) * 2.4 + 0.1), v = 1.9 - (-0.75 - p.y) * 0.75 + 0.7 * Math.sin(p.x * 2.6 + 1) * (0.4 - p.y * 0.3); if (Math.abs(p.x) < v && NIDRI.every((q) => q.p.distanceTo(p) > 0.54)) NIDRI.push({ p, d: -0.75 - p.y + Math.abs(p.x) * 0.25 }) }
UPPI.sort((a, b) => a.d - b.d); NIDRI.sort((a, b) => a.d - b.d)
const AEXLI = [...UPPI, ...NIDRI], FOR = AEXLI.map((c, i) => { let k = 0, m = 9; for (let j = 0; j < i; j++) { const q = AEXLI[j].p.distanceTo(c.p); if (q < m) { m = q; k = j } } return k })
const FJ = [0, 26, 120, UPPI.length, UPPI.length, UPPI.length], FN = [0, 0, 0, 0.55, 1, 1]
const GR: P3[][] = [[[-3.2, -2.9, -0.6], [-2.8, -2.2, -0.3], [-1.9, -1.7, 0.1], [-1.3, -0.9, 0.25], [-1.6, 0.2, 0.3], [-1, 1.1, 0.35]], [[-1.4, -2.9, -0.3], [-1.1, -2.2, 0.15], [-0.4, -1.5, 0.35], [-0.5, -0.4, 0.4], [0.1, 0.6, 0.42]], [[2.9, -2.9, -0.6], [2.4, -2.1, -0.1], [1.6, -1.5, 0.25], [1.5, -0.4, 0.35], [1.9, 0.5, 0.3], [1.4, 1.3, 0.3]], [[-1.9, -1.7, 0.1], [-2.5, -0.8, 0.1], [-2.6, 0.2, 0.15]], [[1.6, -1.5, 0.25], [0.8, -0.8, 0.45], [0.9, 0.3, 0.45], [0.4, 1.5, 0.35]], [[-0.4, -1.5, 0.35], [0.4, -1, 0.45], [0.6, -0.2, 0.48]]]
/** Þekjuvefur þar sem stökkbreytt fruma fjölgar sér. stig 0 til 5. eydd: flestar frumurnar hverfa. merki kemur í stað merkjanna á myndinni. */
export function Aexli({ stig, hogg, eydd = false, merki }: { stig: number; hogg: { teg: Hogg; n: number } | null; eydd?: boolean; merki?: string }) {
  const g = useNet('sjuk'), st = useMemo(() => new Float32Array(AEXLI.length), []), timi = useTimi(hogg?.n ?? 0), aedar = useMjukt(stig >= 4 ? 1 : 0, 0.7), rof = useMjukt(stig >= 3 ? 1 : 0, 1), ref = useRef<(THREE.Mesh | null)[]>([])
  const heil = useVef({ a: '#e9a99a', b: '#c06a66', tid: 3, hryf: 0.01, gljai: 0.4 }), illt = useVef({ a: '#9a5fb0', b: '#4e2a66', tid: 2.4, hryf: 0.03, gljai: 0.5 }), jord = useVef({ a: '#b8605c', b: '#7a2f38', tid: 1.4, hryf: 0.03, gljai: 0.2 })
  const nh = 15 * 5, heilir = useMemo(() => new THREE.InstancedMesh(g.thekja, heil, nh), [g]), krab = useMemo(() => [0, 1, 2].map((k) => new THREE.InstancedMesh(g[`krabbi${k}`], illt, Math.ceil(AEXLI.length / 3))), [g]), hs = useMemo(() => new Float32Array(nh).fill(1), [])
  const o = useMemo(() => new THREE.Object3D(), []), ror = useMemo(() => GR.map((p, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 70, i > 2 ? 0.07 : 0.1, 12)), []), raud = useVef({ a: '#d8303a', b: '#8a1420', tid: 6, hryf: 0.01 })
  useEffect(() => { for (const m of [heilir, ...krab]) { m.frustumCulled = false; m.raycast = () => {}; o.scale.setScalar(0); o.updateMatrix(); for (let i = 0; i < m.count; i++) m.setMatrixAt(i, o.matrix) } }, [heilir, krab])
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), t = clock.elapsedTime, a = FJ[stig], b = NIDRI.length * FN[stig], rad = stig ? AEXLI[Math.max(0, a - 1)].d : 0
    for (let i = 0; i < nh; i++) {
      const r = Math.floor(i / 15), x = ((i % 15) - 7 + (r % 2) * 0.5) * 0.86, z = -r * 0.72 + 0.1, inni = stig > 0 && Math.hypot(x / 3.1, 0.1, (z + 1.1) / 2.4) < rad + (stig > 1 ? 0.12 : 0.02)
      hs[i] += ((inni ? 0 : 1) - hs[i]) * Math.min(1, dt * 1.6); o.position.set(x + Math.sign(x) * mjuk(0, 3, stig) * 0.25, 0.02 * Math.sin(t + i), z); o.rotation.set(0, 0, stig > 1 ? -Math.sign(x) * 0.16 * Math.max(0, 1 - Math.abs(Math.abs(x) - 3) / 2.4) : 0); o.scale.setScalar(0.9 * hs[i] + 0.0001); o.updateMatrix(); heilir.setMatrixAt(i, o.matrix)
    }
    heilir.instanceMatrix.needsUpdate = true
    AEXLI.forEach((c, i) => {
      const inn = eydd ? i < 18 : i < UPPI.length ? i < a : i - UPPI.length < b, f = st[FOR[i]]
      st[i] += ((inn && (i === 0 || f > 0.35) ? 1 : 0) - st[i]) * Math.min(1, dt * (inn ? 2.2 : 4)); const s = st[i]
      o.position.copy(AEXLI[FOR[i]].p).lerp(c.p, Math.min(1, s * 1.2)); o.position.y += 0.02 * Math.sin(t * 1.4 + i); o.rotation.set(i, i * 2 + t * 0.03, 0); o.scale.setScalar((0.34 + 0.1 * slembi(i)) * s + 0.0001); o.updateMatrix(); krab[i % 3].setMatrixAt(Math.floor(i / 3), o.matrix)
    })
    krab.forEach((m) => { m.instanceMatrix.needsUpdate = true })
    ref.current.forEach((m, i) => { if (m) { const n = m.geometry.index!.count; m.geometry.setDrawRange(0, Math.floor((n * Math.min(1, Math.max(0, aedar.current * 1.7 - (i > 2 ? 0.7 : 0)))) / 36) * 36); m.visible = aedar.current > 0.02 } })
  })
  const teg = hogg?.teg
  return (
    <group position={[0.6, 0.6, 0]}>
      <primitive object={heilir} />{krab.map((m, i) => <primitive key={i} object={m} />)}
      <Agnir n={56} litur="#f3dcb8" ljos={0.12} f={(i, _t, q) => { const x = (i - 27.5) * 0.235, n = Math.abs(x) < 2.1; q.position.set(x, -0.8 - (n ? rof.current * (0.2 + slembi(i) * 0.3) : 0), -1.4); q.rotation.z = n ? rof.current * (slembi(i, 1) - 0.5) * 1.6 : 0; if (n) q.scale.setScalar(1 - rof.current * (0.45 + 0.55 * slembi(i, 2))) }}><boxGeometry args={[0.24, 0.07, 3.3]} /></Agnir>
      <mesh position={[0, -3.45, -1.7]} material={jord} raycast={() => null}><boxGeometry args={[14.5, 5.1, 2.1, 1, 1, 1]} /></mesh>
      <group position={[0, 0, 0.1]}><Aedabutur y={-3.15} r={0.52} l={14.5} korn={26} /></group>
      {ror.map((r, i) => <mesh key={i} ref={(m) => { ref.current[i] = m }} geometry={r} material={raud} raycast={() => null} />)}
      {stig === 4 && <Fljot leid={[[0, 0.2, 0.7], [-0.6, -1.5, 0.8], [-1, -2.9, 0.6]]} n={36} litur="#ffd84a" r={0.055} ljos={0.9} dreif={0.9} hradi={0.22} magn={() => 1} />}
      {stig === 5 && <Agnir n={22} litur="#a868c4" ljos={0.25} f={(i, t, q) => { const u = (slembi(i) + t * 0.055) % 1; if (u < 0.3) { const k = u / 0.3; q.position.set(lerp(0.6 + slembi(i, 1), 1.9, k), lerp(-1.6, -3.1, k), lerp(0.4, 0.15, k)) } else { q.position.set(lerp(1.9, 8.5, (u - 0.3) / 0.7), -3.15 + 0.22 * Math.sin(t + i), 0.15 + 0.15 * Math.cos(t + i * 2)) } q.rotation.set(t + i, i, 0); q.scale.setScalar(0.24 * Math.min(1, u * 14)) }}><primitive object={g.krabbi0} attach="geometry" /></Agnir>}
      {teg && <Agnir key={`${teg}${hogg!.n}`} n={teg === 'utfjolu' ? 14 : 26} litur={teg === 'tjara' ? '#8a7a58' : teg === 'utfjolu' ? '#b48aff' : '#7fd66a'} ljos={teg === 'utfjolu' ? 2.4 : 0.3} f={(i, _t, q) => { const T = timi.current - slembi(i) * 0.7, u = T / 1.1; if (u < 0 || u > 1) return false; const x = (slembi(i, 1) - 0.5) * (teg === 'utfjolu' ? 2 : 3.4); q.position.set(x * (1 - u * 0.6) + (teg === 'tjara' ? 0.3 * Math.sin(T * 6 + i) : 0) + (1 - u) * 1.6, lerp(5, stig > 1 ? 1.6 : 0.6, u), 0.5 + slembi(i, 2) * 0.5); q.rotation.z = teg === 'utfjolu' ? -0.38 : T * 3; q.scale.setScalar(Math.min(1, (1 - u) * 6)) }}>{teg === 'utfjolu' ? <capsuleGeometry args={[0.035, 0.9, 6, 10]} /> : teg === 'tjara' ? <icosahedronGeometry args={[0.13, 1]} /> : <dodecahedronGeometry args={[0.13, 0]} />}</Agnir>}
      {stig < 3 && <Merki position={[2.6, -0.8, 0.3]} hlid={40} texti="Grunnhimna" flokkur="lina daufur" />}
      {merki && <Merki position={[1.2, 1.7, 0.4]} hlid={60} texti={merki} flokkur="lina fremst" />}
      {stig === 0 && !merki && <Merki position={[1.2, 0.95, 0.2]} hlid={60} texti="Heilbrigðar þekjufrumur" flokkur="lina" />}
      {stig > 0 && stig < 3 && <Merki position={[0.3, stig > 1 ? 2.1 : 1, 0]} hlid={60} texti={stig > 1 ? 'Kirtilæxli, góðkynja' : 'Stökkbreyttar frumur'} flokkur="lina" />}
      {stig === 3 && !merki && <Merki position={[1.4, -1.5, 0.4]} hlid={90} texti="Vex í gegnum grunnhimnuna" flokkur="lina fremst" />}
      {stig === 4 && <><Merki position={[1.6, -1.5, 0.4]} hlid={90} texti="Nýjar æðar" flokkur="lina fremst" /><Merki position={[-1.2, -2.2, 0.8]} hlid={-90} texti="Vaxtarþátturinn VEGF" flokkur="lina" /></>}
      {stig === 5 && <Merki position={[2.4, -2.35, 0.6]} hlid={0} texti="Frumur berast burt með blóðinu" flokkur="fremst" />}
      <Merki position={[3.4, -3.15, 0.6]} texti="Æð" flokkur="daufur" />
    </group>
  )
}

/* ---------- HIV ---------- */
export type Hivlyf = 'bakriti' | 'innlimun' | 'protein'
export const HIVSTOPP: Record<Hivlyf, number> = { bakriti: 2, innlimun: 3, protein: 5 }
const FR = 0.68, FM: P3 = [2.3, -0.55, 0], INN: P3 = [-0.55, 1.75, 0.35]
export function Hiv({ g, s = 1, tomt }: { g: Record<string, THREE.BufferGeometry>; s?: number; tomt?: boolean }) {
  const hj = useVef({ a: '#e58a3c', b: '#a5481e', tid: 5, hryf: 0.012, tvihlida: true }), gd = useVef({ a: '#ffd27a', b: '#c98a2e', tid: 12, hryf: 0.006 }), hy = useVef({ a: '#c98ae8', b: '#6f3f9a', tid: 14, hryf: 0.012, gegn: 0.5 })
  return <group scale={s}><mesh geometry={g.hiv_hjupur} material={hj} raycast={() => null} /><mesh geometry={g.hiv_gaddar} material={gd} raycast={() => null} />{!tomt && <><mesh geometry={g.hiv_hylki} material={hy} renderOrder={3} raycast={() => null} />{[0, 1].map((k) => <mesh key={k} geometry={g[`hiv_rna${k}`]} raycast={() => null}><meshStandardMaterial color="#ff5a6a" emissive="#ff3a50" emissiveIntensity={0.9} /></mesh>)}</>}</group>
}
function OpinFruma({ g, a = '#5f94c8', b = '#2f5684', kj = '#6a5ac0', deyr = 0 }: { g: Record<string, THREE.BufferGeometry>; a?: string; b?: string; kj?: string; deyr?: number }) {
  const h = useVef({ a, b, tid: 1.4, hryf: 0.03, gljai: 0.4, tvihlida: true }), k = useVef({ a: kj, b: '#3a2c7a', tid: 2.4, hryf: 0.02, gljai: 0.4, tvihlida: true }), r = useRef<THREE.Group>(null), d = useMjukt(deyr, 0.7)
  useFrame(({ clock }) => { if (r.current) { const q = 1 - 0.14 * d.current + 0.012 * Math.sin(clock.elapsedTime * 2) * d.current; r.current.scale.set(FR * q, FR * q * (1 - 0.08 * d.current), FR * q) } h.color.set(a).lerp(new THREE.Color('#5a5560'), d.current * 0.7) })
  return <group ref={r} position={FM}><mesh geometry={g.fruma_opin} material={h} raycast={() => null} /><mesh geometry={g.kjarni_opinn} material={k} position={[1.1, -0.7, 0]} raycast={() => null} /></group>
}
const KJ: P3 = [FM[0] + 1.1 * FR, FM[1] - 0.7 * FR, 0.1]
/** Ferill HIV í hjálpar-T-frumu. stopp er skrefið þar sem lyf stöðvar ferlið. */
export function Hivferill({ skref, stopp, tomt = false }: { skref: number; stopp: number | null; /** Heilbrigð fruma án veiru. */ tomt?: boolean }) {
  const g = useNet('sjuk'), T = useTimi(skref), v = useRef<THREE.Group>(null), fraest = useRef<THREE.Group>(null), ens = useRef<THREE.Group>(null), kl = useRef<THREE.Group>(null)
  const lok = stopp !== null && skref === stopp, lykt = (p: number, bid = 1.2) => (T.current % (p + bid)) / p, tif = useProtein('trypsin')
  const leid = (u: number, o: THREE.Vector3) => { o.set(lerp(-0.35, 1.5, u), 1.15 + 0.24 * Math.sin(u * 5), 0.5) }
  const inni = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(0.6, 1.15, 0.5), new THREE.Vector3(1.6, 0.6, 0.6), new THREE.Vector3(KJ[0] - 0.1, KJ[1] + 0.55, 0.45)]), [])
  const dnaU = useRef(0)
  useFrame(({ clock }, dt) => {
    const t = T.current, e = clock.elapsedTime
    if (v.current) { const q = skref === 0 ? 0 : skref === 1 ? mjuk(0, 2.2, t) : 1; v.current.visible = skref < 2 && !tomt; v.current.position.lerp(new THREE.Vector3(lerp(-1.7, INN[0] - 0.32, q), lerp(1.2, INN[1] + 0.36, q), lerp(1.2, 0.5, q)), Math.min(1, dt * 4)); const s = lerp(skref === 0 ? 1.55 : 1.2, 0.62, q); v.current.scale.setScalar(v.current.scale.x + (s - v.current.scale.x) * Math.min(1, dt * 3)); v.current.rotation.set(0.12 * Math.sin(e * 0.7), 0.35 * Math.sin(e * 0.5), -0.6 * q) }
    if (fraest.current) { const u = mjuk(2.4, 5, t); fraest.current.visible = skref === 1; fraest.current.position.set(lerp(INN[0] - 0.3, 0.5, u), lerp(INN[1] + 0.3, 1, u), 0.62); fraest.current.scale.setScalar(u > 0.02 ? 0.62 : 0.001) }
    if (ens.current) { const u = lok ? 0.22 : Math.min(1, lykt(6)); const o = ens.current.position; leid(u, o); o.z += 0.12; ens.current.rotation.y = e }
    dnaU.current = skref === 3 ? (lok ? Math.min(0.78, mjuk(0, 3, t) * 0.78) : mjuk(0, 3.4, t)) : 0
    if (kl.current) kl.current.rotation.z = lok ? 0 : Math.sin(e * 5) * 0.25
  })
  const kdna = (u: number, o: THREE.Vector3) => { o.set(KJ[0] - 0.95 + u * 1.9, KJ[1] - 0.1 + 0.18 * Math.sin(u * 9), 0.25) }
  const RAUD: [string, string] = ['#ff5a6a', '#ff8a6a'], BLA: [string, string] = ['#ff9a3c', '#ffd24a']
  return (
    <group>
      <OpinFruma g={g} deyr={skref === 6 && !stopp ? 1 : 0} />
      {/* Erfðaefni frumunnar */}
      <Helix f={kdna} n={64} r={0.1} k={0.035} snun={34} syna={skref >= 3 && !lok && skref !== 3 ? (u) => u < 0.42 || u > 0.6 : undefined} />
      {skref >= 4 && <Helix f={kdna} n={64} r={0.1} k={0.042} snun={34} litir={BLA} syna={(u) => u >= 0.42 && u <= 0.6} />}
      <group ref={v} position={[-1.7, 1.2, 1.2]}><Hiv g={g} /></group>
      <group ref={fraest} visible={false}><mesh geometry={g.hiv_hylki}><meshPhysicalMaterial color="#c98ae8" transparent opacity={0.5} roughness={0.4} depthWrite={false} /></mesh>{[0, 1].map((k) => <mesh key={k} geometry={g[`hiv_rna${k}`]}><meshStandardMaterial color="#ff5a6a" emissive="#ff3a50" emissiveIntensity={0.9} /></mesh>)}</group>
      {skref === 2 && <>
        <Helix f={leid} n={70} einn litir={['#ff5a6a', '#ff5a6a']} r={0.16} snun={40} k={0.045} syna={(u) => lok || u > Math.min(1, lykt(6)) - 0.02} />
        <Helix f={leid} n={70} litir={BLA} r={0.11} snun={40} k={0.045} syna={(u) => u < (lok ? 0.2 : Math.min(1, lykt(6)))} />
        <group ref={ens}><mesh geometry={tif} scale={0.24}><meshPhysicalMaterial color="#7fd6ff" roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} /></mesh>{lok && <Pilla />}<Merki position={[0, 0.42, 0]} texti={lok ? 'Víxlriti stöðvaður' : 'Víxlriti'} flokkur={lok ? 'fremst' : ''} /></group>
        <Merki position={[-0.35, 0.75, 0.6]} texti="DNA veirunnar" flokkur="daufur" /><Merki position={[1.75, 0.85, 0.6]} hlid={16} texti="RNA veirunnar" flokkur="daufur" /></>}
      {skref === 3 && <><group><Helix f={(u, o) => { inni.getPoint(Math.min(1, Math.max(0, dnaU.current * 1.12 - 0.12 + u * 0.12)), o); o.x += u * 0.3 }} n={26} litir={BLA} r={0.1} snun={12} k={0.045} /></group>
        <Merki position={[KJ[0] + 0.5, KJ[1] + 0.95, 0.3]} hlid={70} texti={lok ? 'Integrasi stöðvað' : 'Integrasi'} flokkur={`lina ${lok ? 'fremst' : ''}`} />{lok && <group position={[KJ[0] - 0.3, KJ[1] + 0.9, 0.7]}><Pilla /></group>}<Merki position={[KJ[0], KJ[1] - 0.75, 0.3]} texti="DNA frumunnar" flokkur="daufur" /></>}
      {skref === 4 && <><Fljot leid={[[KJ[0], KJ[1], 0.4], [KJ[0] - 1, KJ[1] + 0.9, 0.6], [1.6, 1.4, 0.6], [2.6, 2, 0.5]]} n={34} litur="#ff5a6a" r={0.06} ljos={0.8} hradi={0.16} dreif={0.18} magn={() => 1} /><Agnir n={44} litur="#5fd6a0" ljos={0.35} r={0.075} f={(i, t, o) => { const u = (slembi(i) + t * 0.1) % 1; o.position.set(1.4 + slembi(i, 1) * 2.4 + u * 0.5, 1 + slembi(i, 2) * 1.1 + u * 0.4, 0.4); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} /><Merki position={[KJ[0] - 1, KJ[1] + 0.9, 0.7]} hlid={-50} texti="Nýtt veiru-RNA" flokkur="lina" /><Merki position={[3.4, 2, 0.5]} hlid={50} texti="Veiruprótein" flokkur="lina" /><Merki position={[KJ[0], KJ[1] - 0.75, 0.3]} texti="Veirugen í DNA frumunnar" flokkur="daufur" /></>}
      {skref === 5 && <><group ref={kl} position={[2.5, 1.75, 0.75]}><mesh geometry={tif} scale={0.2}><meshPhysicalMaterial color="#5fd6a0" roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} /></mesh>{lok && <Pilla />}<Merki position={[0, 0.4, 0]} texti={lok ? 'Próteasi stöðvaður' : 'Próteasi'} flokkur={lok ? 'fremst' : ''} /></group>
        <Agnir n={48} litur="#5fd6a0" ljos={0.3} r={0.075} f={(i, t, o) => { const u = lok ? 0.15 : (slembi(Math.floor(i / 6)) + t * 0.12) % 1, k = i % 6, r = Math.floor(i / 6), sk = mjuk(0.4, 0.75, u); o.position.set(lerp(0.9, 4.1, u) + (k - 2.5) * 0.15 * (1 - sk) + Math.cos(k * 1.05) * 0.24 * sk, 1.2 + (r % 4) * 0.17 + Math.sin(k * 1.05) * 0.24 * sk - (lok ? 0.3 : 0.6 * sk), 0.5 + (r % 3) * 0.1); if (lok) o.position.x += slembi(r) * 2; o.scale.setScalar(Math.min(1, lok ? 1 : (1 - u) * 6)) }} />{!lok && <group position={[4.4, 1.15, 0.5]} rotation={[0, 0, -0.9]} scale={0.6}><mesh geometry={g.hiv_hylki}><meshPhysicalMaterial color="#c98ae8" transparent opacity={0.6} depthWrite={false} /></mesh>{[0, 1].map((k) => <mesh key={k} geometry={g[`hiv_rna${k}`]}><meshStandardMaterial color="#ff5a6a" emissive="#ff3a50" emissiveIntensity={0.9} /></mesh>)}</group>}</>}
      {skref === 6 && stopp === null && <Losun g={g} />}
      {skref === 0 && !tomt && <><Merki position={[-1.7, 2.6, 1.4]} texti="HIV" /><Merki position={[-1.75, 0.95, 2]} hlid={120} texti="RNA í próteinhylki" flokkur="lina" /></>}
      <Merki position={[FM[0] + 2.3, FM[1] + 3.15, 0.1]} texti="Hjálpar-T-fruma" /><Merki position={[KJ[0] + 1.15, KJ[1] - 0.6, 0.2]} hlid={30} texti="Kjarni" flokkur="lina daufur" />
    </group>
  )
}
export const Pilla = ({ s = 1 }: { s?: number }) => <group scale={s} rotation={[0, 0, 0.7]} position={[0.1, -0.05, 0.3]}><mesh position={[0, 0.09, 0]}><capsuleGeometry args={[0.1, 0.12, 10, 20]} /><meshPhysicalMaterial color="#ff4a4a" roughness={0.25} clearcoat={1} emissive="#ff2a2a" emissiveIntensity={0.3} /></mesh><mesh position={[0, -0.07, 0]}><capsuleGeometry args={[0.102, 0.1, 10, 20]} /><meshPhysicalMaterial color="#fff4ea" roughness={0.25} clearcoat={1} /></mesh></group>
function Losun({ g }: { g: Record<string, THREE.BufferGeometry> }) {
  const st = useMemo(() => gull(46).filter((p) => p.z > -0.35), [])
  const f = (i: number, t: number, o: THREE.Object3D) => { const p = st[i % st.length], u = (slembi(i) + t * 0.09) % 1, r = lerp(5 * FR, 7.6, u ** 1.4); o.position.set(FM[0] + p.x * r, FM[1] + p.y * r * 0.9, p.z * 2.2 + 0.4); o.rotation.set(i, t * 0.5 + i, 0); o.scale.setScalar(0.3 * Math.min(1, u * 7, (1 - u) * 5)) }
  return <><Agnir n={34} litur="#e58a3c" ljos={0.12} f={f}><sphereGeometry args={[1, 22, 16]} /></Agnir><Agnir n={34} litur="#ffd27a" ljos={0.15} f={f}><primitive object={g.hiv_gaddar} attach="geometry" /></Agnir><Merki position={[FM[0] - 4.1, FM[1] + 2.9, 0.4]} texti="Nýjar veirur" /></>
}
/** T-frumur og veirur í blóðinu eftir árum. */
export function Hivtimi({ t4, veirur, sykingar }: { t4: number; veirur: number; sykingar: number }) {
  const g = useNet('sjuk'), a = useMjukt(t4, 2), b = useMjukt(veirur, 2), c = useMjukt(sykingar, 2), rek = (i: number, t: number, o: THREE.Object3D, k: number) => { o.position.set((((slembi(i, k) + t * 0.012) % 1) - 0.42) * 13, (slembi(i, k + 1) - 0.5) * 7.4 + 0.2 * Math.sin(t * 0.5 + i), (slembi(i, k + 2) - 0.5) * 5 - 1); o.rotation.set(i, t * 0.2 + i, 0) }
  return <>
    <Agnir n={46} litur="#4f9be0" ljos={0.06} f={(i, t, o) => { rek(i, t, o, 0); o.scale.setScalar(0.52 * Math.min(1, Math.max(0, a.current * 46 - i))) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    {[0, 1].map((h) => <Agnir key={h} n={170} litur={h ? '#e58a3c' : '#ffd27a'} ljos={0.2} f={(i, t, o) => { rek(i, t * 2.2, o, 3); o.scale.setScalar(0.14 * Math.min(1, Math.max(0, b.current * 170 - i))) }}>{h ? <sphereGeometry args={[1, 14, 10]} /> : <primitive object={g.hiv_gaddar} attach="geometry" />}</Agnir>)}
    <Agnir n={60} litur="#7fd66a" ljos={0.25} f={(i, t, o) => { rek(i, t * 1.5, o, 6); o.scale.setScalar(0.42 * Math.min(1, Math.max(0, c.current * 60 - i))) }}><primitive object={g.bakt} attach="geometry" /></Agnir>
  </>
}

/* ---------- Lungnavefur ---------- */
import LV from '../data/lungnavefur.json'
import { Hopur } from '../vornir/Senur'
const BL = LV.blodrur as [number, number, number, number][], HA = LV.haraedar as P3[]
const NAEST = BL.map((b) => HA.map((h, i) => ({ i, d: Math.abs(Math.hypot(h[0] - b[0], h[1] - b[1]) - b[3]) })).filter((x) => x.d < 0.7).map((x) => x.i))
export interface Lunga { bakt: number; veirur: number; dauf: number; vokvi: number; tappar?: boolean; himna?: boolean; bolga: number; /** Meira súrefni í innöndunarlofti. */ meiraO2?: boolean }
export const MAGN = { o2: 1 }
export function Lungnavefur({ s, nofn = true }: { s: Lunga; nofn?: boolean }) {
  const g = useNet('sjuk'), rk = useNet('blodfrumur').raudkorn, vef = useVef({ a: '#e8a59a', b: '#b05a5c', tid: 2.2, hryf: 0.022, gljai: 0.45 }), v = useMjukt(s.vokvi, 0.9), bo = useMjukt(s.bolga, 1.1), ba = useMjukt(s.bakt, 1.2), ve = useMjukt(s.veirur, 1.2), da = useMjukt(s.dauf, 0.8), hi = useMjukt(s.himna ? 1 : 0, 0.9)
  const vatn = useMemo(() => new THREE.ShaderMaterial({ transparent: true, uniforms: { t: { value: 0 }, h: { value: -9 }, c: { value: new THREE.Color('#e8b06a') } }, vertexShader: 'varying vec3 w;varying vec2 q;void main(){w=(modelMatrix*vec4(position,1.)).xyz;q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t,h;uniform vec3 c;varying vec3 w;varying vec2 q;void main(){float y=h+.035*sin(w.x*4.+t*1.6)+.025*sin(w.x*7.-t*1.1);if(q.y>y)discard;float e=smoothstep(.12,0.,y-q.y);float n=.5+.5*sin(q.x*6.+t*.6+sin(q.y*5.));gl_FragColor=vec4(c*(.62+.12*n+e*.7),.82);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }), [])
  const mats = useMemo(() => BL.map(() => vatn.clone()), [vatn])
  useFrame(({ clock }) => { vef.color.set('#e8a59a').lerp(new THREE.Color('#e2584e'), bo.current * 0.75); mats.forEach((m, i) => { m.uniforms.t.value = clock.elapsedTime + i; const k = Math.min(1, v.current * (0.8 + slembi(i) * 0.5)); m.uniforms.h.value = lerp(-1.12, 1.12, k) * BL[i][3]; m.visible = v.current > 0.01 }); MAGN.o2 = Math.min(1, (1 - 0.85 * v.current ** 0.9) * (s.meiraO2 ? 1.9 : 1)) })
  const mett = useMemo(() => [new THREE.Color('#ff3a3a'), new THREE.Color('#7a3a8a')], []), iAlv = (i: number, k: number) => { const b = BL[i % 13], a = slembi(i, k) * 6.283, r = Math.sqrt(slembi(i, k + 1)) * b[3] * 0.82; return [b[0] + Math.cos(a) * r, b[1] + Math.sin(a) * r, b] as const }
  return (
    <group position={[0.8, 0, 0]}>
      <mesh geometry={g.lungnavefur} material={vef} raycast={() => null} />
      {BL.map((b, i) => <mesh key={i} position={[b[0], b[1], -0.06]} material={mats[i]} renderOrder={2} raycast={() => null}><circleGeometry args={[b[3] * 1.09, 48]} /></mesh>)}
      {s.himna && BL.slice(0, 13).map((b, i) => <mesh key={i} position={[b[0], b[1], -0.2]} raycast={() => null}><torusGeometry args={[Math.sqrt(b[3] ** 2 - b[2] ** 2) * 0.95, 0.075, 10, 70]} /><meshPhysicalMaterial color="#ff9ab8" emissive="#d84a78" emissiveIntensity={0.3} roughness={0.35} /></mesh>)}
      <Agnir n={HA.length} litur="#8a1c2a" ljos={0.15} f={(i, _t, o) => { o.position.set(HA[i][0], HA[i][1], -0.02); o.scale.setScalar(HA[i][2] * (1 + 0.12 * bo.current)) }}><torusGeometry args={[1, 0.16, 8, 28]} /></Agnir>
      <Agnir n={HA.length * 2} litur="#fff" lita={(i, c) => { c.copy(mett[1]).lerp(mett[0], i % 2 ? MAGN.o2 : MAGN.o2 * 0.9) }} f={(i, t, o) => { const h = HA[i >> 1]; if (s.tappar && (i >> 1) % 3 === 0) { o.position.set(h[0], h[1], -0.02 - (i % 2) * 0.1); o.scale.setScalar(0); return } const u = (slembi(i) + t * 0.35) % 1; o.position.set(h[0], h[1], -1.2 + u * 1.25); o.rotation.set(i, t + i, 0); o.scale.setScalar(h[2] * 0.72 * Math.min(1, (1 - u) * 8)) }}><primitive object={rk} attach="geometry" /></Agnir>
      {s.tappar && <Agnir n={Math.ceil(HA.length / 3)} litur="#3a0a16" ljos={0.12} f={(i, _t, o) => { const h = HA[i * 3]; if (!h) return false; o.position.set(h[0], h[1], -0.05); o.rotation.z = i; o.scale.setScalar(h[2] * 0.88) }}><icosahedronGeometry args={[1, 2]} /></Agnir>}
      {/* Súrefni úr loftinu í háræðarnar */}
      <Agnir n={520} litur="#bfe8ff" r={0.05} ljos={1.1} f={(i, t, o) => { if (i >= 240 && !s.meiraO2) return false; const k = i % 13, b = BL[k], N = NAEST[k], a = slembi(i, 3) * 6.283, r = Math.sqrt(slembi(i, 4)) * b[3] * 0.7, x = b[0] + Math.cos(a) * r, y = b[1] + Math.sin(a) * r, h = mats[k].uniforms.h.value; if (v.current > 0.01 && y - b[1] < h + 0.1) return false; const u = (slembi(i, 5) + t * 0.22) % 1, c = HA[N[i % N.length]]; if (!c || (v.current > 0.01 && c[1] - b[1] < h)) { o.position.set(x + 0.1 * Math.sin(t + i), y + 0.1 * Math.cos(t * 1.2 + i), 0.05); return } const q = mjuk(0.3, 0.95, u); o.position.set(lerp(x, c[0], q), lerp(y, c[1], q), 0.06); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
      <Agnir n={64} litur="#8fe05a" ljos={0.35} f={(i, t, o) => { const [x, y] = iAlv(i, 7); o.position.set(x + 0.06 * Math.sin(t * 1.3 + i), y + 0.06 * Math.cos(t + i), 0.05 + 0.1 * slembi(i)); o.rotation.set(0, 0, i + 0.3 * Math.sin(t + i)); o.scale.setScalar(0.24 * Math.min(1, Math.max(0, ba.current * 64 - i))) }}><primitive object={g.bakt} attach="geometry" /></Agnir>
      {[0, 1].map((h) => <Agnir key={h} n={70} litur={h ? '#8f9fb8' : '#e8484a'} ljos={0.2} f={(i, t, o) => { const b = BL[i % 13], a = slembi(i, 9) * 6.283, r = Math.sqrt(b[3] ** 2 - b[2] ** 2) * (0.7 + 0.22 * slembi(i, 10)); o.position.set(b[0] + Math.cos(a) * r, b[1] + Math.sin(a) * r, 0.08); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.13 * Math.min(1, Math.max(0, ve.current * 70 - i))) }}>{h ? <sphereGeometry args={[1, 14, 10]} /> : <primitive object={g.hiv_gaddar} attach="geometry" />}</Agnir>)}
      <Hopur n={26} litur="#f0dfae" r={0.32} bungur f={(i, t, p) => { const k = i % 13, b = BL[k], c = HA[NAEST[k][i % NAEST[k].length]] ?? HA[0], a = slembi(i, 11) * 6.283, u = mjuk(0.1, 0.9, da.current * 1.6 - slembi(i, 12) * 0.6); p.set(lerp(c[0], b[0] + Math.cos(a) * b[3] * 0.5, u) + 0.08 * Math.sin(t + i), lerp(c[1], b[1] + Math.sin(a) * b[3] * 0.5, u) + 0.08 * Math.cos(t + i), 0.2); return u > 0.03 ? 1 : 0 }} />
      {nofn && <><Merki position={[0, 0, 0.1]} texti="Lungnablaðra" flokkur={s.vokvi > 0.4 ? '' : 'daufur'} /><Merki position={[HA[2][0], HA[2][1], 0.1]} hlid={60} texti="Háræð" flokkur="lina daufur" /></>}
      {nofn && s.tappar && <Merki position={[HA[3][0], HA[3][1], 0.1]} hlid={-60} texti="Blóðtappi" flokkur="lina" />}{nofn && s.himna && <Merki position={[-3.75, 2.5, 0.1]} texti="Glærhimna" />}
    </group>
  )
}
export type Barn = ReactNode
export { glerefni }
