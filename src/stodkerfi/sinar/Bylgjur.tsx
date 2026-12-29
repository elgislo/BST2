import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { efni } from '../sameiginlegt/Eintok'
import { grindefni, sameina } from '../sameiginlegt/grindefni'

/** Lenging sinarinnar í prósentum. */
export const BY = { e: 0 }
/** Tognunin þar sem bylgjurnar eru horfnar og kraftur sem fall af lengingu (hlutfall). */
export const SLETT = 3
export const togkraftur = (e: number) => (e < SLETT ? (e * e) / (2 * SLETT) : SLETT / 2 + (e - SLETT))
// Snið hásinarinnar og vöðvabúksins fyrir ofan, mælt á líkaninu: hæð, miðja x og z, hálf breidd x og z.
const SNID: [number, number, number, number, number][] = [[-10.42, 0.55, 0.31, 0.11, 0.05], [-10.2, 0.565, 0.335, 0.09, 0.05], [-9.9, 0.585, 0.395, 0.08, 0.052], [-9.5, 0.615, 0.44, 0.1, 0.06], [-9.1, 0.65, 0.43, 0.17, 0.08], [-8.7, 0.68, 0.43, 0.25, 0.12], [-8.2, 0.69, 0.45, 0.37, 0.22], [-7.5, 0.71, 0.5, 0.44, 0.33], [-6.8, 0.74, 0.5, 0.4, 0.3], [-6.2, 0.78, 0.5, 0.3, 0.2]]
const Y0 = SNID[0][0], Y1 = SNID[SNID.length - 1][0], NT = 130, NS = 190, NH = 6
function snid(y: number) { let i = 0; while (i < SNID.length - 2 && SNID[i + 1][0] < y) i++; const a = SNID[i], b = SNID[i + 1], k = mjuk(a[0], b[0], y); return a.map((v, j) => v + (b[j] - v) * k) }
function threads() {
  const P: number[] = [], Nn: number[] = [], F: number[] = [], I: number[] = [], S = Array.from({ length: NS + 1 }, (_, j) => { const u = j / NS, y = Y0 + (Y1 - Y0) * (u < 0.7 ? u * 0.88 : 0.616 + (u - 0.7) * 1.28); return [y, ...snid(y).slice(1)] })
  for (let i = 0; i < NT; i++) {
    const r = Math.sqrt((i + 0.5) / NT), v = i * 2.39996, cx = Math.cos(v) * r, cz = Math.sin(v) * r, g = slembi(i, 1), b = P.length / 3
    for (let j = 0; j <= NS; j++) {
      const [y, x, z, rx, rz] = S[j], rr = Math.sqrt((rx * rz) / NT) * 1.12
      for (let h = 0; h < NH; h++) { const w = (h / NH) * 6.28318, c = Math.cos(w), s = Math.sin(w); P.push(x + cx * rx + c * rr, y, z + cz * rz + s * rr); Nn.push(c, 0, s); F.push(g, r) }
      if (j) for (let h = 0; h < NH; h++) { const a = b + (j - 1) * NH + h, a2 = b + (j - 1) * NH + ((h + 1) % NH); I.push(a, a + NH, a2, a2, a + NH, a2 + NH) }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('aG', new THREE.Float32BufferAttribute(F, 2)); g.setIndex(I); return g
}
function thradefni() {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, envMapIntensity: 0.4 }), u = { uE: { value: 0 }, uB: { value: 1 }, uT: { value: 0 } }
  m.userData.u = u; m.customProgramCacheKey = () => 'sinabylgjur'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aG;uniform float uE;uniform float uB;varying float vS;varying float vG;varying float vY;float bylgja(float y){return y*44.+aG.x*1.1+position.z*4.;}')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nfloat sk=smoothstep(-10.4,-10.15,position.y)*(1.-smoothstep(-8.9,-8.2,position.y))*uB*.013;objectNormal=normalize(objectNormal-vec3(0.,objectNormal.x*cos(bylgja(position.y))*44.*sk,0.));')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vS=1.-smoothstep(-8.75,-8.1,position.y+(aG.x-.5)*.5);vG=aG.x;vY=position.y;
transformed.x+=sin(bylgja(position.y))*sk;
float upp=clamp(position.y+10.3,0.,1.9)*uE*.01*1.6;transformed.y+=upp;
transformed.xz-=vec2(0.);`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vS;varying float vG;varying float vY;uniform float uE;uniform float uT;')
      .replace('#include <color_fragment>', `#include <color_fragment>
float spe=smoothstep(2.,6.,uE);vec3 kj=vec3(.36,.035,.03)*(.6+.8*vG)*(1.+.22*sin(vY*95.+vG*20.)),si=mix(vec3(.62,.52,.4),vec3(.95,.62,.22),spe*.8)*(.62+.6*vG);
diffuseColor.rgb=mix(kj,si,vS);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.6,.2)*vS*spe*(.1+.22*pow(.5+.5*sin(vY*7.+uT*6.),5.))+vec3(1.,.3,.15)*(1.-vS)*min(1.,uE*.4)*.08;`)
  }
  return m
}
export function Bylgjur() {
  const L = useLikanskra('./models/stod-leggur.glb').nodes as Record<string, THREE.Mesh>
  const D = useMemo(() => {
    const frumur: THREE.Matrix4[] = [], o = new THREE.Object3D()
    for (let i = 0; i < 34; i++) { const y = -10.1 + slembi(i, 3) * 1.45, [, x, z, rx, rz] = snid(y), v = 3.4 + slembi(i, 4) * 3.4, k = 1.03; o.position.set(x + Math.cos(v) * rx * k, y, z + Math.sin(v) * rz * k); o.rotation.set(0, -v, 0); o.scale.set(0.006, 0.034, 0.01); o.updateMatrix(); frumur.push(o.matrix.clone()) }
    const geo = new THREE.SphereGeometry(1, 10, 8), f = new THREE.InstancedMesh(geo, efni('#6a4fc0', { emissiveIntensity: 0.35 }), frumur.length); frumur.forEach((x, i) => f.setMatrixAt(i, x)); f.raycast = () => {}; f.frustumCulled = false
    return { t: threads(), m: thradefni(), f, bein: sameina(['skoflungur', 'dalkur', 'vala', 'fotur'].map((n) => L[n].geometry)), mb: grindefni({ litur: '#b39c74' }) }
  }, [L])
  const e = useRef(0), frumur = useRef<THREE.Group>(null)
  useFrame((s, dt) => {
    e.current += (BY.e - e.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 9)); const u = D.m.userData.u
    u.uE.value = e.current; u.uB.value = 1 - mjuk(0, SLETT, e.current); u.uT.value = s.clock.elapsedTime
    if (frumur.current) frumur.current.scale.y = 1 + e.current * 0.016
  })
  return <group scale={1.8} position={[-0.62 * 1.8, 9.1 * 1.8, -0.45 * 1.8]}>
    <mesh geometry={D.bein} material={D.mb} raycast={() => null} /><mesh geometry={D.t} material={D.m} raycast={() => null} frustumCulled={false} />
    <group position={[0, -10.3, 0]} ref={frumur}><group position={[0, 10.3, 0]}><primitive object={D.f} /></group></group>
    <Merki position={[0.98, -8.3, 0.3]} texti="Vöðvi" hlid={70} flokkur="lina" /><Merki position={[0.7, -9.5, 0.36]} texti="Sin" hlid={70} flokkur="lina" /><Merki position={[0.5, -10.62, 0.25]} texti="Hælbein" hlid={-80} flokkur="lina" />
  </group>
}
