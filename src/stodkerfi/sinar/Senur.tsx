import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Slanga, mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { RIFA, RIFI, SIN, SLIT } from '../vodvar/efni'
import { GOLF, LENGD, NR, faera, stada, type Vodvi } from '../vodvar/likan'
import { Fylgja, Likami, VO, Vodvamerki, deyfa, hreinsaVirkni, sya, virkja } from '../vodvar/Likami'
import { MEIN, type Mein } from './mein'
import { HRADAR, spenna, stelling, type Hradi } from './skref'

/** u: staða í skrefinu, haegt: hægt á tímanum. ulnl: horn úlnliðar (plús er reistur), kreppa og rettar: vöðvarnir sem vinna. */
export const SE = { u: 0, haegt: true, gengur: true, ulnl: 20, kreppa: 0, rettar: true, sjuk: false }
const KALFAR: Vodvi[] = ['kalf_innri', 'kalf_ytri', 'solavodvi', 'hasin']
function Golf() { const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#2b2036', transparent: true, opacity: 0.75, depthWrite: false }), []); return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF - 0.03, 0]} material={m} raycast={() => null}><circleGeometry args={[6.4, 64]} /></mesh> }
/** Senurnar taka við líkamanum af vöðvakaflanum og skila honum hreinum. */
function useLikama(synd: Vodvi[]) { const lykill = synd.join(); useEffect(() => { const n = new Set(lykill.split(',')); VO.valinn = -1; VO.fest = null; VO.anda = 0; VO.smella = null; sya((k) => (n.has(k) ? 1 : 0)); deyfa(() => 0); SIN.value = 1; return () => { SIN.value = 0; SLIT.value.z = 0; RIFI.value.set(-1, 0); hreinsaVirkni(); deyfa(() => 0) } }, [lykill]) }

const NG = 220, BLATT = new THREE.Color('#7f8fb8'), GULL = new THREE.Color('#ffb03a')
/** Gormur utan um hásinina. Hann lengist og lýsir með kraftinum í sininni. */
function Gormur({ hlid, h }: { hlid: 0 | 1; h: Hradi }) {
  const D = useMemo(() => ({ s: new Slanga(NG, 7), m: efni('#ffb03a', { emissiveIntensity: 0.2 }), a: new THREE.Vector3(), b: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(), k: new THREE.Vector3(), v: new THREE.Vector3() }), [])
  useFrame(() => {
    const { a, b, t, n, k, v, s, m } = D, F = spenna(h, SE.u + (hlid ? 0.5 : 0)) * (HRADAR[h].F / 3.5)
    faera(VO.F, hlid, 12, [0.655, -9.05, 0.43], a); faera(VO.F, hlid, 13, [0.56, -10.38, 0.3], b); t.subVectors(a, b); const l = t.length(); t.divideScalar(l)
    n.set(1, 0, 0).addScaledVector(t, -t.x).normalize(); k.crossVectors(t, n); const L = l * (0.82 + 0.42 * F), r = 0.2 - 0.05 * F
    for (let i = 0; i < NG; i++) { const u = i / (NG - 1), w = u * 9 * 6.28318, rr = r * mjuk(0, 0.06, u) * mjuk(1, 0.94, u) + 0.02; v.copy(b).addScaledVector(t, u * L).addScaledVector(n, Math.cos(w) * rr).addScaledVector(k, Math.sin(w) * rr); v.toArray(s.p, i * 3) }
    s.uppfaera(0.026); m.color.copy(BLATT).lerp(GULL, F); m.emissive.copy(m.color); m.emissiveIntensity = 0.1 + 0.9 * F * F
  })
  return <mesh geometry={D.s.geo} material={D.m} raycast={() => null} frustumCulled={false} />
}
export function Hlaupasena({ h }: { h: Hradi }) {
  useLikama(KALFAR)
  useFrame((_, dt) => {
    if (SE.gengur) SE.u = (SE.u + (Math.min(dt, 0.05) / HRADAR[h].T) * (SE.haegt ? 0.28 : 1)) % 1
    VO.hradi = 30; VO.stada.set(stelling(h, SE.u)); hreinsaVirkni()
    for (const s of [0, 1] as const) { const F = spenna(h, SE.u + s * 0.5); if (F > 0.02) for (const k of KALFAR) virkja(k, s, 's', F) }
  })
  return <Likami><Golf /><Gormur hlid={0} h={h} /><Gormur hlid={1} h={h} /><Vodvamerki k="kalf_innri" texti="Kálfavöðvi" hl={90} /><Vodvamerki k="hasin" texti="Hásin" hl={90} /></Likami>
}

const FINGURBEYGJA: Vodvi[] = ['fing_grunnur', 'fing_djupur', 'thumalbeygir'], REISA: Vodvi[] = ['ulr_langi', 'ulr_stutti', 'ulr_oln']
/** Gripstyrkur í kg eftir horni úlnliðar. Mældur við −30° og 45°, línan á milli er einfölduð. */
export const grip = (v: number) => (v < 0 ? 13.9 + (25.9 - 13.9) * ((Math.max(-45, v) + 30) / 30) : 25.9 + 2 * (Math.min(45, v) / 45))
export function Gripsena() {
  useLikama([...FINGURBEYGJA, ...REISA])
  const a = useRef({ u: 20, g: 0 })
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 6), c = a.current, mark = SE.rettar ? SE.ulnl : SE.kreppa ? -52 : -34; c.u += (mark - c.u) * k; c.g += (SE.kreppa - c.g) * k
    const lina = 20 + c.u * 0.42, loka = 0.72 + 0.28 * mjuk(-45, 5, c.u), ulf = (x: number, y: number) => x + (y * loka - x) * c.g
    VO.hradi = 20; VO.stada.set(stada({ v: { ox: -62, oz: 6, olnb: 34, velta: 96, ux: c.u, fi: ulf(lina, 88), kj: ulf(lina * 1.25, 112), th: ulf(14, 44) } })); hreinsaVirkni()
    for (const v of FINGURBEYGJA) virkja(v, 0, 's', c.g); if (SE.rettar) for (const v of REISA) virkja(v, 0, 'k', Math.max(0.75 * mjuk(-5, 25, c.u), c.g * 0.95))
  })
  useEffect(() => () => { SE.kreppa = 0; SE.rettar = true }, [])
  return <Likami><Golf /><Vodvamerki k="fing_djupur" texti="Beygja fingurna" hl={-90} /><Vodvamerki k="ulr_stutti" texti="Reisa úlnliðinn" hl={90} /></Likami>
}
/** Slökkt á úlnliðsréttunum: þeir dofna. */
export const slokkvaRetta = (x: boolean) => { SE.rettar = !x; deyfa((k) => (x && REISA.includes(k) ? 1 : 0)) }

