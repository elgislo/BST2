import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi, useVigra } from '../svid/Leiksvid'

const NV = 520, NH = 220
/** Rautt blóðkorn: tvíhvolft í hvíld, kúla þegar það þenst, gaddað þegar það skreppur saman. */
function kornefni() {
  const e = new THREE.MeshPhysicalMaterial({ color: '#cf1f22', roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4, transparent: true, side: THREE.DoubleSide })
  const u = { uV: { value: 0 }, uT: { value: 0 } }
  e.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      uniform float uV,uT;
      vec3 lag(vec3 d){
        float r=length(d.xz);
        vec3 t=vec3(d.x,sign(d.y)*.5*sqrt(max(0.,1.-r*r))*(.21+2.*r*r-1.12*r*r*r*r),d.z)*2.9;
        vec3 p=mix(t,d*2.6,max(0.,uV));
        float g=0.;
        for(int i=0;i<34;i++){ float f=float(i)+.5; float y=1.-2.*f/34.; float a=f*2.39996; vec3 q=vec3(cos(a)*sqrt(1.-y*y),y,sin(a)*sqrt(1.-y*y)); g+=exp(-dot(d-q,d-q)*42.); }
        p=mix(p,d*(1.55+g*.62),max(0.,-uV));
        return p+d*.03*sin(uT*2.+d.x*4.);
      }`)
      .replace('#include <beginnormal_vertex>', `vec3 d0=normalize(position); vec3 h1=normalize(abs(d0.y)<.9?cross(d0,vec3(0.,1.,0.)):cross(d0,vec3(1.,0.,0.))); vec3 h2=cross(d0,h1);
        vec3 a0=lag(d0), a1=lag(normalize(d0+h1*.012)), a2=lag(normalize(d0+h2*.012));
        vec3 objectNormal=normalize(cross(a1-a0,a2-a0)); if(dot(objectNormal,d0)<0.) objectNormal=-objectNormal;`)
      .replace('#include <begin_vertex>', 'vec3 transformed=a0;')
  }
  return { e, u }
}

export default function Osmosa({ lausn }: { lausn: -1 | 0 | 1 }) {
  const { e: m, u } = useMemo(kornefni, [])
  const r = useRef<THREE.Group>(null), v = useRef<THREE.InstancedMesh>(null), hem = useRef<THREE.InstancedMesh>(null), t = useRef(0), sidan = useRef(0)
  const { o } = useVigra()
  const agn = useMemo(() => Array.from({ length: NV }, (_, i) => ({ d: new THREE.Vector3(slembi(i) - 0.5, slembi(i, 1) - 0.5, slembi(i, 2) - 0.5).normalize(), f: slembi(i, 3), inn: slembi(i, 4), h: 0.1 + slembi(i, 5) * 0.12 })), [])
  useEffect(() => { sidan.current = 0 }, [lausn])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    t.current += dt; sidan.current += dt
    u.uV.value += ((lausn === -1 ? 1 : lausn === 1 ? -1 : 0) - u.uV.value) * (1 - Math.exp(-dt * 0.9)); u.uT.value = t.current
    const sprung = lausn === -1 ? mjuk(5, 5.6, sidan.current) : 0
    m.opacity = 1 - sprung * 0.8; m.depthWrite = sprung < 0.3
    if (r.current) { r.current.rotation.set(0.75 + Math.sin(t.current * 0.4) * 0.12, t.current * 0.25, 0.15); r.current.scale.setScalar(1 + 0.12 * sprung) }
    o.rotation.set(0, 0, 0)
    // Hluti vatnsins sem fer inn: helmingur í jafnseltinni lausn, meirihluti í undirseltinni, minnihluti í yfirseltinni.
    const hl = lausn === -1 ? 0.88 : lausn === 1 ? 0.12 : 0.5
    if (v.current) {
      agn.forEach((a, i) => {
        a.f = (a.f + dt * a.h) % 1
        o.position.copy(a.d).multiplyScalar(1.1 + 4.6 * (a.inn < hl ? 1 - a.f : a.f)); o.scale.setScalar(0.075 * Math.min(1, a.f * 8, (1 - a.f) * 8) + 0.0001); o.updateMatrix(); v.current!.setMatrixAt(i, o.matrix)
      })
      v.current.instanceMatrix.needsUpdate = true
    }
    if (hem.current) {
      hem.current.visible = sprung > 0
      if (sprung > 0) {
        for (let i = 0; i < NH; i++) { const a = agn[i], k = Math.max(0, sidan.current - 5 - a.inn * 1.5); o.position.copy(a.d).multiplyScalar(1 + 4.5 * (1 - Math.exp(-k * 0.35))); o.scale.setScalar(k > 0 ? 0.1 : 0.0001); o.updateMatrix(); hem.current.setMatrixAt(i, o.matrix) }
        hem.current.instanceMatrix.needsUpdate = true
      }
    }
  })
  return (
    <>
      <group ref={r}><mesh material={m} frustumCulled={false}><icosahedronGeometry args={[1, 48]} /></mesh></group>
      <instancedMesh ref={v} args={[undefined, undefined, NV]} frustumCulled={false}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#49c6ff" emissive="#49c6ff" emissiveIntensity={0.35} /></instancedMesh>
      <instancedMesh ref={hem} args={[undefined, undefined, NH]} frustumCulled={false} visible={false}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#c4171b" /></instancedMesh>
    </>
  )
}
