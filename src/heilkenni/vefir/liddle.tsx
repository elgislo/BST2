import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { NA, Veggur } from '../Pipla'
import { Mott, Rammi, S } from '../Rammi'
import { RAUTT, VATN } from '../Sia'

const NATR = [NA]
export const Gongin = ({ v }: Senueigindi) => <Veggur d={{ opid: v ? 0.95 : 0.35, ferjur: v ? 3 : 1, litir: NATR }} nafn="ENaC-göng" lykill={v} merki={v ? 'Of mörg göng í himnunni' : 'Fá göng og lítið natríum inn'} />

/** Göngin í himnunni séð frá hlið. Halinn fær miða og göngin eru dregin inn. Án hala sitja þau áfram og hrannast upp. */
export function Forgun({ v }: Senueigindi) {
  const f = useMjukt(v ? 1 : 0, 0.7), N = 12, x = (i: number) => -3 + i * 0.545
  /** Ferð hverra gangna: 0 í himnunni, 1 komin niður í leysikornið. */
  const nidur = (i: number, t: number) => { const u = (slembi(i, 31) + t * 0.07) % 1; return S(u, 0.55, 0.95) }, er = (i: number, t: number) => { const u = (slembi(i, 31) + t * 0.07) % 1, fast = i % 3 === 0 || f.current > 0.12 + 0.07 * i; return fast && f.current > 0.12 + 0.07 * i ? { s: 1, n: 0 } : i % 2 ? { s: f.current > 0.12 + 0.07 * i ? 1 : 0, n: 0 } : { s: Math.min(1, u * 8, (1 - u) * 16) * (1 - 0.5 * nidur(i, t)), n: nidur(i, t) } }
  const stad = (i: number, n: number) => [x(i) * (1 - 0.55 * n), 0.95 - 2.3 * n] as const
  return <Rammi y={0.35} snu={[0.14, -0.2, 0]}>
    {[0.1, -0.1].map((d) => <Agnir key={d} n={210} litur="#8a7ab0" ljos={0.04} r={0.1} f={(i, t, o) => { o.position.set(-3.45 + (i % 35) * 0.203, 0.95 + d + 0.02 * Math.sin(t * 1.5 + i), -0.6 + Math.floor(i / 35) * 0.21) }} />)}
    {[-1, 1].map((h) => <Agnir key={h} n={N} litur="#4a9aa0" ljos={0.14} f={(i, t, o) => { const { s, n } = er(i, t); if (s < 0.03) return false; const [a, b] = stad(i, n); o.position.set(a + h * 0.11, b, 0.55); o.rotation.z = h * 0.08; o.scale.setScalar(s) }}><capsuleGeometry args={[0.085, 0.5, 8, 16]} /></Agnir>)}
    {/* Halinn sem er merktur til förgunar */}
    <Agnir n={N} litur="#d8a858" ljos={0.14} f={(i, t, o) => { const { s, n } = er(i, t), e = s * (1 - S(f.current, 0.05 * i, 0.05 * i + 0.3)); if (e < 0.03) return false; const [a, b] = stad(i, n); o.position.set(a, b - 0.5 * s, 0.55); o.scale.setScalar(e) }}><capsuleGeometry args={[0.04, 0.32, 6, 10]} /></Agnir>
    <Agnir n={N} litur="#e06050" ljos={0.2} r={0.1} f={(i, t, o) => { const { s, n } = er(i, t), e = s * (1 - S(f.current, 0.05 * i, 0.05 * i + 0.3)) * (i % 2 ? 0 : 1); if (e < 0.03) return false; const u = (slembi(i, 31) + t * 0.07) % 1, q = S(u, 0.3, 0.5); if (q < 0.03) return false; const [a, b] = stad(i, n); o.position.set(a + 0.02, b - 0.72 * s - (1 - q) * 0.6, 0.62); o.scale.setScalar(e * q) }} />
    <mesh position={[0, -1.4, 0.3]} renderOrder={4} scale={[1.9, 0.5, 0.6]} raycast={() => null}><sphereGeometry args={[1, 44, 30]} /><meshPhysicalMaterial color="#6a9ac0" transparent opacity={0.25} depthWrite={false} roughness={0.35} /></mesh>
    <Agnir n={60} litur={NA} ljos={0.28} r={0.07} f={(i, t, o) => { const k = i % N; if (er(k, t).s < 0.4 || er(k, t).n > 0.05) return false; const u = (slembi(i, 33) + t * 0.22) % 1; o.position.set(x(k) + (slembi(i, 34) - 0.5) * 0.5 * Math.abs(u - 0.45) * 2, 2.4 - u * 2.9, 0.55); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[-3.2, 1.9, 0]} texti="Pípla" flokkur="daufur" /><Merki position={[2.55, -1.4, 0.4]} texti="Niðurbrot" flokkur="daufur" />
    <Merki key={v} position={[0, -2.55, 0]} texti={v ? 'Halann vantar og göngin sitja föst' : 'Miði á halanum kallar á niðurbrot'} flokkur="fremst" />
  </Rammi>
}

/** Slagæð þar sem natríum heldur í vatn og þrýstingurinn hækkar. */
export function Aedin({ v }: Senueigindi) {
  const k = useMjukt(v ? 1 : 0, 0.7), g = useNet('blodfrumur'), ref = useRef<THREE.Group>(null), fas = useRef(0)
  useFrame(({ clock }, dt) => { fas.current += Math.min(dt, 0.05); const p = Math.max(0, Math.sin(clock.elapsedTime * 6)) ** 3; if (ref.current) { const s = 1 + 0.17 * k.current + p * (0.025 + 0.06 * k.current); ref.current.scale.set(1, s, s) } })
  return <Rammi y={0.35} snu={[0.14, -0.34, 0]}>
    <group ref={ref}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[1.45, 1.45, 6.4, 64, 1, true, Math.PI * 0.48, Math.PI * 1.04]} /><Mott c="#a04048" /></mesh><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[1.24, 1.24, 6.42, 64, 1, true, Math.PI * 0.48, Math.PI * 1.04]} /><Mott c="#c07068" /></mesh></group>
    <Agnir n={30} litur={RAUTT} ljos={0.1} f={(i, _t, o) => { const u = (slembi(i, 41) + fas.current * 0.08) % 1, w = slembi(i, 42) * 6.283, r = 0.95 * Math.sqrt(slembi(i, 43)) * (1 + 0.15 * k.current); o.position.set(-3.4 + u * 6.8, Math.cos(w) * r, Math.sin(w) * r * 0.8); o.rotation.set(i, u * 8, i * 2); o.scale.setScalar(0.28 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
    {[{ c: VATN, n: 110, m: 0.4 }, { c: NA, n: 46, m: 0.3 }].map((q, j) => <Agnir key={q.c} n={q.n} litur={q.c} ljos={0.28} r={j ? 0.085 : 0.07} f={(i, _t, o) => { const z = i + j * 200; if (slembi(z, 44) > q.m + (1 - q.m) * k.current) return false; const u = (slembi(z, 45) + fas.current * 0.08) % 1, w = slembi(z, 46) * 6.283, r = 1.05 * Math.sqrt(slembi(z, 47)) * (1 + 0.15 * k.current); o.position.set(-3.4 + u * 6.8, Math.cos(w) * r, Math.sin(w) * r * 0.85 + 0.1); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />)}
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Meira salt, meira vatn, hærri þrýstingur' : 'Hæfilegt magn af vökva'} flokkur="fremst" />
  </Rammi>
}
const BL = '#d86a60', KA = '#a88ae0', AL = '#e0a050', H = [[0.88, 0.25, 0.12], [0.85, 0.25, 0.9], [0.4, 0.25, 0.85]]
export const Hormonin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Blóðþrýstingur', h: H[v][0], c: BL }, { n: 'Kalíum', h: H[v][1], c: KA }, { n: 'Aldósterón', h: H[v][2], c: AL }]} merki={['Liddle', 'Conn-heilkenni', 'Bartter og Gitelman'][v]} />
export const Medferdin = ({ v }: Senueigindi) => <Veggur d={{ opid: 0.95, ferjur: 3, tappi: v ? 0 : 0.95, litir: NATR }} nafn="ENaC-göng" lykill={v} merki={v ? 'Göngin standa enn opin' : 'Amíloríð stíflar göngin'} />
export const Erfdir = ({ v }: Senueigindi) => v ? <Punktar n={330} b={26} lit={5} c="#e07a68" merki="5 af 330" /> : <Hundrad hlutlaust fjoldi={50} lit="#e0a050" />
