import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** u: uppleyst þvagsýra. kr: kristallar. b: bólga. h: hnútar og skemmd. */
const STIG = [
  { u: 0.15, kr: 0, b: 0, h: 0, merki: 'Tær liðvökvi' },
  { u: 1, kr: 0.12, b: 0, h: 0, merki: 'Of mikil þvagsýra' },
  { u: 0.8, kr: 1, b: 1, h: 0, merki: 'Daufkyrningar éta kristalla' },
  { u: 0.7, kr: 0.35, b: 0.08, h: 0.12, merki: 'Bólgan er gengin yfir' },
  { u: 0.9, kr: 0.8, b: 0.5, h: 1, merki: 'Þvagsýruhnútur' },
]
const X0 = -6.6, X1 = 6.6, P0 = -2, P1 = 1.75, bil = (x: number) => Math.min(1, Math.max(0, (x - P0) / (P1 - P0)))
/** Höfuð ristarbeinsins er kúpt og botn tákögglsins nær flatur. */
const HOFUD = (x: number) => { const d = -0.2 - x; if (d <= 0) return 0; return d < 1.15 ? 1.32 * Math.sqrt(Math.max(0, 1 - (1 - d / 1.15) ** 2)) : lerp(1.32, 0.88, mjuk(1.15, 3.2, d)) }
const BOTN = (x: number) => { const d = x - 0.2; if (d <= 0) return 0; return d < 0.35 ? 1.24 * Math.pow(d / 0.35, 0.22) : lerp(1.24, 0.8, mjuk(0.35, 2.6, d)) }
const bein = (x: number) => Math.max(HOFUD(x), BOTN(x))
const X = (u: number, p = X0, q = X1) => lerp(p, q, u)
export function Staratain({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), U = useMjukt(a.u, 0.8), KR = useMjukt(a.kr, 0.7), B = useMjukt(a.b, 0.8), H = useMjukt(a.h, 0.6)
  const be = useVef({ a: '#b89c68', b: '#7a5f34', tid: 2, hryf: 0.012, gljai: 0.25, tvihlida: true }), br = useVef({ a: '#64a8c8', b: '#34708e', tid: 1.6, hryf: 0.005, gljai: 0.8, tvihlida: true }), hi = useVef({ a: '#d99a8c', b: '#8a3a40', tid: 3, hryf: 0.03, gljai: 0.6, tvihlida: true }), po = useVef({ a: '#bfa595', b: '#7a5d52', tid: 2.4, hryf: 0.02, gljai: 0.3, tvihlida: true }), fi = useVef({ a: '#a8604c', b: '#743a34', tid: 1.5, hryf: 0.03, gljai: 0.3, tvihlida: true }), hu = useVef({ a: '#b87a60', b: '#8a5444', tid: 4, hryf: 0.012, gljai: 0.2, tvihlida: true })
  const df = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b9a8f0', transparent: true, opacity: 0.6, roughness: 0.35, clearcoat: 0.5, depthWrite: false }), []), st = useVef({ a: '#e8a04a', b: '#9a5a1e', tid: 5, hryf: 0.06, gljai: 0.4 }), kalk = useVef({ a: '#e4dcc0', b: '#a89868', tid: 5, hryf: 0.08, gljai: 0.1 }), nal = useMemo(() => new THREE.CylinderGeometry(0.008, 0.026, 0.5, 6), []), lit = useMemo(() => ['#d99a8c', '#df4f48', '#b87a60', '#c84a40', '#a8604c', '#b04038'].map((c) => new THREE.Color(c)), [])
  useFrame(() => { hi.color.copy(lit[0]).lerp(lit[1], B.current); hu.color.copy(lit[2]).lerp(lit[3], B.current); fi.color.copy(lit[4]).lerp(lit[5], B.current * 0.8) })
  /** Hnúturinn étur sig inn í beinið ofan við liðinn. */
  const nart = (x: number, k: number) => 0.62 * H.current * Math.exp(-(((x + 1.15) / 0.42) ** 2)) * Math.exp(-((k / 0.3) ** 2))
  const pokiInn = (x: number) => 1.32 + (0.42 + 0.3 * B.current) * Math.pow(Math.sin(Math.PI * bil(x)), 0.7), tykkt = (x: number) => (0.09 + 0.2 * B.current) * Math.min(1, Math.sin(Math.PI * bil(x)) * 3) * (1 + 0.25 * B.current * Math.sin(x * 14))
  const lykB = () => B.current, lykH = () => H.current, inni = (x: number) => (x > P0 && x < P1 ? Math.max(bein(x), pokiInn(x) + 0.13) : bein(x)), HUD = (x: number) => 2.62 + 0.28 * B.current * Math.exp(-((x / 2.2) ** 2)) + 0.05 * Math.sin(x * 0.8)
  /** Staður í liðholinu, á milli brjósks og liðhimnu. */
  const hol = (i: number, f: number) => { const x = lerp(-1.25, 1.2, slembi(i, 20 + f)), h = i % 2 ? 1 : -1, r0 = bein(x) + 0.16, r1 = pokiInn(x) - tykkt(x) - 0.05; return { x, y: h * lerp(Math.min(r0, r1), r1, slembi(i, 21 + f)), h } }
  /** Daufkyrningur skríður úr liðhimnunni inn í liðholið. n er númer kjarnableðils eða -1 fyrir frumuna sjálfa. */
  const daufk = (i: number, t: number, o: THREE.Object3D, n: number) => { const k = mjuk(slembi(i, 12) * 0.6, slembi(i, 12) * 0.6 + 0.35, B.current), p = hol(i, 6), u = mjuk(0, 0.35, (slembi(i, 13) + t * 0.05) % 1), r = pokiInn(p.x) - tykkt(p.x) - 0.17; o.position.set(p.x + 0.05 * Math.sin(t * 0.8 + i), lerp(p.h * (pokiInn(p.x) - 0.1), p.h * Math.min(Math.abs(p.y), r), u), 0.42); if (n >= 0) { const w = n * 2.1 + i; o.position.x += Math.cos(w) * 0.06; o.position.y += Math.sin(w) * 0.06 } return Math.max(0.001, k) }
  return <group position={sima ? [0.1, 0.9, 0] : [0.75, 0.25, 0]} scale={sima ? 0.52 : 0.95}>
    <Lag x0={X0} x1={-0.2} n={170} m={36} inn={() => 0} ut={(u, k) => { const x = X(u, X0, -0.2); return HOFUD(x) - nart(x, k) }} efni={be} lykill={lykH} /><Lag x0={0.2} x1={X1} n={170} m={36} inn={() => 0} ut={(u) => BOTN(X(u, 0.2, X1))} efni={be} lykill={() => 0} />
    <Lag x0={-1.15} x1={-0.06} n={90} m={36} inn={(u) => HOFUD(X(u, -1.15, -0.06))} ut={(u) => HOFUD(X(u, -1.15, -0.06) - 0.14) + 0.03 * (1 - u) - 0.3 * H.current * Math.exp(-(((u - 0.15) / 0.2) ** 2))} efni={br} lykill={lykH} /><Lag x0={0.05} x1={0.42} n={60} m={36} inn={(u) => BOTN(X(u, 0.05, 0.42))} ut={(u) => BOTN(X(u, 0.05, 0.42) + 0.15) * 0.99} efni={br} lykill={() => 0} />
    <Lag x0={P0} x1={P1} n={80} m={36} inn={(u) => pokiInn(X(u, P0, P1)) - tykkt(X(u, P0, P1))} ut={(u) => pokiInn(X(u, P0, P1))} efni={hi} lykill={lykB} /><Lag x0={P0} x1={P1} n={80} m={36} inn={(u) => pokiInn(X(u, P0, P1))} ut={(u) => pokiInn(X(u, P0, P1)) + 0.13} efni={po} lykill={lykB} />
    <Lag x0={X0} x1={X1} n={130} m={36} inn={(u) => inni(X(u)) + 0.01} ut={(u) => HUD(X(u))} efni={fi} lykill={lykB} /><Lag x0={X0} x1={X1} n={90} m={36} inn={(u) => HUD(X(u))} ut={(u) => HUD(X(u)) + 0.13} efni={hu} lykill={lykB} />
    {/* Uppleyst þvagsýra */}
    <Agnir n={110} litur="#ffcf70" ljos={0.4} r={0.035} f={(i, t, o) => { if (slembi(i, 1) > U.current) return false; const p = hol(i, 0); o.position.set(p.x + 0.06 * Math.sin(t + i), p.y + 0.05 * Math.cos(t * 1.2 + i), 0.12 + 0.2 * slembi(i, 2)) }} />
    {/* Nálarlaga kristallar */}
    <Agnir n={130} litur="#fff4c8" ljos={0.35} f={(i, t, o) => { const k = mjuk(slembi(i, 3) * 0.8, slembi(i, 3) * 0.8 + 0.2, KR.current); if (k < 0.03) return false; const p = hol(i, 2); o.position.set(p.x, p.y, 0.1 + 0.25 * slembi(i, 4)); o.rotation.set(slembi(i, 5) * 0.8, 0, slembi(i, 6) * 6.283 + 0.05 * Math.sin(t + i)); o.scale.set(1, k * (0.55 + 0.6 * slembi(i, 7)), 1) }}><primitive object={nal} attach="geometry" /></Agnir>
    {/* Stórfrumur í liðhimnunni og bólguboð frá þeim */}
    <Blodrur n={8} e={st} f={(i, t, o) => { const x = -1.2 + (i >> 1) * 0.78, k = 0.35 + 0.65 * B.current; o.position.set(x, (i % 2 ? 1 : -1) * (pokiInn(x) - 0.06 - tykkt(x) * 0.6), 0.14); o.rotation.set(0, i, 0.2 * Math.sin(t + i)); o.scale.set(0.85 * k, 0.6 * k, 0.6 * k) }} />
    <Agnir n={90} litur="#ff7a4a" ljos={0.8} r={0.035} f={(i, t, o) => { if (slembi(i, 8) > B.current) return false; const x = -1.2 + ((i % 8) >> 1) * 0.78, h = i % 2 ? 1 : -1, u = (slembi(i, 9) + t * 0.14) % 1; o.position.set(x + (slembi(i, 10) - 0.5) * 1.3 * u, h * (pokiInn(x) - 0.1 + (slembi(i, 11) - 0.35) * u), 0.3); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    {/* Daufkyrningar með deildan kjarna og kristal inni í sér */}
    <Blodrur n={22} e={df} f={(i, t, o) => { o.scale.setScalar(0.66 * daufk(i, t, o, -1)) }} />
    <Agnir n={66} litur="#5a3a9a" ljos={0.1} r={0.054} f={(i, t, o) => { o.scale.setScalar(daufk(i % 22, t, o, Math.floor(i / 22))) }} />
    <Agnir n={22} litur="#fff4c8" ljos={0.5} f={(i, t, o) => { if (i % 3 === 2) return false; const k = daufk(i, t, o, -1); o.position.z += 0.16; o.rotation.set(0, 0, i * 1.7); o.scale.set(1, 0.55 * k, 1) }}><primitive object={nal} attach="geometry" /></Agnir>
    {/* Hnútur úr kristöllum við beinið og undir húðinni */}
    <Blodrur n={130} e={kalk} f={(i, _t, o) => { const undir = i > 85, c = undir ? [1, 2.28, 0.05] : [-1.2, 1.35, 0.05], k = mjuk(slembi(i, 14) * 0.5, slembi(i, 14) * 0.5 + 0.5, H.current), w = slembi(i, 15) * 6.283, r = Math.sqrt(slembi(i, 16)); o.position.set(c[0] + Math.cos(w) * r * 0.64, c[1] + Math.sin(w) * r * (undir ? 0.24 : 0.5), c[2] + 0.16 * (1 - r)); o.rotation.set(i, i * 2, 0); o.scale.set(Math.max(0.001, 0.62 * k), Math.max(0.001, 0.45 * k), Math.max(0.001, 0.5 * k)) }} />
    <Merki position={a.h === 1 ? [-1.2, 1.5, 0.4] : [0.3, a.b > 0.5 ? 1.75 : 1.5, 0.4]} hlid={a.h === 1 || sima ? -60 : 50} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[-3.1, 0, 0.3]} texti="Ristarbein" flokkur="daufur" /><Merki position={[3.3, 0, 0.3]} texti="Stóratá" flokkur="daufur" /><Merki position={[-0.45, -0.9, 0.2]} hlid={-120} texti="Brjósk" flokkur="lina" />
  </group>
}
