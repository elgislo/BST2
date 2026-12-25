/** Senur kókaíns: kransæðin, miðsnesið og umbunarstöðin. Allt er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { skifa, useMjor, useVaegi, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp
/* ---------- Kransæðin ---------- */
const KN = 130, KM = 44, KOP = 0.98, KX0 = -7.2, KX1 = 7.2, SK = 0.55, BOTN = Math.PI * 1.41
const bunga = (x: number, w: number) => Math.exp(-(((x - SK) / w) ** 2))
const odru = (a: number) => (0.5 + 0.5 * Math.cos(a - BOTN)) ** 1.6
/** Innri geisli æðarinnar í hverri stöðu. Eftir langa notkun er veggurinn þykkur öðrum megin. */
const innri = (x: number, a: number, st: number) => (st === 0 ? 1.3 : st === 1 ? 1.12 - 0.42 * bunga(x, 1.5) : 1.2 - 0.95 * bunga(x, 1.35) * odru(a))
const ytri = (x: number, st: number) => (st === 0 ? 1.68 : st === 1 ? 1.56 - 0.34 * bunga(x, 1.6) : 1.7 + 0.1 * bunga(x, 1.6))
function aedaform(st: number) {
  const p: number[] = [], l: number[] = [], c = new THREE.Color(), fita = new THREE.Color('#f0c65a'), innan = new THREE.Color('#e58a7c'), utan = new THREE.Color('#a8483f')
  for (const lag of [0, 1]) for (let i = 0; i <= KN; i++) for (let j = 0; j <= KM; j++) {
    const x = KX0 + ((KX1 - KX0) * i) / KN, a = KOP + ((Math.PI * 2 - 2 * KOP) * j) / KM, r = lag ? ytri(x, st) : innri(x, a, st)
    p.push(x, Math.sin(a) * r, Math.cos(a) * r)
    c.copy(lag ? utan : innan).lerp(fita, lag || st < 2 ? 0 : Math.min(1, bunga(x, 1.25) * odru(a) * 1.5)); l.push(c.r, c.g, c.b)
  }
  return { p: new Float32Array(p), l: new Float32Array(l) }
}
function Aedaveggur({ v }: { v: ReturnType<typeof useVaegi> }) {
  const F = useMemo(() => [0, 1, 2].map(aedaform), []), sidast = useRef('')
  const g = useMemo(() => {
    const n = (KN + 1) * (KM + 1), k = (lag: number, i: number, j: number) => lag * n + i * (KM + 1) + j, u: number[] = []
    for (let i = 0; i < KN; i++) {
      for (let j = 0; j < KM; j++) {
        u.push(k(0, i, j), k(0, i + 1, j), k(0, i, j + 1), k(0, i + 1, j), k(0, i + 1, j + 1), k(0, i, j + 1))
        u.push(k(1, i, j), k(1, i, j + 1), k(1, i + 1, j), k(1, i + 1, j), k(1, i, j + 1), k(1, i + 1, j + 1))
      }
      for (const j of [0, KM]) u.push(k(0, i, j), k(1, i, j), k(0, i + 1, j), k(0, i + 1, j), k(1, i, j), k(1, i + 1, j))
    }
    const x = new THREE.BufferGeometry()
    x.setAttribute('position', new THREE.BufferAttribute(F[0].p.slice(), 3)); x.setAttribute('color', new THREE.BufferAttribute(F[0].l.slice(), 3))
    x.setIndex(u); x.computeVertexNormals(); return x
  }, [F])
  useFrame(() => {
    const w = [v.a.current, v.b.current, v.c.current], s = w.map((q) => q.toFixed(3)).join()
    if (s === sidast.current) return
    sidast.current = s
    const p = g.attributes.position.array as Float32Array, l = g.attributes.color.array as Float32Array
    for (let i = 0; i < p.length; i++) { p[i] = w[0] * F[0].p[i] + w[1] * F[1].p[i] + w[2] * F[2].p[i]; l[i] = w[0] * F[0].l[i] + w[1] * F[1].l[i] + w[2] * F[2].l[i] }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals()
  })
  return <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.48} clearcoat={0.5} clearcoatRoughness={0.35} envMapIntensity={0.35} side={THREE.DoubleSide} /></mesh>
}
const VODVI = Array.from({ length: 34 }, (_, i) => { const r = i % 2, k = Math.floor(i / 2); return { x: -6.6 + k * 0.82 + r * 0.4, y: -2.55 - r * 0.62, z: -0.1 - slembi(i, 3) * 0.5 } })
const TAPPI = Array.from({ length: 70 }, (_, i) => ({ x: SK + 0.25 + (slembi(i, 11) - 0.5) * 1.7, a: BOTN + (slembi(i, 13) - 0.5) * 1.7, u: slembi(i, 12), k: slembi(i, 14) }))
function Kransaed({ st }: { st: number }) {
  const v = useVaegi(st), sk = useMemo(skifa, []), fasi = useRef(0), sl = useRef({ f: 0, d: 0 }), W = () => [v.a.current, v.b.current, v.c.current]
  // Hraði blóðsins og sláttur hjartans fylgja stöðunni.
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), w = W(), s = sl.current
    fasi.current += dt * (w[0] + 0.8 * w[1] + 0.3 * w[2]) * 0.075
    s.f = (s.f + dt * (w[0] * 1.1 + w[1] * 2 + w[2] * 1.25)) % 1; s.d = Math.exp(-(((s.f - 0.2) / 0.1) ** 2))
  })
  const R = (x: number, a: number) => { const w = W(); return w[0] * innri(x, a, 0) + w[1] * innri(x, a, 1) + w[2] * innri(x, a, 2) }
  const lit = useMemo(() => ({ heil: new THREE.Color('#c2483f'), sveltur: new THREE.Color('#5d3f63') }), [])
  const aftan = (x: number) => mjuk(SK - 0.8, SK + 1.8, x)
  return (
    <group position={[0.7, 0.75, 0]} scale={0.94}>
      <Aedaveggur v={v} />
      <Agnir n={150} litur="#e0483e" ljos={0.16} f={(i, t, o) => {
        const u = (slembi(i) + fasi.current * (0.85 + slembi(i, 4) * 0.3)) % 1, x = lerp(KX0, KX1, u), a = KOP + 0.2 + slembi(i, 1) * (Math.PI * 2 - 2 * KOP - 0.4)
        if (x > SK - 0.4 && slembi(i, 6) < 0.78 * v.c.current) return false
        const r = Math.max(0.05, R(x, a) - 0.24) * Math.sqrt(slembi(i, 2))
        o.position.set(x, Math.sin(a) * r, Math.min(0.25, Math.cos(a) * r)); o.rotation.set(i + t * 0.5, i * 2.1, t * 0.4 + i); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14))
      }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* Blóðflögur á ferð og þær sem festast við vegginn. */}
      <Agnir n={26} litur="#f4e6c0" ljos={0.25} f={(i, t, o) => {
        const u = (slembi(i, 20) + fasi.current * 1.05) % 1, x = lerp(KX0, KX1, u), a = KOP + 0.3 + slembi(i, 21) * 3.6, r = Math.max(0.05, R(x, a) - 0.18) * (0.6 + 0.4 * slembi(i, 22))
        if (x > SK && slembi(i, 23) < 0.8 * v.c.current) return false
        o.position.set(x, Math.sin(a) * r, Math.min(0.3, Math.cos(a) * r)); o.rotation.set(t + i, i, 0); o.scale.set(1, 0.55, 1)
      }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
      <Agnir n={70} litur="#d9b98a" ljos={0.04} f={(i, t, o) => {
        const q = TAPPI[i], b = i < 16 ? v.b.current : 0, c = v.c.current, k = Math.max(b, c)
        if (k < 0.04) return false
        const r = R(q.x, q.a) - 0.12 - (c > b ? q.u * 0.95 * bunga(q.x, 1.1) : 0.02), s = mjuk(q.k * 0.5, q.k * 0.5 + 0.5, k)
        o.position.set(q.x, Math.sin(q.a) * r, Math.cos(q.a) * r + 0.02); o.rotation.set(i, i * 2, 0.1 * Math.sin(t + i)); o.scale.set(s * 1.25, s * 0.8, s * 1.25)
      }}><icosahedronGeometry args={[0.13, 1]} /></Agnir>
      {/* Fíbrínþræðir og blóðkorn föst í tappanum. */}
      <Agnir n={46} litur="#e6cfa4" ljos={0.05} f={(i, _t, o) => {
        const q = TAPPI[i], s = mjuk(0.45, 1, v.c.current)
        if (s < 0.03) return false
        const r = R(q.x, q.a) - 0.1 - slembi(i, 31) * 0.9 * bunga(q.x, 1.1)
        o.position.set(q.x, Math.sin(q.a) * r, Math.cos(q.a) * r + 0.06); o.rotation.set(slembi(i, 32) * 6, slembi(i, 33) * 6, slembi(i, 34) * 6); o.scale.setScalar(s)
      }}><capsuleGeometry args={[0.014, 0.85, 4, 6]} /></Agnir>
      <Agnir n={26} litur="#b8302c" ljos={0.12} f={(i, _t, o) => {
        const q = TAPPI[i + 40], s = mjuk(0.5, 1, v.c.current)
        if (s < 0.03) return false
        const r = R(q.x, q.a) - 0.25 - slembi(i, 41) * 0.6 * bunga(q.x, 1)
        o.position.set(q.x, Math.sin(q.a) * r, Math.cos(q.a) * r + 0.05); o.rotation.set(i, i * 1.7, i); o.scale.setScalar(s * 0.85)
      }}><primitive object={sk} attach="geometry" /></Agnir>
      {/* Hjartavöðvinn undir æðinni. Sá hluti sem er fyrir aftan þrenginguna sveltur. */}
      <Agnir n={VODVI.length} litur="#c2483f" ljos={0} lita={(i, c) => { c.copy(lit.heil).lerp(lit.sveltur, aftan(VODVI[i].x) * Math.min(1, 0.42 * v.b.current + v.c.current)) }} f={(i, _t, o) => {
        const m = VODVI[i], k = sl.current.d * (1 - 0.85 * aftan(m.x) * v.c.current)
        o.position.set(m.x, m.y + 0.05 * k, m.z); o.rotation.set(0, 0, Math.PI / 2 + 0.12 * (slembi(i, 5) - 0.5)); o.scale.set(1 + 0.16 * k, 1 - 0.14 * k, 1 + 0.16 * k)
      }}><capsuleGeometry args={[0.31, 0.95, 10, 20]} /></Agnir>
      {/* Súrefni á leið í vöðvann. */}
      <Agnir n={60} litur="#9fe0ff" ljos={0.8} r={0.055} f={(i, t, o) => {
        const u = (slembi(i, 50) + t * 0.16) % 1, x = -6.2 + slembi(i, 51) * 12.6, w = W()
        if (slembi(i, 52) > (x > SK - 0.2 ? w[0] + 0.45 * w[1] + 0.06 * w[2] : w[0] + 0.75 * w[1] + 0.85 * w[2])) return false
        o.position.set(x + 0.1 * Math.sin(t + i), lerp(-1.35, -2.8, u), 0.5 + slembi(i, 53) * 0.2); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5))
      }} />
      <Merki position={[-3.4, 1.75, 0.2]} texti={['Kransæð', 'Æðin herpist', 'Æðin er skemmd'][st]} flokkur={st ? 'fremst' : ''} />
      {st === 1 && <Merki position={[SK + 0.7, -0.75, 0.7]} hlid={90} texti="Blóðflögur loða saman" flokkur="lina fremst" />}
      {st === 2 && <Merki position={[SK + 0.75, -0.1, 0.7]} hlid={95} texti="Blóðtappi" flokkur="lina fremst" />}
      {st === 2 && <Merki position={[SK - 0.9, -1.0, 0.75]} hlid={-80} texti="Fita í æðaveggnum" flokkur="lina" />}
      <Merki position={[-3.6, -3.75, 0.2]} texti={st === 1 ? 'Vöðvinn vinnur hraðar' : 'Hjartavöðvi'} flokkur="daufur" />
      {st > 0 && <Merki position={[3.6, -3.75, 0.2]} texti={st === 1 ? 'Fær of lítið súrefni' : 'Vöðvinn deyr'} flokkur="fremst" />}
    </group>
  )
}

