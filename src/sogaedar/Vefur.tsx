import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur, useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'

const lerp = THREE.MathUtils.lerp
export const VESSI = '#8ff0a8', VATN = '#5ac8ff'

/* ---------- Sogæðaháræð úr þelfrumum sem skarast eins og þakskífur ---------- */
const RI = 7, PK = 6, RK = 0.74, BIL = 1.18
/** opid() 0 til 1: hve mikið frumurnar opnast inn á við. gluggi sleppir frumum að framan svo sjáist inn. */
export function Haraedarveggur({ opid, gluggi = true, lit = ['#9fd8a8', '#4f9a70'] }: { opid: () => number; gluggi?: boolean; lit?: [string, string] }) {
  const g = useNet('eitill'), e = useVef({ a: lit[0], b: lit[1], tid: 2.2, hryf: 0.012, gljai: 0.6, tvihlida: true }), n = RI * PK
  const m = useMemo(() => { const x = new THREE.InstancedMesh(g.thelfruma, e, n); x.frustumCulled = false; x.raycast = () => {}; return x }, [g]), A = useMemo(() => ({ a: new THREE.Matrix4(), b: new THREE.Matrix4(), c: new THREE.Matrix4(), s: new THREE.Vector3() }), [])
  const hetta = useMemo(() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 18; i++) { const w = (i / 18) * Math.PI / 2; p.push(new THREE.Vector2(Math.sin(w) * RK * 0.97, -Math.cos(w) * RK * 0.9)) } const h = new THREE.LatheGeometry(p, 40); h.rotateZ(-Math.PI / 2); return h }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, o = opid()
    for (let r = 0; r < RI; r++) for (let k = 0; k < PK; k++) {
      const i = r * PK + k, w = ((k + (r % 2) * 0.5) / PK) * Math.PI * 2 - Math.PI / 2, frm = Math.cos(w + 0.6) // bjargfast horn plötunnar, 1 er beint að áhorfanda
      const op = o * (0.3 + 0.12 * Math.sin(t * 1.6 + i * 2.1)), h = -0.66
      A.a.makeTranslation((r - (RI - 1) / 2) * BIL, 0, 0); A.b.makeRotationX(w); A.a.multiply(A.b); A.b.makeTranslation(0, Math.cos(h) * RK, Math.sin(h) * RK); A.a.multiply(A.b); A.b.makeRotationX(op); A.a.multiply(A.b); A.c.makeScale(RK * 1.02, RK, RK); A.a.multiply(A.c)
      if (gluggi && r > 1 && r < RI - 1 && Math.sin(w) > 0.62 && frm < 2) A.a.scale(A.s.setScalar(0.0001))
      m.setMatrixAt(i, A.a)
    }
    m.instanceMatrix.needsUpdate = true
  })
  return <group><primitive object={m} /><mesh geometry={hetta} material={e} position={[-((RI - 1) / 2) * BIL - 0.55, 0, 0]} raycast={() => null} /></group>
}

