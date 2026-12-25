import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export interface Grindval { litur?: string; gegn?: number; haus?: string; hnutar?: string; fhaus?: string; litun?: string; u?: Record<string, { value: unknown }>; lykill?: string }
/** Bein með litbrigðum og fíngerðu hrjúfi. userData.u.gL er liturinn sem lýsir og gM hve mikið. hnutar er auka GLSL sem færir hnútana (breytan transformed) og litun breytir diffuseColor. */
export function grindefni({ litur = '#c4ad82', gegn = 1, haus = '', hnutar = '', fhaus = '', litun = '', u: auka = {}, lykill = '' }: Grindval = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.56, clearcoat: 0.2, clearcoatRoughness: 0.5, envMapIntensity: 0.28, transparent: gegn < 1, opacity: gegn, depthWrite: gegn >= 0.5 })
  const u = { gL: { value: new THREE.Color('#ff8a4a') }, gM: { value: 0 }, ...auka }
  m.userData.u = u; m.customProgramCacheKey = () => 'grind' + lykill
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 gO;${haus}`).replace('#include <begin_vertex>', `#include <begin_vertex>\ngO=position;${hnutar}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gO;uniform vec3 gL;uniform float gM;float gh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float gs(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z);}' + fhaus)
      .replace('#include <color_fragment>', `#include <color_fragment>
float gn=(gs(gO*vec3(26.,13.,26.))*1.3+gs(gO*57.)*.7)-1.,gf=sin(gO.x*9.+sin(gO.z*7.))*sin(gO.y*8.+gO.z*5.);
diffuseColor.rgb*=.8*(1.+.035*gn+.08*gf);${litun}diffuseColor.rgb=mix(diffuseColor.rgb,gL*.55,gM*.7);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 kx=dFdx(-vViewPosition),ky=dFdy(-vViewPosition),r1=cross(ky,normal),r2=cross(normal,kx);float kd=dot(kx,r1),hh=.0011*gn;vec3 gr=sign(kd)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(kd)*normal-gr);}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gL*gM*.35;')
  }
  return m
}
/** Setur saman net sem halda hnútavísum sínum. */
export function sameina(L: THREE.BufferGeometry[]) {
  return mergeGeometries(L.map((g) => { const h = new THREE.BufferGeometry(); h.setAttribute('position', g.attributes.position); h.setAttribute('normal', g.attributes.normal); h.setIndex(g.index); return h }))!
}
/** Aðeins þeir þríhyrningar sem eru vinstra (s=1) eða hægra (s=-1) megin. */
export function hlid(g: THREE.BufferGeometry, s: 1 | -1) {
  const p = g.attributes.position, i = g.index!, u: number[] = []
  for (let a = 0; a < i.count; a += 3) if (p.getX(i.getX(a)) * s > 0) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2))
  const h = new THREE.BufferGeometry(); h.setAttribute('position', p); h.setAttribute('normal', g.attributes.normal); h.setIndex(u); return h
}
/** Bein með liðbrjóski þar sem hnútavísirinn aB er 1. */
export const brjoskbein = (litur = '#c4ad82', v: Grindval = {}) => grindefni({ litur, haus: 'attribute float aB;varying float vAb;' + (v.haus ?? ''), hnutar: 'vAb=aB;' + (v.hnutar ?? ''), fhaus: 'varying float vAb;', litun: 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.42,.5),smoothstep(.25,.6,vAb));', ...(v.u ? { u: v.u } : {}), lykill: 'brj' + (v.lykill ?? '') })
/** Merkir þann hluta netsins sem liggur nær en d við hin netin. Þar er liðbrjósk. */
export function merkjaBrjosk(g: THREE.BufferGeometry, onnur: THREE.BufferGeometry[], d = 0.09, og?: (x: number, y: number, z: number) => number) {
  const p = g.attributes.position, A = new Float32Array(p.count), R = new Map<string, number[]>(), l = (x: number, y: number, z: number) => `${Math.floor(x / d)},${Math.floor(y / d)},${Math.floor(z / d)}`
  for (const o of onnur) { const q = o.attributes.position; for (let i = 0; i < q.count; i++) { const k = l(q.getX(i), q.getY(i), q.getZ(i)), a = R.get(k); if (a) a.push(q.getX(i), q.getY(i), q.getZ(i)); else R.set(k, [q.getX(i), q.getY(i), q.getZ(i)]) } }
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let m = d
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const L = R.get(l(x + a * d, y + b * d, z + c * d)); if (L) for (let j = 0; j < L.length; j += 3) m = Math.min(m, Math.hypot(L[j] - x, L[j + 1] - y, L[j + 2] - z)) }
    A[i] = Math.max(1 - m / d, og?.(x, y, z) ?? 0)
  }
  const h = g.clone(); h.setAttribute('aB', new THREE.BufferAttribute(A, 1)); return h
}
