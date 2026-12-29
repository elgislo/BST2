import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { GOLF, HEITI, LENGD, NR, stada, type Vodvi } from './likan'
import { Fylgja, Likami, VO, Vodvamerki, deyfa, hreinsaVirkni, sya, virkja } from './Likami'
import { Taugaleid } from './Taugar'
import type { Atridi } from './leidir'
import { HREYFINGAR, fasiGangs, type Hreyfing } from './hreyfingar'

/** Hreyfingin sem er í gangi: númer, bilun (−1 er engin), tími og hvort hún líður sjálf. Hún stoppar við `stopp` ef það er sett. */
export const HR = { i: 0, bil: -1, t: 0, gengur: true, fela: false, bil2: null as [number, number] | null, stopp: null as number | null }
/** Vöðvarnir sem hreyfingin notar í einhverjum fasa. */
export const notadir = (h: Hreyfing) => new Set<Vodvi>([...h.fasar.flatMap((f) => f.togar.flatMap((t) => t[0])), ...h.bilanir.flatMap((b) => b.burt)])
const bil = new Float32Array(LENGD)
function setja(h: Hreyfing) {
  const B = HR.bil >= 0 ? h.bilanir[HR.bil] : null, lyk = B?.lyk ?? h.lyk, n = lyk.length; let i = 0; while (i < n - 2 && lyk[i + 1].t <= HR.t) i++
  const a = lyk[i], b = lyk[i + 1], u = Math.min(1, Math.max(0, (HR.t - a.t) / (b.t - a.t))), k = h.jafnt ? u : mjuk(0, 1, u)
  for (let j = 0; j < LENGD; j++) bil[j] = a.s[j] + (b.s[j] - a.s[j]) * k
  VO.stada.set(bil); return a.f
}
/** Rekur tímann áfram, stillir líkamann og kveikir á vöðvunum sem vinna. */
export function Spilari({ onFasi, sledi }: { onFasi: (f: number) => void; sledi: RefObject<HTMLInputElement | null> }) {
  const sidast = useRef(-1)
  useFrame((_, dt0) => {
    const h = HREYFINGAR[HR.i], B = HR.bil >= 0 ? h.bilanir[HR.bil] : null, lyk = B?.lyk ?? h.lyk, enda = lyk[lyk.length - 1].t
    if (HR.gengur) { const adur = HR.t; HR.t += Math.min(dt0, 0.05); if (HR.bil2) { if (HR.t >= HR.bil2[1] || HR.t < HR.bil2[0]) HR.t = HR.bil2[0] } else if (HR.stopp !== null && adur < HR.stopp && HR.t >= HR.stopp) { HR.t = HR.stopp; HR.gengur = false } else if (HR.t >= enda) HR.t %= enda }
    if (sledi.current && document.activeElement !== sledi.current) sledi.current.value = String((HR.t / enda) * 100)
    VO.hradi = 22; const f = setja(h); hreinsaVirkni()
    const kveikja = (fasi: number, adeins?: 0 | 1) => h.fasar[fasi]?.togar.forEach(([L, t, hl]) => L.forEach((k) => {
      for (const s of [0, 1] as const) { if (hl === 'v' && s === 1 && adeins === undefined) continue; if (hl === 'h' && s === 0) continue; if (adeins !== undefined && s !== adeins) continue; if (B?.burt.includes(k) && (!B.hlid || B.hlid === 'b' || s === 0)) continue; virkja(k, s, t) }
    }))
    if (h.ganga) { const u = HR.t / enda; kveikja(fasiGangs(u), 0); kveikja(fasiGangs(u + 0.5), 1) } else kveikja(f)
    if (B?.breyta) { hreinsaVirkni(); const upp = f === 0 && HR.t < enda * 0.45; for (const s of [0, 1] as const) { virkja('hryggrettir', s, upp ? 's' : 'l', 1); for (const k of ['tvihofdi_langi', 'halfsin', 'halfhimna'] as Vodvi[]) virkja(k, s, upp ? 's' : 'l', 0.7) } }
    if (HR.fela) for (const s of [0, 1]) VO.virkni[s].fill(0)
    if (sidast.current !== f) { sidast.current = f; onFasi(f) }
  })
  return null
}
const nota = new THREE.MeshStandardMaterial({ color: '#4a4358', roughness: 0.75 }), ljost = new THREE.MeshStandardMaterial({ color: '#cfc4b4', roughness: 0.5, side: THREE.DoubleSide }), tre = new THREE.MeshStandardMaterial({ color: '#7a4f2f', roughness: 0.7 }), stal = new THREE.MeshStandardMaterial({ color: '#8d93a0', roughness: 0.3, metalness: 0.75 })
/** Hlutirnir sem hreyfingin snýst um. */
function Hlutur({ g }: { g: NonNullable<Hreyfing['hlutur']> }) {
  const r = useRef<THREE.Group>(null)
  useFrame(() => {
    const o = r.current; if (!o) return
    if (g === 'kassi') { const v = VO.F[0][7], w = VO.F[1][7], a = new THREE.Vector3(2.55, -3.1, 1.75).applyMatrix4(v), b = new THREE.Vector3(-2.55, -3.1, 1.75).applyMatrix4(w); a.add(b).multiplyScalar(0.5); o.position.set(0, Math.max(GOLF + 1.25, a.y - 0.2), a.z + 0.3) }
    if (g === 'hurd') { const p = new THREE.Vector3(2.6, -3.0, 1.55).applyMatrix4(VO.F[0][7]); o.position.set(1.4, -1.9, Math.max(4.6, p.z + 0.25)) }
  })
  if (g === 'stoll') return <group position={[0, 0, -3.5]}><mesh material={tre} position={[0, -7.72, 0]}><boxGeometry args={[4.6, 0.35, 4]} /></mesh><mesh material={tre} position={[0, -4.4, -2]} rotation={[-0.09, 0, 0]}><boxGeometry args={[4.6, 3, 0.25]} /></mesh>{[[-2, -1.7], [2, -1.7], [-2, 1.7], [2, 1.7]].map(([x, z], i) => <mesh key={i} material={tre} position={[x, z < 0 ? -7 : -9.3, z < 0 ? z - 0.15 : z]}><boxGeometry args={[0.28, z < 0 ? 7.4 : 2.9, 0.28]} /></mesh>)}</group>
  if (g === 'hurd') return <group ref={r}><mesh material={tre} position={[0, 0, 0.25]}><boxGeometry args={[7.4, 17.4, 0.4]} /></mesh>{[4, -3.6].map((y) => <mesh key={y} material={nota} position={[0, y, 0.03]}><boxGeometry args={[5.2, 5.6, 0.06]} /></mesh>)}</group>
  if (g === 'kassi') return <group ref={r}><mesh material={tre}><boxGeometry args={[4.4, 2.5, 3]} /></mesh><mesh material={ljost} position={[0, 0, 1.51]}><boxGeometry args={[4.42, 0.35, 0.02]} /></mesh></group>
  if (g === 'bolli') return <Fylgja lidur={7} p={[2.62, -2.95, 1.95]}><group rotation={[0.15, 0, 1.62]}><mesh material={ljost}><cylinderGeometry args={[0.42, 0.36, 1.05, 28, 1, true]} /></mesh><mesh material={ljost} position={[0, -0.5, 0]}><cylinderGeometry args={[0.36, 0.36, 0.05, 28]} /></mesh></group></Fylgja>
  if (g === 'skrufa') return <Fylgja lidur={7} p={[2.62, -2.92, 1.8]}><group rotation={[0, 0, 1.45]}><mesh material={nota}><cylinderGeometry args={[0.17, 0.15, 1.2, 16]} /></mesh><mesh material={stal} position={[0, 1.4, 0]}><cylinderGeometry args={[0.07, 0.07, 1.6, 10]} /></mesh></group></Fylgja>
  return <Fylgja lidur={7} p={[2.62, -2.92, 1.8]}><group rotation={[0, 0, 1.5]}><mesh material={nota}><cylinderGeometry args={[0.17, 0.17, 1.7, 16]} /></mesh></group></Fylgja>
}
function Golf() { const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#2b2036', transparent: true, opacity: 0.75, depthWrite: false }), []); return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF - 0.03, 0]} material={m} raycast={() => null}><circleGeometry args={[6.4, 64]} /></mesh> }

export function Hreyfisena({ i, bilun, onFasi, sledi, merki }: { i: number; bilun: number; onFasi: (f: number) => void; sledi: RefObject<HTMLInputElement | null>; merki: [Vodvi, 0 | 1, string, number][] }) {
  const h = HREYFINGAR[i]
  useEffect(() => { HR.i = i; HR.bil = bilun; HR.t = 0; VO.valinn = -1; VO.fest = null; VO.anda = 0; const n = notadir(h), B = bilun >= 0 ? h.bilanir[bilun] : null, ut = new Set(B?.burt ?? []); if (B?.breyta) (['tvihofdi_langi', 'halfsin', 'halfhimna'] as Vodvi[]).forEach((k) => n.add(k)); sya((k) => (n.has(k) ? 1 : 0)); deyfa((k) => (ut.has(k) ? 1 : 0)) }, [i, bilun, h])
  return <><Spilari key={i} onFasi={onFasi} sledi={sledi} /><Likami><Golf />{h.hlutur && !(h.hlutur === 'bolli' && bilun >= 0) && <Hlutur key={h.id} g={h.hlutur} />}{merki.map(([k, s, t, hl]) => <Vodvamerki key={k + s} k={k} hlid={s} texti={t} hl={hl} />)}</Likami></>
}
/** Hvíld, hreyfing og aftur hvíld. Þegar taugin er klippt reynir líkaminn áfram en fer í lömuðu stöðuna. */
function Atridastjorn({ a, slitin }: { a: Atridi; slitin: boolean }) {
  const t = useRef(0), S = useMemo(() => [stada(a.hvild), stada(a.gera), stada(a.lama ?? a.gera)], [a])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05) * (a.hradi ?? 1); const u = (t.current % 4.4) / 4.4, k = u < 0.12 ? 0 : u < 0.42 ? mjuk(0.12, 0.42, u) : 1, g = u < 0.62 ? k : 1 - mjuk(0.62, 0.94, u), M = slitin ? S[2] : S[1]
    for (let j = 0; j < LENGD; j++) VO.stada[j] = S[0][j] + (M[j] - S[0][j]) * g
    VO.hradi = 14; VO.anda = a.anda ? a.anda[0] + (a.anda[1] - a.anda[0]) * g : 0; hreinsaVirkni()
    const vinna = u > 0.1 && u < 0.62
    if (!slitin && vinna) a.togar.forEach(([L, tg, hl]) => L.forEach((v) => { for (const s of [0, 1] as const) if (hl === 'b' || (hl === 'v') === (s === 0)) virkja(v, s, tg === 's' && u > 0.44 ? 'k' : tg) }))
    if (a.id === 'djup' && u > 0.66) for (const v of ['skavodvi_ytri', 'langi_kvid'] as Vodvi[]) for (const s of [0, 1] as const) virkja(v, s, 's')
  })
  return null
}
export function Atridasena({ a, slitin, merki }: { a: Atridi; slitin: boolean; merki: [Vodvi, 0 | 1, string, number][] }) {
  useEffect(() => { VO.valinn = -1; VO.fest = null; const n = new Set(a.synd); sya((k) => (n.has(k) ? 1 : 0)) }, [a])
  useEffect(() => { deyfa((k) => (slitin && a.togar.some((x) => x[0].includes(k)) ? 0.75 : 0)) }, [a, slitin])
  return <><Atridastjorn key={a.id} a={a} slitin={slitin} /><Likami><Golf />{a.greinar && <Taugaleid key={a.id} greinar={a.greinar} slitin={slitin} />}{merki.map(([k, s, t, hl]) => <Vodvamerki key={k + s} k={k} hlid={s} texti={t} hl={hl} />)}</Likami></>
}
const KYRR = stada({ v: { oz: 14, velta: 6, fi: 10, kj: 14, olnb: 8 }, h: { oz: 14, velta: 6, fi: 10, kj: 14, olnb: 8 } })
/** Líkaminn stendur kyrr og vöðvunum er flett af honum. */
export function Skodun({ merki, children }: { merki: Vodvi | null; children?: ReactNode }) {
  useEffect(() => { VO.stada.set(KYRR); VO.hradi = 8; VO.anda = 0; hreinsaVirkni(); return () => { VO.valinn = -1; VO.fest = null } }, [])
  return <Likami><Golf />{merki && <Vodvamerki k={merki} texti={merkiNafn(merki)} hl={70} />}{children}</Likami>
}
/** Leikurinn: einn fasi í lykkju, ljóminn falinn þar til svarað er. */
export function Leiksena({ i, bil, synt, onSmella }: { i: number; bil: [number, number]; synt: boolean; onSmella: (k: Vodvi, hlid: 0 | 1) => void }) {
  const sledi = useRef<HTMLInputElement>(null)
  useEffect(() => { HR.i = i; HR.bil = -1; HR.bil2 = bil; HR.t = bil[0]; HR.gengur = true; VO.valinn = -1; VO.fest = null; VO.anda = 0; sya(() => 1); return () => { HR.bil2 = null; HR.fela = false } }, [i, bil])
  useEffect(() => { HR.fela = !synt; const n = notadir(HREYFINGAR[i]); deyfa((k) => (synt && !n.has(k) ? 0.7 : 0)) }, [synt, i])
  useEffect(() => { const f = (k: Vodvi | null, s: 0 | 1) => { if (k) onSmella(k, s) }; VO.smella = f; return () => { if (VO.smella === f) VO.smella = null } }, [onSmella])
  const h = HREYFINGAR[i]
  return <><Spilari key={i} onFasi={() => {}} sledi={sledi} /><Likami><Golf />{h.hlutur && <Hlutur key={h.id} g={h.hlutur} />}</Likami></>
}
let nofn: Record<string, string> = {}
export const setjaNofn = (n: Record<string, string>) => { nofn = n }
const merkiNafn = (k: Vodvi) => nofn[k] ?? k
export { HEITI, NR }
