import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF, type CameraControls } from '@react-three/drei'
import * as THREE from 'three'
import LEIDIR from '../data/leidir.json'
import { ferill } from '../blodras/Ferdalag'
import Kroppur, { HEITI, type KroppStada } from '../heim/Kroppur'
import { Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
export type Matur = 'kolvetni' | 'protein' | 'fita' | 'samloka'
export type Stod = 'munnur' | 'velinda' | 'magi' | 'skeifa' | 'tharmar' | 'frasog' | 'ristill'
export const EFNI = { kolvetni: '#ffc83d', protein: '#ff6f91', fita: '#cfe88a' }
const L = LEIDIR as unknown as { port: Record<string, P3[]> }
const LEID: Record<Stod, { p: P3[]; d: number }> = {
  munnur: { p: [[0, 6.12, 1.15], [0, 6.12, 0.75], [0, 6.1, 0.45]], d: 6 },
  velinda: { p: [[0, 6.1, 0.45], [0, 5.85, 0.12], [0, 5.3, -0.05], [0.02, 4.4, -0.12], [0.08, 3.5, -0.1], [0.2, 3.1, 0]], d: 9 },
  magi: { p: [[0.2, 3.1, 0], [0.55, 2.92, 0.2], [0.78, 2.6, 0.35], [0.62, 2.3, 0.45]], d: 6.5 },
  skeifa: { p: [[0.62, 2.3, 0.45], [0.25, 2.15, 0.45], [-0.12, 2.22, 0.35], [-0.3, 2.05, 0.2], [-0.33, 1.75, 0.12]], d: 5.8 },
  tharmar: { p: [[-0.33, 1.75, 0.12], [-0.05, 1.5, 0.1], [0.4, 1.7, 0.2], [0.75, 1.35, 0.4], [0.2, 1.15, 0.6], [-0.3, 0.95, 0.6], [0.3, 0.75, 0.62], [0.7, 0.5, 0.5], [0.1, 0.35, 0.6]], d: 7 },
  frasog: { p: [[0.1, 0.35, 0.6], [-0.2, 0.25, 0.55], [0.05, 0.1, 0.5]], d: 11.5 },
  ristill: { p: [[0.05, 0.1, 0.5], [-0.6, -0.05, 0.35], [-0.95, 0.1, 0.1], [-1.02, 0.9, 0], [-0.95, 1.55, 0.05], [-0.4, 1.35, 0.45], [0.4, 1.5, 0.5], [1, 1.95, 0], [1.05, 1.1, -0.2], [0.98, 0.2, -0.05], [0.6, -0.35, 0.05], [0.15, -0.35, -0.2], [0, -0.75, -0.5]], d: 9 },
}
/** Safi sem kemur í meltingarveginn á hverri stöð, og hvaðan. */
const SAFI: Partial<Record<Stod, { litur: string; leid: P3[]; n: string; f?: Matur }[]>> = {
  munnur: [{ litur: '#8fd8ff', n: 'Munnvatn', leid: [[0.45, 6.15, 0.3], [0.3, 6.05, 0.5], [0, 6.1, 0.55]] }],
  magi: [{ litur: '#ff8a5a', n: 'Magasafi', leid: [[1.02, 2.75, 0.3], [0.85, 2.6, 0.38], [0.62, 2.35, 0.45]] }],
  skeifa: [{ litur: '#ffb347', n: 'Brissafi', leid: [[0.95, 2.05, 0.05], [0.4, 1.98, 0.2], [-0.05, 1.85, 0.25], [-0.3, 1.78, 0.15]] }, { litur: '#9fc93a', n: 'Gall', leid: [[-0.62, 2.35, 0.6], [-0.4, 2.4, 0.35], [-0.18, 2.1, 0.2], [-0.3, 1.8, 0.15]], f: 'fita' }],
}
const BLOD: P3[] = [[0.05, 0.1, 0.5], [-0.2, 0.55, 0.35], ...L.port.tharmar.slice(5), [-0.4, 2.75, 0.4]]
const VESSI: P3[] = [[0.05, 0.1, 0.5], [0.05, 0.9, 0.1], [0.03, 1.9, -0.25], [0.02, 3.2, -0.38], [0.08, 4.3, -0.35], [0.3, 4.85, -0.05], [0.42, 4.95, 0.22], [0.2, 4.8, 0.3]]
const N = 84

/** Fæðan ferðast um meltingarveginn. brot segir hve langt niðurbrotið er komið, 0 til 1. */
export function Maltid({ matur, stod, ferd, brot, onKomid }: { matur: Matur; stod: Stod; ferd: boolean; brot: number; onKomid: () => void }) {
  const cu = useMemo(() => Object.fromEntries(Object.entries(LEID).map(([k, l]) => [k, ferill(l.p)])) as Record<Stod, THREE.CatmullRomCurve3>, []), blod = useMemo(() => ferill(BLOD), []), vessi = useMemo(() => ferill(VESSI), [])
  const u = useRef(0), sid = useRef(''), buid = useRef(false), ref = useRef<THREE.InstancedMesh>(null), t = useRef(0), b = useRef(0)
  const controls = useThree((s) => s.controls) as CameraControls | null
  const w = useMemo(() => ({ o: new THREE.Object3D(), p: new THREE.Vector3(), q: new THREE.Vector3(), c: new THREE.Color() }), [])
  const teg = (i: number) => (matur === 'samloka' ? (['kolvetni', 'protein', 'fita'] as const)[i % 3] : matur)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), m = ref.current, key = matur + stod
    t.current += dt
    if (sid.current !== key) { sid.current = key; u.current = 0; buid.current = false }
    const c = cu[stod], l = c.getLength()
    if (ferd && !buid.current) { u.current = Math.min(1, u.current + dt / (stod === 'frasog' ? 5 : Math.max(2, l / 1.3))); if (u.current >= 1) { buid.current = true; onKomid() } }
    b.current += ((ferd && u.current > 0.55 ? brot : b.current) - b.current) * Math.min(1, dt * 1.4)
    c.getPointAt(u.current, w.p)
    if (m) {
      const B = b.current, bolus = 0.13 + 0.09 * B
      for (let i = 0; i < N; i++) {
        const tg = teg(i), a = i * 2.39996 + t.current * 0.5, d = Math.sqrt((i + 0.5) / N), h = 1 - (2 * (i + 0.5)) / N
        let s = THREE.MathUtils.lerp(0.075, 0.034, B)
        if (stod === 'frasog' && u.current > 0.12) {
          const x = Math.min(0.999, Math.max(0, (u.current - 0.12) / 0.88) * 1.5 - slembi(i) * 0.5)
          if (x <= 0) { w.o.position.copy(w.p) } else (tg === 'fita' ? vessi : blod).getPointAt(x, w.o.position)
          w.o.position.x += Math.cos(a) * d * 0.07; w.o.position.y += h * 0.07; w.o.position.z += Math.sin(a) * d * 0.07; s = 0.045
        } else {
          // Í þörmunum dreifist úr maukinu eftir leiðinni.
          const y = Math.min(1, Math.max(0, u.current - slembi(i) * 0.3 * B * (stod === 'magi' ? 0.3 : 1))); c.getPointAt(y, w.o.position)
          const rr = Math.sqrt(Math.max(0, 1 - h * h)); w.o.position.x += Math.cos(a) * rr * bolus; w.o.position.y += h * bolus; w.o.position.z += Math.sin(a) * rr * bolus
        }
        if (stod === 'ristill' && i % 3) s *= 0.7
        w.o.rotation.set(a, i, 0); w.o.scale.setScalar(s); w.o.updateMatrix(); m.setMatrixAt(i, w.o.matrix)
        m.setColorAt(i, w.c.set(stod === 'ristill' ? '#a5733e' : EFNI[tg]))
      }
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
    if (controls) { const f = stod === 'frasog' ? mjuk(0.1, 0.4, u.current) : 0; void controls.moveTo(w.p.x, w.p.y + f * (matur === 'fita' || matur === 'samloka' ? 2.4 : 1.4), w.p.z, true); void controls.dollyTo(ferd ? LEID[stod].d : Math.max(5, LEID[stod].d - 1), true) }
  })
  const LIF: Partial<Record<Stod, string[]>> = { magi: ['magi'], skeifa: ['bris', 'magi', 'lifur'], tharmar: ['smatharmar'], frasog: matur === 'fita' ? ['smatharmar'] : ['smatharmar', 'lifur'], ristill: ['ristill'] }
  const s: KroppStada = useMemo(() => ({ birta: (n) => (LIF[stod]?.includes(n) ? (n === 'bris' ? 0.9 : n === 'lifur' ? 0.4 : 0.42) : ['magi', 'smatharmar', 'ristill'].includes(n) ? 0.13 : 0.05), valid: [], merki: false, aed: () => [0.06, 0], portaed: stod === 'frasog' && matur !== 'fita', hud: 0.9 }), [stod, matur])
  const fremst = ferd && stod === 'frasog'
  return (
    <>
      <Kroppur s={s} /><Aukaliffaeri gall={stod === 'skeifa' ? 0.95 : 0.1} />
      <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={7}><icosahedronGeometry args={[1, 3]} /><meshPhysicalMaterial roughness={0.35} clearcoat={0.6} envMapIntensity={0.4} depthTest={false} transparent /></instancedMesh>
      {ferd && SAFI[stod]?.filter((x) => !x.f || x.f === matur || matur === 'samloka').map((x) => <group key={x.n}><Fljot leid={x.leid} litur={x.litur} n={46} r={0.032} ljos={0.9} hradi={0.35} dreif={0.05} magn={() => (u.current > 0.4 ? 1 : 0)} /><Merki position={x.leid[0]} hlid={x.leid[0][0] > 0 ? 24 : -24} texti={x.n} flokkur="lina" /></group>)}
      {fremst && matur !== 'fita' && <Merki position={[-0.6, 2.75, 0.5]} hlid={-30} texti="Um portæð til lifrar" flokkur="lina" />}
      {fremst && (matur === 'fita' || matur === 'samloka') && <Merki position={[0.42, 4.95, 0.22]} hlid={30} texti="Um brjóstrás í vinstri neðanviðbeinsbláæð" flokkur="lina" />}
    </>
  )
}

