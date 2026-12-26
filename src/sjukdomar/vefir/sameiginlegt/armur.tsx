import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { vefjaefni } from '../../../svid/vefur'
import { useNet } from '../../Senur'

/** Handleggur með tvíhöfða og þríhöfða sem fylgja olnboganum. Olnbogaásinn er x-ásinn í núllpunkti, upphandleggurinn lóðréttur og +z fram. Sama aðferð og í src/stodkerfi/kraftur/Armur.tsx. */
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const HOND = V(0.045, -2.95, 0.8), FESTA = V(0.104, -0.444, 0.155), PHI0 = Math.atan2(HOND.z, -HOND.y)
type Hopur = 'beygir' | 'rettir'
const VODVAR: { n: string; lina: boolean; O: THREE.Vector3; I: THREE.Vector3; sin: [number, number]; h: Hopur }[] = [
  { n: 'langi', lina: true, O: V(-0.066, 3.008, 0.074), I: FESTA, sin: [0.2, 0.86], h: 'beygir' }, { n: 'stutti', lina: true, O: V(-0.307, 2.931, 0.214), I: FESTA, sin: [0.13, 0.95], h: 'beygir' }, { n: 'undir', lina: true, O: V(0.097, 1.789, 0.103), I: V(0, -0.427, 0.036), sin: [0.02, 0.9], h: 'beygir' }, { n: 'sveifarvodvi', lina: true, O: V(0.181, 1.038, -0.119), I: V(0.302, -2.333, 0.595), sin: [0.03, 0.6], h: 'beygir' },
  { n: 'thri_langi', lina: false, O: V(-0.187, 2.623, -0.217), I: V(0.03, -0.06, -0.2), sin: [0.08, 0.72], h: 'rettir' }, { n: 'thri_ytri', lina: false, O: V(0.12, 2.504, -0.1), I: V(0.03, -0.06, -0.2), sin: [0.04, 0.76], h: 'rettir' }, { n: 'thri_innri', lina: false, O: V(-0.009, 2.162, -0.076), I: V(0.03, -0.06, -0.2), sin: [0.04, 0.86], h: 'rettir' },
]
const snua = (p: THREE.Vector3, th: number, ut: THREE.Vector3) => { const c = Math.cos(th), s = Math.sin(th); return ut.set(p.x, p.y * c - p.z * s, p.y * s + p.z * c) }
function vodvaefni(v: (typeof VODVAR)[number]) {
  const u = { uO: { value: v.O }, uI: { value: v.I }, uJ: { value: v.I.clone() }, uTh: { value: 0 }, uSin: { value: new THREE.Vector2(...v.sin) }, uV: { value: 0 } }
  const m = vefjaefni({ a: '#a83c35', b: '#842a29', tid: 11, hryf: 0.01, gljai: 0.4, tvihlida: true }), fyrri = m.onBeforeCompile
  m.customProgramCacheKey = () => 'sjukarmur' + v.lina
  m.onBeforeCompile = (s, r) => {
    fyrri.call(m, s, r); Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform vec3 uO,uI,uJ;uniform float uTh,uV;varying float lT;
vec3 sn(vec3 v,vec3 a,float c){return v*c+cross(a,v)+a*dot(a,v)/(1.+c);}
vec3 hr(vec3 v,float h){float c=cos(h),s=sin(h);return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}
vec3 faera(vec3 p,inout vec3 n){
${v.lina ? `float L=distance(uI,uO),M=distance(uJ,uO);vec3 e=(uI-uO)/L,f=(uJ-uO)/M;float t=dot(p-uO,e)/L;lT=t;vec3 q=p-uO-t*L*e,a=cross(e,f);float c=dot(e,f),k=M/L,w=sin(3.14159*clamp(t,0.,1.));
q*=1.+(1./k-1.+.12*uV)*w*w;n=sn(n,a,c);return uO+f*t*M+sn(q,a,c);`
    : `float T=uO.y,B=uI.y,R=.2,d=R*uTh,y=p.y,k=1.+d/(T-B);lT=(T-y)/(T-B);float w=sin(3.14159*clamp(lT,0.,1.));if(y<T)y=T-(T-y)*k;float g=1.+(1./sqrt(k)-1.+.12*uV)*w;vec3 q=vec3(p.x*g,y,p.z*g);
if(y<B){float h=min((B-y)/R,max(uTh,0.));q.y=y+h*R;n=hr(n,-h);return hr(q,-h);}return q;`}
}`).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 nyr=faera(position,objectNormal);').replace('vO=position;', 'vO=position;transformed=nyr;')
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;varying float lT;uniform vec2 uSin;uniform float uV;')
      .replace('#include <roughnessmap_fragment>', `{float e=max(smoothstep(uSin.x+.03,uSin.x-.05,lT),smoothstep(uSin.y-.03,uSin.y+.07,lT));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7,.6,.48),e*.85);diffuseColor.rgb*=.55+.75*uV*(1.-e)+.3*e;}\n#include <roughnessmap_fragment>`)
      .replace('#include <opaque_fragment>', 'outgoingLight+=vec3(.95,.2,.1)*uV*.24*(1.-smoothstep(uSin.y-.05,uSin.y+.05,lT));if(!gl_FrontFacing)outgoingLight=vec3(.17,.028,.03);\n#include <opaque_fragment>')
  }
  return { m, u }
}
/** Staður handarinnar þegar olnboginn er boginn um phi gráður. */
export const hondin = (phi: number, ut: THREE.Vector3) => snua(HOND, PHI0 - (phi * Math.PI) / 180, ut)
/** stada.current er lesin í hverjum ramma: phi er olnbogahornið í gráðum, beygir og rettir eru spenna frá 0 til 1. */
export function Handleggur({ stada }: { stada: React.RefObject<{ phi: number; beygir: number; rettir: number }> }) {
  const geo = useNet('stod-armur'), E = useMemo(() => VODVAR.map(vodvaefni), []), bein = useMemo(() => vefjaefni({ a: '#cdbb98', b: '#9c8058', tid: 8, hryf: 0.009, gljai: 0.18 }), []), fr = useRef<THREE.Group>(null)
  useFrame(() => { const a = stada.current, th = PHI0 - (a.phi * Math.PI) / 180; if (fr.current) fr.current.rotation.x = th; VODVAR.forEach((v, j) => { const { u } = E[j]; snua(v.I, th, u.uJ.value); u.uTh.value = -th; u.uV.value = a[v.h] }) })
  return <group>
    <mesh geometry={geo.upparmsbein} material={bein} raycast={() => null} />
    {VODVAR.map((v, i) => <mesh key={v.n} geometry={geo[v.n]} material={E[i].m} frustumCulled={false} raycast={() => null} />)}
    <group ref={fr}>{['oln', 'sveif', 'hond'].map((n) => <mesh key={n} geometry={geo[n]} material={bein} raycast={() => null} />)}</group>
  </group>
}
