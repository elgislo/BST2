import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { klukka, tif, U, astand } from './hringur'
import { GAT, gler, hold, iGati, type Hopur, type Loka } from './efni'
import { leidir, N, stadur, type Leid } from './blod'
import { Ljomi, SKERPA } from './Ljomi'
import { Klukkan, rauntimi } from '../svid/hradi'
import { hreinsa, Merki } from '../svid/Merki'
import { autt } from '../svid/Simi'
import { Agnahjupur, type Straumur } from '../svid/Agnahjupur'
import { HR } from '../svid/hradi'
import { FRAMAN, NOFN, YFIRLIT, type Ham } from './gogn'

const BLATT = '#4f8dff', RAUTT = '#ff4b4b'
/** Skurðflötur um allar fjórar lokurnar. */
export const SKURDUR = new THREE.Vector3(0.62, -0.1, 0.78).normalize()

interface Hlutur { gerd: 'hold' | 'hol' | 'loka' | 'aed' | 'vodvi'; litur: string; hopur: Hopur; afl: number; loka?: Loka }
const HLUTIR: Record<string, Hlutur> = {
  sleglaveggur: { gerd: 'hold', litur: '#96202a', hopur: 'hvolf', afl: 0.13 },
  hgattveggur: { gerd: 'hold', litur: '#8f2f34', hopur: 'gatt', afl: 0.13 },
  vgattveggur: { gerd: 'hold', litur: '#983a3a', hopur: 'gatt', afl: 0.13 },
  hgatt: { gerd: 'hol', litur: BLATT, hopur: 'gatt', afl: 0.2 }, hslegill: { gerd: 'hol', litur: BLATT, hopur: 'hvolf', afl: 0.24 },
  vgatt: { gerd: 'hol', litur: RAUTT, hopur: 'gatt', afl: 0.2 }, vslegill: { gerd: 'hol', litur: RAUTT, hopur: 'hvolf', afl: 0.28 },
  thriblodka: { gerd: 'loka', litur: '#b08a6c', hopur: 'aed', afl: 0.1, loka: { gerd: 'av', mid: [-0.33, -0.16, -0.01], as: [0.81, -0.138, 0.57], len: 0.3 } },
  miturloka: { gerd: 'loka', litur: '#b08a6c', hopur: 'aed', afl: 0.1, loka: { gerd: 'av', mid: [0.02, 0.04, -0.28], as: [0.424, -0.602, 0.677], len: 0.36 } },
  lungnaloka: { gerd: 'loka', litur: '#b08a6c', hopur: 'aed', afl: 0.1, loka: { gerd: 'halfmana', mid: [0.073, 0.17, 0.225], as: [0.03, 0.9, -0.35], len: 0.15 } },
  osaedarloka: { gerd: 'loka', litur: '#b08a6c', hopur: 'aed', afl: 0.1, loka: { gerd: 'halfmana', mid: [0.03, 0.075, -0.04], as: [-0.3, 0.95, 0], len: 0.14 } },
  nabbavodvar: { gerd: 'vodvi', litur: '#a8383c', hopur: 'hvolf', afl: 0.16 },
  osaed: { gerd: 'aed', litur: '#b8261f', hopur: 'aed', afl: 0.13 }, efriholaed: { gerd: 'aed', litur: '#2a4f9e', hopur: 'aed', afl: 0.13 }, nedriholaed: { gerd: 'aed', litur: '#2a4f9e', hopur: 'aed', afl: 0.13 },
  lungnastofn: { gerd: 'aed', litur: '#3560ad', hopur: 'aed', afl: 0.13 }, lungnaslagaedar: { gerd: 'aed', litur: '#3560ad', hopur: 'aed', afl: 0.13 }, lungnablaaedar: { gerd: 'aed', litur: '#c23a30', hopur: 'aed', afl: 0.13 },
  vkransaed: { gerd: 'aed', litur: '#e2382a', hopur: 'aed', afl: 0.13 }, hkransaed: { gerd: 'aed', litur: '#e2382a', hopur: 'aed', afl: 0.13 }, kransstokkur: { gerd: 'aed', litur: '#2c4f9c', hopur: 'aed', afl: 0.13 }, hjartablaaedar: { gerd: 'aed', litur: '#2c4f9c', hopur: 'aed', afl: 0.13 },
}

