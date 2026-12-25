import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/lidokain.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#5fe0c8', VERK = '#ff9a5c', SNERT = '#7fc4ff', NA = '#6fb7ff', ADR = '#ffd24a'
const LIDO = (GOGN as unknown as { lido: Sameind }).lido, SAETI = GOGN.vasi as P3

/* ---------- Taugaþræðir með boðum ---------- */
type Teg = 'gild' | 'mjo' | 'ber'
/** Radíus, bil milli hnúta, hraði boðs og tími á milli boða. Gildur þráður er með þykkt mýli og langt á milli hnúta. */
const GERD: Record<Teg, { r: number; bil: number; v: number; per: number; litur: string }> = { gild: { r: 0.4, bil: 2.3, v: 8, per: 1.7, litur: SNERT }, mjo: { r: 0.18, bil: 1.05, v: 4.2, per: 1.9, litur: VERK }, ber: { r: 0.075, bil: 0, v: 1.7, per: 2.3, litur: VERK } }
const X0 = -7.2, X1 = 7.2, XB = -0.7, FORSKOT = 10
/** Þráður eftir x-ás. stopp segir hvort leiðin er lokuð á tíma T, og þá deyr boðið við deyfða svæðið. */
function Thradur({ teg, y, z, T, stopp }: { teg: Teg; y: number; z: number; T: React.RefObject<number>; stopp: (t: number) => boolean }) {
  const G = GERD[teg], myli = useVef({ a: '#cdb88a', b: '#7d6636', tid: 2.6, hryf: 0.02, gljai: 0.5 }), simi = useVef({ a: '#a8707e', b: '#5c3040', tid: 3, hryf: 0.01 })
  const hn = useMemo(() => { const u: number[] = []; if (G.bil) for (let x = X0; x <= X1 + 0.01; x += G.bil) u.push(x); return u }, [G])
  const kapa = useMemo(() => { const q = new THREE.CapsuleGeometry(G.r, Math.max(0.1, G.bil - 0.16 - G.r * 1.1), 14, 28); q.rotateZ(Math.PI / 2); return q }, [G])
  const dain = (n: number) => stopp(n * G.per + (XB - X0) / G.v - FORSKOT - (G.bil ? 0 : y * 1.7))
  return <group position={[0, y, z]}>
    <mesh material={simi} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[teg === 'ber' ? G.r : G.r * 0.42, teg === 'ber' ? G.r : G.r * 0.42, X1 - X0, 20]} /></mesh>
    {hn.slice(0, -1).map((x, i) => <mesh key={i} geometry={kapa} material={myli} position={[x + G.bil / 2, 0, 0]} raycast={() => null} />)}
    {/* Í mýldum þræði stekkur boðið á milli hnúta, annars rennur það eftir himnunni */}
    {G.bil ? <Agnir n={hn.length} litur={G.litur} ljos={0.55} f={(i, _t, o) => { const t = T.current + FORSKOT - (hn[i] - X0) / G.v, n = Math.floor(t / G.per), d = t - n * G.per; if (hn[i] > XB && dain(n)) return false; const b = Math.min(1, d * 18) * Math.exp(-d * 2.6); if (b < 0.05) return false; o.position.set(hn[i], 0, 0); o.scale.set(b * 0.7, b, b) }}><sphereGeometry args={[G.r * (teg === 'gild' ? 1.35 : 1.75), 24, 18]} /></Agnir>
      : <Agnir n={6} litur={G.litur} ljos={0.45} f={(i, _t, o) => { const t = T.current + FORSKOT + y * 1.7, n = Math.floor(t / G.per) - i, x = X0 + (t - n * G.per) * G.v; if (x > X1 || x < X0) return false; const e = dain(n) ? 1 - mjuk(XB - 0.5, XB + 0.2, x) : 1; if (e < 0.03) return false; o.position.set(x, 0, 0); o.rotation.z = Math.PI / 2; o.scale.setScalar(e) }}><capsuleGeometry args={[0.125, 0.5, 10, 18]} /></Agnir>}
  </group>
}
const HR1 = 16, AF: Record<Teg, [number, number]> = { ber: [2.6, 14.2], mjo: [2.6, 13.8], gild: [7, 11.4] }
const THRAED: [Teg, number, number][] = [['gild', 1.5, -0.2], ['gild', 0.75, -0.75], ['mjo', -0.02, 0.25], ['mjo', -0.55, -0.2], ['ber', -1.12, 0.3], ['ber', -1.38, 0.1], ['ber', -1.62, 0.3]]
/** Taug opnuð að framan. Lyfið er sett við miðja taugina og grönnu þræðirnir þagna á undan þeim gildu. */
export function Taugin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), [stig, setStig] = useState(0), sidast = useRef(0)
  const slidur = useVef({ a: '#7a4a44', b: '#3a1c22', tid: 2, hryf: 0.03, gljai: 0.35, tvihlida: true }), hylki = useMemo(() => new THREE.CylinderGeometry(2.35, 2.35, 14.4, 60, 30, true, Math.PI * 0.42, Math.PI * 1.16), [])
  const c = () => T.current % HR1, stopp = (k: Teg) => (t: number) => { if (!lyf || t < 0) return false; const q = t % HR1; return q > AF[k][0] && q < AF[k][1] }, magn = () => mjuk(0.2, 2.6, c()) * (1 - mjuk(10.6, 14.6, c()))
  useFrame(() => { const q = c(), m = !lyf ? 0 : q < 2.6 ? 1 : q < 7 ? 2 : q < 11.4 ? 3 : q < 14.2 ? 4 : 0; if (m !== sidast.current) { sidast.current = m; setStig(m) } })
  return <group position={sima ? [0, 1.45, 0] : [0.9, 0.1, 0]} scale={sima ? 0.5 : 0.86}>
    <mesh geometry={hylki} material={slidur} rotation={[0, 0, Math.PI / 2]} raycast={() => null} />
    {THRAED.map(([k, y, z], i) => <Thradur key={i} teg={k} y={y} z={z} T={T} stopp={stopp(k)} />)}
    {lyf && <Agnir n={84} litur={LYF} ljos={0.5} f={(i, t, o) => { const m = magn(), s = slembi(i, 1831); if (m < s * 0.9 + 0.02) return false; const k = Math.min(1, (m - s * 0.9) * 6), y = -2 + 4.1 * slembi(i, 1832); o.position.set(XB + 0.9 + (slembi(i, 1833) - 0.5) * 3.4 + 0.1 * Math.sin(t + i), lerp(y + 1.4, y, k) + 0.07 * Math.cos(t * 1.2 + i), -0.7 + 1.5 * slembi(i, 1834)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(k) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>}
    <Merki position={[0.2, 2.9, 0.2]} texti={['Öll boð berast áfram', 'Lyfið kemst að tauginni', 'Verkurinn þagnar fyrst', 'Snertingin dofnar líka', 'Deyfingin dvínar'][stig]} flokkur="fremst" />
    <Merki position={[3.7, 2.05, 0.4]} texti={stig === 3 ? 'Snerting: þögn' : 'Snerting'} />
    <Merki position={[3.7, -2.1, 0.4]} texti={stig > 1 ? 'Verkur: þögn' : 'Verkur'} />
  </group>
}

/** Þrír þræðir í réttum hlutföllum. */
export function Thraedir() {
  const r: [string, string, string, number, string][] = [['C-þræðir', 'verkur, hiti', '0,1–2 m/s', 0.8, VERK], ['Aδ-þræðir', 'verkur, kuldi', '5–25 m/s', 2.5, VERK], ['Aα og Aβ', 'snerting, hreyfing', '10–85 m/s', 14, SNERT]]
  return <svg viewBox="0 0 340 150" className="ferilgraf" role="img" aria-label="Þvermál þriggja gerða taugaþráða í réttum hlutföllum. C-þræðir eru um einn míkrómetri, A-delta einn til fjórir og A-alfa og beta sex til tuttugu og tveir.">
    {r.map(([n, h, v, d, l], i) => <g key={n}><circle cx={57 + i * 113} cy={46} r={d * 2.7} style={{ fill: l }} /><text x={57 + i * 113} y={104} textAnchor="middle" style={{ fill: l }}>{n}</text><text x={57 + i * 113} y={121} textAnchor="middle" fontSize="9">{h}</text><text x={57 + i * 113} y={138} textAnchor="middle" fontSize="9">{v}</text></g>)}
  </svg>
}

/* ---------- Leiðin í gegnum himnuna og inn í göngin ---------- */
const GX = 2.5, GS = 0.66, HR2 = 12, GAT = (x: number, z: number) => Math.abs(x - GX) < 1.85 && z > -2.6
const BRAUT = new THREE.CatmullRomCurve3(([[-3.6, 2.7, 0.7], [-2.7, 1.5, 0.7], [-2.2, 0.55, 0.45], [-2.1, -0.55, 0.45], [-1.6, -1.7, 0.7], [0.4, -2.5, 0.8], [2.1, -2.3, 0.7], [GX + SAETI[0] * GS, SAETI[1] * GS, SAETI[2] * GS + 0.12]] as P3[]).map((p) => new THREE.Vector3(...p)))
const Protona = ({ m }: { m?: React.RefObject<THREE.Mesh | null> }) => <mesh ref={m} position={[0.2, 0.07, 0.16]} raycast={() => null}><sphereGeometry args={[0.1, 24, 18]} /><meshPhysicalMaterial color="#ff5a5a" emissive="#ff5a5a" emissiveIntensity={0.5} roughness={0.4} /></mesh>
export function Leidin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), g = useNet('mark-lidokain'), e = useVef({ a: '#7f86d0', b: '#363c86', tid: 2.4, hryf: 0.03 }), [stig, setStig] = useState(0), sidast = useRef(0)
  const sam = useRef<THREE.Group>(null), plus = useRef<THREE.Mesh>(null), kyrr = useRef<THREE.Group>(null)
  /** Staða á brautinni, 0 til 1. Sameindin bíður í sætinu og byrjar svo upp á nýtt. */
  const u = () => mjuk(0.6, 7.4, T.current % HR2), stifla = () => lyf ? mjuk(6.8, 7.4, T.current % HR2) * (1 - mjuk(11.4, 11.9, T.current % HR2)) : 0
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, q = u(), c = T.current % HR2
    if (sam.current) { BRAUT.getPoint(q, sam.current.position); const s = lerp(1.7, 1, mjuk(0.8, 1, q)); sam.current.scale.setScalar(Math.max(0.01, s * GS * mjuk(0, 0.5, c) * (1 - mjuk(11.4, 11.9, c)))); sam.current.rotation.set(0.3 * Math.sin(t * 0.8), 0.5 * Math.sin(t * 0.6), q > 0.95 ? 1.3 : 0.5 * Math.sin(t * 0.5)) }
    if (plus.current) { const k = Math.max(1 - mjuk(0.1, 0.16, q), mjuk(0.52, 0.58, q)); plus.current.visible = k > 0.03; plus.current.scale.setScalar(Math.max(0.01, k)) }
    if (kyrr.current) kyrr.current.position.set(-5 + 0.5 * Math.sin(t * 0.5), 1.35 + 0.28 * Math.abs(Math.sin(t * 0.9)), 0.5)
    const m = !lyf ? 0 : q < 0.13 ? 1 : q < 0.52 ? 2 : q < 0.95 ? 3 : 4; if (m !== sidast.current) { sidast.current = m; setStig(m) }
  })
  return <group position={sima ? [0, 1.4, 0] : [0.9, 0.15, 0]} scale={sima ? 0.52 : 0.86}>
    <Fitulag w={14.4} gat={GAT} />
    <group position={[GX, 0, 0]} scale={GS}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#a9b0ea" /></group>
    <Agnir n={56} litur={NA} ljos={0.6} r={0.075} f={(i, t, o) => { const z = SAETI[2] * GS + 0.3; if (i < 30) { const s = mjuk(0, 0.25, stifla() * 1.25 - slembi(i, 1835)); if (s > 0.98) return false; const w = (slembi(i, 1836) + t * 0.16) % 1, y = lerp(2.6, -2.7, w), b = mjuk(0.7, 2.2, Math.abs(y)); o.position.set(GX + (slembi(i, 1837) - 0.5) * (0.08 + 3 * b), y, z + b * 0.5 * slembi(i, 1838)); o.scale.setScalar(Math.min(1, w * 9, (1 - w) * 9) * (1 - s)) } else o.position.set((slembi(i, 1839) - 0.5) * 13 + 0.1 * Math.sin(t + i), 1.9 + slembi(i, 1840) * 1.1 + 0.08 * Math.cos(t * 1.2 + i), -0.8 + slembi(i, 1841)) }} />
    {lyf && <><group ref={sam}><Lyfjasameind m={LIDO} r={0.075} kol={LYF} /><Protona m={plus} /></group><group ref={kyrr} scale={1.7 * GS}><Lyfjasameind m={LIDO} r={0.075} kol={LYF} /><Protona /></group></>}
    <Merki position={[-0.6, 3.05, 0.3]} texti={['Natríum streymir inn í taugina', 'Lyfið sleppir prótónunni', 'Óhlaðið kemst það í gegn', 'Prótóna sest á það aftur', 'Göngin eru stífluð'][stig]} flokkur="fremst" />
    {lyf && !sima && <Merki position={[-5, 2.55, 0.5]} texti="Hlaðið kemst ekki í gegn" flokkur="daufur" />}
    <Merki position={[-4.6, -1.5, 0.3]} texti="Inni í tauginni" flokkur="daufur" />
    <Merki position={[GX + 1.6, 1.5, 0.5]} hlid={70} texti="Natríumgöng" flokkur="lina" />
  </group>
}

