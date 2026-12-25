import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Blodleid, type Leid } from '../Blodleid'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const RAUD = '#d83a44', BLA = '#5a62b8', OSL = '#e0607a', VEGF = '#e8d870', LYF = '#6ac0a8'
const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))

/* ---------- Bein tenging á milli slagæðar og bláæðar ---------- */
const INN: P3[] = [[-3.5, -0.9, 0], [-2.7, -0.55, 0], [-1.7, 0, 0]], UT: P3[] = [[1.7, 0, 0], [2.7, -0.55, 0], [3.5, -0.9, 0]]
const HAR: P3[][] = Array.from({ length: 7 }, (_, i) => { const y = (i - 3) * 0.44, z = 0.25 * Math.sin(i * 2.4); return [[-1.7, 0, 0], [-0.95, y * 0.85, z], [-0.3, y + 0.13 * Math.sin(i * 4), z], [0.35, y - 0.13 * Math.sin(i * 3), z], [0.95, y * 0.85, z], [1.7, 0, 0]] })
const FLAEKJA: P3[] = [[-1.7, 0, 0], [-1.1, 0.5, 0.15], [-0.45, 0.35, 0.4], [-0.3, -0.45, 0.25], [0.35, -0.55, -0.1], [0.55, 0.3, 0.05], [1.1, 0.4, 0.2], [1.7, 0, 0]]
const HJA: P3[] = [[-2.7, -0.55, 0], [-1.9, 1, -0.1], [-0.8, 1.75, -0.1], [0.8, 1.75, -0.1], [1.9, 1, -0.1], [2.7, -0.55, 0]]

