import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { litningsnet } from '../Litningar'
import { Mott, Rammi, S } from '../Rammi'

/* ---------- Litningur 5 í réttum hlutföllum ---------- */
const SK = 0.0053, H5 = 182 * SK, ST = 4.7, BLATT = '#6a94c8', GULT = '#ffb84a', BLEIKT = '#f07aa0'
/** Hæð á litningnum, mæld í milljónum basapara frá enda stutta armsins. */
const haed = (mb: number) => H5 / 2 - mb * SK
function sneid(nr: number, a: number, b: number) {
  const g = litningsnet(nr), p = g.attributes.position, ix = g.index!, ut: number[] = []
  for (let i = 0; i < ix.count; i += 3) { const v = [0, 1, 2].map((q) => ix.getX(i + q)), y = Math.max(...v.map((q) => p.getY(q))); if (y >= a && y < b) ut.push(...v) }
  g.setIndex(ut); return g
}
const Efni = ({ c, l = 0 }: { c: string; l?: number }) => <meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={l} vertexColors roughness={0.55} clearcoat={0.3} envMapIntensity={0.35} side={THREE.DoubleSide} />
/** Lok sem lokar litningnum þar sem hann brotnaði. */
const Lok = ({ mb, c }: { mb: number; c: string }) => <mesh position={[0, haed(mb), 0]} scale={[1, 0.55, 1]} raycast={() => null}><sphereGeometry args={[0.086, 24, 16]} /><Mott c={c} /></mesh>

/** v: 0 heill, 1 lítill bútur, 2 stór bútur. */
export function Buturinn({ v }: Senueigindi) {
  const G = useMemo(() => [sneid(5, haed(8), 9), sneid(5, haed(38), haed(8)), sneid(5, -9, haed(38))], []), k1 = useMjukt(v > 0 ? 1 : 0, 1.3), k2 = useMjukt(v > 1 ? 1 : 0, 1.3), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime, sv = 0.02 * Math.sin(t * 1.4); a.current?.position.set(0.32 * k1.current, 0.06 * k1.current + sv * k1.current, 0); b.current?.position.set(0.3 * k2.current, 0.04 * k2.current + sv * k2.current, 0); if (hop.current) hop.current.rotation.y = 0.2 * Math.sin(t * 0.5) })
  return <Rammi y={0.3} snu={[0.05, -0.1, 0]}><group ref={hop}>
    <group position={[-1.5, 0, 0]} scale={ST}>{G.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Efni c={i === 2 ? BLATT : i ? '#e09a50' : GULT} l={i < 2 ? 0.12 : 0} /></mesh>)}</group>
    <group position={[0.7, 0, 0]} scale={ST}><mesh geometry={G[2]} raycast={() => null}><Efni c={BLATT} /></mesh>{v > 0 && <Lok mb={v > 1 ? 38 : 8} c={v > 1 ? BLATT : '#e09a50'} />}
      <group ref={b}><mesh geometry={G[1]} raycast={() => null}><Efni c="#e09a50" l={0.12} /></mesh></group><group ref={a}><mesh geometry={G[0]} raycast={() => null}><Efni c={GULT} l={0.2} /></mesh></group></group>
  </group>
    <Merki position={[-1.5, -2.45, 0]} texti="Litningur 5" flokkur="daufur" /><Merki position={[0.7, -2.45, 0]} texti={v ? 'Bút vantar' : 'Heill'} flokkur="daufur" />
    <Merki key={v} position={[0, -3, 0]} texti={['Stutti armurinn er efst', 'Lítill bútur af endanum', 'Stærstur hluti stutta armsins'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Svæðin tvö ---------- */
export function Svaedin({ v }: Senueigindi) {
  const G = useMemo(() => [sneid(5, haed(9.8), 9), sneid(5, haed(15), haed(9.8)), sneid(5, -9, haed(15))], []), l = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; l.current.forEach((e, i) => { if (e) e.emissiveIntensity = i === v ? 0.45 + 0.2 * Math.sin(t * 3) : 0 }); if (hop.current) hop.current.rotation.y = 0.3 * Math.sin(t * 0.5) })
  const c = [GULT, BLEIKT]
  return <Rammi y={0.3} snu={[0.05, -0.1, 0]}>
    {/* Aðeins efri hluti litningsins sést, nær en áður */}
    <group ref={hop} position={[0, -3.1, 0]} scale={11}>{[0, 1].map((i) => <mesh key={i} geometry={G[i]} raycast={() => null}><meshPhysicalMaterial ref={(e) => { l.current[i] = e }} color={v === i ? c[i] : '#6a6078'} emissive={c[i]} emissiveIntensity={0} vertexColors roughness={0.5} side={THREE.DoubleSide} /></mesh>)}<Halfur g={G[2]} /></group>
    <Merki position={[1.6, haed(4.9) * 11 - 3.1, 0]} texti="5p15.3" flokkur={v ? 'daufur' : 'fremst'} /><Merki position={[-1.7, haed(12.4) * 11 - 3.1, 0]} texti="5p15.2" flokkur={v ? 'fremst' : 'daufur'} />
    <Merki key={v} position={[0, -2.8, 0.8]} texti={v ? 'Andlitið, höfuðið og þroskinn' : 'Gráturinn'} flokkur="fremst" />
  </Rammi>
}
/** Litningurinn niður fyrir þráðhaftið, dofnar þar fyrir neðan. */
function Halfur({ g }: { g: THREE.BufferGeometry }) {
  const n = useMemo(() => { const p = g.attributes.position, ix = g.index!, ut: number[] = []; for (let i = 0; i < ix.count; i += 3) { const v = [0, 1, 2].map((q) => ix.getX(i + q)); if (Math.min(...v.map((q) => p.getY(q))) > 0.04) ut.push(...v) } const h = g.clone(); h.setIndex(ut); return h }, [g])
  return <mesh geometry={n} raycast={() => null}><Efni c={BLATT} /></mesh>
}

