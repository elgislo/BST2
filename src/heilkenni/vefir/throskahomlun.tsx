/** Þroskahömlun: skilyrðin þrjú, stuðningur sem brú, griplunabbar, orsakir í hópi, nýburaskimun og heilsan. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { Senueigindi } from '../gerd'
import { Liffaeri, Svid, ekki, lysa, useSima, type P3 } from '../../raskanir/vefir/sameiginlegt/Heilanet'
import { Barn } from '../../raskanir/vefir/sameiginlegt/Barn'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Malheili, Stafur } from './sameiginlegt/mal'
import { HAR, HUD, Tiu } from './sameiginlegt/hopur'

const BLAR = '#8fc4ff', GULT = '#ffc46a', GRATT = '#6a6480', BLEIKT = '#ff8fa8', GRAENT = '#7fdcb0', FEN = '#ff7a5a'
const mjukt = (x: number) => THREE.MathUtils.smoothstep(x, 0, 1)
const matt = (c: string, r = 0.55) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 0.35 })

/* ---------- Skilyrðin þrjú ---------- */
const SULUR = [1, 2, 5, 9, 14, 17, 17, 14, 9, 5, 2, 1], KULUR = SULUR.flatMap((n, k) => Array.from({ length: n }, (_, j) => ({ k, j })))
/** Dreifing greindar. Kúlurnar falla í súlur og þær lægstu fá lit. */
function Dreifing() {
  const T = useTimi(0), sima = useSima(), a = useMemo(() => new THREE.Color(BLAR), []), b = useMemo(() => new THREE.Color(GRATT), []), e = useMemo(() => matt('#4a3f5c'), [])
  const X = (k: number) => (k - 5.5) * 0.47
  return <Svid y={0.35}><group scale={sima ? 0.82 : 1}>
    <RoundedBox args={[5.9, 0.14, 0.8]} radius={0.06} position={[0, -1.93, 0]} material={e} raycast={ekki} />
    <Agnir n={KULUR.length} litur="#fff" ljos={0.12} lita={(i, c) => { c.copy(KULUR[i].k < 2 ? a : b) }} f={(i, _t, o) => { const { k, j } = KULUR[i], u = Math.min(1, Math.max(0, (T.current - j * 0.09 - slembi(k, 4) * 0.4) * 1.6)); if (u <= 0) return false; o.position.set(X(k), -1.75 + j * 0.235 + (1 - u * u) * 3.4, (j % 2 ? 0.05 : -0.05)); o.scale.setScalar(1) }}><sphereGeometry args={[0.125, 28, 20]} /></Agnir>
    <Merki position={[X(0.5), -0.75, 0]} texti="Undir 70" flokkur="fremst" /><Merki position={[0, -2.35, 0]} texti="100" flokkur="daufur" />
  </group></Svid>
}
/** Þrír pallar: hugtök, samskipti og dagleg verk. */
function Faerni() {
  const sima = useSima(), e = useMemo(() => ({ p: matt('#4a3f5c'), k: lysa(GULT, 0.12), s: matt('#f0e8dc', 0.4), v: matt('#2c2438') }), []), stor = useRef<THREE.Group>(null), litil = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime * 0.7; if (stor.current) stor.current.rotation.z = -t; if (litil.current) litil.current.rotation.z = -t / 12 - 1 })
  const X = sima ? [0, 0, 0] : [-2.35, 0, 2.35], Y = sima ? [1.75, -0.05, -1.85] : [-0.9, -0.9, -0.9], s = sima ? 0.72 : 1.2
  return <Svid y={0.3}>
    {X.map((x, i) => <group key={i} position={[x, Y[i], 0]} scale={s}><mesh material={e.p} position={[0, -0.1, 0]} raycast={ekki}><cylinderGeometry args={[0.92, 0.98, 0.18, 64]} /></mesh><Merki position={[0, -0.5, 0.6]} texti={['Hugtök', 'Samskipti', 'Dagleg verk'][i]} flokkur="fremst" /></group>)}
    <group position={[X[0], Y[0], 0]} scale={s}>
      <Stafur s="A" ljomi={BLAR} f={(t) => ({ x: -0.38, y: 0.5 + 0.04 * Math.sin(t * 1.5), l: 0.25 })} /><Stafur s="7" ljomi={GULT} f={(t) => ({ x: 0.4, y: 0.5 + 0.04 * Math.sin(t * 1.5 + 1.4), l: 0.25 })} />
      {[0, 1, 2].map((i) => <mesh key={i} material={e.k} position={[0.05 + i * 0.04, 0.03 + i * 0.075, 0.55]} raycast={ekki}><cylinderGeometry args={[0.17, 0.17, 0.06, 40]} /></mesh>)}
    </group>
    <group position={[X[1], Y[1], 0]} scale={s}>{[-1, 1].map((h, i) => <Barn key={h} fullord s={0.85} p={[h * 0.38, 0, 0]} snun={[0, -h * 0.95, 0]} bolur={i ? GRAENT : BLAR} har={HAR[i + 1]} hud={HUD[i * 2]} stelling={(t) => ({ hofud: 0.1 * Math.sin(t * 1.8 + i * 2), armarF: 0.35 + 0.35 * Math.max(0, Math.sin(t * 1.3 + i * Math.PI)) })} />)}</group>
    <group position={[X[2], Y[2] + 0.82, 0]} scale={s}>
      <mesh material={e.k} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><cylinderGeometry args={[0.72, 0.72, 0.2, 72]} /></mesh><mesh material={e.s} position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><cylinderGeometry args={[0.62, 0.62, 0.05, 72]} /></mesh>
      {Array.from({ length: 12 }, (_, i) => <mesh key={i} material={e.v} position={[0.52 * Math.sin((i * Math.PI) / 6), 0.52 * Math.cos((i * Math.PI) / 6), 0.125]} raycast={ekki}><sphereGeometry args={[i % 3 ? 0.022 : 0.04, 16, 12]} /></mesh>)}
      <group ref={stor} position={[0, 0, 0.14]}><RoundedBox args={[0.05, 0.46, 0.03]} radius={0.012} position={[0, 0.2, 0]} material={e.v} raycast={ekki} /></group><group ref={litil} position={[0, 0, 0.165]}><RoundedBox args={[0.065, 0.32, 0.03]} radius={0.012} position={[0, 0.13, 0]} material={e.v} raycast={ekki} /></group>
    </group>
  </Svid>
}
/** Sama manneskja sem lítið barn, eldra barn og fullorðin. */
function Aldur() {
  const e = useMemo(() => [matt('#4a3f5c'), lysa(BLAR, 0.35)], []), k = useRef<THREE.Mesh>(null), sima = useSima()
  useFrame(({ clock }) => { const u = (clock.elapsedTime * 0.16) % 1; k.current?.position.set(-2.5 + 5 * u, -1.62, 0.55) })
  return <Svid y={0.35}><group scale={sima ? 0.85 : 1}>
    <RoundedBox args={[5.6, 0.16, 1.3]} radius={0.07} position={[0, -1.8, 0]} material={e[0]} raycast={ekki} /><mesh ref={k} material={e[1]} raycast={ekki}><sphereGeometry args={[0.1, 28, 20]} /></mesh>
    {([[-1.9, 1.25, false], [-0.1, 1.85, false], [1.8, 1.65, true]] as const).map(([x, s, f], i) => <Barn key={i} fullord={f} s={s} p={[x, -1.7, 0]} bolur={BLAR} buxur="#3a4a68" stelling={(t) => ({ hofud: 0.06 * Math.sin(t * 1.3 + i), armarF: 0.18 * Math.sin(t * 1.2 + i * 2) })} />)}
    <Merki position={[-1.9, -2.25, 0]} texti="Byrjar hér" flokkur="fremst" /><Merki position={[1.8, -2.25, 0]} texti="Fylgir áfram" flokkur="daufur" />
  </group></Svid>
}
/** v = 0: greind. 1: aðlögunarfærni. 2: frá æsku. */
export const Skilyrdi = ({ v }: Senueigindi) => v === 0 ? <Dreifing /> : v === 1 ? <Faerni /> : <Aldur />

