import * as THREE from 'three'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

/** Efnin í lifandi líkamanum (Flottalikami). Liðirnir reiknast í skjákortinu og því er sama forskeytið í þeim öllum. */
export const uTimi = { value: 0 }, uSlag = { value: 0 }
const SKINN = (f = '') => `#include <common>
#include <skinning_pars_vertex>
${f}`, HREYFA = (t = '') => `vec3 objectNormal=normal;vec3 transformed=position;${t}
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 mv=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mv;vN=normalize(normalMatrix*objectNormal);vV=normalize(-mv.xyz);`, LOK = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
/** Húðin er gler. uS er súrefni í blóðinu, uA adrenalín og uE hve mikið allt lýsir. */
export function hudefni() {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uA: { value: 0 }, uS: { value: 1 }, uE: { value: 0 } },
    vertexShader: `${SKINN('varying vec3 vN,vV,vO;')}void main(){vO=position;${HREYFA()}}`,
    fragmentShader: `uniform float uA,uS,uE;varying vec3 vN,vV,vO;void main(){if(vO.y<-.7&&vO.y>-2.85&&abs(vO.x)<1.9)discard;float d=abs(dot(normalize(vN),normalize(vV))),f=pow(1.-d,2.1);vec3 c=mix(vec3(1.,.66,.55),vec3(.78,.72,1.),smoothstep(-7.,6.,vO.y));c=mix(vec3(.42,.52,1.),c,uS);c=mix(c,vec3(1.,.72,.3),uA*.55);float h=smoothstep(5.4,6.4,vO.y);
gl_FragColor=vec4(c*(1.+uE*.5),.045+f*(.62+.2*h)+h*.05+uE*f*.2);${LOK}` })
}
/** Dökkur botn á bak við líffærin svo þau hverfi ekki inn í umhverfið. Hann er teiknaður með ógegnsæju hlutunum, á eftir landinu en á undan líffærunum. */
export const botnefni = () => new THREE.ShaderMaterial({ transparent: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false, vertexShader: `${SKINN('varying vec3 vN,vV,vO;')}void main(){vO=position;${HREYFA()}}`,
  fragmentShader: `varying vec3 vN,vV,vO;void main(){if(vO.y<-.7&&vO.y>-2.85&&abs(vO.x)<1.9)discard;gl_FragColor=vec4(.03,.012,.05,.62);${LOK}` })
/** Æðar með bylgjum frá hjartanu. aS.x er útlimir (uL flæði) og aS.y kviður (uK flæði). Víddin fylgir flæðinu. */
export function aedaefni(litur: string, stefna: number) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(litur) }, uL: { value: 0 }, uK: { value: 0 }, uA: { value: 0 }, uB: { value: 0 }, st: { value: stefna }, uSlag, uTimi },
    vertexShader: `${SKINN('attribute vec2 aS;uniform float uL,uK;varying vec3 vN,vV,vO;varying vec2 vS;varying float vD;')}void main(){vS=aS;vO=position;vD=distance(position,vec3(.15,3.85,.3));${HREYFA(`transformed+=normal*(aS.x*(uL*${stefna > 0 ? '.05' : '.025'}-.02)+aS.y*(uK*.05-.03));`)}}`,
    fragmentShader: `uniform vec3 c;uniform float uL,uK,uA,uB,st,uSlag,uTimi;varying vec3 vN,vV,vO;varying vec2 vS;varying float vD;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),1.4);float m=.55*(1.-vS.x)*(1.-vS.y)+vS.x*(.12+1.05*uL)+vS.y*(.1+1.15*uK);
float x=fract(vD*.2-st*uSlag);float b=st>0.?smoothstep(.5,1.,x)*(1.-smoothstep(.985,1.,x)):smoothstep(.4,0.,x);vec3 k=mix(vec3(.3,.34,.62),c,clamp(m*1.5,0.,1.));k*=1.+b*m*1.7;
float g=pow(.5+.5*sin(vD*7.-uTimi*9.+sin(vO.x*9.)*2.),6.)*uA;k=mix(k,vec3(1.,.66,.16)*2.1,g*.8);gl_FragColor=vec4(k*(1.+uB*.5),(.12+f*.4+b*.45*m)*(.25+m)+g*.5+uB*.12);${LOK}` })
}
const SUD = `float vh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vs(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),f.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),f.x),f.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),f.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),f.x),f.y),f.z);}`
/** Vöðvar í útlimum. Þeir roðna þegar blóðið kemur og blána þegar það vantar, fæturnir síðast upp. */
export function vodvaefni() {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4, envMapIntensity: 0.4, transparent: true }), u = { uL: { value: 0 }, uE: { value: 1 }, uSlag, uB: { value: 0 } }
  m.userData.u = u; m.customProgramCacheKey = () => 'flottavodvi'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aS;varying vec2 vS;varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS=aS;vR=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uL,uE,uSlag,uB;varying vec2 vS;varying vec3 vR;${SUD}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float al=smoothstep(.35,.95,vS.x);if(al<.03)discard;diffuseColor.a*=al;float th=vs(vR*vec3(20.,3.,20.))*.6+vs(vR*vec3(46.,5.,46.))*.4,fr=smoothstep(.1,.9,(vR.y+9.3)*.04+uL*1.1-.18+(th-.5)*.25);
