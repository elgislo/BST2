import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Xerfdir } from '../Xerfdir'
import { YNET } from './andfosfolipid'
import { FRUMA, Laekning } from './wiskottaldrich'
export { Ofsinn } from './griscelli'

const BFR = '#c88a58', TFR = '#5a98d8', EBV = '#b060c0', SLAM = '#58b098', SAP = '#f0b840', FYN = '#a878d0', HEMILL = '#c05a50', MOT = '#70b8d8'
const gler = (c: string, o: number) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.65} envMapIntensity={0.3} />

/* ---------- Veiran í B-frumunum ---------- */
const BST: P3[] = Array.from({ length: 17 }, (_, i) => { const w = i * 2.39996, r = 0.62 * Math.sqrt(i + 0.35); return [Math.cos(w) * r * 1.18, Math.sin(w) * r * 0.85, 0.25 * Math.sin(i * 1.7)] })
/** v 0: drápsfrumur eyða sýktu frumunum. v 1: þeim fjölgar óhindrað. */
export function Veiran({ v }: Senueigindi) {
  const g = useNet('sjuk'), t0 = useTimi(v), L = 11
  const lif = (i: number) => { if (v) return S(t0.current, 0.25 * i, 0.25 * i + 0.9); const t = t0.current % L; return i > 4 ? 0 : S(t, 0.2 * i, 0.2 * i + 0.6) * (1 - S(t, 2.6 + i * 1.5, 3.4 + i * 1.5)) }
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <Agnir n={17} litur="#8a5a3a" ljos={0.05} f={(i, t, o) => { const s = lif(i); if (s < 0.03) return false; const p = BST[i]; o.position.set(p[0], p[1] + 0.03 * Math.sin(t + i), p[2]); o.scale.setScalar(0.26 * s) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={17} litur={BFR} ljos={0.05} gegn={0.42} f={(i, t, o) => { const s = lif(i); if (s < 0.03) return false; const p = BST[i]; o.position.set(p[0], p[1] + 0.03 * Math.sin(t + i), p[2]); o.scale.setScalar(0.52 * s * (1 + 0.02 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={85} litur={EBV} ljos={0.3} f={(i, t, o) => { const c = i % 17, s = lif(c); if (s < 0.1) return false; const p = BST[c], w = i * 2.4 + t * 0.4; o.position.set(p[0] + 0.36 * s * Math.cos(w), p[1] + 0.36 * s * Math.sin(w), p[2] + 0.3); o.rotation.set(t, i, 0); o.scale.setScalar(s) }}><icosahedronGeometry args={[0.065, 0]} /></Agnir>
    {/* T-drápsfrumur */}
    <Agnir n={7} litur={TFR} ljos={0.06} f={(i, t, o) => {
      if (!v) { if (i > 1) return false; const q = t0.current % L, n = Math.min(4, Math.max(0, Math.floor((q - 1.6) / 1.5) + 0)), m = S((q - 1.6) / 1.5 - Math.floor((q - 1.6) / 1.5), 0, 0.4), a = BST[Math.max(0, n - 1)], b = BST[n], h = i ? -0.62 : 0.62; o.position.set(a[0] + (b[0] - a[0]) * m + h, a[1] + (b[1] - a[1]) * m + 0.35 * (i ? -1 : 1), 0.5) }
      else { const w = i * 0.9 + 0.12 * Math.sin(t * 0.5 + i), r = S(t0.current, 0.5 * i, 0.5 * i + 1); if (r < 0.03) return false; o.position.set(Math.cos(w) * 2.95, Math.sin(w) * 2.05, 0.4) }
      o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.42)
    }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Sýktum B-frumum fjölgar' : 'Sýktu frumunum er eytt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- SAP tengir viðtakann við boðin ---------- */
export function Tengilidurinn({ v }: Senueigindi) {
  const t0 = useTimi(v), sap = useRef<THREE.Group>(null), fyn = useRef<THREE.Group>(null), hem = useRef<THREE.Group>(null), N = 34
  const bod = () => (v ? 0 : S(t0.current, 2.6, 3.4))
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, a = S(t0.current, 0.3, 1.4), b = S(t0.current, 1.4, 2.5)
    if (sap.current) { sap.current.visible = !v; sap.current.position.set(-0.42 - 1.8 * (1 - a), -1.05 + 0.02 * Math.sin(t * 2), 0.1) }
    if (fyn.current) { fyn.current.position.set(v ? -2.1 + 0.15 * Math.sin(t * 0.7) : -1.2 - 1.4 * (1 - b), v ? -1.7 + 0.1 * Math.cos(t) : -1.35, 0.1) }
    if (hem.current) { hem.current.visible = !!v; hem.current.position.set(0.48 + 1.8 * (1 - a), -1.1 + 0.02 * Math.sin(t * 2), 0.1) }
  })
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    {/* Himnur beggja frumna: tvö lög af fituefnum */}
    {[1.75, -0.35].map((y, j) => <group key={y} position={[0, y, 0]}><Agnir n={N * 6} litur={j ? '#5a88b8' : '#b88868'} ljos={0.03} f={(i, t, o) => { const x = ((i % N) - (N - 1) / 2) * 0.18, r = Math.floor(i / N), z = ((r % 3) - 1) * 0.32; o.position.set(x, (r < 3 ? 0.14 : -0.14) + 0.03 * Math.sin(x * 2 + t), z); if (Math.abs(x) < 0.17 && z > -0.2 && z < 0.2) return false }}><sphereGeometry args={[0.095, 14, 10]} /></Agnir></group>)}
    {/* Viðtakinn SLAM á báðum frumum, eins sameindir sem grípa hvor í aðra */}
    {[[1.62, 0.5], [1.12, 0.42], [0.42, 0.42], [-0.12, 0.55], [-0.85, 0.75]].map(([y, l], i) => <mesh key={i} position={[i < 2 ? 0.05 : -0.03, y, 0]} rotation={[0, 0, i === 1 ? 0.25 : i === 2 ? 0.25 : 0]} raycast={() => null}><capsuleGeometry args={[i === 1 || i === 2 ? 0.16 : 0.09, l * 0.7, 10, 18]} /><Mott c={i < 2 ? '#8ac0a8' : SLAM} /></mesh>)}
    <group ref={sap}><mesh geometry={FRUMA} scale={[0.3, 0.27, 0.27]} raycast={() => null}><Mott c={SAP} /></mesh></group>
    <group ref={fyn}><mesh geometry={FRUMA} scale={[0.5, 0.4, 0.4]} raycast={() => null}><Mott c={v ? '#6a6078' : FYN} /></mesh></group>
    <group ref={hem}><mesh geometry={FRUMA} scale={[0.44, 0.36, 0.36]} raycast={() => null}><Mott c={HEMILL} /></mesh></group>
    <Agnir n={44} litur={FYN} ljos={0.4} r={0.06} f={(i, t, o) => { if (slembi(i, 2401) > bod()) return false; const u = (slembi(i, 2402) + t * 0.4) % 1, w = (slembi(i, 2403) - 0.5) * 2.2; o.position.set(-1.2 + Math.sin(w) * 1.6 * u, -1.6 - Math.cos(w) * 1.0 * u, 0.3); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 4)) }} />
    <Merki position={[-2.35, 2.35, 0]} texti="B-fruma" flokkur="daufur" /><Merki position={[-2.35, 0.35, 0]} texti="T-fruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Hemill sest í stað SAP' : 'Boðin berast inn í T-frumuna'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Mótefnin ---------- */
export function Motefnin({ v }: Senueigindi) {
  const t0 = useTimi(v), h = useRef<THREE.Group>(null), gj = () => (v ? 0.12 : S(t0.current, 1.2, 2.6))
  useFrame(({ clock }) => { const t = clock.elapsedTime, a = S(t0.current, 0.1, 1.2); if (h.current) h.current.position.set(v ? -1.55 - 1.0 * S(t0.current, 0.9, 2.2) + 0.08 * Math.sin(t * 0.8) : -2.2 + 0.65 * a, v ? 0.25 * Math.sin(t * 0.6) : 0, 0) })
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <group ref={h}><mesh geometry={FRUMA} scale={0.95} renderOrder={4} raycast={() => null}>{gler(TFR, 0.36)}</mesh><mesh geometry={FRUMA} scale={0.55} raycast={() => null}><Mott c="#3a5a98" /></mesh></group>
    <mesh geometry={FRUMA} position={[0.45, 0, 0]} scale={1.15} renderOrder={4} raycast={() => null}>{gler(BFR, 0.36)}</mesh><mesh geometry={FRUMA} position={[0.6, 0, 0]} scale={0.6} raycast={() => null}><Mott c="#8a5a3a" /></mesh>
    <Agnir n={30} litur={MOT} ljos={0.14} f={(i, t, o) => { if (slembi(i, 2411) > gj()) return false; const u = (i / 30 + t * 0.07) % 1; o.position.set(1.3 + 2.1 * u, (slembi(i, 2412) - 0.5) * 3.6 * (0.3 + 0.7 * u), 0.5 + 0.3 * slembi(i, 2413)); o.rotation.set(0.2 * Math.sin(t + i), 0, i + 0.2 * t); o.scale.setScalar(0.46 * Math.min(1, u * 7, (1 - u) * 7)) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Merki position={[-1.9, 1.7, 0]} texti="T-hjálparfruma" flokkur="daufur" /><Merki position={[0.7, 1.7, 0]} texti="B-fruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'T-fruman losnar of fljótt' : 'B-fruman fær hjálp'} flokkur="fremst" />
  </Rammi>
}

export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[35, 50, 30][v]} lit={['#c05a50', MOT, BFR][v]} />
export const Horfur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[25, 71][v]} lit={['#8a8298', '#6ab890'][v]} />
export const Medferdin = ({ v, ...a }: Senueigindi) => <Laekning v={v} {...a} smatt={1} merki={['Lyf og mótefni styðja varnirnar', 'Frumur úr gjafa taka við', 'Eigin frumur fá heilt gen'][v]} />
export const Erfdir = ({ v }: Senueigindi) => <Xerfdir v={v} haed={-0.34} merki={[['Heilt gen', 'XLP'], ['Heilt gen', 'Arfberi']]} />
export const Gerdirnar = () => <Punktar n={100} b={20} lit={80} c={SAP} merki="Um 80 af 100 eru með gerð 1" />
