import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { Mott, Rammi, S, slanga } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const MODIR = '#d87aa8', FADIR = '#5f94dc', VOX = '#f0a840', BREM = '#58b8a0', METYL = '#e86a5a', AEXLI = '#c8609a'

/* ---------- Genin tvö á litningi 11 ---------- */
interface Strengur { f: boolean; igf: number; brem: number }
function Thradur({ s, y }: { s: Strengur; y: number }) {
  const k = [useMjukt(s.igf, 1.8), useMjukt(s.brem, 1.8)], kubbar = useRef<(THREE.Mesh | null)[]>([]), strong = useRef<THREE.MeshPhysicalMaterial>(null)
  const L = useMemo(() => ({ lit: new THREE.Color(s.f ? FADIR : MODIR), dokk: new THREE.Color('#4a3f58'), c: [new THREE.Color(VOX), new THREE.Color(BREM)] }), [s.f]), X = [-1.15, 1.15]
  useFrame(({ clock }) => {
    strong.current?.color.lerp(L.lit, 0.08)
    kubbar.current.forEach((m, i) => { if (!m) return; const a = k[i].current, e = m.material as THREE.MeshPhysicalMaterial; e.color.copy(L.dokk).lerp(L.c[i], 0.12 + 0.88 * a); e.emissive.copy(L.c[i]); e.emissiveIntensity = 0.2 * a; m.scale.setScalar(1 + 0.04 * a * Math.sin(clock.elapsedTime * 3 + i)) })
  })
  return <group position={[0, y, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.17, 5.2, 12, 28]} /><meshPhysicalMaterial ref={strong} color={s.f ? FADIR : MODIR} roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
    {X.map((x, i) => <mesh key={i} ref={(m) => { kubbar.current[i] = m }} position={[x, 0, 0]} raycast={() => null}><boxGeometry args={[0.95, 0.6, 0.6]} /><meshPhysicalMaterial roughness={0.55} clearcoat={0.4} envMapIntensity={0.3} /></mesh>)}
    {/* Hömlur sitja á geninu sem er þaggað */}
    <Agnir n={20} litur={METYL} ljos={0.2} r={0.09} f={(i, t, o) => { const g = i % 2, d = 1 - k[g].current; if (d < 0.03) return false; const a = (i >> 1) * (Math.PI / 5) + t * 0.3; o.position.set(X[g] + (((i >> 1) % 3) - 1) * 0.28, Math.cos(a) * (0.45 + 0.9 * (1 - d)), Math.sin(a) * (0.45 + 0.9 * (1 - d))); o.scale.setScalar(d) }} />
    {/* Afurðir virku genanna */}
    <Agnir n={44} litur="#fff" lita={(i, c) => { c.set(i % 2 ? BREM : VOX) }} r={0.075} f={(i, t, o) => { const g = i % 2, a = k[g].current; if (a < 0.15) return false; const u = (slembi(i, 2601) + t * 0.16) % 1; o.position.set(X[g] + (slembi(i, 2602) - 0.5) * (0.6 + 0.9 * u), (y > 0 ? 1 : -1) * (0.36 + 0.95 * u), 0.15 + 0.4 * slembi(i, 2603)); o.scale.setScalar(a * Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki key={String(s.f)} position={[-2.35, (y > 0 ? 1 : -1) * 0.52, 0]} texti={s.f ? 'Frá föður' : 'Frá móður'} flokkur="daufur" />
  </group>
}
const M: Strengur = { f: false, igf: 0, brem: 1 }, F: Strengur = { f: true, igf: 1, brem: 0 }
const GEN: [Strengur, Strengur, string][] = [[M, F, 'Eitt eintak af hvoru geni er lesið'], [{ ...M, brem: 0 }, F, 'Bremsan er hvergi lesin'], [{ ...M, igf: 1 }, F, 'Vaxtargenið er lesið tvisvar'], [F, F, 'Meiri vöxtur og engin bremsa']]
export function Genin({ v }: Senueigindi) {
  const [a, b, m] = GEN[v]
  return <Rammi y={0.3} snu={[0.1, -0.16, 0]}>
    <Thradur s={a} y={0.95} /><Thradur s={b} y={-0.95} />
    <Merki key={v} position={[0, -2.9, 0]} texti={m} flokkur="fremst" />
  </Rammi>
}

/* ---------- Vöxturinn: frumur skipta sér ---------- */
/* Þéttur stafli af frumum, raðað frá miðju og út, svo hnoðrinn er heill á öllum stigum. */
const KULA = (() => { const l: THREE.Vector3[] = [], a = 0.45; for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) for (let z = -5; z <= 5; z++) if ((x + y + z) % 2 === 0) l.push(new THREE.Vector3(x * a + 0.13, y * a + 0.21, z * a + 0.17)); l.sort((p, q) => p.length() - q.length()); return l.slice(0, 110).map((q, i) => q.add(new THREE.Vector3(slembi(i, 2614) - 0.5, slembi(i, 2615) - 0.5, slembi(i, 2616) - 0.5).multiplyScalar(0.14))) })()
export function Voxtur({ v }: Senueigindi) {
  const t0 = useTimi(v), n = () => 8 + (v ? 102 : 34) * S(t0.current % 9, 0.4, 6.8)
  return <Rammi y={0.35} snu={[0.1, -0.1, 0]}>
    <Agnir n={110} litur="#fff" lita={(i, c) => { c.set('#d8a088').offsetHSL(0, 0, 0.05 * (slembi(i, 2611) - 0.5)) }} f={(i, t, o) => { const s = S(n() - i, 0, 5); if (s < 0.02) return false; const p = KULA[i], w = t * 0.25; o.position.set(p.x * Math.cos(w) + p.z * Math.sin(w), p.y, p.z * Math.cos(w) - p.x * Math.sin(w)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.36 * s * (1 + 0.02 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={30} litur={VOX} ljos={0.3} r={0.07} f={(i, t, o) => { if (i >= (v ? 30 : 9)) return false; const u = (slembi(i, 2612) + t * 0.18) % 1, a = i * 2.4, r = 3.0 - 1.4 * u; o.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.75, 0.9); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Frumurnar skipta sér oftar' : 'Vöxtur í jafnvægi'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blandaðar frumur í vef ---------- */
export function Mosaik({ v }: Senueigindi) {
  const k = useMjukt(v ? 0.72 : 0.18, 0.8), c = useMemo(() => [new THREE.Color('#7a7098'), new THREE.Color(VOX)], [])
  return <Rammi y={0.35} snu={[0.32, -0.22, 0]}>
    <Agnir n={96} litur="#fff" lita={(i, q) => { const x = (i % 12) / 11, d = slembi(i, 2621) * 0.55 + (1 - x) * 0.45; q.copy(c[0]).lerp(c[1], S(k.current - d, -0.04, 0.04)) }} f={(i, t, o) => { const r = Math.floor(i / 12); o.position.set((i % 12) * 0.47 - 2.7 + (r % 2) * 0.235, (3.5 - r) * 0.44, 0.05 * Math.sin(t * 1.4 + i)); o.rotation.set(i, i * 1.7, 0); o.scale.setScalar(0.265) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.8, 0]} texti={v ? 'Margar frumur með breytinguna' : 'Fáar frumur með breytinguna'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blóðsykurinn eftir fæðingu ---------- */
export const Sykurinn = ({ v }: Senueigindi) => <Ferlar key={v} v={0} l={[{ f: (u) => (v ? 0.55 - 0.42 * S(u, 0, 0.3) + 0.36 * S(u, 0.62, 0.95) : 0.55 - 0.13 * S(u, 0, 0.16) + 0.18 * S(u, 0.2, 0.5)), c: VOX, n: 'Blóðsykur' }, { f: (u) => (v ? 0.86 - 0.5 * S(u, 0.55, 0.95) : 0.36 + 0.03 * Math.sin(u * 20)), c: '#6a9ae0', n: 'Insúlín' }]} merki={v ? 'Of mikið insúlín, blóðsykur fellur' : 'Blóðsykur jafnar sig fljótt'} dagar={[[0, 'Fæðing'], [1, 'Dagar']]} />

/* ---------- Mislangir fótleggir ---------- */
const rennt = (p: [number, number][]) => new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(60), 36)
export function Fotleggir({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), rot = useRef<THREE.Group>(null), haegri = useRef<THREE.Group>(null), sokkull = useRef<THREE.Mesh>(null), lidir = useRef<(THREE.Mesh | null)[]>([]), D = 0.42
  const G = useMemo(() => ({ leggur: rennt([[0, 1.0], [0.24, 0.94], [0.27, 0.8], [0.15, 0.55], [0.12, 0], [0.15, -0.55], [0.27, -0.82], [0.24, -0.95], [0, -1.0]]), lifbein: slanga([[-0.9, 0.05, 0.05], [-0.5, -0.12, 0.25], [0, -0.22, 0.32], [0.5, -0.12, 0.25], [0.9, 0.05, 0.05]], 0.13, 70), kula: new THREE.SphereGeometry(1, 48, 32) }), [])
  /* Mjaðmagrindin situr á báðum lærleggjum. Hún hallar að styttri leggnum og hryggurinn sveigist til baka. */
  useFrame(({ clock }) => { const h = D * (1 - k.current); if (rot.current) { rot.current.position.y = 0.78 - h / 2 + 0.008 * Math.sin(clock.elapsedTime * 2); rot.current.rotation.z = -Math.atan(h / 1.8) } lidir.current.forEach((m, i) => { if (m) { m.position.x = -0.05 * i * i * (h / D); m.rotation.z = 0.1 * i * (h / D) } }); if (haegri.current) haegri.current.position.y = D * k.current; if (sokkull.current) { sokkull.current.visible = k.current > 0.03; sokkull.current.scale.y = Math.max(0.01, k.current); sokkull.current.position.y = -2.5 + (D / 2) * k.current } })
  const Fot = ({ l }: { l: number }) => <><mesh geometry={G.leggur} position={[0, -1.52 + 0.9 * l, 0]} scale={[0.95, 0.9 * l, 0.95]} raycast={() => null}><Mott c="#d8c8a0" /></mesh><mesh geometry={G.leggur} position={[0, -1.52 + 2.75 * l, 0]} scale={[1.1, 0.92 * l, 1.1]} raycast={() => null}><Mott c="#d8c8a0" /></mesh><mesh geometry={FRUMA} position={[0, -1.52 + 1.82 * l, 0.2]} scale={0.17} raycast={() => null}><Mott c="#e8dcc0" /></mesh></>
  return <Rammi y={0.3} s={0.92} snu={[0.05, -0.25, 0]}>
    <group ref={rot}>
      {[-1, 1].map((s) => <group key={s}><mesh geometry={G.kula} position={[s * 0.72, 0.55, -0.12]} rotation={[0, s * 0.45, -s * 0.4]} scale={[0.52, 0.62, 0.15]} raycast={() => null}><Mott c="#d8c8a0" /></mesh><mesh geometry={G.kula} position={[s * 0.9, 0.05, 0]} scale={[0.3, 0.27, 0.3]} raycast={() => null}><Mott c="#d8c8a0" /></mesh></group>)}
      <mesh geometry={G.kula} position={[0, 0.5, -0.25]} scale={[0.4, 0.5, 0.2]} raycast={() => null}><Mott c="#d0bf96" /></mesh><mesh geometry={G.lifbein} raycast={() => null}><Mott c="#d8c8a0" /></mesh>
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} ref={(m) => { lidir.current[i] = m }} position={[0, 1.08 + i * 0.28, -0.22]} raycast={() => null}><cylinderGeometry args={[0.24, 0.26, 0.2, 28]} /><Mott c="#d8c8a0" /></mesh>)}
    </group>
    {/* Vinstra megin á myndinni er lengri fótleggurinn. Skórnir standa á gólfinu. */}
    <group position={[-0.9, -0.62, 0]}><Fot l={0.76} /></group><group ref={haegri} position={[0.9, 0, 0]}><group position={[0, -0.62, 0]}><Fot l={0.65} /></group></group>
    {[-0.9, 0.9].map((x, i) => <Skor key={x} x={x} k={i ? k : null} D={D} />)}
    <mesh ref={sokkull} position={[0.9, -2.5, 0.22]} raycast={() => null}><boxGeometry args={[0.52, D, 1.2]} /><Mott c={VOX} /></mesh>
    <mesh position={[0, -2.56, 0.1]} raycast={() => null}><cylinderGeometry args={[2.1, 2.1, 0.08, 72]} /><Mott c="#4a4060" /></mesh>
    <Merki key={v} position={[0, -3.3, 0]} texti={v ? 'Upphækkun jafnar muninn' : 'Annar fótleggurinn er lengri'} flokkur="fremst" />
  </Rammi>
}
function Skor({ x, k, D }: { x: number; k: { current: number } | null; D: number }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(() => { if (m.current && k) m.current.position.y = -2.33 + D * k.current })
  return <mesh ref={m} position={[x, -2.33, 0.24]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.62]} raycast={() => null}><capsuleGeometry args={[0.25, 0.66, 12, 28]} /><Mott c="#6a6090" /></mesh>
}

/* ---------- Tölur ---------- */
const TOL = [[90, 'Stór tunga: um 90 af 100', '#e08a80'], [45, 'Lágur blóðsykur: 30 til 60 af 100', VOX], [8, 'Æxli í æsku: um 8 af 100', AEXLI]] as const
export const Tolur = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={20} lit={TOL[v][0]} c={TOL[v][2]} merki={TOL[v][1]} />
export const Ahaettan = ({ v }: Senueigindi) => <Sulur s={([['Vaxtargen: 28', 28], ['Tvöfalt frá föður: 16', 16], ['Bremsa: 3', 2.6]] as const).map(([n, h], i) => ({ n, h: h / 32, c: v === i ? [VOX, FADIR, BREM][i] : ['#7a5a30', '#3a5278', '#38685e'][i] }))} merki="Æxli hjá hverjum 100 börnum" />

/* ---------- Ómun af nýra ---------- */
export function Omun({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 0.7), sveifla = useRef<THREE.Group>(null), hnutur = useRef<THREE.Mesh>(null)
  const nyra = useMemo(() => { const g = new THREE.SphereGeometry(1, 90, 64), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * 0.82 + 0.34 * y * y - 0.42 * Math.exp(-(((x - 0.95) ** 2 + (y * 1.7) ** 2 + z * z) / 0.4)), y * 1.45, z * 0.62) } g.computeVertexNormals(); return g }, [])
  const geisli = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, 3.7, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62, false); s.lineTo(0, 0); return new THREE.ShapeGeometry(s, 40) }, [])
  useFrame(({ clock }) => { if (sveifla.current) sveifla.current.rotation.y = 0.5 * Math.sin(clock.elapsedTime * 0.9); if (hnutur.current) hnutur.current.scale.setScalar(0.42 * k.current + 0.001) })
  return <Rammi y={0.3} snu={[0.1, -0.3, 0]}>
    <mesh geometry={nyra} position={[0, -0.75, 0]} raycast={() => null}><meshPhysicalMaterial color="#a85a50" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} transparent opacity={0.72} /></mesh>
    <mesh ref={hnutur} geometry={FRUMA} position={[-0.4, -0.15, 0.4]} raycast={() => null}><meshPhysicalMaterial color={AEXLI} emissive={AEXLI} emissiveIntensity={0.25} roughness={0.5} /></mesh>
    <group ref={sveifla} position={[0.1, 2.0, 0.1]}>
      <mesh position={[0, 0.42, 0]} raycast={() => null}><capsuleGeometry args={[0.26, 0.55, 12, 28]} /><Mott c="#d0d4e0" /></mesh><mesh position={[0, 0.02, 0]} raycast={() => null}><boxGeometry args={[0.85, 0.3, 0.42]} /><Mott c="#8088a0" /></mesh>
      <mesh geometry={geisli} renderOrder={6} raycast={() => null}><meshBasicMaterial color="#8ad0f0" transparent opacity={0.13} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <Agnir n={60} litur="#a8dcf8" ljos={0.3} r={0.028} f={(i, t, o) => { const r = 0.3 + (((i % 6) / 6 + t * 0.22) % 1) * 3.3, a = -Math.PI / 2 + ((Math.floor(i / 6) + 0.5) / 10 - 0.5) * 1.2; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.01); o.scale.set(2.2, 1, 1); o.rotation.z = a + Math.PI / 2 }} />
    </group>
    {!sima && <Merki position={[-1.55, -0.75, 0]} texti="Nýra" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Lítill hnútur sést snemma' : 'Ekkert sést'} flokkur="fremst" />
  </Rammi>
}
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={VOX} merki="Eitt barn í 10 svona hópum" />
