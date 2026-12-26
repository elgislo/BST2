import { useMemo } from 'react'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'

/** Sameiginleg staða leiksins. Senan skrifar og les í hverjum ramma, React sér hana ekki. */
export const SV = {
  /** Hraði alls sem manneskjan gerir. 1 er venjulegt. */ r: 1, mark: 1,
  /** Tími manneskjunnar, sem fylgir hraðanum, og tími umheimsins, sem gerir það ekki. */ T: 0, W: 0,
  /** Verkun hormónsins og það sem bíður. */ X: 1, bid: 0.2, kuldi: 0,
  /** Sofnuð eða útbrunnin, 0 til 1. */ sofin: 0, orproem: 0, kreist: 0, staerd: 1, fordi: 1, tsh: 1, jod: 1,
  /** Skvett úr saltbauknum, 1 niður í 0. */ skvetta: 0,
}
export const ekki = () => null
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k
export const klemma = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
/** Slaki í átt að marki sem er óháður rammatíðni. */
export const slaki = (hradi: number, dt: number) => 1 - Math.exp(-hradi * dt)

export function useNet(skra: string) {
  const { scene } = useLikanskra(`./models/${skra}.glb`)
  return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) u[m.name || m.parent!.name] = m.geometry }); return u }, [scene])
}
export const mattur = (c: string, r = 0.6, ljos = 0) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 0.3, clearcoatRoughness: 0.5, envMapIntensity: 0.55, emissive: c, emissiveIntensity: ljos })

export interface Beygja { a: { value: number } }
const BEYGT = (y0: number) => `uniform float beyg;vec3 bg(vec3 p,bool st){float w=smoothstep(${(y0 + 0.13).toFixed(3)},${(y0 - 0.13).toFixed(3)},st?p.y:-9.);float a=beyg*w,c=cos(a),s=sin(a);vec2 q=p.yz-vec2(${y0.toFixed(3)},0.);return vec3(p.x,vec2(c*q.x-s*q.y,s*q.x+c*q.y)+vec2(${y0.toFixed(3)},0.));}
vec3 bgn(vec3 n,float y){float a=beyg*smoothstep(${(y0 + 0.13).toFixed(3)},${(y0 - 0.13).toFixed(3)},y),c=cos(a),s=sin(a);return vec3(n.x,c*n.y-s*n.z,s*n.y+c*n.z);}`
/** Punktur p á útlim með lið í y0, beygður um horn a. */
export function beygja(p: THREE.Vector3, y0: number, a: number) {
  const w = a * (1 - THREE.MathUtils.smoothstep(p.y, y0 - 0.13, y0 + 0.13)), c = Math.cos(w), s = Math.sin(w), y = p.y - y0, z = p.z
  return p.set(p.x, c * y - s * z + y0, s * y + c * z)
}
/** Glært hlaup sem líffæri og frumur sjást í gegnum. Liturinn fylgir hitanum. */
export function hlaup(litur: string, { gegn = 0.2, beyg, y0 = 0 }: { gegn?: number; beyg?: { value: number }; y0?: number } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { c: { value: new THREE.Color(litur) }, h: { value: new THREE.Color('#ff5a2a') }, k: { value: new THREE.Color('#5aa8ff') }, hiti: HITI, g: { value: gegn }, beyg: beyg ?? { value: 0 } },
    vertexShader: `varying vec3 n,v;${BEYGT(y0)}void main(){vec3 q=${beyg ? 'bg(position,true)' : 'position'},m=${beyg ? 'bgn(normal,position.y)' : 'normal'};vec4 p=modelViewMatrix*vec4(q,1.);n=normalize(normalMatrix*m);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform vec3 c,h,k;uniform float hiti,g;varying vec3 n,v;void main(){vec3 N=normalize(n);float f=pow(1.-abs(dot(N,normalize(v))),1.7);vec3 l=mix(c,hiti>0.?h:k,min(.8,abs(hiti)*.75));
      float sp=pow(max(0.,dot(N,normalize(vec3(.35,.75,.6)))),36.)*.75,ds=.55+.45*max(0.,dot(N,normalize(vec3(.3,.8,.5))));
      gl_FragColor=vec4(l*(ds+f*.5)+sp,clamp(g+f*.62+sp*.6,0.,1.));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
  })
}
/** Hitinn í húðinni, -1 kalt til 1 heitt. Sameiginlegur öllu hlaupi. */
export const HITI = { value: 0 }

const x1 = new THREE.Vector3(), d1 = new THREE.Vector3(), z1 = new THREE.Vector3(), e1 = new THREE.Vector3(), z0 = new THREE.Vector3(), M1 = new THREE.Matrix4(), M0 = new THREE.Matrix4(), EX = new THREE.Vector3(1, 0, 0)
/** Finnur hornin svo endi útlims lendi í marki. fram: 1 þegar neðri hlutinn beygist fram (handleggur), -1 aftur (fótur). stong er áttin sem liðurinn vísar í. Skilar horni liðarins. */
export function lidamot(o: THREE.Object3D, mark: THREE.Vector3, stong: THREE.Vector3, a: number, b: number, fram: 1 | -1) {
  d1.copy(mark).sub(o.position); const l = Math.min(d1.length(), (a + b) * 0.998), c = klemma((l * l - a * a - b * b) / (2 * a * b), -1), be = Math.acos(c); d1.normalize()
  x1.crossVectors(d1, stong).multiplyScalar(fram).normalize(); z1.crossVectors(x1, d1)
  e1.set(0, -a - b * Math.cos(be), fram * b * Math.sin(be)).normalize(); z0.crossVectors(EX, e1)
  M1.makeBasis(x1, d1, z1); M0.makeBasis(EX, e1, z0).transpose(); M1.multiply(M0); o.quaternion.setFromRotationMatrix(M1)
  return -fram * be
}
