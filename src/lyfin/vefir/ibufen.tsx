import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import LYF from '../../data/lyf.json'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Flotur, Lyfjasameind, type Sameind } from '../Senur'
import { lerp } from './sameiginlegt/grunnur'

/** COX-2 skorið í sundur. Arakídonsýra fer inn um göng að neðan, prostaglandín kemur út. */
export function Cox({ lyf }: { lyf: boolean }) {
  const g = useNet('lyf'), D = LYF.cox as unknown as { lyf: Sameind[]; hem: Sameind[] | Sameind }, e = useVef({ a: '#d88a52', b: '#8a4a22', tid: 2.2, hryf: 0.03 }), T = useTimi(lyf), l = useRef<THREE.Group>(null)
  const M = D.lyf.map((m) => { const s = m.a.reduce((v, a) => v.add(new THREE.Vector3(a[1], a[2], a[3])), new THREE.Vector3()).multiplyScalar(1 / m.a.length); return s })
  useFrame(() => { const u = mjuk(0, 2, T.current); if (l.current) { l.current.position.y = -3.4 * (lyf ? 1 - u : u); l.current.visible = lyf || u < 0.97 } })
  return <group position={[0.8, 0.35, 0]} scale={1.05}>
    <mesh geometry={g.cox} material={e} raycast={() => null} /><mesh geometry={g.cox_flotur} raycast={() => null}><Flotur c="#f0c49a" /></mesh>
    <group ref={l} position={[0, 0, 0.16]}>{D.lyf.map((m, i) => <Lyfjasameind key={i} m={m} r={0.07} />)}</group>
    <Agnir n={34} litur="#8fd0ff" ljos={0.5} f={(i, t, o) => { const k = i % 2, m = M[k], u = (slembi(i) + t * 0.12) % 1; if (lyf) { o.position.set(m.x + (slembi(i, 1) - 0.5) * 2.4, -2.5 - slembi(i, 2) * 1.1 + 0.12 * Math.sin(t * 1.5 + i), 0.3 + slembi(i, 3) * 0.5) } else { if (u > 0.55) return false; const q = u / 0.55; o.position.set(lerp(m.x + (slembi(i, 1) - 0.5) * 2, m.x, mjuk(0, 0.5, q)), lerp(-3.2, m.y, q), 0.3) } o.rotation.set(0, 0, 0.3 * Math.sin(t + i)); o.scale.setScalar(Math.min(1, lyf ? 1 : u * 12)) }}><capsuleGeometry args={[0.055, 0.32, 6, 12]} /></Agnir>
    <Agnir n={34} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (lyf && T.current > 1.6) return false; const k = i % 2, m = M[k], u = (slembi(i) + t * 0.12) % 1; if (u < 0.55) return false; const q = (u - 0.55) / 0.45, s = k ? Math.sign(m.x) : Math.sign(m.x); o.position.set(lerp(m.x, m.x + s * (1.6 + slembi(i, 4) * 1.6), q), lerp(m.y, -2.2 + slembi(i, 5) * 5, q ** 1.4), 0.3 + q * 0.9); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, (1 - q) * 5)) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[M[0].x, M[0].y + 1.55, 0.3]} texti="COX-2" /><Merki position={[-3.1, -2.45, 0.5]} texti="Arakídonsýra" flokkur="daufur" />{!lyf && <Merki position={[3, 1.9, 0.8]} texti="Prostaglandín" />}{lyf && <Merki position={[Math.max(M[0].x, M[1].x) + 0.1, M[0].y, 0.5]} hlid={90} texti="Íbúprófen í göngunum" flokkur="lina fremst" />}
  </group>
}
const TAUG: P3[][] = [[[0.9, -0.2, 0.7], [1.9, -0.5, 0.7], [3, -0.2, 0.6], [4.4, 0.35, 0.4], [7.6, 0.9, 0.2]], [[0.7, 0.35, 0.6], [1.5, 0.15, 0.7], [2.4, 0, 0.65], [3.3, -0.05, 0.6]], [[1, -0.95, 0.8], [1.8, -0.85, 0.75], [2.5, -0.5, 0.7], [3.3, -0.08, 0.6]]]
/** Sár í húð: COX myndar prostaglandín sem æsir verkjanema og víkkar æðar. */
export function Sar({ lyf }: { lyf: boolean }) {
  const g = useNet('sjuk'), c = useNet('lyf'), m = useMjukt(lyf ? 0.12 : 1, 0.55), jord = useVef({ a: '#c0655e', b: '#7f3038', tid: 1.4, hryf: 0.03, gljai: 0.2 }), tg = useVef({ a: '#f0dc8a', b: '#b89a3a', tid: 5, hryf: 0.01 }), aed = useRef<THREE.Group>(null), cx = useVef({ a: '#d88a52', b: '#8a4a22', tid: 2, hryf: 0.03 })
  const K = useMemo(() => TAUG.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), R = useMemo(() => K.map((k, i) => new THREE.TubeGeometry(k, 60, i ? 0.075 : 0.12, 12)), [K]), COX: P3[] = [[-1.7, -0.35, 0.6], [-0.5, -0.95, 0.75], [-2.1, -1.4, 0.75], [-0.15, 0.25, 0.55]]
  useFrame(() => { aed.current?.scale.set(1, 0.75 + 0.6 * m.current, 0.75 + 0.6 * m.current); jord.color.set('#b5706a').lerp(new THREE.Color('#e2463e'), 0.85 * m.current) })
  return <group position={[0.6, 0.7, 0]}>
    <Agnir n={96} litur="#fff" lita={(_i, k) => { k.set('#eab09c') }} f={(i, _t, o) => { const r = Math.floor(i / 16), x = ((i % 16) - 7.5 + (r % 2) * 0.5) * 0.86, z = -r * 0.62; if (Math.abs(x + 0.75) < 0.75 - z * 0.05) return false; o.position.set(x, 1.45, z); o.rotation.z = Math.abs(x + 0.75) < 1.8 ? -Math.sign(x + 0.75) * 0.22 : 0; o.scale.setScalar(0.88) }}><primitive object={g.thekja} attach="geometry" /></Agnir>
    <mesh material={jord} position={[0, -1.55, -1.7]} raycast={() => null}><boxGeometry args={[14.5, 4.6, 3.6]} /></mesh>
    {COX.map((p, i) => <group key={i} position={p} scale={0.19} rotation={[0.3, i * 1.3, i]}><mesh geometry={c.cox} material={cx} raycast={() => null} /></group>)}
    <Agnir n={110} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > m.current) return false; const u = (slembi(i) + t * 0.11) % 1, p = COX[i % 4], k = i % 5; let x = 1 + slembi(i, 1) * 0.9, y = -0.9 + slembi(i, 2) * 1.4; if (k > 2) { x = -4 + slembi(i, 1) * 7; y = -2.35 } o.position.set(lerp(p[0], x, u) + 0.12 * Math.sin(t * 2 + i), lerp(p[1], y, u) + 0.12 * Math.cos(t * 2 + i), 0.85 + 0.2 * slembi(i, 3)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    {R.map((r, i) => <mesh key={i} geometry={r} material={tg} raycast={() => null} />)}
    <Agnir n={9} litur="#ffb03a" ljos={2.4} r={0.17} f={(i, t, o) => { if (slembi(i, 2) > m.current * 1.05) return false; const u = (i / 9 + t * 0.28) % 1; K[0].getPoint(u, o.position) }} />
    <group position={[0, -2.95, 0.15]}><group ref={aed}><Aedabutur y={0} r={0.5} l={14.5} korn={28} /></group></group>
    {lyf && <Agnir n={16} litur="#ff7a9a" ljos={0.6} r={0.075} f={(i, t, o) => { const p = COX[i % 4], a = i * 1.7 + t * 0.5; o.position.set(p[0] + Math.cos(a) * 0.36, p[1] + Math.sin(a) * 0.36, p[2] + 0.35) }} />}
    <Merki position={[-0.75, 1.9, 0.4]} texti="Sár" flokkur="daufur" /><Merki position={[3, 0.62, 0.8]} texti={lyf ? 'Verkjanemi, fá boð' : 'Verkjanemi sendir boð'} flokkur={lyf ? '' : 'fremst'} /><Merki position={[COX[2][0], COX[2][1] - 0.55, 0.8]} texti="COX-2" flokkur="daufur" />{!lyf && <Merki position={[1.1, -1.65, 0.9]} texti="Prostaglandín" />}<Merki position={[3.6, -2.95, 0.7]} texti={lyf ? 'Æð' : 'Æð víkkar'} flokkur="daufur" />
  </group>
}
/** Magaslímhúð. COX-1 heldur slímlaginu við og íbúprófen veikir það. */
export function Magaslim({ lyf }: { lyf: boolean }) {
  const g = useNet('sjuk'), m = useMjukt(lyf ? 0.3 : 1, 0.5), jord = useVef({ a: '#b8544c', b: '#7a2a30', tid: 1.6, hryf: 0.03, gljai: 0.2 }), geo = useMemo(() => { const p = new THREE.BoxGeometry(14.5, 1, 3.7, 80, 4, 12); return p }, []), y0 = useMemo(() => Float32Array.from(geo.attributes.position.array as Float32Array), [geo]), a = useMemo(() => new THREE.Color('#e88a7a'), []), b = useMemo(() => new THREE.Color('#7a1420'), [])
  const H = (x: number) => 0.14 + m.current * 1.35 - (1 - m.current) * 0.42 * Math.exp(-((x - 0.8) ** 2) / 1.5)
  useFrame(({ clock }) => { const p = geo.attributes.position as THREE.BufferAttribute, t = clock.elapsedTime; for (let i = 0; i < p.count; i++) { const x = y0[i * 3], u = y0[i * 3 + 1] + 0.5; p.setY(i, u * Math.max(0.02, H(x) + 0.05 * Math.sin(x * 2 + t))) } p.needsUpdate = true; geo.computeVertexNormals() })
  return <group position={[0.4, -0.7, 0]}>
    <Agnir n={102} litur="#fff" lita={(i, c) => { const x = ((i % 17) - 8) * 0.84; c.copy(a).lerp(b, (1 - m.current) * Math.exp(-((x - 0.8) ** 2) / 1.2)) }} f={(i, _t, o) => { const r = Math.floor(i / 17), x = ((i % 17) - 8 + (r % 2) * 0.5) * 0.84, e = (1 - m.current) * Math.exp(-((x - 0.8) ** 2) / 1.2); o.position.set(x, -0.78 - e * 0.35, -r * 0.62); o.scale.set(0.86, 0.95 * (1 - 0.5 * e), 0.86) }}><primitive object={g.thekja} attach="geometry" /></Agnir>
    <mesh material={jord} position={[0, -2.9, -1.7]} raycast={() => null}><boxGeometry args={[14.5, 2.7, 3.7]} /></mesh>
    <mesh geometry={geo} position={[0, 0, -1.5]} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#bfe0b0" transparent opacity={0.42} roughness={0.12} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    <Agnir n={120} litur="#e6ff4a" ljos={0.9} r={0.07} f={(i, t, o) => { const x = (slembi(i, 1) - 0.5) * 13, h = Math.max(0, H(x)), u = (slembi(i) + t * 0.09) % 1; o.position.set(x + 0.2 * Math.sin(t + i), lerp(4, h + 0.1 - (m.current < 0.6 ? 0.25 : 0), Math.min(1, u * 1.3)), (slembi(i, 2) - 0.75) * 2.4); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={46} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 6) > m.current * 1.2 - 0.25) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set((slembi(i, 1) - 0.5) * 12, lerp(-0.6, Math.max(0.1, m.current * 1.1), u), 0.5); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.09, 0]} /></Agnir>
    {lyf && <Agnir n={26} litur="#d8202c" ljos={0.2} r={0.09} f={(i, t, o) => { if (m.current > 0.55) return false; const u = (slembi(i) + t * 0.12) % 1; o.position.set(0.8 + (slembi(i, 1) - 0.5) * (0.6 + u * 1.6), -0.35 + u * 1.5, 0.45); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 3)) }} />}
    <group position={[0, -2.9, -0.25]}><Aedabutur y={0} r={0.42} l={14.5} korn={24} /></group>
    <Merki position={[-3.2, 3.1, 0.4]} texti="Magasýra" /><Merki position={[3.9, lyf ? 0.55 : 0.95, 0.5]} texti={lyf ? 'Þynnra slímlag' : 'Slímlag'} flokkur={lyf ? 'fremst' : ''} />{!lyf && <Merki position={[-0.6, 0.35, 0.7]} texti="Prostaglandín frá COX-1" flokkur="daufur" />}{lyf && <Merki position={[0.8, -1.55, 0.6]} texti="Sár getur myndast" />}
  </group>
}
