import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** rd: roði. st: stærð hálskirtlanna. ex: skán. ba: bakteríur. ne: daufkyrningar. mo: mótefni. am: sýklalyf. ei: eiturefni. */
const STIG = [
  { rd: 0, st: 0, ex: 0, ba: 0, ne: 0, mo: 0, am: 0, ei: 0, merki: 'Hálskirtill', nd: 'Heil slímhúð' },
  { rd: 0.2, st: 0.12, ex: 0, ba: 0.5, ne: 0, mo: 0, am: 0, ei: 0, merki: 'Bakteríur setjast að', nd: 'Þær festast við frumurnar' },
  { rd: 0.75, st: 0.6, ex: 0.12, ba: 1, ne: 0.6, mo: 0, am: 0, ei: 0.4, merki: 'Roði og bólga', nd: 'M-prótein ver þær' },
  { rd: 1, st: 1, ex: 1, ba: 1, ne: 1, mo: 0, am: 0, ei: 1, merki: 'Hvít skán', nd: 'Átfrumur ná ekki taki' },
  { rd: 0.25, st: 0.25, ex: 0.1, ba: 0.62, ne: 1, mo: 1, am: 0, ei: 0, merki: 'Bólgan hjaðnar', nd: 'Mótefni merkja þær' },
  { rd: 0.4, st: 0.4, ex: 0.25, ba: 1, ne: 0.6, mo: 0, am: 1, ei: 0, merki: 'Bólgan hjaðnar fyrr', nd: 'Veggurinn brestur' },
]
const NK = 5, NL = 7, NB = NK * NL, NM = 13, TAU = Math.PI * 2
/** Keðjurnar liggja í bogum hver ofan við aðra. */
const kokkur = (i: number, t: number): [number, number, number] => { const c = Math.floor(i / NL), j = i % NL, h = c % 2 ? 0.14 : -0.14; return [-0.56 + j * 0.185 + h * 0.6, -0.78 + c * 0.36 + 0.09 * Math.sin(j * 0.9 + c * 2 + t * 0.6) + h * 0.12 * j, 0.16 + 0.05 * Math.sin(j + c)] }
/** Opinn munnur séð framan á, kokið innst, og bakteríurnar stækkaðar við hliðina. */
export function Kokid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), RD = useMjukt(a.rd, 0.6), ST = useMjukt(a.st, 0.6), EX = useMjukt(a.ex, 0.5), BA = useMjukt(a.ba, 0.6), NE = useMjukt(a.ne, 0.6), MO = useMjukt(a.mo, 0.5), AM = useMjukt(a.am, 0.45), EI = useMjukt(a.ei, 0.7), kirt = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)], ufur = useRef<THREE.Mesh>(null), dk = useRef<THREE.Mesh>(null), T = useRef(0)
  const bakt = useVef({ a: '#8a5ac8', b: '#54308c', tid: 5, hryf: 0.01, gljai: 0.6 }), thekja = useVef({ a: '#d08a80', b: '#9c5654', tid: 4, hryf: 0.01, gljai: 0.5 }), neu = useVef({ a: '#c8b8d8', b: '#8a78a8', tid: 4, hryf: 0.02, gljai: 0.4 }), skan = useVef({ a: '#d8d0a8', b: '#a49a68', tid: 5, hryf: 0.05, gljai: 0.4 })
  const e = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 0.4, ...x })
    return { vor: m('#a8565a'), kinn: m('#96484c', { side: THREE.DoubleSide }), gomur: m('#b06462', { side: THREE.DoubleSide }), bogi: m('#a05052', { side: THREE.DoubleSide }), aftur: m('#7a3238', { side: THREE.DoubleSide }), kirtill: m('#b8646a', { vertexColors: true }), tunga: m('#a85a62', { roughness: 0.55, clearcoat: 0.4 }), tonn: m('#b8b2a0', { roughness: 0.2, clearcoat: 1 }), bak: m('#4a2230', { roughness: 0.85, clearcoat: 0.1 }), hjupur: m('#c8b0e8', { transparent: true, opacity: 0.22, depthWrite: false }) }
  }, [])
  const G = useMemo(() => {
    const V = THREE.Vector3, faera = (g: THREE.BufferGeometry, f: (v: THREE.Vector3) => void) => { const p = g.attributes.position, v = new V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }
    const vor = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const w = (i / 40) * TAU, y = Math.sin(w), x = Math.cos(w); return new V(2.12 * x, 1.95 * y - (y > 0 ? 0.12 * Math.exp(-((x / 0.16) ** 2)) : 0), 0.05 - 0.25 * x * x) }), true), 160, 0.27, 24, true)
    const kinn = faera(new THREE.CylinderGeometry(1, 1, 2.3, 72, 20, true).rotateX(Math.PI / 2), (v) => { const k = mjuk(1.15, -1.15, v.z), r = lerp(2.1, 1.72, k); v.set(v.x * r, v.y * (v.y > 0 ? lerp(1.92, 1.5, k) : lerp(1.92, 1.62, k)), v.z - 1.2) })
    /** Gómbogi: plata með bogadregnu opi. */
    const bogi = (w: number, h: number, dy: number) => { const q = new THREE.Shape(); q.absellipse(0, 0, 1.85, 1.75, 0, TAU, false, 0); const o = new THREE.Path(); o.moveTo(-w, -1.55); o.bezierCurveTo(-w * 1.06, -0.4, -w * 0.98, h - 0.1, -0.34, h); o.quadraticCurveTo(-0.14, h + dy, 0, h + dy * 0.4); o.quadraticCurveTo(0.14, h + dy, 0.34, h); o.bezierCurveTo(w * 0.98, h - 0.1, w * 1.06, -0.4, w, -1.55); o.closePath(); q.holes.push(o); return new THREE.ExtrudeGeometry(q, { depth: 0.08, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.11, bevelSegments: 8, curveSegments: 48 }) }
    const ufur = new THREE.LatheGeometry([[0, -0.62], [0.09, -0.6], [0.155, -0.5], [0.165, -0.38], [0.13, -0.22], [0.15, -0.05], [0.26, 0.1], [0.3, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 32)
    const kula = new THREE.SphereGeometry(1, 72, 52), lit: number[] = [], K = Array.from({ length: 34 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 34, w = i * 2.39996, r = Math.sqrt(1 - y * y); return new V(Math.cos(w) * r, y, Math.sin(w) * r) })
    faera(kula, (v) => { let d = 9; for (const q of K) d = Math.min(d, v.distanceTo(q)); const g = Math.exp(-((d / 0.13) ** 2)); lit.push(1 - 0.5 * g, 1 - 0.6 * g, 1 - 0.6 * g); v.multiplyScalar(1 + 0.03 * Math.sin(v.x * 7 + v.y * 9) - 0.12 * g) }); kula.setAttribute('color', new THREE.Float32BufferAttribute(lit, 3))
    const tunga = faera(new THREE.SphereGeometry(1, 72, 48), (v) => { const x = v.x, up = Math.max(0, v.y); v.y -= 0.16 * up * Math.exp(-((x / 0.12) ** 2)); v.y += 0.012 * Math.sin(v.x * 46) * Math.sin(v.z * 40) * up; v.set(v.x * 1.38, v.y * 0.62, v.z * 1.25) })
    const y1 = new THREE.CapsuleGeometry(0.012, 0.07, 4, 8).translate(0, 0.045, 0), arm = (m: number) => new THREE.CapsuleGeometry(0.012, 0.06, 4, 8).translate(0, 0.035, 0).rotateZ(m * 0.7).translate(0, 0.09, 0)
    return { vor, kinn, fremri: bogi(1.22, 0.62, 0.06), aftari: bogi(0.86, 0.42, 0.06), ufur, kirtill: kula, tunga, tonn: new RoundedBoxGeometry(0.36, 0.44, 0.2, 6, 0.09), kokkur: new THREE.SphereGeometry(0.1, 26, 20), har: new THREE.CapsuleGeometry(0.0075, 0.055, 3, 6).translate(0, 0.125, 0), mot: mergeGeometries([y1, arm(1), arm(-1)]).rotateZ(Math.PI).translate(0, 0.26, 0), blob: new THREE.SphereGeometry(1, 20, 14), klessa: new THREE.SphereGeometry(1, 48, 36), fruma: new RoundedBoxGeometry(0.4, 0.34, 0.34, 5, 0.09) }
  }, [])
  const lt = useMemo(() => ({ c: new THREE.Color(), v: new THREE.Vector3(), q: new THREE.Vector3() }), [])
  /** Er baktería i enn heil. Sýklalyf og daufkyrningar fækka þeim. */
  const lif = (i: number) => { const c = Math.floor(i / NL), k = mjuk(c * 0.17, c * 0.17 + 0.18, BA.current); return k * (1 - mjuk(slembi(i, 1) * 0.7 + 0.1, slembi(i, 1) * 0.7 + 0.22, AM.current)) }
  const dkP = (t: number, o: THREE.Vector3) => { const m = MO.current, r = 0.5 + 0.5 * Math.sin(t * 0.9); return o.set(lerp(0.5 - 0.12 * r, 0.12, m), lerp(1.2 - 0.26 * r, 0.42 - 0.12 * r, m), 0.32) }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, r = RD.current, c = lt.c, f = (m: THREE.MeshPhysicalMaterial, x: string, y: string) => m.color.set(x).lerp(c.set(y), r)
    f(e.bogi, '#a05c5a', '#b02c34'); f(e.aftur, '#84444a', '#a02430'); f(e.kirtill, '#b8706c', '#cc3a42'); f(e.gomur, '#b06a66', '#b44a4c')
    kirt.forEach((g, i) => { if (!g.current) return; const m = i ? 1 : -1, k = ST.current, sl = 1 + 0.015 * Math.sin(t * 2.6) * r; g.current.position.set(m * lerp(1.0, 0.72, k), lerp(-0.28, -0.22, k), -1.82 + 0.12 * k); g.current.scale.set(lerp(0.24, 0.5, k) * sl, lerp(0.42, 0.72, k) * sl, lerp(0.28, 0.42, k)) })
    if (ufur.current) { ufur.current.rotation.z = 0.05 * Math.sin(t * 1.1); ufur.current.scale.set(1 + 0.2 * r, 1, 1 + 0.2 * r) }
    if (dk.current) { dkP(t, dk.current.position); dk.current.rotation.set(0.2 * Math.sin(t * 0.5), 0.2 * Math.cos(t * 0.4), t * 0.1); dk.current.scale.setScalar(Math.max(0.001, 0.62 * NE.current)) }
  })
  const virk = stig || s
  return <group position={sima ? [-0.72, 0.72, 0] : [0, 0.15, 0]} scale={sima ? 0.5 : 0.95}>
    <group position={[-0.35, 0, 0]} rotation={[0.02, sima ? 0.05 : 0.1, 0]}>
      <mesh geometry={G.vor} material={e.vor} raycast={() => null} /><mesh geometry={G.kinn} material={e.kinn} raycast={() => null} />
      <Eintok n={20} geo={G.tonn} efni={e.tonn} kyrr f={(i, o) => { const u = i % 10, upp = i < 10, w = lerp(0.42, Math.PI - 0.42, u / 9), rx = upp ? 1.78 : 1.72, ry = upp ? 1.62 : 1.6, x = Math.cos(w) * rx, k = Math.abs(u - 4.5); o.position.set(x, (upp ? 1 : -1) * Math.sin(w) * ry, -0.35 - 0.3 * (x / rx) ** 2); o.rotation.z = (upp ? 1 : -1) * (w - Math.PI / 2) * 0.72; o.scale.set(k < 1 ? 1.08 : 0.94, k < 1 ? 1.12 : k < 3 ? 1 : 0.86, 1) }} />
      <mesh geometry={G.fremri} material={e.bogi} position={[0, 0, -1.9]} raycast={() => null} /><mesh geometry={G.aftari} material={e.gomur} position={[0, -0.02, -2.5]} raycast={() => null} />
      <mesh geometry={G.ufur} ref={ufur} material={e.bogi} position={[0, 0.6, -1.75]} raycast={() => null} />
      <mesh geometry={G.klessa} material={e.aftur} position={[0, -0.2, -3.3]} scale={[1.6, 1.7, 0.45]} raycast={() => null} />
      <mesh geometry={G.tunga} material={e.tunga} position={[0, -1.32, -0.85]} rotation={[0.12, 0, 0]} raycast={() => null} />
      {kirt.map((r, i) => <group key={i} ref={r}><mesh geometry={G.kirtill} material={e.kirtill} raycast={() => null} />
        <Eintok n={30} geo={G.blob} efni={skan} f={(j, o) => { const k = mjuk(slembi(j, 20 + i) * 0.7, slembi(j, 20 + i) * 0.7 + 0.3, EX.current); if (k < 0.03) return false; const w = j * 2.39996, r = Math.sqrt((j + 0.5) / 30) * 0.86; o.position.set(Math.cos(w) * r, Math.sin(w) * r, Math.sqrt(1 - r * r) * 0.99); o.lookAt(o.position.x * 2, o.position.y * 2, o.position.z * 2); o.rotateZ(j); o.scale.set(0.12 + 0.13 * slembi(j, 22), 0.08 + 0.06 * slembi(j, 23), 0.05).multiplyScalar(k) }} /></group>)}
      {/* Bakteríur sem setjast á hálskirtlana */}
      <Agnir n={60} litur="#8a5ac8" ljos={0.25} f={(i, t, o) => { if (slembi(i, 24) > BA.current * (1 - AM.current) * (1 - 0.7 * MO.current)) return false; const m = i % 2 ? 1 : -1, w = slembi(i, 25) * TAU, r = Math.sqrt(slembi(i, 26)) * 0.8, k = ST.current; o.position.set(m * lerp(1, 0.72, k) + Math.cos(w) * r * lerp(0.24, 0.5, k), lerp(-0.28, -0.22, k) + Math.sin(w) * r * lerp(0.42, 0.72, k), -1.42 + 0.2 * k + 0.02 * Math.sin(t * 2 + i)); o.scale.setScalar(0.028) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Merki position={[a.st > 0.5 ? 0.72 : 0.95, -0.3, -1.2]} hlid={sima ? 0 : a.ex === 1 ? 118 : 120} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      {!sima && <><Merki position={[0, 0.25, -1.5]} hlid={-104} texti="Úfur" flokkur="lina daufur" /><Merki position={[0, -1.25, 0.45]} texti="Tunga" flokkur="daufur" /></>}
    </group>
    {/* Yfirborð hálskirtilsins stækkað */}
    <group position={sima ? [3.95, 0.4, 0] : [3.95, 0, 0]} scale={sima ? 1.08 : 1.12}>
      <Bordi n={30} m={8} dypt={0.4} bunga={0.03} f={(u) => { const y = lerp(1.55, -1.55, u), w = 0.92 * Math.min(1, 3.4 * Math.sqrt(Math.max(0, u * (1 - u)))); return [-w, y, w, y] }} efni={e.bak} lykill={() => 1} />
      <Eintok n={8} geo={G.fruma} efni={thekja} kyrr f={(i, o) => { const r = i > 3 ? 1 : 0; o.position.set(-0.6 + (i % 4) * 0.4 + r * 0.02, -1.05 - r * 0.3, 0.02 - 0.03 * r); o.scale.set(r ? 0.9 : 0.96, 0.85, 1) }} />
      <Agnir n={8} litur="#5a2c50" ljos={0.05} f={(i, _t, o) => { const r = i > 3 ? 1 : 0; o.position.set(-0.6 + (i % 4) * 0.4 + r * 0.02, -1.05 - r * 0.3, 0.18 - 0.03 * r); o.scale.set(0.085, 0.07, 0.03) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
      <Eintok n={NB} geo={G.kokkur} efni={bakt} f={(i, o, t) => { const k = lif(i); if (k < 0.03) return false; const p = kokkur(i, t); o.position.set(...p); o.rotation.set(i, i * 2, 0); o.scale.setScalar(k) }} />
      {/* M-prótein standa eins og hár út úr bakteríunni */}
      <Agnir n={NB * NM} litur="#e0a848" ljos={0.2} f={(i, t, o) => { const b = Math.floor(i / NM), k = lif(b); if (k < 0.6) return false; const p = kokkur(b, t), w = ((i % NM) / NM) * TAU; o.position.set(p[0], p[1], p[2] + 0.02); o.rotation.z = w; o.scale.setScalar(k) }}><primitive object={G.har} attach="geometry" /></Agnir>
      {/* Mótefni setjast á þær */}
      <Agnir n={NB * 2} litur="#5ab8f0" ljos={0.35} f={(i, t, o) => { const b = i % NB, k = lif(b), m = mjuk(slembi(i, 30) * 0.6, slembi(i, 30) * 0.6 + 0.4, MO.current); if (k < 0.5 || m < 0.03) return false; const p = kokkur(b, t), w = slembi(i, 31) * TAU, d = (1 - m) * 1.2; o.position.set(p[0] + Math.sin(-w) * d, p[1] + Math.cos(w) * d, p[2] + 0.09); o.rotation.z = w; o.scale.setScalar(m) }}><primitive object={G.mot} attach="geometry" /></Agnir>
      <mesh ref={dk} geometry={bf.neutrofill} material={neu} raycast={() => null} />
      {/* Bakteríur sem hafa verið gleyptar */}
      <Agnir n={9} litur="#6a3ca0" ljos={0.15} f={(i, t, o) => { const m = mjuk(i * 0.08, i * 0.08 + 0.3, MO.current * NE.current); if (m < 0.05) return false; dkP(t, lt.v); const w = i * 2.4, r = 0.06 + 0.24 * Math.sqrt(i / 9); o.position.set(lt.v.x + Math.cos(w + t * 0.2) * r, lt.v.y + Math.sin(w + t * 0.2) * r, 0.62); o.scale.setScalar(0.055 * m * (0.7 + 0.3 * Math.sin(t + i * 2))) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      {/* Sýklalyf og brot úr bakteríuveggnum */}
      <Agnir n={30} litur="#4ae08a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 32) > AM.current * 1.2) return false; const u = (slembi(i, 33) + t * 0.16) % 1; o.position.set(-0.75 + 1.5 * slembi(i, 34) + 0.08 * Math.sin(t + i), lerp(1.4, -0.75, u), 0.36); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.045 * Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={NB * 5} litur="#9a6ad8" ljos={0.2} f={(i, t, o) => { const b = Math.floor(i / 5), m0 = slembi(b, 1) * 0.7 + 0.1, m = (AM.current - m0) / 0.3; if (m < 0.02 || m > 1 || Math.floor(b / NL) * 0.17 > BA.current) return false; const p = kokkur(b, t), w = (i % 5) / 5 * TAU + b; o.position.set(p[0] + Math.cos(w) * (0.08 + 0.2 * m), p[1] + Math.sin(w) * (0.08 + 0.2 * m), p[2] + 0.08); o.rotation.set(i, t * 2, 0); o.scale.set(0.05, 0.02, 0.03).multiplyScalar(1 - m) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      {/* Eiturefni berast niður í vefinn */}
      <Agnir n={36} litur="#ff5a4a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 35) > EI.current) return false; const u = (slembi(i, 36) + t * 0.2) % 1, p = kokkur((i * 5) % NB, t); o.position.set(p[0] + 0.1 * Math.sin(t + i), lerp(p[1], -1.45, u), 0.3); o.scale.setScalar(0.026 * Math.min(1, u * 6, (1 - u) * 6)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      {!sima && <Merki position={[0, -1.8, 0.2]} texti={a.nd} flokkur={virk ? 'fremst' : ''} />}
      <Merki position={[0, 1.8, 0.2]} texti={sima ? 'Stækkað' : 'Yfirborðið stækkað'} flokkur="daufur" />
    </group>
  </group>
}
