import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Atfruma, Augu, Bein, Bfruma, Blekor, Bros, Andlit, Fig, Hjalparhond, Hl, Hnifarmur, Hostarkirtill, KEILA, Krona, KUBBUR, KULA, Letur, LIT, LJOS, Lykill, Motefnahetja, Motefni, Likfruma, Minnisfruma, Plasmafruma, Synifruma, Tfruma, toon, Veira, type Dsvip, type Svip, type Teg } from './form'

/** Staða sögunnar, uppfærð í hverjum ramma: skref, tími í skrefinu og tími frá því ýtt var á hnappinn (-1 ef ekki). */
/** film er bíóferðin og n hækkar í hvert sinn sem myndavélin á að byrja á nýju skoti. */
export const T = { k: 0, t: 0, a: -1, an: false, film: true, n: 0 }
/** Bíóferðin er inni í æðinni í skrefi 6. */
export const iAed = () => T.film && T.k === 6 && T.t >= 3.2 && T.t < 9
/** Dýpt sem sést aðeins í bíóferðinni. */
const Z = (z: number) => (T.film && T.k ? z : 0)
export function Taktur() { useFrame((_, dt) => { const d = Math.min(dt, 0.1); T.t += d; if (T.a >= 0) T.a += d }); return null }
/** Stöð sem er ekki virk sýnir lokastöðuna, eins og teikningin. */
const tt = (k: number) => (T.k === k ? T.t : 99)
const aa = (k: number) => (T.k === k ? T.a : 99)
const L = (a: number, b: number, u: number) => a + (b - a) * u
/** Skoppar inn: fer aðeins yfir 1 og sest svo. */
const inn = (t: number, fra: number, l = 0.5) => { const u = Math.min(1, Math.max(0, (t - fra) / l)); return u <= 0 ? 0.0001 : Math.max(0.0001, 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2) }
function Birt({ k, fra, vagg = 0.05, st = 1, children, ...r }: { k: number; fra: number; vagg?: number; st?: number; children: ReactNode } & ThreeElements['group']) {
  return <group {...r}><Fig f={(g, s) => { const u = inn(tt(k), fra); g.scale.setScalar(u * st); g.visible = u > 0.01; g.rotation.z = Math.sin(s * 2 + fra * 3) * vagg; g.position.y = Math.sin(s * 2.3 + fra * 5) * vagg }}>{children}</Fig></group>
}
/** Í síma eru merkin stærri miðað við myndina og þurfa meira pláss. */
export const SMATT = () => innerWidth <= 760
/** Í bíóferðinni á síma er sviðunum raðað á hæðina. Yfirlitið og teikningin halda gömlu röðinni. */
const M = () => T.film && T.k > 0 && SMATT()
type P3 = [number, number, number]
/** Hópur sem stendur á p, en á m í síma. */
const Stad = ({ p, m, children }: { p: P3; m: P3; children: ReactNode }) => <Fig f={(g) => { g.position.set(...(M() ? m : p)) }}>{children}</Fig>
/** Talblaðra (tal) eða merki (x) sem sést aðeins á réttum tíma í virkri stöð. */
function Tal({ k, x, fra = 0, til = 1e9, a, p, m = p, fl = 'tal' }: { /** Staður í síma. */ m?: P3; k: number; x: string; fra?: number; til?: number; a?: boolean; p: [number, number, number]; fl?: string }) {
  return <Fig f={(g) => { const t = a ? T.a : T.t; g.visible = T.k === k && t >= fra && t < til && T.t >= 0 && !iAed(); if (M()) g.position.set(m[0] - p[0], m[1] - p[1], m[2] - p[2]); else g.position.set(0, 0, 0) }}><Merki position={p} texti={x} flokkur={fl} /></Fig>
}
type S = { virk: boolean }
/** Velur svip eftir tíma: listi af [byrjar, svipur]. */
const eftir = (t: number, l: [number, Svip][]): Svip => { let v = l[0][1]; for (const [f, s] of l) if (t >= f) v = s; return v }

// 1. Beinmergurinn
const UR: [number, number, number, string][] = [[0, 0.7, 0, 'B'], [1.35, 1.6, 1, 'B'], [-0.9, 0.9, 2, 'B'], [-0.35, 0.1, 0, 'T'], [0.75, 1.2, 1, 'T']]
const BLIT: [string, Teg][] = [[LIT.raud, 'V'], [LIT.bla, 'O'], [LIT.lime, 'U']]
export function Mergur({ virk }: S) {
  return <><Bein />
    {UR.map(([x, y, n, g], i) => <Fig key={i} f={(o, s) => {
      const u = mjuk(0.5 + i * 0.45, 2 + i * 0.45, tt(1)), erT = g === 'T', s1 = M(), X = s1 ? (erT ? -2 : 1.75) : erT ? -3.3 - n * 0.2 : 2.8 + n * 0.55, Y = s1 ? (erT ? -0.9 - n * 1.3 : 0.2 - n * 1.35) : erT ? -0.6 - n * 1.4 : 1.6 - n * 1.6
      o.position.set(L(x, X, u), L(y, Y, u) + Math.sin(u * 3.14) * 0.9 + Math.sin(s * 2 + i) * 0.05, L(0.8, 1.1 + Z(erT ? 1.6 - n * 1.2 : n * 0.9), u)); o.scale.setScalar(L(0.12, 0.52, u))
    }}>{g === 'T' ? <Tfruma g="ung" krona={false} /> : <Bfruma c={BLIT[n][0]} teg={BLIT[n][1]} />}</Fig>)}
    {virk && <><Tal k={1} x="Rauður beinmergur" fl="x" p={[0.3, -2, 1]} m={[-1.7, 2.6, 0]} /><Tal k={1} x="Ungar T-frumur" fl="x" fra={2.4} p={[-3.3, -2.9, 0]} m={[-2, -3.2, 0]} /><Tal k={1} x="B-frumur" fl="x" fra={2.4} p={[3.6, 2.9, 0]} m={[2, -3.6, 0]} /></>}</>
}