export interface SenuStada { ham: Ham; valid: string | null; opid: boolean; /** Allt glært í einu, eins og röntgenmynd. */ allt: boolean; flug: boolean; hofn: boolean; bil: number | null }
type Synt = { hold: boolean; klippt: boolean; gler: number }
function utlit(n: string, s: SenuStada): Synt {
  const h = HLUTIR[n], opid = s.opid
  const krans = /krans|hjartabla/.test(n)
  // Á flugi eru veggirnir heilir. Aðeins æðin sem blóðið er í núna sést, svo leiðin er eins og göng.
  if (s.flug) return { hold: h.gerd === 'hold' || h.gerd === 'loka' || h.gerd === 'vodvi' || (h.gerd === 'aed' && !krans && (AEDAR[s.bil ?? 0] ?? []).includes(n)), klippt: false, gler: 0 }
  if (s.ham === 'rafbod') return h.gerd === 'hold' ? { hold: false, klippt: false, gler: 0.5 } : { hold: false, klippt: false, gler: h.gerd === 'aed' && !krans ? 0.16 : 0 }
  if (!s.allt) {
    const lung = /lungnasl|lungnabl/.test(n), gat = !opid && gatFyrir(s)
    if (h.gerd === 'hol') return { hold: false, klippt: false, gler: opid ? 0.2 : gat && s.valid === n ? 0.18 : 0 }
    if (h.gerd === 'loka' || h.gerd === 'vodvi') return { hold: opid || !!gat, klippt: opid && h.gerd === 'vodvi', gler: 0 }
    if (lung) return { hold: false, klippt: false, gler: s.bil === 3 || /lungnasl|lungnabl/.test(s.valid ?? '') ? 0.7 : s.valid === 'vgatt' && n === 'lungnablaaedar' ? 0.7 : s.ham === 'hlutar' && !s.valid ? 0.3 : 0 }
    return { hold: true, klippt: opid, gler: 0 }
  }
  if (h.gerd === 'hold') return { hold: true, klippt: opid, gler: opid ? 0.1 : 0 }
  if (h.gerd === 'hol') return { hold: false, klippt: false, gler: opid ? (s.ham === 'hlutar' ? 0.3 : 0.1) : 0 }
  if (h.gerd === 'vodvi') return { hold: opid, klippt: opid, gler: 0 }
  if (h.gerd === 'loka') return { hold: opid, klippt: false, gler: 0 }
  if (krans) return { hold: true, klippt: opid, gler: 0 }
  const lunga = /lungnasl|lungnabl/.test(n)
  if (lunga) return { hold: false, klippt: false, gler: s.valid && /lungnasl|lungnabl/.test(s.valid) ? 0.55 : s.ham === 'hlutar' && !s.valid ? 0.3 : s.bil === null && s.ham === 'flaedi' ? 0.13 : 0.05 }
  return { hold: true, klippt: opid, gler: opid ? 0.14 : 0 }
}

const AEDAR: Record<number, string[]> = { 0: ['efriholaed', 'nedriholaed'], 2: ['lungnastofn'], 3: ['lungnastofn', 'lungnaslagaedar', 'lungnablaaedar'], 4: ['lungnablaaedar'], 6: ['osaed'], 7: ['osaed'] }
/** Miðja og stærð gatsins fyrir hvern innri hluta. */
const GOT: Record<string, [V3, number]> = {
  hgatt: [[-0.33, 0.1, -0.02], 0.27], vgatt: [[0.04, 0.13, -0.3], 0.24], hslegill: [[-0.02, -0.16, 0.16], 0.31], vslegill: [[0.24, -0.23, 0.0], 0.3], nabbavodvar: [[0.16, -0.24, 0.06], 0.36],
  thriblodka: [[-0.22, -0.13, 0.05], 0.27], miturloka: [[0.1, -0.03, -0.18], 0.26], lungnaloka: [[0.06, 0.12, 0.2], 0.25], osaedarloka: [[0.02, 0.12, -0.05], 0.2],
}
const AEDASTADIR: Record<string, V3> = { osaed: [-0.02, 0.76, -0.2], lungnaslagaedar: [0.4, 0.36, -0.42], lungnablaaedar: [0.4, 0.27, -0.29], lungnastofn: [0.1, 0.46, 0.05], efriholaed: [-0.35, 0.72, -0.08], nedriholaed: [-0.35, -0.6, -0.12] }
const gatFyrir = (s: SenuStada) => (s.valid && !s.opid && !s.flug && s.ham !== 'rafbod' ? GOT[s.valid] : undefined)
/** Hólfið á bak við þann stað á veggnum sem smellt var á. */
const holfUndir = (n: string, r: THREE.Ray) => {
  if (n !== 'sleglaveggur') return n.replace('veggur', '')
  const fj = (h: string) => r.distanceToPoint(new THREE.Vector3(...GOT[h][0]))
  return fj('hslegill') < fj('vslegill') ? 'hslegill' : 'vslegill'
}
const klippa = new THREE.Plane(SKURDUR.clone().negate(), 1.2)

