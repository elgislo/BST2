import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { HFYLKI, HL, HUNDUR, KJALKI, hundafylki, stokk, type Hundastada } from './flotthund'
import { skornet } from './Flottalikami'
import { beinagrind, lidanet, mota } from './flottmot'

const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
const NOISE = `float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float hn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`
/** Feldurinn er nokkrar skeljar utan um líkamann. Hver skel sýnir aðeins hárin sem ná svo langt út. */
function feldur(skel: number, alls: number) {
  const h = skel / alls, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, envMapIntensity: 0.5 })
  m.customProgramCacheKey = () => 'hundafeldur'; m.userData.u = { uH: { value: h } }
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.userData.u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uH;varying vec3 vR;').replace('#include <begin_vertex>', `#include <begin_vertex>
vR=position;float sidd=.2+.42*smoothstep(-2.6,-3.6,position.z)+.3*smoothstep(1.6,3.,position.z)*(1.-smoothstep(3.4,4.,position.z))+.14*(1.-smoothstep(4.2,5.2,position.y));
sidd*=smoothstep(.2,1.6,position.y)*(1.-.94*smoothstep(4.3,4.9,position.z))*(1.-.7*smoothstep(8.6,9.4,position.y)*step(0.,position.z));
transformed+=(objectNormal+vec3(0.,-.42,-.34)*uH)*sidd*uH;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uH;varying vec3 vR;${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>
{float a=hn(vR*vec3(9.,5.5,6.)),b=hn(vR*vec3(17.,9.,12.)+3.);float har=a*.45+b*.55;if(uH>0.&&har<.22+uH*.62)discard;diffuseColor.rgb*=(.5+.62*uH)*(.72+.5*b);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.5,.42),smoothstep(.35,.7,hn(vR*1.1))*.35);}`)
  }
  return m
}
export interface Hundur { s: Hundastada; /** Skórinn er í kjaftinum. */ skor: boolean; /** 1 er illilegur, 0 er sakleysið uppmálað. */ reidi: number }
/** Hundurinn í heild. f skilar stöðunni í hverjum ramma. */
export function Hundur({ f }: { f: () => Hundur }) {
  const D = useMemo(() => {
    const g = mota(HUNDUR, [-2.6, -0.3, -6], [2.6, 11, 7], MJO ? 0.2 : 0.165, (x, y, z) => 0.035 * Math.sin(x * 5.2 + z * 2) * Math.sin(y * 4.4) * Math.sin(z * 4.7)), k = mota(KJALKI, [-0.9, 6.7, 3.6], [0.9, 8.2, 6.3], 0.13), b = beinagrind(HL), n = MJO ? 5 : 9
    const net: THREE.Mesh[] = Array.from({ length: n + 1 }, (_, i) => lidanet(g, feldur(i, n), b.sk)), kj = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })
    net.push(lidanet(k, kj, b.sk)); return { b, net, F: HFYLKI(), g, k }
  }, [])
  useEffect(() => () => { D.g.dispose(); D.k.dispose(); D.net.forEach((m) => (m.material as THREE.Material).dispose()) }, [D])
  const haus = useRef<THREE.Group>(null), kj = useRef<THREE.Group>(null), sko = useRef<THREE.Mesh>(null), bryn = useRef<(THREE.Mesh | null)[]>([]), tu = useRef<THREE.Group>(null), ref = useRef(f); ref.current = f
  useFrame(() => {
    const { s, skor, reidi } = ref.current(); hundafylki(s, D.F); D.b.stilla(D.F)
    haus.current?.matrix.copy(D.F[3]); kj.current?.matrix.copy(D.F[4]); tu.current?.matrix.copy(D.F[22]); if (tu.current) tu.current.visible = !skor; if (sko.current) sko.current.visible = skor; sko.current?.matrix.multiplyMatrices(D.F[3], M)
    bryn.current.forEach((b, i) => { const h = i ? 1 : -1; if (b) { b.rotation.z = h * (-0.42 + 1.02 * reidi); b.position.y = 0.38 - 0.1 * reidi } })
  })
  // Skórinn liggur þvert í kjaftinum og fylgir honum.
  const skog = useMemo(() => skornet(1), []), M = useMemo(() => new THREE.Matrix4().makeTranslation(0.3, 7.55, 5.9).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.15, 1.35, 0.35))).multiply(new THREE.Matrix4().makeTranslation(-0.95, 9.05, -0.3)), [])
  const tonn = (x: number, y: number, z: number, h: number, u: boolean, i: number) => <mesh key={i} position={[x, y, z]} rotation={[u ? Math.PI : 0, 0, 0]}><coneGeometry args={[0.085, h, 7]} /><meshStandardMaterial color="#fff8ea" roughness={0.3} /></mesh>
  return <group>
    {D.net.map((m, i) => <primitive key={i} object={m} />)}
    <group ref={haus} matrixAutoUpdate={false}>
      <mesh position={[0, 8.2, 6.28]} scale={[1, 0.78, 0.8]}><sphereGeometry args={[0.27, 24, 18]} /><meshPhysicalMaterial color="#15100f" roughness={0.25} clearcoat={1} /></mesh>
      {[-1, 1].map((h, i) => <group key={h} position={[h * 0.46, 8.62, 4.72]} rotation={[-0.12, h * 0.3, 0]}>
        <mesh scale={[1, 1.12, 0.62]}><sphereGeometry args={[0.31, 26, 20]} /><meshPhysicalMaterial color="#fffdf6" roughness={0.15} clearcoat={1} emissive="#fffdf6" emissiveIntensity={0.18} /></mesh>
        <mesh position={[-h * 0.05, 0, 0.15]} scale={[1, 1.12, 0.45]}><sphereGeometry args={[0.17, 22, 16]} /><meshPhysicalMaterial color="#120a08" roughness={0.1} clearcoat={1} /></mesh>
        <mesh position={[-h * 0.05 + 0.06, 0.09, 0.225]}><sphereGeometry args={[0.045, 10, 8]} /><meshBasicMaterial color="#fff" /></mesh>
        <mesh ref={(m) => { bryn.current[i] = m }} position={[0, 0.36, 0.06]} rotation={[0.2, 0, h * -0.42]} scale={[1, 0.36, 0.55]}><sphereGeometry args={[0.37, 20, 14]} /><meshStandardMaterial color="#6d3f1d" roughness={0.9} /></mesh></group>)}
      {[-0.26, -0.12, 0.12, 0.26].map((x, i) => tonn(x, 7.6, 5.95 - Math.abs(x) * 0.9, i === 0 || i === 3 ? 0.34 : 0.17, true, i))}{[-0.32, 0.32].flatMap((x, i) => [5.35, 5.05].map((z, j) => tonn(x, 7.58, z, 0.17, true, i * 2 + j + 9)))}
    </group>
    <group ref={kj} matrixAutoUpdate={false}>
      <mesh position={[0, 7.62, 5.05]} scale={[0.72, 0.16, 1.25]}><sphereGeometry args={[0.42, 20, 12]} /><meshStandardMaterial color="#7a2a34" roughness={0.5} /></mesh>
      {[-0.22, 0.22].map((x, i) => tonn(x, 7.82, 5.62, 0.28, false, i))}{[-0.08, 0.08].map((x, i) => tonn(x, 7.76, 5.72, 0.13, false, i))}
    </group>
    <mesh ref={sko} geometry={skog} matrixAutoUpdate={false}><meshPhysicalMaterial vertexColors roughness={0.6} clearcoat={0.3} envMapIntensity={0.4} /></mesh>
    <group ref={tu} matrixAutoUpdate={false}><Tunga /></group>
  </group>
}
/** Tungan lafir út um hliðina á kjaftinum. */
function Tunga() {
  const g = useMemo(() => { const c = new THREE.CatmullRomCurve3([[0, 7.68, 4.7], [0.06, 7.74, 5.5], [0.2, 7.55, 6.02], [0.32, 7.05, 6.2], [0.36, 6.55, 6.12]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), t = new THREE.TubeGeometry(c, 26, 0.24, 12); const p = t.attributes.position, q = new THREE.Vector3()
    for (let i = 0; i <= 26; i++) { c.getPoint(i / 26, q); const mj = 1 - Math.max(0, i - 22) / 4.6; for (let j = 0; j <= 12; j++) { const n = i * 13 + j; p.setXYZ(n, q.x + (p.getX(n) - q.x) * mj, q.y + (p.getY(n) - q.y) * mj * (i < 14 ? 0.4 : 0.75), q.z + (p.getZ(n) - q.z) * mj * (i < 14 ? 1 : 0.4)) } } t.computeVertexNormals(); return t }, [])
  return <mesh geometry={g}><meshPhysicalMaterial color="#f0697e" roughness={0.3} clearcoat={0.8} side={THREE.DoubleSide} /></mesh>
}
export const hlaupahundur = (u: number, k: number, t: number): Hundur => ({ s: stokk(u, k, t), skor: false, reidi: 1 })
