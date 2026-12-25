import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** sk: hve skýjaður augasteinninn er. kl: hve mörg prótein eru klumpuð. ny: gerviaugasteinn. */
const STIG = [
  { sk: 0, kl: 0, ny: 0, merki: 'Tær augasteinn', prot: 'Próteinin liggja þétt og jafnt' },
  { sk: 0.25, kl: 0.18, ny: 0, merki: 'Nærri tær', prot: 'Sum próteinin skemmast' },
  { sk: 0.5, kl: 0.5, ny: 0, merki: 'Ský myndast', prot: 'Próteinin loða saman' },
  { sk: 0.72, kl: 0.78, ny: 0, merki: 'Ljósið dreifist', prot: 'Stórir klumpar' },
  { sk: 1, kl: 1, ny: 0, merki: 'Þétt ský', prot: 'Stórir klumpar' },
  { sk: 0, kl: 0, ny: 1, merki: 'Gerviaugasteinn', prot: 'Gamli augasteinninn er farinn' },
]
const R = 2.3, LIM = 1.88, LX = 1.02, hr = (r: number, x: number, c = 0) => Math.sqrt(Math.max(0, r * r - (x - c) * (x - c)))
const SUD = `float h(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}`
/** Augasteinninn: glær með mjúkum gljáa, svo ský sem byrjar í kjarnanum og breiðist út. */
const LINSA = {
  v: 'varying vec3 o,na,va;void main(){o=position;vec4 m=modelViewMatrix*vec4(position,1.);na=normalize(normalMatrix*normal);va=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
  f: `varying vec3 o,na,va;uniform float k,t,ny;${SUD}
void main(){vec3 nn=normalize(na),vv=normalize(va);float f=clamp(1.-abs(dot(nn,vv)),0.,1.),d=length(o.yz),s=.6*n3(o*vec3(2.2,3.4,3.4)+3.)+.3*n3(o*7.+9.)+.1*n3(o*15.),u=(1.-smoothstep(1.7*k-.5,1.7*k,d*.8+s*.55))*smoothstep(0.,.1,k);
vec3 sky=mix(vec3(.72,.7,.62),vec3(.66,.42,.14),clamp(k*1.1-d*.55,0.,1.))*(.62+.55*s);float l=.55+.45*max(0.,dot(nn,normalize(vec3(.4,.7,.6)))),g=pow(clamp(dot(reflect(-vv,nn),normalize(vec3(.35,.6,.72))),.001,1.),40.);
vec3 c=mix(vec3(.3,.52,.62),sky,u)*l+g*.5;gl_FragColor=vec4(clamp(c,0.,1.),min(.97,.3+.55*f*f+.95*u+g*.4)*(1.-.88*ny));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }
/** Það sem augað sér. Myndin dofnar, gulnar og ljósið frá sólinni dreifist. */
const SYN = {
  v: 'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  f: `varying vec2 q;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 mynd(vec2 q){vec3 c=mix(vec3(.4,.62,.8),vec3(.13,.32,.66),smoothstep(-.2,1.,q.y));c=mix(c,vec3(.95,.85,.5),smoothstep(.17,.14,length(q-vec2(.38,.5))));float f1=.12+.34*n(vec2(q.x*2.2+3.,1.))-.1;c=mix(c,vec3(.24,.32,.48),step(q.y,f1));float f2=-.12+.16*n(vec2(q.x*3.+9.,4.));c=mix(c,vec3(.14,.4,.2),step(q.y,f2));float v=abs(q.x-.12*(q.y+.2))-(.05+.32*max(0.,-.1-q.y));c=mix(c,vec3(.7,.6,.42),step(q.y,-.1)*step(v,0.));
c=mix(c,vec3(.78,.74,.66),step(abs(q.x+.36),.15)*step(abs(q.y+.05),.12));c=mix(c,vec3(.12,.16,.24),step(abs(q.x+.43),.035)*step(abs(q.y+.03),.04));c=mix(c,vec3(.12,.16,.24),step(abs(q.x+.29),.035)*step(abs(q.y+.03),.04));c=mix(c,vec3(.62,.15,.12),step(abs(q.x+.36),.2*(1.-(q.y-.07)/.16))*step(.07,q.y)*step(q.y,.23));return c;}
void main(){vec3 c=vec3(0.);for(int i=0;i<28;i++){float r=sqrt((float(i)+.5)/28.),a=float(i)*2.39996;c+=mynd(q+vec2(cos(a),sin(a))*r*.115*k);}c/=28.;c=mix(c,vec3(.42,.37,.27),.42*k);c*=mix(vec3(1.),vec3(.98,.84,.55),k);c+=vec3(.6,.5,.28)*k*(.75*exp(-3.2*length(q-vec2(.38,.5)))+.06);c*=1.-.25*smoothstep(.7,1.,length(q));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }
/** Kristallín í einum linsuþræði: jöfn röðun eða klumpar. */
const NP = 130, REITIR = (() => { const u: [number, number][] = []; for (let j = -6; j <= 6; j++) for (let i = -7; i <= 7; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * 0.158, y = j * 0.137; if (Math.hypot(x, y) < 0.93) u.push([x, y]) } return u })()
const MIDJUR: P3[] = [[-0.42, 0.38, 0], [0.4, 0.46, 0], [0.02, -0.12, 0], [-0.55, -0.4, 0], [0.5, -0.38, 0]], KULA = gull(26), SKOT = new THREE.Vector3(-R + 0.29, 0, 0.04)
export function Linsan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), SK = useMjukt(a.sk, 0.7), KL = useMjukt(a.kl, 0.6), NY = useMjukt(a.ny, 1.2), gervi = useRef<THREE.Group>(null), blettur = useRef<THREE.Mesh>(null), p0 = useMemo(() => new THREE.Vector3(), []), p1 = useMemo(() => new THREE.Vector3(), [])
  const hvita = useVef({ a: '#d8cfc2', b: '#a89a8e', tid: 3, hryf: 0.01, gljai: 0.45, tvihlida: true }), aeda = useVef({ a: '#a8402e', b: '#5e1c1a', tid: 6, hryf: 0.03, tvihlida: true }), sjonh = useVef({ a: '#d88a5c', b: '#a85a3c', tid: 5, hryf: 0.012, gljai: 0.5, tvihlida: true }), iris = useVef({ a: '#3f8c9c', b: '#184858', tid: 9, hryf: 0.05, gljai: 0.5, tvihlida: true }), bra = useVef({ a: '#b8584a', b: '#702a28', tid: 7, hryf: 0.06, gljai: 0.4, tvihlida: true }), taug = useVef({ a: '#d8b878', b: '#a07c48', tid: 5, hryf: 0.02, tvihlida: true })
  const e = useMemo(() => ({ glaera: new THREE.MeshPhysicalMaterial({ color: '#a8ccdc', transparent: true, opacity: 0.32, roughness: 0.38, clearcoat: 0.25, clearcoatRoughness: 0.45, specularIntensity: 0.6, side: THREE.DoubleSide, depthWrite: false }), hlaup: new THREE.MeshPhysicalMaterial({ color: '#7fa8c8', transparent: true, opacity: 0.07, roughness: 0.9, depthWrite: false }), gervi: new THREE.MeshPhysicalMaterial({ color: '#8fd0e8', transparent: true, opacity: 0.55, roughness: 0.32, clearcoat: 0.3, clearcoatRoughness: 0.4, depthWrite: false }), armur: new THREE.MeshPhysicalMaterial({ color: '#5aa8d8', emissive: '#1c5a88', emissiveIntensity: 0.4, roughness: 0.3 }), linsa: new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, t: { value: 0 }, ny: { value: 0 } }, vertexShader: LINSA.v, fragmentShader: LINSA.f, transparent: true, depthWrite: false }), syn: new THREE.ShaderMaterial({ uniforms: { k: { value: 0 } }, vertexShader: SYN.v, fragmentShader: SYN.f }) }), [])
  const heilt = useMemo(() => new THREE.Color('#3f9cae'), []), skemmt = useMemo(() => new THREE.Color('#c88a34'), [])
  useFrame(() => { e.linsa.uniforms.k.value = SK.current; e.linsa.uniforms.ny.value = NY.current; e.syn.uniforms.k.value = SK.current; if (gervi.current) { gervi.current.visible = NY.current > 0.04; const q = lerp(0.4, 1, NY.current); gervi.current.scale.set(1, q, q) } blettur.current?.scale.setScalar(lerp(1, 0.25, SK.current)) })
  const klumpur = (i: number) => mjuk(slembi(i, 1) - 0.05, slembi(i, 1) + 0.1, KL.current * 1.12)
  const kringla = sima ? 1.35 : 1.05
  return <group position={sima ? [0.1, 1.55, 0] : [0.7, 0.35, 0]} scale={sima ? 0.5 : 0.92}>
    <group position={[-0.75, 0, 0]} rotation={[0.08, -0.14, 0]}>
      <Lag x0={-R} x1={LIM} n={170} inn={(u) => hr(R - 0.1, lerp(-R, LIM, u))} ut={(u) => hr(R, lerp(-R, LIM, u))} efni={hvita} lykill={() => 1} />
      <Lag x0={-R + 0.1} x1={1.25} n={150} inn={(u) => hr(R - 0.17, lerp(-R + 0.1, 1.25, u))} ut={(u) => hr(R - 0.1, lerp(-R + 0.1, 1.25, u))} efni={aeda} lykill={() => 1} />
      <Lag x0={-R + 0.17} x1={0.75} n={150} inn={(u) => hr(R - 0.26, lerp(-R + 0.17, 0.75, u))} ut={(u) => hr(R - 0.17, lerp(-R + 0.17, 0.75, u))} efni={sjonh} lykill={() => 1} />
      <Lag x0={LIM - 0.02} x1={2.62} n={90} inn={(u) => hr(1.38, lerp(LIM, 2.62, u), 1.13)} ut={(u) => hr(1.5, lerp(LIM, 2.62, u), 1.13)} efni={e.glaera} lykill={() => 1} />
      <Lag x0={0.75} x1={1.55} n={40} inn={(u) => lerp(1.95, 1.12, Math.sin(u * 2.6))} ut={(u) => hr(R - 0.12, lerp(0.75, 1.55, u))} efni={bra} lykill={() => 1} />
      <Lag x0={1.52} x1={1.62} n={6} inn={() => 0.64} ut={() => 1.52} efni={iris} lykill={() => 1} />
      <group position={[0, -0.55, 0]} rotation={[0, 0, 0.14]}><Lag x0={-R - 1.25} x1={-R + 0.12} n={24} inn={() => 0.02} ut={(u) => lerp(0.3, 0.4, Math.sin(u * 1.57))} efni={taug} lykill={() => 1} /></group>
      <mesh scale={[0.56, 1.02, 0.98]} position={[LX, 0, 0.12]} material={e.linsa} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh>
      <group ref={gervi} position={[LX, 0, 0]}><mesh scale={[0.17, 0.68, 0.68]} material={e.gervi} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>{[0, Math.PI].map((w) => <mesh key={w} position={[0, 0, 0]} rotation={[w, Math.PI / 2, 0]} material={e.armur} raycast={() => null}><tubeGeometry args={[new THREE.CatmullRomCurve3([[-0.25, 0.62, 0], [0.12, 0.86, 0], [0.52, 0.78, 0], [0.78, 0.45, 0], [0.84, 0.1, 0]].map((p) => new THREE.Vector3(p[0], p[1], p[2]))), 40, 0.035, 10]} /></mesh>)}</group>
      <mesh position={[-0.4, 0, -0.2]} material={e.hlaup} renderOrder={2} raycast={() => null}><sphereGeometry args={[1.75, 48, 32]} /></mesh>
      <mesh ref={blettur} position={SKOT} raycast={() => null}><sphereGeometry args={[0.12, 24, 18]} /><meshStandardMaterial color="#ffd870" emissive="#ffb830" emissiveIntensity={1.1} /></mesh>
      {/* Ljósið: brotnar í glærunni og augasteininum og mætist á sjónhimnunni, eða dreifist um augað */}
      <Agnir n={280} litur="#ffdf8a" ljos={0.65} f={(i, t, o) => {
        const u = (slembi(i, 3) + t * 0.2) % 1, y = ((i % 9) - 4) * 0.19, z = 0.14 + 0.05 * slembi(i, 4), x1 = 1.13 + hr(1.5, y), dreift = slembi(i, 5) < SK.current * 0.86, stopp = dreift && slembi(i, 6) < 0.3, w = Math.PI + (slembi(i, 7) - 0.5) * 2.3
        const P: P3[] = [[5, y, z], [x1, y, z], [LX + 0.3, y * 0.78, z], [LX - 0.2, y * 0.68, z], dreift ? [Math.cos(w) * 2, Math.sin(w) * 2, z] : [SKOT.x, 0, 0.08]], B = [0, 0.38, 0.52, 0.58, 1]
        let k = 0; while (k < 3 && u > B[k + 1]) k++; p0.set(...P[k]); p1.set(...P[k + 1]); const q = (u - B[k]) / (B[k + 1] - B[k]); if (stopp && u > 0.57) return false
        o.position.lerpVectors(p0, p1, q); o.rotation.z = Math.atan2(p1.y - p0.y, p1.x - p0.x) + Math.PI / 2; const m = dreift && k === 3 ? 0.75 : 1; o.scale.set(m, m * Math.min(1, u * 12, (1 - u) * 14), m)
      }}><capsuleGeometry args={[0.019, 0.15, 4, 8]} /></Agnir>
    </group>
    <Merki position={sima ? [0.35, 1.35, 0.6] : [0.42, 1.3, 0.6]} hlid={sima ? 0 : 50} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    {!sima && <><Merki position={[-2.35, 1.45, 0.2]} hlid={-50} texti="Sjónhimna" flokkur="lina daufur" /><Merki position={[1.55, -0.85, 0.7]} hlid={60} texti="Glæra" flokkur="lina daufur" /></>}<Merki position={sima ? [-3.4, 0.55, 0.3] : [-2.75, a.sk > 0.6 ? 0.42 : 0.4, 0.4]} hlid={0} texti={a.sk > 0.6 ? 'Óskýr mynd' : 'Skörp mynd'} flokkur={a.sk > 0.6 ? '' : 'daufur'} />
    {/* Inni í linsuþræði */}
    <group position={sima ? [-2, -4.1, 0.4] : [3.35, 2.02, 0.4]} rotation={[-0.06, 0.1, 0]} scale={kringla}>
      <mesh raycast={() => null}><circleGeometry args={[1, 72]} /><meshBasicMaterial color="#161026" /></mesh><mesh raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /><meshPhysicalMaterial color="#8f8578" roughness={0.3} clearcoat={1} /></mesh>
      <Agnir n={NP} litur="#fff" lita={(i, c) => { c.copy(heilt).lerp(skemmt, klumpur(i)) }} f={(i, t, o) => {
        if (i >= REITIR.length) return false; const r = REITIR[i], k = klumpur(i), m = MIDJUR[i % 5], b = KULA[Math.floor(i / 5) % 26]; if (NY.current > 0.5) return false
        o.position.set(lerp(r[0] + 0.012 * Math.sin(t * 2 + i), m[0] + b.x * 0.2 * (0.7 + 0.5 * slembi(i, 9)), k), lerp(r[1] + 0.012 * Math.cos(t * 1.7 + i * 2), m[1] + b.y * 0.2 * (0.7 + 0.5 * slembi(i, 9)), k), 0.09 + k * (b.z * 0.14 + 0.08)); o.rotation.set(i, i * 2, 0); o.scale.set(1, lerp(1, 0.75 + 0.5 * slembi(i, 10), k), 1).multiplyScalar(1 - NY.current)
      }}><sphereGeometry args={[0.078, 18, 14]} /></Agnir>
    </group>
    <Merki position={sima ? [-2, -5.95, 0.5] : [3.35, 0.72, 0.5]} texti={sima ? (a.kl > 0.3 ? 'Prótein í klumpum' : a.ny ? 'Ekkert ský' : 'Prótein í röðum') : a.prot} flokkur={a.kl > 0.1 ? '' : 'daufur'} />
    {/* Það sem augað sér */}
    <group position={sima ? [2, -4.1, 0.4] : [3.35, -1.85, 0.4]} rotation={[-0.1, 0.1, 0]} scale={kringla}><mesh material={e.syn} raycast={() => null}><circleGeometry args={[1, 72]} /></mesh><mesh raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /><meshPhysicalMaterial color="#8f8578" roughness={0.3} clearcoat={1} /></mesh></group>
    <Merki position={sima ? [2, -5.95, 0.5] : [3.35, -3.12, 0.5]} texti="Það sem augað sér" flokkur="daufur" />
  </group>
}
