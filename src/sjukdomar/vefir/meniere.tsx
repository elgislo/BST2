import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** bu: þensla vökvans. ro: rof á himnunni. sv: svimi. ha: hárfrumur sem hafa tapast. ly: lyf í vökvanum. bo: jafnvægisboð frá eyranu. he: heyrn á fimm tónum frá lágum til hárra. */
const STIG = [
  { bu: 0, ro: 0, sv: 0, ha: 0, ly: 0, bo: 1, he: [1, 1, 1, 1, 1], merki: 'Himnan er slétt', inn: 'Jöfn boð frá báðum eyrum' },
  { bu: 0.4, ro: 0, sv: 0, ha: 0, ly: 0, bo: 1, he: [0.78, 0.85, 1, 1, 1], merki: 'Vökvi safnast fyrir', inn: 'Þrýstingur og suð' },
  { bu: 0.78, ro: 0, sv: 0.15, ha: 0, ly: 0, bo: 1, he: [0.5, 0.6, 0.85, 1, 1], merki: 'Himnan bungar út', inn: 'Heyrnin sveiflast' },
  { bu: 0.72, ro: 1, sv: 1, ha: 0, ly: 0, bo: 0.15, he: [0.22, 0.32, 0.55, 0.8, 0.9], merki: 'Himnan rofnar', inn: 'Allt hringsnýst' },
  { bu: 1, ro: 0, sv: 0.12, ha: 0.6, ly: 0, bo: 0.5, he: [0.35, 0.36, 0.42, 0.46, 0.4], merki: 'Himnan er útþanin', inn: 'Heyrnartap er varanlegt' },
  { bu: 0.78, ro: 0, sv: 0.08, ha: 0.12, ly: 1, bo: 0.1, he: [0.48, 0.55, 0.78, 0.9, 0.85], merki: 'Lyfið kemst í innra eyrað', inn: 'Boðin frá eyranu dofna' },
  { bu: 0.6, ro: 0, sv: 0.08, ha: 0, ly: 0.8, bo: 0.95, he: [0.55, 0.65, 0.88, 1, 1], merki: 'Lyfið kemst í innra eyrað', inn: 'Köstum fækkar' },
]
const PI = Math.PI, R = 1.95, YG = -0.28, N = 60, DY = 0.75
type P2 = [number, number]
const HA: P2 = [-0.72, -0.1], HB: P2 = [Math.cos(0.86) * R, Math.sin(0.86) * R], W0 = Math.asin(YG / R)
const NX = -(HB[1] - HA[1]) / Math.hypot(HB[0] - HA[0], HB[1] - HA[1]), NY = (HB[0] - HA[0]) / Math.hypot(HB[0] - HA[0], HB[1] - HA[1])
/** Grunnhimnan sveiflast með hljóðinu. */
const grunn = (x: number, t: number, k: number) => YG + 0.045 * k * Math.sin(t * 7) * Math.sin(PI * mjuk(-0.6, 1.9, x))
/** Punktur á himnunni ofan á vökvahólfinu. Hún má ekki fara út fyrir beinið. */
function himna(u: number, b: number, t: number): P2 { const h = b * 1.55 * Math.sin(PI * u) ** 0.75 + 0.012 * Math.sin(t * 7 + 2) * Math.sin(PI * u); let x = lerp(HA[0], HB[0], u) + NX * h, y = lerp(HA[1], HB[1], u) + NY * h; const d = Math.hypot(x, y); if (d > R - 0.05) { x *= (R - 0.05) / d; y *= (R - 0.05) / d } return [x, y] }
/** Flötur á milli tveggja ferla sem má hreyfa í hverjum ramma, með dýpt aftur á við. */
function flotur(n = N) {
  const g = new THREE.BufferGeometry(), ix: number[] = [], P = new Float32Array((n + 1) * 15)
  for (let i = 0; i < n; i++) { const a = i * 5; ix.push(a + 1, a + 6, a, a, a + 6, a + 5, a + 2, a + 7, a + 3, a + 3, a + 7, a + 8) }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(ix)
  return { g, setja: (A: (u: number) => P2, B: (u: number) => P2, z = 0) => { for (let i = 0; i <= n; i++) { const a = A(i / n), b = B(i / n), k = i * 15; P.set([a[0], a[1], z, b[0], b[1], z, a[0], a[1], z, a[0], a[1], z - DY, 0, 0, 0], k) } g.attributes.position.needsUpdate = true; g.computeVertexNormals() } }
}
/** Hárfrumur á grunnhimnunni: ein innri og þrjár ytri. */
const HF: { x: number; h: number; w: number }[] = [{ x: -0.12, h: 0.3, w: -0.2 }, { x: 0.38, h: 0.34, w: 0.14 }, { x: 0.6, h: 0.32, w: 0.14 }, { x: 0.82, h: 0.3, w: 0.14 }]
const TAUG = new THREE.CatmullRomCurve3(([[0.35, YG - 0.02, 0.1], [-0.1, YG - 0.1, 0.12], [-0.6, YG - 0.13, 0.12], [-1.3, YG - 0.12, 0.12], [-2.05, YG - 0.3, 0.12], [-2.75, YG - 0.75, 0.1]] as P3[]).map((p) => new THREE.Vector3(...p)))
/** Kuðungurinn skorinn þvert, innra eyrað allt og heyrn á fimm tónum. */
export function Vokvathrystingur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), ey = useNet('eyra')
  const BU = useMjukt(a.bu, 0.5), RO = useMjukt(a.ro, 0.8), SV = useMjukt(a.sv, 0.7), HT = useMjukt(a.ha, 0.4), LY = useMjukt(a.ly, 0.5), BO = useMjukt(a.bo, 0.8), T = useRef(0), sid = useRef(NaN), sulur = useRef<(THREE.Mesh | null)[]>([]), he = useRef([...a.he]), hringir = useRef<THREE.Group>(null), allt = useRef<THREE.Group>(null), harin = useRef<(THREE.Group | null)[]>([])
  const bein = useVef({ a: '#c8b08c', b: '#8c7050', tid: 3, hryf: 0.05, gljai: 0.3, tvihlida: true }), plata = useVef({ a: '#c09a78', b: '#86644a', tid: 4, hryf: 0.03, gljai: 0.35 }), stod = useVef({ a: '#a86c8c', b: '#6c3c58', tid: 4, hryf: 0.03, gljai: 0.45 }), har = useVef({ a: '#8a70d0', b: '#4e3a94', tid: 4, hryf: 0.03, gljai: 0.6 }), taug = useVef({ a: '#d8b45a', b: '#94702a', tid: 4, hryf: 0.02, gljai: 0.5 }), rak = useVef({ a: '#b04848', b: '#6c2024', tid: 7, hryf: 0.05, gljai: 0.4 }), thak = useVef({ a: '#c8a8c0', b: '#8a6a86', tid: 3, hryf: 0.02, gljai: 0.8 })
  const M = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.7, envMapIntensity: 0.4, ...x }), g = (c: string, o: number) => m(c, { transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, roughness: 0.12, clearcoat: 1 })
    return { inni: g('#e08a2c', 0.4), uti: m('#24486c', { roughness: 0.6, side: THREE.DoubleSide }), himna: m('#e8a0a8', { side: THREE.DoubleSide }), grunn: m('#d8a070', { side: THREE.DoubleSide }), broddur: m('#d8c4e8'), skel: g('#a8bcd8', 0.2), kjarni: m('#e08a2c', { emissive: '#803a08', emissiveIntensity: 0.25 }), taug: m('#8a6a2c', { roughness: 0.6, clearcoat: 0.2 }), sula: m('#4c9ae0', { emissive: '#123c68', emissiveIntensity: 0.4 }), braut: m('#5c6a80', { transparent: true, opacity: 0.35 }), hringur: m('#ffd060', { emissive: '#b07010', emissiveIntensity: 0.5 }) }
  }, [])
  const hljodh = useMemo(() => ({ media: flotur(), himna: flotur(), himna2: flotur(), grunn: flotur() }), [])
  const G = useMemo(() => {
    const hr = new THREE.Shape(); hr.absarc(0, 0, 2.32, 0, 2 * PI, false); const gat = new THREE.Path(); gat.absarc(0, 0, R, 0, 2 * PI, true); hr.holes.push(gat)
    const pl = new THREE.Shape([[-2, YG + 0.1], [-1.2, YG + 0.13], [-0.85, YG + 0.28], [-0.68, YG + 0.22], [-0.5, YG + 0.03], [-0.5, YG - 0.05], [-1.2, YG - 0.24], [-2, YG - 0.34]].map(([x, y]) => new THREE.Vector2(x, y)))
    const st = new THREE.Shape(); st.moveTo(-0.42, YG + 0.02); st.bezierCurveTo(-0.3, YG + 0.42, 0.05, YG + 0.44, 0.25, YG + 0.36); st.bezierCurveTo(0.7, YG + 0.42, 1.05, YG + 0.3, 1.35, YG + 0.02); st.closePath()
    const th = new THREE.Shape(); th.moveTo(-0.76, YG + 0.26); th.bezierCurveTo(-0.4, YG + 0.66, 0.3, YG + 0.74, 0.98, YG + 0.6); th.bezierCurveTo(0.6, YG + 0.6, 0, YG + 0.52, -0.62, YG + 0.2); th.closePath()
    const ut = (f: THREE.Shape, d: number, b = 0.02) => new THREE.ExtrudeGeometry(f, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 60 })
    const rk = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => { const w = lerp(W0 + 0.12, 0.8, i / 11); return new THREE.Vector3(Math.cos(w) * (R - 0.02), Math.sin(w) * (R - 0.02), 0) })), 40, 0.13, 14)
    /** Innra eyrað allt: gegnsæ skel og vökvahólf inni í henni sem má þenja. */
    const hlutar = ['kudungur', 'fremri', 'aftari', 'hlidlaegu', 'forgardur'].map((n) => { const f = ey[n], i = f.clone(); return { ytri: f, innri: i, p: (f.attributes.position.array as Float32Array).slice(), n: (f.attributes.normal.array as Float32Array).slice(), d: n === 'forgardur' ? [0.1, 0.03] : n === 'kudungur' ? [0.055, 0.02] : [0.032, 0.012] } })
    const fr = new THREE.LatheGeometry(([[0, 0], [0.07, 0.02], [0.1, 0.12], [0.085, 0.3], [0.1, 0.42], [0, 0.44]] as P2[]).map(([x, y]) => new THREE.Vector2(x, y)), 26)
    return { hr: ut(hr, DY), plata: ut(pl, DY - 0.06), stod: ut(st, DY - 0.1), thak: ut(th, DY - 0.12, 0.015), rak: rk, hlutar, fruma: fr, kula: new THREE.SphereGeometry(1, 20, 14), broddur: new THREE.CapsuleGeometry(0.012, 0.13, 4, 8).translate(0, 0.07, 0), taug: new THREE.TubeGeometry(TAUG, 80, 0.065, 14), bakgr: new THREE.CircleGeometry(R + 0.03, 70) }
  }, [ey])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current, b = BU.current, k = 1 - 0.6 * b, op = 0.09 * RO.current, h = (u: number) => himna(u, b * (1 - 0.06 * RO.current * Math.sin(t * 5)), t)
    const flett = (u: number, m: number): P2 => { const p = h(m ? lerp(1, 0.52 + op, u) : lerp(0, 0.52 - op, u)), f = RO.current * 0.24 * u ** 4; return [p[0] + NX * f, p[1] + NY * f] }, utan = (f: (u: number) => P2) => (u: number): P2 => { const p = f(u); return [p[0] + NX * 0.045, p[1] + NY * 0.045] }
    hljodh.media.setja(h, (u) => { if (u < 0.7) { const x = lerp(-0.62, Math.cos(W0) * R, u / 0.7); return [x, grunn(x, t, k)] } const w = lerp(W0, 0.86, (u - 0.7) / 0.3); return [Math.cos(w) * R, Math.sin(w) * R] }, 0.02)
    hljodh.himna.setja(utan((u) => flett(u, 0)), (u) => flett(u, 0), 0.04); hljodh.himna2.setja(utan((u) => flett(u, 1)), (u) => flett(u, 1), 0.04)
    hljodh.grunn.setja((u) => { const x = lerp(-0.55, 1.93, u); return [x, grunn(x, t, k) + 0.025] }, (u) => { const x = lerp(-0.55, 1.93, u); return [x, grunn(x, t, k) - 0.03] }, 0.04)
    harin.current.forEach((g, i) => { if (g) { const x = HF[i].x; g.position.y = grunn(x, t, k) + 0.03; g.rotation.z = HF[i].w * 0.7 + 0.05 * k * Math.sin(t * 7) } })
    if (!(Math.abs(b - sid.current) < 0.003)) { sid.current = b; for (const x of G.hlutar) { const P = x.innri.attributes.position.array as Float32Array, d = lerp(x.d[0], x.d[1], Math.min(1, b)); for (let i = 0; i < P.length; i++) P[i] = x.p[i] - x.n[i] * d; x.innri.attributes.position.needsUpdate = true } }
    if (allt.current) allt.current.rotation.z = 0.13 * SV.current * Math.sin(t * 2.4)
    if (hringir.current) { hringir.current.rotation.z -= dt * 2.6 * SV.current; hringir.current.scale.setScalar(Math.max(0.001, mjuk(0.3, 0.7, SV.current))); hringir.current.visible = SV.current > 0.31 }
    sulur.current.forEach((m, i) => { if (!m) return; he.current[i] += (a.he[i] - he.current[i]) * Math.min(1, dt * 1.6); m.scale.y = Math.max(0.02, he.current[i] * (1 + 0.02 * Math.sin(t * 5 + i))) })
  })
  const virk = stig || s, v = useMemo(() => new THREE.Vector3(), []), IP: P3 = sima ? [-0.95, -3.62, 0] : [3.9, 0.85, 0], HP: P3 = sima ? [0.75, -4.6, 0.2] : [3.36, -2.1, 0.2]
  /** Kalíum svífur í innra hólfinu. Þegar himnan rofnar streymir það upp og meðfram taugunum. */
  const kal = (i: number, t: number, o: THREE.Object3D) => {
    const u = 0.12 + 0.74 * slembi(i, 1), p = himna(u, BU.current, 0), y0 = Math.max(p[0] > 1.35 || p[0] < -0.45 ? YG + 0.12 : YG + 0.8, -9), y = lerp(Math.min(y0, p[1] - 0.12), p[1] - 0.1, slembi(i, 2)), x = p[0] + 0.05 * Math.sin(t * 0.7 + i); if (p[1] - 0.1 < y0 - 0.05) return false
    const q = i % 2 ? (slembi(i, 3) + t * 0.13) % 1 : 0, R0 = RO.current; o.position.set(x, y + 0.04 * Math.sin(t * 0.9 + i * 2), 0.1)
    if (i % 2 && R0 > 0.3) { const m = himna(0.52, BU.current, 0), w = 2.35 + 1.05 * slembi(i, 4), r = R - 0.15 - 0.35 * slembi(i, 5); if (q < 0.4) o.position.lerp(v.set(m[0], m[1], 0.1), q / 0.4); else o.position.set(m[0], m[1], 0.1).lerp(v.set(Math.cos(w) * r, Math.sin(w) * r, 0.1), (q - 0.4) / 0.6); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 7)) } else o.scale.setScalar(1)
    return Math.hypot(o.position.x, o.position.y) < R - 0.06
  }
  return <group position={sima ? [-0.05, 2.05, 0] : [-0.1, 0.1, 0]} scale={sima ? 0.72 : 1}>
    <group rotation={[0.1, 0.14, 0]} scale={sima ? 0.86 : 1.02}>
      <mesh geometry={G.bakgr} material={M.uti} position={[0, 0, -DY + 0.02]} raycast={() => null} /><mesh geometry={G.hr} material={bein} position={[0, 0, -DY]} raycast={() => null} />
      <mesh geometry={G.plata} material={plata} position={[0, 0, -DY + 0.04]} raycast={() => null} /><mesh geometry={G.taug} material={taug} raycast={() => null} />
      <mesh geometry={hljodh.grunn.g} material={M.grunn} frustumCulled={false} raycast={() => null} /><mesh geometry={G.stod} material={stod} position={[0, 0, -DY + 0.06]} raycast={() => null} /><mesh geometry={G.thak} material={thak} position={[0, 0, -DY + 0.12]} raycast={() => null} /><mesh geometry={G.rak} material={rak} position={[0, 0, -0.12]} raycast={() => null} />
      {HF.map((f, i) => <group key={i} ref={(g) => { harin.current[i] = g }} position={[f.x, YG, 0.1]}><Harfruma G={G} har={har} broddur={M.broddur} ut={i > 0} H={HT} i={i} haed={f.h / 0.34} /></group>)}
      <mesh geometry={hljodh.media.g} material={M.inni} renderOrder={4} frustumCulled={false} raycast={() => null} />{[hljodh.himna, hljodh.himna2].map((h, i) => <mesh key={i} geometry={h.g} material={M.himna} renderOrder={5} frustumCulled={false} raycast={() => null} />)}
      <Agnir n={110} litur="#ffb040" ljos={0.6} r={0.04} f={(i, t, o) => kal(i, t, o)} />
      {/* Boð eftir heyrnartauginni. Þau stöðvast þegar kalíum flæðir um taugina. */}
      <Agnir n={12} litur="#fff0a0" ljos={0.8} r={0.055} f={(i, t, o) => { if (slembi(i, 6) > (1 - 0.9 * RO.current) * (1 - 0.6 * HT.current) * (1 - 0.35 * BU.current)) return false; const q = (slembi(i, 7) + t * 0.5) % 1; TAUG.getPointAt(q, o.position); o.position.z += 0.07; o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
      <Agnir n={60} litur="#8ae070" ljos={0.4} f={(i, t, o) => { if (slembi(i, 8) > LY.current) return false; const q = (slembi(i, 9) + t * 0.09) % 1, w = lerp(3.5 + 2.2 * slembi(i, 10), 4 + 1.6 * slembi(i, 11), q), r = (R - 0.15) * lerp(0.98, 0.3 + 0.6 * slembi(i, 12), q), x = Math.cos(w) * r, y = Math.min(YG - 0.38, Math.sin(w) * r); if (Math.hypot(x, y) > R - 0.08) return false; o.position.set(x, y, 0.05); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 7)) }}><octahedronGeometry args={[0.05, 0]} /></Agnir>
    </group>
    {/* Innra eyrað allt */}
    <group position={IP} scale={sima ? 1.55 : 1.62}><group ref={allt} rotation={[0.05, -0.5, 0]}><group position={[-0.82, -0.27, 0.15]}>
      {G.hlutar.map((x, i) => <group key={i}><mesh geometry={x.innri} material={M.kjarni} raycast={() => null} /><mesh geometry={x.ytri} material={M.skel} renderOrder={6} raycast={() => null} /></group>)}
      <mesh geometry={useMemo(() => stytt(ey.taug8j), [ey])} material={M.taug} raycast={() => null} /><mesh geometry={useMemo(() => stytt(ey.taug8k), [ey])} material={M.taug} raycast={() => null} />
      <Agnir n={16} litur="#fff0a0" ljos={0.8} r={0.022} f={(i, t, o) => { if (slembi(i, 13) > BO.current) return false; const q = (slembi(i, 14) + t * 0.45) % 1; o.position.set(lerp(0.95, 1.5, q), lerp(0.3, 0.27, q) + 0.05 * (slembi(i, 15) - 0.5), lerp(-0.34, -0.5, q) + 0.12); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
    </group></group>
      <group ref={hringir} visible={false}>{[0, 1, 2].map((i) => <mesh key={i} rotation={[0, 0, (i * 2 * PI) / 3]} material={M.hringur} raycast={() => null}><torusGeometry args={[0.96, 0.018, 10, 40, 1.35]} /></mesh>)}{[0, 1, 2].map((i) => <mesh key={`o${i}`} position={[Math.cos((i * 2 * PI) / 3) * 0.96, Math.sin((i * 2 * PI) / 3) * 0.96, 0]} rotation={[0, 0, (i * 2 * PI) / 3 + PI]} material={M.hringur} raycast={() => null}><coneGeometry args={[0.06, 0.14, 16]} /></mesh>)}</group>
    </group>
    {/* Heyrn frá lágum tónum til hárra */}
    <group position={HP} scale={sima ? 0.95 : 1}>{[0, 1, 2, 3, 4].map((i) => <group key={i} position={[i * 0.27, 0, 0]}><mesh position={[0, 0.5, 0]} material={M.braut} raycast={() => null}><boxGeometry args={[0.17, 1, 0.1]} /></mesh><mesh ref={(m) => { sulur.current[i] = m }} material={M.sula} raycast={() => null}><primitive object={SULA} attach="geometry" /></mesh></group>)}</group>
    <Merki position={sima ? [0.1, 2.35, 0.3] : [0, 2.75, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[IP[0], IP[1] - (sima ? 1.6 : 1.62), 0.4]} texti={a.inn} flokkur={virk ? '' : 'daufur'} />
    <Merki position={[HP[0] + 0.54, HP[1] - 0.28, 0.3]} texti={sima ? 'Heyrn' : 'Heyrn, lágir til hárra tóna'} flokkur="daufur" />
    {!sima && <><Merki position={[-1.2, 1.0, 0.3]} texti="Perilymph" flokkur="daufur" /><Merki position={[1.15, 0.45, 0.4]} texti="Endolymph" flokkur="daufur" /></>}<Merki position={[0.35, -0.72, 0.4]} texti="Hárfrumur" flokkur="daufur" />
  </group>
}
const SULA = new THREE.BoxGeometry(0.17, 1, 0.12).translate(0, 0.5, 0)
/** Tekur aðeins þann hluta taugarinnar sem er næst eyranu. */
function stytt(g: THREE.BufferGeometry) { const q = g.clone(), P = q.attributes.position, ix = q.index!, u: number[] = []; for (let i = 0; i < ix.count; i += 3) { const v = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (v.every((k) => P.getX(k) < 1.55)) u.push(...v) } q.setIndex(u); return q }
/** Hárfruma með hárum. Hún hverfur þegar hún hefur tapast. */
function Harfruma({ G, har, broddur, ut, H, i, haed }: { G: { fruma: THREE.BufferGeometry; broddur: THREE.BufferGeometry }; har: THREE.Material; broddur: THREE.Material; ut: boolean; H: { current: number }; i: number; haed: number }) {
  const r = useRef<THREE.Group>(null); useFrame(() => { if (r.current) { const k = 1 - mjuk(0.12 + 0.12 * ((i * 3) % 4), 0.3 + 0.12 * ((i * 3) % 4), H.current); r.current.visible = k > 0.03; r.current.scale.set(k * (ut ? 0.8 : 1.15), k * haed * 0.86, k) } })
  return <group ref={r}><mesh geometry={G.fruma} material={har} raycast={() => null} />{[-1, 0, 1].map((j) => <mesh key={j} geometry={G.broddur} material={broddur} position={[j * 0.035, 0.42, 0.02]} scale={[1, 0.75 + 0.25 * j, 1]} raycast={() => null} />)}</group>
}
