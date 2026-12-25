import * as THREE from 'three'
import { saman, stong, V } from '../sameiginlegt/form'

export type Strik = [[number, number], [number, number]]
/** Skurðlínur nets í fletinum x=c, sem pör af [z, y]. */
export function strik(g: THREE.BufferGeometry, c: number): Strik[] {
  const p = g.attributes.position, i = g.index!, U: Strik[] = []
  for (let t = 0; t < i.count; t += 3) {
    const S: [number, number][] = []
    for (let k = 0; k < 3; k++) {
      const a = i.getX(t + k), b = i.getX(t + ((k + 1) % 3)), xa = p.getX(a) - c, xb = p.getX(b) - c
      if (xa * xb < 0) { const u = xa / (xa - xb); S.push([p.getZ(a) + (p.getZ(b) - p.getZ(a)) * u, p.getY(a) + (p.getY(b) - p.getY(a)) * u]) }
    }
    if (S.length === 2) U.push([S[0], S[1]])
  }
  return U
}
/** Þétta beinið í jaðri skurðarins, dregið eftir skurðlínunum. */
export function skel(g: THREE.BufferGeometry, c: number, r = 0.007) {
  const L = strik(g, c).filter(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-4).map(([a, b]) => { const A = V(c, a[1], a[0]), B = V(c, b[1], b[0]), d = B.clone().sub(A).normalize().multiplyScalar(r * 0.4); return stong(A.sub(d), B.add(d), r, 6) })
  return saman(L)
}
/** Bein sem er skorið í fletinum x=c. Sárið sýnir frauðbein með dýpt þótt netið sé holt. */
export function skurdarefni(c: number, litur = '#c4a573', K = 88, dypt = 0.045, thofi?: [number, number]) {
  const m = new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.58, clearcoat: 0.18, clearcoatRoughness: 0.5, envMapIntensity: 0.27, side: THREE.DoubleSide })
  m.customProgramCacheKey = () => `skurdur${c}${K}${dypt}${thofi ?? ''}`
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 kO,kE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nkO=position;kE=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 kO,kE;uniform mat3 normalMatrix;vec3 kN;
float kB(vec3 p){vec3 q=p*${K.toFixed(1)};q+=1.15*(sin(q.yzx*.53+vec3(1,4,2))+sin(q.zxy*.71+vec3(3,.5,5)));vec3 a=sin(q);a*=a;float w=.05*sin(dot(p,vec3(31.,47.,39.)));return max(.44+w-sqrt(a.y+a.z),max(.38-w-sqrt(a.x+a.z),.32+w-sqrt(a.x+a.y)));}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
if(kO.x>${c.toFixed(4)})discard;bool kS=!gl_FrontFacing;
if(kS){vec3 rd=normalize(kO-kE);vec3 p0=kE+rd*((${c.toFixed(4)}-kE.x)/rd.x);${thofi ? `float a=(p0.z-${thofi[0].toFixed(3)})/.19,f=smoothstep(.42,.5,abs(a+.08)),q=.5+.5*sin(abs(a+.08)*95.);diffuseColor.rgb=mix(vec3(.10,.24,.31),mix(vec3(.26,.17,.10),vec3(.46,.34,.21),q),f);kN=vec3(1.,0.,0.);` : `float st=${(dypt / 12).toFixed(5)},t=0.;bool h=false;for(int i=0;i<12;i++){if(kB(p0+rd*t)>0.){h=true;break;}t+=st;}
float k=1.-.7*clamp(t/${dypt.toFixed(3)},0.,1.);if(h){diffuseColor.rgb=vec3(.5,.37,.22)*k;if(t<=0.)kN=vec3(1.,0.,0.);else{vec3 p=p0+rd*t;float e=.0015,f=kB(p);kN=-normalize(vec3(kB(p+vec3(e,0,0))-f,kB(p+vec3(0,e,0))-f,kB(p+vec3(0,0,e))-f)+1e-7);}}else{diffuseColor.rgb=vec3(.13,.016,.018);kN=vec3(1.,0.,0.);}`}}
else{float gn=sin(kO.x*47.+sin(kO.y*31.)*1.7)*sin(kO.z*41.+kO.y*23.);diffuseColor.rgb*=.82*(1.+.05*gn);}`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(kS){normal=normalize(normalMatrix*kN);nonPerturbedNormal=normal;}')
  }
  return m
}
