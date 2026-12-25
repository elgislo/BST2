import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import GOGN from '../../data/mork/heparin.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Tappinn } from './sameiginlegt/tappi'

const LYF = '#6fe08a', FIB = '#e2c690', FIBGEN = '#b9c4dc', FLAGA = '#e0b050', PF4 = '#ff8fb0', MOT = '#9a8af0', PROT = '#ffa94d'
const D = GOGN as unknown as { hep: Sameind; at: P3; tr: P3; xa: P3; str: P3; sxa: P3 }
/** Bútur af keðjunni, frá vinstri enda að x. */
const stytt = (m: Sameind, x: number): Sameind => { const nr = new Map<number, number>(), a = m.a.filter((q, i) => { if ((q[1] as number) > x) return false; nr.set(i, nr.size); return true }); return { ...m, a, t: m.t.filter(([i, j]) => nr.has(i) && nr.has(j)).map(([i, j]) => [nr.get(i)!, nr.get(j)!]) } as Sameind }
const STUTT = stytt(D.hep, -0.4)
const useSima = () => useThree((q) => q.size.width < q.size.height)
const UPP = new THREE.Vector3(0, 1, 0)
const setja = (g: THREE.Group | null, p: P3, k: number, s = 1) => { if (!g) return; g.position.set(p[0] * k, p[1] * k, p[2] * k); g.scale.setScalar(Math.max(0.001, s)); g.visible = s > 0.01 }

const useLitir = () => ({ at: useVef({ a: '#7d9be8', b: '#2f4390', tid: 2.6, hryf: 0.03 }), tr: useVef({ a: '#ff9a52', b: '#9a3f14', tid: 2.6, hryf: 0.03 }), xa: useVef({ a: '#a77cf5', b: '#4b2f9a', tid: 2.6, hryf: 0.03 }) })