const VEL = ferill([[0, 5.75, 0.05], [0, 5.2, -0.06], [0.02, 4.4, -0.12], [0.08, 3.5, -0.1], [0.22, 3.05, 0.02]])
/** Vélinda og munnhol eru teiknuð hér því þau vantar í líkanið. Gallblaðran er úr BodyParts3D. */
function Aukaliffaeri({ gall = 0.1, onVelja, valid }: { gall?: number; onVelja?: (n: string) => void; valid?: string }) {
  const { scene } = useGLTF('./models/bris.glb', false, false), [yfir, setYfir] = useState('')
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]), v = useMemo(() => new THREE.TubeGeometry(VEL, 60, 0.085, 18, false), [])
  const h = (n: string) => (onVelja ? { onClick: (e: { stopPropagation: () => void; delta: number }) => { if (e.delta < 6) { e.stopPropagation(); onVelja(n) } }, onPointerOver: () => { setYfir(n); document.body.style.cursor = 'pointer' }, onPointerOut: () => { setYfir(''); document.body.style.cursor = '' } } : { raycast: () => null })
  const e = (n: string, l: string, o: number) => <meshPhysicalMaterial color={l} emissive={l} emissiveIntensity={valid === n || yfir === n ? 0.35 : 0.05} roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} transparent opacity={o} depthWrite={o > 0.6} />
  const o = onVelja ? 0.95 : 0.3
  return (
    <>
      <mesh geometry={v} renderOrder={1} {...h('velinda')}>{e('velinda', '#c9705f', o)}</mesh>
      <mesh position={[0, 6.12, 0.62]} scale={[0.26, 0.13, 0.3]} renderOrder={1} {...h('munnur')}><sphereGeometry args={[1, 32, 20]} />{e('munnur', '#d9596a', o)}</mesh>
      <group position={[0.12, 1.95, 0.3]}><mesh geometry={g.gallbladra} renderOrder={1} {...h('gallbladra')}>{e('gallbladra', '#7fae3a', onVelja ? 1 : gall)}</mesh>{gall > 0.5 && ['gallras', 'brisras'].map((n) => <mesh key={n} geometry={g[n]} raycast={() => null}><meshStandardMaterial color={n === 'gallras' ? '#9fc93a' : '#ffd27a'} emissive={n === 'gallras' ? '#7fa92a' : '#ffb347'} emissiveIntensity={0.5} /></mesh>)}</group>
    </>
  )
}
export const NOFN: Record<string, string> = { ...HEITI, munnur: 'Munnur', velinda: 'Vélinda', gallbladra: 'Gallblaðra' }
const MIDJA: Record<string, P3> = { munnur: [0, 6.12, 0.75], velinda: [0.05, 4.4, 0], magi: [0.7, 2.6, 0.5], lifur: [-0.6, 2.8, 0.5], gallbladra: [-0.5, 2.3, 0.6], bris: [0.6, 1.98, 0.35], smatharmar: [0.1, 0.8, 0.7], ristill: [1.05, 1, 0.1] }
/** Líffærin eru smellanleg. */
export function Liffaerakort({ valid, onVelja, nofn }: { valid: string; onVelja: (n: string) => void; nofn: boolean }) {
  const s: KroppStada = useMemo(() => ({ birta: (n) => (n === 'lifur' ? 0.75 : n === 'magi' ? 0.85 : ['bris', 'smatharmar', 'ristill'].includes(n) ? 1 : 0), valid: [valid], merki: false, aed: () => [0.05, 0], hud: 0.9 }), [valid])
  return <><Kroppur s={s} onVelja={onVelja} /><Aukaliffaeri onVelja={onVelja} valid={valid} />{nofn && Object.entries(MIDJA).map(([n, p]) => <Merki key={n} position={p} hlid={['lifur', 'gallbladra'].includes(n) ? -70 : 70} texti={NOFN[n]} flokkur={`lina ${n === valid ? '' : 'daufur'}`} onSmell={() => onVelja(n)} />)}</>
}
