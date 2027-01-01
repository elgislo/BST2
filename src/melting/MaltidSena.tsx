import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type { CameraControls } from '@react-three/drei'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import LEIDIR from '../data/leidir.json'
import { ferill } from '../blodras/Ferdalag'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { LIFFAERI } from '../liffaerin/gogn'
import { Eitt, helmingur } from '../liffaerin/Senur'
import { Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'

type P3 = [number, number, number]
export type Matur = 'kolvetni' | 'protein' | 'fita' | 'samloka' | 'mjolk'
export type Stod = 'munnur' | 'velinda' | 'magi' | 'skeifa' | 'tharmar' | 'frasog' | 'ristill'
export const EFNI = { kolvetni: '#ffc83d', protein: '#ff6f91', fita: '#cfe88a', mjolk: '#f3efe2' }
const L = LEIDIR as unknown as { port: Record<string, P3[]> }
export const LEID: Record<Stod, { p: P3[]; d: number }> = {
  munnur: { p: [[0, 6.12, 1.15], [0, 6.12, 0.75], [0, 6.1, 0.45]], d: 6 },
  velinda: { p: [[0, 6.1, 0.45], [0, 5.8, 0.16], [0, 5.3, 0.03], [0, 4.75, -0.08], [0, 4.1, -0.19], [0.01, 3.5, -0.12], [0.06, 3.1, 0.02], [0.2, 2.9, 0.18]], d: 9 },
  magi: { p: [[0.2, 2.9, 0.18], [0.55, 2.88, 0.25], [0.78, 2.6, 0.35], [0.62, 2.3, 0.45]], d: 6.5 },
  skeifa: { p: [[0.62, 2.3, 0.45], [0.15, 2.2, 0.5], [-0.28, 2.18, 0.48], [-0.52, 1.95, 0.4], [-0.54, 1.62, 0.36], [-0.25, 1.44, 0.3], [0.08, 1.54, 0.22], [0.28, 1.76, 0.18]], d: 5.8 },
  tharmar: { p: [[0.28, 1.76, 0.18], [0.6, 1.55, 0.35], [0.75, 1.25, 0.5], [0.2, 1.15, 0.6], [-0.3, 0.95, 0.6], [0.3, 0.75, 0.62], [0.7, 0.45, 0.5], [0.1, 0.35, 0.6]], d: 7 },
  frasog: { p: [[0.1, 0.35, 0.6], [-0.2, 0.25, 0.55], [0.05, 0.1, 0.5]], d: 11.5 },
  ristill: { p: [[0.05, 0.1, 0.5], [-0.4, 0.15, 0.45], [-0.68, 0.45, 0.34], [-0.95, 0.6, 0.24], [-0.98, 1.1, 0.22], [-0.9, 1.6, 0.26], [-0.8, 1.85, 0.4], [-0.45, 1.75, 0.75], [0, 1.6, 0.85], [0.45, 1.65, 0.8], [0.75, 1.9, 0.5], [0.84, 1.95, 0.26], [0.86, 1.5, 0.22], [0.92, 0.9, 0.16], [0.92, 0.4, 0.18], [0.7, 0.05, 0.1], [0.3, 0.1, 0.05], [0.05, -0.05, -0.2], [0.02, -0.4, -0.45], [0, -0.85, -0.5]], d: 9 },
}
/** Safi sem kemur í meltingarveginn á hverri stöð, og hvaðan. */
const SAFI: Partial<Record<Stod, { litur: string; leid: P3[]; n: string; f?: Matur }[]>> = {
  munnur: [{ litur: '#8fd8ff', n: 'Munnvatn', leid: [[0.45, 6.15, 0.3], [0.3, 6.05, 0.5], [0, 6.1, 0.55]] }],
  magi: [{ litur: '#ff8a5a', n: 'Magasafi', leid: [[1.02, 2.75, 0.3], [0.85, 2.6, 0.38], [0.62, 2.35, 0.45]] }],
  skeifa: [{ litur: '#ffb347', n: 'Brissafi', leid: [[0.95, 2.05, 0.05], [0.4, 1.98, 0.2], [-0.1, 1.85, 0.3], [-0.5, 1.78, 0.36]] }, { litur: '#9fc93a', n: 'Gall', leid: [[-0.45, 2.2, 0.65], [-0.34, 2.4, 0.4], [-0.25, 2.1, 0.32], [-0.5, 1.8, 0.36]], f: 'fita' }],
}
const BLOD: P3[] = [[0.05, 0.1, 0.5], [-0.2, 0.55, 0.35], ...L.port.tharmar.slice(5), [-0.4, 2.75, 0.4]]
const VESSI: P3[] = [[0.05, 0.1, 0.5], [0.05, 0.9, 0.1], [0.03, 1.9, -0.25], [0.02, 3.2, -0.38], [0.08, 4.3, -0.35], [0.3, 4.85, -0.05], [0.42, 4.95, 0.22], [0.2, 4.8, 0.3]]
const N = 84

/** Fæðan ferðast um meltingarveginn. brot segir hve langt niðurbrotið er komið, 0 til 1. */
/** gas: mjólkursykur sem komst óklofinn í ristilinn og bakteríurnar gerja. */
export function Maltid({ matur, stod, ferd, brot, onKomid, gas = false }: { matur: Matur; stod: Stod; ferd: boolean; brot: number; onKomid: () => void; gas?: boolean }) {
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
      const B = b.current, bolus = stod === 'ristill' ? 0.11 : (stod === 'munnur' ? 0.085 : 0.12) + 0.09 * B
      for (let i = 0; i < N; i++) {
        const tg = teg(i), a = i * 2.39996 + t.current * 0.5, d = Math.sqrt((i + 0.5) / N), h = 1 - (2 * (i + 0.5)) / N
        let s = THREE.MathUtils.lerp(stod === 'munnur' ? 0.052 : 0.07, 0.034, B)
        if (stod === 'frasog' && u.current > 0.12) {
          const x = Math.min(0.999, Math.max(0, (u.current - 0.12) / 0.88) * 1.5 - slembi(i) * 0.5)
          if (x <= 0) { w.o.position.copy(w.p) } else (tg === 'fita' ? vessi : blod).getPointAt(x, w.o.position)
          w.o.position.x += Math.cos(a) * d * 0.07; w.o.position.y += h * 0.07; w.o.position.z += Math.sin(a) * d * 0.07; s = 0.045
        } else {
          // Í þörmunum dreifist úr maukinu eftir leiðinni.
          const y = Math.min(1, Math.max(0, u.current - slembi(i) * 0.3 * B * (stod === 'magi' ? 0.3 : 1))); c.getPointAt(y, w.o.position)
          const rr = Math.sqrt(Math.max(0, 1 - h * h)); w.o.position.x += Math.cos(a) * rr * bolus; w.o.position.y += h * bolus; w.o.position.z += Math.sin(a) * rr * bolus
        }
        // Gasbólur úr gerjuninni þenja ristilinn og stækka eftir því sem bakteríurnar vinna lengur.
        if (stod === 'ristill' && gas) { const g = Math.min(1, u.current * 1.6); s = i % 2 ? 0.03 + 0.05 * g * slembi(i, 3) : 0.03; w.o.position.x += Math.cos(a * 1.7) * 0.09 * g; w.o.position.y += Math.sin(t.current * 2 + i) * 0.03 * g }
        else if (stod === 'ristill') s = i % 3 ? 0.03 : 0.05
        w.o.rotation.set(a, i, 0); w.o.scale.setScalar(s); w.o.updateMatrix(); m.setMatrixAt(i, w.o.matrix)
        m.setColorAt(i, w.c.set(stod === 'ristill' ? (gas && i % 2 ? '#dff1ff' : '#a5733e') : EFNI[tg]))
      }
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
    if (controls) { const f = stod === 'frasog' ? mjuk(0.1, 0.4, u.current) : 0; void controls.moveTo(w.p.x, w.p.y + f * (matur === 'fita' || matur === 'samloka' ? 2.4 : 1.4), w.p.z, true); void controls.dollyTo(ferd ? LEID[stod].d : Math.max(5, LEID[stod].d - 1), true) }
  })
  const skin = (id: string) => SKIN[stod][id] ?? 0.05
  const s: KroppStada = useMemo(() => ({ birta: () => 0, valid: [], merki: false, aed: () => [0.06, 0], portaed: stod === 'frasog' && matur !== 'fita', hud: 0.9 }), [stod, matur])
  const fremst = ferd && stod === 'frasog'
  return (
    <>
      <Kroppur s={s} /><Faeri birta={skin} />
      <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={7}><icosahedronGeometry args={[1, 3]} /><meshPhysicalMaterial roughness={0.35} clearcoat={0.6} envMapIntensity={0.4} depthTest={false} transparent /></instancedMesh>
      {ferd && SAFI[stod]?.filter((x) => !x.f || x.f === matur || matur === 'samloka').map((x) => <group key={x.n}><Fljot leid={x.leid} litur={x.litur} n={46} r={0.032} ljos={0.9} hradi={0.35} dreif={0.05} magn={() => (u.current > 0.4 ? 1 : 0)} /><Merki position={x.leid[x.n === 'Brissafi' ? 1 : 0]} hlid={x.leid[0][0] > 0 && x.n !== 'Brissafi' ? 24 : x.n === 'Brissafi' ? 60 : -24} texti={x.n} flokkur="lina" /></group>)}
      {fremst && matur !== 'fita' && <Merki position={[-0.6, 2.75, 0.5]} hlid={-30} texti="Um portæð til lifrar" flokkur="lina" />}
      {fremst && (matur === 'fita' || matur === 'samloka') && <Merki position={[0.42, 4.95, 0.22]} hlid={-30} texti="Um brjóstrás í bláæð við viðbein" flokkur="lina" />}
    </>
  )
}

