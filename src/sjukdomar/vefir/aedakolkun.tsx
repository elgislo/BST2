import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** h: hæð skellu af geisla. hetta: þykkt hettunnar. ldl, fr: froðufrumur og kr: kristallar frá 0 til 1. rof: hettan rifin. tappi: 0 til 1. */
const STIG = [
  { h: 0, hetta: 0, ldl: 0.25, fr: 0, kr: 0, rof: 0, tappi: 0, merki: 'Slétt æðaþel' },
  { h: 0.2, hetta: 0.02, ldl: 1, fr: 0.55, kr: 0, rof: 0, tappi: 0, merki: 'Froðufrumur' },
  { h: 0.92, hetta: 0.26, ldl: 0.8, fr: 0.8, kr: 0.5, rof: 0, tappi: 0, merki: 'Þykk bandvefshetta' },
  { h: 0.8, hetta: 0.05, ldl: 0.8, fr: 1, kr: 1, rof: 0, tappi: 0, merki: 'Þunn hetta, stór kjarni' },
  { h: 0.8, hetta: 0.05, ldl: 0.5, fr: 1, kr: 1, rof: 1, tappi: 1, merki: 'Blóðtappi lokar æðinni' },
]
const R0 = 1.5, L = 13.2, B = (u: number) => Math.exp(-(((u - 0.52) / 0.15) ** 2)), X = (u: number) => (u - 0.5) * L
/** Kransæð með skellu. Rofinn í „Hvað bilar“ sýnir síðasta stigið. */
export function Kransaed({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), renn = useRef(0)
  const H = useMjukt(a.h, 0.8), C = useMjukt(a.hetta, 0.8), D = useMjukt(a.ldl, 0.8), F = useMjukt(a.fr, 0.7), K = useMjukt(a.kr, 0.7), O = useMjukt(a.rof, 1.4), T = useMjukt(a.tappi, 0.45)
  const thel = useVef({ a: '#f0a898', b: '#a84a50', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), fita = useVef({ a: '#d89a34', b: '#7a4a10', tid: 5, hryf: 0.05, gljai: 0.5, tvihlida: true }), vod = useVef({ a: '#c8564e', b: '#7a2430', tid: 4, hryf: 0.035, gljai: 0.4, tvihlida: true }), uti = useVef({ a: '#d8b08a', b: '#8a5e48', tid: 4, hryf: 0.03, gljai: 0.2, tvihlida: true }), froda = useVef({ a: '#ffd27a', b: '#c8862e', tid: 7, hryf: 0.08, gljai: 0.3 }), hv = useVef({ a: '#c0453f', b: '#7a1f24', tid: 3, hryf: 0.04, gljai: 0.4 }), litir = useMemo(() => [new THREE.Color('#c0453f'), new THREE.Color('#77708c')], []), hjarta = useRef<THREE.Group>(null)
  const kb = (k: number) => 0.18 + 0.82 * mjuk(0.35, 0.95, k), rof = (u: number) => O.current * mjuk(0.055, 0.035, Math.abs(u - 0.5))
  const inn = (u: number, k: number) => R0 * (1 - H.current * B(u) * kb(k)) + 0.12 * rof(u) * kb(k), hetta = (u: number, k: number) => (0.05 + C.current * B(u) * kb(k)) * (1 - rof(u))
  const undir = (u: number, k: number) => Math.min(R0 + 0.02, inn(u, k) + hetta(u, k)), l = () => H.current * 5 + C.current * 9 + O.current * 3
  useFrame(({ clock }, dt) => {
    renn.current += Math.min(dt, 0.05) * 0.085 * Math.max(0, 1 - 1.15 * T.current)
    hv.color.copy(litir[0]).lerp(litir[1], T.current); const t = clock.elapsedTime * 1.25, sl = (1 - T.current) * 0.05 * Math.max(0, Math.sin(t * 5)); hjarta.current?.scale.set(1 - sl, 1 + sl * 1.6, 1)
  })
  return <group position={sima ? [0.2, 1.1, 0] : [0.7, 0.75, 0]} rotation={[0.1, -0.14, 0]} scale={sima ? 0.58 : 0.86}>
    <Lag inn={inn} ut={undir} efni={thel} lykill={l} n={110} /><Lag inn={undir} ut={() => R0 + 0.02} efni={fita} lykill={l} n={110} /><Lag inn={() => R0 + 0.02} ut={() => R0 + 0.45} efni={vod} lykill={() => 1} /><Lag inn={() => R0 + 0.45} ut={() => R0 + 0.6} efni={uti} lykill={() => 1} />
    {/* Froðufrumur og kristallar í skellunni */}
    <Blodrur n={44} e={froda} f={(i, t, o) => { const e = mjuk(slembi(i, 1) * 0.8, slembi(i, 1) * 0.8 + 0.2, F.current), u = 0.52 + (slembi(i, 2) - 0.5) * 0.36, k = 0.97 - 0.1 * slembi(i, 3), bil = R0 - undir(u, k), p = iPipu(X(u), BOGI(k), undir(u, k) + bil * (0.15 + 0.7 * slembi(i, 4))); o.position.set(p[0], p[1], p[2] + 0.1); o.rotation.set(i, i, 0); o.scale.setScalar(Math.max(0.001, e * Math.min(1.1, bil * 3.2) * (0.6 + 0.4 * slembi(i, 5)) * (1 + 0.03 * Math.sin(t * 2 + i)))) }} />
    <Agnir n={46} litur="#e8f0ff" ljos={0.05} f={(i, _t, o) => { if (slembi(i, 6) > K.current) return false; const u = 0.52 + (slembi(i, 7) - 0.5) * 0.24, k = 0.985, bil = R0 - undir(u, k); if (bil < 0.25) return false; const p = iPipu(X(u), BOGI(k), undir(u, k) + bil * (0.12 + 0.76 * slembi(i, 8))); o.position.set(p[0], p[1], p[2] + 0.24); o.rotation.set(0, 0, slembi(i, 9) * 6.28) }}><boxGeometry args={[0.32, 0.035, 0.05]} /></Agnir>
    {/* LDL í blóðinu og á leið inn í vegginn */}
    <Agnir n={90} litur="#ffd24a" ljos={0.6} r={0.075} f={(i, t, o) => {
      if (slembi(i, 10) > D.current) return false; const u = (slembi(i, 11) + renn.current * (0.8 + 0.3 * slembi(i, 12))) % 1
      if (i % 3 === 0 && T.current < 0.3 && H.current > 0.05) { const w = (slembi(i, 13) + t * 0.12) % 1, q = 0.36 + 0.3 * slembi(i, 14); o.position.set(X(q), lerp(0.1, -undir(q, 1) - 0.08, w), 0.2); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 6)); return }
      if (T.current > 0.4 && u > 0.5) return false; const y = lerp(-inn(u, 1) + 0.15, inn(u, 0) - 0.15, slembi(i, 15)); o.position.set(X(u), y, 0.15 + 0.3 * slembi(i, 16)); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14))
    }} />
    <Agnir n={96} litur="#c2202a" ljos={0.14} f={(i, t, o) => { const u = (slembi(i, 17) + renn.current * (0.8 + 0.3 * slembi(i, 18))) % 1; if (T.current > slembi(i, 19) * 0.6 + 0.2 && u > 0.47) return false; const y = lerp(-inn(u, 1) + 0.24, inn(u, 0) - 0.24, slembi(i, 20)); o.position.set(X(u), y, -0.35 + 0.8 * slembi(i, 21)); o.rotation.set(renn.current * 9 + i, i, i * 2); o.scale.setScalar(0.23 * Math.min(1, u * 14, (1 - u) * 14) * (1 + 0 * t)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Blóðflögur og rauð blóðkorn hlaðast á rifuna */}
    {[['#e8d8f0', 0.24, 0], ['#a8181f', 0.24, 1]].map(([c, st, m]) => <Agnir key={m as number} n={m ? 70 : 110} litur={c as string} ljos={0.12} f={(i, t, o) => { const j = i + (m as number) * 200, k = mjuk(slembi(j, 22) * 0.75, slembi(j, 22) * 0.75 + 0.25, T.current); if (k < 0.02) return false; const v = Math.pow(slembi(j, 22), 0.8), u = 0.5 + (slembi(j, 23) - 0.5) * (0.07 + 0.13 * v), y1 = lerp(-inn(u, 1) + 0.1, inn(u, 0) - 0.08, v); o.position.set(lerp(X(u) - 4, X(u), k), lerp(0.4, y1, k), lerp(0.2, -0.3 + 0.95 * slembi(j, 24), k)); o.rotation.set(i, i * 2 + (1 - k) * t, i * 3); o.scale.setScalar((st as number) * Math.min(1, k * 4)) }}><primitive object={m ? g.raudkorn_ein : g.flaga} attach="geometry" /></Agnir>)}
    {/* Hjartavöðvinn sem æðin nærir */}
    <group ref={hjarta} position={[0, -3.25, -0.2]}>{Array.from({ length: 14 }, (_, i) => <mesh key={i} material={hv} position={[-5.4 + (i % 7) * 1.8 + (i > 6 ? 0.9 : 0), i > 6 ? -0.62 : 0, i > 6 ? -0.2 : 0]} rotation={[0, 0, Math.PI / 2 + 0.05 * (slembi(i, 25) - 0.5)]} raycast={() => null}><capsuleGeometry args={[0.32, 1.25, 12, 24]} /></mesh>)}</group>
    <Merki position={[a.h ? 0.3 : 0.6, a.tappi ? 0.75 : -R0 * (1 - a.h) + 0.3, 0.7]} hlid={0} texti={a.merki} flokkur={a.h ? 'fremst' : ''} /><Merki position={[-1.6, R0 + 0.25, 0.3]} texti="Kransæð" flokkur="daufur" /><Merki position={[3, -3.3, 0.5]} texti={a.tappi ? 'Vöðvinn fær ekkert súrefni' : 'Hjartavöðvi'} flokkur={a.tappi ? 'fremst' : 'daufur'} />
  </group>
}