/** bein: 0 háræðanet, 1 flækja án háræða. lungna: blátt blóð kemur inn og rautt fer út. tappi: gormur í aðfærsluæðinni. */
function Tengingin({ bein, lungna, tappi = 0, merki, lykill }: { bein: number; lungna?: boolean; tappi?: number; merki: string; lykill: string }) {
  const g = useNet('blodfrumur'), k = useMjukt(bein, 0.8), T = useMjukt(tappi, 0.6), net = useRef<THREE.Group>(null), fl = useRef<THREE.Mesh>(null), gormur = useRef<THREE.Mesh>(null), tima = useRef(0)
  const N = useMemo(() => ({ inn: slanga(INN, 0.34, 50), ut: slanga(UT, 0.34, 50), har: HAR.map((p) => slanga(p, 0.09, 60)), fl: slanga(FLAEKJA, 0.36, 160), hja: slanga(HJA, 0.13, 90) }), [])
  const F = useMemo(() => ({ inn: ferill(INN), ut: ferill(UT), har: HAR.map(ferill), fl: ferill(FLAEKJA), hja: ferill(HJA) }), [])
  const gg = useMemo(() => {
    const p: P3[] = []
    for (let i = 0; i <= 90; i++) { const u = i / 90, w = u * Math.PI * 14, r = 0.27 - 0.1 * u; p.push([-2.35 + 0.72 * u, -0.38 + 0.36 * u + r * Math.cos(w), r * Math.sin(w)]) }
    return slanga(p, 0.035, 500)
  }, [])
  const a = useMemo(() => new THREE.Color(lungna ? BLA : RAUD), [lungna]), b = useMemo(() => new THREE.Color(lungna ? RAUD : BLA), [lungna])
  useFrame((_, dt) => {
    tima.current += Math.min(dt, 0.05)
    const q = k.current
    if (net.current) { net.current.visible = q < 0.9; net.current.scale.set(1, Math.max(0.01, 1 - q), Math.max(0.01, 1 - q)) }
    if (fl.current) { fl.current.visible = q > 0.03; fl.current.scale.set(1, Math.max(0.01, q), Math.max(0.01, q)) }
    if (gormur.current) { gormur.current.visible = T.current > 0.02; gormur.current.position.x = -1.6 * (1 - T.current) }
  })
  const med = (i: number) => lungna && i % 4 === 0, u = (i: number) => (slembi(i, 1301) + tima.current * (0.07 + 0.05 * k.current)) % 1
  return <Rammi y={0.35} snu={[0.1, -0.14, 0]}>
    {[N.inn, N.ut].map((x, i) => <mesh key={i} geometry={x} renderOrder={4} raycast={() => null}><Mott c={(i === 0) === !!lungna ? '#6a72c0' : '#c85a64'} transparent opacity={0.36} depthWrite={false} /></mesh>)}
    <group ref={net}>{N.har.map((x, i) => <mesh key={i} geometry={x} renderOrder={4} raycast={() => null}><Mott c="#a87098" transparent opacity={0.45} depthWrite={false} /></mesh>)}</group>
    <mesh ref={fl} geometry={N.fl} renderOrder={4} raycast={() => null}><Mott c={lungna ? '#8a6ab0' : '#c86a80'} transparent opacity={0.38} depthWrite={false} /></mesh>
    {lungna && <mesh geometry={N.hja} renderOrder={4} raycast={() => null}><Mott c="#a87098" transparent opacity={0.45} depthWrite={false} /></mesh>}
    <mesh ref={gormur} geometry={gg} renderOrder={6} raycast={() => null}><meshStandardMaterial color="#c8ccd8" metalness={0.75} roughness={0.35} /></mesh>
    <Agnir n={96} litur="#fff" ljos={0} lita={(i, c) => { const q = u(i), m = med(i) ? S(q, 0.3, 0.7) : S(q, 0.36, 0.62) * (1 - S(k.current, 0.3, 0.8)); c.copy(a).lerp(b, m) }}
      f={(i, _t, o) => {
        const q = u(i), h = med(i), lok = T.current > 0.5
        let s = 0.19
        if (h) { F.hja.getPoint(q, o.position); s = 0.1 }
        else if (q < 0.3) { if (lok && q > 0.12) return false; F.inn.getPoint(q / 0.3, o.position) }
        else if (lok) return false
        else if (q > 0.7) F.ut.getPoint((q - 0.7) / 0.3, o.position)
        else { const w = (q - 0.3) / 0.4; if (k.current > 0.5) F.fl.getPoint(w, o.position); else { F.har[i % 7].getPoint(w, o.position); s = 0.19 - 0.09 * Math.sin(Math.PI * w) ** 0.4 } }
        if (!h && (k.current > 0.5 || q < 0.3 || q > 0.7)) { o.position.y += 0.16 * Math.sin(i * 2.4); o.position.z += 0.16 * Math.cos(i * 2.4) }
        o.rotation.set(i, tima.current * 0.8 + i, 0)
        o.scale.setScalar(s * Math.min(1, q * 12, (1 - q) * 12, lok && !h ? (0.12 - q) * 14 : 1))
      }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[-2.4, -1.55, 0]} texti={lungna ? 'Lungnaslagæð' : 'Slagæð'} flokkur="daufur" /><Merki position={[2.4, -1.55, 0]} texti={lungna ? 'Lungnabláæð' : 'Bláæð'} flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Flaekjan = ({ v }: Senueigindi) => <Tengingin bein={v} lykill={'f' + v} merki={v ? 'Engar háræðar á milli' : 'Háræðar tengja æðarnar'} />
export const Lokunin = ({ v }: Senueigindi) => <Tengingin bein={1} lungna tappi={v} lykill={'l' + v} merki={v ? 'Gormur lokar flækjunni' : 'Blóðið sneiðir hjá háræðunum'} />

/* ---------- Æðarnar undir slímhúðinni í nefinu ---------- */
const LX = [-2.5, -1.7, -0.9, -0.1, 0.7, 1.5, 2.3], VIDAR = [1, 3, 5], TOPP = 0.55
export function Nefid({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.7), t0 = useTimi(v), hn = useRef<(THREE.Group | null)[]>([])
  const lykkjur = useMemo(() => LX.map((x, i) => slanga([[x - 0.16, -1.7, 0], [x - 0.17, -0.6, 0.05], [x - 0.08, 0.1 + 0.08 * Math.sin(i * 3), 0.1], [x + 0.08, 0.1 + 0.08 * Math.sin(i * 3), 0.1], [x + 0.17, -0.6, 0.05], [x + 0.16, -1.7, 0]], 0.055, 70)), [])
  useFrame(({ clock }) => hn.current.forEach((m, i) => { if (m) { m.visible = k.current > 0.02; m.scale.setScalar(Math.max(0.01, k.current * (1 + 0.05 * Math.sin(clock.elapsedTime * 4 + i)))) } }))
  return <Rammi y={0.35} snu={[0.24, -0.2, 0]}>
    <mesh position={[0, -0.6, 0]} renderOrder={5} raycast={() => null}><boxGeometry args={[6.2, 2.3, 1.5]} /><meshPhysicalMaterial color="#d08a90" transparent opacity={0.26} depthWrite={false} roughness={0.55} envMapIntensity={0.3} /></mesh>
    {lykkjur.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><Mott c="#c04a58" /></mesh>)}
    {VIDAR.map((n, i) => <group key={n} ref={(m) => { hn.current[i] = m }} position={[LX[n], 0.28, 0.2]}>{[[0, 0, 0.3], [0.24, -0.06, 0.2], [-0.23, -0.04, 0.22], [0.08, 0.1, 0.2]].map(([x, y, r], j) => <mesh key={j} geometry={FRUMA} position={[x, y, 0.06 * j]} scale={r} raycast={() => null}><meshPhysicalMaterial color={OSL} roughness={0.35} clearcoat={0.6} envMapIntensity={0.4} /></mesh>)}</group>)}
    {/* Loft streymir yfir slímhúðina */}
    <Agnir n={60} litur="#8ab8d8" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 1311) + t * 0.16) % 1; o.position.set(-3.4 + 6.8 * u, 1 + 1.3 * slembi(i, 1312) + 0.08 * Math.sin(t * 2 + i), 0.6 * (slembi(i, 1313) - 0.5)); o.rotation.z = Math.PI / 2; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.018, 0.22, 6, 8]} /></Agnir>
    {/* Miðæðin rofnar af og til */}
    <Agnir n={34} litur={RAUD} ljos={0.08} f={(i, _t, o) => {
      if (!v) return false
      const q = (t0.current % 7) - 1.6 - 0.1 * i
      if (q < 0 || q > 2.2) return false
      o.position.set(LX[3] + (slembi(i, 1314) - 0.5) * 1.5 * q, Math.max(TOPP + 0.05, TOPP + 1.5 * q - 0.78 * q * q), 0.5 + 0.4 * slembi(i, 1315))
      o.rotation.set(i, q * 3, 0); o.scale.setScalar(0.17 * Math.min(1, q * 5, (2.2 - q) * 3))
    }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[-2.1, 2.45, 0]} texti="Loft í nefinu" flokkur="daufur" /><Merki position={[2.2, -2.05, 0]} texti="Slímhúð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Víðar æðar með þunnan vegg' : 'Grannar háræðar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Lungun sem sía ---------- */
