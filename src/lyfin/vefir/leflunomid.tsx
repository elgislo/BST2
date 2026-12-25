import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Lidur, useSkemmd } from './sameiginlegt/lidur'

const LYF = '#6fe0c0', PYR = '#5aa8ff', PUR = '#ffb45a', RESIN = '#f0e2c0'

/* ---------- T-fruma sem afritar DNA og skiptir sér ---------- */
const LOTA = 16, HV: P3 = [-1.75, 0.15, 0.1], KJ: P3 = [0.85, 0, 0]
/** Afkvæmin raða sér til hægri. Tala í lok hverrar kynslóðar: 2, 4 og 8. */
const AFKV: P3[] = [[3.0, 1.5, 0], [3.1, -1.4, 0.2], [4.6, 0.6, 0.3], [4.5, 2.5, -0.2], [4.7, -1.0, -0.2], [4.4, -2.7, 0.2], [6.1, 1.7, 0], [6.2, -0.2, 0.1]]
export function Skipting({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('sjuk'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useRef(0), afrit = useRef(0)
  const him = useVef({ a: '#9a8af0', b: '#4e3fa0', tid: 5, hryf: 0.05, tvihlida: true }), fry = useVef({ a: '#574a94', b: '#2b2358', tid: 2, hryf: 0.01, tvihlida: true }), khim = useVef({ a: '#c07ac0', b: '#6a2f74', tid: 4, hryf: 0.03, tvihlida: true }), kinn = useVef({ a: '#43265a', b: '#21102e', tid: 2, hryf: 0.01, tvihlida: true }), hv = useVef({ a: '#e08a4a', b: '#7e3f18', tid: 4, hryf: 0.03, tvihlida: true }), hinn = useVef({ a: '#f0b070', b: '#a05a24', tid: 3, hryf: 0.02, tvihlida: true }), tf = useVef({ a: '#9a8af0', b: '#4e3fa0', tid: 3, hryf: 0.05 })
  const G = useMemo(() => { const skal = (r: number) => new THREE.SphereGeometry(r, 80, 56, Math.PI, Math.PI), bond = (a: number, b: number) => new THREE.RingGeometry(a, b, 100); return { u: skal(3), ui: skal(2.84), ub: bond(2.84, 3), k: skal(1.55), ki: skal(1.43), kb: bond(1.43, 1.55), h: skal(1), hb: bond(0.9, 1) } }, [])
  const fell = useMemo(() => Array.from({ length: 5 }, (_, i) => { const x = -0.6 + i * 0.3, b = 0.62 * Math.sqrt(1 - x * x) * 0.95, s = i % 2 ? 1 : -1; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x - 0.05, s * b, -0.1), new THREE.Vector3(x, s * 0.1, 0.02), new THREE.Vector3(x + 0.02, -s * b * 0.45, 0.02), new THREE.Vector3(x + 0.07, s * 0.1, 0.02), new THREE.Vector3(x + 0.12, s * b, -0.1)]), 30, 0.035, 8) }), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d; const t = T.current % LOTA, m = L.current > 0.5 ? 0.3 : mjuk(0.5, 5, t) * (1 - mjuk(14.8, 15.8, t)); afrit.current += (m - afrit.current) * Math.min(1, d * 1.6) })
  const fjoldi = (t: number) => { const s = t % LOTA; return s < 5.5 ? 0 : s < 8 ? 2 : s < 10.5 ? 4 : s < 14.8 ? 8 : 0 }
  const stk = useRef<number[]>(AFKV.map(() => 0))
  return <group position={sima ? [-0.45, 1.05, 0] : [-0.05, 0.1, 0]} scale={sima ? 0.4 : 0.82}>
    <group position={[-1.6, 0, 0]}>
      <mesh geometry={G.u} material={him} raycast={() => null} /><mesh geometry={G.ui} material={fry} raycast={() => null} /><mesh geometry={G.ub} material={him} raycast={() => null} />
      {/* Hvatberi með fellingum: þar er ensímið */}
      <group position={HV} rotation={[0, 0, 0.35]} scale={[1.05, 1, 1]}><mesh geometry={G.h} material={hv} scale={[0.95, 0.62, 0.6]} raycast={() => null} /><mesh geometry={G.hb} material={hv} scale={[0.95, 0.62, 1]} raycast={() => null} />{fell.map((f, i) => <mesh key={i} geometry={f} material={hinn} scale={[1, 0.95, 1]} raycast={() => null} />)}
        <Agnir n={6} litur={LYF} ljos={0.6} f={(i, t, o) => { const u = L.current; if (u < 0.05) return false; const x = -0.6 + (i % 5) * 0.3; o.position.set(x + 0.1, (i % 2 ? 0.2 : -0.2) + (1 - u) * 1.4, 0.16); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(u) }}><octahedronGeometry args={[0.11, 0]} /></Agnir></group>
      <group position={KJ}><mesh geometry={G.k} material={khim} raycast={() => null} /><mesh geometry={G.ki} material={kinn} raycast={() => null} /><mesh geometry={G.kb} material={khim} raycast={() => null} />
        <Helix f={(u, o) => { const x = (u - 0.5) * 2.1; o.set(x, 0.42 + 0.1 * Math.sin(x * 2.4), 0.1) }} n={40} r={0.17} snun={20} k={0.062} litir={['#8a86b8', '#b8b4d8']} />
        <Helix f={(u, o) => { const x = (u - 0.5) * 2.1; o.set(x, -0.42 + 0.1 * Math.sin(x * 2.4), 0.1) }} n={40} r={0.17} snun={20} k={0.062} litir={[PYR, PUR]} syna={(u) => u < afrit.current} />
      </group>
      {/* Pýrimídín úr hvatberanum og púrín úr umfryminu berast að nýja strengnum */}
      <Agnir n={30} litur={PYR} ljos={0.6} r={0.085} f={(i, t, o) => { const u = (i / 30 + t * 0.16) % 1; if (slembi(i, 1140) < L.current * 0.86) return false; const y = -0.42; o.position.set(lerp(HV[0] + 0.5, KJ[0] - 1.05 + 2.1 * afrit.current, u), lerp(HV[1], y, u) - 0.7 * Math.sin(Math.PI * u) + 0.15 * Math.sin(i * 3) * Math.sin(Math.PI * u), 0.35); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
      <Agnir n={22} litur={PUR} ljos={0.5} r={0.085} f={(i, t, o) => { const u = (i / 22 + t * 0.12) % 1; if (slembi(i, 1141) < L.current * 0.6) return false; const a = -1.9 + 0.9 * slembi(i, 1142); o.position.set(lerp(Math.cos(a) * 2.5, KJ[0] - 1.05 + 2.1 * afrit.current, u), lerp(Math.sin(a) * 2.5, -0.42, u), 0.35); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    </group>
    <Klonar g={g.tfruma} e={tf} f={(i, t, o, dt) => { const m = L.current > 0.5 ? 0 : fjoldi(T.current) > i ? 1 : 0, q = stk.current; q[i] += (m - q[i]) * Math.min(1, dt * 3); const p = AFKV[i]; o.position.set(lerp(1.2, p[0], q[i]) + 0.06 * Math.sin(t * 0.9 + i), lerp(0, p[1], q[i]) + 0.07 * Math.sin(t * 0.7 + i * 2), p[2]); o.rotation.set(t * 0.1 + i, t * 0.13 + i * 2, 0); o.scale.setScalar(Math.max(0.001, 0.72 * q[i])) }} />
    <Merki position={[-3.35, -0.95, 0.6]} texti={lyf ? 'Lyfið stöðvar ensímið' : 'Hvatberi'} flokkur={lyf ? 'fremst' : 'daufur'} />
    <Merki position={[-0.75, 1.72, 0.5]} texti={lyf ? 'Afritun stöðvast' : 'DNA afritað'} />
    <Merki position={[lyf ? 4.5 : sima ? 4.6 : 2.9, lyf ? 0 : sima ? -3.7 : 3.0, 0.4]} texti={lyf ? 'Engar nýjar frumur' : 'Fruman fjölgar sér'} flokkur={lyf ? 'daufur' : 'fremst'} />
  </group>
}
function Klonar({ g, e, f }: { g: THREE.BufferGeometry; e: THREE.Material; f: (i: number, t: number, o: THREE.Object3D, dt: number) => void }) {
  const r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0)
  useFrame((_, dt) => { const m = r.current, d = Math.min(dt, 0.05); if (!m) return; t.current += d; AFKV.forEach((_p, i) => { f(i, t.current, o, d); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }); m.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={r} args={[g, e, AFKV.length]} frustumCulled={false} raycast={() => null} />
}

/* ---------- Hringrásin milli lifrar og þarma ---------- */
const NIDUR: P3[] = [[-0.75, 3.0, 0.5], [-0.42, 2.6, 0.6], [-0.3, 2.35, 0.55], [-0.45, 2.02, 0.5], [-0.54, 1.62, 0.42], [-0.25, 1.44, 0.4], [0.28, 1.72, 0.4], [0.75, 1.25, 0.62], [0.2, 1.12, 0.75], [-0.3, 0.95, 0.75], [0.3, 0.75, 0.78], [0.7, 0.45, 0.66], [0.1, 0.35, 0.74]]
const UPP: P3[] = [[0.1, 0.35, 0.74], [-0.13, 0.9, 0.55], [-0.12, 1.6, 0.6], [-0.1, 2.1, 0.5], [-0.2, 2.6, 0.6], [-0.75, 3.0, 0.5]]
const UT: P3[] = [[0.1, 0.35, 0.74], [-0.68, 0.45, 0.5], [-0.98, 1.1, 0.4], [-0.8, 1.85, 0.55], [0, 1.6, 0.98], [0.8, 1.9, 0.5], [0.92, 0.9, 0.36], [0.7, 0.05, 0.3], [0.1, -0.4, 0.1], [0, -0.85, -0.2]]
export function Hringras({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), a = useNet('atlas'), b = useNet('likami'), L = useMjukt(lyf ? 1 : 0, 0.45)
  const li = useVef({ a: '#a8483c', b: '#5a1c18', tid: 2.4, hryf: 0.03 }), ga = useVef({ a: '#7fae4a', b: '#3a5a1c', tid: 2, hryf: 0.02 }), gl = useMemo(() => glerefni('#f0a898', 0.55), []), gr = useMemo(() => glerefni('#d89a80', 0.4), [])
  const K = useMemo(() => [NIDUR, UPP, UT].map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), v = useMemo(() => new THREE.Vector3(), [])
  const vik = (i: number, o: THREE.Object3D, s = 0.07) => { o.position.copy(v); o.position.x += (slembi(i, 1143) - 0.5) * s * 2; o.position.y += (slembi(i, 1144) - 0.5) * s * 2; o.position.z += (slembi(i, 1145) - 0.5) * s }
  return <group position={sima ? [0.15, 0.8, 0] : [0.75, 0.25, 0]} scale={sima ? 0.66 : 1.62}><group position={[0, -1.35, -0.4]}>
    <mesh geometry={b.lifur} material={li} raycast={() => null} /><mesh geometry={a.gallbladra} material={ga} raycast={() => null} />
    {(['skeifugorn', 'asgorn', 'dausgorn'] as const).map((n) => <mesh key={n} geometry={a[n]} material={gl} raycast={() => null} />)}{(['botnristill', 'risristill', 'thverristill', 'fallristill', 'bugaristill'] as const).map((n) => a[n] && <mesh key={n} geometry={a[n]} material={gr} raycast={() => null} />)}
    {/* Hringurinn: niður með galli og upp með portæð. Kvoðan fækkar þeim sem snúa við. */}
    <Agnir n={120} litur={LYF} ljos={0.7} f={(i, t, o) => { const u = (i / 120 + t * 0.045) % 1, l = slembi(i, 1146) < L.current * 0.93; if (l) return false; K[u < 0.6 ? 0 : 1].getPoint(u < 0.6 ? u / 0.6 : (u - 0.6) / 0.4, v); vik(i, o); o.rotation.set(t + i, i, 0) }}><octahedronGeometry args={[0.042, 0]} /></Agnir>
    {/* Kólestýramín grípur lyfið í þarminum og fylgir því út */}
    <Agnir n={34} litur={RESIN} ljos={0.12} f={(i, t, o) => { if (slembi(i, 1147) > L.current) return false; const u = (i / 34 + t * 0.035) % 1; if (u < 0.45) K[0].getPoint(0.3 + (u / 0.45) * 0.7, v); else K[2].getPoint((u - 0.45) / 0.55, v); vik(i, o, 0.05); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><icosahedronGeometry args={[0.075, 1]} /></Agnir>
    <Agnir n={34 * 4} litur={LYF} ljos={0.6} f={(j, t, o) => { const i = Math.floor(j / 4); if (slembi(i, 1147) > L.current) return false; const u = (i / 34 + t * 0.035) % 1, w = 0.12 + 0.22 * slembi(j, 1148); if (u < w) return false; if (u < 0.45) K[0].getPoint(0.3 + (u / 0.45) * 0.7, v); else K[2].getPoint((u - 0.45) / 0.55, v); vik(i, o, 0.05); const c = j * 2.4 + t * 0.4; o.position.x += Math.cos(c) * 0.075; o.position.y += Math.sin(c) * 0.075; o.position.z += 0.04; o.rotation.set(j, i, 0); o.scale.setScalar(Math.min(1, (u - w) * 12, (1 - u) * 9)) }}><octahedronGeometry args={[0.036, 0]} /></Agnir>
    <Merki position={[-1.0, 3.1, 0.6]} hlid={sima ? -10 : -40} texti="Lifur" flokkur="lina daufur" />
    <Merki position={[-0.42, 2.4, 0.7]} hlid={sima ? 26 : 90} texti="Með gallinu niður" flokkur="lina" />
    <Merki position={lyf ? [0.92, 0.8, 0.5] : [-0.12, 1.55, 0.7]} hlid={sima ? 14 : lyf ? 60 : 110} texti={lyf ? 'Bundið og fer út' : 'Aftur upp til lifrar'} flokkur="lina fremst" />
  </group></group>
}

/* ---------- Liðurinn ---------- */
export function Hnui({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), b = useMjukt(lyf ? 0.38 : 1, 0.6), e = useSkemmd(!lyf)
  return <group position={sima ? [0, 0.95, 0] : [0.75, 0.1, 0]} rotation={[0.12, -0.18, 0]} scale={sima ? 0.52 : 1.05}>
    <Lidur b={b} e={e} />
    <Merki position={[-3.4, 0, 0.3]} texti="Bein" flokkur="daufur" />
    <Merki position={[sima ? -0.5 : -1.1, lyf ? 1.68 : 2.05, 0.2]} hlid={sima ? -20 : -60} texti={lyf ? 'Færri T-frumur' : 'Bólgin liðhimna'} flokkur="lina fremst" />
  </group>
}

/* ---------- Magn í blóði: lyfið tekið í 20 vikur og svo hætt ---------- */
const HAETT = 20, TH = 15 / 7, THK = 1.5 / 7
const MAGN = (w: number, th = TH) => { const upp = (x: number) => 1 - Math.pow(2, -x / TH); return w <= HAETT ? upp(w) : upp(HAETT) * Math.pow(2, -(w - HAETT) / th) }
export function Blodmagn({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 12 + (w / 40) * 316, Y = (y: number) => 104 - y * 82, lina = (th: number, fra: number) => Array.from({ length: (40 - fra) * 4 + 1 }, (_, i) => `${i ? 'L' : 'M'}${X(fra + i / 4)},${Y(MAGN(fra + i / 4, th))}`).join('')
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Magnið verður stöðugt eftir margar vikur. Þegar töku er hætt fellur það hægt, en hratt með kólestýramíni">
    <text x="12" y="12" style={{ fill: LYF }}>Lyf í blóði</text><text x="328" y="12" textAnchor="end" style={{ fill: RESIN }}>Með kólestýramíni</text><path className="as" d="M12 104H328" /><path d={`M${X(HAETT)} 18V104`} stroke="#fff" strokeOpacity=".22" strokeDasharray="4 4" />
    <path d={lina(THK, HAETT)} fill="none" stroke={RESIN} strokeWidth="2.5" strokeDasharray="6 5" /><path d={lina(TH, 0)} fill="none" stroke={LYF} strokeWidth="3" />
    <circle cx={X(v)} cy={Y(MAGN(v))} r="6" fill={LYF} stroke="#120a14" strokeWidth="2" />{v > HAETT && <circle cx={X(v)} cy={Y(MAGN(v, THK))} r="5" fill={RESIN} stroke="#120a14" strokeWidth="2" />}
    <text x="12" y="122">Byrjun</text><text x={X(HAETT)} y="122" textAnchor="middle">Hætt í viku 20</text><text x="328" y="122" textAnchor="end">40 vikur</text>
  </svg>
}
