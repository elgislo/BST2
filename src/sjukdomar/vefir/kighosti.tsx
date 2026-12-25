import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** ba: bakteríur. ei: eitur. ta: tap á bifhærðum frumum. sl: slím. ho: styrkur hóstans. mo: mótefni. ly: sýklalyf. */
const STIG = [
  { ba: 0, ei: 0, ta: 0, sl: 0.08, ho: 0, mo: 0, ly: 0, merki: 'Bifhárin flytja slímið burt', kast: 'Rólegur andardráttur' },
  { ba: 0.6, ei: 0.3, ta: 0.12, sl: 0.25, ho: 0.25, mo: 0, ly: 0, merki: 'Bakterían festist á bifhárin', kast: 'Vægur hósti' },
  { ba: 1, ei: 1, ta: 0.62, sl: 1, ho: 1, mo: 0, ly: 0, merki: 'Bifhærðar frumur losna af', kast: 'Hóstakast og soghljóð' },
  { ba: 0.06, ei: 0.25, ta: 0.5, sl: 0.65, ho: 0.8, mo: 0, ly: 0, merki: 'Bakterían er að mestu farin', kast: 'Köstin halda áfram' },
  { ba: 0, ei: 0, ta: 0.08, sl: 0.18, ho: 0.18, mo: 0, ly: 0, merki: 'Ný bifhár vaxa', kast: 'Köstin fjara út' },
  { ba: 0, ei: 0.2, ta: 0.5, sl: 0.7, ho: 0.85, mo: 0, ly: 1, merki: 'Lyfið eyðir bakteríunni', kast: 'Köstin halda áfram' },
  { ba: 0.18, ei: 0.35, ta: 0.05, sl: 0.16, ho: 0.12, mo: 1, ly: 0, merki: 'Mótefni binda eitrið', kast: 'Vægur hósti' },
]
const NX = 13, NZ = 3, NB = NX * NZ, NH = 14, BR = 0.56, LOTA = 9.5, NS = 72
const FX = (c: number) => (c % NX) * BR - ((NX - 1) / 2) * BR + (Math.floor(c / NX) % 2) * 0.24, FZ = (c: number) => 0.35 - Math.floor(c / NX) * 0.62
/** Eitt hóstakast: sjö hóstar í röð án þess að anda að sér og svo löng, þröng innöndun. Jákvætt er loft út. */
const kast = (t: number, h: number) => {
  const x = ((t % LOTA) + LOTA) % LOTA, m = mjuk(0.02, 0.2, h), ro = 0.16 * Math.sin((x / LOTA) * Math.PI * 6), sog = mjuk(4.75, 5, x) * mjuk(6.4, 5.9, x)
  let k = 0; for (let i = 0; i < 7; i++) { const b = 1.6 + i * 0.42; if (x > b) k = Math.max(k, Math.exp(-(((x - b) / 0.15) ** 2)) * mjuk(b, b + 0.05, x) * (1 - 0.05 * i)) }
  return lerp(ro, (k - 0.75 * sog) * Math.max(0.3, h) + (x < 1.5 || x > 6.6 ? ro : 0), m)
}
/** Staður bakteríu i á bifhári. */
const BAK = Array.from({ length: 110 }, (_, i) => { const c = Math.floor(slembi(i, 2) * NB); return { c, x: FX(c) + (slembi(i, 3) - 0.5) * 0.44, y: 0.2 + 0.3 * slembi(i, 4), z: FZ(c) + (slembi(i, 5) - 0.2) * 0.3 } })
/** Hvenær fruma c losnar, jafnt dreift um allar raðir. */
const TAP = (c: number) => (((c * 16 + 5) % NB) + 0.5) / NB
const bikarfruma = (c: number) => c % 5 === 2
export function Kighostinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), BA = useMjukt(a.ba, 0.7), EI = useMjukt(a.ei, 0.7), TA = useMjukt(a.ta, 0.5), SL = useMjukt(a.sl, 0.5), HO = useMjukt(a.ho, 0.8), MO = useMjukt(a.mo, 0.9), LY = useMjukt(a.ly, 0.9), T = useRef(0), fasi = useRef(0), rek = useRef(0), K = useRef(0), hopur = useRef<THREE.Group>(null)
  const frumur = useVef({ a: '#cc7a7c', b: '#944850', tid: 4, hryf: 0.01, gljai: 0.5 }), grunnur = useVef({ a: '#a85a68', b: '#74384a', tid: 5, hryf: 0.01, gljai: 0.4 }), bikar = useVef({ a: '#b8a058', b: '#806a30', tid: 5, hryf: 0.02, gljai: 0.6 }), undir = useVef({ a: '#b4746c', b: '#84484a', tid: 3, hryf: 0.03, gljai: 0.3 }), bakt = useVef({ a: '#5cb488', b: '#2c7858', tid: 6, hryf: 0.03, gljai: 0.6 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.7, envMapIntensity: 0.4, ...x }); return { slim: m('#b4bc68', { transparent: true, opacity: 0.4, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), har: m('#e0b0a4', { roughness: 0.5 }), kjarni: m('#5a2850'), taug: m('#d8b040', { emissive: '#6a4a08', emissiveIntensity: 0.4 }), mot: m('#6cc8e8'), sula: m('#ffffff', { roughness: 0.4 }) } }, [])
  const G = useMemo(() => {
    const grein = (p: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 50, r, 10), arm = (h: number, x: number, y: number) => new THREE.CapsuleGeometry(0.13, 0.5, 5, 10).rotateZ(h).translate(x, y, 0)
    return { fruma: new RoundedBoxGeometry(0.52, 1.35, 0.56, 5, 0.14), undir: new RoundedBoxGeometry(8, 0.95, 1.5, 6, 0.2), kula: new THREE.SphereGeometry(1, 22, 16), har: new THREE.CapsuleGeometry(0.014, 0.46, 4, 8).translate(0, 0.24, 0), bakt: new THREE.CapsuleGeometry(0.075, 0.11, 8, 16), sula: new THREE.CapsuleGeometry(0.028, 1, 4, 10), taug: [grein([[-4, -2.12, 0.5], [-1.5, -2.02, 0.62], [1.2, -2.1, 0.6], [4, -2, 0.5]], 0.075), ...[-2.6, -0.4, 1.9].map((x) => grein([[x, -2.06, 0.6], [x + 0.1, -1.6, 0.7], [x + 0.02, -1, 0.72], [x + 0.08, -0.35, 0.7]], 0.036))], mot: [arm(0, 0, -0.32), arm(0.75, -0.26, 0.2), arm(-0.75, 0.26, 0.2)] }
  }, []), UT = useMemo(() => new THREE.Color('#ff8c3c'), []), INN = useMemo(() => new THREE.Color('#58b8f0'), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d; K.current = Math.max(0, kast(T.current, HO.current)) * mjuk(0.1, 0.4, HO.current); fasi.current += d * lerp(4, 8, 1 - TA.current); rek.current += d * (0.09 * (1 - TA.current) + 0.9 * K.current); if (hopur.current) hopur.current.position.y = 0.05 * K.current * Math.sin(T.current * 55) })
  const farin = (c: number) => TAP(c) < TA.current, laus = (c: number) => mjuk(0, 0.12, TA.current - TAP(c))
  const slag = (x: number, z: number) => { const w = Math.sin(fasi.current - x * 2.1 + z); return -(w > 0 ? 0.7 * w : 0.4 * w) }, virk = stig || s
  const yta = (x: number) => 0.72 + 0.045 * Math.sin(x * 2.1 + fasi.current * 0.4), sula = (i: number) => kast(T.current - (NS - 1 - i) * 0.085, HO.current)
  return <group position={sima ? [0, 0.7, 0] : [0.95, -0.15, 0]} scale={sima ? 0.52 : 0.98}>
    <group ref={hopur}><group rotation={[0.2, sima ? 0 : -0.1, 0]}>
      {/* Þekjan */}
      <Eintok n={NB} geo={G.fruma} efni={frumur} f={(i, o, t) => { if (bikarfruma(i)) return false; const u = laus(i); if (u > 0.98) return false; o.position.set(FX(i), -0.62 + 1.7 * u, FZ(i) + 0.3 * u); o.rotation.z = u * (1.2 + 0.2 * Math.sin(t + i)); o.scale.setScalar(1 - 0.6 * u) }} />
      <Eintok n={NB} geo={G.fruma} efni={bikar} f={(i, o) => { if (!bikarfruma(i)) return false; o.position.set(FX(i), -0.6, FZ(i)); o.scale.set(1 + 0.12 * SL.current, 1, 1) }} />
      <Eintok n={NB} geo={G.kula} efni={e.kjarni} f={(i, o) => { if (!bikarfruma(i) && farin(i)) return false; o.position.set(FX(i), bikarfruma(i) ? -1.05 : -0.8, FZ(i) + 0.22); o.scale.set(0.13, 0.19, 0.1) }} />
      <Eintok n={NB * NH} geo={G.har} efni={e.har} f={(i, o) => { const c = Math.floor(i / NH), j = i % NH; if (bikarfruma(c) || farin(c)) return false; const x = FX(c) + ((j % 7) / 6 - 0.5) * 0.42, z = FZ(c) + (j < 7 ? 0.16 : -0.08); o.position.set(x, 0.03, z); o.rotation.z = slag(x, z) }} />
      <Eintok n={34} geo={G.kula} efni={grunnur} kyrr f={(i, o) => { const r = i % 2; o.position.set(-3.6 + Math.floor(i / 2) * 0.45 + r * 0.2, -1.42, 0.35 - r * 0.6); o.scale.set(0.26, 0.17, 0.3) }} />
      <mesh geometry={G.undir} material={undir} position={[0, -2, -0.35]} raycast={() => null} />
      {G.taug.map((g, i) => <mesh key={i} geometry={g} material={e.taug} raycast={() => null} />)}
      <Agnir n={54} litur="#ffe45a" ljos={1} f={(i, t, o) => { if (slembi(i, 7) > HO.current * 1.05 || HO.current < 0.05) return false; const u = (slembi(i, 8) + t * 0.6) % 1, x = [-2.6, -0.4, 1.9][i % 3]; if (u < 0.4) o.position.set(x + 0.06, lerp(-0.35, -2.05, u / 0.4), 0.78); else o.position.set(lerp(x, -4, (u - 0.4) / 0.6), -2.05, 0.7); o.scale.setScalar(0.055 * Math.min(1, u * 10, (1 - u) * 10)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Slímið með rykögnum. Bifhárin bera það til vinstri og hóstinn rífur það með sér. */}
      <group position={[0, 0, 0.3]}><Bordi n={70} dypt={1.7} bunga={0.05} f={(u) => { const x = lerp(-3.9, 3.9, u), y = yta(x); return [x, y - 0.1 - 0.12 * SL.current, x, y + 0.08 + 0.75 * SL.current * (0.8 + 0.2 * Math.sin(x * 1.7))] }} efni={e.slim} lykill={() => T.current} rod={4} /></group>
      <Agnir n={60} litur="#8c8458" f={(i, _t, o) => { const w = slembi(i, 9) - rek.current * (0.7 + 0.5 * slembi(i, 10)), u = w - Math.floor(w), x = lerp(-3.9, 3.9, u); o.position.set(x, yta(x) + (0.75 * slembi(i, 11) - 0.02) * (0.15 + SL.current * 0.8) + 0.3 * K.current * slembi(i, 12), -0.4 + 0.9 * slembi(i, 13)); o.scale.setScalar((0.03 + 0.035 * slembi(i, 14)) * Math.min(1, u * 12, (1 - u) * 12)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      {/* Bordetella pertussis á milli bifháranna */}
      <Eintok n={110} geo={G.bakt} efni={bakt} f={(i, o, t) => { const k = mjuk(slembi(i, 15) - 0.04, slembi(i, 15) + 0.04, BA.current * 1.08 - 0.04); if (k < 0.02) return false; const q = BAK[i], l = farin(q.c) && !bikarfruma(q.c) ? 1 : 0; o.position.set(q.x + 0.12 * slag(q.x, q.z), q.y + 0.5 * l + 0.02 * Math.sin(t * 2 + i), q.z + 0.1); o.rotation.set(0.4 * Math.sin(i), 0, i * 1.3); o.scale.setScalar(k) }} />
      {/* Eitur sem fer inn í frumurnar. Mótefnin grípa það áður. */}
      <Agnir n={130} litur="#f0503c" ljos={0.5} f={(i, t, o) => { if (slembi(i, 16) > EI.current) return false; const u = (slembi(i, 17) + t * 0.12) % 1, q = BAK[i % 110], v = MO.current > 0.5 ? Math.min(u, 0.18) : u; o.position.set(q.x + 0.25 * Math.sin(i + t * 0.6), lerp(q.y + 0.35 + 0.5 * MO.current * slembi(i, 18), -0.8, v), q.z + 0.32); o.scale.setScalar(0.034 * Math.min(1, u * 8, (1 - u) * 6)) }}><tetrahedronGeometry args={[1.3, 1]} /></Agnir>
      {G.mot.map((x, k) => <Eintok key={k} n={40} geo={x} efni={e.mot} f={(i, o, t) => { if (slembi(i, 19) > MO.current) return false; o.position.set(-3.5 + 7 * slembi(i, 20) + 0.08 * Math.sin(t * 0.7 + i), 0.55 + 0.7 * slembi(i, 21) + 0.05 * Math.cos(t * 0.6 + i), 0.55); o.rotation.z = i * 1.1 + 0.2 * Math.sin(t * 0.5 + i); o.scale.setScalar(0.24) }} />)}
      <Agnir n={60} litur="#a070f0" ljos={0.4} f={(i, t, o) => { if (slembi(i, 22) > LY.current) return false; const u = (slembi(i, 23) + t * 0.1) % 1; o.position.set(-3.6 + 7.2 * slembi(i, 24), lerp(-1.6, 1, u), 0.72); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.06 * Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Merki position={[sima ? 0 : -1.9, 1.75, 0.4]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && <Merki position={[2.9, -2.35, 0.8]} texti="Taug" flokkur="daufur" />}
    </group></group>
    {/* Hljóðrit af andardrættinum: út er upp og inn er niður */}
    <group position={sima ? [0, -3.6, 0.4] : [1.35, 2.72, 0.4]}>
      <Eintok n={NS} geo={G.sula} efni={e.sula} lita={(i, c) => { c.copy(sula(i) >= 0 ? UT : INN) }} f={(i, o) => { const v = sula(i); o.position.set((i - NS / 2) * 0.078, v * 0.36, 0); o.scale.set(1, Math.max(0.03, Math.abs(v) * 0.72), 1) }} />
      <Merki position={[0, -0.74, 0]} texti={a.kast} flokkur="daufur" />
    </group>
  </group>
}
