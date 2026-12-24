import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import LEIDIR from '../data/brisleidir.json'
import { BRISHLUTAR } from '../data/organs'
import { LIFFAERI } from '../liffaerin/gogn'
import { useVef } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

type P3 = [number, number, number]
const L = LEIDIR as unknown as Record<'bris' | 'bladra' | 'lifur' | 'inn' | 'skeifa', P3[]>
const OP: P3 = [-0.54, -0.236, -0.003], INNI: P3 = [-0.65, -0.27, -0.01]
const UT = [...L.skeifa.slice(Math.floor(L.skeifa.length * 0.4))]
const SAFI = [...L.bris, INNI], GALL = [...L.bladra, INNI]
const V = (id: string) => LIFFAERI.find((l) => l.id === id)!.e as Vefjagerd
const AE = (id: string): Vefjagerd => { const h = BRISHLUTAR.find((x) => x.id === id)!; return { a: h.litur, b: h.flokkur === 'Bláæðar' ? '#22407a' : '#9c2622', tid: 9, hryf: 0.004 } }
const EFNI = (id: string): Vefjagerd => ['bris', 'milta', 'magi', 'lifur', 'gallbladra', 'nyru', 'skeifugorn'].includes(id) ? V(id) : id === 'brisras' ? { a: '#ffe08a', b: '#d8a040', tid: 8, hryf: 0.003 } : id === 'gallras' ? { a: '#a8c04a', b: '#6a8a2a', tid: 8, hryf: 0.003 } : id === 'hryggur' ? { a: '#e8dcc0', b: '#c0a880', tid: 6, hryf: 0.008 } : AE(id)
useGLTF.preload('./models/bris.glb', false, false)
function useBris() {
  const { scene } = useGLTF('./models/bris.glb', false, false)
  return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene])
}
function Hlutur({ id, geo, birta, valid, onVelja, efni }: { id: string; geo: THREE.BufferGeometry; birta: number; valid?: boolean; onVelja?: (id: string) => void; efni?: (m: THREE.MeshPhysicalMaterial) => void }) {
  const m = useMemo(() => { const m = vefjaefni({ ...EFNI(id), gegn: 0.99 }) as THREE.MeshPhysicalMaterial; m.opacity = 0; return m }, [id]), r = useRef<THREE.Mesh>(null), [yfir, setYfir] = useState(false), smell = !!onVelja && birta > 0.3
  useFrame((_, dt) => { const k = Math.min(1, dt * 6); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.6; m.emissiveIntensity += ((valid ? 0.22 : yfir ? 0.18 : 0.01) - m.emissiveIntensity) * k; efni?.(m); if (r.current) r.current.visible = m.opacity > 0.015 })
  const vb = smell ? { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja!(id) } }, onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' }, onPointerOut: () => { setYfir(false); document.body.style.cursor = '' } } : { raycast: () => null }
  return <mesh key={smell ? 's' : 'o'} ref={r} geometry={geo} material={m} renderOrder={birta > 0.6 ? 1 : 3} {...vb} />
}
/* ---------- Nágrannar ---------- */
export type Sjonarhorn = 'allt' | 'gangar' | 'slag' | 'blaa'
const flokk = (f: string) => BRISHLUTAR.filter((h) => h.flokkur === f).map((h) => h.id)
/** Hvað sést í hverju sjónarhorni. Tölurnar eru gegnsæi. */
export const SYN: Record<Sjonarhorn, Record<string, number>> = {
  allt: { ...Object.fromEntries(BRISHLUTAR.filter((h) => h.synilegt).map((h) => [h.id, 1])), nyru: 1, magi: 0.13, lifur: 0.13 },
  gangar: { bris: 0.3, brisras: 1, gallras: 1, gallbladra: 1, skeifugorn: 0.5, lifur: 0.13 },
  slag: { bris: 0.35, milta: 1, skeifugorn: 0.5, ...Object.fromEntries(flokk('Slagæðar').map((x) => [x, 1])) },
  blaa: { bris: 0.35, milta: 1, skeifugorn: 0.5, ...Object.fromEntries(flokk('Bláæðar').map((x) => [x, 1])) },
}
/** Í yfirlitinu fá aðeins líffærin og stóru æðarnar nafn. Hinar æðarnar hafa sín sjónarhorn. */
const HELSTU = ['bris', 'skeifugorn', 'gallbladra', 'milta', 'nyru', 'osaed', 'portaed', 'miltisslagaed']
export function Nagrannar({ syn, valid, onVelja, nofn, merki }: { merki: boolean; syn: Sjonarhorn; valid: string; onVelja: (id: string) => void; nofn: boolean }) {
  const g = useBris(), S = SYN[syn]
  const mid = useMemo(() => Object.fromEntries(Object.entries(g).map(([n, x]) => { const p = x.attributes.position, m = new THREE.Vector3(), v = new THREE.Vector3(), b = new THREE.Vector3(); for (let i = 0; i < p.count; i++) m.add(v.fromBufferAttribute(p, i)); m.divideScalar(p.count); let d = 9; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const e = v.distanceToSquared(m) - v.z * 0.02; if (e < d) { d = e; b.copy(v) } } return [n, b.toArray() as P3] })), [g])
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return <group>
    {Object.entries(g).map(([n, x]) => <Hlutur key={n} id={n} geo={x} birta={n === valid ? Math.max(0.35, S[n] ?? 0) : S[n] ?? 0} valid={n === valid} onVelja={onVelja} />)}
    {nofn ? <Nofn listi={Object.keys(S).filter((n) => S[n] > 0.2 && mid[n] && (syn !== 'allt' || HELSTU.includes(n))).map((n) => ({ id: n, p: mid[n], texti: BRISHLUTAR.find((h) => h.id === n)!.nafn }))} onSmell={onVelja} /> : merki && <Merki position={mid[valid]} hlid={40} texti={BRISHLUTAR.find((h) => h.id === valid)!.nafn} flokkur="lina fremst" />}
  </group>
}
/* ---------- Safar og bilanir ---------- */
export type Bilun = 'steinn' | 'bolga' | 'krabbi' | 'hring'
const Steinn = () => { const e = useVef({ a: '#f0d060', b: '#8a6a1a', tid: 26, hryf: 0.01 }), g = useMemo(() => { const g = new THREE.IcosahedronGeometry(0.062, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.12 * Math.sin(x * 70 + 1) * Math.sin(y * 60) + 0.08 * Math.sin(z * 90); p.setXYZ(i, x * k, y * k * 0.85, z * k) } g.computeVertexNormals(); return g }, []); return <mesh geometry={g} material={e} position={[-0.52, -0.222, 0.0]} /> }
const Krabbi = () => {
  const e = useVef({ a: '#8a5a7a', b: '#3a1a34', tid: 14, hryf: 0.03 }), r = useRef<THREE.Mesh>(null), g = useMemo(() => { const g = new THREE.IcosahedronGeometry(0.16, 24), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const q = v.clone().multiplyScalar(19); v.multiplyScalar(1 + 0.16 * Math.sin(q.x + 2 * Math.sin(q.y)) * Math.sin(q.y * 1.3) + 0.1 * Math.sin(q.z * 2.1 + q.x)); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }, [])
  useFrame(({ clock }, dt) => { if (r.current) { const s = Math.min(1, r.current.scale.x + dt * 0.25); r.current.scale.setScalar(s * (1 + 0.004 * Math.sin(clock.elapsedTime * 2))) } })
  return <mesh ref={r} geometry={g} material={e} position={[-0.36, -0.06, 0.17]} scale={0.05} />
}
/** Brisvefur sem umlykur skeifugörnina, þverskurður hringsins mótaður eftir görninni. */
const Hringur = () => {
  const e = useMemo(() => vefjaefni(V('bris')), []), g = useMemo(() => {
    const g = new THREE.TorusGeometry(0.235, 0.075, 40, 96), p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.07 * Math.sin(Math.atan2(y, x) * 11 + z * 20) + 0.05 * Math.sin(x * 60) * Math.sin(y * 50); p.setXYZ(i, x * (0.9 + 0.1 * k), y * (0.9 + 0.1 * k), z * k * 1.35) } g.computeVertexNormals(); return g
  }, [])
  return <mesh geometry={g} material={e} position={[-0.63, -0.1, -0.005]} rotation={[Math.PI / 2 - 0.1, 0.05, 0]} />
}
export function Safar({ bordar, bilun, nofn }: { bordar: boolean; bilun: Bilun | null; nofn: boolean }) {
  const g = useBris(), op = useRef(0), bolga = useRef(0), gb = useRef<THREE.Group>(null), hv = useRef<THREE.Group>(null), br = useRef<THREE.Group>(null), hvE = useVef({ a: '#e8706a', b: '#8a2a2a', tid: 12, hryf: 0.01 })
  const stifl = bilun === 'steinn', veikt = bilun === 'bolga' || stifl, flaedi = bordar && !stifl && bilun !== 'krabbi'
  const mg = useMemo(() => { g.gallbladra.computeBoundingBox(); return g.gallbladra.boundingBox!.getCenter(new THREE.Vector3()) }, [g])
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), t = clock.elapsedTime
    op.current += ((flaedi ? 1 : 0) - op.current) * dt * 1.6; bolga.current += ((veikt ? 1 : 0) - bolga.current) * dt * (stifl ? 0.35 : 0.8)
    // Gallblaðran dregst saman eftir máltíð og fyllist á milli mála.
    if (gb.current) { const s = (stifl ? 1.12 : 1.05) - 0.3 * op.current; gb.current.scale.setScalar(gb.current.scale.x + (s - gb.current.scale.x) * dt * 0.9) }
    if (hv.current) { const s = 0.72 + 0.6 * op.current; hv.current.scale.set(s, s, 1) }
    if (br.current) br.current.scale.setScalar(1 + bolga.current * (0.05 + 0.012 * Math.sin(t * 3)))
  })
  const lita = (m: THREE.MeshPhysicalMaterial) => { const u = m.userData.u; u.vSr.value.setScalar(3); u.vSl.value.set('#d2302a'); u.vSk.value = bolga.current * 0.72 }
  const sh = (id: string, birta: number) => <Hlutur id={id} geo={g[id]} birta={birta} />
  return <group>
    <group ref={br}><Hlutur id="bris" geo={g.bris} birta={bilun === 'hring' ? 1 : bilun ? 0.55 : 0.36} efni={lita} /></group>
    {sh('brisras', 0.55)}{sh('gallras', 0.5)}{sh('skeifugorn', bilun === 'hring' ? 1 : 0.42)}{sh('lifur', bilun === 'krabbi' ? 0.3 : 0.14)}{sh('milta', bilun === 'krabbi' ? 0.3 : 0)}{sh('portaed', bilun === 'krabbi' ? 0.8 : 0)}
    <group ref={gb} position={mg}><group position={[-mg.x, -mg.y, -mg.z]}>{sh('gallbladra', 0.95)}</group></group>
    {bilun !== 'hring' && <><Fljot leid={SAFI} n={110} litur="#7ce0ff" ljos={1.1} r={0.017} dreif={0.012} hradi={0.16} magn={() => (veikt ? 0 : 0.06 + op.current)} />
      <Fljot leid={GALL} n={70} litur="#c8f03a" ljos={0.8} r={0.018} dreif={0.014} hradi={0.2} magn={() => op.current} />
      <Fljot leid={L.inn} n={36} litur="#c8f03a" ljos={0.8} r={0.016} dreif={0.012} hradi={0.16} magn={() => (stifl ? 0.4 : 1 - op.current * 0.9)} />
      <Fljot leid={[...L.lifur, INNI]} n={26} litur="#c8f03a" ljos={0.8} r={0.016} dreif={0.012} hradi={0.14} magn={() => op.current * 0.8} />
      <Fljot leid={UT} n={60} litur="#b8f090" ljos={0.6} r={0.018} dreif={0.04} hradi={0.2} magn={() => op.current} />
      <group position={OP} rotation={[0, Math.PI / 2 - 0.35, 0]}><group ref={hv}><mesh material={hvE}><torusGeometry args={[0.055, 0.02, 20, 40]} /></mesh></group></group></>}
    {veikt && <Agnir n={90} litur="#ffe04a" ljos={1.4} r={0.014} f={(i, t, o) => { const l = L.bris[Math.floor(slembi(i) * 39)], u = (slembi(i, 1) + t * 0.22) % 1, a = slembi(i, 2) * 6.28, r = u * 0.16; if (slembi(i, 3) > bolga.current) return false; o.position.set(l[0] + Math.cos(a) * r * 0.5, l[1] + Math.sin(a) * r, l[2] + Math.cos(a * 2) * r * 0.6); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 3)) }} />}
    {stifl && <Steinn />}{bilun === 'krabbi' && <><Krabbi /><Fljot leid={[[-0.33, 0.02, 0.16], [-0.26, 0.2, 0.12], [-0.25, 0.42, 0.14], [-0.3, 0.66, 0.16], [-0.5, 0.85, 0.15]]} n={16} litur="#c070b0" ljos={0.7} r={0.02} dreif={0.03} hradi={0.1} magn={() => mjuk(0, 1, 1)} /></>}
    {bilun === 'hring' && <Hringur />}
    {nofn && (bilun === 'hring' ? <><Merki position={[-0.87, -0.1, 0.05]} hlid={-40} texti="Hringur úr brisvef" flokkur="lina fremst" /><Merki position={[-0.68, -0.42, 0.05]} hlid={-50} texti="Skeifugörn" flokkur="lina" /></>
      : bilun === 'krabbi' ? <><Merki position={[-0.36, -0.2, 0.25]} hlid={36} texti="Æxli í brishöfði" flokkur="lina fremst" /><Merki position={[-0.6, 0.9, 0.2]} hlid={-40} texti="Lifur" flokkur="lina" /><Merki position={[-0.25, 0.42, 0.14]} hlid={50} texti="Portæð" flokkur="lina" /></>
        : <><Merki position={[mg.x, mg.y, 0.4]} hlid={-60} texti="Gallblaðra" flokkur="lina" /><Merki position={[-0.4, 0.05, -0.1]} hlid={-110} texti="Sameiginleg gallrás" flokkur="lina" /><Merki position={L.bris[8]} hlid={54} texti="Brisrás" flokkur="lina" />
          {stifl ? <Merki position={[-0.52, -0.25, 0]} hlid={-70} texti="Gallsteinn" flokkur="lina fremst" /> : <Merki position={[-0.54, -0.26, 0.03]} hlid={-70} texti={bordar ? 'Hringvöðvi opinn' : 'Hringvöðvi lokaður'} flokkur={bordar ? 'lina fremst' : 'lina'} />}<Merki position={UT[UT.length - 2]} hlid={34} texti="Skeifugörn" flokkur="lina" /></>)}
  </group>
}