// 2. Hóstarkirtillinn
const NEMAR = [['drap', 'T-drápsfruma', -2.5], ['hjalp', 'T-hjálparfruma', -0.3], ['baeli', 'T-bælifruma', 2.8]] as const
export function Skolinn({ virk }: S) {
  return <><Fig f={(g, s) => { const h = 1 + 0.03 * Math.sin(s * 3); g.scale.set(h, 2 - h, h) }} position={[0, 1.4, 0]}><Hostarkirtill /></Fig>
    {[0, 1, 2].map((i) => <Fig key={i} f={(g) => { const u = mjuk(0.2 + i * 0.4, 1.4 + i * 0.4, T.k === 2 ? T.t : 0); g.visible = T.k === 2 && u < 1; g.position.set(L(2.6, 0, u), L(3.8, 1.6, u), 1); g.scale.setScalar(0.42 * (1 - u * 0.6)) }}><Tfruma g="ung" krona={false} /></Fig>)}
    {NEMAR.map(([g, n, x], i) => <Stad key={g} p={[0, 0, 0]} m={[[0.1, 0.2, -0.4][i], 0, 0]}><Birt k={2} fra={2.2 + i * 0.7} position={[x, -1.7, 0.6]} st={0.78}><Tfruma g={g} krona={false} svip={() => (tt(2) < 3.4 ? 'sigur' : 'venju')} /></Birt>{virk && <Tal k={2} x={n} fl="x" fra={2.5 + i * 0.7} p={[x, SMATT() && i === 1 ? -3.75 : -3.12, 0]} />}</Stad>)}
    {virk && T.film && [0, 1, 2, 3, 4, 5].map((i) => <Fig key={`f${i}`} f={(g, s) => { const u = (tt(2) - 1.8 - i * 0.55) / 1.6; g.visible = u > 0 && u < 1; g.position.set(1.7 + (i % 3) * 0.5 + u * 0.5, 0.6 - u * u * 4, -1.1); g.rotation.z = s * (i % 2 ? 4 : -4); g.scale.setScalar(0.36 * (1 - mjuk(0.75, 1, u))) }}><Tfruma g="ung" krona={false} /></Fig>)}
    {virk && T.film && <Tal k={2} x="Féllu á prófinu" fl="x" fra={2.6} til={6.5} p={[2.6, 0.1, -1]} />}
    {virk && <Tal k={2} x="Hóstarkirtill" fl="x" p={[-2.4, 1.9, 0]} m={[-2.3, 2.7, 0]} />}</>
}

