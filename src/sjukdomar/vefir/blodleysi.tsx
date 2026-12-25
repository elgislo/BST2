import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** fo: járnforði. se: járn á flutningspróteininu. hb: blóðrauði í hverju korni. tap: blæðing. */
const STIG = [
  { fo: 1, se: 0.75, hb: 1, tap: 0, merki: 'Járnforðinn er fullur' },
  { fo: 0.4, se: 0.7, hb: 1, tap: 0.7, merki: 'Forðinn tæmist fyrst' },
  { fo: 0.04, se: 0.22, hb: 0.8, tap: 0.7, merki: 'Lítið járn í blóði' },
  { fo: 0, se: 0.08, hb: 0.25, tap: 0.7, merki: 'Lítil og föl rauðkorn' },
  { fo: 0.45, se: 0.65, hb: 0.85, tap: 0, merki: 'Forðinn fyllist á ný' },
]
const FE: P3[] = [[-2.55, 2.35, 0], [-0.75, 2.55, -0.3], [1.05, 2.35, 0]], NJ = 46, AED = -1.35, RA = 1.05, NR = 50, NF = 18, MERGUR: P3 = [3.3, 1.45, 0]
const KORN = /* glsl */ `float r=length(vO.xy);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.62,.52),kF*smoothstep(.86,.45,r));`
/** Járnið á leið úr forðanum í beinmerg og þaðan út í blóðið sem blóðrauði. */
export function Jarnskortur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), FO = useMjukt(a.fo, 0.6), SE = useMjukt(a.se, 0.7), HB = useMjukt(a.hb, 0.6), TA = useMjukt(a.tap, 0.8)
  const { e: korn, u } = useBodefni({ a: '#c8222a', b: '#8e1018', tid: 1.5, hryf: 0.01, gljai: 0.6 }, 'jarnkorn', KORN, { kF: 0 })
  const forfr = useVef({ a: '#d88aa0', b: '#8a3a58', tid: 4, hryf: 0.04, gljai: 0.5 }), flutn = useVef({ a: '#8fb8e8', b: '#4a72a8', tid: 5, hryf: 0.05, gljai: 0.6 }), bein = useVef({ a: '#ead9b8', b: '#b89c70', tid: 5, hryf: 0.06, gljai: 0.3, tvihlida: true })
  const e = useMemo(() => ({ skel: new THREE.MeshPhysicalMaterial({ color: '#8fa8d8', transparent: true, opacity: 0.2, roughness: 0.15, clearcoat: 1, depthWrite: false }), aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.16, roughness: 0.55, clearcoat: 0.7, depthWrite: false }) }), [])
  const tv = useMemo(() => new THREE.SphereGeometry(1, 24, 18), [])
  useFrame(() => { u.kF.value = 0.95 * (1 - HB.current) })
  /** Rauðkorn á ferð í æðinni. Þau minnka og fækkar þegar járnið vantar. */
  const kornStada = (i: number, t: number, o: THREE.Object3D) => { if (slembi(i, 1) > lerp(0.62, 1, HB.current)) return false; const x = -7 + ((slembi(i, 2) * 14 + t * 0.75) % 14), w = slembi(i, 3) * 6.283, q = 0.82 * RA * Math.sqrt(slembi(i, 4)); o.position.set(x, AED + Math.sin(w) * q * 0.82 + 0.04 * Math.sin(t + i), Math.cos(w) * q * 0.55); o.rotation.set(0.55 * Math.sin(i * 3 + t * 0.35), 0.6 * Math.sin(i * 7 + t * 0.3), i); o.scale.setScalar(lerp(0.26, 0.39, HB.current) * (1 + lerp(0.3, 0, HB.current) * (slembi(i, 5) - 0.5))); return true }
  /** Flutningsprótein ganga frá forðanum að mergnum. */
  const flutStada = (i: number, t: number, o: THREE.Vector3) => { const v = (i / NF + t * 0.045) % 1; o.set(lerp(-4.2, 2.6, v), 0.62 + 0.42 * Math.sin(v * 7 + i * 1.7) * (1 - v * 0.5) + v * 0.55, 0.35 * Math.sin(i * 2.4)); return Math.min(1, v * 12, (1 - v) * 9) }
  const v = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0.15, 0.95, 0] : [0.7, 0.25, 0]} scale={sima ? 0.48 : 0.94}>
    {/* Ferritín: holar próteinkúlur sem geyma járnið */}
    {FE.map((p, i) => <mesh key={i} geometry={tv} material={e.skel} position={p} scale={0.86} renderOrder={5} raycast={() => null} />)}
    <Agnir n={3 * 42} litur="#8fa4d8" ljos={0.05} f={(i, t, o) => { const k = i % 3, j = Math.floor(i / 3), y = 1 - (2 * (j + 0.5)) / 42, r = Math.sqrt(1 - y * y), w = j * 2.39996 + t * 0.06; o.position.set(FE[k][0] + Math.cos(w) * r * 0.88, FE[k][1] + y * 0.88, FE[k][2] + Math.sin(w) * r * 0.88) }}><sphereGeometry args={[0.105, 14, 10]} /></Agnir>
    <Agnir n={3 * NJ} litur="#ff6a10" ljos={0.25} r={0.1} f={(i, t, o) => { const k = i % 3, j = Math.floor(i / 3); if ((j + 0.5) / NJ > FO.current) return false; const w = slembi(i, 6) * 6.283 + t * 0.1, q = 0.66 * Math.cbrt((j + 1) / NJ), y = 2 * slembi(i, 7) - 1, r = Math.sqrt(1 - y * y); o.position.set(FE[k][0] + Math.cos(w) * r * q, FE[k][1] + y * q - 0.2 * (1 - FO.current), FE[k][2] + Math.sin(w) * r * q) }} />
    {/* Transferrín ber eitt eða tvö járnatóm */}
    {[-1, 1].map((m) => <Eintok key={m} n={NF} geo={tv} efni={flutn} f={(i, o, t) => { const k = flutStada(i, t, v), w = i + t * 0.5; o.position.set(v.x + m * 0.15 * Math.cos(w), v.y + m * 0.15 * Math.sin(w), v.z); o.scale.set(0.19 * k, 0.16 * k, 0.16 * k) }} />)}
    {[-1, 1].map((m) => <Agnir key={m} n={NF} litur="#ff6a10" ljos={0.35} r={0.1} f={(i, t, o) => { if (slembi(i, m + 9) > SE.current) return false; const k = flutStada(i, t, v), w = i + t * 0.5; o.position.set(v.x + m * 0.15 * Math.cos(w), v.y + m * 0.15 * Math.sin(w), v.z + 0.15); o.scale.setScalar(k) }} />)}
    {/* Beinmergur þar sem rauðkornin verða til */}
    <mesh position={MERGUR} rotation={[0.1, -0.35, 0]} material={bein} raycast={() => null}><torusGeometry args={[1.38, 0.2, 22, 72]} /></mesh>
    <Blodrur n={19} e={forfr} f={(i, t, o) => { const q = 1.02 * Math.sqrt((i + 0.4) / 19), w = i * 2.39996, p = 1 + 0.04 * Math.sin(t * 1.5 + i); o.position.set(MERGUR[0] + Math.cos(w) * q, MERGUR[1] + Math.sin(w) * q, 0.1 + 0.18 * Math.sin(i * 5)); o.scale.setScalar(lerp(0.5, 0.7, HB.current) * p) }} />
    <Agnir n={19} litur="#5a2a7a" ljos={0.05} f={(i, _t, o) => { const q = 1.02 * Math.sqrt((i + 0.4) / 19), w = i * 2.39996; o.position.set(MERGUR[0] + Math.cos(w) * q, MERGUR[1] + Math.sin(w) * q, 0.27 + 0.18 * Math.sin(i * 5)); o.scale.setScalar(lerp(0.75, 1, HB.current)) }}><sphereGeometry args={[0.105, 18, 12]} /></Agnir>
    <Eintok n={7} geo={g.raudkorn_ein} efni={korn} f={(i, o, t) => { const w = (i / 7 + t * 0.07) % 1; if (slembi(i, 12) > lerp(0.45, 1, HB.current)) return false; o.position.set(MERGUR[0] - 0.1 - 0.5 * w + 0.25 * Math.sin(i * 4), lerp(0.55, AED + 0.5, w), 0.35); o.rotation.set(t + i, i, 0); o.scale.setScalar(lerp(0.22, 0.32, HB.current) * Math.min(1, w * 6, (1 - w) * 6)) }} />
    {/* Blóðið */}
    <mesh position={[0, AED, 0]} rotation={[0, 0, Math.PI / 2]} material={e.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[RA, RA, 14.4, 48, 1, true]} /></mesh>
    <Eintok n={NR} geo={g.raudkorn_ein} efni={korn} f={(i, o, t) => kornStada(i, t, o)} />
    <Agnir n={NR * 3} litur="#bfe8ff" ljos={0.95} r={0.042} f={(i, t, o) => { if (slembi(i, 13) > HB.current * 0.95 || !kornStada(i % NR, t, o)) return false; const w = i * 2.1, k = o.scale.x * 0.72; o.position.x += Math.cos(w) * k; o.position.y += Math.sin(w) * k; o.position.z += 0.2; o.scale.setScalar(1) }} />
    <Agnir n={16} litur="#d02a32" ljos={0.2} f={(i, t, o) => { if (slembi(i, 14) > TA.current) return false; const w = (i / 16 + t * 0.16) % 1; o.position.set(-1.6 + 0.12 * Math.sin(i * 3), AED - RA + 0.15 - 0.85 * w * w, 0.75); o.scale.set(1, 1.35, 1).multiplyScalar(Math.min(1, w * 6, (1 - w) * 4)) }}><sphereGeometry args={[0.1, 16, 12]} /></Agnir>
    <Merki position={[-0.75, 3.58, 0.4]} hlid={0} texti={stig === 3 || (s === 1 && stig === 1) ? 'Tómur forði' : stig === 2 ? 'Forðinn er búinn' : stig || s ? a.merki : 'Járnforði í ferritíni'} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && <Merki position={[-0.6, 0.55, 0.4]} hlid={0} texti="Transferrín flytur járn" flokkur="daufur" />}<Merki position={[MERGUR[0] + 1.15, MERGUR[1] - 1.5, 0.4]} texti="Beinmergur" flokkur="daufur" />
    <Merki position={[2.2, AED + 0.05, 1.2]} texti={a.hb < 0.5 ? a.merki : stig === 2 ? a.merki : 'Rauðkorn með súrefni'} flokkur={a.hb < 0.9 ? 'fremst' : 'daufur'} />{a.tap > 0 && <Merki position={[-1.6, -2.75, 0.8]} hlid={sima ? 0 : 60} texti="Hæg blæðing" flokkur={sima ? '' : 'lina'} />}
  </group>
}