export type Orsok = 'engin' | 'stifla' | 'thrystingur' | 'hreyfing'
const FR: P3[] = []
for (let i = 0; i < 900 && FR.length < 34; i++) { const p: P3 = [(slembi(i, 1) - 0.5) * 11.4, -1.15 + slembi(i, 2) * 2.5, (slembi(i, 3) - 0.72) * 3]; if (FR.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) > 1.02)) FR.push(p) }
/** Háræð, vefur og sogæðaháræð. Vökvinn síast út eftir allri háræðinni, mest fremst, og fer í sogæðina. Þegar eitthvað bilar verður hluti hans eftir í vefnum. */
/** stig: samfelld gildi í stað orsakar, frá sleðunum í Bjúgnum. b er bjúgurinn, thr aukin síun, renn vessaflæðið og stif stíflan, allt 0 til 1. */
export interface Vefstig { b: number; thr: number; renn: number; stif: number }
export function Vefur({ orsok = 'engin', nofn = true, stig }: { orsok?: Orsok; nofn?: boolean; stig?: Vefstig }) {
  const g = useNet('sjuk'), b = useMjukt(stig ? stig.b : orsok === 'engin' ? 0 : 1, 0.45), stif = useMjukt(stig ? stig.stif : orsok === 'stifla' ? 1 : 0, 1.5), rennsli = useMjukt(stig ? stig.renn : orsok === 'stifla' ? 0.02 : orsok === 'hreyfing' ? 0.25 : 1, 1), thr = useMjukt(stig ? stig.thr : orsok === 'thrystingur' ? 1 : 0, 1), tappi = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null), haed = useRef<THREE.Group>(null)
  const te = useVef({ a: '#8a5aa8', b: '#4e2a66', tid: 3, hryf: 0.03 }), F = useMemo(() => Float32Array.from({ length: 260 }, (_, i) => slembi(i, 11)), []), y0 = 2.05
  useFrame(() => { if (tappi.current) { tappi.current.visible = stif.current > 0.04; tappi.current.scale.setScalar(stif.current) } if (haed.current) haed.current.position.y = y0 + b.current * 0.35; if (hop.current) hop.current.position.y = -1.9 - b.current * 0.45 })
  return <group position={[0.8, 0.35, 0]}>
    <group ref={haed} position={[0, y0, 0]}><Aedabutur y={0} r={0.62} l={13.5} korn={16} /></group>
    <group ref={hop} position={[0, -1.9, 0]}><Haraedarveggur opid={() => 0.25 + 0.75 * rennsli.current} /><group ref={tappi} position={[3.75, 0, 0]} visible={false}><mesh geometry={g.krabbi1} material={te} scale={0.82} /></group>
      {nofn && <Merki position={[0.4, -0.72, 0.4]} hlid={50} texti="Sogæðaháræð, lokuð í annan endann" flokkur="lina" />}{(stig ? stig.stif > 0.5 : orsok === 'stifla') && <Merki position={[3.75, 0.7, 0.4]} hlid={50} texti="Stífla" flokkur="lina fremst" />}</group>
    <Agnir n={FR.length} litur="#e8a596" ljos={0.05} f={(i, t, o) => { const [x, y, z] = FR[i], k = 1 + 0.16 * b.current; o.position.set(x * k, y * (1 + 0.24 * b.current) + 0.03 * Math.sin(t + i), z * k); o.rotation.set(i, i * 2.3, 0.1 * Math.sin(t * 0.4 + i)); o.scale.setScalar(0.5 + 0.09 * slembi(i, 7)) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={260} litur="#fff" lita={(i, c) => { c.set(i < 130 && F[i] > 0.62 ? VESSI : VATN) }} f={(i, t, o, dt) => {
      const auka = i >= 130, B = b.current, eftir = (stig ? B > 0.05 : orsok !== 'engin') && i % 3 !== 0, stifl = stig ? stig.stif > 0.5 : orsok === 'stifla'
      F[i] += dt * (0.1 + 0.05 * slembi(i, 1)) * (!auka && F[i] > 0.55 ? Math.max(0.05, rennsli.current) : 1) * (auka ? 0.4 : 1)
      if (F[i] > 1 || (eftir && !auka && F[i] > 0.55)) F[i] = 0
      const u = F[i], v = 1 + 0.24 * B, s0 = slembi(i, 2) ** 1.7, x0 = -5.6 + s0 * 10.6, z = -0.2 + slembi(i, 3) * 1.1, ht = y0 + 0.35 * B
      if (auka) { if (slembi(i, 5) > B * (0.75 + 0.25 * thr.current)) return false; o.position.set(-5.4 + slembi(i, 2) * 10.8 + 0.2 * Math.sin(t * 0.7 + i), (-1.1 + slembi(i, 6) * 2.3) * v + 0.15 * Math.sin(t * 0.9 + i * 3), z + 0.5 * slembi(i, 9)); o.scale.setScalar(0.9 * mjuk(0, 0.1, B)); return }
      { // í gegnum vefinn og inn í sogæðaháræð
        const xs = -3 + (0.6 * s0 + 0.4 * slembi(i, 4)) * 5.4, a = mjuk(0, 0.55, u), c = mjuk(0.55, 1, u); if (stifl && u > 0.72) { o.position.set(lerp(xs, 3, 0.4 + 0.5 * slembi(i, 8)), -1.9 - 0.45 * B + (slembi(i, 6) - 0.5) * 0.8, 0.1); return }
        o.position.set(lerp(lerp(x0, xs, a), 6.6, c), u < 0.62 ? lerp(ht - 0.45, -1.7 - 0.45 * B, a) : -1.9 - 0.45 * B + (slembi(i, 6) - 0.5) * 0.7, lerp(z + 0.4 + 0.75 * mjuk(0.05, 0.25, u), 0.1, mjuk(0.42, 0.6, u))); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 10, eftir ? Math.max(0, 0.55 - u) * 9 : 1) * 1.15)
      }
    }}><sphereGeometry args={[0.085, 12, 9]} /></Agnir>
    {nofn && <><Merki position={[-4.6, y0 + 0.62, 0.3]} hlid={40} texti="Slagæðarendi, mest út" flokkur="lina" /><Merki position={[4.2, y0 + 0.62, 0.3]} hlid={30} texti="Bláæðarendi, minna út" flokkur="lina" /><Merki position={[4.6, -0.1, 1]} hlid={40} texti="Vefjafruma" flokkur="lina daufur" /></>}
  </group>
}
/** Nærmynd: frumurnar gliðna eða leggjast saman eftir þrýstingi. */
export function Hurdin({ uti }: { uti: boolean }) {
  const o = useMjukt(uti ? 1 : 0, 2.6), st = useMemo(() => new Float32Array(110), [])
  return <group position={[0.8, 0.2, 0]} scale={1.65} rotation={[0.12, -0.18, 0]}>
    <Haraedarveggur opid={() => o.current} />
    <Agnir n={110} litur="#fff" lita={(i, c) => { c.set((o.current < 0.5 ? i % 2 === 1 : st[i] > 0.5) ? VESSI : VATN) }} f={(i, t, q, dt) => {
      st[i] += dt * (0.14 + 0.06 * slembi(i)) * (o.current > 0.5 || st[i] > 0.5 ? 1 : 0); if (st[i] > 1) st[i] = 0
      const u = st[i], a = slembi(i, 1) * Math.PI * 1.5 - 0.4, x = -2.6 + slembi(i, 2) * 4.6, r = u < 0.5 ? lerp(1.6 + 0.5 * slembi(i, 3), 0.35, mjuk(0.05, 0.5, u)) : 0.35, inni = mjuk(0.5, 1, u)
      q.position.set(lerp(x, 4.2, inni * inni), Math.cos(a) * r + 0.03 * Math.sin(t * 2 + i), Math.sin(a) * r * 0.9 + 0.02); if (o.current < 0.5 && i % 2) q.position.set(x * 0.95, 0.3 * Math.cos(a) + 0.04 * Math.sin(t * 2 + i), 0.3 * Math.sin(a) + 0.05); else if (o.current < 0.5) { const f = 1 + 0.05 * Math.sin(t * 3 + i); q.position.set(x, Math.cos(a) * 1.5 * f, Math.sin(a) * 1.35 * f) }
      q.scale.setScalar(0.62 * Math.min(1, u * 12 + (o.current < 0.5 ? 1 : 0), (1 - u) * 9))
    }}><sphereGeometry args={[0.085, 12, 9]} /></Agnir>
    <Merki position={[-1.6, 0.78, 0.2]} hlid={-60} texti="Þelfrumur skarast" flokkur="lina" /><Merki position={[1.9, -0.05, 0.1]} texti="Vessi" flokkur="daufur" /><Merki position={[1.4, 1.45, 0.4]} hlid={40} texti="Millifrumuvökvi" flokkur="lina" />
  </group>
}

