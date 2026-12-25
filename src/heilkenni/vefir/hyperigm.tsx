import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Xerfdir } from '../Xerfdir'
import { YNET } from './andfosfolipid'
import { FRUMA, Laekning } from './wiskottaldrich'

const TFR = '#7a8ae0', BFR = '#c88a58', LIG = '#f0c850', VID = '#70c0a0', IGM = '#c07ac8', IGG = '#70b8d8', SYK = '#a8b850'
const glaer = (c: string, o: number) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.65} envMapIntensity={0.3} />
/** Punktar á þeirri hlið kúlu sem snýr að snertifletinum. */
const HATTAR: [number, number][] = Array.from({ length: 11 }, (_, i) => { const r = 0.75 * Math.sqrt((i + 0.5) / 11), a = i * 2.4; return [Math.cos(a) * r, Math.sin(a) * r] })
const kula = (y: number, z: number, r: number) => Math.sqrt(Math.max(0, r * r - y * y - z * z))

/* ---------- Handabandið: CD40L og CD40 ---------- */
export function Handabandid({ v }: Senueigindi) {
  const heilt = useMjukt(v ? 0 : 1, 1), t0 = useTimi(v), t = useRef<THREE.Group>(null), kj = useRef<THREE.MeshStandardMaterial>(null), bod = () => heilt.current * S(t0.current, 1.4, 2.6)
  useFrame(({ clock }) => { const s = clock.elapsedTime, inn = S(t0.current, 0.1, 1.4); if (t.current) t.current.position.x = -2.02 - 0.5 * (1 - inn) + 0.02 * Math.sin(s); if (kj.current) kj.current.emissiveIntensity = bod() * (0.35 + 0.15 * Math.sin(s * 3)) })
  const XB = 0.72, RT = 1.15, RB = 1.3
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <group ref={t} position={[-2.2, 0, 0]}>
      <mesh geometry={FRUMA} scale={RT} renderOrder={4} raycast={() => null}>{glaer(TFR, 0.36)}</mesh><mesh geometry={FRUMA} scale={0.62} position={[-0.2, 0, 0]} raycast={() => null}><Mott c="#4a58a8" /></mesh>
      {/* CD40L er þrenning */}
      <Agnir n={33} litur={LIG} ljos={0.2} r={0.095} f={(i, _t, o) => { if (heilt.current < 0.05) return false; const [y, z] = HATTAR[Math.floor(i / 3)], a = (i % 3) * 2.094; o.position.set(kula(y, z, RT) + 0.16, y + 0.075 * Math.cos(a), z + 0.075 * Math.sin(a)); o.scale.setScalar(heilt.current) }} />
    </group>
    <mesh geometry={FRUMA} scale={RB} position={[XB, 0, 0]} renderOrder={4} raycast={() => null}>{glaer(BFR, 0.36)}</mesh>
    <mesh geometry={FRUMA} scale={0.66} position={[XB + 0.2, 0, 0]} raycast={() => null}><meshStandardMaterial ref={kj} color="#8a5a3a" emissive={LIG} emissiveIntensity={0} roughness={0.8} envMapIntensity={0.3} /></mesh>
    <Agnir n={11} litur={VID} ljos={0.12} f={(i, _t, o) => { const [y, z] = HATTAR[i]; o.position.set(XB - kula(y, z, RB) - 0.12, y, z); o.rotation.z = Math.PI / 2 }}><capsuleGeometry args={[0.07, 0.2, 6, 12]} /></Agnir>
    {/* Boðin inn að kjarna */}
    <Agnir n={26} litur={LIG} ljos={0.3} r={0.05} f={(i, s, o) => { if (slembi(i, 501) > bod()) return false; const u = (slembi(i, 502) + s * 0.45) % 1, [y, z] = HATTAR[i % 11]; o.position.set(XB - kula(y, z, RB) + 0.75 * u, y * (1 - 0.6 * u), z * (1 - 0.6 * u)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    {/* IgM: fimm saman í hring */}
    <Agnir n={35} litur={IGM} ljos={0.12} f={(i, s, o) => { const h = Math.floor(i / 5); if (slembi(h, 503) < bod() * 0.75) return false; const u = (h / 7 + s * 0.055) % 1, a = (i % 5) * 1.2566 + s * 0.3 + h, cx = 1.75 + 2.1 * u, cy = (slembi(h, 504) - 0.5) * 3 * (0.35 + 0.65 * u), q = Math.min(1, u * 7, (1 - u) * 7); o.position.set(cx - Math.sin(a) * 0.2 * q, cy + Math.cos(a) * 0.2 * q, 0.6); o.rotation.set(0, 0, a + Math.PI); o.scale.setScalar(0.3 * q) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Agnir n={16} litur={IGG} ljos={0.12} f={(i, s, o) => { if (slembi(i, 505) > bod()) return false; const u = (i / 16 + s * 0.07) % 1; o.position.set(1.75 + 2.1 * u, (slembi(i, 506) - 0.5) * 3.2 * (0.35 + 0.65 * u), 0.55 + 0.3 * slembi(i, 507)); o.rotation.set(0.2 * Math.sin(s + i), 0, i + 0.2 * s); o.scale.setScalar(0.42 * Math.min(1, u * 7, (1 - u) * 7)) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Merki position={[-2.4, 1.75, 0]} texti="T-hjálparfruma" flokkur="daufur" /><Merki position={[0.7, 1.75, 0]} texti="B-fruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'B-fruman býr aðeins til IgM' : 'B-fruman skiptir um mótefnaflokk'} flokkur="fremst" />
  </Rammi>
}

export const Flokkarnir = ({ v }: Senueigindi) => <Sulur s={(v ? [0.08, 0.05, 0.3] : [0.8, 0.13, 0.08]).map((h, i) => ({ n: v ? ['IgG: lítið', 'IgA: lítið', 'IgM: nóg'][i] : ['IgG: 80%', 'IgA: 10–15%', 'IgM: 5–10%'][i], h, c: [IGG, '#e0a050', IGM][i] }))} merki="Mótefni í blóði" />

/* ---------- Átfruman fær ekki skipunina ---------- */
export function Atfruman({ v }: Senueigindi) {
  const heilt = useMjukt(v ? 0 : 1, 1), t0 = useTimi(v), hop = useRef<THREE.Group>(null), kveikt = () => heilt.current * S(t0.current, 1.2, 3.4)
  useFrame(({ clock }) => { if (hop.current) hop.current.position.set(-2.26 - 0.5 * (1 - S(t0.current, 0.1, 1.2)), 0.02 * Math.sin(clock.elapsedTime), 0) })
  const ST = useMemo(() => Array.from({ length: 15 }, (_, i): P3 => { const a = i * 2.4, r = 1.15 * Math.sqrt((i + 1.2) / 15); return [1 + Math.cos(a) * r, Math.sin(a) * r, 0.35 + 0.3 * Math.sin(i * 1.7)] }), [])
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <group ref={hop}><mesh geometry={FRUMA} scale={0.95} renderOrder={4} raycast={() => null}>{glaer(TFR, 0.38)}</mesh><mesh geometry={FRUMA} scale={0.55} raycast={() => null}><Mott c="#4a58a8" /></mesh>
      <Agnir n={33} litur={LIG} ljos={0.2} r={0.08} f={(i, _t, o) => { if (heilt.current < 0.05) return false; const [y, z] = HATTAR[Math.floor(i / 3)], a = (i % 3) * 2.094; o.position.set(kula(y * 0.8, z * 0.8, 0.95) + 0.12, y * 0.8 + 0.065 * Math.cos(a), z * 0.8 + 0.065 * Math.sin(a)); o.scale.setScalar(heilt.current) }} /></group>
    <mesh geometry={FRUMA} scale={[1.9, 1.75, 1.5]} position={[0.95, 0, 0]} renderOrder={4} raycast={() => null}>{glaer('#6aa890', 0.34)}</mesh>
    <mesh geometry={FRUMA} scale={[0.6, 0.75, 0.5]} position={[1.35, 0.1, -0.7]} raycast={() => null}><Mott c="#3f6a5c" /></mesh>
    <Agnir n={9} litur={VID} ljos={0.12} f={(i, _t, o) => { const [y, z] = HATTAR[i]; o.position.set(-0.98 + 0.35 * (y * y + z * z), y * 0.8, z * 0.8); o.rotation.z = Math.PI / 2 }}><capsuleGeometry args={[0.065, 0.2, 6, 12]} /></Agnir>
    {/* Sýklarnir í blöðrum inni í frumunni */}
    <Agnir n={15} litur={SYK} ljos={0.1} f={(i, s, o) => { const q = 1 - S(kveikt(), 0.15 + 0.5 * slembi(i, 511), 0.45 + 0.5 * slembi(i, 511)); if (q < 0.04) return false; const p = ST[i]; o.position.set(p[0] + 0.03 * Math.sin(s + i), p[1] + 0.03 * Math.cos(s * 1.2 + i), p[2]); o.rotation.set(i, s * 0.3 + i, 0); o.scale.setScalar(0.17 * q) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={130} litur="#f08858" ljos={0.3} r={0.04} f={(i, s, o) => { if (slembi(i, 512) > kveikt()) return false; const p = ST[i % 15], u = (slembi(i, 513) + s * 0.5) % 1, a = i * 2.4; o.position.set(p[0] + Math.cos(a) * 0.32 * (1 - u), p[1] + Math.sin(a) * 0.32 * (1 - u), p[2] + 0.12); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki position={[-2.6, 1.55, 0]} texti="T-hjálparfruma" flokkur="daufur" /><Merki position={[1, 2.15, 0]} texti="Átfruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'Sýklarnir lifa áfram inni í henni' : 'Átfruman eyðir sýklunum'} flokkur="fremst" />
  </Rammi>
}

export const Erfdir = ({ v }: Senueigindi) => <Xerfdir v={v} haed={-0.36} merki={[['Heilt gen', 'Hyper-IgM'], ['Heilt gen', 'Arfberi']]} />
export const Medferdin = ({ v, ...a }: Senueigindi) => <Laekning v={v} {...a} smatt={1} />
export const Lifun = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[85, 80][v]} lit={['#5aa8c8', '#8a7ae0'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={IGM} merki="Um 1 af hverri milljón" />