function Hluti({ geo, n, s, onVelja }: { geo: THREE.BufferGeometry; n: string; s: SenuStada; onVelja?: (n: string) => void }) {
  const h = HLUTIR[n], u = utlit(n, s)
  const [a, g] = useMemo(() => [
    h.gerd === 'hol' ? null : hold(h.litur, h.afl, h.hopur, { klippa: h.gerd === 'loka' ? undefined : klippa, vodvi: h.gerd === 'hold' || h.gerd === 'vodvi', loka: h.loka }),
    gler(h.litur, h.afl, h.hopur),
  ], [h])
  const midja = useMemo(() => { geo.computeBoundingBox(); return geo.boundingBox!.getCenter(new THREE.Vector3()) }, [geo])
  const [yfir, setYfir] = useState(false)
  const valid = s.valid === n
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 6), g1 = g.uniforms
    const gat = !s.allt && !s.opid && s.ham !== 'rafbod'
    g1.uStyrkur.value += (Math.max(u.gler, valid && !u.hold && !gat ? (h.gerd === 'hol' ? 0.5 : 0.8) : 0) - g1.uStyrkur.value) * k
    const m = valid ? (gat ? (h.gerd === 'hol' || s.flug ? 0 : 0.2) : 1) : yfir && onVelja ? 0.45 : 0
    g1.uValid.value += (m - g1.uValid.value) * k
    if (a) a.userData.uValid.value += (m - a.userData.uValid.value) * k
  })
  const smell = onVelja && (u.hold || u.gler > 0.15) ? {
    onClick: (e: ThreeEvent<MouseEvent>) => {
      if (e.delta > 6) return
      e.stopPropagation()
      // Klipptur hluti veggjar og fremri hol mega ekki skyggja á lokur.
      const nofn = e.intersections.filter((x) => !(utlit(x.object.name, s).klippt && x.point.dot(SKURDUR) > klippa.constant) && !(['hold', 'aed'].includes(HLUTIR[x.object.name]?.gerd) && iGati(x.point))).map((x) => x.object.name)
      const mark = nofn.find((x) => HLUTIR[x]?.gerd === 'loka') ?? nofn[0] ?? n
      onVelja(!s.opid && s.ham !== 'prof' && HLUTIR[mark]?.gerd === 'hold' ? holfUndir(mark, e.ray) : mark)
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' },
    onPointerOut: () => { setYfir(false); document.body.style.cursor = '' },
  } : { raycast: () => null }
  return (
    <group>
      {a && <mesh key={smell.onClick ? 's' : 'o'} name={n} geometry={geo} material={a} visible={u.hold} {...(u.hold ? smell : { raycast: () => null })} />}
      <mesh key={'g' + (!u.hold && 'onClick' in smell)} name={n} geometry={geo} material={g} renderOrder={h.gerd === 'hold' ? 3 : 2} {...(u.hold ? { raycast: () => null } : smell)} />
      {valid && !s.flug && !s.hofn && <Merki position={s.allt || s.opid ? midja : GOT[n]?.[0] ?? AEDASTADIR[n] ?? midja} hlid={s.allt || s.opid ? 0 : /^v|mitur|osaed|lungnas|lungnab/.test(n) ? 130 : -130} flokkur={s.allt || s.opid ? '' : 'lina'} texti={NOFN[n]?.nafn ?? ''} />}
    </group>
  )
}

