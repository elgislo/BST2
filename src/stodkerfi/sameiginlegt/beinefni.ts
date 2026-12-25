import * as THREE from 'three'
import SVID from './beinsvid.json'

export type Beinnafn = keyof typeof SVID
let sott: Promise<ArrayBuffer> | null = null
const aferdir: Partial<Record<Beinnafn, THREE.Data3DTexture>> = {}
/** Fjarlægð frá yfirborði beinsins í þrívíðu neti. Skráin er sótt einu sinni og fyllt inn í áferðina þegar hún kemur. */
function svid(n: Beinnafn) {
  if (aferdir[n]) return aferdir[n]!
  const h = SVID[n], N = h.d[0] * h.d[1] * h.d[2], t = new THREE.Data3DTexture(new Uint8Array(N), ...(h.d as [number, number, number]))
  t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; aferdir[n] = t
  sott ??= fetch('./models/stod-bein.bin').then((r) => r.arrayBuffer())
  sott.then((b) => { (t.image.data as Uint8Array).set(new Uint8Array(b, h.h, N)); t.needsUpdate = true }).catch(() => { sott = null; delete aferdir[n] })
  return t
}
export interface Beinval {
  /** Þykkt þétta beinsins neðst og efst og hæðirnar sem breytingin liggur á milli. */ thykkt?: [number, number, number, number]
  /** Bjálkar á hverja einingu. */ K?: number; dypt?: number
  /** Neðan við þessa hæð er mergholið tómt af bjálkum. */ hol?: number
  /** Miðja bjálka sem raðast eftir kraftlínum eins og í lærleggshálsi. */ pol?: [number, number, number]
  brjosk?: [number, number, number, number]
}
/** Bein sem hægt er að skera með fleti. Litarinn gengur inn í skurðinn og finnur þétt bein, bjálka og merg. u: nN, nD skurðflötur; nW bjálkaþykkt; nM mergur 0 rauður–1 gulur; nKr kraftlitir. */
export function beinefni(nafn: Beinnafn, v: Beinval = {}) {
  const h = SVID[nafn], m = new THREE.MeshPhysicalMaterial({ color: '#d3bd94', roughness: 0.6, clearcoat: 0.16, clearcoatRoughness: 0.5, envMapIntensity: 0.25, side: THREE.DoubleSide })
  const u = {
    nS: { value: svid(nafn) }, nMn: { value: new THREE.Vector3(...(h.mn as [number, number, number])) }, nMx: { value: new THREE.Vector3(...(h.mx as [number, number, number])) },
    nN: { value: new THREE.Vector3(0, 0, 1) }, nD: { value: 9 }, nT: { value: new THREE.Vector4(...(v.thykkt ?? [0.02, 0.02, 0, 1])) }, nK: { value: v.K ?? 90 }, nH: { value: v.dypt ?? 0.07 }, nW: { value: new THREE.Vector3(0.4, 0.4, 0.34) },
    nHol: { value: v.hol ?? -99 }, nC: { value: new THREE.Vector3(...(v.pol ?? [0, 0, 0])) }, nP: { value: v.pol ? 1 : 0 }, nM: { value: 0 }, nKr: { value: 0 }, nTh: { value: 1 }, nBr: { value: new THREE.Vector4(...(v.brjosk ?? [0, 0, 0, 0])) },
  }
  m.userData.u = u; m.customProgramCacheKey = () => 'beinskurdur'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 nO,nE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nnO=position;nE=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler3D;
varying vec3 nO,nE;uniform sampler3D nS;uniform vec3 nMn,nMx,nN,nW,nC;uniform vec4 nT,nBr;uniform float nD,nK,nH,nHol,nP,nM,nKr,nTh;uniform mat4 modelViewMatrix,projectionMatrix;uniform mat3 normalMatrix;
float nFj(vec3 p){return texture(nS,(p-nMn)/(nMx-nMn)).r*.3355-.0842;}
float nTk(vec3 p){return mix(nT.x,nT.y,smoothstep(nT.z,nT.w,nHol>-50.?abs(p.y+.05):p.y))*nTh;}
vec3 nV(vec3 q){return vec3(sin(dot(q,vec3(.31,.53,-.42))+1.)+sin(dot(q,vec3(-.67,.21,.59))+4.),sin(dot(q,vec3(.47,-.36,.51))+2.)+sin(dot(q,vec3(.23,.71,.33))+.5),sin(dot(q,vec3(-.52,.44,.37))+3.)+sin(dot(q,vec3(.61,.17,-.55))+5.));}
vec3 nR;// styrkur bjálkahópanna þriggja
float nBj(vec3 p){vec3 q=p*nK;if(nP>.5){vec2 r=p.xy-nC.xy;q=vec3(length(r)*nK,atan(r.y,r.x)*nK*.62,p.z*nK);}
 float mj=nP>.5?.55:1.;q+=mj*.72*nV(q)+mj*.24*nV(q.yzx*2.3+7.);vec3 a=sin(q);a*=a;float w=nHol>-50.?smoothstep(nHol-.12,nHol+.5,abs(p.y+.05)):1.;w*=.86+.14*sin(dot(q,vec3(.83,.61,.7)));
 nR=vec3(nW.x-sqrt(a.y+a.z),nW.y-sqrt(a.x+a.z),nW.z-sqrt(a.x+a.y))-(1.-w)*.75;return max(nR.x,max(nR.y,nR.z))/nK;}
float nFa(vec3 p){return max(nTk(p)-nFj(p),nBj(p));}
vec3 nNo,nHi,nLi;float nGl;bool nCap;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
nCap=false;nGl=0.;if(dot(nO,nN)>nD)discard;
if(!gl_FrontFacing){vec3 rd=normalize(nO-nE);float dn=dot(rd,nN);if(dn>-1e-4)discard;vec3 p0=nE+rd*((nD-dot(nE,nN))/dn);if(nFj(p0)<-.009)discard;nCap=true;
 float L=min(nH/-dn,distance(nO,p0)),st=L/26.,t=0.;bool hit=false;for(int i=0;i<26;i++){if(nFa(p0+rd*t)>0.){hit=true;break;}t+=st;}
 if(hit&&t>0.){float a=t-st,b=t;for(int i=0;i<4;i++){float c=(a+b)*.5;if(nFa(p0+rd*c)>0.)b=c;else a=c;}t=b;}
 nHi=p0+rd*(hit?t:L);float dj=t*-dn/nH,sk=1.-.62*clamp(dj,0.,1.);
 vec3 mer=mix(vec3(.3,.012,.02),vec3(.6,.3,.045),nM);
 if(hit){float th=nTk(nHi)-nFj(nHi);bool co=th>0.;nBj(nHi);vec3 kl=nR.x>max(nR.y,nR.z)?vec3(.2,.5,1.):(nR.y>nR.z?vec3(1.,.5,.1):vec3(.8,.72,.55));
  vec3 q=nHi*620.;float o=co?.93+.07*sin(q.x+sin(q.y*.7))*sin(q.z+q.y+sin(q.x*.6)):1.;nLi=co?vec3(.6,.49,.32)*o:mix(vec3(.6,.45,.25),kl*.8,nKr);if(!co)nGl=nKr*.5;nLi*=sk;
  if(t<=0.)nNo=nN;else{float e=.0016;float f=nFa(nHi);nNo=-normalize(vec3(nFa(nHi+vec3(e,0,0))-f,nFa(nHi+vec3(0,e,0))-f,nFa(nHi+vec3(0,0,e))-f)+1e-7);}}
 else{nLi=mer*.8;nNo=normalize(nN+.25*sin(nHi*140.).yzx);}
 diffuseColor.rgb=nLi;}
else{float g=sin(nO.x*61.+sin(nO.y*37.))*sin(nO.z*53.+nO.y*29.);diffuseColor.rgb*=1.+.05*g;if(nBr.w>0.){float b=smoothstep(nBr.w,nBr.w-.03,distance(nO,nBr.xyz));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.88,.93),b);}}`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(nCap){normal=normalize(normalMatrix*nNo);nonPerturbedNormal=normal;}')
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\nif(nCap)clearcoatNormal=normal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(nCap)totalEmissiveRadiance+=nLi*(.03+nGl);')
      .replace('#include <logdepthbuf_fragment>', '#include <logdepthbuf_fragment>\ngl_FragDepth=gl_FragCoord.z;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif(nCap){vec4 c=projectionMatrix*modelViewMatrix*vec4(nHi,1.);gl_FragDepth=c.z/c.w*.5+.5;}')
  }
  return m
}
/** Beygir langt form um miðju sína. Lengdin liggur eftir y formsins og álagið í átt nA. uB er sveigja, uR rofnað 0–1. */
export function beygjuefni(hL: number, att: [number, number, number], x: THREE.MeshPhysicalMaterialParameters = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#d3bd94', roughness: 0.6, clearcoat: 0.16, clearcoatRoughness: 0.5, envMapIntensity: 0.25, side: THREE.DoubleSide, ...x })
  const u = { uB: { value: 0 }, uR: { value: 0 }, uL: { value: hL }, uA: { value: new THREE.Vector3(...att) }, uS: { value: 0 }, uG: { value: 0 } }
  m.userData.u = u; m.customProgramCacheKey = () => 'beygja'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uB,uR,uL;uniform vec3 uA;varying vec3 uO;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{float y=position.y/uL,h=mix(-2.*y,-sign(y),uR)*uB/uL;float c=dot(objectNormal,uA);objectNormal=normalize(objectNormal-vec3(0,1,0)*h*c);}')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nuO=position;{float y=position.y/uL,f=mix(1.-y*y,1.-abs(y),uR)*uB,h=mix(-2.*y,-sign(y)*smoothstep(0.,.02,abs(y)),uR)*uB/uL;transformed+=uA*f;transformed.y-=h*dot(position,uA);}')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uR,uS,uG;uniform vec3 uA;varying vec3 uO;')
      .replace('#include <color_fragment>', `#include <color_fragment>
{float d=dot(uO,uA);if(uR>.02){float j=.035*sin(uO.x*47.+uO.z*31.)+.02*sin(uO.x*113.-uO.z*71.);if(abs(uO.y-j)<uR*(.012+max(0.,d+.12)*.18))discard;}
float g=sin(uO.x*61.+sin(uO.y*37.))*sin(uO.z*53.+uO.y*29.);diffuseColor.rgb*=1.+.05*g;
float sp=uS*exp(-uO.y*uO.y*1.6);diffuseColor.rgb=mix(diffuseColor.rgb,d>0.?vec3(1.,.42,.12):vec3(.2,.5,1.),clamp(sp*abs(d)*5.,0.,.85));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.72,.62),uG);if(!gl_FrontFacing)diffuseColor.rgb*=vec3(.62,.3,.26);}`)
  }
  return m
}
