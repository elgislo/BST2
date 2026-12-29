import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import type { P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import GR from './grind.json'

/** Hryggurinn. ald: 0 fóstur, 0,45 heldur haus, 1 stendur. beint: sveigjurnar teknar af. stokk telur stökk. hogg, vinna og cobb eru mæld og birt í spjaldinu. */
export const SU = { ald: 1, beint: 0, skekkja: 0, kryppa: 0, fetta: 0, stokk: 0, hogg: 0, topp: 0, vinna: 0, cobb: 0 }
const HEITI = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', ...Array.from({ length: 12 }, (_, i) => `t${i + 1}`), 'l1', 'l2', 'l3', 'l4', 'l5']
const N = 24
// Liðamót neðan frá: 0 er þófinn undir L5, 22 þófinn undir C2, 23 snúningur banakringlu, 24 kúpan.
const J: P3[] = [...[...GR.thofar].reverse().map((p) => [0, p[1], p[2]] as P3), [0, 4.62, 0.72], [0, 4.8, 0.72]]
const SEG = Array.from({ length: N }, (_, k) => ({ l: Math.hypot(J[k + 1][1] - J[k][1], J[k + 1][2] - J[k][2]), a: Math.atan2(J[k + 1][2] - J[k][2], J[k + 1][1] - J[k][1]) }))
export function Hryggur() {
  const { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: R } = useLikanskra('./models/stod-rif.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: K } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => ({
    lidir: Array.from({ length: N }, (_, k) => H[HEITI[N - 1 - k]].geometry), thofar: Array.from({ length: 23 }, (_, k) => H['d_' + HEITI[N - 1 - k]].geometry),
    rif: Array.from({ length: 12 }, (_, i) => ({ k: 16 - i, g: sameina([R[`r${i + 1}V`].geometry, R[`r${i + 1}H`].geometry]) })), kupa: sameina(Object.values(K).filter((m) => m.isMesh).map((m) => m.geometry)), mjodm: sameina([H.mjodmV.geometry, H.mjodmH.geometry]),
  }), [H, R, K])
  const E = useMemo(() => ({ hals: grindefni({ litur: '#8fa9b8' }), brjost: grindefni({ litur: '#c4ad82' }), lend: grindefni({ litur: '#c08a5c' }), spjald: grindefni({ litur: '#a88a76' }), kupa: grindefni({ litur: '#bda985' }), rif: grindefni({ litur: '#b3a184', gegn: 0.32, lykill: 'g' }), mj: grindefni({ litur: '#a08f78', gegn: 0.42, lykill: 'g' }), thof: Array.from({ length: 23 }, (_, k) => { const m = grindefni({ litur: '#5f8fa8' }); m.userData.u.gL.value.set('#ff6a3a'); m.userData.k = k; return m }) }), [])
  const rot = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null), kup = useRef<THREE.Group>(null), rL = useRef<(THREE.Group | null)[]>([]), rD = useRef<(THREE.Mesh | null)[]>([]), rR = useRef<(THREE.Mesh | null)[]>([]), lod = useRef<THREE.Mesh>(null), kulan = useRef<THREE.Mesh>(null)
  const s = useRef({ ald: SU.ald, beint: 0, sk: 0, kr: 0, fe: 0, y: 0, v: 0, lofti: false, x: 0, xv: 0, n: SU.stokk, snu: -1.25, hogg: 0, z0: NaN })
  const P = useMemo(() => Array.from({ length: N + 1 }, () => new THREE.Vector3()), []), Q = useMemo(() => Array.from({ length: N }, () => new THREE.Quaternion()), []), w = useMemo(() => ({ e: new THREE.Euler(0, 0, 0, 'ZYX'), q: new THREE.Quaternion(), v: new THREE.Vector3(), i: new THREE.Quaternion() }), [])
  const lM = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color('#8fe0ff').multiplyScalar(1.1), transparent: true, opacity: 0.85, depthTest: false }), [])
  const synLid = useRef<THREE.Group>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.04), q = 1 - Math.exp(-dt * 3.5), c = s.current
    c.ald += (SU.ald - c.ald) * q; c.beint += (SU.beint - c.beint) * q; c.sk += (SU.skekkja - c.sk) * q; c.kr += (SU.kryppa - c.kr) * q; c.fe += (SU.fetta - c.fe) * q
    // Stökk: hryggurinn fellur til jarðar. Sveigjur gefa eftir eins og gormur en beinn hryggur er stífur og kippurinn fer upp í höfuð.
    const mykt = Math.max(0.08, (1 - c.beint) * mjuk(0.4, 0.95, c.ald))
    if (SU.stokk !== c.n) { c.n = SU.stokk; if (!c.lofti) { c.lofti = true; c.v = 4.2; SU.topp = 0 } }
    if (c.lofti) { c.v -= 13 * dt; c.y += c.v * dt; if (c.y <= 0) { c.y = 0; c.lofti = false; c.xv = -c.v * 2.6 * mykt; c.hogg = 1; SU.topp = 1 - 0.62 * mykt; c.v = 0 } }
    const om = 12 + 26 * (1 - mykt); for (let i = 0; i < 2; i++) { c.xv += (-om * om * c.x - 7 * c.xv) * dt / 2; c.x += c.xv * dt / 2 }
    c.hogg *= Math.exp(-dt * 2.4); SU.hogg = c.hogg * SU.topp
    const gc = mjuk(0.28, 0.5, c.ald), gl = mjuk(0.55, 0.95, c.ald)
    P[0].set(0, J[0][1], J[0][2])
    let zz = 0
    for (let k = 0; k < N; k++) {
      const C = -0.62 + 1.35 * (k / (N - 1)), gg = gl + (gc - gl) * mjuk(4, 17, k)
      let a = C + (SEG[k].a - C) * gg
      a *= 1 - 0.94 * c.beint
      a += c.kr * (0.95 * (mjuk(6, 16, k) - 0.32) * mjuk(1, 6, k) - 0.55 * mjuk(17, 23, k))
      a += c.fe * (k < 13 ? 0.52 * Math.cos((k / 5.2) * Math.PI) * (1 - mjuk(5, 13, k)) + 0.1 * mjuk(5, 0, k) : 0)
      a *= 1 + 0.55 * c.x
      const u = Math.min(1, Math.max(0, (k - 2) / 18)), f = 0.38 * c.sk * Math.sin(2 * Math.PI * u), sn = 0.42 * c.sk * Math.sin(Math.PI * u) ** 2
      w.e.set(a - SEG[k].a, sn, f); Q[k].setFromEuler(w.e)
      w.v.set(0, J[k + 1][1] - J[k][1], J[k + 1][2] - J[k][2]).applyQuaternion(Q[k]); P[k + 1].copy(P[k]).add(w.v)
      const g = rL.current[k]!; g.position.set(-J[k][0], -J[k][1], -J[k][2]).applyQuaternion(Q[k]).add(P[k]); g.quaternion.copy(Q[k])
      if (k >= 5) zz += P[k].z / 18
      if (k < 23) {
        const d = rD.current[k]!; if (k) w.q.copy(Q[k - 1]).slerp(Q[k], 0.5); else w.q.copy(w.i.identity()).slerp(Q[k], 0.5)
        d.position.set(0, -J[k][1], -J[k][2]).applyQuaternion(w.q).add(P[k]); d.quaternion.copy(w.q)
        const m = E.thof[k].userData.u.gM; m.value = Math.min(1, 0.52 * (1 - k / 22) + 0.9 * c.hogg * SU.topp)
      }
    }
    G.rif.forEach((r, i) => { const o = rR.current[i]!, g = rL.current[r.k]!; o.position.copy(g.position); o.quaternion.copy(g.quaternion); o.visible = c.ald > 0.9 })
    E.kupa.userData.u.gM.value = Math.min(1, c.hogg * SU.topp * 1.1)
    // Höfuðið rís að mestu upp svo augun horfi fram.
    w.q.copy(Q[N - 1]).slerp(w.i.identity(), 0.72 * mjuk(0.25, 0.5, c.ald)); kup.current!.position.set(0, -J[24][1] + 5.4, -J[24][2] + 0.8).applyQuaternion(w.q).add(P[24]); kup.current!.quaternion.copy(w.q)
    // Þyngdarlínan: meðalstaða efri hryggjar og höfuðs. Frávik frá heilbrigðri stöðu þarf vöðva til að halda við.
    const z = zz * 0.75 + P[24].z * 0.25; if (Number.isNaN(c.z0)) c.z0 = GR.lidir.slice(1, 19).reduce((a, p) => a + p[2], 0) / 18 * 0.75 + 0.72 * 0.25 - 0.09
    SU.vinna = Math.min(1, 0.12 + Math.max(0, Math.abs(z - c.z0) - 0.05) * 3 + 0.14 * c.sk); SU.cobb = Math.round(0.76 * c.sk * 57.3)
    lod.current!.position.set(0, 1.6, z + 0.16); kulan.current!.position.set(0, 3.1, z + 0.16)
    const st = 0.5 + 0.5 * mjuk(0, 1, c.ald); hop.current!.scale.setScalar(0.68 * (0.55 + 0.45 * st))
    const mal = c.sk > 0.4 || SU.skekkja ? 2.75 : -1.25 + 0; c.snu += (mal - c.snu) * (1 - Math.exp(-dt * 2.4)); hop.current!.rotation.y = -c.snu
    rot.current!.position.y = c.y * 0.7
  })
  const syna = (f: (c: { ald: number; sk: number; snu: number }) => boolean) => (e: HTMLElement) => { e.style.opacity = f(s.current) ? '1' : '0' }
  return <group ref={rot}><group ref={hop} position={[0.8, -1.2, 0]}>
    {G.lidir.map((g, k) => <group key={k} ref={(e) => { rL.current[k] = e }}><mesh geometry={g} material={k > 16 ? E.hals : k > 4 ? E.brjost : E.lend} raycast={() => null} /></group>)}
    {G.thofar.map((g, k) => <mesh key={k} ref={(e) => { rD.current[k] = e }} geometry={g} material={E.thof[k]} raycast={() => null} />)}
    <mesh geometry={H.spjald.geometry} material={E.spjald} raycast={() => null} /><mesh geometry={G.mjodm} material={E.mj} raycast={() => null} renderOrder={2} />
    {G.rif.map((r, i) => <mesh key={i} ref={(e) => { rR.current[i] = e }} geometry={r.g} material={E.rif} raycast={() => null} renderOrder={3} />)}
    <group ref={kup}><mesh geometry={G.kupa} material={E.kupa} raycast={() => null} /></group>
    <mesh ref={lod} material={lM} renderOrder={7}><cylinderGeometry args={[0.018, 0.018, 7.4, 8]} /></mesh><mesh ref={kulan} material={lM} renderOrder={7}><sphereGeometry args={[0.09, 16, 12]} /></mesh>
    <group ref={synLid}><Merki position={[0, 4.2, 0.7]} texti="Hálsliðir, 7" hlid={60} flokkur="lina" breyta={syna((c) => c.ald > 0.8 && c.sk < 0.3)} /><Merki position={[0, 2.4, 0.1]} texti="Brjóstliðir, 12" hlid={-80} flokkur="lina" breyta={syna((c) => c.ald > 0.8 && c.sk < 0.3)} /><Merki position={[0, -0.1, 0.95]} texti="Lendaliðir, 5" hlid={90} flokkur="lina" breyta={syna((c) => c.ald > 0.8 && c.sk < 0.3)} /><Merki position={[0, -1.5, -0.1]} texti="Spjaldbein, 5 samvaxnir" hlid={-60} flokkur="lina" breyta={syna((c) => c.ald > 0.8 && c.sk < 0.3)} /><Merki position={[0, 3.1, 0.85]} texti="Þyngdarlína" hlid={110} flokkur="lina" breyta={syna((c) => c.sk < 0.3)} /></group>
  </group></group>
}
