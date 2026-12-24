import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
export type Gerd = 'slag' | 'lingur' | 'har' | 'blingur' | 'blaa'
/** vidd 0 til 1: þröngur eða víður slagæðlingur. dael: vöðvi spenntur. */
export const AED = { vidd: 0.5, v: 0.5, dael: 0, d: 0, t: 0 }
/** Lengd eins hjartsláttar í sýningunni og hraði púlsbylgjunnar, hvort tveggja hægara en í raun svo sjáist. */
export const LOTA = 1.5, BHRADI = 9
/** Púlsbylgja, 0 til 1: rís hratt þegar hvolfin dragast saman og hnígur meðan þau slaka á. */
export const bylgja = (x: number) => { const p = x - Math.floor(x); return p < 0.15 ? mjuk(0, 0.15, p) : Math.exp(-2.6 * (p - 0.15)) * (1 - mjuk(0.72, 1, p)) + 0.13 * Math.exp(-(((p - 0.48) / 0.055) ** 2)) }
const uT = { value: 0 }
/** Slagæðarveggurinn þenst út þar sem bylgjan er og skreppur svo saman. */
const thenst = (sh: { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string }, x0: number) => {
  sh.uniforms.uT = uT; sh.uniforms.uX = { value: x0 }
  const f = `uniform float uT,uX;varying float vB;float byl(float x){float p=fract(x);return p<.15?smoothstep(0.,.15,p):exp(-2.6*(p-.15))*(1.-smoothstep(.72,1.,p))+.13*exp(-pow((p-.48)/.055,2.));}\n`
  sh.vertexShader = f + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nvB=byl(uT/${LOTA.toFixed(2)}-(position.x+uX+15.)/${(BHRADI * LOTA).toFixed(2)});transformed.yz*=1.+.13*vB;`)
  sh.fragmentShader = 'varying float vB;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vB*.3;')
}
const TAU = Math.PI * 2
/** Rör sem er skorið opið á móti áhorfandanum svo sjáist inn. */
function halfror(r0: number, r1: number, l: number, opid = 0.36) {
  const a = Math.PI * opid, s = new THREE.Shape()
  s.absarc(0, 0, r1, a, TAU - a, false); s.absarc(0, 0, r0, TAU - a, a, true); s.closePath()
  const g = new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 48, steps: 36 })
  // Opið snýr fram og upp.
  g.rotateZ(Math.PI * 0.8); g.rotateY(Math.PI / 2); return g
}
function Lag({ r0, r1, l, x, litur, puls }: { r0: number; r1: number; l: number; x: number; litur: string; puls?: boolean }) {
  const g = useMemo(() => halfror(r0, r1, l), [r0, r1, l])
  return <mesh geometry={g} position={[x, 0, 0]}><meshPhysicalMaterial color={litur} roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} {...(puls ? { onBeforeCompile: (s: Parameters<typeof thenst>[0]) => thenst(s, x), customProgramCacheKey: () => 'puls' } : {})} /></mesh>
}
const NH = 6
const HY = Array.from({ length: NH }, (_, i): [number, number] => { const a = (i / NH) * TAU; return [Math.sin(a) * 1.75, Math.cos(a) * 0.9] })
const har = (i: number, x: number, o: THREE.Vector3) => { const u = (x + 3) / 6, b = Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 0.65; return o.set(x, HY[i][0] * b + 0.16 * Math.sin(x * 2.4 + i * 2) * b, HY[i][1] * b + 0.14 * Math.cos(x * 2 + i) * b) }
const vidd = () => 0.22 + 0.42 * AED.v
/** Hálft þvermál hols eftir stað í æðakerfinu. */
const hol = (x: number) => (x < -8 ? 0.9 : x < -3 ? THREE.MathUtils.lerp(0.9, vidd() * 0.8, mjuk(-8, -7, x)) : x < 3 ? 0.1 : x < 7 ? 0.36 : 1.2)
const N = 170

export default function Aedagerdir({ gerd }: { gerd: Gerd }) {
  const ref = useRef<THREE.InstancedMesh>(null), ling = useRef<THREE.Group>(null), vod = useRef<THREE.Group>(null), lok = useRef<(THREE.Group | null)[]>([]), hgl = useGler('#ff9c93', 0.9), bgl = useGler('#9aa8ff', 0.8)
  const korn = useMemo(() => { const g = new THREE.SphereGeometry(1, 20, 14); g.scale(1, 0.42, 1); return g }, [])
  const e = useMemo(() => Array.from({ length: N }, (_, i) => ({ x: -15 + slembi(i) * 30, h: i % NH, a: slembi(i, 1) * TAU, d: Math.sqrt(slembi(i, 2)), s: slembi(i, 3) })), [])
  const haraedar = useMemo(() => HY.map((_, i) => { const p = Array.from({ length: 30 }, (_, j) => har(i, -3 + (j / 29) * 6, new THREE.Vector3())); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 60, 0.17, 14, false) }), [])
  const w = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color(), r: new THREE.Color('#e0221c'), b: new THREE.Color('#5a2f8a'), t: 0, puls: 0 }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), m = ref.current
    w.t += dt; AED.t = uT.value = w.t; AED.v += (AED.vidd - AED.v) * Math.min(1, dt * 4); AED.d += (AED.dael - AED.d) * Math.min(1, dt * 5); if (AED.dael > 0) AED.dael = Math.max(0, AED.dael - dt * 0.9)
    const flaedi = 0.25 + 1.25 * AED.v ** 1.5
    if (m) {
      e.forEach((k, i) => {
        // Slagæð í rykkjum, háræð hægt, bláæð áfram þegar vöðvinn kreistir.
        const hr = k.x < -8 ? (0.45 + 3.6 * bylgja(w.t / LOTA - (k.x + 15) / (BHRADI * LOTA))) * (0.5 + 0.5 * flaedi) : k.x < -3 ? (1.35 + 1.4 * bylgja(w.t / LOTA - (k.x + 15) / (BHRADI * LOTA)) * (-3 - k.x) / 5) * flaedi : k.x < 3 ? 0.75 * flaedi : k.x < 7 ? 1.1 * flaedi : 0.35 * flaedi + 5.5 * AED.d
        k.x += dt * hr * (0.8 + k.s * 0.4); if (k.x > 15) k.x -= 30
        const r = hol(k.x), o = w.o, hv = mjuk(-3.4, -2.6, k.x) * (1 - mjuk(2.6, 3.4, k.x)), st = k.x < -3 || k.x > 3 ? Math.min(0.2, r * 0.5) : 0.13
        const rr = Math.max(0, r - st * 0.8) * k.d
        o.position.set(k.x, Math.cos(k.a) * rr, Math.sin(k.a) * rr)
        if (hv > 0) { const v = har(k.h, k.x, new THREE.Vector3()); o.position.lerp(v, hv) }
        const syn = k.x > -3 && k.x < 3 && k.h / NH > flaedi * 0.95 ? 0 : 1
        o.rotation.set(w.t * 1.2 + i, i * 2, k.a); o.scale.setScalar(st * syn * Math.min(1, (15 - Math.abs(k.x)) * 1.5)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, w.c.copy(w.r).lerp(w.b, mjuk(-2.2, 2.2, k.x)))
      })
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
    if (ling.current) { const s = vidd() / 0.5; ling.current.scale.set(1, s, s) }
    if (vod.current) vod.current.children.forEach((c, i) => { c.scale.set(1 - 0.12 * AED.d, 1 + 0.45 * AED.d, 1 + 0.2 * AED.d); c.position.y = (i ? -1 : 1) * (2.45 - 0.18 * AED.d) })
    lok.current.forEach((g, i) => { if (!g) return; const opin = i < 2 ? 0.25 + 0.75 * (1 - Math.min(1, AED.d * 1.6)) * 0.6 : 0.35 + 0.65 * AED.d; g.rotation.z = (i % 2 ? 1 : -1) * THREE.MathUtils.lerp(0.95, 0.15, opin) })
  })
  const m = (p: P3, t: string, h = 0, f = '') => <Merki key={t} position={p} texti={t} hlid={h} flokkur={h ? `lina ${f}` : f} />
  return (
    <group>
      <instancedMesh ref={ref} args={[korn, undefined, N]} frustumCulled={false}><meshPhysicalMaterial roughness={0.35} clearcoat={0.5} envMapIntensity={0.35} /></instancedMesh>
      {/* Slagæð: þykkt miðlag */}
      <Lag r0={0.98} r1={1.06} l={6.9} x={-14.9} puls litur="#ffb3a0" /><Lag r0={1.07} r1={1.5} l={5.4} x={-14.9} puls litur="#b93a34" /><Lag r0={1.52} r1={1.68} l={3.8} x={-14.9} puls litur="#c9a27c" />
      {/* Slagæðlingur: þel og sléttir vöðvar sem þrengja og víkka */}
      <group ref={ling}><mesh rotation={[0, 0, Math.PI / 2]} position={[-5.4, 0, 0]} material={hgl} renderOrder={3}><cylinderGeometry args={[0.5, 0.5, 5, 40, 1, true]} /></mesh>
        {Array.from({ length: 13 }, (_, i) => <mesh key={i} position={[-7.5 + i * 0.35, 0, 0]} rotation={[0, Math.PI / 2, i * 1.3]}><torusGeometry args={[0.6, 0.105, 14, 48, TAU * 0.86]} /><meshPhysicalMaterial color="#c2413a" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh>)}</group>
      {haraedar.map((g, i) => <mesh key={i} geometry={g} material={i % 2 ? hgl : bgl} renderOrder={3} />)}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[5, 0, 0]} material={bgl} renderOrder={3}><cylinderGeometry args={[0.9, 0.42, 4.2, 40, 1, true]} /></mesh>
      {/* Bláæð: vítt hol, þykkt útlag, lokur */}
      <Lag r0={1.3} r1={1.36} l={7.9} x={7} litur="#d9b3d8" /><Lag r0={1.37} r1={1.5} l={6.9} x={8} litur="#94406a" /><Lag r0={1.52} r1={1.82} l={5.6} x={9.3} litur="#b9a08c" />
      {[9.2, 12.4].flatMap((x, i) => [1, -1].map((s, j) => <group key={`${i}${j}`} ref={(g) => { lok.current[i * 2 + j] = g }} position={[x, s * 1.28, 0]}><mesh position={[0.72, 0, 0]} scale={[0.78, 0.07, 1]}><sphereGeometry args={[1, 32, 16]} /><meshPhysicalMaterial color="#f0cfe6" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} transparent opacity={0.92} /></mesh></group>))}
      <group ref={vod} visible={gerd === 'blaa'}>{[1, -1].map((s) => <mesh key={s} position={[10.9, s * 2.45, -0.4]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.5, 3, 12, 32]} /><meshPhysicalMaterial color="#a83232" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh>)}</group>
      {gerd === 'slag' && <>{m([-9, 0.95, 0.6], 'Innlag: æðaþel', 40)}{m([-10.6, 1.42, 0.5], 'Miðlag: sléttur vöðvi og teygjuþræðir', 40)}{m([-12.2, 1.72, 0.4], 'Útlag: bandvefur', 40)}</>}
      {gerd === 'lingur' && <>{m([-5.4, 1.15, 0], 'Sléttir vöðvar')}{m([-3.2, -1.1, 0], 'Til háræða')}</>}
      {gerd === 'har' && <>{m([-0.5, 1.95, 0], 'Háræðanet')}{m([0.5, -2.15, 0], 'Eitt frumulag')}</>}
      {gerd === 'blingur' && m([5, 1.25, 0], 'Bláæðlingur')}
      {gerd === 'blaa' && <>{m([9.4, 0.7, 0.9], 'Loka', -40)}{m([10.9, 3.5, 0], 'Beinagrindarvöðvi')}{m([14.3, -1.75, 0.5], 'Til hjartans')}</>}
    </group>
  )
}
