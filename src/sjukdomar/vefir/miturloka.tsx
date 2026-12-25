import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** br: breidd opsins, 1 er heil loka. th: þykkt lokublaða. bo: bólga með vörtum. mo: mótefni. p: þrýstingur í vinstri gátt. h: vídd gáttarinnar. ti: gáttatif. ta: tappi. ny: ný loka. */
const STIG = [
  { br: 1, th: 0.05, bo: 0, mo: 0, p: 8, h: 0.55, ti: 0, ta: 0, ny: 0, merki: 'Lokan opnast vel' },
  { br: 0.95, th: 0.1, bo: 1, mo: 1, p: 9, h: 0.55, ti: 0, ta: 0, ny: 0, merki: 'Vörtur á brúninni' },
  { br: 0.7, th: 0.15, bo: 0, mo: 0, p: 14, h: 0.62, ti: 0, ta: 0, ny: 0, merki: 'Hornin gróa saman' },
  { br: 0.42, th: 0.23, bo: 0, mo: 0, p: 22, h: 0.78, ti: 0, ta: 0, ny: 0, merki: 'Mjó rifa' },
  { br: 0.34, th: 0.26, bo: 0, mo: 0, p: 30, h: 1, ti: 1, ta: 1, ny: 0, merki: 'Mjó rifa' },
  { br: 1, th: 0.07, bo: 0, mo: 0, p: 10, h: 0.86, ti: 0.4, ta: 0, ny: 1, merki: 'Ný loka' },
]
const RX = 1.75, RZ = 1.4, W0 = 0.12, NU = 44, NV = 12, NW = 150, HRINGUR = 1.25, N = 300, TAU = Math.PI * 2
const LINA = (u: number) => 0.17 + 0.4 * Math.sin(Math.PI * u)
/** Lokublað c (0 aftara, 1 fremra) á milli hornanna tveggja. u fer eftir brúninni, v frá festu að brún og f er hlið. */
function blad(c: number, u: number, v: number, op: number, br: number, th: number, f: number, o: THREE.Vector3) {
  const w = c ? lerp(W0, Math.PI - W0, u) : lerp(W0, -Math.PI - W0, u), cw = Math.cos(w), sw = Math.sin(w), s = Math.sin(Math.PI * u) ** 0.7, k = Math.abs(2 * u - 1), q = op * mjuk(br + 0.06, br - 0.26, k)
  const lx = lerp(1, -1, u) * Math.cos(W0) * RX * 0.985, lz = LINA(u), ly = -0.42 * s * mjuk(0, 0.12, Math.min(u, 1 - u))
  const ox = lerp(lx, cw * RX, 0.45), oz = lerp(lz, sw * RZ, 0.7), oy = (c ? -0.75 : -1.1) * s
  const b = Math.sin(Math.PI * v) * s, t = th * (0.55 + 0.45 * mjuk(0.3, 1, v)) * f * 0.5
  o.set(lerp(cw * RX, lerp(lx, ox, q), v) + cw * t * q, lerp(0, lerp(ly, oy, q), v ** 0.9) + 0.13 * b * (1 - q) + t * (1 - 0.7 * q), lerp(sw * RZ, lerp(lz, oz, q), v) + sw * t * q)
}
const VORTUR = Array.from({ length: 46 }, (_, i) => ({ c: i % 2, u: 0.1 + (0.8 * (i + 0.5)) / 46, s: 0.6 + 0.7 * slembi(i, 3), m: slembi(i, 4) }))
const MOTEFNI = Array.from({ length: 40 }, (_, i) => ({ c: i % 2, u: 0.12 + 0.76 * slembi(i, 5), v: 0.25 + 0.7 * slembi(i, 6), m: slembi(i, 7) }))
const STRENGIR = Array.from({ length: 22 }, (_, i) => { const c = i % 2, u = 0.1 + (0.8 * (i + 0.5)) / 22; return { c, u, t: u < 0.5 ? 0 : 1, d: slembi(i, 8) } }), TOTUR = [new THREE.Vector3(0.92, -2.55, 0.15), new THREE.Vector3(-0.92, -2.55, 0.15)]
/** Slagbil lokar lokunni og hún er opin á meðan slegillinn fyllist. */
const slag = (f: number) => mjuk(0.02, 0.1, f) - mjuk(0.4, 0.5, f)
export function Miturlokan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), BR = useMjukt(a.br, 0.7), TH = useMjukt(a.th, 0.6), BO = useMjukt(a.bo, 0.7), MO = useMjukt(a.mo, 0.6), P = useMjukt(a.p, 0.8), H = useMjukt(a.h, 0.6), TI = useMjukt(a.ti, 0.8), TA = useMjukt(a.ta, 0.4), NY = useMjukt(a.ny, 1), T = useRef(0), ferd = useRef(0), opid = useRef(1), saumur = useRef<THREE.Mesh>(null), blod = useRef<THREE.Mesh>(null), tappi = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), [])
  const veggur = useVef({ a: '#cf6a5e', b: '#8a3234', tid: 2.6, hryf: 0.025, gljai: 0.5, tvihlida: true }), gatt = useVef({ a: '#d47a72', b: '#93404a', tid: 3.4, hryf: 0.03, gljai: 0.45 }), vodvi = useVef({ a: '#b8483f', b: '#702226', tid: 4, hryf: 0.05, gljai: 0.45 }), kokkur = useVef({ a: '#5e1a1c', b: '#2c0a0c', tid: 5, hryf: 0.09, gljai: 0.7 })
  const e = useMemo(() => ({ blad: new THREE.MeshPhysicalMaterial({ color: '#b86c58', roughness: 0.5, clearcoat: 0.35, side: THREE.DoubleSide, vertexColors: true }), blod: new THREE.MeshPhysicalMaterial({ color: '#c8242e', roughness: 0.25, clearcoat: 0.8 }), rk: new THREE.MeshPhysicalMaterial({ color: '#dc2a32', emissive: '#7a1018', emissiveIntensity: 0.4, roughness: 0.4, clearcoat: 0.5 }), varta: new THREE.MeshPhysicalMaterial({ color: '#b4604a', roughness: 0.5, clearcoat: 0.4 }), strengur: new THREE.MeshPhysicalMaterial({ color: '#d8b49a', roughness: 0.45, clearcoat: 0.4 }), motefni: new THREE.MeshPhysicalMaterial({ color: '#8fd8ff', emissive: '#2a7ab8', emissiveIntensity: 0.6, roughness: 0.35, clearcoat: 0.6 }), saumur: new THREE.MeshPhysicalMaterial({ color: '#c4ccd6', roughness: 0.75 }) }), [])
  const LIT = useMemo(() => ({ heil: new THREE.Color('#b86c58'), rautt: new THREE.Color('#a83228'), or: new THREE.Color('#a88868') }), [])
  const form = useMemo(() => ({ y: mergeGeometries([new THREE.CapsuleGeometry(0.03, 0.17, 4, 8).translate(0, -0.14, 0), new THREE.CapsuleGeometry(0.028, 0.14, 4, 8).rotateZ(-0.7).translate(0.07, 0.02, 0), new THREE.CapsuleGeometry(0.028, 0.14, 4, 8).rotateZ(0.7).translate(-0.07, 0.02, 0)])!, kula: new THREE.SphereGeometry(0.075, 18, 14), strengur: new THREE.CylinderGeometry(1, 1, 1, 8) }), [])
  /** Gátt fyrir ofan og slegill fyrir neðan. Framhliðin er skorin burt. */
  const hol = useMemo(() => {
    const p: number[] = [], ix: number[] = [], M = 40, W = NW + 1
    for (let j = 0; j <= M; j++) for (let i = 0; i <= NW; i++) {
      const w = (i / NW) * TAU, aftan = mjuk(0.45, -0.6, Math.sin(w)), k = j / M, inn = k < 0.5, q = inn ? k * 2 : 2 - k * 2, y = lerp(lerp(-0.42, -3, aftan), lerp(0.14, 1.9, aftan), q)
      const r = 1 + 0.2 * mjuk(0.1, 1.7, y) + 0.22 * mjuk(-0.1, -1.7, y) - 0.12 * mjuk(-2, -3, y), t = inn ? 0 : 0.2 + 0.14 * mjuk(-0.2, -1.4, y); p.push(Math.cos(w) * (RX * r + t), y, Math.sin(w) * (RZ * r + t))
    }
    for (let j = 0; j < M; j++) for (let i = 0; i < NW; i++) { const q = j * W + i; ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
  }, [])
  const grid = (nu: number, nv: number) => { const g = new THREE.BufferGeometry(), W = nu + 1, ix: number[] = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = j * W + i; ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(W * (nv + 1) * 3), 3)); g.setIndex(ix); return g }
  /** Brúnin er dekkri svo rifan sjáist líka þegar lokan er lokuð. */
  const blod2 = useMemo(() => [0, 1].map((c) => { const g = grid(NU, 2 * NV + 1), l: number[] = []; for (let j = 0; j <= 2 * NV + 1; j++) for (let i = 0; i <= NU; i++) { const q = (j <= NV ? j : 2 * NV + 1 - j) / NV, k = lerp(1, 0.42, mjuk(0.84, 1, q)) * lerp(0.72, 1, mjuk(0, 0.25, q)) * (0.86 + 0.28 * slembi(i * 7 + j * 31, c)); l.push(k, k * 0.96, k * 0.93) } g.setAttribute('color', new THREE.Float32BufferAttribute(l, 3)); return g }), []), hringur = useMemo(() => grid(72, 24), [])
  const fas = (t: number) => (((t / HRINGUR) % 1) + 1) % 1
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const f = fas(T.current); opid.current = 1 - slag(f); ferd.current += d * opid.current * lerp(1.05, 0.6, BR.current)
    blod2.forEach((g, c) => { const p = g.attributes.position.array as Float32Array; let q = 0; for (let j = 0; j <= 2 * NV + 1; j++) for (let i = 0; i <= NU; i++) { const uppi = j <= NV; blad(c, i / NU, uppi ? j / NV : (2 * NV + 1 - j) / NV, opid.current, BR.current, TH.current, uppi ? 1 : -1, v); p[q++] = v.x; p[q++] = v.y; p[q++] = v.z } g.attributes.position.needsUpdate = true; g.computeVertexNormals() })
    e.blad.color.copy(LIT.heil).lerp(LIT.or, mjuk(0.08, 0.24, TH.current) * (1 - BO.current)).lerp(LIT.rautt, BO.current * 0.75)
    const h = H.current * (1 - 0.1 * (mjuk(0.86, 0.96, f) - mjuk(0.96, 1, f) + mjuk(0.04, 0, f) * 0) * (1 - TI.current)), p = hringur.attributes.position.array as Float32Array; let q = 0
    for (let j = 0; j <= 24; j++) for (let i = 0; i <= 72; i++) { const w = (i / 72) * TAU, z = (j / 24) * TAU, cs = Math.cos(z), sn = Math.sin(z), tit = 0.035 * TI.current * (Math.sin(w * 6 + T.current * 23) + Math.sin(w * 9 - T.current * 31)), vg = 0.17, r = h * (1 + tit) + vg / 2 + (vg / 2) * Math.sign(cs) * Math.abs(cs) ** 0.6; p[q++] = Math.cos(w) * r; p[q++] = Math.sin(w) * r; p[q++] = 0.42 * Math.sign(sn) * Math.abs(sn) ** 0.6 }
    hringur.attributes.position.needsUpdate = true; hringur.computeVertexNormals(); blod.current?.scale.set(h * 1.05, h * 1.05, 0.26)
    if (tappi.current) { tappi.current.visible = TA.current > 0.03; tappi.current.scale.set(0.42 * TA.current, 0.34 * TA.current, 0.3 * TA.current); tappi.current.position.set(-h * 0.55, h * 0.5, 0.2) }
    if (saumur.current) { saumur.current.visible = NY.current > 0.03; saumur.current.scale.set(RX * 0.99, RZ * 0.99, NY.current) }
  })
  /** Þrýstingur í mmHg. Slegillinn er sýndur upp að 40 því línuritið á að sýna fyllinguna. */
  const slegill = (f: number) => Math.min(40, 6 + 112 * slag(f)), G = (f: number) => P.current + (1 - TI.current) * 2.2 * (mjuk(0.86, 0.93, f) - mjuk(0.93, 1, f)) * (P.current / 10) ** 0.5 + 0.12 * P.current * (mjuk(0.2, 0.46, f) - mjuk(0.5, 0.75, f)) - lerp(1.5, 0, mjuk(8, 14, P.current)) * (mjuk(0.5, 0.6, f) - mjuk(0.8, 0.9, f))
  const X = (i: number) => -3.3 + (i * 7) / N, timi = (x: number) => T.current - (3.7 - x) / 2.5, HAED = (p: number) => (p / 40) * 1.45
  const lina = (o: THREE.Object3D, i: number, F: (f: number) => number) => { const x = X(i), br = 7 / N, y = HAED(F(fas(timi(x)))), dy = HAED(F(fas(timi(x + br)))) - y; o.position.set(x + br / 2, y + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.012 }
  const sjukt = stig > 0 || s > 0, upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), att = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0, 1.05, 0] : [0.65, 0.45, 0]} scale={sima ? 0.5 : 0.94}>
    <group position={sima ? [-0.6, 1.75, 0] : [0.05, 1.35, 0]} rotation={[0.92, 0.1, 0]} scale={sima ? 0.98 : 1}>
      <mesh geometry={hol} material={veggur} raycast={() => null} />
      {blod2.map((g, i) => <mesh key={i} geometry={g} material={e.blad} frustumCulled={false} raycast={() => null} />)}
      {/* Sinastrengir halda í brúnirnar */}
      <Eintok n={STRENGIR.length} geo={form.strengur} efni={e.strengur} f={(i, o) => { const c = STRENGIR[i], b = TOTUR[c.t]; blad(c.c, c.u, 0.97, opid.current, BR.current, TH.current, 0, v); att.set(b.x + (c.d - 0.5) * 0.2, b.y, b.z).sub(v); const l = att.length(); o.position.copy(v).addScaledVector(att, 0.5); o.quaternion.setFromUnitVectors(upp, att.divideScalar(l)); const r = lerp(0.016, 0.04, mjuk(0.08, 0.24, TH.current)); o.scale.set(r, l, r) }} />
      {TOTUR.map((p, i) => <mesh key={i} position={[p.x, p.y - 0.3, p.z]} scale={[0.26, 0.42, 0.26]} material={vodvi} raycast={() => null}><sphereGeometry args={[1, 30, 22]} /></mesh>)}
      <mesh ref={saumur} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} material={e.saumur} raycast={() => null}><torusGeometry args={[1, 0.075, 18, 90]} /></mesh>
      <Eintok n={VORTUR.length} geo={form.kula} efni={e.varta} f={(i, o) => { const c = VORTUR[i], k = mjuk(c.m * 0.6, c.m * 0.6 + 0.4, BO.current); if (k < 0.03) return false; blad(c.c, c.u, 0.94, opid.current, BR.current, TH.current, 1, o.position); o.position.y += 0.03; o.scale.setScalar(k * c.s) }} />
      <Eintok n={MOTEFNI.length} geo={form.y} efni={e.motefni} f={(i, o, t) => { const c = MOTEFNI[i], k = mjuk(c.m * 0.5, c.m * 0.5 + 0.5, MO.current); if (MO.current < 0.04) return false; blad(c.c, c.u, c.v, opid.current, BR.current, TH.current, 1, o.position); o.position.x += lerp(1.5 * (slembi(i, 9) - 0.5), 0, k); o.position.y += lerp(1.9, 0.27, k); o.rotation.set(-0.5, 0, Math.PI + 0.25 * Math.sin(t + i)); o.scale.setScalar(1.15 * Math.min(1, MO.current * 3)) }} />
      {/* Rauðkorn úr gáttinni niður um opið */}
      <Eintok n={150} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => {
        const u = (slembi(i, 10) + ferd.current * (0.9 + 0.2 * slembi(i, 11))) % 1, y = lerp(2.3, -2.7, u), n = slembi(i, 12) * 2 - 1, m = slembi(i, 13) * 2 - 1, op = opid.current; if (y < 0.3 && y > -1 && op < 0.2) return false
        const vid = y > 0 ? lerp(Math.max(0.12, BR.current * 0.75), 0.95, mjuk(0, 1.6, y)) : lerp(Math.max(0.12, BR.current * 0.75), 0.85, mjuk(-0.8, -2.6, y)), dypt = y > 0 ? lerp(0.42 * op * BR.current + 0.05, 0.95, mjuk(0, 1.6, y)) : lerp(0.42 * op * BR.current + 0.05, 0.8, mjuk(-0.8, -2.6, y))
        const x = n * vid * RX * 0.8; o.position.set(x, y, lerp(LINA(0.5 - n * vid * 0.4) - 0.05, 0, mjuk(0.3, 1.8, Math.abs(y))) + m * dypt * RZ * 0.7 * Math.sqrt(1 - n * n * 0.8)); o.rotation.set(t * 2 + i, i, t); o.scale.setScalar(0.105 * Math.min(1, u * 8, (1 - u) * 5))
      }} />
    </group>
    <Merki position={sima ? [-0.6, 0.3, 1.7] : [0.05, -0.1, 1.7]} hlid={0} texti={a.merki} flokkur={sjukt ? 'fremst' : ''} />{!sima && <><Merki position={[-1.75, 2.35, 0]} hlid={-60} texti="Vinstri gátt" flokkur="lina daufur" /><Merki position={[-1.3, -0.35, 0.4]} hlid={-70} texti="Sinastrengir" flokkur="lina daufur" /></>}
    {/* Vinstri gátt í þversniði */}
    <group position={sima ? [2.35, 0.1, 0] : [3.85, 0.95, 0]} rotation={[-0.35, -0.3, 0]} scale={sima ? 0.95 : 1.05}>
      <mesh geometry={hringur} material={gatt} frustumCulled={false} raycast={() => null} /><mesh ref={blod} material={e.blod} raycast={() => null}><sphereGeometry args={[1, 34, 24]} /></mesh><mesh ref={tappi} material={kokkur} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh>
    </group>
    <Merki position={sima ? [2.35, -1.35, 0.3] : [3.85, -0.62, 0.3]} texti={a.ti > 0.8 ? 'Gáttin titrar' : a.h > 0.7 ? 'Þanin vinstri gátt' : 'Vinstri gátt'} flokkur={a.h > 0.7 ? '' : 'daufur'} />{a.ta > 0.5 && <Merki position={sima ? [2, 0.95, 0.4] : [3.4, 1.7, 0.4]} hlid={sima ? 0 : -50} texti="Blóðtappi" flokkur={sima ? '' : 'lina'} />}
    {/* Þrýstingur í gátt og slegli */}
    <group position={sima ? [-0.2, -3.45, 0.5] : [0.35, -2.75, 0.5]}>
      <Agnir n={N / 2} litur="#ffb04a" ljos={0.35} gegn={0.45} f={(i, _t, o) => { const x = X(i * 2 + 1), f = fas(timi(x)), y0 = HAED(slegill(f)), y1 = HAED(G(f)); if (y1 - y0 < 0.09) return false; o.position.set(x, (y0 + y1) / 2, -0.05); o.scale.y = y1 - y0 }}><boxGeometry args={[14 / N, 1, 0.02]} /></Agnir>
      <Agnir n={N} litur="#ff7a6a" ljos={0.5} f={(i, _t, o) => lina(o, i, slegill)}><cylinderGeometry args={[0.024, 0.024, 1, 8]} /></Agnir>
      <Agnir n={N} litur="#ffb04a" ljos={0.5} f={(i, _t, o) => lina(o, i, G)}><cylinderGeometry args={[0.028, 0.028, 1, 8]} /></Agnir>
      <Merki position={[-2.4, 1.72, 0]} texti={a.p > 18 ? 'Hár þrýstingur í gátt' : 'Þrýstingur'} flokkur={a.p > 18 ? 'fremst' : 'daufur'} />{!sima && <><Merki position={[4.25, 0.85, 0]} texti="Gátt" flokkur="daufur" /><Merki position={[4.25, 0.15, 0]} texti="Slegill" flokkur="daufur" /></>}
    </group>
  </group>
}
