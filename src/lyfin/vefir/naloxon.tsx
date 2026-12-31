import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/naloxon.json'
import { useGler } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ondun } from '../../vimuefni/SenurOp'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Kjarni, Skurdur, grein, lerp, skot, type P3 } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const NAL = '#5fd0ff', OPI = '#ffc23d', MU = '#7f8fe0', GP = '#4fb878'
const D = GOGN as unknown as { fen: Sameind; nal: Sameind; tm6: { r: number[]; t: number[] }; vasi: P3; vasin: P3 }
const useSima = () => useThree((q) => q.size.width < q.size.height)

/* ---------- Sætið: ópíóíðinn heldur viðtakanum opnum, naloxón sest í staðinn og hann lokast ---------- */
const TMQ = (() => { const r = D.tm6.r, m = new THREE.Matrix4().set(r[0], r[3], r[6], 0, r[1], r[4], r[7], 0, r[2], r[5], r[8], 0, 0, 0, 0, 1); return new THREE.Quaternion().setFromRotationMatrix(m) })(), TMT = new THREE.Vector3(...(D.tm6.t as P3)), QI = new THREE.Quaternion()
export function Saetid({ lyf, nafn }: Senueigindi & { nafn?: string }) {
  const sima = useSima(), g = useNet('mark-naloxon'), T = useTimi(lyf), op = useRef<THREE.Group>(null), na = useRef<THREE.Group>(null), t6 = useRef<THREE.Group>(null), gp = useRef<THREE.Group>(null), lok = useRef(0), [st, setSt] = useState(0), sid = useRef(0)
  const e = { m: useVef({ a: MU, b: '#3c4690', tid: 2.4, hryf: 0.04 }), h: useVef({ a: '#c58af0', b: '#6a3a98', tid: 2.4, hryf: 0.04 }), a: useVef({ a: GP, b: '#1f6a3c', tid: 2.4, hryf: 0.04 }), b: useVef({ a: '#9fd8a8', b: '#3f7a50', tid: 2.4, hryf: 0.04 }) }
  useFrame(({ clock }) => {
    const t = T.current, c = clock.elapsedTime, ut = lyf ? mjuk(0.5, 2.1, t) : 0, inn = lyf ? mjuk(1.7, 3.4, t) : 0
    lok.current = lyf ? mjuk(3.2, 4.4, t) : lerp(lok.current, 0, 0.06)
    if (op.current) { op.current.position.set(-1.5 * ut * ut, 2.9 * ut, 0.5 * ut); op.current.scale.setScalar(Math.max(0.001, 1 - mjuk(0.85, 1, ut))) }
    if (na.current) { na.current.visible = lyf; na.current.position.set(1.7 * (1 - inn) ** 2, 2.9 * (1 - inn), 0.5 * (1 - inn)); na.current.scale.setScalar(Math.max(0.001, mjuk(0, 0.15, inn))) }
    if (t6.current) { t6.current.quaternion.slerpQuaternions(QI, TMQ, lok.current); t6.current.position.copy(TMT).multiplyScalar(lok.current) }
    if (gp.current) { const k = lok.current; gp.current.position.set(-1.1 * k, -0.75 * k + 0.03 * Math.sin(c * 1.4), 0.2 * k); gp.current.rotation.z = 0.12 * k }
    const n = !lyf ? 0 : t < 3.4 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  return <group position={sima ? [0.05, 1.55, 0] : [1.2, 1.4, 0]} scale={sima ? 0.6 : 0.72}>
    <Fitulag w={sima ? 7.6 : 12.4} d={3} y={0} k={1.5} gat={(x, z) => Math.hypot(x - 0.1, z) < 1.75} />
    <mesh position={[0, 0, -3.15]} raycast={() => null}><boxGeometry args={[sima ? 7.2 : 12, 1.5, 0.1]} /><meshStandardMaterial color="#4a3424" roughness={0.9} /></mesh>
    <mesh geometry={g.kropp} material={e.m} raycast={() => null} /><Skurdur g={g.kropp_flotur} litur="#c8cef6" />
    <group ref={t6}><mesh geometry={g.tm6} material={e.h} raycast={() => null} /></group>
    <group ref={gp}><mesh geometry={g.galfa} material={e.a} raycast={() => null} /><mesh geometry={g.gbeta} material={e.b} raycast={() => null} /></group>
    <group ref={op}><Lyfjasameind m={D.fen} r={0.085} kol={OPI} /></group><group ref={na}><Lyfjasameind m={D.nal} r={0.085} kol={NAL} /></group>
    {/* Boðin inn í frumuna á meðan G-próteinið er virkt */}
    <Agnir n={36} litur="#ffe27a" ljos={0.9} r={0.055} f={(i, t, o) => { const k = 1 - lok.current; if (k < 0.05) return false; const u = (slembi(i, 1690) + t * 0.22) % 1, w = (slembi(i, 1691) - 0.5) * 2.6; o.position.set(-0.2 + w * u * 1.9, -3.9 - 1.7 * u, 0.9 + 0.5 * slembi(i, 1692)); o.scale.setScalar(k * Math.min(1, u * 6, (1 - u) * 3)) }} />
    {/* Fleiri sameindir á sveimi yfir himnunni */}
    <Agnir n={9} litur={lyf ? NAL : OPI} ljos={0.4} r={0.1} f={(i, t, o) => { const a = i * 0.7 + 0.12 * t, r = 2 + 1.6 * slembi(i, 1693); o.position.set(Math.cos(a) * r, 2.35 + 0.55 * slembi(i, 1694) + 0.08 * Math.sin(t + i), Math.sin(a) * 0.9); return Math.abs(o.position.x) > 0.8 }}><dodecahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={[1.15, 1.35, 0.5]} hlid={sima ? 0 : 60} texti="μ-viðtaki" flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [-0.2, 2.55, 0.4] : [D.vasi[0], D.vasi[1], 0.2]} hlid={sima ? 0 : -130} texti={st < 2 ? (st ? (nafn ? 'Mótlyfið ýtir sér inn' : 'Naloxón ýtir sér inn') : 'Ópíóíði') : (nafn ?? 'Naloxón')} flokkur={sima ? 'fremst' : 'lina fremst'} />
    <Merki position={[1.1, -1.75, 0.9]} hlid={sima ? 0 : 60} texti={st === 2 ? 'Lokast' : 'Opið'} flokkur={sima ? '' : 'lina'} />
    <Merki position={[sima ? 1.6 : 1.2, -3.2, 0.6]} hlid={sima ? 0 : 60} texti="G-prótein" flokkur={sima ? '' : 'lina'} />
    <Merki position={[-0.2, sima ? -6.1 : -5.25, 0.8]} texti={st === 2 ? 'Engin boð' : 'Boð: hemdu frumuna'} flokkur="fremst" />
  </group>
}

/* ---------- Öndunin: sama sena og í kaflanum um ópíóíða ---------- */
export const Andinn = ({ lyf }: Senueigindi) => <Ondun st={lyf ? 0 : 2} />
/** Skráð tilvik þar sem nærstaddir gáfu naloxón. */
export function Lifun() {
  return <svg viewBox="0 0 340 88" className="ferilgraf" role="img" aria-label="98 af hverjum 100 lifðu ofskömmtunina af þegar nærstaddur gaf naloxón.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Nærstaddir gáfu naloxón, af 100</text>
    {Array.from({ length: 100 }, (_, i) => <circle key={i} cx={20 + (i % 25) * 12.4} cy={29 + Math.floor(i / 25) * 12} r="4.4" style={{ fill: i < 98 ? NAL : '#6a4a58' }} />)}
    <text x="14" y="84" style={{ fill: NAL }}>98 lifðu</text><text x="92" y="84" style={{ fill: '#c79aa8' }}>2 dóu</text>
  </svg>
}

/* ---------- Kapphlaupið: naloxón hverfur á undan langvirkum ópíóíða ---------- */
const NV = 34, VOLL = 21, reitir = (sima: boolean): P3[] => { const d = sima ? 6 : 7; return Array.from({ length: NV + 8 }, (_, i): P3 => { const r = Math.floor(i / d), k = i % d; return [(k - (d - 1) / 2) * 1.05 + (r % 2) * 0.5 - 0.25 + 0.12 * (slembi(i, 1695) - 0.5), 0, (r - 2.4) * 1.0 + 0.12 * (slembi(i, 1696) - 0.5)] }).slice(0, sima ? 36 : 35) }
/** Hlutfall viðtaka með naloxóni eftir s klukkustundir. Lögunin er til skýringar. */
const seta = (s: number) => mjuk(0, 0.12, s) * 0.93 / (1 + Math.pow(s / 1.7, 3.2))
export function Kapphlaupid({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-naloxon'), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.8), S = useRef(0), [kl, setKl] = useState(0), sid = useRef(-1), p = useMemo(() => reitir(sima), [sima]), n = p.length
  const HB = sima ? [7.2, 7] : [8.6, 6], HX = Math.round(HB[0] / 0.3), HN = HX * Math.round(HB[1] / 0.27), haus = useVef({ a: '#b08a68', b: '#6e4e36', tid: 3, hryf: 0.02 }), vid = useVef({ a: '#ffffff', b: '#8a8ab0', tid: 2.6, hryf: 0.03 }), him = useVef({ a: '#8a6248', b: '#4a3224', tid: 1.6, hryf: 0.05 }), k1 = useMemo(() => new THREE.Color('#d0a050'), []), k2 = useMemo(() => new THREE.Color('#5a9ad8'), [])
  useFrame(() => { const t = T.current % VOLL; S.current = lyf ? Math.min(6, Math.max(0, (t - 1.5) / 2.6)) : 0; const h = lyf ? Math.floor(S.current * 2) / 2 : 0; if (h !== sid.current) { sid.current = h; setKl(h) } })
  const nm = (i: number) => { const h = (slembi(i, 1697) * 0.9 + 0.03); return L.current * mjuk(h - 0.07, h + 0.07, seta(S.current)) }
  const laust = lyf && kl >= 2.5
  return <group position={sima ? [0, 0.95, 0] : [1.15, -0.1, 0]} scale={sima ? 0.52 : 0.8} rotation={[0.42, 0, 0]}>
    <mesh material={him} position={[0, -0.4, 0]} raycast={() => null}><boxGeometry args={[HB[0] - 0.12, 0.62, HB[1] - 0.12]} /></mesh>
    {/* Hausar fitusameindanna, efra og neðra lag */}
    <Eintok n={HN * 2} geo={useMemo(() => new THREE.SphereGeometry(0.17, 14, 10), [])} efni={haus} f={(i, o) => { const k = i % HN, a = k % HX, b = Math.floor(k / HX); o.position.set((a + (b % 2) * 0.5 - HX / 2 + 0.25) * 0.3, (i < HN ? -0.05 : -0.76) + 0.03 * Math.sin(a * 1.7 + b), (b - (HN / HX - 1) / 2) * 0.27); o.scale.setScalar(1) }} />
    <Eintok n={n} geo={g.smar} efni={vid} lita={(i, c) => { c.lerpColors(k1, k2, nm(i)) }} f={(i, o) => { o.position.set(p[i][0], 0.02, p[i][2]); o.rotation.set(0, i * 1.3, 0); o.scale.setScalar(0.34) }} />
    {/* Sameindirnar yfir viðtökunum. Þær skiptast á um sætið. */}
    <Agnir n={n} litur={OPI} ljos={0.18} f={(i, t, o) => { const k = nm(i); if (k > 0.97) return false; o.position.set(p[i][0] - 0.5 * k, 0.72 + 1.3 * k + 0.03 * Math.sin(t * 2 + i), p[i][2]); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(1 - 0.5 * k) }}><capsuleGeometry args={[0.13, 0.2, 8, 14]} /></Agnir>
    <Agnir n={n} litur={NAL} ljos={0.18} f={(i, t, o) => { const k = nm(i); if (k < 0.03) return false; o.position.set(p[i][0] + 0.5 * (1 - k), 0.72 + 1.3 * (1 - k) + 0.03 * Math.sin(t * 2 + i), p[i][2]); o.rotation.set(i, t * 0.4, 0); o.scale.setScalar(k) }}><dodecahedronGeometry args={[0.21, 0]} /></Agnir>
    {/* Það sem er laust í blóðinu og vefnum í kring */}
    <Agnir n={30} litur={OPI} ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 1698) + t * 0.03) % 1; o.position.set((u - 0.5) * 8, 1.9 + 1 * slembi(i, 1699) + 0.1 * Math.sin(t + i), (slembi(i, 1700) - 0.5) * 4); o.scale.setScalar(0.6 * Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.13, 0.2, 8, 14]} /></Agnir>
    <Agnir n={46} litur={NAL} ljos={0.15} f={(i, t, o) => { const m = L.current * mjuk(0, 0.1, S.current) * Math.pow(0.5, S.current / 1.2); if (slembi(i, 1701) > m * 1.05) return false; const u = (slembi(i, 1702) + t * 0.035) % 1; o.position.set((u - 0.5) * 8, 1.9 + 1 * slembi(i, 1703) + 0.1 * Math.cos(t + i), (slembi(i, 1704) - 0.5) * 4); o.scale.setScalar(0.65 * Math.min(1, u * 8, (1 - u) * 8)) }}><dodecahedronGeometry args={[0.21, 0]} /></Agnir>
    <Merki position={[0, sima ? 4.6 : 3.45, 0]} texti={!lyf ? 'Ópíóíði á öllum viðtökum' : kl === 0 ? 'Naloxón gefið' : `${String(kl).replace('.', ',')} klst. síðar`} flokkur="fremst" />
    <Merki position={[0, sima ? -2.6 : -1.75, sima ? 4 : 3]} texti={!lyf ? 'Öndunin er hæg eða engin' : laust ? 'Öndunin getur hægst aftur' : 'Öndunin helst uppi'} flokkur={laust ? 'fremst' : ''} />
  </group>
}
/** Styrkur í blóði, hlutfall af toppi. Helmingunartími 1,2 klst. fyrir naloxón og 8 klst. sem dæmi um langvirkan ópíóíða. */
export function Ferlar() {
  const x = (h: number) => 30 + h * 48, y = (v: number) => 92 - v * 68, lina = (th: number) => Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'}${x(i / 8).toFixed(1)} ${y(Math.pow(0.5, i / 8 / th)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 116" className="ferilgraf" role="img" aria-label="Naloxón helmingast á rúmri klukkustund en langvirkur ópíóíði er enn í blóðinu sex klukkustundum síðar.">
    <text x="14" y="13" style={{ fill: '#fff' }}>Styrkur í blóði</text>
    <path d={`M30 24V92H322`} style={{ stroke: '#ffffff44', fill: 'none' }} />
    <path d={lina(8)} style={{ stroke: OPI, fill: 'none', strokeWidth: 3 }} /><path d={lina(1.2)} style={{ stroke: NAL, fill: 'none', strokeWidth: 3 }} />
    <text x="196" y="36" style={{ fill: OPI }}>Langvirkur ópíóíði</text><text x="112" y="60" style={{ fill: NAL }}>Naloxón</text>
    {[0, 2, 4, 6].map((h) => <text key={h} x={x(h)} y="108" textAnchor="middle">{h ? `${h} klst.` : 'Nú'}</text>)}
  </svg>
}

