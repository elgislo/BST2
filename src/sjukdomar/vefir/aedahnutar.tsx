import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** h: hve víð og hlykkjótt grunna æðin er. bj: bjúgur og húðbreytingar. so: þrýstisokkur. lo: æðinni hefur verið lokað. */
const STIG = [
  { h: 0, bj: 0, so: 0, lo: 0, thr: 0.22, merki: 'Lokan heldur blóðinu uppi' },
  { h: 0.25, bj: 0, so: 0, lo: 0, thr: 0.4, merki: 'Veggurinn gefur eftir' },
  { h: 0.6, bj: 0.1, so: 0, lo: 0, thr: 0.65, merki: 'Lokan nær ekki saman' },
  { h: 1, bj: 0.4, so: 0, lo: 0, thr: 0.85, merki: 'Blóðið fellur niður' },
  { h: 1, bj: 1, so: 0, lo: 0, thr: 0.95, merki: 'Vökvi síast út í húðina' },
  { h: 0.75, bj: 0.25, so: 1, lo: 0, thr: 0.45, merki: 'Þrýst á æðina' },
  { h: 0.6, bj: 0.15, so: 0, lo: 1, thr: 0.3, merki: 'Æðin er lokuð' },
]
const Y0 = -3.05, Y1 = 3.05, XD = -1.6, XG = 1.35, LOKG = [-2, -0.2, 1.7], LOKD = [-2.1, 0.55], TENGI = [-1.25, 1.05]
const ABRUN = `float k=smoothstep(.2,.75,vs(vO*vec3(2.4,3.,2.4)))*smoothstep(-.2,1.9,vO.x)*kB;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.12,.08),k*.8);`
/** Fótleggur í þversniði: djúp bláæð milli kálfavöðva til vinstri og grunn bláæð undir húðinni til hægri. Hjartað er uppi. */
export function Fotaedar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), H = useMjukt(a.h, 0.6), B = useMjukt(a.bj, 0.5), SO = useMjukt(a.so, 0.8), LO = useMjukt(a.lo, 0.7), TH = useMjukt(a.thr, 0.8), T = useRef(0), upp = useRef(0), nidur = useRef(0), vod = useRef<THREE.Group>(null), sula = useRef<THREE.Mesh>(null)
  const thel = useVef({ a: '#c88a9a', b: '#8a5068', tid: 4, hryf: 0.01, gljai: 0.8, tvihlida: true }), vegg = useVef({ a: '#6e78b8', b: '#3a4280', tid: 3, hryf: 0.02, gljai: 0.5, tvihlida: true }), loka = useVef({ a: '#ecc0c0', b: '#b88890', tid: 5, hryf: 0.01, gljai: 0.8, tvihlida: true }), vodvi = useVef({ a: '#ac4240', b: '#6e1c24', tid: 3, hryf: 0.05, gljai: 0.35 }), fita = useVef({ a: '#dcb060', b: '#a87838', tid: 3, hryf: 0.05, gljai: 0.4 }), himna = useVef({ a: '#d8d0c4', b: '#a89c90', tid: 3, hryf: 0.02, gljai: 0.4 }), sokkur = useVef({ a: '#3a8a9a', b: '#1c4c5c', tid: 12, hryf: 0.04, gljai: 0.3 })
  const { e: hud, u } = useBodefni({ a: '#d8a084', b: '#b07058', tid: 5, hryf: 0.02, gljai: 0.35 }, 'aedahnutahud', ABRUN, { kB: 0 })
  const dropi = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7ac0e0', transparent: true, opacity: 0.5, roughness: 0.1, clearcoat: 1, depthWrite: false }), []), dr = useRef<THREE.InstancedMesh>(null), od = useMemo(() => new THREE.Object3D(), [])
  /** Kálfavöðvinn dregst saman í takt við göngu. */
  const puls = () => Math.pow(Math.max(0, Math.sin(T.current * 1.9)), 2)
  const yy = (v: number) => lerp(Y0, Y1, v), vv = (y: number) => (y - Y0) / (Y1 - Y0)
  const endi = (y: number) => mjuk(3.05, 2.2, Math.abs(y)), hl = (y: number) => endi(y) * H.current * (1 - 0.55 * SO.current) * (0.36 * Math.sin(2.5 * y + 0.4) + 0.1 * Math.sin(5.2 * y)), dhl = (y: number) => (hl(y + 0.01) - hl(y - 0.01)) / 0.02
  const xg = (y: number) => XG + hl(y)
  const leidG: Leid = (q) => { const y = yy(q), d = dhl(y), l = Math.hypot(1, d); return [xg(y), y, -1 / l, d / l] }, leidD: Leid = (q) => [XD, yy(q), -1, 0]
  const rG = (y: number) => lerp((0.27 + H.current * (0.22 + 0.07 * Math.sin(3.4 * y + 1))) * (1 - 0.4 * SO.current), 0.05, LO.current), rD = (y: number) => 0.4 * (1 - 0.34 * puls() * (0.75 + 0.25 * Math.sin(y * 1.4)))
  const kG = () => H.current * 5 + SO.current * 9 + LO.current * 17, kD = () => puls() * 3
  /** Opið í lokunni. Blöðkurnar eru jafn langar þótt æðin víkki og ná þá ekki saman. */
  const opG = (y: number) => (LO.current > 0.5 ? 0.03 : Math.max(0.02, rG(y) - 0.25 + 0.13 * (0.5 + 0.5 * Math.sin(T.current * 1.9 - 1.2)) * (1 - H.current))), opD = (y: number) => Math.max(0.04, rD(y) - 0.36 + 0.24 * mjuk(0.05, 0.5, puls()))
  const vG = (y: number) => 2.35 + 0.5 * Math.max(0, hl(y)) + 0.2 * B.current * mjuk(0.5, -2, y) - 0.12 * SO.current
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const p = puls(); upp.current += d * (0.03 + 0.42 * p); nidur.current += d * lerp(0.07 * (0.4 + (1 - p)), -0.1 * (0.35 + 1.2 * (1 - p)) * (1 - 0.6 * SO.current), mjuk(0.3, 0.65, H.current)); u.kB.value = B.current
    vod.current?.children.forEach((m, i) => { m.scale.set((i ? 0.56 : 0.86) * (1 + 0.13 * p), 2.95 * (1 - 0.02 * p), 0.8) })
    if (sula.current) { const h = 0.05 + 2.3 * TH.current * (1 - (1 - H.current) * 0.35 * p); sula.current.scale.y = h; sula.current.position.y = -1.3 + h / 2 }
    const q = dr.current; if (q) { for (let i = 0; i < 46; i++) { const w = (slembi(i, 1) + T.current * 0.05) % 1, y = lerp(-2.8, 0.6, slembi(i, 2)); od.position.set(xg(y) + (rG(y) + 0.1 + w * 0.5) * (slembi(i, 3) < 0.35 ? -1 : 1), y + 0.08 * Math.sin(T.current + i), 0.05 + 0.2 * slembi(i, 4)); od.scale.setScalar(slembi(i, 5) < B.current ? (0.05 + 0.07 * slembi(i, 6)) * Math.min(1, w * 6, (1 - w) * 4) : 0); od.updateMatrix(); q.setMatrixAt(i, od.matrix) } q.instanceMatrix.needsUpdate = true }
  })
  /** Heldur rauðkorni innan við lokurnar. */
  const throngt = (y: number, r: number, L: number[], op: (y: number) => number) => { for (const q of L) { const n = mjuk(0.6, 0.05, Math.abs(y - q)); r = Math.min(r, lerp(r, Math.max(0.03, op(q) * 0.7), n)) } return r }
  return <group position={sima ? [0.45, 1.5, 0] : [0.95, 0.4, 0]} scale={sima ? 0.66 : 0.97} rotation={[0.04, -0.2, 0]}>
    <group position={[0, 0, -0.42]} rotation={[0, 0, -Math.PI / 2]}>
      <Jardlag x0={-Y1} x1={-Y0} dypt={1.5} topp={(x) => vG(-x) - 0.17} botn={() => 0.08} efni={fita} lykill={() => kG() + B.current * 3} />
      <Jardlag x0={-Y1} x1={-Y0} dypt={1.5} topp={(x) => vG(-x)} botn={(x) => vG(-x) - 0.17} efni={hud} lykill={() => kG() + B.current * 3} />
      <Jardlag x0={-Y1} x1={-Y0} dypt={1.5} topp={() => 0.08} botn={() => -0.04} efni={himna} lykill={() => 1} />
      <Jardlag x0={-Y1} x1={-Y0} n={260} dypt={1.52} topp={(x) => vG(-x) + mjuk(0.05, 0.6, SO.current) * (0.15 + 0.02 * Math.sin(x * 34)) * mjuk(2.9, 2.75, -x)} botn={(x) => vG(-x) + 0.001} efni={sokkur} lykill={() => kG() + SO.current} />
    </group>
    <group ref={vod}>{[-2.72, -0.62].map((x, i) => <mesh key={i} position={[x, 0, i ? -1.05 : -0.55]} material={vodvi} raycast={() => null}><sphereGeometry args={[1, 48, 40]} /></mesh>)}</group>
    {/* Djúpa bláæðin */}
    <group position={[0, 0, 0.12]}>
      <Lag n={70} m={30} leid={leidD} inn={(q) => rD(yy(q))} ut={(q) => rD(yy(q)) + 0.06} efni={thel} lykill={kD} /><Lag n={70} m={30} leid={leidD} inn={(q) => rD(yy(q)) + 0.06} ut={(q) => rD(yy(q)) + 0.15} efni={vegg} lykill={kD} />
      {LOKD.map((y) => <Lag key={y} n={16} m={30} leid={(q) => [XD, y - 0.5 + 0.5 * q, -1, 0]} inn={(q) => lerp(rD(y), opD(y), Math.pow(q, 0.75))} ut={(q) => lerp(rD(y), opD(y), Math.pow(q, 0.75)) + 0.035} efni={loka} lykill={() => puls() * 5} />)}
      <Agnir n={95} litur="#a82a4a" ljos={0.16} f={(i, t, o) => { const v = (slembi(i, 7) + upp.current * (0.8 + 0.4 * slembi(i, 8)) * 0.34) % 1, y = yy(v), k = BOGI(0.1 + 0.8 * slembi(i, 9)), r = throngt(y, Math.sqrt(slembi(i, 10)) * (rD(y) - 0.08), LOKD, opD); o.position.set(XD - Math.sin(k) * r, y, Math.cos(k) * r + 0.1); o.rotation.set(t * 0.6 + i, i, i * 2); o.scale.setScalar(0.085 * Math.min(1, v * 20, (1 - v) * 20)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    </group>
    {/* Grunna bláæðin og tengiæðarnar */}
    <group position={[0, 0, 0.16]}>
      {TENGI.map((y) => { const L: Leid = (q) => [lerp(XD + 0.3, xg(y) - rG(y) * 0.8, q), y + 0.22 * q, 0, 1], r = () => 0.12 + 0.09 * H.current * (1 - LO.current); return <group key={y}><Lag n={30} m={24} leid={L} inn={r} ut={() => r() + 0.045} efni={thel} lykill={kG} /><Lag n={30} m={24} leid={L} inn={() => r() + 0.045} ut={() => r() + 0.1} efni={vegg} lykill={kG} /></group> })}
      <Lag n={150} m={32} leid={leidG} inn={(q) => rG(yy(q))} ut={(q) => rG(yy(q)) + 0.05} efni={thel} lykill={kG} /><Lag n={150} m={32} leid={leidG} inn={(q) => rG(yy(q)) + 0.05} ut={(q) => rG(yy(q)) + 0.12} efni={vegg} lykill={kG} />
      {LOKG.map((y) => <Lag key={y} n={16} m={30} leid={(q) => leidG(vv(y - 0.42 + 0.42 * q))} inn={(q) => lerp(rG(y - 0.42 + 0.42 * q), opG(y), Math.pow(q, 0.75))} ut={(q) => lerp(rG(y - 0.42 + 0.42 * q), opG(y), Math.pow(q, 0.75)) + 0.035} efni={loka} lykill={() => kG() + opG(y) * 9} />)}
      <Agnir n={130} litur="#a82a4a" ljos={0.16} f={(i, t, o) => { if (slembi(i, 11) < LO.current * 1.05) return false; const w = slembi(i, 12) + nidur.current * (0.8 + 0.4 * slembi(i, 13)), v = w - Math.floor(w), y = yy(v), k = BOGI(0.1 + 0.8 * slembi(i, 14)), r = throngt(y, Math.sqrt(slembi(i, 15)) * Math.max(0.02, rG(y) - 0.07), LOKG, opG); if (H.current < 0.3 && slembi(i, 16) < 0.45) return false; o.position.set(xg(y) - Math.sin(k) * r, y, Math.cos(k) * r + 0.1); o.rotation.set(t * 0.6 + i, i, i * 2); o.scale.setScalar(0.085 * Math.min(1, v * 20, (1 - v) * 20)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      <Agnir n={18} litur="#a82a4a" ljos={0.16} f={(i, t, o) => { if (LO.current > 0.5 && i % 2) return false; const y = TENGI[i % 2], w = slembi(i, 17) - nidur.current * 1.6, v = w - Math.floor(w); o.position.set(lerp(XD + 0.3, xg(y) - rG(y), v), y + 0.22 * v + (slembi(i, 18) - 0.5) * 0.12, 0.06); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.07 * Math.min(1, v * 8, (1 - v) * 8) * (1 - 0.9 * LO.current)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    </group>
    <instancedMesh ref={dr} args={[undefined, undefined, 46]} material={dropi} frustumCulled={false} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 18, 14]} /></instancedMesh>
    <Merki position={a.bj === 1 ? [2.45, -1.7, 0.4] : a.lo ? [XG, 0.5, 0.5] : a.so ? [2.4, 0.6, 0.4] : [XG + 0.1, a.h >= 1 ? 0.55 : -0.2, 0.55]} hlid={sima ? 0 : 60} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    <Merki position={[XD, sima ? 2.6 : 2.2, 0.5]} hlid={sima ? 0 : -70} texti="Djúp bláæð" flokkur={sima ? 'daufur' : 'lina daufur'} />{!sima && <><Merki position={[XG, 2.7, 0.5]} hlid={70} texti="Grunn bláæð" flokkur="lina daufur" /><Merki position={[-2.9, -0.7, 0.4]} hlid={-46} texti="Kálfavöðvi" flokkur="lina daufur" /></>}
    {/* Þrýstingur í bláæðum við ökkla */}
    {!sima && <group position={[3.45, -0.55, 0.3]}><mesh raycast={() => null}><cylinderGeometry args={[0.17, 0.17, 2.7, 28, 1, true]} /><meshPhysicalMaterial color="#8fb0c8" transparent opacity={0.2} roughness={0.1} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh><mesh ref={sula} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, 1, 28]} /><meshPhysicalMaterial color="#b8324a" roughness={0.3} emissive="#b8324a" emissiveIntensity={0.2} /></mesh><Merki position={[0, -1.7, 0]} texti="Þrýstingur við ökkla" flokkur="daufur" /></group>}
  </group>
}
