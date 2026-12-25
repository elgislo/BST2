import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Klasi } from '../../ondun/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

export const Berklingur = ({ s }: Senueigindi) => <Klasi a={s > 0.5 ? 'astmi' : 'heil'} />

/* ---------- Þversneið af loftvegi í fimm stigum ---------- */
const STIG = [
  { hol: 1.7, bjugur: 0.18, vodvi: 0.22, slim: 0, eos: 0, ige: 0, bod: 0, band: 0, merki: 'Opinn loftvegur' },
  { hol: 1.66, bjugur: 0.2, vodvi: 0.22, slim: 0.06, eos: 0, ige: 1, bod: 0, band: 0, merki: 'IgE á mastfrumum' },
  { hol: 0.85, bjugur: 0.4, vodvi: 0.42, slim: 0.6, eos: 0.1, ige: 1, bod: 1, band: 0, merki: 'Vöðvinn herpist' },
  { hol: 0.78, bjugur: 0.62, vodvi: 0.36, slim: 1, eos: 1, ige: 1, bod: 0.5, band: 0, merki: 'Heilkirningar streyma að' },
  { hol: 0.98, bjugur: 0.4, vodvi: 0.72, slim: 0.5, eos: 0.4, ige: 1, bod: 0.1, band: 1, merki: 'Varanlega þykkur veggur' },
]
const NM = 9
export function Loftvegur({ stig }: Senueigindi) {
  const a = STIG[stig], sima = useThree((q) => q.size.width < q.size.height), R = useMjukt(a.hol, 1), B = useMjukt(a.bjugur, 0.9), V = useMjukt(a.vodvi, 0.9), S = useMjukt(a.slim, 0.7), E = useMjukt(a.eos, 0.7), I = useMjukt(a.ige, 0.8), D = useMjukt(a.bod, 1), C = useMjukt(a.band, 0.8), t0 = useMemo(() => ({ a: 0 }), [])
  const thekja = useVef({ a: '#f0b7a4', b: '#c0786c', tid: 5, hryf: 0.035, gljai: 0.6, tvihlida: true }), millilag = useVef({ a: '#e08a86', b: '#a8505a', tid: 2.2, hryf: 0.02, gljai: 0.4, tvihlida: true }), band = useVef({ a: '#efe3cc', b: '#b8a27e', tid: 6, hryf: 0.03, gljai: 0.2, tvihlida: true }), vod = useVef({ a: '#c8473f', b: '#7a2026', tid: 4.5, hryf: 0.04, gljai: 0.45, tvihlida: true }), mast = useVef({ a: '#c58cff', b: '#6a3ca8', tid: 7, hryf: 0.06, gljai: 0.4 }), eos = useVef({ a: '#ff8ab0', b: '#b03a68', tid: 9, hryf: 0.05, gljai: 0.4 })
  const slim = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c9d06a', roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.88 }), [])
  useFrame(({ clock }) => { t0.a = clock.elapsedTime })
  /** Þekjan leggst í fellingar þegar vöðvinn herpist. */
  const fell = (k: number) => 0.13 * mjuk(1.5, 0.8, R.current) * Math.sin(k * 46)
  const r0 = (_u: number, k: number) => R.current + fell(k), r1 = (u: number, k: number) => r0(u, k) + 0.17, r2 = (u: number, k: number) => r1(u, k) + 0.015 + 0.16 * C.current, r3 = (u: number, k: number) => R.current + 0.19 + 0.16 * C.current + B.current + 0 * u * k, r4 = (u: number, k: number) => r3(u, k) + V.current
  const l = () => R.current * 3 + B.current * 5 + V.current * 7 + C.current * 2
  const mst = (i: number) => { const u = 0.08 + (i / NM) * 0.9, k = i % 2 ? 0.985 : 0.015; return { u, k, r: () => r2(u, k) + B.current * 0.5 } }
  return <group position={sima ? [0.2, 0.9, 0] : [0.7, 0.1, 0]} rotation={[0.12, -0.2, 0]} scale={sima ? 0.62 : 0.94}>
    <Lag inn={r0} ut={r1} efni={thekja} lykill={l} m={150} n={36} /><Lag inn={r1} ut={r2} efni={band} lykill={l} m={150} n={24} /><Lag inn={r2} ut={r3} efni={millilag} lykill={l} m={150} n={24} /><Lag inn={r3} ut={r4} efni={vod} lykill={l} />
    {/* Mastfrumur í veggnum með IgE utan á */}
    <Blodrur n={NM} e={mast} f={(i, t, o) => { const m = mst(i), p = iPipu((m.u - 0.5) * 13, BOGI(m.k), m.r()); o.position.set(p[0], p[1], p[2] + 0.12); o.rotation.set(i, i, 0); o.scale.setScalar(1.05 + 0.05 * Math.sin(t * 3 + i) * D.current) }} />
    <Agnir n={NM * 8} litur="#fff0a0" ljos={0.5} f={(i, _t, o) => { const m = mst(i % NM), w = Math.floor(i / NM) * 0.785; if (I.current < 0.05) return false; const p = iPipu((m.u - 0.5) * 13, BOGI(m.k), m.r()); o.position.set(p[0] + Math.cos(w) * 0.31, p[1] + Math.sin(w) * 0.31, p[2] + 0.16); o.rotation.set(0, 0, w + Math.PI / 2); o.scale.setScalar(I.current) }}><coneGeometry args={[0.05, 0.13, 3]} /></Agnir>
    {/* Boðefni frá mastfrumum */}
    <Agnir n={130} litur="#ffb84a" ljos={0.9} r={0.045} f={(i, t, o) => { if (slembi(i, 1) > D.current) return false; const m = mst(i % NM), u = (slembi(i, 2) + t * 0.35) % 1, w = slembi(i, 3) * 6.283, p = iPipu((m.u - 0.5) * 13, BOGI(m.k), m.r()); o.position.set(p[0] + Math.cos(w) * (0.3 + u * 1.1), p[1] + Math.sin(w) * (0.3 + u * 0.7), p[2] + 0.25); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 3)) }} />
    {/* Heilkirningar */}
    <Blodrur n={30} e={eos} f={(i, t, o) => { const u = 0.03 + 0.94 * slembi(i, 4), k = i % 2 ? 0.985 : 0.015, e = mjuk(slembi(i, 5) * 0.7, slembi(i, 5) * 0.7 + 0.3, E.current), p = iPipu((u - 0.5) * 13.4 + 0.1 * Math.sin(t * 0.8 + i), BOGI(k), lerp(3.6, r2(u, k) + B.current * slembi(i, 6), e)); o.position.set(p[0], p[1], p[2] + 0.14); o.scale.setScalar(Math.max(0.001, 0.66 * e)) }} />
    {/* Slím í holinu */}
    <Blodrur n={70} e={slim} f={(i, t, o) => { const e = mjuk(slembi(i, 7) * 0.8, slembi(i, 7) * 0.8 + 0.2, S.current), u = slembi(i, 8), k = slembi(i, 9), p = iPipu((u - 0.5) * 13, BOGI(k), Math.max(0.15, r0(u, k) - 0.16 - 0.35 * slembi(i, 10) * S.current)); o.position.set(p[0] + 0.05 * Math.sin(t * 0.5 + i), p[1], p[2]); o.scale.set(Math.max(0.001, e * 1.5), Math.max(0.001, e * 0.9), Math.max(0.001, e)) }} />
    {/* Loftið, inn og út */}
    <Agnir n={80} litur="#bfe8ff" ljos={0.7} r={0.05} f={(i, t, o) => { const op = mjuk(0.6, 1.7, R.current); if (slembi(i, 11) > 0.25 + 0.75 * op) return false; const w = Math.sin(t * 1.1) * 0.5 * (0.35 + 0.65 * op), u = (((slembi(i, 12) + w) % 1) + 1) % 1, q = Math.sqrt(slembi(i, 13)) * Math.max(0.1, R.current - 0.45), h = slembi(i, 14) * 6.283; o.position.set((u - 0.5) * 13.4, Math.sin(h) * q, Math.cos(h) * q * 0.6 + 0.1); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
    <Merki position={[0.4, 0, 0.6]} texti={a.merki} flokkur={stig ? 'fremst' : ''} /><Merki position={[2.8, a.hol + a.bjugur + 0.19 + 0.16 * a.band + a.vodvi * 0.5, 0.2]} hlid={35} texti="Sléttur vöðvi" flokkur="lina" />{a.band > 0 && <Merki position={[-1.6, a.hol + 0.25, 0.2]} hlid={-40} texti="Bandvefur" flokkur="lina" />}
  </group>
}