const RAUTT = new THREE.Color('#ff3a24')
function Blettur({ b }: { b: [number, P3] }) {
  const r = useRef<THREE.Mesh>(null), m = useMemo(() => new THREE.MeshBasicMaterial({ color: RAUTT, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }), []), a = useRef(0)
  useFrame((s, dt) => { a.current += ((SE.sjuk ? 1 : 0) - a.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 6)); const p = 0.5 + 0.5 * Math.sin(s.clock.elapsedTime * 5); m.opacity = a.current * (0.4 + 0.35 * p); r.current!.scale.setScalar(0.13 + 0.05 * p); r.current!.visible = a.current > 0.02 })
  return <Fylgja lidur={b[0]} p={b[1]}><mesh ref={r} material={m} renderOrder={9} raycast={() => null}><sphereGeometry args={[1, 20, 14]} /></mesh></Fylgja>
}
// Strengir sinafellsins: [liður, staður].
const STRENGIR: { p: [number, P3][]; veikur: boolean }[] = [
  { veikur: false, p: [[7, [2.54, -2.08, 1.46]], [7, [2.7, -2.4, 1.52]], [7, [2.82, -2.74, 1.52]], [8, [2.87, -2.9, 1.58]]] }, { veikur: false, p: [[7, [2.52, -2.08, 1.46]], [7, [2.6, -2.4, 1.54]], [7, [2.65, -2.72, 1.54]], [8, [2.67, -2.9, 1.6]]] },
  { veikur: true, p: [[7, [2.5, -2.08, 1.46]], [7, [2.49, -2.4, 1.54]], [7, [2.47, -2.68, 1.55]], [15, [2.475, -2.9, 1.63]], [16, [2.48, -3.12, 1.82]]] }, { veikur: true, p: [[7, [2.47, -2.08, 1.46]], [7, [2.38, -2.38, 1.5]], [7, [2.31, -2.62, 1.52]], [15, [2.28, -2.82, 1.62]], [16, [2.25, -2.98, 1.74]]] },
]
function Strengur({ s }: { s: (typeof STRENGIR)[number] }) {
  const D = useMemo(() => ({ g: new Slanga(40, 9), m: efni('#d9cba6', { emissiveIntensity: 0.12 }), pt: s.p.map(() => new THREE.Vector3()), v: new THREE.Vector3(), a: 0, f: new THREE.CatmullRomCurve3([], false, 'centripetal') }), [s])
  useFrame((_, dt) => {
    D.a += ((SE.sjuk && s.veikur ? 1 : 0) - D.a) * (1 - Math.exp(-Math.min(dt, 0.05) * 5)); s.p.forEach(([l, p], i) => faera(VO.F, 0, l, p, D.pt[i])); D.f.points = D.pt
    // Strengurinn styttist og tekur beinustu leið þegar fellið dregst saman.
    for (let i = 0; i < 40; i++) { const u = i / 39; D.f.getPoint(u, D.v); D.v.lerp(D.pt[1].clone().lerp(D.pt[D.pt.length - 1], mjuk(0.2, 1, u)), D.a * 0.55 * mjuk(0.2, 0.5, u) * mjuk(1, 0.85, u)); D.v.toArray(D.g.p, i * 3) }
    D.g.uppfaera((u) => 0.03 * (1 - 0.45 * u) * (1 + 0.6 * D.a)); D.m.color.set('#d9cba6').lerp(RAUTT, D.a * 0.45); D.m.emissive.copy(D.m.color)
  })
  return <mesh geometry={D.g.geo} material={D.m} raycast={() => null} frustumCulled={false} />
}
function Meinstjorn({ m }: { m: Mein }) {
  const t = useRef(0), S = useMemo(() => [stada(m.hvild), stada(m.gera), stada(m.sjuk?.[0] ?? m.hvild), stada(m.sjuk?.[1] ?? m.gera)], [m])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); t.current += d; const u = (t.current % 4) / 4, k = u < 0.6 ? mjuk(0.12, 0.42, u) : 1 - mjuk(0.62, 0.92, u), A = SE.sjuk ? S[2] : S[0], B = SE.sjuk ? S[3] : S[1]
    for (let j = 0; j < LENGD; j++) VO.stada[j] = A[j] + (B[j] - A[j]) * k
    VO.hradi = 12; hreinsaVirkni(); if (m.slit) SLIT.value.z += ((SE.sjuk ? 1 : 0) - SLIT.value.z) * (1 - Math.exp(-d * 9))
    if (m.rifa) { RIFI.value.x = NR[m.rifa[0]]; RIFA.value.set(...m.rifa[1], m.rifa[2]); RIFI.value.y += ((SE.sjuk ? 1 : 0) - RIFI.value.y) * (1 - Math.exp(-d * 9)) }
    if (u > 0.1 && u < 0.64) m.togar.forEach(([L, tg]) => L.forEach((v) => { if (!(m.slit && SE.sjuk && v === 'hasin')) virkja(v, 0, tg) }))
  })
  return null
}
export function Meinsena({ i }: { i: number }) {
  const m = MEIN[i]; useLikama(m.synd)
  useEffect(() => () => { SE.sjuk = false }, [])
  return <><Meinstjorn key={m.id} m={m} /><Likami><Golf />{m.blettur && <Blettur key={m.id} b={m.blettur} />}{m.fell && STRENGIR.map((s, j) => <Strengur key={j} s={s} />)}{m.merki.map(([k, t, hl]) => <Vodvamerki key={m.id + k} k={k} texti={t} hl={hl} />)}{m.fell && <Fylgja lidur={7} p={[2.54, -2.5, 1.54]}><Merki position={[0, 0, 0]} texti="Sinafell" hlid={90} flokkur="lina" /></Fylgja>}</Likami></>
}
export { NR }
