import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, V } from '../sameiginlegt/form'

/** Brot sem grær. d er dagar frá broti, hreyfing 1 ef brotið fær ekki að vera kyrrt, stig 1 meðan stigið er í fótinn. */
export const GR = { d: 0, hreyfing: 0, stig: 0 }
/** Sleði 0–100 yfir í daga, þéttari í byrjun. */
export const dagar = (x: number) => { const P: [number, number][] = [[0, 0], [20, 7], [42, 21], [64, 70], [82, 200], [100, 720]]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, b] = P[i - 1], [c, e] = P[i], k = (x - a) / (c - a); return b + (e - b) * k ** 1.3 } return 720 }
/** Styrkur miðað við heilt bein. Einföldun til að sýna röðina, ekki mælingar. */
export const styrkur = (d: number, h: number) => { const s = 0.02 + 0.1 * mjuk(4, 21, d) + 0.6 * mjuk(20, 90, d) + 0.28 * mjuk(80, 600, d); return h ? Math.min(0.12, s) : s }
function brotefni() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5, envMapIntensity: 0.25 })
  const u = { gD: { value: 0 }, gB: { value: 0 }, gH: { value: 0 } }
  m.userData.u = u; m.customProgramCacheKey = () => 'brotgroandi'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gO,gE;').replace('#include <begin_vertex>', '#include <begin_vertex>\ngO=position;gE=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 gO,gE;uniform float gD,gB,gH;uniform mat3 normalMatrix;uniform mat4 modelViewMatrix,projectionMatrix;
float nz(vec3 p){return sin(p.x*5.+sin(p.y*4.))*sin(p.z*5.3+sin(p.x*3.+1.))+.5*sin(p.y*9.+p.x*7.)*sin(p.z*11.);}
float lg(float a,float b){return smoothstep(a,b,gD);}
vec3 bey(vec3 p){p.x-=gB*(1.-abs(p.y)/2.7);return p;}
float bul(float y){float k=.2*(1.-lg(0.,1.)*.0)*(1.-lg(5.,12.))+.40*lg(5.,18.)*(1.-(1.-gH)*.9*lg(75.,640.));return k*exp(-y*y/(.36+.5*lg(5.,40.)));}
float yf(vec3 q){return q.y-.34*q.x-.07*sin(q.x*13.+q.z*7.)-.045*sin(q.x*29.-q.z*17.);}
float D(vec3 p){vec3 q=bey(p);float r=length(q.xz),R=.66+.012*nz(q*1.3)+bul(q.y)*(1.+.22*nz(q*1.1+3.));return max(max(r-R,q.z),abs(p.y)-2.5);}
float trab(vec3 p,float w){vec3 q=p*17.;q+=1.05*(sin(q.yzx*.53+vec3(1,4,2))+sin(q.zxy*.71+vec3(3,.5,5)))+.5*sin(q.zxy*1.7+q.yzx*.4);vec3 a=sin(q);a*=a;w*=.8+.35*sin(dot(p,vec3(5.,3.,7.)));return max(w-sqrt(a.y+a.z),max(w-sqrt(a.x+a.z),w-sqrt(a.x+a.y)))/17.;}
// Vefur á stað: x tegund (0 mergur, 1 þétt bein, 2 blóð, 3 brjósk, 4 trefjabein), y bjálkaþykkt.
vec2 vef(vec3 p){vec3 q=bey(p);float f=yf(q),r0=length(q.xz),upp=step(0.,f),of=.055*upp*(1.-.8*lg(120.,600.));vec3 b=q;b.x-=of;float r=length(b.xz),n=nz(q*2.1),gap=.075+.05*lg(3.,20.);
 bool rr=r>.415+.01*n&&r<.655+.09*max(lg(200.,600.)*(1.-gH),smoothstep(1.,1.3,abs(q.y)));bool gat=abs(f)<gap;float lok=gH>.5?.34+.05*n:0.;
 float lim=mix(1.35,-.35,smoothstep(8.,62.,gD))+.12*n-.22*smoothstep(.25,.0,abs(r-.62));lim=max(lim,lok);float end=lg(90.,520.)*(1.-gH);
 if(rr&&!gat)return vec2(1.,0.);
 if(r<.415&&abs(f)>.42+.05*n+.35*lg(5.,30.)*(1.-end))return vec2(0.,.15);
 if(abs(f)>lim&&gD>7.){if(rr&&end>.35)return vec2(1.,0.);if(r<.415&&r<.43*end+.03*n)return vec2(0.,.15);return vec2(4.,mix(.62,.95,end));}
 return vec2(gD<6.5+2.*n?2.:3.,0.);}
