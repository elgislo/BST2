import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'
import { Merki } from '../../svid/Merki'
import { vefjaefni } from '../../svid/vefur'
import { Andlit, svipur, type Svipur } from './EggAndlit'
import { GULLID, mj } from './egg-likan'
import { LITIR, type Stada } from './egg-svid'

/** Þau sem setjast á heiladingulinn: fjögur estrógen og tvö inhibín. */
const SAETI: [x: number, y: number, z: number, h: 'est' | 'inh'][] = [[-0.62, 0.62, 0.3, 'est'], [0.66, 0.6, 0.3, 'est'], [-0.98, 0.16, 0.34, 'inh'], [0.2, 0.86, 0.36, 'est'], [1, 0.12, 0.34, 'inh'], [-0.24, 0.92, 0.3, 'est']]
function Klossi({ L, i }: { L: Stada; i: number }) {
  const r = useRef<THREE.Group>(null), sv = useRef<Svipur>(svipur()), a = useRef(0), [x, y, z, h] = SAETI[i], m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LITIR[h], emissive: LITIR[h], emissiveIntensity: 0.22, roughness: 0.3, clearcoat: 0.9, envMapIntensity: 0.45 }), [h])
  useFrame((_, dt) => {
    const e = L.e, g = r.current, S = sv.current; if (!g) return
    const glod = e.fasi === 'lh' || e.fasi === 'toppur', er = glod ? h === 'est' && (e.fasi === 'lh' || e.tf < 1) : (e.fasi === 'fsh' || e.fasi === 'gul') && i < e.setst
    // Eftir egglos kemur prógesterón úr gulbúinu líka.
    if (h === 'est') { const l = e.fasi === 'gul' && i !== 0 ? LITIR.pro : LITIR.est; m.color.set(l); m.emissive.set(l) }
    a.current += ((er ? 1 : 0) - a.current) * (1 - Math.exp(-dt * (er ? 5 : 3))); g.visible = a.current > 0.02
    const k = L.u.kr, hopp = glod ? Math.abs(Math.sin(L.t * 6.5 + i * 1.3)) * 0.3 : 0, lending = (1 - a.current) * 1.7, kr = L.kreist * 0.1
    g.position.set((x * (1 + kr * 0.6) + (glod ? Math.sign(x) * 0.18 : 0)) * k, (y - kr + hopp + lending) * k, z * k); const s = k * 0.27 * Math.min(1, a.current * 1.4); g.scale.set(s * (1.1 - hopp * 0.4), s * (0.92 + hopp * 0.5), s)
    g.rotation.z = -x * 0.35 + (glod ? 0.2 * Math.sin(L.t * 6.5 + i) : 0.03 * Math.sin(L.t * 1.4 + i)); S.opin = glod ? 1.1 : 0; S.bros = glod ? 1 : 0.35; S.undrun = glod && hopp > 0.2 ? 0.8 : 0; S.hy = glod ? -0.2 : -0.3
  })
  return <group ref={r} visible={false}><mesh material={m} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /></mesh><Andlit sv={sv} fra={i + 11} /></group>
}
/** Heiladingullinn hangir í stilknum. Hann kreistist þegar þú heldur og blæs út þegar LH hleðst upp. */
export function Kirtill({ L }: { L: Stada }) {
  const { scene } = useLikanskra('./models/kirtlar.glb'), r = useRef<THREE.Group>(null), sv = useRef<Svipur>(svipur()), u = L.u
  const { g, midja, k, zf } = useMemo(() => { const g: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) g[o.name] = (o as THREE.Mesh).geometry }); const b = new THREE.Box3(); for (const n of ['framhluti', 'afturhluti']) { g[n].computeBoundingBox(); b.union(g[n].boundingBox!) } const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()); return { g, midja: c, k: 2 / s.x, zf: s.z / s.x } }, [scene])
  const fr = useMemo(() => vefjaefni({ a: '#d98fb4', b: '#9a4f86', tid: 9, hryf: 0.008, gljai: 0.7, brun: 0.5 }), []), af = useMemo(() => vefjaefni({ a: '#d9b08a', b: '#a87a58', tid: 9, hryf: 0.008 }), []), blar = useMemo(() => [new THREE.Color(LITIR.fsh), new THREE.Color(LITIR.lh), new THREE.Color('#d98fb4'), new THREE.Color('#7f9fe0')], [])
  useFrame((_, dt) => {
    const e = L.e, q = r.current, S = sv.current; if (!q) return
    const lh = e.fasi === 'lh', hl = lh ? e.hledsla : 0, mark = e.fasi === 'fsh' && e.haldid ? 1 : 0; L.kreist += (mark - L.kreist) * (1 - Math.exp(-dt * 12))
    const kast = L.hoggT < 0.6 ? Math.sin(L.hoggT * 26) * Math.exp(-L.hoggT * 6) : 0, puls = L.kreist * 0.03 * Math.sin(L.t * 15), nidur = e.hemlun * (e.fasi === 'lok' ? 0 : 0.13)
    const sy = 1 - L.kreist * 0.17 + puls - nidur * 0.5 + hl * 0.24 - kast * 0.24, sx = 1 + L.kreist * 0.1 - puls + nidur * 0.35 + hl * 0.2 + kast * 0.2, titr = lh && hl > GULLID[0] ? 0.03 * Math.sin(L.t * 70) : 0
    q.scale.set(u.kr * sx, u.kr * sy, u.kr * sx); q.position.set(u.kir[0] + titr, u.kir[1] - nidur * u.kr + 0.03 * Math.sin(L.t * 1.3), 0)
    const bl = lh || (e.fasi === 'toppur' && e.tf < 1.5) ? 1 : 0; fr.color.lerp(blar[bl ? 3 : 2], 1 - Math.exp(-dt * 3)); fr.emissive.copy(bl ? blar[1] : blar[0]); fr.emissiveIntensity += ((bl ? 0.12 + hl * 0.55 + 0.5 * Math.max(0, 0.4 - L.hoggT) : L.kreist * 0.28) - fr.emissiveIntensity) * (1 - Math.exp(-dt * 14))
    const sefur = e.fasi === 'gul' || (e.fasi === 'egglos' && e.tf > 1); S.opin = e.fasi === 'bid' ? 0.85 : sefur ? 1 - mj(0.15, 0.6, e.hemlun) : lh ? 1.15 : e.haldid ? 0.35 : 1 - 0.45 * e.hemlun; S.bros = lh || e.fasi === 'toppur' ? 1 : sefur ? 0.4 : e.hemlun > 0.6 ? -0.4 : 0.7; S.undrun = lh && hl > 0.3 ? 0.6 + hl * 0.5 : 0; S.hx = 0; S.hy = -0.55 * (1 - e.hemlun * 0.6)
  })
  return <><group ref={r}>
    <group scale={[k, k, k]}><group position={[-midja.x, -midja.y, -midja.z]}><mesh geometry={g.framhluti} material={fr} raycast={() => null} /><mesh geometry={g.afturhluti} material={af} raycast={() => null} /><mesh geometry={g.stilkur} material={af} raycast={() => null} /></group></group>
    <group position={[0, -0.05, zf - 0.6]} scale={0.66}><Andlit sv={sv} fra={20} /></group>
  </group><group position={[u.kir[0], u.kir[1], 0]}>{SAETI.map((_, i) => <Klossi key={i} L={L} i={i} />)}</group>
  <Merki position={[u.kir[0] - (u.simi ? 0 : u.kr * 1.2), u.kir[1] + (u.simi ? u.kr * 1.02 : 0), 0.4]} hlid={u.simi ? 0 : -14} texti="Heiladingull" flokkur="daufur" /></>
}
