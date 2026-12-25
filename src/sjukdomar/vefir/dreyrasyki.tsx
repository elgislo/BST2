import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Lag } from './sameiginlegt/pipa'

/** at: þáttur VIII til staðar. em: mótefnið emicizumab. ta: blóðflögutappi. fi: fíbrínnet. le: leki. bl: blóð í liðnum. c: brjósk. hi: bólga í liðhimnu. ja: járn úr blóði. */
const STIG = [
  { at: 1, em: 0, ta: 1, fi: 1, le: 0, bl: 0, c: 1, hi: 0, ja: 0, merki: 'Fíbrínnet lokar gatinu', bru: 'Þáttur VIII heldur þeim saman', lid: 'Heill liður' },
  { at: 0, em: 0, ta: 1, fi: 0.12, le: 0.3, bl: 0, c: 1, hi: 0, ja: 0, merki: 'Tappi án nets', bru: 'Þátt VIII vantar', lid: 'Heill liður' },
  { at: 0, em: 0, ta: 0.4, fi: 0.05, le: 1, bl: 0.15, c: 1, hi: 0.05, ja: 0, merki: 'Tappinn losnar', bru: 'Þátt VIII vantar', lid: 'Heill liður' },
  { at: 0, em: 0, ta: 0.4, fi: 0.05, le: 1, bl: 1, c: 0.85, hi: 0.55, ja: 0.35, merki: 'Blæðir áfram', bru: 'Þátt VIII vantar', lid: 'Blóð fyllir liðinn' },
  { at: 0, em: 0, ta: 0.5, fi: 0.05, le: 0.7, bl: 0.3, c: 0.12, hi: 1, ja: 1, merki: 'Blæðir aftur og aftur', bru: 'Þátt VIII vantar', lid: 'Brjóskið er eytt' },
  { at: 0, em: 1, ta: 1, fi: 0.85, le: 0, bl: 0, c: 1, hi: 0, ja: 0, merki: 'Fíbrínnet lokar gatinu', bru: 'Mótefnið heldur þeim saman', lid: 'Heill liður' },
]
const VX0 = -3.05, VX1 = 1.55, R0 = 0.72, R1 = 0.94, HX = -0.75, HR = 0.42
const GAT = `if(length((vO-vec3(${HX},.8,0.))*vec3(1.,.7,.85)+.09*vec3(sin(vO.z*19.),0.,sin(vO.x*17.)))<${HR}) discard;`
/** Lögun beinendanna í hnénu eftir fjarlægð frá enda. */
const kula = (d: number) => (d <= 0 ? 0 : d < 1.3 ? 2.02 * Math.sqrt(Math.max(0, 1 - (1 - d / 1.3) ** 2)) : lerp(2.02, 1.05, mjuk(1.3, 3.5, d)))
const flot = (d: number) => (d <= 0 ? 0 : d < 0.42 ? 1.98 * Math.pow(d / 0.42, 0.2) : lerp(1.98, 0.95, mjuk(0.42, 2.7, d)))
const BR = 0.31, LB = 3.4
/** Hnúðótt prótein úr kúlum. */
const klumpur = (n: number, r: number, f: number) => mergeGeometries([new THREE.SphereGeometry(r * 0.82, 20, 14), ...gull(n).map((q, i) => new THREE.SphereGeometry(r * (0.34 + 0.14 * slembi(i, f)), 12, 9).translate(q.x * r * 0.72, q.y * r * 0.72, q.z * r * 0.72))])
export function Storknun({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const AT = useMjukt(a.at, 0.9), EM = useMjukt(a.em, 0.8), TA = useMjukt(a.ta, 0.6), FI = useMjukt(a.fi, a.fi > 0.5 ? 0.45 : 0.8), LE = useMjukt(a.le, 0.7), BL = useMjukt(a.bl, 0.5), C = useMjukt(a.c, 0.5), HI = useMjukt(a.hi, 0.5), JA = useMjukt(a.ja, 0.5), T = useRef(0), nedri = useRef<THREE.Group>(null), a8 = useRef<THREE.Mesh>(null), ab = useRef<THREE.Group>(null), a9 = useRef<THREE.Mesh>(null), a10 = useRef<THREE.Mesh>(null)
  const { e: veggur } = useBodefni({ a: '#d88a80', b: '#a04c4c', tid: 3, hryf: 0.02, gljai: 0.5, tvihlida: true }, 'dreyraveggur', GAT, { kX: 0 }), { e: thel } = useBodefni({ a: '#ecb0a4', b: '#c07870', tid: 4, hryf: 0.01, gljai: 0.8, tvihlida: true }, 'dreyrathel', GAT, { kX: 0 })
  const e = { rk: useVef({ a: '#cc262c', b: '#8a1218', tid: 6, hryf: 0.01, gljai: 0.5 }), flaga: useVef({ a: '#e8c890', b: '#b08a50', tid: 6, hryf: 0.05, gljai: 0.4 }), fib: useVef({ a: '#f2e6c0', b: '#c0a868', tid: 6, hryf: 0.01, gljai: 0.5 }), koll: useVef({ a: '#f0d8cc', b: '#c09888', tid: 5, hryf: 0.01 }), himna: useVef({ a: '#e4bc84', b: '#b48848', tid: 4, hryf: 0.05, gljai: 0.4 }), p9: useVef({ a: '#4a8ae0', b: '#28509c', tid: 6, hryf: 0.04, gljai: 0.5 }), p10: useVef({ a: '#e89038', b: '#a85a18', tid: 6, hryf: 0.04, gljai: 0.5 }), p8: useVef({ a: '#4ab868', b: '#227840', tid: 6, hryf: 0.04, gljai: 0.5 }), mot: useVef({ a: '#b070d8', b: '#6c3a94', tid: 6, hryf: 0.04, gljai: 0.5 }), bein: useVef({ a: '#dccaa0', b: '#98784a', tid: 5, hryf: 0.05, gljai: 0.2, tvihlida: true }), brjosk: useVef({ a: '#6fb4d2', b: '#397a98', tid: 2, hryf: 0.008, gljai: 0.85, tvihlida: true }), lidhimna: useVef({ a: '#d99a8c', b: '#8a3a40', tid: 3, hryf: 0.05, gljai: 0.6, tvihlida: true }), poki: useVef({ a: '#bfa595', b: '#7a5d52', tid: 2.4, hryf: 0.02, gljai: 0.3, tvihlida: true }), blod: useVef({ a: '#a81820', b: '#640a10', tid: 2, hryf: 0.02, gljai: 1, tvihlida: true }) }
  const G = useMemo(() => {
    const thr = Array.from({ length: 46 }, (_, i) => { const w = slembi(i, 1) * 6.283, w2 = w + Math.PI * (0.55 + 0.9 * slembi(i, 2)), y = 0.74 + 0.42 * slembi(i, 3), r = HR * 1.12, z = 0.12, p1: P3 = [HX + Math.cos(w) * r, y + 0.08 * (slembi(i, 4) - 0.5), z + Math.sin(w) * 0.3], p2: P3 = [HX + Math.cos(w2) * r, y + 0.16 * (slembi(i, 5) - 0.5), z + Math.sin(w2) * 0.3], m: P3 = [(p1[0] + p2[0]) / 2 + 0.12 * (slembi(i, 6) - 0.5), y + 0.12 * (slembi(i, 7) - 0.3), z + 0.16 * (slembi(i, 8) - 0.3)]; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p1, m, p2].map((q) => new THREE.Vector3(...q))), 18, 0.014 + 0.012 * slembi(i, 9), 7) })
    const arm = (h: number) => new THREE.CapsuleGeometry(0.075, 0.42, 8, 14).rotateZ(h * 0.95).translate(-h * 0.24, 0.18, 0), mot = mergeGeometries([new THREE.CapsuleGeometry(0.085, 0.34, 8, 14).translate(0, -0.24, 0), arm(1), arm(-1), new THREE.SphereGeometry(0.1, 14, 10).translate(-0.44, 0.36, 0), new THREE.SphereGeometry(0.1, 14, 10).translate(0.44, 0.36, 0)])
    return { thr, mot, p9: klumpur(9, 0.27, 11), p10: klumpur(9, 0.3, 12), p8: klumpur(12, 0.34, 13), flaga: new THREE.IcosahedronGeometry(1, 3), kula: new THREE.SphereGeometry(1, 16, 12), koll: new THREE.CapsuleGeometry(0.02, 0.26, 4, 8), himna: new THREE.SphereGeometry(1, 60, 30, 0, Math.PI * 2, 0, Math.PI * 0.45), kleppr: Array.from({ length: 34 }, (_, i) => { const w = i * 2.4, r = Math.sqrt((i + 0.5) / 34); return [HX + Math.cos(w) * r * HR * 1.05, 0.78 + 0.3 * slembi(i, 14), 0.08 + Math.sin(w) * r * 0.28] as P3 }) }
  }, [])
  const L = useMemo(() => [new THREE.Color('#d99a8c'), new THREE.Color('#c84440'), new THREE.Color('#8a4a24')], []), virkni = () => Math.max(AT.current, EM.current)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, v = virkni(); if (nedri.current) nedri.current.position.x = -2 * BR * (1 - C.current)
    e.lidhimna.color.copy(L[0]).lerp(L[1], HI.current).lerp(L[2], 0.55 * JA.current)
    if (a8.current) { a8.current.visible = AT.current > 0.03; a8.current.scale.setScalar(Math.max(0.01, AT.current)); a8.current.position.set(0, lerp(1.1, 0.36, AT.current) + 0.02 * Math.sin(t * 1.4), 0.05) } if (ab.current) { ab.current.visible = EM.current > 0.03; ab.current.scale.setScalar(Math.max(0.01, EM.current)); ab.current.position.set(0, lerp(1.5, 0.92, EM.current) + 0.02 * Math.sin(t * 1.4), 0.12) }
    a9.current?.position.set(lerp(-1.15, -0.5, v) + 0.03 * Math.sin(t * 0.9), 0.28 + 0.03 * Math.sin(t * 1.1), 0); a10.current?.position.set(lerp(1.1, 0.5, v) + 0.03 * Math.cos(t * 0.8), 0.3 + 0.03 * Math.cos(t * 1.2), 0)
    a9.current?.rotation.set(0.2 * Math.sin(t * 0.5), t * 0.2, 0); a10.current?.rotation.set(0.2 * Math.cos(t * 0.5), -t * 0.2, 0)
    G.thr.forEach((_g, i) => { const m = net.current[i]; if (!m) return; const k = mjuk((i / 46) * 0.85, (i / 46) * 0.85 + 0.12, FI.current); m.visible = k > 0.05 })
  })
  const net = useRef<(THREE.Mesh | null)[]>([]), blodid = useRef<THREE.Group>(null), lyk = () => C.current * 5 + JA.current * 3, X = (u: number, p: number, q: number) => lerp(p, q, u)
  useFrame(() => { if (blodid.current) blodid.current.visible = BL.current > 0.03 })
  const thykk = (k: number, f: number) => BR * Math.max(0.02, C.current * (1 - 0.6 * (1 - C.current) * Math.sin(k * 3 + f)) + 0.16 * (1 - C.current) * C.current * 2 * Math.sin(k * 43 + f))
  const endi = (g: (d: number) => number, f: number) => <>
    <Lag x0={LB} x1={0} n={90} inn={() => 0} ut={(u) => g(X(u, LB, 0)) - 0.1 * (1 - C.current) * mjuk(1.2, 0.2, X(u, LB, 0)) * (0.5 + 0.5 * Math.sin(X(u, LB, 0) * 17))} efni={e.bein} lykill={lyk} />
    <Lag x0={1.25} x1={-0.44} n={90} m={70} inn={(u) => (X(u, 1.25, -0.44) > 0 ? g(X(u, 1.25, -0.44)) : 0)} ut={(u, k) => { const d = X(u, 1.25, -0.44), t = thykk(k, f) * mjuk(1.25, 0.8, d); return Math.max(d > 0 ? g(d) : 0, g(d + t)) }} efni={e.brjosk} lykill={lyk} />
  </>
  const poki = (x: number) => 2.14 + (0.36 + 0.62 * BL.current) * Math.sin(Math.PI * Math.min(1, Math.max(0, (x + 2.1) / 4.2))), tykkt = (x: number) => (0.09 + 0.3 * HI.current) * (1 + 0.35 * HI.current * Math.sin(x * 11)), lh = () => BL.current * 3 + HI.current * 7
  const innra = (x: number) => Math.max(0.05, poki(x) - tykkt(x)), virk = stig || s
  return <group position={sima ? [0, 1.95, 0] : [0.35, 0.1, 0]} scale={sima ? 0.52 : 1}>
    {/* Æð með gati. Hún er opin að framan. */}
    <group position={sima ? [0.75, -0.2, 0] : [0, -0.95, 0]}>
      <Lag x0={VX0} x1={VX1} inn={() => R0} ut={() => R0 + 0.05} efni={thel} lykill={() => 0} /><Lag x0={VX0} x1={VX1} inn={() => R0 + 0.05} ut={() => R1} efni={veggur} lykill={() => 0} />
      <Eintok n={44} geo={G.koll} efni={e.koll} kyrr f={(i, o) => { const w = (i / 44) * 6.283; o.position.set(HX + Math.cos(w) * HR * 1.06, 0.84 + 0.1 * (slembi(i, 15) - 0.5), Math.min(0.02, Math.sin(w) * HR * 1.05)); o.rotation.set(slembi(i, 16) * 0.8, 0, w + Math.PI / 2 + (slembi(i, 17) - 0.5) * 1.2) }} />
      <Eintok n={86} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { const u = (slembi(i, 18) + t * (0.05 + 0.03 * slembi(i, 19))) % 1, w = slembi(i, 20) * 6.283, r = 0.55 * Math.sqrt(slembi(i, 21)); o.position.set(lerp(VX0, VX1, u), Math.sin(w) * r, Math.cos(w) * r * 0.7 - 0.05); o.rotation.set(t * 0.5 + i, i * 2, t * 0.3); o.scale.setScalar(0.15 * Math.min(1, u * 14, (1 - u) * 14)) }} />
      {/* Blóð lekur út um gatið */}
      <Eintok n={60} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { if (slembi(i, 22) > LE.current) return false; const u = (slembi(i, 23) + t * 0.13) % 1, w = slembi(i, 24) * 6.283, d = mjuk(0.35, 1, u); o.position.set(HX - 0.5 * (1 - mjuk(0, 0.3, u)) + Math.cos(w) * (0.18 + 0.95 * d), lerp(0.1, 1.55, mjuk(0, 0.75, u)) - 0.3 * d * d, 0.1 + 0.4 * Math.sin(w) * d); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.15 * Math.min(1, u * 9, (1 - u) * 4)) }} />
      {/* Blóðflögur mynda tappa og fíbrín bindur hann */}
      <Eintok n={34} geo={G.flaga} efni={e.flaga} f={(i, o, t) => { const k = mjuk(slembi(i, 25) * 0.8, slembi(i, 25) * 0.8 + 0.2, TA.current); if (k < 0.03) { const u = (slembi(i, 26) + t * 0.15) % 1; if (LE.current < 0.5) return false; o.position.set(G.kleppr[i][0] + 0.7 * u * (slembi(i, 27) - 0.5), G.kleppr[i][1] + 1.1 * u, 0.2); o.rotation.set(t + i, i, 0); o.scale.set(0.12, 0.07, 0.11).multiplyScalar(1 - u); return } const p = G.kleppr[i]; o.position.set(p[0], p[1] + 0.02 * Math.sin(t * 2 + i) * (1 - FI.current), p[2]); o.rotation.set(i, i * 2, i * 3); o.scale.set(0.135, 0.085, 0.12).multiplyScalar(k) }} />
      <Agnir n={16} litur="#e8c890" ljos={0.05} f={(i, t, o) => { const u = (slembi(i, 28) + t * 0.06) % 1; o.position.set(lerp(VX0, VX1, u), -0.4 + 0.8 * slembi(i, 29), 0.35); o.rotation.set(t + i, i, 0); o.scale.set(1, 0.45, 1).multiplyScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><sphereGeometry args={[0.07, 14, 10]} /></Agnir>
      {G.thr.map((g, i) => <mesh key={i} ref={(m) => { net.current[i] = m }} geometry={g} material={e.fib} raycast={() => null} />)}
      <Eintok n={9} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o) => { const k = mjuk(0.4 + i * 0.05, 0.6 + i * 0.05, FI.current); if (k < 0.03) return false; const p = G.kleppr[i * 3]; o.position.set(p[0], p[1] + 0.12, p[2] + 0.18); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.13 * k) }} />
      <Merki position={[HX + (sima ? -0.9 : 0.35), sima ? -1.4 : 1.05, 0.4]} hlid={sima ? 0 : 36} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
    </group>
    {/* Storkuþættirnir á yfirborði blóðflögu, í mikilli stækkun */}
    <group position={sima ? [0, 2.2, 0] : [-0.75, 1.72, 0]} scale={sima ? 0.85 : 0.88}>
      <mesh geometry={G.himna} material={e.himna} position={[0, -0.5, -0.15]} scale={[2.05, 0.5, 0.7]} raycast={() => null} />
      <mesh ref={a9} geometry={G.p9} material={e.p9} raycast={() => null} /><mesh ref={a10} geometry={G.p10} material={e.p10} raycast={() => null} /><mesh ref={a8} geometry={G.p8} material={e.p8} raycast={() => null} /><group ref={ab}><mesh geometry={G.mot} material={e.mot} rotation={[0, 0, Math.PI]} raycast={() => null} /></group>
      {/* Virkur þáttur X losnar þegar þættirnir ná saman */}
      <Agnir n={26} litur="#ffa030" ljos={0.5} f={(i, t, o) => { if (slembi(i, 30) > virkni()) return false; const u = (slembi(i, 31) + t * 0.16) % 1; o.position.set(lerp(0.55, 1.5 * (slembi(i, 32) - 0.35), u) + 0.12 * Math.sin(u * 8 + i), lerp(0.35, -1.35, mjuk(0.1, 1, u)) + 0.35 * Math.sin(Math.PI * u), 0.6 + 0.25 * slembi(i, 33)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir>
      {!sima && <Merki position={[1.15, -0.42, 0.4]} hlid={60} texti="Yfirborð blóðflögu" flokkur="lina daufur" />}<Merki position={[-1.2, 0.1, 0.4]} texti="IX" /><Merki position={[1.2, 0.1, 0.4]} texti="X" /><Merki position={[0, sima ? 1.55 : 1.42, 0.2]} texti={a.bru} flokkur={virk ? 'fremst' : ''} />
    </group>
    {/* Hnéliður, opinn að framan */}
    <group position={sima ? [0.95, -3.05, 0] : [3.18, 0, 0]} rotation={[0.05, -0.2, 0]} scale={sima ? 0.36 : 0.55}>
      <group rotation={[0, 0, -Math.PI / 2]}>
        <group position={[-0.34, 0, 0]} scale={[-1, 1, 1]}>{endi(kula, 0)}</group><group ref={nedri}><group position={[0.34, 0, 0]}>{endi(flot, 1.4)}</group></group>
        <Lag x0={-2.1} x1={2.1} n={70} inn={(u) => innra(X(u, -2.1, 2.1))} ut={(u) => poki(X(u, -2.1, 2.1))} efni={e.lidhimna} lykill={lh} />
        <Lag x0={-2.3} x1={2.3} n={70} inn={(u) => poki(X(u, -2.3, 2.3))} ut={(u) => poki(X(u, -2.3, 2.3)) + 0.16} efni={e.poki} lykill={lh} />
        <group ref={blodid}><Lag x0={-2} x1={2} n={70} inn={(u) => innra(X(u, -2, 2)) * (1 - 0.42 * BL.current)} ut={(u) => innra(X(u, -2, 2)) - 0.02 - 2.2 * (1 - mjuk(0, 0.08, BL.current))} efni={e.blod} lykill={lh} /></group>
      </group>
      <Agnir n={70} litur="#d8242a" ljos={0.12} f={(i, t, o) => { if (slembi(i, 34) > BL.current) return false; const h = i % 2 ? 1 : -1; o.position.set(h * lerp(1.35, 2.6, slembi(i, 35)), (slembi(i, 36) - 0.5) * 2.2 + 0.05 * Math.sin(t + i), 0.15); o.rotation.set(t * 0.4 + i, i, 0); o.scale.set(1, 1, 0.45) }}><sphereGeometry args={[0.1, 12, 9]} /></Agnir>
      {/* Járn úr blóðinu safnast í liðhimnuna */}
      <Agnir n={60} litur="#6a3410" ljos={0.06} f={(i, _t, o) => { const k = mjuk(slembi(i, 37) * 0.7, slembi(i, 37) * 0.7 + 0.3, JA.current); if (k < 0.03) return false; const x = -1.7 + 3.4 * slembi(i, 38), h = i % 2 ? 1 : -1; o.position.set(h * lerp(innra(x), poki(x), slembi(i, 39)), -x, 0.06); o.scale.setScalar(k * (0.6 + 0.6 * slembi(i, 40))) }}><sphereGeometry args={[0.075, 10, 8]} /></Agnir>
      <Merki position={sima ? [-5, -0.6, 0.3] : [0, -3.95, 0.3]} texti={a.lid} flokkur={a.bl > 0.5 || a.c < 0.5 ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