/* ---------- Barkakýlið og hljóðið ---------- */
const BRJOSK = ['skjoldur', 'hringur', 'konnur', 'lok', 'malbein', 'barki']
export function Graturinn({ v }: Senueigindi) {
  const b = useNet('barkakyli'), k = useMjukt(v, 1.3), kyl = useRef<THREE.Group>(null), T = useRef(0)
  useFrame(({ clock }, dt) => { T.current += Math.min(dt, 0.05); if (kyl.current) { const s = 0.27 - 0.06 * k.current; kyl.current.scale.set(s * (1 - 0.2 * k.current), s, s); kyl.current.rotation.y = 0.45 * Math.sin(clock.elapsedTime * 0.5) } })
  const N = 420, B = 6.2, bylgja = (x: number) => { const t = T.current, hl = 0.35 + 0.65 * Math.sin(((x / B + t * 0.22) % 1) * Math.PI) ** 2, w = x * 5 - t * 7, h = x * 13 - t * 18, q = k.current; return hl * ((1 - q) * (0.42 * Math.sin(w) + 0.16 * Math.sin(2.7 * w + 1) + 0.1 * Math.sin(4.3 * w)) + q * 0.5 * Math.sin(h)) }
  return <Rammi y={0.35} snu={[0.06, -0.1, 0]}>
    <group position={[0, 1.1, 0]}><group ref={kyl}><group position={[0, 10.6, -2]}>{BRJOSK.map((n) => b[n] && <mesh key={n} geometry={b[n]} raycast={() => null}><Mott c={n === 'malbein' ? '#e0d4b8' : n === 'lok' ? '#e0a890' : n === 'barki' ? '#b8a0b0' : '#a8b8d0'} /></mesh>)}</group></group></group>
    <Agnir n={N} litur="#fff" lita={(_i, c) => { c.set('#7ac0e8').lerp(new THREE.Color(GULT), k.current) }} f={(i, _t, o) => { const dx = B / N, x = i * dx, y = bylgja(x), dy = bylgja(x + dx) - y; o.position.set(x - B / 2 + dx / 2, -1.65 + y + dy / 2, 0.4); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; o.scale.y = Math.hypot(dx, dy) + 0.02 }}><cylinderGeometry args={[0.035, 0.035, 1, 8]} /></Agnir>
    <Merki position={[1.75, 1.6, 0]} texti="Barkakýli" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Hár og einsleitur tónn' : 'Dýpri og blandaður tónn'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Áfangar ---------- */
const THREP = ['#6aa0d8', '#7ab898', '#e0b050', '#e08a60'], ALDUR = ['3 ára', '5 ára', '5½ árs', '10 ára']
export function Afangar({ v }: Senueigindi) {
  const k = useMjukt(v, 2.2), kula = useRef<THREE.Group>(null), G = useMemo(() => THREP.map((_, i) => new RoundedBoxGeometry(1.35, 0.75 + i * 0.75, 1.5, 6, 0.1)), [])
  const X = (i: number) => (i - 1.5) * 1.45, Y = (i: number) => -1.95 + 0.75 + i * 0.75
  useFrame(({ clock }) => { const q = k.current, i = Math.min(2, Math.max(0, Math.floor(q))), u = q - i; kula.current?.position.set(X(i) + (X(i + 1) - X(i)) * u, Y(i) + (Y(i + 1) - Y(i)) * u + 0.7 * Math.sin(Math.PI * Math.min(1, Math.max(0, u))) + 0.03 * Math.sin(clock.elapsedTime * 2.5), 0) })
  return <Rammi y={0.3} snu={[0.18, -0.3, 0]}>
    {G.map((g, i) => <mesh key={i} geometry={g} position={[X(i), -1.95 + (0.75 + i * 0.75) / 2, 0]} raycast={() => null}><Mott c={i <= v ? THREP[i] : '#5a5068'} /></mesh>)}
    {ALDUR.map((n, i) => <Merki key={n} position={[X(i), Y(i) - 0.38, 0.85]} texti={n} flokkur="daufur" />)}
    <group ref={kula}><mesh position={[0, 0.5, 0]} raycast={() => null}><capsuleGeometry args={[0.2, 0.45, 12, 28]} /><Mott c="#f0d8b0" /></mesh><mesh position={[0, 1.15, 0]} raycast={() => null}><sphereGeometry args={[0.23, 32, 24]} /><Mott c="#f0d8b0" /></mesh></group>
    <Merki key={v} position={[0, -2.75, 0]} texti={['Um helmingur gengur sjálfur', 'Um helmingur klæðir sig', 'Um helmingur segir stuttar setningar', 'Nær allir segja stuttar setningar'][v]} flokkur="fremst" />
  </Rammi>
}

export const Heilinn = ({ v }: Senueigindi) => <><Glerheili ljos={{ bru: [v ? 0 : 1, '#f0a040'], hvelatengsl: [v ? 1 : 0, '#60b8f0'] }} /><Undir k={v} texti={v ? 'Hvelatengslin' : 'Brúin'} /></>

/* ---------- Hvaðan breytingin kemur ---------- */
export function Uppruninn({ v }: Senueigindi) {
  const G = useMemo(() => ({ p: sneid(5, haed(30), 9), q: sneid(5, -9, haed(30)), t: litningsnet(11) }), []), H11 = 135 * SK, k = useMjukt(v, 1.2), but = useRef<THREE.Group>(null), ann = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime, q = k.current, hr = (t * 0.3) % 1, f = S(hr, 0.25, 0.85) * (1 - q)
    but.current?.position.set(-1 + (0.25 + 2.05 * q) * 1 + 0.9 * f, q * (H11 / 2 - haed(30) - 0.035) * ST + 0.3 * f * 2.2, 0); but.current?.scale.setScalar(ST * (1 - S(hr, 0.8, 0.98) * (1 - q)))
    if (v === 0 && hr < 0.25) but.current?.position.set(-1, 0, 0)
    ann.current?.scale.setScalar(Math.max(0.001, ST * q)); if (hop.current) hop.current.rotation.y = 0.18 * Math.sin(t * 0.6) })
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}><group ref={hop} position={[v ? 0 : 0.6, 0, 0]}>
    <group position={[-1, 0, 0]} scale={ST}><mesh geometry={G.q} raycast={() => null}><Efni c={BLATT} /></mesh><Lok mb={30} c={BLATT} /></group>
    <group ref={but} scale={ST}><mesh geometry={G.p} raycast={() => null}><Efni c={GULT} l={0.2} /></mesh></group>
    <group ref={ann} position={[1.3, 0, 0]} scale={0.001}><mesh geometry={G.t} raycast={() => null}><Efni c="#a88ac8" /></mesh></group>
  </group>
    <Merki position={[v ? -1 : -0.4, -2.45, 0]} texti="Litningur 5" flokkur="daufur" />{v === 1 && <Merki position={[1.3, -2.45, 0]} texti="Annar litningur" flokkur="daufur" />}
    <Merki key={v} position={[0, -3, 0]} texti={v ? 'Búturinn situr á röngum stað' : 'Búturinn týnist við myndun kynfrumu'} flokkur="fremst" />
  </Rammi>
}

