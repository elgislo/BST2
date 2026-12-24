import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import stodvar from '../data/hvarfstodvar.json'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

export type EnsimId = 'pepsin' | 'amylasi' | 'trypsin' | 'lipasi'
export type Efni = 'sterkja' | 'protein' | 'fita' | 'mjolk'
export const ELIT: Record<EnsimId, string> = { pepsin: '#d8683a', amylasi: '#4f9fd8', trypsin: '#9a78d8', lipasi: '#d8a83a' }
export const PASSAR: Record<EnsimId, Efni> = { pepsin: 'protein', trypsin: 'protein', amylasi: 'sterkja', lipasi: 'fita' }
/** Skilyrði: hiti 0 til 1 (0,5 er líkamshiti) og pH. */
export const SK = { hiti: 0.5, ph: 7.5, virkni: 1, svipt: 0 }
export function virkni(e: EnsimId, hiti = SK.hiti, ph = SK.ph) {
  const [lo, hi] = e === 'pepsin' ? [1.5, 2.5] : [7.1, 8.2], d = ph < lo ? lo - ph : ph > hi ? ph - hi : 0
  return Math.exp(-((d / 1.5) ** 2)) * (hiti <= 0.5 ? 0.08 + 0.92 * mjuk(0, 0.5, hiti) : 1 - mjuk(0.56, 0.78, hiti))
}
export const sviptN = (e: EnsimId, hiti = SK.hiti, ph = SK.ph) => Math.max(mjuk(0.6, 0.9, hiti), e === 'pepsin' ? mjuk(6, 8.5, ph) * 0.8 : 1 - mjuk(2, 4.6, ph))

const ST = new THREE.Vector3(...(stodvar.stefna as [number, number, number]))
/** Yfirborð próteins með glóandi hvarfstöð sem getur eðlissvipst. */
function useEnsimefni(id: EnsimId) {
  return useMemo(() => {
    const s = stodvar[id] as { stod: number[]; op: number }, u = { uD: { value: 0 }, uG: { value: 0.4 }, uT: { value: 0 }, uS: { value: new THREE.Vector3(...(s.stod as [number, number, number])).addScaledVector(ST, s.op * 0.5) } }
    const m = new THREE.MeshPhysicalMaterial({ color: ELIT[id], roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, envMapIntensity: 0.35 })
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u)
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uD,uT;uniform vec3 uS;varying float vS;varying vec3 vQ;')
        .replace('#include <begin_vertex>', `vec3 transformed=position;vQ=position;vS=exp(-pow(distance(position,uS)/.5,2.));
          vec3 w=vec3(sin(position.y*3.1+uT*.9)+sin(position.z*2.3-uT*.6),sin(position.x*2.7+uT*.7)+sin(position.z*3.3+uT*.5),sin(position.y*2.9-uT*.8)+sin(position.x*2.1+uT));
          transformed=mix(position,position*vec3(1.28,.72,1.1)+w*.34,uD)+normal*sin(uT*2.+position.x*4.)*.012;`)
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uD,uG;varying float vS;varying vec3 vQ;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=.5+.6*smoothstep(.7,1.8,length(vQ));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.52,.5),uD*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.86,.5),vS*(1.-uD)*.7);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.62,.2)*vS*uG*(1.-uD);')
    }
    m.customProgramCacheKey = () => 'ensim'
    return { m, u, op: u.uS.value.clone().addScaledVector(ST, 0.6) }
  }, [id])
}
export function useProtein(n: string) {
  const { scene } = useGLTF('./models/protein.glb', false, false)
  return useMemo(() => { let g: THREE.BufferGeometry | null = null; scene.traverse((o) => { if (o.name === n && (o as THREE.Mesh).isMesh) g = (o as THREE.Mesh).geometry }); return g as unknown as THREE.BufferGeometry }, [scene, n])
}

