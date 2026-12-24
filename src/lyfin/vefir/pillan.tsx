import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Hringrasin } from '../../aexlun/Hringur'
import { Sadfrumur } from '../../aexlun/Liffaeri'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { lerp, type P3 } from './sameiginlegt/grunnur'

/* ---------- Pillan: tíðahringurinn gengur sjálfur en stendur kyrr með lyfi ---------- */
export function Egglosstopp({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), [d, setD] = useState(0), T = useRef({ d: 0, s: 0 })
  useFrame((_, dt) => { const t = T.current; t.d = lyf ? 6.3 : (t.d + Math.min(dt, 0.05) * 1.9) % 28; t.s += dt; if (t.s > 0.12) { t.s = 0; setD(t.d) } })
  return <group position={sima ? [-0.12, 0.85, 0] : [0, 0, 0]} scale={sima ? 0.45 : 1}>
    <Hringrasin d={d} pilla={lyf} />
    <Agnir n={34} litur="#6fe0d0" ljos={0.6} f={(i, t, o) => { if (!lyf) return false; const u = (slembi(i, 450) + t * 0.1) % 1, w = i % 2 ? -1 : 1; o.position.set(lerp(-0.45 + w * 3.2, -0.45 + (slembi(i, 451) - 0.5) * 0.7, mjuk(0, 0.8, u)), lerp(3.9 - 1.3 * slembi(i, 452), 3.3 + (slembi(i, 453) - 0.5) * 0.4, mjuk(0, 0.8, u)), 0.75); o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.055, 0.11, 8, 14]} /></Agnir>
    {!lyf && <Merki position={[4.7, 1.35, 0.4]} texti={`Dagur ${Math.max(1, Math.round(d))}`} flokkur="fremst" />}
    {lyf && <Merki position={[1.5, 3.35, 0.7]} hlid={60} texti="Hormónin úr töflunni" flokkur="lina fremst" />}
  </group>
}
/* ---------- Slím í leghálsi: net slímþráða og sáðfrumur ---------- */
const LHR = (y: number) => 1.34 + 0.13 * Math.sin(y * 4.4) + 0.05 * Math.sin(y * 10.5 + 1) - 0.16 * mjuk(2.6, 3.8, Math.abs(y)), LHU = (y: number) => 2.5 + 0.12 * Math.sin(y * 0.9 + 0.6)
function thraedir(p: (i: number) => P3[], n: number, r: number) { const G: THREE.BufferGeometry[] = Array.from({ length: n }, (_, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p(i).map((q) => new THREE.Vector3(...q))), 26, r * (0.7 + 0.7 * slembi(i, 460)), 6)), P: number[] = [], N: number[] = [], I: number[] = []; for (const g of G) { const b = P.length / 3; P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); I.push(...Array.from(g.index!.array, (x) => x + b)); g.dispose() } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g }
export function Leghalsslim({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), v = useVef({ a: '#cf7a80', b: '#8a3a48', tid: 2.4, hryf: 0.03, gljai: 0.6, tvihlida: true }), sk = useVef({ a: '#b8545e', b: '#742a38', tid: 3.4, hryf: 0.04, gljai: 0.25, tvihlida: true })
  const g = useMemo(() => {
    const y = Array.from({ length: 121 }, (_, i) => -3.7 + (i / 120) * 7.4), ror = new THREE.LatheGeometry(y.map((q) => new THREE.Vector2(LHR(q), q)), 80, Math.PI * 0.5, Math.PI)
    const s = new THREE.Shape(); y.forEach((q, i) => (i ? s.lineTo(LHR(q), q) : s.moveTo(LHR(q), q))); [...y].reverse().forEach((q) => s.lineTo(LHU(q), q)); s.closePath()
    const skurdur = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }); skurdur.translate(0, 0, -0.53)
    const beint = thraedir((i) => { const a = slembi(i, 461) * 6.283, q = 1.05 * Math.sqrt(slembi(i, 462)), x = Math.cos(a) * q, z = Math.sin(a) * q * 0.7 - 0.25; return [-3.6, -1.8, 0, 1.8, 3.6].map((h, k) => [x + 0.16 * (slembi(i * 5 + k, 463) - 0.5), h, z + 0.14 * (slembi(i * 5 + k, 464) - 0.5)] as P3) }, 26, 0.02)
    const net = thraedir((i) => { const h = 3.4 - slembi(i, 465) * 6, a = slembi(i, 466) * 6.283; return [0, 1, 2, 3].map((k) => { const b = a + k * (0.9 + 0.8 * slembi(i, 467)), q = 1.12 * (0.45 + 0.55 * slembi(i * 4 + k, 468)); return [Math.cos(b) * q, h + (slembi(i * 4 + k, 469) - 0.5) * 1.3, Math.sin(b) * q * 0.75 - 0.15] as P3 }) }, 150, 0.034)
    return { ror, skurdur, beint, net }
  }, [])
  const slim = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8fcfae', transparent: true, opacity: 0.62, roughness: 0.2, clearcoat: 1, envMapIntensity: 0.4 }), []), hlaup = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6fae90', transparent: true, opacity: 0.06, roughness: 0.15, clearcoat: 0.6, depthWrite: false }), []), nn = g.net.index!.count
  useFrame(() => { g.net.setDrawRange(0, Math.floor((nn / 3) * L.current) * 3); hlaup.opacity = 0.05 + 0.2 * L.current })
  return <group position={sima ? [0.1, 1.6, 0] : [0.9, 0.35, 0]} rotation={[0.05, -0.22, 0.04]} scale={sima ? 0.62 : 0.92}>
    <mesh geometry={g.ror} material={v} raycast={() => null} />{[0, Math.PI].map((r) => <mesh key={r} geometry={g.skurdur} material={sk} rotation={[0, r, 0]} position={[0, 0, r ? -0.53 : 0]} raycast={() => null} />)}
    {/* Slímkirtlar í veggnum */}
    <Agnir n={16} litur="#e8b0a8" ljos={0.05} f={(i, _t, o) => { const s = i % 2 ? 1 : -1, y = -3 + Math.floor(i / 2) * 0.86 + 0.2 * slembi(i, 470); o.position.set(s * (LHR(y) + 0.42), y, 0.02); o.rotation.set(0, 0, s * 0.35); o.scale.set(0.36, 0.13, 0.09) }}><sphereGeometry args={[1, 26, 18]} /></Agnir>
    <Agnir n={110} litur="#8fdcb4" ljos={0.25} r={0.05} f={(i, t, o) => { if (slembi(i, 471) > 0.35 + 0.65 * L.current) return false; const k = i % 16, s = k % 2 ? 1 : -1, y = -3 + Math.floor(k / 2) * 0.86 + 0.2 * slembi(k, 470), u = (slembi(i, 472) + t * 0.08) % 1; o.position.set(s * lerp(LHR(y) + 0.45, 0.55, u), y + 0.25 * u * (slembi(i, 473) - 0.2), 0.14 + 0.1 * u); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <mesh geometry={g.beint} material={slim} raycast={() => null} /><mesh geometry={g.net} material={slim} raycast={() => null} />
    <mesh material={hlaup} scale={[1.2, 3.6, 0.95]} position={[0, 0, -0.1]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[1, 1, 2, 48]} /></mesh>
    <Sadfrumur n={34} f={(i, t, o) => {
      const h = 0.06 + 0.035 * slembi(i, 474), w = (slembi(i, 475) + t * h) % 1, fast = slembi(i, 476) < L.current * 1.05, m = 0.1 + 0.26 * slembi(i, 477), u = fast ? m * mjuk(0, 0.4, w) : w, kyrr = fast ? mjuk(0.15, 0.45, w) : 0
      o.position.set((slembi(i, 478) - 0.5) * 1.7 + 0.12 * Math.sin(t * 0.9 + i), -4.3 + u * 8.6, 0.25 + 0.55 * slembi(i, 479)); o.rotation.set(0, 0, Math.PI / 2 + 0.22 * Math.sin(t * (fast ? 2.6 : 1.4) + i * 2) + kyrr * (slembi(i, 480) - 0.5) * 2.4); o.scale.setScalar(0.17 * Math.min(1, w * 9, (1 - w) * 9))
    }} />
    <Merki position={[1.9, 2.4, 0.1]} hlid={60} texti="Leghálsinn, skorinn langsum" flokkur="lina daufur" /><Merki position={[0.55, 0.55, 0.8]} hlid={60} texti={lyf ? 'Þykkt og þétt slím' : 'Þunnt slím við egglos'} flokkur="lina fremst" />
    <Merki position={[-0.5, lyf ? -1.7 : -0.6, 0.9]} hlid={-70} texti={lyf ? 'Fáar komast í gegn' : 'Sáðfrumurnar synda upp'} flokkur="lina" />
  </group>
}