/* ---------- Brúin: bæði próteinin á sömu keðju ---------- */
const LOTA = 10.5, NT = 22
export function Bruin({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-heparin'), T = useTimi(lyf), e = useLitir(), at = useRef<THREE.Group>(null), tr = useRef<THREE.Group>(null), hep = useRef<THREE.Group>(null), [stig, setStig] = useState(0), s0 = useRef(0)
  useFrame(() => {
    const t = T.current; let s = 0
    if (lyf) {
      const q = t % LOTA, a = 1 - mjuk(0.5, 2, q), b = 1 - mjuk(2.7, 4.3, q), c = mjuk(6.6, 8.8, q), st = mjuk(0, 0.5, q) * (1 - mjuk(8, 9, q))
      setja(at.current, [-1.7 * a, 1.5 * a + 3.6 * c, 0.5 * a], 1, st); setja(tr.current, [1.9 * b, 1 * b + 3.6 * c + 0.08 * Math.sin(t * 1.6) * b, 0.7 * b], 1, st)
      s = q < 2 ? 0 : q < 4.3 ? 1 : q < 7.9 ? 2 : 3
    } else { setja(at.current, [-0.75 + 0.12 * Math.sin(t * 0.6), 0.45 + 0.12 * Math.sin(t * 0.8), 0], 1); setja(tr.current, [0.35, -0.1 + 0.05 * Math.sin(t * 1.1), 0], 1) }
    if (hep.current) hep.current.position.y = 0.04 * Math.sin(t * 1.2)
    if (s !== s0.current) { s0.current = s; setStig(s) }
  })
  const S = D.str
  return <group position={sima ? [0.2, 1.15, 0] : [0.95, lyf ? -0.15 : 0.1, 0]} rotation={[lyf ? -0.42 : 0.05, sima ? -0.08 : -0.15, 0]} scale={sima ? 0.58 : 1}>
    <group ref={at}><mesh geometry={g.at} material={e.at} raycast={() => null} /></group>
    <group ref={tr}><mesh geometry={g.trombin} material={e.tr} raycast={() => null} /></group>
    {lyf && <group ref={hep}><Lyfjasameind m={D.hep} r={0.06} kol={LYF} /></group>}
    {/* Fíbrínógen klippt í fíbrín */}
    {[0, 1].map((k) => <Agnir key={k} n={NT} litur={k ? FIB : FIBGEN} ljos={0.08} f={(i, t, o) => {
      if (lyf) return false; const u = (i / NT + t * 0.07) % 1; if (k ? u < 0.5 : u >= 0.5) return false
      const inn = mjuk(0, 0.5, u), ut = mjuk(0.5, 1, u), h = slembi(i, 1921) - 0.5
      o.position.set(lerp(lerp(3.4, S[0] + 0.3, inn), -2.6 + h, ut), lerp(lerp(-2.2 + h * 1.4, S[1] - 0.75, inn), -2.05 + h * 0.5, ut), 1.15 + h * 0.3); o.rotation.z = lerp(1.2 + h * 2, 1.57 + h * 0.5, ut); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }}><capsuleGeometry args={[0.05, 0.62, 6, 10]} /></Agnir>)}
    <Merki position={lyf ? [-1.9, 2.55, 0.3] : [-2.2, 2.75, 0.3]} texti="Andþrombín" flokkur="" />
    {(!lyf || stig > 0) && stig < 3 && <Merki position={sima ? [1.75, 2.35, 0.3] : [2.1, 2.2, 0.3]} texti="Þrombín" flokkur="" />}
    <Merki key={String(lyf) + stig} position={[0.1, lyf ? -1.65 : -2.5, 0.6]} texti={!lyf ? 'Fíbrínógen verður að fíbríni' : ['Heparín grípur andþrombín', 'Þrombín sest á sömu keðju', 'Próteinin læsast saman', 'Heparín er laust á ný'][stig]} flokkur="fremst" />
  </group>
}

/* ---------- Lengd keðjunnar ræður hvaða ensím stöðvast ---------- */
export function Lengdin({ lyf: stutt }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-heparin'), T = useTimi(stutt), e = useLitir(), at = useRef<THREE.Group>(null), tr = useRef<THREE.Group>(null), xa = useRef<THREE.Group>(null), [stig, setStig] = useState(0), s0 = useRef(0)
  useFrame(() => {
    const t = T.current % 13, a = mjuk(0.4, 2.2, t), b = mjuk(6.7, 8.4, t), ut = mjuk(11, 12.4, t), sv = 0.06 * Math.sin(T.current * 1.5)
    if (stutt) {
      const f = mjuk(2.7, 4.8, t), kom = 0.72 * a
      setja(at.current, [0, 3.2 * ut, 0], 1, 1 - mjuk(12, 12.8, t)); setja(tr.current, [2.4 * (1 - kom) + 1.6 * f, 1.1 * (1 - kom) - 1.9 * f + sv, 0.7 * (1 - kom)], 1, mjuk(0, 0.4, t) * (1 - mjuk(4.2, 5.2, t)))
    } else { const u1 = mjuk(4.4, 5.6, t), n = mjuk(5.8, 6.7, t); setja(at.current, [-1.5 * (t > 5.7 ? 1 - n : 0), t < 5.7 ? 3.2 * u1 : 3.2 * ut, 0], 1, t < 5.7 ? mjuk(0, 0.3, t) * (1 - mjuk(5, 5.6, t)) : n * (1 - mjuk(12, 12.8, t))); setja(tr.current, [2.4 * (1 - a), 1.1 * (1 - a) + 3.2 * u1, 0.7 * (1 - a)], 1, mjuk(0, 0.4, t) * (1 - mjuk(5, 5.6, t))) }
    setja(xa.current, [1.7 * (1 - b), -0.5 * (1 - b) + 3.2 * ut, 0.6 * (1 - b)], 1, mjuk(6.5, 7, t) * (1 - mjuk(12, 12.8, t)))
    const s = t < 2.2 ? 0 : t < 6.4 ? 1 : t < 8.4 ? 2 : 3; if (s !== s0.current) { s0.current = s; setStig(s) }
  })
  return <group position={sima ? [0.2, 1.05, 0] : [0.95, -0.2, 0]} rotation={[-0.5, sima ? -0.08 : -0.15, 0]} scale={sima ? 0.58 : 0.95}>
    <group ref={at}><mesh geometry={g.at} material={e.at} raycast={() => null} /></group>
    <group ref={tr}><mesh geometry={g.trombin} material={e.tr} raycast={() => null} /></group>
    <group ref={xa}><mesh geometry={g.xa} material={e.xa} raycast={() => null} /></group>
    <Lyfjasameind key={String(stutt)} m={stutt ? STUTT : D.hep} r={0.065} kol={LYF} />
    <Merki position={[-1.9, 2.55, 0.3]} texti="Andþrombín" flokkur="" />
    <Merki position={[-1.2, -1.45, 0.5]} texti={stutt ? 'Stutt keðja' : 'Löng keðja'} flokkur="daufur" />
    <Merki key={String(stutt) + stig} position={[0.3, -2.15, 0.6]} texti={['Þrombín nálgast', stutt ? 'Þrombín fær ekki sæti og sleppur' : 'Þrombín situr á keðjunni og læsist', 'Þáttur Xa nálgast', 'Þáttur Xa læsist'][stig]} flokkur="fremst" />
  </group>
}
export function Samanburdur() {
  const H: [string, [string, number, string, string][]][] = [['Helmingunartími', [['Heparín', 1 / 4, '1 klst.', '#c9b8ac'], ['Enoxaparín', 1, '4 klst.', LYF]]], ['Kemst í blóð úr húð', [['Heparín', 0.3, '30%', '#c9b8ac'], ['Enoxaparín', 0.9, '90%', LYF]]]]
  return <svg viewBox="0 0 340 158" className="ferilgraf" role="img" aria-label="Helmingunartími er um ein klukkustund fyrir heparín og fjórar fyrir enoxaparín. Um 30 prósent af heparíni og 90 prósent af enoxaparíni komast í blóðið eftir sprautu undir húð.">
    {H.map(([n, L], j) => <g key={n} transform={`translate(0 ${j * 80})`}><text x="96" y="14">{n}</text>{L.map(([m, v, t, c], i) => <g key={m}><text x="88" y={36 + i * 25} textAnchor="end">{m}</text><rect x="96" y={22 + i * 25} width={v * 180} height="19" rx="5" style={{ fill: c }} /><text x={104 + v * 180} y={36 + i * 25} style={{ fill: c }}>{t}</text></g>)}</g>)}
  </svg>
}

export const TappiHep = ({ lyf }: Senueigindi) => <Tappinn lyf={lyf} vorn="lok" />

/* ---------- Prótamín vefst um keðjuna ---------- */
const K0: { p: P3; h: number }[] = [{ p: [-0.3, 1.75, -0.4], h: 0.12 }, { p: [1.1, 0.35, 0.5], h: -0.16 }, { p: [-1.5, -0.45, 0.3], h: 0.1 }, { p: [0.7, -1.75, 0], h: -0.06 }], NP = 58, KL = 3.9
const bugur = (j: number, u: number, o: THREE.Vector3) => o.set(-1.15 + u * KL, -0.36 + 0.2 * Math.sin(u * 5 + j * 1.7) * u, 0.1 + 0.16 * Math.sin(u * 7 + j) * u)
export function Protamin({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-heparin'), L = useMjukt(lyf ? 1 : 0, 0.32), e = useLitir(), at = useRef<(THREE.Group | null)[]>([]), kr = useRef<(THREE.Group | null)[]>([]), v = useMemo(() => new THREE.Vector3(), [])
  const ror = useMemo(() => K0.map((_, j) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_x, i) => bugur(j, i / 13, new THREE.Vector3()).clone())), 90, 0.075, 12)), []), hm = useVef({ a: LYF, b: '#2a7a48', tid: 6, hryf: 0.02 })
  useFrame(({ clock }) => { const t = clock.elapsedTime; K0.forEach((q, j) => { const k = mjuk(0.35 + j * 0.07, 0.75 + j * 0.07, L.current), a = at.current[j], c = kr.current[j]; if (a) { a.position.set(-1.1 * k, 0.75 * k + 0.05 * Math.sin(t + j) * k, 0.5 * k); a.rotation.z = 0.5 * k } if (c) { c.position.set(q.p[0], q.p[1] + 0.06 * Math.sin(t * 0.9 + j * 2), q.p[2]); c.rotation.set(0.2 * Math.sin(t * 0.4 + j), 0, q.h) } }) })
  return <group position={sima ? [-0.1, 1.6, 0] : [0.75, 0.1, 0]} scale={sima ? 0.52 : 0.95}>
    {K0.map((_, j) => <group key={j} ref={(m) => { kr.current[j] = m }}>
      <group ref={(m) => { at.current[j] = m }}><mesh geometry={g.at} material={e.at} scale={0.46} raycast={() => null} /></group>
      <mesh geometry={ror[j]} material={hm} raycast={() => null} />
      {/* Súlfathóparnir */}
      <Agnir n={30} litur="#d8f06a" ljos={0.15} f={(i, _t, o) => { bugur(j, (i + 0.5) / 30, v); const a = i * 2.2; o.position.set(v.x, v.y + Math.cos(a) * 0.1, v.z + Math.sin(a) * 0.1) }}><sphereGeometry args={[0.042, 10, 8]} /></Agnir>
      {/* Prótamínið kemur sem laus strengur og vefst um */}
      <Agnir n={NP} litur={PROT} ljos={0.12} f={(i, t, o) => { const u = i / (NP - 1), k = mjuk(0.05 + j * 0.05 + u * 0.3, 0.42 + j * 0.05 + u * 0.3, L.current); if (L.current < 0.03) return false; const a = u * 34; bugur(j, u, v); o.position.set(lerp(-0.6 + u * 2.6, v.x, k), lerp(4.6 + 0.3 * Math.sin(u * 9 + t), v.y + Math.cos(a) * 0.2, k), lerp(1 + 0.3 * Math.cos(u * 8 + t), v.z + Math.sin(a) * 0.2, k)); o.scale.setScalar(mjuk(0.03, 0.12, L.current)) }}><sphereGeometry args={[0.082, 14, 10]} /></Agnir>
    </group>)}
    <Merki position={sima ? [1.4, 3, 0.4] : [2.6, 2.25, 0.4]} texti={lyf ? 'Prótamín vefst um keðjuna' : 'Neikvætt hlaðin keðja'} flokkur="fremst" />
    <Merki position={sima ? [-1.6, -3.1, 0.4] : [-2.6, -1.75, 0.4]} texti={lyf ? 'Andþrombín losnar' : 'Andþrombín á keðjunni'} flokkur="" />
  </group>
}

