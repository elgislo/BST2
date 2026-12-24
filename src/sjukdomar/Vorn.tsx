import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import LYF from '../data/lyf.json'
import { Aedabutur } from '../hormon/Ahrif'
import { useProtein } from '../melting/EnsimSenur'
import { Agnir, Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { gull, Helix, useMjukt, useNet, useTimi, useVef, type P3 } from './Senur'

const lerp = THREE.MathUtils.lerp, YY = new THREE.Vector3(0, 1, 0)
const GN = gull(26)
/** SARS-CoV-2: hjúpur með 26 gaddapróteinum. Gaddarnir eru raunveruleg bygging (6VSB). */
function Kov({ motefni = false, k = 1 }: { motefni?: boolean; k?: number }) {
  const g = useNet('sjuk'), l = useNet('lyf'), mot = useProtein('motefni'), hj = useVef({ a: '#8f9fb8', b: '#4f5a7a', tid: 7, hryf: 0.02, gljai: 0.4 }), M = useMjukt(motefni ? 1 : 0, 1.6)
  return <group scale={k}><mesh geometry={g.kov_hjupur} material={hj} raycast={() => null} />
    <Agnir n={26} litur="#e8484a" ljos={0.12} f={(i, _t, o) => { o.position.copy(GN[i]).multiplyScalar(0.99); o.quaternion.setFromUnitVectors(YY, GN[i]); o.scale.setScalar(0.04) }}><primitive object={l.gaddur_smar} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#7fd0ff" ljos={0.2} f={(i, t, o) => { const m = Math.min(1, Math.max(0, M.current * 1.8 - slembi(i) * 0.8)); if (m < 0.02) return false; o.position.copy(GN[i]).multiplyScalar(lerp(3, 1.62, mjuk(0, 1, m))); o.quaternion.setFromUnitVectors(YY, GN[i]); o.rotateY(i + (1 - m) * t); o.scale.setScalar(0.055 * m) }}><primitive object={mot} attach="geometry" /></Agnir>
  </group>
}
export function Veiran({ bolusett }: { bolusett: boolean }) {
  const r = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (r.current) { r.current.rotation.y += dt * 0.12; r.current.rotation.x = 0.15 } })
  return <group position={[0.7, 0.1, 0]}><group ref={r}><Kov motefni={bolusett} k={1.9} /></group>
    <Merki position={[1.25, 1.75, 1.2]} hlid={90} texti={bolusett ? 'Mótefni á gaddapróteini' : 'Gaddaprótein'} flokkur={`lina ${bolusett ? 'fremst' : ''}`} /><Merki position={[-0.9, -1.35, 1.2]} hlid={-110} texti="Fituhjúpur með RNA innan í" flokkur="lina" /></group>
}
/** Gaddapróteinið og ACE2 í réttum hlutföllum, sett saman eftir 6VSB og 6M17. */
export function Tenging({ bolusett }: { bolusett: boolean }) {
  const l = useNet('lyf'), mot = useProtein('motefni'), G = LYF.gaddur, r = useRef<THREE.Group>(null), T = useTimi(bolusett), a = useVef({ a: '#4fb89a', b: '#23705e', tid: 0.9, hryf: 0.08 }), b = useVef({ a: '#e8605a', b: '#8a2430', tid: 0.9, hryf: 0.08 }), c = useVef({ a: '#7fc8ff', b: '#3a78c0', tid: 0.9, hryf: 0.08 }), m = useRef<THREE.Mesh>(null)
  const q = useMemo(() => { const R = G.R, k = new THREE.Matrix4().set(R[0][0], R[0][1], R[0][2], 0, R[1][0], R[1][1], R[1][2], 0, R[2][0], R[2][1], R[2][2], 0, 0, 0, 0, 1); return new THREE.Quaternion().setFromRotationMatrix(k) }, [G])
  useFrame(({ clock }) => { const t = clock.elapsedTime, d = bolusett ? 3.2 : lerp(5, 0, mjuk(0.3, 2.6, T.current)); if (r.current) { r.current.position.set(G.t[0] + d * 0.3, G.t[1] + d + 0.12 * Math.sin(t) * (d > 0.1 ? 1 : 0.25), G.t[2]) } if (m.current) { m.current.visible = bolusett; m.current.position.set(lerp(9, 1.4, mjuk(0, 1.8, T.current)), 10.4, 1.4); m.current.rotation.set(0, 0.6, 2.2) } })
  return <group scale={0.36} position={[0.9, -2.9, 0]}>
    <mesh geometry={l.ace2} material={a} raycast={() => null} />
    <group ref={r} position={G.t as P3}><group quaternion={q}><mesh geometry={l.gaddur} material={b} raycast={() => null} /></group></group>
    <mesh ref={m} geometry={mot} material={c} scale={1.1} visible={false} raycast={() => null} />
    {/* Frumuhimnan sem ACE2 situr í */}
    <Agnir n={520} litur="#d8a878" ljos={0.05} f={(i, t, o) => { const k = i % 260, x = (k % 26) - 12.5, z = Math.floor(k / 26) - 5; if (Math.hypot(x, z - 0) < 1.3) return false; o.position.set(x + (Math.floor(k / 26) % 2) * 0.5, i < 260 ? -0.35 : -2.25, z + 0.06 * Math.sin(t + i)) }}><sphereGeometry args={[0.52, 14, 10]} /></Agnir>
    <Merki position={[1.2, 4.2, 1]} hlid={90} texti="ACE2 á lungnafrumu" flokkur="lina" /><Merki position={[-2.6, 14.6, 5]} hlid={-70} texti="Gaddaprótein veirunnar" flokkur="lina" />
    {bolusett && <Merki position={[3.6, 11.6, 1.5]} hlid={70} texti="Mótefni fyrir bindistaðnum" flokkur="lina fremst" />}<Merki position={[8, 0.9, 3]} texti="Frumuhimna" flokkur="daufur" />
  </group>
}
const MID: P3 = [2.1, -0.7, 0], F = 0.7
/** Veiran rennur saman við frumuna (skref 0) eða fjölgar sér inni í henni (skref 1). */
export function Innras({ skref, bolusett }: { skref: 0 | 1; bolusett: boolean }) {
  const g = useNet('sjuk'), h = useVef({ a: '#d8927f', b: '#94504a', tid: 1.4, hryf: 0.03, gljai: 0.4, tvihlida: true }), kj = useVef({ a: '#7a68c8', b: '#43357f', tid: 2.4, hryf: 0.02, tvihlida: true }), v = useRef<THREE.Group>(null), T = useTimi(`${skref}${bolusett}`), u = useRef(0)
  useFrame(({ clock }) => {
    const t = T.current % 9, e = clock.elapsedTime
    if (v.current) { const s = bolusett ? 0 : mjuk(2.6, 4.6, t), n = bolusett ? 0.45 + 0.05 * Math.sin(e) : mjuk(0, 2.4, t); v.current.position.set(lerp(-2.6, -0.52, n) + s * 0.35, lerp(3.2, 1.75, n) - s * 0.3, 0.3); v.current.scale.setScalar(0.62 * (1 - s) + 0.001); v.current.rotation.set(e * 0.15, e * 0.2, 0); v.current.visible = skref === 0 }
    u.current = skref === 0 && !bolusett ? mjuk(2.8, 6.4, t) : 0
  })
  const rna = (k: number, dx: number, dy: number) => (w: number, o: THREE.Vector3) => { o.set(dx + w * 1.9, dy + 0.16 * Math.sin(w * 8 + k), 0.45) }
  return <group>
    <group position={MID} scale={F}><mesh geometry={g.fruma_opin} material={h} raycast={() => null} /><mesh geometry={g.kjarni_opinn} material={kj} position={[1.6, -1.5, 0]} raycast={() => null} /></group>
    <group ref={v} position={[-2.6, 3.2, 0.3]}><Kov motefni={bolusett} /></group>
    {/* Viðtakar og TMPRSS2 á yfirborðinu */}
    <Agnir n={30} litur="#4fb89a" ljos={0.2} f={(i, _t, o) => { const a = 1.2 + (i / 30) * 4.6, r = 5.12 * F; o.position.set(MID[0] + Math.cos(a) * r, MID[1] + Math.sin(a) * r, 0.02); o.rotation.z = a - Math.PI / 2 }}><capsuleGeometry args={[0.055, 0.22, 6, 12]} /></Agnir>
    {skref === 0 && !bolusett && <Helix f={(w, o) => { const q = u.current; o.set(lerp(-0.35, 0.5, q) + w * 1.9 * Math.min(1, q * 1.6 + 0.02), lerp(1.55, 0.7, q) + 0.16 * Math.sin(w * 8) * q, 0.45) }} n={64} einn litir={['#ff5a6a', '#ff8a6a']} r={0.14} snun={36} k={0.05} syna={(w) => u.current > 0.02 && w < u.current * 1.4} />}
    {skref === 1 && <>
      {[[-0.4, 1.35], [0.9, 0.5], [-0.8, 0.1]].map(([x, y], i) => <Helix key={i} f={rna(i, x, y)} n={56} einn litir={['#ff5a6a', '#ff8a6a']} r={0.14} snun={36} k={0.045} syna={(w) => T.current > i * 1.4 && w < mjuk(i * 1.4, i * 1.4 + 1.8, T.current)} />)}
      <Agnir n={60} litur="#ffb46a" ljos={0.3} r={0.065} f={(i, t, o) => { if (T.current < 2) return false; const q = (slembi(i) + t * 0.1) % 1; o.position.set(-0.4 + slembi(i, 1) * 3 + q * 0.6, 1.5 - slembi(i, 2) * 1.8 - q * 0.5, 0.45); o.scale.setScalar(Math.min(1, q * 5, (1 - q) * 5)) }} />
      <Utgonguveirur T={T} /><Merki position={[0.6, 1.62, 0.5]} hlid={0} texti="Afrit af RNA veirunnar" flokkur="daufur" /><Merki position={[4.9, 0.9, 0.6]} texti="Nýjar veirur losna" />
    </>}
    <Merki position={[MID[0] + 3.2, MID[1] + 2.9, 0.1]} texti="Þekjufruma í lungum" /><Merki position={[MID[0] + 1.6 * F, MID[1] - 1.5 * F, 0.3]} texti="Kjarni" flokkur="daufur" />
    {skref === 0 && <Merki position={[MID[0] - 3.4, MID[1] + 1.1, 0.1]} hlid={-60} texti="ACE2" flokkur="lina" />}{bolusett && skref === 0 && <Merki position={[-1.6, 4, 0.5]} texti="Veiran kemst ekki að" flokkur="fremst" />}
  </group>
}
function Utgonguveirur({ T }: { T: React.RefObject<number> }) {
  const g = useNet('sjuk'), l = useNet('lyf'), N = 9
  const f = (i: number, t: number, o: THREE.Object3D) => { const u = (slembi(i, 4) + t * 0.07) % 1; if (T.current < 2.6 + u * 3) return false; const a = 0.35 + slembi(i, 5) * 1.5, r = lerp(1.5, 6, u); o.position.set(MID[0] + Math.cos(a) * r, MID[1] + Math.sin(a) * r, 0.35 + slembi(i, 6) * 0.3); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.3 * Math.min(1, u * 6, (1 - u) * 6)) }
  const o2 = useMemo(() => new THREE.Object3D(), [])
  return <><Agnir n={N} litur="#8f9fb8" ljos={0.05} f={f}><primitive object={g.kov_hjupur} attach="geometry" /></Agnir>
    <Agnir n={N * 26} litur="#e8484a" ljos={0.15} f={(i, t, o) => { o2.rotation.set(0, 0, 0); if (f(Math.floor(i / 26), t, o2) === false) return false; const n = GN[i % 26]; o.position.copy(n).multiplyScalar(o2.scale.x).applyQuaternion(o2.quaternion).add(o2.position); o.quaternion.setFromUnitVectors(YY, n).premultiply(o2.quaternion); o.scale.setScalar(0.04 * o2.scale.x) }}><primitive object={l.gaddur_smar} attach="geometry" /></Agnir></>
}

