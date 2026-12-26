import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { ekki, HITI, klemma, lerp, mattur, slaki, SV, useNet } from './hrad-form'

type P3 = [number, number, number]
const HALS = new THREE.Vector3(0, 3.02, 0.2), HEILI = new THREE.Vector3(0, 4.1, 0.35)
/** Eggbúin sem kúlur á kirtlinum, dreifð jafnt. */
function eggbu(g: THREE.BufferGeometry, bil: number) {
  const p = g.attributes.position, n = g.attributes.normal, u: { p: THREE.Vector3; n: THREE.Vector3; r: number }[] = [], v = new THREE.Vector3(), m = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { const k = (i * 7919) % p.count; v.fromBufferAttribute(p, k); m.fromBufferAttribute(n, k); v.addScaledVector(m, -0.016); if (v.z < 0.03 && m.z < -0.2) continue; if (u.every((q) => q.p.distanceTo(v) > bil)) u.push({ p: v.clone(), n: m.clone(), r: bil * (0.5 + 0.16 * slembi(i, 5)) }) }
  return u
}
/** Hylki utan um T4 og fjögur joðatóm. T3 er með þrjú. */
const JOD: P3[] = [[0.075, 0.05, 0], [0.075, -0.05, 0], [-0.075, -0.05, 0], [-0.075, 0.05, 0]]
interface Ogn { t: number; l: number; fra: THREE.Vector3; mid: THREE.Vector3; til: THREE.Vector3; jod: number }
const tom = (): Ogn => ({ t: 9, l: 1, fra: new THREE.Vector3(), mid: new THREE.Vector3(), til: new THREE.Vector3(), jod: 4 })
/** Staðir í líkamanum sem hormónið stefnir á. */
const MARKST: P3[] = [[0, 2.5, 0.35], [0.3, 2.1, 0.3], [-0.3, 2.1, 0.3], [0.3, 0.9, 0.15], [-0.3, 0.9, 0.15], [0.3, 0.45, 0.1], [-0.3, 0.45, 0.1], [0.95, 2.4, 0.2], [-0.9, 2.2, 0.2], [0.1, 1.7, 0.35], [-0.4, 2.6, 0.2], [0.42, 2.6, 0.2], [0, 3.7, 0.5]]

/** Hve langt yfirborðið þenst út þegar kirtillinn stækkar. Blöðin gildna þá hvort um sig en færast ekki frá barkanum. */
const THENSLA = { value: 0 }
const thenjast = (m: THREE.MeshPhysicalMaterial) => { m.onBeforeCompile = (s) => { s.uniforms.thensla = THENSLA; s.vertexShader = 'uniform float thensla;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * thensla;') }; return m }

