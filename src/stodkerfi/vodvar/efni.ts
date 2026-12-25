import * as THREE from 'three'
import { grindefni } from '../sameiginlegt/grindefni'
import { N, NR } from './likan'

export const LITIR = { s: '#ffb14a', l: '#4fb4ff', k: '#c792ff' } as const
/** Innöndun þenur brjóstkassann í báðum efnum á sama hátt. */
const ANDA = `uniform float uAn;vec3 anda(vec3 p,vec4 si,vec4 sw){float w=dot(sw,vec4(equal(si,vec4(1.))));float k=uAn*w*smoothstep(-.3,1.1,p.y)*(1.-smoothstep(2.9,3.6,p.y));return p+vec3(p.x*.085,.07,max(0.,p.z-.1)*.11)*k;}`
export const AN = { value: 0 }
/** Hve mikið sinarnar í virkum vöðvum lýsa (0–1) og hvar hásin vinstri fótar er slitin: hæð, hálf breidd bils og hve langt hún hefur gliðnað. */
export const SIN = { value: 0 }, SLIT = { value: new THREE.Vector3(-9.8, 0.2, 0) }
/** Rifa í einum vöðva vinstra megin: miðja og stærð í hvíldarstöðu, og svo númer vöðvans og hve mikið er rifið (0–1). */
export const RIFA = { value: new THREE.Vector4(0, 0, 0, 1) }, RIFI = { value: new THREE.Vector2(-1, 0) }
const OHAD = { value: new THREE.Vector2(-1, 0) }, HEIL = { value: new THREE.Vector3() }, KALFAR = { value: new THREE.Vector4(NR.kalf_innri, NR.kalf_ytri, NR.solavodvi, NR.hasin) }
export interface Stodutafla { gogn: Float32Array; tex: THREE.DataTexture }
/** Ein lína á vöðva: sýnileiki, virkni, tegund (0 styttist, 1 lengist, 2 heldur), deyfing. */
export function stodutafla(): Stodutafla { const gogn = new Float32Array(N * 4), tex = new THREE.DataTexture(gogn, N, 1, THREE.RGBAFormat, THREE.FloatType); tex.needsUpdate = true; return { gogn, tex } }
export function vodvaefni(t: Stodutafla, thind: number, hlid = 0) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.32, clearcoatRoughness: 0.42, envMapIntensity: 0.35 })
  const u = { tS: { value: t.tex }, uAn: AN, uT: { value: 0 }, uTh: { value: thind }, cS: { value: new THREE.Color(LITIR.s) }, cL: { value: new THREE.Color(LITIR.l) }, cK: { value: new THREE.Color(LITIR.k) }, uVal: { value: -1 }, uSi: SIN, uSl: hlid ? HEIL : SLIT, uKa: KALFAR, uRv: RIFA, uRi: hlid ? OHAD : RIFI }
  m.userData.u = u; m.customProgramCacheKey = () => 'vodvi3'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 aA;attribute vec3 aQ;attribute float aId;uniform sampler2D tS;uniform vec3 cS;uniform vec3 cL;uniform vec3 cK;uniform float uTh;uniform float uVal;varying vec3 vA;varying vec3 vQ;varying vec4 vS;varying vec3 vC;varying float vVal;uniform vec3 uSl;uniform vec4 uKa;varying float vSl;uniform vec4 uRv;uniform vec2 uRi;varying float vRf;${ANDA}`)
      .replace('#include <begin_vertex>', `vec4 st=texelFetch(tS,ivec2(int(aId+.5),0),0);vS=st;vA=aA;vQ=aQ;vC=st.z<.5?cS:st.z<1.5?cL:cK;vVal=abs(aId-uVal)<.5?1.:0.;
