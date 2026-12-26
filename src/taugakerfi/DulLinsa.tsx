import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Agnir } from '../svid/Agnir'
import { Klukkan } from '../svid/hradi'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { ROLEGT } from './DulReipi'
import { BOD, BODROD, FLUG, LENGD, PASSAR, SEST, STADIR, VIDTAKAR, type Bod, type Stadur, type Vid, type Vidt } from './dulvidt'

/** Nærmyndin: frumuhimnan á staðnum, viðtakarnir í henni og boðefnið sem sest eða hrekkur af. */
type P3 = [number, number, number]
const YH = -0.75, TOPP = YH + 1.5
export const saeti = (s: Stadur): number[] => (n => n === 1 ? [0] : n === 2 ? [-1.75, 1.75] : [-2.55, 0, 2.55])(STADIR[s].v.length)

// ---- Boðefnin úr kúlum og tengjum
const HEX: P3[] = [0, 60, 120, 180, 240, 300].map((a) => [1.4 * Math.cos((a * Math.PI) / 180), 1.4 * Math.sin((a * Math.PI) / 180), 0]), R = (a: number): P3 => [2.75 * Math.cos((a * Math.PI) / 180), 2.75 * Math.sin((a * Math.PI) / 180), 0]
type Frumeind = [p: P3, e: 'C' | 'O' | 'N' | 'M']
const KAT: Frumeind[] = [...HEX.map((p): Frumeind => [p, 'C']), [R(120), 'O'], [R(180), 'O'], [[2.85, 0, 0], 'C'], [[3.3, 1.3, 0.5], 'O'], [[3.8, -1.05, 0], 'C'], [[5.2, -0.8, 0], 'N']], KATT = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 6], [3, 7], [0, 8], [8, 9], [8, 10], [10, 11]]
export const SAMEIND: Record<Bod, { a: Frumeind[]; t: number[][]; m: number }> = {
  NA: { a: KAT, t: KATT, m: 1.3 }, A: { a: [...KAT, [[6.1, -1.95, 0], 'M']], t: [...KATT, [11, 12]], m: 1.6 },
  ACh: { a: [[[-3.7, 0.4, 0], 'C'], [[-2.4, -0.3, 0], 'C'], [[-2.4, -1.6, 0], 'O'], [[-1.2, 0.45, 0], 'O'], [[0, -0.3, 0], 'C'], [[1.25, 0.5, 0], 'C'], [[2.6, -0.1, 0], 'N'], [[3.75, 0.9, 0], 'C'], [[2.85, -1, 1.1], 'C'], [[2.85, -1, -1.1], 'C']], t: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8], [6, 9]], m: 0 },
}
export const EIND = { C: '#8d93a6', O: '#ff4d4d', N: '#4f7dff', M: '#ffe36a' }
function sameindarnet(b: Bod) {
  const { a, t, m } = SAMEIND[b], G: THREE.BufferGeometry[] = [], lit = (g: THREE.BufferGeometry, c: string) => { const k = new THREE.Color(c), n = g.attributes.position.count, A = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(A, i * 3); g.setAttribute('color', new THREE.BufferAttribute(A, 3)); return g }, p = (i: number) => new THREE.Vector3(a[i][0][0] - m, a[i][0][1], a[i][0][2])
  a.forEach(([, e], i) => { const q = p(i); G.push(lit(new THREE.SphereGeometry(e === 'C' ? 0.52 : 0.62, 18, 14).translate(q.x, q.y, q.z), EIND[e])) })
  for (const [i, j] of t) { const x = p(i), y = p(j), d = y.clone().sub(x), g = new THREE.CylinderGeometry(0.2, 0.2, d.length(), 10); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); const c = x.add(y).multiplyScalar(0.5); G.push(lit(g.translate(c.x, c.y, c.z), BOD[b].litur)) }
  return mergeGeometries(G)!
}

