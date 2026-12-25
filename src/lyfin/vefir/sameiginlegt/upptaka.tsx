import type { RefObject } from 'react'
import { useThree } from '@react-three/fiber'
import { useMjukt, useNet, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { Blodrur, Kjarni, lerp, type P3, Skurdur } from './grunnur'
import { FYRRI, SEINNI, Skel } from './taugaendi'

const HR = 0.13, FJ = 46
/** Ferjur á jaðri taugaendans, þar sem hann er skorinn. Þær lokast í þessari röð. */
export const FERJUR: P3[] = [[-1.72, 0.52, 0.78], [1.98, 0.98, 0.9], [-1.98, 0.98, 0.9], [1.72, 0.52, 0.78], [0.95, 0.32, 0.46]]
/** Einn taugaendi. f er hlutfall ferja sem lyfið situr í, mark nafn á líkani ferjunnar og k greinir slembitölur sundur. */
export function Endi({ x, litur, a, b, k, f, lyfl, mark }: { x: number; litur: string; a: string; b: string; k: number; f: RefObject<number>; lyfl: string; mark: string }) {
  const g = useNet(mark), fe = useVef({ a: '#6fae9c', b: '#2a5c50', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: litur, b: '#4a3a30', tid: 3, hryf: 0.02, gljai: 0.5 }), ev = useVef({ a: '#a884d8', b: '#4c3470', tid: 3, hryf: 0.02 })
  const w = (t: number) => (t * HR + k * 0.37) % 1, heim = (i: number): P3 => i < 6 ? [-1.3 + i * 0.52, 0.85, -0.3 + 0.3 * slembi(i, k + 930)] : [(slembi(i, k + 931) - 0.5) * 2.2, 1.35 + slembi(i, k + 932), -0.5 + 0.4 * slembi(i, k + 933)]
  /** Þær sem finna opna ferju eru sóttar, hinar sitja eftir í bilinu. */
  const eftir = (i: number) => slembi(i, k + 934) < f.current * 0.95
  return <group position={[x, 0, 0]}>
    <Skel pk={FYRRI} a={a} b={b} /><Skel pk={SEINNI} a="#8d86a8" b="#3f3a5e" /><Kjarni p={[-0.5, -2.05, -0.8]} r={0.6} />
    {FERJUR.map((p, i) => <group key={i} position={p} rotation={[0, 0, i % 2 ? 0.5 : -0.5]}><mesh geometry={g.mark} material={fe} scale={0.19} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#b5dccf" scale={0.19} /></group>)}
    {[-1.5, -0.75, 0, 0.75, 1.5].map((q) => <mesh key={q} position={[q, -0.66 - 0.05 * Math.abs(q), 0.2]} material={ev} raycast={() => null}><capsuleGeometry args={[0.12, 0.2, 12, 20]} /></mesh>)}
    <Agnir n={FERJUR.length} litur={lyfl} ljos={0.6} f={(i, t, o) => { const s = Math.min(1, Math.max(0, f.current * 5 - i)); if (s < 0.02) return false; const p = FERJUR[i]; o.position.set(p[0], p[1] - 0.5 * (1 - s), p[2] + 0.34); o.rotation.set(0.4, t * 0.5 + i, 0); o.scale.setScalar(s * 1.5) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Agnir n={30} litur="#fff3b0" ljos={1.2} f={(i, t, o) => { const q = w(t) / 0.26; if (q > 1.15) return false; const y = 5.6 - q * 4.2 + (slembi(i, k + 935) - 0.5) * 0.9; if (y < 1.4) return false; const h = slembi(i, k + 936) * 6.283, r = 0.3 * Math.sqrt(slembi(i, k + 937)); o.position.set(Math.cos(h) * r, y, Math.sin(h) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * (1 - mjuk(0.9, 1.15, q))) }}><sphereGeometry args={[0.1, 14, 10]} /></Agnir>
    <Blodrur n={12} e={eb} f={(i, t, o) => { const h = heim(i), u = w(t), s = i < 6, q = s ? mjuk(0.28, 0.39, u) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.48, q) + 0.03 * Math.cos(t * 1.1 + i), h[2] + q * 0.2); o.scale.setScalar(Math.max(0.001, 0.66 * (s ? 1 - mjuk(0.39, 0.45, u) + mjuk(0.8, 0.97, u) : 1))) }} />
    {/* Boðefnið: losnar, sest á viðtaka og fer svo upp um opna ferju */}
    <Agnir n={FJ} litur={litur} ljos={0.6} r={0.07} f={(i, t, o) => {
      const u = w(t); if (u < 0.4) return false
      const h = heim(i % 6), opin = Math.round(f.current * 5), nr = Math.min(4, opin + (i % Math.max(1, 5 - opin))), p = FERJUR[nr], m = mjuk(0.41, 0.52, u), tak = 0.55 + 0.14 * slembi(i, k + 938), v = eftir(i) ? 0 : mjuk(tak, tak + 0.13, u), z = eftir(i) ? 0 : mjuk(tak + 0.13, tak + 0.24, u)
      const x0 = lerp(h[0], (slembi(i, k + 939) - 0.5) * 3.5, m), y0 = lerp(0.3, -0.14 - 0.3 * slembi(i, k + 940), m)
      o.position.set(lerp(lerp(x0, p[0], v), p[0] * 0.72, z) + 0.05 * Math.sin(t * 4 + i), lerp(lerp(y0, p[1] - 0.25, v), p[1] + 0.55, z) + 0.04 * Math.sin(t * 5 + i * 2), lerp(0.4 + 0.25 * slembi(i, k + 941), p[2] + 0.3, v))
      o.scale.setScalar(Math.min(1, (u - 0.4) * 30, (1 - u) * 14, 1.001 - z)) }} />
    <Agnir n={34} litur="#fff3b0" ljos={1.2} f={(i, t, o) => { const u = w(t), q = (u - 0.56 - 0.1 * slembi(i, k + 942)) / 0.33; if (q < 0 || q > 1 || slembi(i, k + 943) > lerp(0.2, 0.95, f.current)) return false; const y = -1.1 - q * 4.6, h = slembi(i, k + 944) * 6.283, r = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, k + 945)); o.position.set(Math.cos(h) * r, y, Math.sin(h) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, q * 8)) }}><sphereGeometry args={[0.1, 14, 10]} /></Agnir>
  </group>
}
/** Tvær taugar með hvort sitt boðefnið, hlið við hlið. */
export interface Taug { litur: string; a: string; b: string; f: number; n: string; m: string }
export function Tveir({ t: [v, h], lyfl, mark }: { t: [Taug, Taug]; lyfl: string; mark: string }) {
  const sima = useThree((q) => q.size.width < q.size.height), V = useMjukt(v.f, 0.9), H = useMjukt(h.f, 0.9)
  return <group position={sima ? [0, 1.35, 0] : [0.85, 0.15, 0]} scale={sima ? 0.42 : 0.72}>
    {[v, h].map((q, i) => <Endi key={i} x={i ? 2.95 : -2.95} litur={q.litur} a={q.a} b={q.b} k={i * 20} f={i ? H : V} lyfl={lyfl} mark={mark} />)}
    {[v, h].map((q, i) => <group key={i} position={[i ? 2.95 : -2.95, 0, 0]}><Merki position={[0, 3.5, 0.3]} texti={q.n} flokkur="daufur" /><Merki position={[0, -3.3, 0.8]} texti={q.m} flokkur={q.f > 0.3 ? 'fremst' : ''} /></group>)}
  </group>
}