const AD: P3[] = [[0.12, 0.6, 0.1], [0.14, 1.8, 0.1], [0.1, 3, 0.25], [0.15, 3.6, 0.5], [0.45, 4, 0.5], [0.95, 4.05, 0.45]], AFRAM: P3[] = [[0.12, 0.6, 0.1], [0.1, 3, 0.25], [0.15, 3.6, 0.5], [0.95, 4.05, 0.45], [0.35, 3.75, 0.5], [0.16, 4.6, 0.3], [0.18, 5.6, 0.15], [0.12, 6.5, 0.05], [0.2, 7.1, 0]]
const STOPP: Leid[] = [{ p: AD, n: 9, c: '#a02838', r: 0.1, aed: '#5a62b8' }], GEGN: Leid[] = [{ p: AD, n: 4, c: '#a02838', r: 0.1, aed: '#5a62b8' }, { p: AFRAM, n: 9, c: '#d84a50', r: 0.09, aed: '#c85a64' }]
export const Sian = ({ v }: Senueigindi) => <Blodleid leidir={v ? GEGN : STOPP} heili={v ? 1 : 0} lungu={v ? 0 : 0.35} lykill={'s' + v} merki={v ? 'Kökkur kemst til heilans' : 'Kökkurinn stoppar í lungunum'} nofn={[['Lungu', [2, 0.6, 0]], ['Heili', [1.3, 3.3, 0]]]} />

