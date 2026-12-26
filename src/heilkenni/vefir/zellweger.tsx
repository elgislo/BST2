import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const KORN = '#6a9ad8', ENSIM = '#f0a848', FITA = '#e8c860', KOL = '#e0d0a0', MILLI = '#d86a4a', GALL = '#7ab850'

/* ---------- Ensímin komast ekki inn í peroxíðkornið ---------- */
const HLID = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.35; return new THREE.Vector3(Math.cos(a), Math.sin(a), 0) })
export function Kornid({ v }: Senueigindi) {
  const op = useMjukt(v ? 0 : 1, 1.2), kula = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(({ clock }) => { kula.current?.scale.setScalar(1.5 * (1 + 0.012 * Math.sin(clock.elapsedTime * 1.6))); if (efni.current) efni.current.opacity = 0.2 + 0.12 * op.current })
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <group ref={kula}><mesh geometry={FRUMA} renderOrder={4} raycast={() => null}><meshPhysicalMaterial ref={efni} color={KORN} transparent opacity={0.3} depthWrite={false} roughness={0.35} clearcoat={0.5} /></mesh></group>
    {HLID.map((h, i) => <mesh key={i} position={h.clone().multiplyScalar(1.5)} rotation={[0, 0, Math.atan2(h.y, h.x) - Math.PI / 2]} raycast={() => null}><torusGeometry args={[0.2, 0.075, 14, 36]} /><Mott c={v ? '#7a6878' : '#a0c8f0'} /></mesh>)}
    {/* Tappi í hverju hliði þegar flutningurinn stöðvast */}
    <Agnir n={6} litur="#c04a50" ljos={0.15} f={(i, _t, o) => { const s = 1 - op.current; if (s < 0.04) return false; o.position.copy(HLID[i]).multiplyScalar(1.5); o.scale.setScalar(0.15 * s) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Ensím með merki fyrir innflutning */}
    <Agnir n={48} litur={ENSIM} ljos={0.15} f={(i, t, o) => {
      const h = HLID[i % 6], l = op.current, u = (slembi(i, 2701) + t * 0.09) % 1, a = Math.atan2(h.y, h.x), w = i * 2.4
      const ri = u < 0.6 ? 2.75 - 1.25 * S(u, 0, 0.55) : 1.5 - 1.1 * S(u, 0.6, 1) * (0.4 + 0.6 * slembi(i, 2702)), dreif = u < 0.55 ? 0.35 * (1 - S(u, 0.3, 0.52)) : 0.9 * S(u, 0.62, 1)
      const xi = Math.cos(a) * ri + dreif * Math.cos(w), yi = Math.sin(a) * ri + dreif * Math.sin(w)
      const R = 1.95 + 0.75 * slembi(i, 2703), b = slembi(i, 2704) * 6.283 + 0.08 * t, xu = Math.cos(b) * R, yu = Math.sin(b) * R * 0.92
      o.position.set(xu + (xi - xu) * l, yu + (yi - yu) * l, (slembi(i, 2705) - 0.5) * 0.9); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(1 - l * (1 - Math.min(1, u * 9, (1 - u) * 9)))
    }}><icosahedronGeometry args={[0.15, 1]} /></Agnir>
    <Merki position={[0, 2.75, 0]} texti="Umfrymi" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Ensímin sitja eftir fyrir utan' : 'Ensímin komast inn í kornið'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Mjög langar fitusýrur ---------- */
const L26 = 26
export function Fitan({ v }: Senueigindi) {
  const lif = useMjukt(v ? 0 : 1, 1.2), T = useRef(0), M = 7
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  return <Rammi y={0.35} snu={[0.08, -0.16, 0]}>
    <mesh geometry={FRUMA} position={[1.35, 0.2, 0]} scale={1.75} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={v ? '#8a8494' : KORN} transparent opacity={0.28} depthWrite={false} roughness={0.35} clearcoat={0.5} /></mesh>
    <Agnir n={22} litur={ENSIM} ljos={0.15} f={(i, t, o) => { if (lif.current < 0.04) return false; const w = i * 2.4, r = 1.35 * Math.sqrt(slembi(i, 2711)); o.position.set(1.35 + r * Math.cos(w), 0.2 + r * Math.sin(w), -0.5 + 0.1 * Math.sin(t + i)); o.scale.setScalar(lif.current) }}><icosahedronGeometry args={[0.13, 1]} /></Agnir>
    {/* Keðjur: hver kúla er eitt kolefni. Tvö losna í einu inni í korninu. */}
    <Agnir n={M * L26} litur={FITA} ljos={0.15} r={0.085} f={(i, t, o) => {
      const c = Math.floor(i / L26), j = i % L26, l = lif.current, u = (c / M + T.current * 0.07) % 1, y0 = ((c * 3) % M / (M - 1) - 0.5) * 3.9
      const eftir = 26 - 2 * Math.floor(9 * S(u, 0.42, 0.95)), x1 = -3.4 + 4.9 * S(u, 0.05, 0.42)
      let xa = x1 + (j - 13) * 0.095, ya = y0 * (1 - 0.75 * S(u, 0.15, 0.42)) + 0.2 + 0.06 * (j % 2 ? 1 : -1), s = Math.min(1, u * 12, (1 - u) * 14)
      if (j >= eftir) s = 0
      const xs = -1.75 + (j - 13) * 0.1 + 0.05 * Math.sin(t * 0.6 + c), ys = y0 + 0.2 + 0.06 * (j % 2 ? 1 : -1) + 0.05 * Math.sin(t * 0.8 + c + j * 0.25)
      xa = xs + (xa - xs) * l; ya = ys + (ya - ys) * l; s = 1 + (s - 1) * l
      if (s < 0.02) return false; o.position.set(xa, ya, 0.35 + 0.1 * (c % 3)); o.scale.setScalar(s)
    }} />
    {/* Tveggja kolefna bútar sem losna */}
    <Agnir n={36} litur="#f0f0d0" ljos={0.3} r={0.075} f={(i, t, o) => { const l = lif.current; if (l < 0.3) return false; const q = Math.floor(i / 2), u = (slembi(q, 2712) + t * 0.2) % 1, w = q * 2.4, r = 0.3 + 1.6 * u; o.position.set(1.35 + r * Math.cos(w) + (i % 2) * 0.13, 0.2 + r * Math.sin(w), 0.5); o.scale.setScalar(l * Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki position={[1.35, 2.35, 0]} texti="Peroxíðkorn" flokkur="daufur" />
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Fitusýrurnar safnast fyrir' : 'Keðjurnar eru styttar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Mýlið utan um taugasíma ---------- */
const VAFN = (() => { const p: THREE.Vector2[] = [], n = 420; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2 * 7, r = 0.42 + 0.085 * (a / 6.283); p.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)) } return p })()
function vafningur(hr: number) {
  /* Spírall sem er dreginn út eftir símanum. */
  const n = Math.floor(VAFN.length * hr), ut: number[] = [], ix: number[] = [], LEN = 1.6, D = 24
  for (let i = 0; i < n; i++) for (let j = 0; j <= D; j++) { const u = j / D, k = 1 - 0.16 * (2 * u - 1) ** 6 * (i / VAFN.length); ut.push((u - 0.5) * LEN * (1 - 0.1 * (i / VAFN.length)), VAFN[i].y * k, VAFN[i].x * k) }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < D; j++) { const a = i * (D + 1) + j, b = a + D + 1; ix.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ut, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
export function Mylid({ v }: Senueigindi) {
  const G = useMemo(() => [vafningur(1), vafningur(0.36)], []), T = useRef(0), hr = useMjukt(v ? 0.35 : 1, 1.2), bod = useRef<THREE.Mesh>(null), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => { T.current += Math.min(dt, 0.05) * hr.current * 2.6; if (bod.current) bod.current.position.x = (T.current % 7) - 3.5; if (hop.current) hop.current.rotation.x = 0.25 * Math.sin(clock.elapsedTime * 0.4) })
  return <Rammi y={0.35} snu={[0.15, -0.55, 0.12]}><group ref={hop}>
    <mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 7, 48]} /><Mott c="#d8a868" /></mesh>
    {[-2.2, 0, 2.2].map((x) => <mesh key={x} geometry={G[v]} position={[x, 0, 0]} raycast={() => null}><Mott c={v ? '#a08c70' : '#b8a684'} transparent opacity={0.62} depthWrite={false} /></mesh>)}
    <mesh ref={bod} raycast={() => null}><sphereGeometry args={[0.47, 32, 24]} /><meshPhysicalMaterial color="#70d0f8" emissive="#50b8f0" emissiveIntensity={0.9} transparent opacity={0.75} /></mesh>
  </group>
    <Merki position={[0, 1.75, 0]} texti="Mýli" flokkur="daufur" />
    <Merki key={v} position={[0, -2.5, 0]} texti={v ? 'Þunnt mýli og hægari boð' : 'Þykkt mýli og hröð boð'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Gallsýrur í lifrarfrumu ---------- */
/** lokid: hve vel síðasta þrepið gengur. lyf: cholic acid kemur að utan. */
function Gallid({ lokid, lyf, merki, lykill }: { lokid: number; lyf: number; merki: string; lykill: string }) {
  const lo = useMjukt(lokid, 1.2), ly = useMjukt(lyf, 0.9), fram = useRef(0)
  /* Framleiðslan er hemluð þegar næg gallsýra er til staðar. */
  useFrame((_, dt) => { fram.current += Math.min(dt, 0.05) * (0.13 + 0.12 * (1 - Math.max(lo.current, ly.current))) })
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <mesh geometry={FRUMA} scale={[3.15, 2.25, 0.9]} position={[0, 0.15, -0.7]} raycast={() => null}><Mott c="#7a4a48" /></mesh>
    <mesh geometry={FRUMA} position={[0.95, 0.2, 0.3]} scale={0.95} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={lokid ? KORN : '#8a8494'} transparent opacity={0.35} depthWrite={false} roughness={0.35} clearcoat={0.5} /></mesh>
    <Agnir n={70} litur="#fff" lita={(i, c) => { const u = (slembi(i, 2721) + fram.current) % 1; c.set(u < 0.3 ? KOL : u > 0.66 && lo.current > 0.5 ? GALL : MILLI) }} f={(i, t, o) => {
      const l = lo.current, u = (slembi(i, 2721) + fram.current) % 1, w = i * 2.4, d = 0.42 * Math.sqrt(slembi(i, 2722)), mg = 0.35 + 0.65 * (1 - Math.max(l, ly.current)); if (slembi(i, 2723) > mg + 0.1) return false
      const q = l > 0.5 ? S(u, 0, 1) : S(u, 0, 0.55) * 0.52, x = -2.5 + 5.2 * q, y = 0.35 * Math.sin(q * 5) + 0.2
      const st = l > 0.5 ? 0 : S(u, 0.4, 0.6); o.position.set(x + d * Math.cos(w) * (1 + 1.1 * st), y + d * Math.sin(w) * (1 + 2.4 * st), 0.35 + 0.04 * Math.sin(t * 2 + i)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 9))
    }}><icosahedronGeometry args={[0.11, 1]} /></Agnir>
    <Agnir n={40} litur={GALL} ljos={0.25} f={(i, t, o) => { const s = S(ly.current, 0.6 * slembi(i, 2724), 0.6 * slembi(i, 2724) + 0.35); if (s < 0.03) return false; const u = (slembi(i, 2725) + t * 0.1) % 1, w = i * 2.4; o.position.set(-0.6 + 3.3 * S(u, 0.35, 1) + 0.35 * Math.cos(w), -2.3 + 2 * S(u, 0, 0.5) + 0.3 * Math.sin(w), 0.6); o.rotation.set(t, i, 0); o.scale.setScalar(s * Math.min(1, u * 8, (1 - u) * 8)) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[-2.2, 1.35, 0.4]} texti="Kólesteról" flokkur="daufur" /><Merki position={[0.95, 1.6, 0.4]} texti="Peroxíðkorn" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.8, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Gallsyrur = ({ v }: Senueigindi) => <Gallid lokid={v ? 0 : 1} lyf={0} lykill={'g' + v} merki={v ? 'Milliefnin safnast upp' : 'Gallsýrur verða til'} />
export const Medferdin = ({ v }: Senueigindi) => <Gallid lokid={0} lyf={v} lykill={'m' + v} merki={v ? 'Gallsýran hemur framleiðslu milliefnanna' : 'Ekkert hemur framleiðsluna'} />

/* ---------- Hve mörg korn vinna ---------- */
export function Hoparnir({ v }: Senueigindi) {
  const k = useMjukt([0.05, 0.4, 0.72][v], 1), N = 38, virk = useMemo(() => new THREE.Color(KORN), []), daud = useMemo(() => new THREE.Color('#5a5060'), [])
  return <Rammi y={0.35} snu={[0.08, -0.2, 0]}>
    <mesh geometry={FRUMA} scale={2.45} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#c89ab0" transparent opacity={0.16} depthWrite={false} roughness={0.5} clearcoat={0.4} /></mesh>
    <mesh geometry={FRUMA} position={[-0.3, 0.1, -0.6]} scale={0.8} raycast={() => null}><Mott c="#7a5090" /></mesh>
    <Agnir n={N} litur="#fff" lita={(i, c) => { c.copy(daud).lerp(virk, S(k.current, i / N - 0.03, i / N + 0.03)) }} f={(i, t, o) => { const y = 1 - (2 * i + 1) / N, h = i * 2.39996, r = 1.35 + 0.7 * slembi(i, 2731), q = Math.sqrt(1 - y * y), w = S(k.current, i / N - 0.03, i / N + 0.03); o.position.set(Math.cos(h) * q * r, y * r, Math.sin(h) * q * r); o.scale.setScalar(0.24 + 0.05 * w * (1 + Math.sin(t * 2.4 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.9, 0]} texti={['Nær engin korn vinna', 'Sum korn vinna', 'Mörg korn vinna'][v]} flokkur="fremst" />
  </Rammi>
}

export const Blodprufan = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Langar fitusýrur', h: v ? 0.95 : 0.2, c: FITA }, { n: 'Plasmalogen', h: v ? 0.2 : 0.85, c: '#8ac0a0' }]} merki={v ? 'Annað safnast upp, hitt vantar' : 'Peroxíðkornin vinna'} />
export const Genin = () => <Hundrad hlutlaust fjoldi={60} lit="#f0a848" />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={7} haed={-0.085} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={KORN} merki="Einn í 50 svona hópum" />
