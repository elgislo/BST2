import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import MOT from './hofudmot.json'

/** Höfuðkúpan. a er aldursás 0–1: 0 er fóstur, 0,3 fæðing, 0,55 eins árs, 0,7 tveggja ára, 1 fullorðinn. mot: þrýstingur í fæðingarvegi. */
export const KU = { a: 0.3, mot: 0 }
const HLUTAR = ['enni', 'hvirfilV', 'hvirfilH', 'hnakki', 'gagnV', 'gagnH', 'fleyg', 'andlit', 'kjalki', 'tennurU', 'tennurN'] as const
const v3 = (p: number[]) => `vec3(${p.map((x) => x.toFixed(3)).join()})`
// Gríman segir hvar er bein og hvar himna. uv.x er fjarlægð að saumi í mm/42 og uv.y fjarlægð frá beinkjarna í mm/120.
const GRIMA = `
uniform float kG,kW,kF,kL,kSl;
float kGr(vec3 p,vec2 u){float n=sin(p.x*41.+sin(p.y*33.))*sin(p.z*37.+sin(p.x*29.))*.5+sin(p.y*83.+p.z*71.)*.25;
 vec3 q=p-${v3(MOT.framan)};float s=q.z*.93-q.y*.37;float fr=((abs(q.x)/.30+abs(s+.03)/(s>0.?.46:.30))/max(kF,.001)-1.)*18.*max(kF,.15);
 vec3 r=p-${v3(MOT.aftan)};float af=(length(r)/max(.17*kL,.001)-1.)*10.;
 float hl=min(min(distance(p,${v3(MOT.fleygV)}),distance(p,${v3(MOT.fleygH)})),min(distance(p,${v3(MOT.asterV)}),distance(p,${v3(MOT.asterH)})));hl=(hl/max(.17*kL,.001)-1.)*10.;
 float m=min(min(kG-u.y*120.+n*7.,u.x*42.-kW),min(kF>.01?fr:9.,kL>.01?min(af,hl):9.));return smoothstep(-1.1,1.1,m+n*.8*step(.001,kW+kF));}`
const AFLOGUN = `
uniform float kA,kMo;uniform vec3 kLy;
vec3 kAf(vec3 p){float t=.1-p.y;if(t>0.){float w=smoothstep(0.,.5,t);p.y=.1-t*mix(.6,1.,kA);p.x*=mix(1.,mix(.84,1.,kA),w);if(p.z>.3)p.z=.3+(p.z-.3)*mix(1.,mix(.8,1.,kA),w);}
 else p.x*=mix(1.05,1.,kA);float up=smoothstep(-.4,1.,p.y);p.y*=1.+.2*kMo*up;p.z=p.z*(1.-.07*kMo)-.22*kMo*up;p.x*=1.-.09*kMo;return p;}`