/* ---------- Fráhvörfin: taugafruma sem hefur vanist ópíóíðum losnar skyndilega ---------- */
const SIMI: P3[] = [[1.15, -0.45, 0.1], [1.9, -1, 0.2], [2.6, -1.25, 0.1], [3.4, -1.75, 0]], NC = 26, NVI = 14
const kula = (i: number, n: number) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r) }, UPP = new THREE.Vector3(0, 1, 0)
export function Frahvarf({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-naloxon'), L = useMjukt(lyf ? 1 : 0, 0.7), fa = useRef(0), R = 1.45, gler = useGler('#c98ab8', 0.34), tau = useVef({ a: '#b0709c', b: '#5c3252', tid: 2.4, hryf: 0.03 }), cyk = useVef({ a: '#4fb878', b: '#1f6a3c', tid: 2.4, hryf: 0.03 }), vid = useVef({ a: MU, b: '#3c4690', tid: 2.4, hryf: 0.03 }), lj = useRef<THREE.PointLight>(null)
  const ax = useMemo(() => new THREE.CatmullRomCurve3(SIMI.map((p) => new THREE.Vector3(...p))), []), greinar = useMemo(() => [grein(SIMI, 0.27, 0.13), ...([[[-1, 0.75, 0], [-1.7, 1.25, 0.2], [-2.3, 1.35, 0], [-2.9, 1.8, -0.1]], [[-1.2, -0.35, 0], [-1.9, -0.6, 0.1], [-2.5, -1.15, 0], [-3, -1.25, -0.2]], [[0.35, 1.2, 0], [0.6, 1.85, 0.1], [1.15, 2.25, 0], [1.3, 2.8, -0.2]], [[-0.4, -1.2, 0], [-0.55, -1.85, 0.1], [-1.05, -2.3, 0], [-1.2, -2.75, -0.1]]] as P3[][]).map((k) => grein(k, 0.3, 0.07))], [])
  useFrame((_, dt) => { fa.current += Math.min(dt, 0.05) * lerp(0.32, 2.1, L.current); gler.opacity = 0.34; if (lj.current) lj.current.intensity = 14 * L.current * skot((fa.current % 1) * 0.5) })
  const hreyf = (i: number) => (slembi(i, 1705) < lerp(0.14, 1, L.current) ? 1 : 0), eV = (i: number) => kula(i * 3 + 1, NVI * 3), eC = (i: number) => kula(i * 2, NC * 2)
  return <group position={sima ? [-0.1, 1.2, 0] : [1.05, 0.05, 0]} scale={sima ? 0.58 : 0.98}>
    <mesh material={gler} raycast={() => null} renderOrder={5}><sphereGeometry args={[R, 72, 52]} /></mesh><Kjarni p={[-0.1, -0.1, -0.25]} r={0.52} />
    {greinar.map((q, i) => <mesh key={i} geometry={q} material={tau} raycast={() => null} />)}
    <pointLight ref={lj} color="#ffe27a" distance={6} />
    {/* Ensímin sem búa til cAMP. Fruman hefur bætt þeim við vegna langrar notkunar. */}
    <Eintok n={NC} geo={useMemo(() => new THREE.CapsuleGeometry(0.1, 0.16, 8, 16), [])} efni={cyk} f={(i, o) => { const v = eC(i); o.position.copy(v).multiplyScalar(R - 0.06); o.quaternion.setFromUnitVectors(UPP, v); o.scale.setScalar(1) }} />
    <Eintok n={NVI} geo={g.smar} efni={vid} f={(i, o) => { const v = eV(i); o.position.copy(v).multiplyScalar(R + 0.03); o.quaternion.setFromUnitVectors(UPP, v); o.scale.setScalar(0.17) }} />
    <Agnir n={NVI} litur={OPI} ljos={0.6} f={(i, t, o) => { const k = L.current, v = eV(i); if (k > 0.96) return false; o.position.copy(v).multiplyScalar(R + 0.42 + 1.2 * k); o.rotation.set(i, t * 0.3, 0); o.scale.setScalar(1 - k) }}><capsuleGeometry args={[0.07, 0.11, 8, 12]} /></Agnir>
    <Agnir n={NVI} litur={NAL} ljos={0.6} f={(i, t, o) => { const k = L.current, v = eV(i); if (k < 0.04) return false; o.position.copy(v).multiplyScalar(R + 0.42 + 1.2 * (1 - k)); o.rotation.set(i, t * 0.3, 0); o.scale.setScalar(k) }}><dodecahedronGeometry args={[0.115, 0]} /></Agnir>
    {/* cAMP inni í frumunni */}
    <Agnir n={110} litur="#ffe27a" ljos={0.8} r={0.045} f={(i, t, o) => { if (!hreyf(i)) return false; const v = eC(i % NC), u = (slembi(i, 1706) + t * 0.16) % 1, r = lerp(R - 0.2, 0.62, u); o.position.set(v.x * r + 0.12 * Math.sin(t * 1.7 + i), v.y * r + 0.12 * Math.cos(t * 1.4 + i * 2), v.z * r); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    {/* Taugaboð niður símann og noradrenalín út úr endanum */}
    <Agnir n={30} litur="#fff3b0" ljos={1.5} r={0.055} f={(i, _t, o) => { const u = ((fa.current % 1) - 0.05 - slembi(i, 1707) * 0.12) / 0.55; if (u < 0 || u > 1) return false; ax.getPoint(u, o.position); const a = i * 2.4; o.position.y += Math.cos(a) * 0.2; o.position.z += 0.12 + Math.sin(a) * 0.16 }} />
    <Agnir n={60} litur="#ff8a5c" ljos={0.8} r={0.05} f={(i, _t, o) => { const u = ((fa.current % 1) + slembi(i, 1708) * 0.7 - 0.55 + 1) % 1; if (slembi(i, 1709) > lerp(0.12, 1, L.current)) return false; const a = (slembi(i, 1710) - 0.5) * 2; o.position.set(3.4 + 0.75 * u, -1.75 - 0.5 * u + a * 0.75 * u, 0.1 + 0.4 * a * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Merki position={[-0.75, 1.3, 0.9]} hlid={sima ? 0 : -60} texti="Ensím sem býr til cAMP" flokkur={sima ? 'daufur' : 'lina'} />
    <Merki position={sima ? [0, 3.6, 0.4] : [1, 1.35, 0.7]} hlid={sima ? 0 : 60} texti={lyf ? 'Naloxón á viðtökunum' : 'Ópíóíði á viðtökunum'} flokkur={sima ? 'fremst' : 'lina fremst'} />
    <Merki position={[3.1, sima ? -3 : -2.75, 0.3]} texti={lyf ? 'Noradrenalín flæðir' : 'Lítið losnar'} flokkur="" />
    <Merki position={[-0.1, sima ? -4 : -2.75, 0.6]} texti={lyf ? 'Fruman skýtur ört' : 'Haldið niðri'} flokkur="fremst" />
  </group>
}
