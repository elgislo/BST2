import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gull, useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { litningsnet, useSima } from '../Litningar'

type P3 = [number, number, number]
const S = THREE.MathUtils.smoothstep

/* ---------- Búturinn ---------- */
const H22 = 51 * 0.0053, K22 = 13.5, EFRI = H22 / 2 - 0.36 * H22, NEDRI = EFRI - 0.06 * H22
/** Sneið úr litningi 22 á milli tveggja hæða. */
function sneid(a: number, b: number) {
  const g = litningsnet(22), p = g.attributes.position, ix = g.index!, ut: number[] = []
  for (let i = 0; i < ix.count; i += 3) { const v = [0, 1, 2].map((q) => ix.getX(i + q)), y = Math.max(...v.map((q) => p.getY(q))); if (y >= a && y < b) ut.push(...v) }
  g.setIndex(ut); return g
}
/** Parið af litningi 22 í réttum hlutföllum. Þegar v = 1 dettur 22q11.2 úr öðrum. */
export function Buturinn({ v }: Senueigindi) {
  const sima = useSima(), t = useTimi(v), k = useMjukt(v, 1.3), G = useMemo(() => [sneid(EFRI, 1), sneid(NEDRI, EFRI), sneid(-1, NEDRI)], []), but = useRef<THREE.Group>(null), nedri = useRef<THREE.Mesh>(null), hopur = useRef<THREE.Group>(null), yb = ((EFRI + NEDRI) / 2) * K22
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6fb8a8', vertexColors: true, roughness: 0.6, clearcoat: 0.3, envMapIntensity: 0.35, side: THREE.DoubleSide }), []), gult = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffb84a', emissive: '#ffb84a', emissiveIntensity: 0.25, roughness: 0.6, side: THREE.DoubleSide }), [])
  useFrame(({ clock }) => {
    const ut = k.current, saman = v ? S(t.current, 1.4, 2.6) : 0
    if (but.current) { but.current.position.set(ut * 1.75, ut * 0.35 + 0.06 * Math.sin(clock.elapsedTime * 1.4) * ut, 0.35 * ut); but.current.rotation.z = -0.25 * ut }
    if (nedri.current) nedri.current.position.y = saman * 0.06 * H22 * K22
    if (hopur.current) hopur.current.rotation.y = 0.2 * Math.sin(clock.elapsedTime * 0.5)
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98}><group ref={hopur}>
    {G.map((g, i) => <mesh key={i} geometry={g} material={i === 1 ? gult : e} position={[-1.7, 0, 0]} scale={K22} raycast={() => null} />)}
    <group position={[0.7, 0, 0]}><mesh geometry={G[0]} material={e} scale={K22} raycast={() => null} /><mesh ref={nedri} geometry={G[2]} material={e} scale={K22} raycast={() => null} />
      <group ref={but}><mesh geometry={G[1]} material={gult} scale={K22} raycast={() => null} />
        <Agnir n={46} litur="#ffe2a0" ljos={0.4} r={0.04} f={(i, q, o) => { const s = k.current; if (s < 0.3) return false; const h = i * 2.4 + q * 0.4, R = 0.95 + 0.16 * Math.sin(q + i); o.position.set(Math.cos(h) * R, yb + (slembi(i, 2) - 0.5) * 0.7, Math.sin(h) * R); o.scale.setScalar((s - 0.3) * 1.4) }} />
        {v === 1 && <Merki position={[0.2, yb - 0.85, 0]} texti="46 próteingen" flokkur="fremst" />}</group></group>
  </group>
    <Merki position={[-1.7, 2.2, 0]} texti="Litningur 22" flokkur="daufur" />{v === 0 && <Merki position={[-0.45, yb, 0.9]} texti="22q11.2" flokkur="fremst" />}<Merki position={[0.7, -2.2, 0]} texti={v ? 'Bútinn vantar' : 'Heill'} flokkur="daufur" />
  </group>
}

