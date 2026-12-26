import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { GIRDING, LEID } from './flotti'
import { GOLF } from './flottahlaup'

/** Umhverfið í Flóttanum: land, himinn og það sem stendur við veginn. EIN er lengd eins metra í hermuninni í einingum líkansins. */
export const EIN = 5
const mj = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const HAED = 32
/** Hæð vegarins á hverjum stað. Brekkan upp er 118 til 172 m. */
export const haed = (m: number) => HAED * (mj(114, 176, m) - mj(188, 252, m))
/** Hæð landsins við x (einingar) og m (metra á leiðinni). Vegurinn er sléttur. */
export const land = (x: number, m: number) => { const w = mj(9, 52, Math.abs(x)), z = m * EIN; return haed(m) + w * (2.6 * Math.sin(x * 0.07 + z * 0.043) + 3.4 * Math.sin(z * 0.019 + 1) + 0.045 * (Math.abs(x) - 9)) }
const LAND = `float mj(float a,float b,float x){float k=clamp((x-a)/(b-a),0.,1.);return k*k*(3.-2.*k);}
float haed(float m){return ${HAED}.*(mj(114.,176.,m)-mj(188.,252.,m));}
float land(float x,float m){float w=mj(9.,52.,abs(x)),z=m*${EIN}.;return haed(m)+w*(2.6*sin(x*.07+z*.043)+3.4*sin(z*.019+1.)+.045*(abs(x)-9.));}`
const SUD = `float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float sud(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`
export const THOKA = '#3b2648', uX = { value: 0 }, uT = { value: 0 }
const LOK = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', cT = new THREE.Color(THOKA), TH = `vec3(${cT.r.toFixed(4)},${cT.g.toFixed(4)},${cT.b.toFixed(4)})`

export const landefni = () => new THREE.ShaderMaterial({ uniforms: { uX, uH: { value: new THREE.Vector4() } },
  vertexShader: `uniform float uX;varying vec2 q;varying float d;${LAND}void main(){vec3 p=position;float m=uX+p.z/${EIN}.;q=vec2(p.x,m*${EIN}.);p.y=${GOLF.toFixed(3)}+land(p.x,m)-haed(uX);vec4 v=modelViewMatrix*vec4(p,1.);d=-v.z;gl_Position=projectionMatrix*v;}`,
  fragmentShader: `uniform float uX;uniform vec4 uH;varying vec2 q;varying float d;${SUD}void main(){float a=abs(q.x),n=sud(q*.35),f=sud(q*2.7),g=sud(q*vec2(.05,.03));
float k=smoothstep(6.7,5.7,a+(n-.5)*1.5);vec3 gras=mix(vec3(.018,.05,.045),vec3(.05,.105,.05),n*.6+f*.4);gras=mix(gras,vec3(.13,.08,.045),smoothstep(.5,.8,g)*.65);
vec3 veg=mix(vec3(.075,.062,.08),vec3(.125,.1,.115),f*.7+n*.3);float hjol=smoothstep(.9,.3,abs(a-3.1));veg*=1.-.28*hjol;veg+=smoothstep(.9,.96,sud(q*3.6))*.07;
vec3 c=mix(gras,veg,k);
// Skuggar undir hlauparanum og hundinum og bjarminn frá líkamanum.
vec2 o=vec2(q.x,q.y-uX*${EIN}.);float s1=exp(-dot(o*vec2(.42,.3),o*vec2(.42,.3))),s2=exp(-dot((o-uH.xy)*vec2(.36,.2),(o-uH.xy)*vec2(.36,.2)));c*=1.-.72*s1-.72*s2*uH.z;c+=vec3(.1,.055,.05)*exp(-dot(o,o)*.012);
// Ljósastaurar standa vinstra megin á 24 m fresti.
float ls=mod(q.y+60.,120.)-60.;c+=vec3(.42,.23,.08)*exp(-(ls*ls+(q.x+7.)*(q.x+7.))*.012)*(.5+.8*f);
gl_FragColor=vec4(mix(c,${TH}*.62,smoothstep(45.,190.,d)),1.);${LOK}` })
export const grasefni = (L: number, bak: number) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uX, uT },
  vertexShader: `uniform float uX,uT;varying float h,d,l;attribute vec3 stad;attribute vec2 gerd;${LAND}void main(){float z=mod(stad.z-uX*${EIN}.,${L}.)-${bak}.;float m=uX+z/${EIN}.;vec3 p=position;h=p.y;p.xz*=gerd.x;float c=cos(gerd.y),s=sin(gerd.y);p.xz=vec2(p.x*c-p.z*s,p.x*s+p.z*c);p.y*=stad.y;p.x+=h*h*(.35*sin(uT*2.4+stad.x+z*.2)+.25);
p+=vec3(stad.x,${GOLF.toFixed(3)}+land(stad.x,m)-haed(uX)-.08,z);l=gerd.x;float ls=mod(m*${EIN}.+60.,120.)-60.;l+=1.6*exp(-(ls*ls+(stad.x+7.)*(stad.x+7.))*.014);vec4 v=modelViewMatrix*vec4(p,1.);d=-v.z;gl_Position=projectionMatrix*v;}`,
  fragmentShader: `varying float h,d,l;void main(){vec3 c=mix(vec3(.015,.04,.036),vec3(.11,.17,.06),h)*(.45+.5*l);gl_FragColor=vec4(mix(c,${TH}*.62,smoothstep(45.,190.,d)),1.);${LOK}` })