/* ---------- Miðsnesið ---------- */
// Miðsnesið séð frá hlið: nefbroddurinn snýr til vinstri. Lögunin er teiknuð frjálst eftir líffærafræði nefsins.
const SNES: [number, number][] = [[-0.55, 2.55], [-1.05, 1.75], [-1.75, 0.65], [-2.5, -0.35], [-2.75, -0.95], [-2.45, -1.4], [-1.75, -1.5], [-1.1, -1.72], [0.4, -1.75], [2, -1.72], [3.15, -1.6], [3.3, -0.7], [3, 0.35], [2.35, 1.25], [1.6, 1.9], [0.6, 2.45]]
const HUD: P3[] = ([[-0.7, 3.7], [-0.72, 3], [-1.0, 2.45], [-1.55, 1.55], [-2.3, 0.45], [-3.05, -0.55], [-3.3, -1.15], [-2.95, -1.7], [-2.2, -1.82], [-1.75, -2.05], [-1.85, -2.7], [-2.15, -3.15], [-1.9, -3.55]] as [number, number][]).map(([x, y]) => [x, y, 0])
const GAT: [number, number] = [-0.95, -0.35], GX = 1.18, GY = 0.92
const oslett = (a: number) => 1 + 0.13 * Math.sin(a * 3 + 0.6) + 0.08 * Math.sin(a * 7 + 2) + 0.05 * Math.sin(a * 13)
/** Skeri: allt innan gatsins er tekið burt. uG er stærð gatsins. Formúlan er sú sama og í oslett. */
const GLSLGAT = `uniform float uG;varying vec3 vP;
bool iGati(vec3 p){vec2 q=(p.xy-vec2(${GAT[0].toFixed(3)},${GAT[1].toFixed(3)}))/vec2(${GX},${GY});float a=atan(q.y,q.x);return length(q)<uG*(1.+.13*sin(a*3.+.6)+.08*sin(a*7.+2.)+.05*sin(a*13.));}`
type Gatgildi = { uG: { value: number }; uM: { value: number } }
function gatefni(m: THREE.MeshPhysicalMaterial, u: Gatgildi, mjokka = false) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vP;${mjokka ? 'uniform float uM;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvP=position;${mjokka ? 'transformed-=normal*uM;' : ''}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${GLSLGAT}`).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(iGati(vP))discard;')
  }
  m.customProgramCacheKey = () => `gat${mjokka}`
  return m
}
const AEDAR = ([
  [[[3.05, -0.4], [2, -0.15], [0.9, -0.45], [-0.1, -0.2], [-1, -0.45], [-1.8, -0.75]], 0.075],
  [[[2.9, 0.3], [1.9, 0.55], [0.8, 0.35], [-0.2, 0.5], [-1.05, 0.15], [-1.7, -0.25]], 0.065],
  [[[0.7, 2.2], [0.45, 1.5], [-0.15, 1.05], [-0.7, 0.45], [-1.1, -0.1]], 0.06],
  [[[2.8, -1.35], [1.5, -1.2], [0.3, -1.35], [-0.6, -1.05], [-1.3, -0.8]], 0.06],
  [[[0.9, -0.45], [0.6, -0.85], [-0.1, -0.75], [-0.75, -0.7]], 0.04],
  [[[1.9, 0.55], [1.7, 1.05], [1.1, 1.4], [0.6, 1.65]], 0.04],
  [[[-0.15, 1.05], [-0.75, 1.2], [-1.1, 1.05]], 0.035],
  [[[0.8, 0.35], [0.4, 0.75], [-0.15, 0.7], [-0.6, 0.05]], 0.035],
  [[[-1.05, 0.15], [-1.4, -0.3], [-2.1, -0.6], [-2.35, -0.95]], 0.035],
] as [[number, number][], number][]).map(([p, r]) => ({ r, k: new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0.2)), false, 'centripetal') }))
/** Æð sem mjókkar til endanna. */
function mjoAed({ k, r }: { k: THREE.CatmullRomCurve3; r: number }) {
  const g = new THREE.TubeGeometry(k, 70, r, 10), p = g.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    const u = Math.floor(i / 11) / 70, m = mjuk(-0.02, 0.05, u) * (1 - 0.35 * u) * (1 - mjuk(0.8, 1.02, u))
    k.getPointAt(u, c); q.fromBufferAttribute(p, i).sub(c).multiplyScalar(Math.max(0.05, m)).add(c); p.setXYZ(i, q.x, q.y, q.z)
  }
  return g
}
/** Ójafn kantur gatsins. */
function kantur(R: number, h: number, k: number) {
  const g = new THREE.TorusGeometry(1, R, 18, 110), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = Math.atan2(y, x), j = oslett(a) * (1 + k * Math.sin(a * 17 + p.getZ(i) * 9) * 0.05); p.setXYZ(i, x * j * GX, y * j * GY, p.getZ(i) * h) }
  g.computeVertexNormals(); return g
}
function Midsnesi({ st }: { st: number }) {
  const v = useVaegi(st), u = useMemo<Gatgildi>(() => ({ uG: { value: 0 }, uM: { value: 0 } }), []), hud = useGler('#c79bd8', 0.9), rim = useRef<THREE.Group>(null)
  const E = useMemo(() => {
    const lina = new THREE.CatmullRomCurve3(SNES.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(120).slice(0, -1).map((p) => new THREE.Vector2(p.x, p.y))
    return {
      slim: gatefni(new THREE.MeshPhysicalMaterial({ color: '#d9776c', roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.25, envMapIntensity: 0.4, side: THREE.DoubleSide }), u),
      aed: gatefni(new THREE.MeshPhysicalMaterial({ color: '#d02a2a', emissive: '#a01212', emissiveIntensity: 0.35, roughness: 0.35, clearcoat: 0.6 }), u, true),
      nef: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(HUD.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), 90, 0.17, 14),
      plata: new THREE.ExtrudeGeometry(new THREE.Shape(lina), { depth: 0.2, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.05, bevelSegments: 3 }).translate(0, 0, -0.1),
      aedar: AEDAR.map(mjoAed), k1: kantur(0.13, 1.35, 1), k2: kantur(0.07, 1.9, 0),
      l: ['#d9776c', '#e9c9bd', '#c4685e'].map((c) => new THREE.Color(c)),
    }
  }, [u])
  useFrame(() => {
    const w = [v.a.current, v.b.current, v.c.current], G = w[2] < 0.03 ? 0 : 0.92 * mjuk(0.05, 1, w[2])
    u.uG.value = G; u.uM.value = 0.024 * w[1] + 0.008 * w[2]
    const m = (k: 'r' | 'g' | 'b') => w[0] * E.l[0][k] + w[1] * E.l[1][k] + w[2] * E.l[2][k]
    E.slim.color.setRGB(m('r'), m('g'), m('b'))
    if (rim.current) { rim.current.visible = G > 0.05; rim.current.scale.set(Math.max(0.01, G), Math.max(0.01, G), Math.max(0.01, Math.min(1, G * 1.6))) }
  })
  const iGati = (x: number, y: number) => Math.hypot((x - GAT[0]) / GX, (y - GAT[1]) / GY) < u.uG.value * 1.25
  return (
    <group position={[0.9, 0.15, 0]} rotation={[0, 0.22, 0]} scale={1.12}>
      <mesh geometry={E.nef} material={hud} renderOrder={4} raycast={() => null} />
      <mesh geometry={E.plata} material={E.slim} raycast={() => null} />
      {E.aedar.map((g, i) => <mesh key={i} geometry={g} material={E.aed} raycast={() => null} />)}
      <group ref={rim} position={[GAT[0], GAT[1], 0]} visible={false}>
        <mesh geometry={E.k1} raycast={() => null}><meshPhysicalMaterial color="#8e2f2c" roughness={0.75} clearcoat={0.15} /></mesh>
        <mesh geometry={E.k2} raycast={() => null} scale={[0.92, 0.92, 0.7]}><meshPhysicalMaterial color="#dfe6ee" roughness={0.4} clearcoat={0.6} /></mesh>
      </group>
      {/* Blóð á ferð um slímhúðina */}
      <Agnir n={90} litur="#ff5a52" ljos={0.7} r={0.05} f={(i, t, o) => {
        const q = AEDAR[i % 9], m = v.a.current + 0.14 * v.b.current + 0.6 * v.c.current
        if (slembi(i, 3) > m) return false
        const w = (slembi(i, 1) + t * 0.05) % 1
        q.k.getPoint(w, o.position)
        if (iGati(o.position.x, o.position.y)) return false
        o.position.z += q.r + 0.02; o.scale.setScalar(Math.min(1, w * 9, (1 - w) * 9) * (0.6 + q.r * 6))
      }} />
      {/* Hrúður við sárið */}
      <Agnir n={34} litur="#5e2420" ljos={0.03} f={(i, _t, o) => {
        const s = mjuk(0.5, 1, v.c.current), a = slembi(i, 61) * Math.PI * 2, r = 1.06 + slembi(i, 62) * 0.28
        if (s < 0.03) return false
        o.position.set(GAT[0] + Math.cos(a) * r * GX, GAT[1] + Math.sin(a) * r * GY, 0.16); o.rotation.set(i, i * 2, i); o.scale.set(s * (0.7 + slembi(i, 63)), s * (0.6 + slembi(i, 64)), s * 0.4)
      }}><icosahedronGeometry args={[0.09, 1]} /></Agnir>
      <Merki position={[-3.2, -1.1, 0]} hlid={-40} texti="Nefbroddur" flokkur="lina daufur" />
      <Merki position={[2.6, 0.9, 0.2]} hlid={50} texti={['Slímhúð með æðum', 'Fölnuð slímhúð', 'Bólgin slímhúð'][st]} flokkur="lina" />
      {st === 1 && <Merki position={[-0.6, 0.45, 0.3]} hlid={-110} texti="Æðarnar herpast" flokkur="lina fremst" />}
      {st === 2 && <Merki position={[GAT[0], GAT[1], 0]} texti="Gat í gegn" flokkur="fremst" />}
      {st === 2 && <Merki position={[GAT[0] + 0.95, GAT[1] - 0.62, 0.15]} hlid={95} texti="Bert brjósk" flokkur="lina" />}
    </group>
  )
}

