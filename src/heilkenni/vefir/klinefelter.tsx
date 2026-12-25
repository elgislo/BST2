import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hringur, Hundrad, Slokkt as SlokktSena } from '../Kynlitningar'
import { Settid, Skipting, useSima, type Sett } from '../Litningar'

const SETT: Sett[] = [
  { par: 23, kyn: [23, 24, 23], merki: 'XXY', undir: '47 litningar' },
  { par: 23, kyn: [23, 24, 23], blikk: 2, merki: 'Auka X í sumum frumum', undir: 'Sumar frumur 46, aðrar 47' },
]
export const Litningarnir = ({ v }: Senueigindi) => <Settid s={SETT[v]} />
export const Skiptingin = ({ v }: Senueigindi) => <Skipting key={v === 2 ? 'm' : 'f'} v={v ? 1 : 0} nr={23} nr2={v === 2 ? 23 : 24} />
const XY = [23, 24], XXY = [23, 23, 24]
export const Slokkt = ({ v }: Senueigindi) => <SlokktSena x={v ? XXY : XY} />
const HRINGUR = [{ bod: 0.32, hormon: 0.8, merki: 'Jafnvægi' }, { bod: 0.95, hormon: 0.28, merki: 'LH og FSH há' }, { bod: 0.3, hormon: 0.2, lyf: 0.75, merki: 'LH og FSH lækka' }]
export const Hormonin = ({ v }: Senueigindi) => <Hringur s={HRINGUR[v]} kirtill="eista" nafn="Eista" hormon="Testósterón" lit="#ff9a5a" />
export const Greining = ({ v }: Senueigindi) => <Hundrad fjoldi={v ? 36 : 9} lit="#6fc4f0" />

