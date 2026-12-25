import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar, Taugamot } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S } from '../Rammi'
import { Xerfdir } from '../Xerfdir'

const PURIN = '#6aa8d8', ENSIM = '#7ab89a', OXID = '#c8784a', SYRA = '#e8b86a', LYF = '#d04a4c', DOPA = '#e8a850'

/* ---------- Endurvinnslan ---------- */
/** Tveir samvaxnir hringir eins og í púríni. */
function Purinnet() {
  const g = useMemo(() => { const a = new THREE.TorusGeometry(0.1, 0.034, 10, 6), b = new THREE.TorusGeometry(0.082, 0.034, 10, 5); b.rotateZ(0.31); b.translate(0.165, 0, 0); const p: number[] = [], n: number[] = [], ix: number[] = []; for (const q of [a, b]) { const o = p.length / 3; p.push(...(q.attributes.position.array as Float32Array)); n.push(...(q.attributes.normal.array as Float32Array)); ix.push(...Array.from(q.index!.array, (i) => i + o)) } const u = new THREE.BufferGeometry(); u.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); u.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); u.setIndex(ix); return u }, [])
  return <primitive object={g} attach="geometry" />
}
const UPPLEID = new THREE.CatmullRomCurve3([[-3.4, 0.1, 0.3], [-1.4, 0.1, 0.3], [0, 0.95, 0.3], [1.5, 1.3, 0.3], [3.3, 1.35, 0.2]].map((q) => new THREE.Vector3(...q))), NIDUR = new THREE.CatmullRomCurve3([[-3.4, 0.1, 0.3], [-1.4, 0.1, 0.3], [0, -0.75, 0.3], [1.3, -1.05, 0.3], [2.5, -1.25, 0.3]].map((q) => new THREE.Vector3(...q)))
/** virkni: hve stór hluti púrínanna er endurnýttur. lyf: allópúrínól situr á oxunarensíminu. */
function Vinnslan({ virkni, lyf = 0, merki, lykill }: { virkni: number; lyf?: number; merki: string; lykill: number }) {
  const k = useMjukt(virkni, 0.9), l = useMjukt(lyf, 1), h = useRef(0.2), kjaftur = useRef<(THREE.Mesh | null)[]>([]), tappi = useRef<THREE.Mesh>(null), pilar = useRef<THREE.MeshPhysicalMaterial[]>([]), w = useMemo(() => new THREE.Vector3(), []), bl = useMemo(() => new THREE.Color(PURIN), []), gul = useMemo(() => new THREE.Color(SYRA), []), xan = useMemo(() => new THREE.Color('#a090c8'), []), N = 54
  useFrame(({ clock }, dt) => { const t = clock.elapsedTime, mark = (1 - k.current) * (1 - 0.8 * l.current) * 0.92 + 0.08; h.current += (mark - h.current) * Math.min(1, Math.min(dt, 0.05) * 0.5); const op = 0.32 + 0.14 * Math.sin(t * 5) * (k.current > 0.02 ? 1 : 0); kjaftur.current.forEach((m, i) => { if (m) m.rotation.z = (i ? -1 : 1) * op }); pilar.current.forEach((m) => { if (m) m.opacity = 0.12 + 0.88 * S(k.current, 0, 0.35) }); if (tappi.current) { tappi.current.position.set(1.02, -0.75 + 1.5 * (1 - l.current), 0.95); tappi.current.scale.setScalar(Math.max(0.001, l.current)); tappi.current.rotation.set(t * 0.2, 0.4, 0) } })
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <Agnir n={N} litur="#fff" ljos={0.02} lita={(i, c) => { const u = (UTIMI.t * 0.075 + i / N) % 1; c.copy(bl); if (slembi(i, 341) >= k.current) c.lerp(l.current > 0.5 ? xan : gul, S(u, 0.56, 0.64)) }} f={(i, t, o) => { UTIMI.t = t; const u = (t * 0.075 + i / N) % 1, upp = slembi(i, 341) < k.current; (upp ? UPPLEID : NIDUR).getPointAt(u, w); o.position.set(w.x, w.y + 0.3 * (slembi(i, 342) - 0.5), w.z + 0.35 * (slembi(i, 343) - 0.5)); o.rotation.set(t * 0.8 + i, i, t * 0.4); o.scale.setScalar(1.15 * Math.min(1, u * 14, (1 - u) * 14)) }}><Purinnet /></Agnir>
    {/* HGPRT sem grípur púrínið */}
    <group position={[0.15, 1.05, 0]}>{[1, -1].map((s, i) => <mesh key={s} ref={(m) => { kjaftur.current[i] = m }} rotation={[0, 0, s * 0.3]} raycast={() => null}><sphereGeometry args={[0.72, 44, 24, 0, Math.PI * 2, i ? Math.PI / 2 : 0, Math.PI / 2]} /><meshPhysicalMaterial ref={(m) => { if (m) pilar.current[i] = m }} color={ENSIM} transparent roughness={0.6} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>)}</group>
    {/* Xantínoxídasi, göng sem breyta púríni í þvagsýru */}
    <group position={[1.02, -0.98, 0.1]} rotation={[0, 0, -0.12]}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><torusGeometry args={[0.42, 0.2, 20, 48]} /><Mott c={OXID} /></mesh><mesh rotation={[0, Math.PI / 2, 0]} raycast={() => null}><torusGeometry args={[0.45, 0.21, 20, 48]} /><Mott c={OXID} /></mesh></group>
    <mesh ref={tappi} raycast={() => null}><icosahedronGeometry args={[0.3, 1]} /><meshPhysicalMaterial color={LYF} emissive={LYF} emissiveIntensity={0.15} roughness={0.5} /></mesh>
    {/* Nálar úr þvagsýru hrannast upp */}
    <Agnir n={110} litur={SYRA} ljos={0.08} f={(i, _t, o) => { const s = S(h.current * 110 - i, 0, 3); if (s < 0.03) return false; const q = i / 110, r = 0.95 * Math.sqrt(slembi(i, 344)) * (1 - 0.4 * q); o.position.set(2.75 + r * Math.cos(i * 2.4), -2.05 + 0.85 * q, 0.2 + 0.6 * r * Math.sin(i * 2.4)); o.rotation.set(i * 1.3, i * 0.7, 0.6 + (slembi(i, 345) - 0.5) * 2.2); o.scale.setScalar(s) }}><coneGeometry args={[0.035, 0.62, 5]} /></Agnir>
    <group position={[2.65, 1.45, 0]}><Helix n={26} r={0.24} snun={9} k={0.05} litir={[PURIN, '#b0a0d8']} f={(u, o) => { o.set(-0.75 + u * 1.7, 0.1 * Math.sin(u * 4), 0) }} /></group>
    <Merki position={[-3.1, 0.65, 0.3]} texti="Púrín" flokkur="daufur" /><Merki position={[0.05, 2.05, 0]} texti="HGPRT" flokkur="daufur" /><Merki position={[2.65, 2.05, 0]} texti="DNA og RNA" flokkur="daufur" /><Merki position={[-0.35, -1.75, 0]} texti="Xantínoxídasi" flokkur="daufur" /><Merki position={[3.15, -0.75, 0.3]} texti="Þvagsýra" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
const UTIMI = { t: 0 }
export const Endurvinnslan = ({ v }: Senueigindi) => <Vinnslan virkni={v ? 0 : 0.88} lykill={v} merki={v ? 'Allt fer í þvagsýru' : 'Mest er notað aftur'} />
export const Lyfid = ({ v }: Senueigindi) => <Vinnslan virkni={0} lyf={v} lykill={v} merki={v ? 'Minni þvagsýra myndast' : 'Þvagsýran hrannast upp'} />
export const Litrofid = ({ v }: Senueigindi) => <Vinnslan virkni={[0.88, 0.3, 0][v]} lykill={v} merki={['Fullt af virku ensími', 'Svolítið er eftir', 'Nánast ekkert er eftir'][v]} />

/* ---------- Kristallar í nýrum og liðum ---------- */
export function Kristallar({ v }: Senueigindi) {
  const g = useNet('likami'), n = useMjukt(v ? 0 : 1, 1.6), hn = useRef<THREE.Group>(null), hl = useRef<THREE.Group>(null), bein = useMemo(() => new THREE.LatheGeometry(new THREE.CatmullRomCurve3([[0.001, 0], [0.6, 0.02], [0.98, 0.25], [1.02, 0.6], [0.72, 1.05], [0.55, 1.6], [0.52, 2.4]].map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(60).map((q) => new THREE.Vector2(Math.max(0.001, q.x), q.y)), 48), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (hn.current) { hn.current.visible = n.current > 0.03; hn.current.scale.setScalar(2.05 * Math.max(0.001, n.current)); hn.current.rotation.y = 0.3 * Math.sin(t * 0.5) } if (hl.current) { hl.current.visible = n.current < 0.97; hl.current.scale.setScalar(Math.max(0.001, 1 - n.current)); hl.current.rotation.y = 0.25 * Math.sin(t * 0.5) } })
  return <Rammi y={0.35} snu={[0.08, -0.1, 0]}>
    <group ref={hn}><group position={[0, -1.785, 0]}><mesh geometry={g.nyru} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b0605a" transparent opacity={0.4} depthWrite={false} roughness={0.7} envMapIntensity={0.3} /></mesh>
      <Agnir n={70} litur={SYRA} ljos={0.12} f={(i, t, o) => { const h = i % 2 ? 1 : -1, a = i * 2.4, r = Math.sqrt(slembi(i, 351)); o.position.set(h * (0.5 + 0.1 * Math.cos(a) * r), 1.785 + 0.32 * Math.sin(a) * r + 0.004 * Math.sin(t * 2 + i), -0.04 + 0.06 * (slembi(i, 352) - 0.5)); o.rotation.set(i, i * 2, i * 3); o.scale.setScalar(0.5 + 0.9 * slembi(i, 353)) }}><octahedronGeometry args={[0.036, 0]} /></Agnir></group></group>
    <group ref={hl}>{[0, 1].map((i) => <group key={i} rotation={[0, 0, i ? Math.PI : 0]}><mesh geometry={bein} position={[0, 0.2, 0]} raycast={() => null}><meshStandardMaterial color="#c0b098" roughness={0.95} envMapIntensity={0.25} /></mesh><mesh position={[0, 0.2, 0]} scale={[1.03, 0.36, 1.03]} rotation={[Math.PI, 0, 0]} raycast={() => null}><sphereGeometry args={[0.92, 44, 20, 0, Math.PI * 2, 0, Math.PI / 2.2]} /><Mott c="#7a98a8" transparent opacity={0.55} depthWrite={false} /></mesh></group>)}
      <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={5} raycast={() => null}><torusGeometry args={[1.05, 0.36, 20, 60]} /><meshPhysicalMaterial color="#c0584a" transparent opacity={0.3} depthWrite={false} roughness={0.7} /></mesh>
      <Agnir n={80} litur={SYRA} ljos={0.12} f={(i, t, o) => { const a = i * 2.4, r = 0.8 + 0.45 * slembi(i, 354); o.position.set(Math.cos(a) * r, 0.42 * (slembi(i, 355) - 0.5) + 0.01 * Math.sin(t * 2 + i), Math.sin(a) * r); o.rotation.set(i * 1.7, i, i * 0.6) }}><coneGeometry args={[0.028, 0.42, 5]} /></Agnir></group>
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'Kristallar í liðum: þvagsýrugigt' : 'Steinar og kristallar í nýrum'} flokkur="fremst" />
  </Rammi>
}