/* ---------- Sogæð með lokum og vöðvadælu ---------- */
export const DAELA = { t: 9, teg: 'vodvi' as 'vodvi' | 'ondun', lokur: true, skil: 0 }
export const dael = (teg: 'vodvi' | 'ondun') => { DAELA.teg = teg; DAELA.t = 0 }
const LO = [-3.5, -1.7, 0.1, 1.9, 3.7], SEG = 1.8, NY = 96, NA = 44, OPN = 0.95
const kreist = () => (DAELA.teg === 'vodvi' && DAELA.t < 2.6 ? mjuk(0, 0.7, DAELA.t) * (1 - mjuk(1.3, 2.5, DAELA.t)) : 0)
const radius = (y: number, s: number) => 0.8 * (1 + 0.13 * Math.abs(Math.sin(((y - LO[0]) / SEG) * Math.PI)) ** 0.8) * (1 - 0.62 * s * Math.exp(-(((y - 0.1) / 1.55) ** 4)))
function pinni(n: number, m: number) { const g = new THREE.BufferGeometry(), i: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * m * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * m * 3), 3)); for (let a = 0; a < n - 1; a++) for (let b = 0; b < m - 1; b++) i.push(a * m + b, (a + 1) * m + b, a * m + b + 1, a * m + b + 1, (a + 1) * m + b, (a + 1) * m + b + 1); g.setIndex(i); return g }
export function Sogaed({ lokur }: { lokur: boolean }) {
  const veggur = useMemo(() => pinni(NY, NA), []), blod = useMemo(() => LO.flatMap(() => [pinni(14, 26), pinni(14, 26)]), []), opin = useRef(LO.map(() => 0.5)), e = useVef({ a: '#a8dcae', b: '#5a9c74', tid: 1.8, hryf: 0.03, tvihlida: true }), l = useVef({ a: '#f2f5d8', b: '#b9d29a', tid: 2.4, hryf: 0.02, tvihlida: true, gljai: 0.8 }), vo = useVef({ a: '#c23c40', b: '#7a1c24', tid: 2, hryf: 0.05, gljai: 0.6 })
  const vodvi = useMemo(() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 40; i++) { const u = i / 40; p.push(new THREE.Vector2(0.16 + 0.84 * Math.sin(u * Math.PI) ** 0.75, (u - 0.5) * 8.4)) } const g = new THREE.LatheGeometry(p, 72), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + 0.045 * Math.cos(a * 15) + 0.02 * Math.sin(a * 31); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k) } g.computeVertexNormals(); return g }, [])
  const Y = useMemo(() => Float32Array.from({ length: 210 }, (_, i) => -4.6 + slembi(i) * 9.2), []), vv = useRef<THREE.Mesh>(null), vh = useRef<THREE.Mesh>(null), sidast = useRef(0)
  useEffect(() => { DAELA.lokur = lokur }, [lokur])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); DAELA.t += dt
    const s = kreist(), up = s > sidast.current + 1e-4 || (DAELA.teg === 'vodvi' && DAELA.t < 1.3), nidur = !up && DAELA.teg === 'vodvi' && DAELA.t < 2.8, ond = DAELA.teg === 'ondun' && DAELA.t < 2.4; sidast.current = s
    LO.forEach((y, k) => { const m = !lokur ? 1 : ond ? 1 : up ? (y >= 1 ? 1 : 0) : nidur ? (y < 1 ? 1 : 0) : 0; opin.current[k] += (m - opin.current[k]) * Math.min(1, dt * 7) })
    const P = veggur.attributes.position as THREE.BufferAttribute, N = veggur.attributes.normal as THREE.BufferAttribute
    for (let a = 0; a < NY; a++) { const y = -4.8 + (a / (NY - 1)) * 9.6, r = radius(y, s), dr = (radius(y + 0.03, s) - radius(y - 0.03, s)) / 0.06; for (let b = 0; b < NA; b++) { const w = Math.PI / 2 + OPN + (b / (NA - 1)) * (2 * Math.PI - 2 * OPN), i = a * NA + b, c = Math.cos(w), d = Math.sin(w), j = 1 / Math.hypot(1, dr); P.setXYZ(i, c * r, y, d * r); N.setXYZ(i, c * j, -dr * j, d * j) } }
    P.needsUpdate = N.needsUpdate = true
    LO.forEach((y, k) => { const o = opin.current[k], r = radius(y, s) * 0.99; for (const h of [0, 1]) { const g = blod[k * 2 + h], S = h ? -1 : 1, p = g.attributes.position as THREE.BufferAttribute
      for (let a = 0; a < 14; a++) { const u = a / 13; for (let b = 0; b < 26; b++) { const w = -Math.PI / 2 + (b / 25) * Math.PI, cx = Math.cos(w), sz = Math.sin(w), xo = cx * r * (1 - 0.1 * u), xl = cx * r * (1 - u) ** 0.8 + 0.012, x = lerp(xl, xo, o); p.setXYZ(a * 26 + b, S * x, y - 0.28 * cx * (1 - u) + u * (0.62 - 0.16 * cx * (1 - o)), sz * r * (1 - 0.05 * u)) } }
      p.needsUpdate = true; g.computeVertexNormals() } })
    for (const m of [vv.current, vh.current]) if (m) { m.scale.set(1 + 0.5 * s, 1 - 0.09 * s, 1 + 0.3 * s) }
    const v = up ? 1 : nidur ? -1 : 0
    for (let i = 0; i < Y.length; i++) {
      let y = Y[i]; const q = 0.7 + 0.6 * slembi(i, 3)
      if (ond) y += dt * 1.9 * q * Math.sin((DAELA.t / 2.4) * Math.PI)
      else if (v > 0 && DAELA.t < 1.3) { if (!lokur) y += dt * 1.7 * q * Math.sign(y - 0.1); else if (y > -1.55) y += dt * 2.5 * q * mjuk(-1.75, 0.6, y) }
      else if (v < 0) { if (!lokur) y -= dt * 1.5 * q * (y > 0 ? 1 : -0.3); else if (y < 1) y += dt * 1.55 * q }
      else if (!lokur) y -= dt * 0.12 * q
      if (y > 4.7) { y -= 9.3; DAELA.skil++ } if (y < -4.7) { y += 9.3; if (!lokur) DAELA.skil = Math.max(0, DAELA.skil - 1) }
      Y[i] = y
    }
  })
  return <group position={[0.8, 0.45, 0]} scale={0.98}>
    <mesh geometry={veggur} material={e} frustumCulled={false} raycast={() => null} />{blod.map((g, i) => <mesh key={i} geometry={g} material={l} frustumCulled={false} raycast={() => null} />)}
    <mesh ref={vv} geometry={vodvi} material={vo} position={[-2.15, 0, -0.1]} raycast={() => null} /><mesh ref={vh} geometry={vodvi} material={vo} position={[2.15, 0, -0.1]} raycast={() => null} />
    <Agnir n={210} litur={VESSI} ljos={0.6} r={0.075} f={(i, t, o) => { const y = Y[i], r = radius(y, kreist()) * 0.78 * Math.sqrt(slembi(i, 1)), a = slembi(i, 2) * 6.283; o.position.set(Math.cos(a) * r, y + 0.03 * Math.sin(t * 2 + i), Math.sin(a) * r); o.scale.setScalar(Math.min(1, (4.7 - Math.abs(y)) * 3)) }} />
    <Merki position={[0.35, LO[3] + 0.35, 0.4]} hlid={150} texti="Loka" flokkur="lina" /><Merki position={[-2.4, 1.2, 0.8]} hlid={-70} texti="Beinagrindarvöðvi" flokkur="lina" />
  </group>
}