/* ---------- Ofnæmi ---------- */
function frjokorn() { const g = new THREE.IcosahedronGeometry(1, 14), p = g.attributes.position, v = new THREE.Vector3(), d = gull(46); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let m = -1; for (const q of d) m = Math.max(m, q.dot(v)); v.multiplyScalar(0.8 + 0.42 * mjuk(0.972, 1, m)); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }
const MS: P3 = [0.9, 0, 0], MK = 0.98, IGE = Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2 + 0.07)
const PLASMA: P3 = [-3.6, 2.9, 0]
/** Mastfruma. skref 0: næming við fyrstu snertingu. skref 1: önnur snerting og losun. */
export function Mastfruma({ skref }: { skref: 0 | 1 }) {
  const g = useNet('sjuk'), mot = useProtein('motefni'), fr = useMemo(frjokorn, []), T = useTimi(skref), h = useVef({ a: '#b48ad0', b: '#6f4a94', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), k = useVef({ a: '#5f4aa8', b: '#33246a', tid: 3, hryf: 0.02 }), p = useVef({ a: '#c878c8', b: '#7a3a86', tid: 2.4, hryf: 0.03 }), R = 2.72 * MK
  const korn = useMemo(() => Array.from({ length: 74 }, (_, i) => { const a = slembi(i) * 6.283, r = 1.15 + Math.sqrt(slembi(i, 1)) * 1.25; return [Math.cos(a) * r, Math.sin(a) * r, -0.05 - slembi(i, 2) * 0.5, a] as const }), [])
  const los = (i: number) => (skref === 1 ? mjuk(3 + slembi(i, 3) * 3.2, 4.2 + slembi(i, 3) * 3.2, T.current) : 0)
  return <group>
    <group position={MS} scale={MK}><mesh geometry={g.mast_opin} material={h} raycast={() => null} /><mesh geometry={g.mast_kjarni} material={k} scale={0.92} position={[0, 0, -0.35]} raycast={() => null} />
      <Agnir n={74} litur="#ffcf5a" ljos={0.22} r={0.17} f={(i, t, o) => { const q = korn[i], u = los(i), r = Math.hypot(q[0], q[1]), b = lerp(r, 2.62, u); o.position.set(Math.cos(q[3]) * b + 0.02 * Math.sin(t + i), Math.sin(q[3]) * b + 0.02 * Math.cos(t + i), q[2]); o.scale.setScalar(1 - mjuk(0.7, 1, u)) }} /></group>
    <Agnir n={22} litur="#7fd0ff" ljos={0.22} f={(i, t, o) => { const a = IGE[i], u = skref ? 1 : mjuk(3 + i * 0.17, 5.4 + i * 0.17, T.current); if (!skref && T.current < 3 + i * 0.17) return false; const x = MS[0] + Math.cos(a) * (R + 0.34), y = MS[1] + Math.sin(a) * (R + 0.34); o.position.set(lerp(PLASMA[0] + 0.7, x, u), lerp(PLASMA[1] - 0.3, y, u) + Math.sin(u * 3.14) * 0.5, 0.05); o.rotation.set(0, 0, a - Math.PI / 2 + (1 - u) * (4 + 0.2 * t)); o.scale.setScalar(0.095) }}><primitive object={mot} attach="geometry" /></Agnir>
    {/* Ofnæmisvakinn tengir saman tvö IgE */}
    <Agnir n={11} litur="#f0b030" ljos={0.12} f={(i, t, o) => { if (skref) { const a = (IGE[i * 2] + IGE[(i * 2 + 1) % 22]) / 2, u = mjuk(0.3 + slembi(i, 7) * 1.4, 2 + slembi(i, 7) * 1.4, T.current), r = lerp(7.5, R + 0.98, u); o.position.set(MS[0] + Math.cos(a) * r, MS[1] + Math.sin(a) * r, 0.1); o.rotation.set(t * 0.3 * (1 - u) + i, i, 0); o.scale.setScalar(0.26) } else { const u = mjuk(i * 0.18, 2.4 + i * 0.18, T.current); if (i > 6) return false; o.position.set(lerp(-3 + i * 0.4, PLASMA[0] + (i - 3) * 0.33, u), lerp(-7, PLASMA[1] - 1.05 + Math.sin(i * 1.9) * 0.18, u), 0.3); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.22) } }}><primitive object={fr} attach="geometry" /></Agnir>
    {skref === 0 && <><group position={PLASMA} scale={0.72}><mesh geometry={g.tfruma} material={p} raycast={() => null} /></group><Merki position={[PLASMA[0] + 0.2, PLASMA[1] + 1.05, 0]} texti="B-fruma verður plasmafruma" /><Merki position={[PLASMA[0], PLASMA[1] - 1.6, 0.3]} texti="Ofnæmisvaki" flokkur="daufur" /></>}
    {skref === 1 && <Agnir n={190} litur="#ff8a5c" ljos={0.8} r={0.05} f={(i, t, o) => { const s = i % 74, q = korn[s], t0 = 4.1 + slembi(s, 3) * 3.2; if (T.current < t0) return false; const u = ((T.current - t0) * 0.16 + slembi(i, 8) * 0.4) % 1, a = q[3] + (slembi(i, 9) - 0.5) * 0.7, r = lerp(2.6, 5.8, u); o.position.set(MS[0] + Math.cos(a) * r, MS[1] + Math.sin(a) * r, 0.1 + (slembi(i, 6) - 0.5) + 0.1 * Math.sin(t + i)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />}
    <Merki position={[MS[0], MS[1], 0.8]} texti="Mastfruma" /><Merki position={[MS[0] + 1.55, MS[1] - 1.1, 0.2]} hlid={120} texti="Blöðrur með histamíni" flokkur="lina" /><Merki position={[MS[0] + 1.6, MS[1] + 2.75, 0.2]} hlid={70} texti="IgE-mótefni" flokkur="lina" />
    {skref === 1 && <><Merki position={[MS[0] - 2.4, MS[1] + 2.7, 0.3]} hlid={-50} texti="Vaki tengir tvö IgE" flokkur="lina fremst" /><Merki position={[MS[0] - 4, MS[1] - 1.8, 0.3]} texti="Histamín" /></>}
  </group>
}
/** Hringflötur sem breytir lögun: milli innri og ytri radíuss, með vegg inn á við. */
class Hringur {
  geo = new THREE.BufferGeometry(); n = 128; p = new Float32Array((this.n + 1) * 4 * 3)
  constructor() { const x: number[] = [], n = this.n + 1; for (let i = 0; i < this.n; i++) for (let j = 0; j < 3; j++) { const a = j * n + i, b = a + n; x.push(a, b, a + 1, b, b + 1, a + 1) } this.geo.setIndex(x); this.geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3)) }
  set(inn: (a: number) => number, ut: (a: number) => number, z: number, d: number) { const n = this.n + 1; for (let i = 0; i < n; i++) { const a = (i / this.n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = [ut(a), inn(a) + 0.05, inn(a), inn(a) * 0.98], zz = [z, z, z - 0.06, z - d]; for (let j = 0; j < 4; j++) { const k = (j * n + i) * 3; this.p[k] = c * r[j]; this.p[k + 1] = s * r[j]; this.p[k + 2] = zz[j] } } this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals() }
}
export type Astig = 'hvild' | 'vidbragd' | 'lost' | 'lyf'
const AG: Record<Astig, { op: number; slim: number; aed: number; leki: number; his: number }> = { hvild: { op: 1, slim: 0, aed: 1, leki: 0, his: 0 }, vidbragd: { op: 0.55, slim: 0.6, aed: 1.45, leki: 0.55, his: 0.5 }, lost: { op: 0.24, slim: 1, aed: 1.9, leki: 1, his: 1 }, lyf: { op: 0.85, slim: 0.5, aed: 1.12, leki: 0.25, his: 0.4 } }
/** Æð og berklingur í þversniði bregðast við histamíni. */
export function Vidbragd({ stig }: { stig: Astig }) {
  const A = AG[stig], op = useMjukt(A.op, 0.8), sl = useMjukt(A.slim, 0.7), ae = useMjukt(A.aed, 0.8), le = useMjukt(A.leki, 0.9), hi = useMjukt(A.his, 0.9), aed = useRef<THREE.Group>(null)
  const v = useMemo(() => [new Hringur(), new Hringur(), new Hringur()], []), ef = [useVef({ a: '#c8504a', b: '#7f2830', tid: 3, hryf: 0.03, tvihlida: true }), useVef({ a: '#f0a08e', b: '#c86a66', tid: 3.4, hryf: 0.02, gljai: 0.7, tvihlida: true })], C: P3 = [2.5, 1.1, 0]
  const mst = useVef({ a: '#b48ad0', b: '#6f4a94', tid: 2, hryf: 0.05 }), g = useNet('sjuk')
  useEffect(() => () => v.forEach((x) => x.geo.dispose()), [v])
  useFrame(() => {
    const o = op.current, f = (1 - o) * 0.3, inn = (a: number) => 1.75 * (0.22 + 0.78 * o) * (1 + (0.05 + f) * Math.cos(a * 9 + 0.4) * 0.6), th = 0.42, vi = (a: number) => inn(a) * 0.55 + (1.75 * (0.22 + 0.78 * o)) * 0.45 + th, vu = () => 2.45 - 0.22 * (1 - o)
    v[0].set(vi, vu, 0, 1.6); v[1].set(inn, (a) => vi(a) + 0.02, 0.03, 1.6); v[2].set((a) => Math.max(0.03, inn(a) * (1 - 0.42 * sl.current * (0.75 + 0.25 * Math.sin(a * 3 + 1)))), (a) => inn(a) + 0.01, 0.0, 1.4)
    aed.current?.scale.set(1, ae.current, ae.current)
  })
  return <group>
    <group position={C}>{v.map((x, i) => <mesh key={i} geometry={x.geo} {...(i < 2 ? { material: ef[i] } : {})} frustumCulled={false} raycast={() => null}>{i === 2 && <meshPhysicalMaterial color="#cfd87a" roughness={0.12} clearcoat={1} side={THREE.DoubleSide} />}</mesh>)}
      <Agnir n={60} litur="#bfe8ff" ljos={0.9} r={0.05} f={(i, t, o) => { if (slembi(i) > op.current ** 1.6) return false; const u = (slembi(i, 1) + t * 0.3) % 1, a = slembi(i, 2) * 6.28, r = Math.sqrt(slembi(i, 3)) * 1.2 * (0.2 + 0.7 * op.current); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 3 - u * 5); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} /></group>
    <group position={[0, -2.75, 0]}><group ref={aed}><Aedabutur y={0} r={0.6} l={14} korn={30} /></group></group>
    <Agnir n={120} litur="#f0c47a" ljos={0.35} r={0.06} f={(i, t, o) => { if (slembi(i) > le.current) return false; const u = (slembi(i, 1) + t * 0.12) % 1; o.position.set((slembi(i, 2) - 0.45) * 11, -2.75 + 0.6 * ae.current + u * 1.5, (slembi(i, 3) - 0.5) * 1.2 + 0.3); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 3)) }} />
    <mesh geometry={g.tfruma} material={mst} position={[-2.7, 0.9, 0]} scale={0.85} raycast={() => null} />
    <Agnir n={26} litur="#ffcf5a" ljos={0.2} r={0.12} f={(i, _t, o) => { const q = gull(26)[i]; o.position.set(-2.7 + q.x * 0.86, 0.9 + q.y * 0.86, q.z * 0.86); o.scale.setScalar(1 - 0.75 * hi.current * slembi(i)) }} />
    <Fljot leid={[[-1.9, 0.9, 0.3], [-0.9, 1.1, 0.5], [0, 1.1, 0.4]]} n={34} litur="#ff8a5c" r={0.05} ljos={0.8} dreif={0.35} hradi={0.2} magn={() => hi.current} /><Fljot leid={[[-2.7, 0, 0.3], [-2.5, -1, 0.5], [-2.2, -2, 0.4]]} n={34} litur="#ff8a5c" r={0.05} ljos={0.8} dreif={0.5} hradi={0.2} magn={() => hi.current} />
    <Merki position={[-2.7, 2, 0.4]} texti="Mastfruma" /><Merki position={[C[0], C[1] + 2.65, 0.2]} texti={stig === 'hvild' || stig === 'lyf' ? 'Berklingur opinn' : 'Berklingur þrengist'} /><Merki position={[3.6, -2.75, 0.9]} texti={stig === 'hvild' || stig === 'lyf' ? 'Æð' : 'Æð víkkar og lekur'} />
    {A.slim > 0.4 && stig !== 'lyf' && <Merki position={[C[0], C[1], 0.3]} texti="Slím" flokkur="daufur" />}{A.his > 0.2 && stig !== 'lyf' && <Merki position={[-1, 1.75, 0.5]} texti="Histamín" flokkur="daufur" />}
  </group>
}