function kupuefni(bein: boolean) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#c9b285', roughness: 0.58, clearcoat: 0.18, clearcoatRoughness: 0.5, envMapIntensity: 0.25, side: THREE.DoubleSide })
  const u = { kG: { value: 200 }, kW: { value: 0 }, kF: { value: 0 }, kL: { value: 0 }, kSl: { value: 0 }, kA: { value: 1 }, kMo: { value: 0 }, kLy: { value: new THREE.Vector3() } }
  m.userData.u = u; m.customProgramCacheKey = () => 'kupa' + bein
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec2 uv1x;varying vec3 kO;varying vec2 kU;${bein ? GRIMA : ''}${AFLOGUN}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nkO=position;kU=uv1x;${bein ? 'float kg=kGr(position,uv1x);transformed-=objectNormal*(1.-kg)*(.018-.02*kSl);' : ''}transformed=kAf(transformed)+kLy;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 kO;varying vec2 kU;${bein ? GRIMA : ''}`)
    if (bein) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
float kg=kGr(kO,kU);float kn=sin(kO.x*61.+sin(kO.y*37.))*sin(kO.z*53.+kO.y*29.);
diffuseColor.rgb*=1.+.05*kn;diffuseColor.rgb*=1.-.5*smoothstep(1.1,.2,kU.x*42.)*step(kW,.6);
vec3 him=vec3(.6,.27,.24)*(1.+.12*kn);float ae=smoothstep(.05,.0,abs(sin(kO.x*17.+2.*sin(kO.z*7.+kO.y*5.))*.5+.5*sin(kO.z*13.+2.*sin(kO.y*9.))));him=mix(him,vec3(.5,.05,.07),ae*.55);
diffuseColor.rgb=mix(him,diffuseColor.rgb,kg);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.32,roughnessFactor,kg);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 kx=dFdx(-vViewPosition),ky=dFdy(-vViewPosition),r1=cross(ky,normal),r2=cross(normal,kx);float kd=dot(kx,r1),hh=.045*kg;vec3 gr=sign(kd)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(kd)*normal-gr);}`)
  }
  return m
}
export function Kupa({ merki = true }: { merki?: boolean } = {}) {
  const { nodes } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => HLUTAR.map((n) => { const g = nodes[n].geometry; if (!g.attributes.uv1x) g.setAttribute('uv1x', g.attributes.uv); return g }), [nodes])
  const M = useMemo(() => HLUTAR.map((_, i) => kupuefni(i < 7)), []), g = useRef<THREE.Group>(null), a = useRef(KU.a), mo = useRef(0), t = useRef(0), tU = useRef<THREE.Mesh>(null), tN = useRef<THREE.Mesh>(null)
  useMemo(() => { for (const i of [9, 10]) M[i].color.set('#e9e4d6') }, [M])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), q = 1 - Math.exp(-dt * 4); a.current += (KU.a - a.current) * q; mo.current += (KU.mot - mo.current) * q; t.current += dt
    const x = a.current, sl = Math.pow(Math.max(0, Math.sin(t.current * 6.5)), 4)
    const fr = 1 - mjuk(0.33, 0.64, x), hl = 1 - mjuk(0.3, 0.42, x), kA = mjuk(0.3, 0.97, x), W = x < 0.3 ? 2.4 + 5 * (1 - mjuk(0.1, 0.3, x)) : 2.4 * (1 - mjuk(0.3, 0.72, x))
    M.forEach((m, i) => { const u = m.userData.u; u.kG.value = 4 + 150 * mjuk(-0.02, 0.27, x); u.kW.value = W * (1 - 0.95 * mo.current); u.kF.value = fr * (1 - 0.35 * mo.current); u.kL.value = hl * (1 - 0.5 * mo.current); u.kSl.value = sl * (1 - mo.current); u.kA.value = kA; u.kMo.value = mo.current
      // Hvirfilbeinin renna örlítið út yfir ennis- og hnakkabein þegar þrýst er á höfuðið.
      u.kLy.value.set(0, i === 1 || i === 2 ? 0.03 * mo.current : i === 0 || i === 3 ? -0.025 * mo.current : 0, i === 3 ? 0.03 * mo.current : 0) })
    g.current!.scale.setScalar(1.42 * (0.62 + 0.38 * mjuk(0.05, 0.95, x))); const te = mjuk(0.78, 0.94, x)
    for (const r of [tU, tN]) r.current!.visible = te > 0.02
    M[9].userData.u.kLy.value.y = 0.09 * (1 - te); M[10].userData.u.kLy.value.y = -0.09 * (1 - te)
  })
  const syna = (f: (x: number) => boolean) => (e: HTMLElement) => { e.style.opacity = f(a.current) && mo.current < 0.5 ? '1' : '0' }
  const n = (p: number[], k = 1.02) => new THREE.Vector3(p[0], p[1], p[2]).multiplyScalar(k)
  return <group ref={g} position={[0.75, -0.2, 0]} rotation={[0.42, -0.62, 0]}>
    {HLUTAR.map((h, i) => <mesh key={h} ref={i === 9 ? tU : i === 10 ? tN : undefined} geometry={G[i]} material={M[i]} raycast={() => null} frustumCulled={false} />)}
    {merki && <><Merki position={n(MOT.framan)} texti="Fremri höfuðmót" hlid={-60} flokkur="lina" breyta={syna((x) => x > 0.2 && x < 0.58)} /><Merki position={n(MOT.fleygV)} texti="Fremri hliðarmót" hlid={44} flokkur="lina" breyta={syna((x) => x > 0.2 && x < 0.37)} />
    <Merki position={[0.44, 0.7, 0.1]} texti="Beinkjarni hvirfilbeins" hlid={44} flokkur="lina" breyta={syna((x) => x < 0.17)} /><Merki position={[0.3, 0.82, 0.32]} texti="Saumur" hlid={44} flokkur="lina" breyta={syna((x) => x > 0.75)} /></>}
  </group>
}