diffuseColor.rgb=mix(vec3(.13,.16,.36),vec3(.62,.07,.05),clamp(fr,0.,1.))*(.5+.85*th);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{float d=distance(vR,vec3(.15,3.85,.3)),x=fract(d*.2-uSlag),b=smoothstep(.45,1.,x)*(1.-smoothstep(.98,1.,x));totalEmissiveRadiance+=diffuseColor.rgb*(b*uL*1.7+.16+uB*1.8)*(.35+.65*uE);diffuseColor.rgb*=.35+.65*uE;}`)
  }
  return m
}
/** Taug með allt að fimm boðum á ferð. p er staður fremsta hluta boðsins. */
export function taugefni(litur: string) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { c: { value: new THREE.Color(litur) }, p: { value: [-1, -1, -1, -1, -1] }, s: { value: 0.3 } },
    vertexShader: `${SKINN('attribute float leid;varying float l;varying vec3 vN,vV;')}void main(){l=leid;${HREYFA()}}`,
    fragmentShader: `uniform vec3 c;uniform float p[5],s;varying float l;varying vec3 vN,vV;void main(){float d=max(0.,dot(normalize(vN),normalize(vV))),b=0.;for(int i=0;i<5;i++){float x=p[i]-l;b+=step(0.,p[i])*smoothstep(-.03,.0,x)*(1.-smoothstep(.0,.42,x));}gl_FragColor=vec4(c*(.4+.6*d)+c*b*2.6+vec3(b*.7),clamp(s+b,0.,1.));${LOK}` })
}
/** Líffæri sem getur bylgjast (uP), þanist (uV), fölnað þegar blóðið fer (uF) og lýst (uB). */
export function liffaeraefni(g: Vefjagerd) {
  const m = vefjaefni(g), f = m.onBeforeCompile, u = { uP: { value: 0 }, uV: { value: 0 }, uF: { value: 0 }, uTimi, uB: { value: 0 }, uBc: { value: new THREE.Color(g.a) } }
  m.userData.f = u; m.customProgramCacheKey = () => `flottaliff${(g.blodrur ?? 0) > 0}`
  m.onBeforeCompile = (s, r) => {
    f.call(m, s, r); Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('varying vec3 vO;', 'varying vec3 vO;uniform float uP,uV,uTimi;').replace('vO=position;', 'vO=position;transformed+=normal*(uV+uP*.07*sin(position.y*5.5+position.x*3.+uTimi*4.));')
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;uniform float uF,uB;uniform vec3 uBc;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uBc*uB*(.4+1.6*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.));').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)))*vec3(1.02,.98,1.08)*1.25,uF*.72);')
  }
  return m
}
export function lungaefni() {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color('#ff9a90') }, k: { value: 0 } },
    vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: `uniform vec3 c;uniform float k;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.7);gl_FragColor=vec4(c*(1.+k),.07+f*.5+k*.1);${LOK}` })
}
/** Föt úr húðlíkaninu. Brúnin er skorin í hvíldarstöðu svo hún er bein og fylgir líkamanum. x víkkar skálmarnar. */
export function fataefni(litur: string, rond: string, ut: number, skera: string, x = 0) {
  const m = new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.75, envMapIntensity: 0.35, side: THREE.DoubleSide }), uR = { value: new THREE.Color(rond) }
  m.customProgramCacheKey = () => `flottafot${skera}${x}`
  m.onBeforeCompile = (s) => {
    s.uniforms.uR = uR
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvR=position;transformed+=normal*(${ut.toFixed(3)}${x ? `+${x.toFixed(3)}*smoothstep(-1.4,-3.3,position.y)*(1.+.25*sin(position.x*17.+position.z*13.))` : ''});`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;uniform vec3 uR;').replace('#include <color_fragment>', `#include <color_fragment>\n{float r=0.;${skera}diffuseColor.rgb=mix(diffuseColor.rgb,uR,r);}`)
  }
  return m
}
