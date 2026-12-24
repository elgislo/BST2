import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import ELV from '../data/elvanse.json'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useTimi, useVef } from '../sjukdomar/Senur'
import { Ferja, Lyfjasameind, type Sameind } from './Senur'

const lerp = THREE.MathUtils.lerp
export const AMF = '#ffd24a', LYS = '#7fb2ff', CON = '#5fdcc8'
const kornsnid = () => new THREE.LatheGeometry([[0, 0.1], [0.3, 0.13], [0.6, 0.24], [0.85, 0.27], [0.98, 0.16], [1, 0], [0.98, -0.16], [0.85, -0.27], [0.6, -0.24], [0.3, -0.13], [0, -0.1]].map(([x, y]) => new THREE.Vector2(x, y)), 72)
const Korn = ({ r, gegn }: { r: number; gegn: number }) => { const g = useMemo(kornsnid, []); return <mesh geometry={g} scale={r} rotation={[1.15, 0, 0.25]} renderOrder={2} raycast={() => null}><meshPhysicalMaterial color="#c01c26" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} transparent opacity={gegn} depthWrite={false} side={THREE.DoubleSide} /></mesh> }

/** Lísdexamfetamín. Ensím í rauðu blóðkorni rýfur tengið milli lýsíns og dexamfetamíns með vatni. */
export function Forlyf({ klippt }: { klippt: boolean }) {
  const T = useTimi(klippt), ly = useRef<THREE.Group>(null), am = useRef<THREE.Group>(null), en = useRef<THREE.Group>(null), br = useRef<THREE.Mesh>(null), oh = useRef<THREE.Mesh>(null), mjo = useThree((s) => s.size.width < 760), vatn = useRef<THREE.Mesh>(null), e = useVef({ a: '#5a9a8c', b: '#25564e', tid: 2.4, hryf: 0.05 })
  const { c, n, mid, q } = useMemo(() => { const [c, n] = ELV.tengi.map((p) => new THREE.Vector3(p[0], p[1], p[2])); return { c, n, mid: c.clone().lerp(n, 0.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.clone().sub(c).normalize()) } }, [])
  useFrame(({ clock }) => {
    const t = T.current, u = klippt ? mjuk(1.5, 3.2, t) : 1 - mjuk(0, 1.2, t + (clock.elapsedTime < 2 ? 9 : 0)), k = clock.elapsedTime
    ly.current?.position.set(-1.1 * u, 0.4 * u + 0.12 * Math.sin(k), 0); am.current?.position.set(1.3 * u, -0.4 * u + 0.12 * Math.sin(k + u * 2), 0)
    if (ly.current) ly.current.rotation.x = 0.25 * u * Math.sin(k * 0.7)
    if (am.current) am.current.rotation.x = 0.3 * u * Math.sin(k * 0.6 + 1)
    if (br.current) { br.current.visible = u < 0.04; br.current.position.set(mid.x, mid.y + 0.12 * Math.sin(k), mid.z) }
    if (oh.current) oh.current.visible = klippt && t > 1.45
    if (vatn.current) { const w = klippt ? mjuk(0.5, 1.5, t) : 0; vatn.current.position.set(lerp(n.x + 1, n.x, w), lerp(n.y - 5, n.y, w), lerp(3, n.z, w)); vatn.current.scale.setScalar(klippt ? Math.min(1, t * 2) : 0.001) }
    if (en.current) { const a = klippt ? mjuk(0, 1.2, t) * (1 - mjuk(2.2, 3.6, t)) : 0, g = 0.32 - 0.2 * mjuk(1.1, 1.5, t); en.current.position.set(mid.x, mid.y + lerp(10.5, 3.05, a), mid.z); en.current.visible = a > 0.01; en.current.children[0].rotation.z = -g; en.current.children[1].rotation.z = g }
  })
  return <group position={[0.9, 0.1, 0]}>
    <group position={[0.4, 0.2, -3]}><Korn r={5} gegn={0.3} /></group>
    <group scale={mjo ? 0.47 : 0.6} position={mjo ? [-0.6, 0.5, 0] : [0, 0, 0]} rotation={[0.35, 0.1, 0.12]}>
      <group ref={ly}><Lyfjasameind m={ELV.lysin as Sameind} r={0.4} kol={LYS} /><mesh ref={vatn}><sphereGeometry args={[0.4, 20, 16]} /><meshPhysicalMaterial color="#ff4a4a" emissive="#ff4a4a" emissiveIntensity={0.35} roughness={0.35} /></mesh><mesh ref={oh} position={mid} quaternion={q}><cylinderGeometry args={[0.17, 0.17, c.distanceTo(n), 12]} /><meshPhysicalMaterial color={LYS} emissive={LYS} emissiveIntensity={0.25} /></mesh><Merki position={[-3.4, 1.6, 0]} texti="Lýsín, amínósýra" flokkur="daufur" /></group>
      <group ref={am}><Lyfjasameind m={ELV.amf as Sameind} r={0.4} kol={AMF} /><Merki position={[3.1, 2.1, 0]} texti={klippt ? 'Dexamfetamín, virkt' : 'Dexamfetamín, fast'} flokkur={klippt ? 'fremst' : 'daufur'} /></group>
      <mesh ref={br} quaternion={q}><cylinderGeometry args={[0.24, 0.24, c.distanceTo(n), 12]} /><meshPhysicalMaterial color="#fff" emissive="#ffffff" emissiveIntensity={0.7} /></mesh>
      <group ref={en}>{[-1, 1].map((s) => <group key={s}><mesh material={e} position={[s * 1.15, -0.4, 0]} scale={[1.15, 2.1, 1.2]} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh></group>)}<mesh material={e} position={[0, 1.5, 0]} scale={[1.9, 1.3, 1.4]} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh><Merki position={[0, 1.7, 1.5]} texti="Ensím" /></group>
      {!klippt && <Merki position={[mid.x, mid.y - 1.5, mid.z]} texti="Tengið sem er klippt" />}
    </group>
    <Merki position={[-3.4, -3, -2]} texti="Rautt blóðkorn" flokkur="daufur" />
  </group>
}

