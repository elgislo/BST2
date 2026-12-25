import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import MPRO from '../../data/mork/mpro.json'
import CYP from '../../data/mork/cyp3a4.json'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'

const NIR = '#35dba0', RIT = '#ffb02a', RNA = '#ff5a6a', FYR = '#ffc46a', EFT = '#ff86b8', KNIF = '#fff07a'
const M = MPRO as unknown as { lyf: Sameind; fyrir: Sameind; eftir: Sameind; ca: P3[]; cys: P3; his: P3 }

/* ---------- Skærin: aðalpróteasinn klippir keðjuna ---------- */
const LOTA = 7.5, NH = 9
/** Framhald keðjunnar til beggja átta út úr byggingunni. */
const HALI = ([[M.ca[0], -1], [M.ca[M.ca.length - 1], 1]] as [P3, number][]).map(([p, d]) => Array.from({ length: NH }, (_, i) => [p[0] + d * 0.2 * (i + 1), p[1] + 0.09 * Math.sin(i * 0.9 + 0.6) + 0.03 * i, p[2] + 0.12 * (i + 1) + 0.05 * Math.cos(i)] as P3))
export function Skaerin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-mpro'), T = useTimi(lyf), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null), gl = useRef<THREE.Mesh>(null), [st, setSt] = useState(0), sid = useRef(0)
  const e = useVef({ a: '#6f94cf', b: '#2b4478', tid: 2.2, hryf: 0.03 }), e2 = useVef({ a: '#8b86b8', b: '#403c68', tid: 2.2, hryf: 0.03 })
  useFrame(({ clock }) => {
    const s = T.current, q = s % LOTA, t = clock.elapsedTime
    if (l.current) { const u = mjuk(0.2, 2.6, s); l.current.visible = lyf; l.current.position.set(1.8 * (1 - u), 1.1 * (1 - u), 2.6 * (1 - u)); l.current.rotation.set(0.7 * (1 - u), 0.9 * (1 - u), 1.4 * (1 - u)) }
    // Keðjan kemur að, klippist og hlutarnir fara hvor sína leið. Með lyfinu kemst hún aldrei niður í kvosina.
    const inn = mjuk(0.2, 2.2, q), ut = mjuk(3.4, 6, q), bid = s < 2.8
    const nal = lyf ? (bid ? 0 : mjuk(0.3, 2.4, q) * (1 - mjuk(3.6, 6.2, q))) : inn, z = lyf ? lerp(3, 0.62, nal) + 0.04 * Math.sin(t * 5) * nal : 2.6 * (1 - nal), y = lyf ? lerp(1.4, 0.12, nal) : 1.3 * (1 - nal)
    const stp = lyf ? (bid ? 0.001 : Math.min(1, nal * 3 + 0.001)) : Math.min(1, inn * 4 + 0.001) * (1 - mjuk(0.75, 1, ut) * 0.999)
    ;[a, b].forEach((r, i) => { if (!r.current) return; const d = i ? 1 : -1, w = lyf ? 0 : ut; r.current.position.set(d * w * 1.5, y + (i ? -0.5 : 0.7) * w, z + 1.2 * w); r.current.rotation.set(0, 0, -0.35 * d * w); r.current.scale.setScalar(stp) })
    if (gl.current) gl.current.scale.setScalar(lyf ? 0.001 : 0.001 + 0.34 * Math.max(0, 1 - Math.abs(q - 3.1) / 0.45))
    const m = lyf ? (s < 2.8 ? 3 : 4) : q < 2.4 ? 0 : q < 3.4 ? 1 : 2; if (m !== sid.current) { sid.current = m; setSt(m) }
  })
  return <group position={sima ? [0.15, 1.75, 0] : [0.95, 1.05, 0]} scale={sima ? 0.72 : 1.3}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><mesh geometry={g.helft} material={e2} raycast={() => null} />
    <mesh position={M.cys} raycast={() => null}><sphereGeometry args={[0.1, 28, 20]} /><meshStandardMaterial color={KNIF} emissive={KNIF} emissiveIntensity={0.35} roughness={0.4} /></mesh>
    <mesh ref={gl} position={[M.cys[0], M.cys[1], 0.1]} raycast={() => null}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color={KNIF} transparent opacity={0.4} depthWrite={false} /></mesh>
    {([[a, M.fyrir, FYR, HALI[0]], [b, M.eftir, EFT, HALI[1]]] as const).map(([r, m, c, h], i) => <group key={i} ref={r}><Lyfjasameind m={m} r={0.052} kol={c} /><Agnir n={NH} litur={c} ljos={0.12} r={0.1} f={(k, _t, o) => { o.position.set(...h[k]) }} /></group>)}
    <group ref={l} visible={false}><Lyfjasameind m={M.lyf} r={0.056} kol={NIR} /></group>
    <Merki position={[sima ? -0.9 : -1.35, sima ? -1.1 : -0.95, 1.2]} hlid={sima ? -8 : -60} texti="Aðalpróteasi" flokkur="lina" />
    <Merki position={[1, -2.4, 0.9]} hlid={sima ? 14 : 60} texti="Hinn helmingurinn" flokkur="lina daufur" />
    <Merki position={[M.cys[0], M.cys[1] + 0.05, 0.35]} hlid={sima ? 26 : 110} texti={['Hér er klippt', 'Klippt', 'Hér er klippt', 'Nirmatrelvír á leið inn', 'Lyfið er fast'][st]} flokkur={st === 1 || st > 2 ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [0, 1.75, 0.6] : [-1.55, 1.25, 0.6]} texti={['Keðjan sest í kvosina', 'Keðjan sest í kvosina', 'Tveir hlutar losna', 'Kvosin er laus', 'Keðjan kemst ekki að'][st]} flokkur={st === 2 || st === 4 ? 'fremst' : 'daufur'} />
  </group>
}

