import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'
import { Lag, type Leid } from './sameiginlegt/pipa'

/** gu: stærð gúlpsins. el: brotnar teygjuþræðir. ak: fituskellur. se: blóðsegi í gúlpnum. by: átfrumur í veggnum. ro: rof. st: stoðnet. gr: gerviæð. */
const STIG = [
  { gu: 0, el: 0, ak: 0, se: 0, by: 0, ro: 0, st: 0, gr: 0, merki: 'Eðlileg vídd', veggur: 'Heilir teygjuþræðir' },
  { gu: 0.05, el: 0.12, ak: 1, se: 0, by: 0.6, ro: 0, st: 0, gr: 0, merki: 'Fituskellur í veggnum', veggur: 'Átfrumur koma' },
  { gu: 0.42, el: 0.55, ak: 1, se: 0.2, by: 1, ro: 0, st: 0, gr: 0, merki: 'Æðin víkkar', veggur: 'Þræðirnir brotna' },
  { gu: 0.86, el: 0.88, ak: 1, se: 1, by: 0.8, ro: 0, st: 0, gr: 0, merki: 'Meira en 5,5 cm', veggur: 'Fáir þræðir eftir' },
  { gu: 1, el: 1, ak: 1, se: 0.8, by: 0.8, ro: 1, st: 0, gr: 0, merki: 'Veggurinn rifnar', veggur: 'Veggurinn heldur ekki' },
  { gu: 0.66, el: 0.88, ak: 1, se: 1, by: 0.4, ro: 0, st: 1, gr: 0, merki: 'Blóðið fer um stoðnetið', veggur: 'Minna álag á vegginn' },
  { gu: 0, el: 0.2, ak: 0.3, se: 0, by: 0.1, ro: 0, st: 0, gr: 1, merki: 'Gerviæð saumuð í', veggur: 'Gerviefni í stað veggjar' },
]
const X0 = -2.9, X1 = 1.7, R0 = 0.6, MID = 0.56, TAU = Math.PI * 2
const bunga = (u: number) => Math.exp(-(((u - MID) / (u < MID ? 0.17 : 0.15)) ** 2))
/** Mjaðmaslagæðarnar tvær: miðlína og þvervigur. */
const grein = (m: number): Leid => { const dx = 1.55, dy = 0.92 * m, l = Math.hypot(dx, dy); return (u) => [1.5 + dx * u, 0.32 * m + dy * u * (0.75 + 0.25 * u), -dy / l, dx / l] }
const GREIN = [grein(1), grein(-1)], NB = 6
/** Kviðarhluti ósæðarinnar, opinn að framan, og stækkaður veggur við hliðina. */
export function Gulpur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), GU = useMjukt(a.gu, 0.55), EL = useMjukt(a.el, 0.5), AK = useMjukt(a.ak, 0.6), SE = useMjukt(a.se, 0.5), BY = useMjukt(a.by, 0.6), RO = useMjukt(a.ro, 1.1), ST = useMjukt(a.st, 0.6), GR = useMjukt(a.gr, 0.8), T = useRef(0), pu = useRef(0), stika = useRef<THREE.Group>(null)
  const innsta = useVef({ a: '#c87a70', b: '#96484a', tid: 3, hryf: 0.01, gljai: 0.7, tvihlida: true }), mid = useVef({ a: '#b04a48', b: '#7a2a30', tid: 5, hryf: 0.015, gljai: 0.4, tvihlida: true }), yst = useVef({ a: '#c8a890', b: '#96745e', tid: 6, hryf: 0.02, gljai: 0.3, tvihlida: true }), fita = useVef({ a: '#d8b45a', b: '#a47c30', tid: 4, hryf: 0.03, gljai: 0.5, tvihlida: true }), segi = useVef({ a: '#7a2228', b: '#4a1218', tid: 3, hryf: 0.03, gljai: 0.3, tvihlida: true }), segi2 = useVef({ a: '#a8564a', b: '#74322e', tid: 3, hryf: 0.03, gljai: 0.3, tvihlida: true }), teygja = useVef({ a: '#d8b84a', b: '#a07c20', tid: 4, hryf: 0.01, gljai: 0.6, tvihlida: true }), vodvi = useVef({ a: '#c0605c', b: '#8a343a', tid: 4, hryf: 0.01, gljai: 0.4 }), atf = useVef({ a: '#8a78c8', b: '#54448c', tid: 4, hryf: 0.02, gljai: 0.4 }), gervi = useVef({ a: '#b0b8c4', b: '#7c8694', tid: 8, hryf: 0.01, gljai: 0.3, tvihlida: true })
  const e = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.4, ...x }), g = { transparent: true, depthWrite: false }
    return { rk: m('#b8242c'), aed: m('#b04a48'), dukur: m('#8a9ab0', { ...g, opacity: 0.4, side: THREE.DoubleSide }), virr: m('#98a4b4', { metalness: 0.75, roughness: 0.3 }), bak: m('#5a2a34', { roughness: 0.8, clearcoat: 0.1 }), lina: m('#d8c8b8', { roughness: 0.6 }) }
  }, [])
  const G = useMemo(() => {
    const V = THREE.Vector3, zik = (r: number, n: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: n * 2 }, (_, i) => { const w = (i / (n * 2)) * TAU; return new V(i % 2 ? 0.13 : -0.13, Math.cos(w) * r, Math.sin(w) * r) }), true, 'catmullrom', 0.15), 160, 0.018, 8, true)
    const ut = (m: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V(-2.2, 0.72 * m, -0.05), new V(-2.18, 1.1 * m, -0.1), new V(-1.95, 1.55 * m, -0.2)]), 30, 0.17, 20)
    return { zik: zik(0.53, 9), zikl: zik(0.3, 6), nyr: [ut(1), ut(-1)], saumur: new THREE.TorusGeometry(R0 + 0.24, 0.03, 10, 60).rotateY(Math.PI / 2), kula: new THREE.SphereGeometry(1, 24, 18), stong: new THREE.CylinderGeometry(0.018, 0.018, 1, 10).rotateZ(Math.PI / 2), fl: new THREE.CapsuleGeometry(0.075, 0.42, 8, 16) }
  }, [])
  /** Innri geisli æðarinnar. Hún þenst örlítið við hvern hjartslátt. */
  const gl = (u: number) => u > 0.2 && u < 0.93 ? GR.current : 0
  const R = (u: number) => (R0 + 1.32 * GU.current * bunga(u)) * (1 + 0.03 * pu.current * (1 - 0.6 * EL.current * bunga(u)))
  const thm = (u: number) => 0.17 * (1 - 0.68 * EL.current * bunga(u))
  /** Rifan er hægra megin í gúlpnum. Þar verða lögin að engu. */
  const gat = (u: number, k: number) => 1 - RO.current * mjuk(0.055, 0.03, Math.abs(u - 0.6)) * mjuk(0.3, 0.12, k)
  const th = (u: number, k: number) => gat(u, k) * (1 - mjuk(0.3, 0.7, gl(u)))
  const holr = (u: number) => R(u) - SE.current * 0.98 * GU.current * bunga(u)
  const lyk = () => GU.current * 7 + EL.current * 3 + AK.current * 2 + SE.current * 5 + RO.current * 3 + GR.current * 11 + pu.current * 0.09
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const q = (T.current * 1.05) % 1; pu.current = Math.exp(-(((q - 0.16) / 0.1) ** 2)) + 0.3 * Math.exp(-(((q - 0.42) / 0.12) ** 2))
    if (stika.current) { const r = R(MID) + 0.34; stika.current.scale.x = r * 2 } e.dukur.opacity = 0.42 * mjuk(0.3, 0.9, ST.current)
  })
  const virk = stig || s, brot = (j: number, u: number) => mjuk(-0.1, 0.1, EL.current * 1.12 - (0.12 + 0.88 * slembi(j * 17 + Math.floor(u * 7 + slembi(j, 3)), 4)))
  const bx = (j: number) => -0.62 + j * 0.25, sveigja = (j: number, u: number) => (0.045 + 0.05 * EL.current) * Math.sin(u * 16 + j * 1.9)
  return <group position={sima ? [-0.72, 0.62, 0] : [-0.05, 0.08, 0]} scale={sima ? 0.54 : 0.98}>
    <group position={[-0.3, 0, 0]} rotation={[0, sima ? 0 : 0.1, 0]}>
      <group rotation={[0, 0, -Math.PI / 2]}>
        <Lag x0={X0} x1={X1} n={60} m={30} inn={(u) => R(u)} ut={(u, k) => R(u) + 0.06 * th(u, k)} efni={innsta} lykill={lyk} />
        <Lag x0={X0} x1={X1} n={60} m={30} inn={(u, k) => R(u) + 0.06 * th(u, k)} ut={(u, k) => R(u) + (0.06 + thm(u)) * th(u, k)} efni={mid} lykill={lyk} />
        <Lag x0={X0} x1={X1} n={60} m={30} inn={(u, k) => R(u) + (0.06 + thm(u)) * th(u, k)} ut={(u, k) => R(u) + (0.15 + thm(u)) * th(u, k)} efni={yst} lykill={lyk} />
        {/* Fituskellur og lagskiptur blóðsegi innan á veggnum */}
        <Lag x0={X0} x1={X1} n={70} m={30} inn={(u, k) => R(u) + 0.02 - 0.15 * AK.current * Math.max(0, Math.sin(u * 19 + 2.2 * Math.sin(k * 5))) * mjuk(0.12, 0.3, u) * (1 - gl(u)) * gat(u, k)} ut={(u) => R(u) + 0.02} efni={fita} lykill={lyk} />
        <Lag x0={X0} x1={X1} n={60} m={30} inn={(u, k) => lerp(R(u) + 0.03, lerp(R(u), holr(u), 0.5), mjuk(0.04, 0.3, SE.current * GU.current * bunga(u)) * gat(u, k))} ut={(u) => R(u) + 0.03} efni={segi} lykill={lyk} />
        <Lag x0={X0} x1={X1} n={60} m={30} inn={(u, k) => lerp(R(u) + 0.04, holr(u), mjuk(0.04, 0.3, SE.current * GU.current * bunga(u)) * gat(u, k))} ut={(u, k) => lerp(R(u) + 0.04, lerp(R(u), holr(u), 0.5) + 0.004, mjuk(0.04, 0.3, SE.current * GU.current * bunga(u)) * gat(u, k))} efni={segi2} lykill={lyk} />
        {GREIN.map((l, i) => <group key={i}><Lag n={26} m={26} inn={() => 0.34} ut={() => 0.4} efni={innsta} lykill={() => 1} leid={l} /><Lag n={26} m={26} inn={() => 0.4} ut={() => 0.56} efni={mid} lykill={() => 1} leid={l} /></group>)}
        {G.nyr.map((g, i) => <mesh key={i} geometry={g} material={e.aed} raycast={() => null} />)}
        {/* Gerviæð með riffluðum vegg, saumuð við heila æð */}
        <Lag x0={X0} x1={X1} n={200} m={26} inn={(u) => (gl(u) > 0.05 ? R0 - 0.01 : R(u) + 0.03)} ut={(u) => (gl(u) > 0.05 ? R0 - 0.01 + (0.2 + 0.035 * Math.sin(u * 190)) * mjuk(0.3, 0.9, GR.current) : R(u) + 0.03)} efni={gervi} lykill={() => Math.round(GR.current * 40) + GU.current * 7} />
        <Agnir n={2} litur="#3a6ac8" ljos={0.15} f={(i, _t, o) => { if (GR.current < 0.6) return false; o.position.set(lerp(X0, X1, i ? 0.93 : 0.2), 0, -0.02); o.scale.setScalar(mjuk(0.6, 1, GR.current)) }}><torusGeometry args={[R0 + 0.21, 0.028, 10, 60, Math.PI]} /></Agnir>
        {/* Stoðnet klætt dúk. Það er þrætt upp að neðan. */}
        <Lag x0={X0} x1={X1} n={40} m={30} inn={(u) => (u > 0.24 ? 0.535 : 0.6)} ut={(u) => (u > 0.24 ? 0.55 : 0.6)} efni={e.dukur} lykill={() => 1} />
        <Eintok n={12} geo={G.zik} efni={e.virr} f={(i, o) => { const k = mjuk(i * 0.05, 0.4 + i * 0.05, ST.current); if (k < 0.03) return false; const x = lerp(1.45, -1.75, i / 11); o.position.set(lerp(2.6, x, k), 0, 0); o.scale.set(1, lerp(0.35, 1, k), lerp(0.35, 1, k)) }} />
        <Eintok n={8} geo={G.zikl} efni={e.virr} f={(i, o) => { const k = mjuk(0.5, 0.95, ST.current); if (k < 0.03) return false; const m = i % 2, L = GREIN[m](0.2 + Math.floor(i / 2) * 0.22); o.position.set(L[0], L[1], 0); o.rotation.z = (m ? -1 : 1) * 0.55; o.scale.setScalar(k) }} />
        {/* Blóðið streymir niður og skiptist. Í gúlpnum hægist á því og það hringsólar. */}
        <Eintok n={190} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => {
          const u = (slembi(i, 1) + t * 0.13 + 0.012 * pu.current) % 1, w = slembi(i, 2) * TAU, r0 = Math.sqrt(slembi(i, 3)), m = i % 2
          if (u < 0.74) { const v = u / 0.74, r = r0 * (lerp(holr(v), 0.5, mjuk(0.4, 0.9, ST.current)) - 0.13); o.position.set(lerp(X0, X1, v), Math.cos(w) * r, Math.sin(w) * r * 0.75 - 0.05) } else { const v = (u - 0.74) / 0.26, L = GREIN[m](v), r = r0 * 0.24, h = Math.cos(w) * r; o.position.set(L[0] + L[2] * h, lerp(Math.cos(w) * r0 * 0.4, L[1] + L[3] * h, mjuk(0, 0.25, v)), Math.sin(w) * r * 0.7) }
          o.rotation.set(t * 0.8 + i, i, 0); o.scale.setScalar(0.095 * Math.min(1, u * 14, (1 - u) * 14))
        }} />
        {/* Blóð út um rifuna */}
        <Eintok n={110} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { if (slembi(i, 5) > RO.current * 1.1 - 0.1) return false; const u = (slembi(i, 6) + t * 0.3) % 1, w = (slembi(i, 7) - 0.5) * 1.9, d = 1.35 * Math.sqrt(u); o.position.set(lerp(X0, X1, 0.6) + Math.sin(w) * d * 0.95 + 0.35 * u, R(0.6) - 0.12 + Math.cos(w) * d * 0.72, 0.15 + 0.35 * (slembi(i, 8) - 0.5)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 8, (1 - u) * 5)) }} />
      </group>
      {/* Mælistika þvert yfir breiðasta staðinn */}
      <group ref={stika} position={[0, -lerp(X0, X1, MID), 0.95]}><mesh geometry={G.stong} material={e.lina} raycast={() => null} /></group>
      <Merki position={[0, -lerp(X0, X1, MID) - 0.3, 1]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <><Merki position={[-1.35, 2.05, 0]} hlid={0} texti="Nýrnaslagæð" flokkur="daufur" /><Merki position={[0, -2.95, 0.4]} texti="Mjaðmaslagæðar" flokkur="daufur" />{a.se >= 0.8 && <Merki position={[-1.15, 0.85, 0.5]} hlid={-70} texti="Blóðsegi" flokkur="lina daufur" />}</>}
    </group>
    {/* Miðlag veggjarins stækkað */}
    <group position={sima ? [3.85, 0.5, 0] : [3.8, 0.25, 0]} scale={sima ? 0.95 : 1}>
      <group position={[0, 0, -0.22]}><Bordi n={30} m={8} dypt={0.3} bunga={0.03} f={(u) => { const y = lerp(1.5, -1.5, u), w = 0.86 * Math.min(1, 3.4 * Math.sqrt(Math.max(0, u * (1 - u)))); return [-w, y, w, y] }} efni={e.bak} lykill={() => 1} /></group>
      <Eintok n={35} geo={G.fl} efni={vodvi} f={(i, o) => { const j = i % 5, l = Math.floor(i / 5), u = (l + 0.5 + 0.5 * (j % 2)) / 7.5; if (u > 0.95 || slembi(i, 9) < 0.62 * EL.current) return false; o.position.set(bx(j) + 0.125 + sveigja(j, u), lerp(-1.4, 1.4, u), 0.07); o.rotation.z = 0.08 * Math.sin(i * 3); o.scale.set(0.9, 0.72, 0.7) }} />
      {Array.from({ length: NB }, (_, j) => <Bordi key={j} n={110} m={4} dypt={0.12} bunga={0.05} f={(u) => { const y = lerp(-1.42, 1.42, u) * (Math.abs(bx(j)) > 0.5 ? 0.9 : 1), w = 0.036 * (1 - brot(j, u)) * Math.min(1, u * 30, (1 - u) * 30), x = bx(j) + sveigja(j, u); return [x - w, y, x + w, y] }} efni={teygja} lykill={() => EL.current * 6} />)}
      <Eintok n={7} geo={bf.einkirningur} efni={atf} f={(i, o, t) => { const k = mjuk(i * 0.1, i * 0.1 + 0.3, BY.current); if (k < 0.03) return false; o.position.set(lerp(-1, -0.5 + 0.95 * slembi(i, 11), k) + 0.04 * Math.sin(t + i), lerp(-1.2, 1.2, (i + 0.5) / 7), 0.24); o.rotation.set(0.2 * Math.sin(t * 0.7 + i), 0.2 * i, i); o.scale.setScalar(0.24 * k) }} />
      <Agnir n={40} litur="#5ae0c8" ljos={0.7} f={(i, t, o) => { const j = i % 7, k = mjuk(j * 0.1 + 0.2, j * 0.1 + 0.4, BY.current); if (k < 0.1) return false; const u = (slembi(i, 12) + t * 0.35) % 1, w = slembi(i, 13) * TAU, d = 0.18 + 0.34 * u; o.position.set(-0.5 + 0.95 * slembi(j, 11) + Math.cos(w) * d, lerp(-1.2, 1.2, (j + 0.5) / 7) + Math.sin(w) * d, 0.26); if (Math.abs(o.position.x) > 0.8 || Math.abs(o.position.y) > 1.35) return false; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.035 * Math.min(1, u * 6, (1 - u) * 4)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Merki position={[0, 1.85, 0.2]} texti={sima ? 'Veggurinn' : 'Miðlag veggjarins'} flokkur="daufur" />
      {!sima && <Merki position={[0, -1.85, 0.2]} texti={a.veggur} flokkur={virk ? 'fremst' : ''} />}
    </group>
  </group>
}