/* ---------- FISH: lýsandi þreifarar ---------- */
export function Greiningin({ v }: Senueigindi) {
  const G = useMemo(() => ({ heill: litningsnet(5), stuttur: sneid(5, -9, haed(26)) }), []), hop = useRef<THREE.Group>(null), l = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), k = useMjukt(v, 1.2)
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (hop.current) hop.current.rotation.y = 0.18 * Math.sin(t * 0.5); l.current.forEach((e, i) => { if (e) { e.emissiveIntensity = k.current * (0.4 + 0.15 * Math.sin(t * 3 + i)); e.opacity = k.current } }) })
  const D = ({ i, mb, c }: { i: number; mb: number; c: string }) => <>{[-0.045, 0.045].map((x) => <mesh key={x} position={[x, haed(mb), 0.075]} raycast={() => null}><sphereGeometry args={[0.036, 24, 18]} /><meshPhysicalMaterial ref={(e) => { l.current[i * 2 + (x > 0 ? 1 : 0)] = e }} color={c} emissive={c} transparent opacity={0} /></mesh>)}</>
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}><group ref={hop}>
    {[0, 1].map((j) => <group key={j} position={[j ? 1.1 : -1.1, 0, 0]} scale={ST}><mesh geometry={j ? G.stuttur : G.heill} raycast={() => null}><Efni c={v ? '#4a5a90' : '#8a90a8'} /></mesh>{j === 1 && <Lok mb={26} c={v ? '#4a5a90' : '#8a90a8'} />}{j === 0 && <D i={0} mb={8} c="#50e080" />}<D i={j + 1} mb={150} c="#f05060" /></group>)}
  </group>
    <Merki position={[-1.1, -2.45, 0]} texti="Heill" flokkur="daufur" /><Merki position={[1.1, -2.45, 0]} texti="Bút vantar" flokkur="daufur" />
    <Merki key={v} position={[0, -3, 0]} texti={v ? 'Græna merkið vantar á annan' : 'Annar er styttri'} flokkur="fremst" />
  </Rammi>
}

export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[96, 84, 81][v]} lit={[GULT, '#7ab8e0', '#c890e0'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={GULT} merki="Einn í 15 til 50 svona hópum" />