/* ---------- Stuðningur sem brú ---------- */
const LOTA = 8
/** v = 0: bilið stoppar. 1: plankar brúa bilið. 2: bilið er minna. */
export function Bruin({ v }: Senueigindi) {
  const T = useTimi(v), sima = useSima(), B = useMjukt(v === 2 ? 0.3 : 1.15, 1.6), P = useMjukt(v === 1 ? 1 : 0, 1.4), h = useRef<(THREE.Group | null)[]>([]), pl = useRef<(THREE.Group | null)[]>([]), haed = useRef(0)
  const e = useMemo(() => ({ j: matt('#5a4a6c', 0.7), g: matt('#6f9a72', 0.75), p: lysa(GULT, 0.12), m: lysa(GRAENT, 0.3) }), [])
  const fer = () => { const u = (T.current % LOTA) / LOTA; return v === 0 ? THREE.MathUtils.lerp(-2.7, -1.55, mjukt(Math.min(1, u * 2.4))) : THREE.MathUtils.lerp(-2.7, 2.35, mjukt(THREE.MathUtils.clamp((u - 0.12) / 0.72, 0, 1))) }
  const gengur = () => { const u = (T.current % LOTA) / LOTA; return v === 0 ? u < 0.36 : u > 0.14 && u < 0.82 }
  useFrame(() => {
    h.current.forEach((g, i) => { if (g) g.position.x = (i ? 1 : -1) * (1.6 + B.current) })
    pl.current.forEach((g, i) => { if (!g) return; const a = mjukt(THREE.MathUtils.clamp(P.current * 5 - i * 0.8, 0, 1)); g.position.set((i - 2) * 0.47, -0.98 + (1 - a) * 2.6, 0); g.visible = a > 0.02 })
    haed.current = v === 2 && Math.abs(fer()) < 0.42 ? 0.22 * Math.cos((fer() / 0.42) * (Math.PI / 2)) : 0
  })
  return <Svid y={0.5}><group scale={sima ? 0.78 : 1} rotation={[0.12, -0.12, 0]}>
    {[0, 1].map((i) => <group key={i} ref={(g) => { h.current[i] = g }}><RoundedBox args={[3.2, 1.7, 1.7]} radius={0.12} smoothness={4} position={[0, -1.86, 0]} material={e.j} raycast={ekki} /><RoundedBox args={[3.24, 0.18, 1.74]} radius={0.08} smoothness={4} position={[0, -1, 0]} material={e.g} raycast={ekki} /></group>)}
    {Array.from({ length: 5 }, (_, i) => <group key={i} ref={(g) => { pl.current[i] = g }}><RoundedBox args={[0.42, 0.12, 1.25]} radius={0.045} smoothness={4} material={e.p} raycast={ekki} /></group>)}
    <mesh position={[2.75, -0.32, -0.45]} material={e.m} raycast={ekki}><sphereGeometry args={[0.2, 36, 26]} /></mesh><mesh position={[2.75, -0.7, -0.45]} material={e.j} raycast={ekki}><cylinderGeometry args={[0.035, 0.045, 0.5, 20]} /></mesh>
    <Barn fullord s={1.15} bolur={BLAR} hreyfa={(g) => { g.rotation.y = v === 0 ? 1.2 : 1.45; g.position.set(fer() / 1.15, (-0.9 + haed.current) / 1.15, 0) }} p={[0, 0, 0]} stelling={(t) => gengur() ? { vinstri: 0.42 * Math.sin(t * 6), haegri: -0.42 * Math.sin(t * 6), armarF: 0.3 * Math.sin(t * 6) } : { hofud: v === 0 ? 0.28 : 0, armarU: v === 0 ? 0 : 0.5 }} />
    <Merki key={v} position={[0, v === 0 ? -1.9 : -1.95, 0.9]} texti={['Bilið', 'Stuðningur', 'Minna bil'][v]} flokkur="fremst" /><Merki position={[2.75, 0.25, -0.45]} texti="Verkefnið" flokkur="daufur" />
  </group></Svid>
}