/* ---------- Umbunarstöðin ---------- */
const UV: P3[] = Array.from({ length: 20 }, (_, i) => [-2.6 + (i % 5) * 1.3, 0, 0.75 - Math.floor(i / 5) * 0.72]), HORFNIR = [6, 13, 17]
const hnudur = () => new THREE.LatheGeometry(new THREE.SplineCurve([[0, 0.7], [1.4, 0.7], [2.5, 0.75], [3.05, 1], [3.2, 1.5], [3, 2.15], [2.3, 2.75], [1.4, 3.2], [0.85, 3.8], [0.7, 4.8], [0.66, 8]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(90).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y)), 90)
const UFERJA: P3[] = [[-2.15, 0.72, 0.6], [2.15, 0.72, 0.6]]
const gy = (x: number) => -1.62 - 0.035 * x * x
function golfid() {
  const g = new THREE.BoxGeometry(9.4, 0.5, 4.2, 90, 4, 40), p = g.attributes.position
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - 0.035 * p.getX(i) ** 2 + 0.03 * Math.sin(p.getX(i) * 2.3 + p.getZ(i) * 1.7))
  g.computeVertexNormals(); return g
}
function Umbun({ st }: { st: number }) {
  const v = useVaegi(st), gler = useGler('#a89bff', 1.1), hn = useMemo(hnudur, []), golf = useMemo(golfid, []), him = useVef({ a: '#8a4a74', b: '#4d2448', tid: 1.6, hryf: 0.04 })
  const W = () => [v.a.current, v.b.current, v.c.current], til = (i: number) => (HORFNIR.includes(i) ? 1 - mjuk(0.2, 0.9, v.c.current) : 1)
  const bladra = (b: number, t: number, o: THREE.Object3D) => o.position.set((slembi(b, 1) - 0.5) * 4.2 + 0.05 * Math.sin(t + b), 1.2 + slembi(b, 2) * 1.35, (slembi(b, 3) - 0.6) * 2.2)
  return (
    <group position={[0.75, 0.55, 0]} scale={0.82}>
      <mesh geometry={hn} material={gler} renderOrder={5} raycast={() => null} />
      <mesh geometry={golf} material={him} position={[0, -1.87, -0.35]} raycast={() => null} />
      {/* Blöðrur með dópamíni. Þær eru tómlegri eftir langa notkun. */}
      <Agnir n={22} litur="#cfc2ff" r={0.27} gegn={0.4} ljos={0.12} f={(i, t, o) => { bladra(i, t, o) }} />
      <Agnir n={110} litur="#ff9ad0" r={0.06} ljos={0.6} f={(i, t, o) => {
        if (slembi(i, 9) < 0.6 * v.c.current) return false
        const w = Math.floor(i / 22) * 1.26; bladra(i % 22, t, o)
        o.position.x += Math.cos(w) * 0.13; o.position.y += Math.sin(w) * 0.13; o.position.z += 0.08
      }} />
      {/* Viðtakar: 3 af 20 hverfa */}
      {[-1, 1].map((s) => <Agnir key={s} n={20} litur="#6fb0ff" ljos={0.35} f={(i, _t, o) => {
        const k = til(i), p = UV[i]
        if (k < 0.03) return false
        o.position.set(p[0] + s * 0.17, gy(p[0]) + 0.18, p[2]); o.rotation.set(0, 0, s * -0.16); o.scale.setScalar(k)
      }}><capsuleGeometry args={[0.135, 0.5, 8, 18]} /></Agnir>)}
      {/* Tóm sæti þar sem viðtakar voru */}
      <Agnir n={3} litur="#e8b8d8" ljos={0.1} f={(i, _t, o) => {
        const p = UV[HORFNIR[i]], k = mjuk(0.5, 1, v.c.current)
        if (k < 0.03) return false
        o.position.set(p[0], gy(p[0]) + 0.04, p[2]); o.rotation.x = Math.PI / 2; o.scale.setScalar(k)
      }}><torusGeometry args={[0.24, 0.03, 10, 30]} /></Agnir>
      {/* Ferjur, stíflaðar í vímu */}
      {UFERJA.map((p, i) => <group key={i} position={p}>{[-0.17, 0.17].map((q) => <mesh key={q} position={[q, 0, 0]} rotation={[0, 0, q]} raycast={() => null}><capsuleGeometry args={[0.13, 0.46, 8, 16]} /><meshPhysicalMaterial color="#e8d24a" roughness={0.35} clearcoat={0.5} /></mesh>)}</group>)}
      <Agnir n={2} litur="#7fe8ff" ljos={0.9} f={(i, _t, o) => {
        const k = v.b.current, p = UFERJA[i]
        if (k < 0.04) return false
        o.position.set(p[0], p[1] - 0.3 - (1 - k) * 0.8, p[2] + 0.1); o.scale.setScalar(k)
      }}><icosahedronGeometry args={[0.2, 1]} /></Agnir>
      {/* Dópamín í taugamótabilinu */}
      <Agnir n={150} litur="#ff9ad0" r={0.075} ljos={0.85} f={(i, t, o) => {
        const w = W()
        if (slembi(i, 30) > 0.3 * w[0] + w[1] + 0.12 * w[2]) return false
        const u = (slembi(i, 31) + t * 0.12) % 1, k = i % 20, p = UV[k], x0 = (slembi(i, 32) - 0.5) * 3.8, z0 = (slembi(i, 33) - 0.4) * 1.4, nid = mjuk(0, 0.38, u), upp = mjuk(0.62, 1, u) * (1 - w[1]), f = UFERJA[i % 2]
        const bind = til(k) > 0.5 && i % 3 === 0, tx = bind ? p[0] : x0 * 1.45, ty = bind ? gy(p[0]) + 0.58 : gy(tx) + 0.6 + slembi(i, 34) * 1.2, tz = bind ? p[2] : z0
        o.position.set(lerp(lerp(x0, tx, nid), f[0], upp) + 0.08 * Math.sin(t * 1.8 + i), lerp(lerp(0.62, ty, nid), f[1] - 0.1, upp) + 0.05 * Math.cos(t * 1.5 + i), lerp(lerp(z0, tz, nid), f[2], upp))
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8))
      }} />
      {/* Boð áfram inn í næstu frumu */}
      <Agnir n={70} litur="#ffe07a" ljos={1} r={0.07} f={(i, t, o) => {
        const k = i % 20, w = W(), p = UV[k]
        if (til(k) < 0.5 || slembi(i, 40) > 0.38 * w[0] + w[1] + 0.13 * w[2]) return false
        const u = (slembi(i, 41) + t * 0.34) % 1, s = Math.min(1, u * 8, (1 - u) * 4)
        o.position.set(p[0] * (1 - 0.25 * u), gy(p[0]) - 0.35 - u * 1.3, 1.85); o.scale.set(s, s * (1 + 1.2 * (1 - u)), s)
      }} />
      <Merki position={[0.95, 3.9, 0]} hlid={50} texti="Dópamínfruma úr miðheila" flokkur="lina daufur" />
      <Merki position={[2.3, 0.72, 0.6]} hlid={60} texti={st === 1 ? 'Kókaín í ferjunni' : 'Ferja'} flokkur={st === 1 ? 'lina fremst' : 'lina'} />
      <Merki position={[UV[4][0], gy(UV[4][0]) + 0.3, 0.75]} hlid={55} texti={st === 2 ? 'Færri viðtakar' : 'Dópamínviðtakar'} flokkur={st === 2 ? 'lina fremst' : 'lina'} />
      <Merki position={[-3.3, -2.95, 1.9]} texti={['Hófleg boð', 'Yfirþyrmandi boð', 'Dauf boð'][st]} flokkur={st ? 'fremst' : 'daufur'} />
    </group>
  )
}

