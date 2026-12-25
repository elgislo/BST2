import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** laus: minningin er ekki komin á sinn stað. stokk: hve langt hún stekkur inn í núið. ma: viðbragð möndlu. br: bremsa úr framheila. dr: boð úr dreka um samhengi. */
const STIG = [
  { laus: 0, stokk: 0, ma: 0.12, br: 0.9, dr: 0.9, lota: 7, merki: 'Rólegt' },
  { laus: 0.85, stokk: 0.9, ma: 0.7, br: 0.55, dr: 0.55, lota: 6.5, merki: 'Á verði' },
  { laus: 1, stokk: 1, ma: 1, br: 0.15, dr: 0.2, lota: 4.6, merki: 'Viðvörun' },
  { laus: 0.5, stokk: 0.45, ma: 0.55, br: 0.6, dr: 0.6, lota: 7, merki: 'Viðvörunin dvínar' },
  { laus: 0, stokk: 0, ma: 0.22, br: 0.85, dr: 0.8, lota: 7, merki: 'Rólegra' },
]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
const N = 8, SAETI = 3, X = (i: number) => -3.15 + i * 0.66, NU: P3 = [2.75, 0.3, 0.2], HOLF: P3 = [X(SAETI), 0, 0]
const MYNDIR = ['#6f9ed8', '#7fb8a8', '#9a8ad0', '#ff5a4a', '#d8b070', '#6fb0c8', '#8fa8e0', '#7fc090']
/** Minning sem spjald með litlu landslagi. */
function Spjald({ c, e }: { c: string; e?: THREE.Material }) {
  const g = useMemo(() => ({ rammi: new RoundedBoxGeometry(0.52, 0.64, 0.09, 4, 0.04), flotur: new RoundedBoxGeometry(0.42, 0.5, 0.05, 3, 0.02) }), [])
  return <>
    <mesh geometry={g.rammi} raycast={() => null}><meshPhysicalMaterial color="#ece4d6" roughness={0.6} /></mesh>
    <mesh geometry={g.flotur} position={[0, 0, 0.035]} material={e} raycast={() => null}>{!e && <meshPhysicalMaterial color={c} roughness={0.5} clearcoat={0.4} />}</mesh>
    <mesh position={[0.09, 0.12, 0.07]} raycast={() => null}><sphereGeometry args={[0.055, 18, 14]} /><meshStandardMaterial color="#fff3d0" /></mesh>
    {[[-0.09, 0.13, 0.22], [0.08, 0.1, 0.16]].map(([x, r, h], i) => <mesh key={i} position={[x, -0.24 + h / 2, 0.07]} scale={[1, 1, 0.3]} raycast={() => null}><coneGeometry args={[r, h, 24]} /><meshStandardMaterial color="#2a2a44" /></mesh>)}
  </>
}
/** Efst er mandla, dreki og framheili. Undir þeim er röð minninga. Rauða minningin á heima í fortíðinni en stekkur inn í núið. */
export function Minningar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), LA = useMjukt(a.laus, 0.9), ST = useMjukt(a.stokk, 0.9), MA = useMjukt(a.ma, 0.9), BR = useMjukt(a.br, 0.8), DR = useMjukt(a.dr, 0.8), nu = useRef(0), T = useRef(0), blossi = useRef(0), rautt = useRef<THREE.Group>(null), rammi = useRef<THREE.Group>(null), kveikja = useRef<THREE.Mesh>(null)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 })
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), l = (c: string, i = 0.1) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4, clearcoat: 0.5 }); return { gler: gl('#c79ab8', 0.045), ennis: gl('#8fc8f0', 0.12), ma: l('#ff5a3a'), dr: l('#5cc488'), rautt: l('#ff5a4a', 0.2), braut: l('#4a4668', 0.05), nu: l('#ffe0a0', 0.25), hola: new THREE.MeshPhysicalMaterial({ color: '#ff8a7a', transparent: true, opacity: 0.25, roughness: 0.5, depthWrite: false }) } }, [])
  const f = useMemo(() => ({ br: kurva([[0.22, 7.36, 0.72], [0.28, 7.12, 0.62], [0.35, 6.88, 0.34]]), dr: kurva([[0.42, 6.92, -0.22], [0.46, 7.0, 0.02], [0.37, 6.89, 0.26]]), hola: new RoundedBoxGeometry(0.56, 0.68, 0.03, 4, 0.04) }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; nu.current = (nu.current + d / a.lota) % 1; const u = nu.current, t = T.current
    // Kveikja berst að núinu, minningin stekkur þangað og fer svo til baka.
    const inn = mjuk(0.4, 0.47, u) * (1 - mjuk(0.76, 0.92, u)) * ST.current, la = LA.current
    blossi.current = mjuk(0.42, 0.5, u) * (1 - mjuk(0.74, 0.95, u))
    const q = rautt.current; if (q) { const lx = HOLF[0] + 0.12 * Math.sin(t * 0.9), ly = HOLF[1] + la * (0.95 + 0.07 * Math.sin(t * 1.7)); q.position.set(lerp(lerp(HOLF[0], lx, la), NU[0], inn), lerp(ly, NU[1], inn) + 0.5 * Math.sin(Math.PI * Math.min(1, inn)) * 0.6, lerp(0.02 + 0.25 * la, NU[2] + 0.15, inn)); q.rotation.z = la * 0.13 * Math.sin(t * 1.3) * (1 - inn) + inn * 0.02 * Math.sin(t * 38) * ST.current; q.scale.setScalar(1 + 0.75 * inn) }
    e.rautt.emissiveIntensity = 0.12 + 0.55 * inn; e.ma.emissiveIntensity = 0.08 + MA.current * (0.18 + 0.9 * blossi.current); e.dr.emissiveIntensity = 0.05 + 0.45 * DR.current; e.ennis.emissiveIntensity = 0.55 * BR.current; e.hola.opacity = 0.32 * la
    const k = kveikja.current; if (k) { const v = mjuk(0.18, 0.42, u); k.position.set(lerp(4.6, NU[0] + 0.45, v), NU[1] + 0.75, 0.5); k.scale.setScalar(Math.max(0.001, mjuk(0.15, 0.22, u) * (1 - mjuk(0.44, 0.52, u)))); k.rotation.set(t * 2, t, 0) }
    if (rammi.current) rammi.current.scale.setScalar(1 + 0.03 * blossi.current * ST.current * Math.sin(t * 20))
  })
  return <group position={sima ? [0.05, 0.95, 0] : [0.8, 0.2, 0]} scale={sima ? 0.52 : 0.94}>
    <group position={[0, 1.65, 0]} rotation={[0.05, -1.15, 0]} scale={2.5}><group position={[0, -7.02, 0.05]}>
      {['hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}<mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} />
      {['bru', 'midheili', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}<mesh geometry={h.mandla} material={e.ma} raycast={() => null} /><mesh geometry={h.dreki} material={e.dr} raycast={() => null} />
      {/* Bremsan úr framheila og boðin úr drekanum um að staðurinn sé öruggur */}
      <Agnir n={46} litur="#6fc4f0" ljos={0.9} r={0.02} f={(i, t, o) => { if (slembi(i, 1) > BR.current) return false; const u = (slembi(i, 2) + t * 0.24) % 1; f.br.getPointAt(u, o.position); o.position.x += 0.05 * (slembi(i, 3) - 0.5); o.position.z += 0.05 * (slembi(i, 4) - 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
      <Agnir n={30} litur="#7fe0a0" ljos={0.9} r={0.018} f={(i, t, o) => { if (slembi(i, 5) > DR.current) return false; const u = (slembi(i, 6) + t * 0.26) % 1; f.dr.getPointAt(u, o.position); o.position.y += 0.05 * (slembi(i, 7) - 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
      <Agnir n={70} litur="#ff7a4a" ljos={1} r={0.02} f={(i, t, o) => { if (slembi(i, 8) > MA.current * (0.15 + 0.85 * blossi.current)) return false; const u = (slembi(i, 9) + t * 0.5) % 1, w = slembi(i, 10) * 6.283, z = slembi(i, 11) * 2 - 1, r = 0.08 + 0.42 * u, q = Math.sqrt(1 - z * z); o.position.set(0.35 + r * q * Math.cos(w), 6.86 + r * z, 0.3 + r * q * Math.sin(w)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 3)) }} />
      <Merki position={[0.35, 6.86, 0.32]} hlid={sima ? 0 : 130} texti={sima ? a.merki : 'Mandla: ' + a.merki.toLowerCase()} flokkur={sima ? 'fremst' : stig || s ? 'lina fremst' : 'lina'} />{!sima && <><Merki position={[0.26, 7.4, 0.68]} hlid={-60} texti="Framheili" flokkur="lina daufur" /><Merki position={[0.42, 6.9, -0.25]} hlid={-150} texti="Dreki" flokkur="lina daufur" /></>}
    </group></group>
    <group position={[0, -1.75, 0.3]}>
      <mesh position={[-0.2, -0.42, 0]} rotation={[0, 0, Math.PI / 2]} material={e.braut} raycast={() => null}><capsuleGeometry args={[0.05, 7.2, 10, 20]} /></mesh>
      {Array.from({ length: N }, (_, i) => i === SAETI ? null : <group key={i} position={[X(i), 0, 0]} rotation={[0, 0.22, 0]}><Spjald c={MYNDIR[i]} /></group>)}
      <mesh geometry={f.hola} material={e.hola} position={HOLF} rotation={[0, 0.22, 0]} raycast={() => null} />
      <group ref={rautt}><Spjald c={MYNDIR[SAETI]} e={e.rautt} /></group>
      {/* Ramminn sem sýnir líðandi stund */}
      <group ref={rammi} position={NU}>{[[0, 0.68, 1.16, 0.07], [0, -0.68, 1.16, 0.07], [0.56, 0, 0.07, 1.4], [-0.56, 0, 0.07, 1.4]].map(([x, y, w, k], i) => <mesh key={i} position={[x, y, 0]} material={e.nu} raycast={() => null}><boxGeometry args={[w, k, 0.1]} /></mesh>)}</group>
      <mesh ref={kveikja} raycast={() => null}><icosahedronGeometry args={[0.13, 0]} /><meshStandardMaterial color="#ffd24a" emissive="#ffc23a" emissiveIntensity={0.7} /></mesh>
      <Merki position={[NU[0], NU[1] - 0.95, 0.3]} texti="Núna" /><Merki position={[X(0) + 0.35, -0.75, 0.3]} texti="Áður" flokkur="daufur" /><Merki position={[HOLF[0], -0.75, 0.3]} texti={a.laus > 0.7 ? 'Autt sæti' : a.laus ? 'Færist á sinn stað' : 'Á sínum stað'} flokkur={a.laus > 0.7 ? 'fremst' : ''} />
    </group>
  </group>
}
