import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'
import { Xerfdir } from '../Xerfdir'
import { FRUMA } from './wiskottaldrich'

const A = '#d89a50', B = '#6aa0c8', E1 = '#70b890', E2 = '#c070a8', KORN = '#8a70b8'

/* ---------- Leysikornið ---------- */
/** Langar sykurkeðjur koma inn í leysikorn. v 1: ensímið vantar og þær hrannast upp. */
export function Leysikornid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), T = useRef(0), kula = useRef<THREE.Group>(null), KE = useMemo(() => Array.from({ length: 13 }, (_, i) => { const h = i * 2.4, r = 1.45 * Math.sqrt((i + 0.5) / 13); return [Math.cos(h) * r, Math.sin(h) * r * 0.9, (slembi(i, 721) - 0.5) * 1.3, i * 1.9] as const }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); kula.current?.scale.setScalar(1 + 0.16 * k.current) })
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <group ref={kula}><mesh renderOrder={5} raycast={() => null}><sphereGeometry args={[2.05, 64, 48]} /><meshPhysicalMaterial color={KORN} transparent opacity={0.2} depthWrite={false} roughness={0.6} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh></group>
    <Agnir n={13 * 8} litur="#fff" ljos={0} lita={(i, c) => { c.set(i % 2 ? A : B) }} f={(i, _t, o) => {
      const j = Math.floor(i / 8), m = i % 8, q = KE[j], stok = slembi(j, 722) > k.current ? 1 : 0, u = (slembi(j, 723) + T.current * 0.09) % 1
      const x = (m - 3.5) * 0.21, sundr = stok ? S(u, 0.35 + m * 0.04, 0.6 + m * 0.04) : 0, inn = stok ? 1 - S(u, 0, 0.25) : 0, g = 1 + 0.12 * k.current
      const c = Math.cos(q[3]), s = Math.sin(q[3]), b = 0.1 * Math.sin(m * 0.9 + T.current * 0.8 + j)
      o.position.set(q[0] * g + x * c - b * s - 3 * inn, q[1] * g + x * s + b * c + 0.8 * inn, q[2])
      o.position.x += sundr * 2.6 * (0.5 + slembi(i, 724)); o.position.y += sundr * (slembi(i, 725) - 0.5) * 3
      o.scale.setScalar(0.13 * (1 - 0.95 * S(sundr, 0.6, 1)) * (stok ? S(u, 0, 0.06) : 1)) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    <Agnir n={7} litur={E1} ljos={0.12} f={(i, t, o) => { const s = 1 - k.current; if (s < 0.04) return false; const h = i * 0.9 + t * 0.25; o.position.set(Math.cos(h) * (0.6 + 0.15 * i), Math.sin(h * 1.1) * (0.6 + 0.13 * i), 0.8 * Math.sin(i * 2)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.3 * s) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki position={[-2.1, 2.3, 0]} texti="Leysikorn" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Keðjurnar hrannast upp' : 'Ensímið klippir keðjurnar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Keðjan ---------- */
/** Tvö þrep við endann á sömu keðju. v 0: bæði virka, 1: Hurler, 2: Hunter. */
export function Kedjan({ v }: Senueigindi) {
  const t0 = useTimi(v), brot = () => (v ? 0 : t0.current * 0.32)
  const e1 = useRef<THREE.Group>(null), e2 = useRef<THREE.Group>(null), hv = useRef<THREE.Group>(null)
  const klippt = () => Math.floor(brot()) % 9
  useFrame(({ clock }) => { const t = clock.elapsedTime, f = brot() % 1, x = v ? -1.9 : -1.9 + klippt() * 0.62
    if (e2.current) { e2.current.visible = v !== 2; const n = v === 0 ? 1 - S(f, 0.35, 0.5) + S(f, 0.85, 1) : 0; e2.current.position.set(x + 0.1, 1.05 + 0.9 * (1 - n) * (v === 0 ? 1 : 0) + 0.03 * Math.sin(t * 2) + (v === 1 ? 0.9 : 0), 0.15) }
    if (e1.current) { e1.current.visible = v !== 1; const n = v === 0 ? S(f, 0.45, 0.6) * (1 - S(f, 0.9, 1)) : 0; e1.current.position.set(x - 0.05, -0.85 - 0.75 * (1 - n) + 0.03 * Math.sin(t * 2.3), 0.15) }
    if (hv.current) hv.current.visible = v > 0 })
  return <Rammi y={0.35} snu={[0.1, -0.14, 0]}>
    <Agnir n={9} litur="#fff" ljos={0} lita={(i, c) => { c.set(i % 2 ? B : A) }} f={(i, t, o) => { const f = brot() % 1, n = klippt(), fer = i === n ? S(f, 0.65, 1) : 0; if (i < n) return false; o.position.set(-1.9 + i * 0.62 - 1.2 * fer, 0.06 * Math.sin(i + t) - 1.2 * fer * fer, 0); o.scale.setScalar(0.3 * (1 - fer)) }}><sphereGeometry args={[1, 32, 24]} /></Agnir>
    {/* Súlfathópar standa upp úr keðjunni */}
    <Agnir n={9} litur="#e8d060" ljos={0.15} f={(i, t, o) => { const f = brot() % 1, n = klippt(); if (i < n) return false; const af = i === n ? (v === 1 ? 1 : S(f, 0.15, 0.4)) : 0; if (af > 0.98) return false; o.position.set(-1.9 + i * 0.62 - 0.5 * af, 0.38 + 0.06 * Math.sin(i + t) + 1.1 * af, 0.05); o.scale.setScalar(0.12 * (1 - af)) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    <group ref={e2}><mesh scale={0.62} geometry={FRUMA} raycast={() => null}><Mott c={E2} /></mesh></group>
    <group ref={e1}><mesh scale={0.62} geometry={FRUMA} raycast={() => null}><Mott c={E1} /></mesh></group>
    <group ref={hv} position={[-2.5, 0, 0.3]}>{[0.78, -0.78].map((r) => <mesh key={r} rotation={[0, 0, r]} raycast={() => null}><capsuleGeometry args={[0.06, 0.6, 10, 18]} /><Mott c="#d85a50" /></mesh>)}</group>
    <Merki position={[1.9, 1.15, 0]} texti="Löng sykurkeðja" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={['Fyrst súlfat, svo sykra', 'Hurler: sykran losnar ekki', 'Hunter: súlfatið losnar ekki'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Bólgin fruma ---------- */
export function Fruman({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { hop.current?.scale.setScalar(0.82 + 0.26 * k.current + 0.01 * Math.sin(clock.elapsedTime)) })
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <group ref={hop}><mesh geometry={FRUMA} scale={2.15} renderOrder={6} raycast={() => null}><meshPhysicalMaterial color="#c89a90" transparent opacity={0.24} depthWrite={false} roughness={0.6} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh>
      <mesh position={[0.45, 0.25, -0.3]} raycast={() => null}><sphereGeometry args={[0.62, 48, 36]} /><Mott c="#2f6a8a" /></mesh>
      <Agnir n={34} litur={KORN} ljos={0.1} f={(i, t, o) => { const y = 1 - (i + 0.5) / 17, h = i * 2.4, r = Math.sqrt(1 - y * y), d = 1.45 - 0.12 * slembi(i, 731); o.position.set(Math.cos(h) * r * d, y * d, Math.sin(h) * r * d * 0.8); o.scale.setScalar((0.12 + 0.05 * slembi(i, 732)) * (1 + 1.25 * k.current * (0.6 + 0.6 * slembi(i, 733))) * (1 + 0.03 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    </group>
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Leysikornin fylla frumuna' : 'Leysikornin eru lítil'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Ensím í æð ---------- */
/** Ensím úr blóði fer inn í frumur. v 1: þéttur æðaveggur í heila stöðvar það. */
export function Ensimgjof({ v }: Senueigindi) {
  const t0 = useTimi(v)
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    <mesh position={[0, 1.35, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.72, 0.72, 7, 48, 1, true]} /><meshPhysicalMaterial color="#c86a78" transparent opacity={0.22} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Agnir n={v ? 14 : 9} litur="#c87880" ljos={0.05} f={(i, _t, o) => { const m = v ? 14 : 9; o.position.set(-3.3 + (6.6 * i) / (m - 1), 0.6, 0); o.scale.set(v ? 0.25 : 0.24, 0.1, 0.5) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={5} litur={v ? '#b8a0c8' : '#b07860'} ljos={0} f={(i, t, o) => { o.position.set(-2.6 + i * 1.3, -1.15 + 0.02 * Math.sin(t + i), 0); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.62) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={20} litur={KORN} ljos={0.1} f={(i, _t, o) => { const j = i % 5, h = i * 1.7, s = v ? 1 : 1 - 0.65 * S(t0.current, 2, 6); o.position.set(-2.6 + j * 1.3 + 0.34 * Math.cos(h), -1.15 + 0.34 * Math.sin(h), 0.52); o.scale.setScalar(0.17 * s) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={44} litur={E1} ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 741) + t * 0.13) % 1, nid = i % 2 === 0, j = i % 5, x0 = -3.4 + 6.8 * u, y0 = 1.35 + (slembi(i, 742) - 0.5) * 0.9
      if (!nid) { o.position.set(x0, y0, 0.3); o.scale.setScalar(0.11 * Math.min(1, u * 10, (1 - u) * 10)); return }
      const xm = -2.6 + j * 1.3 + 0.35, f = S(u, 0.35, 0.9), y = v ? y0 - 0.55 * Math.sin(Math.min(1, f * 1.2) * Math.PI) : y0 + (-1.1 - y0) * f
      o.position.set(v ? x0 : xm - 1.2 * (1 - S(u, 0, 0.35)), v ? Math.max(0.78, y) : y, 0.45); o.scale.setScalar(0.11 * Math.min(1, u * 10, (1 - u) * 10)) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki position={[-2.7, 2.4, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[2.5, -2.05, 0]} texti={v ? 'Heilafrumur' : 'Lifrarfrumur'} flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Þéttur veggur stöðvar ensímið' : 'Ensímið kemst inn og tæmir'} flokkur="fremst" />
  </Rammi>
}

export const Erfdir = ({ v }: Senueigindi) => <Xerfdir v={v} haed={-0.42} merki={[['Heilt gen', 'Hunter'], ['Heilt gen', 'Arfberi']]} />
export const Frumuskipti = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[85, 56][v]} lit={['#5aa8c8', '#6ab890'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={A} merki="Um 1 af 25.000 á Norður-Írlandi" />
