import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Heili, lysa, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

/** sulur: hæð lyfjastigans í tíu þrepum. x: hvar manneskjan stendur (0–9). lyf: hlutfall viðtaka með lyfi, breytt: hve margir viðtakar hafa skipt um undireiningu, fl: klóríðstraumur, org: óróleiki í heila. */
const FLATT = Array(10).fill(0.1), HATT = Array(10).fill(1.55)
const STIG = [
  { s: FLATT, x: 4.5, lyf: 0, breytt: 0, fl: 0.5, org: 0.1, sk: 0, m: 'GABA róar', p: 'Án lyfs', geng: false },
  { s: HATT, x: 4.5, lyf: 1, breytt: 0, fl: 1, org: 0, sk: 0, m: 'Lyfið eykur strauminn', p: 'Ró og syfja', geng: false },
  { s: HATT, x: 4.5, lyf: 1, breytt: 3, fl: 0.5, org: 0.12, sk: 0, m: 'Þrír viðtakar hafa breyst', p: 'Lyfið heldur jafnvæginu', geng: false },
  { s: [1.55, 1.55, 1.55, 1.55, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1], x: 5.1, lyf: 0, breytt: 3, fl: 0.14, org: 1, sk: 1, m: 'Lítill straumur', p: 'Hætt snögglega', geng: false },
  { s: [1.55, 1.55, 1.36, 1.18, 1, 0.82, 0.64, 0.46, 0.28, 0.1], x: 8.6, lyf: 0.4, breytt: 1, fl: 0.46, org: 0.2, sk: 0, m: 'Viðtakarnir fá tíma', p: 'Trappað niður', geng: true },
  { s: FLATT, x: 6, lyf: 0, breytt: 0, fl: 0.5, org: 0.1, sk: 0, m: 'GABA dugar aftur', p: 'Án lyfs', geng: false },
]
const BR = 0.86, X0 = -3.87, GOLF = -3.35, VX = [0.55, 1.55, 2.55, 3.55], HY = 1.05, SK: P3 = [2.05, HY, 0]

/** Viðtaki úr fimm undireiningum í hring. Breyttur viðtaki er grár og þrengri. */
function Vidtaki({ x, breytt, lyf, lm }: { x: number; breytt: boolean; lyf: boolean; lm: THREE.Material }) {
  const e = useMemo(() => [lysa('#4f9fc8', 0.08), lysa('#5fd0a0', 0.08), lysa('#6a86d8', 0.08)], []), B = useMjukt(breytt ? 1 : 0, 0.8), L = useMjukt(lyf && !breytt ? 1 : 0, 0.8), r = useRef<THREE.Group>(null), k = useRef<THREE.Mesh>(null), o = useMemo(() => [new THREE.Color('#4f9fc8'), new THREE.Color('#8a8496')], []), T = useRef(0)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); e[0].color.copy(o[0]).lerp(o[1], B.current); e[0].emissive.copy(e[0].color); r.current?.children.forEach((c, i) => { const w = (i / 5) * Math.PI * 2, R = 0.225 + 0.035 * L.current - 0.05 * B.current; c.position.set(Math.cos(w) * R, 0.06, Math.sin(w) * R) }); if (k.current) { const q = 1 - L.current; k.current.visible = L.current > 0.05; k.current.position.set(0.3 + q * 0.5, 0.52 + q * 0.7 + 0.015 * Math.sin(T.current * 2 + x), 0.22) } })
  return <group position={[x, HY, 0]}>
    <group ref={r}>{[0, 1, 0, 1, 2].map((q, i) => <mesh key={i} material={e[q]} raycast={ekki}><capsuleGeometry args={[0.125, 0.78, 10, 28]} /></mesh>)}</group>
    <mesh ref={k} material={lm} raycast={ekki}><sphereGeometry args={[0.105, 32, 24]} /></mesh>
  </group>
}