vec3 gHit,gNo,gLi;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{vec3 rd=normalize(gO-gE);float t=0.;bool hit=false;for(int i=0;i<90;i++){float d=D(gO+rd*t);if(d<.0015){hit=true;break;}t+=d*.7;if(t>4.5)break;}if(!hit)discard;
vec3 p=gO+rd*t;float e=.004,f=D(p);gNo=normalize(vec3(D(p+vec3(e,0,0))-f,D(p+vec3(0,e,0))-f,D(p+vec3(0,0,e))-f)+1e-7);vec2 v=vef(p-rd*-.004);gHit=p;vec3 q=bey(p);float n=nz(q*6.),k=1.;
bool ut=length(q.xz)>.6&&gNo.z<.8;
if(v.x<.5||v.x>3.5){float w=v.x<.5?.23:v.y;float s=0.;bool h=false;vec3 a=p;for(int i=0;i<16;i++){a=p+rd*s;if(trab(bey(a),w)>0.){h=true;break;}s+=.0095;}
 k=1.-.6*clamp(s/.15,0.,1.);if(h){gHit=a;if(s>0.){float g=trab(bey(a),w);gNo=-normalize(vec3(trab(bey(a+vec3(e,0,0)),w)-g,trab(bey(a+vec3(0,e,0)),w)-g,trab(bey(a+vec3(0,0,e)),w)-g)+1e-7);}gLi=(v.x>3.5?mix(vec3(.6,.42,.21),vec3(.54,.41,.24),lg(90.,500.)):vec3(.5,.37,.2))*k;}else gLi=v.x<.5?vec3(.5,.2,.03)*.8:vec3(.36,.05,.05)*.85;}
else if(v.x<1.5){float r=length(q.xz);gLi=vec3(.54,.42,.25)*(.94+.05*sin(r*130.)*step(.5,gNo.z)+.03*n);}
else if(v.x<2.5){float fb=smoothstep(.06,.0,abs(sin(q.x*19.+3.*sin(q.y*7.))*sin(q.y*23.+2.*sin(q.x*11.))));gLi=mix(vec3(.2,.004,.01),vec3(.42,.1,.07),fb*lg(.3,3.)*.8)*(1.+.12*n);gLi=mix(gLi,vec3(.5,.2,.17),lg(3.,8.)*.7);}
else{float c=smoothstep(.45,.2,length(fract(q.xy*13.+.35*sin(q.yx*17.))-.5));vec3 br=gH>.5?mix(vec3(.17,.3,.39),vec3(.45,.2,.17),lg(20.,120.)):vec3(.15,.3,.4);gLi=mix(br,vec3(.42,.6,.7),c*.4)*(1.+.06*n);}
if(ut)gLi*=.97+.04*n;diffuseColor.rgb=gLi;}`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(normalMatrix*gNo);nonPerturbedNormal=normal;')
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\nclearcoatNormal=normal;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gLi*.04;')
      .replace('#include <logdepthbuf_fragment>', '#include <logdepthbuf_fragment>\ngl_FragDepth=gl_FragCoord.z;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n{vec4 c=projectionMatrix*modelViewMatrix*vec4(gHit,1.);gl_FragDepth=c.z/c.w*.5+.5;}')
  }
  return m
}
export function Brot() {
  const m = useMemo(brotefni, []), mA = useMemo(() => efni('#d02a36'), []), mB = useMemo(() => efni('#b8557d'), []), mO = useMemo(() => efni('#f29a35', { emissiveIntensity: 0.15 }), []), mOr = useMemo(() => efni('#ffb347', { emissiveIntensity: 0.6 }), [])
  const F = useMemo(() => {
    const ae = Array.from({ length: 10 }, (_, i) => { const s = i % 2 ? 1 : -1, y = (i - 4.5) * 0.2, h = 0.3 + 0.35 * slembi(i); return pipa([V(s * 0.98, y * 1.5 + 0.3 * (y > 0 ? 1 : -1), 0.03), V(s * 0.82, y * 1.2, 0.05), V(s * (0.72 - h * 0.35), y * 0.9 + 0.05, 0.03), V(s * (0.6 - h), y * 0.65, 0.02)], 0.017, 50, 8) })
    return { ae, brj: saman([kula([0, 0, 0], [0.11, 0.075, 0.09], 18, 12), kula([0.07, 0, 0.03], 0.065), kula([-0.06, 0.01, -0.03], 0.07), kula([0, 0.0, 0.07], 0.06)]), byg: new THREE.CapsuleGeometry(0.034, 0.04, 6, 12), or: saman([new THREE.ConeGeometry(0.16, 0.3, 28).rotateX(Math.PI), new THREE.CylinderGeometry(0.06, 0.06, 0.4, 20).translate(0, 0.32, 0)]), box: new THREE.BoxGeometry(2.7, 5, 1.35).translate(0, 0, -0.67) }
  }, [])
  const d = useRef(0), b = useRef(0), or = useRef<THREE.Mesh>(null), t = useRef(0), hr = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += dt; d.current += (GR.d - d.current) * (1 - Math.exp(-dt * 5)); hr.current += (GR.hreyfing - hr.current) * (1 - Math.exp(-dt * 5))
    const s = styrkur(d.current, GR.hreyfing), mb = GR.stig ? Math.min(0.6, 0.055 / s) : 0; b.current += (mb - b.current) * (1 - Math.exp(-dt * 7))
    const u = m.userData.u; u.gD.value = d.current; u.gH.value = hr.current; u.gB.value = b.current + (GR.hreyfing && !GR.stig ? 0.05 * Math.sin(t.current * 3) : 0)
    or.current!.visible = GR.stig > 0; or.current!.position.y = 2.72 - 0.06 * Math.sin(t.current * 4)
  })
  const syna = (f: (x: number) => boolean) => (e: HTMLElement) => { e.style.opacity = f(d.current) ? '1' : '0' }, vx = (y: number) => u0(m) * (1 - Math.abs(y) / 2.7)
  return <group position={[0.85, 0, 0]} rotation={[0.06, -0.38, 0]} scale={1.06}>
    <mesh geometry={F.box} material={m} raycast={() => null} frustumCulled={false} />
    {F.ae.map((g, i) => <Aed key={i} g={g} m={mA} i={i} d={d} x={() => u0(m)} />)}
    {/* Beinmyndunarfrumur elta brúnina á nýja beininu, beinbrjótar slípa hnúðinn á eftir */}
    <Eintok n={70} geo={F.byg} efni={mO} f={(i, o) => { const v = mjuk(8, 14, d.current) * (1 - mjuk(60, 110, d.current)); if (v < 0.02) return false; const s = i % 2 ? 1 : -1, l = 1.35 + (-0.35 - 1.35) * mjuk(8, 62, d.current), h = GR.hreyfing ? Math.max(0.36, l) : l; if (h < 0.05 || h > 1.25) return false; const x = -0.92 + (1.84 * i) / 70, y = s * (h + 0.34 * (slembi(i) - 0.65)) + 0.2 * x; o.position.set(x + vx(y), y, 0.03 + 0.05 * slembi(i, 3)); o.rotation.z = slembi(i, 2) * 3; o.scale.setScalar(v) }} />
    <Eintok n={12} geo={F.brj} efni={mB} f={(i, o, s) => { const v = mjuk(85, 130, d.current) * (1 - mjuk(480, 700, d.current)) * (1 - GR.hreyfing); if (v < 0.02) return false; const y = (i / 11 - 0.5) * 1.5 + 0.06 * Math.sin(s * 0.5 + i), k = i % 3, q = 0.4 * (1 - 0.9 * mjuk(75, 640, d.current)) * Math.exp((-y * y) / 0.86), x = k === 0 ? 0.36 * Math.sin(i * 3) : (k === 1 ? 1 : -1) * (0.68 + q); o.position.set(x, y, k ? -0.02 : 0.03); o.rotation.set(0, 0, i + Math.sin(s + i) * 0.2); o.scale.setScalar(v * 0.95) }} />
    <mesh ref={or} geometry={F.or} material={mOr} raycast={() => null} />
    <Merki position={[0.25, 0.1, 0]} texti="Blóðkökkur" hlid={44} flokkur="lina" breyta={syna((x) => x < 5)} /><Merki position={[0.72, 0.2, 0]} texti="Mjúkur hnúður úr brjóski" hlid={44} flokkur="lina" breyta={syna((x) => x > 9 && x < 25)} /><Merki position={[0.72, 0.2, 0]} texti="Harður hnúður" hlid={44} flokkur="lina" breyta={syna((x) => x >= 25 && x < 95)} /><Merki position={[0.72, 0.62, 0]} texti="Nýtt bein" hlid={44} flokkur="lina" breyta={syna((x) => x >= 95 && x < 180)} />
    <Merki position={[-0.52, 1.7, 0]} texti="Þétt bein" hlid={-44} flokkur="lina" /><Merki position={[0, 2.05, 0]} texti="Mergur" hlid={44} flokkur="lina" /><Merki position={[-0.7, -0.35, 0]} texti="Beinbrjótar" hlid={-44} flokkur="lina" breyta={syna((x) => x > 130 && x < 560 && !GR.hreyfing)} />
  </group>
}
const u0 = (m: THREE.Material) => m.userData.u.gB.value as number
function Aed({ g, m, i, d, x }: { g: THREE.BufferGeometry; m: THREE.Material; i: number; d: React.RefObject<number>; x: () => number }) {
  const r = useRef<THREE.Mesh>(null), n = g.index!.count
  useFrame(() => { const v = mjuk(2 + i * 0.4, 13 + i * 0.6, d.current) * (1 - mjuk(110, 330, d.current)); r.current!.visible = v > 0.02; g.setDrawRange(0, Math.floor((v * n) / 6) * 6); r.current!.position.x = x() * 0.85 })
  return <mesh ref={r} geometry={g} material={m} raycast={() => null} />
}
