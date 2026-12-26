/** Heilahólfin fjögur, æðaflækjan sem gerir vökvann og leiðin sem hann fer út í bláæðastokkinn.
 * Hnitin eru úr heili.glb og heilahol.glb: 1 eining = 10 cm, hægri hlið líkamans við −x, framhliðin við +z. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ror } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

export type Stifla = 'engin' | 'leidsla' | 'korn'
export type Holf = 'hlidar' | 'thridja' | 'leidsla' | 'fjorda' | 'flaekja' | 'skum' | 'korn'
type P3 = [number, number, number]

const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa']
const VOKVI = '#5fc9e8', FLAEKJA = '#e0707e', STOKKUR = '#3f4f8a'

export const HOLFIN: Record<Holf, { n: string; litur: string }> = {
  hlidar: { n: 'Hliðarhólfin', litur: VOKVI },
  thridja: { n: 'Þriðja hólf', litur: VOKVI },
  leidsla: { n: 'Vatnsleiðslan', litur: VOKVI },
  fjorda: { n: 'Fjórða hólf', litur: VOKVI },
  flaekja: { n: 'Æðaflækjan', litur: FLAEKJA },
  skum: { n: 'Bilið undir skúminu', litur: VOKVI },
  korn: { n: 'Skúmkornin', litur: VOKVI },
}

/** Leið vökvans: úr hliðarhólfinu gegnum hólfin, út undir skúmið og upp í stokkinn.
 * Fyrsta talan er hlutfall leiðarinnar þar sem stíflurnar sitja. */
const LEID: P3[] = [
  [0.19, 7.3, -0.14], [0.17, 7.28, 0.04], [0.15, 7.24, 0.18], [0.1, 7.18, 0.16], [0.02, 7.13, 0.12],
  [0, 7.12, 0.02], [0, 7.06, -0.14], [0, 6.96, -0.27], [0, 6.88, -0.32],
  [0, 6.8, -0.335], [0, 6.73, -0.335], [0, 6.63, -0.325], [0, 6.53, -0.31],
  [0.04, 6.45, -0.46], [0.09, 6.56, -0.74], [0.12, 6.95, -0.98], [0.1, 7.38, -0.97], [0.07, 7.7, -0.68], [0.04, 7.86, -0.3], [0.01, 7.89, -0.16],
]
const U_LEIDSLA = 0.47, U_KORN = 0.97
/** Efri sagittal bláæðastokkurinn eftir miðlínunni ofan á heilanum. */
const STOKK: P3[] = [[0, 7.32, 0.6], [0, 7.64, 0.48], [0, 7.84, 0.2], [0, 7.92, -0.15], [0, 7.82, -0.5], [0, 7.52, -0.82], [0, 7.22, -1.0]]
/** Skúmkornin: litlar bólur sem standa upp í stokkinn. */
const KORN: P3[] = [[0.02, 7.88, -0.26], [-0.02, 7.9, -0.1], [0.02, 7.89, 0.06], [-0.02, 7.84, 0.22], [0.02, 7.74, 0.38]]

/** Hvaða hólf hver hlutur úr líkaninu tilheyrir. */
const HLUTI: Record<string, Holf | undefined> = { hlidarhol_v: 'hlidar', hlidarhol_h: 'hlidar', thridja: 'thridja', fjorda: 'fjorda', flaekja_v: 'flaekja', flaekja_h: 'flaekja', leidsla: 'leidsla', monro_v: undefined, monro_h: undefined }

const MERKI: [Holf, P3, number][] = [
  ['hlidar', [0.26, 7.2, -0.4], 46], ['thridja', [0, 7.06, -0.12], -46], ['leidsla', [0, 6.84, -0.33], 44], ['fjorda', [0, 6.62, -0.33], -46],
  ['flaekja', [0.3, 7.0, -0.4], 46], ['korn', [0, 7.9, -0.1], 40],
]

