/** Litningar fyrir heilkenni sem verða til þegar fjöldi þeirra breytist: allt settið og skiptingin þegar kynfrumur verða til. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../sjukdomar/Senur'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

export const useSima = () => useThree((q) => q.size.width < q.size.height)
type P3 = [number, number, number]
/** Lengd í milljónum basapara og staða þráðhaftsins ofan frá. Sæti 22 er X og 23 er Y. */
const LENGD = [248, 242, 198, 190, 182, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51, 156, 57]
const HAFT = [0.5, 0.39, 0.46, 0.26, 0.27, 0.36, 0.38, 0.31, 0.35, 0.3, 0.4, 0.27, 0.16, 0.17, 0.19, 0.41, 0.3, 0.22, 0.44, 0.44, 0.26, 0.29, 0.39, 0.22]
/** Staur með mitti við þráðhaftið og rendum eins og á lituðum litningi. nr er 1 til 22, 23 fyrir X og 24 fyrir Y. */
export function litningsnet(nr: number, skali = 0.0053) {
  const h = LENGD[nr - 1] * skali, r = 0.038 + 0.05 * Math.min(1, h), m = h * (1 - HAFT[nr - 1]), n = 160, pr: THREE.Vector2[] = []
  for (let i = 0; i <= n; i++) { const y = (i / n) * h, e = Math.min(y, h - y), endi = e < r ? Math.sqrt(Math.max(0, 1 - (1 - e / r) ** 2)) : 1; pr.push(new THREE.Vector2(Math.max(0.0001, r * endi * (1 - 0.48 * Math.exp(-(((y - m) / (r * 0.6)) ** 2)))), y - h / 2)) }
  const g = new THREE.LatheGeometry(pr, 22), p = g.attributes.position, c = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) { const b = Math.floor((p.getY(i) + h / 2) / (r * 0.75)), k = 0.5 + 0.6 * slembi(b, nr); c.fill(k, i * 3, i * 3 + 3) }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g
}
export const useLitning = (nr: number) => useMemo(() => litningsnet(nr), [nr])
export const litur = (nr: number) => (nr === 23 ? '#ff8ac0' : nr === 24 ? '#6fc4f0' : '#' + new THREE.Color().setHSL((nr * 0.381966) % 1, 0.45, 0.62).getHexString())
/** Skærari litur á parið sem skiptir máli. */
export const skaer = (nr: number) => (nr === 21 ? '#ffa62e' : nr === 14 ? '#4fb0ff' : litur(nr))
/** auka: litningar umfram parið. vantar: litningar sem vantar. par: hvaða par er dregið fram. hluti: 'flutt' festir langa arm nr. 21 á litning 14, 'blanda' lætur aukalitninginn koma og fara. */
export interface Sett { par: number; kyn: number[]; auka?: number; hluti?: 'flutt' | 'blanda'; /** Sæti í kyn sem kemur og fer. */ blikk?: number; /** Sæti í kyn þar sem stutta arminn vantar. */ styttur?: number; /** Daufur skuggi þar sem kynlitning vantar. */ skuggi?: boolean; merki: string; undir: string }
const RADIR = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 0]], BRED = [1.62, 1.16, 1.34, 1.6], RY = [2.35, 0.95, -0.35, -1.45]
const STADIR = RADIR.flatMap((r, i) => r.map((nr, j) => ({ nr, p: [(j - (r.length - 1) / 2) * BRED[i], RY[i], 0] as P3 })))
function Litn({ nr, p, ljomi, gegn, fell = 0, styttur = false }: { nr: number; p: P3; ljomi: boolean; gegn?: () => number; fell?: number; styttur?: boolean }) {
  const heill = useLitning(nr), g = useMemo(() => { if (!styttur) return heill; const q = heill.clone(), a = q.attributes.position, m = LENGD[nr - 1] * 0.0053 * (0.5 - HAFT[nr - 1]); for (let i = 0; i < a.count; i++) if (a.getY(i) > m) a.setY(i, m + (a.getY(i) - m) * 0.12); q.computeVertexNormals(); return q }, [heill, styttur, nr]), ref = useRef<THREE.Mesh>(null), t = useRef(0), e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur(nr), vertexColors: true, roughness: 0.42, clearcoat: 0.5, envMapIntensity: 0.4, transparent: true }), [nr]), k = useMjukt(ljomi ? 1 : 0, 3)
  const bjart = useMemo(() => new THREE.Color(ljomi ? skaer(nr) : litur(nr)), [nr, ljomi]), dimm = useMemo(() => new THREE.Color(litur(nr)).lerp(new THREE.Color('#4a3f58'), 0.72), [nr])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); e.color.copy(dimm).lerp(bjart, k.current); e.emissive.copy(bjart); e.emissiveIntensity = 0.1 * k.current
    const m = ref.current; if (!m) return; const u = fell ? THREE.MathUtils.smoothstep(t.current, 0.5, 1.9) : 1
    m.position.set(p[0] + (1 - u) * 3.2, p[1] + (1 - u) * 2.2, p[2] + 0.35 * k.current); m.rotation.set(0, 0.35 * Math.sin(t.current * 0.8 + nr), (1 - u) * 2.4); m.scale.setScalar(1 + 0.28 * k.current); e.opacity = u * (gegn ? gegn() : 1); e.depthWrite = e.opacity > 0.6
  })
  return <mesh ref={ref} geometry={g} material={e} raycast={() => null} />
}
/** Allt litningasettið í röðum. Parið sem skiptir máli lýsir. */
export function Settid({ s }: { s: Sett }) {
  const sima = useSima(), t = useRef(0), q = STADIR.find((x) => x.nr === (s.par > 22 ? 0 : s.par))!.p, kyn = STADIR.find((x) => x.nr === 0)!.p, q14 = STADIR.find((x) => x.nr === 14)!.p, bil = 0.17, valid = (nr: number) => nr === s.par || (s.hluti === 'flutt' && nr === 14)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) })
  const kynval = s.par > 22
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, -0.1, 0]} scale={sima ? 0.46 : 0.98}>
    {STADIR.filter((x) => x.nr).map(({ nr, p }) => <group key={nr}>{[-1, 1].map((h) => <Litn key={h} nr={nr} p={[p[0] + h * bil, p[1], 0]} ljomi={valid(nr)} />)}
      {!sima && !valid(nr) && <Merki position={[p[0], p[1] - LENGD[nr - 1] * 0.00265 - 0.13, 0]} texti={String(nr)} flokkur="daufur litnr" />}</group>)}
    {s.kyn.map((nr, i) => <Litn key={`k${i}-${nr}`} nr={nr} p={[kyn[0] + (i - (s.skuggi ? 0.5 : (s.kyn.length - 1) / 2)) * bil * (kynval ? 2.6 : 2), kyn[1] + 0.12, 0]} ljomi={kynval} fell={kynval && i === 2 ? 1 : 0} styttur={s.styttur === i} gegn={s.blikk === i ? () => 0.5 + 0.5 * Math.sin(t.current * 1.6) : undefined} />)}
    {s.skuggi && <mesh position={[kyn[0] + bil * 1.3, kyn[1] + 0.12, 0]} scale={1.28} raycast={() => null}><capsuleGeometry args={[0.08, 0.66, 8, 20]} /><meshBasicMaterial color="#ff8ac0" transparent opacity={0.16} depthWrite={false} /></mesh>}
    {s.auka && s.hluti !== 'flutt' && <Litn key={s.hluti ?? 'auka'} nr={s.auka} p={[q[0] + bil * 3.3, q[1], 0]} ljomi fell={1} gegn={s.hluti === 'blanda' ? () => 0.5 + 0.5 * Math.sin(t.current * 1.6) : undefined} />}
    {s.hluti === 'flutt' && <Litn key="flutt" nr={21} p={[q14[0] + bil * 1.0, q14[1] + 0.44, 0]} ljomi fell={1} />}
    <Merki key={s.merki} position={[(s.hluti === 'flutt' ? q14 : kynval ? kyn : q)[0] + 0.1, (s.hluti === 'flutt' ? q14[1] - 0.6 : (kynval ? kyn[1] + 0.85 : q[1] - 0.42)), 0.5]} texti={s.merki} flokkur="fremst" />
    <Merki position={[sima ? 0 : -2.6, RY[3] - (sima ? 1.25 : 0.62), 0.3]} texti={s.undir} flokkur="daufur" />
  </group>
}