/* ---------- Dofinn: natríumgöngin í himnunni ---------- */
const DX = Array.from({ length: 9 }, (_, i) => -4.4 + i * 1.1), DR = 1.25
/** Göng í tveimur röðum, ofan og neðan á þræðinum. */
const GONG = DX.flatMap((x) => [{ x, s: 1 }, { x, s: -1 }])
function Dofinn({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), taug = useGler('#8fa4ff', 0.8), vodvi = useGler('#ff6a5a', 0.8), b = useRef({ u: 0 }), t1 = useRef<THREE.Mesh>(null), t2 = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    b.current.u = (b.current.u + Math.min(dt, 0.05) * lerp(0.3, 0.13, v.c.current)) % 1
    if (t1.current) t1.current.visible = v.c.current < 0.5
    if (t2.current) t2.current.visible = v.c.current >= 0.5
  })
  const lokud = (i: number) => (GONG[i].x > -2.4 ? v.b.current : 0) + (i % 5 < 2 ? v.c.current : 0)
  const bx = () => lerp(-6, 6, b.current.u)
  // Styrkur boðsins þar sem það er statt: það deyr út við lokuðu göngin en veikist og flöktir í hjartanu.
  const afl = (x: number) => (1 - v.b.current * mjuk(-2.6, -1.1, x)) * (1 - v.c.current * (0.3 + 0.3 * Math.sin(x * 2.6)))
  const opid = (i: number) => Math.exp(-(((GONG[i].x - bx() + 0.25) / 0.75) ** 2)) * afl(GONG[i].x) * (1 - Math.min(1, lokud(i)))
  return (
    <group position={mjor ? [0.35, 0.9, 0] : [1.25, 0.4, 0]} rotation={[0.12, -0.16, 0]} scale={mjor ? 0.46 : 0.8}>
      {[taug, vodvi].map((m, k) => <mesh key={k} ref={k ? t2 : t1} material={m} rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[DR, DR, 11.6, 64, 1, true]} /></mesh>)}
      {/* Rákir hjartavöðvans */}
      <Agnir n={22} litur="#c2483f" ljos={0.15} f={(i, _t, o) => { const k = v.c.current; if (k < 0.04) return false; o.position.set(-5.4 + i * 0.514, 0, 0); o.rotation.y = Math.PI / 2; o.scale.setScalar(k) }}><torusGeometry args={[DR * 0.93, 0.025, 8, 60]} /></Agnir>
      {/* Göngin: tvær súlur sem færast í sundur þegar þau opnast */}
      {[-1, 1].map((h) => <Agnir key={h} n={GONG.length} litur="#4f86e8" ljos={0.25} f={(i, _t, o) => { const g = GONG[i], q = opid(i); o.position.set(g.x + h * (0.17 + 0.13 * q), g.s * DR, 0.12); o.rotation.set(0, 0, -h * g.s * 0.22 * (1 - q)) }}><capsuleGeometry args={[0.14, 0.5, 8, 18]} /></Agnir>)}
      {/* Natríum bíður úti og streymir inn um opin göng */}
      <Agnir n={110} litur="#7ee0a0" ljos={0.4} r={0.085} f={(i, t, o) => { const s = i % 2 ? 1 : -1; o.position.set((slembi(i, 1) - 0.5) * 11 + 0.12 * Math.sin(t * 0.8 + i), s * (DR + 0.65 + slembi(i, 2) * 1.15) + 0.08 * Math.cos(t + i * 2), (slembi(i, 3) - 0.4) * 1.6) }} />
      <Agnir n={126} litur="#7ee0a0" ljos={0.7} r={0.085} f={(i, t, o) => { const k = i % GONG.length, g = GONG[k]; if (opid(k) < 0.2 + 0.6 * slembi(i, 4)) return false; const u = (slembi(i, 5) + t * 1.1) % 1; o.position.set(g.x + (slembi(i, 6) - 0.5) * 0.9 * Math.abs(u - 0.45), g.s * lerp(DR + 0.75, 0.25, u), 0.12 + (slembi(i, 7) - 0.5) * 0.5 * u); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
      {/* Boðið sjálft */}
      <Agnir n={130} litur="#ffe07a" ljos={1} r={0.085} f={(i, t, o) => { const d = (slembi(i, 8) + slembi(i, 9) - 1.25) * 1.5, x = bx() + d; if (Math.abs(x) > 5.6 || slembi(i, 10) > afl(x)) return false; const a = slembi(i, 11) * 6.283 + t, r = Math.sqrt(slembi(i, 12)) * 0.95; o.position.set(x, Math.cos(a) * r, Math.sin(a) * r) }} />
      {/* Kókaín situr í göngunum og kemur að þeim innan frá */}
      <Agnir n={GONG.length} litur="#7fe8ff" ljos={0.9} f={(i, t, o) => { const k = Math.min(1, lokud(i)); if (k < 0.04) return false; const g = GONG[i]; o.position.set(g.x, g.s * lerp(0.2, DR - 0.22, k), 0.26); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(k) }}><octahedronGeometry args={[0.21, 0]} /></Agnir>
      {!(mjor && st === 1) && <Merki position={[-3.3, DR + 0.35, 0.2]} hlid={mjor ? 10 : 30} texti={['Natríumgöng opnast', 'Hér berst boðið enn', 'Boðið fer hægar'][st]} flokkur={st === 2 ? 'lina fremst' : 'lina'} />}
      {st > 0 && <Merki position={[1.1, mjor ? DR + 1.1 : DR, 0.3]} hlid={mjor ? 10 : 30} texti="Kókaín lokar göngunum" flokkur="lina fremst" />}
      <Merki position={[2.5, -DR - 0.2, 0.3]} hlid={mjor ? 10 : 40} texti={['Boðið kemst til heilans', 'Ekkert boð kemst áfram', 'Takturinn ruglast'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[-4.2, mjor ? -DR - 1.3 : -DR - 0.2, 0.2]} hlid={mjor ? 10 : 40} texti={st === 2 ? 'Hjartavöðvafruma' : 'Taug í nefinu'} flokkur="lina daufur" />
    </group>
  )
}

export const SENUR_KOK: Senulisti = {
  dofinn: { S: Dofinn, horn: { fra: [1.2, 1.6, 15], a: [0.5, 0.1, 0] } },
  kransaed: { S: Kransaed, horn: { fra: [1.2, 1.6, 15], a: [0.5, -0.4, 0] } },
  midsnesi: { S: Midsnesi, horn: { fra: [1, 0.8, 14.5], a: [0.7, 0, 0] } },
  umbun: { S: Umbun, horn: { fra: [1.4, 1.9, 15], a: [0.4, 0.2, 0] } },
}