const SKIN: Record<Stod, Record<string, number>> = {
  munnur: { tunga: 1, munnvatn: 1, tennur: 0.35, velinda: 0.3 }, velinda: { velinda: 0.5, tunga: 0.4, magi: 0.3 }, magi: { magi: 0.5, velinda: 0.3, skeifugorn: 0.2, bris: 0.1 },
  skeifa: { skeifugorn: 0.55, bris: 0.95, gallbladra: 1, lifur: 0.2, magi: 0.14 }, tharmar: { skeifugorn: 0.35, asgorn: 0.5, dausgorn: 0.45 }, frasog: { asgorn: 0.28, dausgorn: 0.3, lifur: 0.45 },
  ristill: { botnristill: 0.5, risristill: 0.5, thverristill: 0.5, fallristill: 0.5, bugaristill: 0.55, endatharmur: 0.55, dausgorn: 0.12 },
}
export const FAERI = LIFFAERI.filter((l) => l.k.includes('melting'))
/** Meltingarfærin úr BodyParts3D, hvert með sína birtu. */
function Faeri({ birta, valid = '', onVelja }: { birta: (id: string) => number; valid?: string; onVelja?: (id: string) => void }) {
  const a = useLikanskra('./models/atlas.glb').scene, b = useLikanskra('./models/likami.glb').scene
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; for (const [n, s] of [['atlas', a], ['likami', b]] as const) s.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[`${n}/${o.name}`] = (o as THREE.Mesh).geometry }); u['atlas/fallristill>'] = helmingur(u['atlas/fallristill'], true); u['atlas/fallristill<'] = helmingur(u['atlas/fallristill'], false); return u }, [a, b])
  return <>{FAERI.map((l) => <Eitt key={l.id} l={l} g={g} birta={birta(l.id)} valid={valid === l.id} onVelja={onVelja} />)}</>
}
const P: Record<string, P3> = { tennur: [0.1, 6.0, 0.95], munnvatn: [-0.4, 6.05, 0.2], tunga: [0.08, 6.08, 0.75], magi: [0.8, 2.7, 0.5], lifur: [-0.6, 2.85, 0.5], gallbladra: [-0.45, 2.15, 0.7], bris: [0.7, 2.05, 0.35], skeifugorn: [-0.5, 1.75, 0.55], botnristill: [-0.7, 0.45, 0.5], risristill: [-1, 1.1, 0.45] }
/** Líffærin eru smellanleg. */
export function Liffaerakort({ valid, onVelja, nofn }: { valid: string; onVelja: (n: string) => void; nofn: boolean }) {
  const s: KroppStada = useMemo(() => ({ birta: () => 0, valid: [], merki: false, aed: () => [0.05, 0], hud: 0.9 }), [])
  return <><Kroppur s={s} /><Faeri birta={() => 1} valid={valid} onVelja={onVelja} />{nofn && <Nofn onSmell={onVelja} listi={FAERI.map((l) => ({ id: l.id, texti: l.n, hlid: l.hl, bent: l.id === valid, p: l.p ?? P[l.id] ?? [0, 0, 0] }))} />}</>
}