export const AMINO = ['#ff8a5c', '#ffd06a', '#7fd0ff', '#ff9ac8', '#a6e07a', '#c6a4ff']
export const Efn = ({ c, g = 0.15 }: { c: string; g?: number }) => <meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={g} roughness={0.35} clearcoat={0.6} envMapIntensity={0.35} />
/** Helmingur af hvarfefni. Tveir helmingar mynda heila sameind. */
function Helft({ e, hlid }: { e: Efni; hlid: 1 | -1 }) {
  if (e === 'sterkja' || e === 'mjolk') {
    const n = e === 'mjolk' ? 1 : 3
    return <group>{Array.from({ length: n }, (_, i) => <group key={i} position={[hlid * (0.24 + i * 0.47), i % 2 ? 0.07 : 0, 0]}><mesh rotation={[Math.PI / 2, 0.5, 0]}><cylinderGeometry args={[0.2, 0.2, 0.13, 6]} /><Efn c={e === 'mjolk' && hlid > 0 ? '#ffffff' : '#7fe0b0'} g={0.3} /></mesh>{i < n - 1 && <mesh position={[hlid * 0.235, 0.03, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.045, 0.045, 0.16, 8]} /><Efn c="#e8f4ee" /></mesh>}</group>)}</group>
  }
  if (e === 'protein') return <group>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[hlid * (0.15 + i * 0.29), Math.sin(i * 1.4) * 0.12, Math.cos(i * 1.7) * 0.1 - 0.1]}><sphereGeometry args={[0.165, 24, 18]} /><Efn c={AMINO[(i + (hlid > 0 ? 0 : 3)) % 6]} g={0.2} /></mesh>)}</group>
  // Þríglýseríð: annar hlutinn er glýseról með einni fitusýru, hinn er tvær lausar fitusýrur.
  const hali = (y: number) => <group key={y} position={[0.05, y, 0]}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0.12 + i * 0.17, i % 2 ? 0.05 : -0.05, 0]}><sphereGeometry args={[0.1, 18, 14]} /><Efn c="#ffcf5a" g={0.25} /></mesh>)}</group>
  return hlid < 0 ? <group><mesh><capsuleGeometry args={[0.11, 0.62, 8, 16]} /><Efn c="#ff8a5c" g={0.25} /></mesh>{hali(-0.36)}</group> : <group>{hali(0.36)}{hali(0)}</group>
}

/** Eitt ensím í nærmynd. Hvarfefnið kemur, passar eða passar ekki, og klofnar. */
export function Lassena({ ensim, efni, passar, umferd, onKlofid }: { ensim: EnsimId; efni: Efni; passar: boolean; umferd: number; onKlofid: () => void }) {
  const geo = useProtein(ensim), { m, u, op } = useEnsimefni(ensim), g = useRef<THREE.Group>(null), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), t = useRef(0), num = useRef(-1), tal = useRef(false)
  const hlid = useMemo(() => new THREE.Vector3(0, 1, 0).cross(ST).normalize(), []), upp = useMemo(() => ST.clone().cross(hlid).normalize(), [hlid]), mat = useMemo(() => new THREE.Matrix4(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = Math.min(1, dt * 3)
    if (num.current !== umferd) { num.current = umferd; t.current = 0; tal.current = false }
    SK.virkni += (virkni(ensim) - SK.virkni) * k; SK.svipt += (sviptN(ensim) - SK.svipt) * k
    u.uT.value += dt; u.uD.value = SK.svipt
    const bind = passar && SK.svipt < 0.5
    t.current += dt * (bind ? 0.08 + SK.virkni * 0.34 : 0.32)
    if (bind && t.current > 1.12) { t.current = 0; tal.current = false }
    const q = t.current, naer = mjuk(0, 0.4, q)
    if (bind && q > 0.62 && !tal.current) { tal.current = true; onKlofid() }
    // Frá hægri að vasanum. Það sem passar ekki skoppar til baka.
    const kl = bind ? mjuk(0.62, 1.1, q) : 0, bak = bind ? 0 : mjuk(0.42, 1, q), d = (1 - naer) * 4.2 + (bind ? 0 : 0.45) + bak * 4.5
    for (const [r, s] of [[a, -1], [b, 1]] as const) {
      const h = r.current; if (!h) continue
      h.position.copy(op).addScaledVector(ST, d + kl * 2.6).addScaledVector(upp, kl * s * 1.5 + bak * 1.4 + Math.sin(q * 9) * 0.03).addScaledVector(hlid, kl * s * 0.6)
      h.quaternion.setFromRotationMatrix(mat.makeBasis(hlid, upp, ST)); h.rotateX(kl * s * 1.2); h.rotateZ((1 - naer) * 1.4 + bak * 2 + kl * s * 0.7)
      h.scale.setScalar(1.25 * mjuk(0, 0.06, q) * (1 - (bind ? mjuk(0.98, 1.12, q) : mjuk(0.9, 1, q))))
    }
    const klem = bind ? mjuk(0.38, 0.5, q) * (1 - mjuk(0.62, 0.74, q)) : 0
    u.uG.value = 0.25 + klem * 1.5
    if (g.current) { g.current.scale.setScalar((ensim === 'lipasi' ? 1.12 : ensim === 'amylasi' ? 1.25 : 1.45) * (1 - klem * 0.03)); g.current.rotation.set(0.12, -0.5 + Math.sin(u.uT.value * 0.4) * 0.07, 0) }
  })
  return (
    <group position={[-0.3, 0, 0]}><group ref={g}>
      <mesh geometry={geo} material={m} />
      <group ref={a}><Helft e={efni} hlid={-1} /></group><group ref={b}><Helft e={efni} hlid={1} /></group>
      <Merki position={op} hlid={90} texti="Hvarfstöð" flokkur="daufur lina" breyta={(e) => { e.style.opacity = String(1 - SK.svipt) }} />
    </group></group>
  )
}

