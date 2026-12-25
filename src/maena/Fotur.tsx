import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ror } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { mjuk } from '../svid/Leiksvid'

/* Líkami úr gleri þar sem hægri fóturinn beygist um mjöðm og hné. Sama fallið er til á skjákortinu og í vafranum svo taugarnar fylgi fætinum. */
export const MJODM: [number, number] = [-0.35, -0.1], HNE: [number, number] = [-4.7, -0.05]
const GLSL = `uniform float uM,uK;

void snua(inout vec3 p,inout vec3 n,vec2 m,float a){float c=cos(a),s=sin(a);vec2 q=p.yz-m;p.yz=m+vec2(q.x*c-q.y*s,q.x*s+q.y*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void beygja(inout vec3 p,inout vec3 n){if(p.x>0.||p.x<-1.95||p.y>.5)return;float y=p.y,h=mix(smoothstep(0.,.3,-p.x),1.,smoothstep(1.5,2.3,-y));
 snua(p,n,vec2(${HNE[0].toFixed(3)},${HNE[1].toFixed(3)}),uK*smoothstep(4.1,5.2,-y));snua(p,n,vec2(${MJODM[0].toFixed(3)},${MJODM[1].toFixed(3)}),-uM*h*smoothstep(-.35,1.2,-y));}`
const snua = (y: number, z: number, m: [number, number], a: number): [number, number] => { const c = Math.cos(a), s = Math.sin(a), q = y - m[0], r = z - m[1]; return [m[0] + q * c - r * s, m[1] + q * s + r * c] }
/** Færir punkt með fætinum. */
export function beygja(p: THREE.Vector3, mjodm: number, hne: number) {
  if (p.x > 0 || p.x < -1.95 || p.y > 0.5) return p
  const y = p.y, [a, b] = snua(p.y, p.z, HNE, hne * mjuk(4.1, 5.2, -y)), [c, d] = snua(a, b, MJODM, -mjodm * (mjuk(0, 0.3, -p.x) + (1 - mjuk(0, 0.3, -p.x)) * mjuk(1.5, 2.3, -y)) * mjuk(-0.35, 1.2, -y))
  return p.set(p.x, c, d)
}
export interface Beyging { mjodm: number; hne: number }
type U = { uM: { value: number }; uK: { value: number } }
/** Efni sem beygist með fætinum. gler lýsist á brúnum, annars er það ljómandi taug eða vöðvi. */
function efni(u: U, litur: string, gler: number, ljomi: number) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: gler ? THREE.FrontSide : THREE.DoubleSide, uniforms: { ...u, c: { value: new THREE.Color(litur) }, s: { value: gler || 1 }, l: { value: ljomi } },
    vertexShader: `${GLSL}\nvarying vec3 n,v;varying float y;void main(){vec3 p=position,m=normal;y=position.y;if(abs(p.x)<.42&&p.y<-.38&&p.y>-1.75){float F=mix(.88,.5,clamp((-.38-p.y)/1.2,0.,1.));if(p.z>F-.02)m=normalize(vec3(p.x*.9,-.3,1.));p.z=min(p.z,F);}beygja(p,m);vec4 q=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*m);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,
    fragmentShader: `uniform vec3 c;uniform float s,l;varying vec3 n,v;varying float y;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));${gler ? 'gl_FragColor=vec4(c,(.05+pow(f,2.2)*.75)*s*(1.-smoothstep(3.4,5.2,y)));' : 'gl_FragColor=vec4(mix(c,vec3(1.),pow(1.-f,3.)*.25)*(.55+l),s*(.35+.65*pow(1.-f,.8)));'}\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
  })
}
export interface Taugleid { p: P3[]; litur: string; r?: number }
export interface Vodvi { a: P3; b: P3; r: number; litur: string }
/** f gefur beyginguna í hverjum ramma, taug og vodvi styrk hverrar leiðar og hvers vöðva frá 0 til 1. */
export function Fotleggir({ f, leidir = [], taug, vodvar = [], vodvi, hud = 0.75 }: { f: () => Beyging; leidir?: Taugleid[]; taug?: (i: number) => number; vodvar?: Vodvi[]; vodvi?: (i: number) => number; hud?: number }) {
  const g = useNet('likami'), u = useMemo<U>(() => ({ uM: { value: 0 }, uK: { value: 0 } }), []), h = useMemo(() => efni(u, '#ffb9a0', hud, 0), [u, hud])
  const L = useMemo(() => leidir.map((x) => ({ g: ror(x.p, x.r ?? 0.05, 160, 10), m: efni(u, x.litur, 0, 0) })), [leidir, u])
  const V = useMemo(() => vodvar.map((x) => { const a = new THREE.Vector3(...x.a), b = new THREE.Vector3(...x.b), l = a.distanceTo(b), k = new THREE.SphereGeometry(1, 40, 40); k.scale(x.r, l / 2, x.r); k.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize())); const m = a.add(b).multiplyScalar(0.5); k.translate(m.x, m.y, m.z); return { g: k, m: efni(u, x.litur, 0, 0) } }), [vodvar, u])
  const F = useRef({ f, taug, vodvi }); F.current = { f, taug, vodvi }
  useFrame(() => { const b = F.current.f(); u.uM.value = b.mjodm; u.uK.value = b.hne; L.forEach((x, i) => { const s = F.current.taug?.(i) ?? 0; x.m.uniforms.s.value = 0.45 + 0.5 * s; x.m.uniforms.l.value = 0.1 + 0.9 * s }); V.forEach((x, i) => { const s = F.current.vodvi?.(i) ?? 0; x.m.uniforms.s.value = 0.12 + 0.6 * s; x.m.uniforms.l.value = 0.7 * s }) })
  return <>{V.map((x, i) => <mesh key={i} geometry={x.g} material={x.m} renderOrder={2} raycast={() => null} />)}{L.map((x, i) => <mesh key={i} geometry={x.g} material={x.m} renderOrder={3} raycast={() => null} />)}<mesh geometry={g.hud} material={h} renderOrder={6} raycast={() => null} /></>
}
