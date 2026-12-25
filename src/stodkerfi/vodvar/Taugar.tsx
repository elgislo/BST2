import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { VO } from './Likami'
import { faera } from './likan'
import type { Grein } from './leidir'

const NS = 64, NH = 7
const ferill = new THREE.CatmullRomCurve3([], false, 'centripetal'), P = new THREE.Vector3(), T = new THREE.Vector3(), Nn = new THREE.Vector3(), B = new THREE.Vector3(), upp = new THREE.Vector3(0.3, 0.1, 1).normalize()
function Ein({ g, slitin }: { g: Grein; slitin: boolean }) {
  const D = useMemo(() => {
    const geo = new THREE.BufferGeometry(), n = (NS + 1) * NH, I: number[] = [], u = new Float32Array(n)
    for (let i = 0; i <= NS; i++) for (let j = 0; j < NH; j++) { u[i * NH + j] = i / NS; if (i < NS) { const a = i * NH + j, b = i * NH + ((j + 1) % NH); I.push(a, b, a + NH, b, b + NH, a + NH) } }
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('aU', new THREE.BufferAttribute(u, 1)); geo.setIndex(I)
    const uT = { value: 0 }, uK = { value: 0 }, uS = { value: g.sk }
    // Taugin er teiknuð tvisvar: þar sem hún sést og dauft í gegnum það sem hylur hana.
    const efni = (skin: boolean) => new THREE.ShaderMaterial({
      transparent: true, depthTest: !skin, depthWrite: false, uniforms: { uT, uK, uS, uA: { value: skin ? 0.3 : 1 } },
      vertexShader: 'attribute float aU;varying float vU;varying vec3 vN;varying vec3 vV;void main(){vU=aU;vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying float vU;varying vec3 vN;varying vec3 vV;uniform float uT,uK,uS,uA;void main(){
float d=max(0.,dot(normalize(vN),vV)),dautt=uK*(uS<=0.?1.:step(uS,vU));if(uS>0.&&uK>.5&&abs(vU-uS)<.008)discard;
float bod=pow(.5+.5*sin(vU*26.-uT*7.),14.)*(1.-dautt)*(uS>0.?1.:1.-uK);
vec3 c=mix(vec3(.8,.56,.12),vec3(.2,.17,.16),dautt)*(.3+.7*d)+vec3(1.,.86,.45)*bod*1.5;
float sar=uS>0.?uK*(1.-smoothstep(.008,.035,abs(vU-uS))):0.;c=mix(c,vec3(1.,.2,.12)*(1.2+.5*sin(uT*6.)),sar);
gl_FragColor=vec4(c,uA*(1.-.45*dautt));}`,
    })
    const a = new THREE.Mesh(geo, efni(true)), b = new THREE.Mesh(geo, efni(false)); for (const m of [a, b]) { m.frustumCulled = false; m.raycast = () => {} } a.renderOrder = 6; b.renderOrder = 7
    ferill.points = []; return { a, b, geo, uT, uK, pt: g.p.map(() => new THREE.Vector3()) }
  }, [g])
  useFrame((s) => {
    D.uT.value = s.clock.elapsedTime; D.uK.value += ((slitin ? 1 : 0) - D.uK.value) * 0.2
    g.p.forEach(([l, x, y, z], i) => faera(VO.F, 0, l, [x, y, z], D.pt[i])); ferill.points = D.pt
    const pos = D.geo.attributes.position.array as Float32Array, nor = D.geo.attributes.normal.array as Float32Array, r = 0.052 * (g.mjo ?? 1)
    for (let i = 0; i <= NS; i++) {
      ferill.getPoint(i / NS, P); ferill.getTangent(i / NS, T); Nn.crossVectors(T, upp).normalize(); B.crossVectors(T, Nn)
      for (let j = 0; j < NH; j++) { const v = (j / NH) * Math.PI * 2, c = Math.cos(v), e = Math.sin(v), o = (i * NH + j) * 3; for (let k = 0; k < 3; k++) { const q = Nn.getComponent(k) * c + B.getComponent(k) * e; nor[o + k] = q; pos[o + k] = P.getComponent(k) + q * r } }
    }
    D.geo.attributes.position.needsUpdate = true; D.geo.attributes.normal.needsUpdate = true
  })
  return <><primitive object={D.a} /><primitive object={D.b} /></>
}
export function Taugaleid({ greinar, slitin }: { greinar: Grein[]; slitin: boolean }) { return <>{greinar.map((g, i) => <Ein key={i} g={g} slitin={slitin} />)}</> }
