import { useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../../components/Smatt'
import { useGler } from '../../hormon/Ahrif'
import { useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferja } from '../Senur'
import type { Hlutaeigindi } from '../sena'
import { DOP, AMF, LYS, CON } from '../efni/adhd'
import { Korn, X, Klukkuas } from './sameiginlegt/dagur'
import { lerp } from './sameiginlegt/grunnur'

/** Tvær sýnir hlið við hlið, eða hvor yfir annarri á síma. */
function Tvennt({ a, b, bil = 3.6, k = 1, ks = k, bilS = 2.4, x = 1.2 }: { x?: number; a: ReactNode; b: ReactNode; bil?: number; k?: number; ks?: number; bilS?: number }) {
  const mjo = useThree((s) => s.size.width < 760)
  return <group position={mjo ? [0.6, -0.5, 0] : [x, 0, 0]}><group position={mjo ? [0, bilS, 0] : [-bil, 0, 0]} scale={mjo ? ks : k}>{a}</group><group position={mjo ? [0, -bilS, 0] : [bil, 0, 0]} scale={mjo ? ks : k}>{b}</group></group>
}
export const Ferjur = () => <Tvennt k={0.6} ks={0.45} bilS={2.3}
  a={<group position={[-0.8, 0, 0]}><Ferja hver="dat" lyf litur={DOP} faein /><Merki position={[2.9, 4.3, 0]} texti="Concerta" flokkur="fremst" /><Merki position={[0.8, -4.1, 0.4]} texti="Ferjan er lokuð" flokkur="daufur" /></group>}
  b={<group position={[-0.8, 0, 0]}><Ferja hver="dat" lyf ofug litur={DOP} faein /><Merki position={[2.9, 4.3, 0]} texti="Elvanse" flokkur="fremst" /><Merki position={[0.8, -4.1, 0.4]} texti="Ferjan snýst við" flokkur="daufur" /></group>} />
/** Osmósutafla: vatn kemst inn um himnuna, þrýstilagið þenst og ýtir lyfinu út um gat. */
function Osmosutafla() {
  const T = useTimi(0), skel = useGler('#bfeee6', 1.2), yta = useRef<THREE.Mesh>(null), lyf = useRef<THREE.Mesh>(null), kapa = useRef<THREE.Mesh>(null), P = useRef(0), u90: [number, number, number] = [0, 0, Math.PI / 2]
  useFrame(() => {
    const p = P.current = Math.min(1, (T.current % 17) / 14), m = lerp(0.95, -1.75, mjuk(0.05, 1, p))
    if (yta.current) { yta.current.scale.y = 1.95 - m; yta.current.position.x = (1.95 + m) / 2 }
    if (lyf.current) { const l = Math.max(0.001, m + 1.95); lyf.current.scale.y = l; lyf.current.position.x = -1.95 + l / 2 }
    if (kapa.current) { const k = 1 - mjuk(0, 0.14, p); kapa.current.visible = k > 0.02; kapa.current.scale.setScalar(0.96 + 0.08 * k); (kapa.current.material as THREE.MeshPhysicalMaterial).opacity = 0.75 * k }
  })
  return <group rotation={[0.25, 0.25, 0]}>
    <mesh rotation={u90} material={skel} renderOrder={5} raycast={() => null}><capsuleGeometry args={[1.08, 2.6, 24, 64]} /></mesh>
    <mesh ref={kapa} rotation={u90} renderOrder={6} raycast={() => null}><capsuleGeometry args={[1.16, 2.6, 24, 64]} /><meshPhysicalMaterial color={CON} roughness={0.5} transparent depthWrite={false} /></mesh>
    <mesh ref={lyf} rotation={u90} raycast={() => null}><cylinderGeometry args={[0.9, 0.9, 1, 48]} /><meshPhysicalMaterial color={CON} roughness={0.7} emissive={CON} emissiveIntensity={0.12} /></mesh>
    <mesh ref={yta} rotation={u90} raycast={() => null}><cylinderGeometry args={[0.9, 0.9, 1, 48]} /><meshPhysicalMaterial color="#c86a5a" roughness={0.7} /></mesh>
    <Agnir n={70} litur={CON} ljos={0.8} r={0.075} f={(i, t, o) => { const p = P.current; if (p < 0.06 || p > 0.98) return false; const u = (slembi(i) + t * 0.16) % 1, a = slembi(i, 1) * 6.28, d = u ** 1.2 * (0.4 + slembi(i, 2)) * 1.1; o.position.set(-2.4 - u * 1.9, Math.cos(a) * d, Math.sin(a) * d); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 4)) }} />
    <Agnir n={50} litur={CON} ljos={0.8} r={0.07} f={(i, _t, o) => { const u = mjuk(0, 0.2, P.current - slembi(i) * 0.05); if (u <= 0 || u >= 1) return false; const a = slembi(i, 1) * 6.28, R = 1.15 + u * 1.5; o.position.set((slembi(i, 2) - 0.5) * 3.8, Math.cos(a) * R, Math.sin(a) * R); o.scale.setScalar(1 - u) }} />
    <Agnir n={44} litur="#6fb4ff" ljos={0.6} r={0.065} f={(i, t, o) => { const u = (slembi(i, 3) + t * 0.22) % 1, a = slembi(i, 4) * 6.28, R = lerp(2.1, 0.99, u); o.position.set(-1.2 + slembi(i, 5) * 3.2, Math.cos(a) * R, Math.sin(a) * R); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Merki position={[1.4, 1.75, 0]} texti="Vatn fer inn" flokkur="daufur" /><Merki position={[-2.6, -1.5, 0]} texti="Lyfið þrýstist út" flokkur="daufur" /><Merki position={[1.5, -1.5, 0]} texti="Þrýstilag þenst" flokkur="daufur" />
  </group>
}
function Blodkornsklipping() {
  const st = (i: number, t: number, hv: number, o: THREE.Object3D) => { const u = (i / 16 + t * 0.075) % 1, a = slembi(i) * 6.28, inn = mjuk(0, 0.42, u), ut = mjuk(0.5, 1, u), b = a + 2 + hv * 1.6, r0 = lerp(3.1, 0.5 + slembi(i, 1) * 0.7, inn); o.position.set(Math.cos(a) * r0 + (hv ? 0.11 : -0.11) + Math.cos(b) * ut * 2.4, Math.sin(a) * r0 * 0.68 + Math.sin(b) * ut * 1.6, 0.55 + 0.1 * Math.sin(t * 2 + i)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 6)) }
  return <group><Korn r={2.15} gegn={0.6} />
    <Agnir n={16} litur={AMF} ljos={0.7} r={0.14} f={(i, t, o) => st(i, t, 1, o)} /><Agnir n={16} litur={LYS} ljos={0.5} r={0.12} f={(i, t, o) => st(i, t, 0, o)} />
    <Merki position={[0, -2, 0.6]} texti="Rautt blóðkorn klippir lyfið" flokkur="daufur" /></group>
}
export const Leidir = () => <Tvennt k={0.95} ks={0.72} bilS={2.1} bil={3} x={0.7} a={<><Osmosutafla /><Merki position={[1.2, 2.6, 0]} texti="Concerta" flokkur="fremst" /></>} b={<><Blodkornsklipping /><Merki position={[1.2, 2.6, 0]} texti="Elvanse" flokkur="fremst" /></>} />
export function TveirDagar({ gildi: k }: Hlutaeigindi) {
  const R = [['Concerta', CON, 1, 2, 10, 12], ['Elvanse', AMF, 1.5, 2, 13, 14]] as const
  return <svg viewBox="0 0 340 118" className="ferilgraf" role="img" aria-label="Concerta virkar frá 1 til 2 tímum og í 10 til 12 tíma. Elvanse mældist virkt frá 2 til 14 tímum hjá fullorðnum.">
    <defs>{R.map(([n, c, a, b, d, e]) => <linearGradient key={n} id={`td${n}`}><stop offset="0" stopColor={c} stopOpacity=".08" /><stop offset={(b - a) / (e - a)} stopColor={c} /><stop offset={(d - a) / (e - a)} stopColor={c} /><stop offset="1" stopColor={c} stopOpacity=".15" /></linearGradient>)}</defs>
    {R.map(([n, c, a, , , e], i) => <g key={n}><text x="12" y={14 + i * 44} style={{ fill: c }}>{n}</text><rect x={X(0)} y={20 + i * 44} width={X(16) - X(0)} height="16" rx="8" fill="#3a1c28" /><rect x={X(a)} y={20 + i * 44} width={X(e) - X(a)} height="16" fill={`url(#td${n})`} /></g>)}
    <path d={`M${X(k)} 17V84`} stroke="#fff" strokeWidth="3" strokeLinecap="round" /><Klukkuas y={110} />
  </svg>
}