/* ---------- Skiptingin ---------- */
const HIMNA = '#c9a8e0'
/** Hvaða litningsþræðir lenda í hverri kynfrumu. Þræðir 0 og 1 eru úr öðrum litningnum og 2 og 3 úr hinum. Röðin er uppi vinstra megin, niðri vinstra megin, uppi hægra megin, niðri hægra megin. */
const LEIDIR = [[0, 1, 2, 3], [0, 1, 0, 1], [0, 0, 2, 3]], TEL = ['Ekkert', '1 eintak', '2 eintök']
/** v = 0: rétt skipting. v = 1: parið fylgist að í fyrri skiptingu. v = 2: afritin fylgjast að í seinni. nr og nr2 eru litningarnir tveir. */
export function Skipting({ v, nr, nr2 = nr, lota = 11 }: { v: number; nr: number; nr2?: number; lota?: number }) {
  const sima = useSima(), t = useRef(0), sidast = useRef(v), fr = useRef<(THREE.Mesh | null)[]>([]), th = useRef<(THREE.Mesh | null)[]>([]), mk = useRef<(THREE.Group | null)[]>([]), g1 = useLitning(nr), g2 = useLitning(nr2)
  const leid = LEIDIR[v], tal = [0, 1, 2, 3].map((k) => leid.filter((x) => x === k).length), k1 = 2.4 / Math.max(0.62, LENGD[nr - 1] * 0.0125)
  const e = useMemo(() => [new THREE.MeshPhysicalMaterial({ color: HIMNA, transparent: true, opacity: 0.16, roughness: 0.2, clearcoat: 0.8, depthWrite: false }), ...[nr === nr2 ? (nr === 23 ? '#b48cf5' : '#5fb8ff') : litur(nr), skaer(nr2)].map((c) => new THREE.MeshPhysicalMaterial({ color: c, vertexColors: true, emissive: c, emissiveIntensity: 0.12, roughness: 0.4, clearcoat: 0.5 }))], [nr, nr2])
  const S = (a: number, b: number) => THREE.MathUtils.smoothstep(t.current % lota, a, b)
  const midja = (k: number, o: THREE.Vector3) => { const a = S(1.6, 3.4), b = S(4.4, 6); return o.set((k < 2 ? -1 : 1) * 1.75 * a, (k % 2 ? -1 : 1) * 1.28 * b, 0) }
  const w = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    if (sidast.current !== v) { sidast.current = v; t.current = 0 } t.current += Math.min(dt, 0.05)
    const a = S(1.6, 3.4), b = S(4.4, 6), R = 1.95 - 0.4 * a - 0.42 * b
    fr.current.forEach((m, k) => { if (!m) return; m.visible = k === 0 || (k === 2 && a > 0.01) || (k % 2 === 1 && b > 0.01); if (k === 3) m.visible = b > 0.01; midja(k, m.position); m.scale.setScalar(R) })
    th.current.forEach((m, i) => {
      if (!m) return; const k = leid[i], h = i < 2 ? -1 : 1, s = i % 2 ? 1 : -1, felagar = leid.map((x, j) => (x === k ? j : -1)).filter((j) => j >= 0), saeti = felagar.indexOf(i) - (felagar.length - 1) / 2
      midja(k, w); const byrjun = 0.42 * h * (1 - a) + (1 - b) * a * (v === 1 ? 0.36 * h : 0) + s * 0.13 * (1 - b) + b * saeti * 0.46
      m.position.set(w.x + byrjun, w.y + 0.05 * Math.sin(t.current * 2 + i), 0.15); m.rotation.z = s * 0.16 * (1 - b); m.scale.setScalar(k1 * (1 - 0.3 * b))
    })
    mk.current.forEach((m) => { if (m) m.visible = b > 0.95 })
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.44 : 0.92}>
    {[0, 1, 2, 3].map((k) => <mesh key={k} ref={(m) => { fr.current[k] = m }} material={e[0]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /></mesh>)}
    {[0, 1, 2, 3].map((i) => <mesh key={i} ref={(m) => { th.current[i] = m }} geometry={i < 2 ? g1 : g2} material={e[i < 2 ? 1 : 2]} raycast={() => null} />)}
    {tal.map((n, k) => <group key={`${v}${k}`} ref={(m) => { mk.current[k] = m }}><Merki position={[(k < 2 ? -1 : 1) * 1.75, (k % 2 ? -1 : 1) * 1.28 + (k % 2 ? -0.98 : 1.02), 0.3]} texti={TEL[n]} flokkur={n === 1 ? 'daufur' : 'fremst'} /></group>)}
  </group>
}
