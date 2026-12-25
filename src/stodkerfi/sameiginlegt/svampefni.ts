import * as THREE from 'three'
/** Frauðbein inni í hvaða formi sem er. Litarinn gengur inn í formið og finnur bjálkana. u: sS færsla eftir y, sW bjálkaþykkt, sM mergur 0 rauður–1 gulur, sF hæð þar sem beinið endar (99 = hvergi), sA hve mikið láréttu bjálkarnir hafa slitnað. */
export function svampefni(K: number, dypt: number, sulur = 0) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.6, clearcoat: 0.15, envMapIntensity: 0.25 })
  const u = { sK: { value: K }, sH: { value: dypt }, sS: { value: 0 }, sW: { value: 0.42 }, sM: { value: 0 }, sF: { value: 99 }, sG: { value: 1 }, sL: { value: new THREE.Vector2(99, 0) }, sA: { value: 0 } }
  m.userData.u = u; m.customProgramCacheKey = () => 'svampur' + sulur
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 sO,sE,sN0;').replace('#include <begin_vertex>', '#include <begin_vertex>\nsO=position;sN0=normal;sE=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 sO,sE,sN0;uniform float sK,sH,sS,sW,sM,sF,sG,sA;uniform vec2 sL;uniform mat3 normalMatrix;
float sFr(vec3 p){${sulur ? `vec2 c=cos(p.xz*${(6.28318 / sulur).toFixed(4)});return sF+.34*(.5-.25*(c.x+c.y))+.05*sin(p.x*9.+sS)*sin(p.z*7.);` : 'return sF;'}}
float sB(vec3 p){float fr=sFr(p)-p.y;p.y+=sS;vec3 q=p*sK;q+=.75*(sin(q.yzx*.53+vec3(1,4,2))+sin(q.zxy*.71+vec3(3,.5,5)))+.25*sin(q.zxy*2.1);vec3 a=sin(q);a*=a;float w=sW*(.9+.12*sin(dot(q,vec3(.83,.61,.7))));${sulur ? 'w+=.16*smoothstep(1.4,0.,fr);' : ''}
 w+=sL.y*smoothstep(.16,.05,abs(p.y-sS-sL.x+.05*sin(p.x*3.+p.z*2.)));float v=w-sA*(.55+.75*sin(dot(q,vec3(.57,.41,.73))+2.));float r=max(v-sqrt(a.y+a.z),max(w-sqrt(a.x+a.z),v-sqrt(a.x+a.y)))/sK;return min(r,fr);}
vec3 sNo,sLi;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{vec3 rd=normalize(sO-sE);float st=sH/30.,t=0.;bool hit=false;for(int i=0;i<30;i++){if(sB(sO+rd*t)>0.){hit=true;break;}t+=st;}
if(hit&&t>0.){float a=t-st,b=t;for(int i=0;i<4;i++){float c=(a+b)*.5;if(sB(sO+rd*c)>0.)b=c;else a=c;}t=b;}
vec3 p=sO+rd*(hit?t:sH);float k=1.-.62*clamp(t/sH,0.,1.);vec3 mer=mix(vec3(.2,.006,.012),vec3(.6,.3,.045),sM);
if(hit){sLi=vec3(.54,.41,.24)*k;if(t<=0.)sNo=sN0;else{float e=.004,f=sB(p);sNo=-normalize(vec3(sB(p+vec3(e,0,0))-f,sB(p+vec3(0,e,0))-f,sB(p+vec3(0,0,e))-f)+1e-7);}}
else{if(p.y>sFr(p)-.06||sG<.5)discard;sLi=mer*.8;sNo=normalize(sN0+.25*sin(p*30.).yzx);}
diffuseColor.rgb=sLi;}`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(normalMatrix*sNo);nonPerturbedNormal=normal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=sLi*.04;')
  }
  return m
}