/* ---------- Víxlin ---------- */
/** Bútar litningsþráðar: upphaf, endi, litur. Gulu kaflarnir eru nær eins. */
const BUT: [number, number, string][] = [[-3.1, -1.6, '#8a7a9a'], [-1.6, -1.05, '#ffb84a'], [-1.05, 1.05, '#5fb8ff'], [1.05, 1.6, '#ffb84a'], [1.6, 3.1, '#8a7a9a']]
/** Tveir þræðir mætast og skiptast á bútum. v = 1: fremri kaflinn parast við þann aftari og miðjan tapast. */
export function Vixl({ v }: Senueigindi) {
  const sima = useSima(), t = useTimi(v), rs = useRef<(THREE.Mesh | null)[]>([]), X = useRef<THREE.Mesh>(null)
  useFrame(() => {
    const q = t.current % 9, a = S(q, 0.6, 2.2), b = S(q, 3, 4.8), hl = v * 1.325 * a, inn = 1.15 - 0.85 * a
    rs.current.forEach((m, i) => {
      if (!m) return; const r = i < 5 ? 0 : 1, j = i % 5, h = r ? -1 : 1, e = m.material as THREE.MeshPhysicalMaterial, x = (BUT[j][0] + BUT[j][1]) / 2 + h * hl
      if (v) {
        // Efri þráðurinn að gula kaflanum og sá neðri eftir gula kaflann verða að einum
        const eftir = (r === 0 && j <= 1) || (r === 1 && j === 4)
        m.position.set(x, h * (eftir ? inn * (1 - b) : inn + 1.1 * b), 0); e.opacity = eftir ? 1 : 1 - 0.85 * b
      } else { const skipt = j >= 3; m.position.set(x, h * (skipt ? inn - (inn + 0.8) * b : inn + (0.8 - inn) * b), skipt ? 0.45 * h * Math.sin(b * Math.PI) : 0); e.opacity = 1 }
      e.depthWrite = e.opacity > 0.5; e.emissiveIntensity = j === 1 || j === 3 ? 0.1 + 0.35 * a * (1 - b) : 0.08
    })
    if (X.current) { const s = S(q, 2.2, 2.7) * (1 - S(q, 3.2, 3.9)); X.current.visible = s > 0.02; X.current.scale.setScalar(Math.max(0.01, s)); X.current.position.x = v ? 0 : 1.325 }
  })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.4 : 0.86}>
    {[0, 1].flatMap((r) => BUT.map(([a, b, c], j) => <mesh key={`${r}${j}`} ref={(m) => { rs.current[r * 5 + j] = m }} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.2, Math.max(0.03, b - a - 0.38), 10, 28]} /><meshPhysicalMaterial color={r && c === '#8a7a9a' ? '#b08a70' : c} emissive={c} emissiveIntensity={0.08} transparent roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>))}
    <mesh ref={X} raycast={() => null}><torusGeometry args={[0.72, 0.03, 10, 64]} /><meshBasicMaterial color="#ffffff" /></mesh>
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Genin á milli detta út' : 'Öll genin eru enn með'} flokkur="fremst" />
  </group>
}