export const himinefni = () => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { uT },
  vertexShader: 'varying vec3 r;void main(){r=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform float uT;varying vec3 r;${SUD}
float fb(vec2 p){return sud(p)*.55+sud(p*2.1+3.)*.28+sud(p*4.3+7.)*.17;}
void main(){vec3 v=normalize(r);float a=atan(v.x,-v.z),e=v.y+.075;
vec3 c=mix(vec3(.235,.095,.135),vec3(.06,.034,.105),smoothstep(.0,.15,e));c=mix(c,vec3(.012,.012,.045),smoothstep(.08,.4,e));
c+=vec3(.5,.2,.07)*exp(-pow((a+.55)*1.5,2.))*exp(-max(e,0.)*13.)*.75;
vec2 g=vec2(a*150.,v.y*150.),i=floor(g);float s=h2(i);c+=step(.965,s)*smoothstep(.3,.0,length(fract(g)-.5+(vec2(h2(i+4.),h2(i+9.))-.5)*.5))*(.35+.65*sin(uT*(1.+2.*s)+s*60.)*.5+.3)*smoothstep(.09,.25,e)*1.1;
float nl=0.;for(int k=0;k<3;k++){float q=float(k),b=.165+.06*q+.05*sin(a*(2.1+q)+uT*.13+q*2.)+.035*sin(a*5.3-uT*.21+q),t=e-b;nl+=smoothstep(-.012,.012,t)*exp(-max(t,0.)*(15.-2.*q))*(.35+.65*sud(vec2(a*24.+q*9.+uT*.35,uT*.22)))*(.8-.2*q);}
c+=mix(vec3(.05,.55,.3),vec3(.32,.1,.5),smoothstep(.2,.42,e))*nl*.4;
float f1=.04+.10*pow(fb(vec2(a*3.4+5.,1.)),1.4)*1.35,f2=.018+.075*fb(vec2(a*4.4+1.,8.));
vec3 fj=mix(vec3(.07,.042,.1),vec3(.2,.17,.26),smoothstep(f1-.045,f1-.01,e+.02*fb(vec2(a*34.,e*50.)))*.65);c=mix(c,fj,smoothstep(.002,-.002,e-f1));
c=mix(c,${TH}*.55,smoothstep(.002,-.002,e-f2));gl_FragColor=vec4(c,1.);${LOK}` })

// ---- Hlutir við veginn. Hvert þeirra er eitt net með lit í hverjum hnút.
export type Litur = string
const B = (g: THREE.BufferGeometry, litur: Litur, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
  const n = g.index ? g.toNonIndexed() : g, c = new THREE.Color(litur); n.deleteAttribute('uv'); n.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)))
  n.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: n.attributes.position.count }, () => [c.r, c.g, c.b]).flat()), 3)); return n
}
const kassi = (l: Litur, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => B(new THREE.BoxGeometry(w, h, d), l, x, y, z, rx, ry, rz)
const sam = (L: THREE.BufferGeometry[]) => mergeGeometries(L)!
export function husnet(veggur: Litur, thak: Litur) {
  // Mænirinn liggur eftir z. Gaflarnir eru þríhyrningar með þykkt.
  const gafl = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-6, 0), new THREE.Vector2(6, 0), new THREE.Vector2(0, 5.2)]), { depth: 15.6, bevelEnabled: false }), a = Math.atan2(5.2, 6)
  const L = [kassi('#4a4550', 13, 3.4, 16.4, 0, -0.3, 0), kassi(veggur, 12, 10, 15.6, 0, 6.2, 0), B(gafl, veggur, 0, 11.2, -7.8)]
  // Bárujárn: grannir listar á veggnum gefa skugga.
  for (let i = -7; i <= 7; i++) L.push(kassi(veggur, 0.16, 9.8, 0.34, 6.06, 6.2, i * 1.02)); for (let i = -5; i <= 5; i++) L.push(kassi(veggur, 0.34, 9.8, 0.16, i * 1.08, 6.2, 7.86))
  for (const h of [1, -1]) L.push(kassi(thak, 9.2, 0.45, 17.4, h * 3.42, 13.62, 0, 0, 0, -h * a))
  L.push(kassi('#6b5a58', 1.5, 4, 1.5, -1.6, 16.6, -4), kassi('#f2ead8', 0.3, 3.4, 2.7, 6.15, 7, 3.6), kassi('#f2ead8', 0.3, 3.4, 2.7, 6.15, 7, -3.6), kassi('#f2ead8', 2.7, 3.4, 0.3, 2.9, 7, 7.95), kassi('#f2ead8', 2.7, 3.4, 0.3, -2.9, 7, 7.95), kassi('#5a2a22', 0.3, 5.6, 2.4, 6.15, 4, 0))
  return sam(L)
}
export const gluggar = () => sam([kassi('#ffc061', 0.3, 2.8, 2.1, 6.24, 7, 3.6), kassi('#ffc061', 0.3, 2.8, 2.1, 6.24, 7, -3.6), kassi('#ffd08a', 2.1, 2.8, 0.3, 2.9, 7, 8.05), kassi('#ffb552', 2.1, 2.8, 0.3, -2.9, 7, 8.05)])
export const staurnet = () => sam([B(new THREE.CylinderGeometry(0.16, 0.26, 19, 10), '#2a2630', 0, 9.5, 0), B(new THREE.CylinderGeometry(0.12, 0.12, 3.4, 8), '#2a2630', 1.5, 18.8, 0, 0, 0, Math.PI / 2 - 0.12), B(new THREE.ConeGeometry(0.75, 0.6, 16, 1, true), '#2a2630', 3.1, 18.85, 0)])
export function bjork() {
  const L = [B(new THREE.CylinderGeometry(0.2, 0.42, 11, 9), '#d8d2c8', 0, 5.5, 0, 0, 0, 0.05)], s = (i: number) => { const x = Math.sin(i * 91.7) * 4375.5; return x - Math.floor(x) }
  for (let i = 0; i < 9; i++) L.push(kassi('#2a2226', 0.5, 0.12, 0.5, 0.02 * i, 1.5 + i * 1.05, 0.1, 0, s(i) * 3, 0.1))
  for (let i = 0; i < 58; i++) { const a = s(i) * 6.28, r = 2.9 * Math.sqrt(s(i + 40)), y = 7 + 7.5 * s(i + 80), k = 1 - Math.abs(y - 10) / 7; L.push(B(new THREE.IcosahedronGeometry(1, 1), ['#c98a2a', '#a8671f', '#d9a53a', '#7f5a24'][i % 4], Math.cos(a) * r * (0.5 + k), y, Math.sin(a) * r * (0.5 + k), a, a, 0, 0.62 + s(i + 7) * 0.5, 0.5 + s(i + 9) * 0.35, 0.62 + s(i + 3) * 0.5)) }
  return sam(L)
}
export function kindarnet() {
  const L: THREE.BufferGeometry[] = [], s = (i: number) => { const x = Math.sin(i * 57.3) * 9375.5; return x - Math.floor(x) }
  for (let i = 0; i < 46; i++) { const u = 1 - (2 * (i + 0.5)) / 46, a = i * 2.39996, r = Math.sqrt(1 - u * u); L.push(B(new THREE.IcosahedronGeometry(1, 1), i % 5 ? '#d9d0c0' : '#efe8dc', Math.cos(a) * r * 1.5, 3.5 + u * 1.35, Math.sin(a) * r * 2.3, a, 0, 0, 0.62 + 0.2 * s(i), 0.6, 0.62 + 0.2 * s(i + 9))) }
  L.push(B(new THREE.IcosahedronGeometry(1, 2), '#e6dece', 0, 3.5, 0, 0, 0, 0, 1.6, 1.4, 2.4)); for (const x of [-0.8, 0.8]) for (const z of [-1.4, 1.4]) L.push(B(new THREE.CylinderGeometry(0.22, 0.17, 2.4, 8), '#6b5a5c', x, 1.2, z))
  return sam(L)
}
/** Hausinn horfir á eftir hlauparanum. */
export const kindarhaus = () => sam([B(new THREE.IcosahedronGeometry(1, 3), '#2b2226', 0, 0, 0.75, 0.35, 0, 0, 0.62, 0.66, 1.1), B(new THREE.IcosahedronGeometry(1, 2), '#efe8dc', 0, 0.62, 0.1, 0, 0, 0, 0.75, 0.5, 0.7), ...[1, -1].flatMap((h) => [B(new THREE.IcosahedronGeometry(1, 2), '#2b2226', h * 0.95, 0.25, 0.2, 0, 0, h * -0.35, 0.55, 0.2, 0.28), B(new THREE.IcosahedronGeometry(1, 2), '#fffaf0', h * 0.42, 0.28, 1.15, 0, 0, 0, 0.23, 0.25, 0.2), B(new THREE.IcosahedronGeometry(1, 2), '#0a0608', h * 0.46, 0.28, 1.32, 0, 0, 0, 0.11, 0.13, 0.08)])])
/** Girðing þvert yfir veginn: tveir staurar og slár á milli. */
export const girding = () => { const L: THREE.BufferGeometry[] = []; for (let i = -7; i <= 7; i++) L.push(kassi('#8a7460', 0.42, 3.9, 0.42, i * 4.4, 1.7, 0)); for (const y of [1.2, 2.7]) for (let i = -7; i < 7; i++) L.push(kassi(Math.abs(i + 0.5) < 2 ? '#d8b23a' : '#a08a74', 4.5, 0.42, 0.2, (i + 0.5) * 4.4, y, 0.25, 0, 0, 0.015 * Math.sin(i * 3))); return sam(L) }
/** Hliðið heim. Hurðin er sér því hún skellur. */
export const hlidstolpar = () => { const L = [kassi('#e9e2d4', 1, 9, 1, -5.4, 4.5, 0), kassi('#e9e2d4', 1, 9, 1, 5.4, 4.5, 0), kassi('#b8402e', 13, 1, 1.4, 0, 14.5, 0), kassi('#e9e2d4', 0.8, 6, 0.8, -5.4, 12, 0), kassi('#e9e2d4', 0.8, 6, 0.8, 5.4, 12, 0)]; for (let i = 0; i < 16; i++) for (const h of [1, -1]) L.push(kassi('#e9e2d4', 0.9, 5 + (i % 2) * 0.3, 0.3, h * (6.8 + i * 1.4), 2.4, 0)); for (const h of [1, -1]) for (const y of [1.3, 3.7]) L.push(kassi('#d3cabb', 23, 0.4, 0.3, h * 17.2, y, -0.2)); return sam(L) }
export const hlidhurd = () => { const L: THREE.BufferGeometry[] = []; for (let i = 0; i < 7; i++) L.push(kassi('#e9e2d4', 1.05, 5.4 + 0.8 * Math.sin((i / 6) * Math.PI), 0.3, 0.7 + i * 1.42, 2.9, 0)); for (const y of [1.2, 4.3]) L.push(kassi('#c9bfae', 9.8, 0.5, 0.4, 5, y, 0.2)); L.push(kassi('#c9bfae', 9.9, 0.4, 0.35, 5, 2.75, 0.2, 0, 0, 0.31)); return sam(L) }
export { GIRDING, LEID }
