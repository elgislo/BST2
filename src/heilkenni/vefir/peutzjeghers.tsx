import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { K, Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const SEPI = '#c8606a', GORN = '#d0948a', BLETT = '#5a3426'

/* ---------- Opnuð görn með sepum ---------- */
const LEID: P3[] = [[-3.1, 1.3, 0], [-2.2, 1.75, 0], [-0.9, 1.2, 0], [-0.7, 0.1, 0], [0.2, -0.75, 0], [1.4, -0.3, 0], [1.6, 0.85, 0], [2.5, 1.5, 0], [3.3, 0.9, 0]], R = 0.6, NU = 180, NV = 28
const PIPA = (() => {
  const leid = new THREE.CatmullRomCurve3(LEID.map((p) => new THREE.Vector3(...p))), stadir: number[] = [], horn: number[] = [], nm: THREE.Vector3[] = [], q = new THREE.Vector3(), s = new THREE.Vector3()
  for (let i = 0; i <= NU; i++) {
    const u = i / NU; leid.getPoint(u, q); leid.getTangent(u, s); const n = new THREE.Vector3(-s.y, s.x, 0).normalize(); nm.push(n)
    for (let j = 0; j <= NV; j++) { const w = Math.PI * (1.02 - 1.04 * (j / NV)), r = R * (1 + 0.06 * Math.sin(u * 210) * Math.sin(Math.PI * j / NV)); stadir.push(q.x + n.x * Math.cos(w) * r, q.y + n.y * Math.cos(w) * r, -Math.sin(w) * r * 1.1) }
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j; horn.push(a, a + 1, a + NV + 1, a + 1, a + NV + 2, a + NV + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(stadir, 3)); g.setIndex(horn); g.computeVertexNormals()
  return { g, stada: (u: number, d: number, z: number, o: THREE.Vector3) => { leid.getPoint(u, o); const n = nm[Math.min(NU, Math.max(0, Math.round(u * NU)))]; o.x += n.x * d; o.y += n.y * d; o.z = z } }
})()
/** Flipóttur haus á sepa. */
const HAUS = (() => { const k = new THREE.IcosahedronGeometry(1, 18), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.14 * Math.sin(v.x * 6 + v.y * 2) * Math.sin(v.y * 5 + v.z * 3) + 0.08 * Math.sin(v.z * 9 + v.x * 6) * Math.sin(v.y * 8); p.setXYZ(i, v.x * f, v.y * f * 0.88, v.z * f) } k.computeVertexNormals(); return k })()
/* u, hliðrun, stærð */
const SEPAR: [number, number, number][] = [[0.14, 0.3, 0.2], [0.27, -0.3, 0.28], [0.41, 0.25, 0.22], [0.55, 0.28, 0.32], [0.69, 0.32, 0.2], [0.82, -0.25, 0.26]], VALINN = 3, HALLI = 0.85
const nyr = (u: number, d: number, z: number) => { const v = new THREE.Vector3(); PIPA.stada(u, d, z, v); return v }
const SLODIN = Array.from({ length: 60 }, (_, i) => nyr(0.02 + i / 60 * 0.93, 0, 0.28)), MYNDLEID = new THREE.CatmullRomCurve3(SLODIN)
const TAEKI = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 26 }, (_, i) => nyr(0.0 + i / 25 * 0.47, 0.02, 0.2))), 120, 0.13, 18)
/** magn: hve margir separ. v ræður hvað er sýnt inni í görninni: ekkert, hylki eða þræðitæki. */
function Gornin({ magn, taeki = 0, merki, lykill }: { magn: number; taeki?: 0 | 1 | 2; merki: string; lykill: number }) {
  const m = useMjukt(magn, 0.8), t0 = useTimi(lykill), L = 8, q = () => t0.current % L, hop = useRef<(THREE.Group | null)[]>([]), hylki = useRef<THREE.Group>(null), ljos = useRef<THREE.PointLight>(null), snara = useRef<THREE.Mesh>(null)
  const sepi = useVef({ a: SEPI, b: '#7e2f40', tid: 4, hryf: 0.05, blodrur: 0.6, btid: 5, gljai: 0.7 }), p = useMemo(() => new THREE.Vector3(), []), s = useMemo(() => new THREE.Vector3(), [])
  const stadir = useMemo(() => SEPAR.map(([u, d]) => { const f = -Math.sqrt(1 - d * d) * R * 1.1; return nyr(u, d * R, f).toArray() as P3 }), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, u = q()
    hop.current.forEach((o, i) => { if (!o) return; const a = S(m.current, i * 0.1, i * 0.1 + 0.45) * (taeki === 2 && i === VALINN ? 1 - S(u, 4, 4.7) + S(u, 7.6, 8) : 1); o.visible = a > 0.02; o.scale.setScalar(Math.max(0.001, a) * SEPAR[i][2]); o.rotation.set(HALLI + 0.12 * Math.sin(t * 1.1 + i), 0.12 * Math.cos(t * 0.9 + i), 0) })
    if (taeki === 1 && hylki.current) { const w = (t0.current * 0.075) % 1; MYNDLEID.getPoint(w, p); MYNDLEID.getTangent(w, s); hylki.current.position.copy(p); hylki.current.rotation.z = Math.atan2(s.y, s.x); if (ljos.current) ljos.current.intensity = 3.2 + 1.6 * Math.sin(t * 9) }
    if (taeki === 2 && snara.current) { const [x, y, z] = stadir[VALINN], a = S(u, 1, 2.2), b = S(u, 2.6, 3.8), burt = 1 - S(u, 5, 5.6); snara.current.visible = burt > 0.02 && a > 0.02; snara.current.position.set(x, y - 0.24 - 0.3 * (1 - a), z + 0.24 + 0.36 * (1 - a)); snara.current.rotation.x = HALLI; snara.current.scale.setScalar(Math.max(0.01, (0.5 - 0.29 * b) * a * burt)) }
  })
  return <Rammi y={0.2} snu={[0.08, -0.12, 0]}>
    <mesh geometry={PIPA.g} raycast={() => null}><Mott c={GORN} /></mesh>
    {stadir.map((q0, i) => <group key={i} ref={(e) => { hop.current[i] = e }} position={q0}><mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.3, 0.42, 1.7, 24]} /><Mott c="#c07a74" /></mesh><mesh geometry={HAUS} material={sepi} position={[0, 0, 1.95]} raycast={() => null} /></group>)}
    <Agnir n={46} litur="#b0905a" ljos={0.04} r={0.06} f={(i, t, o) => { if (taeki) return false; const u = (slembi(i, 61) + t * 0.035) % 1; PIPA.stada(u, (slembi(i, 62) - 0.5) * 0.8 * R, -0.2 + 0.35 * slembi(i, 63), o.position); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12) * (0.7 + 0.7 * slembi(i, 64))) }} />
    {taeki === 1 && <group ref={hylki}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.15, 0.28, 14, 28]} /><Mott c="#8a90a8" /></mesh><mesh position={[0.2, 0, 0]} raycast={() => null}><sphereGeometry args={[0.13, 24, 18]} /><meshStandardMaterial color="#e8d8a0" emissive="#e8c870" emissiveIntensity={0.7} /></mesh><pointLight ref={ljos} position={[0.5, 0, 0.2]} color="#ffe8b8" intensity={3} distance={2} /></group>}
    {taeki === 2 && <><mesh geometry={TAEKI} raycast={() => null}><Mott c="#3a4054" /></mesh><mesh ref={snara} raycast={() => null}><torusGeometry args={[1, 0.09, 10, 44]} /><Mott c="#c8b060" /></mesh><pointLight position={[...(stadir[VALINN].slice(0, 2) as [number, number]), 0.9]} color="#ffe8b8" intensity={2.4} distance={2} /></>}
    <Merki key={merki} position={[0, -2.6, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}

/* ---------- Innan í sepanum ---------- */
const GREINAR: { a: THREE.Vector3; b: THREE.Vector3; d: number }[] = []
;(function greina(a: THREE.Vector3, horn: number, l: number, d: number, z: number) {
  const b = a.clone().add(new THREE.Vector3(Math.sin(horn) * l, Math.cos(horn) * l, z)); GREINAR.push({ a, b, d })
  if (d < 4) for (const k of d === 0 ? [-0.85, 0, 0.85] : [-0.48, 0.48]) greina(b, horn + k * (1 + 0.12 * Math.sin(GREINAR.length)), l * 0.74, d + 1, 0.1 * Math.cos(GREINAR.length * 2))
})(new THREE.Vector3(0, -2.1, 0), 0, 1.25, 0, 0)
const ENDAR = GREINAR.filter((q) => q.d >= 3), THEKJA: P3[] = []
for (const { a, b, d } of ENDAR) { const s = b.clone().sub(a), l = s.length(), h = Math.atan2(s.y, s.x), n = d === 4 ? 4 : 3; for (const hl of [-1, 1]) for (let i = 0; i < n; i++) { const u = (i + 0.7) / n * l; THEKJA.push([a.x + Math.cos(h) * u - Math.sin(h) * hl * 0.17, a.y + Math.sin(h) * u + Math.cos(h) * hl * 0.17, a.z + 0.02]) } if (d === 4) THEKJA.push([b.x + Math.cos(h) * 0.12, b.y + Math.sin(h) * 0.12, b.z]) }
const mid = new THREE.Vector3(), stefna = new THREE.Vector3(), UPP = new THREE.Vector3(0, 1, 0), FRAM = new THREE.Vector3(0, 0, 1)
/** Sepi í þversniði: stofn og greinar úr sléttum vöðva, þekja utan á. v lýsir upp annað hvort. */
export function Tred({ v }: Senueigindi) {
  const f = useMjukt(v, 1.4), t0 = useTimi(0), vo = useMemo(() => new THREE.Color('#d8704a'), []), vd = useMemo(() => new THREE.Color('#6a4048'), []), th = useMemo(() => new THREE.Color('#e0b070'), []), td = useMemo(() => new THREE.Color('#7a5a68'), [])
  const vex = (d: number) => S(t0.current, 0.2 + d * 0.4, 0.9 + d * 0.4)
  return <Rammi y={0.35} snu={[0.05, -0.15, 0]}>
    <Agnir n={GREINAR.length} litur="#fff" ljos={0.05} lita={(_i, c) => { c.copy(vo).lerp(vd, f.current) }} f={(i, t, o) => { const { a, b, d } = GREINAR[i], k = vex(d); if (k < 0.02) return false; stefna.copy(b).sub(a); const l = stefna.length(); mid.copy(a).addScaledVector(stefna, 0.5 * k); o.position.copy(mid); o.position.x += 0.02 * d * Math.sin(t * 0.8); o.quaternion.setFromUnitVectors(UPP, stefna.normalize()); const r = [0.3, 0.2, 0.14, 0.1, 0.075][d]; o.scale.set(r, l * k * 1.06, r) }}><cylinderGeometry args={[0.85, 1, 1, 18]} /></Agnir>
    <Agnir n={THEKJA.length} litur="#fff" ljos={0.06} r={0.105} lita={(_i, c) => { c.copy(td).lerp(th, f.current) }} f={(i, t, o) => { const k = S(t0.current, 1.8 + 0.8 * slembi(i, 65), 2.6 + 0.8 * slembi(i, 65)); if (k < 0.02) return false; const [x, y, z] = THEKJA[i]; o.position.set(x + 0.07 * Math.sin(t * 0.8), y, z); o.scale.setScalar(k) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Þekjan utan á lítur venjulega út' : 'Greinar úr sléttum vöðva'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Varirnar ---------- */
const VARIR = (() => {
  const net = (upp: boolean) => {
    const a = 80, b = 18, st: number[] = [], ho: number[] = []
    for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) {
      const s = (i / a) * 2 - 1, t = j / b, br = Math.pow(Math.max(0, 1 - s * s), 0.62), inn = 0.05 * (1 - s * s) + (upp ? -0.05 * Math.exp(-((s / 0.16) ** 2)) : -0.02), ut = upp ? 0.72 * br - 0.16 * Math.exp(-((s / 0.13) ** 2)) + 0.05 : 0.86 * Math.pow(Math.max(0, 1 - s * s), 0.72) + 0.03
      const y = upp ? inn + (ut - inn) * t : -(inn + (ut - inn) * t); st.push(s * 2.5, y, 0.52 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + 0.9 * t)), 0.75) * (0.25 + 0.75 * br) - 0.35 * s * s)
    }
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const q = i * (b + 1) + j; ho.push(q, q + 1, q + b + 1, q + 1, q + b + 2, q + b + 1) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(st, 3)); g.setIndex(ho); g.computeVertexNormals(); return { g, st, a, b, nm: g.attributes.normal.array }
  }
  const hud = new THREE.PlaneGeometry(2, 2, 70, 60), p = hud.attributes.position
  /* Ferningur dreginn í sporöskju svo húðin hafi mjúkar brúnir */
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXY(i, 3.3 * x * Math.sqrt(1 - y * y / 2), 2.15 * y * Math.sqrt(1 - x * x / 2)) }
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, -0.12 - 0.055 * x * x - 0.05 * y * y - 0.12 * Math.exp(-((x / 0.28) ** 2)) * S(y, 0.5, 1)) } hud.computeVertexNormals()
  return { upp: net(true), nid: net(false), hud }
})()
const BLETTIR = Array.from({ length: 54 }, (_, k) => { if (k < 38) { const n = k % 2 ? VARIR.upp : VARIR.nid, i = Math.round((0.12 + 0.76 * slembi(k, 71)) * n.a), j = Math.round((0.2 + 0.62 * slembi(k, 72)) * n.b), q = (i * (n.b + 1) + j) * 3; return [n.st[q], n.st[q + 1], n.st[q + 2] + 0.008, n.nm[q], n.nm[q + 1], n.nm[q + 2]] } const a = slembi(k, 73) * Math.PI * 2, x = Math.cos(a) * (2.5 + 0.3 * slembi(k, 74)), y = Math.sin(a) * (1.15 + 0.35 * slembi(k, 74)); return [x * 0.95, y, -0.1 - 0.055 * x * x - 0.05 * y * y, 0.11 * x, 0.1 * y, 1] })
export function Varirnar({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8)
  return <Rammi y={0.35} snu={[0.04, -0.22, 0]}>
    <mesh geometry={VARIR.hud} raycast={() => null}><meshStandardMaterial color="#a87c68" roughness={0.95} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh><mesh geometry={VARIR.upp.g} raycast={() => null}><Mott c="#b0585c" /></mesh><mesh geometry={VARIR.nid.g} raycast={() => null}><Mott c="#b8626a" /></mesh>
    <Agnir n={BLETTIR.length} litur={BLETT} ljos={0} f={(i, _t, o) => { const q = S(k.current, i * 0.015, i * 0.015 + 0.35); if (q < 0.03) return false; const [x, y, z, a, b, c] = BLETTIR[i]; o.position.set(x, y, z); stefna.set(a, b, c).normalize(); if (stefna.z < 0) stefna.negate(); o.quaternion.setFromUnitVectors(FRAM, stefna); o.scale.set(q * (0.05 + 0.05 * slembi(i, 75)), q * (0.04 + 0.03 * slembi(i, 76)), 0.008) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Dökkir blettir á vörum og í kring' : 'Engir blettir'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Garnasmokkun ---------- */
const NX = 150, NW = 36
function snid(u: number, L: number): [number, number] {
  const a = -0.2, r0 = 0.5, m = K(L / 0.5, 0, 1)
  if (u < 0.42) return [-3.3 + (a + L + 3.3) * (u / 0.42), r0]
  if (u < 0.62) { const w = (u - 0.42) / 0.2; return [a + L - L * w + 0.09 * m * Math.sin(Math.PI * Math.min(1, w * 6)) * (w < 1 / 6 ? 1 : 0), r0 + 0.17 * m * S(w, 0, 0.12)] }
  const w = (u - 0.62) / 0.38; return [a + (3.3 - a) * w - 0.09 * m * Math.sin(Math.PI * Math.min(1, w * 14)), r0 + 0.17 * m + 0.2 * m * S(w, 0, 0.06) - 0.32 * m * S(w, 0.62, 0.9)]
}
/** v: 0 sepinn togast með og görnin smokrast inn, 1 stíflan og æðarnar klemmast. */
export function Smokrun({ v }: Senueigindi) {
  const t0 = useTimi(v), l = useRef(v ? 1.7 : 0), sepi = useVef({ a: SEPI, b: '#7e2f40', tid: 4, hryf: 0.05, blodrur: 0.6, btid: 5, gljai: 0.7 }), haus = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), dokkt = useRef(0), k1 = useMemo(() => new THREE.Color(GORN), []), k2 = useMemo(() => new THREE.Color('#7a3a52'), [])
  const g = useMemo(() => { const g = new THREE.BufferGeometry(), ho: number[] = []; g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((NX + 1) * (NW + 1) * 3), 3)); for (let i = 0; i < NX; i++) for (let j = 0; j < NW; j++) { const a = i * (NW + 1) + j; ho.push(a, a + 1, a + NW + 1, a + 1, a + NW + 2, a + NW + 1) } g.setIndex(ho); return g }, [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, mal = v ? 1.75 : 1.75 * S(t0.current % 9, 1.2, 6.2) * (1 - S(t0.current % 9, 8.4, 9)); l.current += (mal - l.current) * Math.min(1, dt * 4); dokkt.current += ((v ? 1 : 0) - dokkt.current) * Math.min(1, dt * 0.6)
    const p = g.attributes.position as THREE.BufferAttribute
    /* Framhliðin er skorin burt svo innri slangan sjáist */
    for (let i = 0; i <= NX; i++) { const [x, r0] = snid(i / NX, l.current), bylgja = 0.035 * Math.sin(x * 4 - t * 2.4), r = r0 + bylgja; for (let j = 0; j <= NW; j++) { const w = Math.PI * (0.98 + 1.04 * (j / NW)); p.setXYZ(i * (NW + 1) + j, x, Math.cos(w) * r, Math.sin(w) * r) } }
    p.needsUpdate = true; g.computeVertexNormals()
    if (haus.current) { haus.current.position.set(-0.2 + l.current + 0.12, -0.12, -0.1); haus.current.rotation.z = -1.2 + 0.1 * Math.sin(t * 1.5) }
    if (efni.current) efni.current.color.copy(k1).lerp(k2, dokkt.current * 0.8)
  })
  return <Rammi y={0.45} snu={[0.18, -0.12, 0]}><group scale={1.05}>
    <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial ref={efni} color={GORN} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
    <group ref={haus}><mesh position={[0, 0.16, 0]} raycast={() => null}><cylinderGeometry args={[0.09, 0.13, 0.36, 20]} /><Mott c="#c07a74" /></mesh><mesh geometry={HAUS} material={sepi} position={[0, 0.45, 0]} scale={0.31} raycast={() => null} /></group>
    {/* Fæðan kemst fram hjá þar til þrengir að */}
    <Agnir n={60} litur="#b0905a" ljos={0.04} r={0.075} f={(i, t, o) => { const st = S(l.current, 0.4, 1.5), hr = (slembi(i, 81) + t * 0.06) % 1, x = -3.2 + 6.4 * hr, x2 = -3.2 + 2.9 * slembi(i, 81), xx = x * (1 - st) + x2 * st; if (st > 0.5 && slembi(i, 82) > 0.9) return false; o.position.set(xx + 0.03 * Math.sin(t * 2 + i), -0.12 + (slembi(i, 83) - 0.5) * 0.55, -0.12 + 0.25 * (slembi(i, 84) - 0.5)); o.scale.setScalar(Math.min(1, (3.3 - Math.abs(xx)) * 5) * (0.8 + 0.6 * slembi(i, 85))) }} />
  </group>
    <Merki position={[-2.6, 1.05, 0]} texti="Efri hluti" flokkur="daufur" /><Merki position={[2.5, 1.25, 0]} texti="Neðri hluti" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Ekkert kemst áfram og æðar klemmast' : 'Sepinn dregur görnina með sér'} flokkur="fremst" />
  </Rammi>
}

export const Separnir = ({ v }: Senueigindi) => <Gornin magn={v} lykill={v} merki={v ? 'Stórir separ á stilk' : 'Slétt slímhúð'} />
export const Speglunin = ({ v }: Senueigindi) => <Gornin magn={1} taeki={v ? 2 : 1} lykill={v} merki={v ? 'Snara losar sepann' : 'Hylkið tekur myndir á leiðinni'} />
export const Erfdin = () => <Hundrad hlutlaust fjoldi={50} lit="#d8806a" />
export const Ahaettan = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[5, 31, 60, 85][v]} lit={['#6ab0a0', '#e0a848', '#d8804a', '#c8586a'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={SEPI} merki="1 af 50.000 eða færri" />