/* ---------- Píplurnar í eistunum ---------- */
const PIPLUR = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3 + 0.2) * 2.1, Math.sin(i * Math.PI / 3 + 0.2) * 2.1])], VIRK = 2
/** Kímfrumur í fjórum lögum: radíus, fjöldi og stærð. */
const LOG = [[0.7, 17, 0.105], [0.51, 13, 0.095], [0.34, 9, 0.07]], AFRUMU = LOG[0][1] + LOG[1][1] + LOG[2][1], SAD = 12
const KIM = LOG.flatMap(([r, n, s], l) => Array.from({ length: n }, (_, i) => ({ r, a: ((i + l * 0.4) / n) * Math.PI * 2, s, l })))
/** Sjö sáðpíplur þversum. v = 0: allar virkar. v = 1: skroppnar og stífar. v = 2: ein virk fannst. */
export function Eistun({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v ? 1 : 0, 1.3), finna = useMjukt(v === 2 ? 1 : 0, 1.6), veggir = useRef<(THREE.Group | null)[]>([]), fylling = useRef<(THREE.Mesh | null)[]>([]), hringur = useRef<THREE.Mesh>(null)
  /** 0 er virk pípla og 1 er lokuð. */
  const lok = (p: number) => k.current * (p === VIRK ? 1 - finna.current : 1), staerd = (p: number) => 1 - 0.38 * lok(p)
  const kimlitir = useMemo(() => ['#ff9a6a', '#ffb48a', '#ffd0b0'].map((c) => new THREE.Color(c)), [])
  useFrame(({ clock }) => {
    veggir.current.forEach((g, p) => { if (g) g.scale.set(staerd(p), staerd(p), 1) })
    fylling.current.forEach((m, p) => { if (m) (m.material as THREE.MeshPhysicalMaterial).opacity = 0.85 * lok(p) })
    const h = hringur.current; if (h) { h.visible = finna.current > 0.05; h.scale.setScalar(1 + 0.04 * Math.sin(clock.elapsedTime * 3) + (1 - finna.current) * 1.2); (h.material as THREE.MeshBasicMaterial).opacity = finna.current }
  })
  const [vx, vy] = PIPLUR[VIRK]
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.2, 0]} scale={sima ? 0.43 : 0.88} rotation={[-0.35, 0.18, 0]}>
    {PIPLUR.map(([x, y], p) => <group key={p} position={[x, y, 0]}><group ref={(g) => { veggir.current[p] = g }}>
      <mesh raycast={() => null}><torusGeometry args={[0.92, 0.085, 20, 72]} /><meshPhysicalMaterial color="#d88a9a" roughness={0.45} clearcoat={0.5} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.55]} raycast={() => null}><cylinderGeometry args={[0.92, 0.92, 1.1, 56, 1, true]} /><meshPhysicalMaterial color="#a85a70" roughness={0.6} side={THREE.DoubleSide} /></mesh>
      <mesh ref={(m) => { fylling.current[p] = m }} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[0.9, 56]} /><meshPhysicalMaterial color="#9a8496" roughness={0.7} envMapIntensity={0.3} transparent opacity={0} /></mesh>
    </group></group>)}
    <Agnir n={7 * AFRUMU} litur="#fff" lita={(i, c) => { c.copy(kimlitir[KIM[i % AFRUMU].l]) }} f={(i, t, o) => { const p = Math.floor(i / AFRUMU), q = KIM[i % AFRUMU], h = lok(p), s = Math.min(1, Math.max(0, (1 - h * 1.15 + 0.15 * slembi(i, 3)) * 1.6 - 0.3 * slembi(i, 4))); if (s < 0.03) return false; const r = q.r * staerd(p) + 0.012 * Math.sin(t * 2 + i); o.position.set(PIPLUR[p][0] + Math.cos(q.a) * r, PIPLUR[p][1] + Math.sin(q.a) * r, 0.05 + 0.06 * slembi(i, 5)); o.scale.setScalar(q.s * s) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    {/* Sáðfrumur: haus og hali snúa inn að miðju */}
    <Agnir n={7 * SAD} litur="#ffffff" ljos={0.35} f={(i, t, o) => { const p = Math.floor(i / SAD), h = 1 - lok(p); if (h < 0.1) return false; const a = (i % SAD) / SAD * Math.PI * 2 + 0.1 * Math.sin(t * 3 + i), r = 0.2 * staerd(p); o.position.set(PIPLUR[p][0] + Math.cos(a) * r, PIPLUR[p][1] + Math.sin(a) * r, 0.14); o.rotation.z = a - Math.PI / 2; o.scale.set(h, h * 1.4, h) }}><sphereGeometry args={[0.032, 12, 10]} /></Agnir>
    <Agnir n={7 * SAD} litur="#cfe4ff" ljos={0.35} f={(i, t, o) => { const p = Math.floor(i / SAD), h = 1 - lok(p); if (h < 0.1) return false; const a = (i % SAD) / SAD * Math.PI * 2 + 0.1 * Math.sin(t * 3 + i) + 0.12 * Math.sin(t * 9 + i), r = 0.09 * staerd(p); o.position.set(PIPLUR[p][0] + Math.cos(a) * r, PIPLUR[p][1] + Math.sin(a) * r, 0.14); o.rotation.z = a - Math.PI / 2; o.scale.setScalar(h) }}><capsuleGeometry args={[0.009, 0.15, 4, 8]} /></Agnir>
    {/* Leydig-frumur í bilinu á milli píplna */}
    <Agnir n={72} litur="#ffd84a" ljos={0.12} f={(i, t, o) => { const b = i % 6, a = (b + 0.5) * Math.PI / 3 + 0.2, n = Math.floor(i / 6), yt = n >= 6, s = n % 6 < 2 ? 1 : k.current; if (s < 0.03) return false; const R = yt ? 2.55 : 1.22, d = 0.24 + 0.14 * k.current, f = (n % 6) * 1.05; o.position.set(Math.cos(a) * R + Math.cos(f) * d * (n % 6 ? 1 : 0), Math.sin(a) * R + Math.sin(f) * d * (n % 6 ? 1 : 0), 0.02 * Math.sin(t * 2 + i)); o.scale.setScalar(s * (0.1 + 0.03 * slembi(i, 6))) }}><icosahedronGeometry args={[1, 2]} /></Agnir>
    <mesh ref={hringur} position={[vx, vy, 0.35]} raycast={() => null}><torusGeometry args={[1.12, 0.035, 12, 80]} /><meshBasicMaterial color="#b8f08a" transparent opacity={0} /></mesh>
    <Merki key={v} position={v === 2 ? [vx, vy + 1.25, 0.4] : [0, 3.2, 0.2]} texti={['Sáðfrumur í miðjunni', 'Píplurnar hafa lokast', 'Virk pípla fannst'][v]} flokkur="fremst" />
    <Merki position={[Math.cos(0.72 + Math.PI * 1.667) * 2.75, Math.sin(0.72 + Math.PI * 1.667) * 2.75 - 0.35, 0.2]} texti="Leydig-frumur" flokkur="daufur" />
  </group>
}
