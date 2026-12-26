import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA, Laekning } from './wiskottaldrich'
export { Harid, Kornin } from './chediakhigashi'

const LITK = '#3a1c12', DRAP = '#e0784a', TF = '#5a98d8', RAB = '#e8a840', MLPH = '#58b098', MYO = '#a878d0'
const gler = (c: string, o: number) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} />

/* ---------- Litfruman ---------- */
const ARMAR = [[2.7, 1.55], [0.9, 2.1], [-1.4, 2.0], [-2.8, 0.7], [-2.5, -1.3], [-0.3, -2.05], [2.1, -1.6]].map(([x, y], i) => new THREE.CatmullRomCurve3([[x * 0.18, y * 0.18, 0], [x * 0.5 + 0.12 * Math.sin(i * 3), y * 0.5 + 0.14 * Math.cos(i * 2), 0.1 * Math.sin(i)], [x * 0.78 - 0.1 * Math.sin(i * 2), y * 0.78, 0.15 * Math.cos(i)], [x, y, 0.1 * Math.sin(i * 2)]].map((p) => new THREE.Vector3(...(p as P3)))))
/** Armur sem mjókkar út og endar í litlum hnúð. */
const ARMNET = ARMAR.map((c) => { const g = new THREE.TubeGeometry(c, 70, 1, 18), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 19) / 70, r = (0.62 - 0.44 * S(u, 0, 0.55) + 0.07 * S(u, 0.75, 0.95)) * Math.sqrt(Math.max(0, 1 - S(u, 0.94, 1) ** 2)); p.setXYZ(i, p.getX(i) - n.getX(i) * (1 - r), p.getY(i) - n.getY(i) * (1 - r), p.getZ(i) - n.getZ(i) * (1 - r)) } g.computeVertexNormals(); return g })
/** v 0: litarkornin ganga út í armana. v 1: þau sitja föst við kjarnann. */
export function Litfruman({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), q = useMemo(() => new THREE.Vector3(), []), N = 230
  return <Rammi y={0.4} snu={[0.08, -0.14, 0]}>
    <mesh geometry={FRUMA} scale={[1.05, 0.95, 0.8]} renderOrder={5} raycast={() => null}>{gler('#b890a0', 0.17)}</mesh>
    {ARMNET.map((g, i) => <mesh key={i} geometry={g} renderOrder={5} raycast={() => null}>{gler('#b890a0', 0.17)}</mesh>)}
    <mesh geometry={FRUMA} scale={0.44} raycast={() => null}><Mott c="#7a62a8" /></mesh>
    <Agnir n={N} litur={LITK} ljos={0.03} f={(i, t, o) => {
      const a = ARMAR[i % 7], fast = i % 5 < 3, u = fast ? 0.72 + 0.24 * slembi(i, 2201) : (slembi(i, 2201) + t * 0.07) % 1
      a.getPoint(u, q); const b = 0.09 * (fast ? 1.2 : 1); q.x += b * Math.sin(i * 2.4); q.y += b * Math.cos(i * 2.4); q.z += b * Math.sin(i * 1.3)
      const w = i * 2.39996, y = 1 - (2 * (i + 0.5)) / N, h = Math.sqrt(1 - y * y), r = 0.52 + 0.22 * slembi(i, 2202), s = S(k.current, 0.25 * slembi(i, 2203), 0.25 * slembi(i, 2203) + 0.7), d = 0.015 * Math.sin(t * 2 + i)
      o.position.set(q.x + (Math.cos(w) * h * r - q.x) * s + d, q.y + (y * r - q.y) * s, q.z + (Math.sin(w) * h * r - q.z) * s); o.rotation.set(i, i * 2, 0); o.scale.setScalar(fast || s > 0.5 ? 1 : Math.min(1, u * 9, (1 - u) * 14))
    }}><capsuleGeometry args={[0.062, 0.09, 6, 10]} /></Agnir>
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Litarkornin sitja við kjarnann' : 'Litarkornin berast út í armana'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þrjú prótein sem halda í kornið ---------- */
/** v 0: allt heilt. v 1: MYO5A vantar. v 2: RAB27A vantar. v 3: melanophilin vantar. */
export function Kedjan({ v }: Senueigindi) {
  const T = useRef(0), gang = useMjukt(v ? 0 : 1, 1.4), hop = useRef<THREE.Group>(null), korn = useRef<THREE.Group>(null), F = useRef<(THREE.Mesh | null)[]>([]), laust = useMjukt(v ? 1 : 0, 1)
  const my = useMjukt(v === 1 ? 0 : 1, 2), ra = useMjukt(v === 2 ? 0 : 1, 2), ml = useMjukt(v === 3 ? 0 : 1, 2), hlutar = useRef<(THREE.Group | null)[]>([])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime; T.current += Math.min(dt, 0.05) * gang.current
    if (korn.current) { korn.current.position.set(-0.5 * laust.current + 0.1 * Math.sin(t * 0.8) * laust.current, 1.15 + 0.55 * laust.current + 0.05 * Math.sin(t * 1.6), 0); korn.current.rotation.z = 0.12 * Math.sin(t * 0.9) }
    ;[ra, ml, my].forEach((r, i) => { const m = hlutar.current[i]; if (m) { m.visible = r.current > 0.03; m.scale.setScalar(Math.max(0.01, r.current)) } })
    /* Fæturnir tveir stíga til skiptis fram á við */
    ;[0, 1].forEach((f) => { const u = (T.current * 0.55 + f * 0.5) % 1, stig = S(u, 0.5, 1), x = u < 0.5 ? 0.42 - 0.84 * (u / 0.5) : -0.42 + 0.84 * stig, y = -1.32 + (u < 0.5 ? 0 : 0.32 * Math.sin(Math.PI * stig)), fot = F.current[f], leggur = F.current[f + 2]; if (fot) fot.position.set(x, y, f ? 0.16 : -0.16); if (leggur) { const dx = x, dy = y + 0.45, l = Math.hypot(dx, dy); leggur.position.set(dx / 2, -0.45 + dy / 2, f ? 0.1 : -0.1); leggur.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; leggur.scale.set(1, l, 1) } })
  })
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    {/* Aktínþráðurinn rennur undir svo kornið virðist ganga */}
    <Agnir n={84} litur="#8890a8" ljos={0.04} f={(i, _t, o) => { const e = i % 2, sk = (T.current * 0.55 * 1.68) % 0.312, x = -3.2 + (i >> 1) * 0.156 - sk, w = (i >> 1) * 0.5 + e * Math.PI + Math.floor((T.current * 0.55 * 1.68) / 0.312) * 1.0; o.position.set(x, -1.72 + 0.11 * Math.sin(w), 0.11 * Math.cos(w)); o.scale.setScalar(Math.min(1, (3.3 - Math.abs(x)) * 4)) }}><sphereGeometry args={[0.125, 18, 14]} /></Agnir>
    <group ref={hop}>
      <group ref={korn}><mesh geometry={FRUMA} scale={[1.05, 0.72, 0.72]} raycast={() => null}><Mott c={LITK} /></mesh>
        <group ref={(m) => { hlutar.current[0] = m }} position={[0, -0.78, 0]}><mesh geometry={FRUMA} scale={0.27} raycast={() => null}><Mott c={RAB} /></mesh></group></group>
      <group ref={(m) => { hlutar.current[1] = m }} position={[0, 0.02, 0]}><mesh rotation={[0, 0, 0.2]} raycast={() => null}><capsuleGeometry args={[0.15, 0.3, 12, 20]} /><Mott c={MLPH} /></mesh></group>
      <group ref={(m) => { hlutar.current[2] = m }}>
        <mesh position={[0, -0.36, 0]} raycast={() => null}><capsuleGeometry args={[0.09, 0.22, 10, 16]} /><Mott c={MYO} /></mesh>
        {[0, 1].map((f) => <mesh key={f} ref={(m) => { F.current[f] = m }} geometry={FRUMA} scale={[0.23, 0.17, 0.17]} raycast={() => null}><Mott c={MYO} /></mesh>)}
        {[0, 1].map((f) => <mesh key={f} ref={(m) => { F.current[f + 2] = m }} raycast={() => null}><cylinderGeometry args={[0.05, 0.05, 1, 12]} /><Mott c={MYO} /></mesh>)}
      </group>
    </group>
    <Merki position={[-2.1, -2.2, 0]} texti="Aktínþráður" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={['Próteinin þrjú bera kornið', 'Myosin Va vantar', 'RAB27A vantar', 'Melanophilin vantar'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Drápsfruman ---------- */
export function Drapid({ v }: Senueigindi) {
  const t0 = useTimi(v), L = 8, u = () => t0.current % L, mark = useRef<THREE.Mesh>(null), e = useVef({ a: '#8aa060', b: '#4a5a34', tid: 2.4, hryf: 0.04, gljai: 0.3 }), N = 22, KOMA: P3 = [0.28, 0, 0.2]
  const dautt = () => (v ? 0 : S(u(), 4.2, 6.6))
  useFrame(({ clock }) => { if (mark.current) { const d = dautt(); mark.current.scale.setScalar((1.2 - 0.6 * d) * S(u(), 0, 0.4) * (1 + 0.02 * Math.sin(clock.elapsedTime * 3) + 0.05 * d * Math.sin(clock.elapsedTime * 17))) } })
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <mesh geometry={FRUMA} position={[-1.35, 0, 0]} scale={[1.75, 1.7, 1.5]} renderOrder={5} raycast={() => null}>{gler(TF, 0.24)}</mesh>
    <mesh geometry={FRUMA} position={[-2.0, 0.15, -0.2]} scale={0.8} raycast={() => null}><Mott c="#4a5a98" /></mesh>
    <mesh ref={mark} geometry={FRUMA} position={[1.65, 0, 0]} material={e} raycast={() => null} />
    {/* Kornin raða sér við snertiflötinn */}
    <Agnir n={N} litur={DRAP} ljos={0.12} f={(i, t, o) => { const a = S(u(), 0.6 + slembi(i, 2211), 2.4 + slembi(i, 2211)), los = v ? 0 : S(u(), 3.1 + 0.8 * slembi(i, 2212), 3.6 + 0.8 * slembi(i, 2212)), w = i * 2.4, y1 = 0.95 * ((i + 0.5) / N * 2 - 1), r = 0.55 * Math.sqrt(slembi(i, 2213)); const x0 = -1.0 + Math.cos(w) * r - 0.1, y0 = -0.75 + Math.sin(w) * r; o.position.set(x0 + (KOMA[0] - 0.22 * y1 * y1 - x0) * a, y0 + (y1 - y0) * a + 0.02 * Math.sin(t * 3 + i), 0.5 + 0.35 * Math.cos(i * 1.7)); o.scale.setScalar(0.13 * (1 - los)) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    <Agnir n={120} litur="#f0b060" ljos={0.4} r={0.04} f={(i, t, o) => { if (v) return false; const a = (u() - 3.2 - 1.1 * slembi(i, 2214)) / 1.2; if (a < 0 || a > 1) return false; const y = 0.95 * (slembi(i, 2215) * 2 - 1); o.position.set(0.35 + 1.4 * a, y * (1 - 0.4 * a) + 0.05 * Math.sin(t * 6 + i), 0.95 - 0.3 * a); o.scale.setScalar(Math.min(1, a * 6, (1 - a) * 4)) }} />
    <Merki position={[-1.6, 2.05, 0]} texti="T-drápsfruma" flokkur="daufur" /><Merki position={[1.75, 1.75, 0]} texti="Sýkt fruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Kornin losna ekki út' : 'Kornin tæmast á sýktu frumuna'} flokkur="fremst" />
  </Rammi>
}

/* ---------- HLH ---------- */
const ATUR: [number, number, number][] = [[-1.5, 0.5, 1.05], [1.35, -0.55, 1.15], [0.5, 1.5, 0.75], [-1.0, -1.5, 0.75]]
/** v 0: rólegt. v 1: T-frumum fjölgar og átfrumurnar gleypa blóðfrumur. */
export function Ofsinn({ v }: Senueigindi) {
  const g = useNet('sjuk'), b = useNet('blodfrumur'), k = useMjukt(v, 0.7), at = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => at.current.forEach((m, i) => { if (m) { const t = clock.elapsedTime, a = i < 2 ? 0.72 + 0.28 * k.current : k.current; m.visible = a > 0.03; const s = Math.max(0.01, a) * ATUR[i][2]; m.scale.set(s * (1 + 0.05 * Math.sin(t * 1.4 + i)), s * (1 + 0.05 * Math.cos(t * 1.2 + i)), s); m.rotation.z = 0.2 * Math.sin(t * 0.4 + i) } }))
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    {ATUR.map(([x, y], i) => <mesh key={i} ref={(m) => { at.current[i] = m }} geometry={FRUMA} position={[x, y, 0]} renderOrder={5} raycast={() => null}>{gler('#c89ac0', 0.4)}</mesh>)}
    {ATUR.slice(0, 2).map(([x, y], i) => <mesh key={i} geometry={FRUMA} position={[x + 0.25, y + 0.25, -0.2]} scale={0.34} raycast={() => null}><Mott c="#7a4a90" /></mesh>)}
    {/* Rauðkorn: fljóta hjá eða enda inni í átfrumunum */}
    <Agnir n={54} litur="#c03038" ljos={0.06} f={(i, t, o) => {
      const u = (slembi(i, 2221) + t * 0.05) % 1, y0 = (slembi(i, 2222) - 0.5) * 4.3, x0 = -3.3 + 6.6 * u, a = i % 4, inn = i % 9 < 5
      o.position.set(x0, y0 + 0.1 * Math.sin(t + i), 0.7 * (slembi(i, 2223) - 0.3)); let s = 0.19 * Math.min(1, u * 10, (1 - u) * 10)
      if (inn && k.current > 0.02) { const c = (slembi(i, 2224) + t * 0.09) % 1, m = S(c, 0.1, 0.5) * k.current, w = i * 2.4, r = ATUR[a][2] * 0.55 * slembi(i, 2225); o.position.x += (ATUR[a][0] + Math.cos(w) * r - o.position.x) * m; o.position.y += (ATUR[a][1] + Math.sin(w) * r - o.position.y) * m; o.position.z += (0.25 - o.position.z) * m; s = s + (0.19 * (1 - 0.85 * S(c, 0.6, 0.97)) * Math.min(1, c * 12) - s) * k.current }
      o.rotation.set(i + t * 0.3, i, 0); o.scale.setScalar(s)
    }}><primitive object={b.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={22} litur={TF} ljos={0.06} f={(i, t, o) => { const a = i < 4 ? 1 : S(k.current, 0.04 * (i - 4), 0.04 * (i - 4) + 0.3); if (a < 0.03) return false; o.position.set((slembi(i, 2226) - 0.5) * 5.6 + 0.12 * Math.sin(t * 1.2 + i), (slembi(i, 2227) - 0.5) * 4.2 + 0.12 * Math.cos(t + i * 2), 0.8); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.3 * a) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Átfrumur gleypa blóðfrumur' : 'Fáar ónæmisfrumur á ferð'} flokkur="fremst" />
  </Rammi>
}

export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={15} haed={-0.03} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Medferdin = ({ v, ...a }: Senueigindi) => <Laekning v={v} {...a} smatt={1} merki={v ? undefined : 'Lyf dempa ónæmiskerfið'} />
export const Fjoldinn = () => <Punktar n={160} b={20} lit={160} c="#b0a8c8" merki="Um 160 í öllum heiminum" />
