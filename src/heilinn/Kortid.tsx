/** Líkamskortið í skynberkinum: ræman eftir fellingunni aftan við miðskoruna, skipt eftir líkamshlutum,
 * og fígúra þar sem hver hluti er dreginn í hlutfalli við svæðið sitt í berkinum.
 * Hnitin eru úr heili.glb: 1 eining = 10 cm, hægri hlið líkamans við −x, framhliðin við +z. */
import { useMemo } from 'react'
import * as THREE from 'three'
import { ror } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { bil, SVAEDI, type Hluti } from './skyn'

type P3 = [number, number, number]
const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad']

/** Ræman eftir skynberkinum, frá miðlínunni efst og niður á hliðina. */
const RAEMA: P3[] = [
  [0.0, 7.72, -0.33], [0.17, 7.7, -0.35], [0.34, 7.62, -0.35], [0.47, 7.52, -0.33],
  [0.57, 7.4, -0.3], [0.63, 7.28, -0.25], [0.66, 7.18, -0.17], [0.66, 7.1, -0.08],
]

/** Einn bútur af ræmunni. */
function Butur({ p, litur, valid, onVelja }: { p: THREE.Vector3[]; litur: string; valid: boolean; onVelja: () => void }) {
  const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'centripetal'), 24, 0.038, 10), [p])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.35, clearcoat: 0.5, emissive: litur, emissiveIntensity: 0.12 }), [litur])
  m.emissiveIntensity = valid ? 0.55 : 0.12
  return <mesh geometry={g} material={m} renderOrder={4} onClick={(e) => { e.stopPropagation(); onVelja() }}
    onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
}

/** Fígúran: hver hluti er dreginn í hlutfalli við svæðið sitt á kortinu, svo varir og hendur verða risastórar. */
function Madur({ valid, onVelja }: { valid: Hluti | null; onVelja: (h: Hluti) => void }) {
  const efni = useMemo(() => {
    const u: Partial<Record<Hluti, THREE.MeshPhysicalMaterial>> = {}
    for (const s of SVAEDI) u[s.id] = new THREE.MeshPhysicalMaterial({ color: s.litur, roughness: 0.45, clearcoat: 0.3, emissive: s.litur, emissiveIntensity: 0.1 })
    return u as Record<Hluti, THREE.MeshPhysicalMaterial>
  }, [])
  for (const s of SVAEDI) efni[s.id].emissiveIntensity = valid === s.id ? 0.5 : 0.1
  const H = (id: Hluti, börn: React.ReactNode) => <group key={id} onClick={(e) => { e.stopPropagation(); onVelja(id) }}
    onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>{börn}</group>
  const armur = (h: number) => <>
    <mesh position={[h * 0.3, 0.52, 0]} rotation={[0, 0, h * 0.5]} material={efni.handleggur}><capsuleGeometry args={[0.028, 0.3, 4, 10]} /></mesh>
  </>
  const hond = (h: number) => <mesh position={[h * 0.54, 0.3, 0.02]} scale={[1, 1.15, 0.65]} material={efni.hond}><sphereGeometry args={[0.15, 20, 16]} /></mesh>
  const faetur = (h: number) => <>
    <mesh position={[h * 0.07, 0.07, 0]} material={efni.fotur}><capsuleGeometry args={[0.03, 0.3, 4, 10]} /></mesh>
    <mesh position={[h * 0.07, -0.13, 0.06]} scale={[1, 0.7, 1.3]} material={efni.taer}><sphereGeometry args={[0.075, 16, 12]} /></mesh>
  </>
  return <group>
    {H('munnur', <mesh position={[0, 0.98, 0.1]} scale={[0.75, 0.5, 0.75]} material={efni.munnur}><sphereGeometry args={[0.2, 20, 16]} /></mesh>)}
    {H('andlit', <mesh position={[0, 1.12, 0]} scale={[1, 1.05, 0.9]} material={efni.andlit}><sphereGeometry args={[0.21, 22, 18]} /></mesh>)}
    {H('varir', <mesh position={[0, 1.0, 0.19]} scale={[1.5, 0.62, 0.8]} material={efni.varir}><sphereGeometry args={[0.13, 20, 16]} /></mesh>)}
    {H('haals', <mesh position={[0, 0.82, 0]} material={efni.haals}><capsuleGeometry args={[0.055, 0.1, 4, 10]} /></mesh>)}
    {H('bolur', <mesh position={[0, 0.56, 0]} scale={[1.2, 1, 0.7]} material={efni.bolur}><capsuleGeometry args={[0.075, 0.26, 4, 12]} /></mesh>)}
    {H('handleggur', <>{armur(1)}{armur(-1)}</>)}
    {H('hond', <>{hond(1)}{hond(-1)}</>)}
    {H('fotur', <>{faetur(1)}{faetur(-1)}</>)}
    {H('taer', <group />)}
  </group>
}

export function Kortsena({ valid, onVelja, madur = true }: { valid: Hluti | null; onVelja: (h: Hluti) => void; madur?: boolean }) {
  const g = useNet('heili')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.1), [])
  const bitar = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(RAEMA.map((p) => new THREE.Vector3(...p)), false, 'centripetal')
    const p = c.getSpacedPoints(180)
    return SVAEDI.map((s) => {
      const [a, b] = bil(s.id)
      const i = Math.round(a * 180), j = Math.round(b * 180)
      return { s, p: p.slice(Math.max(0, i - 1), j + 1) }
    })
  }, [])
  const midja = (id: Hluti): P3 => {
    const [a, b] = bil(id)
    const c = new THREE.CatmullRomCurve3(RAEMA.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getPointAt((a + b) / 2)
    return [c.x, c.y, c.z]
  }
  const stikur = useMemo(() => ror([[0.02, 7.78, -0.33], [0.4, 7.68, -0.37], [0.62, 7.44, -0.33], [0.7, 7.16, -0.16]] as P3[], 0.012, 40, 7), [])
  return <group>
    {BORKUR.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={1} />)}
    <mesh geometry={stikur} raycast={() => null} renderOrder={3}><meshBasicMaterial color="#ffffff" transparent opacity={0.3} toneMapped={false} /></mesh>
    {bitar.map(({ s, p }) => <Butur key={s.id} p={p} litur={s.litur} valid={valid === s.id} onVelja={() => onVelja(s.id)} />)}
    {valid && <Merki position={midja(valid)} texti={SVAEDI.find((s) => s.id === valid)!.n} hlid={44} flokkur="lina fremst" />}
    {!valid && <Merki position={midja('hond')} texti="Hönd og fingur" hlid={44} flokkur="lina" onSmell={() => onVelja('hond')} />}
    {!valid && <Merki position={midja('taer')} texti="Tær og kynfæri" hlid={-44} flokkur="lina" onSmell={() => onVelja('taer')} />}
    {madur && <group position={[1.95, 6.9, 0.25]} rotation={[0, 1.0, 0]} scale={0.62}><Madur valid={valid} onVelja={onVelja} /></group>}
  </group>
}