// 3. Finndu réttu kórónuna
const LEIT: [string, Teg, number][] = [[LIT.bla, 'O', -2.5], [LIT.raud, 'V', 0], [LIT.lime, 'U', 2.5]]
export function Leit({ virk, onVelja, rangt }: S & { onVelja: (i: number) => void; rangt: number | null }) {
  const hrist = useRef({ i: -1, t: 9 })
  if (rangt !== null && hrist.current.i !== rangt) hrist.current = { i: rangt, t: 0 }
  if (rangt === null) hrist.current.i = -1
  useFrame((_, d) => { hrist.current.t += d })
  return <><Fig f={(g, s) => { const u = mjuk(0, 0.8, aa(3)), i = mjuk(0, 1.2, tt(3)); g.position.set(0, L(L(5.5, 2.6, i), 1.0, u) + (1 - u) * Math.sin(s * 2) * 0.1, 0.1); g.rotation.z = (1 - u) * Math.sin(s * 1.4) * 0.08; g.scale.setScalar(0.72) }}><Veira svip={() => eftir(aa(3), [[-2, 'glott'], [0.35, 'hissa'], [1.5, 'hraedd']])} /></Fig>
    {LEIT.map(([c, teg, x], i) => <Fig key={teg} f={(g, s) => { const h = hrist.current, r = h.i === i && h.t < 0.6 ? Math.sin(h.t * 45) * 0.12 : 0, u = teg === 'V' ? 0 : mjuk(0.3, 1, aa(3)); g.position.set(x + r, -1.4 - u * 0.35, 0); g.scale.setScalar(0.88 - u * 0.2); g.rotation.z = teg === 'V' && aa(3) >= 0 ? 0 : Math.sin(s * 2 + i * 2) * 0.03 }}
      onClick={(e) => { e.stopPropagation(); onVelja(i) }} onPointerOver={() => { if (virk) document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}><Bfruma c={c} teg={teg} /></Fig>)}
    {virk && <>{rangt !== null && <Merki position={[LEIT[rangt][2], -2.75, 0]} texti="Passar ekki!" flokkur="tal" />}<Tal k={3} x="Smellpassar!" a fra={0.8} p={[2, 1, 0]} m={[1.9, 2.3, 0]} /></>}</>
}

// 4. Sýnifruman og T-frumurnar
const KLONT: [number, number][] = [[1.4, -1.35], [3.1, -0.85], [2.6, -2.75], [4.3, -2.3]], KLONTM: [number, number][] = [[-1, -1.75], [1.5, -1.55], [-1.5, -3.45], [1, -3.3]]
export function Eftirlystur({ virk }: S) {
  return <><Stad p={[0, 0, 0]} m={[0.7, 1.3, 0]}><Fig f={(g, s) => { const t = tt(4), b = Math.sin(mjuk(1, 1.6, t) * 3.14); g.scale.set(1 + b * 0.18, 1 - b * 0.12, 1); g.rotation.z = Math.sin(s * 1.6) * 0.03 }} position={[-1.9, -0.3, 0]}><Synifruma />
      <Fig f={(g) => { const u = inn(tt(4), 1.8); g.scale.set(1, u, 1); g.visible = u > 0.01 }} position={[-0.6, 1.15, 0]}><mesh geometry={KUBBUR} material={toon(LJOS)} position={[0, 0.25, 0]} scale={[0.07, 0.6, 0.07]} /><Lykill position={[0, 1.15, 0]} rotation-z={Math.PI} scale={0.95} /></Fig></Fig></Stad>
    <Fig f={(g) => { const u = mjuk(0, 1.1, T.k === 4 ? T.t : 99); g.visible = u < 1; g.position.set(M() ? L(3.2, -0.2, u) : L(4, -0.9, u), M() ? L(3.4, 0.9, u) : L(1.6, -0.4, u), 0.6); g.scale.setScalar(0.5 * (1 - u * 0.7)) }}><Veira svip={() => eftir(tt(4), [[0, 'glott'], [0.45, 'hraedd']])} /></Fig>
    <Fig f={(g, s) => { const u = mjuk(2.4, 3.3, tt(4)); g.position.set(L(6.5, M() ? 2.3 : 1.8, u), (M() ? 1.2 : 1.4) + Math.abs(Math.sin(s * 3)) * 0.12 * u, 0.2); g.scale.setScalar(0.72); g.visible = u > 0 }}><Tfruma g="hjalp" /></Fig>
    {KLONT.map((_, i) => <Fig key={i} f={(g, s) => {
      const t = tt(4), u = mjuk(2.7, 3.5, t), s0 = i > 1 ? 5.2 : 4.3, v = i ? mjuk(s0, s0 + 0.8, t) : 1, r = M() ? KLONTM : KLONT, f = r[i === 3 ? 1 : 0], [x, y] = r[i]
      g.visible = i === 0 ? u > 0 : v > 0; g.position.set(i ? L(f[0], x, v) : L(6.5, x, u), (i ? L(f[1], y, v) : y) + Math.sin(s * 5 + i) * 0.05, 0.4 + i * 0.12 - 1.1 * (1 - v)); g.scale.setScalar(0.56 * (i ? L(0.6, 1, v) : 1))
    }}><Tfruma g="drap" svip={(): Dsvip => { const t = tt(4); return (t > 4.2 && t < 5) || (t > 5.2 && t < 5.9) ? 'oskur' : t > 5.9 && t < 7.5 ? 'glott' : t < 3.6 ? 'leitar' : 'venju' }} /></Fig>)}
    {virk && <><Tal k={4} x="EFTIRLÝSTUR!" fra={2} til={T.film ? 4.7 : 7} p={[-3.1, 2.5, 0]} m={[-1.8, 4.15, 0]} /><Tal k={4} x="Bútur af sýklinum" fl="x" fra={SMATT() ? 7 : 2} p={[-0.6, 3, 0]} m={[-0.2, 4.35, 0]} /><Tal k={4} x="Sýnifruma" fl="x" til={T.film ? 4.4 : 1e9} p={[-1.9, -1.9, 0]} m={[-1.8, -0.35, 0]} /><Tal k={4} x="Klónar sig" fl="x" fra={5} p={[2.9, -3.55, 0]} m={[-0.2, -4.6, 0]} /></>}</>
}

// 5. Skipunin og klónun B-frumunnar
const BX = [-2.7, -0.9, 0.9, 2.7], BM = [-2.25, -0.75, 0.75, 2.25]
export function Skipun({ virk, an }: S & { an: boolean }) {
  const aa = (k: number) => (T.an && T.k === k ? -1 : T.k === k ? T.a : 99)
  const bru = (i: number) => (g: THREE.Group) => { const a = aa(5), u = i ? mjuk(2.7, 3.7, a) : mjuk(1.1, 2.1, a), b = M() ? 0.72 : 1, m = (i === 0 ? 0 : i === 1 ? -1.8 : 1.8) * b, l = (i ? 0.9 : 1.8) * b; g.visible = u > 0.02 && u < 0.93; g.position.set(m, -1.5, 0); g.scale.set(u * l * 2, 1.3 * (1 - u * u), 0.8 * (1 - u * u)) }
  return <>{an ? <Fig f={(g, s) => { const u = (s * 0.5) % 1; g.position.set(L(4.5, 0.8, u), 2.2 - u * 0.5 + Math.sin(s * 6) * 0.12, 0); g.rotation.z = u * 7; g.scale.setScalar(T.k === 5 && T.a > 0.8 ? 0.2 * Math.sin(u * 3.14) + 0.001 : 0.001) }}><Hl g={KULA} c="#a58a5c" /></Fig> : <Stad p={[0, 0, 0]} m={[-0.4, 1.35, 0]}><Birt k={5} fra={0.3} position={[2.2, 1.5, 0]} vagg={0.03}><Tfruma g="hjalp" hnifur={false} /><Fig f={(g, s) => { const u = Math.max(0, Math.sin(s * 5)) * 0.12, v = inn(aa(5), 0.1); g.visible = v > 0.01; g.scale.setScalar(v); g.rotation.z = 0.4; g.position.set(-1.95 - u * 0.92, -0.3 - u * 0.39 + Math.sin(s * 1.7) * 0.03, 0.3) }}><Hjalparhond scale={[-1.1, 1.1, 1.1]} /></Fig></Birt></Stad>}
    {BX.map((_, i) => <Fig key={i} f={(g, s) => { const b = M(), x = (b ? BM : BX)[i], a = aa(5), u = mjuk(1.1, 2.1, a), v = mjuk(2.7, 3.7, a), h = i < 2 ? -1 : 1; g.position.set(L(L(0, h * (b ? 1.3 : 1.8), u), x, v), -1.5 + Math.sin(s * 2.4 + i) * 0.03, i % 3 ? 0 : 0.02); g.scale.setScalar(L(0.95, b ? 0.68 : 0.76, v)); g.visible = i === 0 || (i === 3 ? a > 1.1 : a > 2.7); g.rotation.z = a >= 0 && a < 1.1 ? Math.sin(a * 40) * 0.04 : 0 }}><Bfruma /></Fig>)}
    {[0, 1, 2].map((i) => <Fig key={i} f={bru(i)}><Hl g={KUBBUR} c={LIT.raud} /></Fig>)}
    <Fig f={(g) => { const u = mjuk(0.3, 1, aa(5)); g.visible = u < 1; g.position.set(0, 0.83 + u * 1.5, 0); g.scale.setScalar(0.62 * (1 - u) + 0.001) }}><Veira svip={() => 'hraedd'} /></Fig>
    {virk && <>{an ? <><Tal k={5} x="Halló?" a fra={0.2} til={2} p={[1.7, -0.6, 0]} /><Tal k={5} x="Er einhver þarna?" a fra={2} p={[2.1, -0.6, 0]} /></> : <><Tal k={5} x="Fjölgaðu þér, hermaður!" a fra={0.1} til={5} p={[-0.9, 2.5, 0]} m={[-1.3, 4.2, 0]} /><Tal k={5} x="T-hjálparfruma" fl="x" p={[4.4, 1.2, 0]} m={[2.3, 0.85, 0]} /></>}<Tal k={5} x="B-fruma" fl="x" til={1e9} p={[0, -2.75, 0]} /></>}</>
}

// 6. Plasmafruman, sogæðin og blóðið
export const AED = new THREE.CatmullRomCurve3([[-4.8, -2.6], [-3, -3.2], [-0.8, -3], [1.2, -2.7], [3, -3.1], [5, -2.7]].map(([x, y]) => new THREE.Vector3(x, y, 0)))
const hluti = (a: number, b: number) => new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => AED.getPoint(L(a, b, i / 11))))
const SOG = new THREE.TubeGeometry(hluti(0, 0.52), 60, 0.6, 40), BLOD = new THREE.TubeGeometry(hluti(0.5, 1), 60, 0.66, 40)
/** Veggurinn að innan er þakinn flötum þekjufrumum. Mynstrið sýnir líka hraðann. */
const THEKJA = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')!; x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256)
  for (let i = -1; i < 3; i++) for (let j = 0; j < 2; j++) { const a = i * 128 + j * 64, b = j * 128 + 64; for (const d of [0, 256]) { x.strokeStyle = '#bdb6bd'; x.lineWidth = 7; x.beginPath(); x.ellipse(a + 64, b + d - 0, 82, 62, 0, 0, 7); x.stroke(); x.fillStyle = '#cfc8cf'; x.beginPath(); x.ellipse(a + 64, b + d, 26, 15, 0, 0, 7); x.fill() } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 3); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
})()
const INNAN = ['#8fc583', '#d0585e'].map((color) => new THREE.MeshToonMaterial({ color, map: THEKJA, gradientMap: toon('#fff').gradientMap, side: THREE.BackSide }))
/** Hve langt myndavélin er komin eftir æðinni. */
export const aedU = () => L(0.03, 0.86, Math.min(1, Math.max(0, (T.t - 3.2) / 5.8)))
/** Hlutir í æðinni sjást frá myndavélinni og spöl fram á við, svo línurnar renni ekki saman í fjarska. */
const sest = (u: number) => { const d = u - aedU(); return d < 0.015 ? 0.0001 : mjuk(0.34, 0.24, d) + 0.0001 }
/** Lokublöð í sogæðinni, séð innan frá. Þau opnast í straumáttina. */
const LOKUR = [0.15, 0.3, 0.45].flatMap((u) => { const p = AED.getPoint(u), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), AED.getTangent(u)); return [0, Math.PI].map((r) => { const g = new THREE.CylinderGeometry(0.3, 0.6, 0.5, 26, 1, true, -1.15, 2.3); g.rotateX(Math.PI / 2); g.rotateZ(r); g.applyQuaternion(q); g.translate(p.x, p.y, 0)
  // Snúið við, því aðeins innri hliðin sést
  const f = g.index!.array, n = g.attributes.normal.array; for (let i = 0; i < f.length; i += 3) [f[i], f[i + 1]] = [f[i + 1], f[i]]; for (let i = 0; i < n.length; i++) n[i] *= -1; return g }) })
