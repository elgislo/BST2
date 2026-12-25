import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { glerefni, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { vefjaefni } from '../svid/vefur'
import { LIFFAERI, type Kerfi, type Liffaeri } from './gogn'

type P3 = [number, number, number]
const SKRAR = ['atlas', 'likami', 'liffaeri', 'ondun', 'loft', 'kirtlar', 'kona', 'karl', 'vefir', 'aedar', 'eyru', 'nef']
export const MZ: [number, number][] = [[6.4, -0.2], [6, -0.3], [5.5, -0.38], [5, -0.44], [4.5, -0.52], [4, -0.6], [3.5, -0.56], [3, -0.46], [2.5, -0.33], [2.2, -0.26]]
/** Leg og eggjastokkar eru í sentimetrum og snúið á sinn stað í grindinni. */
export const LEGSTADA = new THREE.Matrix4().compose(new THREE.Vector3(0, 0.12, -0.12), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)), new THREE.Vector3(0.082, 0.082, 0.082))
export function helmingur(g: THREE.BufferGeometry, ofan: boolean) {
  const p = g.attributes.position, i = g.index!, u: number[] = []
  for (let a = 0; a < i.count; a += 3) { const x = (p.getX(i.getX(a)) + p.getX(i.getX(a + 1)) + p.getX(i.getX(a + 2))) / 3, y = (p.getY(i.getX(a)) + p.getY(i.getX(a + 1)) + p.getY(i.getX(a + 2))) / 3; if ((y > 0.35 && x > 0.6) === ofan) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2)) }
  const n = g.clone(); n.setIndex(u); return n
}
export function useLikan() {
  const s = SKRAR.map((n) => useLikanskra(`./models/${n}.glb`).scene)
  return useMemo(() => {
    const u: Record<string, THREE.BufferGeometry> = {}
    s.forEach((sc, i) => sc.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[`${SKRAR[i]}/${o.name}`] = (o as THREE.Mesh).geometry }))
    u['atlas/fallristill>'] = helmingur(u['atlas/fallristill'], true); u['atlas/fallristill<'] = helmingur(u['atlas/fallristill'], false)
    u['/maena'] = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(MZ.map(([y, z]) => new THREE.Vector3(0, y, z)), false, 'centripetal'), 120, 0.055, 16)
    const kassi: Record<string, THREE.Box3> = {}
    for (const l of LIFFAERI) { const b = new THREE.Box3(); for (const [f, n] of l.net) { const g = u[`${f}/${n}`]; if (!g) throw new Error('Vantar ' + f + '/' + n); const p = g.attributes.position, v = new THREE.Vector3(), i = g.index!; for (let a = 0; a < i.count; a++) { v.fromBufferAttribute(p, i.getX(a)); if (f === 'kona') v.applyMatrix4(LEGSTADA); b.expandByPoint(v) } } kassi[l.id] = b }
    return { g: u, kassi }
  }, s)
}
/** Sjónarhorn sem rammar líffærið inn. */
export function hornFyrir(k: THREE.Box3, l: Liffaeri, minnst = 0): Horn {
  const m = k.getCenter(new THREE.Vector3()), s = k.getSize(new THREE.Vector3()), d = Math.max(0.9, minnst, Math.max(s.x * 1.25, s.y) * 3.1 + s.z * 0.6)
  return { fra: [m.x + d * 0.22 * (l.aftan ? -1 : 1), m.y + d * 0.16, m.z + d * 0.95 * (l.aftan ? -1 : 1)], a: [m.x, m.y, m.z] }
}
export function Eitt({ l, g, birta, valid, onVelja }: { l: Liffaeri; g: Record<string, THREE.BufferGeometry>; birta: number; valid: boolean; onVelja?: (id: string) => void }) {
  const m = useMemo(() => { const m = vefjaefni({ ...l.e, gegn: 0.99 }); m.opacity = 0; return m }, [l]), r = useRef<THREE.Group>(null), [yfir, setYfir] = useState(false), smell = !!onVelja && birta > 0.2
  useFrame((_, dt) => { const k = Math.min(1, dt * 7); m.opacity += ((yfir && smell ? 1 : birta) - m.opacity) * k; m.depthWrite = m.opacity > 0.55; m.emissiveIntensity += ((valid ? 0.16 : yfir ? 0.2 : 0.01) - m.emissiveIntensity) * k; if (r.current) r.current.visible = m.opacity > 0.015 })
  const vb = smell ? { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja?.(l.id) } }, onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' }, onPointerOut: () => { setYfir(false); document.body.style.cursor = '' } } : { raycast: () => null }
  return <group ref={r} key={smell ? 's' : 'o'}>{l.net.map(([f, n]) => <mesh key={n} geometry={g[`${f}/${n}`]} material={m} {...(f === 'kona' ? { matrixAutoUpdate: false, matrix: LEGSTADA } : {})} renderOrder={birta > 0.6 ? 1 : 2} {...vb} />)}</group>
}
export function Atlas({ L, kerfi, valid, nofn, leikur, onVelja }: { L: ReturnType<typeof useLikan>; kerfi: Kerfi | 'allt'; valid: string | null; nofn: boolean; leikur: boolean; onVelja: (id: string) => void }) {
  const { g, kassi } = L, hud = useMemo(() => glerefni('#a98ac8', 0.5), []), limur = useMemo(() => glerefni('#e8a8a0', 0.8), []), bein = useMemo(() => glerefni('#d9c9b0', 0.2), []), aed = useMemo(() => [glerefni('#ff4a42', 0.3), glerefni('#4a80ff', 0.3)], [])
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  const med = (l: Liffaeri) => kerfi === 'allt' || l.k.includes(kerfi)
  useFrame((_, dt) => { const k = Math.min(1, dt * 4), n = !!valid; hud.uniforms.s.value += ((n ? 0.16 : 0.5) - hud.uniforms.s.value) * k; bein.uniforms.s.value += ((n ? 0.12 : 0.2) - bein.uniforms.s.value) * k; for (const a of aed) a.uniforms.s.value += ((kerfi === 'blodras' ? 0.9 : n ? 0.1 : 0.22) - a.uniforms.s.value) * k })
  const midja = (l: Liffaeri) => l.p ?? (kassi[l.id].getCenter(new THREE.Vector3()).toArray() as P3)
  const birta = (l: Liffaeri) => {
    if (valid === l.id) return 1
    if (!med(l) || (kerfi === 'allt' && l.k[0] === 'karl')) return 0
    if (kerfi === 'allt' && ['tennur', 'augu'].includes(l.id)) return 0
    if (valid) return leikur ? 0.16 : 0.13
    return kerfi === 'allt' && ['lungu', 'thind', 'beinmergur'].includes(l.id) ? 0.28 : l.id === 'lungu' ? 0.45 : 1
  }
  return (
    <group>
      <mesh geometry={g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} /><mesh geometry={g['vefir/bein']} material={bein} renderOrder={5} raycast={() => null} />
      <mesh geometry={g['aedar/slagaedar']} material={aed[0]} renderOrder={4} raycast={() => null} /><mesh geometry={g['aedar/blaaedar']} material={aed[1]} renderOrder={4} raycast={() => null} />
      {LIFFAERI.map((l) => <Eitt key={l.id} l={l} g={g} valid={valid === l.id} birta={birta(l)} onVelja={onVelja} />)}
      {valid && nofn && LIFFAERI.filter((l) => l.id === valid).map((l) => <Merki key={l.id} position={midja(l)} hlid={l.hl * 0.8} texti={l.n} flokkur="lina fremst" />)}
      {!valid && nofn && kerfi !== 'allt' && <Nofn listi={LIFFAERI.filter(med).map((l) => ({ id: l.id, p: midja(l), texti: l.n, hlid: l.hl }))} onSmell={onVelja} />}
      {(kerfi === 'karl' || LIFFAERI.find((l) => l.id === valid)?.k[0] === 'karl') && <mesh geometry={g['karl/svampur']} material={limur} renderOrder={5} raycast={() => null} />}
    </group>
  )
}
