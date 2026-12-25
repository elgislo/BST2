import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** t: tappi úr hornfrumum. v: hve þaninn hársekkurinn er. fi: stærð fitukirtla. ba: bakteríur. bo: bólga. gr: gröftur. ro: veggurinn rofnar. */
const STIG = [
  { t: 0, v: 0, fi: 0.3, ba: 0.15, bo: 0, gr: 0, ro: 0, merki: 'Opinn hársekkur' },
  { t: 0.55, v: 0.25, fi: 0.8, ba: 0.25, bo: 0, gr: 0, ro: 0, merki: 'Hornfrumur festast saman' },
  { t: 1, v: 0.8, fi: 1, ba: 0.8, bo: 0.05, gr: 0, ro: 0, merki: 'Fílapensill' },
  { t: 1, v: 1, fi: 1, ba: 1, bo: 0.65, gr: 1, ro: 0, merki: 'Graftarbóla' },
  { t: 1, v: 1.15, fi: 1, ba: 1, bo: 1, gr: 0.75, ro: 1, merki: 'Hnútur' },
  { t: 0.08, v: 0.08, fi: 0.12, ba: 0.12, bo: 0.05, gr: 0, ro: 0, merki: 'Hársekkurinn opnast' },
  { t: 0.35, v: 0.3, fi: 0.85, ba: 0.08, bo: 0.1, gr: 0, ro: 0, merki: 'Færri bakteríur' },
]
const TOPP = 1.25, BOTN = -3.35, X1 = 6.2, NY = 110, NX = 54, NZ = 30, ND = 34, LITIR = { horn: '#e8c49c', thekja: '#dc9478', le: '#b4625c', dj: '#8a4248', bolga: '#c01c20' }
const NAGR = Array.from({ length: 26 }, (_, i) => { const h = i % 2 ? 1 : -1, w = slembi(i, 1) * 6.283, q = Math.sqrt(slembi(i, 2)); return { h, x: 0.46 + 0.36 * Math.cos(w) * q, y: -0.62 + 0.42 * Math.sin(w) * q, z: -0.02 - 0.22 * slembi(i, 3), r: 0.2 + 0.08 * slembi(i, 4) } })
export function Harsekkur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), T = useMjukt(a.t, 0.7), V = useMjukt(a.v, 0.55), FI = useMjukt(a.fi, 0.6), BA = useMjukt(a.ba, 0.7), BO = useMjukt(a.bo, 0.6), GR = useMjukt(a.gr, 0.6), RO = useMjukt(a.ro, 0.6), sid = useRef(NaN), fita = useRef<THREE.Mesh>(null)
  const kirtill = useVef({ a: '#f0c860', b: '#b07a28', tid: 4, hryf: 0.03, gljai: 0.6 }), hv = useVef({ a: '#f4ecd0', b: '#b8a86a', tid: 5, hryf: 0.05, gljai: 0.5 }), horn = useVef({ a: '#e0c090', b: '#8a6238', tid: 5, hryf: 0.03, gljai: 0.3 }), har = useVef({ a: '#6a4024', b: '#3a2010', tid: 7, hryf: 0.01, gljai: 0.7 })
  const M = useMemo(() => ({ hud: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.6, side: THREE.DoubleSide }), fita: new THREE.MeshPhysicalMaterial({ color: '#f2d060', transparent: true, opacity: 0.5, roughness: 0.15, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.42, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), rk: new THREE.MeshPhysicalMaterial({ color: '#d0282e', roughness: 0.4, clearcoat: 0.4 }), kula: new THREE.SphereGeometry(1, 26, 18), flaga: new THREE.SphereGeometry(1, 18, 12).scale(0.17, 0.035, 0.14) }), [])
  /** Geisli hársekksins eftir hæð. Hann þenst þegar tappinn lokar opinu. */
  const r = (y: number) => {
    if (y < -1.95) return 0
    const op = 0.24 + 0.2 * mjuk(0.75, TOPP, y) * (1 - 0.35 * T.current * (1 - GR.current)), ham = 0.95 * V.current * Math.exp(-(((y - 0.05) / 0.72) ** 2)) + 0.12 * Math.exp(-(((y + 1.6) / 0.28) ** 2))
    return (op + ham) * Math.sqrt(mjuk(-1.96, -1.7, y))
  }
  /** Bungan á yfirborðinu. */
  const bunga = (x: number, z: number) => (0.12 * V.current + 0.42 * BO.current + 0.12 * GR.current) * Math.exp(-(x * x + z * z) / (1.5 + 1.5 * RO.current))
  const upp = (x: number, y: number, z = 0) => y + bunga(x, z) * mjuk(-0.6, TOPP, y)
  const geo = useMemo(() => {
    const net = (w: number, h: number, snua = false) => { const g = new THREE.BufferGeometry(), W = w + 1, ix: number[] = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * W + i; if (snua) ix.push(q, q + W, q + 1, q + 1, q + W, q + W + 1); else ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) } const n = W * (h + 1) * 3; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n), 3)); g.setIndex(ix); return g }
    return { fram: [-1, 1].map((h) => net(NX, NY, h < 0)), ofan: [-1, 1].map((h) => net(NX, NZ, h < 0)), inni: net(ND, NY), fita: net(12, 60) }
  }, [])
  const L = useMemo(() => Object.fromEntries(Object.entries({ ...LITIR, c: '#fff' }).map(([k, x]) => [k, new THREE.Color(x)])) as Record<keyof typeof LITIR | 'c', THREE.Color>, [])
  const vik = (y: number, x: number) => 0.24 + 0.05 * Math.sin(x * 5) + 0 * y
  /** Litur húðarinnar: hornlag, húðþekja sem fylgir hársekknum niður og leðurhúð. Bólga roðar vefinn næst. */
  const litur = (x: number, y: number, fra: number) => {
    const dj = TOPP - y, sud = 0.5 + 0.5 * Math.sin(x * 3.1 + y * 2.3) * Math.sin(x * 1.7 - y * 4.1), th = Math.max(mjuk(vik(y, x) + 0.42, vik(y, x) + 0.34, dj), y > -1.9 ? mjuk(0.2, 0.15, fra) : 0)
    L.c.copy(L.le).lerp(L.dj, 0.55 * sud + 0.25 * mjuk(0.8, 4, dj)).lerp(L.thekja, th).lerp(L.horn, mjuk(0.13, 0.09, dj)); const b = BO.current * mjuk(2.7 + RO.current, 0.2, Math.hypot(x, (y + 0.1) * 0.95)); return L.c.lerp(L.bolga, 0.85 * b)
  }
  useFrame(() => {
    const l = T.current + V.current * 3 + BO.current * 7 + GR.current * 11 + RO.current * 17; if (fita.current) fita.current.visible = V.current > 0.03
    if (Math.abs(l - sid.current) < 0.002) return; sid.current = l
    const skrifa = (g: THREE.BufferGeometry, f: (i: number, j: number, p: number[]) => void, w: number, h: number) => { const P = g.attributes.position.array as Float32Array, K = g.attributes.color.array as Float32Array, u = [0, 0, 0, 0, 0]; let q = 0; for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) { f(i, j, u); P[q] = u[0]; P[q + 1] = u[1]; P[q + 2] = u[2]; litur(u[0], u[3], u[4]); K[q] = L.c.r; K[q + 1] = L.c.g; K[q + 2] = L.c.b; q += 3 } g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals() }
    geo.fram.forEach((g, k) => { const h = k ? 1 : -1; skrifa(g, (i, j, p) => { const y = lerp(BOTN, TOPP, j / NY), R = r(y), d = (i / NX) ** 1.7, x = h * lerp(R, X1, d); p[0] = x; p[1] = upp(x, y); p[2] = 0; p[3] = y; p[4] = Math.abs(x) - R }, NX, NY) })
    geo.ofan.forEach((g, k) => { const h = k ? 1 : -1, R = r(TOPP); skrifa(g, (i, j, p) => { const z = -2.6 * (j / NZ) ** 1.5, R0 = Math.abs(z) < R ? Math.sqrt(R * R - z * z) : 0, d = (i / NX) ** 1.7, x = h * lerp(R0, X1, d); p[0] = x; p[1] = upp(x, TOPP, z); p[2] = z; p[3] = TOPP; p[4] = 1 }, NX, NZ) })
    skrifa(geo.inni, (i, j, p) => { const y = lerp(-1.96, TOPP, j / NY), w = (i / ND) * Math.PI, R = r(y); p[0] = -Math.cos(w) * R; p[1] = upp(0, y); p[2] = -Math.sin(w) * R; p[3] = Math.min(y, TOPP - 0.2); p[4] = 0.02 }, ND, NY)
    skrifa(geo.fita, (i, j, p) => { const y = lerp(-1.5, lerp(0.2, 0.85, V.current), j / 60), R = r(y) * 0.96; p[0] = lerp(-R, R, i / 12); p[1] = upp(0, y); p[2] = 0.015 * Math.sin(i + j); p[3] = y; p[4] = 1 }, 12, 60)
  })
  const inn = (i: number, k: number) => slembi(i, k) - 0.5
  return <group position={sima ? [-0.1, 0.95, 0] : [0.65, 0.35, 0]} rotation={[0.22, -0.1, 0]} scale={sima ? 0.56 : 0.98}>
    {[...geo.fram, ...geo.ofan, geo.inni].map((g, i) => <mesh key={i} geometry={g} material={M.hud} frustumCulled={false} raycast={() => null} />)}
    <mesh ref={fita} geometry={geo.fita} material={M.fita} renderOrder={3} frustumCulled={false} raycast={() => null} />
    {/* Kjarnar í húðþekjunni sem klæðir hársekkinn */}
    <Agnir n={150} litur="#7a3a78" ljos={0.04} f={(i, _t, o) => { const h = i % 2 ? 1 : -1, k = i >> 1; if (k < 38) { const y = lerp(-1.6, 0.72, k / 37); o.position.set(h * (r(y) + 0.09), upp(0, y), 0.01) } else { const u = (k - 38) / 36, x = h * lerp(0.75, 6, u), y = TOPP - 0.36 + 0.08 * (k % 3); o.position.set(x, upp(x, y), 0.01) } o.scale.set(1, 1, 0.5) }}><sphereGeometry args={[0.05, 12, 9]} /></Agnir>
    {/* Fitukirtlar beggja vegna */}
    <Eintok n={NAGR.length} geo={M.kula} efni={kirtill} f={(i, o, t) => { const q = NAGR[i], k = lerp(0.62, 1.12, FI.current), x = r(q.y) + q.x * k; o.position.set(q.h * x, upp(0, q.y), q.z + 0.1); o.scale.setScalar(q.r * k * (1 + 0.02 * Math.sin(t * 1.3 + i))) }} />
    <Agnir n={NAGR.length} litur="#8a5a9a" ljos={0.05} f={(i, _t, o) => { const q = NAGR[i], k = lerp(0.62, 1.12, FI.current); o.position.set(q.h * (r(q.y) + q.x * k), upp(0, q.y), q.z + 0.1 + q.r * k * 0.93) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir>
    {/* Hárið */}
    <mesh material={har} raycast={() => null} position={[0, -0.05, -0.1]} geometry={useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[0, -1.72, 0], [0.01, -0.6, 0], [-0.02, 0.6, 0], [0.12, 1.8, 0.05], [0.5, 2.9, 0.15]] as P3[]).map((p) => new THREE.Vector3(...p))), 60, 0.062, 14), [])} />
    <mesh position={[0, -1.78, 0.02]} scale={[0.2, 0.19, 0.14]} material={har} geometry={M.kula} raycast={() => null} />
    {/* Húðfita berst upp og út eða safnast fyrir */}
    <Agnir n={120} litur="#ffe07a" ljos={0.12} f={(i, t, o) => { if (slembi(i, 5) > 0.25 + 0.75 * FI.current) return false; const u = (slembi(i, 6) + t * 0.05 * lerp(1, 0.25, T.current)) % 1, lok = lerp(TOPP + 0.25, 0.75, T.current), y = lerp(-0.6, lok, u), h = i % 2 ? 1 : -1, x0 = h * (r(-0.6) + 0.35 * (1 - mjuk(0, 0.16, u))), x = lerp(x0, 2 * inn(i, 7) * (r(Math.min(y, TOPP)) - 0.09), mjuk(0.06, 0.24, u)); o.position.set(x, upp(0, y), 0.08 + 0.08 * slembi(i, 8)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * (0.7 + 0.7 * slembi(i, 9))) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir>
    {/* Hornfrumur losna eða mynda tappa */}
    <Eintok n={90} geo={M.flaga} efni={horn} f={(i, o, t) => { const k = mjuk(slembi(i, 10) * 0.75, slembi(i, 10) * 0.75 + 0.25, T.current), y = lerp(0.62, TOPP + 0.02, slembi(i, 11)); if (k < 0.04 && i > 9) return false; const R = r(y); if (i <= 9 && k < 0.04) { const u = (slembi(i, 12) + t * 0.06) % 1; o.position.set(inn(i, 13) * 0.5, lerp(0.7, TOPP + 0.7, u), 0.05); o.scale.setScalar(0.6 * Math.min(1, u * 5, (1 - u) * 4)) } else { o.position.set(2 * inn(i, 13) * Math.max(0.05, R - 0.1), upp(0, y), -0.05 + 0.18 * slembi(i, 14) - 0.3 * slembi(i, 15) * R); o.scale.setScalar(k * (0.8 + 0.5 * slembi(i, 16))) } o.rotation.set(0.5 * inn(i, 17), i, 0.7 * inn(i, 18)) }} />
    {/* C. acnes */}
    <Agnir n={70} litur="#8fe05a" ljos={0.25} f={(i, t, o) => { const k = Math.min(1, Math.max(0, BA.current * 70 - i)); if (k < 0.03) return false; const y = lerp(-0.75, 0.62, slembi(i, 19)), ut = RO.current * mjuk(0.75, 0.95, slembi(i, 20)); o.position.set(2 * inn(i, 21) * Math.max(0.04, r(y) - 0.1) * (1 + 1.3 * ut) + 0.02 * Math.sin(t + i), upp(0, y) + 0.02 * Math.cos(t * 1.3 + i), 0.12 + 0.06 * slembi(i, 22)); o.rotation.set(0, 0, i + 0.2 * Math.sin(t * 0.7 + i)); o.scale.setScalar(k) }}><capsuleGeometry args={[0.032, 0.11, 6, 10]} /></Agnir>
    {/* Daufkyrningar koma úr æðinni. Gröftur er mest dauðir daufkyrningar. */}
    <Eintok n={84} geo={bf.neutrofill} efni={hv} f={(i, o, t) => { const m = slembi(i, 23), k = mjuk(m * 0.8, m * 0.8 + 0.2, BO.current); if (k < 0.03) return false; const w = slembi(i, 24) * 6.283, inni = i % 3 === 0, y = inni ? lerp(-0.4, 0.75, slembi(i, 25)) : -0.05 + Math.sin(w) * (0.95 + 0.7 * slembi(i, 26)), R = r(Math.min(TOPP, y)), x = inni ? 2 * inn(i, 27) * (R - 0.12) : Math.sign(Math.cos(w)) * (R + 0.2 + 0.75 * Math.abs(Math.cos(w)) * slembi(i, 26)); if (inni && GR.current < 0.1) return false; o.position.set(lerp(x * 1.6, x, k) + 0.03 * Math.sin(t + i), upp(0, Math.min(lerp(-2.6, y, k), TOPP - 0.35)), 0.12 + 0.1 * slembi(i, 28)); o.rotation.set(i, t * 0.15 + i, 0); o.scale.setScalar(0.17 * k) }} />
    <Agnir n={46} litur="#f0ecc0" ljos={0.05} f={(i, t, o) => { const k = mjuk(slembi(i, 29) * 0.7, slembi(i, 29) * 0.7 + 0.3, GR.current); if (k < 0.04) return false; const w = slembi(i, 30) * 6.283, q = Math.sqrt(slembi(i, 31)); const x = Math.cos(w) * q * 0.5, z = -0.12 - 0.35 * (1 + Math.sin(w) * q); o.position.set(x, upp(x, TOPP, z) + 0.06, z); o.scale.set(1, 0.6, 1).multiplyScalar(k * (1 + 0.04 * Math.sin(t + i))) }}><sphereGeometry args={[0.13, 16, 12]} /></Agnir>
    {/* Fita og bakteríur leka út í leðurhúðina þegar veggurinn rofnar */}
    <Agnir n={50} litur="#ffd84a" ljos={0.15} f={(i, t, o) => { if (slembi(i, 32) > RO.current) return false; const u = (slembi(i, 33) + t * 0.05) % 1, y = -0.35 + 0.5 * inn(i, 34); o.position.set(r(y) - 0.05 + 1.5 * u, y - 0.55 * u + 0.5 * inn(i, 35) * u, 0.12); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }}><sphereGeometry args={[0.065, 12, 9]} /></Agnir>
    {/* Æð í leðurhúðinni */}
    <mesh position={[0, -2.72, 0.05]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.27, 0.27, 12.3, 30]} /></mesh>
    <Eintok n={56} geo={bf.raudkorn_ein} efni={M.rk} f={(i, o, t) => { const u = (slembi(i, 36) + t * 0.05) % 1; o.position.set(lerp(-6.1, 6.1, u), -2.72 + 0.34 * inn(i, 37), 0.12); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1) }} />
    <Merki position={a.bo > 0.3 ? [0.35, 2.05, 0] : a.t ? [0.25, 1, 0.3] : [0.15, 0.5, 0.3]} hlid={sima ? 0 : 80} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${stig || s ? 'fremst' : ''}`} />
    <Merki position={[-0.95, -0.62, 0.4]} hlid={sima ? -20 : -70} texti="Fitukirtill" flokkur="lina daufur" />
    {a.ba > 0.7 && <Merki position={[0.25, -0.15, 0.4]} hlid={sima ? 0 : 90} texti={a.ro ? 'Veggurinn rofnar' : a.bo > 0.3 ? 'Daufkyrningar' : 'Bakteríur'} flokkur={sima ? '' : 'lina'} />}
    {!sima && <Merki position={[-3.6, 0.75, 0.2]} texti="Yfirhúð" flokkur="daufur" />}{!sima && <Merki position={[-3.6, -1.6, 0.2]} texti="Leðurhúð" flokkur="daufur" />}
  </group>
}
