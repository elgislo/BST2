import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../svid/Leiksvid'
import { GOLF } from './flottahlaup'

/** Stofan heima eftir flóttann. Sviðsmyndin er eins og í leikhúsi: borðið og stóllinn renna út og klósettið kemur inn á hjólum. */
export const BORD: [number, number, number] = [-3.7, -2.35, 3.3], SAETI = -5.95
const SUD = 'float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float sud(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}'
const LOK = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
const golfefni = () => new THREE.ShaderMaterial({ uniforms: { uH: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 q;void main(){vec4 w=modelMatrix*vec4(position,1.);q=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `uniform vec2 uH;varying vec2 q;${SUD}void main(){float b=q.x/2.3,k=floor(b),z=q.y/13.+h2(vec2(k,3.));float t=h2(vec2(k,floor(z))),n=sud(vec2(q.x*5.,q.y*.45+t*30.)),f=smoothstep(.0,.04,fract(b))*smoothstep(1.,.96,fract(b))*smoothstep(.0,.006,fract(z));
vec3 c=mix(vec3(.10,.045,.032),vec3(.23,.115,.062),n*.55+t*.45)*(.35+.65*f);float l=exp(-dot(q-vec2(-3.7,3.3),q-vec2(-3.7,3.3))*.009),m=exp(-dot(q,q)*.014);c*=.12+1.75*l+.6*m;
vec2 o=q-vec2(0.,1.2);c*=1.-.62*exp(-dot(o*vec2(.4,.26),o*vec2(.4,.26)));vec2 d=q-uH;c*=1.-.6*exp(-dot(d,d)*.07);vec2 e=q-vec2(-3.7,3.3);c*=1.-.5*exp(-dot(e,e)*.16);gl_FragColor=vec4(c,1.);${LOK}` })
const veggefni = () => new THREE.ShaderMaterial({ vertexShader: 'varying vec2 q;void main(){vec4 w=modelMatrix*vec4(position,1.);q=w.xy;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `varying vec2 q;${SUD}void main(){float y=q.y+9.62,p=smoothstep(4.2,4.35,y);vec3 v=mix(vec3(.055,.03,.05),vec3(.075,.042,.066),step(.5,fract(q.x*.42)));v+=.006*sud(q*9.);vec3 b=vec3(.10,.062,.07)*(.55+.45*smoothstep(.0,.05,fract(q.x*.24))*smoothstep(1.,.95,fract(q.x*.24)));vec3 c=mix(b,v,p);c=mix(c,vec3(.15,.095,.1),smoothstep(4.05,4.15,y)*smoothstep(4.62,4.5,y)+smoothstep(.95,.85,y));
float l=exp(-dot(q-vec2(-3.7,2.),q-vec2(-3.7,2.))*.0085);c*=.35+2.3*l;gl_FragColor=vec4(c,1.);${LOK}` })
const gluggaefni = () => new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform float uT;varying vec2 u;${SUD}void main(){vec3 c=mix(vec3(.05,.03,.09),vec3(.008,.01,.04),u.y);vec2 g=u*vec2(26.,30.),i=floor(g);float s=h2(i);c+=step(.93,s)*smoothstep(.22,0.,length(fract(g)-.5))*(.4+.4*sin(uT*2.+s*50.));for(int k=0;k<2;k++){float q=float(k),b=.42+.16*q+.09*sin(u.x*4.+uT*.3+q*2.);float t=u.y-b;c+=mix(vec3(.05,.5,.26),vec3(.25,.08,.42),q)*smoothstep(-.02,.03,t)*exp(-max(t,0.)*7.)*(.4+.6*sud(vec2(u.x*22.+uT*.4,uT*.3+q*9.)));}
float f=.17+.12*sud(vec2(u.x*5.,3.))+.03*sud(vec2(u.x*22.,3.));c=mix(vec3(.02,.016,.035),c,smoothstep(f-.006,f+.006,u.y));gl_FragColor=vec4(c,1.);${LOK}` })
const E = ({ c, r = 0.6, k = 0.2 }: { c: string; r?: number; k?: number }) => <meshPhysicalMaterial color={c} roughness={r} clearcoat={k} envMapIntensity={0.35} side={THREE.DoubleSide} />
const VID = '#6d3b22', VIDD = '#4a2615', HVITT = '#e8e2d8'
const snuid = (p: [number, number][], n = 56) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n)

export interface Stofa { /** 0 borðstofan, 1 klósettið. */ bad: number; /** Hvað er eftir af matnum á diskinum, 0–1. */ matur: number; hundur: { x: number; z: number }; hrist: number }
export function Sefstofa({ g }: { g: RefObject<Stofa> }) {
  const D = useMemo(() => ({ go: golfefni(), ve: veggefni(), gl: gluggaefni(), diskur: snuid([[0, 0], [0.85, 0], [1.05, 0.1], [1.5, 0.26], [1.53, 0.31], [1.02, 0.2], [0.8, 0.1], [0, 0.09]]), skal: snuid([[0.9, 0], [1.02, 0.25], [0.62, 0.9], [0.62, 1.7], [1.15, 2.35], [1.5, 3.1], [1.55, 3.4], [1.3, 3.44], [1.12, 3], [0.75, 2.2], [0, 1.9]]), seta: new THREE.TorusGeometry(1.32, 0.24, 14, 60), skermur: snuid([[0.14, 1.5], [0.3, 1.45], [1.1, 0.5], [1.5, 0], [1.44, 0], [1.05, 0.48], [0.2, 1.38]]) }), [])
  useEffect(() => () => { for (const x of Object.values(D)) x.dispose() }, [D])
  const bord = useRef<THREE.Group>(null), stoll = useRef<THREE.Group>(null), kl = useRef<THREE.Group>(null), matur = useRef<(THREE.Object3D | null)[]>([]), t = useRef(0), ljos = useRef<THREE.PointLight>(null)
  useFrame((_, dt) => {
    const q = g.current!; t.current += dt; D.gl.uniforms.uT.value = t.current; (D.go.uniforms.uH.value as THREE.Vector2).set(q.hundur.x, q.hundur.z)
    const u = q.bad, inn = mjuk(0.28, 0.86, u), hopp = u > 0.86 && u < 1 ? 0.18 * Math.sin(((u - 0.86) / 0.14) * Math.PI) : 0
    bord.current?.position.set(BORD[0] - 15 * mjuk(0, 0.6, u), GOLF + q.hrist * 0.05 * Math.sin(t.current * 43), BORD[2]); if (bord.current) bord.current.rotation.z = 0.06 * Math.sin(mjuk(0, 0.6, u) * Math.PI)
    stoll.current?.position.set(-16 * mjuk(0.05, 0.62, u) ** 1.3, GOLF, 0); kl.current?.position.set(18 * (1 - inn), GOLF + hopp, 0.15); if (kl.current) kl.current.visible = u > 0.01; if (stoll.current) stoll.current.visible = u < 0.99; if (bord.current) bord.current.visible = u < 0.99
    matur.current.forEach((m, i) => { if (m) m.visible = q.matur * 9 > i + 0.05 })
  })
  const M = (i: number) => (m: THREE.Object3D | null) => { matur.current[i] = m }, by = BORD[1] - GOLF
  return <>
    <mesh material={D.go} position={[0, GOLF, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-10} raycast={() => null}><planeGeometry args={[120, 90]} /></mesh>
    <mesh material={D.ve} position={[0, 10, -17]} renderOrder={-11} raycast={() => null}><planeGeometry args={[130, 44]} /></mesh>
    <group position={[9.5, 2.4, -16.8]}><mesh material={D.gl}><planeGeometry args={[7.6, 8.4]} /></mesh>{[[0, 4.3, 8.4, 0.5], [0, -4.3, 9, 0.6], [-3.95, 0, 0.5, 9], [3.95, 0, 0.5, 9], [0, 0, 0.22, 8.4], [0, 0.6, 7.6, 0.22]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0.15]}><boxGeometry args={[w, h, 0.35]} /><E c="#8d8078" /></mesh>)}</group>
    <group position={[-13, 3.2, -16.8]}><mesh><boxGeometry args={[4.6, 3.6, 0.3]} /><E c={VID} /></mesh><mesh position={[0, 0, 0.18]}><planeGeometry args={[4, 3]} /><meshBasicMaterial color="#2a3a58" /></mesh><mesh position={[-0.5, -0.55, 0.2]}><circleGeometry args={[1.5, 3, Math.PI / 2]} /><meshBasicMaterial color="#5d6f8c" /></mesh><mesh position={[0.9, -0.8, 0.21]}><circleGeometry args={[1.1, 3, Math.PI / 2]} /><meshBasicMaterial color="#7d8ba0" /></mesh></group>
    {/* Lampinn yfir borðinu. */}
    <group position={[BORD[0], 5.6, BORD[2]]}><mesh geometry={D.skermur}><meshStandardMaterial color="#c8502e" emissive="#c8502e" emissiveIntensity={0.35} roughness={0.7} side={THREE.DoubleSide} /></mesh><mesh position={[0, 0.35, 0]}><sphereGeometry args={[0.42, 20, 16]} /><meshBasicMaterial color="#ffe2a8" toneMapped={false} /></mesh><mesh position={[0, 6.5, 0]}><cylinderGeometry args={[0.05, 0.05, 10, 8]} /><E c="#1c1216" /></mesh></group>
    <pointLight ref={ljos} position={[BORD[0], 4.9, BORD[2]]} intensity={90} color="#ffc98a" decay={2} distance={26} />
    <group ref={bord}>
      <mesh position={[0, by - 0.16, 0]}><cylinderGeometry args={[2.45, 2.35, 0.3, 64]} /><E c={VID} r={0.4} k={0.6} /></mesh><mesh position={[0, by / 2 - 0.2, 0]}><cylinderGeometry args={[0.24, 0.32, by - 0.4, 20]} /><E c={VIDD} /></mesh><mesh position={[0, 0.14, 0]}><cylinderGeometry args={[1.1, 1.4, 0.28, 40]} /><E c={VIDD} /></mesh>
      <group position={[0, by, 0]}>
        <mesh geometry={D.diskur}><E c={HVITT} r={0.25} k={0.9} /></mesh>
        {/* Pylsur, kartöflur og baunir. */}
        {([[-0.35, 0.3, 0.1, 0.3], [0.1, 0.32, 0.42, 0.1]] as const).map(([x, y, z, r], i) => <mesh key={i} ref={M(i * 4)} position={[x, y, z]} rotation={[Math.PI / 2, 0, r + 1.2]}><capsuleGeometry args={[0.2, 0.85, 8, 18]} /><E c="#b8492a" r={0.35} k={0.7} /></mesh>)}
        {([[0.55, 0.32, -0.3, 1], [0.15, 0.33, -0.55, 2], [0.72, 0.3, 0.2, 5]] as const).map(([x, y, z, k]) => <mesh key={k} ref={M(k)} position={[x, y, z]} scale={[1.25, 0.85, 1]}><sphereGeometry args={[0.25, 18, 14]} /><E c="#e8c46a" /></mesh>)}
        {([[-0.5, 0.22, -0.5, 3], [-0.75, 0.22, -0.2, 6], [-0.3, 0.22, -0.75, 7]] as const).map(([x, y, z, k]) => <group key={k} ref={M(k)} position={[x, y, z]}>{[[0, 0], [0.17, 0.05], [0.05, 0.18], [-0.13, 0.1]].map(([a, b], j) => <mesh key={j} position={[a, 0, b]}><sphereGeometry args={[0.1, 12, 10]} /><E c="#6fae3c" /></mesh>)}</group>)}
        <mesh position={[-1.55, 0.62, 0.7]}><cylinderGeometry args={[0.36, 0.3, 1.2, 28, 1, true]} /><meshPhysicalMaterial color="#cfe6ff" transparent opacity={0.28} roughness={0.05} side={THREE.DoubleSide} /></mesh><mesh position={[-1.55, 0.42, 0.7]}><cylinderGeometry args={[0.32, 0.29, 0.75, 28]} /><meshPhysicalMaterial color="#9fd0ff" transparent opacity={0.4} roughness={0.05} /></mesh>
      </group>
    </group>
    <group ref={stoll}>
      <mesh position={[0, SAETI - GOLF - 0.2, 0.3]}><boxGeometry args={[3.6, 0.36, 3.5]} /><E c={VID} /></mesh>{[[-1.55, -1.2], [1.55, -1.2], [-1.55, 1.8], [1.55, 1.8]].map(([x, z], i) => <mesh key={i} position={[x, (SAETI - GOLF) / 2 - 0.2, z]}><cylinderGeometry args={[0.16, 0.13, SAETI - GOLF - 0.4, 14]} /><E c={VIDD} /></mesh>)}
      {[-1.55, 1.55].map((x) => <mesh key={x} position={[x, 6, -1.55]} rotation={[-0.1, 0, 0]}><cylinderGeometry args={[0.14, 0.17, 5.4, 14]} /><E c={VIDD} /></mesh>)}{[5.4, 6.9, 8.3].map((y, i) => <mesh key={y} position={[0, y, -1.5 - i * 0.14]}><boxGeometry args={[3.1, 0.62, 0.16]} /><E c={VID} /></mesh>)}
    </group>
    <group ref={kl} visible={false}>
      <group scale={[1.15, 1, 1.25]}><mesh geometry={D.skal}><E c="#7f868e" r={0.18} k={1} /></mesh><mesh geometry={D.seta} position={[0, 3.52, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.6]}><E c="#8d8b84" r={0.3} k={0.8} /></mesh></group>
      <mesh position={[0, 5, -2.75]}><boxGeometry args={[3.5, 3.4, 1.2]} /><E c="#7f868e" r={0.18} k={1} /></mesh><mesh position={[0, 6.78, -2.75]}><boxGeometry args={[3.7, 0.24, 1.4]} /><E c="#8d8b84" r={0.2} k={1} /></mesh><mesh position={[0.9, 6.95, -2.75]}><cylinderGeometry args={[0.22, 0.22, 0.16, 20]} /><E c="#b9c0c8" r={0.2} k={1} /></mesh>
      <group position={[3.6, 5.2, 0.4]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.62, 0.62, 1.05, 32]} /><E c="#94908a" r={0.95} k={0} /></mesh><mesh position={[0.6, -0.75, 0]}><boxGeometry args={[0.05, 1.6, 1]} /><E c="#94908a" r={0.95} k={0} /></mesh><mesh position={[0, -2.6, 0]}><cylinderGeometry args={[0.09, 0.09, 5.2, 12]} /><E c="#b9c0c8" r={0.2} k={1} /></mesh><mesh position={[0, -5.1, 0]}><cylinderGeometry args={[0.8, 0.9, 0.18, 28]} /><E c="#b9c0c8" r={0.2} k={1} /></mesh></group>
    </group>
  </>
}
