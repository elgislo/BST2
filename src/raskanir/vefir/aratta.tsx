import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** ly: umferð um lykkjuna í heilanum. kv: hve hátt kvíðinn fer. teg: hugsunin líður hjá, fer hringinn eða er mætt án áráttu. lota: sekúndur í einn hring. */
const STIG = [
  { ly: 0.25, kv: 0.22, teg: 'laus', lota: 5, merki: 'Lykkjan slokknar' },
  { ly: 0.55, kv: 0.6, teg: 'hringur', lota: 7, merki: 'Lykkjan gengur áfram' },
  { ly: 1, kv: 1, teg: 'hringur', lota: 4.2, merki: 'Lykkjan stoppar ekki' },
  { ly: 0.75, kv: 0.85, teg: 'maeta', lota: 9, merki: 'Lykkjan hægir á sér' },
  { ly: 0.35, kv: 0.35, teg: 'maeta', lota: 7, merki: 'Rólegri lykkja' },
] as const
const LYKKJA: P3[] = [[0.16, 7.06, 0.72], [0.17, 7.06, 0.42], [0.16, 7.12, 0.2], [0.11, 7.03, -0.02], [0.16, 7.28, 0.02], [0.2, 7.42, 0.36], [0.2, 7.32, 0.64]]
/** Stöðvarnar á hringnum: hugsun, kvíði, árátta, léttir. */
const RX = 2.5, RY = 1.05, HORN = [2.6, 0.55, -0.55, -2.6], KULUR = gull(16)
const a2 = (h: number): P3 => [RX * Math.cos(h), RY * Math.sin(h), 0]
/** Horn kúlunnar þegar hún fer réttsælis allan hringinn og stoppar stutt við hverja stöð. */
function ferd(p: number) { const h = [2.6, 0.55, -0.55, -2.6, -3.683], u = p * 4, i = Math.min(3, Math.floor(u)); return lerp(h[i], h[i + 1], mjuk(0.35, 1, u - i)) }
/** Lykkja úr berki í djúpkjarna og stúku og til baka. Undir henni er vítahringurinn: hugsun, kvíði, árátta og léttir. */
export function Lykkjan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), LY = useMjukt(a.ly, 0.8), KV = useMjukt(a.kv, 0.8), T = useRef(0), F = useRef(0), nu = useRef(0), kula = useRef<THREE.Group>(null), sula = useRef<THREE.Mesh>(null), broddar = useRef<THREE.Group>(null), hr = useRef<THREE.Group>(null)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), djup = useVef({ a: '#7ab8e0', b: '#33638a', tid: 8, hryf: 0.006, gljai: 0.5 }), stuka = useVef({ a: '#e8b25a', b: '#96682a', tid: 8, hryf: 0.006, gljai: 0.5 })
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), l = (c: string, i = 0.12) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.35, clearcoat: 0.6 }); return { gler: gl('#c79ab8', 0.045), ennis: gl('#f0b0a0', 0.1), braut: l('#a8643a', 0.1), hringur: l('#5a4a68', 0.05), kv: l('#ff5a4a'), ar: l('#6fc4f0'), le: l('#6fd08a'), kula: l('#fff0c8', 0.6), sula: l('#ff5a4a', 0.25), glas: new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', transparent: true, opacity: 0.14, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }) } }, [])
  const f = useMemo(() => { const c = new THREE.CatmullRomCurve3(LYKKJA.map((p) => new THREE.Vector3(...p)), true), r = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => new THREE.Vector3(...a2((i / 40) * Math.PI * 2))), true); return { c, g: new THREE.TubeGeometry(c, 120, 0.014, 10, true), rg: new THREE.TubeGeometry(r, 160, 0.045, 12, true) } }, [])
  const broddur = useMemo(() => gull(22).map((v) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v)), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; F.current += d * (0.05 + 0.3 * LY.current); nu.current = (nu.current + d / a.lota) % 1
    const p = nu.current, k = KV.current; let hv = 2.6, st = 1, v: number, x = 0
    if (a.teg === 'laus') { st = 1 - mjuk(0.3, 0.6, p); x = mjuk(0.15, 0.6, p); v = k * Math.exp(-(((p - 0.25) / 0.14) ** 2)) }
    else if (a.teg === 'hringur') { hv = ferd(p); v = k * (0.18 + 0.82 * mjuk(0.12, 0.3, p) * (1 - mjuk(0.52, 0.72, p))) }
    else { hv = lerp(2.6, 0.55, mjuk(0.05, 0.25, p)); st = 1 - mjuk(0.9, 1, p); v = k * mjuk(0.1, 0.27, p) * (1 - 0.92 * mjuk(0.3, 0.95, p)) }
    const q = kula.current; if (q) { const [cx, cy] = a2(hv); q.position.set(cx - 1.5 * x, cy + 0.9 * x, 0.25); q.scale.setScalar(Math.max(0.001, st * Math.min(1, p * 12 + (a.teg === 'hringur' ? 1 : 0)))) }
    if (sula.current) { const y = 0.05 + 1.5 * v; sula.current.scale.y = y; sula.current.position.y = -0.78 + y / 2 } if (broddar.current) broddar.current.scale.setScalar(0.75 + 0.45 * v + 0.03 * Math.sin(T.current * 9) * v)
    if (hr.current) { hr.current.rotation.z += d * (a.teg === 'hringur' && p > 0.4 && p < 0.7 ? 5 : 0.2); e.ar.opacity = 1 }
  })
  const [H0, H1, H2, H3] = HORN.map(a2), daufA = a.teg !== 'hringur'
  return <group position={sima ? [0.05, 0.95, 0] : [0.95, 0.2, 0]} scale={sima ? 0.52 : 0.94}>
    <group position={[0, 1.65, 0]} rotation={[0.05, -1.15, 0]} scale={2.5}><group position={[0, -7.02, 0.05]}>
      {['hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}<mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} />
      {['bru', 'midheili', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}<mesh geometry={h.djupkjarnar} material={djup} raycast={() => null} /><mesh geometry={h.stuka} material={stuka} raycast={() => null} /><mesh geometry={f.g} material={e.braut} raycast={() => null} />
      <Agnir n={90} litur="#ffb04a" ljos={0.9} r={0.024} f={(i, _t, o) => { if (slembi(i, 1) > 0.15 + 0.85 * LY.current) return false; f.c.getPointAt((slembi(i, 2) + F.current) % 1, o.position); o.position.x += 0.025 * (slembi(i, 3) - 0.5); o.position.y += 0.025 * (slembi(i, 4) - 0.5) }} />
      <Merki position={sima ? [0.3, 6.85, 0.2] : [0.2, 7.42, 0.36]} hlid={sima ? 0 : 150} texti={a.merki} flokkur={sima ? 'fremst' : stig || s ? 'lina fremst' : 'lina'} />{!sima && <><Merki position={[0.18, 7.06, 0.72]} hlid={-60} texti="Ennisbörkur" flokkur="lina daufur" /><Merki position={[0.2, 6.98, 0.1]} hlid={170} texti="Djúpkjarnar og stúka" flokkur="lina daufur" /></>}
    </group></group>
    <group position={[0, -1.45, 0.3]} rotation={[-0.12, 0, 0]}>
      <mesh geometry={f.rg} material={e.hringur} raycast={() => null} />
      <Agnir n={16} litur="#d8cff0" ljos={0.2} f={(i, t, o) => { const q = KULUR[i]; o.position.set(H0[0] + q.x * 0.24 + 0.02 * Math.sin(t + i), H0[1] + q.y * 0.17 + 0.02 * Math.cos(t * 1.3 + i), q.z * 0.18) }}><sphereGeometry args={[0.13, 18, 14]} /></Agnir>
      <group position={H1}><group ref={broddar}><mesh material={e.kv} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /></mesh>{broddur.map((q, i) => <group key={i} quaternion={q}><mesh material={e.kv} position={[0, 0.25, 0]} raycast={() => null}><coneGeometry args={[0.055, 0.22, 10]} /></mesh></group>)}</group></group>
      <group position={H2} scale={daufA ? 0.6 : 1}><group ref={hr}>{[0, 1, 2].map((i) => <mesh key={i} material={e.ar} rotation={[0, 0, (i * Math.PI * 2) / 3]} raycast={() => null}><torusGeometry args={[0.28, 0.05, 12, 30, 1.55]} /></mesh>)}{[0, 1, 2].map((i) => { const q = (i * Math.PI * 2) / 3 + 1.62; return <mesh key={'o' + i} material={e.ar} position={[0.28 * Math.cos(q), 0.28 * Math.sin(q), 0]} rotation={[0, 0, q]} raycast={() => null}><coneGeometry args={[0.11, 0.2, 14]} /></mesh> })}</group></group>
      <mesh material={e.le} position={H3} scale={[1, 0.75, 1]} raycast={() => null}><sphereGeometry args={[0.24, 32, 24]} /></mesh>
      <group ref={kula}><mesh material={e.kula} raycast={() => null}><sphereGeometry args={[0.15, 28, 20]} /></mesh></group>
      {/* Kvíðamælir í miðjunni */}
      <mesh ref={sula} material={e.sula} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 1, 32]} /></mesh><mesh material={e.glas} raycast={() => null} renderOrder={4}><cylinderGeometry args={[0.27, 0.27, 1.6, 40, 1, true]} /></mesh>
      <Merki position={[H0[0], H0[1] + 0.55, 0.2]} texti="Hugsun" /><Merki position={[H1[0], H1[1] + 0.6, 0.2]} texti="Kvíði" /><Merki position={[H2[0], H2[1] - 0.58, 0.2]} texti={daufA ? 'Áráttunni sleppt' : 'Árátta'} flokkur={daufA ? 'daufur' : 'fremst'} /><Merki position={[H3[0], H3[1] - 0.5, 0.2]} texti="Léttir" flokkur={daufA ? 'daufur' : ''} />{!sima && <Merki position={[0, -1.4, 0.2]} texti="Kvíðamælir" flokkur="daufur" />}
    </group>
  </group>
}
