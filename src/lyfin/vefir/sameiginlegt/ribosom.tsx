import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import RIB from '../../../data/mork/ribosom.json'
import { useMjukt, useNet, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { type P3, Skurdur, lerp } from './grunnur'

/** Hnit úr byggingunni: lyfin, göngin, mRNA og færslan úr A-sæti í P-sæti. */
export const R = RIB as unknown as { dox: { a: [string, number, number, number][] }; azi: { a: [string, number, number, number][] }; gong: P3[]; a76: P3; trA: P3; trP: P3; ap: [number[], P3]; mr: P3[] }
export const KEDJA = ['#c9a0ff', '#ff9ab8', '#8fd8ff', '#ffd9a0'], TA = '#7fe08a', TP = '#3fb4cc', MR = '#ff6a5a'
const LOTA = 3.4, BIL = 0.36, miðja = (a: [string, number, number, number][]) => [1, 2, 3].map((k) => a.reduce((s, x) => s + (x[k] as number), 0) / a.length) as P3
export const DOX = miðja(R.dox.a), AZI = miðja(R.azi.a)
/** Leið keðjunnar: frá tRNA í P-sæti, út göngin og í lausa hnykla utan við ríbósómið. */
const LEID = (() => { const e = R.gong[R.gong.length - 1], p: P3[] = [R.a76, ...R.gong.slice(1)]; p.push([e[0] - 0.1, e[1] + 0.35, 0.05]); for (let i = 1; i < 17; i++) { const a = slembi(i, 1384) * 6.283, c = 2 * slembi(i, 1385) - 1, h = 1.05 * Math.cbrt(0.25 + 0.75 * slembi(i, 1386)), w = Math.sqrt(1 - c * c) * h; p.push([e[0] - 0.55 + Math.cos(a) * w, e[1] + 1.15 + c * h * 0.8, Math.sin(a) * w]) } return new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))) })()
const L = LEID.getLength()

/** Sameind úr ríbósóminu í eigin lit, í réttri stærð. */
export function Lyfagnir({ a, litur, f }: { a: [string, number, number, number][]; litur: string; f: () => { k: number; d: P3 } }) {
  return <Agnir n={a.length} litur={litur} ljos={0.5} r={0.105} f={(i, _t, o) => { const { k, d } = f(); if (k < 0.02) return false; o.position.set(a[i][1] + d[0], a[i][2] + d[1], a[i][3] + d[2]); o.scale.setScalar(k) }} />
}
/**
 * Ríbósóm úr bakteríu að störfum. stopp ræður hvar lyfið grípur inn í:
 * 'a' lokar A-sætinu svo tRNA hrekkur frá, 'gong' stíflar göngin svo keðjan kemst ekki lengra.
 */