/** Mörg ensím og hvarfefni saman. s er styrkur hvarfefnis, n fjöldi ensíma. */
export const HR = { s: 4, n: 8, km: 4 }
export const hradi = (s: number, n: number) => (n * s) / (HR.km + s)
export function Hradasena() {
  const geo = useProtein('trypsin'), kassi = useGler('#8fa8ff', 0.1), gul = useMemo(() => new THREE.Color('#ffc45a'), [])
  const st = useMemo(() => Array.from({ length: 16 }, (_, i) => new THREE.Vector3((((i * 7) % 16) % 4 - 1.5) * 2.05 + (slembi(i) - 0.5) * 0.7, (Math.floor(((i * 7) % 16) / 4) - 1.5) * 1.65 + (slembi(i, 1) - 0.5) * 0.4, (slembi(i, 2) - 0.5) * 2.4)), [])
  const upp = useMemo(() => ({ n: new Float32Array(16), b: new Float32Array(16) }), [])
  const fr = (i: number, t: number) => { const theta = HR.s / (HR.km + HR.s), u = (t / 2.2 + slembi(i, 7)) % 1; return u < theta ? u / theta : -1 }
  return (
    <group position={[0.4, 0, 0]}>
      <mesh material={kassi} renderOrder={5}><boxGeometry args={[10.4, 7.8, 4.6]} /></mesh>
      <Agnir n={16} litur="#fff" lita={(i, c) => { c.set('#7f63c4').lerp(gul, upp.b[i]) }} f={(i, t, o, dt) => {
        upp.n[i] += ((i < HR.n ? 1 : 0) - upp.n[i]) * Math.min(1, dt * 4); upp.b[i] += ((fr(i, t) >= 0 ? 1 : 0) - upp.b[i]) * Math.min(1, dt * 12)
        if (upp.n[i] < 0.02) return false
        o.position.copy(st[i]); o.position.y += Math.sin(t * 0.7 + i) * 0.08; o.rotation.set(0, Math.sin(t * 0.3 + i * 2) * 0.12, 0); o.scale.setScalar(upp.n[i] * 0.62)
      }}><primitive object={geo} attach="geometry" /></Agnir>
      {[-1, 1].map((h) => <Agnir key={h} n={16} litur="#ff9ac8" ljos={0.5} f={(i, t, o) => { const u = fr(i, t); if (i >= HR.n || u < 0) return false; o.position.copy(st[i]).addScaledVector(ST, 0.75 + mjuk(0.75, 1, u) * 1.1); o.position.y += Math.sin(t * 0.7 + i) * 0.08 + h * (0.11 + mjuk(0.6, 1, u) * 0.6); o.scale.setScalar(1 - mjuk(0.9, 1, u)) }}><sphereGeometry args={[0.15, 18, 14]} /></Agnir>)}
      <Agnir n={200} litur="#ff9ac8" ljos={0.35} f={(i, t, o) => { if (i > HR.s * 10) return false; const a = slembi(i) * 9 + t * (0.25 + slembi(i, 3) * 0.3), b = slembi(i, 1) * 9 + t * (0.2 + slembi(i, 4) * 0.3); o.position.set(Math.sin(a) * 4.9, Math.sin(b + a * 0.3) * 3.6, Math.cos(a * 0.7 + b) * 2); o.rotation.set(a, b, 0) }}><capsuleGeometry args={[0.1, 0.2, 6, 12]} /></Agnir>
      <Merki position={[0, 3.75, 2.3]} texti="" breyta={(e) => { e.textContent = `${Math.round(hradi(HR.s, HR.n))} af ${HR.n} ensímum upptekin` }} />
    </group>
  )
}

