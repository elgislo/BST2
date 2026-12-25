/** Sameiginlegt fyrir heilkenni sem tengjast máli og lestri: málsvæðin í vinstra heilahveli, bókstafir og hljóð. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Heili, ekki, lysa, type Heilamerki, type Leid, type P3 } from '../../../raskanir/vefir/sameiginlegt/Heilanet'
import { useMjukt } from '../../../sjukdomar/Senur'

/** Staðir í vinstra hveli í hnitum heili.glb. Myndin er til skýringar, staðirnir eru breytilegir milli fólks. */
export const MALSTADIR = { sjon: [0.2, 6.98, -0.95], ordmynd: [0.42, 6.8, -0.52], angular: [0.5, 7.36, -0.62], wernicke: [0.58, 7.1, -0.34], heyrn: [0.6, 7.06, -0.06], broca: [0.5, 7.12, 0.42], munnur: [0.56, 7.36, 0.1] } satisfies Record<string, P3>
export type Malstadur = keyof typeof MALSTADIR
/** Brautir milli málsvæða. boginn er arcuate fasciculus. */
export const MALBRAUTIR = {
  sjon: [MALSTADIR.sjon, [0.34, 6.84, -0.76], MALSTADIR.ordmynd],
  hljod: [MALSTADIR.ordmynd, [0.54, 6.92, -0.46], MALSTADIR.wernicke],
  angular: [MALSTADIR.sjon, [0.42, 7.2, -0.86], MALSTADIR.angular, [0.58, 7.26, -0.48], MALSTADIR.wernicke],
  boginn: [MALSTADIR.wernicke, [0.54, 7.36, -0.36], [0.5, 7.5, -0.1], [0.5, 7.42, 0.2], MALSTADIR.broca],
  munnur: [MALSTADIR.broca, [0.54, 7.28, 0.3], MALSTADIR.munnur],
  eyra: [[0.95, 6.5, 0.42], [0.86, 6.72, 0.2], [0.74, 6.95, 0.02], MALSTADIR.heyrn, [0.6, 7.09, -0.2], MALSTADIR.wernicke],
} satisfies Record<string, P3[]>

/** Kúla sem lýsir á einum stað í heilanum. */
function Blettur({ p, litur, ljos, r = 0.085 }: { p: P3; litur: string; ljos: number; r?: number }) {
  const m = useRef<THREE.Mesh>(null), L = useMjukt(ljos, 1.6), e = useMemo(() => lysa(litur, 0.1), [litur])
  useFrame(({ clock }) => { const l = L.current; e.emissiveIntensity = 0.06 + l * (0.7 + 0.25 * Math.sin(clock.elapsedTime * 4)); m.current?.scale.setScalar(0.45 + 0.75 * l) })
  return <mesh ref={m} position={p} material={e} raycast={ekki}><sphereGeometry args={[r, 32, 24]} /></mesh>
}
/** Heilinn séður frá vinstri með málsvæðum sem lýsa. */
export function Malheili({ stadir, ljos, leidir = [], merki = [], auka = [], p = [0, 1.05, 0], s = 2.35, snun, children }: { /** Heil svæði sem lýsa, til dæmis djupkjarnar. */ ljos?: Record<string, [string, number]>; stadir: Partial<Record<Malstadur, [string, number]>>; auka?: { p: P3; litur: string; ljos: number; r?: number }[]; leidir?: Leid[]; merki?: Heilamerki[]; p?: P3; s?: number; snun?: P3; children?: ReactNode }) {
  return <Heili p={p} s={s} snun={snun} ljos={ljos} leidir={leidir} merki={merki}>
    {(Object.entries(stadir) as [Malstadur, [string, number]][]).map(([k, [c, l]]) => <Blettur key={k} p={MALSTADIR[k]} litur={c} ljos={l} />)}
    {auka.map((q, i) => <Blettur key={'a' + i} {...q} />)}{children}
  </Heili>
}

