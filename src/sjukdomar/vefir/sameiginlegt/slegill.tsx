import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../Senur'
import { Lag } from './pipa'

/** hol: vídd holsins í slökun. veggur: þykkt. kraftur: hve mikið holið minnkar í slagi. slog: slög á mínútu. */
export interface Astand { hol: number; veggur: number; kraftur: number; slog: number; merki: string }
const NB = 130, LEN = 5.2
/** Vinstri slegill skorinn langsum. Hann slær, fyllist að ofan og tæmir sig upp í ósæð. */
export function Slegill({ a }: { a: Astand }) {
  const sima = useThree((q) => q.size.width < q.size.height), H = useMjukt(a.hol, 1.1), V = useMjukt(a.veggur, 1.1), K = useMjukt(a.kraftur, 1.1), fasi = useRef(0), d = useRef(0), g = useNet('blodfrumur')
  const vod = useVef({ a: '#c0453f', b: '#7a1f24', tid: 3, hryf: 0.035, gljai: 0.5, tvihlida: true }), hinna = useVef({ a: '#e8948a', b: '#a84a4a', tid: 2.4, hryf: 0.012, gljai: 0.7, tvihlida: true }), oesaed = useVef({ a: '#e8776c', b: '#a03c3a', tid: 2.6, hryf: 0.015, gljai: 0.5, tvihlida: true }), gatt = useVef({ a: '#c4707a', b: '#7e3440', tid: 2.6, hryf: 0.015, gljai: 0.5, tvihlida: true })
  const lok = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f6dcc8', roughness: 0.4, clearcoat: 0.6, side: THREE.DoubleSide }), []), lokur = useRef<(THREE.Group | null)[]>([])
  useFrame((_, dt) => {
    fasi.current = (fasi.current + (Math.min(dt, 0.05) * a.slog * 0.42) / 60) % 1
    const u = fasi.current; d.current = mjuk(0.08, 0.32, u) - mjuk(0.42, 0.8, u)
    const ut = mjuk(0.08, 0.14, u) - mjuk(0.34, 0.4, u), inn = mjuk(0.46, 0.54, u) + 1 - mjuk(0, 0.05, u)
    lokur.current.forEach((l, i) => { if (!l) return; const op = i < 2 ? ut : Math.min(1, u < 0.4 ? 1 - mjuk(0, 0.05, u) : inn - 1); l.rotation.z = (i % 2 ? 1 : -1) * lerp(0.1, 1.15, Math.max(0, op)) })
  })
  // Holið er perulaga: vítt í miðju og mjótt við broddinn. u er 0 efst og 1 við broddinn.
  const lag = (u: number) => (u < 0.86 ? Math.sqrt(Math.max(0, 1 - ((u - 0.3) / 0.56) ** 2)) : 0)
  const hol = (u: number) => lag(u) * H.current * (1 - d.current * K.current)
  const ytra = (u: number) => (H.current * (1 - d.current * K.current) + V.current * (1 + 0.5 * d.current * K.current)) * (u < 0.3 ? 0.62 + 0.38 * lag(u) : Math.sqrt(Math.max(0, 1 - ((u - 0.3) / 0.7) ** 2)))
  const lykill = () => H.current * 3 + V.current * 7 + d.current * (1 + K.current)
  const S = sima ? 0.62 : 0.86
  return <group position={sima ? [0.1, 0.9, 0] : [0.75, -0.3, 0]} scale={S}>
    <group rotation={[0, 0, -Math.PI / 2]} position={[0, 1.7, 0]}>
      <Lag x0={0} x1={LEN} n={64} inn={(u) => hol(u) + 0.05 * lag(u)} ut={ytra} efni={vod} lykill={lykill} />
      <Lag x0={0} x1={LEN * 0.87} n={52} inn={(u) => hol(u * 0.87)} ut={(u) => hol(u * 0.87) + 0.06} efni={hinna} lykill={lykill} />
    </group>
    {/* Ósæð til vinstri á myndinni og gátt til hægri */}
    <group position={[-0.62, 3, 0]} rotation={[0, 0, Math.PI / 2 + 0.12]}><Lag x0={-1.5} x1={2.1} n={12} inn={() => 0.52} ut={() => 0.68} efni={oesaed} lykill={() => 1} /></group>
    <group position={[0.85, 2.75, 0]} rotation={[0, 0, Math.PI / 2 - 0.32]}><Lag x0={-1.1} x1={1.3} n={16} inn={(u) => 0.62 + 0.55 * mjuk(0.3, 1, u)} ut={(u) => 0.76 + 0.55 * mjuk(0.3, 1, u)} efni={gatt} lykill={() => 1} /></group>
    {[-0.62 - 0.46, -0.62 + 0.46, 0.7 - 0.55, 0.7 + 0.55].map((x, i) => <group key={i} ref={(l) => { lokur.current[i] = l }} position={[x, i < 2 ? 2.1 : 1.75, -0.1]}><mesh material={lok} position={[i % 2 ? -0.24 : 0.24, 0, 0]} scale={[1, 0.16, 1.3]} raycast={() => null}><sphereGeometry args={[0.27, 24, 14]} /></mesh></group>)}
    {/* Blóðið: hluti fer út í hverju slagi, annað bíður í holinu */}
    <Agnir n={NB} litur="#d02a32" ljos={0.14} f={(i, t, o) => {
      const fer = slembi(i, 1) < 0.25 + 0.75 * Math.min(1, K.current / 0.42), u = fasi.current, z0 = slembi(i, 2), ang = slembi(i, 3) * 6.283, q = Math.sqrt(slembi(i, 4)), v = 0.08 + 0.72 * z0, r = Math.max(0, hol(v) - 0.2) * q, x = Math.sin(ang) * r, z = -Math.abs(Math.cos(ang) * r) * 0.9 + 0.25, y = 1.7 - v * LEN
      o.rotation.set(t * 0.6 + i, i, i * 2); let s = 1
      if (fer && i % 2) {
        if (u > 0.08 && u < 0.46) { const k = mjuk(0.08 + 0.12 * slembi(i, 5), 0.34 + 0.12 * slembi(i, 6), u); o.position.set(lerp(x, -0.75 + (slembi(i, 7) - 0.5) * 0.6, Math.min(1, k * 1.5)), lerp(y, 4.6, k), lerp(z, 0, k)); s = 1 - mjuk(0.85, 1, k) }
        else { const k = u >= 0.46 ? mjuk(0.46 + 0.1 * slembi(i, 5), 0.85, u) : 1; o.position.set(lerp(1.2 + (slembi(i, 7) - 0.5) * 0.7, x, k), lerp(3.7, y, k), lerp(0, z, k)); s = u >= 0.46 ? mjuk(0, 0.2, k) : 1 }
      } else o.position.set(x + 0.04 * Math.sin(t * 2 + i), y + 0.05 * Math.sin(t * 1.4 + i), z)
      if (hol(v) < 0.18 && o.position.y < 1.4) return false
      o.scale.setScalar(0.19 * s)
    }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[-1.1, 3.4, 0.2]} hlid={-60} texti="Ósæð" flokkur="lina" /><Merki position={[1.25, 2.5, 0.2]} hlid={70} texti="Vinstri gátt" flokkur="lina" />
    <Merki position={[a.hol * 0.82 + a.veggur * 0.45, 0.1, 0.3]} hlid={50} texti={a.merki} flokkur="lina fremst" /><Merki position={[-a.hol * 0.82 - a.veggur * 0.45, -0.7, 0.3]} hlid={-50} texti="Vinstri slegill" flokkur="lina daufur" />
  </group>
}