vec3 transformed=anda(position,skinIndex,skinWeight);
if(abs(aId-uTh)<.5)transformed.y-=uAn*.42*smoothstep(1.35,.35,length(vec2(position.x*.95,(position.z-1.25)*1.2)));
transformed+=objectNormal*(st.y*.07*aA.z*(st.z<.5?1.:.45)+(1.-st.x)*.12);
vRf=9.;if(uRi.y>.001&&abs(aId-uRi.x)<.5){vRf=length((position-uRv.xyz)*mix(vec3(1.,.6,1.),vec3(.45,1.15,.45),smoothstep(.9,1.,uRi.y)*step(.3,uRv.w)))/uRv.w;transformed-=objectNormal*.07*uRi.y*exp(-vRf*vRf*2.5);}
vSl=9.;if(uSl.z>.001&&any(lessThan(abs(uKa-aId),vec4(.5)))){transformed.y+=uSl.z*.34*(1.-smoothstep(-8.6,-6.2,position.y))*smoothstep(uSl.x-.1,uSl.x+.1,position.y);if(abs(aId-uKa.w)<.5)vSl=abs(position.y-uSl.x)/uSl.y;}
if(st.x<.012)transformed=vec3(0.);`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vA;varying vec3 vQ;varying vec4 vS;varying vec3 vC;varying float vVal;uniform float uT;uniform float uSi;uniform vec3 uSl;varying float vSl;uniform vec2 uRi;varying float vRf;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float rif=uRi.y*(.3+1.1*vn(vQ*vec3(34.,5.,34.))+.25*vn(vQ*90.));if(uRi.y>.9&&vRf<rif)discard;
if(vS.x<.99&&fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)>vS.x)discard;
if(uSl.z>.2&&vSl<.55+.9*vn(vQ*vec3(60.,14.,60.)))discard;
float f1=vn(vQ*21.),f2=vn(vQ*58.),fh=f1*.6+f2*.4;
vec3 kj=vec3(.34,.045,.036)*(.5+.55*f1+.5*f2),si=vec3(.6,.5,.38)*(.72+.4*f2);
float sn=smoothstep(.2,.75,vA.y+(f1-.5)*.3);vec3 gr=mix(kj,si,sn);
gr=mix(gr,gr*.2+vec3(.012,.01,.014),vS.w);
diffuseColor.rgb=mix(gr,mix(vC*vC*.62,vec3(.75,.62,.44),sn*.65)*(.62+.6*fh),vS.y*.82);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.25+vec3(.05,.03,.02),vVal);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.66,.26)*(.55+.6*f2),uSi*sn*(.25+.75*vS.y));if(uSl.z>.2)diffuseColor.rgb=mix(vec3(.5,.05,.03),diffuseColor.rgb,smoothstep(1.,2.4,vSl));if(uRi.y>.001){diffuseColor.rgb=mix(vec3(.42,.02,.02),diffuseColor.rgb,smoothstep(rif*.9,rif*1.7+.25,vRf));diffuseColor.rgb=mix(vec3(.05,.002,.004)+vec3(.3,.06,.04)*pow(vn(vQ*vec3(80.,3.,80.)),5.),diffuseColor.rgb,smoothstep(rif*.72,rif*.86,vRf));}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 kx=dFdx(-vViewPosition),ky=dFdy(-vViewPosition),r1=cross(ky,normal),r2=cross(normal,kx);float kd=dot(kx,r1),hh=.012*fh*(1.-.6*sn);vec3 gq=sign(kd)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(kd)*normal-gq);}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance+=smoothstep(rif*.8,rif*1.6+.01,vRf)*vC*vS.y*(.1+.16*pow(.5+.5*sin(vA.x*9.+uT*(vS.z<.5?5.:vS.z<1.5?-3.:0.)),3.))*(1.-.6*sn)+vec3(1.,.62,.2)*uSi*sn*vS.y*.3;`)
  }
  return m
}
/** Bein með ljómandi blettum þar sem valinn vöðvi festist. uF: xyz staður, w stærð (mínus fyrir festu). */
export function festubein(litur = '#a8956f') {
  const u = { uF: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, 99, 0, 0)) }, uAn: AN }
  const m = grindefni({ litur, haus: ANDA, hnutar: 'transformed=anda(position,skinIndex,skinWeight);', fhaus: 'uniform vec4 uF[16];', u, lykill: 'festa',
    litun: 'float fU=0.,fI=0.;vec3 gP=vec3(abs(gO.x),gO.yz);for(int i=0;i<16;i++){float d=1.-smoothstep(.35,1.,distance(gP,uF[i].xyz)/max(.001,abs(uF[i].w)));if(uF[i].w>0.)fU=max(fU,d);else fI=max(fI,d);}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.75,.62),fU);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.42,.12),fI);' })
  return m
}