function blodkorn() {
  const pt: THREE.Vector2[] = []
  for (let i = 0; i <= 12; i++) { const r = i / 12, h = 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.21 + 2.0 * r * r - 1.12 * r ** 4); pt.push(new THREE.Vector2(r, h)) }
  for (let i = 11; i >= 0; i--) pt.push(new THREE.Vector2(pt[i].x, -pt[i].y))
  return new THREE.LatheGeometry(pt, 14)
}
/** Mörk hvers áfanga í FLAEDI á miðlínu blóðsins. */
export const BIL = (l: Leid, i: number): [number, number] => { const g = l.hlid, m = [0, g.thri - 34, g.thri + 12, g.lungna + 20, g.lunga + 30, g.mitur - 30, g.mitur + 12, g.osaed + 6, N]; return [m[i], m[i + 1] + (i === 1 || i === 5 ? 26 : 0)] }
const FJ = 620
function Blod({ s }: { s: SenuStada }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(blodkorn, [])
  const korn = useMemo(() => Array.from({ length: FJ * 2 }, (_, i) => ({ l: i % 2, i: Math.random() * N, h: Math.random() * 6.283, r: Math.sqrt(Math.random()), v: 0.75 + Math.random() * 0.5, bid: Math.random(), sn: Math.random() * 6 })), [])
  const o = useMemo(() => new THREE.Object3D(), []), q = useMemo(() => new THREE.Vector3(), []), lit = useMemo(() => new THREE.Color(), [])
  const bl = useMemo(() => new THREE.Color('#2f6bff'), []), ra = useMemo(() => new THREE.Color('#ff2a26'), [])
  const efni = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.35, emissive: '#ffffff', emissiveIntensity: 0 }), [])
  const styrkur = useRef(0), ljos = useMemo(() => new Float32Array(FJ * 2).fill(1), [])
  useFrame((state, dt) => {
    const m = ref.current
    if (!m) return
    styrkur.current += ((s.ham === 'rafbod' ? 0 : s.opid || s.flug || s.bil !== null || gatFyrir(s) ? 1 : 0.0) - styrkur.current) * (1 - Math.exp(-dt * 5))
    m.visible = styrkur.current > 0.02
    if (!m.visible) return
    const a = astand(), d = klukka.stopp ? 0 : Math.min(dt, 0.05) * klukka.hradi * 100
    for (let j = 0; j < korn.length; j++) {
      const k = korn[j], l: Leid = leidir[k.l], g = l.hlid
      let v: number, hlid = Infinity
      // Hraðinn fer eftir því hvar kornið er og hvaða lokur eru opnar.
      if (k.i < g.gatt) v = 0.7
      else if (k.i < g.thri) { v = a.av > 0.5 ? 1 + a.gattir : 0.35; if (a.av < 0.5) hlid = g.thri }
      else if (k.i < g.lungna) { v = a.halfmana > 0.3 ? 2.6 : a.av > 0.5 ? 0.45 : 0.1; if (a.halfmana < 0.3) hlid = g.lungna }
      else if (k.i < g.vgatt) v = a.halfmana > 0.3 ? 2 : 0.75
      else if (k.i < g.mitur) { v = a.av > 0.5 ? 1 + a.gattir : 0.35; if (a.av < 0.5) hlid = g.mitur }
      else if (k.i < g.osaed) { v = a.halfmana > 0.3 ? 2.8 : a.av > 0.5 ? 0.5 : 0.1; if (a.halfmana < 0.3) hlid = g.osaed }
      else v = a.halfmana > 0.3 ? 2.4 : 0.6
      const ny = k.i + v * k.v * d
      const mork = hlid - 3 - k.bid * 34
      k.i = ny > mork && k.i <= hlid ? Math.max(k.i, Math.min(ny, mork)) : ny
      if (k.i >= N - 1) k.i = 0
      const i = Math.floor(k.i), i3 = i * 3
      stadur(l, k.i, q)
      const hv = (k.i > g.thri && k.i < g.lungna) || (k.i > g.mitur && k.i < g.osaed) ? 1 - a.hvolf * 0.35 : 1
      const r = l.r[i] * 0.86 * k.r * hv, c = Math.cos(k.h) * r, si = Math.sin(k.h) * r
      o.position.set(q.x + l.n[i3] * c + l.b[i3] * si, q.y + l.n[i3 + 1] * c + l.b[i3 + 1] * si, q.z + l.n[i3 + 2] * c + l.b[i3 + 2] * si)
      o.rotation.set(k.sn + U.uTimi.value * k.v * 1.3, k.sn * 2 + U.uTimi.value * 0.8, k.h)
      // Aðeins sá hluti leiðarinnar sem textinn fjallar um er bjartur.
      const mk = s.bil === null || s.flug ? null : BIL(l, s.bil), virkt = !mk || (k.i >= mk[0] && k.i < mk[1])
      ljos[j] += ((virkt ? 1 : 0) - ljos[j]) * (1 - Math.exp(-dt * 6))
      const nand = s.flug ? 0.42 * THREE.MathUtils.smoothstep(o.position.distanceTo(state.camera.position), 0.025, 0.07) : 1
      // Þegar lungnaæðarnar eru faldar hverfur blóðið í þeim líka.
      const lungu = s.allt || s.flug || s.bil === 3 || (s.bil === 4 && k.i > g.lunga) || o.position.z > -0.2 ? 1 : 1 - THREE.MathUtils.smoothstep(Math.abs(o.position.x), 0.24, 0.34)
      o.scale.setScalar(0.0135 * (0.55 + 0.6 * ljos[j]) * nand * lungu * styrkur.current * Math.min(1, k.i / 12, (N - 1 - k.i) / 12))
      o.updateMatrix(); m.setMatrixAt(j, o.matrix)
      const sur = Math.min(1, Math.max(0, (k.i - g.lunga + 14) / 28))
      m.setColorAt(j, lit.copy(bl).lerp(ra, sur).multiplyScalar(0.12 + 0.88 * ljos[j]))
    }
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[geo, efni, FJ * 2]} frustumCulled={false} raycast={() => null} />
}

