import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useLifur } from './sameiginlegt/lifur'
import { BOGI, Lag } from './sameiginlegt/pipa'

/** fi: fita í frumunum. bo: bólgufrumur. bl: bólgnar frumur. tr: bandvefsþræðir. hn: hnútar á lifrinni. st: stærð lifrar. in: fitusýrur í blóðinu. ly: resmetírom. br: fitubrennsla. */
const STIG = [
  { fi: 0.02, bo: 0, bl: 0, tr: 0.03, hn: 0, st: 1, inn: 0.25, ly: 0, br: 0.3, merki: 'Lifrarfrumur', lif: 'Lifrin er dökkrauð' },
  { fi: 0.85, bo: 0, bl: 0, tr: 0.05, hn: 0, st: 1.17, inn: 1, ly: 0, br: 0.1, merki: 'Fitudropar fylla frumurnar', lif: 'Hún stækkar og gulnar' },
  { fi: 1, bo: 1, bl: 1, tr: 0.22, hn: 0, st: 1.2, inn: 1, ly: 0, br: 0.05, merki: 'Bólgin fruma', lif: 'Stór og fitug' },
  { fi: 0.85, bo: 0.75, bl: 0.8, tr: 0.75, hn: 0.4, st: 1.07, inn: 1, ly: 0, br: 0.05, merki: 'Þræðir vefjast um frumurnar', lif: 'Yfirborðið verður ójafnt' },
  { fi: 0.25, bo: 0.4, bl: 0.4, tr: 1, hn: 1.1, st: 0.85, inn: 0.7, ly: 0, br: 0.05, merki: 'Örvefur lokar frumurnar inni', lif: 'Hún skreppur og harðnar' },
  { fi: 0.1, bo: 0.08, bl: 0.05, tr: 0.12, hn: 0, st: 1.03, inn: 0.25, ly: 0, br: 0.9, merki: 'Fitan minnkar í frumunum', lif: 'Hún minnkar aftur' },
  { fi: 0.3, bo: 0.2, bl: 0.2, tr: 0.45, hn: 0.2, st: 1.04, inn: 0.8, ly: 1, br: 1, merki: 'Frumurnar brenna fitu', lif: 'Minni fita' },
  { fi: 0.32, bo: 0.12, bl: 0.1, tr: 0.2, hn: 0, st: 1.06, inn: 0.4, ly: 0, br: 0.6, merki: 'Færri bólgufrumur', lif: 'Hún minnkar aftur' },
]
const X0 = -1.62, X1 = 2.62, ND = 6, NR = 4, B = 0.71, H = 0.8, ND2 = ND * NR, DROP = 11
/** Miðja frumu: tvær raðir ofan við stokkháræðina og tvær neðan við hana. */
const FR = Array.from({ length: ND2 }, (_, i) => { const d = i % ND, r = Math.floor(i / ND), upp = r < 2 ? 1 : -1, yst = r % 2; return { x: X0 + 0.42 + d * B + (yst ? 0.18 : 0) + 0.03 * Math.sin(i * 7), y: upp * (0.83 + yst * H + 0.02 * Math.sin(i * 3)), z: 0.02 * Math.sin(i * 5), sv: d / (ND - 1), upp, yst } })
const BOLGIN = [1, 7, 9, 13, 14, 20, 22], ND0 = 0.31
/** Lifrarfrumur sitt hvorum megin við stokkháræð og lifrin öll til hliðar. */
export function Fitufrumur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const FI = useMjukt(a.fi, 0.5), BO = useMjukt(a.bo, 0.6), BL = useMjukt(a.bl, 0.6), TR = useMjukt(a.tr, 0.5), HN = useMjukt(a.hn, 0.5), ST = useMjukt(a.st, 0.5), IN = useMjukt(a.inn, 0.7), LY = useMjukt(a.ly, 0.8), BR = useMjukt(a.br, 0.7), T = useRef(0), F = useRef(0), lifrin = useRef<THREE.Mesh>(null)
  const { e: lifefni, u, g: lifform } = useLifur()
  const fruma = useVef({ a: '#b05c44', b: '#7a3426', tid: 4, hryf: 0.03, gljai: 0.45 }), folfruma = useVef({ a: '#dcb09a', b: '#b0785e', tid: 5, hryf: 0.05, gljai: 0.5 }), kjarni = useVef({ a: '#7a5ac0', b: '#46307c', tid: 5, hryf: 0.03, gljai: 0.5 }), thel = useVef({ a: '#eca098', b: '#c4605c', tid: 5, hryf: 0.03, gljai: 0.7, tvihlida: true }), midja = useVef({ a: '#8a5a9a', b: '#573468', tid: 4, hryf: 0.03, gljai: 0.5, tvihlida: true }), raud = useVef({ a: '#c8262c', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), kj = useVef({ a: '#6a4ab0', b: '#3a2470', tid: 5, hryf: 0.04 }), thr = useVef({ a: '#cdb48c', b: '#9a7e54', tid: 6, hryf: 0.02, gljai: 0.35 }), mallory = useVef({ a: '#c04a80', b: '#7c2450', tid: 6, hryf: 0.05 })
  const M = useMemo(() => ({ fita: new THREE.MeshPhysicalMaterial({ color: '#eab83c', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.15, envMapIntensity: 0.5, emissive: '#a06a08', emissiveIntensity: 0.22 }), umfr: new THREE.MeshPhysicalMaterial({ color: '#d8c8f0', transparent: true, opacity: 0.34, roughness: 0.4, depthWrite: false }) }), [])
  const G = useMemo(() => {
    const thrad = (l: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-l / 2, 0, 0], [-l / 6, 0.035, 0.02], [l / 6, -0.03, -0.01], [l / 2, 0.01, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), 18, 0.016, 7)
    return { fruma: new RoundedBoxGeometry(0.67, 0.74, 0.62, 7, 0.17), kula: new THREE.SphereGeometry(1, 26, 18), thr: thrad(0.62), aed: new THREE.CylinderGeometry(0.62, 0.62, 1.1, 48, 1, true).rotateX(Math.PI / 2), hringur: new THREE.TorusGeometry(0.64, 0.055, 14, 56), krulla: new THREE.TorusKnotGeometry(0.075, 0.022, 50, 8, 2, 3) }
  }, [])
  /** Fituhlutfall í frumu. Byrjar næst miðbláæðinni. */
  const fita = (n: number) => { const f = FR[n], q = f.sv * 0.42 + slembi(n, 1) * 0.2; return mjuk(q, q + 0.38, FI.current) }
  const bolgin = (n: number) => { const k = BOLGIN.indexOf(n); return k < 0 ? 0 : mjuk(k * 0.09, k * 0.09 + 0.4, BL.current) }
  const vidd = () => 0.36 - 0.07 * FI.current - 0.06 * TR.current
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; F.current += dt * lerp(0.12, 0.05, TR.current); u.kF.value = 0.95 * mjuk(0.05, 0.9, FI.current); u.kB.value = 0.25 * BO.current; u.kO.value = HN.current
    if (lifrin.current) { lifrin.current.scale.setScalar(ST.current * (1 + 0.005 * Math.sin(T.current * 1.4))); lifrin.current.rotation.y = -0.15 + 0.16 * Math.sin(T.current * 0.35); if (lifrin.current.morphTargetInfluences) lifrin.current.morphTargetInfluences[0] = Math.min(1, HN.current) }
  })
  const virk = stig || s, jadar = (q: number) => Math.min(1, q * 14, (1 - q) * 14)
  const iAed = (x: number, k: number, q: number, o: THREE.Object3D) => { const w = BOGI(k), r = vidd() * q; o.position.set(x, Math.sin(w) * r, Math.cos(w) * r * 0.8 + 0.12) }
  const LP: [number, number, number] = sima ? [0.1, -4.1, 0] : [4.2, 0.25, 0]
  return <group position={sima ? [-0.12, 2.35, 0] : [-0.25, 0.15, 0]} scale={sima ? 0.68 : 1}>
    <group rotation={[0.08, 0.06, 0]}>
      <Eintok n={ND2} geo={G.fruma} efni={fruma} f={(i, o) => { const f = FR[i], b = bolgin(i); o.position.set(f.x, f.y, f.z - 0.02 * b); o.rotation.z = 0.05 * Math.sin(i * 11); o.scale.setScalar((1 + 0.05 * fita(i)) * (1 - 0.12 * b)) }} />
      <Eintok n={ND2} geo={G.fruma} efni={folfruma} f={(i, o, t) => { const f = FR[i], b = bolgin(i); if (b < 0.02) return false; o.position.set(f.x, f.y, f.z + 0.05); o.rotation.z = 0.05 * Math.sin(i * 11); o.scale.setScalar(lerp(0.7, 1.13, b) * (1 + 0.012 * Math.sin(t * 2 + i))) }} />
      {/* Kjarninn ýtist út að brún þegar stóri dropinn fyllir frumuna */}
      <Eintok n={ND2} geo={G.kula} efni={kjarni} f={(i, o) => { const f = FR[i], st = mjuk(0.45, 1, fita(i)) * (1 - bolgin(i)), w = i * 2.4; o.position.set(f.x + Math.cos(w) * 0.25 * st, f.y + Math.sin(w) * 0.27 * st, f.z + 0.31 + 0.05 * bolgin(i)); o.rotation.z = w; o.scale.set(0.125 * (1 - 0.45 * st), 0.125 * (1 + 0.25 * st), 0.075) }} />
      <Eintok n={ND2 * DROP} geo={G.kula} efni={M.fita} f={(i, o, t) => {
        const n = i % ND2, j = Math.floor(i / ND2), f = FR[n], k = fita(n), b = bolgin(n), stor = mjuk(0.5, 1, k) * (1 - b)
        if (k < 0.03) return false
        if (j === 0) { const r = lerp(0.07 * mjuk(0, 0.3, k), 0.255, stor), w = n * 2.4; o.position.set(f.x - Math.cos(w) * 0.05 * stor, f.y - Math.sin(w) * 0.05 * stor + 0.16 * (1 - stor), f.z + 0.27 + 0.05 * b); o.scale.set(r, r * 1.05, r * 0.55); return }
        const w = j * 2.4 + n, q = 0.1 + 0.18 * Math.sqrt(j / DROP), r = (0.035 + 0.045 * slembi(i, 2)) * mjuk(j * 0.04, j * 0.04 + 0.3, k) * (1 - 0.8 * stor); if (r < 0.006) return false
        o.position.set(f.x + Math.cos(w) * q, f.y + Math.sin(w) * q * 1.05, f.z + 0.31 + 0.05 * b + 0.006 * Math.sin(t * 2 + i)); o.scale.set(r, r, r * 0.8)
      }} />
      {/* Samanfallin prótein í bólgnum frumum */}
      <Eintok n={BOLGIN.length * 2} geo={G.krulla} efni={mallory} f={(i, o) => { const n = BOLGIN[i % BOLGIN.length], f = FR[n], b = bolgin(n); if (b < 0.3) return false; o.position.set(f.x + (i < BOLGIN.length ? 0.17 : -0.16), f.y + (i < BOLGIN.length ? 0.16 : -0.19), f.z + 0.41); o.rotation.set(i, i * 2, 0); o.scale.setScalar(b * 0.95) }} />
      <Lag x0={X0 + 0.02} x1={X1} n={50} m={30} inn={vidd} ut={() => vidd() + 0.045} efni={thel} lykill={() => FI.current + TR.current * 2} />
      {/* Miðbláæðin tekur við blóðinu */}
      <group position={[X0 - 0.55, 0, 0]}><mesh geometry={G.aed} material={midja} position={[0, 0, -0.35]} raycast={() => null} /><mesh geometry={G.hringur} material={midja} position={[0, 0, 0.2]} raycast={() => null} /><mesh position={[0, 0, -0.85]} raycast={() => null}><circleGeometry args={[0.62, 40]} /><meshStandardMaterial color="#3c1a3a" roughness={0.9} /></mesh></group>
      <Eintok n={34} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const q = (slembi(i, 3) + F.current * (0.8 + 0.4 * slembi(i, 4))) % 1; if (q < 0.84) iAed(lerp(X1 - 0.05, X0, q / 0.84), slembi(i, 5), 0.62 * Math.sqrt(slembi(i, 6)), o); else { const v = (q - 0.84) / 0.16; o.position.set(X0 - 0.6 * mjuk(0, 0.7, v) + 0.1 * Math.sin(i), 0.25 * (slembi(i, 7) - 0.5), 0.12 - 0.8 * v) } o.rotation.set(t * 0.7 + i, i * 2, t * 0.4); o.scale.setScalar(0.078 * jadar(q)) }} />
      {/* Fitusýrur koma með blóðinu og fara inn í frumurnar */}
      <Agnir n={70} litur="#ffd24a" ljos={0.35} r={0.03} f={(i, t, o) => { if (slembi(i, 8) > IN.current) return false; const f = FR[Math.floor(slembi(i, 9) * ND) + (i % 2 ? 0 : 2 * ND)], q = (slembi(i, 10) + t * 0.11) % 1; const x = lerp(X1 - 0.05, f.x, mjuk(0, 0.6, q)); o.position.set(x, lerp(0.12 * Math.sin(i * 3), f.y - f.upp * 0.2, mjuk(0.55, 1, q)), 0.42); o.scale.setScalar(Math.min(1, q * 14, (1 - q) * 6)) }} />
      {/* Fitan er brennd í hvatberum og orkan fer sína leið */}
      <Agnir n={60} litur="#ff8a3c" ljos={0.6} r={0.024} f={(i, t, o) => { if (slembi(i, 11) > BR.current) return false; const f = FR[Math.floor(slembi(i, 12) * ND2)], q = (slembi(i, 13) + t * 0.35) % 1, w = i * 2.4; o.position.set(f.x + Math.cos(w) * (0.1 + 0.16 * q), f.y + Math.sin(w) * (0.1 + 0.16 * q), f.z + 0.42 + 0.12 * q); o.scale.setScalar(Math.sin(Math.PI * q) * 1.2) }} />
      <Agnir n={46} litur="#62d8d0" ljos={0.4} r={0.04} f={(i, t, o) => { if (slembi(i, 14) > LY.current) return false; const f = FR[Math.floor(slembi(i, 15) * ND2)], q = (slembi(i, 16) + t * 0.09) % 1, w = i * 2.4 + 1; o.position.set(lerp(X1 - 0.05, f.x + 0.12 * Math.cos(w), mjuk(0, 0.55, q)), lerp(0.1 * Math.sin(i), f.y + 0.12 * Math.sin(w), mjuk(0.45, 0.8, q)), 0.46); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, q * 14, (1 - q) * 8)) }}><octahedronGeometry args={[0.05, 0]} /></Agnir>
      {/* Daufkyrningar safnast að skemmdu frumunum */}
      {[0, 1].map((m) => <Eintok key={m} n={20} geo={m ? bf.neutrofill : G.kula} efni={m ? kj : M.umfr} rod={m ? 0 : 4} f={(i, o, t) => { const k = mjuk(slembi(i, 17) * 0.7, slembi(i, 17) * 0.7 + 0.3, BO.current); if (k < 0.02) return false; const f = FR[BOLGIN[i % BOLGIN.length]], w = 1.1 + i * 2.4, r = 0.4 + 0.08 * slembi(i, 18); o.position.set(lerp(f.x + 0.5, f.x + Math.cos(w) * r, k) + 0.02 * Math.sin(t * 1.2 + i), lerp(0, f.y + Math.sin(w) * r, k) + 0.02 * Math.cos(t + i), 0.42 + 0.06 * (i % 3)); o.rotation.set(0, 0, i + t * 0.2); o.scale.setScalar((m ? 0.105 : 0.12) * Math.min(1, k * 4)) }} />)}
      {/* Bandvefur: fyrst við miðbláæðina og stokkháræðina, svo í net utan um frumurnar */}
      <Eintok n={250} geo={G.thr} efni={thr} f={(i, o) => {
        const f = FR[i % ND2], h = Math.floor(i / ND2) % 4, l = Math.floor(i / (ND2 * 4)), q = f.sv * 0.5 + (h === 0 ? 0 : 0.22) + 0.12 * l * 0.7, k = mjuk(q, q + 0.22, TR.current); if (k < 0.03) return false
        const j = (slembi(i, 19) - 0.5) * 0.09
        if (h === 0) { o.position.set(f.x + j, f.upp * (vidd() + 0.07 + f.yst * H) + j * 0.5, 0.33 + 0.03 * l); o.rotation.z = 0.1 * j }
        else if (h === 1) { o.position.set(f.x + j, f.y + f.upp * H * 0.49, 0.33 + 0.03 * l); o.rotation.z = j }
        else { o.position.set(f.x + (h === 2 ? 1 : -1) * B * 0.49, f.y + j, 0.33 + 0.03 * l); o.rotation.z = Math.PI / 2 + j * 2 }
        o.rotation.x = i; o.scale.set(k * 1.15, 1 + 0.7 * TR.current, 1 + 0.7 * TR.current)
      }} />
      <Eintok n={48} geo={G.thr} efni={thr} f={(i, o) => { const k = mjuk(slembi(i, 20) * 0.4, slembi(i, 20) * 0.4 + 0.3, TR.current * 1.2); if (k < 0.05) return false; const w = (i / 48) * 6.283 * 2, r = 0.68 + 0.03 * (i % 4); o.position.set(X0 - 0.55 + Math.cos(w) * r, Math.sin(w) * r, 0.24 + 0.03 * (i % 2)); o.rotation.z = w + Math.PI / 2; o.scale.set(k * 0.85, 0.9, 1) }} />
    </group>
    <group position={LP} scale={sima ? 0.42 : 0.27} rotation={[0.1, 0, 0]}><mesh ref={lifrin} geometry={lifform} material={lifefni} morphTargetInfluences={[0]} frustumCulled={false} raycast={() => null} /></group>
    <Merki position={[FR[a.bl > 0.7 ? 7 : 8].x, FR[8].y + ND0 + 0.28, 0.6]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[X0 - 0.55, -1.0, 0.4]} texti="Miðbláæð" flokkur="daufur" />
    <Merki position={[X1 + (sima ? -0.3 : 0.2), 0.02, 0.6]} texti={sima ? 'Blóð inn' : 'Blóð frá þörmum'} flokkur="daufur" />
    <Merki position={sima ? [LP[0], LP[1] - 1.35, 0.6] : [LP[0], LP[1] - 1.05, 0.6]} texti={a.lif} flokkur={virk ? '' : 'daufur'} />
  </group>
}