const ENDI = (() => { const g = new THREE.CircleGeometry(0.7, 32); g.rotateY(-Math.PI / 2); const p = AED.getPoint(0.995); g.translate(p.x, p.y, 0); return g })()
const beygja = (s: number) => 0.5 + 0.5 * Math.sin(s * 3.2)
export function Plasma({ virk }: S) {
  const N = 22
  return <><group position={[0, 0.7, 0]}><Fig f={(g, s) => { g.visible = !iAed(); const u = mjuk(0.3, 1.6, tt(6)); g.scale.setScalar(L(0.75, 1.35, u) * (1 + 0.015 * Math.sin(s * 6))) }}><Plasmafruma beygja={beygja} /></Fig></group>
    <Fig f={(g) => { g.visible = !iAed() }}><Hl g={SOG} c="#a9d79a" position={[0, 0, -1]} /><Hl g={BLOD} c="#e4777a" position={[0, 0, -1.05]} /></Fig><Fig f={(g) => { g.visible = iAed() }} position={[0, 0, -1]}><mesh geometry={SOG} material={INNAN[0]} /><mesh geometry={BLOD} material={INNAN[1]} />{LOKUR.map((g, i) => <Hl key={i} g={g} c="#a9d79a" gl="#c4e8b6" />)}<mesh geometry={ENDI} material={toon('#7a2632')} /></Fig>
    {Array.from({ length: N }, (_, i) => <Fig key={i} f={(g, s) => {
      const u = (s * 0.11 + i / N) % 1, f = slembi(i) * 0.16 + 0.08, h = i % 2 ? 1 : -1
      g.visible = tt(6) > (T.film ? 0.8 + u * 3 : 1.8 + u * 6)
      if (iAed()) { const q = (s * 0.05 + i / N) % 1, p = AED.getPoint(q), a = i * 2.4; g.position.set(p.x, p.y + Math.sin(a) * 0.32, -1 + Math.cos(a) * 0.32); g.scale.setScalar(0.17 * sest(q)); g.rotation.set(0, -1.25, s * (slembi(i, 3) - 0.5) * 2 + i); return }
      if (u < 0.25) { // Skýst út úr handarkrikanum og sveigir niður í sogæðina
        const v = u / 0.25, e = AED.getPoint(f), w = 1 - v; g.position.set(w * w * h * 1.32 + 2 * v * w * h * 2.1 + v * v * e.x, w * w * 0.32 - 2 * v * w * 1.5 + v * v * e.y, L(0, 0.7, Math.min(1, v * 2)))
        g.scale.setScalar(0.2 * mjuk(0, 0.12, v) + 0.0001); g.rotation.set(0, 0, s * (slembi(i, 3) - 0.5) * 2 + i); return
      } else { const p = AED.getPoint(L(f, 1, (u - 0.25) / 0.75)); g.position.set(p.x, p.y + (slembi(i, 2) - 0.5) * 0.55, 0.3) }
      g.scale.setScalar(0.2); g.rotation.set(0, 0, s * (slembi(i, 3) - 0.5) * 2 + i)
    }}><Motefni /></Fig>)}
    {Array.from({ length: 18 }, (_, i) => <Fig key={i} f={(g, s) => { const m = iAed() ? 18 : 7, q = 0.52 + ((s * 0.07 + i / m) % 1) * 0.48, p = AED.getPoint(q); g.visible = i < m; g.scale.setScalar(iAed() ? sest(q) : 1); if (iAed()) g.position.set(p.x, p.y + Math.sin(i * 1.7) * 0.36, -1 + Math.cos(i * 1.7) * 0.36); else g.position.set(p.x, p.y + (slembi(i, 5) - 0.5) * 0.6, 0); g.rotation.set(0.5, s + i, 0) }}><Hl g={KULA} c="#c22f35" scale={[0.17, 0.17, 0.07]} /></Fig>)}
    {virk && <><Tal k={6} x="Sogæð" fl="x" fra={1} p={[-3.6, -2.05, 0]} m={[-2.5, -3.95, 0]} /><Tal k={6} x="Blóð" fl="x" fra={1} p={[3.6, -1.95, 0]} m={[2.4, -3.9, 0]} /><Tal k={6} x="Mótefni" fl="x" fra={3} p={[0, -1.65, 1]} /></>}</>
}

