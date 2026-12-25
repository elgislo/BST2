import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** slim: þykkt slímsins. bakt: bakteríur. bolga: hvít blóðkorn. dypt: dýpt sársins. blaedir: 0 til 1. */
const STIG = [
  { slim: 0.75, bakt: 0, bolga: 0, dypt: 0, blaedir: 0, merki: 'Slímið heldur sýrunni frá' },
  { slim: 0.7, bakt: 1, bolga: 0.1, dypt: 0, blaedir: 0, merki: 'H. pylori í slíminu' },
  { slim: 0.38, bakt: 1, bolga: 1, dypt: 0.12, blaedir: 0, merki: 'Bólga og þynnra slím' },
  { slim: 0.34, bakt: 0.9, bolga: 1, dypt: 1.35, blaedir: 0, merki: 'Sýran brennir sár' },
  { slim: 0.32, bakt: 0.9, bolga: 1, dypt: 2.05, blaedir: 1, merki: 'Æð í botninum blæðir' },
]
const Y0 = 0.35, YU = -0.95, YV = -2.05, YB = -3.1, AED = -1.62, BR = 1.35
export function Slimhud({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), S = useMjukt(a.slim, 0.6), P = useMjukt(a.bakt, 0.6), I = useMjukt(a.bolga, 0.6), D = useMjukt(a.dypt, 0.6), O = useMjukt(a.blaedir, 0.8)
  const him = useVef({ a: '#e8948a', b: '#a84a55', tid: 3, hryf: 0.03, gljai: 0.4, tvihlida: true }), und = useVef({ a: '#f0c8b0', b: '#b0806c', tid: 3, hryf: 0.04, gljai: 0.2, tvihlida: true }), vod = useVef({ a: '#b8443e', b: '#6e1e24', tid: 4, hryf: 0.04, gljai: 0.35, tvihlida: true }), hv = useVef({ a: '#e8e2f8', b: '#8a7ac0', tid: 6, hryf: 0.06, gljai: 0.4 }), aed = useVef({ a: '#d8403e', b: '#7a161e', tid: 3, hryf: 0.02, gljai: 0.6 })
  const slim = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8e0e8', roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), [])
  const gigur = (x: number, z: number) => { const r = Math.hypot(x, z * 0.9 + 0.1); return D.current * mjuk(BR, BR * 0.55, r) }, bylgja = (x: number, z: number) => 0.09 * Math.sin(x * 1.7 + z) + 0.05 * Math.sin(z * 2.6 - x), topp = (x: number, z: number) => Y0 + bylgja(x, z) - gigur(x, z), slimT = (x: number, z: number) => topp(x, z) + S.current * (1 - 0.94 * mjuk(BR * 1.15, BR * 0.5, Math.hypot(x, z)) * Math.min(1, D.current * 4))
  const l = () => D.current * 3, ls = () => D.current * 3 + S.current * 7
  /** Gormlaga baktería með svipum á öðrum enda. */
  const bakt = useMemo(() => {
    const V = (f: (u: number) => [number, number, number], n: number) => new THREE.CatmullRomCurve3(Array.from({ length: n }, (_, i) => new THREE.Vector3(...f(i / (n - 1)))))
    const b = new THREE.TubeGeometry(V((u) => [(u - 0.5) * 0.62, 0.075 * Math.sin(u * 11), 0.075 * Math.cos(u * 11)], 22), 60, 0.07, 14), end = [-0.31, 0.31].map((x, i) => new THREE.SphereGeometry(0.07, 14, 10).translate(x, i ? 0.075 * Math.sin(11) : 0, 0.075 * (i ? Math.cos(11) : 1)))
    return mergeGeometries([b, ...end, ...[0, 2.1, 4.2].map((h) => new THREE.TubeGeometry(V((u) => [-0.33 - u * 0.48, 0.03 * Math.sin(h) + u * 0.13 * Math.sin(u * 9 + h), 0.05 + u * 0.13 * Math.cos(u * 9 + h)], 16), 40, 0.013, 8))])
  }, [])
  const FR = 62, fx = (i: number) => -7 + (i + 0.5) * (14 / FR)
  return <group position={sima ? [0, 1.35, 0] : [0.7, 0.55, 0]} rotation={[0.16, -0.1, 0]} scale={sima ? 0.58 : 0.9}>
    <Jardlag topp={topp} botn={() => YU} efni={him} lykill={l} /><Jardlag topp={(x, z) => Math.min(YU, topp(x, z))} botn={() => YV} efni={und} lykill={l} /><Jardlag topp={(x, z) => Math.min(YV, topp(x, z))} botn={() => YB} efni={vod} lykill={l} />
    <Jardlag topp={slimT} botn={(x) => topp(x, 0) - 0.01} efni={slim} lykill={ls} rod={5} />
    {/* Þekjufrumur fremst í skurðinum */}
    <Agnir n={FR} litur="#f7b8a8" ljos={0.06} f={(i, _t, o) => { const x = fx(i), d = gigur(x, 0), k = 1 - mjuk(0.1, 0.4, d); if (k < 0.05) return false; o.position.set(x, topp(x, 0) - 0.21, 0.05); o.scale.set(1, k, 1) }}><capsuleGeometry args={[0.095, 0.24, 10, 18]} /></Agnir>
    <Agnir n={FR} litur="#7a4a9a" ljos={0.05} r={0.06} f={(i, _t, o) => { const x = fx(i), k = 1 - mjuk(0.1, 0.4, gigur(x, 0)); if (k < 0.05) return false; o.position.set(x, topp(x, 0) - 0.27, 0.12) }} />
    {/* Magasýran */}
    <Agnir n={190} litur="#e6ff4a" ljos={0.85} r={0.055} f={(i, t, o) => { const x = (slembi(i, 1) - 0.5) * 13.5, z = -slembi(i, 2) * 2 + 0.05, u = (slembi(i, 3) + t * 0.09) % 1, nd = lerp(slimT(x, z) + 0.06, topp(x, z) + 0.05, 0.4 * mjuk(0.5, 0.3, S.current)); o.position.set(x + 0.1 * Math.sin(t + i), lerp(3, nd, u), z); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }} />
    {/* Helicobacter pylori */}
    <Agnir n={30} litur="#3fd0a8" ljos={0.22} f={(i, t, o) => { if (slembi(i, 4) > P.current * 1.02 || P.current < 0.05) return false; let x = (slembi(i, 5) - 0.5) * 12 + 0.4 * Math.sin(t * 0.35 + i * 2); if (D.current > 0.5 && Math.abs(x) < BR) x = Math.sign(x || 1) * (BR + 0.2 + slembi(i, 6)); const z = 0.12 - slembi(i, 7) * 0.9, k = mjuk(0, 0.8, P.current + slembi(i, 8) * 0.2); o.position.set(x, lerp(2.2, topp(x, z) + 0.12 + 0.3 * slembi(i, 9) * S.current + 0.03 * Math.sin(t * 3 + i), k), z); o.rotation.set(t * 5 + i, 0, Math.cos(t * 0.35 + i * 2) > 0 ? 0.2 : Math.PI - 0.2) }}><primitive object={bakt} attach="geometry" /></Agnir>
    {/* Hvít blóðkorn koma úr æðunum upp í slímhúðina */}
    <Blodrur n={38} e={hv} f={(i, t, o) => { const k = mjuk(slembi(i, 10) * 0.7, slembi(i, 10) * 0.7 + 0.3, I.current), x = (slembi(i, 11) - 0.5) * (i % 2 ? 11 : 4.6), y = lerp(AED, YU + 0.15 + slembi(i, 12) * 0.75, k); o.position.set(x + 0.04 * Math.sin(t + i), Math.min(y, topp(x, 0) - 0.12), 0.1); o.rotation.set(i, i, 0); o.scale.setScalar(Math.max(0.001, 0.62 * k)) }} />
    {/* Æð í undirslímhúð. Við blæðingu opnast hún í botni sársins. */}
    {[-3.9, 3.9].map((x) => <mesh key={x} material={aed} position={[x, AED, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 6.5, 28]} /></mesh>)}
    <mesh material={aed} position={[0, AED - 0.02, -0.12]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.18, 0.18, 1.6, 28]} /></mesh>
    <Agnir n={90} litur="#c2202a" ljos={0.16} f={(i, t, o) => { if (slembi(i, 13) > O.current) return false; const u = (slembi(i, 14) + t * 0.16) % 1, w = (slembi(i, 15) - 0.5) * 2; o.position.set(w * lerp(0.15, 1.9, u) * (u > 0.6 ? 1 + (u - 0.6) : 1), AED + 0.1 + u * 3.4, lerp(0.1, 0.35 * slembi(i, 16) - 0.2, u)); o.rotation.set(t + i, i, i * 2); o.scale.setScalar(0.15 * Math.min(1, u * 8, (1 - u) * 4)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={a.bakt && a.dypt < 0.1 ? [1.6, Y0 + 0.4, 0.3] : [0, a.dypt > 1 ? Y0 - a.dypt + 0.35 : Y0 + 0.3, 0.4]} texti={a.merki} flokkur={a.bakt ? 'fremst' : ''} /><Merki position={[3.6, 2.35, 0.2]} texti="Magasýra" flokkur="daufur" /><Merki position={[3.7, -0.5, 0.3]} texti="Slímhúð" flokkur="daufur" /><Merki position={[3.7, AED - 0.05, 0.4]} texti="Æð" flokkur="daufur" /><Merki position={[3.7, -2.6, 0.3]} texti="Vöðvi" flokkur="daufur" />
  </group>
}