/* ---------- Fjölpróteinið: ein löng keðja verður að mörgum próteinum, eða ekki ---------- */
const NB = 10, HR = 21, BIL = 0.72, LITIR = ['#7fd0ff', '#ffb45a', '#b48ae4', '#8fe0a0', '#ff9ab8', '#f0e07a', '#6fb0ff', '#ff8a5a', '#c0e86a', '#d8a0ff']
const BRAUT = new THREE.CatmullRomCurve3(([[-2.95, -0.7, 0.3], [-3, 0.2, 0.35], [-2.75, 0.85, 0.4], [-1.9, 1.15, 0.4], [0, 1.05, 0.4], [2, 1.2, 0.4], [3.7, 1.05, 0.4]] as P3[]).map((p) => new THREE.Vector3(...p))), BL = BRAUT.getLength()
/** Hvenær tengið utan við kúlu i er klippt. Kúla 0 er yst. */
const KLIPPT = (i: number) => 7.2 + i * 0.6
const VEL: P3 = [1.5, -1.25, 0.35], VELP = Array.from({ length: NB }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / NB, r = Math.sqrt(1 - y * y), w = i * 2.39996; return [VEL[0] + Math.cos(w) * r * 0.42, VEL[1] + y * 0.42, VEL[2] + Math.sin(w) * r * 0.32] as P3 })
export function Fjolprotein({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-mpro'), rb = useNet('mark-ribosom'), T = useTimi(lyf), pr = useRef<THREE.Group>(null), ly = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), []), [st, setSt] = useState(0), sid = useRef(0)
  const e = useVef({ a: '#6f94cf', b: '#2b4478', tid: 2.4, hryf: 0.03 }), e2 = useVef({ a: '#8b86b8', b: '#403c68', tid: 2.4, hryf: 0.03 }), s1 = useVef({ a: '#7d93c9', b: '#36457a', tid: 1.8, hryf: 0.04 }), s2 = useVef({ a: '#8f6a80', b: '#4a2e42', tid: 1.8, hryf: 0.04 })
  const q = () => T.current % HR, lok = () => 1 - mjuk(HR - 0.9, HR - 0.1, q())
  /** Staður kúlu i á brautinni á meðan keðjan er smíðuð og óklippt. */
  const vegur = (i: number) => mjuk(0, 1, q() / 6.6) * (BL - 0.1) - i * BIL
  const stad = (i: number, o: THREE.Vector3) => { const d = Math.max(0, vegur(i)); BRAUT.getPointAt(Math.min(1, d / BL), o); o.y += 0.07 * Math.sin(T.current * 1.3 + i * 0.8) * Math.min(1, d) }
  useFrame(() => {
    const t = q(); if (!pr.current) return
    const j = Math.min(NB - 1.4, Math.max(-0.5, (t - 7.2) / 0.6 + 0.0)), i = Math.floor(j + 0.5), f = j + 0.5 - i; stad(Math.max(0, i), v); stad(Math.min(NB - 1, i + 1), w); v.lerp(w, mjuk(0.3, 0.9, f))
    const inn = mjuk(5, 6.8, t), burt = mjuk(13.4, 14.6, t); pr.current.position.set(lerp(lerp(3.4, v.x, inn), 3.4, lyf ? 0 : burt), lerp(lerp(2.3, v.y + 0.02, inn), 2.3, lyf ? 0 : burt), 0.55); pr.current.scale.setScalar(0.36 * lok() * mjuk(0, 0.6, t))
    if (ly.current) { const u = mjuk(1.2, 3, t); ly.current.visible = lyf; ly.current.position.set(3 * (1 - u), 1.6 * (1 - u), 0.25 + 2 * (1 - u)) }
    const m = t < 6.6 ? 0 : lyf ? (t < 13 ? 1 : 2) : t < 13.2 ? 3 : 4; if (m !== sid.current) { sid.current = m; setSt(m) }
  })
  const laus = (i: number) => (lyf ? 0 : mjuk(0, 1.3, q() - KLIPPT(Math.min(i, NB - 2))))
  return <group position={sima ? [0, 1.3, 0] : [0.85, 0.05, 0]} scale={sima ? 0.44 : 0.8} >
    <OpinFruma w={9.4} h={6.4} d={2} a="#8a5564" b="#4a2636" himna="#dfa0a4" />
    {/* Ríbósóm frumunnar les RNA veirunnar */}
    <group position={[-2.95, -1.15, 0]} scale={0.24}><mesh geometry={rb.stor} material={s1} raycast={() => null} /><Skurdur g={rb.stor_flotur} litur="#b4c2ea" /><mesh geometry={rb.litil} material={s2} raycast={() => null} /><Skurdur g={rb.litil_flotur} litur="#b797a9" /></group>
    <Helix f={(u, o) => { o.set(-4.1 + u * 3.1, -1.39 + 0.08 * Math.sin(u * 9), 0.32) }} n={60} einn litir={[RNA, '#ff8a6a']} r={0.14} snun={34} k={0.05} />
    {/* Keðjan: tíu prótein í röð, tengd með þræði */}
    <Agnir n={NB} litur="#fff" ljos={0.12} lita={(i, c) => { c.set(LITIR[i]) }} f={(i, t, o) => { if (vegur(i) < 0.05) return false; stad(i, o.position); const u = laus(i); o.position.x = lerp(o.position.x, VELP[i][0], u); o.position.y = lerp(o.position.y, VELP[i][1], u) + 0.02 * Math.sin(t * 2 + i); o.position.z = lerp(o.position.z, VELP[i][2], u) + 0.7 * Math.sin(u * Math.PI); o.rotation.set(i + u * 3, i * 2, 0); o.scale.setScalar(Math.min(1, vegur(i) * 1.4) * lok() * (1 + 0.12 * slembi(i, 1595))) }}><icosahedronGeometry args={[0.25, 4]} /></Agnir>
    <Agnir n={(NB - 1) * 4} litur="#f2e2d0" ljos={0.08} r={0.055} f={(i, _t, o) => { const k = Math.floor(i / 4); if (vegur(k + 1) < 0.02 && vegur(k) < 0.3) return false; if (!lyf && q() > KLIPPT(k)) return false; stad(k, v); stad(k + 1, w); o.position.copy(v).lerp(w, ((i % 4) + 1) / 5); o.scale.setScalar(lok()) }} />
    <group ref={pr}><mesh geometry={g.mark} material={e} raycast={() => null} /><mesh geometry={g.helft} material={e2} raycast={() => null} /><mesh ref={ly} visible={false} raycast={() => null}><icosahedronGeometry args={[0.32, 3]} /><meshStandardMaterial color={NIR} emissive={NIR} emissiveIntensity={0.35} roughness={0.4} /></mesh></group>
    {/* Próteinin raða sér saman og afrita RNA veirunnar */}
    {!lyf && [0, 1, 2].map((k) => <Helix key={k} f={(u, o) => { o.set(VEL[0] + 0.35 + u * 2.35, VEL[1] + 0.05 + (k - 1) * 0.62 * mjuk(0, 0.4, u) + 0.07 * Math.sin(u * 8 + k), 0.45) }} n={46} einn litir={[RNA, '#ff8a6a']} r={0.14} snun={28} k={0.05} syna={(u) => q() > 13.6 + k * 0.9 && u < mjuk(13.6 + k * 0.9, 15.8 + k * 0.9, q()) && q() < HR - 0.5} />)}
    <Merki position={[-2.95, -2.6, 0.5]} texti={sima ? 'Ríbósóm' : 'Ríbósóm frumunnar'} flokkur="daufur" />
    {!sima && <Merki position={[-1.1, -1.38, 0.4]} hlid={26} texti="RNA veirunnar" flokkur="lina daufur" />}
    <Merki position={[sima ? 0.3 : -0.4, 2.45, 0.5]} texti={['Löng keðja verður til', 'Próteasinn er stíflaður', 'Keðjan er óklippt', 'Próteasinn klippir', 'Próteinin fara að vinna'][st]} flokkur="fremst" />
    {(st === 4 || st === 2) && <Merki position={[lyf ? 1.6 : 2.6, lyf ? -1.2 : -2.5, 0.5]} texti={lyf ? 'Ekkert nýtt RNA' : 'Nýtt RNA'} flokkur="" />}
  </group>
}

/* ---------- Hjálparlyfið: rítónavír stíflar CYP3A4 ---------- */
const C = CYP as unknown as { lyf: Sameind; vasi: P3 }
export function Hjalparlyfid({ lyf }: Senueigindi) {
  const g = useNet('mark-cyp3a4'), L = useMjukt(lyf ? 1 : 0, 0.9), T = useTimi(lyf), r = useRef<THREE.Group>(null), sima = useThree((s) => s.size.width < s.size.height), V = C.vasi
  const e = useVef({ a: '#b98a5a', b: '#5d3c22', tid: 2.2, hryf: 0.03 }), heme = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e2483a', roughness: 0.35, clearcoat: 0.6, emissive: '#e2483a', emissiveIntensity: 0.25 }), [])
  const z = V[2] + 0.25, komid = (i: number) => slembi(i, 1596) < 0.94 * L.current
  useFrame(() => { if (!r.current) return; const u = mjuk(0.2, 2.6, T.current); r.current.visible = lyf; r.current.position.set(-3 * (1 - u), 1.8 * (1 - u), 2 * (1 - u)); r.current.rotation.set(0.5 * (1 - u), 0, 1.3 * (1 - u)) })
  return <group position={sima ? [0.3, 1.1, 0] : [0.9, 0.1, 0]} scale={sima ? 0.6 : 1.15}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f0dcc2" /><mesh geometry={g.heme} material={heme} raycast={() => null} />
    <group ref={r} visible={false}><Lyfjasameind m={C.lyf} r={0.062} kol={RIT} /></group>
    {[0, 1].map((ut) => <Agnir key={ut} n={34} litur={ut ? '#9aa4b8' : NIR} ljos={ut ? 0.1 : 0.3} f={(i, t, o) => {
      const u = (slembi(i, 1597) + t * 0.075) % 1, bid = komid(i), k = mjuk(0, 0.46, u), a = slembi(i, 1598) * 6.283, d = 0.3 + 1.05 * Math.sqrt(slembi(i, 1599))
      if (ut ? bid || u < 0.5 : !bid && u >= 0.5) return false
      if (bid) { o.position.set(-2.75 + d * 0.75 * Math.cos(a) + 0.1 * Math.sin(t + i), 0.1 + d * 1.5 * Math.sin(a) + 0.1 * Math.cos(t * 0.9 + i), z + 0.5 * (slembi(i, 1600) - 0.5)); o.scale.setScalar(1) }
      else if (!ut) { o.position.set(lerp(-3.9, V[0], k), lerp(0.4 + 2.2 * (slembi(i, 1601) - 0.5), V[1], k), lerp(z + 0.3, z, k)); o.scale.setScalar(Math.min(1, u * 10)) }
      else { const w = mjuk(0.52, 1, u); o.position.set(lerp(V[0], 3.2, w), lerp(V[1], -0.6 + 2 * (slembi(i, 1602) - 0.5), w), z + 0.3 * w); o.scale.setScalar(Math.min(1, (1 - u) * 9)) }
      o.rotation.set(t * 0.4 + i, i, 0)
    }}>{ut ? <octahedronGeometry args={[0.12, 0]} /> : <capsuleGeometry args={[0.085, 0.16, 8, 14]} />}</Agnir>)}
    <Merki position={sima ? [1, -1.1, 0.6] : [1.15, 1.2, 0.6]} hlid={sima ? 14 : 70} texti="CYP3A4" flokkur="lina" />
    {lyf ? <Merki position={[V[0], V[1], z + 0.2]} hlid={sima ? 34 : 150} texti="Rítónavír situr fast" flokkur="lina fremst" /> : <Merki position={[-2.7, 1.9, z]} texti="Nirmatrelvír" flokkur="daufur" />}
    {lyf ? <Merki position={[-2.6, -2, z]} texti={sima ? 'Lyfið endist' : 'Nirmatrelvír endist'} flokkur="fremst" /> : <Merki position={[2.5, -1.75, z]} texti="Niðurbrotsefni" flokkur="daufur" />}
  </group>
}

/** Hve hratt lyfið fer úr blóði eftir að það nær hámarki: helmingunartími um 2 klst. eitt sér en um 7 klst. með rítónavíri. */
export function Magnid() {
  const X = (t: number) => 14 + (t / 12) * 312, Y = (y: number) => 104 - y * 78, l = (h: number) => Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 5).toFixed(1)},${Y(Math.pow(0.5, i / 5 / h)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Magn nirmatrelvírs í blóði í 12 tíma eftir hámark. Eitt sér helmingast það á um 2 tímum en með rítónavíri á um 7 tímum.">
    <path className="as" d="M14 104H326" /><path d={l(2)} fill="none" stroke="#9aa4b8" strokeWidth="3" /><path d={l(7)} fill="none" stroke={NIR} strokeWidth="3" />
    <text x={X(6.2)} y={Y(0.66)} style={{ fill: NIR }}>Með rítónavíri</text><text x={X(2.1)} y={Y(0.1)} style={{ fill: '#c3cbdb' }} textAnchor="end">Eitt sér</text>
    <text x="14" y="122">Hámark</text><text x="326" y="122" textAnchor="end">12 klst. síðar</text>
  </svg>
}
