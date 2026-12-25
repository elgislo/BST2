/** Senur vefaukandi stera: hormónaöxullinn, vöðvinn og sinin, þykknandi hjartað og vaxtarlínan. Allt er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { breyting, form, useMjor, useVaegi, type Senulisti } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp, TAU = Math.PI * 2, STERI = '#ff9d3c', TESTO = '#ffe07a', LH = '#7fb8ff', FSH = '#8fe3a8'
const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))

/* ---------- Hormónaöxullinn ---------- */
const LEID_LH = ferill([[-0.25, 1.15, 0.2], [-1.6, 0.75, 0.4], [-2.05, -0.4, 0.4], [-0.95, -1.35, 0.3]]), LEID_FSH = ferill([[-0.15, 1, 0.3], [-1.05, 0.45, 0.5], [-1.35, -0.45, 0.5], [-0.55, -1.25, 0.4]])
const LEID_T = ferill([[0.95, -1.45, 0.3], [2.05, -0.75, 0.4], [2.25, 0.8, 0.4], [1.55, 2, 0.3], [0.65, 2.3, 0.2]]), LEID_S = ferill([[4.3, -0.4, 0.6], [3.3, 0.5, 0.6], [2.3, 1.7, 0.4], [0.7, 2.35, 0.25]]), LEID_S2 = ferill([[4.3, -0.4, 0.6], [3, 0.3, 0.6], [1.6, 0.9, 0.5], [0.45, 1.15, 0.3]])
/** Sáðpíplur: hver þeirra hlykkjast frá miðju út að brún eistans. */
const PIPLUR = Array.from({ length: 11 }, (_, j) => { const a = (j / 11) * TAU + 0.2, c = Math.cos(a), s = Math.sin(a); return new THREE.TubeGeometry(ferill(Array.from({ length: 16 }, (_, i): P3 => { const u = i / 15, r = 0.16 + 0.78 * u, z = (i % 2 ? 1 : -1) * 0.24 * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.08)); return [c * r - s * z, s * r + c * z, 0.12 + 0.12 * Math.sin(i * 1.9 + j)] })), 150, 0.062, 8) })
function Oxull({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), eista = useRef<THREE.Group>(null), W = () => [v.a.current, v.b.current, v.c.current]
  const und = useVef({ a: '#ffcf5a', b: '#8f6420', tid: 2.4, hryf: 0.05 }), dingull = useVef({ a: '#d98aa8', b: '#7a3450', tid: 2.6, hryf: 0.05 }), hylki = useVef({ a: '#e3bcb0', b: '#9a645c', tid: 2, hryf: 0.03 }), pip = useMemo(() => mergeGeometries(PIPLUR)!, [])
  const undir = useMemo(() => { const g = new THREE.SphereGeometry(1, 72, 48), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.07 * Math.sin(x * 5 + 1) * Math.cos(z * 4) + 0.05 * Math.sin(y * 7); p.setXYZ(i, x * 0.92 * n, y * (y < 0 ? 0.62 - 0.2 * (x * x + z * z) : 0.5) * n, z * 0.6 * n) } g.computeVertexNormals(); return g }, [])
  const frumur = useMemo(() => { const h = new THREE.SphereGeometry(0.062, 12, 10); h.scale(1.5, 1, 0.7); const hali = new THREE.TubeGeometry(ferill([[-0.08, 0, 0], [-0.2, 0.03, 0], [-0.32, -0.03, 0], [-0.46, 0.02, 0]]), 20, 0.012, 6); return mergeGeometries([h, hali])! }, [])
  useFrame(() => { const w = W(); eista.current?.scale.setScalar(w[0] + 0.66 * w[1] + 0.72 * w[2]) })
  /** Agnir eftir ferli. m er hve stór hluti sést í hverri stöðu. */
  const eftir = (k: number, leid: THREE.CatmullRomCurve3, m: [number, number, number], hr = 0.13) => (i: number, t: number, o: THREE.Object3D) => { const w = W(); if (slembi(i, k) > m[0] * w[0] + m[1] * w[1] + m[2] * w[2]) return false; const u = (slembi(i, k + 1) + t * hr) % 1; leid.getPoint(u, o.position); o.position.x += 0.18 * (slembi(i, k + 2) - 0.5); o.position.y += 0.18 * (slembi(i, k + 3) - 0.5); o.position.z += 0.16 * Math.sin(t + i); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }
  return (
    <group position={mjor ? [-0.1, 0.95, 0] : [0.75, 0.25, 0]} scale={mjor ? 0.48 : 0.94}>
      <mesh geometry={undir} material={und} position={[0, 2.35, 0]} raycast={() => null} />
      <mesh material={dingull} position={[0, 1.62, 0]} raycast={() => null}><cylinderGeometry args={[0.16, 0.1, 0.6, 24]} /></mesh>
      <mesh material={dingull} position={[-0.16, 1.12, 0.03]} scale={[0.44, 0.34, 0.36]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>
      <mesh position={[0.26, 1.16, -0.02]} scale={[0.28, 0.28, 0.28]} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /><meshPhysicalMaterial color="#b9a0d8" roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
      {/* Eistað er opnað að framan svo sáðpíplurnar sjáist. */}
      <group position={[0, -1.75, 0]}><group ref={eista} rotation={[0, 0, 0.18]}>
        <group scale={[1.28, 1, 0.85]}><mesh material={hylki} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.08, 72, 40, 0, TAU, Math.PI / 2, Math.PI / 2]} /></mesh><mesh rotation={[0, 0, 0]} position={[0, 0, 0.0]} material={hylki} raycast={() => null}><torusGeometry args={[1.07, 0.055, 14, 90]} /></mesh>
          <mesh position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1.05, 72]} /><meshStandardMaterial color="#6d3a3c" roughness={0.8} /></mesh>
          <mesh geometry={pip} raycast={() => null}><meshPhysicalMaterial color="#e8c39a" roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} /></mesh></group>
      </group></group>
      <Agnir n={46} litur={LH} ljos={0.6} r={0.065} f={eftir(1, LEID_LH, [0.95, 0.05, 0.35])} />
      <Agnir n={34} litur={FSH} ljos={0.6} r={0.06} f={eftir(5, LEID_FSH, [0.95, 0.05, 0.35])} />
      <Agnir n={56} litur={TESTO} ljos={0.75} r={0.065} f={eftir(9, LEID_T, [0.9, 0.05, 0.3])} />
      <Agnir n={90} litur={STERI} ljos={0.7} r={0.075} f={(i, t, o) => (i % 3 ? eftir(13, LEID_S, [0, 1, 0], 0.15)(i, t, o) : eftir(13, LEID_S2, [0, 1, 0], 0.15)(i, t, o))} />
      {/* Sáðfrumur synda út. */}
      <Agnir n={44} litur="#b9b4cc" ljos={0.04} f={(i, t, o) => { const w = W(); if (slembi(i, 21) > 0.95 * w[0] + 0.12 * w[1] + 0.3 * w[2]) return false; const u = (slembi(i, 22) + t * 0.07) % 1, y = 0.13 * Math.sin(u * 40 + i); o.position.set(lerp(0.6, 3.6, u), -2.15 - 0.2 * Math.sin(u * 2.6) + (slembi(i, 23) - 0.5) * 0.9 * u + y * 0.35, 0.65 + 0.3 * slembi(i, 24)); o.rotation.set(0, 0, 0.35 * Math.cos(u * 40 + i) - 0.15); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={frumur} attach="geometry" /></Agnir>
      <Merki position={[-0.7, 2.45, 0.4]} hlid={mjor ? -10 : -70} texti="Undirstúka" flokkur="lina" />
      <Merki position={[-0.5, 1.2, 0.3]} hlid={mjor ? -26 : -110} texti="Heiladingull" flokkur="lina" />
      <Merki position={[-1.1, -1.9, 0.5]} hlid={mjor ? -10 : -70} texti={['Eista', 'Eistað rýrnar', 'Bati tekur tíma'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[2.7, -1.55, 0.8]} hlid={0} texti={['Sáðfrumur', 'Fáar sáðfrumur', 'Fáar sáðfrumur'][st]} flokkur={st ? 'fremst' : 'daufur'} />
      {st === 1 ? <Merki position={[2.9, 1, 0.6]} hlid={mjor ? 0 : 40} texti="Sterar að utan" flokkur="lina fremst" /> : <Merki position={[2.25, 0.6, 0.4]} hlid={mjor ? 0 : 40} texti={st ? 'Lítið testósterón' : 'Testósterón'} flokkur={st ? 'lina fremst' : 'lina'} />}
    </group>
  )
}

/* ---------- Vöðvinn og sinin ---------- */
const HEX: [number, number][] = [[0, 0], ...[1, 2].flatMap((h) => Array.from({ length: 6 * h }, (_, i): [number, number] => { const a = (i / (6 * h)) * TAU, r = h * 0.37 * (h === 2 && i % 2 ? 0.88 : 1); return [Math.cos(a) * r, Math.sin(a) * r] }))]
const X0 = -2.7, X1 = 1.25, BIL = (x: number) => lerp(1, 0.34, mjuk(-0.5, 1.3, x)) * (1 + 0.1 * Math.sin(((x - X0) / (X1 - X0)) * Math.PI)), STAEKKUN = 1.38
/** Allir þræðirnir í einu neti. k = 1 eru þykkir þræðir. */
function thraedir() {
  const NX = 60, NJ = 16, p: number[] = [], q: number[] = [], u: number[] = []
  HEX.forEach(([hy, hz], f) => { const n0 = f * (NX + 1) * (NJ + 1); for (let i = 0; i <= NX; i++) for (let j = 0; j <= NJ; j++) {
    const x = lerp(X0, X1, i / NX), a = (j / NJ) * TAU, b = BIL(x), r = 0.178 * b * (1 + 0.02 * Math.sin(x * 42)); for (const [l, s] of [[p, 1], [q, STAEKKUN]] as [number[], number][]) { const m = lerp(s, 1, mjuk(0.7, 1.25, x)); l.push(x, (hy * b + Math.cos(a) * r) * m, (hz * b + Math.sin(a) * r) * m) }
    if (i < NX && j < NJ) { const k = n0 + i * (NJ + 1) + j; u.push(k, k + 1, k + NJ + 1, k + 1, k + NJ + 2, k + NJ + 1) } } })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(u); g.computeVertexNormals()
  return breyting(g, [(w, i) => { w.fromArray(q, i * 3) }])
}
const SLIT = 2.15
/** Sinaþræðir öðrum megin við slitið. Formbreytingin trosnar þá í sundur. */
function sin(vinstri: boolean) {
  const g = mergeGeometries(Array.from({ length: 30 }, (_, k) => { const a = k * 2.4, r = 0.3 * Math.sqrt(k / 30), y = Math.cos(a) * r, z = Math.sin(a) * r; return new THREE.TubeGeometry(ferill(vinstri ? [[0.85, y * 1.25, z * 1.25], [1.5, y, z], [SLIT, y * 0.92, z * 0.92]] : [[SLIT, y * 0.92, z * 0.92], [2.7, y, z], [3.35, y * 1.35, z * 1.35]]), 30, 0.048, 7) }))!
  const N = 31 * 8
  return breyting(g, [(w, i) => { const k = Math.floor(i / N), d = mjuk(vinstri ? 1.35 : 2.95, SLIT, w.x), a = slembi(k, 61) * TAU, l = 0.12 + 0.5 * slembi(k, 62); w.x += (vinstri ? -1 : 1) * l * d; w.y += Math.cos(a) * 0.4 * d * d * slembi(k, 63) - 0.16 * d * d; w.z += Math.sin(a) * 0.4 * d * d * slembi(k, 64) }])
}
function Vodvi({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), g = useMemo(() => ({ v: thraedir(), a: sin(true), b: sin(false) }), []), M = useRef<THREE.Mesh>(null), A = useRef<THREE.Mesh>(null), B = useRef<THREE.Mesh>(null), hop = useRef<THREE.Group>(null)
  const kjot = useVef({ a: '#c9504a', b: '#7d2426', tid: 3, hryf: 0.04 }), bein = useVef({ a: '#eadcc0', b: '#b09a72', tid: 2, hryf: 0.04 }), sinin = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d9d2c4', roughness: 0.4, clearcoat: 0.4, envMapIntensity: 0.3 }), [])
  const stor = () => v.b.current + v.c.current, s = () => lerp(1, STAEKKUN, stor())
  useFrame(({ clock }) => { const c = v.c.current, p = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 1.8), k = 1 + 0.035 * p * (1 - c); form(M.current, 0, stor()); form(A.current, 0, c); form(B.current, 0, c); hop.current?.position.set(-0.4 * c - 0.05 * p * (1 - c), 0, 0); hop.current?.scale.set(1 - 0.06 * c, k * (1 + 0.1 * c), k * (1 + 0.1 * c)) })
  return (
    <group position={mjor ? [0, 0.95, 0] : [0.8, 0.1, 0]} scale={mjor ? 0.55 : 1.02} rotation={[0.18, 0.62, 0]}>
      <group ref={hop}>
        <mesh ref={M} geometry={g.v} material={kjot} raycast={() => null} /><mesh ref={A} geometry={g.a} material={sinin} raycast={() => null} />
        {/* Skurðfletir þráðanna og vöðvatrefjarnar inni í þeim. */}
        <Agnir n={HEX.length} litur="#a83a3a" ljos={0.05} f={(i, _t, o) => { const [y, z] = HEX[i], k = s(); o.position.set(X0, y * k, z * k); o.rotation.set(0, 0, Math.PI / 2); o.scale.set(k, 1, k) }}><cylinderGeometry args={[0.178, 0.178, 0.02, 24]} /></Agnir>
        <Agnir n={HEX.length * 19} litur="#ffb0a0" ljos={0.2} f={(i, _t, o) => { const f = Math.floor(i / 19), j = i % 19, k = s(); if (j >= 7 + 12 * stor()) return false; const a = j * 2.4, r = 0.032 * Math.sqrt(j + 0.3) * (j < 7 ? 1.22 : 1.06) * k, [y, z] = HEX[f]; o.position.set(X0 - 0.02, y * k + Math.cos(a) * r, z * k + Math.sin(a) * r) }}><sphereGeometry args={[0.022, 10, 8]} /></Agnir>
        <Agnir n={70} litur="#7a4fd0" ljos={0.25} f={(i, _t, o) => { if (slembi(i, 71) > 0.4 + 0.6 * stor()) return false; const f = 7 + Math.floor(slembi(i, 72) * 12), x = lerp(X0 + 0.2, 0.7, slembi(i, 73)), [y, z] = HEX[f], l = Math.hypot(y, z), b = BIL(x), m = s() * (l * b + 0.17 * b); o.position.set(x, (y / l) * m, (z / l) * m); o.scale.set(1.9, 0.8, 0.8) }}><sphereGeometry args={[0.052, 14, 10]} /></Agnir>
      </group>
      <mesh ref={B} geometry={g.b} material={sinin} raycast={() => null} />
      <mesh material={bein} position={[3.6, 0, 0]} raycast={() => null}><capsuleGeometry args={[0.42, 2.7, 16, 48]} /></mesh>
      {/* Blæðing þar sem sinin slitnar. */}
      <Agnir n={60} litur="#e0302e" ljos={0.25} r={0.05} f={(i, t, o) => { if (slembi(i, 81) > v.c.current) return false; const a = slembi(i, 82) * TAU, r = 0.65 * slembi(i, 83); o.position.set(SLIT - 0.15 + (slembi(i, 84) - 0.5) * 1, Math.cos(a) * r - 0.1 + 0.03 * Math.sin(t + i), Math.sin(a) * r) }} />
      <Merki position={[X0, s0(st) * 0.95, 0]} hlid={mjor ? 0 : -20} texti={['Vöðvaþræðir', 'Þykkari þræðir', 'Stór vöðvi'][st]} flokkur={st === 1 ? 'fremst' : ''} />
      <Merki position={[SLIT, st === 2 ? 0.75 : 0.35, 0.2]} hlid={0} texti={['Sin', 'Sama sin', 'Sinin slitnar'][st]} flokkur={st ? 'fremst' : ''} />
      <Merki position={[3.6, -1.75, 0]} texti="Bein" flokkur="daufur" />
    </group>
  )
}
const s0 = (st: number) => (st ? STAEKKUN : 1)