/** Tvær sýnir hlið við hlið, eða hvor yfir annarri á síma. */
function Tvennt({ a, b, bil = 3.6, k = 1, ks = k, bilS = 2.4, x = 1.2 }: { x?: number; a: ReactNode; b: ReactNode; bil?: number; k?: number; ks?: number; bilS?: number }) {
  const mjo = useThree((s) => s.size.width < 760)
  return <group position={mjo ? [0.6, -0.5, 0] : [x, 0, 0]}><group position={mjo ? [0, bilS, 0] : [-bil, 0, 0]} scale={mjo ? ks : k}>{a}</group><group position={mjo ? [0, -bilS, 0] : [bil, 0, 0]} scale={mjo ? ks : k}>{b}</group></group>
}
export const Ferjur = ({ litur }: { litur: string }) => <Tvennt k={0.6} ks={0.45} bilS={2.3}
  a={<group position={[-0.8, 0, 0]}><Ferja hver="dat" lyf litur={litur} faein /><Merki position={[2.9, 4.3, 0]} texti="Concerta" flokkur="fremst" /><Merki position={[0.8, -4.1, 0.4]} texti="Ferjan er lokuð" flokkur="daufur" /></group>}
  b={<group position={[-0.8, 0, 0]}><Ferja hver="dat" lyf ofug litur={litur} faein /><Merki position={[2.9, 4.3, 0]} texti="Elvanse" flokkur="fremst" /><Merki position={[0.8, -4.1, 0.4]} texti="Ferjan snýst við" flokkur="daufur" /></group>} />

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

const X = (h: number) => 12 + h * 19.6, KL = (h: number) => (h + 8 > 23 ? '24' : h + 8)
const Klukkuas = ({ y }: { y: number }) => <>{[0, 4, 8, 12, 16].map((h) => <text key={h} x={X(h)} y={y} textAnchor={h ? (h === 16 ? 'end' : 'middle') : 'start'}>{KL(h)}:00</text>)}</>
const bateman = (a: number, e: number) => { const m = Math.log(a / e) / (a - e), f = (t: number) => Math.exp(-e * t) - Math.exp(-a * t); return (t: number) => f(t) / f(m) }
const FOR = bateman(1.6, 0.5), VIRKT = bateman(0.6, 0.07)
/** Forlyf og virkt lyf í blóði. Lögun úr þekktum hámarkstíma og helmingunartíma, ekki mæligögn. */
export function Blodferill({ k }: { k: number }) {
  const Y = (v: number) => 92 - v * 76, d = (f: (t: number) => number) => Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 5).toFixed(1)},${Y(f(i / 5)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 118" className="ferilgraf" role="img" aria-label="Forlyfið hækkar og hverfur á nokkrum tímum. Dexamfetamín nær hámarki eftir 3 til 5 tíma og lækkar hægt."><path className="as" d="M12 10V92H328" />{([[FOR, LYS], [VIRKT, AMF]] as const).map(([f, c]) => <g key={c}><path d={d(f)} fill="none" stroke={c} strokeWidth="3" /><circle cx={X(k)} cy={Y(f(k))} r="6" style={{ fill: c }} stroke="#1a0b12" strokeWidth="2" /></g>)}<text x="98" y="72" style={{ fill: LYS }}>Forlyf</text><text x="186" y="24" style={{ fill: AMF }}>Dexamfetamín</text><Klukkuas y={112} /></svg>
}
export function TveirDagar({ k }: { k: number }) {
  const R = [['Concerta', CON, 1, 2, 10, 12], ['Elvanse', AMF, 1.5, 2, 13, 14]] as const
  return <svg viewBox="0 0 340 118" className="ferilgraf" role="img" aria-label="Concerta virkar frá 1 til 2 tímum og í 10 til 12 tíma. Elvanse mældist virkt frá 2 til 14 tímum hjá fullorðnum.">
    <defs>{R.map(([n, c, a, b, d, e]) => <linearGradient key={n} id={`td${n}`}><stop offset="0" stopColor={c} stopOpacity=".08" /><stop offset={(b - a) / (e - a)} stopColor={c} /><stop offset={(d - a) / (e - a)} stopColor={c} /><stop offset="1" stopColor={c} stopOpacity=".15" /></linearGradient>)}</defs>
    {R.map(([n, c, a, , , e], i) => <g key={n}><text x="12" y={14 + i * 44} style={{ fill: c }}>{n}</text><rect x={X(0)} y={20 + i * 44} width={X(16) - X(0)} height="16" rx="8" fill="#3a1c28" /><rect x={X(a)} y={20 + i * 44} width={X(e) - X(a)} height="16" fill={`url(#td${n})`} /></g>)}
    <path d={`M${X(k)} 17V84`} stroke="#fff" strokeWidth="3" strokeLinecap="round" /><Klukkuas y={110} />
  </svg>
}
