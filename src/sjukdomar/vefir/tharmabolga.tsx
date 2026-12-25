import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** o: bakteríur sem sleppa inn í vegginn. t: ónæmisfrumur. sar: sár. th: þykknun og þrengsli. */
const STIG = [
  { o: 0, t: 0.08, sar: 0, th: 0, merki: 'Þétt þekja' },
  { o: 1, t: 0.25, sar: 0, th: 0.05, merki: 'Þekjan lekur' },
  { o: 0.9, t: 0.8, sar: 0.15, th: 0.25, merki: 'T-frumur safnast að' },
  { o: 1, t: 1, sar: 0.75, th: 0.55, merki: 'Djúpar sprungur' },
  { o: 1, t: 1, sar: 1, th: 1, merki: 'Þykkur veggur og þrengsli' },
]
const X0 = -6.2, X1 = 6.2, X = (u: number) => lerp(X0, X1, u), RR = 1.02
/** Sáraristilbólga: grunn og samfelld sár sem byrja hægra megin, við endaþarminn, og breiðast þaðan. */
const grunnt = (x: number, k: number, sar: number) => { const jadar = lerp(7.5, -4.8, sar), su = 0.5 + 0.3 * Math.sin(x * 3.1 + 4 * Math.sin(k * 7)) + 0.3 * Math.sin(k * 23 + x * 1.7); return mjuk(jadar, jadar + 1.2, x) * mjuk(0.25, 0.55, su) * 0.21 * mjuk(0, 0.4, sar) }
/** Crohns-sjúkdómur: blettir með heilum vef á milli og hnífdjúpar sprungur. */
const BL: [number, number][] = [[-2.4, 1.35], [3, 1.2]]
const blettur = (x: number) => Math.max(...BL.map(([m, b]) => mjuk(b, b * 0.45, Math.abs(x - m))))
const djupt = (x: number, k: number, sar: number) => { const l = Math.abs(Math.sin(k * 17 + 0.5 * Math.sin(x * 4))), t = Math.abs(Math.sin(x * 3.6 + 0.8 * Math.sin(k * 9))); return blettur(x) * sar * (0.52 * mjuk(0.3, 0.02, l) + 0.4 * mjuk(0.22, 0.02, t)) }
const fell = (x: number, k: number, d: number) => 0.09 * Math.max(0, Math.sin(x * d + 0.5 * Math.sin(k * 8)))
export function Tharmaveggir({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height)
  return <group position={sima ? [0.05, 1, 0] : [0.75, 0.2, 0]} scale={sima ? 0.53 : 0.93}>
    <Por y={1.75} a={a} crohn={false} /><Por y={-1.75} a={a} crohn />
    <Merki position={[-3.4, 2.85, 0.4]} texti={stig || s ? 'Sáraristilbólga: ristill' : 'Ristill'} flokkur="" /><Merki position={[-3.4, -0.62, 0.4]} texti={stig || s ? 'Crohns: dausgörn' : 'Dausgörn'} flokkur="" />
    <Merki position={[-2.4, -1.9, 0.5]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />{a.sar > 0.5 && <Merki position={[2.6, 1.6, 0.5]} texti="Grunn, samfelld sár" flokkur="fremst" />}{a.sar > 0.5 && !sima && <Merki position={[0.4, -1.9, 0.5]} texti="Heill vefur á milli" flokkur="daufur" />}
  </group>
}
function Por({ y, a, crohn }: { y: number; a: (typeof STIG)[number]; crohn: boolean }) {
  const g = useNet('sjuk'), bf = useNet('blodfrumur'), O = useMjukt(a.o, 0.8), T = useMjukt(a.t, 0.7), S = useMjukt(a.sar, 0.6), H = useMjukt(a.th, 0.5)
  const slim = useVef({ a: crohn ? '#e09a86' : '#dc8c84', b: crohn ? '#a8544c' : '#a04a4e', tid: 5, hryf: 0.05, gljai: 0.8, tvihlida: true }), undir = useVef({ a: '#c23a3e', b: '#7c1a24', tid: 7, hryf: 0.04, gljai: 0.7, tvihlida: true }), vodvi = useVef({ a: '#a84a44', b: '#6a2426', tid: 3, hryf: 0.03, gljai: 0.3, tvihlida: true }), hala = useVef({ a: '#e8c8a8', b: '#b88c70', tid: 3, hryf: 0.01, gljai: 0.5, tvihlida: true }), stor = useVef({ a: '#e8a04a', b: '#9a5a1e', tid: 5, hryf: 0.06, gljai: 0.4 }), tf = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7f8cf0', roughness: 0.4, clearcoat: 0.4 }), [])
  /** Veggurinn þykknar inn á við í Crohns-sjúkdómi svo holið þrengist. */
  const thy = (x: number) => (crohn ? 0.46 * H.current * blettur(x) : 0.05 * T.current), R = (x: number, k: number) => RR - thy(x) - fell(x, k, crohn ? 7 : 1.6) * (1 - 0.7 * S.current * (crohn ? blettur(x) : mjuk(lerp(7.5, -4.8, S.current), 6, x))), sar = (x: number, k: number) => (crohn ? djupt(x, k, S.current) * 1.05 : grunnt(x, k, S.current))
  const inn = (x: number, k: number) => R(x, k) + sar(x, k), l = () => S.current * 3 + H.current * 5 + T.current, skil = (x: number) => 0.4 + 0.5 * thy(x), bakteria = (i: number) => { const x = crohn ? BL[i % 2][0] + (slembi(i, 1) - 0.5) * 2.2 : lerp(-3.5, 5.6, slembi(i, 1)); return { x, k: BOGI(0.12 + 0.76 * slembi(i, 2)) } }
  const kk = (h: number) => (h - BOGI(0)) / (BOGI(1) - BOGI(0))
  return <group position={[0, y, 0]} rotation={[0.1, 0, 0]}>
    <Lag x0={X0} x1={X1} n={200} m={90} inn={(u, k) => inn(X(u), k)} ut={(u, k) => R(X(u), k) + 0.16} efni={slim} lykill={l} />
    <Lag x0={X0} x1={X1} n={200} m={90} inn={(u, k) => Math.max(R(X(u), k) + 0.16, inn(X(u), k) - 0.012)} ut={(u) => RR + 0.2} efni={undir} lykill={l} />
    <Lag x0={X0} x1={X1} n={200} m={60} inn={(u, k) => Math.max(RR + 0.2, inn(X(u), k) - 0.024)} ut={(u) => RR + skil(X(u)) - 0.02} efni={vodvi} lykill={l} />
    <Lag x0={X0} x1={X1} n={90} inn={(u) => RR + skil(X(u)) - 0.02} ut={(u) => RR + skil(X(u)) + 0.05} efni={hala} lykill={l} />
    {/* Bakteríur í holinu og þær sem sleppa inn í vegginn */}
    <Agnir n={70} litur="#8fd06a" ljos={0.25} f={(i, t, o) => { const x = ((slembi(i, 3) + t * 0.012) % 1) * 12 - 6, w = slembi(i, 4) * 6.283, r = Math.max(0.05, inn(x, 0.5) - 0.25) * Math.sqrt(slembi(i, 5)); o.position.set(x, Math.cos(w) * r, -Math.abs(Math.sin(w)) * r); o.rotation.set(0, 0, t * 0.3 + i); o.scale.setScalar(0.13 * Math.min(1, (6 - Math.abs(x)) * 2)) }}><primitive object={g.bakt} attach="geometry" /></Agnir>
    <Agnir n={44} litur="#a8e87a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 6) > O.current) return false; const { x, k } = bakteria(i), u = (slembi(i, 7) + t * 0.09) % 1, R0 = inn(x, kk(k)), p = iPipu(x, k, lerp(R0 - 0.35, R0 + 0.26, u)); o.position.set(...p); o.rotation.set(k, 0, i); o.scale.setScalar(0.12 * Math.min(1, u * 8, (1 - u) * 5)) }}><primitive object={g.bakt} attach="geometry" /></Agnir>
    {/* T-frumur og stórfrumur safnast að í slímhúðinni */}
    <Blodrur n={34} e={tf} f={(i, t, o) => { const { x, k } = bakteria(i + 60), q = mjuk(slembi(i, 8) * 0.8, slembi(i, 8) * 0.8 + 0.2, T.current), p = iPipu(x + 0.06 * Math.sin(t * 0.7 + i), k, inn(x, kk(k)) - 0.05); o.position.set(...p); o.scale.setScalar(Math.max(0.001, 0.52 * q)) }} />
    <Blodrur n={12} e={stor} f={(i, t, o) => { const { x, k } = bakteria(i + 120), q = mjuk(slembi(i, 9) * 0.8, slembi(i, 9) * 0.8 + 0.2, T.current), p = iPipu(x, k, inn(x, kk(k)) - 0.04); o.position.set(...p); o.rotation.set(i, 0.2 * Math.sin(t + i), 0); o.scale.set(Math.max(0.001, 0.95 * q), Math.max(0.001, 0.7 * q), Math.max(0.001, 0.6 * q)) }} />
    <Agnir n={150} litur="#ffb03a" ljos={0.9} r={0.03} f={(i, t, o) => { const j = (i % 34) + 60, { x, k } = bakteria(j); if (slembi(i, 10) > (T.current - 0.2) * 1.2) return false; const u = (slembi(i, 11) + t * 0.2) % 1, p = iPipu(x + (slembi(i, 12) - 0.5) * 1.2 * u, k + (slembi(i, 13) - 0.5) * 0.9 * u, inn(x, kk(k)) - 0.1 - 0.1 * u); o.position.set(...p); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {/* Blóð úr sárunum */}
    <Agnir n={crohn ? 26 : 90} litur="#d02a32" ljos={0.2} f={(i, t, o) => { if (slembi(i, 14) > S.current) return false; const { x, k } = bakteria(i + 200), u = (slembi(i, 15) + t * 0.13) % 1; if (!crohn && x < lerp(7.5, -4.8, S.current)) return false; const p = iPipu(x + u * 1.2, k, inn(x, kk(k)) - 0.06 - 0.5 * u * RR * 0.8); o.position.set(p[0], p[1] - 0.25 * u * u, p[2]); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 8, (1 - u) * 4)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
  </group>
}