/* ---------- Mótefni gegn VEGF ---------- */
const YGR = mergeGeometries([new THREE.CapsuleGeometry(0.055, 0.26, 6, 12).translate(0, -0.17, 0), new THREE.CapsuleGeometry(0.05, 0.22, 6, 12).rotateZ(0.62).translate(-0.1, 0.1, 0), new THREE.CapsuleGeometry(0.05, 0.22, 6, 12).rotateZ(-0.62).translate(0.1, 0.1, 0)])!
export function Lyfid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), spir = useRef<(THREE.Mesh | null)[]>([]), g = useMemo(() => [-1.9, 0.1, 1.8].map((x, i) => slanga([[x, -1.55, 0.2], [x + 0.1, -0.9, 0.25], [x - 0.15 + 0.2 * i, -0.3, 0.3], [x + 0.25 - 0.2 * i, 0.25, 0.25]], 0.17, 50)), [])
  useFrame(() => spir.current.forEach((m, i) => { if (m) { const s = 1 - 0.8 * S(k.current, 0.15 * i, 0.5 + 0.15 * i); m.scale.y = s; m.position.y = -1.55 * (1 - s) } }))
  const laus = (i: number) => slembi(i, 1321) > 0.88 * k.current
  return <Rammi y={0.35} snu={[0.14, -0.16, 0]}>
    <Agnir n={26} litur="#c06a78" ljos={0.05} f={(i, t, o) => { o.position.set(-3 + (i % 13) * 0.5, -1.7 + 0.015 * Math.sin(t * 2 + i), i < 13 ? -0.2 : 0.5); o.scale.set(0.3, 0.16, 0.36) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {g.map((q, i) => <mesh key={i} ref={(m) => { spir.current[i] = m }} geometry={q} raycast={() => null}><Mott c="#c86a78" /></mesh>)}
    <Agnir n={54} litur={VEGF} ljos={0.3} r={0.075} f={(i, t, o) => {
      if (laus(i)) { const u = (slembi(i, 1322) + t * 0.13) % 1; o.position.set(-3 + 6 * slembi(i, 1323) + 0.15 * Math.sin(t + i), 2 - 3.5 * u, 0.5 + 0.3 * Math.sin(i)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
      else { const j = i % 18; o.position.set(-2.9 + (j % 6) * 1.15 + 0.1 * Math.sin(t * 0.8 + j) + (i % 2 ? 0.2 : -0.2), 0.74 + Math.floor(j / 6) * 0.62 + 0.08 * Math.cos(t + j), 0.6) }
    }} />
    <Agnir n={18} litur={LYF} ljos={0.12} f={(j, t, o) => { const s = S(k.current, 0.02 * j, 0.3 + 0.02 * j); if (s < 0.03) return false; o.position.set(-2.9 + (j % 6) * 1.15 + 0.1 * Math.sin(t * 0.8 + j), 0.5 + Math.floor(j / 6) * 0.62 + 0.08 * Math.cos(t + j) + 2 * (1 - s), 0.6); o.rotation.y = 0.2 * Math.sin(t + j); o.scale.setScalar(1.15 * s) }}><primitive object={YGR} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Mótefnin fanga VEGF' : 'VEGF ýtir undir nýjar æðar'} flokkur="fremst" />
  </Rammi>
}

export const Aldurinn = () => <Sulur s={[{ n: '10 ára: 50', h: 0.5, c: '#e0a0a8' }, { n: '21 árs: 80–90', h: 0.88, c: OSL }]} merki="Hafa fengið blóðnasir, af hverjum 100" />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi rik v={v} nr={9} haed={-0.45} merki={['Heilt gen: 50% líkur', 'Breytt gen: 50% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={OSL} merki="Um einn í 5 svona hópum" />