// Leiðslukerfið er teiknað eftir lýsingu bókarinnar; það er ekki í líkanasafninu.
type V3 = [number, number, number]
export const BRAUTIR: { p: V3[]; t: [number, number]; r: number }[] = [
  { p: [[-0.36, 0.4, 0.0], [-0.24, 0.27, -0.08], [-0.17, 0.08, -0.12], [-0.15, -0.06, -0.09]], t: [0, 0.05], r: 0.007 },
  { p: [[-0.36, 0.4, 0.0], [-0.42, 0.2, 0.08], [-0.33, -0.02, 0.06], [-0.15, -0.06, -0.09]], t: [0, 0.055], r: 0.006 },
  { p: [[-0.36, 0.4, 0.0], [-0.2, 0.36, -0.2], [0.05, 0.3, -0.36], [0.2, 0.2, -0.4]], t: [0, 0.07], r: 0.006 },
  { p: [[-0.15, -0.06, -0.09], [-0.07, -0.06, -0.02], [0.02, -0.06, 0.04], [0.07, -0.09, 0.075]], t: [0.125, 0.14], r: 0.011 },
  { p: [[0.07, -0.09, 0.075], [0.14, -0.18, 0.15], [0.26, -0.31, 0.25], [0.33, -0.38, 0.3]], t: [0.14, 0.155], r: 0.009 },
  { p: [[0.07, -0.09, 0.075], [0.18, -0.17, 0.1], [0.3, -0.3, 0.18], [0.39, -0.41, 0.24]], t: [0.14, 0.155], r: 0.009 },
  { p: [[0.33, -0.38, 0.3], [0.28, -0.35, 0.39], [0.12, -0.27, 0.4], [-0.04, -0.17, 0.36]], t: [0.155, 0.2], r: 0.006 },
  { p: [[0.33, -0.38, 0.3], [0.2, -0.42, 0.31], [0.02, -0.4, 0.24], [-0.13, -0.33, 0.15]], t: [0.155, 0.2], r: 0.006 },
  { p: [[0.33, -0.38, 0.3], [0.3, -0.25, 0.4], [0.22, -0.08, 0.41], [0.14, 0.08, 0.36]], t: [0.155, 0.2], r: 0.006 },
  { p: [[0.39, -0.41, 0.24], [0.5, -0.36, 0.15], [0.54, -0.22, 0.0], [0.47, -0.05, -0.16]], t: [0.155, 0.2], r: 0.006 },
  { p: [[0.39, -0.41, 0.24], [0.4, -0.42, 0.08], [0.33, -0.34, -0.1], [0.2, -0.25, -0.24]], t: [0.155, 0.2], r: 0.006 },
  { p: [[0.39, -0.41, 0.24], [0.49, -0.29, 0.22], [0.46, -0.1, 0.12], [0.38, 0.08, -0.02]], t: [0.155, 0.2], r: 0.006 },
]
export const HNUTAR: Record<string, V3> = { sa: [-0.36, 0.4, 0.0], av: [-0.15, -0.06, -0.09], his: [0.0, -0.06, 0.03], greinar: [0.25, -0.27, 0.2], purkinje: [0.42, -0.4, 0.2] }
function Leidslukerfi({ syna, valid }: { syna: boolean; valid: string | null }) {
  const brautir = useMemo(() => BRAUTIR.map((b) => ({
    geo: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(b.p.map((x) => new THREE.Vector3(...x))), 40, b.r, 8),
    efni: new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, uniforms: { ...U, uBil: { value: new THREE.Vector2(...b.t) }, uSyn: { value: 0 }, uNedri: { value: b.t[0] > 0.1 ? 1 : 0 }, uVirk: { value: 1 } },
      vertexShader: 'varying float u; void main(){u=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float uT,uTh,uSyn,uNedri,uVirk; uniform vec2 uBil; varying float u; void main(){ float ta=mix(uBil.x,uBil.y,u); float x=mix(uT,uTh,uNedri)-ta; float g=x<0.?0.:exp(-x/.018)*uVirk; gl_FragColor=vec4(mix(vec3(.62,.5,.22),vec3(2.6,2.,.9),g),(.5+g*.5)*uSyn); }',
    }),
  })), [])
  const hn = useRef<THREE.Group>(null)
  const syn = useRef(0)
  useFrame((_, dt) => {
    syn.current += ((syna ? 1 : 0) - syn.current) * (1 - Math.exp(-dt * 5))
    // Komist boðið ekki niður kvikna His-knippið og greinarnar aldrei. Purkinje-þræðirnir byrja sjálfir.
    brautir.forEach((b, i) => { b.efni.uniforms.uSyn.value = syn.current; b.efni.uniforms.uVirk.value = klukka.bilun === 'av' && i > 2 && i < 6 ? 0 : 1 })
    U.uRaf.value = syn.current
    hn.current?.children.forEach((m, i) => {
      const x = (i && klukka.bilun === 'sa' ? U.uTh : U.uT).value - [0, 0.05][i], g = x < 0 ? 0 : i ? (x < 0.075 ? 1 : Math.exp(-(x - 0.075) / 0.02)) : Math.exp(-x / 0.05)
      m.scale.setScalar(syn.current * (1 + g * 0.7))
      ;((m as THREE.Mesh).material as THREE.MeshBasicMaterial).color.setRGB(1 + g * 2.2, 0.75 + g * 1.4, 0.25 + g * 0.6)
    })
  })
  return (
    <group visible={syna || syn.current > 0.02}>
      {brautir.map((b, i) => <mesh key={i} geometry={b.geo} material={b.efni} renderOrder={6} raycast={() => null} />)}
      <group ref={hn}>{(['sa', 'av'] as const).map((k) => <mesh key={k} position={HNUTAR[k]} renderOrder={7} raycast={() => null}><sphereGeometry args={[0.024, 20, 16]} /><meshBasicMaterial depthTest={false} transparent toneMapped={false} /></mesh>)}</group>
      {syna && valid && HNUTAR[valid] && <Merki position={HNUTAR[valid]} hlid={18} texti={NOFN[valid].nafn} />}
    </group>
  )
}

