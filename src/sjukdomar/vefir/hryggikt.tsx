import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** sp: bólga í spjaldliðum. bo: bólga í festum hryggjarins. fi: fita í mergnum. be: beinbrýr. hr: hve mikið hryggurinn hreyfist. mo: mótefni gegn TNF. */
const STIG = [
  { sp: 0, bo: 0, fi: 0, be: 0, hr: 1, mo: 0, merki: 'Sveigjanlegur hryggur', horn: 'Heil liðbandsfesta' },
  { sp: 1, bo: 0.15, fi: 0, be: 0, hr: 0.8, mo: 0, merki: 'Bólga í spjaldliðum', horn: 'Ónæmisfrumur safnast að' },
  { sp: 1, bo: 1, fi: 0.3, be: 0, hr: 0.55, mo: 0, merki: 'Bólga í hornum hryggjarliða', horn: 'Bólga í festunni' },
  { sp: 0.8, bo: 0.7, fi: 0.9, be: 0.55, hr: 0.3, mo: 0, merki: 'Nýtt bein vex', horn: 'Beinbroddar vaxa saman' },
  { sp: 0.25, bo: 0.15, fi: 0.15, be: 1, hr: 0.02, mo: 0, merki: 'Hryggurinn er samvaxinn', horn: 'Beinbrú yfir þófann' },
  { sp: 0.15, bo: 0.1, fi: 0.7, be: 0.55, hr: 0.6, mo: 1, merki: 'Bólgan hjaðnar', horn: 'TNF er bundið' },
  { sp: 0.7, bo: 0.55, fi: 0.8, be: 0.5, hr: 0.75, mo: 0, merki: 'Hreyfingin eykst', horn: 'Beinbroddar vaxa saman' },
]
/** Þófarnir neðan frá: miðja, halli og víddir, mælt af líkaninu. Hver hryggjarliður hreyfist um þófann undir sér. */
const LIDIR: [string, number, number, number, number, number][] = [['l5', -0.906, 0.716, -0.49, 0.25, 0.21], ['l4', -0.57, 0.839, -0.35, 0.26, 0.21], ['l3', -0.264, 0.921, -0.23, 0.24, 0.21], ['l2', 0.074, 0.957, -0.06, 0.23, 0.205], ['l1', 0.394, 0.919, 0.16, 0.22, 0.205], ['t12', 0.695, 0.833, 0.3, 0.225, 0.22], ['t11', 0.987, 0.755, 0.25, 0.215, 0.22], ['t10', 1.272, 0.68, 0.2, 0.2, 0.2], ['t9', 1.552, 0.627, 0.23, 0.2, 0.195], ['t8', 1.812, 0.553, 0.19, 0.19, 0.19]]
const NAFN = (i: number) => `d_${LIDIR[i][0]}`, HB = 0.25
export function Hryggurinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('stod-hryggur'), sj = useNet('sjuk')
  const SP = useMjukt(a.sp, 0.7), BO = useMjukt(a.bo, 0.7), FI = useMjukt(a.fi, 0.6), BE = useMjukt(a.be, 0.45), HR = useMjukt(a.hr, 0.8), MO = useMjukt(a.mo, 1), T = useRef(0), rl = useRef<(THREE.Group | null)[]>([])
  const bein = useVef({ a: '#c8b48e', b: '#8c7450', tid: 7, hryf: 0.006, gljai: 0.25 }), stort = useVef({ a: '#c8b48e', b: '#927a56', tid: 3, hryf: 0.03, gljai: 0.2 }), thofi = useVef({ a: '#84a8b4', b: '#54788a', tid: 5, hryf: 0.006, gljai: 0.5 }), band = useVef({ a: '#c8c0a8', b: '#948a70', tid: 6, hryf: 0.01, gljai: 0.5 }), t4 = useVef({ a: '#5a8ae0', b: '#2e4c9a', tid: 5, hryf: 0.04, gljai: 0.4 }), nytt = useVef({ a: '#d4ae70', b: '#a07c44', tid: 1.6, hryf: 0.03, gljai: 0.2 })
  const { e: bru, u } = useBodefni({ a: '#d4ae70', b: '#a07c44', tid: 14, hryf: 0.012, gljai: 0.2, tvihlida: true }, 'beinbru', `if(abs(vO.y)<${(HB / 2).toFixed(3)}*(1.-bG*1.25)+.05*(vs(vO*22.)-.35)*step(bG,.97)||bG<.02)discard;`, { bG: 0 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.4, ...x }); return { mjodm: m('#c8b48e', { transparent: true, opacity: 0.32, depthWrite: false }), bolga: m('#e02c28', { transparent: true, opacity: 0.62, depthWrite: false, emissive: '#a01010', emissiveIntensity: 0.6 }), fita: m('#e8c040', { transparent: true, opacity: 0.7, depthWrite: false }), tnf: m('#ffa030', { emissive: '#a04a08', emissiveIntensity: 0.6 }), moti: m('#48c890', { emissive: '#0c5a38', emissiveIntensity: 0.3 }) } }, [])
  const G = useMemo(() => {
    const bryr = LIDIR.map(([, , , , rx, rz]) => { const N = 60, M = 16, P: number[] = [], ix: number[] = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const w = lerp(-2.05, 2.05, i / N), v = j / M, b = 1.02 + 0.2 * (1 - (2 * v - 1) ** 2) + 0.03 * Math.sin(w * 9 + j); P.push(Math.sin(w) * rx * b, (v - 0.5) * HB, Math.cos(w) * rz * b) } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const k = j * (N + 1) + i; ix.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1) } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(ix); q.computeVertexNormals(); return q })
    const arm = (h: number) => new THREE.CapsuleGeometry(0.13, 0.7, 5, 10).translate(0, 0.45, 0).rotateZ(h)
    return { bryr, kula: new THREE.SphereGeometry(1, 28, 20), bolur: new RoundedBoxGeometry(1.5, 1.05, 1.1, 8, 0.16), thofi: new RoundedBoxGeometry(1.42, 0.56, 1.02, 8, 0.22), band: Array.from({ length: 7 }, (_, i) => { const z = -0.42 + 0.14 * i; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.79, 1.45, z], [0.8, 0.6, z], [0.86, 0, z], [0.8, -0.6, z], [0.79, -1.45, z]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), 50, 0.05, 10) }), hnudur: new THREE.IcosahedronGeometry(1, 3), arm: [arm(0.75), arm(-0.75), arm(Math.PI)] }
  }, [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); u.bG.value = BE.current; const h = Math.sin(T.current * 0.9) * HR.current; rl.current.forEach((r) => { if (r) r.rotation.x = 0.062 * h + 0.03 * BE.current }) })
  const virk = stig || s
  /** Liðirnir hver ofan á öðrum svo allur hryggurinn sveigist. */
  const byggja = (i: number): ReactNode => {
    if (i >= LIDIR.length) return null
    const [n, y, z, halli, rx, rz] = LIDIR[i], hal = -Math.atan(halli)
    return <group key={n} position={[0, y, z]} ref={(r) => { rl.current[i] = r }}><group position={[0, -y, -z]}>
      <mesh geometry={g[n]} material={bein} raycast={() => null} /><mesh geometry={g[NAFN(i)]} material={thofi} raycast={() => null} />
      <group position={[0, y, z]} rotation={[hal, 0, 0]}>
        <mesh geometry={G.bryr[i]} material={bru} raycast={() => null} />
        <Eintok n={2} geo={G.kula} efni={e.bolga} rod={4} f={(j, o, t) => { const k = BO.current * (0.6 + 0.4 * slembi(i * 2 + j, 1)) * (1 + 0.08 * Math.sin(t * 2.4 + i)); if (k < 0.04) return false; o.position.set(-rx * 0.35, (j ? 1 : -1) * 0.085, rz * 0.86); o.scale.set(rx * 0.75 * k, 0.05 * k, 0.075 * k) }} />
        <Eintok n={2} geo={G.kula} efni={e.fita} rod={3} f={(j, o) => { const k = FI.current * (1 - 0.5 * BO.current) * (slembi(i * 2 + j, 2) > 0.3 ? 1 : 0); if (k < 0.05) return false; o.position.set(-rx * 0.6, (j ? 1 : -1) * 0.13, rz * 0.62); o.scale.set(rx * 0.5 * k, 0.045 * k, 0.09 * k) }} />
      </group>
      {byggja(i + 1)}
    </group></group>
  }
  return <group position={sima ? [-0.1, 0.95, 0] : [0.3, -0.1, 0]} scale={sima ? 0.56 : 1}>
    <group position={sima ? [-1.4, 0.15, 0] : [-0.75, 0.32, 0]} rotation={[0.06, 0.98, 0]} scale={sima ? 1.25 : 1.28}>
      <mesh geometry={g.spjald} material={bein} raycast={() => null} /><mesh geometry={g.mjodmH} material={e.mjodm} renderOrder={5} raycast={() => null} /><mesh geometry={g.mjodmV} material={e.mjodm} renderOrder={5} raycast={() => null} />
      <Eintok n={6} geo={G.kula} efni={e.bolga} rod={6} f={(i, o, t) => { const h = i % 2 ? 1 : -1, k = SP.current * (1 + 0.07 * Math.sin(t * 2.2 + i)); if (k < 0.04) return false; const j = Math.floor(i / 2); o.position.set(h * [0.5, 0.45, 0.37][j], [-1.08, -1.26, -1.44][j], [0.34, 0.22, 0.14][j]); o.scale.set(0.055 * k, 0.12 * k, 0.12 * k) }} />
      {byggja(0)}
      <Merki position={sima ? [0, -2.65, 0.6] : [0, 2.42, 0.6]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && <Merki position={[-0.45, -1.25, 0.3]} hlid={-60} texti="Spjaldliður" flokkur={a.sp > 0.7 && a.bo < 0.5 ? 'lina fremst' : 'lina daufur'} />}
    </group>
    {/* Stækkað horn: tveir hryggjarliðir, þófi á milli og liðbandið framan á þeim */}
    <group position={sima ? [1.65, 0.7, 0] : [2.95, 0.1, 0]} rotation={[0.12, -0.72, 0]} scale={sima ? 0.92 : 1.05}>
      <mesh geometry={G.bolur} material={stort} position={[0, 0.82, 0]} raycast={() => null} /><mesh geometry={G.bolur} material={stort} position={[0, -0.82, 0]} raycast={() => null} /><mesh geometry={G.thofi} material={thofi} raycast={() => null} />
      {G.band.map((q, i) => <mesh key={i} geometry={q} material={band} raycast={() => null} />)}
      <Eintok n={150} geo={G.hnudur} efni={nytt} f={(i, o) => { const u = slembi(i, 3), z = -0.46 + 0.92 * slembi(i, 4), h = i % 2 ? 1 : -1, k = mjuk(1 - u - 0.02, 1 - u + 0.12, BE.current * 1.15 - 0.02); if (k < 0.03) return false; const y = h * 0.42 * u; o.position.set(0.76 + 0.2 * Math.sqrt(1 - (y / 0.46) ** 2) + 0.03 * slembi(i, 5), y, z); o.rotation.set(i, i, 0); o.scale.set(0.09, 0.075, 0.09).multiplyScalar(k * (0.8 + 0.4 * slembi(i, 6))) }} />
      <Eintok n={4} geo={G.kula} efni={e.bolga} rod={4} f={(i, o, t) => { const h = i % 2 ? 1 : -1, k = Math.max(BO.current, 0.4 * SP.current * (1 - MO.current)) * (1 + 0.06 * Math.sin(t * 2.4 + i)); if (k < 0.05) return false; o.position.set(0.66, h * (0.45 + 0.02 * i), i < 2 ? 0.3 : -0.1); o.scale.set(0.3 * k, 0.24 * k, 0.32 * k) }} />
      <Eintok n={2} geo={G.kula} efni={e.fita} rod={3} f={(i, o) => { const k = FI.current * (1 - 0.6 * BO.current); if (k < 0.05) return false; o.position.set(0.42, (i ? 1 : -1) * 0.62, 0.42); o.scale.set(0.3 * k, 0.24 * k, 0.17 * k) }} />
      <Eintok n={26} geo={sj.tfruma_sma} efni={t4} f={(i, o, t) => { if (slembi(i, 7) > Math.max(BO.current, 0.35 * SP.current * (1 - 0.8 * MO.current))) return false; const h = i % 2 ? 1 : -1, w = slembi(i, 8) * 6.283 + 0.25 * Math.sin(t * 0.6 + i), r = 0.16 + 0.3 * slembi(i, 9); o.position.set(0.98 + r * 0.6 * Math.cos(w), h * 0.45 + r * Math.sin(w), 0.62 * slembi(i, 10) + 0.05); o.rotation.set(0, t * 0.3 + i, 0); o.scale.setScalar(0.085) }} />
      <Agnir n={70} litur="#ffa030" ljos={0.3} f={(i, t, o) => { if (slembi(i, 11) > BO.current * (1 - 0.8 * MO.current) + 0.25 * MO.current) return false; const u0 = (slembi(i, 12) + t * 0.16) % 1, h = i % 2 ? 1 : -1, w = slembi(i, 13) * 6.283, r = 0.1 + 0.55 * u0; o.position.set(0.95 + r * Math.cos(w), h * 0.45 + r * Math.sin(w), 0.3 + 0.35 * slembi(i, 14)); o.scale.setScalar(Math.min(1, u0 * 8, (1 - u0) * 5)) }}><sphereGeometry args={[0.03, 12, 10]} /></Agnir>
      {G.arm.map((q, j) => <Eintok key={j} n={22} geo={q} efni={e.moti} f={(i, o, t) => { if (slembi(i, 15) > MO.current) return false; const h = i % 2 ? 1 : -1, w = slembi(i, 16) * 6.283 + t * 0.15, r = 0.25 + 0.45 * slembi(i, 17); o.position.set(1 + r * 0.7 * Math.cos(w), h * 0.45 + r * Math.sin(w), 0.45 + 0.3 * slembi(i, 18)); o.rotation.z = t * 0.3 + i; o.scale.setScalar(0.09) }} />)}
      <Merki position={[0.1, sima ? 1.75 : 1.68, 0]} texti={a.horn} flokkur={virk ? 'fremst' : ''} />{!sima && <><Merki position={[-0.2, 0, 0.55]} texti="Þófi" flokkur="daufur" /><Merki position={[0.8, -1.4, 0.4]} hlid={-45} texti="Liðband" flokkur="lina daufur" /></>}
    </group>
  </group>
}
