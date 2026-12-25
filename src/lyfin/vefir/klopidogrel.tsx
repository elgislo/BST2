import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/klopidogrel.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

export { Flogudagar as Dagarnir } from './magnyl'

const LYF = '#6be0a0', OVIRKT = '#8a93a8', ADP = '#ff8fb0', FLAGA = '#e0b050'
const D = GOGN as unknown as { lyf: Sameind; forlyf: Sameind; vasi: P3; merki: { c17: P3; c270: P3 } }
const midja = (m: Sameind): P3 => [1, 2, 3].map((k) => m.a.reduce((s, a) => s + (a[k] as number), 0) / m.a.length) as P3
const faera = (m: Sameind): Sameind => { const c = midja(m); return { ...m, a: m.a.map((a) => [a[0], (a[1] as number) - c[0], (a[2] as number) - c[1], (a[3] as number) - c[2]]) } as Sameind }
const ADP0 = faera(D.lyf), KLO = faera(D.forlyf)
const useSima = () => useThree((q) => q.size.width < q.size.height)

/* ---------- Lifrin: esterasi tekur flestar sameindir, fáar fara um CYP2C19 ---------- */
const NS = 26
/** Hvert fer sameind nr. i: 0 esterasi, 1 fyrri umferð í CYP2C19. Fimmtungur fer kínasaleiðina. */
const cyp = (i: number) => i % 5 === 2
export function Lifrin({ lyf }: Senueigindi) {
  const sima = useSima(), ces = useNet('mark-ces1'), cy = useNet('mark-cyp2c19'), T = useTimi(lyf), H = useMjukt(lyf ? 1 : 0, 0.8)
  const e1 = useVef({ a: '#c8a0b0', b: '#6a3a50', tid: 3, hryf: 0.02 }), e2 = useVef({ a: '#a0b8d8', b: '#3a4a7a', tid: 3.4, hryf: 0.02 }), hem = useVef({ a: '#e05a5a', b: '#8a2020', tid: 2, hryf: 0.02 })
  const CES: P3 = sima ? [-1.35, 2.2, 0] : [-3.1, 0.5, 0], CYP: P3 = sima ? [1.35, -1.9, 0] : [3.1, 0.3, 0]
  /** Leið sameindar: inn að ensíminu, inni í því og út hinum megin. */
  const leid = (i: number, u: number, o: THREE.Object3D) => {
    const M = cyp(i) ? CYP : CES, y0 = (slembi(i, 1740) - 0.5) * 3.4, x0 = sima ? -3.6 : -6.6
    const a = mjuk(0, 0.4, u), b = mjuk(0.6, 1, u)
    o.position.set(lerp(lerp(x0, M[0], a), sima ? 3.4 : 6.6, b), lerp(lerp(y0, M[1], a), y0 * 0.7 + (cyp(i) ? 1.4 : -1.4), b), lerp(0.35, 0.1, Math.sin(u * Math.PI)))
    o.rotation.set(u * 6 + i, u * 4, i); return u
  }
  const stig = (i: number, u: number) => (!cyp(i) ? 0 : u < 0.45 ? 1 : slembi(i, 1741) < lerp(0.86, 0.3, H.current) ? 3 : 2)
  const syna = (i: number, t: number, o: THREE.Object3D, s: number) => { const u = (slembi(i, 1742) + t * 0.1 + (cyp(i) ? 0.5 : 0)) % 1; if (stig(i, u) !== s) return false; leid(i, u, o); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14) * 0.9); return true }
  return <group position={sima ? [0.05, 1.25, 0] : [0.95, 0.15, 0]} rotation={[0.08, 0, 0]} scale={sima ? 0.46 : 0.8}>
    <group position={CES} scale={1.05}><mesh geometry={ces.mark} material={e1} raycast={() => null} /><Skurdur g={ces.mark_flotur} litur="#f0d0dc" /></group>
    <group position={CYP} scale={1.05}><mesh geometry={cy.mark} material={e2} raycast={() => null} /><Skurdur g={cy.mark_flotur} litur="#cfe0f6" /><mesh geometry={cy.heme} material={hem} raycast={() => null} /></group>
    {/* Lyfið sjálft, 2-oxó, virka efnið og óvirka sýran */}
    <Eindir n={NS} f={syna} />
    <Merki position={sima ? [-1.35, 4.4, 0.4] : [CES[0], 2.6, 0.4]} hlid={sima ? 0 : -60} texti="Esterasi (CES1)" flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [1.35, 0.1, 0.4] : [CYP[0], 2.5, 0.4]} hlid={sima ? 0 : 60} texti="CYP2C19" flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [-1.5, 0.45, 0.6] : [-1.1, -2.5, 0.6]} hlid={sima ? 0 : -120} texti="Óvirk sýra" flokkur={sima ? 'daufur' : 'lina daufur'} />
    <Merki position={sima ? [1.3, -4.2, 0.6] : [1.3, 2.3, 0.6]} hlid={sima ? 0 : 120} texti={lyf ? 'Minna af virka efninu' : 'Virka efnið'} flokkur="lina fremst" />
  </group>
}
/** Sameindirnar fjórar í Lifrinni: lyfið, 2-oxó, virka efnið og óvirka sýran. */
function Eindir({ n, f }: { n: number; f: (i: number, t: number, o: THREE.Object3D, s: number) => boolean | undefined }) {
  const hopar = useRef<(THREE.Group | null)[][]>([[], [], [], []]), o = useMemo(() => new THREE.Object3D(), []), tm = useRef(0)
  useFrame((_, dt) => {
    tm.current += Math.min(dt, 0.05)
    for (let s = 0; s < 4; s++) for (let i = 0; i < n; i++) { const g = hopar.current[s][i]; if (!g) continue; const v = f(i, tm.current, o, s); g.visible = v !== false; if (v !== false) { g.position.copy(o.position); g.rotation.copy(o.rotation); g.scale.copy(o.scale) } }
  })
  const LIT = [FLAGA, '#ffb45a', LYF, OVIRKT]
  return <>{[0, 1, 2, 3].map((s) => <group key={s}>{Array.from({ length: n }, (_, i) => <group key={i} ref={(r) => { hopar.current[s][i] = r }} visible={false}><Lyfjasameind m={KLO} r={0.085} kol={LIT[s]} /></group>)}</group>)}</>
}

