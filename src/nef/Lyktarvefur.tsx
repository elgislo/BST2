import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rennsliefni, ror } from '../lifur/efni'
import { useMjukt, useVef, type P3 } from '../sjukdomar/Senur'
import { Eintok } from '../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Likon'

export type Lykt = 'a' | 'b' | 'c' | null
/** Fjórar gerðir lyktarnema og hve vel hver lykt passar við þær. Dæmi, ekki mælingar. */
export const GERDIR = ['#ffb24a', '#4fb4ff', '#6fe08a', '#d08cff'], MYNSTUR: Record<'a' | 'b' | 'c', number[]> = { a: [1, 0, 0.75, 0], b: [0.7, 1, 0, 0], c: [0, 0.55, 0.8, 1] }
export type Skemmd = 'stifla' | 'veira' | 'slit' | null
export interface Bod { t: number; taug: number; skynjun: number }
export const nyBod = (): Bod => ({ t: 0, taug: 0, skynjun: 0 })
const N = 16, TEG = Array.from({ length: N }, (_, i) => (i * 7 + Math.floor(i / 4)) % 4), NX = (i: number) => -4.95 + i * 0.66, SOMA = (i: number) => -0.75 + 0.75 * slembi(i, 41)
const GOT = [-4.2, -1.4, 1.4, 4.2], GX = [-4.05, -1.35, 1.35, 4.05], GY = 3.55, Z = 0.35, HNUD = -2.18
export const LODRETT = { slim: -3.2, yfirbord: -2.25, grunnur: 0.75, bein: [1.35, 2.05] as [number, number], klumba: 2.5 }
const got = (x: number) => GOT.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a))
const taugleid = (i: number): P3[] => { const x = NX(i), g = got(x), d = (slembi(i, 42) - 0.5) * 0.3, e = (slembi(i, 43) - 0.5) * 0.16; return [[x, HNUD, Z], [x + 0.04, -1.4, Z], [x, SOMA(i), Z], [x + 0.02, 0.5, Z], [x + (g - x) * 0.55, 1.05, Z + e], [g + d, 1.4, Z - 0.02 + e], [g + d, 2.05, Z - 0.02 + e], [g + (GX[TEG[i]] - g) * 0.45, 2.62 + 0.18 * slembi(i, 44), Z + e], [GX[TEG[i]] + d * 0.8, GY - 0.35, Z + e * 0.6], [GX[TEG[i]] + d, GY + 0.1, Z]] }
const beinplata = () => { const h = LODRETT.bein, s = new THREE.Shape(), b = 6.1; s.moveTo(-b, h[0]); s.lineTo(b, h[0]); s.lineTo(b, h[1]); s.lineTo(-b, h[1]); return { plata: GOT.concat(b + 0.3).map((x, i) => { const a = i ? GOT[i - 1] + 0.3 : -b, c = i < GOT.length ? x - 0.3 : b, g = new RoundedBoxGeometry(c - a, h[1] - h[0], 2.7, 5, 0.16); g.translate((a + c) / 2, (h[0] + h[1]) / 2, -1.05); return g }) } }
/** Slímhúðin efst í nefinu, beinið með götunum og lyktarklumban fyrir ofan. Bifhárin hanga niður í slímið. */
export function Lyktarvefur({ lykt, skemmd = null, B, nofn = true }: { lykt: Lykt; skemmd?: Skemmd; B: RefObject<Bod>; nofn?: boolean }) {
  const rett = useVef({ a: '#dba79a', b: '#a86a62', tid: 1.5, hryf: 0.012, gljai: 0.5 }), sod = useVef({ a: '#e2a3a0', b: '#b06a70', tid: 1.4, hryf: 0.01, gljai: 0.6 }), bein = useVef({ a: '#e6d8ba', b: '#b09a72', tid: 2.4, hryf: 0.03, blodrur: 0.5, btid: 6, gljai: 0.2 }), klumba = useVef({ a: '#dcb4a4', b: '#a87f7c', tid: 1, hryf: 0.02, gljai: 0.5 }), grunn = useVef({ a: '#c27a86', b: '#8a4a5c', tid: 2, hryf: 0.012 }), kj = useVef({ a: '#8a5a90', b: '#54305c', tid: 5, hryf: 0.02 }), kirtill = useVef({ a: '#dcbc70', b: '#a8843c', tid: 3, hryf: 0.02, blodrur: 0.5, btid: 6 }), gulur = useVef({ a: '#f2dfa0', b: '#c0a058', tid: 3, hryf: 0.01 })
  const veik = useMjukt(skemmd === 'veira' ? 1 : 0, 1.6), slit = useMjukt(skemmd === 'slit' ? 1 : 0, 2), stifl = useMjukt(skemmd === 'stifla' ? 1 : 0, 1.6), v = useMemo(() => new Float32Array(N), []), F = useRef(0)
  const g = useMemo(() => {
    const beinid = beinplata(), kula = new THREE.SphereGeometry(1, 30, 22), sul = new RoundedBoxGeometry(0.6, 2.75, 0.6, 5, 0.12), P = sul.attributes.position
    for (let i = 0; i < P.count; i++) { const k = 0.62 + 0.38 * mjuk(0.9, -0.9, P.getY(i)); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k) } sul.computeVertexNormals()
    const taug = Array.from({ length: N }, (_, i) => ror(taugleid(i), 0.045, 200, 12))
    const har = mergeGeometries(Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * 6.283, r = 0.25 + 0.3 * slembi(k, 5), s = slembi(k, 6); return ror([[0, 0, 0], [Math.cos(a) * r * 0.5, -0.14, Math.sin(a) * r * 0.4], [Math.cos(a + 0.4) * r, -0.35 - 0.12 * s, Math.sin(a + 0.4) * r * 0.6], [Math.cos(a + 0.7) * r * 1.35, -0.55 - 0.25 * s, Math.sin(a + 0.7) * r * 0.7]], 0.018, 26, 7) }))!
    const mit = GX.map((x) => mergeGeometries([ror([[x, GY + 0.15, Z], [x + 0.03, GY + 0.6, Z], [x + 0.06, 4.75, Z]], 0.06, 40, 10), ror([[x + 0.06, 4.75, Z], [x + 0.3, 5.15, Z], [x + 1.3, 5.42, Z - 0.02], [6.2, 5.5 + 0.03 * x, Z - 0.05], [7.6, 5.62 + 0.03 * x, Z - 0.1]], 0.05, 90, 10)])!)
    const box = (h: number, y: number, z: number, b = 12.1, d = 2.6, r = 0.18) => { const k = new RoundedBoxGeometry(b, h, d, 6, r); k.translate(0, y, z); return k }
    const gang = ror([[3, 1, Z - 0.1], [3.05, 0, Z - 0.05], [3, -1.2, Z - 0.05], [3, -2.22, Z - 0.05]], 0.07, 40, 12)
    return { ...beinid, kula, sul, taug, har, mit, band: box(0.55, 1.03, -1.12), slim: box(1, -2.7, -0.7, 12.2, 2.9, 0.3), kl: box(3.6, 4.3, -1.35, 12.1, 2.7, 0.55), gang, himna: box(0.08, 0.78, -0.9, 12.05, 2.2, 0.03) }
  }, [])
  const me = useMemo(() => TEG.map((t) => rennsliefni({ a: GERDIR[t], b: '#4a2c3a', tid: 5, hryf: 0.004, gljai: 0.6 }, GERDIR[t], 1.6)), []), ml = useMemo(() => GERDIR.map((c) => rennsliefni({ a: c, b: '#4a2c3a', tid: 5, hryf: 0.004, gljai: 0.6 }, c, 1.6)), [])
  const mg = useMemo(() => GERDIR.map((c) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.05, roughness: 0.35, clearcoat: 0.7, transparent: true, opacity: 0.8 })), []), slimm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe0a8', transparent: true, opacity: 0.22, roughness: 0.12, clearcoat: 1, depthWrite: false }), []), ups = useRef<(THREE.Group | null)[]>([]), hs = useRef<(THREE.Mesh | null)[]>([])
  const grar = useMemo(() => new THREE.Color('#75686c'), []), hl = useMemo(() => new THREE.Color(), []), sterk = (t: number) => (lykt && !skemmd ? MYNSTUR[lykt][t] : 0)
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), b = B.current!; F.current += dt
    const naer = lykt && !skemmd ? 1 : 0; b.t = naer ? b.t + dt : 0; const adl = 0.5 + 0.5 * Math.exp(-b.t * 2); b.taug += (naer * adl - b.taug) * Math.min(1, dt0 * 6); b.skynjun += (naer * adl * 2 * Math.exp(-b.t / 16) * Math.min(1, b.t * 3) / 1.6 - b.skynjun) * Math.min(1, dt0 * 6)
    for (let i = 0; i < N; i++) { const t = TEG[i], s = sterk(t); v[i] += (s * adl - v[i]) * Math.min(1, dt0 * 4); const m = me[i], u = m.userData.r; u.rM.value = 1.9 * v[i] + 0.06; u.rT.value += dt * (0.35 + 1.5 * v[i]); hl.set(GERDIR[t]).lerp(grar, 0.8 * (1 - Math.min(1, v[i] * 3))); hl.lerp(grar, 0.7 * Math.max(slit.current, 0)); m.color.copy(hl) }
    for (let k = 0; k < 4; k++) { const s = sterk(k) * (0.55 + 0.45 * adl), m = ml[k], u = m.userData.r; u.rM.value += (1.7 * s - u.rM.value) * Math.min(1, dt0 * 4); u.rT.value += dt * (0.3 + 1.4 * s); m.color.set(GERDIR[k]).lerp(grar, 0.86 * (1 - Math.min(1, s * 2.6))); mg[k].emissiveIntensity += (0.03 + 0.9 * s - mg[k].emissiveIntensity) * Math.min(1, dt0 * 4); mg[k].color.copy(m.color) }
    ups.current.forEach((q) => { if (q) q.position.x = 0.75 * slit.current }); hs.current.forEach((h, i) => { if (h) { const k = 1 - 0.85 * veik.current; h.scale.set(k, k * (1 + 0.05 * Math.sin(F.current * 1.6 + i)), k); h.rotation.z = 0.09 * Math.sin(F.current * 1.1 + i * 1.7) } })
    rett.color.set('#dba79a').lerp(grar, 0.75 * veik.current); slimm.opacity = 0.22 + 0.35 * stifl.current })
  const NB = 22, virk = useMemo(() => (lykt ? Array.from({ length: N }, (_, i) => i).filter((i) => MYNSTUR[lykt][TEG[i]] > 0) : []), [lykt])
  return <group>
    <mesh geometry={g.kl} material={klumba} raycast={() => null} />{g.plata.map((p, i) => <mesh key={i} geometry={p} material={bein} raycast={() => null} />)}<mesh geometry={g.band} material={sod} raycast={() => null} /><mesh geometry={g.himna} material={gulur} raycast={() => null} />
    {/* Stoðfrumur í þremur röðum og grunnfrumur efst */}
    <Eintok n={57} geo={g.sul} efni={rett} f={(i, o) => { const r = Math.floor(i / 19); o.position.set(-5.76 + (i % 19) * 0.64 + (r % 2) * 0.1, -0.88 + 0.06 * slembi(i, 2) - 0.5 * veik.current * (slembi(i, 3) > 0.45 ? 1 : 0), -0.3 - r * 0.62); o.rotation.z = 0.14 * veik.current * (slembi(i, 4) - 0.5) }} />
    <Eintok n={19} geo={g.kula} efni={kj} kyrr f={(i, o) => { o.position.set(-5.76 + i * 0.64, -1.35 + 0.35 * slembi(i, 7), 0); o.scale.set(0.13, 0.2, 0.06) }} />
    <Eintok n={26} geo={g.kula} efni={grunn} kyrr f={(i, o) => { o.position.set(-5.8 + i * 0.465, 0.58, 0.05); o.scale.set(0.2, 0.15, 0.2) }} />
    <Eintok n={9} geo={g.kula} efni={kirtill} f={(i, o, t) => { const a = i * 2.4, r = i ? 0.2 : 0; o.position.set(3 + Math.cos(a) * r, 1.03 + Math.sin(a) * r * 0.6, 0.18); o.scale.setScalar(0.14 * (1 + 0.05 * Math.sin(t * 2 + i))) }} /><mesh geometry={g.gang} material={kirtill} raycast={() => null} />
    {/* Lyktarnemar. Neðan við beinið og ofan við það eru tveir hlutar svo þræðirnir geti slitnað. */}
    {g.taug.map((q, i) => <Sima key={i} geo={q} efni={me[i]} slit={slit} />)}
    <Eintok n={N} geo={g.kula} efni={gulur} f={(i, o) => { o.position.set(NX(i), SOMA(i), Z); o.scale.set(0.17, 0.27, 0.15) }} /><Agnir n={N} litur="#fff" ljos={0} lita={(i, c) => { c.set(GERDIR[TEG[i]]).lerp(grar, 0.72 * (1 - Math.min(1, v[i] * 3))) }} f={(i, _t, o) => { o.position.set(NX(i), SOMA(i), Z + 0.02); o.scale.set(0.185, 0.29, 0.165) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={N} litur="#fff" ljos={0} lita={(i, c) => { c.set(GERDIR[TEG[i]]).lerp(grar, 0.72 * (1 - Math.min(1, v[i] * 3))) }} f={(i, _t, o) => { o.position.set(NX(i), HNUD, Z); o.scale.setScalar(0.1 * (1 - 0.5 * veik.current)) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    {TEG.map((_, i) => <mesh key={i} ref={(e) => { hs.current[i] = e }} geometry={g.har} material={me[i]} position={[NX(i), HNUD - 0.05, Z]} rotation={[0, i * 1.3, 0]} raycast={() => null} />)}
    <group ref={(e) => { ups.current[0] = e }}>{GX.map((x, k) => <group key={k}><mesh geometry={g.kula} material={mg[k]} position={[x, GY, 0.12]} scale={[0.62, 0.5, 0.5]} raycast={() => null} renderOrder={2} /><mesh geometry={g.mit[k]} material={ml[k]} raycast={() => null} /><mesh geometry={g.kula} material={ml[k]} position={[x + 0.06, 4.72, Z]} scale={[0.24, 0.2, 0.16]} raycast={() => null} /></group>)}</group>
    <mesh geometry={g.slim} material={slimm} renderOrder={4} raycast={() => null} />
    {/* Sameindirnar berast með loftinu, leysast upp í slíminu og setjast á þá nema sem passa */}
    {lykt && <Agnir key={lykt} n={NB * 3} litur={LITUR[lykt]} ljos={0.7} f={(i, t, o) => { const u = (slembi(i, 51) + t * 0.13) % 1, k = virk[Math.floor(slembi(i, 52) * virk.length)], x0 = -5.5 + 11 * slembi(i, 53), a = mjuk(0, 0.4, u), b = mjuk(0.4, 0.62, u), stopp = skemmd === 'stifla'
      const yl = -5.9 + 2.55 * a, tx = NX(k) + 0.5 * (slembi(i, 54) - 0.5), ty = HNUD - 0.25 - 0.3 * slembi(i, 55); if (stopp) { o.position.set(x0 + 2.5 * u, -5.9 + 1.2 * a + 0.1 * Math.sin(t + i), 0.5 * slembi(i, 56)); } else o.position.set(x0 + (tx - x0) * b + (1 - b) * 0.3 * Math.sin(t * 1.5 + i), yl + (ty - yl) * b, 0.55 - 0.1 * b); o.rotation.set(t + i, i * 2, t * 0.7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (1 + 0.15 * b * Math.sin(t * 9 + i))) }}>{lykt === 'a' ? <octahedronGeometry args={[0.115, 0]} /> : lykt === 'b' ? <torusGeometry args={[0.085, 0.036, 10, 22]} /> : <tetrahedronGeometry args={[0.13, 0]} />}</Agnir>}
    {skemmd === 'stifla' && <group>{[[-3.6, 1.5], [-0.4, 1.7], [3, 1.6]].map(([x, r], i) => <mesh key={i} geometry={g.kula} material={sod} position={[x, -3.9 - 0.2 * i % 0.3, -0.7]} scale={[r * 1.25, 0.72, 1]} raycast={() => null} />)}</group>}
    {nofn && <><Merki position={[-5.2, -2.85, 0.7]} hlid={MJO ? 0 : -90} texti="Slím" flokkur="lina" /><Merki position={[GX[1] - 0.45, GY + 0.1, 0.5]} hlid={-140} texti="Glomerulus" flokkur="lina" /><Merki position={[5.6, 1.7, 0.35]} hlid={20} texti="Cribriform plate" flokkur="lina" />
      {!MJO && <><Merki position={[NX(15), SOMA(15), 0.6]} hlid={25} texti="Lyktarnemi" flokkur="lina fremst" /><Merki position={[-3.75, -1.75, 0.45]} hlid={-62} texti="Stoðfruma" flokkur="lina" /><Merki position={[-5.75, 0.58, 0.3]} hlid={110} texti="Grunnfruma" flokkur="lina" /><Merki position={[5.1, 4.75, 0.2]} texti="Til heilans" flokkur="daufur" /></>}<Merki position={[-4.6, 5.55, 0.2]} texti="Lyktarklumba" flokkur="daufur" /></>}
  </group>
}
export const LITUR = { a: '#ff7a8a', b: '#ffe27a', c: '#8af0ff' }
/** Taugaþráður. Þegar hann slitnar sést aðeins hlutinn neðan við beinið og stubbur ofan við það. */
function Sima({ geo, efni, slit }: { geo: THREE.BufferGeometry; efni: THREE.Material; slit: RefObject<number> }) {
  /** Fyrsti hringurinn sem er kominn upp í gatið. Þar slitnar þráðurinn. */
  const [n, m] = useMemo(() => { const p = geo.attributes.position; let k = 0; while (k < 200 && p.getY(k * 13) < 1.6) k++; return [geo.index!.count, k * 72] }, [geo])
  useFrame(() => geo.setDrawRange(0, slit.current! > 0.1 ? m : n))
  return <mesh geometry={geo} material={efni} raycast={() => null} frustumCulled={false} />
}