/** Trypsín virkjað: þarmaensím klippir hlífina af. skref 0 til 2. */
export function Virkjun({ skref }: { skref: number }) {
  const geo = useProtein('trypsin'), { m, u, op } = useEnsimefni('trypsin'), hlif = useRef<THREE.Group>(null), kl = useRef<THREE.Group>(null), k = useRef(0)
  useFrame((_, dt) => {
    u.uT.value += Math.min(dt, 0.05); k.current += (skref - k.current) * Math.min(1, dt * 1.8)
    const q = k.current; u.uG.value = mjuk(0.7, 1.1, q) * 1.1
    if (hlif.current) { hlif.current.position.copy(op).addScaledVector(ST, 0.1 + mjuk(0.6, 1.1, q) * 1.4); hlif.current.position.y += mjuk(0.6, 1.1, q) * 1.4; hlif.current.rotation.set(q * 2, q, 0); hlif.current.scale.setScalar(1 - mjuk(1.2, 1.8, q)) }
    if (kl.current) { kl.current.position.set(4.6 - mjuk(0, 0.6, q) * 1.5 + mjuk(1.1, 1.9, q) * 3, 1.2, 0.8); kl.current.scale.setScalar(mjuk(0, 0.2, q) * (1 - mjuk(1.4, 1.9, q))) }
  })
  return (
    <group position={[-0.2, 0, 0]}>
      <group scale={1.35}><mesh geometry={geo} material={m} /><group ref={hlif}>{[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[Math.sin(i * 1.1) * 0.28, i * 0.19 - 0.45, Math.cos(i * 1.3) * 0.16]}><sphereGeometry args={[0.17, 22, 16]} /><Efn c={AMINO[i]} /></mesh>)}</group></group>
      <group ref={kl}><mesh><icosahedronGeometry args={[0.8, 5]} /><Efn c="#5ac8a0" /></mesh><Merki position={[0, 1.1, 0]} texti="Enteropeptíðasi" /></group>
      {skref === 2 && <Agnir n={18} litur="#e0884a" r={0.22} f={(i, t, o) => { const q = (slembi(i) + t * 0.12) % 1, a = slembi(i, 1) * 6.28; o.position.set(1.5 + q * 5 * Math.cos(a * 0.4), Math.sin(a) * q * 3.4, Math.cos(a) * q * 1.6); o.scale.setScalar(mjuk(0, 0.2, q) * (1 - mjuk(0.85, 1, q))) }} />}
      <Merki position={[-0.9, 2.7, 0]} texti={skref ? 'Trypsín, virkt' : 'Trypsínógen, óvirkt'} />{skref === 2 && <Merki position={[3, -2.6, 0]} texti="Önnur próteinmeltandi ensím" flokkur="daufur" />}
    </group>
  )
}