/* ---------- Griplunabbar ---------- */
const NB = 26, UPP = new THREE.Vector3(0, 1, 0)
/** v = 0: nabbar þroskast í sveppi þegar boð berast. 1: þeir haldast smáir og mjóir. */
export function Nabbarnir({ v }: Senueigindi) {
  const T = useTimi(v), sima = useSima(), snun = useRef<THREE.Group>(null), e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b87ab8', roughness: 0.6, clearcoat: 0.3 }), [])
  const [kurfa, tube] = useMemo(() => { const k = new THREE.CatmullRomCurve3([[-3.2, -0.5, 0], [-1.5, 0.15, 0.25], [0.2, -0.15, -0.15], [1.8, 0.25, 0.1], [3.2, 0, 0]].map((p) => new THREE.Vector3(...(p as P3)))); return [k, new THREE.TubeGeometry(k, 120, 0.27, 28)] as const }, [])
  const stadir = useMemo(() => Array.from({ length: NB }, (_, i) => { const a = i * 2.4; return { p: kurfa.getPointAt(0.05 + (0.9 * (i + 0.5)) / NB), d: new THREE.Vector3(0.3 * Math.sin(i * 5), Math.cos(a), Math.sin(a)).normalize() } }), [kurfa])
  /** Þroski nabbans, 0 mjór og 1 breiður. */
  const thr = (i: number) => { const u = mjukt(THREE.MathUtils.clamp((T.current - 0.5 - slembi(i, 2) * 2.2) / 1.6, 0, 1)); return v === 0 ? u * (0.75 + 0.25 * slembi(i, 5)) : slembi(i, 6) > 0.8 ? 0.55 * u : 0.16 * Math.max(0, Math.sin(T.current * 0.9 + i * 2)) }
  const L = (i: number) => (0.38 + 0.16 * slembi(i, 3)) * (v ? 0.68 : 1)
  useFrame(({ clock }) => { if (snun.current) snun.current.rotation.x = 0.35 * Math.sin(clock.elapsedTime * 0.35) })
  return <Svid y={0.35}><group ref={snun} scale={sima ? 0.82 : 1.08}>
    <mesh geometry={tube} material={e} raycast={ekki} />
    <Agnir n={NB} litur="#b87ab8" ljos={0.05} f={(i, _t, o) => { const { p, d } = stadir[i], l = L(i), r = 0.045 + 0.03 * thr(i); o.position.copy(p).addScaledVector(d, 0.2 + l / 2); o.quaternion.setFromUnitVectors(UPP, d); o.scale.set(r, l + 0.16, r) }}><cylinderGeometry args={[1, 1.3, 1, 18]} /></Agnir>
    <Agnir n={NB} litur="#ffb070" ljos={0.14} f={(i, _t, o) => { const { p, d } = stadir[i], r = THREE.MathUtils.lerp(0.075, 0.235, thr(i)); o.position.copy(p).addScaledVector(d, 0.27 + L(i)); o.quaternion.setFromUnitVectors(UPP, d); o.scale.set(r, r * THREE.MathUtils.lerp(1.15, 0.72, thr(i)), r) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={NB} litur={BLAR} ljos={0.6} f={(i, t, o) => { const u = (t * 0.45 + slembi(i, 8)) % 1, { p, d } = stadir[i]; o.position.copy(p).addScaledVector(d, 0.45 + L(i) + (1 - u) * 1.1); o.scale.setScalar(0.05 * Math.min(1, u * 5) * (u > 0.93 ? (1 - u) / 0.07 : 1)) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
  </group><Merki key={v} position={[0, -1.75, 0]} texti={v ? 'Haldast smáir' : 'Verða að sveppum'} flokkur="fremst" /></Svid>
}

/* ---------- Hundrað manns ---------- */
const FJ = [1, 62, 27], PEDL = [[0, 0], [0.15, 0], [0.15, 0.03], [0.1, 0.08], [0.085, 0.26], [0.045, 0.34], [0.07, 0.37], [0.1, 0.43], [0.1, 0.49], [0.065, 0.55], [0, 0.57]].map(([x, y]) => new THREE.Vector2(x, y))
const ROD = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => slembi(a, 13) - slembi(b, 13)), SAETI = ROD.reduce<number[]>((s, q, i) => { s[q] = i; return s }, [])
/** v = 0: einn af hundraði. 1: orsök fundin við mikla þroskahömlun. 2: í öllum hópnum. */
export function Hundrad({ v }: Senueigindi) {
  const T = useTimi(v), sima = useSima(), e = useMemo(() => matt('#3c3350'), []), a = useMemo(() => new THREE.Color([BLAR, GRAENT, GRAENT][v]), [v]), b = useMemo(() => new THREE.Color(v ? '#5a88b8' : GRATT), [v])
  const lit = (i: number) => (SAETI[i] < FJ[v] ? THREE.MathUtils.smoothstep(T.current, 0.5 + (SAETI[i] / FJ[v]) * 1.6, 0.9 + (SAETI[i] / FJ[v]) * 1.6) : 0)
  return <Svid y={0.2}><group rotation={[0.55, -0.25, 0]} scale={sima ? 0.86 : 1.05}>
    <RoundedBox args={[4.5, 0.16, 4.5]} radius={0.07} position={[0, -0.09, 0]} material={e} raycast={ekki} />
    <Agnir n={100} litur="#fff" ljos={0.1} lita={(i, c) => { c.copy(b).lerp(a, lit(i)) }} f={(i, t, o) => { const l = lit(i); o.position.set(((i % 10) - 4.5) * 0.43, l * (0.05 + 0.03 * Math.sin(t * 2.4 + i)), (Math.floor(i / 10) - 4.5) * 0.43); o.scale.setScalar(1 + 0.12 * l + (v === 0 ? 0.35 * l : 0)) }}><latheGeometry args={[PEDL, 28]} /></Agnir>
    <Merki key={v} position={[0, 1.35, -2.2]} texti={['1 af 100', 'Orsök fundin hjá 62', 'Orsök fundin hjá 27'][v]} flokkur="fremst" />
  </group></Svid>
}

/* ---------- Nýburaskimun ---------- */
const DROPI = [[0, 0.3], [0.03, 0.22], [0.08, 0.1], [0.115, 0], [0.105, -0.07], [0.06, -0.125], [0, -0.145]].map(([x, y]) => new THREE.Vector2(x, y))
/** Dropar falla á fimm hringi á pappírsspjaldi og breiðast út. */
function Spjald() {
  const T = useTimi(0), sima = useSima(), e = useMemo(() => ({ p: new THREE.MeshPhysicalMaterial({ color: '#8f8676', roughness: 0.95, envMapIntensity: 0.25 }), r: new THREE.MeshBasicMaterial({ color: '#5c5346' }), b: new THREE.MeshPhysicalMaterial({ color: '#8a141c', roughness: 0.55, clearcoat: 0.5 }), l: matt('#4a6484', 0.9) }), [])
  const d = useRef<(THREE.Mesh | null)[]>([]), bl = useRef<(THREE.Mesh | null)[]>([]), X = (i: number) => (i - 2) * 0.82
  useFrame(() => { const t = T.current % 9; for (let i = 0; i < 5; i++) { const u = t - 0.4 - i * 0.75, q = d.current[i], b = bl.current[i]; if (q) { q.visible = u > 0 && u < 0.55; q.position.set(X(i), 2.2 - 2.1 * (u / 0.55) ** 2, 0.5) } if (b) b.scale.setScalar(Math.max(0.001, u > 0.52 ? 0.3 + 0.7 * mjukt(Math.min(1, (u - 0.52) / 0.9)) : 0)) } })
  return <Svid y={0.1}><group rotation={[0.75, -0.2, 0]} scale={sima ? 0.82 : 1.08}>
    <RoundedBox args={[4.6, 0.08, 2.3]} radius={0.035} position={[0, 0, 0]} material={e.p} raycast={ekki} />
    {[-0.85, -0.62, -0.39].map((z, i) => <RoundedBox key={z} args={[[3.6, 2.6, 3.1][i], 0.02, 0.07]} radius={0.008} position={[[-0.2, -0.7, -0.45][i], 0.05, z]} material={e.l} raycast={ekki} />)}
    {Array.from({ length: 5 }, (_, i) => <group key={i}><mesh position={[X(i), 0.045, 0.5]} rotation={[-Math.PI / 2, 0, 0]} material={e.r} raycast={ekki}><torusGeometry args={[0.32, 0.012, 10, 64]} /></mesh><mesh ref={(m) => { bl.current[i] = m }} position={[X(i), 0.045, 0.5]} material={e.b} raycast={ekki}><cylinderGeometry args={[0.29, 0.295, 0.022, 56]} /></mesh><mesh ref={(m) => { d.current[i] = m }} material={e.b} raycast={ekki}><latheGeometry args={[DROPI, 36]} /></mesh></group>)}
  </group><Merki position={[0, -1.85, 0]} texti="Blóðdropar á pappír" flokkur="fremst" /></Svid>
}
/** Efni sem berst upp í heilann frá skjaldkirtli eða lifur. v = 1: T4 of lítið og svo gefið. 2: fenýlalanín safnast upp. 3: joð verður að T4. */
function TilHeilans({ v }: { v: number }) {
  const T = useTimi(v), sima = useSima(), n = 60
  /** 0 til 1: hve langt lausnin er komin í lotunni. */
  const laus = () => mjukt(THREE.MathUtils.clamp((T.current % 11 - 4) / 2.2, 0, 1)) * (T.current % 11 > 10.4 ? 1 - (T.current % 11 - 10.4) / 0.6 : 1)
  const joni = useMemo(() => new THREE.Color(GULT), []), hor = useMemo(() => new THREE.Color(BLAR), []), litur = v === 2 ? FEN : BLAR, texti = useRef<THREE.Group>(null), texti2 = useRef<THREE.Group>(null)
  useFrame(() => { const l = laus() > 0.5; if (texti.current) texti.current.visible = !l; if (texti2.current) texti2.current.visible = l })
  return <Svid y={0.15}><group scale={sima ? 1.3 : 1}>
    <Malheili p={[0, 1.05, 0]} s={1.95} snun={[0.05, -1.1, 0]} stadir={{}} ljos={v === 2 ? { framheili: [FEN, 0.2] } : { framheili: [BLAR, 0.3] }} />
    {v === 2 ? <Liffaeri skra="lifur" net="heil" a="#a8584a" b="#6a2c28" p={[0, -1.75, 0]} s={0.42} /> : <Skjaldkirtill />}
    <Agnir n={n} litur={v === 3 ? '#fff' : litur} ljos={0.35} lita={v === 3 ? (i, c) => { const u = (T.current * 0.2 + slembi(i, 1)) % 1; c.copy(u < 0.42 ? joni : hor) } : undefined} f={(i, t, o) => {
      const u = (t * 0.2 + slembi(i, 1)) % 1, r = slembi(i, 2), l = laus(), til = v === 1 ? (r < 0.08 + 0.92 * l ? 1 : 0) : v === 2 ? (r < 1 - 0.85 * l ? 1 : 0) : 1; if (!til) return false
      const a = i * 2.4 + t * 0.4
      if (v === 3 && u < 0.42) { const q = u / 0.42; o.position.set(-3 + 3 * q + 0.1 * Math.sin(a), -2.3 + 0.75 * q + 0.35 * (slembi(i, 5) - 0.5) * (1 - q * 0.5), 0.35 + 0.15 * Math.cos(a)); o.scale.setScalar(0.055 * Math.min(1, q * 6)); return }
      const q = v === 3 ? (u - 0.42) / 0.58 : u, br = 0.12 + (q > 0.6 ? (q - 0.6) * 1.9 : 0); o.position.set(br * Math.cos(a), -1.45 + 3.1 * q, 0.3 + br * 0.6 * Math.sin(a)); o.scale.setScalar((v === 2 ? 0.075 : 0.065) * Math.min(1, q * 8, (1 - q) * 8))
    }}>{v === 2 ? <dodecahedronGeometry args={[1, 1]} /> : <sphereGeometry args={[1, 22, 16]} />}</Agnir>
    {v === 3 ? <><Merki position={[-1.9, -2.75, 0]} texti="Joð" flokkur="fremst" /><Merki position={[0.9, -0.6, 0]} texti="T4" flokkur="fremst" /></> : <><group ref={texti}><Merki position={[0, -2.75, 0]} texti={v === 1 ? 'Of lítið T4' : 'Fenýlalanín safnast upp'} flokkur="fremst" /></group><group ref={texti2}><Merki position={[0, -2.75, 0]} texti={v === 1 ? 'T4 gefið' : 'Sérstakt mataræði'} flokkur="fremst" /></group></>}
  </group></Svid>
}
/** Skjaldkirtill framan á barka, tvö blöð og brú á milli. */
function Skjaldkirtill() {
  const e = useMemo(() => ({ k: new THREE.MeshPhysicalMaterial({ color: '#b04a44', roughness: 0.5, clearcoat: 0.5 }), b: matt('#d8c4b4', 0.6) }), [])
  return <group position={[0, -1.75, 0]} scale={0.95}>
    <mesh material={e.b} raycast={ekki}><cylinderGeometry args={[0.24, 0.24, 1.5, 48]} /></mesh>{[-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].map((y) => <mesh key={y} material={e.b} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[0.24, 0.05, 16, 56]} /></mesh>)}
    {[-1, 1].map((h) => <mesh key={h} material={e.k} position={[h * 0.34, 0.08, 0.14]} rotation={[0, 0, h * -0.16]} scale={[0.21, 0.5, 0.2]} raycast={ekki}><sphereGeometry args={[1, 48, 36]} /></mesh>)}<mesh material={e.k} position={[0, -0.14, 0.29]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.7]} raycast={ekki}><capsuleGeometry args={[0.1, 0.4, 12, 28]} /></mesh>
  </group>
}
/** v = 0: blóðprufan. 1: T4. 2: PKU. 3: joð. */
export const Skimunin = ({ v }: Senueigindi) => v === 0 ? <Spjald /> : <TilHeilans key={v} v={v} />

/* ---------- Heilsan ---------- */
/** Spjald skyggir á verkinn og færist svo frá. */
function Falid() {
  const T = useTimi(0), sima = useSima(), g = useRef<THREE.Group>(null), e = useMemo(() => ({ s: new THREE.MeshPhysicalMaterial({ color: '#7d9cc8', roughness: 0.5, clearcoat: 0.4 }), v: new THREE.MeshPhysicalMaterial({ color: '#ff5a48', emissive: '#ff5a48', emissiveIntensity: 0.6, roughness: 0.4 }) }), []), m = useRef<THREE.Mesh>(null), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null)
  useFrame(() => { const t = T.current % 9, u = mjukt(THREE.MathUtils.clamp((t - 3) / 1.3, 0, 1)) * (1 - mjukt(THREE.MathUtils.clamp((t - 8) / 0.8, 0, 1))); g.current?.position.set(1.75 * u, 0.03 - 0.25 * u, 0.75); if (g.current) g.current.rotation.y = -0.45 * u; m.current?.scale.setScalar(0.85 + 0.22 * Math.sin(T.current * 5)); if (a.current) a.current.visible = u < 0.5; if (b.current) b.current.visible = u >= 0.5 })
  return <Svid y={0.2}><group scale={sima ? 0.86 : 1}>
    <Barn fullord s={2.2} p={[0, -2.1, 0]} bolur="#5a7a98" stelling={(t) => ({ hofud: 0.16 + 0.05 * Math.sin(t * 1.4), armarF: 0.12 })} />
    <mesh ref={m} position={[0.05, 0.02, 0.42]} material={e.v} raycast={ekki}><sphereGeometry args={[0.13, 32, 24]} /></mesh>
    <group ref={g}><RoundedBox args={[1.35, 0.95, 0.09]} radius={0.045} smoothness={4} material={e.s} raycast={ekki} />{[0.2, 0, -0.2].map((y, i) => <RoundedBox key={y} args={[[0.95, 0.8, 0.6][i], 0.07, 0.03]} radius={0.012} position={[0, y, 0.055]} raycast={ekki}><meshPhysicalMaterial color="#dfe8f4" roughness={0.6} /></RoundedBox>)}</group>
    <group ref={a}><Merki position={[0, -2.55, 0]} texti="„Það er bara þroskahömlunin“" flokkur="fremst" /></group><group ref={b}><Merki position={[0, -2.55, 0]} texti="Verkurinn finnst" flokkur="fremst" /></group>
  </group></Svid>
}
/** v = 0: flogaveiki hjá 2 af 10. 1: geðröskun hjá 3 af 10. 2: falin einkenni. */
export const Heilsan = ({ v }: Senueigindi) => v === 2 ? <Falid /> : <Tiu merkt={v ? [1, 5, 8] : [3, 6]} litur={v ? BLEIKT : GULT} vaxin={2} />