export const Dopaminid = ({ v }: Senueigindi) => <Taugamot m={v ? { magn: 0.22, ferja: 0.35, brot: 0.5, los: 0.2 } : { magn: 0.85, ferja: 0.9, brot: 0.5, los: 1 }} litur={DOPA} vidt="#6a88c8" efni="Dópamín" vidtaki="Viðtakar" lykill={v} merki={v ? '60 til 80% minna dópamín' : 'Djúpkjarnar fá nóg dópamín'} />
export const MYND = (() => { const p = [[0.001, 0], [0.13, 0], [0.145, 0.05], [0.12, 0.3], [0.15, 0.52], [0.155, 0.62], [0.11, 0.7], [0.05, 0.735], [0.05, 0.76], [0.1, 0.81], [0.115, 0.87], [0.1, 0.94], [0.055, 0.985], [0.001, 1]]; return new THREE.LatheGeometry(new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(80).map((q) => new THREE.Vector2(Math.max(0.001, q.x), q.y)), 40) })()
const ARMAR = [-1, 1].map((h) => new THREE.CatmullRomCurve3([[0.5, 0.75, 0], [1.05, 0.3, 0.15], [1.45, -0.35, 0.4], [1.7, -0.95, 0.6]].map(([x, y, z]) => new THREE.Vector3(h * x, y, z))))
/** Hvötin hleypur niður í hendurnar. v 1: mjúkar hlífar renna upp á þær og hún hljóðnar. */
export function Hlifarnar({ v }: Senueigindi) {
  const k = useMjukt(v, 1.1), hlif = useRef<(THREE.Group | null)[]>([]), t0 = useRef(0)
  const arm = useMemo(() => ARMAR.map((c) => new THREE.TubeGeometry(c, 48, 0.15, 18)), []), snu = useMemo(() => ARMAR.map((c) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.getTangent(0.85))), [])
  useFrame((_, dt) => { t0.current += Math.min(dt, 0.05) * (1 - 0.75 * k.current); hlif.current.forEach((m, i) => { if (!m) return; m.visible = k.current > 0.03; ARMAR[i].getPoint(0.84, m.position); m.position.addScaledVector(ARMAR[i].getTangent(0.85), 1.3 * (1 - S(k.current, 0, 1))); m.scale.setScalar(Math.max(0.001, S(k.current, 0, 0.5))) }) })
  return <Rammi y={0.35} snu={[0.06, -0.12, 0]}>
    <mesh geometry={MYND} position={[0, -2, 0]} scale={4.2} raycast={() => null}><meshStandardMaterial color="#7a6a98" roughness={0.9} envMapIntensity={0.3} /></mesh>
    {arm.map((g, i) => <group key={i}><mesh geometry={g} raycast={() => null}><meshStandardMaterial color="#7a6a98" roughness={0.9} envMapIntensity={0.3} /></mesh>
      <mesh position={ARMAR[i].getPoint(1)} raycast={() => null}><sphereGeometry args={[0.25, 32, 24]} /><meshStandardMaterial color="#8a7aa8" roughness={0.9} envMapIntensity={0.3} /></mesh>
      <group ref={(m) => { hlif.current[i] = m }} quaternion={snu[i]}><mesh raycast={() => null}><capsuleGeometry args={[0.33, 0.75, 16, 36]} /><meshStandardMaterial color="#4a8a9a" roughness={0.95} envMapIntensity={0.25} /></mesh></group></group>)}
    <Agnir n={44} litur="#e0703a" ljos={0.3} f={(i, _t, o) => { const u = (slembi(i, 351) + t0.current * 0.42) % 1, h = i % 2; if (i >= 44 - 32 * k.current) return false; if (u < 0.25) { const q = u / 0.25; o.position.set((h ? 1 : -1) * 0.5 * q * q, 1.65 - 0.9 * q, 0.5 - 0.3 * q) } else ARMAR[h].getPoint((u - 0.25) / 0.75, o.position); const w = 0.2 * (1 - k.current * 0.6); o.position.x += w * (slembi(i, 352) - 0.5); o.position.y += w * (slembi(i, 353) - 0.5); o.position.z += 0.2; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><icosahedronGeometry args={[0.085, 1]} /></Agnir>
    <Merki key={v} position={[0, -2.65, 0]} texti={v ? 'Hlífar veita ró' : 'Hvöt sem ræðst ekki við'} flokkur="fremst" />
  </Rammi>
}
export const Aldurinn = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[50, 95][v]} lit={['#c8a050', '#d87a60'][v]} />
export const Erfdir = ({ v }: Senueigindi) => <Xerfdir v={v} haed={-0.34} merki={[['Heilt gen', 'Lesch-Nyhan'], ['Heilt gen', 'Arfberi']]} />
export const Snemma = () => <Punktar n={3} b={3} lit={2} c="#6ab8a0" merki="2 af 3 sluppu við sjálfsskaða" />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={SYRA} merki="1 af 235.000 til 380.000" />