// 7. Verk mótefnanna
export type Verk = 'klasa' | 'merkja' | 'hindra' | 'afeitra'
const KLASI: [number, number][] = [[0, 1.05], [-1.15, -0.85], [1.15, -0.85]]
const HRING = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2)
const v7 = () => (T.k === 7 ? (T.a >= 0 ? T.a : T.t) : 99)
function VerkSena({ v }: { v: Verk }) {
  if (v === 'klasa') return <>{KLASI.map(([x, y], i) => <Fig key={i} f={(g, s) => { const u = mjuk(0.4, 2, v7()); g.position.set(x * L(2, 1.05, u), y * L(2, 1.05, u), 0); g.rotation.z = Math.sin(s * 1.5 + i * 2) * L(0.3, 0.02, u); g.scale.setScalar(0.5) }}><Veira svip={() => eftir(v7(), [[0, 'glott'], [1.1 + i * 0.15, 'hissa'], [2.6 + i * 0.3, i === 1 ? 'hraedd' : 'reid']])} /></Fig>)}
    {[[-0.75, 0.1, 1.05], [0.75, 0.1, -1.05], [0, -0.92, 0]].map(([x, y, r], i) => <Fig key={i} f={(g) => { const u = mjuk(0.9, 2.1, v7()); g.position.set(x * L(3, 1, u), y * L(3, 1, u), 0.75); g.scale.setScalar(0.5 * inn(v7(), 0.5)); g.rotation.z = r + (1 - u) * 3 }}><Motefni /></Fig>)}</>
  if (v === 'merkja') return <><Fig f={(g) => { const t = v7() % 6, f = mjuk(2.5, 3.2, t), u = mjuk(3.3, 3.85, t); g.position.set(L(-0.3, 0.12, u), -0.35 * u, f * 1.9 - u * 0.5); g.scale.setScalar(L(0.62, 0.4, f) * (1 - u) + 0.001); g.visible = u < 0.98 }} position={[-0.3, 0, 0]}><Veira svip={() => eftir(v7() % 6, [[0, 'glott'], [0.7, 'hissa'], [1.7, 'hraedd']])} />{HRING.map((a, i) => <group key={i} rotation-z={a}><Fig f={(g) => { const u = mjuk(0.2 + i * 0.12, 0.9 + i * 0.12, v7() % 6); g.position.y = L(4, 2.05, u); g.visible = u > 0.02 }}><group rotation-z={Math.PI} scale={0.5}><Motefni /></group></Fig></group>)}</Fig>
    <Fig f={(g) => { const t = v7() % 6; g.position.set(T.k === 7 ? L(6, 0.6, mjuk(2, 3.7, t)) : 2.6, 0, 0.4); g.scale.setScalar(1.2) }}><Atfruma snua opna={() => { const t = v7() % 6; return T.k !== 7 ? 0 : t < 4 ? mjuk(2.3, 3, t) - mjuk(3.7, 3.95, t) : t < 5.2 ? 0.3 * Math.abs(Math.sin((t - 4) * 7.85)) : 0 }} /></Fig></>
  if (v === 'hindra') return <><group position={[1.9, 0, 0]}><Likfruma c="#f2b9a0" scale={1.35} svip={() => 'glad'} /></group>
    <Fig f={(g, s) => { const u = Math.abs(Math.sin(s * 1.6)); g.position.set(-1.9 + u * 0.95, 0, 0); g.scale.setScalar(0.5) }}><Veira svip={() => eftir(v7(), [[0, 'glott'], [1.2, 'hissa'], [2.4, 'reid']])} />{HRING.map((a, i) => <group key={i} rotation-z={a}><group position={[0, 2, 0]} rotation-z={Math.PI} scale={0.46}><Motefni /></group></group>)}</Fig></>
  return <>{Array.from({ length: 7 }, (_, i) => <group key={i} position={[Math.cos(i * 1.047) * (i ? 1.8 : 0), Math.sin(i * 1.047) * (i ? 1.75 : 0), 0]}><Eitur i={i} /></group>)}</>
}
function Eitur({ i }: { i: number }) {
  const a = useRef<THREE.Group>(null)
  useFrame(() => { if (a.current) a.current.visible = v7() < 1.2 + i * 0.3 })
  return <Fig f={(g, s) => { g.position.y = Math.sin(s * 2 + i) * 0.07 }}>{[false, true].map((o) => <group key={String(o)} ref={o ? undefined : a} scale={o ? 0.96 : 1}><Hl g={KULA} c={o ? '#b9b3bd' : LIT.eitur} scale={0.36} /><Hl g={KEILA} c={o ? '#b9b3bd' : LIT.eitur} position={[0, 0.42, 0]} scale={[0.5, 0.5, 0.5]} /></group>)}<group scale={0.375}><Andlit svip={() => (v7() < 1.2 + i * 0.3 ? 'glott' : 'daud')} /></group>
    <Fig f={(g) => { const u = mjuk(0.5 + i * 0.3, 1.3 + i * 0.3, v7()); g.visible = u > 0.02; g.position.set(0, L(-3, -0.62, u), 0.3) }}><group scale={0.52}><Motefni /></group></Fig></Fig>
}
export function Verkin({ virk, v }: S & { v: Verk }) {
  return <><Stad p={[-3.1, 0.1, 0]} m={[0.2, 2.35, 0]}><Fig f={(g, s) => { g.rotation.z = Math.sin(s * 1.7) * 0.03; const t = v7(), burt = T.film && T.k === 7 && (T.a >= 0 ? t < 4.2 : t > 2.4 && t < 4.8); g.visible = !burt; g.scale.setScalar(0.82 * inn(tt(7), 0.1) * (T.film && T.k === 7 && t > 4 ? inn(t, T.a >= 0 ? 4.2 : 4.8) : 1)) }}><Motefnahetja /></Fig></Stad><Stad p={[1.9, 0, 0]} m={[v === 'merkja' ? -0.6 : 0, -1.4, 0]} key={v}><VerkSena v={v} /></Stad>
    {virk && <Tal k={7} x="Hvar ertu, sýkill?" fra={0.6} til={T.film ? 2.3 : 4} p={[-3.1, 2.3, 0]} m={[0.2, 4.45, 0]} />}</>
}

