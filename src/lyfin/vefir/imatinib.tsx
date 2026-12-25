import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/imatinib.json'
import { litningsnet } from '../../heilkenni/Litningar'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Lag } from '../../sjukdomar/vefir/sameiginlegt/pipa'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bodkedja } from './sameiginlegt/bodkedja'
import { Blodrur, lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'

const LYF = '#ffb02e', ABL = '#5aa0f0', BCR = '#f08ab0', FOSF = '#ffe14a', LYKKJA = '#ff7a4a', PEP = '#7fe0a0', ATPL = '#c8a0ff'
const D = GOGN as unknown as { lyf: Sameind; atp: Sameind; pep: Sameind; thr: Sameind; ile: Sameind; opin: P3[]; lokud: P3[]; oh: P3; pg: P3 }
const useSima = () => useThree((q) => q.size.width < q.size.height)
const bil = (T: number, a: number, b: number, l: number) => mjuk(a, b, T % l)

/* ---------- Litningarnir: endar á 9 og 22 skipta um stað ---------- */
const KL = 5.6, H9 = 138 * 0.0053, H22 = 51 * 0.0053, B9 = H9 / 2 - 0.955 * H9, B22 = H22 / 2 - 0.46 * H22
/** Sneið úr litningi á milli tveggja hæða. */
function sneid(nr: number, a: number, b: number) {
  const g = litningsnet(nr), p = g.attributes.position, ix = g.index!, ut: number[] = []
  for (let i = 0; i < ix.count; i += 3) { const v = [0, 1, 2].map((q) => ix.getX(i + q)), y = Math.max(...v.map((q) => p.getY(q))); if (y >= a && y < b) ut.push(...v) }
  g.setIndex(ut); return g
}
/** Samrunapróteinið: fjórir BCR-endar festast saman og halda fjórum kínösum hlið við hlið. */
const SAETI: [P3, P3][] = [[[-3.1, 2.1, 0.2], [0, 0.4, 0.5]], [[3.1, 2.1, -0.2], [0, -0.6, -0.5]], [[-3.1, -2.1, -0.2], [0.4, 0.3, 2.8]], [[3.1, -2.1, 0.2], [-0.3, -0.5, 2.6]]]
export function Fjolkinasi({ virk, lyf = 0 }: { virk: () => number; lyf?: number }) {
  const g = useNet('mark-imatinib'), a = useVef({ a: ABL, b: '#204a90', tid: 2.4, hryf: 0.04 }), b = useVef({ a: BCR, b: '#8a3058', tid: 2.4, hryf: 0.04 }), r = useRef<(THREE.Group | null)[]>([]), L = useMjukt(lyf, 1.2)
  useFrame(({ clock }) => { const t = clock.elapsedTime; r.current.forEach((q, i) => { if (!q) return; const [p] = SAETI[i], v = virk(); q.position.set(p[0] + 0.1 * Math.sin(t * 1.3 + i), p[1] + 0.14 * v * Math.sin(t * 5 + i * 2), p[2]) }) })
  return <group>
    <mesh geometry={g.bcr} material={b} scale={0.82} raycast={() => null} />
    {SAETI.map(([p, h], i) => <group key={i} ref={(q) => { r.current[i] = q }} position={p}><mesh geometry={g.kin} material={a} rotation={h} scale={0.92} raycast={() => null} /></group>)}
    <Agnir n={36} litur={BCR} ljos={0.05} r={0.13} f={(i, _t, o) => { const k = i % 4, u = Math.floor(i / 9) >= 0 ? (Math.floor(i / 4) + 0.5) / 9 : 0, p = SAETI[k][0]; o.position.set(lerp(Math.sign(p[0]) * 1.2, p[0] * 0.75, u), lerp(Math.sign(p[1]) * 0.6, p[1] * 0.8, u) + 0.2 * Math.sin(u * 6 + k), 0.25 * Math.sin(u * 5 + k)) }} />
    {/* Fosfathópar sem kínasarnir festa hver á annan */}
    <Agnir n={8} litur={FOSF} ljos={0.7} r={0.2} f={(i, t, o) => { const v = virk(); if (v < 0.05) return false; const p = SAETI[i % 4][0], w = i * 2.1 + t * 0.2; o.position.set(p[0] + 1.35 * Math.cos(w), p[1] + 1.1 * Math.sin(w), p[2] + 1.35); o.scale.setScalar(v * (0.85 + 0.15 * Math.sin(t * 4 + i))) }} />
    <Agnir n={4} litur={LYF} ljos={0.45} f={(i, t, o) => { if (L.current < 0.05) return false; const p = SAETI[i][0], u = L.current; o.position.set(p[0] * lerp(1.6, 1, u), p[1] * lerp(1.6, 1, u) + 0.1, p[2] + 1.75); o.rotation.set(0, 0, 1.2 + 0.1 * Math.sin(t + i)); o.scale.setScalar(u) }}><capsuleGeometry args={[0.24, 0.75, 8, 16]} /></Agnir>
  </group>
}
export function Litningarnir({ lyf: ph }: Senueigindi) {
  const sima = useSima(), T = useTimi(ph), g = useNet('mark-imatinib'), G = useMemo(() => ({ n: sneid(9, B9, 1), no: sneid(9, -1, B9), t: sneid(22, B22, 1), to: sneid(22, -1, B22) }), []), no = useRef<THREE.Mesh>(null), to = useRef<THREE.Mesh>(null), pr = useRef<THREE.Group>(null), ein = useRef<THREE.Mesh>(null), [st, setSt] = useState(0), sid = useRef(0)
  const L = useMemo(() => { const f = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, vertexColors: true, roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.4, side: THREE.DoubleSide }); return { bla: f('#7ab4ff'), gul: f('#ffb45a') } }, []), abl = useVef({ a: ABL, b: '#204a90', tid: 2.4, hryf: 0.04 })
  const X9 = -1.5, X22 = 0.35, Y22 = -1.05, virk = () => mjuk(6, 7.5, T.current)
  useFrame(() => {
    const t = T.current, a = ph ? mjuk(0.6, 1.6, t) : 0, b = ph ? mjuk(1.8, 3.6, t) : 0, c = ph ? mjuk(3.7, 4.5, t) : 0, bogi = Math.sin(b * Math.PI)
    // Bútur af 9 fer á 22 og bútur af 22 á 9. Brotin mætast nákvæmlega.
    const d = (B9 - B22) * KL
    if (no.current) no.current.position.set(lerp(X9, X22, b), lerp(-0.45 * a, Y22 - d - 0.35, b) + 0.35 * c, 0.3 * a * (1 - c) + 0.8 * bogi)
    if (to.current) to.current.position.set(lerp(X22, X9, b), lerp(Y22 - 0.45 * a, d - 0.35, b) + 0.35 * c, 0.3 * a * (1 - c) - 0.6 * bogi)
    if (pr.current) { pr.current.scale.setScalar(Math.max(0.001, ph ? mjuk(5, 6.4, t) : 0) * 0.34); pr.current.visible = ph && t > 5 }
    if (ein.current) { const s = ph ? 1 - mjuk(4.3, 5.2, t) : 1; ein.current.scale.setScalar(Math.max(0.001, s) * 0.54); ein.current.visible = s > 0.01 }
    const n = !ph ? 0 : t < 1.7 ? 0 : t < 4.4 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const genY = Y22 + B22 * KL
  return <group position={sima ? [-0.25, 1.15, 0] : [0.45, 0.1, 0]} scale={sima ? 0.52 : 1.05}>
    <mesh geometry={G.n} material={L.bla} position={[X9, 0, 0]} scale={KL} raycast={() => null} /><mesh ref={no} geometry={G.no} material={L.bla} scale={KL} raycast={() => null} />
    <mesh geometry={G.t} material={L.gul} position={[X22, Y22, 0]} scale={KL} raycast={() => null} /><mesh ref={to} geometry={G.to} material={L.gul} scale={KL} raycast={() => null} />
    {/* Genin tvö sem brotna */}
    <Agnir n={2} litur="#fff" ljos={0.6} lita={(i, o) => { o.set(i ? BCR : ABL) }} f={(i, _t, o) => { const m = i ? null : no.current; o.position.set(i ? X22 : m?.position.x ?? X9, i ? genY + 0.1 : (m?.position.y ?? 0) + B9 * KL - 0.1, (i ? 0 : m?.position.z ?? 0)); o.scale.set(1, 0.55, 1) }}><sphereGeometry args={[0.42, 28, 20]} /></Agnir>
    <group ref={pr} position={sima ? [2.95, 0.2, 0] : [3.1, 0.1, 0]}><Fjolkinasi virk={virk} /></group>
    {/* Venjulegt ABL er á sama stað þar til samrunapróteinið tekur við. Þá breytist umfang myndarinnar lítið. */}
    <mesh ref={ein} geometry={g.kin} material={abl} position={sima ? [2.95, 0.2, 0] : [3.1, 0.1, 0]} raycast={() => null} />
    <Merki position={[X9, 2.35, 0]} texti={st === 2 ? 'Breyttur 9' : 'Litningur 9'} flokkur="daufur" />
    <Merki position={[X22, 0.05, 0]} texti={st === 2 ? 'Fíladelfíulitningur' : 'Litningur 22'} flokkur={st === 2 ? 'fremst' : 'daufur'} />
    {!ph && <Merki position={[X9 - 0.2, B9 * KL - 0.05, 0.4]} hlid={sima ? 0 : -70} texti="ABL-genið" flokkur={sima ? '' : 'lina'} />}{!ph && <Merki position={[X22 + 0.2, genY + 0.05, 0.4]} hlid={sima ? 0 : 50} texti="BCR-genið" flokkur={sima ? '' : 'lina'} />}
    {st === 1 && <Merki position={[-0.5, -2.4, 0.5]} texti="Bútarnir skipta um stað" flokkur="fremst" />}
    {(st === 2 || !ph) && <Merki position={sima ? [2.7, -1.8, 0.5] : [3.1, -1.9, 0.5]} texti={ph ? 'BCR-ABL, alltaf virkt' : 'ABL, hvílir sig'} flokkur={ph ? 'fremst' : ''} />}
  </group>
}

/* ---------- Kínasinn: ATP gefur fosfat, eða lyfið situr í vasanum og lykkjan lokast ---------- */
const VO = D.opin.map((p) => new THREE.Vector3(...p)), VL = D.lokud.map((p) => new THREE.Vector3(...p))
/** Virknilykkjan sem þráður. k = 0 er opin og k = 1 lokuð. */
function Lykkja({ k }: { k: () => number }) {
  const m = useRef<THREE.Mesh>(null), sid = useRef(-1), e = useVef({ a: LYKKJA, b: '#a83a1c', tid: 5, hryf: 0.02 }), p = useMemo(() => VO.map((v) => v.clone()), []), c = useMemo(() => new THREE.CatmullRomCurve3(p), [p]), g0 = useMemo(() => new THREE.TubeGeometry(c, 130, 0.085, 12), [c])
  useFrame(() => { const u = k(); if (!m.current || Math.abs(u - sid.current) < 0.002) return; sid.current = u; const b = Math.sin(u * Math.PI) * 0.5; p.forEach((v, i) => { v.lerpVectors(VO[i], VL[i], u); v.z += b * Math.sin((i / (p.length - 1)) * Math.PI) }); c.updateArcLengths(); const g = new THREE.TubeGeometry(c, 130, 0.085, 12); m.current.geometry.dispose(); m.current.geometry = g })
  return <mesh ref={m} geometry={g0} material={e} raycast={() => null} />
}
const hluti = (m: Sameind, f: (i: number) => boolean): Sameind => { const n: number[] = [], a = m.a.filter((_, i) => { n[i] = f(i) ? n.filter((x) => x >= 0).length : -1; return f(i) }); return { a, t: m.t.filter(([i, j]) => f(i) && f(j)).map(([i, j]) => [n[i], n[j]]) } as Sameind }
/** Ysta fosfatið í ATP er fyrstu fjögur atómin í skránni. */
const PG = hluti(D.atp, (i) => i < 4), ADP = hluti(D.atp, (i) => i > 3), LOTA = 8, FARID: P3 = [-1.7, -1.3, 1.6], PEPV: P3 = [2, -1.4, 1.2], PEPS: P3 = [0.95, -1.5, 1.2]
const setja = (o: THREE.Object3D | null, a: P3, u: number, r = 0) => { if (!o) return; o.position.set(a[0] * u, a[1] * u, a[2] * Math.sin(Math.min(1, u) * Math.PI * 0.5)); o.rotation.set(r * u, r * 0.6 * u, r * u); o.scale.setScalar(Math.max(0.001, mjuk(1.35, 1, u))) }
export function Kinasinn({ lyf }: Senueigindi) {
  const sima = useSima(), PEPUT = sima ? PEPS : PEPV, T = useTimi(lyf), g = useNet('mark-imatinib'), e = useVef({ a: ABL, b: '#204a90', tid: 2.4, hryf: 0.03 }), at = useRef<THREE.Group>(null), pg = useRef<THREE.Group>(null), pe = useRef<THREE.Group>(null), li = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0), K = useRef(0)
  useFrame(() => {
    const t = T.current; K.current = lyf ? mjuk(0.8, 2.4, t) : lerp(K.current, 0, 0.06)
    if (li.current) { const u = 1 - mjuk(0.6, 2.8, t); li.current.position.set(-0.3 * u, 1.1 * u, 2.6 * u); li.current.rotation.set(u * 1.4, u * 0.8, u); li.current.scale.setScalar(Math.max(0.001, Math.min(1, t * 2))) }
    let n = 0
    if (!lyf) {
      const s = t % LOTA, inn = 1 - mjuk(0, 1.8, s), ut = mjuk(5.6, 7.6, s), pinn = 1 - mjuk(0.7, 2.4, s), put = mjuk(4.8, 7, s), f = mjuk(3.1, 3.9, s)
      setja(at.current, FARID, s < 4.5 ? inn : ut, 1.2); setja(pe.current, PEPUT, s < 4.5 ? pinn : put, 1)
      if (pg.current) { const d: P3 = [(D.oh[0] - D.pg[0]) * 0.72, (D.oh[1] - D.pg[1]) * 0.72, 0.03], P = pe.current!, A = at.current!; pg.current.position.set(...(s < 3.1 ? [A.position.x, A.position.y, A.position.z] : [d[0] * f + P.position.x, d[1] * f + P.position.y, d[2] * f + P.position.z + 0.15 * Math.sin(f * Math.PI)]) as P3); pg.current.scale.setScalar(Math.max(0.001, s < 3.1 ? A.scale.x : P.scale.x * (1 + 0.25 * Math.sin(f * Math.PI)))); pg.current.rotation.copy(s < 3.1 ? A.rotation : P.rotation); if (s > 4.5) pg.current.position.set(...d).multiplyScalar(P.scale.x).applyEuler(P.rotation).add(P.position) }
      n = s < 2.6 ? 0 : s < 4.8 ? 1 : 2
    } else {
      // ATP og próteinið reyna aftur og aftur en vasinn er upptekinn.
      const s = (t - 3.4) % 5, a = t < 3.4 ? 1 : 1 - 0.62 * mjuk(0, 1.7, s) * (1 - mjuk(2.1, 4.2, s)), b = t < 3.4 ? 1 : 1 - 0.6 * mjuk(0.9, 2.6, s) * (1 - mjuk(3, 4.9, s))
      for (const [o, F, u] of [[at.current, FARID, a], [pg.current, FARID, a], [pe.current, PEPUT, b]] as [THREE.Group | null, P3, number][]) if (o) { o.position.set(F[0] * u, F[1] * u, F[2]); o.rotation.set(1.2 * u, 0.7 * u, 1.2 * u); o.scale.setScalar(Math.max(0.001, mjuk(1.02, 0.8, u))) }
      n = t < 2.6 ? 3 : 4
    }
    if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const P = sima
  return <group position={P ? [-0.05, 1.2, 0] : [0.85, 0.15, 0]} rotation={[0.06, P ? 0.1 : 0.12, 0]} scale={P ? 0.72 : 1.18}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cfe2fa" />
    <Lykkja k={() => K.current} />
    <group ref={at}><Lyfjasameind m={ADP} r={0.07} kol={ATPL} /></group><group ref={pg}><Lyfjasameind m={PG} r={0.095} kol={FOSF} /><Agnir n={1} litur={FOSF} ljos={0.6} r={0.11} f={(_i, _t, o) => { o.position.set(...D.pg) }} /></group>
    <group ref={pe}><Lyfjasameind m={D.pep} r={0.07} kol={PEP} /></group>
    {lyf && <group ref={li}><Lyfjasameind m={D.lyf} r={0.078} kol={LYF} /></group>}
    <Merki position={[-1.1, 1.25, 0]} hlid={P ? 0 : -80} texti="Kínasi í BCR-ABL" flokkur={P ? 'daufur' : 'lina daufur'} />
    <Merki position={lyf ? [0.65, -0.55, 1.35] : [1.55, -0.35, 0.2]} hlid={P ? 30 : 100} texti={lyf ? 'Lykkjan lokast' : 'Lykkjan er opin'} flokkur="lina" />
    {st === 0 && <Merki position={[-1.35, -1.05, 1.2]} hlid={P ? 0 : -60} texti="ATP" flokkur="" />}
    {st === 1 && <Merki position={[0.1, -0.5, 0.8]} hlid={P ? -150 : -160} texti="Fosfat færist yfir" flokkur="lina fremst" />}
    {st === 2 && <Merki position={P ? [0.6, -2.3, 1.2] : [1.3, -1.7, 1.2]} texti="Próteinið er virkt" flokkur="fremst" />}
    {st > 2 && <Merki position={[0.3, 0.2, 0.3]} hlid={P ? 20 : 70} texti="Imatíníb" flokkur="lina fremst" />}
    {st === 4 && <Merki position={[P ? -0.9 : -1.35, -2.1, 1.2]} texti="ATP kemst ekki að" flokkur="" />}
  </group>
}

/* ---------- Boðin: endalaus skipun um að skipta sér ---------- */
export function Bodin({ lyf }: Senueigindi) {
  const sima = useSima(), T = useTimi(lyf), V = useMjukt(lyf ? 0 : 1, 0.7), [st, setSt] = useState(0), sid = useRef(0)
  useFrame(() => { const n = T.current > 3.2 ? 1 : 0; if (n !== sid.current) { sid.current = n; setSt(n) } })
  return <group position={sima ? [0, 1.15, 0] : [1, 0.05, 0]} scale={sima ? 0.42 : 0.92}>
    <OpinFruma w={7.4} h={5.4} d={1.9} a="#4a3a66" b="#241a38" himna="#d0a8e8" />
    <group position={[-1.9, 0.6, -0.5]} scale={0.31}><Fjolkinasi virk={() => V.current} lyf={lyf ? 1 : 0} /></group>
    <Bodkedja fra={[-1, 0.2, -0.3]} til={[1.15, -0.35, -0.5]} kjarni={[2.15, -0.45, -0.95]} virk={() => V.current} />
    {/* Frumur sem verða til við skiptingu, eða springa í litla böggla þegar boðin hverfa */}
    <Agnir n={26} litur={LYF} ljos={0.5} f={(i, t, o) => { if (!lyf) return false; const u = (slembi(i, 1661) + t * 0.1) % 1; o.position.set(lerp(-3.4, -2.1 + (slembi(i, 1662) - 0.5) * 2.4, u), lerp((slembi(i, 1663) - 0.5) * 5, 0.75 + (slembi(i, 1664) - 0.5) * 1.6, u), 0.5); o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><capsuleGeometry args={[0.055, 0.12, 8, 14]} /></Agnir>
    <Merki position={[-1.9, 2.1, 0.2]} texti={lyf ? 'Imatíníb í öllum fjórum' : 'BCR-ABL'} flokkur={lyf ? 'fremst' : ''} />
    {!sima && <Merki position={[-0.1, -1.05, 0.2]} texti="Boðprótein" flokkur="daufur" />}
    <Merki position={[2.15, 0.95, 0.2]} texti={lyf ? (st ? 'Boðin þagna' : 'Kjarni') : 'Skiptu þér!'} flokkur={lyf && !st ? 'daufur' : 'fremst'} />
  </group>
}

/* ---------- Mergurinn: kyrningum fjölgar stjórnlaust og hverfa svo ---------- */
const MY = 1.15, RM = 1.62, AED = -2.1, RA = 0.86, ST: { x: number; y: number; z: number; r: number; teg: number }[] = []
for (let i = 0; i < 5000 && ST.length < 210; i++) { const x = -5.3 + 10.6 * slembi(i, 1665), y = (slembi(i, 1666) - 0.5) * 2 * (RM - 0.2), z = 0.1 - 0.55 * slembi(i, 1667); if (ST.every((q) => Math.hypot(q.x - x, q.y - y, (q.z - z) * 1.2) > 0.42)) ST.push({ x, y, z, r: 0.85 + 0.25 * slembi(i, 1668), teg: slembi(i, 1669) < 0.45 ? 0 : slembi(i, 1669) < 0.72 ? 1 : 2 }) }
ST.sort((p, q) => Math.hypot(p.x - 0.4, p.y) + 1.6 * slembi(Math.round(p.x * 90), 6) - Math.hypot(q.x - 0.4, q.y) - 1.6 * slembi(Math.round(q.x * 90), 6))
const N = ST.length, NK = 46, STOFN = [4, 17, 38]
export function Mergurinn({ lyf }: Senueigindi) {
  const sima = useSima(), T = useTimi(lyf), bf = useNet('blodfrumur'), A = useRef(1), [st, setSt] = useState(0), sid = useRef(0)
  const bein = useVef({ a: '#ecdcbc', b: '#b89c70', tid: 5, hryf: 0.06, gljai: 0.3, tvihlida: true }), grisja = useVef({ a: '#9a3038', b: '#5a141e', tid: 5, hryf: 0.06, gljai: 0.4, tvihlida: true }), raudf = useVef({ a: '#ee8a86', b: '#b04a50', tid: 5, hryf: 0.03, gljai: 0.6 }), hvitf = useVef({ a: '#f2e6c4', b: '#c4aa78', tid: 6, hryf: 0.05, gljai: 0.5 }), eitil = useVef({ a: '#9cc4f0', b: '#5a86c0', tid: 5, hryf: 0.03, gljai: 0.5 }), ill = useVef({ a: '#c890f0', b: '#6a34a8', tid: 3.5, hryf: 0.05, gljai: 0.6 }), stofn = useVef({ a: '#ff9ae0', b: '#b03a90', tid: 4, hryf: 0.05, gljai: 0.6 })
  const M = useMemo(() => ({ aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.17, roughness: 0.5, clearcoat: 0.7, depthWrite: false }), raud: new THREE.MeshPhysicalMaterial({ color: '#d0242c', roughness: 0.4, clearcoat: 0.5, emissive: '#7a0a10', emissiveIntensity: 0.25 }), kj: new THREE.MeshPhysicalMaterial({ color: '#5a2f9a', roughness: 0.5, clearcoat: 0.4 }), umf: new THREE.MeshPhysicalMaterial({ color: '#e2c4f4', transparent: true, opacity: 0.38, roughness: 0.4, clearcoat: 0.6, depthWrite: false }) }), [])
  useFrame(() => { const t = T.current; A.current = lyf ? lerp(1, 0, mjuk(1, 9, t)) : Math.min(1, A.current + 0.004); const n = lyf && t > 7.5 ? 1 : 0; if (n !== sid.current) { sid.current = n; setSt(n) } })
  /** 1 þegar hvítblæðisfruma er á staðnum. */
  const tekin = (i: number) => (STOFN.includes(i) ? 1 : mjuk((i + 0.5) / N - 0.02, (i + 0.5) / N + 0.03, A.current * 0.94 - 0.02))
  const setjaM = (i: number, t: number, o: THREE.Object3D, k: number) => { const q = ST[i]; o.position.set(q.x + 0.02 * Math.sin(t * 0.9 + i), q.y + 0.02 * Math.cos(t * 0.8 + i * 2), q.z); o.rotation.set(i, i * 2, 0); o.scale.setScalar(Math.max(0.0001, k)) }
  const iAed = (i: number, k: number, t: number, o: THREE.Object3D, hr = 0.05) => { const u = (slembi(i, k) + t * hr) % 1, w = slembi(i, k + 1) * 6.283, r = (RA - 0.22) * Math.sqrt(slembi(i, k + 2)); o.position.set(lerp(-5.8, 5.8, u), AED + Math.sin(w) * r + 0.03 * Math.sin(t + i), Math.cos(w) * r * 0.6); o.rotation.set(0.6 * Math.sin(i * 3 + t * 0.4), 0.7 * Math.sin(i * 7 + t * 0.3), i); return Math.min(1, u * 14, (1 - u) * 14) }
  const kyrn = (i: number) => mjuk((i - 3.5) / NK - 0.02, (i - 3.5) / NK + 0.03, A.current + 0.02), l = () => 1
  return <group position={sima ? [0.05, 1.05, 0] : [0.85, 0.3, 0]} scale={sima ? 0.48 : 0.9}>
    <group position={[0, MY, -0.1]}>
      <Lag x0={-5.7} x1={5.7} n={90} inn={() => RM + 0.04} ut={(u) => RM + 0.34 + 0.04 * Math.sin(u * 9)} efni={bein} lykill={l} /><Lag x0={-5.65} x1={5.65} n={90} inn={(u, k) => RM - 0.06 + 0.05 * Math.sin(u * 60) * Math.sin(k * 22)} ut={() => RM + 0.05} efni={grisja} lykill={l} />
      {[raudf, hvitf, eitil].map((e, h) => <Blodrur key={h} n={N} e={e} f={(i, t, o) => setjaM(i, t, o, ST[i].teg === h ? ST[i].r * (1 - tekin(i)) * [0.82, 0.92, 0.75][h] : 0)} />)}
      <Blodrur n={N} e={ill} f={(i, t, o) => { const k = STOFN.includes(i) ? 0 : tekin(i); setjaM(i, t, o, k * (1 + 0.03 * Math.sin(t * 2 + i))); if (lyf && k > 0.02 && k < 0.98) o.position.x += 0.04 * Math.sin(t * 24 + i) }} />
      <Blodrur n={STOFN.length} e={stofn} f={(i, t, o) => { setjaM(STOFN[i], t, o, 1.25 + 0.05 * Math.sin(t * 1.5 + i)); o.position.z += 0.2 }} />
      <Agnir n={N} litur="#4a2380" ljos={0.05} f={(i, t, o) => { setjaM(i, t, o, 1); o.position.z += STOFN.includes(i) ? 0.42 : 0.17; o.position.x += 0.03; o.scale.set(1.05, STOFN.includes(i) ? 1.05 : 0.7, 0.7) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
    </group>
    <mesh position={[2.2, (MY - RM + AED + RA) / 2 - 0.05, 0]} material={M.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[0.36, 0.42, 1.1, 32, 1, true]} /></mesh>
    <mesh position={[0, AED, 0]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[RA, RA, 11.6, 48, 1, true]} /></mesh>
    <Eintok n={70} geo={bf.raudkorn_ein} efni={M.raud} f={(i, o, t) => { o.scale.setScalar(0.27 * iAed(i, 1670, t, o)) }} />
    {/* Kyrningar í blóði: örfáir hjá heilbrigðum, fjöldi í hvítblæði */}
    <Eintok n={NK} geo={bf.neutrofill} efni={M.kj} f={(i, o, t) => { const s = kyrn(i); if (s < 0.02) return false; const k = iAed(i, 1673, t, o, 0.035); o.position.z += 0.25; o.scale.setScalar(0.3 * k * s) }} />
    <Eintok n={NK} geo={useMemo(() => new THREE.SphereGeometry(1, 28, 20), [])} efni={M.umf} rod={5} f={(i, o, t) => { const s = kyrn(i); if (s < 0.02) return false; const k = iAed(i, 1673, t, o, 0.035); o.position.z += 0.25; o.scale.setScalar(0.29 * k * s) }} />
    <Merki position={[0.4, MY + RM + 0.62, 0.3]} texti={!lyf ? 'Kyrningar fylla merginn' : st ? 'Mergurinn jafnar sig' : 'Frumurnar deyja'} flokkur="fremst" />
    {st === 1 && <Merki position={[ST[STOFN[0]].x, ST[STOFN[0]].y + MY, 0.6]} hlid={sima ? 0 : 60} texti="Stofnfrumur lifa af" flokkur={sima ? '' : 'lina'} />}
    <Merki position={[-2.2, AED - RA - 0.3, 0.5]} texti={!lyf ? 'Of mörg hvít blóðkorn' : st ? 'Eðlilegt blóð' : 'Blóð'} flokkur="" />
  </group>
}
/** Hlutfall fólks þar sem Fíladelfíulitningurinn fannst ekki lengur í mergsýni. */
export function Svorun() {
  const R: [string, number][] = [['6 mánuðir', 49], ['1 ár', 69], ['5 ár', 87]]
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Fíladelfíulitningur finnst ekki lengur í merg: 49% eftir 6 mánuði, 69% eftir 1 ár og 87% eftir 5 ár á ímatíníbi.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Litningurinn finnst ekki lengur í merg</text>
    {R.map(([t, v], i) => { const y = 28 + i * 30; return <g key={t}><text x="14" y={y + 13}>{t}</text><rect x="92" y={y} width="190" height="17" rx="7" fill="rgba(255,255,255,.09)" /><rect x="92" y={y} width={v * 1.9} height="17" rx="7" fill={LYF} /><text x="290" y={y + 13} style={{ fill: '#fff' }}>{v}%</text></g> })}
  </svg>
}

/* ---------- Ónæmið: ein amínósýra breytist og lyfið rekst í hana ---------- */
export function Onaemid({ lyf: breytt }: Senueigindi) {
  const sima = useSima(), T = useTimi(breytt), g = useNet('mark-imatinib'), e = useVef({ a: ABL, b: '#204a90', tid: 2.4, hryf: 0.03 }), li = useRef<THREE.Group>(null), at = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0), m = breytt ? D.ile : D.thr
  useFrame(() => {
    const t = T.current, l = li.current; if (!l) return
    if (breytt) { const s = t % 5.5, u = 1 - 0.86 * mjuk(0.2, 1.7, s) * (1 - mjuk(2.5, 4.6, s)), tit = s > 1.6 && s < 2.5 ? 0.02 * Math.sin(s * 45) : 0; l.position.set(0.25 * u + tit, 0.15 * u - 0.6 * mjuk(2.5, 4.6, s) * u, 1.9 * u); l.rotation.set(0.5 * (u - 0.14), 0.4 * (u - 0.14), 0.5 * (u - 0.14)); l.scale.setScalar(Math.max(0.001, Math.min(1, s * 3, (5.5 - s) * 2))) }
    else { const u = 1 - mjuk(0.3, 2.2, t); l.position.set(0.25 * u, 0.15 * u, 1.9 * u); l.rotation.set(0.5 * u, 0.4 * u, 0.5 * u); l.scale.setScalar(Math.max(0.001, Math.min(1, t * 3))) }
    const n = breytt ? (t % 5.5 > 1.5 && t % 5.5 < 3.2 ? 1 : 0) : t > 2.2 ? 1 : 0; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const k = sima ? 1.65 : 3.1, O = D.thr.a.find((a) => a[0] === 'O')! as unknown as [string, number, number, number], NL = useMemo(() => (D.lyf.a as unknown as [string, number, number, number][]).filter((a) => a[0] === 'N').sort((p, q) => Math.hypot(p[1] - O[1], p[2] - O[2], p[3] - O[3]) - Math.hypot(q[1] - O[1], q[2] - O[2], q[3] - O[3]))[0], [O])
  return <group position={sima ? [0.1, 1.15, 0] : [1.05, 0, 0]} rotation={[0.1, sima ? 0.08 : 0.12, 0]} scale={k}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cfe2fa" />
    <group ref={li}><Lyfjasameind m={D.lyf} r={0.062} kol={LYF} /></group><group ref={at} />
    {/* Hliðarkeðja nr. 315, dregin í fullri stærð */}
    <Agnir n={m.a.length} litur="#fff" ljos={0.12} lita={(i, o) => { o.set(m.a[i][0] === 'O' ? '#ff5a4a' : breytt ? '#ff5a8a' : '#7fe0a0') }} f={(i, _t, o) => { const a = m.a[i] as unknown as [string, number, number, number]; o.position.set(a[1], a[2], a[3]); o.scale.setScalar(breytt && st ? 1.08 : 1) }}><sphereGeometry args={[0.1, 28, 20]} /></Agnir>
    {/* Vetnistengið sem heldur lyfinu */}
    {!breytt && st === 1 && <Agnir n={5} litur="#fff" ljos={0.8} r={0.014} f={(i, _t, o) => { const u = (i + 0.5) / 5; o.position.set(lerp(O[1], NL[1], u), lerp(O[2], NL[2], u), lerp(O[3], NL[3], u) + 0.08) }} />}
    <Merki position={[m.a[1][1] as number, (m.a[1][2] as number) + 0.08, 0]} hlid={sima ? -20 : -60} texti={breytt ? 'Ísóleusín 315' : 'Treónín 315'} flokkur="lina" />
    {st === 1 && <Merki position={[0.35, 0.12, 0.25]} hlid={sima ? 20 : 60} texti={breytt ? 'Rekst í og losnar' : 'Lyfið situr fast'} flokkur="lina fremst" />}
  </group>
}
