import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import GOGN from '../../data/mork/rar.json'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Jardlag } from '../../sjukdomar/vefir/sameiginlegt/jardlag'
import { Harsekkur } from '../../sjukdomar/vefir/thrymlabolur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P2, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Skel } from './sameiginlegt/taugaendi'

const LYF = '#4fd8ff', FITA = '#ffd766', RAR = '#a98be0', RXR = '#5f9fd0', DNA = '#e0a070'
const D = GOGN as unknown as { lyf: Sameind; midja: P3; trans: Sameind }

/* ---------- Fitukirtillinn: frumur fyllast af fitu, springa og fitan rennur upp hársekkinn ---------- */
const HALS: P2 = [-0.55, 0.75], STEFNA: P2 = [0.72, -0.69], STORT = 1.9, LITID = 0.98, NF = 58, NB = 34, HX = -2.1
const HRINGUR: P2[] = Array.from({ length: 25 }, (_, i) => { const w = -Math.PI / 2 + (i / 24) * Math.PI; return [Math.max(0, Math.cos(w)) * 2, Math.sin(w) * 2] })
interface Fruma { x: number; y: number; r: number; a: number; d: number }
/** Hálf renna sem er opin að framan. */
const renna = (c: (u: number) => P2, r: (u: number) => number, th: number, n = 40) => {
  const M = 18, P: number[] = [], ix: number[] = [], m = 2 * (M + 1)
  for (let j = 0; j <= n; j++) {
    const u = j / n, a = c(Math.max(0, u - 0.01)), b = c(Math.min(1, u + 0.01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]), hx = (b[1] - a[1]) / l, hy = -(b[0] - a[0]) / l, [x, y] = c(u)
    for (let k = 0; k < m; k++) { const uti = k <= M, w = ((uti ? k : 2 * M + 1 - k) / M) * Math.PI, R = r(u) + (uti ? th : 0); P.push(x + hx * Math.cos(w) * R, y + hy * Math.cos(w) * R, -Math.sin(w) * R) }
    if (j < n) for (let k = 0; k < m; k++) { const q = j * m + k, s = j * m + ((k + 1) % m); ix.push(q, s, q + m, s, s + m, q + m) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
const RAS = (u: number): P2 => [HALS[0] + (HX + 0.2 - HALS[0]) * u, HALS[1] + 0.25 * Math.sin(u * Math.PI) + 0.3 * u]
export function Kirtillinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? LITID : STORT, 0.42), F = useMjukt(lyf ? 0.12 : 1, 0.5), hylki = useRef<THREE.Group>(null), net = useRef<THREE.InstancedMesh>(null), T = useTimi(lyf)
  const veggur = useVef({ a: '#d98a80', b: '#8a4248', tid: 4, hryf: 0.02, gljai: 0.45 }), hud = useVef({ a: '#e9b596', b: '#b86f62', tid: 3, hryf: 0.02, gljai: 0.35 }), har = useVef({ a: '#6a4024', b: '#3a2010', tid: 7, hryf: 0.01, gljai: 0.7 }), grunn = useVef({ a: '#d0607a', b: '#7a2c48', tid: 5, hryf: 0.03, gljai: 0.5 })
  const M = useMemo(() => {
    veggur.side = THREE.DoubleSide
    const kula = new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), flot = new THREE.RingGeometry(0, 1, 28, 8), geo = mergeGeometries([kula, flot].map((g) => { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) c.fill(g === flot ? 1 - 0.72 * mjuk(0.74, 0.98, Math.hypot(p.getX(i), p.getY(i))) : 0.4, i * 3, i * 3 + 3); return g.setAttribute('color', new THREE.BufferAttribute(c, 3)) }))
    const sekkur = renna((u) => [HX, lerp(-2.55, 2.72, u)], (u) => 0.4 + 0.2 * mjuk(0.8, 1, u) + 0.08 * mjuk(0.16, 0.02, u), 0.13), ras = renna(RAS, () => 0.24, 0.1)
    const strik = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[HX - 0.1, -2.4, 0], [HX - 0.12, -0.5, -0.05], [HX - 0.06, 1.6, 0], [HX + 0.18, 3.3, 0.1]] as P3[]).map((p) => new THREE.Vector3(...p))), 50, 0.085, 14)
    return { geo, sekkur, ras, strik, efni: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6, clearcoat: 0.2, clearcoatRoughness: 0.6, envMapIntensity: 0.4, side: THREE.DoubleSide }), litir: ['#c8455e', '#c98a3a', '#43265e'].map((c) => new THREE.Color(c)), c: new THREE.Color(), o: new THREE.Object3D() }
  }, [veggur])
  /** Frumurnar ýta hver á aðra. Ungar frumur eru yst, þær fyllast af fitu á leiðinni inn. */
  const S = useMemo(() => {
    const f: Fruma[] = Array.from({ length: NF }, (_, i) => ({ x: 0, y: 0, r: 0.1, a: (i + 0.5) / NF, d: 0 }))
    let talning = 0
    const midja = (R: number): P2 => [HALS[0] + STEFNA[0] * R, HALS[1] + STEFNA[1] * R]
    const ny = (q: Fruma, R: number) => { const w = slembi(talning++, 1623) * 6.283, m = midja(R); q.x = m[0] + Math.cos(w) * (R - 0.3); q.y = m[1] + Math.sin(w) * (R - 0.3); q.a = 0; q.d = 0; q.r = 0.02 }
    f.forEach((q) => { const a = q.a; ny(q, STORT); const m = midja(STORT); q.x = lerp(q.x, m[0], a * 0.8); q.y = lerp(q.y, m[1], a * 0.8); q.a = a })
    const skref = (dt: number, R: number, med: boolean) => {
      const m = midja(R), E: P2 = [m[0] - STEFNA[0] * R * 0.42, m[1] - STEFNA[1] * R * 0.42], mork = Math.round(NF * (R / STORT) ** 2); let lif = 0
      f.forEach((q) => { if (q.d === 0) lif++ })
      f.forEach((q, i) => {
        if (q.d > 0) { q.d += dt / 2.6; if (q.d >= 1) { if (lif < mork) { ny(q, R); lif++ } else { q.d = 1; q.r = 0 } } }
        else { const a0 = q.a; q.a += dt / (med ? 30 : 21); if (q.a >= 1) ny(q, R); else if (lif > mork && q.a > 0.12) { q.d = 0.01; lif-- } else if (med && a0 < 0.6 && q.a >= 0.6 && i % 2) q.d = 0.01 }
        const mark = q.d >= 1 ? 0 : lerp(0.17, 0.37, mjuk(0, 0.75, q.a)) * (1 - 0.65 * q.d) * (1 - mjuk(0.94, 1, q.a)); q.r += (mark - q.r) * Math.min(1, dt * 3)
        const v = 0.55 * q.a * q.a; q.x += (E[0] - q.x) * v * dt; q.y += (E[1] - q.y) * v * dt
      })
      for (let i = 0; i < NF; i++) for (let j = 0; j < i; j++) { const p = f[i], q = f[j], dx = p.x - q.x, dy = p.y - q.y, l = Math.hypot(dx, dy) || 0.01, s = (p.r + q.r) * 0.94 - l; if (s > 0 && p.r > 0.01 && q.r > 0.01) { const k = (s * 0.32) / l; p.x += dx * k; p.y += dy * k; q.x -= dx * k; q.y -= dy * k } }
      f.forEach((q) => { const dx = q.x - m[0], dy = q.y - m[1], l = Math.hypot(dx, dy), h = R - 0.2 - q.r * 0.8; if (l > h) { q.x = m[0] + (dx / l) * h; q.y = m[1] + (dy / l) * h } })
    }
    for (let i = 0; i < 700; i++) skref(0.05, STORT, false)
    return { f, skref, midja }
  }, [])
  useFrame((_, dt) => {
    const R = K.current, m = S.midja(R); S.skref(Math.min(dt, 0.05), R, lyf)
    if (hylki.current) { hylki.current.position.set(m[0], m[1], 0); hylki.current.scale.setScalar(R / 1.93) }
    const n = net.current; if (!n) return
    S.f.forEach((q, i) => { M.o.position.set(q.x, q.y, 0.02 + (i % 5) * 0.004); M.o.scale.setScalar(Math.max(0.0001, q.r)); M.o.updateMatrix(); n.setMatrixAt(i, M.o.matrix); M.c.copy(M.litir[0]).lerp(M.litir[1], mjuk(0.1, 0.8, q.a)).lerp(M.litir[2], mjuk(0, 0.3, q.d)); n.setColorAt(i, M.c) })
    n.instanceMatrix.needsUpdate = true; if (n.instanceColor) n.instanceColor.needsUpdate = true
  })
  return <group position={sima ? [0.25, 0.85, 0] : [1.05, -0.25, 0]} rotation={[0.08, -0.12, 0]} scale={sima ? 0.52 : 0.92}>
    <group ref={hylki}><Skel pk={HRINGUR} a="#c9756f" b="#7c3a42" /></group>
    <mesh geometry={M.sekkur} material={veggur} raycast={() => null} /><mesh geometry={M.ras} material={veggur} raycast={() => null} /><mesh geometry={M.strik} material={har} raycast={() => null} />
    <mesh position={[HX - 0.1, -2.42, 0]} scale={[0.26, 0.24, 0.2]} material={har} raycast={() => null}><sphereGeometry args={[1, 26, 18]} /></mesh>
    {([[-4.2, HX - 0.62], [HX + 0.62, 3.1]] as P2[]).map(([a, b]) => <Jardlag key={a} x0={a} x1={b} dypt={1.5} n={50} m={16} topp={(x) => 2.72 + 0.03 * Math.sin(x * 4)} botn={(x) => 2.22 + 0.05 * Math.sin(x * 3)} efni={hud} lykill={() => 0} />)}
    <instancedMesh ref={net} args={[M.geo, M.efni, NF]} frustumCulled={false} raycast={() => null} />
    {/* Kjarnar og fitudropar á skurðfletinum */}
    <Agnir n={NF} litur="#7a3a86" ljos={0.05} r={1} f={(i, _t, o) => { const q = S.f[i]; if (q.r < 0.03) return false; const s = q.r * 0.36 * (1 - 0.55 * q.a) * (1 + 0.5 * q.d); o.position.set(q.x + q.r * 0.12 * Math.sin(i), q.y + q.r * 0.12 * Math.cos(i), 0.05); o.scale.set(s, s, s * 0.6) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
    <Agnir n={NF * 7} litur="#f0c04a" ljos={0.02} r={1} f={(i, _t, o) => { const q = S.f[Math.floor(i / 7)], k = i % 7; if (q.r < 0.03 || q.a < 0.12 + k * 0.08 || q.d > 0.4) return false; const w = k * 0.898 + i, l = q.r * (0.58 + 0.9 * mjuk(0.9, 1, q.a)), s = lerp(0.2, 0.37, mjuk(0.15, 0.85, q.a)) * lerp(0.17, 0.37, q.a) * 0.5 * mjuk(0, 0.1, q.a - 0.12 - k * 0.08); o.position.set(q.x + Math.cos(w) * l, q.y + Math.sin(w) * l, 0.06); o.scale.set(s, s, s * 0.7) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* Grunnfrumur yst: þær skipta sér og búa til nýjar fitufrumur */}
    <Grunnfrumur e={grunn} f={(i, o) => { const R = K.current, m = S.midja(R), w = 2.62 + ((i + 0.5) / NB) * 5.75; o.position.set(m[0] + Math.cos(w) * (R - 0.09), m[1] + Math.sin(w) * (R - 0.09), 0.03); o.rotation.z = w; const k = (R / STORT) ** 0.9; o.scale.set(0.09, 0.165 * k, 0.12) }} />
    {/* Húðfitan rennur út um rásina, upp með hárinu og út á húðina */}
    <Agnir n={170} litur={FITA} ljos={0.18} r={0.062} f={(i, t, o) => {
      if (slembi(i, 1624) > F.current) return false
      const u = (slembi(i, 1625) + t * 0.055) % 1, R = K.current, m = S.midja(R), a = mjuk(0, 0.2, u), b = mjuk(0.2, 0.42, u), h = slembi(i, 1626) - 0.5, z = 0.05 + 0.1 * slembi(i, 1627)
      if (u < 0.2) { const w = slembi(i, 1628) * 6.283, x0 = m[0] - STEFNA[0] * R * 0.42 + Math.cos(w) * 0.32, y0 = m[1] - STEFNA[1] * R * 0.42 + Math.sin(w) * 0.32; o.position.set(lerp(x0, HALS[0], a), lerp(y0, HALS[1] + h * 0.28, a), 0.12) }
      else if (u < 0.42) { const p = RAS(b); o.position.set(p[0], p[1] + h * 0.3, z) }
      else { const y = lerp(RAS(1)[1], 3, (u - 0.42) / 0.58), ut = mjuk(2.45, 3, y); o.position.set(lerp(HX + 0.18, HX + 0.16 + h * 0.3, mjuk(0.42, 0.5, u)) + ut * h * 2.6, y - ut * 0.2 + h * 0.2 * (1 - mjuk(0.42, 0.5, u)), z + ut * 0.2) }
      o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 10) * (0.75 + 0.6 * slembi(i, 1629)))
    }} />
    {lyf && <Agnir n={26} litur={LYF} ljos={0.45} f={(i, t, o) => { const u = (slembi(i, 1630) + t * 0.09) % 1, w = -1.9 + slembi(i, 1631) * 2.9, R = K.current, m = S.midja(R), l = lerp(R + 2.1, R * 0.55, u); o.position.set(m[0] + Math.cos(w) * l, m[1] + Math.sin(w) * l, 0.3); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6, T.current)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>}
    <Merki position={lyf ? [0.75, -0.45, 0.2] : [1.9, -1.7, 0.2]} hlid={sima ? (lyf ? 24 : -14) : 80} texti={lyf ? 'Kirtillinn minnkar' : 'Fitukirtill'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    {!lyf && <Merki position={[0.35, 0.05, 0.3]} hlid={sima ? 26 : 130} texti="Frumurnar springa" flokkur="lina fremst" />}
    <Merki position={[HX - 0.1, sima ? 0 : 1.5, 0.3]} hlid={sima ? 0 : -80} texti={lyf ? 'Lítil húðfita' : 'Húðfita'} flokkur={sima ? '' : 'lina'} />
    <Merki position={[HX, -2.75, 0.3]} texti="Hársekkur" flokkur="daufur" />
  </group>
}
function Grunnfrumur({ e, f }: { e: THREE.Material; f: (i: number, o: THREE.Object3D) => void }) {
  const ref = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  useFrame(() => { const m = ref.current; if (!m) return; for (let i = 0; i < NB; i++) { f(i, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={ref} args={[undefined, undefined, NB]} material={e} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 20, 14]} /></instancedMesh>
}

/* ---------- Kjarninn: lyfið snýst í virkt form og sest í viðtaka á DNA ---------- */
const HREYF = [14, 20, 21], hluti = (m: Sameind, i: number[]): Sameind => ({ a: i.map((k) => m.a[k]), t: m.t.flatMap(([a, b]) => { const p = i.indexOf(a), q = i.indexOf(b); return p < 0 || q < 0 ? [] : [[p, q]] }) }) as Sameind
const FASTUR = hluti(D.trans, D.trans.a.map((_, i) => i).filter((i) => !HREYF.includes(i))), LAUS = hluti(D.trans, [13, ...HREYF]), ASINN = new THREE.Vector3(...(D.trans.a[13].slice(1) as P3)).normalize()
const RNAF = (u: number, o: THREE.Vector3) => o.set(3.1 - 0.5 * Math.sin(u * 2.4) - 1.7 * u, -0.35 - 1.5 * u + 0.16 * Math.sin(u * 13), 0.55 + 0.25 * Math.sin(u * 7))
export function Vidtakinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-rar'), T = useTimi(lyf), m = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), k = useRef<THREE.Group>(null), brems = useRef<THREE.Group>(null), pol = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0)
  const e = useVef({ a: RAR, b: '#4c3588', tid: 2.2, hryf: 0.03 }), x = useVef({ a: RXR, b: '#28466e', tid: 2.2, hryf: 0.03 }), d = useVef({ a: DNA, b: '#8a5030', tid: 3, hryf: 0.02 }), ko = useVef({ a: '#8fe08a', b: '#2f7a48', tid: 4, hryf: 0.04 }), br = useVef({ a: '#9a94a8', b: '#4a4658', tid: 3, hryf: 0.1 }), po = useVef({ a: '#e6b84c', b: '#8a5a1c', tid: 2.6, hryf: 0.1 }), v = D.midja
  useFrame(() => {
    const t = T.current, u = mjuk(0, 1.4, t), sn = mjuk(2, 4, t), inn = mjuk(4.6, 6.6, t), A: P3 = sima ? [-1.6, 4.55, 1.2] : [-3.3, 2.7, 1.2]
    if (m.current) { m.current.visible = lyf && t < 6.9; m.current.position.set(lerp(A[0] - (1 - u) * 1.6, v[0], inn), lerp(A[1] + (1 - u) * 0.8, v[1], inn), lerp(A[2], v[2] + 0.1, inn)); m.current.rotation.set(0.25 * Math.sin(t * 0.7) * (1 - inn), 0.25 * Math.sin(t * 0.5) * (1 - inn), lerp(0.15, 1.1, inn)); m.current.scale.setScalar(Math.max(0.001, lerp(1.6 * u, 0.53, inn) * (1 - mjuk(6.5, 6.9, t)))) }
    if (l.current) l.current.quaternion.setFromAxisAngle(ASINN, Math.PI * (1 - sn))
    if (b.current) { b.current.visible = lyf && t > 6.4; b.current.scale.setScalar(Math.max(0.001, mjuk(6.4, 6.9, t))) }
    // Bremsupróteinið víkur þegar lyfið sest og hjálparprótein kemur í staðinn.
    const fra = lyf ? mjuk(7, 8.6, t) : 0; if (brems.current) { brems.current.visible = fra < 0.99; brems.current.position.set(lerp(0.45, -1.7, fra), lerp(3.75, 5.6, fra) + 0.04 * Math.sin(t * 1.4), 0.5); brems.current.scale.setScalar(Math.max(0.001, 1 - fra)) }
    const til = lyf ? mjuk(7.8, 9.4, t) : 0; if (k.current) { k.current.visible = til > 0.01; k.current.position.set(lerp(2.6, 0.45, til), lerp(5.4, 3.75, til) + 0.04 * Math.sin(t * 1.4), 0.5); k.current.scale.setScalar(Math.max(0.001, Math.min(1, til * 2))) }
    if (pol.current) { const w = lyf ? mjuk(9, 10.6, t) : 0; pol.current.position.set(3.1 + (1 - w) * 1.6, (1 - w) * 1.1 + 0.03 * Math.sin(t * 3) * w, 0.1); pol.current.scale.setScalar(Math.max(0.001, Math.min(1, w * 2.5))) }
    const s = !lyf ? 0 : t < 2 ? 1 : t < 4.6 ? 2 : t < 6.6 ? 0.5 : t < 9 ? 3 : 4; if (s !== sid.current) { sid.current = s; setSt(s) }
  })
  const lengd = () => { const q = T.current - 10.4; return q < 0 || !lyf ? 0 : Math.min(1, (q % 9) / 6) }
  return <group position={sima ? [0, 0.1, 0] : [0.95, -1.35, 0]} rotation={[0.06, sima ? -0.1 : -0.16, 0]} scale={sima ? 0.52 : 0.82}>
    <mesh geometry={g.rar} material={e} raycast={() => null} /><Skurdur g={g.rar_flotur} litur="#dccff4" /><mesh geometry={g.rxr} material={x} raycast={() => null} /><mesh geometry={g.dna} material={d} raycast={() => null} />
    <group ref={k} visible={false}><mesh material={ko} scale={[0.85, 0.7, 0.6]} raycast={() => null}><icosahedronGeometry args={[1, 7]} /></mesh></group>
    <group ref={brems}><mesh material={br} scale={[0.95, 0.62, 0.6]} raycast={() => null}><icosahedronGeometry args={[1, 7]} /></mesh></group>
    <group ref={pol} scale={0.001}><mesh material={po} scale={[0.62, 0.72, 0.6]} raycast={() => null}><icosahedronGeometry args={[1, 7]} /></mesh></group>
    <group ref={m} visible={false}><Lyfjasameind m={FASTUR} r={0.07} kol={LYF} /><group ref={l}><Lyfjasameind m={LAUS} r={0.07} kol={LYF} /></group></group>
    <group ref={b} visible={false} position={[0, 0, 0.1]}><Lyfjasameind m={D.lyf} r={0.055} kol={LYF} /></group>
    <Helix f={RNAF} n={44} litir={['#ff9a5a', '#ff9a5a']} r={0.22} snun={30} einn k={0.075} syna={(u) => u < lengd()} />
    <Merki position={[-1.3, sima ? 1.1 : 1.5, 0.6]} hlid={sima ? -6 : -80} texti="RAR" flokkur={sima ? '' : 'lina'} /><Merki position={[2.15, 1.9, 0.6]} hlid={sima ? 6 : 70} texti="RXR" flokkur={sima ? '' : 'lina'} />
    <Merki position={[-3.4, -0.95, 0.4]} texti="DNA" flokkur="daufur" />
    {st === 0 && <Merki position={[0.45, 3.9, 1]} hlid={sima ? -10 : 80} texti="Bremsuprótein" flokkur="lina fremst" />}
    {(st === 1 || st === 2) && <Merki position={sima ? [-1.3, 3.75, 1.2] : [-3.1, 1.95, 1.2]} texti={st === 1 ? 'Ísótretínóín' : 'Endinn snýst við'} flokkur="fremst" />}
    {st > 2 && <Merki position={[v[0], v[1], v[2] + 0.2]} hlid={sima ? -8 : -130} texti="Lyfið situr í viðtakanum" flokkur="lina fremst" />}
    {st > 3 && <Merki position={[0.9, 4.2, 0.8]} hlid={sima ? 14 : 80} texti="Hjálparprótein" flokkur="lina" />}
    {st > 3 && <Merki position={[2.2, -1.75, 0.5]} texti="Genið er lesið" flokkur="fremst" />}
  </group>
}

/** Hársekkurinn úr Sjúkdómum: graftarbóla án lyfs og opinn hársekkur með litlum fitukirtlum með lyfi. */
export const Husekkur = ({ lyf }: Senueigindi) => <Harsekkur s={1} stig={lyf ? 5 : 3} />

/** Hve mikið er eftir af húðfitu og stíflum eftir fjögurra mánaða meðferð. */
export function Minna() {
  const R: [string, number, string][] = [['Húðfita', 10, FITA], ['Stíflur', 30, '#e8c49c']]
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Eftir fjögurra mánaða meðferð var húðfitan um 10% af því sem hún var og stíflur í hársekkjum um 30%.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Eftir fjóra mánuði á lyfinu</text>
    {R.map(([n, v, c], i) => { const y = 46 + i * 42; return <g key={n}><text x="14" y={y - 7}>{n}</text><rect x="14" y={y} width="270" height="14" rx="7" fill="#fff" opacity="0.1" /><rect x="14" y={y} width={2.7 * v} height="14" rx="7" fill={c} /><text x={2.7 * v + 24} y={y + 12} style={{ fill: c }}>{v}% eftir</text></g> })}
  </svg>
}
