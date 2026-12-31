import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { Eintokin } from './lifraumeni'
import { Bodleid } from './sturgeweber'
import { FRUMA } from './wiskottaldrich'

const PTH = '#e8c050', KALK = '#e8e4d8', ADR = '#e86a50', CF = '#5a9ad0'

export const Bremsan = Eintokin
export const Vidtakinn = ({ v }: Senueigindi) => <Bodleid par alltaf={!!v} litur="#d86a9a" lykill={v} nafn="RET" merki={v ? 'Kveikt án boðefnis' : 'Kviknar þegar boðefni sest'} />

/* ---------- Kalkkirtlarnir, séðir aftan frá ---------- */
export function Kalkkirtlar({ v }: Senueigindi) {
  const g = useNet('kirtlar'), k = useMjukt(v, 0.6), fyrr = useRef(-1), skjald = useVef({ a: '#b86058', b: '#8a4038', tid: 9, hryf: 0.004, gljai: 0.4 }), hop = useRef<THREE.Group>(null)
  /* Kirtlarnir fjórir eru eitt net. Hver um sig stækkar um eigin miðju. */
  const { kir, upp, mid, hv } = useMemo(() => {
    const kir = g.kalkkirtlar.clone(), P = kir.attributes.position, n = P.count, upp = new Float32Array(n * 3), hv = new Uint8Array(n), mid = [0, 1, 2, 3].map(() => new THREE.Vector3()), fj = [0, 0, 0, 0], y0 = 5.24
    for (let i = 0; i < n; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), h = (x > 0 ? 1 : 0) + (y > y0 ? 2 : 0); upp.set([x, y, z], i * 3); hv[i] = h; mid[h].add(new THREE.Vector3(x, y, z)); fj[h]++ }
    mid.forEach((m, i) => m.divideScalar(Math.max(1, fj[i]))); kir.setAttribute('position', new THREE.BufferAttribute(upp.slice(), 3)); return { kir, upp, mid, hv }
  }, [g])
  useFrame(({ clock }) => {
    if (hop.current) hop.current.rotation.y = Math.PI + 0.22 * Math.sin(clock.elapsedTime * 0.4)
    if (Math.abs(fyrr.current - k.current) < 0.003) return; fyrr.current = k.current; const P = kir.attributes.position
    for (let i = 0; i < P.count; i++) { const m = mid[hv[i]], s = 1.1 + [1, 0.6, 0.75, 1.15][hv[i]] * k.current; P.setXYZ(i, m.x + (upp[i * 3] - m.x) * s, m.y + (upp[i * 3 + 1] - m.y) * s, m.z - 0.03 * k.current + (upp[i * 3 + 2] - m.z) * s) } P.needsUpdate = true; kir.computeVertexNormals()
  })
  const flaedi = () => 0.22 + 0.78 * k.current
  return <Rammi y={0.35} snu={[0.04, 0, 0]}>
    <group position={[0, 0.95, 0]} scale={4.1}><group ref={hop}><group position={[0, -5.28, 0]}><mesh geometry={g.skjaldkirtill} material={skjald} raycast={() => null} /><mesh geometry={kir} raycast={() => null}><meshPhysicalMaterial color="#e0b050" emissive="#a07020" emissiveIntensity={0.3} roughness={0.5} /></mesh></group></group></group>
    {/* Bein sem gefur frá sér kalk */}
    <group position={[0, -1.75, 0]} rotation={[0, 0, Math.PI / 2]}><mesh raycast={() => null}><capsuleGeometry args={[0.24, 3.4, 12, 32]} /><Mott c="#d0c0a0" /></mesh>{[-1, 1].flatMap((s) => [-1, 1].map((q) => <mesh key={`${s}${q}`} position={[q * 0.2, s * 1.85, 0]} raycast={() => null}><sphereGeometry args={[0.33, 28, 20]} /><Mott c="#d0c0a0" /></mesh>))}</group>
    <Agnir n={90} litur={PTH} ljos={0.3} r={0.055} f={(i, t, o) => { if (slembi(i, 951) > flaedi()) return false; const u = (slembi(i, 952) + t * 0.14) % 1, m = mid[i % 4], x0 = -(m.x) * 4.1, y0 = 0.95 + (m.y - 5.28) * 4.1; o.position.set(x0 + (slembi(i, 953) - 0.5) * 2.6 * u, y0 + (-1.45 - y0) * u, 0.55); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    <Agnir n={110} litur={KALK} ljos={0.05} r={0.06} f={(i, t, o) => { if (slembi(i, 954) > flaedi()) return false; const u = (slembi(i, 955) + t * 0.1) % 1, s = i % 2 ? 1 : -1; o.position.set(s * (0.5 + 1.4 * slembi(i, 956) + 1.1 * u), -1.6 + 2.6 * u * (0.6 + 0.4 * slembi(i, 957)), 0.35); o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>
    <Merki position={[1.95, 2.05, 0]} texti="Skjaldkirtill" flokkur="daufur" /><Merki position={[-2.35, -2.2, 0]} texti="Bein" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Of mikið kalk í blóði' : 'Hæfilegt kalk í blóði'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Nýrnahetturnar ---------- */
export function Adrenalin({ v }: Senueigindi) {
  const g = useNet('likami'), k = useMjukt(v, 0.8), nyra = useVef({ a: '#9a4a44', b: '#6e2e30', tid: 5, hryf: 0.012, gljai: 0.5 }), hetta = useVef({ a: '#d8a850', b: '#a87830', tid: 9, hryf: 0.01, gljai: 0.4 }), aexli = useRef<THREE.Mesh>(null), hj = useRef(0)
  useFrame(({ clock }) => { const t = clock.elapsedTime; hj.current = v ? Math.pow(Math.max(0, Math.sin(t * 0.9)), 2) : 0; if (aexli.current) { aexli.current.scale.setScalar(0.01 + 0.23 * k.current * (1 + 0.05 * hj.current)); aexli.current.visible = k.current > 0.03 } })
  return <Rammi y={0.3} snu={[0.08, -0.15, 0]}><group scale={2.55} position={[0, -0.25, 0]}><group position={[-0.03, -1.95, 0]}>
    <mesh geometry={g.nyru} material={nyra} raycast={() => null} /><mesh geometry={g.nyrnahettur} material={hetta} raycast={() => null} />
    <mesh ref={aexli} position={[0.5, 2.42, 0.05]} geometry={FRUMA} raycast={() => null}><meshPhysicalMaterial color="#8a4a90" roughness={0.45} clearcoat={0.4} envMapIntensity={0.35} /></mesh>
  </group></group>
    <Agnir n={170} litur={ADR} ljos={0.4} r={0.06} f={(i, t, o) => {
      const h = i % 5 === 0, s = h ? -1 : 1, u = (slembi(i, 961) + t * 0.22) % 1; if (h ? slembi(i, 962) > 0.35 : slembi(i, 962) > (v ? 0.12 + 0.88 * hj.current * k.current : 0.09)) return false
      const w = (slembi(i, 963) - 0.5) * 3.6 + Math.PI / 2; o.position.set(s * 1.25 + Math.cos(w) * (0.3 + 1.5 * u), 0.95 + Math.sin(w) * (0.25 + 1.35 * u), 0.55); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5))
    }} />
    <Merki position={[-2.45, 1.2, 0]} texti="Nýrnahetta" flokkur="daufur" /><Merki position={[-2.55, -1.3, 0]} texti="Nýra" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Adrenalín losnar í hviðum' : 'Lítið losnar í hvíld'} flokkur="fremst" />
  </Rammi>
}

/* ---------- C-frumur í skjaldkirtli ---------- */
const BU: [number, number, number][] = [[-1.95, 0.95, 0.88], [0, 1.15, 0.92], [1.95, 0.9, 0.86], [-1.05, -0.85, 0.94], [0.98, -0.85, 0.92], [-2.75, -0.8, 0.66], [2.7, -0.85, 0.66]]
/** Sæti milli hópanna, raðað frá þeirri frumu sem breytist fyrst. */
const SAETI = (() => { const l: [number, number][] = []; for (let i = 0; i < 2600 && l.length < 120; i++) { const x = (slembi(i, 971) - 0.5) * 6.6, y = (slembi(i, 972) - 0.5) * 4.1; if (BU.every(([a, b, r]) => Math.hypot(x - a, y - b) > r + 0.13) && l.every(([a, b]) => Math.hypot(x - a, y - b) > 0.22)) l.push([x, y]) } return l.sort((a, b) => Math.hypot(a[0] + 0.05, a[1] - 0.05) - Math.hypot(b[0] + 0.05, b[1] - 0.05)) })()
const FAAR = new Set([1, 9, 22, 37, 55, 71, 90])
export function Cfrumur({ v }: Senueigindi) {
  const t0 = useTimi(v), litir = useMemo(() => [new THREE.Color(CF), new THREE.Color('#8a4aa0')], []), k = useMjukt(v === 2 ? 1 : 0, 0.7), f = useMjukt(v === 1 ? 1 : v === 2 ? 1 : 0, 0.5)
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    {BU.map(([x, y, r], j) => <group key={j} position={[x, y, 0]}>
      <mesh raycast={() => null}><sphereGeometry args={[r * 0.72, 40, 30]} /><meshPhysicalMaterial color="#d8a050" transparent opacity={0.75} roughness={0.25} clearcoat={0.8} envMapIntensity={0.4} /></mesh>
      <Agnir n={18} litur="#c87a78" ljos={0.03} r={0.15} f={(i, t, o) => { const w = (i / 18) * Math.PI * 2; o.position.set(Math.cos(w) * r * 0.86, Math.sin(w) * r * 0.86, 0.1 + 0.01 * Math.sin(t + i)); o.scale.set(1, 1, 0.9) }} />
    </group>)}
    <Agnir n={SAETI.length} litur="#fff" ljos={0} lita={(i, c) => { c.copy(litir[0]).lerp(litir[1], S(k.current, (i / SAETI.length) * 0.6, (i / SAETI.length) * 0.6 + 0.4)) }} f={(i, t, o) => { const faar = FAAR.has(i), s = faar ? 1 : S(f.current, slembi(i, 973) * 0.6, slembi(i, 973) * 0.6 + 0.4) * (v === 1 ? (i % 2 ? 1 : 0) : 1); if (s < 0.03) return false; const [x, y] = SAETI[i], q = k.current; o.position.set(x * (1 - 0.1 * q), y * (1 - 0.1 * q), 0.25 + 0.3 * q * slembi(i, 974)); o.rotation.set(i, i * 2 + 0.1 * Math.sin(t + i), 0); o.scale.setScalar(s * (0.135 + 0.075 * q) * (1 + 0.04 * Math.sin(t * 2 + i)) * Math.min(1, 0.4 + t0.current)) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.85, 0]} texti={['Fáar C-frumur (bláar)', 'C-frumum fjölgar', 'Krabbamein í C-frumum'][v]} flokkur="fremst" />
  </Rammi>
}

const HLUTF = [[['Kalkkirtlar', 0.9, '#e0b050'], ['Gastrínæxli', 0.4, '#c8785a'], ['Heiladingull', 0.35, '#8a7ac8']], [['C-frumur', 1, CF], ['Nýrnahettur', 0.32, ADR], ['Kalkkirtlar', 0.15, '#e0b050']]] as [string, number, string][][]
export const Hlutfoll = ({ v }: Senueigindi) => <Sulur key={v} s={HLUTF[v].map(([n, h, c]) => ({ n, h, c }))} merki={v ? 'MEN2A, af hverjum 100' : 'MEN1 um fertugt, af hverjum 100'} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c="#d86a9a" merki="Einn í 30 svona hópum" />