// ---- Viðtakarnir
/** Sjö gormar í gegnum himnuna með lykkjum á milli, eins og α-, β- og múskarínviðtakar. */
function sjogormar() {
  const G: THREE.BufferGeometry[] = [], S: [number, number][] = Array.from({ length: 7 }, (_, i) => { const a = 0.5 + (i / 7) * 6.283; return [0.58 * Math.cos(a), 0.44 * Math.sin(a)] }), y0 = -0.95, y1 = 1.05
  S.forEach(([x, z], i) => {
    const p: THREE.Vector3[] = [], upp = i % 2 === 0, hx = 0.12 * Math.sin(i * 2.1), hz = 0.1 * Math.cos(i * 1.7); for (let k = 0; k <= 60; k++) { const u = k / 60, w = u * 6.283 * 5.2; p.push(new THREE.Vector3(x + hx * (u - 0.5) + 0.115 * Math.cos(w), y0 + (y1 - y0) * u, z + hz * (u - 0.5) + 0.115 * Math.sin(w))) }
    G.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 110, 0.082, 7))
    if (i < 6) { const [x2, z2] = S[i + 1], y = upp ? y1 : y0, d = upp ? 0.3 : -0.34; G.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x, y, z), new THREE.Vector3(x * 1.1, y + d, z * 1.1), new THREE.Vector3(x2 * 1.1, y + d, z2 * 1.1), new THREE.Vector3(x2, y, z2)]), 22, 0.06, 7)) }
  })
  return mergeGeometries(G)!
}
/** Ein af fimm einingum nikótínviðtakans. Þær standa í hring utan um göngin. */
const eining = () => mergeGeometries([new THREE.CapsuleGeometry(0.21, 1.7, 8, 18).translate(0, 0, 0), new THREE.SphereGeometry(0.33, 22, 16).scale(1, 1.25, 1).translate(0.03, 1.28, 0), new THREE.SphereGeometry(0.2, 16, 12).translate(0.02, -1, 0)])!

const w = new THREE.Vector3(), q0 = new THREE.Vector3()
/** Hvar aðalsameindin er á tímanum t. Fyrst að viðtaka sem passar ekki, ef einhver er, og svo í sætið eða burt. */
function leid(q: Vidt, X: number[], o: THREE.Vector3): { sest: number; snun: number; sest2: boolean } {
  const k = q.nu!, V = STADIR[k.s].v, i = k.v ? V.indexOf(k.v) : -1, rangt = V.findIndex((v) => !PASSAR[v][k.b]), t = k.t, y1 = V[Math.max(0, i)] === 'n' ? TOPP + 0.72 : TOPP + 0.18
  const inn = (a: number, b: number) => mjuk(a, b, t), stokk = (a: number, b: number, h: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return h * 4 * u * (1 - u) }
  if (i >= 0) {
    if (rangt >= 0) { const x = X[rangt]; o.set(-3.6 + (x + 3.6) * inn(FLUG, FLUG + 0.4), 3.6 - (3.6 - TOPP - 0.75) * inn(FLUG, FLUG + 0.4), 0.7); if (t > FLUG + 0.4) o.set(x + (X[i] - x) * inn(FLUG + 0.4, SEST), TOPP + 0.75 + (y1 - TOPP - 0.75) * inn(FLUG + 0.5, SEST) + stokk(FLUG + 0.4, SEST, 0.8), 0.7 - 0.55 * inn(FLUG + 0.6, SEST)) }
    else o.set(-3.6 + (X[i] + 3.6) * inn(FLUG, SEST - 0.1), 3.6 + (y1 - 3.6) * inn(FLUG, SEST), 0.7 - 0.55 * inn(FLUG + 0.5, SEST))
    const af = k.u === 'laust' ? mjuk(2.9, 3.9, t) : mjuk(LENGD - 0.8, LENGD, t); o.y += af * 3.4; o.x += af * 1.4
    return { sest: t > SEST ? 1 - af : 0, snun: t < SEST ? 1 - inn(FLUG + 0.4, SEST) : af, sest2: k.u === 'laust' }
  }
  // Hrekkur af hverjum viðtaka fyrir sig og svífur burt.
  const n = X.length, T = 0.55; o.set(-3.6, 3.6, 0.7); let u = t - FLUG
  if (u < T) { const m = mjuk(0, T, u); o.set(-3.6 + (X[0] + 3.6) * m, 3.6 - (3.6 - TOPP - 0.7) * m * m, 0.7) }
  else { u -= T; const j = Math.min(n - 1, Math.floor(u / T)); if (j < n - 1) { const m = u / T - j; o.set(X[j] + (X[j + 1] - X[j]) * m, TOPP + 0.7 + 4.4 * m * (1 - m), 0.7) } else { const m = u - (n - 1) * T; o.set(X[n - 1] + 2.4 * m, TOPP + 0.7 + 4.2 * m - 0.5 * m * m, 0.7 + m) } }
  return { sest: 0, snun: 1, sest2: false }
}

