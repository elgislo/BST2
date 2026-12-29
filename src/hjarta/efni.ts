import * as THREE from 'three'
import { SLAG_GLSL, U } from './hringur'

export type Hopur = 'gatt' | 'hvolf' | 'aed'
/** Kringlótt gat á vegginn fyrir framan það sem er valið. s er stefnan út að áhorfanda. inni: myndavélin er inni í hjartanu. */
export const GAT = { uGat: { value: new THREE.Vector3() }, uGatS: { value: new THREE.Vector3(0.62, -0.02, 0.78).normalize() }, uGatR: { value: 0 }, uInni: { value: 0 } }
const d = new THREE.Vector3()
export const iGati = (p: THREE.Vector3) => { d.copy(p).sub(GAT.uGat.value); const h = d.dot(GAT.uGatS.value); return h > 0 && d.addScaledVector(GAT.uGatS.value, -h).length() < GAT.uGatR.value }
const HAVADI = /* glsl */ `
float ha(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float suð(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
 return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z); }`.replaceAll('suð', 'sud')

// Hvenær rafboðið nær hverjum stað í vöðvanum (s frá SA-hnút). Gáttir út frá SA-hnút, hvolf frá broddi og upp.
const VIRKJUN = /* glsl */ `
float bodtimi(vec3 p, float hopur){
  if(hopur<.5) return distance(p, vec3(-.36,.40,.0))/1.0*.085;
  float d=dot(p-BASI,AS);
  return .145+clamp(1.-d/.82,0.,1.)*.058;
}
float bod(float ta, float hopur){ float x=(hopur<.5?uT:uTh)-ta; return x<0.?0.:exp(-x/.045)*smoothstep(0.,.006,x); }`

/** Glært efni sem lýsist á brúnum. */
export function gler(litur: string, afl: number, hopur: Hopur) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { ...U, uLitur: { value: new THREE.Color(litur) }, uStyrkur: { value: 0 }, uAfl: { value: afl }, uHopur: { value: hopur === 'gatt' ? 0 : hopur === 'hvolf' ? 1 : 2 }, uValid: { value: 0 } },
    vertexShader: `${SLAG_GLSL}${VIRKJUN}
      uniform float uAfl,uHopur; varying vec3 vN; varying vec3 vV; varying float vB;
      void main(){ vec3 p=slag(position,uAfl); vec4 m=modelViewMatrix*vec4(p,1.); vN=normalize(normalMatrix*normal); vV=normalize(-m.xyz);
        vB = uHopur<1.5 ? bod(bodtimi(position,uHopur),uHopur)*uRaf : 0.; gl_Position=projectionMatrix*m; }`,
    fragmentShader: `uniform vec3 uLitur; uniform float uStyrkur,uValid; varying vec3 vN; varying vec3 vV; varying float vB;
      void main(){ float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.); float a=(.05+f*.75)*uStyrkur;
        vec3 c=mix(uLitur,vec3(1.),uValid*.3)*(1.+uValid*.8); a=mix(a,min(1.,a*1.6+.12),uValid);
        c=mix(c,vec3(1.,.82,.35)*1.6,clamp(vB,0.,1.)); a=max(a,vB*(.25+f*.6));
        gl_FragColor=vec4(c,a); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace('; #include', ';\n#include'),
  })
}

/** Vott, lýst efni fyrir vefi. Bakhliðar eru sléttlitaðar svo skurðflötur sýnist fylltur. */
export function hold(litur: string, afl: number, hopur: Hopur, o: { klippa?: THREE.Plane; vodvi?: boolean; loka?: Loka } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.32, side: THREE.DoubleSide, envMapIntensity: 0.38, clippingPlanes: o.klippa ? [o.klippa] : [] })
  const eigin = { uAfl: { value: afl }, uHopur: { value: hopur === 'gatt' ? 0 : hopur === 'hvolf' ? 1 : 2 }, uValid: { value: 0 }, uSkurdur: { value: new THREE.Color(litur).lerp(new THREE.Color('#ffb7a6'), 0.35) },
    lMid: { value: new THREE.Vector3(...(o.loka?.mid ?? [0, 0, 0])) }, lAs: { value: new THREE.Vector3(...(o.loka?.as ?? [0, 1, 0])).normalize() }, lLen: { value: o.loka?.len ?? 1 } }
  m.userData = eigin
  m.customProgramCacheKey = () => `hold-${!!o.vodvi}-${o.loka?.gerd ?? ''}-${!!o.klippa}`
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, eigin, GAT)
    const loka = o.loka ? `
      { vec3 r=p0-lMid; float h=dot(r,lAs); vec3 t=r-lAs*h; float w=smoothstep(0.,1.,clamp(h/lLen,0.,1.));
        ${o.loka.gerd === 'av' ? 'float k=uAv; t*=mix(mix(1.,.1,w),1.,k); h*=mix(.62,1.,k);' : 'float k=uHalfmana; t*=mix(mix(1.,.18,w),mix(1.,1.12,w),k); h*=mix(.7,1.05,k);'}
        p0=lMid+lAs*h+t; }` : ''
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${SLAG_GLSL}${VIRKJUN}\nuniform float uAfl,uHopur,lLen; uniform vec3 lMid,lAs; varying vec3 vP; varying float vB;`)
      .replace('#include <begin_vertex>', `vec3 p0=position;${loka} vec3 transformed=slag(p0,uAfl); vP=position; vB=uHopur<1.5?bod(bodtimi(position,uHopur),uHopur)*uRaf:0.;`)
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${HAVADI}\nuniform float uValid,uGatR,uInni; uniform vec3 uSkurdur,uGat,uGatS; varying vec3 vP; varying float vB;`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nif(uInni>.5){ if(length(vViewPosition)<.085) discard; float rakir=sud(vec3(vP.x*34.,vP.y*60.,vP.z*34.))*.5+sud(vP*110.)*.25; diffuseColor.rgb*=.55+.6*rakir; }\n${o.klippa ? '{ vec3 gd=vP-uGat; float gh=dot(gd,uGatS); if(uGatR>.01 && gh>0. && length(gd-gh*uGatS)<uGatR*(1.+.1*(sud(vP*9.)-.5))) discard; }' : ''}\n${o.vodvi ? 'float trefjar=sud(vec3(vP.x*9.+vP.y*16.,vP.y*7.-vP.x*13.,vP.z*20.))*.6+sud(vP*46.)*.4; diffuseColor.rgb*=.7+.55*trefjar; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.66,.38),smoothstep(.62,.8,sud(vP*5.+3.))*.22);' : ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uValid*${o.loka ? '.22' : '.6'}+vec3(1.,.72,.25)*vB*1.3;`)
      .replace('#include <opaque_fragment>', `${o.klippa ? 'if(!gl_FrontFacing && uInni<.5){ float g=sud(vP*30.)*.16+sud(vP*vec3(70.,24.,50.))*.12; outgoingLight=uSkurdur*(.42+g)+vec3(1.,.72,.25)*vB*.7; }' : ''}\noutgoingLight*=mix(1.,.05+1.25*exp(-length(vViewPosition)*2.1),uInni);\n#include <opaque_fragment>`)
  }
  return m
}
export interface Loka { gerd: 'av' | 'halfmana'; mid: [number, number, number]; as: [number, number, number]; len: number }
