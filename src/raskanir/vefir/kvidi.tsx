import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** m: virkni möndlu. br: bremsa úr framheila. pu: slög á sekúndu í myndinni. ad: adrenalín. dr: dreki tengir ótta við fleira. lota: viðvörunin kemur og fer. */
const STIG = [
  { m: 0.75, br: 1, pu: 1.1, ad: 0.2, dr: 0.15, lota: 1, merki: 'Bremsan slekkur aftur' },
  { m: 0.6, br: 0.4, pu: 1.45, ad: 0.4, dr: 0.3, lota: 0, merki: 'Alltaf á verði' },
  { m: 1, br: 0.15, pu: 2.3, ad: 1, dr: 0.3, lota: 0, merki: 'Viðvörun á fullu' },
  { m: 0.9, br: 0.15, pu: 1.8, ad: 0.65, dr: 1, lota: 0, merki: 'Óttinn festist í minni' },
  { m: 0.45, br: 0.9, pu: 1.15, ad: 0.15, dr: 0.4, lota: 1, merki: 'Bremsan styrkist' },
]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
/** Brautir í heilanum: viðvörun út úr möndlunni, bremsa inn í hana og tenging við drekann. */
const MA: P3 = [0.25, 6.87, 0.1]
const VID: P3[][] = [[MA, [0.16, 6.93, 0.16], [0.05, 6.9, 0.12]], [MA, [0.14, 6.87, 0], [0.05, 6.74, -0.14]], [[0.05, 6.9, 0.12], [0.03, 6.8, -0.02], [0.02, 6.55, -0.14], [0, 6.2, -0.24]]]
const BREMSA: P3[][] = [[[0.24, 7.38, 0.62], [0.24, 7.15, 0.55], [0.26, 6.98, 0.3], MA], [[0.32, 7.5, 0.42], [0.32, 7.2, 0.42], [0.3, 7, 0.25], MA]], DREKI: P3[] = [[0.3, 6.9, -0.18], [0.33, 6.88, -0.02], MA]
/** Taugar niður til hjartans og nýrnahettunnar og æð á milli þeirra, í hnitum senunnar. */
const HJ: P3 = [-1.75, -1.75, 0], NH: P3 = [2.35, -1.05, 0.1]
const TAUG: P3[][] = [[[0.1, -0.25, 0], [-0.3, -0.75, 0.1], [-1.2, -0.95, 0.3], [-1.6, -1.35, 0.5]], [[0.1, -0.25, 0], [0.5, -0.8, 0.1], [1.4, -0.85, 0.3], [2.3, -0.85, 0.35]]]
const AED: P3[] = [[2.2, -1.2, 0.3], [1.4, -1.9, 0.5], [0.2, -2.25, 0.6], [-1.2, -1.95, 0.7]]
/** Mandlan kveikir, framheilinn hemlar og hjartað og nýrnahetturnar svara. */
export function Ottanet({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), lf = useNet('liffaeri'), ny = useNet('nyra'), M = useMjukt(a.m, 0.8), B = useMjukt(a.br, 0.7), PU = useMjukt(a.pu, 0.7), A = useMjukt(a.ad, 0.6), D = useMjukt(a.dr, 0.6), LO = useMjukt(a.lota, 1), T = useRef(0), fasi = useRef(0), k = useRef(0), hj = useRef<THREE.Group>(null)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), dreki = useVef({ a: '#6fd08a', b: '#2f7a4c', tid: 9, hryf: 0.004, gljai: 0.5 }), hjarta = useVef({ a: '#d0584e', b: '#8a2a2c', tid: 3, hryf: 0.015, gljai: 0.7 }), nyra = useVef({ a: '#a04a3c', b: '#6a2a24', tid: 3, hryf: 0.01, gljai: 0.5 }), hetta = useVef({ a: '#f0c060', b: '#b8842c', tid: 4, hryf: 0.02, gljai: 0.4 }), taug = useVef({ a: '#f0dc9a', b: '#b09048', tid: 5, hryf: 0.01, gljai: 0.4 })
  const e = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#c79ab8', transparent: true, opacity: 0.05, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), ennis: new THREE.MeshPhysicalMaterial({ color: '#8fc8f0', emissive: '#4a9ae0', emissiveIntensity: 0, transparent: true, opacity: 0.1, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), ma: new THREE.MeshPhysicalMaterial({ color: '#e07a6a', emissive: '#ff3a2a', emissiveIntensity: 0.2, roughness: 0.4, clearcoat: 0.5 }), und: new THREE.MeshPhysicalMaterial({ color: '#e8a0c8', emissive: '#ff6a5a', emissiveIntensity: 0, roughness: 0.5 }), aed: new THREE.MeshPhysicalMaterial({ color: '#d83a3e', transparent: true, opacity: 0.3, roughness: 0.2, clearcoat: 0.9, depthWrite: false }), br: new THREE.MeshStandardMaterial({ color: '#35708e', roughness: 0.6 }), vi: new THREE.MeshStandardMaterial({ color: '#8a3a34', roughness: 0.6 }) }), [])
  const f = useMemo(() => { const v = VID.map(kurva), b = BREMSA.map(kurva), d = kurva(DREKI), t = TAUG.map(kurva), ae = kurva(AED); return { v, b, d, t, ae, vg: v.map((c) => new THREE.TubeGeometry(c, 40, 0.01, 8)), bg: b.map((c) => new THREE.TubeGeometry(c, 40, 0.012, 8)), tg: t.map((c) => new THREE.TubeGeometry(c, 60, 0.045, 12)), ag: new THREE.TubeGeometry(ae, 70, 0.2, 20) } }, [])
  /** Nýrnahetta sem hálfmáni ofan á nýranu, skorin svo mergurinn sjáist. */
  const [hg, mg] = useMemo(() => { const form = (r: number, b: number) => { const q = new THREE.Shape(); q.moveTo(-0.75 * r, -0.2 * b); q.quadraticCurveTo(-0.45 * r, 0.62 * b, 0.05, 0.66 * b); q.quadraticCurveTo(0.55 * r, 0.5 * b, 0.72 * r, -0.28 * b); q.quadraticCurveTo(0.1, 0.16 * b, -0.75 * r, -0.2 * b); return q }; return [new THREE.ExtrudeGeometry(form(1, 1), { depth: 0.24, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 24 }), new THREE.ExtrudeGeometry(form(0.62, 0.78), { depth: 0.3, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 20 })] }, [])
  const mergur = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8483c', emissive: '#ffb030', emissiveIntensity: 0, roughness: 0.4, clearcoat: 0.4 }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const l = (T.current % 7) / 7, bylgja = Math.exp(-(((l - 0.25) / 0.14) ** 2)), v = M.current * lerp(1, bylgja, LO.current); k.current = v
    e.ma.emissiveIntensity = 0.15 + 1.5 * v * (0.75 + 0.25 * Math.sin(T.current * 7)); e.und.emissiveIntensity = 0.7 * v; e.ennis.emissiveIntensity = 0.55 * B.current * lerp(1, Math.exp(-(((l - 0.55) / 0.2) ** 2)), LO.current); mergur.emissiveIntensity = 0.9 * A.current * (0.7 + 0.3 * Math.sin(T.current * 4))
    fasi.current += d * PU.current * lerp(1, 0.9 + 0.35 * bylgja, LO.current); const p = fasi.current % 1, slag = Math.exp(-(((p - 0.12) / 0.07) ** 2)) + 0.45 * Math.exp(-(((p - 0.36) / 0.08) ** 2)); hj.current?.scale.setScalar(1.5 * (1 + 0.075 * slag))
  })
  return <group position={sima ? [0.05, 0.95, 0] : [0.8, 0.25, 0]} scale={sima ? 0.52 : 0.94}>
    <group position={[-0.1, 1.6, 0]} rotation={[0.05, -1.15, 0]} scale={2.5}><group position={[0, -7.02, 0.05]}>
      {['hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((q) => <mesh key={q} geometry={h[q]} material={e.gler} raycast={() => null} renderOrder={3} />)}<mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} />
      {['bru', 'midheili', 'maenukylfa'].map((q) => <mesh key={q} geometry={h[q]} material={stofn} raycast={() => null} />)}<mesh geometry={h.dreki} material={dreki} raycast={() => null} /><mesh geometry={h.mandla} material={e.ma} raycast={() => null} /><mesh geometry={h.undirstuka} material={e.und} raycast={() => null} />
      {f.vg.map((g, i) => <mesh key={i} geometry={g} material={e.vi} raycast={() => null} />)}{f.bg.map((g, i) => <mesh key={i} geometry={g} material={e.br} raycast={() => null} />)}
      <Agnir n={120} litur="#ff6a5a" ljos={1} r={0.021} f={(i, t, o) => { if (slembi(i, 1) > k.current) return false; const u = (slembi(i, 2) + t * 0.32) % 1; f.v[i % 3].getPointAt(u, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.03; o.position.y += (slembi(i, 4) - 0.5) * 0.03; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      <Agnir n={70} litur="#6fc4f0" ljos={1} r={0.022} f={(i, t, o) => { if (slembi(i, 5) > B.current) return false; const u = (slembi(i, 6) + t * 0.2) % 1; f.b[i % 2].getPointAt(u, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      <Agnir n={40} litur="#8ff0a8" ljos={0.9} r={0.02} f={(i, t, o) => { if (slembi(i, 7) > D.current) return false; const u = (slembi(i, 8) + t * 0.22) % 1; f.d.getPointAt(i % 2 ? u : 1 - u, o.position); o.position.y += (slembi(i, 9) - 0.5) * 0.04; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      <Merki position={[0.3, 6.86, 0.12]} hlid={sima ? -60 : -130} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />{!sima && <><Merki position={[0.24, 7.42, 0.62]} hlid={-60} texti="Framheili" flokkur="lina daufur" /><Merki position={[0.32, 6.9, -0.15]} hlid={90} texti="Dreki" flokkur="lina daufur" /></>}
    </group></group>
    {f.tg.map((g, i) => <mesh key={i} geometry={g} material={taug} raycast={() => null} />)}
    <Agnir n={70} litur="#ff6a5a" ljos={1} r={0.06} f={(i, t, o) => { if (slembi(i, 10) > k.current) return false; const u = (slembi(i, 11) + t * 0.4) % 1; f.t[i % 2].getPointAt(u, o.position); o.position.z += 0.07; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    <group position={HJ}><group ref={hj}><mesh geometry={lf.hjarta} material={hjarta} position={[-0.2, -3.75, -0.35]} raycast={() => null} /></group></group>
    <mesh geometry={ny.bak} material={nyra} position={[2.6, -2.35, -0.1]} scale={[0.33, 0.33, 0.5]} raycast={() => null} /><mesh geometry={ny.snid} material={nyra} position={[2.6, -2.35, -0.1]} scale={[0.33, 0.33, 0.5]} raycast={() => null} />
    <group position={NH}><mesh geometry={hg} material={hetta} raycast={() => null} /><mesh geometry={mg} material={mergur} position={[0, 0.03, 0.06]} raycast={() => null} /></group>
    <mesh geometry={f.ag} material={e.aed} renderOrder={4} raycast={() => null} />
    <Agnir n={110} litur="#ffc24a" ljos={1} f={(i, t, o) => { if (slembi(i, 12) > A.current) return false; const u = (slembi(i, 13) + t * 0.13) % 1; f.ae.getPointAt(u, o.position); o.position.y += (slembi(i, 14) - 0.5) * 0.26; o.position.z += (slembi(i, 15) - 0.5) * 0.2; o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><octahedronGeometry args={[0.07, 0]} /></Agnir>
    <Merki position={[HJ[0] - 0.75, HJ[1] + 0.2, 0.5]} hlid={sima ? 0 : -50} texti={a.pu > 1.4 ? 'Hjartað slær hratt' : 'Hjarta'} flokkur={a.pu > 1.4 ? (sima ? '' : 'lina') : 'daufur'} /><Merki position={[NH[0] + 0.5, NH[1] + 0.55, 0.3]} hlid={sima ? 0 : 40} texti="Nýrnahetta" flokkur={sima ? 'daufur' : 'lina daufur'} />{a.ad > 0.3 && <Merki position={[0.6, -2.15, 0.9]} texti="Adrenalín" />}
  </group>
}