/** Nöfn hólfa og æða utan við hjartað með línu að staðnum, og lokur sem segja hvort þær eru opnar. */
const HOLF: [string, V3, number][] = [['efriholaed', [-0.35, 0.72, -0.08], -60], ['hgatt', [-0.33, 0.1, 0.0], -90], ['hslegill', [-0.08, -0.26, 0.2], -120], ['nedriholaed', [-0.35, -0.6, -0.12], -50], ['osaed', [0.03, 0.7, -0.42], 60], ['lungnastofn', [0.1, 0.46, 0.05], 120], ['vgatt', [0.08, 0.14, -0.3], 110], ['vslegill', [0.27, -0.27, 0.02], 100]]
const LOKUR: [string, V3, 'av' | 'halfmana', number][] = [['thriblodka', [-0.24, -0.14, 0.05], 'av', -52], ['lungnaloka', [0.073, 0.2, 0.22], 'halfmana', -74], ['osaedarloka', [0.02, 0.13, -0.05], 'halfmana', 170], ['miturloka', [0.08, -0.03, -0.18], 'av', 150]]
function Nofn({ s, onVelja }: { s: SenuStada; onVelja?: (n: string) => void }) {
  const lok = s.ham === 'hringur'
  if (!s.allt && !lok && s.valid) return null
  return <>
    {!lok && HOLF.filter(([n]) => n !== s.valid).map(([n, p, hl]) => <Merki key={n} position={p} hlid={hl} texti={NOFN[n].nafn} flokkur="daufur lina" onSmell={onVelja && (() => onVelja(n))} />)}
    {lok && LOKUR.map(([n, p, g, hl]) => <Merki key={n} position={p} hlid={hl} texti={NOFN[n].nafn.replace(' (tvíblöðkuloka)', '')} flokkur="lina loka" breyta={(e) => { const o = astand()[g] > 0.5; if (e.dataset.o !== String(o)) { e.dataset.o = String(o); e.textContent = `${NOFN[n].nafn.replace(' (tvíblöðkuloka)', '')}: ${o ? 'opin' : 'lokuð'}` } }} />)}
  </>
}