const minni: Record<string, THREE.CanvasTexture> = {}
const stafmynd = (s: string, b = 1) => {
  if (!minni[s]) { const c = document.createElement('canvas'); c.height = 128; c.width = Math.round(128 * b); const x = c.getContext('2d')!; x.font = '700 88px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#1a0a18'; x.fillText(s, c.width / 2, 70); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; minni[s] = t }
  return minni[s]
}
/** Staða flísar eða hljóðs. l er birta 0 til 1 og s stærð. */
export interface Stada { x?: number; y?: number; z?: number; s?: number; l?: number; rz?: number }
/** Hlutur sem eltir stöðu sína mjúklega. */
export function Fylgir({ f, efni, children, hradi = 6, birta = 0.75 }: { birta?: number; f: (t: number) => Stada; efni: THREE.MeshPhysicalMaterial; children: ReactNode; hradi?: number }) {
  const g = useRef<THREE.Group>(null), T = useRef(0), fyrst = useRef(true)
  useFrame((_, dt0) => {
    const o = g.current; if (!o) return; const dt = Math.min(dt0, 0.05); T.current += dt; const q = f(T.current), k = fyrst.current ? 1 : Math.min(1, dt * hradi); fyrst.current = false
    o.position.x += ((q.x ?? 0) - o.position.x) * k; o.position.y += ((q.y ?? 0) - o.position.y) * k; o.position.z += ((q.z ?? 0) - o.position.z) * k; o.rotation.z += ((q.rz ?? 0) - o.rotation.z) * k
    o.scale.setScalar(Math.max(0.001, o.scale.x + ((q.s ?? 1) - o.scale.x) * k)); efni.emissiveIntensity += (0.03 + birta * (q.l ?? 0) - efni.emissiveIntensity) * k
  })
  return <group ref={g}>{children}</group>
}
/** Flís með bókstaf eða atkvæði. b er breidd í stöfum. */
export function Stafur({ s, b = 1, litur = '#cdbfa8', ljomi = '#ffb040', f }: { s: string; b?: number; litur?: string; ljomi?: string; f: (t: number) => Stada }) {
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, emissive: ljomi, emissiveIntensity: 0.03, roughness: 0.45, clearcoat: 0.4 }), [litur, ljomi]), br = 0.66 * b
  return <Fylgir f={f} efni={e} birta={0.42}><RoundedBox args={[br + 0.08, 0.86, 0.2]} radius={0.07} smoothness={4} material={e} raycast={ekki} /><mesh position={[0, 0, 0.104]} raycast={ekki}><planeGeometry args={[br, 0.66]} /><meshBasicMaterial map={stafmynd(s, b)} transparent depthWrite={false} toneMapped={false} /></mesh></Fylgir>
}
/** Hljóð sem kúla. */
export function Hljod({ litur, f, r = 0.2 }: { litur: string; f: (t: number) => Stada; r?: number }) {
  const e = useMemo(() => lysa(litur, 0.1), [litur]); return <Fylgir f={f} efni={e}><mesh material={e} raycast={ekki}><sphereGeometry args={[r, 36, 26]} /></mesh></Fylgir>
}
/** Hljóðhringir sem berast til hægri. */
export function Hljodbylgja({ litur = '#ffb45a', p = [0, 0, 0], snun = [0, Math.PI / 2, 0], magn = 1, lengd = 1.8, r = 0.3 }: { litur?: string; p?: P3; snun?: P3; magn?: number; lengd?: number; r?: number }) {
  const R = useRef<(THREE.Mesh | null)[]>([]), M = useMjukt(magn, 2)
  useFrame(({ clock }) => R.current.forEach((m, i) => { if (!m) return; const u = (i / 4 + clock.elapsedTime * 0.45) % 1; m.position.z = u * lengd; m.scale.setScalar(0.5 + u * 1.3); (m.material as THREE.MeshBasicMaterial).opacity = 0.75 * M.current * Math.min(1, u * 6) * (1 - u) }))
  return <group position={p} rotation={snun}>{[0, 1, 2, 3].map((i) => <mesh key={i} ref={(m) => { R.current[i] = m }} raycast={ekki}><torusGeometry args={[r, 0.028, 12, 56]} /><meshBasicMaterial color={litur} transparent opacity={0} depthWrite={false} toneMapped={false} /></mesh>)}</group>
}