/* ---------- Viðtakinn: virka efnið festist utan á P2Y12 ---------- */
const C17 = D.merki.c17, C270 = D.merki.c270, VASI = D.vasi
export function Vidtakinn({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-klopidogrel'), Ti = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.7)
  const e = useVef({ a: '#8ca8d0', b: '#2c3e6a', tid: 2.6, hryf: 0.03 }), adp = useRef<THREE.Group>(null), [fast, setFast] = useState(false), sid = useRef(false)
  useFrame(() => {
    const t = Ti.current, q = t % 9, k = lyf ? 1 - mjuk(0.6, 2.2, t) : mjuk(0.3, 1.6, q) * (1 - mjuk(5.6, 6.6, q))
    if (adp.current) { const u = lyf ? mjuk(0.4, 2.4, t) : 1 - k; adp.current.position.set(lerp(VASI[0], sima ? -1.9 : -2.9, u), lerp(VASI[1], 1.9, u), lerp(VASI[2], 1.5, u) + 0.25 * Math.sin(u * Math.PI)); adp.current.rotation.set(u * 2, u * 3, 0); adp.current.scale.setScalar(0.9) }
    const n = lyf && t > 1.4; if (n !== sid.current) { sid.current = n; setFast(n) }
  })
  const bod = (i: number, t: number, o: THREE.Object3D) => { const u = (slembi(i, 1745) + t * 0.3) % 1; if (lyf) return false; o.position.set(VASI[0] + (slembi(i, 1746) - 0.5) * 1.1 * u, lerp(VASI[1] - 0.7, -3.4, u), VASI[2] + (slembi(i, 1747) - 0.5) * 0.8 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
  return <group position={sima ? [0.05, 1.15, 0] : [1, 0.25, 0]} rotation={[0.06, sima ? -0.1 : -0.18, 0]} scale={sima ? 0.6 : 1.05}>
    <Fitulag w={sima ? 6.4 : 9.4} d={1.8} k={1.5} gat={(x, z) => Math.abs(x) < 1.5 && z > -1.6} />
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cfe0f6" />
    <group ref={adp}><Lyfjasameind m={ADP0} r={0.075} kol={ADP} /></group>
    {/* Virka efnið sest á cysteinin tvö og fer ekki af aftur */}
    {[C17, C270].map((p, i) => <group key={i}>
      <Agnir n={1} litur={LYF} ljos={0.6} f={(_i, t, o) => { const k = mjuk(0.15 + i * 0.1, 0.65 + i * 0.1, L.current); if (k < 0.02) return false; o.position.set(p[0] + (1 - k) * (0.6 + i * 0.3), p[1] + (1 - k) * 1.6, p[2] + (1 - k) * 1.2 + 0.1 * Math.sin(t * 2 + i)); o.scale.setScalar(k * 1.1) }}><icosahedronGeometry args={[0.16, 3]} /></Agnir>
      <Agnir n={1} litur="#ffb03a" ljos={0.5} f={(_i, _t, o) => { if (L.current < 0.7) return false; o.position.set(p[0], p[1], p[2]); o.scale.setScalar(0.9) }}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
    </group>)}
    <Agnir n={26} litur="#ffd84a" ljos={0.7} r={0.07} f={bod} />
    <Merki position={sima ? [-1.6, -2.5, 0.8] : [-2.3, -1.1, 0.5]} hlid={sima ? 0 : -130} texti="P2Y12 á blóðflögunni" flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [1.5, 2.9, 0.8] : [1.9, 2.3, 0.6]} hlid={sima ? 0 : 55} texti={lyf ? (fast ? 'Virka efnið situr fast' : 'Virka efnið kemur') : 'ADP sest í vasann'} flokkur="lina fremst" />
    {!lyf && <Merki position={sima ? [-1.4, -3.6, 0.6] : [0.9, -2.9, 0.6]} hlid={sima ? 0 : 120} texti="Boð um að virkjast" flokkur={sima ? 'daufur' : 'lina daufur'} />}
  </group>
}

/* ---------- Kallið: flaga sem festist kallar á þær næstu með ADP ---------- */
const NF = 15, VEGG = -2.05
const SAETI: P3[] = Array.from({ length: NF }, (_, i) => { const a = i * 2.4 + 0.5 * slembi(i, 1750), r = 0.22 + 1.05 * Math.sqrt((i + 0.5) / NF); return [Math.cos(a) * r * 1.5, VEGG + 0.12 + 0.95 * (1 - r / 1.3) + 0.08 * slembi(i, 1751), Math.sin(a) * r * 0.9] })
const BID: P3[] = Array.from({ length: NF }, (_, i) => [(slembi(i, 1752) - 0.5) * 7, -1.2 + 2 * slembi(i, 1753), -1.8 + 2.8 * slembi(i, 1754)])
export function Kallid({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('blodfrumur'), T2 = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.8), K = useRef(0)
  const vefur = useVef({ a: '#c86a70', b: '#7a2a34', tid: 4, hryf: 0.03 }), undir = useVef({ a: '#8a4850', b: '#4a1820', tid: 6, hryf: 0.05 }), tradur = useVef({ a: '#e8d8a0', b: '#a89050', tid: 5, hryf: 0.02 })
  const flg = useMemo(() => new THREE.MeshPhysicalMaterial({ color: FLAGA, roughness: 0.45, clearcoat: 0.4 }), [])
  /** Hve margar flögur hafa safnast, 0 til 1. Þrjár fyrstu festast alltaf. */
  useFrame(() => { const t = T2.current % 16; K.current = Math.min(1, 3 / NF + (1 - 3 / NF) * mjuk(1.5, 9, t) * lerp(1, 0.22, L.current)) })
  const komin = (i: number) => Math.min(1, Math.max(0, K.current * NF - i))
  const p = useMemo(() => new THREE.Vector3(), []), q = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0.05, 1.35, 0] : [1, 0.45, 0]} rotation={[0.62, sima ? -0.12 : -0.22, 0]} scale={sima ? 0.5 : 0.92}>
    {/* Æðaveggurinn: þekjan rofin á kafla og þráðurinn undir kominn í ljós */}
    {[-1, 1].map((m) => <mesh key={m} material={vefur} position={[m * 4.05, VEGG - 0.75, 0]} raycast={() => null}><boxGeometry args={[7, 1.5, 6]} /></mesh>)}
    <mesh material={undir} position={[0, VEGG - 0.95, 0]} raycast={() => null}><boxGeometry args={[1.25, 1.1, 6]} /></mesh>
    {Array.from({ length: 8 }, (_, i) => <mesh key={i} material={tradur} position={[(slembi(i, 1755) - 0.5) * 0.8, VEGG - 0.42 + 0.1 * slembi(i, 1756), -2.4 + i * 0.68]} rotation={[0.5 * (slembi(i, 1757) - 0.5), 0.3 * slembi(i, 1758), 1.57 + 0.4 * (slembi(i, 1759) - 0.5)]} raycast={() => null}><capsuleGeometry args={[0.05, 0.8, 6, 10]} /></mesh>)}
    {/* Flögurnar: fastar í hrúgunni eða á floti */}
    <Agnir n={NF} litur={FLAGA} ljos={0.04} f={(i, t, o) => {
      const k = komin(i), b = BID[i], s = SAETI[i]
      o.position.set(lerp(b[0] + 0.6 * Math.sin(t * 0.5 + i), s[0], k), lerp(b[1], s[1], k), lerp(b[2], s[2], k))
      o.rotation.set(k > 0.9 ? 1.2 + 0.2 * Math.sin(i) : t * 0.4 + i, i, 0.4 * Math.sin(i))
      o.scale.set(1, lerp(1, 0.75, k), 1).multiplyScalar(0.3 * lerp(1, 1.25, k))
    }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    {/* Gaddar á virkjuðum flögum */}
    <Agnir n={NF * 4} litur={FLAGA} ljos={0.05} f={(i, t, o) => { const j = i % NF, k = komin(j); if (k < 0.75) return false; const s = SAETI[j], a = (i / NF) * 2.1 + j; o.position.set(s[0] + Math.cos(a) * 0.3, s[1] + 0.08, s[2] + Math.sin(a) * 0.3); o.rotation.set(1.4 + 0.3 * Math.sin(t + i), -a, 0); o.scale.setScalar(0.5 + 0.2 * Math.sin(t * 2 + i)) }}><capsuleGeometry args={[0.035, 0.3, 6, 8]} /></Agnir>
    {/* ADP berst frá föstu flögunum að þeim næstu */}
    <Agnir n={52} litur={ADP} ljos={0.7} f={(i, t, o) => {
      const j = i % NF, k = komin(j); if (k < 0.85) return false
      const u = (slembi(i, 1760) + t * 0.33) % 1, m = (j + 3 + (i % 5)) % NF, s = SAETI[j]
      p.set(s[0], s[1] + 0.12, s[2]); const b = BID[m], c = SAETI[m], w = komin(m)
      q.set(lerp(b[0], c[0], w), lerp(b[1], c[1], w), lerp(b[2], c[2], w)); o.position.lerpVectors(p, q, u); o.position.y += 0.5 * Math.sin(u * Math.PI); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * 0.85)
    }}><icosahedronGeometry args={[0.055, 2]} /></Agnir>
    {/* Lyfið á viðtökum þeirra sem svífa hjá */}
    <Agnir n={NF} litur={LYF} ljos={0.6} f={(i, t, o) => { const k = mjuk(0.1, 0.6, L.current); if (k < 0.03) return false; const b = BID[i], s = SAETI[i], w = komin(i); o.position.set(lerp(b[0] + 0.6 * Math.sin(t * 0.5 + i), s[0], w) + 0.26, lerp(b[1], s[1], w) + 0.12, lerp(b[2], s[2], w) + 0.1); o.scale.setScalar(0.5 * k) }}><icosahedronGeometry args={[0.13, 2]} /></Agnir>
    {/* Fíbrínógen tengir þær sem eru fastar */}
    <Agnir n={NF} litur="#f0e0b0" ljos={0.1} f={(i, _t, o) => { const a = SAETI[i], b = SAETI[(i + 1) % NF]; if (komin(i) < 0.95 || komin((i + 1) % NF) < 0.95) return false; p.set(...a); q.set(...b); if (p.distanceTo(q) > 1.5) return false; o.position.lerpVectors(p, q, 0.5); o.position.y += 0.1; o.quaternion.setFromUnitVectors(UPP, q.clone().sub(p).normalize()); o.scale.set(1, p.distanceTo(q) / 2, 1) }}><cylinderGeometry args={[0.035, 0.035, 2, 8]} /></Agnir>
    <Merki position={sima ? [-1, -2.2, 1.6] : [-2.5, -1.9, 1.7]} hlid={sima ? 0 : -125} texti="Rifa í æðaveggnum" flokkur={sima ? 'daufur' : 'lina daufur'} />
    <Merki position={sima ? [0.3, 1.6, 1] : [2, 0.5, 1.1]} hlid={sima ? 0 : 55} texti={lyf ? 'Kallið heyrist ekki' : 'ADP kallar á fleiri flögur'} flokkur="lina fremst" />
  </group>
}
const UPP = new THREE.Vector3(0, 1, 0)
