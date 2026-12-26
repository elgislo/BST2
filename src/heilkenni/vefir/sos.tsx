import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'
import { Frarennslid } from './buddchiari'
import { FRUMA } from './wiskottaldrich'

const THEL = '#d890a8', BLOD = '#c03038', EITUR = '#d86a3a', PLANTA = '#7ab850', LYF = '#58c0b0', KOLL = '#d8b890'
const RX = Array.from({ length: 8 }, (_, i) => -3.1 + i * 0.72), NT = 26

/* ---------- Háræðin í lifrinni ---------- */
/** tjon 0 til 1: hve margar æðaþelsfrumur losna. eitur: 'blod' kemur með blóðinu, 'planta' breytist fyrst í lifrarfrumunum. */
function Rennsli({ tjon, eitur, lyf, lykill, merki }: { tjon: number; eitur?: 'blod' | 'planta'; lyf?: boolean; lykill: string; merki: string }) {
  const g = useNet('blodfrumur'), t0 = useTimi(lykill), k = useMjukt(tjon, 0.6), ly = useMjukt(lyf ? 1 : 0, 1), T = useRef(0), a = useMemo(() => new THREE.Color('#a86a50'), []), b = useMemo(() => new THREE.Color('#6a5058'), [])
  const s = () => k.current * S(t0.current, 0.8, 5.5)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * (1 - 0.8 * s()) })
  return <Rammi y={0.35} snu={[0.14, -0.18, 0]}>
    <Agnir n={32} litur="#fff" ljos={0} lita={(i, c) => { c.copy(a).lerp(b, s() * S(i % 8, 3, 7)) }} f={(i, t, o) => { const h = i < 16 ? 1 : -1, r = Math.floor((i % 16) / 8); o.position.set(RX[i % 8] + (r ? 0.2 : 0), h * (1.38 + r * 0.78), -0.15 * r); o.rotation.set(i, i * 2, 0); o.scale.set(0.4, 0.42, 0.42 * (1 + 0.02 * Math.sin(t + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <mesh position={[2.95, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.45, 0.45, 4.4, 40, 1, true]} /><meshPhysicalMaterial color="#5a6cb0" transparent opacity={0.4} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} /></mesh>
    {/* Æðaþelið klæðir vegginn. Skaddaðar frumur hnattast, losna og safnast fyrir við útganginn. */}
    <Agnir n={NT} litur={THEL} ljos={0.08} f={(i, t, o) => {
      const h = i % 2 ? 1 : -1, x = -3.05 + (i >> 1) * 0.43, laus = slembi(i, 2301) < k.current * 0.85, u = laus ? S(t0.current, 1 + 3 * slembi(i, 2302), 3 + 3 * slembi(i, 2302)) : 0, w = i * 2.4, r = 0.5 * Math.sqrt(slembi(i, 2303))
      const lx = 2.15 - 0.95 * slembi(i, 2304), ly2 = Math.sin(w) * r
      o.position.set(x + (lx - x) * u, h * 0.66 + (ly2 - h * 0.66) * S(u, 0, 0.5) + 0.01 * Math.sin(t * 2 + i), 0.25 + 0.3 * u * Math.cos(w)); o.rotation.z = u * i; const kr = S(u, 0, 0.3); o.scale.set(0.24 - 0.05 * kr, 0.05 + 0.13 * kr, 0.24 - 0.05 * kr)
    }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    {/* Rauðkorn */}
    <Agnir n={40} litur={BLOD} ljos={0.06} f={(i, t, o) => {
      const lek = i % 4 === 0 ? S(s(), 0.3, 0.8) : 0, u = (slembi(i, 2305) + T.current * 0.11) % 1, h = i % 8 === 0 ? 1 : -1, x = -3.4 + 6.3 * u
      o.position.set(x, (slembi(i, 2306) - 0.5) * 0.75, 0.15 + 0.3 * slembi(i, 2307)); if (lek) { o.position.x += (-2.2 + 3.6 * slembi(i, 2308) - x) * lek; o.position.y += (h * 0.87 - o.position.y) * lek }
      o.rotation.set(1.2 + 0.4 * Math.sin(t + i), i, 0); o.scale.setScalar(0.17 * (lek > 0.5 ? 1 : Math.min(1, u * 10, (1 - u) * 8)))
    }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {eitur === 'blod' && <Agnir n={46} litur={EITUR} ljos={0.3} f={(i, t, o) => { const u = (slembi(i, 2309) + t * 0.13) % 1, h = i % 2 ? 1 : -1; o.position.set(-3.4 + 5.2 * u, h * 0.6 * S(u, 0.15 + 0.5 * slembi(i, 2310), 0.4 + 0.5 * slembi(i, 2310)), 0.55); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.1, 0]} /></Agnir>}
    {eitur === 'planta' && [0, 1].map((e) => <Agnir key={e} n={40} litur={e ? EITUR : PLANTA} ljos={0.3} f={(i, t, o) => { const u = (slembi(i, 2311) + t * 0.09) % 1, h = i % 2 ? 1 : -1, x = -2.4 + 3.6 * slembi(i, 2312); if (e !== (u > 0.55 ? 1 : 0)) return false; const inn = S(u, 0.1, 0.45), ut = S(u, 0.62, 0.9); o.position.set(-3.4 + (x + 3.4) * S(u, 0, 0.4), h * (0.1 + 1.3 * inn - 0.75 * ut), 0.6); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }}>{e ? <tetrahedronGeometry args={[0.11, 0]} /> : <icosahedronGeometry args={[0.075, 0]} />}</Agnir>)}
    <Agnir n={48} litur={LYF} ljos={0.35} f={(i, t, o) => { if (ly.current < 0.05) return false; const u = (slembi(i, 2313) + t * 0.08) % 1, h = i % 2 ? 1 : -1; o.position.set(-3.4 + 5.6 * u, h * (0.1 + 0.42 * S(u, 0, 0.2)), 0.55); o.rotation.set(t, i, 0); o.scale.setScalar(ly.current * Math.min(1, u * 8, (1 - u) * 8)) }}><octahedronGeometry args={[0.08, 0]} /></Agnir>
    <Merki position={[-2.3, 2.75, 0]} texti="Lifrarfrumur" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.95, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Haraedin = ({ v }: Senueigindi) => <Rennsli tjon={v} lykill={'h' + v} merki={v ? 'Frumur losna og stífla útganginn' : 'Blóðið rennur greitt út'} />
export const Orsakir = ({ v }: Senueigindi) => <Rennsli tjon={0.6} eitur={v ? 'planta' : 'blod'} lykill={'o' + v} merki={v ? 'Lifrin breytir efninu í eitur' : 'Lyfin berast með blóðinu'} />
export const Lyfid = ({ v }: Senueigindi) => <Rennsli tjon={v ? 0.35 : 1} lyf={!!v} lykill={'l' + v} merki={v ? 'Fleiri frumur haldast á sínum stað' : 'Æðaþelið losnar'} />
export const Munurinn = ({ v, ...a }: Senueigindi) => (v ? <Rennsli tjon={1} lykill="m" merki="Stíflan er í minnstu æðunum" /> : <Frarennslid v={1} {...a} />)

/* ---------- Litla bláæðin í þversniði ---------- */
export function Blaaedin({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.55), N = 300, hringur = useMemo(() => new THREE.TorusGeometry(1.95, 0.13, 20, 90), [])
  const inn = () => 1.72 - 1.2 * k.current
  return <Rammi y={0.35} snu={[0.2, -0.3, 0]}>
    <mesh geometry={hringur} scale={[1, 1, 4]} raycast={() => null}><Mott c="#6a78b8" /></mesh>
    {/* Kollagen þykkir vegginn inn á við */}
    <Agnir n={N} litur={KOLL} ljos={0.04} f={(i, t, o) => { const w = i * 2.39996, d = slembi(i, 2321), r = 1.8 - (1.8 - inn()) * d; if (k.current < 0.04) return false; o.position.set(Math.cos(w) * r, Math.sin(w) * r, (slembi(i, 2322) - 0.5) * 0.9); o.rotation.set(0.3 * Math.sin(i), 0, w); o.scale.setScalar(S(k.current, 0.5 * d, 0.5 * d + 0.4) * (1 + 0.02 * Math.sin(t + i))) }}><capsuleGeometry args={[0.055, 0.42, 6, 10]} /></Agnir>
    <Agnir n={24} litur={THEL} ljos={0.08} f={(i, t, o) => { const w = (i / 24) * Math.PI * 2, r = inn(); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.3); o.rotation.z = w; const l = 1 - 0.55 * k.current; o.scale.set(0.07 + 0.05 * k.current, 0.22 * l + 0.01 * Math.sin(t * 2 + i), 0.3) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Agnir n={34} litur={BLOD} ljos={0.06} f={(i, t, o) => { const u = (slembi(i, 2323) + t * (0.24 - 0.18 * k.current)) % 1, w = i * 2.4, r = Math.max(0, inn() - 0.28) * Math.sqrt(slembi(i, 2324)); if (i > 34 - 24 * k.current) return false; o.position.set(Math.cos(w) * r, Math.sin(w) * r, -2.2 + 4.4 * u); o.rotation.set(i + t * 0.4, i, 0); o.scale.setScalar(0.24 * Math.min(1, u * 5, (1 - u) * 5)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Örvefur þrengir æðina' : 'Opin bláæð'} flokkur="fremst" />
  </Rammi>
}
export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[13, 26, 60][v]} lit={['#c8904a', '#d8785a', '#c05a62'][v]} />
export const Horfur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[25, 41][v]} lit={['#8a8298', LYF][v]} />