/* ---------- Mótefni gegn heparíni og PF4 virkja blóðflögur ---------- */
const YNET = (() => { const s = (x: number, y: number, h: number, l: number, r: number) => { const q = new THREE.CapsuleGeometry(r, l, 8, 14); q.rotateZ(h); q.translate(x, y, 0); return q }; return mergeGeometries([s(0, 0.3, 0, 0.42, 0.095), s(-0.2, 0.77, 0.72, 0.36, 0.085), s(0.2, 0.77, -0.72, 0.36, 0.085)])! })()
const NY = 5, YX = [-1.25, -0.62, 0, 0.62, 1.25], YZ = [0.25, 0.55, 0.15, 0.6, 0.2], NG = 11, TOPP = -1.05
const NAGR: P3[] = [[-1.75, -1.15, 0.5], [1.75, -1.1, 0.45], [-0.95, -1.55, 1], [0.95, -1.6, 1], [0, -2, 0.9], [-2.45, -1.65, 0.1], [2.45, -1.6, 0.2], [-1.6, -2.15, 0.6], [1.65, -2.2, 0.5], [-3, -0.95, -0.4], [3, -0.9, -0.3]]
export function Flogurnar({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('blodfrumur'), T = useTimi(lyf), v = useMemo(() => [0, 1, 2].map(() => new THREE.Vector3()), []), [stig, setStig] = useState(0), s0 = useRef(0)
  const flg = useMemo(() => new THREE.MeshPhysicalMaterial({ color: FLAGA, roughness: 0.45, clearcoat: 0.4 }), [])
  const q = () => (lyf ? T.current % 19 : 0), lok = () => 1 - mjuk(18, 19, q())
  useFrame(() => { const t = q(), s = !lyf || t < 3 ? 0 : t < 6.5 ? 1 : t < 9.5 ? 2 : 3; if (s !== s0.current) { s0.current = s; setStig(s) } })
  /** Hæð mótefnis yfir flögunni: svífur fyrst, sest svo. */
  const yh = (i: number, t: number) => lerp(TOPP + 1.5 + 0.12 * Math.sin(t * 1.3 + i), TOPP, mjuk(5.6 + i * 0.25, 7 + i * 0.25, q()))
  const nagr = (i: number, t: number, o: THREE.Vector3) => { const k = lyf ? mjuk(9 + i * 0.35, 11 + i * 0.35, q()) * lok() : 0, p = NAGR[i]; o.set(lerp(p[0] * 1.35 + 0.4 * Math.sin(t * 0.4 + i), p[0], k), lerp(-1.4 + 4 * slembi(i, 1925) + 0.25 * Math.sin(t * 0.5 + i * 2), p[1], k), lerp(-1.6 + 1.2 * slembi(i, 1926), p[2], k)); return k }
  return <group position={sima ? [0.05, 1.2, 0] : [0.95, 0.4, 0]} scale={sima ? 0.55 : 0.95}>
    <mesh geometry={g.flaga} material={flg} position={[0, -1.5, 0]} rotation={[1.35, 0, 0]} scale={1.5} raycast={() => null} />
    <Agnir n={NG} litur={FLAGA} ljos={0.03} f={(i, t, o) => { const k = nagr(i, t, o.position); o.rotation.set(lerp(t * 0.3 + i, 1.2 + 0.4 * Math.sin(i), k), lerp(i, 0.2 * i, k), 0); o.scale.setScalar(0.52) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    {/* Gaddar þegar flögurnar virkjast */}
    <Agnir n={26} litur={FLAGA} ljos={0.03} f={(i, t, o) => { const k = lyf ? mjuk(8 + slembi(i, 1927), 9.6 + slembi(i, 1927), q()) * lok() : 0; if (k < 0.02) return false; const a = (i / 26) * 6.283; v[0].set(Math.cos(a), 0.05 + 0.25 * Math.sin(i * 2.4), Math.sin(a)).normalize(); o.position.set(v[0].x * (1.45 + 0.25 * k), -1.5 + v[0].y * 0.6, v[0].z * (1.45 + 0.25 * k)); o.quaternion.setFromUnitVectors(UPP, v[0]); o.scale.set(1, k * (0.8 + 0.25 * Math.sin(t * 2 + i)), 1) }}><capsuleGeometry args={[0.055, 0.55, 6, 10]} /></Agnir>
    {/* PF4, fjórar einingar saman, og heparín utan um */}
    <Agnir n={NY * 4} litur={PF4} ljos={0.1} f={(i, t, o) => { if (!lyf) return false; const j = i % NY, k = Math.floor(i / NY), a = k * 1.571 + 0.78; o.position.set(YX[j] + Math.cos(a) * 0.14, yh(j, t) + 1.32 + Math.sin(a) * 0.14, YZ[j] + (k % 2 ? 0.06 : -0.06)); o.scale.setScalar(mjuk(0.2 + j * 0.15, 1 + j * 0.15, q()) * lok()) }}><sphereGeometry args={[0.145, 20, 14]} /></Agnir>
    <Agnir n={NY * 16} litur={LYF} ljos={0.15} f={(i, t, o) => { if (!lyf) return false; const j = i % NY, u = Math.floor(i / NY) / 15, k = mjuk(1.2 + j * 0.2, 2.6 + j * 0.2, q()), a = u * 7.5 + j; o.position.set(YX[j] + lerp((u - 0.5) * 1.3, Math.cos(a) * 0.3, k), yh(j, t) + 1.32 + lerp(1.3, Math.sin(a) * 0.3, k), YZ[j] + lerp(0.5, (u - 0.5) * 0.35 + 0.1, k)); o.scale.setScalar(mjuk(0.6, 1.4, q()) * lok()) }}><sphereGeometry args={[0.055, 12, 8]} /></Agnir>
    <Agnir n={NY} litur={MOT} ljos={0.1} f={(i, t, o) => { if (!lyf) return false; const k = mjuk(3 + i * 0.25, 4.8 + i * 0.25, q()); if (k < 0.01) return false; o.position.set(YX[i] + (1 - k) * (i % 2 ? 2 : -2), yh(i, t) - (1 - k) * 0.4, YZ[i]); o.rotation.y = 0.5 * Math.sin(t * 0.5 + i) * (1 - k); o.scale.setScalar(k * lok()) }}><primitive object={YNET} attach="geometry" /></Agnir>
    {/* Fíbrínþræðir bindast á milli */}
    <Agnir n={NG + 6} litur={FIB} ljos={0.05} f={(i, t, o) => { const a = i % NG, b = (i * 3 + 2) % NG; if (!lyf || a === b) return false; const k = Math.min(nagr(a, t, v[0]), nagr(b, t, v[1])) * mjuk(13 + i * 0.12, 14.5 + i * 0.12, q()); if (k < 0.05) return false; v[2].subVectors(v[1], v[0]); const d = v[2].length(); o.position.addVectors(v[0], v[1]).multiplyScalar(0.5); o.position.z += 0.35; o.quaternion.setFromUnitVectors(UPP, v[2].normalize()); o.scale.set(1, d * k, 1) }}><cylinderGeometry args={[0.028, 0.028, 1, 8]} /></Agnir>
    <Merki key={String(lyf) + stig} position={[0, sima ? -3.1 : -2.85, 0.6]} texti={!lyf ? 'Blóðflögur á floti' : ['Heparín binst PF4', 'Mótefni festast við', 'Mótefnin setjast á flöguna', 'Flögurnar kekkjast'][stig]} flokkur="fremst" />
  </group>
}
export function Hlutfall() {
  return <svg viewBox="0 0 340 92" className="ferilgraf" role="img" aria-label="Blóðflagnafæð af völdum heparíns eftir mjaðmaaðgerð: 9 af 332 með heparíni og enginn af 333 með stuttum keðjum.">
    <text x="96" y="14">Fengu blóðflagnafæð</text>
    {([['Heparín', 2.7, '9 af 332', '#c9b8ac'], ['Stuttar keðjur', 0.02, 'enginn af 333', LYF]] as const).map(([n, x, t, c], i) => <g key={n}><text x="88" y={40 + i * 30} textAnchor="end">{n}</text><rect x="96" y={25 + i * 30} width={Math.max(2, x * 58)} height="20" rx={i ? 1 : 5} style={{ fill: c }} /><text x={104 + Math.max(2, x * 58)} y={40 + i * 30} style={{ fill: c }}>{t}</text></g>)}
  </svg>
}