// 8. Drápið
const BROT = Array.from({ length: 8 }, (_, i) => [Math.cos(i * 0.785) * (0.45 + 0.35 * slembi(i)), Math.sin(i * 0.785) * (0.45 + 0.35 * slembi(i, 1)), 0.24 + 0.12 * slembi(i, 2)])
/** Í yfirlitinu frýs senan á miðju drápinu, eins og á teikningunni. */
/** Oddur lykilsins á sýktu frumunni, í hennar hnitum. */
const LYK = [-0.84, 1.74]
const a8 = () => (T.k === 8 ? T.a : 1.6)
/** Hvar átfruman er á leið sinni að molunum. */
const atX = (a: number) => L(5.5, 0.35, mjuk(3.4, 6, a))
export function Drap({ virk }: S) {
  return <>
    <Fig f={(g) => { const a = a8(), u = mjuk(1.6, 3, a); g.scale.setScalar(L(1.25, 0.8, u)); g.visible = a < 3.2; g.rotation.z = a > 0.6 && a < 3.2 ? Math.sin(a * 38) * 0.03 : 0 }} position={[0.9, -0.5, 0]}><Likfruma svip={() => eftir(a8(), [[-2, 'slapp'], [0.12, 'hissa'], [0.42, 'hraedd'], [2.1, 'daud']])} />
      <mesh geometry={KUBBUR} material={toon(LJOS)} position={[-0.46, 0.95, 0]} rotation-z={0.45} scale={[0.07, 0.4, 0.07]} /><Lykill position={[-0.84, 1.74, 0]} rotation-z={Math.PI + 0.45} scale={0.8} /></Fig>
    {BROT.map(([x, y, r], i) => <Fig key={i} f={(g, s) => { const a = a8(), u = mjuk(3.1, 3.6, a), e = 4.4 + (0.9 - x) * 0.55, w = mjuk(e - 0.4, e, a), m = atX(a); g.visible = a > 3.1 && a < e; g.position.set(L(0.9 + x * L(0.6, 1.5, u), m - 0.38, w), L(-0.5 + y * L(0.6, 1.25, u) + Math.sin(s * 3 + i) * 0.03, -0.78, w), L(0.3, 1.4, Math.min(1, w * 1.6))); g.scale.setScalar(1 - 0.75 * w) }}><Hl g={KULA} c={LIT.bleik} scale={r} /></Fig>)}
    <Fig f={(g, s) => { const a = a8(), u = mjuk(0, 0.5, a), v = mjuk(2.2, 3, a); g.position.set(L(L(-2.6, -2.15, u), -2.7, v), L(0.7, 0.25, u) + Math.abs(Math.sin(s * 4)) * 0.07 * (1 - u), 0.5); g.scale.setScalar(1.05) }}><Tfruma g="drap" hnifur={false} krona={false} svip={() => { const a = a8(); return a < 0.05 ? 'leitar' : a < 0.42 ? 'venju' : a < 2.6 ? 'glott' : a > 4.4 && a < 7 ? 'sigur' : 'venju' }} />
      <Fig f={(g) => { const a = a8(), u = mjuk(0.4, 0.6, a) - mjuk(2, 2.3, a); g.position.set(L(0.84, 0.98, u), L(-0.2, 0.1, u), L(-0.22, -0.2, u)); g.rotation.z = L(0.1, -1.35, u) }}><Hnifarmur /></Fig></Fig>
    <Fig f={(g, s) => { const a = a8(), u = mjuk(0, 0.45, a), v = mjuk(2, 2.7, a), w = u * (1 - v), x = L(L(-2.6, -2.15, u), -2.7, mjuk(2.2, 3, a)), y = L(0.7, 0.25, u); g.position.set(L(x + 0.3, 0.9 + LYK[0] * 1.25, w), L(y + 1.72 + Math.sin(s * 2) * 0.04, -0.5 + LYK[1] * 1.25, w), 0.5 * (1 - w)); g.rotation.z = L(-0.2, 0.45 - Math.PI, w); g.scale.setScalar(0.8) }}><Krona /></Fig>
    {Array.from({ length: 9 }, (_, i) => <Fig key={i} f={(g) => { const u = (a8() - 0.6 - i * 0.03) / 0.7; g.visible = u > 0 && u < 1; g.position.set(-0.3 + u * (0.4 - slembi(i) * 1.3), -0.5 + u * 1.6 * slembi(i, 1) - u * u * 2.2, 1.35); g.scale.setScalar(0.09 + 0.07 * slembi(i, 4)) }}><Hl g={KULA} c="#e8151c" /></Fig>)}
    {Array.from({ length: 6 }, (_, i) => <Fig key={i} f={(g) => { const u = mjuk(0.7 + i * 0.12, 1.5 + i * 0.12, a8()); g.visible = u > 0 && a8() < 3; const r = L(1.25, 0.8, mjuk(1.6, 3, a8())), x = (slembi(i, 7) - 0.5) * r, y = (slembi(i, 8) - 0.5) * r; g.position.set(L(0, 0.9 + x, u), L(-0.4, -0.5 + y, u), L(1.3, Math.sqrt(r * r - x * x - y * y), u)); g.scale.setScalar(0.1) }}><Hl g={KULA} c={LIT.eitur} /></Fig>)}
    <Fig f={(g) => { const a = a8(), nu = T.k === 8; g.visible = !nu || a > 3.4; g.position.set(nu ? atX(a) : 3.9, nu ? -0.5 : -1.6, 0.4) }}><Atfruma snua opna={() => { const a = a8(); return T.k === 8 && a > 3.6 && a < 6.6 ? 0.55 * Math.abs(Math.sin(a * 5)) : 0 }} /></Fig>
    <Stad p={[3.6, 1.6, -0.6]} m={[2.1, 3.1, -0.6]}><Likfruma c="#f2b9a0" scale={0.8} svip={() => { const a = a8(); return T.k === 8 && a > 0.5 && a < 3.4 ? 'hissa' : 'glad' }} /></Stad>
    {virk && <><Tal k={8} x="Sýkt fruma" fl="x" til={3} p={[0.9, -2.2, 0]} /><Tal k={8} x="Heilbrigð, enginn bútur" fl="x" p={[3.3, 2.85, 0]} m={[1.3, 4.35, 0]} /><Tal k={8} x="Hnífur: perforín" fl="x" a fra={0.7} til={2.9} p={[-1.6, -1.75, 0]} /><Tal k={8} x="Grænt: gransým" fl="x" a fra={1.2} til={2.9} p={[2.1, 1.05, 0]} m={[1.8, 1.25, 0]} /><Tal k={8} x="Viðtakinn passar" fl="x" a fra={0.35} til={2} p={[-1.7, 2.75, 0]} /><Tal k={8} x="Nammi" a fra={4.4} til={7} p={[0.9, 1.1, 0]} /></>}</>
}