/* ---------- Eitill ---------- */
const BU: P3[] = [[0.8, 0.62, 0], [0.63, 1.03, 0], [0.27, 1.32, 0], [-0.19, 1.35, 0], [-0.55, 1.08, 0], [-0.77, 0.69, 0], [-0.86, 0.27, 0], [-0.87, -0.16, 0], [-0.8, -0.58, 0], [-0.62, -0.99, 0], [-0.29, -1.3, 0], [0.16, -1.36, 0], [0.55, -1.11, 0], [0.77, -0.73, 0]]
const INN: P3[][] = [[[-3.6, 2.6, -0.1], [-2.4, 2.1, -0.2], [-1.15, 1.35, -0.15]], [[-3.9, 0.8, 0.1], [-2.6, 0.65, 0], [-1.42, 0.45, -0.1]], [[-3.8, -1.1, 0], [-2.6, -0.95, 0.1], [-1.36, -0.55, -0.1]], [[-2.9, -2.9, -0.2], [-1.9, -2.3, -0.1], [-0.85, -1.5, -0.15]]], UTT: P3[] = [[1.02, 0, -0.1], [1.9, 0.02, 0], [2.9, 0.25, 0.1], [4.4, 0.3, 0]]
const SKIL = (k: number): P3 => { const a = BU[k], b = BU[k + 1]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.06] }
const LEID = Array.from({ length: 12 }, (_, i) => { const k = 2 + (i % 10), s = SKIL(k), j = s[1] > 1 ? 0 : s[1] > 0 ? 1 : s[1] > -0.85 ? 2 : 3, ut: P3 = [s[0] * 1.32 - 0.1, s[1] * 1.22, 0.05]; return new THREE.CatmullRomCurve3([...INN[j], ut, s, [s[0] * 0.55 + 0.1, s[1] * 0.55, 0.08], [0.55, s[1] * 0.2, 0.02], ...UTT].map((p) => new THREE.Vector3(...(p as P3))), false, 'centripetal') })
const ATF: P3[] = [[-0.4, 0.55, 0.2], [-0.42, -0.35, 0.22], [0.12, -0.62, 0.18], [0.2, 0.72, 0.18], [0.32, 0.08, 0.16]]
function pipa(p: P3[], r: number) { const c = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x))), n = 60, g = new THREE.TubeGeometry(c, n, 1, 20), q = g.attributes.position, m = new THREE.Vector3(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, m); const k = r * (1 + 0.32 * Math.abs(Math.sin((i / n) * Math.PI * 2.5))); for (let j = 0; j <= 20; j++) { const a = i * 21 + j; q.setXYZ(a, m.x + (q.getX(a) - m.x) * k, m.y + (q.getY(a) - m.y) * k, m.z + (q.getZ(a) - m.z) * k) } } g.computeVertexNormals(); return g }
export function Eitill({ syking, nofn = true }: { syking: number; nofn?: boolean }) {
  const g = useNet('eitill'), s = useNet('sjuk'), bf = useNet('blodfrumur'), T = useTimi(syking), v = syking > 0, v3 = useMemo(() => new THREE.Vector3(), [])
  const h = useVef({ a: '#c9b8a0', b: '#8c7a62', tid: 5, hryf: 0.02, tvihlida: true }), bu = useVef({ a: '#8f86d8', b: '#5a4fa8', tid: 9, hryf: 0.03, blodrur: 0.9, btid: 13 }), pa = useVef({ a: '#c9728a', b: '#8e4058', tid: 6, hryf: 0.03, blodrur: 0.7, btid: 14 }), me = useVef({ a: '#d8a08a', b: '#a86858', tid: 9, hryf: 0.02, blodrur: 0.6, btid: 18 }), gl = useGler(VESSI, 1.1), rorin = useMemo(() => [...INN.map((p) => pipa(p, 0.17)), pipa(UTT, 0.24)], [])
  useFrame(() => { bu.emissiveIntensity += ((v && T.current > 6 ? 0.55 : 0.04) - bu.emissiveIntensity) * 0.04 })
  const gripin = (i: number) => ATF[i % ATF.length], bk = (i: number) => slembi(i, 1) * 2.4
  return <group position={[0.75, 0.4, 0]} scale={1.42} rotation={[-0.08, -0.12, 0]}>
    <mesh geometry={g.eitill_hylki} material={h} raycast={() => null} /><mesh geometry={g.eitill_bu} material={bu} raycast={() => null} /><mesh geometry={g.eitill_para} material={pa} raycast={() => null} /><mesh geometry={g.eitill_mergur} material={me} raycast={() => null} />
    {rorin.map((r, i) => <mesh key={i} geometry={r} material={gl} renderOrder={4} raycast={() => null} />)}
    <Agnir n={150} litur={VESSI} ljos={0.7} r={0.042} f={(i, t, o) => { const u = (slembi(i) + t * 0.055) % 1; LEID[i % 12].getPoint(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.14; o.position.y += (slembi(i, 2) - 0.5) * 0.14; o.position.z += slembi(i, 3) * 0.08; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    <Agnir n={ATF.length} litur="#ffd9a0" ljos={0.12} f={(i, t, o) => { const [x, y, z] = ATF[i]; o.position.set(x + 0.03 * Math.sin(t * 0.8 + i), y + 0.03 * Math.cos(t * 0.6 + i), z); o.rotation.set(0.4 * Math.sin(t * 0.5 + i), i, t * 0.1); o.scale.setScalar(0.19 + (v && T.current > 5 ? 0.03 : 0)) }}><primitive object={bf.einkirningur} attach="geometry" /></Agnir>
    {v && <Agnir n={26} litur="#f00018" ljos={0.45} f={(i, t, o) => { const T0 = T.current - bk(i); if (T0 < 0) return false; const u = Math.min(1, T0 / 5.2), e = gripin(i); LEID[i % 12].getPoint(u * 0.55, o.position); v3.set(e[0] + 0.08 * Math.sin(i * 3), e[1] + 0.08 * Math.cos(i * 5), e[2] + 0.1); o.position.lerp(v3, mjuk(0.55, 1, u)); o.rotation.set(t + i, i, t * 0.7); const s0 = 1 - mjuk(5.6, 8.4, T0); if (s0 < 0.02) return false; o.scale.setScalar(0.135 * s0 * Math.min(1, T0 * 3)) }}><primitive object={s.bakt} attach="geometry" /></Agnir>}
    {v && <Agnir n={60} litur="#ffe08a" ljos={1} f={(i, t, o) => { const T0 = T.current - 8 - slembi(i) * 4; if (T0 < 0) return false; const u = (T0 * 0.16) % 1, b = BU[i % BU.length]; if (u < 0.45) o.position.set(lerp(b[0], 0.75, mjuk(0, 0.45, u)), lerp(b[1], 0, mjuk(0, 0.45, u)), 0.26); else { const q = (u - 0.45) / 0.55; v3.set(lerp(0.9, 4.2, q), 0.1 + 0.2 * mjuk(0, 0.6, q) + (slembi(i, 2) - 0.5) * 0.2, 0.1); o.position.copy(v3) } o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><torusKnotGeometry args={[0.032, 0.011, 24, 6, 2, 3]} /></Agnir>}
    {nofn && <><Merki position={[-2.7, 0.7, 0.1]} hlid={-46} texti="Aðlægar sogæðar" flokkur="lina" /><Merki position={[3.1, 0.3, 0.1]} hlid={36} texti="Frálæg sogæð" flokkur="lina" /><Merki position={[0.4, 1.95, -0.1]} hlid={90} texti="Hylki úr bandvef" flokkur="lina" /><Merki position={[0.63, 1.03, 0.25]} hlid={116} texti="B-frumur" flokkur="lina" /><Merki position={[-0.2, -0.92, 0.1]} hlid={190} texti="T-frumur" flokkur="lina" /><Merki position={[ATF[4][0], ATF[4][1], 0.35]} hlid={130} texti={v && T.current >= 0 ? 'Stóræta étur bakteríur' : 'Stóræta'} flokkur="lina" /></>}
  </group>
}

/* ---------- Hóstarkirtill: 2% standast prófið ---------- */
export function Skolinn({ lota }: { lota: number }) {
  const l = useNet('likami'), s = useNet('sjuk'), T = useTimi(lota), gl = useGler('#ffc0a8', 0.9), geo = useMemo(() => { const g = l.hostarkirtill.clone(); g.translate(0, -4.44, -0.5); g.scale(8.4, 8.4, 8.4); return g }, [l]), aed = useGler('#ff6a6a', 0.8), LK = useMemo(() => [new THREE.Color('#8fb4ff'), new THREE.Color('#7a7484'), new THREE.Color('#ffd84a')], [])
  const inn = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-3.8, -3.4, -0.6], [-2.4, -2.9, -0.4], [-1.2, -2, 0]].map((p) => new THREE.Vector3(...(p as P3)))), 40, 0.32, 20), []), ut = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.1, 1.6, 0], [2.2, 2.4, 0], [4.2, 2.8, 0]].map((p) => new THREE.Vector3(...(p as P3)))), 40, 0.32, 20), [])
  const st = useMemo(() => Array.from({ length: 100 }, (_, i) => { const y = -2.3 + slembi(i, 1) * 4.6, h = i % 2 ? 1 : -1, b = 0.45 + 0.75 * (1 - Math.abs(y) / 3); return new THREE.Vector3(h * (0.18 + slembi(i, 2) * b), y, (slembi(i, 3) - 0.5) * 0.9 + y * -0.2) }), []), a = useMemo(() => new THREE.Vector3(), [])
  const F = lota === 0 ? 0 : 1, valin = (i: number) => i === 23 || i === 64
  return <group position={[0.9, 0.35, 0]}>
    <mesh geometry={geo} material={gl} renderOrder={5} raycast={() => null} /><mesh geometry={inn} material={aed} renderOrder={4} raycast={() => null} /><mesh geometry={ut} material={aed} renderOrder={4} raycast={() => null} />
    <Agnir n={100} litur="#fff" lita={(i, c) => { const p = F ? mjuk(3.6, 5, T.current - slembi(i, 5)) : 0; c.copy(LK[0]).lerp(LK[valin(i) ? 2 : 1], p) }} f={(i, t, o) => {
      if (!F) return false
      const t0 = T.current - slembi(i, 4) * 1.4, u = mjuk(0, 2.4, t0), q = st[i]; if (t0 < 0) return false
      a.set(-3.8 + 2.6 * Math.min(1, u * 1.6), -3.4 + 1.4 * Math.min(1, u * 1.6), -0.3); o.position.copy(a).lerp(q, mjuk(0.5, 1, u)); o.position.x += 0.04 * Math.sin(t * 2 + i); o.position.y += 0.04 * Math.cos(t * 1.7 + i); o.rotation.set(i, t * 0.4 + i, 0)
      if (valin(i)) { const w = mjuk(6.4, 9.4, T.current - (i === 64 ? 0.9 : 0)); a.set(lerp(q.x, 4.2, w), lerp(q.y, 2.8, mjuk(0, 0.6, w)), 0); o.position.lerp(a, mjuk(0, 0.2, w)); o.scale.setScalar(0.17 + 0.09 * mjuk(4, 5, T.current)); return }
      const d = 1 - mjuk(5, 7.4, T.current - slembi(i, 6) * 1.2); if (d < 0.02) return false; o.scale.setScalar(0.17 * d)
    }}><primitive object={s.tfruma_sma} attach="geometry" /></Agnir>
    <Merki position={[-2.4, -2.9, 0]} hlid={-30} texti="Úr beinmerg" flokkur="lina" /><Merki position={[2.6, 2.55, 0.2]} hlid={40} texti="Út í blóðið" flokkur="lina" /><Merki position={[0.9, -1.7, 0.4]} hlid={70} texti="Hóstarkirtill" flokkur="lina" />
  </group>
}

