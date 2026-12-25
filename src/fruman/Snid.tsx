import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { Agnir, Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import type { Vefjagerd } from '../svid/vefur'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'
import { HLUTAR, type Hluti } from './gogn'

const lerp = THREE.MathUtils.lerp, KJ: P3 = [1.5, 0.95, -0.85], MT: P3 = [-1.35, 2.75, -0.4]
export const LK: P3 = [-3.55, -2.25, -0.25], PX: P3 = [4.75, 0.1, -0.25], PS: P3 = [-4.75, -0.75, -0.15], HV: P3 = [3.85, -2.05, -0.06]
const AMINO = ['#ff8a5c', '#ffd06a', '#7fd0ff', '#ff9ac8', '#a6e07a', '#c6a4ff']
/** Punktur á himnunni og þverill út úr henni. w í gráðum. */
const aHimnu = (w: number, z: number) => { const a = (w * Math.PI) / 180, r = Math.sqrt(1 - (z / 3.7) ** 2); return { p: new THREE.Vector3(6.1 * r * Math.cos(a), 4.8 * r * Math.sin(a), z), n: new THREE.Vector3(Math.cos(a) / 6, Math.sin(a) / 4.7, 0).normalize() } }
export type Ferd = 'er' | 'golgi' | 'ut' | 'himna' | 'leysi'
const LEID: Record<Ferd, P3[]> = {
  er: [[0.55, -2.25, 0.05], [0.1, -1.95, 0.32], [-0.5, -1.6, 0.35], [-0.92, -1.78, 0.2]],
  golgi: [[-0.92, -1.75, 0.42], [-0.84, -2.05, 0.46], [-0.75, -2.35, 0.46], [-0.66, -2.62, 0.46], [-0.55, -2.95, 0.4]],
  ut: [[-0.55, -2.95, 0.3], [-0.5, -3.3, 0.3], [-0.3, -3.9, 0.1], [-0.2, -4.6, -0.04]],
  himna: [[-0.55, -2.95, 0.3], [-1.3, -3.2, 0.35], [-2.5, -3.4, 0.2], [-3.42, -3.82, -0.03]],
  leysi: [[-0.55, -2.95, 0.3], [-1.5, -3.0, 0.4], [-2.5, -2.7, 0.35], [-3.2, -2.35, 0.1]],
}
/** Bóla með próteinum sem fer eina leið aftur og aftur. */
function Bola({ hvert, seinkun = 0, r = 0.17, timi = 5 }: { hvert: Ferd; seinkun?: number; r?: number; timi?: number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(LEID[hvert].map((p) => new THREE.Vector3(...p))), [hvert]), g = useRef<THREE.Group>(null), t = useRef(-seinkun), hud = useGler('#ffd28a', 1.7), p = useMemo(() => new THREE.Vector3(), []), L = useTimi(hvert)
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const u = t.current < 0 ? 0 : (t.current % timi) / timi, m = g.current; if (!m) return
    c.getPointAt(mjuk(0.08, 0.72, u), p); m.position.copy(p); const golgi = hvert === 'golgi'
    m.children[0].scale.setScalar(golgi ? 0.001 : mjuk(0, 0.1, u) * (1 - mjuk(0.72, 0.84, u)) * (1 + 0.04 * Math.sin(t.current * 5)) + 0.001); m.visible = L.current > 0.1 && t.current > 0
  })
  return <>
    <group ref={g}><mesh material={hud} renderOrder={4}><sphereGeometry args={[r, 28, 20]} /></mesh></group>
    <Agnir n={9} litur="#fff" lita={(i, k) => { k.set(AMINO[hvert === 'er' ? 1 : (i * 5) % 6]) }} f={(i, _t, o) => {
      if (t.current < 0) return false; const u = (t.current % timi) / timi, w = i * 2.4 + t.current * 0.8, y = 1 - (2 * i + 1) / 9, q = Math.sqrt(1 - y * y) * r * 0.62, k = mjuk(0.72, 1, u)
      c.getPointAt(mjuk(0.08, 0.72, u), p); o.position.set(p.x + Math.cos(w) * q, p.y + y * r * 0.62, p.z + Math.sin(w) * q); let s = mjuk(0, 0.12, u)
      if (hvert === 'ut') { o.position.x += k * (slembi(i, 1) - 0.5) * 2.2; o.position.y -= k * (0.35 + slembi(i, 2) * 1.1); s *= 1 - mjuk(0.93, 1, u) }
      else if (hvert === 'himna') { const h = aHimnu(228 + i * 1.7, -0.02 - 0.12 * (i % 3)); o.position.lerp(h.p.addScaledVector(h.n, -0.02), k); s *= (1 - mjuk(0.94, 1, u)) * (1 + 0.5 * k) }
      else if (hvert === 'leysi') { o.position.lerp(new THREE.Vector3(LK[0] + (slembi(i, 1) - 0.5) * 0.6, LK[1] + (slembi(i, 2) - 0.5) * 0.6, LK[2] + 0.2), k); s *= 1 - mjuk(0.94, 1, u) }
      else s *= 1 - mjuk(0.8, 0.95, u)
      o.scale.setScalar(s)
    }}><sphereGeometry args={[r * 0.26, 14, 10]} /></Agnir>
  </>
}
/** Hlykkjóttur þráður á ferð eftir leið, til dæmis mRNA út um kjarnagat. */
function Thradur({ leid, litur, n = 3, perl = 16, r = 0.035, hradi = 0.13, bil = 0.014 }: { leid: P3[]; litur: string; n?: number; perl?: number; r?: number; hradi?: number; bil?: number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(leid.map((p) => new THREE.Vector3(...p))).getSpacedPoints(160), [])
  return <Agnir n={n * perl} litur={litur} ljos={0.5} f={(i, t, o) => { const a = Math.floor(i / perl), b = i % perl, u = ((t * hradi + a / n) % 1.25) - b * bil; if (u < 0 || u > 1) return false; const k = u * 160, j = Math.min(159, Math.floor(k)); o.position.copy(c[j]).lerp(c[j + 1], k - j); o.position.x += 0.04 * Math.sin(b * 1.1 + t * 2 + a); o.position.y += 0.04 * Math.cos(b * 0.9 + t * 1.7) + (a - 1) * 0.08; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }}><sphereGeometry args={[r, 10, 8]} /></Agnir>
}
const HM: [P3, number, number][] = [[[4.35, 1.45, -0.65], 1.25, 0.75], [[-4.35, 0.75, -0.7], 1.6, 0.62], [[2.75, 3.25, -0.7], -0.35, 0.72], [[1.75, -3.5, -0.6], 0.1, 0.72], [[4.6, -0.95, -1.5], 0.6, 0.7], [[-2.35, -3.3, -1.1], -0.5, 0.66], [[-3.0, 2.2, -0.75], 0.5, 0.7], [[0.4, 3.75, -1.3], 0.15, 0.66], [[-4.6, -1.5, -1.5], 1.2, 0.6]]
const LS: [P3, number][] = [[LK, 0.46], [[0.65, 3.45, -0.35], 0.3], [[4.85, -1.0, -0.4], 0.27], [[-1.75, -3.75, -0.5], 0.27], [[-2.2, 3.35, -0.6], 0.25]]
const PE: [P3, number][] = [[PX, 0.36], [[2.6, -3.0, -0.35], 0.22], [[-3.95, 1.75, -0.4], 0.24], [[3.7, 2.55, -0.6], 0.22], [[-0.6, 3.1, -1], 0.2]]
const PR: P3[] = [PS, [-3.35, -1.15, -0.4], [0.5, -3.25, -0.4], [-0.35, 2.6, -0.4], [4.0, 0.55, -0.9], [5.15, 0.75, -0.6]]
export const NAFNSTADUR: Record<Hluti, P3> = { himna: [-5.6, -1.6, 0], ortotur: [-5.35, 3.1, -0.3], bifhar: [4.3, 4.6, -0.3], kjarni: [2.75, 1.6, -0.3], kjarnakorn: [1.15, 0.72, -0.2], litni: [2.1, 0.4, -0.3], kornott: [2.6, -1.5, 0], netkorn: [1.55, -2.15, 0.05], slett: [-2.5, 0.8, -0.2], golgi: [-1.5, -2.6, 0.1], hvatberi: [3.95, -2.05, 0.1], leysikorn: [LK[0], LK[1], 0.1], peroxikorn: [PX[0], PX[1], 0.1], proteasom: [PS[0], PS[1], 0.1], geislaskaut: [MT[0], MT[1], 0], grind: [0.4, 2.75, -0.4], umfrymi: [-3.3, -0.35, 0] }
export type Val = Hluti | null
export interface Verk { lota: number; nikotin: boolean; slett: 'afeitrun' | 'fita' | 'kalsium'; grind: 'allt' | 'or' | 'milli' | 'pip'; vinna: boolean }
export const VERK0: Verk = { lota: 0, nikotin: false, slett: 'afeitrun', grind: 'allt', vinna: false }