// 9. Minnið og bælifruman
export function Minni({ virk }: S) {
  return <><Stad p={[0, 0, 0]} m={[1.2, 1.6, 0]}><Minnisfruma position={[-1.2, 0.2, 0]} opin={() => mjuk(0.4, 1.2, tt(9)) - mjuk(4.4, 5.2, tt(9))} />
    {[0, 1, 2, 3].map((i) => <Fig key={i} f={(g, s) => { const u = mjuk(1.2 + i * 0.6, 2.6 + i * 0.6, T.k === 9 ? T.t : 0); g.visible = T.k === 9 && u < 1; g.position.set(L(i % 2 ? 1.5 : -4.6, -1, u), L(-2.2, 0.2, u) + Math.sin(u * 3.14) * 1.3, L(1.6, 0.6, u)); g.scale.setScalar(0.45 * (1 - u * 0.6)); g.rotation.z = Math.sin(s * 9) * 0.1 }}>{i % 2 ? <Tfruma g="drap" hnifur={false} /> : <Bfruma />}</Fig>)}</Stad>
    <Stad p={[0, 0, 0]} m={[-0.9, -3, 0]}><Birt k={9} fra={3.4} position={[2.5, 0.8, 0.4]} vagg={0.04} st={1.05}><Tfruma g="baeli" krona={false} /></Birt></Stad>
    <Fig f={(g, s) => { const r = mjuk(5, 5.8, tt(9)); g.rotation.z = (1 - r) * Math.sin(s * 14) * 0.08; g.position.set(M() ? -1.5 : 2.4, (M() ? -2.6 : -1.9) - 0.15 * r, 0.6); g.scale.setScalar(0.6) }}><Tfruma g="drap" svip={() => (tt(9) > 5.4 ? 'fyla' : tt(9) > 3.6 ? 'glott' : 'venju')} /></Fig>
    {virk && <><Tal k={9} x="chill bro" fra={4.4} p={[3.3, 2.35, 0]} m={[2.2, -0.45, 1]} /><Tal k={9} x="Ókei …" fra={5.8} p={SMATT() ? [2.6, -3.15, 0] : [3.7, -1.6, 0]} m={[-1.3, -4.05, 0]} /></>}</>
}

