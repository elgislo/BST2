/** Gegnsær heili með svæðunum sem stýra hreyfingu og leiðunum á milli þeirra. Hnitin eru úr heili.glb: hægri hlið við −x, 1 eining = 10 cm.
 * Vinstri höndin er alltaf sú sem hreyfist, svo hreyfibörkurinn er hægra megin og litli heilinn vinstra megin. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ror } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'

export const LITUR = { borkur: '#ff6b5c', litli: '#4fd38c', djup: '#8fa6ff', dop: '#ffb640', stuka: '#e7c9a6' }
export const HOND: P3 = [-0.5, 7.52, -0.12], STUKA: P3 = [-0.13, 7.04, -0.1], LITLI: P3 = [0.32, 6.62, -0.5], PUTAMEN: P3 = [-0.28, 7.1, 0.08], SVART: P3 = [-0.075, 6.83, -0.05], BRU: P3 = [-0.1, 6.66, 0]
export const LEID: Record<'skipun' | 'skyn' | 'tilLitla' | 'fraLitla' | 'tilDjup' | 'fraDjup' | 'dop', P3[]> = {
  skipun: [HOND, [-0.3, 7.14, -0.02], [-0.1, 6.88, 0], [-0.08, 6.66, 0.01], [-0.05, 6.45, -0.12], [0.05, 6.28, -0.22], [0.075, 6.1, -0.29], [0.08, 5.86, -0.36]],
  skyn: [[0.12, 5.86, -0.4], [0.115, 6.12, -0.34], [0.14, 6.38, -0.34], [0.24, 6.52, -0.44], LITLI],
  tilLitla: [HOND, [-0.27, 7.12, 0.04], [-0.12, 6.86, 0.03], BRU, [0.08, 6.6, 0.01], [0.21, 6.62, -0.16], LITLI],
  fraLitla: [LITLI, [0.16, 6.72, -0.36], [0.03, 6.82, -0.2], [-0.08, 6.92, -0.14], STUKA, [-0.28, 7.26, -0.13], HOND],
  tilDjup: [[-0.46, 7.5, 0.08], [-0.36, 7.28, 0.1], PUTAMEN],
  fraDjup: [PUTAMEN, [-0.2, 7.0, 0.03], [-0.14, 6.98, -0.03], STUKA, [-0.27, 7.3, -0.08], HOND],
  dop: [SVART, [-0.13, 6.92, 0], [-0.22, 7.0, 0.06], PUTAMEN],
}
const GLER = ['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'skynborkur'], STOFN = ['midheili', 'bru', 'maenukylfa']

/** Svæði sem lýsir eftir virkni. slokkt gerir það grátt. s er blettur sem lýsir sterkast. */
function Svaedi({ geo, litur, v, slokkt = false, birta = 0.55, s }: { geo: THREE.BufferGeometry; litur: string; v: () => number; slokkt?: boolean; birta?: number; s?: [P3, P3] }) {
  const m = useMemo(() => { const m = vefjaefni({ a: '#d8a8a0', b: '#8a5a5a', tid: 5, hryf: 0.02, gegn: 0.99, brun: 0.3 }); m.opacity = 0; const u = m.userData.u; if (s) { u.vS.value.set(...s[0]); u.vSr.value.set(...s[1]) } u.vSl.value.set(litur); return m }, [litur])
  const c = useMemo(() => [new THREE.Color(litur).lerp(new THREE.Color('#d8a8a0'), s ? 0.72 : 0.3), new THREE.Color('#4b444f')], [litur])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 9), x = slokkt ? 0 : v(), u = m.userData.u, d = slokkt ? c[1] : c[0]
    m.color.lerp(d, k * 0.4); (u.vB.value as THREE.Color).copy(m.color).multiplyScalar(0.55); m.emissive.set(litur); m.emissiveIntensity += (x * (s ? 0.07 : 0.55) - m.emissiveIntensity) * k; u.vSk.value += ((s ? x : 0) - u.vSk.value) * k; u.vR.value = 0.25 + 0.5 * x; m.opacity += (birta * (slokkt ? 0.75 : 1) - m.opacity) * k
  })
  return <mesh geometry={geo} material={m} raycast={() => null} renderOrder={3} />
}
/** Leið með boðum. magn er 0 til 1. */
export function Braut({ p, litur, magn, n = 14, hradi = 0.55, r = 0.009 }: { p: P3[]; litur: string; magn: () => number; n?: number; hradi?: number; r?: number }) {
  const g = useMemo(() => { const c = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal'); return { t: ror(p, r, 90, 8), l: c.getSpacedPoints(160), L: c.getLength() } }, [p, r]), m = useMemo(() => new THREE.MeshBasicMaterial({ color: litur, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), [litur])
  const st = useMemo(() => new Float32Array(n), [n]), fas = useRef(0)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); fas.current += d * hradi / g.L; m.opacity += (0.16 + 0.42 * magn() - m.opacity) * Math.min(1, d * 8) })
  return <><mesh geometry={g.t} material={m} raycast={() => null} renderOrder={5} /><Agnir n={n} litur={litur} ljos={0.6} f={(i, _t, o, dt) => { const u = (i / n + fas.current) % 1, k = u * 160, a = Math.floor(k); st[i] += ((magn() > (i * 0.618) % 1 * 0.9 + 0.05 ? 1 : 0) - st[i]) * Math.min(1, dt * 6); if (st[i] < 0.03) return false; o.position.copy(g.l[a]).lerp(g.l[a + 1], k - a); o.scale.setScalar(st[i] * Math.min(1, u * 14, (1 - u) * 14)) }}><sphereGeometry args={[r * 2.3, 12, 10]} /></Agnir></>
}
export interface Virkni { borkur: () => number; litli: () => number; djup: () => number; dop?: () => number; stuka?: () => number }
export function Heilamynd({ v, an, leidir, children }: { v: Virkni; an?: 'litli' | 'dopamin'; leidir: (keyof typeof LEID)[]; children?: ReactNode }) {
  const g = useNet('heili'), gler = useMemo(() => glerefni('#ffb0a4', 0.2), []), stofn = useMemo(() => glerefni('#ffd9b0', 0.5), []), L = an === 'litli', D = an === 'dopamin', ut = () => (v.stuka ?? v.djup)()
  const magn: Record<keyof typeof LEID, () => number> = { skipun: v.borkur, skyn: () => (L ? 0 : v.litli()), tilLitla: () => (L ? 0 : v.litli()), fraLitla: () => (L ? 0 : v.litli()), tilDjup: v.djup, fraDjup: ut, dop: v.dop ?? (() => (D ? 0.08 : 0.75)) }
  const lit: Record<keyof typeof LEID, string> = { skipun: LITUR.borkur, skyn: '#7fd8ff', tilLitla: LITUR.litli, fraLitla: LITUR.litli, tilDjup: LITUR.djup, fraDjup: LITUR.djup, dop: LITUR.dop }
  return <group>
    {GLER.map((n) => <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={6} />)}{STOFN.map((n) => <mesh key={n} geometry={g[n]} material={stofn} raycast={() => null} renderOrder={5} />)}
    <Svaedi geo={g.hreyfiborkur} litur={LITUR.borkur} v={v.borkur} birta={0.5} s={[HOND, [0.24, 0.24, 0.26]]} />
    <Svaedi geo={g.litliheili} litur={LITUR.litli} v={v.litli} slokkt={L} birta={0.62} s={[LITLI, [0.36, 0.36, 0.4]]} />
    <Svaedi geo={g.djupkjarnar} litur={LITUR.djup} v={v.djup} birta={0.62} /><Svaedi geo={g.stuka} litur={LITUR.stuka} v={ut} birta={0.6} />
    {[-1, 1].map((h) => <mesh key={h} position={[h * -SVART[0], SVART[1], SVART[2]]} rotation={[0.5, 0, h * 0.5]} scale={[0.055, 0.02, 0.045]} raycast={() => null} renderOrder={4}><sphereGeometry args={[1, 24, 16]} /><meshPhysicalMaterial color={D ? '#8f8790' : '#4a3040'} emissive={LITUR.dop} emissiveIntensity={D ? 0 : 0.35} roughness={0.5} /></mesh>)}
    {leidir.map((l) => <Braut key={l} p={LEID[l]} litur={lit[l]} magn={magn[l]} n={l === 'dop' ? 9 : l === 'tilDjup' ? 8 : 15} hradi={l === 'dop' ? 0.2 : 0.75} />)}
    {children}
  </group>
}
