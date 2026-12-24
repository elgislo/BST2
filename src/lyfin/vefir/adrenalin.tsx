import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Klasi } from '../../ondun/Senur'
import { type P3, lerp } from './sameiginlegt/grunnur'

/* ---------- Bráðaofnæmi: slagæðlingur, háræðar og bláæðlingur ---------- */
const OPNA = THREE.MathUtils.degToRad(222), OPNB = THREE.MathUtils.degToRad(462), HARNET: P3[][] = [[[-1.3, 0.25, -0.15], [-0.6, 0.75, -0.1], [0.1, 0.8, 0], [0.75, 0.3, -0.1]], [[-1.3, 0, 0], [-0.6, 0.05, 0.25], [0.1, -0.05, 0.25], [0.75, 0, 0]], [[-1.3, -0.25, -0.1], [-0.6, -0.7, 0], [0.1, -0.75, 0.05], [0.75, -0.3, -0.05]]]
const VR = 1.3, AR = 0.8, FR = 9, FD = 10, FX = 0.58
/** Stutt rör sem er opið að framan. */
function halfror(r0: number, r1: number, l: number) { const s = new THREE.Shape(); s.absarc(0, 0, r1, OPNA, OPNB, false); s.absarc(0, 0, r0, OPNB, OPNA, true); const q = new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false, curveSegments: 60, steps: 20 }); q.rotateY(Math.PI / 2); return q }
/** Þekjufrumur bláæðlings. Grunnformið er þétt en morph-formið er með glufum á milli frumnanna. */
function thekjuform() {
  const N = 10, p: number[] = [], m: number[] = [], ix: number[] = []
  for (let i = 0; i < FR; i++) for (let j = 0; j < FD; j++) {
    const b = p.length / 3, a0 = OPNA + ((i + 0.5) / FR) * (OPNB - OPNA), x0 = 0.9 + (j + 0.5 + (i % 2 ? 0.25 : -0.25)) * FX
    for (let u = 0; u <= N; u++) for (let w = 0; w <= N; w++) {
      const U = (u / N) * 2 - 1, W = (w / N) * 2 - 1, X = U * Math.sqrt(1 - 0.28 * W * W), Y = W * Math.sqrt(1 - 0.28 * U * U), q = 0.13 * (1 - Math.max(Math.abs(U), Math.abs(W)) ** 4)
      for (const [k, ut] of [[1.06, p], [0.7 + 0.12 * slembi(i * FD + j, 420), m]] as [number, number[]][]) { const a = a0 + X * k * ((OPNB - OPNA) / FR) * 0.5, r = VR - q; ut.push(x0 + Y * k * FX * 0.5, Math.sin(a) * r, -Math.cos(a) * r) }
      if (u < N && w < N) { const c = b + u * (N + 1) + w; ix.push(c, c + 1, c + N + 1, c + 1, c + N + 2, c + N + 1) }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const n = g.getAttribute('normal').clone(); g.morphAttributes.position = [new THREE.Float32BufferAttribute(m, 3)]; g.morphAttributes.normal = [n as THREE.BufferAttribute]; g.computeBoundingSphere(); return g
}
const MASTF: P3[] = [[-0.1, 2.35, 0.1], [3.3, 2.45, -0.2]]
export function Ofnaemislost({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), L = useMjukt(lyf ? 1 : 0, 0.7), sl = useRef<THREE.Group>(null), bl = useRef<THREE.Group>(null), F = useRef(0), T = useRef(0)
  const form = useMemo(thekjuform, []), veggur = useMemo(() => { const q = halfror(AR, AR + 0.09, 5.2); q.translate(-6.5, 0, 0); return q }, []), hringur = useMemo(() => { const q = new THREE.TorusGeometry(AR + 0.24, 0.17, 18, 60, OPNB - OPNA); q.rotateZ(OPNA); q.rotateY(Math.PI / 2); return q }, []), har = useMemo(() => HARNET.map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), hg = useMemo(() => har.map((k) => new THREE.TubeGeometry(k, 50, 0.24, 24)), [har]), v = useMemo(() => new THREE.Vector3(), [])
  const thel = useVef({ a: '#d98a84', b: '#96484c', tid: 3, hryf: 0.012, gljai: 0.6, tvihlida: true }), vod = useVef({ a: '#b8433e', b: '#6e1c22', tid: 8, hryf: 0.02, gljai: 0.4 }), fr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c97f8e', roughness: 0.45, clearcoat: 0.5, side: THREE.DoubleSide, envMapIntensity: 0.4 }), [])
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d98a94', transparent: true, opacity: 0.34, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), []), mast = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8f7ad0', transparent: true, opacity: 0.38, roughness: 0.35, clearcoat: 0.6, depthWrite: false }), [])
  const thekja = useMemo(() => { const q = new THREE.Mesh(form, fr); q.raycast = () => null; q.frustumCulled = false; return q }, [form, fr])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), k = L.current; T.current += d; F.current += d * lerp(0.035, 0.085, k); const p = 1 + 0.02 * k * Math.max(0, Math.sin(T.current * 6.5)), a = lerp(1.22, 0.74, k) * p, b = lerp(1.1, 0.92, k); sl.current?.scale.set(1, a, a); bl.current?.scale.set(1, b, b); if (thekja.morphTargetInfluences) thekja.morphTargetInfluences[0] = 1 - mjuk(0.15, 1, k) })
  return <group position={sima ? [0.1, 0.9, 0] : [0.75, -0.3, 0]} rotation={[0.16, -0.1, 0]} scale={sima ? 0.5 : 0.8}>
    <group ref={sl}><mesh geometry={veggur} material={thel} raycast={() => null} />{Array.from({ length: 12 }, (_, i) => <mesh key={i} geometry={hringur} material={vod} position={[-6.25 + i * 0.42, 0, 0]} raycast={() => null} />)}</group>
    <group ref={bl}><primitive object={thekja} /></group>
    {hg.map((x, i) => <mesh key={i} geometry={x} material={gler} raycast={() => null} renderOrder={3} />)}
    {/* Rauð blóðkorn: slagæðlingur, háræð og bláæðlingur */}
    <Agnir n={96} litur="#b81a26" ljos={0.2} f={(i, t, o) => {
      const u = (slembi(i, 421) + F.current * (0.85 + 0.3 * slembi(i, 422))) % 1, a = slembi(i, 423) * 6.283, q = Math.sqrt(slembi(i, 424)), k = i % 3, ra = q * (AR * lerp(1.22, 0.74, L.current) - 0.2), rb = q * 0.95, H = har[k]
      if (u < 0.4) { const w = u / 0.4; H.getPointAt(0, v); const s = mjuk(0.75, 1, w); o.position.set(lerp(-6.5, -1.3, w), lerp(Math.sin(a) * ra, v.y, s), lerp(Math.cos(a) * ra, v.z, s)) } else if (u < 0.56) H.getPointAt((u - 0.4) / 0.16, o.position); else { const w = (u - 0.56) / 0.44; H.getPointAt(1, v); const s = 1 - mjuk(0, 0.22, w); o.position.set(lerp(0.75, 6.7, w), lerp(Math.sin(a) * rb, v.y, s), lerp(Math.cos(a) * rb, v.z, s)) }
      o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.2 * Math.min(1, u * 16, (1 - u) * 16))
    }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Vökvi sem lekur um glufurnar */}
    <Agnir n={170} litur="#f0c65a" ljos={0.35} r={0.07} f={(i, t, o) => { if (slembi(i, 425) < L.current * 0.93) return false; const u = (slembi(i, 426) + t * 0.12) % 1, a = OPNA + slembi(i, 427) * (OPNB - OPNA), r = lerp(0.8, 2.1 + 0.7 * slembi(i, 428), u); o.position.set(1 + slembi(i, 429) * 5.6, Math.sin(a) * r, -Math.cos(a) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Mastfrumur og histamín */}
    {MASTF.map((p, i) => <group key={i} position={p}><mesh material={mast} raycast={() => null} renderOrder={4}><sphereGeometry args={[0.62, 36, 26]} /></mesh><mesh raycast={() => null}><sphereGeometry args={[0.24, 28, 20]} /><meshPhysicalMaterial color="#4a3a86" roughness={0.5} /></mesh></group>)}
    <Agnir n={76} litur="#ff5fae" ljos={0.3} r={0.075} f={(i, t, o) => { const p = MASTF[i % 2], a = slembi(i, 430) * 6.283 + t * 0.12, b = Math.acos(2 * slembi(i, 431) - 1), q = 0.32 + 0.22 * slembi(i, 432); o.position.set(p[0] + Math.cos(a) * Math.sin(b) * q, p[1] + Math.cos(b) * q, p[2] + Math.sin(a) * Math.sin(b) * q) }} />
    <Agnir n={90} litur="#ff5fae" ljos={0.7} r={0.055} f={(i, t, o) => { if (slembi(i, 433) < L.current * 0.88) return false; const p = MASTF[i % 2], u = (slembi(i, 434) + t * 0.14) % 1, x = p[0] + (slembi(i, 435) - 0.5) * 3.4 * u + (i % 2 ? 0 : 0.6 * u); o.position.set(x, lerp(p[1] - 0.5, 0.75 + 0.5 * slembi(i, 436), mjuk(0, 1, u)), p[2] + 0.5 * slembi(i, 437) + 0.3 * u); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Adrenalín á vöðva, þekju og mastfrumum */}
    <Agnir n={30} litur="#6fe39a" ljos={0.5} f={(i, t, o) => { if (L.current < 0.05) return false; const w = 0.03 * Math.sin(t * 1.4 + i); if (i < 12) { const a = i % 2 ? 1.72 : 4.0, r = (AR + 0.44) * lerp(1.22, 0.74, L.current); o.position.set(-6.25 + i * 0.42, Math.sin(a) * r + w, -Math.cos(a) * r + 0.05); o.rotation.set(0, 0, i) } else if (i < 22) { const a = OPNA + (((i - 12) * 0.37) % 1) * (OPNB - OPNA) * 0.6; o.position.set(1.2 + (i - 12) * 0.55, Math.sin(a) * 1.02 + w, -Math.cos(a) * 1.02); o.rotation.set(i, 0, i) } else { const p = MASTF[i % 2], a = 0.4 + (i - 22) * 0.75; o.position.set(p[0] + Math.cos(a) * 0.6, p[1] + Math.sin(a) * 0.6 + w, p[2] + 0.25); o.rotation.set(0, 0, a) } o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.07, 0.15, 8, 14]} /></Agnir>
    <Merki position={[-4.6, 1.15, 0.4]} hlid={90} texti={lyf ? 'Vöðvinn herpist' : 'Slagæðlingur er of víður'} flokkur="lina fremst" /><Merki position={[-0.1, 2.75, 0.2]} hlid={90} texti={lyf ? 'Minna histamín losnar' : 'Mastfruma losar histamín'} flokkur="lina" />
    <Merki position={[4, -1.5, 0.9]} hlid={-90} texti={lyf ? 'Glufurnar lokast' : 'Vökvi lekur út um glufur'} flokkur="lina fremst" />
  </group>
}
/** Berklingur í bráðaofnæmi. Lyfið kemur með blóðinu að vöðvanum utan frá. */
export function Berkjuherping({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 1.6)
  return <group><Klasi a={lyf ? 'heil' : 'astmi'} />
    <Agnir n={54} litur="#6fe39a" ljos={0.45} f={(i, t, o) => { if (L.current < 0.04) return false; const u = (slembi(i, 440) + t * 0.12) % 1, a = slembi(i, 441) * 6.283, r = lerp(2.3, 0.86, mjuk(0, 0.7, u)); o.position.set(Math.cos(a) * r, 1.35 + slembi(i, 442) * 2.7, Math.sin(a) * r); o.rotation.set(i, t * 0.6 + i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }}><capsuleGeometry args={[0.055, 0.12, 8, 14]} /></Agnir>
    {lyf && <Merki position={[-0.85, 3.5, 0.3]} hlid={-70} texti="Adrenalín úr blóðinu" flokkur="lina fremst" />}
  </group>
}