export interface Sjonarhorn { fra: V3; a: V3 }
/** Punktar af yfirborði hjartans, til að finna hve langt frá myndavélin þarf að vera svo það sjáist allt. */
let PUNKTAR: THREE.Vector3[] = []
const TAN = Math.tan((16 * Math.PI) / 180), LOFT = 0.94
/** Sjónarhorn fyrir nýja símaútlitið: miðpunktur og fjarlægð sem passa í auða hlutann af skjánum. */
function passa({ fra, a }: Sjonarhorn, heilt: boolean, w: number, h: number) {
  const m = new THREE.Vector3(...a), u = new THREE.Vector3(...fra).sub(m), d0 = u.length(), hF = autt(h).h
  u.normalize()
  if (!heilt || !PUNKTAR.length) return { m, u, d: d0 * Math.max(h / hF, (0.72 * h) / w) }
  const x = new THREE.Vector3(0, 1, 0).cross(u).normalize(), y = u.clone().cross(x), b = [Infinity, -Infinity, Infinity, -Infinity]
  for (const p of PUNKTAR) { const px = p.dot(x), py = p.dot(y); b[0] = Math.min(b[0], px); b[1] = Math.max(b[1], px); b[2] = Math.min(b[2], py); b[3] = Math.max(b[3], py) }
  m.set(0, 0, 0).addScaledVector(x, (b[0] + b[1]) / 2).addScaledVector(y, (b[2] + b[3]) / 2)
  const tv = TAN * (hF / h) * LOFT, th = TAN * (w / h) * LOFT, v = new THREE.Vector3()
  let d = 0
  for (const p of PUNKTAR) { v.copy(p).sub(m); d = Math.max(d, v.dot(u) + Math.max(Math.abs(v.dot(y)) / tv, Math.abs(v.dot(x)) / th)) }
  return { m, u, d }
}
const q0 = new THREE.Vector3()
/** Gatið og skurðurinn í hverjum ramma. */
function opna(s: SenuStada, sjonarhorn: Sjonarhorn, dt: number) {
    // Gatið opnast við staðinn og lokast áður en það færist annað.
    const G = gatFyrir(s), R = GAT.uGatR, stadur0 = G && GAT.uGat.value.distanceToSquared(q0.set(...G[0])) < 1e-6
    if (G && !stadur0 && R.value < 0.02) { GAT.uGat.value.set(...G[0]); GAT.uGatS.value.set(...sjonarhorn.fra).sub(q0.set(...sjonarhorn.a)).normalize() }
    R.value += ((stadur0 ? G[1] : 0) - R.value) * (1 - Math.exp(-dt * (stadur0 ? 3.2 : 9))); if (!stadur0 && R.value < 0.02) R.value = 0
    GAT.uInni.value = s.flug ? 1 : 0
    const mark = s.opid && !s.flug && s.ham !== 'rafbod' ? 0.0 : 1.2
    klippa.constant += (mark - klippa.constant) * (1 - Math.exp(-dt * 3.2))
}
function Stjorn({ s, sjonarhorn, flug, faersla, ny, hladid }: { ny: boolean; hladid: boolean; s: SenuStada; sjonarhorn: Sjonarhorn; flug: React.RefObject<number>; faersla: (i: number) => void }) {
  const cc = useRef<CameraControls>(null)
  const { camera, size } = useThree()
  const fyrst = useRef(true)
  const p = useMemo(() => new THREE.Vector3(), []), m = useMemo(() => new THREE.Vector3(), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const mjo = size.width < 760, heilt = sjonarhorn === FRAMAN || sjonarhorn === YFIRLIT
  const plass = useRef({ d: 1, h: 0 }), hlidrun = useRef(0), kula = useMemo(() => new THREE.Spherical(), [])
  useEffect(() => rauntimi(cc.current), [])
  useEffect(() => {
    if (s.flug) return
    if (ny) {
      const { m, u, d } = passa(sjonarhorn, heilt, size.width, size.height)
      plass.current = { d, h: autt(size.height).h }
      cc.current?.setFocalOffset(0, 0, 0, false)
      cc.current?.setLookAt(m.x + u.x * d, m.y + u.y * d, m.z + u.z * d, m.x, m.y, m.z, !fyrst.current)
      if (hladid) fyrst.current = false
      return
    }
    const { fra, a } = sjonarhorn, k = mjo ? 1.45 : 1
    cc.current?.setFocalOffset(mjo ? 0 : -0.22, mjo ? 0.42 : 0.04, 0, false)
    cc.current?.setLookAt(a[0] + (fra[0] - a[0]) * k, a[1] + (fra[1] - a[1]) * k, a[2] + (fra[2] - a[2]) * k, ...a, !fyrst.current)
    fyrst.current = false
  }, [sjonarhorn, s.flug, mjo, ny, ny && hladid, ny && size.width])
  useEffect(() => { if (ny) return () => (camera as THREE.PerspectiveCamera).clearViewOffset() }, [ny, camera])
  /** Færir líkanið í miðju auða svæðisins og minnkar það þegar spjaldið stækkar. Snúningur notandans heldur sér. */
  const adlaga = () => {
    const h = size.height, au = autt(h), P = plass.current, c = cc.current
    if (c && !s.flug && P.h && Math.abs(au.h - P.h) > 3) {
      const d = passa(sjonarhorn, heilt, size.width, h).d
      void c.dollyTo(c.getSpherical(kula, true).radius * (d / P.d), true)
      plass.current = { d, h: au.h }
    }
    const mark = s.flug ? 0 : h / 2 - au.midja
    hlidrun.current += (mark - hlidrun.current) * (fyrst.current ? 1 : 1 - Math.exp(-HR.raun * 7))
    ;(camera as THREE.PerspectiveCamera).setViewOffset(size.width, h, 0, hlidrun.current, size.width, h)
  }
  const sidast = useRef(-1)
  const eigin = useRef<{ p: THREE.Vector3; q: THREE.Quaternion } | null>(null)
  const ljos = useRef<THREE.PointLight>(null)
  useFrame((_, dt) => {
    tif(dt)
    if (ny) adlaga()
    opna(s, sjonarhorn, dt)
    if (ljos.current) { ljos.current.intensity = s.flug ? 0.55 : 0; ljos.current.position.copy(camera.position) }
    if (cc.current) cc.current.enabled = !s.flug
    const c = camera as THREE.PerspectiveCamera, sjon = s.flug ? 82 : 32
    if (Math.abs(c.fov - sjon) > 0.05) { c.fov += (sjon - c.fov) * (1 - Math.exp(-dt * 4)); c.updateProjectionMatrix() }
    if (!s.flug) { eigin.current = null; return }
    // CameraControls skrifar yfir myndavélina í hverjum ramma og því geymir flugið eigin stöðu.
    eigin.current ??= { p: camera.position.clone(), q: camera.quaternion.clone() }
    const e = eigin.current
    if (!klukka.stopp) flug.current = (flug.current + dt * 17) % (N - 60)
    const l = leidir[0]
    stadur(l, flug.current, p); stadur(l, flug.current + 26, m)
    const k = 1 - Math.exp(-dt * 5)
    e.p.lerp(p, k)
    camera.position.copy(e.p)
    camera.up.copy(upp)
    camera.lookAt(m)
    e.q.slerp(camera.quaternion, 1 - Math.exp(-dt * 3))
    camera.quaternion.copy(e.q)
    const r = Math.round(flug.current / 4)
    if (r !== sidast.current) { sidast.current = r; faersla(flug.current) }
  })
  return <><CameraControls ref={cc} makeDefault minDistance={0.8} maxDistance={ny ? 12 : 7} smoothTime={0.55} draggingSmoothTime={0.12} /><pointLight ref={ljos} distance={2.4} decay={1.1} color="#fff0e2" intensity={0} /></>
}

function Likan({ s, onVelja }: { s: SenuStada; onVelja?: (n: string) => void }) {
  const { scene } = useLikanskra('./models/hjarta.glb')
  const hl = useMemo(() => { const u: [string, THREE.BufferGeometry][] = []; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u.push([o.name, o.name === 'lungnaslagaedar' ? hreinsa((o as THREE.Mesh).geometry, -1.4) : (o as THREE.Mesh).geometry]) }); return u }, [scene])
  useMemo(() => {
    // Hjartað sjálft ræður stærðinni. Langir endar æðanna mega fara út fyrir.
    const veggir = new THREE.Box3()
    for (const [n, g] of hl) if (HLUTIR[n]?.gerd === 'hold') { g.computeBoundingBox(); veggir.union(g.boundingBox!) }
    const H = veggir.max.y - veggir.min.y, y0 = veggir.min.y - 0.08 * H, y1 = veggir.max.y + 0.72 * H
    PUNKTAR = []
    for (const [n, g] of hl) if (HLUTIR[n] && !/lungnasl|lungnabl/.test(n)) { const p = g.attributes.position, i = g.index; for (let j = 0, m = i ? i.count : p.count; j < m; j += 60) { const v = new THREE.Vector3().fromBufferAttribute(p, i ? i.getX(j) : j); if (v.y > y0 && v.y < y1) PUNKTAR.push(v) } }
  }, [hl])
  return <>{hl.filter(([n]) => HLUTIR[n]).map(([n, g]) => <Hluti key={n} n={n} geo={g} s={s} onVelja={onVelja} />)}</>
}
function Tilbuid({ lata }: { lata: () => void }) { useEffect(() => lata(), [lata]); return null }