/** Lyfið er pallur sem manneskjan stendur á. Hætti hún snögglega fellur pallurinn undan henni en í niðurtröppun verður hann að stiga. Að ofan sjást GABA-viðtakarnir sem þurfa tíma til að breytast aftur. */
export function Trappan(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), F = useMjukt(a.fl, 0.9), O = useMjukt(a.org, 0.9), T = useRef(0), hx = useRef(a.x), hy = useRef(GOLF + a.s[Math.round(Math.min(9, a.x))]), h = useRef(a.s.slice()), sul = useRef<(THREE.Mesh | null)[]>([]), man = useRef<THREE.Group>(null), hud = useRef<THREE.InstancedMesh>(null), gekk = useRef(0)
  const m = useMemo(() => ({ s: lysa('#c9a24a', 0.07), g: lysa('#3a3048', 0.03), l: lysa('#ffd24a', 0.3), f: new THREE.MeshPhysicalMaterial({ color: '#a98fc4', roughness: 0.45, clearcoat: 0.4 }) }), [])
  const LIP = useMemo(() => { const p: P3[] = []; for (let i = 0; i < 25; i++) for (let j = 0; j < 5; j++) for (const y of [0.27, -0.27]) { const x = -0.05 + i * 0.175, z = -0.4 + j * 0.2; if (VX.every((v) => Math.hypot(x - v, z) > 0.36)) p.push([x, HY + y, z]) } return p }, [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current
    a.s.forEach((v, i) => { const hrap = a.sk > 0 ? 9 : 2.2; h.current[i] += (v - h.current[i]) * Math.min(1, dt * hrap); const q = sul.current[i]; if (q) { q.scale.y = Math.max(0.02, h.current[i]); q.position.y = GOLF + h.current[i] / 2 } })
    let mx = a.x; if (a.geng) { gekk.current = (gekk.current + dt * 0.55) % 11; mx = 0.6 + Math.min(8.4, gekk.current); if (gekk.current < dt * 0.6) hx.current = 0.6 } else gekk.current = 0
    hx.current += THREE.MathUtils.clamp(mx - hx.current, -dt * 2.4, dt * 2.4); const i = THREE.MathUtils.clamp(Math.round(hx.current), 0, 9), y = GOLF + h.current[i]
    hy.current = y > hy.current ? hy.current + (y - hy.current) * Math.min(1, dt * 10) : Math.max(y, hy.current - dt * 3.4)
    if (man.current) man.current.position.set(X0 + hx.current * BR + 0.012 * a.sk * Math.sin(t * 26), hy.current, 0.15)
    const n = hud.current; if (n && !n.userData.til) { const o = new THREE.Object3D(); LIP.forEach((p, k) => { o.position.set(...p); o.updateMatrix(); n.setMatrixAt(k, o.matrix) }); n.instanceMatrix.needsUpdate = true; n.userData.til = true }
  })
  const l = (k: number) => ['#ff7a5c', a.org * k] as [string, number]
  return <Svid>
    <Heili p={[-2.35, 1.65, 0]} s={1.8} blik={a.sk ? 0.5 : 0.3} ljos={{ ennisblad: l(0.6), hreyfiborkur: l(0.8), skynborkur: l(0.6), hvirfilblad: l(0.5), gagnaugablad: l(0.7), mandla: l(1), hnakkablad: l(0.5) }} merki={a.sk ? [{ p: [0.2, 7.5, 0.4], t: 'Kvíði, skjálfti, svefnleysi', hlid: -60, f: 'fremst' }] : []}>
      <Agnir n={110} litur="#ffcf9a" ljos={0.6} r={0.016} f={(i, t, o) => { if (slembi(i, 1) > 0.08 + 0.92 * O.current) return false; const w = slembi(i, 2) * 6.28, v = Math.acos(1 - 1.5 * slembi(i, 3)); o.position.set(0.5 * Math.sin(v) * Math.cos(w), 7.08 + 0.52 * Math.cos(v), -0.08 + 0.66 * Math.sin(v) * Math.sin(w)); o.scale.setScalar(Math.max(0, Math.sin(t * (2 + 5 * O.current) + slembi(i, 4) * 6.28))) }} />
    </Heili>
    <instancedMesh ref={hud} args={[undefined, undefined, LIP.length]} material={m.f} raycast={ekki} frustumCulled={false}><sphereGeometry args={[0.082, 18, 14]} /></instancedMesh>
    {VX.map((x, i) => <Vidtaki key={x} x={x} breytt={i < a.breytt} lyf={a.lyf > i / 4} lm={m.l} />)}
    {/* Klóríð streymir niður um göngin, minna um breyttu viðtakana. */}
    <Agnir n={64} litur="#6fe08a" ljos={0.35} r={0.045} f={(i, t, o) => { const v = i % 4, hl = (v < a.breytt ? 0.35 : 1.25) * F.current; if (slembi(i, 1) > hl) return false; const u = (slembi(i, 2) + t * 0.28) % 1, d = Math.abs(u - 0.5) * 2; o.position.set(VX[v] + (slembi(i, 3) - 0.5) * 0.75 * d * d, HY + 1.15 - 2.2 * u, (slembi(i, 4) - 0.5) * 0.6 * d * d + (d > 0.4 ? 0.25 * (d - 0.4) : 0)); o.scale.setScalar(Math.min(1, 6 * Math.min(u, 1 - u))) }} />
    <Merki position={[SK[0], HY + 1.35, 0.2]} texti={a.m} flokkur={a.sk ? 'fremst' : ''} />
    {a.s.map((_, i) => <mesh key={i} ref={(q) => { sul.current[i] = q }} material={m.s} position={[X0 + i * BR, GOLF, 0]} raycast={ekki}><boxGeometry args={[BR * 0.985, 1, 1.15]} /></mesh>)}
    <mesh material={m.g} position={[0, GOLF - 0.05, 0]} raycast={ekki}><boxGeometry args={[9, 0.1, 1.5]} /></mesh>
    <group ref={man}><Barn fullord s={0.68} snun={[0, a.geng ? 1.1 : 0.15, 0]} bolur="#4a8fb8" har="#6a4a32" stelling={(t) => (a.geng ? { vinstri: 0.4 * Math.sin(t * 5), haegri: -0.4 * Math.sin(t * 5), armarF: 0.15 } : a.sk ? { hofud: 0.3, armarF: 0.75, armarU: 0.02 } : { hofud: 0.04 * Math.sin(t), armarF: 0.04 })} /></group>
    <Merki position={[sima ? -2.9 : -4.1, a.s[0] > 1 ? GOLF + 1.95 : GOLF + 0.6, 0.6]} texti={a.p} flokkur={a.sk ? 'fremst' : ''} />
  </Svid>
}