export function Ribosom({ lyf, stopp, children }: { lyf: boolean; stopp: 'a' | 'gong'; children?: ReactNode }) {
  const g = useNet('mark-ribosom'), K = useMjukt(lyf ? 1 : 0, 0.8), s = useRef({ u: 0, n: 0, hopp: 0, t: 0 }), a = useRef<THREE.Group>(null), p = useRef<THREE.Group>(null), mr = useRef<THREE.Group>(null)
  const e = { st: useVef({ a: '#7d93c9', b: '#36457a', tid: 1.6, hryf: 0.05 }), li: useVef({ a: '#8f6a80', b: '#4a2e42', tid: 1.6, hryf: 0.05 }), ta: useVef({ a: TA, b: '#2f8a48', tid: 3, hryf: 0.03 }), tp: useVef({ a: TP, b: '#1b5f78', tid: 3, hryf: 0.03 }), mr: useVef({ a: MR, b: '#a02a24', tid: 3, hryf: 0.02 }) }
  const ap = useMemo(() => { const [m, t] = R.ap, M = new THREE.Matrix4().set(m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, 0, 0, 0, 1); return { q: new THREE.Quaternion().setFromRotationMatrix(M), t: new THREE.Vector3(...t) } }, []), q0 = useMemo(() => new THREE.Quaternion(), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), x = s.current; x.t += d
    const bid = lyf && x.u < 0.3
    if (bid) x.u = Math.max(0, x.u - d * 0.2); else { x.u += d / LOTA; if (x.u >= 1) { x.u -= 1; x.n++ } }
    // Með lyfi reynir tRNA aftur og aftur en kemst ekki alla leið
    x.hopp = lerp(x.hopp, bid ? 1 : 0, Math.min(1, d * 3))
    const w = (x.t * 0.42) % 1, reynir = w < 0.5 ? mjuk(0, 0.42, w) : 1 - mjuk(0.5, 0.95, w), inn = lerp(mjuk(0.02, 0.34, x.u), 0.8 * reynir, x.hopp * (1 - mjuk(0.25, 0.35, x.u))), fer = mjuk(0.56, 0.86, x.u), f = 1 - inn
    if (a.current) { a.current.position.set(ap.t.x * fer - 5.2 * f, ap.t.y * fer - 0.6 * f, ap.t.z * fer + 4.6 * f); a.current.quaternion.copy(q0).slerp(ap.q, fer); a.current.scale.setScalar(Math.min(1, 0.02 + inn * 3)) }
    if (p.current) { const b = mjuk(0.56, 0.95, x.u); p.current.position.set(6.5 * b, 0.6 * b, 3.4 * b); p.current.scale.setScalar(Math.max(0.001, 1 - mjuk(0.75, 1, b))) }
    if (mr.current) { const [q, r] = [R.mr[2], R.mr[5]], m = mjuk(0.56, 0.86, x.u) * (1 - mjuk(0.97, 1, x.u)); mr.current.position.set((q[0] - r[0]) * m, (q[1] - r[1]) * m, (q[2] - r[2]) * m) }
  })
  const nt = 34, stifla = stopp === 'gong' ? 3 : 0
  return <group>
    <mesh geometry={g.stor} material={e.st} raycast={() => null} /><Skurdur g={g.stor_flotur} litur="#b4c2ea" /><mesh geometry={g.litil} material={e.li} raycast={() => null} /><Skurdur g={g.litil_flotur} litur="#b797a9" />
    <group ref={a}><mesh geometry={g.trna_a} material={e.ta} raycast={() => null} /></group><group ref={p}><mesh geometry={g.trna_p} material={e.tp} raycast={() => null} /></group>
    <group ref={mr}><mesh geometry={g.mrna} material={e.mr} raycast={() => null} /><Agnir n={nt} litur={MR} ljos={0.12} f={(i, _t, o) => { const v = i < nt / 2, k = v ? i : i - nt / 2, [q, r] = v ? [R.mr[0], R.mr[1]] : [R.mr[9], R.mr[8]], dx = v ? 1 : -1; o.position.set(q[0] + (q[0] - r[0]) * 0.3 + dx * k * 0.33, q[1] + 0.18 * Math.sin(k * 0.8) + (v ? 0.02 : -0.03) * k * k * 0.3, q[2] + 0.2 * Math.cos(k * 0.7)); o.rotation.set(0, k, 0.5); o.scale.setScalar(1) }}><boxGeometry args={[0.22, 0.34, 0.2]} /></Agnir></group>
    {/* Keðjan: ein kúla fyrir hverja amínósýru */}
    <Agnir n={Math.floor(L / BIL)} litur="#fff" ljos={0.22} lita={(i, c) => { c.set(KEDJA[Math.floor(slembi(i, 1377) * 4)]) }} f={(i, _t, o) => { const x = s.current, d = (i + mjuk(0.38, 0.56, x.u)) * BIL, u = d / L; if (u >= 1) return false; if (stifla && i > stifla && K.current > 0.02) { LEID.getPointAt(u, o.position); o.position.y += K.current * 6; o.scale.setScalar(Math.max(0.001, 1 - K.current * 1.6)); return K.current < 0.6 ? undefined : false } LEID.getPointAt(u, o.position); o.scale.setScalar(Math.min(1, 0.4 + d * 2, (1 - u) * 9)) }}><sphereGeometry args={[0.19, 24, 18]} /></Agnir>
    {children}
  </group>
}
