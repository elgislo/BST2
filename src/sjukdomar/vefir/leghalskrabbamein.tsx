import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ve: veirur. dy: hve stór hluti þekjunnar er úr afbrigðilegum frumum. ba: frumur með ljósan baug efst. inn: vöxtur niður fyrir grunnhimnuna. on: ónæmisfrumur. mo: mótefni. ke: keilan sem er tekin. */
const STIG = [
  { ve: 0, dy: 0, ba: 0, inn: 0, on: 0.2, mo: 0, ke: 0, merki: 'Frumur þroskast upp á við', nd: 'Heill legháls' },
  { ve: 1, dy: 0.1, ba: 0.2, inn: 0, on: 0.5, mo: 0, ke: 0, merki: 'HPV kemst í grunnfrumur', nd: 'Sést ekki með berum augum' },
  { ve: 0.7, dy: 0.36, ba: 1, inn: 0, on: 1, mo: 0, ke: 0, merki: 'Neðsti þriðjungurinn breyttur', nd: 'Vægar breytingar' },
  { ve: 0.15, dy: 1.1, ba: 0, inn: 0, on: 0.6, mo: 0, ke: 0, merki: 'Nær öll lögin breytt', nd: 'Miklar breytingar' },
  { ve: 0.05, dy: 1.1, ba: 0, inn: 1, on: 0.8, mo: 0, ke: 0, merki: 'Grunnhimnan er rofin', nd: 'Ífarandi krabbamein' },
  { ve: 0, dy: 0, ba: 0, inn: 0, on: 0.3, mo: 0, ke: 1, merki: 'Heil þekja vex aftur', nd: 'Breytta svæðið er tekið' },
  { ve: 1, dy: 0, ba: 0, inn: 0, on: 0.2, mo: 1, ke: 0, merki: 'Mótefni grípa veiruna', nd: 'Heill legháls' },
]
const W = 4.4, NL = 9, GOT = [-1.05, 0.75]
/** Frumurnar í þekjunni, frá grunnlagi og upp. Neðst eru þær litlar og háar en efst flatar. */
const FR = (() => { const u: { x: number; y: number; z: number; b: number; h: number; k: number; i: number }[] = []; for (const z of [0, -0.5]) { let y = 0; for (let k = 0; k < NL; k++) { const q = k / (NL - 1), n = Math.round(lerp(17, 7, q)), h = lerp(0.42, 0.13, q ** 0.8), b = W / n; for (let i = 0; i < n; i++) u.push({ x: -W / 2 + (i + 0.5 + (k % 2 ? 0.22 : -0.22)) * b, y: y + h / 2, z, b, h, k, i: u.length }); y += h * 0.97 } } return u })()
const TOPP = Math.max(...FR.map((f) => f.y))
const NI = 84
/** Frumur sem vaxa niður í vefinn í tveimur totum. */
const INNI = Array.from({ length: NI }, (_, i) => { const c = GOT[i % 2], d = slembi(i, 30) ** 0.8, v = 0.5 * (1 - 0.55 * d); return { x: c + (slembi(i, 31) - 0.5) * 2 * v, y: -0.12 - 1.05 * d, z: 0.05 - 0.5 * slembi(i, 32), d } })
export function Leghalsthekja({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kven'), bf = useNet('blodfrumur')
  const VE = useMjukt(a.ve, a.ve < 0.1 ? 2 : 0.8), DY = useMjukt(a.dy, a.dy ? 0.5 : 1.6), BA = useMjukt(a.ba, a.ba ? 0.6 : 2), INN = useMjukt(a.inn, a.inn ? 0.45 : 2.5), ON = useMjukt(a.on, 0.7), MO = useMjukt(a.mo, a.mo ? 0.7 : 2.5), KE = useMjukt(a.ke, 0.6)
  const heil = useVef({ a: '#e8a898', b: '#bd6e64', tid: 4, hryf: 0.01, gljai: 0.5 }), veik = useVef({ a: '#b57ab8', b: '#75407e', tid: 4, hryf: 0.015, gljai: 0.5 }), vefur = useVef({ a: '#a8505a', b: '#6a2a38', tid: 2.5, hryf: 0.015, gljai: 0.3 }), aed = useVef({ a: '#c83038', b: '#8a1620', tid: 4, hryf: 0.008, gljai: 0.7 }), eit = useVef({ a: '#6aa0e0', b: '#3a62a8', tid: 4, hryf: 0.02, gljai: 0.5 })
  const leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), legF = useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }), slima = useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.012, gljai: 0.8, tvihlida: true }), gong = useVef({ a: '#c8707a', b: '#94404c', tid: 2, hryf: 0.01, tvihlida: true })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { kj: m('#6a3f9a'), kv: m('#3c1a5c'), baugur: m('#c9a48c', { roughness: 0.8, clearcoat: 0 }), himna: m('#ffd24a', { emissive: '#a07010', emissiveIntensity: 0.35 }), veira: m('#4ad0c0', { emissive: '#0e6a60', emissiveIntensity: 0.45 }), mot: m('#ffb24a', { emissive: '#8a4a08', emissiveIntensity: 0.4 }), mein: m('#8a4a94') } }, [])
  const G = useMemo(() => {
    const y = [new THREE.CapsuleGeometry(0.16, 0.7, 4, 10).translate(0, -0.45, 0), new THREE.CapsuleGeometry(0.15, 0.6, 4, 10).translate(0, 0.38, 0).rotateZ(0.7), new THREE.CapsuleGeometry(0.15, 0.6, 4, 10).translate(0, 0.38, 0).rotateZ(-0.7)]
    return { kubb: new RoundedBoxGeometry(1, 1, 1, 5, 0.24), kula: new THREE.SphereGeometry(1, 24, 18), bjalki: new RoundedBoxGeometry(W + 0.15, 1.45, 1.05, 6, 0.09).translate(0, -0.83, -0.3), himna: new THREE.CapsuleGeometry(0.045, 0.16, 5, 10).rotateZ(Math.PI / 2), aed: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-2.2, -1.2], [-1.5, -1.32], [-0.6, -1.15], [0.3, -1.3], [1.2, -1.12], [2.2, -1.28]].map(([x, q]) => new THREE.Vector3(x, q, 0.22))), 90, 0.1, 16), veira: mergeGeometries([new THREE.IcosahedronGeometry(0.9, 2).toNonIndexed(), ...gull(24).map((v) => new THREE.SphereGeometry(0.2, 8, 6).translate(v.x * 0.88, v.y * 0.88, v.z * 0.88).toNonIndexed())]), mot: mergeGeometries(y), keila: new THREE.CylinderGeometry(0.95, 0.16, 1.7, 40, 1).rotateX(Math.PI) }
  }, [])
  const veikF = (f: { k: number; i: number }) => (f.k + 0.5) / NL < DY.current + (DY.current > 0.02 ? (slembi(f.i, 1) - 0.5) * 0.16 : 0)
  const fruma = (i: number, o: THREE.Object3D, veik: boolean) => { const f = FR[i]; if (!f || veikF(f) !== veik) return false; if (veik) { const r = 0.31 + 0.1 * slembi(f.i, 2); o.position.set(f.x + (slembi(f.i, 3) - 0.5) * 0.1, f.y + (slembi(f.i, 4) - 0.5) * 0.06, f.z + 0.03); o.rotation.z = (slembi(f.i, 5) - 0.5) * 0.9; o.scale.set(Math.max(r, f.b * 0.75), Math.max(f.h * 1.05, r * 0.8), 0.5) } else { o.position.set(f.x, f.y, f.z); o.scale.set(f.b * 0.96, f.h * 0.96, 0.48) } }
  const nFram = FR.length / 2, vx = (i: number) => (i % 3 === 0 ? 0 : (slembi(i, 8) - 0.5) * W * 0.9), virk = stig || s
  /** Veirurnar koma að ofan. Sumar komast niður um litla rifu að grunnfrumunum. */
  const veira = (i: number, t: number, o: THREE.Object3D) => { if (slembi(i, 7) > VE.current) return false; const u = (slembi(i, 9) + t * 0.05) % 1, gripin = MO.current > 0.5, nidur = i % 3 === 0 && !gripin, y = nidur ? lerp(TOPP + 1, 0.2, mjuk(0.05, 0.85, u)) : TOPP + 0.3 + 0.75 * slembi(i, 10) + 0.06 * Math.sin(t * 0.9 + i); o.position.set(nidur ? 0.12 * Math.sin(u * 9) - 0.1 : vx(i) + (gripin && i % 3 === 0 ? (slembi(i, 11) - 0.5) * W * 0.9 : 0), y, 0.36); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.075 * (nidur ? Math.min(1, u * 8, (1 - u) * 8) : 1)) }
  return <group>
    <group position={sima ? [-0.42, 0.45, 0] : [-0.2, -0.5, 0]} scale={sima ? 0.66 : 1.05} rotation={[0.08, 0.14, 0]}>
      <mesh geometry={G.bjalki} material={vefur} raycast={() => null} /><mesh geometry={G.aed} material={aed} raycast={() => null} />
      <Eintok n={FR.length} geo={G.kubb} efni={heil} f={(i, o) => fruma(i, o, false)} />
      <Eintok n={FR.length} geo={G.kubb} efni={veik} f={(i, o) => fruma(i, o, true)} />
      {/* Kjarnar. Í heilli þekju minnka þeir eftir því sem ofar dregur. */}
      <Eintok n={nFram} geo={G.kula} efni={e.kj} f={(i, o) => { const f = FR[i], q = f.k / NL; if (veikF(f)) return false; o.position.set(f.x, f.y, f.z + 0.22); o.scale.set(lerp(0.075, 0.1, q), lerp(0.1, 0.028, q), 0.06) }} />
      <Eintok n={nFram} geo={G.kula} efni={e.kv} f={(i, o) => { const f = FR[i], r = 0.1 + 0.05 * slembi(f.i, 6); if (!veikF(f)) return false; o.position.set(f.x + (slembi(f.i, 3) - 0.5) * 0.1, f.y + (slembi(f.i, 4) - 0.5) * 0.06, f.z + 0.25); o.rotation.z = slembi(f.i, 5) * 3; o.scale.set(r * 1.15, r * 0.85, 0.07) }} />
      {/* Ljós baugur um kjarnann, merki um veirusmit í efri lögum */}
      <Eintok n={nFram} geo={G.kula} efni={e.baugur} f={(i, o) => { const f = FR[i]; if (veikF(f) || f.k < 4 || slembi(f.i, 12) > 0.6 * BA.current) return false; o.position.set(f.x, f.y, f.z + 0.205); o.scale.set(0.19, Math.min(0.1, f.h * 0.5), 0.045) }} />
      {/* Grunnhimnan */}
      <Eintok n={32} geo={G.himna} efni={e.himna} f={(i, o) => { const x = -W / 2 + (i + 0.5) * (W / 32); if (INN.current > 0.15 && GOT.some((c) => Math.abs(x - c) < 0.5 * mjuk(0.1, 0.6, INN.current))) return false; o.position.set(x, -0.06, 0.24) }} />
      <Eintok n={NI} geo={G.kubb} efni={veik} f={(i, o, t) => { const f = INNI[i], k = mjuk(f.d * 0.7, f.d * 0.7 + 0.3, INN.current); if (k < 0.03) return false; o.position.set(f.x, f.y + 0.01 * Math.sin(t + i), f.z + 0.2); o.rotation.z = slembi(i, 33) * 3; o.scale.set(0.32 * k, 0.27 * k, 0.4 * k) }} />
      <Eintok n={NI} geo={G.kula} efni={e.kv} f={(i, o, t) => { const f = INNI[i], k = mjuk(f.d * 0.7, f.d * 0.7 + 0.3, INN.current); if (k < 0.03) return false; o.position.set(f.x, f.y + 0.01 * Math.sin(t + i), f.z + 0.2 + 0.18 * k); o.scale.set(0.1 * k, 0.085 * k, 0.06 * k) }} />
      <Eintok n={14} geo={bf.eitilfruma} efni={eit} f={(i, o, t) => { if (slembi(i, 13) > ON.current) return false; o.position.set(-2 + (i * 4) / 13 + 0.05 * Math.sin(t * 0.6 + i), -0.45 - 0.45 * slembi(i, 14), 0.32); o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(0.12) }} />
      <Eintok n={48} geo={G.veira} efni={e.veira} f={(i, o, t) => veira(i, t, o)} />
      <Eintok n={96} geo={G.mot} efni={e.mot} f={(i, o, t) => { const j = i >> 1; if (slembi(i, 15) > MO.current || MO.current < 0.05 || veira(j, t, o) === false) return false; const w = i * 2.4; o.position.x += Math.cos(w) * 0.15; o.position.y += Math.sin(w) * 0.15; o.rotation.set(0, 0, w + Math.PI / 2); o.scale.setScalar(0.1) }} />
      <Merki position={sima ? [0, -1.95, 0.3] : [0, TOPP + (a.ve > 0.1 ? 1.25 : 0.4), 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!a.inn && <Merki position={[1.55, -0.28, 0.35]} texti="Grunnhimna" flokkur="daufur" />}
    </group>
    {/* Leg og legháls */}
    <group position={sima ? [2.05, 0.65, 0] : [3.75, 0.55, 0]} scale={sima ? 0.13 : 0.225}>
      <mesh geometry={g.leg} material={leg} raycast={() => null} /><mesh geometry={g.leg_flotur} material={legF} raycast={() => null} /><mesh geometry={g.slima} material={slima} raycast={() => null} /><mesh geometry={g.slima_flotur} material={slima} position={[0, 0, 0.012]} raycast={() => null} /><mesh geometry={g.leggong} material={gong} raycast={() => null} /><mesh geometry={g.leggong_flotur} material={legF} raycast={() => null} />
      <Eintok n={46} geo={G.kula} efni={e.mein} f={(i, o) => { const k = Math.max(mjuk(0.3, 1.1, DY.current) * 0.5, INN.current) * (1 - KE.current), h = i % 2 ? 1 : -1; if (k < 0.03 || slembi(i, 16) > 0.35 + 0.65 * INN.current) return false; o.position.set(h * (0.35 + 1 * slembi(i, 17)), -7.35 + 0.9 * slembi(i, 18) * (0.3 + INN.current), 0.3 + 0.35 * slembi(i, 19)); o.scale.setScalar((0.16 + 0.2 * slembi(i, 20)) * (0.6 + 0.6 * k)) }} />
      <Eintok n={1} geo={G.keila} efni={e.mein} f={(_i, o, t) => { const k = KE.current; if (k < 0.05) return false; o.position.set(0, -8.1 - 0.9 * k - 0.1 * Math.sin(t), 0.9 * k); o.scale.setScalar(Math.min(1, k * 2)) }} />
      {!sima && <><Merki position={[0, 5.6, 0]} texti="Leg og legháls" flokkur="daufur" /><Merki position={[0, -11.6, 0]} texti={a.nd} flokkur={virk ? 'fremst' : ''} /></>}
    </group>
  </group>
}
