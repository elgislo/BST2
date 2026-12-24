import * as THREE from 'three'

export interface Vefjagerd { a: string; b?: string; tid?: number; hryf?: number; blodrur?: number; btid?: number; gljai?: number; gegn?: number; brun?: number; tvihlida?: boolean }
const GLSL = /* glsl */ `
float vh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vs(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),f.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),f.x),f.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),f.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float vf(vec3 p){return vs(p)*.55+vs(p*2.3+7.)*.29+vs(p*5.1+3.)*.16;}
float vw(vec3 x){vec3 i=floor(x),f=fract(x);float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 g=vec3(a,b,c);vec3 q=i+g;vec3 r=g+vec3(vh(q),vh(q+17.3),vh(q+41.7))*.9-f;d=min(d,dot(r,r));}return sqrt(d);}
vec3 vhalla(vec3 e,vec3 n,vec2 d,float s){vec3 x=normalize(dFdx(e)),y=normalize(dFdy(e));float l=length(dFdx(e))+1e-7,m=length(dFdy(e))+1e-7;vec3 a=cross(y,n),b=cross(n,x);float k=dot(x,a);vec3 g=sign(k)*(d.x/l*a+d.y/m*b);return normalize(abs(k)*n-s*g);}`
/** Svæði sem litast, til dæmis roði eða bruni: vS miðja, vSr víddir, vSl litur og vSk styrkur í m.userData.u.
 * Votur, lifandi vefur: hrjúft yfirborð og litbrigði reiknuð í þrívídd, svo engar myndir þarf. blodrur teiknar kirtilbleðla. */
export function vefjaefni({ a, b, tid = 9, hryf = 0.012, blodrur = 0, btid = 30, gljai = 0.5, gegn = 1, brun = 0.22, tvihlida }: Vefjagerd) {
  const m = new THREE.MeshPhysicalMaterial({ color: a, roughness: 0.46, clearcoat: gljai, clearcoatRoughness: 0.3, envMapIntensity: 0.34, transparent: gegn < 1, opacity: gegn, side: tvihlida ? THREE.DoubleSide : THREE.FrontSide, emissive: a, emissiveIntensity: 0 })
  const u = { vB: { value: new THREE.Color(b ?? new THREE.Color(a).multiplyScalar(0.55)) }, vT: { value: tid }, vH: { value: hryf }, vK: { value: blodrur }, vKt: { value: btid }, vR: { value: brun }, vS: { value: new THREE.Vector3() }, vSr: { value: new THREE.Vector3(1, 1, 1) }, vSl: { value: new THREE.Color('#000') }, vSk: { value: 0 } }
  m.userData.u = u
  m.customProgramCacheKey = () => `vefur${blodrur > 0}`
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;uniform vec3 vB;uniform vec3 vS,vSr,vSl;uniform float vT,vH,vK,vKt,vR,vSk;float vHaed;\n${GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n{float n=vf(vO*vT);vHaed=n;float l=0.;${blodrur > 0 ? 'l=vw(vO*vKt+vf(vO*vT*2.)*.8);vHaed+=vK*(1.-l*l);' : ''}
        diffuseColor.rgb=mix(diffuseColor.rgb,vB,smoothstep(.38,.72,n)*.6+${blodrur > 0 ? 'smoothstep(.45,.95,l)*.5*min(1.,vK)' : '0.'});diffuseColor.rgb*=.9+.22*vs(vO*vT*9.);if(vSk>0.)diffuseColor.rgb=mix(diffuseColor.rgb,vSl*(.75+.5*n),vSk*(1.-smoothstep(.72,1.05,length((vO-vS)/vSr)+(n-.5)*.35)));}`)
      .replace('#include <clearcoat_normal_fragment_begin>', 'normal=vhalla(-vViewPosition,normal,vec2(dFdx(vHaed),dFdy(vHaed)),vH);\n#include <clearcoat_normal_fragment_begin>\nclearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.6));')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vR*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);')
  }
  return m
}