// 10. Fyrra og seinna svarið hlið við hlið
/** Skematísk þróun yfir 14 daga: [sýklar, B-frumur, mótefni] frá 0 upp í 1. */
export const rit = (d: number, s: boolean): [number, number, number] => s ? [0.12 * mjuk(0, 0.3, d) * (1 - mjuk(1, 2.6, d)), L(0.45, 1, mjuk(0.3, 2, d)), mjuk(0.4, 3, d)] : [mjuk(0, 6, d) * (1 - mjuk(8.5, 12.5, d)), L(0.1, 1, mjuk(2, 7, d)), 0.45 * mjuk(6.5, 11, d)]
export const dagur = () => Math.min(14, Math.max(0, (T.k === 10 ? T.t : 99) - 0.8) * 1.1)
const fj = (n: number, i: number, m: number) => Math.min(1, Math.max(0, n * m - i))
function Braut({ y, s }: { y: number; s: boolean }) {
  const st = useMemo(() => Array.from({ length: 10 }, (_, i) => slembi(i, s ? 11 : 12)), [s])
  return <group position={[0, y, 0]}><Fig f={(g) => { g.position.z = Z(0.75); g.scale.x = M() ? 0.7 : 1 }}><Hl g={KUBBUR} c={s ? '#3f6b4c' : '#7a3d4a'} position={[0, 0, -1.6]} scale={[9.6, 3.1, 0.2]} /></Fig>
    {st.slice(0, 8).map((_, i) => <Fig key={`b${i}`} f={(g, t) => { const u = fj(rit(dagur(), s)[1], i, 8); g.visible = u > 0.02; g.scale.setScalar(0.33 * u); g.position.set(M() ? -2.8 + (i % 4) * 0.72 : -4 + (i % 4) * 0.85, 0.5 - Math.floor(i / 4) * 1.15 + Math.sin(t * 2 + i) * 0.04, 0) }}><Bfruma /></Fig>)}
    {st.map((q, i) => <Fig key={`v${i}`} f={(g, t) => { const u = fj(rit(dagur(), s)[0], i, 10); g.visible = u > 0.02; g.scale.setScalar(0.3 * u); g.position.set((M() ? 0.45 : 1) + (i % 5) * (M() ? 0.58 : 0.7) + (q - 0.5) * 0.2, 0.65 - Math.floor(i / 5) * 1.2 + Math.sin(t * 2.6 + i) * 0.08, 0) }}><Veira svip={() => { const d = dagur(); return s ? (d < 0.9 ? 'hissa' : 'hraedd') : d < 7.5 ? (i % 3 ? 'glott' : 'glad') : d < 8.8 ? 'hissa' : 'hraedd' }} /></Fig>)}
    {Array.from({ length: 16 }, (_, i) => <Fig key={`m${i}`} f={(g, t) => { const u = fj(rit(dagur(), s)[2], i, 16), x = (t * 0.22 + slembi(i, 20)) % 1; g.visible = u > 0.02; g.scale.setScalar(0.2 * u); g.position.set(M() ? -0.2 + x * 3 : -1.2 + x * 5.6, (slembi(i, 21) - 0.5) * 2.3, 0.6 - Z(0.75)); g.rotation.z = -1.5 + Math.sin(t * 2 + i) * 0.3 }}><Motefni /></Fig>)}</group>
}
export function Aftur({ virk }: S) {
  return <><Braut y={1.75} s={false} /><Braut y={-1.75} s />{virk && <><Tal k={10} x="Fyrsta skiptið" fl="x" p={[-3.6, 3.35, 0]} m={[-2.3, 3.4, 0]} /><Tal k={10} x="Annað skiptið, minnið er til" fl="x" p={[-2.8, -0.1, 0]} m={[-1.4, -0.05, 0]} /><Tal k={10} x="Þú aftur? BLESS." fra={1.6} til={6} p={[2.6, -0.5, 0]} m={[1.4, -3.5, 0]} /></>}</>
}

/** Hvar hver stöð er á stóru teikningunni. */
export const STADIR: [number, number][] = [[0, -9.2], [0, 10.5], [-6.3, 4.4], [6.3, 4.4], [-6.3, -3.2], [6.3, -3.2], [6.3, -10.2], [6.3, -18], [-6.3, -11], [-6.3, -18.6], [0, -26.3]]
const ORVAR: [number, number][][] = [[[-2.4, 8.8], [-4.4, 8.2], [-5.4, 7.6]], [[2.6, 8.8], [3.9, 8.7], [4.7, 7.9]], [[-6.3, 0.9], [-6.6, 0.2], [-6.5, -0.6]], [[6.3, 1.2], [6.8, 0.6], [6.6, -0.1]], [[-1.7, -2.4], [0.3, -1.6], [2, -1.9]], [[6.4, -5.6], [6.75, -6], [6.5, -6.4]], [[-6.3, -7.2], [-6.8, -7.8], [-6.5, -8.5]], [[6.3, -14.6], [6.8, -15], [6.6, -15.4]], [[-6.3, -14.2], [-6.8, -14.9], [-6.6, -15.6]], [[2.2, -5.6], [0, -10.5], [-2.8, -17]], [[-6.3, -21.3], [-5.6, -22.2], [-4.6, -22.7]]]
export const Orvar = () => <>{ORVAR.map((p, i) => <Blekor key={i} p={p} />)}</>
