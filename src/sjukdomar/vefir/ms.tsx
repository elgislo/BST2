import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { Blodrur, grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** m: mýli eftir á liðum 2, 3 og 4. on: ónæmisfrumur. brot: mýli að brotna. or: örvefur. simi: skemmd á símanum. */
const STIG = [
  { m: [1, 1, 1], on: 0, brot: 0, or: 0, simi: 0, merki: 'Heilt mýli' },
  { m: [1, 0.75, 1], on: 0.7, brot: 0.3, or: 0, simi: 0, merki: 'T-frumur komast inn' },
  { m: [0.75, 0.04, 0.5], on: 1, brot: 1, or: 0, simi: 0, merki: 'Mýlið brotnar niður' },
  { m: [0.85, 0.18, 0.62], on: 0.12, brot: 0, or: 0.6, simi: 0, merki: 'Bólgan hjaðnar' },
  { m: [0.4, 0.03, 0.12], on: 0.35, brot: 0.25, or: 1, simi: 1, merki: 'Síminn skemmist' },
]
const NL = 5, LID = 1 / NL, X0 = -6.2, X1 = 6.2, X = (u: number) => lerp(X0, X1, u), SAR = X(0.5)
/** Taugasími með mýlisslíðri sem er opið að framan. */
export function Taugasimi({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), M = [useMjukt(a.m[0], 0.6), useMjukt(a.m[1], 0.6), useMjukt(a.m[2], 0.6)], ON = useMjukt(a.on, 0.7), BR = useMjukt(a.brot, 0.8), OR = useMjukt(a.or, 0.6), SI = useMjukt(a.simi, 0.6)
  const simi = useVef({ a: '#d9a6d8', b: '#7a4c86', tid: 2, hryf: 0.02, gljai: 0.4, tvihlida: true }), my = useVef({ a: '#f0d08a', b: '#a87a30', tid: 7, hryf: 0.025, gljai: 0.4, tvihlida: true }), tf = useVef({ a: '#6fc4f0', b: '#2a6a9a', tid: 6, hryf: 0.05, gljai: 0.5 }), af = useVef({ a: '#ff9a5a', b: '#a8481e', tid: 5, hryf: 0.07, gljai: 0.4 }), st = useVef({ a: '#9fb8a0', b: '#4f6a58', tid: 3, hryf: 0.03, gljai: 0.3 })
  const magn = (l: number) => (l < 1 || l > 3 ? 1 : M[l - 1].current), lidur = (u: number) => Math.min(NL - 1, Math.floor(u / LID))
  /** Slíðrið er sex vafningar sem flagna af utan frá. Tennt brún þar sem það eyðist. */
  const slidur = (u: number, k: number) => { const l = lidur(u), v = (u / LID) % 1, m = magn(l), e = Math.min(1, Math.sin(Math.PI * v) * 5); return 0.36 + 0.52 * Math.sqrt(Math.max(0, e)) * Math.max(0, m - (1 - m) * (0.35 + 0.35 * Math.sin(v * 31 + k * 9) + 0.3 * Math.sin(v * 13 - k * 17)) * (m < 0.98 ? 1 : 0)) }
  const vidd = (u: number) => 0.3 * (1 - 0.86 * SI.current * Math.exp(-(((u - 0.52) / 0.035) ** 2))) * (1 + 0.35 * SI.current * Math.exp(-(((u - 0.44) / 0.03) ** 2)))
  const lyk = () => M[0].current * 3 + M[1].current * 5 + M[2].current * 7
  /** Hvar boðið er statt. Hver liður tekur lengri tíma þegar mýlið vantar. */
  const bod = (t: number) => { const w = Array.from({ length: NL }, (_, l) => 1 + 3.2 * (1 - magn(l))), T = 0.42, sum = w.reduce((p, q) => p + q, 0), fer = 11; let q = ((t / T) % fer); if (q > sum) return null; for (let l = 0; l < NL; l++) { if (q < w[l]) { const v = q / w[l], stokk = magn(l) > 0.7; return { u: (l + (stokk ? mjuk(0.15, 0.85, v) : v)) * LID, k: magn(l) } } q -= w[l] } return null }
  const stjarna = useMemo(() => [0, 1, 2, 3, 4, 5, 6].map((i) => { const w = i * 0.9; return grein([[0, 0, 0], [Math.cos(w) * 0.4, Math.sin(w) * 0.4, 0.08], [Math.cos(w + 0.2) * 1, Math.sin(w + 0.2) * 0.9, 0.05]], 0.1, 0.025) }), [])
  const STJ: P3[] = [[SAR - 0.9, -1.15, 0.2], [SAR + 0.85, 1.1, 0], [SAR + 0.1, 1.2, 0.3], [SAR + 2.4, -1.1, 0]]
  return <group position={sima ? [0.1, 1.55, 0] : [0.75, 0.75, 0]} scale={sima ? 0.52 : 0.9}>
    <Lag x0={X0} x1={X1} n={150} m={26} inn={() => 0} ut={vidd} efni={simi} lykill={() => SI.current * 3} /><Lag x0={X0} x1={X1} n={230} m={34} inn={() => 0.33} ut={slidur} efni={my} lykill={lyk} />
    {/* Taugaboðið */}
    {[0, 1.9].map((f) => <Agnir key={f} n={16} litur="#fff08a" ljos={1.3} r={0.085} f={(i, t, o) => { const b = bod(t + f - (i % 4) * 0.012); if (!b) return false; if (SI.current > 0.5 && b.u > 0.5) return false; const w = Math.floor(i / 4) * 1.57; o.position.set(X(b.u), Math.cos(w) * 0.16, 0.32 + Math.sin(w) * 0.1); o.scale.setScalar((1 - (i % 4) * 0.18) * lerp(0.6, 1, b.k)) }} />)}
    {/* Bláæð þaðan sem T-frumurnar koma */}
    <group position={[0, -3, -0.5]}><Aedabutur y={0} r={0.72} l={15} korn={18} /></group>
    <Blodrur n={16} e={tf} f={(i, t, o) => { const k = mjuk(slembi(i, 1) * 0.6, slembi(i, 1) * 0.6 + 0.4, ON.current); if (i > 11) { const u = (i / 4 + t * 0.04) % 1; o.position.set(lerp(-6.5, 6.5, u), -3, 0.2); o.scale.setScalar(Math.max(0.001, 1.15 * k)); return } const w = i * 0.52, hr = i % 3 === 0 ? (slembi(i, 2) + t * 0.07) % 1 : 1, x = SAR + (slembi(i, 3) - 0.5) * 3.4, y = (i % 2 ? 1 : -1) * (0.98 + 0.25 * slembi(i, 4)); o.position.set(x + 0.08 * Math.sin(t * 1.3 + w), lerp(-3, y, mjuk(0, 0.8, hr)) + 0.05 * Math.cos(t * 1.6 + i), 0.55); o.scale.setScalar(Math.max(0.001, 1.15 * k * Math.min(1, hr * 6))) }} />
    {/* Átfrumur éta mýlisbrotin */}
    <Blodrur n={6} e={af} f={(i, t, o) => { const k = mjuk(0.3 + i * 0.05, 0.7 + i * 0.05, ON.current); o.position.set(SAR - 1.1 + i * 0.5 + 0.06 * Math.sin(t + i), (i % 2 ? -0.72 : 0.8) + 0.05 * Math.sin(t * 1.4 + i), 0.75); o.rotation.set(t * 0.2 + i, i, 0); o.scale.set(Math.max(0.001, 1.75 * k), Math.max(0.001, 1.45 * k), Math.max(0.001, 1.5 * k)) }} />
    <Agnir n={60} litur="#ffe0a0" ljos={0.25} f={(i, t, o) => { if (slembi(i, 5) > BR.current) return false; const u = (slembi(i, 6) + t * 0.1) % 1, w = slembi(i, 7) * 6.283, r = lerp(0.6, 1.5, u); o.position.set(SAR + (slembi(i, 8) - 0.5) * 2.6, Math.cos(w) * r, Math.abs(Math.sin(w)) * r * 0.8 + 0.2); o.rotation.set(t + i, i * 2, i); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><torusGeometry args={[0.11, 0.032, 8, 16, 2.2]} /></Agnir>
    {/* Stjarnfrumur mynda ör */}
    {STJ.map((p, i) => <Stjarna key={i} p={p} g={stjarna} e={st} k={OR} i={i} />)}
    <Merki position={[SAR, a.simi ? -0.1 : 0.85, 0.7]} hlid={a.simi ? 0 : 60} texti={a.merki} flokkur={stig || s ? (a.simi ? 'fremst' : 'lina fremst') : 'lina'} /><Merki position={[X(0.3), -1.1, 0.3]} texti="Mýli" /><Merki position={[X(0.75), 0, 0.5]} hlid={0} texti="Taugasími" flokkur="daufur" />{a.or > 0 && <Merki position={[SAR + 2.4, -1.35, 0.3]} hlid={50} texti="Ör" flokkur="lina" />}
  </group>
}
/** Stjarnfruma sem vex með örinu. */
function Stjarna({ p, g, e, k, i }: { p: P3; g: THREE.BufferGeometry[]; e: THREE.Material; k: { current: number }; i: number }) {
  const h = useRef<THREE.Group>(null)
  useFrame(() => h.current?.scale.setScalar(Math.max(0.001, mjuk(i * 0.12, i * 0.12 + 0.6, k.current))))
  return <group ref={h} position={p} rotation={[0, 0, i * 1.3]}>{g.map((q, j) => <mesh key={j} geometry={q} material={e} raycast={() => null} />)}<mesh material={e} raycast={() => null}><sphereGeometry args={[0.24, 28, 20]} /></mesh></group>
}