const TAFLA: [string, string, string, string[]][] = [
  ['Virkt efni', 'Metýlfenídat', 'Dexamfetamín', ['schapperer', 'wigal']],
  ['Gleypt sem', 'Virkt efni í töflu', 'Óvirkt forlyf í hylki', ['schapperer', 'ermer']],
  ['Dópamínferja', 'Lokast', 'Snýst við', ['delapena']],
  ['Hraðanum ræður', 'Osmósa í töflunni', 'Ensím í rauðum blóðkornum', ['schapperer', 'pennick13']],
  ['Fyrsta ferð um líkamann', 'Lifrin gerir mest af lyfinu óvirkt', 'Blóðkornin gera lyfið virkt', ['childress', 'arvidsson']],
  ['Virkar eftir', '1 til 2 tíma', 'um 2 tíma', ['swanson', 'wigal']],
  ['Endist í', '10 til 12 tíma', 'allt að 14 tíma', ['swanson', 'wigal']],
  ['Helmingunartími virka efnisins', 'um 3,5 tímar', '9 til 11 tímar', ['childress']],
  ['Fer út með þvagi', 'Mest sem óvirk ritalínsýra', 'Um 30 til 40% óbreytt', ['childress']],
  ['Þekktar aukaverkanir', 'Lystarleysi, kviðverkir, svefnvandi', 'Lystarleysi, munnþurrkur, höfuðverkur, svefnvandi', ['holmskov', 'faraone', 'wigal']],
]
export const Tafla = () => <table className="samanburdur"><thead><tr><td /><th scope="col">Concerta</th><th scope="col">Elvanse</th></tr></thead><tbody>{TAFLA.map(([n, a, e, r]) => <tr key={n}><th scope="row">{n} <H r={r} /></th><td>{a}</td><td>{e}</td></tr>)}</tbody></table>