/* ---------- Kokpokarnir ---------- */
/** Leiðir: hóstarkirtill úr þriðja poka, neðri og efri kalkkirtlar. Spegilmynd hinum megin. */
const FERD: { l: P3[]; r: number; c: string }[] = [{ l: [[0.75, 0.35, 0.1], [0.85, -0.4, 0.35], [0.55, -1.3, 0.55], [0.36, -1.95, 0.6]], r: 0.46, c: '#ffb84a' }, { l: [[0.75, 0.5, 0.05], [0.95, 0, 0.2], [0.75, -0.75, 0.2]], r: 0.15, c: '#7ad88a' }, { l: [[0.72, -0.3, 0.05], [0.85, -0.35, 0.2], [0.72, -0.3, 0.2]], r: 0.15, c: '#7ad88a' }]
const POKY = [1.75, 1.1, 0.42, -0.28], POKC = ['#a8788a', '#a8788a', '#ffb84a', '#7ad88a']
export function Kokpokar({ v }: Senueigindi) {
  const sima = useSima(), t = useTimi(v), k = useMjukt(v ? 0.36 : 1, 1.5), L = useMemo(() => FERD.map((f) => new THREE.CatmullRomCurve3(f.l.map((p) => new THREE.Vector3(...p)))), [])
  const kok = useMemo(() => new THREE.LatheGeometry(new THREE.CatmullRomCurve3([[0, 2.4], [0.4, 2.3], [0.62, 1.8], [0.58, 0.7], [0.44, -0.5], [0.3, -1.3], [0.27, -2.6]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(70).map((q) => new THREE.Vector2(Math.max(0.0001, q.x), q.y)), 56), [])
  const u = () => S(t.current % 9, 0.8, 5.5)
  return <group position={sima ? [0.1, 0.98, 0] : [1.05, 0.15, 0]} scale={sima ? 0.47 : 1}>
    <mesh geometry={kok} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#e8a0a8" transparent opacity={0.3} roughness={0.5} depthWrite={false} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh>
    {/* Fjórir pokar hvorum megin */}
    <Agnir n={8} litur="#fff" lita={(i, c) => { c.set(POKC[i >> 1]) }} f={(i, _t, o) => { const h = i % 2 ? 1 : -1, s = i >> 1 < 2 ? 1 : 1 - 0.55 * u(); o.position.set(h * 0.62, POKY[i >> 1], 0); o.scale.set(0.3 * s, 0.2 * s, 0.24 * s) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={6} litur="#fff" ljos={0.12} lita={(i, c) => { c.set(FERD[i >> 1].c) }} f={(i, q, o) => { const f = FERD[i >> 1], h = i % 2 ? 1 : -1, p = u(); L[i >> 1].getPointAt(p, o.position); o.position.x *= h; const s = f.r * (0.4 + 0.6 * p) * (1 - (1 - k.current) * p) * (1 + 0.03 * Math.sin(q * 2 + i)); o.scale.set(s * (i < 2 ? 0.8 : 1), s * (i < 2 ? 1.35 : 1), s * 0.7) }}><sphereGeometry args={[1, 36, 26]} /></Agnir>
    {POKY.map((y, n) => <Merki key={n} position={[-1, y, 0]} hlid={sima ? 0 : -8} texti={`${n + 1}.`} flokkur="daufur" />)}
    <Merki position={[0, 2.65, 0]} texti="Kok" flokkur="daufur" /><Merki key={v} position={[1.05, -2.05, 0.6]} hlid={sima ? 0 : 14} texti={v ? 'Lítill hóstarkirtill' : 'Hóstarkirtill'} flokkur="fremst" /><Merki position={[1.1, -0.5, 0.3]} hlid={sima ? 0 : 14} texti="Kalkkirtlar" flokkur="daufur" />
  </group>
}

/* ---------- Hjartað ---------- */
const lina = (p: number[][]) => new THREE.Shape(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(110).map((q) => new THREE.Vector2(q.x, q.y)))
const UTAN = [[-1.95, 0.75], [-1.2, 1.05], [0, 0.98], [1.2, 1.05], [1.95, 0.7], [1.9, -0.6], [1.15, -1.8], [0.3, -2.5], [-0.6, -2.05], [-1.7, -0.8]]
/** Sleglarnir tveir. Í Fallot er veggur hægri slegils þykkari. Hægri hlið hjartans er vinstra megin. */
const HAEGRI = [[[-1.65, 0.6], [-0.95, 0.75], [-0.28, 0.65], [-0.26, -0.6], [-0.42, -1.5], [-0.85, -1.4], [-1.45, -0.55]], [[-1.25, 0.6], [-0.85, 0.68], [-0.28, 0.62], [-0.26, -0.45], [-0.4, -1.1], [-0.68, -1.05], [-1.08, -0.4]]], VINSTRI = [[0.28, 0.65], [0.95, 0.75], [1.45, 0.6], [1.4, -0.45], [0.85, -1.4], [0.36, -1.9], [0.26, -0.6]]
/** Leiðir: til lungna, út um ósæð, og úr hægri slegli yfir opið í ósæðina. */
const BLOD: P3[][] = [[[-2.9, 0.7, 0.3], [-1.6, 0.45, 0.3], [-0.95, -0.25, 0.3], [-0.6, -0.75, 0.35], [-0.6, 0.1, 0.4], [-0.72, 1.1, 0.35], [-0.95, 2, 0.3], [-1.9, 2.55, 0.2]], [[2.9, 0.7, 0.3], [1.6, 0.45, 0.3], [0.95, -0.4, 0.3], [0.55, -1, 0.35], [0.45, 0.1, 0.4], [0.2, 1.1, 0.35], [0.35, 2.1, 0.3], [1.1, 2.75, 0.2], [1.8, 2.2, 0.1]], [[-2.9, 0.7, 0.3], [-1.6, 0.45, 0.3], [-0.95, -0.2, 0.3], [-0.55, -0.35, 0.35], [-0.2, 0.3, 0.4], [0.1, 1.1, 0.35], [0.35, 2.1, 0.3], [1.1, 2.75, 0.2], [1.8, 2.2, 0.1]]]
export function Hjartad({ v }: Senueigindi) {
  const sima = useSima(), f = useMjukt(v === 1 ? 1 : 0, 1.8), bot = useMjukt(v === 2 ? 1 : 0, 1.6), slag = useRef<THREE.Group>(null), lunga = useRef<THREE.Group>(null), op = useRef<THREE.Mesh>(null), botin = useRef<THREE.Mesh>(null), osaed = useRef<THREE.Mesh>(null), bla = useMemo(() => new THREE.Color('#5f7cf0'), []), raud = useMemo(() => new THREE.Color('#ff5a4a'), [])
  const N = useMemo(() => {
    const st = { depth: 0.8, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 60 }
    const vegg = (h: number[][]) => { const u = lina(UTAN); u.holes.push(new THREE.Path(lina(h).getPoints()), new THREE.Path(lina(VINSTRI).getPoints())); return new THREE.ExtrudeGeometry(u, st) }
    const pipa = (p: P3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 60, r, 28)
    return { vegg: HAEGRI.map(vegg), bak: new THREE.ExtrudeGeometry(lina(UTAN), { ...st, depth: 0.1 }), lungu: pipa([[0, 0, 0], [0, 0.55, 0.02], [-0.25, 1.2, 0], [-1.25, 1.75, -0.1]], 0.33), osaed: pipa([[0, 0, 0], [0.02, 0.7, 0], [0.2, 1.35, 0], [0.9, 1.95, -0.1], [1.6, 1.5, -0.2]], 0.36), leid: BLOD.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')) }
  }, [])
  const taktur = (t: number) => Math.max(0, Math.sin(((t * 0.95) % 1) * Math.PI * 2)) ** 2
  useFrame(({ clock }) => {
    if (slag.current) slag.current.scale.setScalar(1 - 0.025 * taktur(clock.elapsedTime))
    if (lunga.current) lunga.current.scale.set(1 - 0.5 * f.current, 1, 1 - 0.5 * f.current)
    if (osaed.current) osaed.current.position.x = 0.3 - 0.28 * f.current
    if (op.current) { op.current.visible = f.current > 0.03; op.current.scale.set(0.34, Math.max(0.01, 0.42 * f.current), 0.46) }
    if (botin.current) { botin.current.visible = bot.current > 0.03; botin.current.scale.set(0.3, Math.max(0.01, 0.42 * bot.current), 0.46) }
  })
  return <group position={sima ? [0.1, 0.92, 0] : [1.05, -0.1, 0]} scale={sima ? 0.47 : 0.93} rotation={[0.05, -0.1, 0]}><group ref={slag}>
    <mesh geometry={N.bak} position={[0, 0, -0.62]} raycast={() => null}><meshPhysicalMaterial color="#5a2230" roughness={0.75} /></mesh>
    <mesh geometry={N.vegg[v ? 1 : 0]} position={[0, 0, -0.5]} raycast={() => null}><meshPhysicalMaterial color="#b0485a" roughness={0.55} clearcoat={0.3} envMapIntensity={0.35} /></mesh>
    <mesh ref={op} position={[0, 0.25, 0]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color="#2a0d18" roughness={0.85} /></mesh>
    <mesh ref={botin} position={[0, 0.25, 0]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color="#9ac8b0" roughness={0.75} envMapIntensity={0.3} /></mesh>
    <group ref={lunga} position={[-0.72, 0.85, 0.2]}><mesh geometry={N.lungu} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#6f8cf0" transparent opacity={0.42} roughness={0.45} depthWrite={false} side={THREE.DoubleSide} envMapIntensity={0.4} /></mesh></group>
    <mesh ref={osaed} geometry={N.osaed} position={[0.3, 0.85, 0.1]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#ff6a5a" transparent opacity={0.4} roughness={0.45} depthWrite={false} side={THREE.DoubleSide} envMapIntensity={0.4} /></mesh>
    <Agnir n={150} litur="#fff" lita={(i, c) => { c.copy(i % 3 === 1 ? raud : bla) }} r={0.082} f={(i, t, o) => { const l = i % 3; if (l === 2 ? slembi(i, 5) > f.current * 0.98 : l === 0 && slembi(i, 5) < f.current * 0.68) return false; const u = (slembi(i, 6) + t * 0.13 + 0.012 * taktur(t)) % 1, th = l === 0 && u > 0.6 ? 1 - 0.6 * f.current : 1; N.leid[l].getPointAt(u, o.position); o.position.x += (slembi(i, 7) - 0.5) * 0.32 * th; o.position.y += (slembi(i, 8) - 0.5) * 0.26 * th; o.position.z += (slembi(i, 9) - 0.5) * 0.12; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Merki position={[-1.75, 2.85, 0.2]} texti="Til lungna" flokkur="daufur" /><Merki position={[1.5, 3.1, 0.2]} texti="Ósæð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0.4]} texti={['Tvær aðskildar leiðir', 'Blátt blóð fer í ósæðina', 'Bót lokar opinu'][v]} flokkur="fremst" />
  </group></group>
}

/* ---------- T-frumurnar ---------- */
const KUL = gull(46), MT = [1, 0.32, 0]
/** Óþroskaðar frumur koma frá vinstri inn í hóstarkirtil og fara út til hægri sem T-frumur. */
export function Tfrumur({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(MT[v], 1.5)
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98}>
    <Agnir n={92} litur="#d89a6a" ljos={0.05} f={(i, t, o) => { if (k.current < 0.03) return false; const h = i < 46 ? -1 : 1, p = KUL[i % 46], s = (0.45 + 0.55 * k.current) * Math.min(1, k.current * 5); o.position.set(h * 0.52 + p.x * 0.55, p.y * 1.35, p.z * 0.42 - 0.35).multiplyScalar(s); o.scale.setScalar(s * (0.24 + 0.05 * slembi(i, 2)) * (1 + 0.015 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
    <Agnir n={70} litur="#b8a8c8" ljos={0.05} r={0.1} f={(i, t, o) => { if (i / 70 > 0.2 + 0.8 * k.current) return false; const u = (slembi(i, 3) + t * 0.09) % 1; o.position.set(-3.9 + u * 3.7, (slembi(i, 4) - 0.5) * 2 * (1 - 0.6 * u) + 0.12 * Math.sin(t * 2 + i), 0.45); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    <Agnir n={70} litur="#5fb8ff" ljos={0.2} r={0.13} f={(i, t, o) => { if ((i + 0.5) / 70 > k.current) return false; const u = (slembi(i, 5) + t * 0.09) % 1; o.position.set(0.2 + u * 3.6, (slembi(i, 6) - 0.5) * 2.6 * (0.3 + 0.7 * u) + 0.12 * Math.sin(t * 2 + i), 0.45); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 9)) }} />
    {v === 2 && <mesh position={[0, 0, -0.35]} scale={[1, 1.35, 0.5]} raycast={() => null}><sphereGeometry args={[1.05, 48, 36]} /><meshBasicMaterial color="#d89a6a" transparent opacity={0.1} depthWrite={false} /></mesh>}
    <Merki position={[-2.9, 1.75, 0]} texti="Úr mergnum" flokkur="daufur" /><Merki key={v} position={[0, -2.15, 0]} texti={['Hóstarkirtill', 'Lítill hóstarkirtill', 'Enginn hóstarkirtill'][v]} flokkur="fremst" /><Merki key={`t${v}`} position={[2.9, 1.75, 0]} texti={['Margar T-frumur', 'Fáar T-frumur', 'Engar T-frumur'][v]} flokkur="daufur" />
  </group>
}

/* ---------- Kalkið ---------- */
/** Kalkkirtlar efst, bein til vinstri, blóðæð í miðju og vöðvi neðst. */
export function Kalkid({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v ? 0.2 : 1, 1.5), vodvi = useRef<THREE.Group>(null), kippur = (t: number) => (1 - k.current) * (Math.sin(t * 2.1) > 0.1 ? 0.6 + 0.4 * Math.sin(t * 38) : 0)
  const bein = useMemo(() => new THREE.LatheGeometry(new THREE.CatmullRomCurve3([[0.0001, -1.1], [0.42, -1], [0.4, -0.7], [0.2, -0.4], [0.18, 0.4], [0.4, 0.7], [0.42, 1], [0.0001, 1.1]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(70).map((q) => new THREE.Vector2(Math.max(0.0001, q.x), q.y)), 40), [])
  useFrame(({ clock }) => { const s = kippur(clock.elapsedTime); if (vodvi.current) vodvi.current.scale.set(1 - 0.16 * s, 1 + 0.22 * s, 1 + 0.22 * s) })
  return <group position={sima ? [0.1, 0.98, 0] : [1.05, 0.15, 0]} scale={sima ? 0.46 : 0.98}>
    {[[-0.24, 2.2], [0.24, 2.2], [-0.22, 1.75], [0.22, 1.75]].map(([x, y], i) => <mesh key={i} position={[x - 1.2, y, 0]} scale={v ? 0.55 : 1} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /><meshPhysicalMaterial color="#6ab87a" roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>)}
    <mesh geometry={bein} position={[-3, 0.3, 0]} rotation={[0, 0, 0.25]} raycast={() => null}><meshPhysicalMaterial color="#b8ab90" roughness={0.75} envMapIntensity={0.25} /></mesh>
    <Agnir n={36} litur="#7ad88a" ljos={0.3} r={0.065} f={(i, t, o) => { if ((i + 0.5) / 36 > k.current) return false; const u = (slembi(i, 1) + t * 0.2) % 1; o.position.set(-1.45 - 1.4 * u + (slembi(i, 2) - 0.5) * 0.25, 1.7 - 1.1 * u * u + (slembi(i, 3) - 0.5) * 0.25, 0.2); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={36} litur="#f0ead8" ljos={0.12} r={0.06} f={(i, t, o) => { if ((i + 0.5) / 36 > k.current) return false; const u = (slembi(i, 4) + t * 0.2) % 1; o.position.set(-2.7 + 1.2 * u, 0.1 - 0.1 * u + (slembi(i, 5) - 0.5) * 0.5, 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <mesh position={[0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.62, 0.62, 4.9, 56, 1, true]} /><meshPhysicalMaterial color="#e06a6a" transparent opacity={0.22} roughness={0.4} side={THREE.DoubleSide} depthWrite={false} envMapIntensity={0.3} /></mesh>
    <Agnir n={110} litur="#f0ead8" ljos={0.12} r={0.06} f={(i, t, o) => { if ((i + 0.5) / 110 > 0.4 + 0.6 * k.current) return false; const u = (slembi(i, 6) + t * 0.07) % 1, r = Math.sqrt(slembi(i, 7)) * 0.5, h = i * 2.4; o.position.set(-1.65 + u * 4.8, Math.cos(h) * r, Math.sin(h) * r); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <group position={[0.75, -1.75, 0]}><group ref={vodvi}>{Array.from({ length: 13 }, (_, i) => { const r = i ? (i < 5 ? 0.24 : 0.46) : 0, h = i < 5 ? (i * Math.PI) / 2 : ((i - 5) * Math.PI) / 4; return <mesh key={i} position={[0, Math.cos(h) * r, Math.sin(h) * r]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.125, 3.3, 8, 18]} /><meshPhysicalMaterial color={i % 2 ? '#b04a52' : '#a04048'} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} /></mesh> })}</group></group>
    <Agnir n={26} litur="#ffe066" ljos={0.7} r={0.05} f={(i, t, o) => { const s = kippur(t); if (s < 0.05) return false; o.position.set(-1 + 3.5 * slembi(i + Math.floor(t * 9), 8), -1.75 + (slembi(i, 9) - 0.5) * 1.1, 0.62); o.scale.setScalar(s) }} />
    <Merki position={[-0.6, 2.3, 0]} hlid={sima ? 0 : 14} texti="Kalkkirtlar" flokkur="daufur" /><Merki position={[-3.1, -1.25, 0]} texti="Bein" flokkur="daufur" /><Merki key={`k${v}`} position={[1.9, 0.95, 0]} texti={v ? 'Lítið kalk í blóði' : 'Nóg kalk í blóði'} flokkur="daufur" /><Merki key={v} position={[0.75, -2.7, 0.4]} texti={v ? 'Vöðvinn kippist til' : 'Vöðvinn er rór'} flokkur="fremst" />
  </group>
}

export const Margir = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[70, 25, 10][v]} lit={['#ff8a7a', '#ffc45a', '#7ad8b0'][v]} />
