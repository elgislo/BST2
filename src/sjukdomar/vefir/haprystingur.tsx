import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'
import { Slegill } from './sameiginlegt/slegill'

/* ---------- Vinstri slegill undir álagi ---------- */
export const Alag = ({ s }: Senueigindi) => <Slegill a={s > 0.5 ? { hol: 0.98, veggur: 1.02, kraftur: 0.42, slog: 75, merki: 'Þykkur veggur, minna hol' } : { hol: 1.32, veggur: 0.52, kraftur: 0.42, slog: 75, merki: 'Eðlilegur veggur' }} />

/* ---------- Slagæðlingur sem þykknar ---------- */
/** hol: innri geisli. vodvi: þykkt vöðvalags. pr: prótein í veggnum. */
const STIG = [
  { hol: 1.6, vodvi: 0.36, pr: 0, merki: 'Vítt hol', prys: 0 },
  { hol: 1.02, vodvi: 0.62, pr: 0, merki: 'Vöðvinn er spenntur', prys: 0.45 },
  { hol: 0.86, vodvi: 0.98, pr: 0.1, merki: 'Þykkur veggur', prys: 0.75 },
  { hol: 0.55, vodvi: 0.95, pr: 1, merki: 'Þröngt hol', prys: 1 },
]
export function Slagaedlingur({ stig }: Senueigindi) {
  const a = STIG[stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), R = useMjukt(a.hol, 0.9), V = useMjukt(a.vodvi, 0.9), P = useMjukt(a.pr, 0.8), T = useMjukt(a.prys, 0.9), sl = useRef(0), renn = useRef(0)
  const thel = useVef({ a: '#eaa596', b: '#b8605c', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), vod = useVef({ a: '#c8564e', b: '#7a2430', tid: 4, hryf: 0.035, gljai: 0.4, tvihlida: true }), gler = useVef({ a: '#e8a0c0', b: '#b06a90', tid: 1.4, hryf: 0.008, gljai: 0.6, tvihlida: true }), uti = useVef({ a: '#d8b08a', b: '#8a5e48', tid: 4, hryf: 0.03, gljai: 0.2, tvihlida: true })
  useFrame(({ clock }, dt) => { sl.current = 0.035 * (1 - 0.6 * T.current) * Math.max(0, Math.sin(clock.elapsedTime * 7.5)); renn.current += Math.min(dt, 0.05) * lerp(0.075, 0.13, T.current) })
  const r0 = (u: number) => R.current + sl.current + 0.02 * Math.sin(u * 40), r1 = (u: number) => r0(u) + 0.07, r2 = (u: number, k: number) => r1(u) + 0.02 + P.current * (0.52 + 0.12 * Math.sin(u * 11 + k * 5)), r3 = (u: number, k: number) => r2(u, k) + V.current * (1 - 0.35 * P.current), r4 = (u: number, k: number) => r3(u, k) + 0.16
  const l = () => R.current * 3 + V.current * 5 + P.current * 7 + sl.current * 4
  return <group position={sima ? [0.2, 0.9, 0] : [0.7, 0.1, 0]} rotation={[0.12, -0.2, 0]} scale={sima ? 0.62 : 0.94}>
    <Lag inn={r0} ut={r1} efni={thel} lykill={l} /><Lag inn={r1} ut={r2} efni={gler} lykill={l} /><Lag inn={r2} ut={r3} efni={vod} lykill={l} /><Lag inn={r3} ut={r4} efni={uti} lykill={l} />
    <Agnir n={110} litur="#c2202a" ljos={0.14} f={(i, t, o) => { const u = (slembi(i, 1) + renn.current * (0.8 + 0.4 * slembi(i, 2))) % 1, q = Math.sqrt(slembi(i, 3)) * Math.max(0, r0(u) - 0.24), w = slembi(i, 4) * 6.283; o.position.set((u - 0.5) * 13.2, Math.sin(w) * q, Math.min(0.6, Math.cos(w) * q)); o.rotation.set(t * 0.8 + i, i, i * 2); o.scale.setScalar(0.23 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Þrýstingurinn á vegginn */}
    <Agnir n={26} litur="#ffd27a" ljos={0.8} f={(i, t, o) => { const u = (i % 13) / 13 + 0.04, h = i < 13 ? 1 : -1, b = (t * 1.3 + slembi(i, 5) * 0.4) % 1, k = T.current; if (k < 0.08) return false; o.position.set((u - 0.5) * 13, h * (lerp(0.1, r0(u) - 0.12, b)), 0.35); o.rotation.set(0, 0, h > 0 ? 0 : Math.PI); o.scale.setScalar(k * Math.min(1, b * 5, (1 - b) * 5)) }}><coneGeometry args={[0.11, 0.3, 16]} /></Agnir>
    {/* Prótein úr blóðvökva síast inn */}
    <Agnir n={90} litur="#ffc0e0" ljos={0.5} r={0.055} f={(i, t, o) => { if (slembi(i, 6) > P.current) return false; const u = 0.03 + 0.94 * slembi(i, 7), b = (slembi(i, 8) + t * 0.12) % 1, k = slembi(i, 9) < 0.5 ? 0.02 : 0.98; const p = iPipu((u - 0.5) * 13.6, BOGI(k), lerp(r0(u) - 0.15, r2(u, k) - 0.05, b)); o.position.set(p[0], p[1], p[2] + 0.07); o.scale.setScalar(Math.min(1, b * 6, (1 - b) * 4)) }} />
    <Merki position={[0.2, 0, 0.9]} texti={a.merki} flokkur={stig ? 'fremst' : ''} /><Merki position={[2.8, a.hol + a.pr * 0.55 + a.vodvi * 0.5 + 0.05, 0.2]} hlid={45} texti="Sléttur vöðvi" flokkur="lina" />{stig === 3 && <Merki position={[-3, a.hol + 0.35, 0.2]} hlid={-50} texti="Prótein í veggnum" flokkur="lina fremst" />}
  </group>
}