/** Fruman opin: öll frumulíffæri á sínum stað. */
export function Snid({ valid = null, nofn = [], onVelja, verk = VERK0, ferd, sveima }: { valid?: Val; nofn?: Hluti[]; onVelja?: (id: Hluti) => void; verk?: Verk; ferd?: Ferd; sveima?: boolean }) {
  const g = useNet('fruma'), efni = useRef<{ m: ReturnType<typeof useVef>; a: THREE.Color; b: THREE.Color; id: Hluti[] }[]>([]); efni.current = []
  const E = (id: Hluti | Hluti[], v: Vefjagerd) => { const m = useVef(v), l = useMemo(() => ({ m, a: m.color.clone(), b: (m.userData.u.vB.value as THREE.Color).clone(), id: Array.isArray(id) ? id : [id] }), []); efni.current.push(l); return m }
  const e = {
    himna: E('himna', { a: '#eab08c', b: '#b0645c', tid: 1.6, hryf: 0.03, gljai: 0.35, tvihlida: true }), tota: E('ortotur', { a: '#f4c09a', b: '#c87a68', tid: 4, hryf: 0.01 }), hjupur: E(['kjarni', 'kjarnakorn', 'litni'], { a: '#8f78e0', b: '#4c389c', tid: 3, hryf: 0.012, gljai: 0.6, tvihlida: true }), korn: E(['kjarnakorn', 'kjarni'], { a: '#ff86b8', b: '#a83a78', tid: 6, hryf: 0.03 }), litni: E(['litni', 'kjarni'], { a: '#bfa8ff', b: '#7a58d0', tid: 8, hryf: 0.01 }),
    kornott: E(['kornott', 'netkorn'], { a: '#5f9ee6', b: '#2c5aa0', tid: 2.4, hryf: 0.012, gljai: 0.6, tvihlida: true }), slett: E('slett', { a: '#52ccb6', b: '#1f7a70', tid: 3, hryf: 0.012, gljai: 0.7 }), golgi: E('golgi', { a: '#f4bc4e', b: '#b8692c', tid: 3, hryf: 0.012, gljai: 0.6, tvihlida: true }), hvat: E('hvatberi', { a: '#ee6a58', b: '#9a2c3c', tid: 3, hryf: 0.012, gljai: 0.6 }), hvati: E('hvatberi', { a: '#ffb888', b: '#d8663c', tid: 5, hryf: 0.008, tvihlida: true }), hvatf: E('hvatberi', { a: '#7a2438', b: '#4a1226', tid: 3, hryf: 0.02 }),
    leysi: E('leysikorn', { a: '#9be25e', b: '#4c9030', tid: 5, hryf: 0.02, gljai: 0.7 }), perox: E('peroxikorn', { a: '#5ed2ff', b: '#2470b8', tid: 6, hryf: 0.02, gljai: 0.7 }), prot: E('proteasom', { a: '#ff9ad0', b: '#a84a90', tid: 4, hryf: 0.01 }), deili: E('geislaskaut', { a: '#d8a850', b: '#8a5a24', tid: 6, hryf: 0.01 }), pip: E('grind', { a: '#7fd4ff', b: '#3a80c0', tid: 3, hryf: 0 }), or: E('grind', { a: '#ff8f86', b: '#c04050', tid: 3, hryf: 0 }), milli: E('grind', { a: '#c9a8ff', b: '#7a50c0', tid: 3, hryf: 0 }),
  }
  const nk = useRef(1), nkl = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 5), S = ferd ? (['kornott', 'golgi', ferd === 'himna' ? 'himna' : ferd === 'leysi' ? 'leysikorn' : 'golgi'] as Hluti[]) : null
    for (const l of efni.current) { let b = !valid && !S ? 1 : (S ? l.id.some((x) => S.includes(x)) : l.id.includes(valid!)) ? 1.12 : 0.3; if (valid === 'grind' && verk.grind !== 'allt' && l.id[0] === 'grind' && l.m !== e[verk.grind]) b = 0.16; if (l.m === e.himna && b < 0.5) b = 0.42; const m = l.m; m.userData.k = lerp(m.userData.k ?? 1, b, k); m.color.copy(l.a).multiplyScalar(m.userData.k); (m.userData.u.vB.value as THREE.Color).copy(l.b).multiplyScalar(m.userData.k) }
    nk.current = lerp(nk.current, !valid && !S ? 1 : valid === 'netkorn' || valid === 'kornott' || ferd === 'er' ? 1.1 : 0.3, k)
  })
  const NK = useMemo(() => { const p = g.kornott.attributes.position, n = g.kornott.attributes.normal, u: THREE.Vector3[] = []; for (let i = 0; i < 9000 && u.length < 760; i++) { const j = Math.floor(slembi(i) * p.count), z = p.getZ(j); if (z > -0.02) continue; const v = new THREE.Vector3(p.getX(j) + n.getX(j) * 0.035, p.getY(j) + n.getY(j) * 0.035, z + n.getZ(j) * 0.035); if (u.every((q) => q.distanceToSquared(v) > 0.011)) u.push(v) } for (let i = 0; i < 90; i++) { const w = slembi(i, 5) * 6.28, r = 0.6 + slembi(i, 6) * 0.32, v = new THREE.Vector3(5.6 * r * Math.cos(w), 4.3 * r * Math.sin(w), -0.15 - slembi(i, 7) * 0.8); if (v.distanceTo(new THREE.Vector3(...KJ)) > 2.1) u.push(v) } return u }, [g])
  const BF = useMemo(() => Array.from({ length: 22 }, (_, i) => aHimnu(24 + Math.floor(i / 2) * 3.7 + (i % 2) * 1.8, -0.18 - 0.4 * (i % 2))), [])
  const [yfir, setYfir] = useState<Hluti | null>(null), smell = (id: Hluti) => onVelja && { onClick: (ev: ThreeEvent<MouseEvent>) => { if (ev.delta > 5) return; ev.stopPropagation(); onVelja(id) }, onPointerOver: () => { document.body.style.cursor = 'pointer'; setYfir(id) }, onPointerOut: () => { document.body.style.cursor = ''; setYfir((x) => (x === id ? null : x)) } }
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  const vagg = useRef<THREE.Group>(null); useFrame(({ clock }) => { vagg.current?.children.forEach((m, i) => { const h = m.userData.h as P3; if (h) m.position.set(h[0] + 0.03 * Math.sin(clock.elapsedTime * 0.6 + i), h[1] + 0.03 * Math.cos(clock.elapsedTime * 0.5 + i * 2), h[2]) }) })
  const slog = useMjukt(verk.nikotin ? 0 : 1, 1.2), fas = useRef(0); useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * slog.current })
  const M = ({ n, m, id }: { n: string; m: THREE.Material; id: Hluti }) => <mesh geometry={g[n]} material={m} {...smell(id)} />
  return (
    <group>
      {M({ n: 'himna', m: e.himna, id: 'himna' })}{M({ n: 'ortotur', m: e.tota, id: 'ortotur' })}{M({ n: 'hjupur', m: e.hjupur, id: 'kjarni' })}{M({ n: 'kjarnakorn', m: e.korn, id: 'kjarnakorn' })}{M({ n: 'litni', m: e.litni, id: 'litni' })}{M({ n: 'kornott', m: e.kornott, id: 'kornott' })}{M({ n: 'slett', m: e.slett, id: 'slett' })}{M({ n: 'golgi', m: e.golgi, id: 'golgi' })}{M({ n: 'orpiplur', m: e.pip, id: 'grind' })}{M({ n: 'orthraedir', m: e.or, id: 'grind' })}{M({ n: 'millithraedir', m: e.milli, id: 'grind' })}
      <group position={HV} rotation={[0, 0, 0.42]} scale={0.95} {...smell('hvatberi')}><mesh geometry={g.hvat_ytri} material={e.hvat} /><mesh geometry={g.hvat_innri} material={e.hvati} /><mesh geometry={g.hvat_fylli} material={e.hvatf} /></group>
      <group ref={vagg}>
        {HM.map(([p, r, s], i) => <mesh key={`h${i}`} userData={{ h: p }} position={p} rotation={[0.2, 0.3 * (i % 3), r]} scale={s} geometry={g.hvat_heill} material={e.hvat} {...smell('hvatberi')} />)}
        {LS.map(([p, r], i) => <mesh key={`l${i}`} userData={{ h: p }} position={p} visible={!(i === 0 && valid === 'leysikorn')} material={e.leysi} {...smell('leysikorn')}><sphereGeometry args={[r, 32, 24]} /></mesh>)}
        {PE.map(([p, r], i) => <mesh key={`p${i}`} userData={{ h: p }} position={p} visible={!(i === 0 && valid === 'peroxikorn')} material={e.perox} {...smell('peroxikorn')}><icosahedronGeometry args={[r, 5]} /></mesh>)}
        {PR.map((p, i) => <mesh key={`r${i}`} userData={{ h: p }} position={p} rotation={i === 0 ? [0.25, 0, 0] : [i, i * 2, 0.4]} scale={i === 0 ? 0.42 : 0.24} geometry={g.proteasom} material={e.prot} {...smell('proteasom')} />)}
      </group>
      <group position={MT} {...smell('geislaskaut')}><mesh geometry={g.deilikorn} material={e.deili} scale={0.62} rotation={[0.3, 0.9, 0.2]} position={[-0.1, 0.12, 0]} /><mesh geometry={g.deilikorn} material={e.deili} scale={0.62} rotation={[0.1, -0.2, 1.5]} position={[0.28, -0.2, 0.02]} /><mesh><sphereGeometry args={[0.5, 12, 10]} /><meshBasicMaterial visible={false} /></mesh></group>
      <Agnir n={NK.length} litur="#fff" lita={(i, c) => { c.copy(nkl.set(i % 7 === 0 ? '#ffb84a' : '#ffd986')).multiplyScalar(i >= 0 ? nk.current : 1) }} f={(i, _t, o) => { o.position.copy(NK[i]) }}><sphereGeometry args={[0.043, 8, 6]} /></Agnir>
      {/* bifhár: hvert er röð hylkja sem svignar í bylgju */}
      <Agnir n={BF.length * 12} litur="#fff" lita={(_, c) => { c.set('#f4c8a4').multiplyScalar(!valid && !ferd ? 1 : valid === 'bifhar' ? 1.1 : 0.32) }} f={(i, _t, o) => {
        const a = Math.floor(i / 12), b = i % 12, { p, n } = BF[a], f = fas.current * 5 - a * 0.42, s0 = Math.sin(f), slag = (s0 > 0 ? s0 ** 0.7 : -((-s0) ** 1.4)) * 0.85 * (0.25 + 0.75 * slog.current) + (1 - slog.current) * 0.5
        let x = 0, y = 0, w = 0; for (let j = 0; j <= b; j++) { w = slag * (j / 11) ** (s0 > 0 ? 0.8 : 1.6) * 1.2; x += Math.sin(w) * 0.088; y += Math.cos(w) * 0.088 }
        o.position.set(p.x + n.x * y + n.y * x, p.y + n.y * y - n.x * x, p.z); o.rotation.z = Math.atan2(-(n.x * Math.cos(w) + n.y * Math.sin(w)), n.y * Math.cos(w) - n.x * Math.sin(w)); o.scale.set(1 - b * 0.045, 1, 1 - b * 0.045)
      }}><capsuleGeometry args={[0.058, 0.1, 5, 10]} /></Agnir>
      <mesh visible={false} position={[4.55, 3.7, -0.35]} rotation={[0, 0, -0.78]} {...smell('bifhar')}><boxGeometry args={[3.8, 1.2, 0.8]} /></mesh>
      {!ferd && (!valid || valid === 'golgi') && <>{(['er', 'ut', 'himna', 'leysi'] as Ferd[]).map((f, i) => <Bola key={f} hvert={f} seinkun={i * 1.3} timi={6} />)}</>}
      {ferd && <Bola key={ferd} hvert={ferd} timi={ferd === 'golgi' ? 5 : 4.4} r={0.2} />}{ferd && ferd !== 'golgi' && <Bola key={ferd + 2} hvert={ferd} seinkun={2.2} timi={4.4} r={0.2} />}
      {sveima && yfir && <Merki key={yfir} position={NAFNSTADUR[yfir]} hlid={50} texti={HLUTAR.find((x) => x.id === yfir)!.n} flokkur="lina fremst" />}
      <Atridi valid={valid} verk={verk} g={g} ferd={ferd} hvat={e.hvat} fas={fas} slog={slog} />
      {nofn.length > 2 ? <Nofn listi={nofn.map((id) => ({ id, p: NAFNSTADUR[id], texti: HLUTAR.find((x) => x.id === id)!.n }))} onSmell={onVelja && ((id) => onVelja(id as Hluti))} bil={31} jadar={22} /> : nofn.map((id) => <Merki key={id} position={NAFNSTADUR[id]} hlid={50} texti={HLUTAR.find((x) => x.id === id)!.n} flokkur="lina fremst" />)}
    </group>
  )
}
/** Það sem gerist þegar frumuhluti er valinn. */
function Atridi({ valid, verk, g, ferd, hvat, fas, slog }: { valid: Val; verk: Verk; g: Record<string, THREE.BufferGeometry>; ferd?: Ferd; hvat: THREE.Material; fas: { current: number }; slog: { current: number } }) {
  const t = useTimi(`${valid}${verk.lota}${verk.slett}`), hylki = useGler('#c8ffa0', 1.6), blar = useGler('#8fe0ff', 1.5), poki = useGler('#ffe6c0', 1.5), gam = useRef<THREE.Group>(null), pok = useRef<THREE.Mesh>(null), vinna = useMjukt(verk.vinna ? 1 : 0, 1.5), ryk = useMemo(() => new Float32Array(26), [])
  useFrame(() => { // sjálfsát: gamall hvatberi fer í poka og rennur saman við leysikornið
    const m = gam.current, p = pok.current; if (!m || !p) return; const T = t.current, a = mjuk(0.3, 2.4, T), b = mjuk(2.8, 4.2, T), c = mjuk(4.4, 6.6, T)
    m.position.set(lerp(-1.95, LK[0] + 1.05, a) + (LK[0] - LK[0] - 1.05) * b, lerp(-1.25, LK[1] + 0.25, a) - 0.25 * b, lerp(0.35, 0.1, a)); m.rotation.set(0, 0, 0.5 + a * 0.8 + c); m.scale.setScalar(0.34 * (1 - c) + 0.0001); p.position.copy(m.position); p.scale.setScalar(Math.max(0.0001, mjuk(1.4, 2.6, T) * (1 - mjuk(3.7, 4.3, T))))
  })
  const M = (x: P3, s: string, h = 40, ord?: string) => <Merki position={x} hlid={h} texti={s} ord={ord} flokkur="lina" />
  if (ferd === 'er') return <><Agnir n={6 * 9} litur="#fff" lita={(i, c) => { c.set(AMINO[(i * 5) % 6]) }} f={(i, T, o) => { const a = Math.floor(i / 9), b = i % 9, s = ([[0.35, -2.05], [0.75, -2.32], [1.2, -2.15], [1.65, -1.95], [0.95, -1.75], [1.5, -1.62]] as const)[a], u = (T * 0.3 + a * 0.37) % 1; if (b / 9 > u * 1.3) return false; const k = u * 9 - b; o.position.set(s[0] + 0.05 * Math.sin(b * 1.3 + T), s[1] - k * 0.032 + 0.02 * Math.cos(b + T), 0.09 + 0.02 * Math.sin(b)); o.scale.setScalar(Math.min(1, (1 - u) * 9)) }}><sphereGeometry args={[0.042, 12, 9]} /></Agnir>{M([1.2, -2.15, 0.1], 'Nýtt prótein', 60)}{M([-0.2, -1.75, 0.35], 'Flutningsbóla', -50)}</>
  if (ferd === 'golgi') return <>{M([-0.95, -1.75, 0.1], 'Kemur inn', -60)}{M([-0.5, -2.95, 0.2], 'Fer út', 60)}</>
  if (ferd) return ferd === 'ut' ? M([0.1, -5, 0], 'Utan frumu', 40) : ferd === 'himna' ? M([-3.5, -3.95, 0], 'Himnuprótein', -40) : M([LK[0], LK[1] + 0.4, 0.1], 'Leysikorn', -40)
  switch (valid) {
    case 'kjarni': return <><Thradur litur="#ff9a4a" leid={[[1.7, 0.5, 0.02], [0.9, 1.3, 0.08], [0.15, 1.85, 0.05], [-0.7, 2.1, 0.15], [-1.6, 1.95, 0.25]]} />{M([-0.4, 2.05, 0.15], 'mRNA', -50)}{M([0.12, 1.8, 0], 'Kjarnagat', 90)}</>
    case 'litni': return <Thradur litur="#ff9a4a" leid={[[2.2, 0.2, 0.05], [1.8, 1.0, 0.1], [0.9, 1.7, 0.1], [0.15, 1.95, 0.05], [-0.7, 2.2, 0.15]]} n={2} />
    case 'kjarnakorn': return <><Agnir n={26} litur="#fff" lita={(i, c) => { c.set(i % 2 ? '#ffd986' : '#ffb84a') }} f={(i, T, o) => { const u = (T * 0.09 + slembi(i)) % 1, a = 2.5 + (slembi(i, 1) - 0.5) * 0.3, r = lerp(0.1, 2.5, u); o.position.set(1.1 + (Math.cos(a) * r) + 0.05 * Math.sin(T * 2 + i), 0.72 + Math.sin(a) * r * 0.75 + 0.05 * Math.cos(T * 2 + i), 0.08); o.scale.setScalar((i % 2 ? 1 : 0.72) * Math.min(1, u * 10, (1 - u) * 10)) }}><sphereGeometry args={[0.07, 12, 9]} /></Agnir>{M([-0.3, 1.75, 0.1], 'Hlutar netkorna á leið út', -40)}</>
    case 'slett': return <><Agnir n={70} litur="#fff" lita={(i, c) => { const u = (t.current * 0.16 + slembi(i)) % 1; c.set(verk.slett === 'fita' ? '#ffe07a' : verk.slett === 'kalsium' ? '#eafcff' : u < 0.5 ? '#ff5a5a' : '#9be0c0') }} f={(i, T, o) => {
      const u = (t.current * 0.16 + slembi(i)) % 1, x = -3.3 + slembi(i, 1) * 2.2, y = -0.6 + slembi(i, 2) * 2
      if (verk.slett === 'afeitrun') { const k = mjuk(0, 0.5, u), q = mjuk(0.5, 1, u); o.position.set(lerp(-4.6, x, k) + q * 1.2, y + (1 - k) * (slembi(i, 3) - 0.5) * 2 - q * 0.6, 0.15 + 0.1 * Math.sin(T + i)); o.scale.setScalar((u < 0.5 ? 1 : 0.65) * Math.min(1, u * 10, (1 - u) * 6)) }
      else if (verk.slett === 'fita') { o.position.set(x + mjuk(0.3, 1, u) * (slembi(i, 4) - 0.5) * 2, y + mjuk(0.3, 1, u) * (slembi(i, 5) - 0.2) * 1.6, 0.1 + 0.25 * u); o.scale.setScalar(1.3 * Math.min(1, u * 5, (1 - u) * 6)) }
      else { const los = mjuk(0.4, 1.4, t.current % 5) * (1 - mjuk(3.2, 4.6, t.current % 5)); o.position.set(x + los * (slembi(i, 4) - 0.5) * 3.4, y + los * (slembi(i, 5) - 0.5) * 3, 0.02 + 0.5 * los + 0.02 * Math.sin(T * 3 + i)); o.scale.setScalar(0.8) }
    }}><sphereGeometry args={[0.05, 12, 9]} /></Agnir></>
    case 'hvatberi': return <group position={HV} rotation={[0, 0, 0.42]}><Agnir n={60} litur="#fff" lita={(i, c) => { c.set(i % 3 === 0 ? '#7fd0ff' : '#ffe24a').multiplyScalar(i % 3 ? 1.15 : 1) }} f={(i, T, o, dt) => { void dt; const u = (T * (0.12 + 0.2 * vinna.current) + slembi(i)) % 1, a = slembi(i, 1) * 6.28; if (slembi(i, 6) > 0.45 + 0.55 * vinna.current) return false; const inn = i % 3 === 0, r = inn ? lerp(1.7, 0.2, u) : lerp(0.15, 1.7, u); o.position.set(Math.cos(a) * r * 1.15 + (slembi(i, 2) - 0.5) * 0.9, Math.sin(a) * r * 0.75, 0.1 + 0.12 * Math.sin(u * 3.1)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><icosahedronGeometry args={[0.055, 1]} /></Agnir>{M([-0.35, 0.02, 0.1], 'Kambar', -60)}{M([0.32, -0.3, 0.05], 'Kvika', 50, 'Kvika hvatberans')}{M([0.6, 0.5, 0], 'Ytri himna', 40)}</group>
    case 'leysikorn': return <>
      <mesh position={LK} material={hylki} renderOrder={4}><sphereGeometry args={[0.56, 40, 28]} /></mesh>
      <Agnir n={34} litur="#a8ec62" ljos={0.3} f={(i, T, o) => { const r = 0.42 * Math.cbrt(slembi(i)), a = slembi(i, 1) * 6.28 + T * 0.3, y = 2 * slembi(i, 2) - 1, q = Math.sqrt(1 - y * y), s = mjuk(4, 4.6, t.current) * (1 - mjuk(6.2, 7, t.current)) * 0.55; o.position.set(LK[0] + Math.cos(a) * q * r * (1 - s), LK[1] + y * r * (1 - s), LK[2] + Math.sin(a) * q * r + 0.1) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir>
      {verk.lota > 0 && <><group ref={gam}><mesh geometry={g.hvat_heill} material={hvat} /></group><mesh ref={pok} material={poki} renderOrder={5}><sphereGeometry args={[0.52, 32, 24]} /></mesh>
        <Agnir n={40} litur="#fff" lita={(i, c) => { c.set(AMINO[i % 6]) }} f={(i, _T, o) => { const u = (t.current - 5 - slembi(i) * 1.6) / 3.4; if (u < 0 || u > 1) return false; const a = slembi(i, 1) * 6.28; o.position.set(LK[0] + Math.cos(a) * u * 2.4, LK[1] + Math.sin(a) * u * 1.9 + 0.1, 0.2); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 4)) }}><sphereGeometry args={[0.04, 10, 8]} /></Agnir></>}
      {M([LK[0] + 0.3, LK[1] - 0.2, 0.2], 'Meltingarensím', 60)}</>
    case 'peroxikorn': return <><mesh position={PX} material={blar} renderOrder={4}><sphereGeometry args={[0.44, 36, 26]} /></mesh><mesh position={PX}><icosahedronGeometry args={[0.16, 0]} /><meshPhysicalMaterial color="#5ed2ff" emissive="#2a80c0" emissiveIntensity={0.5} roughness={0.3} flatShading /></mesh>
      <Agnir n={36} litur="#fff" lita={(i, c) => { const u = (fas.current * 0.0 + t.current * 0.2 + slembi(i)) % 1; c.set(u < 0.3 ? '#d8c070' : u < 0.6 ? '#ff5a4a' : i % 3 ? '#6ac0ff' : '#ffffff') }} f={(i, _T, o) => { const u = (t.current * 0.2 + slembi(i)) % 1, a = slembi(i, 1) * 6.28, r = u < 0.3 ? lerp(1.5, 0.3, u / 0.3) : u < 0.6 ? 0.3 : lerp(0.3, 1.5, (u - 0.6) / 0.4), b = a + (u > 0.3 ? 0.9 * Math.min(1, (u - 0.3) / 0.3) : 0); o.position.set(PX[0] + Math.cos(b) * r, PX[1] + Math.sin(b) * r, PX[2] + 0.42); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir></>
    case 'proteasom': return <><Agnir n={22} litur="#fff" lita={(i, c) => { c.set(AMINO[(i * 5) % 6]) }} f={(i, T, o) => { const u = ((T * 0.16) % 1) * 1.6 - i * 0.026; if (u < 0) { o.position.set(PS[0] + 0.16 * Math.sin(i * 0.9), PS[1] + 0.45 - u * 1.6, 0.05); return } const k = mjuk(0.25, 1, u); if (u < 0.25) { o.position.set(PS[0], PS[1] + 0.45 - u * 3.6, -0.15); return } const h = Math.floor(i / 3); o.position.set(PS[0] + (slembi(h, 1) - 0.4) * 1.8 * k + (i % 3) * 0.07, PS[1] - 0.45 - k * (0.3 + slembi(h, 2) * 0.8), 0.05); o.scale.setScalar(1 - mjuk(0.75, 1, u)) }}><sphereGeometry args={[0.045, 12, 9]} /></Agnir>{M([PS[0], PS[1] + 0.62, 0.05], 'Gallað prótein', 50)}{M([PS[0] + 0.3, PS[1] - 0.6, 0.05], 'Stuttir bútar', 50)}</>
    case 'geislaskaut': return <>{M([MT[0] - 0.2, MT[1] + 0.2, 0.1], 'Deilikorn', -50)}<Agnir n={90} litur="#ffd88a" ljos={0.3} gegn={0.5} f={(i, T, o) => { const y = 2 * slembi(i) - 1, a = slembi(i, 1) * 6.28 + T * 0.1, r = (0.35 + 0.3 * slembi(i, 2)), q = Math.sqrt(1 - y * y); o.position.set(MT[0] + Math.cos(a) * q * r, MT[1] + y * r, MT[2] + Math.sin(a) * q * r) }}><sphereGeometry args={[0.025, 8, 6]} /></Agnir></>
    case 'grind': return <>{(verk.grind === 'allt' || verk.grind === 'pip') && <><Fljot leid={[MT, [-0.4, 0.2, 0.25], [-0.4, -2, 0.4], [0.2, -4, -0.2]]} n={7} litur="#ffd28a" r={0.09} hradi={0.09} dreif={0.05} magn={() => 1} /><Fljot leid={[MT, [-3, 1.6, 0.1], [-5.2, 0.4, -0.3]]} n={5} litur="#ffd28a" r={0.09} hradi={0.12} dreif={0.05} magn={() => 1} /></>}</>
    case 'bifhar': return <><Agnir n={26} litur="#fff" lita={(i, c) => { c.set(i % 3 ? '#b8a888' : '#d8f0a0') }} f={(i, T, o, dt) => { ryk[i] += dt * slog.current * (0.09 + 0.02 * slembi(i)); const u = (slembi(i) + ryk[i]) % 1, h = aHimnu(lerp(72, 14, u), -0.35 + (slembi(i, 2) - 0.5) * 0.7); o.position.copy(h.p).addScaledVector(h.n, 1.12 + 0.3 * slembi(i, 1) + 0.03 * Math.sin(T * 2 + i) - 0.12 * (1 - slog.current)); o.rotation.set(T * 0.4 + i, i, 0); o.scale.setScalar((0.7 + 0.7 * slembi(i, 3)) * Math.min(1, u * 9, (1 - u) * 9)) }}><dodecahedronGeometry args={[0.075, 0]} /></Agnir>{M([4.0, 5.1, -0.2], 'Slím og ryk', 40)}</>
    case 'ortotur': return <Agnir n={60} litur="#8ae06a" ljos={0.4} f={(i, T, o) => { const u = (T * 0.14 + slembi(i)) % 1, h = aHimnu(118 + slembi(i, 1) * 58, -0.25 - 0.4 * slembi(i, 2)); o.position.copy(h.p).addScaledVector(h.n, lerp(1.7, -0.7, u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir>
    case 'umfrymi': return <Agnir n={320} litur="#fff" lita={(i, c) => { c.set(['#6ac0ff', '#6ac0ff', '#6ac0ff', '#ffd06a', '#ff9ac8', '#a6e07a'][i % 6]) }} f={(i, T, o) => { const w = slembi(i) * 6.28, r = 0.93 * Math.sqrt(slembi(i, 1)); o.position.set(5.6 * r * Math.cos(w) + 0.15 * Math.sin(T * 0.7 + i), 4.3 * r * Math.sin(w) + 0.15 * Math.cos(T * 0.6 + i * 2), 0.05 - slembi(i, 2) * 0.8); if (Math.hypot(o.position.x - KJ[0], o.position.y - KJ[1]) < 1.75) return false }}><sphereGeometry args={[0.045, 10, 8]} /></Agnir>
    case 'netkorn': return <><Agnir n={7 * 10} litur="#fff" lita={(i, c) => { c.set(AMINO[(i * 5) % 6]) }} f={(i, T, o) => { const a = Math.floor(i / 10), b = i % 10, s = ([[0.6, -2.42], [1.15, -2.35], [1.75, -2.1], [2.2, -1.9], [0.75, -1.85], [1.3, -1.8], [1.9, -1.55]] as const)[a], u = (T * 0.22 + a * 0.31) % 1; if (b / 10 > u * 1.3) return false; const k = u * 10 - b; o.position.set(s[0] + k * 0.03 + 0.04 * Math.sin(b * 1.3 + T), s[1] + k * 0.03 + 0.02 * Math.cos(b * 2 + T), 0.1 + 0.03 * Math.sin(b)); o.scale.setScalar(Math.min(1, (1 - u) * 9)) }}><sphereGeometry args={[0.036, 12, 9]} /></Agnir></>
    default: return null
  }
}