/* ---------- Milta ---------- */
export type Miltaverk = 'syklar' | 'korn' | 'flogur'
const HNUTAR: P3[] = [[-1.35, 0.62, 0.45], [0.75, -0.42, 0.5], [0.02, -1.02, 0.45], [1.75, 0.62, 0.3]], MF: P3[] = [[-1.5, -0.95, 0.3], [0.3, 1.05, 0.3], [1.7, -0.75, 0.3], [-0.45, 0.85, 0.3]]
export function Milta({ hvad }: { hvad: Miltaverk }) {
  const g = useNet('eitill'), s = useNet('sjuk'), bf = useNet('blodfrumur'), T = useTimi(hvad), r = useVef({ a: '#a8303a', b: '#5e1420', tid: 3, hryf: 0.03, gljai: 0.7, tvihlida: true }), h = useVef({ a: '#e6dcef', b: '#a99ac6', tid: 6, hryf: 0.03, blodrur: 1, btid: 11 }), a = useVef({ a: '#e84a48', b: '#a01c24', tid: 6, hryf: 0.01 })
  useFrame(() => { h.emissiveIntensity += ((hvad === 'syklar' ? 0.22 : 0.02) - h.emissiveIntensity) * 0.05; r.emissiveIntensity += ((hvad === 'syklar' ? 0 : 0.12) - r.emissiveIntensity) * 0.05 })
  const aed = useMemo(() => new THREE.CatmullRomCurve3([[-3.4, 0.6, -0.15], [-2.6, 0.5, -0.15], [-1.5, 0.35, 0], [-0.5, 0.05, 0.05], [0.6, -0.05, 0], [1.6, 0.3, -0.05]].map((p) => new THREE.Vector3(...(p as P3)))), []), v = useMemo(() => new THREE.Vector3(), [])
  return <group position={[0.7, 0.45, 0]} scale={1.38} rotation={[0.1, -0.16, 0]}>
    <mesh geometry={g.milta_raud} material={r} raycast={() => null} /><mesh geometry={g.milta_hvit} material={h} raycast={() => null} /><mesh geometry={g.milta_slagaed} material={a} raycast={() => null} />
    <Agnir n={MF.length} litur="#ffd9a0" ljos={0.12} f={(i, t, o) => { o.position.set(MF[i][0], MF[i][1], MF[i][2] + 0.03 * Math.sin(t + i)); o.rotation.set(i, i * 2, 0.2 * Math.sin(t * 0.6 + i)); o.scale.setScalar(0.24) }}><primitive object={bf.einkirningur} attach="geometry" /></Agnir>
    <Agnir n={70} litur="#fff" lita={(i, c) => { c.set(hvad === 'korn' && i % 3 === 0 ? '#8a5a3a' : '#d8303a') }} f={(i, t, o) => {
      const u = (slembi(i) + t * 0.045) % 1, k = 0.35 + 0.6 * slembi(i, 1), g0 = hvad === 'korn' && i % 3 === 0; aed.getPoint(Math.min(k, u * 1.6), o.position); const w = mjuk(k / 1.6, 1, u); v.set(o.position.x + (slembi(i, 2) - 0.5) * 2.2, (slembi(i, 3) > 0.5 ? 1 : -1) * (0.8 + slembi(i, 4) * 0.8), 0.3 + slembi(i, 5) * 0.12)
      if (g0) { const m = MF[i % MF.length]; v.set(m[0] + 0.1 * Math.sin(i), m[1] + 0.1 * Math.cos(i), 0.45) } o.position.lerp(v, w); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar((g0 ? 0.095 * (1 - mjuk(0.9, 1, u)) : 0.085 * Math.min(1, (1 - u) * 8)) * Math.min(1, u * 14)); if (w > 0 && w < 0.5) o.position.z = Math.max(o.position.z, 0.62 * Math.sin(w * Math.PI))
    }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {hvad === 'syklar' && <Agnir n={24} litur="#6be06b" ljos={0.35} f={(i, t, o) => { const u = (slembi(i) + T.current * 0.07) % 1, q = HNUTAR[i % 4]; aed.getPoint(Math.min(0.9, u * 1.4) * (0.4 + 0.5 * slembi(i, 1)), o.position); v.set(q[0] + (slembi(i, 2) - 0.5) * 0.5, q[1] + (slembi(i, 3) - 0.5) * 0.5, q[2] + 0.12); o.position.lerp(v, mjuk(0.35, 0.7, u)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.075 * Math.min(1, u * 12) * (1 - mjuk(0.86, 0.98, u))) }}><primitive object={s.bakt} attach="geometry" /></Agnir>}
    {hvad === 'flogur' && <Agnir n={130} litur="#ffe6a0" ljos={0.5} f={(i, t, o) => { if (T.current < slembi(i, 4) * 5) return false; const x = -2.1 + slembi(i, 1) * 4.2, y = (slembi(i, 5) > 0.5 ? 1 : -1) * (0.75 + slembi(i, 2) * 0.85); o.position.set(x, y, 0.2 + 0.1 * slembi(i, 3) + 0.03 * Math.sin(t + i)); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.055 * mjuk(0, 0.8, T.current - slembi(i, 4) * 5)) }}><primitive object={bf.flaga} attach="geometry" /></Agnir>}
    <Merki position={[2.6, 0.2, -0.1]} hlid={26} texti="Slagæð" flokkur="lina" /><Merki position={[0.75, -0.42, 0.55]} hlid={170} texti="Hvít kvika" flokkur={hvad === 'syklar' ? 'lina' : 'lina daufur'} /><Merki position={[2.05, 1.25, 0.2]} hlid={36} texti="Rauð kvika" flokkur={hvad === 'syklar' ? 'lina daufur' : 'lina'} />{hvad === 'korn' && <Merki position={[MF[1][0], MF[1][1] + 0.1, 0.4]} hlid={-110} texti="Stóræta étur gömul blóðkorn" flokkur="lina fremst" />}
  </group>
}