/* ---------- Æðin ber lyfið burt, adrenalín þrengir hana ---------- */
const HR3 = 14, AY = -1.55, BOGI = Math.PI * 1.16, VOD = Array.from({ length: 27 }, (_, i) => -7.1 + i * 0.546)
export function Aedin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), vidd = useMjukt(lyf ? 0.5 : 1.05, 1.2), L = useMjukt(lyf ? 1 : 0, 1), [dofi, setDofi] = useState(false), sidast = useRef(false)
  const vod = useVef({ a: '#c8564e', b: '#7a2430', tid: 2.2, hryf: 0.035, gljai: 0.45 }), inn = useVef({ a: '#eaa596', b: '#b8605c', tid: 2, hryf: 0.012, gljai: 0.7, tvihlida: true }), veggur = useRef<THREE.Mesh>(null), hringir = useRef<(THREE.Mesh | null)[]>([]), flaedi = useRef(0)
  const ror = useMemo(() => new THREE.CylinderGeometry(1, 1, 14.6, 60, 30, true, Math.PI * 0.42, BOGI), []), hr = useMemo(() => { const q = new THREE.TorusGeometry(1, 0.2, 16, 60, BOGI); q.rotateZ(-BOGI / 2); return q }, [])
  /** Hvenær síðustu sameindirnar fara í blóðið og hvenær taugin vaknar. */
  const lok = lyf ? 11.5 : 6.5, vakn = lyf ? 10 : 5, c = () => T.current % HR3, stopp = (t: number) => t >= 0 && t % HR3 > 1.4 && t % HR3 < vakn
  useFrame((_, dt) => { const r = vidd.current; flaedi.current += Math.min(dt, 0.05) * lerp(0.13, 0.06, L.current); veggur.current?.scale.set(r, 1, r); hringir.current.forEach((m) => m?.scale.set(r + 0.2, r + 0.2, lerp(1.35, 1, r))); const d = c() > 1.4 && c() < vakn; if (d !== sidast.current) { sidast.current = d; setDofi(d) } })
  return <group position={sima ? [0, 1.4, 0] : [0.9, 0.1, 0]} scale={sima ? 0.5 : 0.86}>
    <Thradur teg="mjo" y={1.75} z={0} T={T} stopp={stopp} /><Thradur teg="mjo" y={1.25} z={-0.3} T={T} stopp={stopp} />
    <group position={[0, AY, 0]}>
      <mesh ref={veggur} geometry={ror} material={inn} rotation={[0, 0, Math.PI / 2]} raycast={() => null} />
      {VOD.map((x, i) => <mesh key={i} ref={(m) => { hringir.current[i] = m }} geometry={hr} material={vod} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} raycast={() => null} />)}
      <Agnir n={70} litur="#d02a32" ljos={0.12} f={(i, t, o) => { if (slembi(i, 1842) < L.current * 0.55) return false; const u = (slembi(i, 1843) + flaedi.current * (0.8 + 0.4 * slembi(i, 1844))) % 1, a = slembi(i, 1845) * 6.283, d = Math.sqrt(slembi(i, 1846)) * Math.max(0.05, vidd.current - 0.27); o.position.set((u - 0.5) * 14.2, Math.sin(a) * d, Math.cos(a) * d * 0.8); o.rotation.set(t * 0.7 + i, i * 2, 0); o.scale.set(0.24, 0.1, 0.24) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
      {lyf && <Agnir n={26} litur={ADR} ljos={0.5} f={(i, t, o) => { const s = i % 4 ? 1 : -1; o.position.set((slembi(i, 1847) - 0.5) * 8, s * (vidd.current + 0.52) + 0.03 * Math.sin(t * 2 + i), 0.35); o.rotation.set(0, 0, i); o.scale.setScalar(Math.max(0.01, L.current)) }}><capsuleGeometry args={[0.065, 0.13, 8, 14]} /></Agnir>}
    </group>
    <Agnir n={70} litur={LYF} ljos={0.5} f={(i, t, o) => {
      const q = c(), x = (slembi(i, 1848) - 0.5) * 4.4 + 0.2, y = 0.35 + 1.9 * slembi(i, 1849), z = 0.2 + 0.6 * slembi(i, 1850), k = mjuk(0.2, 1.3, q); if (k < 0.02) return false
      const d = q - lerp(1.8, lok, i / 70), a = mjuk(0, 1.1, d), b = Math.max(0, d - 1.1) * (lyf ? 1.6 : 3); if (x + b > 7.2) return false
      o.position.set(x + b + 0.1 * Math.sin(t + i), lerp(lerp(3.6, y, k), AY + (slembi(i, 1851) - 0.5) * vidd.current * 0.8, a) + 0.05 * Math.cos(t * 1.2 + i), lerp(z, 0.35, a)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, k * 2, (7.2 - x - b) * 2))
    }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[0.2, 2.95, 0.2]} texti={dofi ? 'Svæðið er dofið' : 'Verkjaboð berast'} flokkur="fremst" />
    <Merki position={[-4.4, 2.25, 0.3]} texti="Taugaþræðir" flokkur="daufur" />
    <Merki position={[-3.6, AY - 1.65, 0.4]} texti={lyf ? 'Æðin er þröng' : 'Æðin ber lyfið burt'} />
  </group>
}
