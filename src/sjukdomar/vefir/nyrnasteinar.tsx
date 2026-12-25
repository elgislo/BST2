import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import leidir from '../../data/nyra.json'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** kr: kristallar í þvagi. st: stærð steinsins. f: hve langt hann er kominn, 0 í skjóðu og 1 fastur í leiðara. bl: blóð. th: þensla ofan við stífluna. */
const STIG = [
  { kr: 0, st: 0, f: 0, bl: 0, th: 0, merki: 'Tært þvag rennur' },
  { kr: 1, st: 0.12, f: 0, bl: 0, th: 0, merki: 'Kristallar falla út' },
  { kr: 0.6, st: 1, f: 0, bl: 0.1, th: 0, merki: 'Steinn í skjóðunni' },
  { kr: 0.3, st: 1, f: 1, bl: 1, th: 0.35, merki: 'Steinninn er fastur' },
  { kr: 0.3, st: 1.15, f: 1, bl: 0.5, th: 1, merki: 'Skjóðan þenst út' },
]
type P3 = [number, number, number]
const v3 = (p: P3) => new THREE.Vector3(...p), XS = 1.1, R0 = 0.5
const LEID = new THREE.CatmullRomCurve3(([[0.3, -0.1, 0.02], [0.75, -0.42, 0], [1.02, -0.807, -0.05], [1.32, -1.3, -0.04], [1.46, -2.2, 0], [1.5, -3.3, 0.05]] as P3[]).map(v3), false, 'centripetal')
const RENNSLI = (leidir.leidir as number[][][]).map((l) => new THREE.CatmullRomCurve3([...l.map((p) => new THREE.Vector3(p[0], p[1], 0.03)), v3([1.02, -0.807, 0]), v3([1.32, -1.3, 0]), v3([1.46, -2.2, 0]), v3([1.5, -3.3, 0.05])], false, 'centripetal'))
export function Steinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('nyra'), bl = useNet('blodfrumur'), [lit, vig] = useTexture(['./myndir/nyra-litur.webp', './myndir/nyra-vigur.webp'])
  const K = useMjukt(a.kr, 0.8), S = useMjukt(a.st, 0.7), F = useMjukt(a.f, 0.5), B = useMjukt(a.bl, 0.8), H = useMjukt(a.th, 0.6), T = useRef(0)
  const nyra = useMemo(() => { lit.colorSpace = THREE.SRGBColorSpace; for (const t of [lit, vig]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true } return new THREE.MeshPhysicalMaterial({ map: lit, color: '#cdb9b2', normalMap: vig, normalScale: new THREE.Vector2(0.8, -0.8), roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.3 }) }, [lit, vig])
  const bak = useVef({ a: '#8e3a30', b: '#5a201c', tid: 3, hryf: 0.01, gljai: 0.5 }), rorid = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e8c08a', transparent: true, opacity: 0.45, roughness: 0.3, clearcoat: 0.6, depthWrite: false, side: THREE.DoubleSide }), []), poki = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0c65a', transparent: true, opacity: 0.5, roughness: 0.15, clearcoat: 1, depthWrite: false }), [])
  const slim = useVef({ a: '#e0a088', b: '#a85c50', tid: 3, hryf: 0.02, gljai: 0.7, tvihlida: true }), vodvi = useVef({ a: '#b8584c', b: '#7c2e2c', tid: 5, hryf: 0.03, gljai: 0.4, tvihlida: true }), steinn = useVef({ a: '#c49a5a', b: '#6e4c24', tid: 5, hryf: 0.07, gljai: 0.25 })
  const dokkur = useVef({ a: '#a8702c', b: '#4a2c10', tid: 5, hryf: 0.07, gljai: 0.3 })
  const grjot = useMemo(() => { const q = new THREE.IcosahedronGeometry(1, 16), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.13 * Math.abs(Math.sin(v.x * 6 + v.y * 4)) * Math.abs(Math.sin(v.y * 7 - v.z * 5)) + 0.08 * Math.sin(v.z * 9 + v.x * 5); p.setXYZ(i, v.x * f, v.y * f, v.z * f) } q.computeVertexNormals(); return q }, [])
  const leidari = useMemo(() => new THREE.TubeGeometry(LEID, 80, 1, 24, false), []), grunn = useMemo(() => Float32Array.from(leidari.attributes.position.array), [leidari]), midja = useMemo(() => Array.from({ length: 81 }, (_, i) => LEID.getPointAt(i / 80)), []), litli = useRef<THREE.Mesh>(null), stor = useRef<THREE.Mesh>(null), pk = useRef<THREE.Group>(null), sid = useRef(NaN)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05)
    if (!(Math.abs(H.current - sid.current) <= 0.002)) { sid.current = H.current; const P = leidari.attributes.position; for (let i = 0; i <= 80; i++) { const u = i / 80, r = lerp(0.2, 0.12, Math.min(1, u * 1.6)) * (1 + 1.1 * H.current * mjuk(0.68, 0.55, u)); for (let h = 0; h <= 24; h++) { const n = i * 25 + h, m = midja[i]; P.setXYZ(n, m.x + (grunn[n * 3] - m.x) * r, m.y + (grunn[n * 3 + 1] - m.y) * r, m.z + (grunn[n * 3 + 2] - m.z) * r) } } P.needsUpdate = true; leidari.computeVertexNormals() }
    pk.current?.scale.setScalar(0.001 + H.current)
    const m = litli.current; if (m) { LEID.getPointAt(lerp(0.06, 0.63, mjuk(0, 1, F.current)), m.position); m.position.z += lerp(0.3, 0.2, F.current); m.scale.setScalar(Math.max(0.001, 0.21 * S.current)); m.rotation.z = F.current * 5 }
    const q = stor.current; if (q) { const inn = mjuk(0.45, 0.95, F.current); q.visible = inn > 0.01 && S.current > 0.2; q.position.set(lerp(-6.5, XS, inn) + 0.04 * Math.sin(T.current * 3), 0.02, -0.05); q.scale.set(0.5 * S.current, 0.42 * S.current, 0.4 * S.current); q.rotation.z = -inn * 4 }
  })
  /** Herpingsbylgja sem gengur niður leiðarann. Hún verður krappari við stífluna. */
  const bylgja = (x: number) => { let u = 0; for (const k of [0, 1]) { const w = -7 + (((T.current * 1.5 + k * 7) % 14) + 14) % 14; if (F.current > 0.5 && w > XS - 0.6) continue; u += Math.exp(-(((x - w) / 0.62) ** 2)) } return Math.min(1, u) }
  const inn = (x: number) => { const upp = mjuk(XS + 0.1, XS - 0.5, x); return R0 * (1 + 0.42 * H.current * upp) * (1 - (0.55 + 0.12 * F.current) * bylgja(x)) + 0.02 * Math.sin(x * 5) }
  const l = () => T.current, X = (u: number) => lerp(-6.2, 6.2, u)
  return <group position={sima ? [0.1, 1.05, 0] : [0.8, 0.55, 0]} scale={sima ? 0.52 : 0.98}>
    <group position={[-0.1, 1, 0]} scale={0.8}>
      <mesh geometry={g.snid} material={nyra} raycast={() => null} /><mesh geometry={g.bak} material={bak} raycast={() => null} />
      <group ref={pk} position={[0.35, -0.2, 0.08]}>{([[0, 0, 0.62, 0.5], [-0.75, 0.62, 0.36, 0.42], [-0.85, -0.55, 0.38, 0.4], [-1.05, 0.05, 0.3, 0.3], [-0.42, 0.98, 0.28, 0.4], [-0.45, -1, 0.3, 0.4]] as const).map(([x, y, w, h], i) => <mesh key={i} geometry={KULA} material={poki} position={[x, y, 0]} scale={[w, h, 0.2]} raycast={() => null} />)}</group>
      <mesh geometry={leidari} material={rorid} renderOrder={2} raycast={() => null} />
      <mesh ref={litli} geometry={grjot} material={dokkur} renderOrder={3} raycast={() => null} />
      <Agnir n={70} litur="#ffd93a" ljos={0.5} r={0.034} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.05) % 1; if (F.current > 0.6 && u > 0.74 && slembi(i, 2) < 0.6 + 0.4 * H.current) return false; RENNSLI[i % RENNSLI.length].getPoint(u, o.position); o.position.z += 0.1; o.position.x += (slembi(i, 3) - 0.5) * 0.1; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
      <Agnir n={60} litur="#fff0c0" ljos={0.6} f={(i, t, o) => { if (slembi(i, 4) > K.current) return false; const u = (slembi(i, 5) * 0.6 + t * 0.012) % 0.6; RENNSLI[i % RENNSLI.length].getPoint(u, o.position); o.position.z += 0.13; o.rotation.set(i, t + i, 0); o.scale.setScalar(0.03 + 0.02 * slembi(i, 6)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Merki position={[-1.75, 0.95, 0.1]} hlid={-60} texti="Nýra" flokkur="lina daufur" /><Merki position={[a.f ? 0.45 : 0.4, a.f ? 0.1 : -0.15, 0.3]} hlid={sima ? -80 : 70} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />
    </group>
    {/* Þvagleiðarinn í stækkun */}
    <group position={[0, -2.75, 0.5]} rotation={[0.14, 0, 0]}>
      <Lag x0={-6.2} x1={6.2} n={110} inn={(u) => inn(X(u))} ut={(u) => inn(X(u)) + 0.13} efni={slim} lykill={l} /><Lag x0={-6.2} x1={6.2} n={110} inn={(u) => inn(X(u)) + 0.13} ut={(u) => inn(X(u)) + 0.34 + 0.1 * bylgja(X(u))} efni={vodvi} lykill={l} />
      <mesh ref={stor} geometry={grjot} material={steinn} raycast={() => null} />
      <Agnir n={170} litur="#ffd93a" ljos={0.5} r={0.05} f={(i, t, o) => { const u = (slembi(i, 7) + t * 0.07) % 1, x = X(u); if (F.current > 0.6 && x > XS - 0.5 && slembi(i, 8) < 0.85 + 0.15 * H.current) return false; const p = iPipu(x, BOGI(0.1 + 0.8 * slembi(i, 9)), Math.max(0.03, inn(x) - 0.1) * Math.sqrt(slembi(i, 10))); o.position.set(p[0], p[1], p[2] + 0.12); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
      <Agnir n={46} litur="#d02a32" ljos={0.2} f={(i, t, o) => { if (slembi(i, 11) > B.current * F.current) return false; const u = (slembi(i, 12) + t * 0.09) % 1, x = XS - 0.5 + u * 4.6, w = slembi(i, 13) * 6.28; o.position.set(x, Math.sin(w) * 0.34 * (0.5 + 0.5 * slembi(i, 14)), 0.1); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 9, (1 - u) * 5)) }}><primitive object={bl.raudkorn_ein} attach="geometry" /></Agnir>
      <Merki position={[-3.4, 0.98, 0.3]} texti={a.th > 0.6 ? 'Þvag safnast fyrir' : 'Þvagleiðari í stækkun'} flokkur="daufur" />{a.f > 0 && <Merki position={[XS, 1.02, 0.3]} texti="Steinn" flokkur="fremst" />}{a.f > 0 && !sima && <Merki position={[3.7, 0.98, 0.3]} texti="Blóð í þvagi" flokkur="" />}
    </group>
  </group>
}
const KULA = new THREE.SphereGeometry(1, 40, 28)
