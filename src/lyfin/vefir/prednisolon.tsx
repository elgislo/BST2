import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import Asasena, { nullstilla } from '../../hormon/Asar'
import { type P2, type P3, lerp } from './sameiginlegt/grunnur'

/* ---------- Liður með gigt, skorinn langsum ---------- */
const LBN = 64, LPN = 40
/** Hálfur hólkur um x-ásinn með þykkan vegg og skurðflötum að framan. Bólginn (r0) er grunnlögunin en rólegur (r1) er formhvarf. */
function lidhjupur(r0: (s: number) => P2, r1: (s: number) => P2) {
  const bua = (r: (s: number) => P2) => {
    const p: number[] = [], pt = (s: number, k: 0 | 1, a: number) => { const x = (s - 0.5) * 3.9, q = r(s)[k]; p.push(x, Math.cos(a) * q, -Math.sin(a) * q) }
    for (const k of [0, 1] as const) for (let j = 0; j <= LPN; j++) for (let i = 0; i <= LBN; i++) pt(i / LBN, k, (j / LPN) * Math.PI)
    for (const a of [0, Math.PI]) for (const k of [0, 1] as const) for (let i = 0; i <= LBN; i++) pt(i / LBN, k, a)
    return p
  }
  const ix: number[] = [], w = LBN + 1, m = w * (LPN + 1), net = (o: number, n: number, sn: boolean) => { for (let j = 0; j < n; j++) for (let i = 0; i < LBN; i++) { const a = o + j * w + i, b = a + 1, c = a + w, d = c + 1; if (sn) ix.push(a, c, b, b, c, d); else ix.push(a, b, c, b, d, c) } }
  net(0, LPN, false); net(m, LPN, true); net(2 * m, 1, false); net(2 * m + 2 * w, 1, true)
  const gera = (r: (s: number) => P2) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bua(r), 3)); g.setIndex(ix); g.computeVertexNormals(); return g }
  const g = gera(r0), h = gera(r1); g.morphAttributes.position = [h.attributes.position]; g.morphAttributes.normal = [h.attributes.normal]; return g
}
const LBOGI = (s: number) => Math.sin(Math.PI * s) ** 0.8, LYT0 = (s: number) => 1.32 + 1.42 * LBOGI(s), LYT1 = (s: number) => 1.32 + 0.78 * LBOGI(s)
const LTH0 = (s: number) => 0.05 + (0.62 + 0.1 * Math.sin(s * 34) + 0.05 * Math.sin(s * 71)) * LBOGI(s) ** 0.7, LTH1 = (s: number) => 0.05 + (0.15 + 0.02 * Math.sin(s * 34)) * LBOGI(s) ** 0.7
const LAED = Array.from({ length: 14 }, (_, i) => ({ s: 0.2 + ((i % 7) / 6) * 0.6, e: i < 7 ? 1 : -1 }))
/** Hægri og vinstri beinendi: hálfur snúningsbolur um x-ás. */
const LV: P2[] = [[0.92, -7], [0.92, -4.2], [1, -3], [1.24, -2.1], [1.44, -1.4], [1.36, -0.85], [0.98, -0.42], [0.5, -0.25], [0, -0.2]], LH: P2[] = [[0, 0.24], [0.5, 0.18], [0.98, 0], [1.34, -0.12], [1.42, 0.3], [1.36, 1], [1.12, 2], [0.9, 3], [0.82, 4.2], [0.82, 7]]
function Beinendi({ pk, brjosk }: { pk: P2[]; brjosk: P2[] }) {
  const e = useVef({ a: '#efe2c4', b: '#b79a6c', tid: 2, hryf: 0.015, gljai: 0.3, tvihlida: true }), eb = useVef({ a: '#cfe6f2', b: '#7fa8c4', tid: 1.6, hryf: 0.006, gljai: 0.8, tvihlida: true })
  const f = useMemo(() => { const lina = (q: P2[]) => new THREE.CatmullRomCurve3(q.map(([r, x]) => new THREE.Vector3(r, x, 0)), false, 'centripetal').getPoints(80).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y)), p = lina(pk), h = Math.sign(pk[pk.length - 1][1] + pk[0][1]), q = lina(brjosk), sk = h < 0 ? [...p, new THREE.Vector2(0, -7)] : [...p, new THREE.Vector2(0, 7)]
    const flot = (r: THREE.Vector2[]) => new THREE.ShapeGeometry(new THREE.Shape(r)), t = h < 0 ? 0.13 : -0.13, ut = q.map((v) => new THREE.Vector2(v.x, v.y + t)), br = [...q, ...ut.reverse()]
    return { g: new THREE.LatheGeometry(p, 64, Math.PI / 2, Math.PI), s: flot(sk), b: new THREE.LatheGeometry([...br, br[0]], 64, Math.PI / 2, Math.PI), bs: flot(br) } }, [pk, brjosk])
  const holur = useMemo(() => { const u: P3[] = [], h = Math.sign(pk[0][1] + pk[pk.length - 1][1]); for (let i = 0; i < 320; i++) { const x = h * (0.55 + slembi(i, 31) * 3.6), r = (slembi(i, 32) - 0.5) * 2 * (Math.abs(x) < 2 ? 1.02 : 0.62); u.push([x, r, 0.03 + slembi(i, 33) * 0.045]) } return u }, [pk])
  return <><group rotation={[0, 0, -Math.PI / 2]}>
    <mesh geometry={f.g} material={e} raycast={() => null} /><mesh geometry={f.b} material={eb} raycast={() => null} />
    {[0, Math.PI].map((a) => <group key={a} rotation={[0, a, 0]}><mesh geometry={f.s} material={e} raycast={() => null} /><mesh geometry={f.bs} material={eb} position={[0, 0, 0.004 * (a ? -1 : 1)]} raycast={() => null} /></group>)}</group>
    <Agnir n={320} litur="#9c5c48" ljos={0.05} f={(i, _t, o) => { o.position.set(holur[i][0], holur[i][1], 0.005); o.rotation.z = slembi(i, 34) * 3; o.scale.set(holur[i][2] * 1.5, holur[i][2], 0.02) }}><sphereGeometry args={[1, 14, 10]} /></Agnir></>
}
const LBV: P2[] = [[1.4, -1.05], [1.3, -0.75], [0.98, -0.42], [0.5, -0.25], [0, -0.2]], LBH: P2[] = [[0, 0.24], [0.5, 0.18], [0.98, 0], [1.34, -0.12]]
/** Liðhimnan er þykk og full af hvítum blóðkornum. Með stera hjaðnar bólgan. */
export function Lidur({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.75), eu = useVef({ a: '#d8c2b0', b: '#8d6f62', tid: 2.4, hryf: 0.03, gljai: 0.3, tvihlida: true }), es = useVef({ a: '#e8645a', b: '#8c2230', tid: 3, hryf: 0.04, gljai: 0.6, tvihlida: true }), mu = useRef<THREE.Mesh>(null), ms = useRef<THREE.Mesh>(null)
  const g = useMemo(() => ({ u: lidhjupur((s) => [LYT0(s) + 0.16, LYT0(s)], (s) => [LYT1(s) + 0.16, LYT1(s)]), s: lidhjupur((s) => [LYT0(s) - 0.005, LYT0(s) - LTH0(s)], (s) => [LYT1(s) - 0.005, LYT1(s) - LTH1(s)]) }), [])
  useFrame(() => { for (const m of [mu.current, ms.current]) if (m?.morphTargetInfluences) m.morphTargetInfluences[0] = L.current; es.color.copy(lit.a).lerp(lit.b, L.current) })
  const lit = useMemo(() => ({ a: new THREE.Color('#e4574f'), b: new THREE.Color('#eaa99c') }), [])
  const R = (s: number, k: number) => lerp(LYT0(s), LYT1(s), L.current) - lerp(LTH0(s), LTH1(s), L.current) * k
  return <group position={[0.75, 0.1, 0]} scale={1.02}>
    <Beinendi pk={LV} brjosk={LBV} /><Beinendi pk={LH} brjosk={LBH} />
    <mesh ref={mu} args={[g.u, eu]} raycast={() => null} /><mesh ref={ms} args={[g.s, es]} raycast={() => null} />
    <Agnir n={14} litur="#c01f2c" ljos={0.2} f={(i, t, o) => { const { s, e } = LAED[i], q = lerp(1, 0.55, L.current) * (1 + 0.05 * Math.sin(t * 4 + i)); o.position.set((s - 0.5) * 3.9, e * R(s, 0.45), 0.02); o.scale.set(q, q, 0.5) }}><torusGeometry args={[0.1, 0.035, 14, 28]} /></Agnir>
    {/* Hvít blóðkorn fara úr æðum liðhimnunnar inn í liðvökvann */}
    <Agnir n={56} litur="#e6dcff" ljos={0.16} f={(i, t, o) => { if (slembi(i, 41) < L.current * 0.86) return false; const u = (slembi(i) + t * 0.045) % 1, { s, e } = LAED[i % 14], v = mjuk(0.1, 0.75, u), s1 = 0.34 + 0.32 * slembi(i, 42), rr = lerp(R(s, 0.45), lerp(R(s1, 1), 1.5, 0.15 + 0.7 * slembi(i, 43)), v), q = 0.115 * Math.min(1, u * 9, (1 - u) * 7); o.position.set((lerp(s, s1, v) - 0.5) * 3.9 + 0.05 * Math.sin(t + i), e * rr + 0.04 * Math.cos(t * 1.3 + i), 0.08 + slembi(i, 44) * 0.18); o.rotation.z = t * 0.4 + i; o.scale.set(q * (1.1 + 0.18 * Math.sin(t * 2.4 + i)), q, q) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={56} litur="#6a4aa8" ljos={0.12} f={(i, t, o) => { if (slembi(i, 41) < L.current * 0.86) return false; const u = (slembi(i) + t * 0.045) % 1, { s, e } = LAED[i % 14], v = mjuk(0.1, 0.75, u), s1 = 0.34 + 0.32 * slembi(i, 42), rr = lerp(R(s, 0.45), lerp(R(s1, 1), 1.5, 0.15 + 0.7 * slembi(i, 43)), v), q = 0.062 * Math.min(1, u * 9, (1 - u) * 7); o.position.set((lerp(s, s1, v) - 0.5) * 3.9 + 0.05 * Math.sin(t + i), e * rr + 0.04 * Math.cos(t * 1.3 + i), 0.17 + slembi(i, 44) * 0.18); o.scale.set(q * 1.2, q, q) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    <Agnir n={90} litur="#ffb45a" ljos={0.8} r={0.036} f={(i, t, o) => { if (slembi(i, 51) < L.current * 0.93) return false; const u = (slembi(i, 52) + t * 0.09) % 1, s = 0.22 + 0.56 * slembi(i, 53), e = i % 2 ? 1 : -1; o.position.set((s - 0.5) * 3.9 + 0.2 * Math.sin(t + i), e * lerp(R(s, 0.8), 1.5, u), 0.2 + slembi(i, 54) * 0.25); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Agnir n={40} litur="#d6a8ff" ljos={0.85} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false; const u = (slembi(i, 61) + t * 0.06) % 1, { s, e } = LAED[i % 14]; o.position.set((s - 0.5) * 3.9 + (slembi(i, 62) - 0.5) * 0.5 * u, e * (R(s, 0.45) + (slembi(i, 63) - 0.6) * 0.5 * u), 0.14); o.rotation.z = i + t * 0.5; o.scale.setScalar(k * Math.min(1, u * 8, (1 - u) * 5)) }}><capsuleGeometry args={[0.035, 0.07, 6, 12]} /></Agnir>
    <Merki position={[0.45, lyf ? 2.02 : 2.35, 0.3]} hlid={55} texti={lyf ? 'Liðhimnan hjaðnar' : 'Liðhimnan er bólgin'} flokkur="lina fremst" />
    <Merki position={[-0.55, -1.75, 0.35]} hlid={-130} texti={lyf ? 'Fá hvít blóðkorn' : 'Hvít blóðkorn'} flokkur="lina" /><Merki position={[0.02, 0, 0.3]} hlid={40} texti="Brjósk" flokkur="lina daufur" /><Merki position={[3.1, 0, 0.3]} texti="Bein" flokkur="daufur" />
  </group>
}
/* ---------- Kortisólásinn þegar steri kemur utan frá ---------- */
export function Nyrnahetta({ lyf }: { lyf: boolean }) { useMemo(() => nullstilla(), []); return <group scale={0.86} position={[0.6, 0.15, 0]}><Asasena as="kortisol" inngrip={lyf ? 'pilla' : 'edlilegt'} />{lyf && <Merki position={[-3.6, -2.9, 0.4]} texti="Prednisólón" flokkur="fremst" />}</group> }