/** Einn hluti úr heilahol.glb. Hólfin þenjast út frá eigin miðju þegar vökvinn kemst ekki burt. */
function Holfid({ g, litur, thensla, valid, dauft, onVelja, midja }: { g?: THREE.BufferGeometry; litur: string; thensla: () => number; valid: boolean; dauft: boolean; onVelja?: () => void; midja: P3 }) {
  const r = useRef<THREE.Group>(null)
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.25, clearcoat: 0.5, emissive: litur, emissiveIntensity: 0.12, transparent: true, opacity: 0.88, depthWrite: true }), [litur])
  useFrame(() => {
    if (!r.current) return
    r.current.scale.setScalar(1 + thensla() * 0.5)
    m.emissiveIntensity += ((valid ? 0.5 : 0.12) - m.emissiveIntensity) * 0.1
    m.opacity += ((dauft ? 0.22 : 0.88) - m.opacity) * 0.1
  })
  if (!g) return null
  return <group ref={r} position={midja}><group position={[-midja[0], -midja[1], -midja[2]]}>
    <mesh geometry={g} material={m} renderOrder={3} onClick={onVelja && ((e) => { e.stopPropagation(); onVelja() })}
      onPointerOver={() => { if (onVelja) document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
  </group></group>
}

/** Rauður kross þar sem leiðin er lokuð. */
function Kross({ p }: { p: P3 }) {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff4040', toneMapped: false }), [])
  return <group position={p} renderOrder={9}>
    {[0, 1].map((i) => <mesh key={i} rotation={[0, 0, (i ? -1 : 1) * Math.PI / 4]} material={m} raycast={() => null}><boxGeometry args={[0.11, 0.024, 0.024]} /></mesh>)}
  </group>
}

export function Holfasena({ stifla, valid, onVelja, thensla }: { stifla: Stifla; valid: Holf | null; onVelja: (h: Holf) => void; thensla: () => number }) {
  const g = useNet('heili'), h = useNet('heilahol')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.08), [])
  const leid = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(LEID.map((p) => new THREE.Vector3(...p)), false, 'centripetal')
    return { p: c.getSpacedPoints(200), stokkur: ror(STOKK, 0.034, 60, 8) }
  }, [])
  const stokkEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: STOKKUR, roughness: 0.4, transparent: true, opacity: 0.55 }), [])
  const kornEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: VOKVI, roughness: 0.25, emissive: VOKVI, emissiveIntensity: 0.2, transparent: true, opacity: 0.9 }), [])
  // Dropinn stöðvast við stífluna og safnast fyrir ofan hana.
  const mark = stifla === 'leidsla' ? U_LEIDSLA : stifla === 'korn' ? U_KORN : 1
  const fas = useRef(0)
  useFrame((_, dt) => { fas.current = (fas.current + Math.min(dt, 0.05) * 0.1) % 1 })
  const N = 26
  const midjur: Record<string, P3> = { hlidarhol_v: [0.23, 7.15, -0.1], hlidarhol_h: [-0.23, 7.15, -0.1], thridja: [0, 7.05, -0.1], fjorda: [0, 6.64, -0.32], flaekja_v: [0.25, 7.1, -0.2], flaekja_h: [-0.25, 7.1, -0.2], monro_v: [0.07, 7.16, 0.15], monro_h: [-0.07, 7.16, 0.15], leidsla: [0, 6.84, -0.33] }
  const thenst = (n: string) => (n.startsWith('hlidarhol') || n === 'thridja' ? thensla : n === 'fjorda' ? () => (stifla === 'korn' ? thensla() : 0) : () => 0)
  return <group>
    {BORKUR.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={1} />)}
    <mesh geometry={leid.stokkur} material={stokkEfni} raycast={() => null} renderOrder={2} />
    {KORN.map((p, i) => <mesh key={i} position={p} material={kornEfni} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.03, 12, 10]} /></mesh>)}
    {Object.entries(midjur).map(([n, p]) => { const k = HLUTI[n]
      return <Holfid key={n} g={h[n]} midja={p} litur={n.startsWith('flaekja') ? FLAEKJA : VOKVI} thensla={thenst(n)}
        valid={valid !== null && valid === k} dauft={valid !== null && valid !== k} onVelja={k ? () => onVelja(k) : undefined} /> })}
    <Agnir n={N} litur="#bff0ff" ljos={1.1} f={(i, _t, o) => {
      const u0 = (i / N + fas.current) % 1, u = Math.min(u0, mark - 0.004 * ((i * 7) % 5))
      const x = u * 199, j = Math.min(198, Math.floor(x))
      o.position.copy(leid.p[j]).lerp(leid.p[j + 1], x - j)
      o.scale.setScalar(0.9)
    }}><sphereGeometry args={[0.018, 8, 7]} /></Agnir>
    {stifla !== 'engin' && <Kross p={stifla === 'leidsla' ? [0, 6.84, -0.33] : [0.02, 7.88, -0.1]} />}
    {MERKI.map(([k, p, hl]) => <Merki key={k} position={p} texti={HOLFIN[k].n} hlid={hl} flokkur={valid === k ? 'lina fremst' : 'lina'} onSmell={() => onVelja(k)} />)}
  </group>
}
