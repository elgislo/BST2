import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** g: glufur í hornlaginu. of: ertandi efni sem komast inn. tf: T-frumur og æðavídd. bj: bjúgur á milli frumnanna. kl: kláðaboð. th: þykknun. kr: klórað. */
const STIG = [
  { g: 0, of: 0.25, tf: 0.05, bj: 0, kl: 0, th: 0, kr: 0, merki: 'Þéttur veggur' },
  { g: 0.55, of: 0.5, tf: 0.1, bj: 0.05, kl: 0.2, th: 0, kr: 0, merki: 'Glufur í veggnum' },
  { g: 0.8, of: 0.9, tf: 0.8, bj: 0.55, kl: 0.8, th: 0.05, kr: 0, merki: 'Ertandi efni komast inn' },
  { g: 1, of: 1, tf: 1, bj: 1, kl: 1, th: 0.6, kr: 1, merki: 'Klórið rífur vegginn' },
  { g: 0.2, of: 0.4, tf: 0.2, bj: 0.1, kl: 0.15, th: 0.35, kr: 0, merki: 'Veggurinn þéttist aftur' },
]
const RAD = 6, DALK = 24, ZR = 3, NB = RAD * DALK * ZR, Y0 = 1.12, HB = 0.135, NL = 150
const blettur = (x: number) => mjuk(-4.8, -3.4, x) * mjuk(5.2, 4, x)
/** Hornlagið er múrveggur og fitan er límið. Þegar veggurinn lekur sleppur vatn út og ertandi efni inn. */
export function Vorn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), G = useMjukt(a.g, 0.7), OF = useMjukt(a.of, 0.8), TF = useMjukt(a.tf, 0.6), BJ = useMjukt(a.bj, 0.6), KL = useMjukt(a.kl, 0.9), TH = useMjukt(a.th, 0.6), KR = useMjukt(a.kr, 1), T = useRef(0), hond = useRef<THREE.Group>(null), klor = useRef(-20)
  const steinn = useVef({ a: '#ecd2b0', b: '#b8906a', tid: 6, hryf: 0.05, gljai: 0.35 }), le = useVef({ a: '#c87a70', b: '#7e3a40', tid: 2, hryf: 0.04, gljai: 0.2, tvihlida: true }), tf = useVef({ a: '#a878e8', b: '#5c34a0', tid: 6, hryf: 0.05, gljai: 0.5 }), hud = useVef({ a: '#dca284', b: '#a86c50', tid: 5, hryf: 0.02, gljai: 0.4 }), taug = useVef({ a: '#f0dc9a', b: '#b09048', tid: 5, hryf: 0.01, gljai: 0.4 })
  const e = useMemo(() => ({ fita: new THREE.MeshPhysicalMaterial({ color: '#f2cf72', emissive: '#8a6420', emissiveIntensity: 0.25, transparent: true, opacity: 0.8, roughness: 0.3, clearcoat: 0.8, depthWrite: false }), vokvi: new THREE.MeshPhysicalMaterial({ color: '#8fd0f0', emissive: '#2a6a9a', emissiveIntensity: 0.25, transparent: true, opacity: 0.42, roughness: 0.1, clearcoat: 1, depthWrite: false }), aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), nogl: new THREE.MeshPhysicalMaterial({ color: '#f6dcd0', roughness: 0.2, clearcoat: 1 }) }), [])
  const kubb = useMemo(() => new RoundedBoxGeometry(0.56, 0.115, 0.7, 4, 0.05), []), aedin = useRef<THREE.Mesh>(null), limid = useRef<THREE.Mesh>(null)
  const nedri = (x: number) => -0.62 - 0.17 * Math.cos(x * 4.2) - 0.5 * TH.current * blettur(x) * (0.55 + 0.45 * Math.cos(x * 4.2 + Math.PI))
  /** Taugin sem ber kláðann liggur upp að frumulögunum. */
  const T1 = useMemo(() => [-1.9, 0.6, 2.9].map((x) => { const c = new THREE.CatmullRomCurve3(([[x + 0.6, -3, 0.3], [x + 0.35, -2, 0.32], [x - 0.1, -1.2, 0.34], [x + 0.08, -0.45, 0.36], [x, 0.15, 0.38]] as P3[]).map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 50, 0.045, 10) } }), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current % 5.2, u = mjuk(0.6, 2.4, t), up = 1 - mjuk(0.25, 0.6, t) + mjuk(2.4, 2.9, t); klor.current = KR.current > 0.3 && t > 0.6 && t < 2.5 ? lerp(4.6, -2.8, u) : -20
    const q = hond.current; if (q) { q.visible = KR.current > 0.05; q.position.set(lerp(4.6, -2.8, u), 2.55 + 1.7 * up + 2 * (1 - KR.current), 0.2) }
    e.fita.opacity = lerp(0.85, 0.12, G.current); aedin.current?.scale.set(1 + 0.45 * TF.current, 1, 1 + 0.45 * TF.current); if (limid.current) limid.current.scale.y = 1 + 0.35 * TH.current
  })
  const v = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0.1, 0.95, 0] : [0.7, 0.3, 0]} rotation={[0.14, -0.08, 0]} scale={sima ? 0.52 : 0.92}>
    {/* Hornlagið: dauðar frumur sem múrsteinar og fita á milli */}
    <mesh ref={limid} material={e.fita} position={[0, Y0 + 0.33, -0.95]} renderOrder={2} raycast={() => null}><boxGeometry args={[13.6, RAD * HB - 0.03, 2.3]} /></mesh>
    <Eintok n={NB} geo={kubb} efni={steinn} f={(i, o, t) => {
      const r = i % RAD, k = Math.floor(i / RAD) % DALK, z = Math.floor(i / RAD / DALK), x = -6.8 + (k + (r % 2) * 0.5 + (z % 2) * 0.25) * 0.585, b = G.current * blettur(x), h = slembi(i, 1), rif = Math.exp(-(((x - klor.current) / 0.5) ** 2)) * (r > 2 ? 1 : 0.2)
      if (h < b * (r > 3 ? 0.34 : 0.17)) return false
      o.position.set(x + (slembi(i, 2) - 0.5) * 0.16 * b, Y0 + r * HB * (1 + 0.35 * TH.current * blettur(x)) + (slembi(i, 3) - 0.35) * 0.16 * b * (r > 2 ? 1.6 : 0.8) + 0.35 * rif * slembi(i, 4) + 0.006 * Math.sin(t + i), -0.3 - z * 0.74); o.rotation.set(0, 0, (slembi(i, 5) - 0.5) * 0.6 * b + rif * (slembi(i, 6) - 0.2)); o.scale.set(1 - 0.18 * b, 1, 1)
    }} />
    {/* Lifandi húðfrumur. Vökvi þrýstir þeim í sundur í exemi. */}
    <Agnir n={NL * 4} litur="#f0a894" ljos={0.05} f={(i, t, o) => { const r = i % 4, k = Math.floor(i / 4), x = -6.9 + (k / NL) * 13.8 + (r % 2) * 0.05, b = BJ.current * blettur(x), y1 = Y0 - 0.16, y0 = nedri(x) + 0.16; if (b * 0.42 > slembi(i, 7)) return false; o.position.set(x + 0.06 * b * Math.sin(i * 9), lerp(y0, y1, (r + 0.5 * slembi(i, 8)) / 3.5) + 0.01 * Math.sin(t + i), 0.02 - 0.12 * (r % 2)); const m = lerp(1, 0.72, b); o.scale.set(m * lerp(0.95, 1.25, r / 3), m * lerp(1.25, 0.75, r / 3), 0.8) }}><sphereGeometry args={[0.19, 18, 12]} /></Agnir>
    <Agnir n={NL * 4} litur="#7a4a9a" ljos={0.05} f={(i, t, o) => { const r = i % 4, k = Math.floor(i / 4), x = -6.9 + (k / NL) * 13.8 + (r % 2) * 0.05, b = BJ.current * blettur(x), y1 = Y0 - 0.16, y0 = nedri(x) + 0.16; if (k % 2 || b * 0.42 > slembi(i, 7)) return false; o.position.set(x + 0.06 * b * Math.sin(i * 9), lerp(y0, y1, (r + 0.5 * slembi(i, 8)) / 3.5) + 0.01 * Math.sin(t + i), 0.17 - 0.1 * (r % 2)) }}><sphereGeometry args={[0.065, 12, 9]} /></Agnir>
    <Agnir n={90} litur="#8fd0f0" ljos={0.35} gegn={0.6} f={(i, t, o) => { if (slembi(i, 9) > BJ.current) return false; const x = -3.4 + 7.2 * slembi(i, 10); o.position.set(x, lerp(nedri(x) + 0.2, Y0 - 0.2, slembi(i, 11)), 0.18); o.scale.setScalar(0.7 + 0.5 * slembi(i, 12) + 0.1 * Math.sin(t * 1.4 + i)) }}><sphereGeometry args={[0.085, 12, 9]} /></Agnir>
    {([[-1.1, 0.45, 0.42], [1.75, 0.5, 0.5], [3.3, 0.4, 0.32]] as P3[]).map(([x, y, r], i) => <Vokvabladra key={i} x={x} y={y} r={r} f={() => mjuk(0.45, 1, BJ.current)} e={e.vokvi} />)}
    <Jardlag topp={(x) => nedri(x)} botn={() => -3.05} n={170} efni={le} lykill={() => TH.current * 5} />
    {/* Vatn sleppur út og ertandi efni reyna að komast inn */}
    <Agnir n={70} litur="#7fd0ff" ljos={0.6} f={(i, t, o) => { if (slembi(i, 13) > G.current * 0.95 + 0.04) return false; const u = (slembi(i, 14) + t * 0.14) % 1, x = -3.6 + 7.8 * slembi(i, 15); o.position.set(x + 0.12 * Math.sin(u * 9 + i), lerp(Y0 - 0.1, 3.2, u), 0.1); o.scale.set(1, 1.3, 1).multiplyScalar(Math.min(1, u * 8, (1 - u) * 3)) }}><sphereGeometry args={[0.07, 12, 9]} /></Agnir>
    <Agnir n={46} litur="#b8e04a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 16) > OF.current) return false; const u = (slembi(i, 17) + t * 0.07) % 1, inn = slembi(i, 18) < G.current * 0.75, x = -3.4 + 7.4 * slembi(i, 19), y = inn ? lerp(3.4, -0.1, u) : u < 0.5 ? lerp(3.4, Y0 + 1, u * 2) : lerp(Y0 + 1, 2.7, u * 2 - 1); o.position.set(x + (inn ? 0.2 * Math.sin(u * 8 + i) : u * 0.8), y, 0.22); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>
    {/* Æð og T-frumur */}
    <mesh ref={aedin} position={[0, -2.3, 0.02]} rotation={[0, 0, Math.PI / 2]} material={e.aed} raycast={() => null}><cylinderGeometry args={[0.26, 0.26, 13.9, 30]} /></mesh>
    <Eintok n={54} geo={bf.raudkorn_ein} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d0282e', roughness: 0.4, clearcoat: 0.4 }), [])} f={(i, o, t) => { const u = (slembi(i, 20) + t * 0.05) % 1; o.position.set(lerp(-6.9, 6.9, u), -2.3 + (slembi(i, 21) - 0.5) * 0.3 * (1 + TF.current * 0.5), 0.1); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1) }} />
    <Blodrur n={40} e={tf} f={(i, t, o) => { const k = mjuk(slembi(i, 22) * 0.75, slembi(i, 22) * 0.75 + 0.25, TF.current), x = -3.6 + 7.8 * slembi(i, 23); o.position.set(x + 0.06 * Math.sin(t * 0.8 + i), lerp(-2.2, nedri(x) - 0.25 - 1.1 * slembi(i, 24) ** 1.5, k) + 0.04 * Math.cos(t + i), 0.2); o.scale.setScalar(Math.max(0.001, 0.58 * k)) }} />
    <Agnir n={120} litur="#ffb84a" ljos={0.9} r={0.035} f={(i, t, o) => { if (slembi(i, 25) > TF.current * 0.95 - 0.08) return false; const u = (slembi(i, 26) + t * 0.2) % 1, x = -3.6 + 7.8 * slembi(i, 27); o.position.set(x + 0.15 * Math.sin(u * 6 + i), lerp(-1.6, 0.7, u), 0.3); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    {/* Kláðaboð niður taugina */}
    {T1.map((q, i) => <mesh key={i} geometry={q.g} material={taug} raycast={() => null} />)}
    <Agnir n={42} litur="#ff5ac0" ljos={1} r={0.075} f={(i, t, o) => { if (slembi(i, 28) > KL.current) return false; const u = 1 - ((slembi(i, 29) + t * 0.45) % 1); T1[i % 3].c.getPointAt(u, v); o.position.copy(v); o.position.z += 0.07; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Fingurgómar sem klóra */}
    <group ref={hond} rotation={[0, 0, -0.35]}>{[-0.75, 0, 0.75].map((z, i) => <group key={i} position={[0.12 * i, 0, z * 0.9 - 0.4]}><mesh material={hud} position={[0.05, 0.85, 0]} raycast={() => null}><capsuleGeometry args={[0.32, 1.5, 14, 28]} /></mesh><mesh material={e.nogl} position={[-0.23, 0.02, 0]} rotation={[0, 0, -0.1]} scale={[0.09, 0.42, 0.25]} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh></group>)}</group>
    <Merki position={a.kr ? [-0.4, 2.15, 0.4] : stig === 2 || (s === 1 && stig === 1) ? [-0.8, 0.95, 0.5] : [-0.6, Y0 + 0.72, 0.3]} hlid={sima ? -50 : -80} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[5.2, Y0 + 0.35, 0.4]} texti="Hornlag" flokkur="daufur" /><Merki position={[5.2, 0.1, 0.4]} texti="Lifandi frumur" flokkur="daufur" />{!sima && <Merki position={[5.2, -1.45, 0.4]} texti="Leðurhúð" flokkur="daufur" />}
    {a.kl > 0.5 && <Merki position={[0.85, -1.75, 0.5]} hlid={sima ? 0 : 60} texti="Kláðaboð" flokkur={sima ? '' : 'lina'} />}{!sima && a.g > 0.4 && <Merki position={[2.6, 2.75, 0.3]} texti="Vatn gufar upp" />}
  </group>
}
/** Lítil vökvablaðra í húðinni. */
function Vokvabladra({ x, y, r, f, e }: { x: number; y: number; r: number; f: () => number; e: THREE.Material }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const k = Math.max(0.001, f()) * r; m.current?.scale.set(k * 1.25, k * (1 + 0.04 * Math.sin(clock.elapsedTime * 1.6 + x)), k * 0.8) })
  return <mesh ref={m} position={[x, y, 0.05]} material={e} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh>
}