/** Fluginu er stýrt hér þegar sviðið á myndavélina. */
function Flugvel({ flug, faersla, ljos }: { ljos: React.RefObject<THREE.PointLight | null>; flug: React.RefObject<number>; faersla: (i: number) => void }) {
  const camera = useThree((t) => t.camera) as THREE.PerspectiveCamera, V = useMemo(() => ({ p: camera.position.clone(), q: camera.quaternion.clone(), a: new THREE.Vector3(), b: new THREE.Vector3(), sidast: -1 }), [camera])
  useEffect(() => () => { camera.fov = 32; camera.updateProjectionMatrix() }, [camera])
  useFrame((_, dt) => {
    if (Math.abs(camera.fov - 82) > 0.05) { camera.fov += (82 - camera.fov) * (1 - Math.exp(-dt * 4)); camera.updateProjectionMatrix() }
    if (!klukka.stopp) flug.current = (flug.current + dt * 17) % (N - 60)
    stadur(leidir[0], flug.current, V.a); stadur(leidir[0], flug.current + 26, V.b)
    V.p.lerp(V.a, 1 - Math.exp(-dt * 5)); camera.position.copy(V.p); camera.up.set(0, 1, 0); camera.lookAt(V.b)
    V.q.slerp(camera.quaternion, 1 - Math.exp(-dt * 3)); camera.quaternion.copy(V.q); ljos.current?.position.copy(V.p)
    const r = Math.round(flug.current / 4); if (r !== V.sidast) { V.sidast = r; faersla(flug.current) }
  })
  return null
}
/** Hjartað sjálft án striga og myndavélar, fyrir símaútgáfuna. */
export function Hjartamynd({ s, horn, onVelja, flug, faersla }: { s: SenuStada; horn: Sjonarhorn; onVelja?: (n: string) => void; flug: React.RefObject<number>; faersla: (i: number) => void }) {
  const ljos = useRef<THREE.PointLight>(null)
  useFrame((_, dt) => { tif(dt); opna(s, horn, dt) })
  // Flugljósið er alltaf til en slökkt utan flugs. Nýtt ljós í senunni kostar nýja þýðingu á öllum efnum og þá frýs síðan.
  return <><pointLight ref={ljos} distance={2.4} decay={1.1} color="#fff0e2" intensity={s.flug ? 0.55 : 0} /><Likan s={s} onVelja={onVelja} /><Blod s={s} />{!s.flug && s.ham !== 'rafbod' && !s.hofn && s.ham !== 'prof' && <Nofn s={s} onVelja={onVelja} />}<Leidslukerfi syna={s.ham === 'rafbod' && !s.flug} valid={s.valid} />{s.flug && <Flugvel ljos={ljos} flug={flug} faersla={faersla} />}</>
}

const ENGIR: Straumur[] = []
export default function HjartaSena({ ny = false, s, sjonarhorn, onVelja, flug, faersla, tilbuid }: { /** Nýja símaútlitið, sjá svid/Simi.tsx. */ ny?: boolean; s: SenuStada; sjonarhorn: Sjonarhorn; onVelja?: (n: string) => void; flug: React.RefObject<number>; faersla: (i: number) => void; tilbuid: () => void }) {
  const [hladid, setHladid] = useState(false), likan = useRef<THREE.Group>(null), lata = useCallback(() => { setHladid(true); tilbuid() }, [tilbuid])
  return (
    <Canvas dpr={SKERPA} camera={{ fov: 32, near: 0.01, far: 40, position: [1.6, 0.6, 4.4] }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }}>
      <Klukkan />
      <color attach="background" args={['#160a10']} />
      <directionalLight position={[2.5, 4, 5]} intensity={1.9} color="#fff1e6" />
      <directionalLight position={[-5, 1, -3]} intensity={1.5} color="#8fa6ff" />
      <directionalLight position={[3, -4, -2]} intensity={0.8} color="#ff6a5c" />
      <Suspense fallback={null}><group ref={likan}><Likan s={s} onVelja={onVelja} /><Blod s={s} /></group>{!s.flug && (s.ham === 'flaedi' || s.ham === 'hringur' || s.ham === 'hlutar') && <Nofn s={s} onVelja={onVelja} />}<Leidslukerfi syna={s.ham === 'rafbod' && !s.flug} valid={s.valid} /><Tilbuid lata={lata} /></Suspense>
      {!s.flug && <Agnahjupur rot={likan} sena="hjarta" lykill={`${s.ham}|${s.valid ?? ''}`} stor={0} straumar={ENGIR} svif={0.8} fjarlaegd={6.9} />}
      <Stjorn ny={ny} hladid={hladid} s={s} sjonarhorn={sjonarhorn} flug={flug} faersla={faersla} />
      <Ljomi styrkur={s.ham === 'rafbod' ? 0.7 : 0.22} throskuldur={1} />
    </Canvas>
  )
}