export default function Kirtill({ stadur, abending, losad, staerd: S = 3.9 }: { staerd?: number; stadur: P3; abending: boolean; /** Magnið sem losnaði í þessum ramma, lesið og núllað hér. */ losad: { n: number } }) {
  const n = useNet('kirtlar'), g = n.skjaldkirtill, bu = useMemo(() => eggbu(g, 0.036), [g])
  const e = useMemo(() => ({ skel: thenjast(new THREE.MeshPhysicalMaterial({ color: '#d8485a', emissive: '#7a1020', emissiveIntensity: 0.35, roughness: 0.25, clearcoat: 0.9, transparent: true, opacity: 0.3, depthWrite: false })), brjosk: mattur('#59636b', 0.7), barki: mattur('#4a2628', 0.8), aed: new THREE.MeshPhysicalMaterial({ color: '#ff5a5a', emissive: '#c02030', emissiveIntensity: 0.4, roughness: 0.3, transparent: true, opacity: 0.32, depthWrite: false }) }), [])
  const allt = useRef<THREE.Group>(null), k = useRef<THREE.Group>(null), kulur = useRef<THREE.InstancedMesh>(null), t4 = useRef<THREE.InstancedMesh>(null), jd = useRef<THREE.InstancedMesh>(null), ts = useRef<THREE.InstancedMesh>(null), jl = useRef<THREE.InstancedMesh>(null)
  const N = 70, NT = 26, NJ = 34, agn = useMemo(() => Array.from({ length: N }, tom), []), naest = useRef(0), afg = useRef(0), klemm = useRef({ x: 0, v: 0 }), hogg = useRef(0), tsF = useMemo(() => new Float32Array(NT).fill(-1), []), tsT = useRef(0), jU = useMemo(() => Float32Array.from({ length: NJ }, (_, i) => i / NJ), [])
  const G = useMemo(() => new THREE.Vector3(...stadur), [stadur]), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), v = useMemo(() => new THREE.Vector3(), [])
  const leid = useMemo(() => new THREE.CatmullRomCurve3(G.y > 1 ? [G.clone().add(new THREE.Vector3(-0.62, 0.62, 0)), G.clone().add(new THREE.Vector3(-0.85, 1.25, -0.05)), new THREE.Vector3(G.x * 0.42, 3.72, 0.1), new THREE.Vector3(0.62, 3.3, 0.25), HALS] : [G.clone().add(new THREE.Vector3(0.5, 0.45, 0)), new THREE.Vector3(1.25, 0.2, 1.9), new THREE.Vector3(1.12, 1.6, 0.95), new THREE.Vector3(0.85, 2.75, 0.55), HALS]), [G])
  const ror = useMemo(() => new THREE.TubeGeometry(leid, 90, 0.062, 14), [leid]), LP = useMemo(() => leid.getSpacedPoints(120), [leid])
  const tleid = useMemo(() => new THREE.CatmullRomCurve3(G.y > 1 ? [HEILI, new THREE.Vector3(0.8, 4.5, 0.4), new THREE.Vector3(G.x * 0.68, 4.45, 0.4), G.clone().add(new THREE.Vector3(0.1, 1.35, 0.25)), G.clone().add(new THREE.Vector3(0, 0.45, 0.4))] : [HEILI, new THREE.Vector3(-1.15, 4.1, 0.9), new THREE.Vector3(-1.6, 2.4, 1.3), new THREE.Vector3(-1.2, 0.3, 2.3), G.clone().add(new THREE.Vector3(-0.3, 0.45, 0.4))]).getSpacedPoints(90), [G])
  // Joðið: úr skálinni ofan í maga og áfram með blóðinu í kirtilinn.
  const jleid = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(-0.1, 3.3, 0.6), new THREE.Vector3(0, 2.7, 0.3), new THREE.Vector3(0.1, 2.0, 0.45), ...(G.y > 1 ? [new THREE.Vector3(0.75, 1.75, 0.6), new THREE.Vector3(G.x * 0.6, 1.85, 0.6), G.clone().add(new THREE.Vector3(-0.3, -0.2, 0.35))] : [new THREE.Vector3(0.05, 1.1, 0.8), new THREE.Vector3(0, 0.3, 2.2), G.clone().add(new THREE.Vector3(0, 0.3, 0.4))])]).getSpacedPoints(100), [G])
  const punkt = (P: THREE.Vector3[], u: number) => { const q = klemma(u, 0, 0.9999) * (P.length - 1), a = Math.floor(q); return v.copy(P[a]).lerp(P[a + 1], q - a) }
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = SV, K = klemm.current
    K.v += ((s.kreist * (0.55 + 0.45 * Math.min(1, s.fordi * 3)) - K.x) * 240 - K.v * 17) * dt; K.x += K.v * dt; hogg.current *= Math.exp(-dt * 9)
    const st = s.staerd, b = 1 + 0.035 * hogg.current
    if (k.current) { THENSLA.value = (st - 1) * 0.034; k.current.scale.set((1 + (st - 1) * 0.1) * (1 + 0.13 * K.x) * b, (1 + (st - 1) * 0.12) * (1 - 0.2 * K.x) * b, (1 + (st - 1) * 0.1) * (1 - 0.12 * K.x) * b); k.current.position.x = s.kreist * 0.004 * Math.sin(s.W * 60) }
    if (allt.current) { allt.current.rotation.y = 0.1 * Math.sin(s.W * 0.7) - (G.y > 1 ? 0.22 : 0); allt.current.rotation.x = 0.03 * Math.sin(s.W * 0.9) }
    e.skel.emissiveIntensity = 0.3 + 0.7 * hogg.current + 0.3 * K.x
    // Eggbúin tæmast hvert af öðru og fyllast aftur af joði og hormóni.
    const m = kulur.current; if (m) {
      bu.forEach((q, i) => { const f = klemma((s.fordi * 1.08 - slembi(i, 9)) * 9 + 0.5); o.position.copy(q.p).addScaledVector(q.n, THENSLA.value); o.rotation.set(0, 0, 0); o.scale.setScalar(q.r * (1 + (st - 1) * 0.42) * lerp(0.72, 1, f) * (1 - 0.12 * K.x) * (1 + 0.05 * Math.sin(s.W * 2 + i))); o.updateMatrix(); m.setMatrixAt(i, o.matrix); c.copy(TOMT).lerp(FULLT, f).lerp(LJOST, f * 0.3 * K.x); m.setColorAt(i, c) })
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
    // Losunin: hver ögn er T4 og fer um æðina í hálsinn og þaðan út í vefina.
    afg.current += losad.n * 85; losad.n = 0
    while (afg.current >= 1) { afg.current--; const a = agn[naest.current++ % N]; a.t = 0; a.l = 2.1 + 0.9 * Math.random(); a.jod = 4; const q = bu[Math.floor(Math.random() * bu.length)]; a.fra.copy(q.p).sub(GM).multiplyScalar(S).add(G); a.fra.z += 0.1; a.mid.set((Math.random() - 0.5) * 0.09, (Math.random() - 0.5) * 0.09, (Math.random() - 0.5) * 0.09); a.til.set(...MARKST[Math.floor(Math.random() * MARKST.length)]) }
    const T = t4.current, J = jd.current; if (T && J) {
      agn.forEach((a, i) => {
        a.t += dt; const u = a.t / a.l, syn = u < 1
        if (syn) { if (u < 0.12) o.position.copy(a.fra).lerp(punkt(LP, 0), mjuk(0, 0.12, u)); else if (u < 0.62) o.position.copy(punkt(LP, (u - 0.12) / 0.5)).add(a.mid); else o.position.copy(HALS).lerp(a.til, mjuk(0.62, 1, u)) }
        const st = syn ? Math.min(1, u * 14, (1 - u) * 9) : 0; o.rotation.set(0, 0, s.W * 1.5 + i); o.scale.setScalar(st); o.updateMatrix(); T.setMatrixAt(i, o.matrix); const p = o.position.clone(), r = o.rotation.z
        JOD.forEach(([x, y], j) => { const af = j === 3 ? mjuk(0.68, 0.95, u) : 0; o.position.set(p.x + (x * Math.cos(r) - y * Math.sin(r)) * (1 + af * 5) * st, p.y + (x * Math.sin(r) + y * Math.cos(r)) * (1 + af * 5) * st, p.z + 0.02); o.scale.setScalar(st * (1 - af)); o.updateMatrix(); J.setMatrixAt(i * 4 + j, o.matrix) })
      }); T.instanceMatrix.needsUpdate = true; J.instanceMatrix.needsUpdate = true
    }
    // TSH dynur á kirtlinum, þéttar eftir því sem minna er af hormóni í blóðinu.
    tsT.current += dt * Math.max(0, s.tsh - 0.35) * 3.4; if (tsT.current >= 1) { tsT.current -= 1; const i = tsF.findIndex((x) => x < 0); if (i >= 0) tsF[i] = 0 }
    const Q = ts.current; if (Q) { for (let i = 0; i < NT; i++) { if (tsF[i] >= 0) { tsF[i] += dt / 1.25; if (tsF[i] >= 1) { tsF[i] = -1; hogg.current = Math.min(1.6, hogg.current + 0.55) } } const u = tsF[i]; o.scale.setScalar(u < 0 ? 0 : Math.min(1, u * 9) * (1 + 0.25 * mjuk(0.85, 1, u))); if (u >= 0) { o.position.copy(punkt(tleid, u * u * 0.35 + u * 0.65)); o.position.x += (slembi(i, 1) - 0.5) * 0.3; o.position.z += (slembi(i, 2) - 0.5) * 0.2 } o.rotation.set(s.W * 3 + i, i, 0); o.updateMatrix(); Q.setMatrixAt(i, o.matrix) } Q.instanceMatrix.needsUpdate = true }
    // Joð úr matnum.
    const L = jl.current; if (L) { for (let i = 0; i < NJ; i++) { const naeg = slembi(i, 3) < 0.34 + 0.66 * s.skvetta; jU[i] += dt / 3.4; if (jU[i] >= 1) jU[i] = s.jod > 0.5 && naeg ? jU[i] - 1 : 1; const u = jU[i]; o.position.copy(punkt(jleid, u)); o.position.x += (slembi(i, 4) - 0.5) * 0.14; o.position.y += (slembi(i, 6) - 0.5) * 0.14; o.scale.setScalar(u >= 1 ? 0 : Math.min(1, u * 10, (1 - u) * 10)); o.rotation.set(0, 0, 0); o.updateMatrix(); L.setMatrixAt(i, o.matrix) } L.instanceMatrix.needsUpdate = true }
    e.aed.color.set('#ff5a5a').lerp(c.set('#5a8cff'), klemma(-HITI.value) * 0.5)
  })
  return <>
    <group position={stadur} ><group ref={allt}><group scale={S}>
      <group position={[0, 0, -0.085]}>{Array.from({ length: 8 }, (_, i) => <mesh key={i} material={e.brjosk} position={[0, 0.255 - i * 0.068, 0]} rotation-x={Math.PI / 2} scale={[0.88, 0.82, 1.9]} raycast={ekki}><torusGeometry args={[0.112, 0.0125, 12, 40]} /></mesh>)}<mesh material={e.barki} raycast={ekki}><cylinderGeometry args={[0.098, 0.098, 0.56, 40, 1]} /></mesh></group>
      <group ref={k}><group position={[-GM.x, -GM.y, -GM.z]}>
        <mesh geometry={g} material={e.skel} renderOrder={6} raycast={ekki} />
        <instancedMesh ref={kulur} args={[undefined, undefined, bu.length]} frustumCulled={false} raycast={ekki}><sphereGeometry args={[1, 20, 14]} /><meshPhysicalMaterial roughness={0.18} clearcoat={1} envMapIntensity={0.8} emissive="#ff8a30" emissiveIntensity={0.08} /></instancedMesh>
      </group></group>
    </group></group></group>
    <mesh geometry={ror} material={e.aed} renderOrder={5} raycast={ekki} />
    <instancedMesh ref={t4} args={[undefined, undefined, N]} frustumCulled={false} raycast={ekki} renderOrder={6}><capsuleGeometry args={[0.05, 0.09, 6, 12]} /><meshPhysicalMaterial color="#b9ea3c" emissive="#a9d43a" emissiveIntensity={0.55} roughness={0.3} /></instancedMesh>
    <instancedMesh ref={jd} args={[undefined, undefined, N * 4]} frustumCulled={false} raycast={ekki} renderOrder={6}><sphereGeometry args={[0.036, 12, 9]} /><meshPhysicalMaterial color="#9a5cff" emissive="#8a4cff" emissiveIntensity={0.6} roughness={0.3} /></instancedMesh>
    <instancedMesh ref={ts} args={[undefined, undefined, NT]} frustumCulled={false} raycast={ekki}><octahedronGeometry args={[0.085, 1]} /><meshPhysicalMaterial color="#ff7fb0" emissive="#ff5a9a" emissiveIntensity={0.6} roughness={0.3} /></instancedMesh>
    <instancedMesh ref={jl} args={[undefined, undefined, NJ]} frustumCulled={false} raycast={ekki} renderOrder={6}><sphereGeometry args={[0.04, 12, 9]} /><meshPhysicalMaterial color="#9a5cff" emissive="#8a4cff" emissiveIntensity={0.7} roughness={0.3} /></instancedMesh>
    {abending && <Merki position={[stadur[0], stadur[1] + 0.3 * S, stadur[2] + 0.4]} texti="Haltu inni til að kreista" flokkur="puls i-leik" />}
    <Merki position={G.y > 1 ? [G.x * 0.7, 4.66, 0.4] : [-1.6, 3.0, 1.2]} texti="TSH" flokkur="daufur i-leik" /><Merki position={G.y > 1 ? [G.x * 0.45, 3.62, 0.2] : [1.5, 1.62, 1]} texti="T4" flokkur="daufur i-leik" />
  </>
}
const GM = new THREE.Vector3(0, 5.285, 0.09), TOMT = new THREE.Color('#5a3a44'), FULLT = new THREE.Color('#ffae42'), LJOST = new THREE.Color('#fff0c0')