/* ---------- Hjartað í sneið ---------- */
const NU = 120, NV = 28
type Band = { fra: number; til: number; inn: (a: number) => number; ut: (a: number) => number; z: number }
/** Hjúpur um band á milli tveggja geisla, með ávölum brúnum. */
function setja(p: THREE.BufferAttribute, B: Band) {
  for (let i = 0; i <= NU; i++) { const a = lerp(B.fra, B.til, i / NU), r0 = B.inn(a), r1 = B.ut(a), m = (r0 + r1) / 2, h = Math.max(0.01, (r1 - r0) / 2), c = Math.cos(a), s = Math.sin(a)
    for (let j = 0; j <= NV; j++) { const b = (j / NV) * TAU, x = Math.cos(b), y = Math.sin(b), r = m + h * Math.sign(x) * Math.abs(x) ** 0.4; p.setXYZ(i * (NV + 1) + j, c * r, s * r, B.z * Math.sign(y) * Math.abs(y) ** 0.4) } }
  p.needsUpdate = true
}
function band() { const g = new THREE.BufferGeometry(), u: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 1) * (NV + 1) * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((NU + 1) * (NV + 1) * 3).fill(1), 3)); for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const k = i * (NV + 1) + j; u.push(k, k + NV + 1, k + 1, k + 1, k + NV + 1, k + NV + 2) } g.setIndex(u); return g }
const HA = (100 / 180) * Math.PI, HB = (260 / 180) * Math.PI, NE = 180
const rit = (f: number) => 0.12 * Math.exp(-(((f - 0.12) / 0.03) ** 2)) - 0.14 * Math.exp(-(((f - 0.215) / 0.008) ** 2)) + Math.exp(-(((f - 0.24) / 0.012) ** 2)) - 0.22 * Math.exp(-(((f - 0.268) / 0.011) ** 2)) + 0.24 * Math.exp(-(((f - 0.48) / 0.05) ** 2))
function Hjartasneid({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), g = useMemo(() => ({ v: band(), h: band(), b: band() }), []), blod = useRef<THREE.Mesh>(null), fasi = useRef(0), saga = useRef(new Float32Array(NE)), bid = useRef(0), l = useMemo(() => ({ k: new THREE.Color('#c4534c'), d: new THREE.Color('#8e2e2e'), o: new THREE.Color('#eee0cf'), c: new THREE.Color() }), [])
  useFrame(({ clock }, dt0) => {
    const w = [v.a.current, v.b.current, v.c.current], dt = Math.min(dt0, 0.05), t = clock.elapsedTime
    fasi.current += dt * (0.95 * w[0] + 1.15 * w[1] + 1.2 * w[2] * (1 + 0.85 * Math.sin(t * 1.7) * Math.sin(t * 2.9 + 1)))
    const f = fasi.current % 1, s = mjuk(0.24, 0.42, f) * (1 - mjuk(0.58, 0.82, f)) * (w[0] + 0.92 * w[1] + 0.5 * w[2])
    const ri = (0.98 * w[0] + 0.76 * w[1] + 0.88 * w[2]) * (1 - 0.3 * s), ro = (1.45 * w[0] + 1.68 * w[1] + 1.76 * w[2]) * (1 - 0.05 * s)
    const voldi = (a: number) => 0.13 * (Math.exp(-(((a - 0.7) / 0.24) ** 2)) + Math.exp(-(((a - 5.4) / 0.24) ** 2))), kula = (a: number) => 0.98 * Math.sin((Math.PI * (a - HA)) / (HB - HA)) ** 0.6 * (1 - 0.12 * s)
    setja(g.v.attributes.position as THREE.BufferAttribute, { fra: 0, til: TAU, inn: (a) => ri - voldi(a), ut: () => ro, z: 0.42 })
    setja(g.h.attributes.position as THREE.BufferAttribute, { fra: HA, til: HB, inn: (a) => ro + kula(a) - 0.2, ut: (a) => ro + kula(a) + 0.02, z: 0.4 })
    setja(g.b.attributes.position as THREE.BufferAttribute, { fra: HA, til: HB, inn: () => ro - 0.1, ut: (a) => ro + kula(a) - 0.1, z: 0.2 })
    // Örvefur kemur í bletti í vöðvann.
    const q = g.v.attributes.color as THREE.BufferAttribute
    for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) { const a = (i / NU) * TAU, n = 0.5 + 0.5 * Math.sin(a * 26 + j * 1.3), or = mjuk(0.35, 0.75, Math.sin(a * 3 + 0.6) * Math.cos(j * 0.45 + a * 2) + 0.25 * Math.sin(a * 17 + j)) * w[2]; l.c.copy(l.k).lerp(l.d, 0.55 * n).lerp(l.o, 0.85 * or); q.setXYZ(i * (NV + 1) + j, l.c.r, l.c.g, l.c.b) }
    q.needsUpdate = true; g.v.computeVertexNormals(); g.h.computeVertexNormals(); g.b.computeVertexNormals(); blod.current?.scale.setScalar(ri + 0.05)
    bid.current += dt; while (bid.current > 0.016) { bid.current -= 0.016; saga.current.copyWithin(0, 1); saga.current[NE - 1] = rit(f) }
  })
  return (
    <group position={mjor ? [0.25, 1.05, 0] : [1.15, 0.45, 0]} scale={mjor ? 0.52 : 1.02}>
      <group rotation={[-0.32, 0.3, 0]}>
        <mesh geometry={g.v} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.35} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
        <mesh geometry={g.h} raycast={() => null}><meshPhysicalMaterial color="#b8504c" roughness={0.5} clearcoat={0.35} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
        <mesh geometry={g.b} raycast={() => null}><meshPhysicalMaterial color="#5a1a2a" roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} /></mesh>
        <mesh ref={blod} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1, 64]} /><meshPhysicalMaterial color="#8e1420" roughness={0.3} clearcoat={0.7} /></mesh>
        <Merki position={[0, 0, 0.3]} texti={['Vinstri slegill', 'Minna pláss', 'Vinstri slegill'][st]} flokkur={st === 1 ? 'fremst' : 'daufur'} />
        <Merki position={[-1.85, 0, 0.3]} texti={mjor ? 'Hægri' : 'Hægri slegill'} flokkur="daufur" />
        <Merki position={[1.05, 0.95, 0.45]} hlid={mjor ? 10 : 80} texti={['Vöðvaveggur', 'Þykkari veggur', 'Örvefur í veggnum'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      </group>
      <Agnir n={NE} litur={st === 2 ? '#ff7a6a' : '#8fe0ff'} ljos={0.4} r={0.034} f={(i, _t, o) => { const a = saga.current[Math.max(0, i - 1)], b = saga.current[i]; o.position.set(-2.9 + (i / NE) * 5.4, -2.75 + 0.375 * (a + b), 0.3); o.scale.y = 1 + Math.abs(a - b) * 11 }} />
      <Merki position={[-2.6, -2.15, 0.3]} texti={st === 2 ? 'Óreglulegur taktur' : 'Hjartarit'} flokkur={st === 2 ? 'fremst' : 'daufur'} />
    </group>
  )
}

