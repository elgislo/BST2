import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { litningsnet } from '../Litningar'
import { Mott, Rammi, S } from '../Rammi'

/* ---------- Litningur 7 í réttum hlutföllum ---------- */
const SK = 0.0053, H7 = 159 * SK, ST = 5.2, GRAENT = '#7ab898', GULT = '#ffb84a', FRA = 70, TIL = 77
/** Hæð á litningnum, mæld í milljónum basapara frá enda stutta armsins. */
const haed = (mb: number) => H7 / 2 - mb * SK
function sneid(a: number, b: number) {
  const g = litningsnet(7), p = g.attributes.position, ix = g.index!, ut: number[] = []
  for (let i = 0; i < ix.count; i += 3) { const v = [0, 1, 2].map((q) => ix.getX(i + q)), y = Math.max(...v.map((q) => p.getY(q))); if (y >= a && y < b) ut.push(...v) }
  g.setIndex(ut); return g
}
const Efni = ({ c, l = 0 }: { c: string; l?: number }) => <meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={l} vertexColors roughness={0.55} clearcoat={0.3} envMapIntensity={0.35} side={THREE.DoubleSide} />

export function Buturinn({ v }: Senueigindi) {
  const G = useMemo(() => [sneid(haed(FRA), 9), sneid(haed(TIL), haed(FRA)), sneid(-9, haed(TIL))], []), k = useMjukt(v, 1.3), but = useRef<THREE.Group>(null), nedri = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime, q = k.current; but.current?.position.set(-0.192 * S(q, 0, 0.7), 0.012 * Math.sin(t * 1.5) * q, 0); if (nedri.current) nedri.current.position.y = (TIL - FRA) * SK * S(q, 0.5, 1); if (hop.current) hop.current.rotation.y = 0.2 * Math.sin(t * 0.5) })
  return <Rammi y={0.3} snu={[0.05, -0.1, 0]}><group ref={hop}>
    <group position={[-1, 0, 0]} scale={ST}>{G.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Efni c={i === 1 ? GULT : GRAENT} l={i === 1 ? 0.2 : 0} /></mesh>)}</group>
    <group position={[1, 0, 0]} scale={ST}><mesh geometry={G[0]} raycast={() => null}><Efni c={GRAENT} /></mesh><group ref={nedri}><mesh geometry={G[2]} raycast={() => null}><Efni c={GRAENT} /></mesh></group><group ref={but}><mesh geometry={G[1]} raycast={() => null}><Efni c={GULT} l={0.25} /></mesh></group></group>
  </group>
    <Merki position={[-1, -2.45, 0]} texti="Litningur 7" flokkur="daufur" /><Merki position={[1, -2.45, 0]} texti={v ? 'Bút vantar' : 'Heill'} flokkur="daufur" />
    <Merki key={v} position={[0, -3, 0]} texti={v ? 'Um 26 gen eru til í einu eintaki' : 'Tvö eintök af hverju geni'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Skökk pörun á milli endurtekninga ---------- */
/** Sex hlutir á hvorum þræði: endurtekning, fjögur gen og önnur endurtekning. */
const W = 0.6, HLUTIR = Array.from({ length: 12 }, (_, i) => ({ rod: i < 6 ? 0 : 1, j: i % 6, endur: i % 6 === 0 || i % 6 === 5 }))
const mark = (v: number, r: number, j: number): [number, number] => v === 0 ? [(j - 2.5) * W, r ? -0.55 : 0.55] : v === 1 ? [(r ? j : j - 5) * W, r ? -0.4 : 0.4] : r === 0 ? [(j - 5) * W, 0.85] : j === 0 ? [0, -0.85] : [j * W, 0.85]
export function Skorin({ v }: Senueigindi) {
  const hl = useRef<(THREE.Group | null)[]>([]), st = useRef<(THREE.Mesh | null)[]>([]), kross = useRef<THREE.Mesh>(null), hop = useRef<THREE.Group>(null), k = useMjukt(v === 1 ? 1 : 0, 2)
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, d = Math.min(1, Math.min(dt, 0.05) * 2.4)
    HLUTIR.forEach((h, i) => { const g = hl.current[i]; if (!g) return; const [x, y] = mark(v, h.rod, h.j); g.position.x += (x - g.position.x) * d; g.position.y += (y + 0.03 * Math.sin(t * 1.6 + h.rod * 2) - g.position.y) * d; g.position.z = 0.12 * Math.sin(Math.PI * Math.min(1, Math.abs(g.position.y - y))) })
    st.current.forEach((m, i) => { if (m) m.position.y += ((v === 0 ? 0.55 : v === 1 ? 0.4 : 0.85) * (i ? -1 : 1) + 0.03 * Math.sin(t * 1.6 + i * 2) - m.position.y) * d })
    if (kross.current) { kross.current.scale.setScalar(Math.max(0.001, k.current * (1 + 0.12 * Math.sin(t * 4)))); kross.current.rotation.z = t * 0.6 }
    if (hop.current) hop.current.rotation.x = 0.12 * Math.sin(t * 0.6)
  })
  return <Rammi y={0.3} snu={[0.12, -0.12, 0]}><group ref={hop}>
    {[0, 1].map((i) => <mesh key={i} ref={(m) => { st.current[i] = m }} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.06, 0.06, 7, 20]} /><Mott c={i ? '#5a9a80' : '#7ab898'} /></mesh>)}
    {HLUTIR.map((h, i) => <group key={i} ref={(m) => { hl.current[i] = m }} position={[...mark(0, h.rod, h.j), 0]}>{h.endur ? <mesh raycast={() => null}><boxGeometry args={[0.42, 0.4, 0.4]} /><Mott c="#b080d8" /></mesh> : <mesh raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /><Mott c={h.rod ? '#e09a50' : GULT} /></mesh>}</group>)}
    <mesh ref={kross} position={[0, 0, 0.3]} scale={0.001} raycast={() => null}><torusGeometry args={[0.72, 0.03, 12, 60]} /><meshPhysicalMaterial color="#e8c060" emissive="#ffd870" emissiveIntensity={0.08} /></mesh>
  </group>
    {v === 2 && <><Merki position={[-1.6, 1.55, 0]} texti="Tvöfaldur bútur" flokkur="daufur" /><Merki position={[-1.6, -0.35, 0]} texti="Búturinn horfinn" flokkur="daufur" /></>}
    <Merki key={v} position={[0, -2.6, 0]} texti={['Litningarnir parast rétt', 'Röng endurtekning parast', 'Annar missir, hinn fær of mikið'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þversnið af vegg ósæðar ---------- */
export function Veggurinn({ v }: Senueigindi) {
  const L = v ? 8 : 5, r0 = v ? 0.88 : 1.12, bil = 0.2, thykkt = v ? 0.018 : 0.045, hop = useRef<THREE.Group>(null), PER = 30
  const H = useMemo(() => Array.from({ length: L }, (_, i) => new THREE.TorusGeometry(r0 + i * bil, thykkt, 14, 120)), [L, r0, thykkt])
  useFrame(({ clock }) => { const t = (clock.elapsedTime * 1.1) % 1, p = t < 0.3 ? S(t, 0, 0.3) : 1 - S(t, 0.3, 1), s = 1 + (v ? 0.012 : 0.07) * p; hop.current?.scale.set(s, s, 1); if (hop.current) hop.current.rotation.z = 0.05 * Math.sin(clock.elapsedTime * 0.4) })
  return <Rammi y={0.35} snu={[-0.35, -0.35, 0]}><group ref={hop}>
    <mesh position={[0, 0, -0.18]} raycast={() => null}><ringGeometry args={[r0 - 0.08, r0 + (L - 0.3) * bil, 120]} /><Mott c="#6a3a48" /></mesh>
    {H.map((g, i) => <mesh key={`${v}${i}`} geometry={g} raycast={() => null}><Mott c="#e0b04a" /></mesh>)}
    <Agnir key={v} n={(L - 1) * PER} litur="#c8607a" ljos={0.05} f={(i, t, o) => { const l = Math.floor(i / PER), a = ((i % PER) / PER) * Math.PI * 2 + l * 0.11, r = r0 + (l + 0.5) * bil; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.02 * Math.sin(t + i)); o.rotation.z = a + 0.25; const s = 0.8 + 0.25 * slembi(i, 3); o.scale.set(s, s * (r / 1.5), s) }}><capsuleGeometry args={[0.055, 0.16, 8, 14]} /></Agnir>
    <Agnir n={34} litur="#d04040" ljos={0.12} f={(i, t, o) => { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 34) * (r0 - 0.22), u = (slembi(i, 2) + t * 0.5) % 1; o.position.set(Math.cos(a) * r, Math.sin(a) * r, -0.6 + u * 1.4); o.rotation.set(1 + slembi(i, 4), i, 0); const s = Math.min(1, u * 5, (1 - u) * 5); o.scale.set(s, s * 0.4, s) }}><sphereGeometry args={[0.1, 20, 14]} /></Agnir>
  </group>
    <Merki key={v} position={[0, -2.75, 0.4]} texti={v ? 'Þykkur og stífur veggur' : 'Veggurinn gefur eftir'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þrengslin fyrir ofan ósæðarlokuna ---------- */
const HAED = 4.4, RAD = 44, HR = 56
const vidd = (u: number, k: number) => 0.72 + 0.22 * Math.exp(-(((u - 0.16) / 0.09) ** 2)) - k * 0.44 * Math.exp(-(((u - 0.37) / 0.085) ** 2)) + k * 0.1 * Math.exp(-(((u - 0.62) / 0.14) ** 2))
export function Threngslin({ v }: Senueigindi) {
  const k = useMjukt(v, 1.4), g = useMemo(() => new THREE.CylinderGeometry(1, 1, HAED, HR, RAD, true), []), sidast = useRef(-1), F = useRef<Float32Array>(Float32Array.from({ length: 90 }, (_, i) => slembi(i, 1))), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => {
    if (Math.abs(k.current - sidast.current) > 0.002) { sidast.current = k.current; const p = g.attributes.position; for (let j = 0, n = 0; j <= RAD; j++) { const u = 1 - j / RAD, r = vidd(u, k.current); for (let i = 0; i <= HR; i++, n++) { const a = (i / HR) * Math.PI * 2; p.setXYZ(n, Math.sin(a) * r, (u - 0.5) * HAED, Math.cos(a) * r) } } p.needsUpdate = true; g.computeVertexNormals() }
    const t = clock.elapsedTime * 1.1, slag = 0.25 + 1.5 * Math.max(0, Math.sin((t % 1) * Math.PI * 2)), d = Math.min(dt, 0.05)
    for (let i = 0; i < 90; i++) { const r = vidd(F.current[i], k.current); F.current[i] = (F.current[i] + d * 0.16 * slag * Math.min(4.5, (0.72 / r) ** 2)) % 1 }
    if (hop.current) hop.current.rotation.y = 0.25 * Math.sin(clock.elapsedTime * 0.4)
  })
  return <Rammi y={0.35} snu={[0.12, 0, -0.06]}><group ref={hop}>
    <mesh geometry={g} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#e08a80" transparent opacity={0.34} roughness={0.45} clearcoat={0.5} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    <Agnir n={90} litur="#d83a3a" ljos={0.15} f={(i, t, o) => { const u = F.current[i], r = vidd(u, k.current) * 0.78 * Math.sqrt(slembi(i, 2)), hv = k.current * S(u, 0.4, 0.5) * (1 - S(u, 0.75, 0.95)), a = slembi(i, 3) * 6.28 + hv * Math.sin(t * 5 + i) * 1.4; o.position.set(Math.cos(a) * r, (u - 0.5) * HAED, Math.sin(a) * r); o.rotation.set(t + i, i, 0); const s = Math.min(1, u * 12, (1 - u) * 12); o.scale.set(s, s * 0.45, s) }}><sphereGeometry args={[0.1, 20, 14]} /></Agnir>
    {[0, 1, 2].map((i) => <mesh key={i} position={[Math.cos(i * 2.094) * 0.42, -1.85, Math.sin(i * 2.094) * 0.42]} rotation={[Math.PI, 0, 0]} scale={[1, 0.8, 1]} raycast={() => null}><sphereGeometry args={[0.34, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mott c="#e8c8b0" /></mesh>)}
  </group>
    <Merki position={[1.55, -1.75, 0]} texti="Loka" flokkur="daufur" />{v === 1 && <Merki position={[1.45, (0.37 - 0.5) * HAED, 0]} texti="Þrengsli" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Hjartað þarf að dæla fastar' : 'Blóðið rennur greiðlega'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Félagslyndið ---------- */
const Madur = ({ c, s = 1 }: { c: string; s?: number }) => <group scale={s}><mesh position={[0, 0.62, 0]} raycast={() => null}><capsuleGeometry args={[0.27, 0.68, 14, 32]} /><Mott c={c} /></mesh><mesh position={[0, 1.55, 0]} raycast={() => null}><sphereGeometry args={[0.3, 36, 26]} /><Mott c={c} /></mesh></group>
const FOLK: [number, number, string][] = [[0.75, -0.5, '#8a90c0'], [1.6, 0.05, '#9a88b8'], [2.3, -0.6, '#7a98b0']]
export function Samskiptin({ v }: Senueigindi) {
  const ein = useRef<THREE.Group>(null), k = useMjukt(v, 1.6), hin = useRef<(THREE.Group | null)[]>([])
  useFrame(({ clock }) => { const t = clock.elapsedTime, f = (t * 0.22) % 1, x = -2.6 + 2.35 * S(f, 0.05, 0.5) - 2.35 * S(f, 0.93, 1), q = k.current; ein.current?.position.set(x * (1 - q) - 1.5 * q, -1.7 + 0.09 * Math.abs(Math.sin(t * 7)) * (f > 0.05 && f < 0.5 ? 1 : 0) * (1 - q), 0.3); hin.current.forEach((g, i) => { if (!g) return; const [a, b] = FOLK[i]; g.position.set(i === 1 ? a : a + q * (i ? 1.4 : -0.2), -1.7, b - (i === 1 ? 0 : 1.2 * q)); g.scale.setScalar(i === 1 ? 1 : Math.max(0.001, 1 - q)) }) })
  return <Rammi y={0.3} snu={[0.14, -0.12, 0]}>
    <mesh position={[0, -1.75, 0]} raycast={() => null}><cylinderGeometry args={[3.1, 3.1, 0.08, 80]} /><Mott c="#4a4060" /></mesh>
    <group ref={ein}><Madur c={GULT} /></group>
    {FOLK.map(([, , c], i) => <group key={i} ref={(g) => { hin.current[i] = g }}><Madur c={c} s={0.98} /></group>)}
    {/* Orðin ná yfir en hluti óbeinna boða fer fram hjá */}
    <Agnir n={26} litur="#fff" lita={(i, c) => { c.set(i % 2 ? '#7ad8b0' : '#e87a70') }} f={(i, t, o) => { if (k.current < 0.5) return false; const u = (i / 26 + t * 0.16) % 1, hitt = i % 2, x = hitt ? -1.1 + u * 2.3 : 1.2 - u * 2.3; o.position.set(x, 0.05 + (hitt ? 0.35 * Math.sin(u * Math.PI) : 0.1 + 1.3 * S(u, 0.35, 1)), 0.3); o.scale.setScalar(k.current * Math.min(1, u * 7, (1 - u) * 7)) }}><sphereGeometry args={[0.085, 18, 14]} /></Agnir>
    <Merki key={v} position={[0, -2.75, 0.4]} texti={v ? 'Orðin koma en vísbendingar týnast' : 'Dregst að ókunnugum'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Genin á bútnum ---------- */
const GEN = [15, 16, 25], GLIT = ['#e07080', '#70b0e8', '#ffc050']
export function Genin({ v }: Senueigindi) {
  const S0 = useRef(new Float32Array(26)), hv = useMemo(() => new THREE.Color('#5a6a78'), []), L = useMemo(() => GLIT.map((c) => new THREE.Color(c)), []), P = (i: number) => { const x = (i / 25 - 0.5) * 6; return [x, 0.55 * Math.cos(x * 0.55) - 0.4, 0] as const }
  const band = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 26 }, (_, i) => new THREE.Vector3(...P(i)))), 120, 0.05, 14), [])
  useFrame((_, dt) => { for (let i = 0; i < 26; i++) S0.current[i] += ((GEN[v] === i ? 1 : 0) - S0.current[i]) * Math.min(1, Math.min(dt, 0.05) * 3.5) })
  const [x, y] = P(GEN[v])
  return <Rammi y={0.35} snu={[0.15, -0.15, 0]}>
    <mesh geometry={band} raycast={() => null}><Mott c="#7ab898" /></mesh>
    <Agnir n={26} litur="#fff" lita={(i, c) => { const j = GEN.indexOf(i); c.copy(hv); if (j >= 0) c.lerp(L[j], 0.35 + 0.65 * S0.current[i]) }} f={(i, t, o) => { const [a, b] = P(i), s = S0.current[i]; o.position.set(a, b + 0.75 * s + 0.03 * Math.sin(t * 1.4 + i), 0.1 + 0.5 * s); o.scale.setScalar(1 + 1.5 * s + 0.05 * s * Math.sin(t * 3)); o.rotation.y = t * 0.6 }}><sphereGeometry args={[0.125, 30, 22]} /></Agnir>
    <Merki key={`n${v}`} position={[Math.min(2, x), y + 1.55, 0.6]} texti={['ELN', 'LIMK1', 'GTF2I'][v]} flokkur="daufur" />
    <Merki key={v} position={[0, -2.2, 0]} texti={['Teygjanleiki æða', 'Að átta sig á rými', 'Félagsleg hegðun'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- FISH ---------- */
export function Greiningin({ v }: Senueigindi) {
  const G = useMemo(() => litningsnet(7), []), hop = useRef<THREE.Group>(null), l = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), k = useMjukt(v, 1.2)
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (hop.current) hop.current.rotation.y = 0.18 * Math.sin(t * 0.5); l.current.forEach((e, i) => { if (e) { e.emissiveIntensity = k.current * (0.4 + 0.15 * Math.sin(t * 3 + i)); e.opacity = k.current } }) })
  const D = ({ i, mb, c }: { i: number; mb: number; c: string }) => <>{[-0.045, 0.045].map((x) => <mesh key={x} position={[x, haed(mb), 0.075]} raycast={() => null}><sphereGeometry args={[0.036, 24, 18]} /><meshPhysicalMaterial ref={(e) => { l.current[i * 2 + (x > 0 ? 1 : 0)] = e }} color={c} emissive={c} transparent opacity={0} /></mesh>)}</>
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}><group ref={hop}>
    {[0, 1].map((j) => <group key={j} position={[j ? 1.1 : -1.1, 0, 0]} scale={ST}><mesh geometry={G} raycast={() => null}><Efni c={v ? '#3f6a5e' : '#8aa89a'} /></mesh>{j === 0 && <D i={0} mb={74} c="#f0c040" />}<D i={j + 1} mb={148} c="#50a0f0" /></group>)}
  </group>
    <Merki position={[-1.1, -2.45, 0]} texti="Heill" flokkur="daufur" /><Merki position={[1.1, -2.45, 0]} texti="Bút vantar" flokkur="daufur" />
    <Merki key={v} position={[0, -3.35, 0]} texti={v ? 'Gula merkið vantar á annan' : 'Munurinn sést varla'} flokkur="fremst" />
  </Rammi>
}

export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[85, 62, 31][v]} lit={['#e07080', GULT, '#7ab8e0'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={GULT} merki="Einn í 8 til 25 svona hópum" />
