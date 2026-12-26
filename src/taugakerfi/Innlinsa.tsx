/* Flipinn Inn: sneið úr mjóbaksmænunni, stækkuð. Hér sést hvar boðin fara yfir og hvar snertingin hemur verkinn í afturhorninu. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ror } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Merki } from '../svid/Merki'
import { Sneid } from '../maena/Sneid'
import { AFT, LEIDIR_LINSU, LENS_TIMI, LINSA_S, LINSA_ST, M, SNEIDI, ferill, type Inn, type P3 } from './inn-heimur'
import { THRAEDIR, type Gerd } from './inn-likan'

export type Linsusyn = 'yfir' | 'nudd'
const HEMLUR = '#4fe0c8', VERKFRUMA = '#ff8ac8', ORVAR = '#fff3dc'
const KEILA: [Gerd, P3][] = [['ab', LEIDIR_LINSU.ab.upp], ['ad', LEIDIR_LINSU.ad.upp]]

/** Þetta er hluti af senunni: hann tekur við G og sér um sig sjálfur. Merkin eru aðeins sýnd þegar merki er satt. */
export function Linsa({ G, syn, merki, simi }: { G: Inn; syn: Linsusyn; merki: boolean; simi: boolean }) {
  const camera = useThree((x) => x.camera), grp = useRef<THREE.Group>(null), hem = useRef<THREE.MeshStandardMaterial>(null), pn = useRef<THREE.MeshStandardMaterial>(null), lina = useRef<THREE.Line>(null), tbar = useRef<THREE.MeshStandardMaterial>(null)
  const F = useMemo(() => {
    const k = (['ab', 'ad', 'c'] as const).map((g) => ({ g, geo: ror(LEIDIR_LINSU[g].p, g === 'c' ? 0.017 : 0.022, 80, 8), k: ferill(LEIDIR_LINSU[g].p) }))
    const col = { geo: ror(LEIDIR_LINSU.col.p, 0.016, 30, 8), k: ferill(LEIDIR_LINSU.col.p) }
    const hlid = ror([AFT.hem, [-0.33, 0.47, 0.34], [-0.37, 0.4, 0.34]], 0.014, 20, 8)
    const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()])
    return { k, col, hlid, lg, ln: new THREE.Line(lg, new THREE.LineBasicMaterial({ color: '#ffe9d8', transparent: true, opacity: 0.35, depthWrite: false })) }
  }, [])
  useFrame((_, dt) => {
    const g = grp.current
    if (!g) return
    const a = (simi ? LINSA_S : LINSA_ST)[syn], d = Math.min(1, (HR.stopp ? HR.raun : dt || HR.raun) * 3.2), mark = G.h.stig === 'bid' ? 0 : a.s
    g.position.x += (a.p[0] - g.position.x) * d; g.position.y += (a.p[1] - g.position.y) * d; g.position.z += (a.p[2] - g.position.z) * d
    g.scale.setScalar(g.scale.x + (mark - g.scale.x) * d)
    g.visible = g.scale.x > 0.02
    // Sneiðin snýr að myndavélinni svo hún sjáist sem hringur.
    g.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z) * 0.9
    // Tengilínan frá mænunni að sneiðinni sést aðeins þegar sneiðin er hjá mænunni.
    const l = F.ln
    l.visible = g.visible && syn === 'yfir'
    const p = F.lg.attributes.position as THREE.BufferAttribute
    p.setXYZ(0, M[0] + 0.2, M[1], M[2]); p.setXYZ(1, g.position.x - 1.5 * g.scale.x, g.position.y - 0.2, g.position.z); p.needsUpdate = true
    const q = G.h
    if (hem.current) hem.current.emissiveIntensity += ((0.12 + 1.9 * q.g) - hem.current.emissiveIntensity) * d
    if (tbar.current) tbar.current.emissiveIntensity = hem.current?.emissiveIntensity ?? 0
    if (pn.current) pn.current.emissiveIntensity += ((0.1 + 1.6 * q.verkur) - pn.current.emissiveIntensity) * d
  })
  const bak = useMemo(() => new THREE.CircleGeometry(1.62, 80), [])
  const merkin = merki && syn === 'yfir'
  return <>
    <primitive object={F.ln} />
    <group ref={grp} scale={0.001} visible={false}>
      <mesh geometry={bak} position={[0, 0, -0.34]} raycast={() => null} renderOrder={0}><meshBasicMaterial color="#120c1c" transparent opacity={0.88} depthWrite={false} /></mesh>
      <mesh position={[0, 0, -0.33]} raycast={() => null}><ringGeometry args={[1.6, 1.66, 80]} /><meshBasicMaterial color="#ffe9d8" transparent opacity={0.5} depthWrite={false} /></mesh>
      <Sneid i={SNEIDI} d={0.5} birta={(h) => (h === 'gratt' ? 0.6 : 0.4)} />
      {F.k.map((x) => <mesh key={x.g} geometry={x.geo} raycast={() => null} renderOrder={5}><meshStandardMaterial color={THRAEDIR[x.g].litur} emissive={THRAEDIR[x.g].litur} emissiveIntensity={0.45} roughness={0.5} /></mesh>)}
      <mesh geometry={F.col.geo} raycast={() => null} renderOrder={5}><meshStandardMaterial color={THRAEDIR.ab.litur} emissive={THRAEDIR.ab.litur} emissiveIntensity={0.45} /></mesh>
      <mesh geometry={F.hlid} raycast={() => null} renderOrder={5}><meshStandardMaterial ref={tbar} color={HEMLUR} emissive={HEMLUR} emissiveIntensity={0.3} /></mesh>
      <mesh position={[-0.4, 0.375, 0.34]} rotation={[0, 0, 0.75]} raycast={() => null} renderOrder={5}><boxGeometry args={[0.15, 0.028, 0.028]} /><meshStandardMaterial color={HEMLUR} emissive={HEMLUR} emissiveIntensity={0.8} /></mesh>
      <mesh position={AFT.hem} raycast={() => null} renderOrder={6}><sphereGeometry args={[0.062, 28, 20]} /><meshStandardMaterial ref={hem} color={HEMLUR} emissive={HEMLUR} emissiveIntensity={0.15} roughness={0.4} /></mesh>
      <mesh position={AFT.verk} raycast={() => null} renderOrder={6}><sphereGeometry args={[0.078, 28, 20]} /><meshStandardMaterial ref={pn} color={VERKFRUMA} emissive={VERKFRUMA} emissiveIntensity={0.2} roughness={0.4} /></mesh>
      <mesh position={AFT.gel2} raycast={() => null} renderOrder={6}><sphereGeometry args={[0.046, 20, 14]} /><meshStandardMaterial color="#ff7a7a" emissive="#ff7a7a" emissiveIntensity={0.3} /></mesh>
      {KEILA.map(([g, p]) => <mesh key={g} position={[p[0], p[1], p[2] + 0.1]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null} renderOrder={6}><coneGeometry args={[0.075, 0.2, 18]} /><meshStandardMaterial color={THRAEDIR[g].litur} emissive={THRAEDIR[g].litur} emissiveIntensity={0.9} /></mesh>)}
      <Agnir n={G.lens.length} litur={ORVAR} ljos={1.3} gegn={1} f={(i, _t, o) => {
        const r = G.lens[i]
        if (!r) return false
        const u = (G.sc - r.sc0) / LENS_TIMI
        if (u <= 0 || u >= 1) return false
        const L = r.col ? LEIDIR_LINSU.col : LEIDIR_LINSU[r.g], k = r.col ? F.col.k : F.k[['ab', 'ad', 'c'].indexOf(r.g)].k
        const stopp = !r.fer ? L.sy : 2, s = Math.min(u, stopp)
        k.getPointAt(s, o.position)
        o.position.z += 0.03
        const bl = !r.fer && u > L.sy ? Math.max(0, 1 - (u - L.sy) * 4) : 1
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9) * bl * (r.col ? 0.7 : 1))
      }}><sphereGeometry args={[0.058, 14, 12]} /></Agnir>
      {merkin && <>
        <Merki position={LEIDIR_LINSU.ab.upp} hlid={-50} texti="Snerting: upp sömu megin" flokkur="lina inn-m-ab" />
        <Merki position={LEIDIR_LINSU.ad.upp} hlid={30} texti="Verkur: upp hinum megin" flokkur="lina inn-m-ad" />
        <Merki position={AFT.yfir} hlid={60} texti="Verkurinn fer yfir hér" flokkur="lina daufur" />
      </>}
      {merki && syn === 'nudd' && <>
        <Merki position={AFT.hem} hlid={-60} texti={simi ? 'Hemur' : 'Hamlandi taugafruma'} flokkur="lina inn-m-hem" />
        {!simi && <Merki position={AFT.verk} hlid={60} texti="Fruma sem ber verkinn upp" flokkur="lina inn-m-verk" />}
        <Merki position={AFT.dalkur} hlid={60} texti={simi ? 'Snerting' : 'Snerting: upp sömu megin'} flokkur="lina inn-m-ab" />
        <Merki position={LEIDIR_LINSU.ad.upp} hlid={30} texti={simi ? 'Verkur' : 'Verkur: upp hinum megin'} flokkur="lina inn-m-ad" />
      </>}
    </group>
  </>
}