function Vidtaki({ v, x, i, q }: { v: Vid; x: number; i: number; q: RefObject<Vidt> }) {
  const D = useMemo(() => ({ g: v === 'n' ? eining() : sjogormar(), m: new THREE.MeshPhysicalMaterial({ color: VIDTAKAR[v].litur, roughness: 0.42, clearcoat: 0.6, emissive: VIDTAKAR[v].litur, emissiveIntensity: 0.06 }) }), [v]), rot = useRef<THREE.Group>(null), ein = useRef<(THREE.Group | null)[]>([]), G = useRef<THREE.Group>(null), S = useRef({ a: 0, h: 0 })
  useEffect(() => () => { D.g.dispose(); D.m.dispose() }, [D])
  const passa = BODROD.filter((b) => PASSAR[v][b])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = q.current.nu, virkur = !!k && k.v === v && k.t > SEST && k.t < (k.u === 'laust' ? 3 : LENGD - 0.5), s = S.current; s.a += ((virkur ? (k!.u === 'laust' ? 0.35 : 1) : 0) - s.a) * Math.min(1, dt * 8)
    // Viðtakinn sem passar ekki hristist undan högginu.
    const X = saeti(k?.s ?? 'auga'), rangt = k && !PASSAR[v][k.b] ? (k.v ? FLUG + 0.4 : FLUG + 0.55 + 0.55 * i) : -9, u = k ? k.t - rangt : -1; s.h = X.length && u > 0 && u < 0.6 && !ROLEGT ? 0.1 * Math.sin(u * 40) * (1 - u / 0.6) : 0
    if (rot.current) { rot.current.rotation.z = s.h; rot.current.scale.set(1 + (v === 'n' ? 0 : 0.1 * s.a), 1, 1 + (v === 'n' ? 0 : 0.1 * s.a)) } D.m.emissiveIntensity = 0.06 + 0.5 * s.a
    ein.current.forEach((g, j) => { if (g) { const a = (j / 5) * 6.283 + 0.3 + 0.22 * s.a, r = 0.42 + 0.16 * s.a; g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.rotation.set(0, -a, -0.1 * s.a) } })
    if (G.current) { G.current.position.set(0.95 * s.a, -1.42 - 0.35 * s.a, 0.25); G.current.scale.setScalar(1) }
  })
  return <group position={[x, YH, 0]}><group ref={rot}>
    {v === 'n' ? [0, 1, 2, 3, 4].map((j) => <group key={j} ref={(g) => { ein.current[j] = g }}><mesh geometry={D.g} material={D.m} /></group>) : <mesh geometry={D.g} material={D.m} />}
    {/* Hringurinn utan um sætið hefur lit þeirra boðefna sem passa. */}
    {passa.map((b, j) => <mesh key={b} position={[0, v === 'n' ? 2 : 1.5, 0]} rotation={[Math.PI / 2, 0, (j / passa.length) * 6.283]}><torusGeometry args={[v === 'n' ? 0.74 : 0.82, 0.05, 10, 40, 6.283 / passa.length - (passa.length > 1 ? 0.18 : 0)]} /><meshBasicMaterial color={BOD[b].litur} toneMapped={false} transparent opacity={v === 'b2' && b === 'NA' ? 0.35 : 0.95} /></mesh>)}
    {v !== 'n' && <group ref={G}>{([[0, 0, 0, 0.36], [0.42, 0.1, 0.1, 0.26], [-0.36, 0.06, 0.12, 0.24]] as const).map(([a, b, c, r]) => <mesh key={a} position={[a, b, c]}><sphereGeometry args={[r, 22, 16]} /><meshPhysicalMaterial color="#9a7fd8" roughness={0.45} clearcoat={0.5} /></mesh>)}</group>}
  </group>
    <Merki position={[0, v === 'n' ? -1.7 : -2.02, 0]} texti={v === 'm' || v === 'n' ? VIDTAKAR[v].n : `${VIDTAKAR[v].n}`} flokkur="dl-vid i-leik" /></group>
}
function Sameindir({ q }: { q: RefObject<Vidt> }) {
  const D = useMemo(() => Object.fromEntries(BODROD.map((b) => [b, sameindarnet(b)])) as Record<Bod, THREE.BufferGeometry>, []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, clearcoat: 0.8, emissive: '#fff', emissiveIntensity: 0.03 }), []), e = useRef<THREE.Mesh>(null), gl = useRef<THREE.Mesh>(null), S = useRef({ t: 0 })
  useEffect(() => () => { Object.values(D).forEach((g) => g.dispose()); m.dispose() }, [D, m])
  useFrame((_, dt) => {
    const k = q.current.nu, o = e.current, h = gl.current; if (!o || !h) return; S.current.t += Math.min(dt, 0.05); const t = S.current.t; o.visible = h.visible = !!k && k.t > FLUG && k.t < LENGD + 0.4; if (!k || !o.visible) return
    if (o.geometry !== D[k.b]) o.geometry = D[k.b]; const L = leid(q.current, saeti(k.s), w); o.position.copy(w); if (L.sest2 && L.sest && !ROLEGT) o.position.x += 0.06 * Math.sin(t * 34) * L.sest
    const s = L.snun; o.rotation.set(0.35 * (1 - s) + s * Math.sin(t * 5) * 0.9, s * t * 3.4, (1 - s) * 0.1 + s * (t * 4.1 % 6.283)); o.scale.setScalar(0.2); h.position.copy(o.position); (h.material as THREE.MeshBasicMaterial).color.set(BOD[k.b].litur); (h.material as THREE.MeshBasicMaterial).opacity = 0.16 + 0.16 * L.sest; h.scale.setScalar(1 + 0.12 * L.sest * Math.sin(t * 6))
  })
  return <><mesh ref={e} material={m} geometry={D.NA} /><mesh ref={gl} renderOrder={5}><sphereGeometry args={[0.78, 28, 20]} /><meshBasicMaterial transparent opacity={0.2} depthWrite={false} /></mesh></>
}
const RADIR = 5, DALK = 30
function Himna({ s, q }: { s: Stadur; q: RefObject<Vidt> }) {
  const X = saeti(s), stad = (i: number): [number, number, number] => { const d = i % DALK, r = Math.floor(i / DALK) % RADIR; return [(d - (DALK - 1) / 2) * 0.36 + (r % 2) * 0.18, i < DALK * RADIR ? 1 : -1, 0.75 - r * 0.42] }, laust = (x: number, z: number) => X.every((c) => Math.hypot((x - c) / 0.86, (z - 0.02) / 0.8) > 1), n = DALK * RADIR * 2
  const vik = (x: number, z: number, t: number) => (ROLEGT ? 0 : 0.05 * Math.sin(t * 1.6 + x * 1.3 + z))
  return <>
    <Agnir n={n} litur="#e8a48c" ljos={0.05} r={0.185} f={(i, t, o) => { const [x, h, z] = stad(i); if (!laust(x, z)) return false; o.position.set(x, YH + h * 0.62 + vik(x, z, t), z) }} />
    <Agnir n={n * 2} litur="#f0d7a0" ljos={0.05} f={(k, t, o) => { const i = k >> 1, [x, h, z] = stad(i); if (!laust(x, z)) return false; o.position.set(x + (k % 2 ? 0.07 : -0.07), YH + h * 0.31 + vik(x, z, t), z); o.rotation.z = (k % 2 ? 1 : -1) * 0.09 * Math.sin(t * 2.2 + i) }}><capsuleGeometry args={[0.042, 0.42, 4, 7]} /></Agnir>
    {/* Boðið inn í frumuna, eða jónir í gegnum göngin. */}
    <Agnir n={22} litur="#fff0a8" ljos={0.9} r={0.075} f={(i, t, o) => { const k = q.current.nu; if (!k?.v || k.t < SEST + 0.1 || k.t > (k.u === 'laust' ? 3 : LENGD - 0.5) || slembi(i, 1) > (k.u === 'laust' ? 0.25 : 1)) return false; const x = X[STADIR[s].v.indexOf(k.v)], u = (slembi(i, 2) + t * 0.8) % 1; if (k.v === 'n') o.position.set(x + (slembi(i, 3) - 0.5) * (0.2 + 1.6 * Math.abs(u - 0.5)), YH + 2.6 - 4.9 * u, 0.1 + (slembi(i, 4) - 0.5) * 0.2); else { const a = -0.3 - 2.5 * slembi(i, 3); o.position.set(x + 0.95 + Math.cos(a) * u * 2, YH - 1.7 + Math.sin(a) * u * 0.8, 0.5) } o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (k.v === 'n' ? 1.25 : 1)) }} />
    {s === 'taugaendi' && <Blodrur q={q} />}
  </>
}
/** Taugaendinn losar noradrenalín úr blöðrum og α2-viðtakinn dregur úr því. */
function Blodrur({ q }: { q: RefObject<Vidt> }) {
  const S = useRef({ k: 1, f: 0 }), hemja = () => { const k = q.current.nu; return !!k?.v && k.t > SEST && k.t < LENGD - 0.6 }, xx = [-3, -1.75, 1.75, 3]
  useFrame((_, dt) => { const s = S.current; s.k += ((hemja() ? 0.25 : 1) - s.k) * Math.min(1, dt * 5); s.f += Math.min(dt, 0.05) * 0.5 * s.k })
  return <>
    <Agnir n={4} litur="#ffcf8a" ljos={0.15} gegn={0.5} r={0.4} f={(i, _t, o) => { const u = (S.current.f + i * 0.27) % 1; o.position.set(xx[i], YH - 2 + 1.35 * mjuk(0, 0.6, u), 0.5); o.scale.setScalar(u < 0.62 ? mjuk(0, 0.12, u) : 1 - mjuk(0.62, 0.72, u)) }} />
    <Agnir n={48} litur={BOD.NA.litur} ljos={0.8} r={0.085} f={(k, _t, o) => { const i = k % 4, u = (S.current.f + i * 0.27) % 1, a = slembi(k, 1) * 6.283, r = 0.24 * Math.sqrt(slembi(k, 2)); if (u < 0.05) return false; if (u < 0.62) o.position.set(xx[i] + Math.cos(a) * r, YH - 2 + 1.35 * mjuk(0, 0.6, u) + Math.sin(a) * r, 0.62); else { const v = (u - 0.62) / 0.38; o.position.set(xx[i] + Math.cos(a) * (0.2 + 1.5 * v), YH + 0.8 + (0.5 + 2.3 * slembi(k, 3)) * v, 0.6); o.scale.setScalar(1 - v) } }} />
  </>
}
function Vel() { const { camera, size } = useThree(); useEffect(() => { const c = camera as THREE.PerspectiveCamera; const b = 8.5, h = 6.1; c.position.set(0, 0.95, 0.5 + Math.max(h, b / (size.width / size.height)) / (2 * Math.tan((14 * Math.PI) / 180))); c.lookAt(0, -0.02, 0); c.updateProjectionMatrix() }, [camera, size]); return null }
export function Linsa({ q, s }: { q: RefObject<Vidt>; s: Stadur }) {
  const X = saeti(s)
  return <div className="dl-linsa"><Canvas dpr={[1, 1.75]} camera={{ fov: 28, near: 0.1, far: 60, position: [0, 1.1, 14] }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }} role="img" aria-label={`Frumuhimna. ${STADIR[s].n}: ${STADIR[s].v.map((v) => VIDTAKAR[v].n).join(', ')}`}>
    <Klukkan /><Vel /><color attach="background" args={['#1b0e22']} />
    <hemisphereLight args={['#ffe9dc', '#4a3560', 1.5]} /><directionalLight position={[4, 7, 8]} intensity={2.2} color="#fff1e6" /><directionalLight position={[-6, 1, 3]} intensity={0.9} color="#8fa6ff" />
    <mesh position={[0, YH - 3.6, -2.4]}><planeGeometry args={[30, 7]} /><meshBasicMaterial color="#37203f" /></mesh>
    <Himna key={s} s={s} q={q} />{STADIR[s].v.map((v, i) => <Vidtaki key={s + v} v={v} x={X[i]} i={i} q={q} />)}<Sameindir q={q} />
  </Canvas><span className="dl-uti">Utan við frumuna</span><span className="dl-inni">Inni</span></div>
}