/* ---------- Vaxtarlínan ---------- */
const BX = 34, BY = 150
/** Lengd skafts og þykkt brjósksins í hverri stöðu. Vinstra beinið vex eðlilega, það hægra fær stera. */
const BEIN: { L: [number, number, number]; p: [number, number, number] }[] = [{ L: [1.35, 1.75, 2.7], p: [0.3, 0.3, 0.035] }, { L: [1.35, 2.15, 2.18], p: [0.3, 0.1, 0.035] }]
const BLITIR = { skel: new THREE.Color('#d9c8a2'), mergur: new THREE.Color('#c98f35'), fraud: new THREE.Color('#c98a7a'), brjosk: new THREE.Color('#5fb0ea'), lina: new THREE.Color('#f6ecd2') }
/** Punktur á snertifleti beinsins: s frá 0 neðst til 1 efst. Skilar hæð, hálfri breidd og lit. */
function snidB(s: number, L: number, p: number): [number, number] {
  if (s < 0.4) return [lerp(0, L, s / 0.4), 0.42]
  if (s < 0.62) { const u = (s - 0.4) / 0.22; return [L + 0.8 * u, lerp(0.42, 0.92, mjuk(0, 1, u))] }
  if (s < 0.72) { const u = (s - 0.62) / 0.1; return [L + 0.8 + p * u, 0.92 + 0.02 * Math.sin(u * Math.PI)] }
  const u = (s - 0.72) / 0.28; return [L + 0.8 + p + 0.72 * Math.sin((u * Math.PI) / 2), 0.92 * Math.sqrt(Math.max(0, 1 - u ** 2.6)) + 0.001]
}
function beinnet() { const g = new THREE.BufferGeometry(), u: number[] = [], n = (BX + 1) * (BY + 1); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); for (let i = 0; i < BY; i++) for (let j = 0; j < BX; j++) { const k = i * (BX + 1) + j; u.push(k, k + 1, k + BX + 1, k + 1, k + BX + 2, k + BX + 1) } g.setIndex(u); return g }
function Eittbein({ k, v, x }: { k: number; v: ReturnType<typeof useVaegi>; x: number }) {
  const g = useMemo(() => ({ sar: beinnet(), bak: beinnet() }), []), sidast = useRef(''), N = useRef({ L: 0, p: 0 }), c = useMemo(() => new THREE.Color(), [])
  useFrame(() => {
    const w = [v.a.current, v.b.current, v.c.current], q = w.map((z) => z.toFixed(3)).join(), L = BEIN[k].L.reduce((a, b, i) => a + b * w[i], 0) / (w[0] + w[1] + w[2]), p = BEIN[k].p.reduce((a, b, i) => a + b * w[i], 0) / (w[0] + w[1] + w[2]); N.current.L = L; N.current.p = p
    if (q === sidast.current) return
    sidast.current = q
    for (const [n, m] of [['sar', g.sar], ['bak', g.bak]] as const) { const P = m.attributes.position as THREE.BufferAttribute, C = m.attributes.color as THREE.BufferAttribute
      for (let i = 0; i <= BY; i++) { const s = i / BY, [y, r] = snidB(s, L, p); for (let j = 0; j <= BX; j++) {
        const e = (j / BX) * 2 - 1, a = Math.PI * (j / BX), d = i * (BX + 1) + j, h = Math.abs(e)
        if (n === 'sar') P.setXYZ(d, e * r, y, 0); else P.setXYZ(d, -Math.cos(a) * r, y, -Math.sin(a) * r)
        const px = e * r, net = 0.5 + 0.5 * Math.sin(px * 27 + 2 * Math.sin(y * 13)) * Math.cos(y * 25 + 2 * Math.cos(px * 11))
        if (s >= 0.62 && s <= 0.72) c.copy(BLITIR.lina).lerp(BLITIR.brjosk, mjuk(0.04, 0.12, p))
        else if (n === 'bak') c.copy(BLITIR.skel)
        else if (s > 0.965 || (s > 0.72 && h > 0.94)) c.copy(BLITIR.brjosk).lerp(BLITIR.lina, 0.35)
        else if (h > (s < 0.4 ? 0.7 : lerp(0.7, 0.94, mjuk(0.4, 0.62, s)))) c.copy(BLITIR.skel)
        else if (s < 0.4) c.copy(BLITIR.mergur).lerp(BLITIR.skel, 0.12 * net)
        else c.copy(BLITIR.fraud).lerp(BLITIR.skel, 0.85 * mjuk(0.4, 0.75, net)).lerp(BLITIR.mergur, 0.5 * (1 - mjuk(0.4, 0.5, s)))
        C.setXYZ(d, c.r, c.g, c.b)
      } }
      P.needsUpdate = true; C.needsUpdate = true; m.computeVertexNormals() }
  })
  return (
    <group position={[x, -2.4, 0]}>
      <mesh geometry={g.sar} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.6} clearcoat={0.2} envMapIntensity={0.25} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={g.bak} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.6} clearcoat={0.2} envMapIntensity={0.25} side={THREE.DoubleSide} /></mesh>
      {/* Brjóskfrumur í súlum. Þær skipta sér og ýta endanum upp. */}
      <Agnir n={112} litur="#1f5f96" ljos={0.12} f={(i, t, o) => { const { L, p } = N.current; if (p < 0.07) return false; const d = i % 16, r = Math.floor(i / 16), u = (r / 7 + t * 0.05) % 1; if (u > 0.94) return false; o.position.set((d - 7.5) * 0.112, L + 0.8 + p * (1 - u), 0.015); o.scale.set(1, 0.55 + 0.6 * u, 0.7); o.scale.multiplyScalar(Math.min(1, p / 0.26)) }}><sphereGeometry args={[0.034, 12, 9]} /></Agnir>
    </group>
  )
}
function Vaxtarlina({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), topp = (k: number) => -2.4 + BEIN[k].L[st] + 0.8 + BEIN[k].p[st]
  return (
    <group position={mjor ? [0, 1.0, 0] : [0.9, 0.35, 0]} scale={mjor ? 0.5 : 1}>
      <group rotation={[0.06, -0.2, 0]}><Eittbein k={0} v={v} x={-1.35} /><Eittbein k={1} v={v} x={1.35} /></group>
      <Merki position={[-1.35, -2.75, 0]} texti="Án stera" flokkur="daufur" /><Merki position={[1.35, -2.75, 0]} texti="Með sterum" flokkur="daufur" />
      <Merki position={[-2.15, topp(0) - BEIN[0].p[st] / 2, 0.1]} hlid={mjor ? -8 : -60} texti={st === 2 ? 'Full lengd' : 'Vaxtarbrjósk'} flokkur="lina" />
      {st > 0 && <Merki position={[mjor ? 2.3 : 2.2, topp(1) + (mjor ? 0.55 : -BEIN[1].p[st] / 2), 0.1]} hlid={mjor ? 0 : 50} texti={st === 1 ? 'Brjóskið eyðist' : 'Hætti fyrr að vaxa'} flokkur="lina fremst" />}
    </group>
  )
}

export const SENUR_ST: Senulisti = {
  oxull: { S: Oxull, horn: { fra: [1, 0.6, 13.6], a: [0.6, 0, 0] } },
  vodvi: { S: Vodvi, horn: { fra: [0.9, 1.2, 13.4], a: [0.6, 0, 0] } },
  hjartasneid: { S: Hjartasneid, horn: { fra: [0.9, 0.8, 13.2], a: [0.6, 0, 0] } },
  vaxtarlina: { S: Vaxtarlina, horn: { fra: [0.9, 0.8, 13.4], a: [0.6, 0, 0] } },
}
