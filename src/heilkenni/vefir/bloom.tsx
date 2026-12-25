import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { Rammi, S, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const A = '#4a9ad8', B = '#f0c060', BLM = '#c87ab0', BROT = '#e0503c'

/* ---------- Systurþræðir skiptast á bútum ---------- */
const NL = 5, NP = 34, RAD = 3
/** Eftir hvaða perlu skipt er á litum í hverjum litningi. */
const SKIPTI = [[[], [20], [], [], [9]], [[4, 9, 14, 19, 25, 29], [6, 11, 18, 22, 28], [3, 8, 13, 21, 26, 30], [5, 10, 16, 23, 27], [7, 12, 15, 20, 24, 30]]]
export function Skiptin({ v }: Senueigindi) {
  const t0 = useTimi(v), l = useMemo(() => [new THREE.Color(A), new THREE.Color(B)], [])
  return <Rammi y={0.35} snu={[0.06, -0.16, 0]}>
    <Agnir key={v} n={NL * 2 * NP * RAD} litur="#fff" lita={(i, c) => { const q = Math.floor(i / RAD), k = Math.floor(q / (2 * NP)), s = Math.floor(q / NP) % 2, j = q % NP, n = SKIPTI[v][k].filter((m, w) => m <= j && t0.current > 0.6 + w * 0.35).length; c.copy(l[(s + n) % 2]) }} f={(i, t, o) => {
      const q = Math.floor(i / RAD), k = Math.floor(q / (2 * NP)), s = Math.floor(q / NP) % 2 ? 1 : -1, j = q % NP, u = j / (NP - 1), mitti = Math.exp(-(((u - 0.55) / 0.1) ** 2)), e = Math.min(1, Math.sin(Math.PI * Math.min(1, Math.max(0.03, u))) * 3)
      const w = ((i % RAD) / RAD) * 6.283 + j * 0.9, r = 0.09 * (1 - 0.35 * mitti) * e, sv = 0.12 * Math.sin(t * 0.7 + k * 1.4)
      const x = s * (0.24 - 0.1 * mitti + 0.05 * Math.abs(u - 0.55)) + Math.cos(w) * r, z = Math.sin(w) * r
      o.position.set((k - 2) * 1.28 + x * Math.cos(sv) + z * Math.sin(sv), 1.9 - 3.7 * u, z * Math.cos(sv) - x * Math.sin(sv)); o.scale.setScalar(0.105 * (0.75 + 0.25 * e))
    }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    <Merki key={'m' + v} position={[0, -2.75, 0]} texti={v ? 'Bútar víxlast víða' : 'Fá skipti'} flokkur="fremst" />
  </Rammi>
}

/* ---------- BLM leysir flækjuna ---------- */
const NB = 90
/** Tvær DNA-sameindir tengdar á tveimur stöðum. v = 0: tengslin renna saman og sameindirnar losna heilar. v = 1: klippt er á og endarnir víxlast. */
export function Leysing({ v }: Senueigindi) {
  const t0 = useTimi(v), l = useMemo(() => [new THREE.Color(A), new THREE.Color(B)], []), LOTA = 7.5
  const u = () => (t0.current % LOTA) / LOTA
  const c = () => (v ? 1.15 : 1.15 * (1 - S(u(), 0.12, 0.5))), laust = () => S(u(), 0.52, 0.75), synd = () => S(u(), 0, 0.05) * (1 - S(u(), 0.95, 1))
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <Agnir key={v} n={NB * 4} litur="#fff" lita={(i, q) => { q.copy(l[i % 2]) }} f={(i, t, o) => {
      const s = i % 2 ? -1 : 1, th = Math.floor(i / 2) % 2, j = Math.floor(i / 4), x = (j / (NB - 1)) * 6 - 3, m = c(), b = laust()
      /* Bilið er núll við krossana. Á milli þeirra og utan við þá eru sameindirnar aðskildar. */
      const d0 = Math.min(1, Math.abs(Math.abs(x) - m) * 1.6) * 0.42, bil = d0 + (0.85 - d0) * b
      const w = x * 7 + th * Math.PI, milli = v && x > m ? -s : s
      o.position.set(x, milli * bil + 0.13 * Math.cos(w), 0.13 * Math.sin(w) + 0.02 * Math.sin(t + x)); o.scale.setScalar(synd())
    }}><sphereGeometry args={[0.072, 12, 9]} /></Agnir>
    <Agnir n={2} litur={BLM} ljos={0.1} f={(i, t, o) => { if (v) return false; const k = synd() * (1 - S(u(), 0.6, 0.75)); if (k < 0.03) return false; o.position.set((i ? 1 : -1) * (c() + 0.12), 0, 0.2); o.rotation.set(0, 0, 0.1 * Math.sin(t * 3 + i)); o.scale.set(0.3 * k, 0.42 * k, 0.34 * k) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Skurðurinn */}
    <Agnir n={16} litur={BROT} ljos={0.4} r={0.06} f={(i, _t, o) => { if (!v) return false; const q = (u() - 0.48) / 0.14; if (q < 0 || q > 1) return false; const w = i * 0.785; o.position.set((i < 8 ? -1 : 1) * 1.15 + Math.cos(w) * 0.5 * q, Math.sin(w) * 0.5 * q, 0.3); o.scale.setScalar(1 - q) }} />
    <Merki key={'m' + v} position={[0, -2.6, 0]} texti={v ? 'Endarnir víxlast' : 'Sameindirnar losna heilar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Roði í andliti ---------- */
const AUGU: P3[] = [[-3.1, 1.05, 7.05], [3.1, 1.05, 7.05]]
export function Andlitid({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('hofud'), hud = useVef({ a: '#b08a7c', b: '#926a60', tid: 0.12, hryf: 0, gljai: 0.3 }), k = useMjukt(v, 0.6), rot = useRef<THREE.Group>(null), lok = useRef<(THREE.Mesh | null)[]>([]), t = useRef(0)
  const kupa = useMemo(() => new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), [])
  const rodi = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { k: { value: 0 } },
    vertexShader: 'varying vec3 q,n;void main(){q=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float k;varying vec3 q,n;
void main(){float w=.5*sin(q.x*1.7+q.y*1.1)+.35*sin(q.y*2.7-q.x*1.3)+.3*sin(q.x*5.1+q.y*4.3),x=abs(q.x);
float a=1.-smoothstep(.65,1.1,length(vec2((x-4.)/2.9,(q.y+2.5+.25*(x-4.))/1.9))+.1*w);
float b=1.-smoothstep(.6,1.1,length(vec2(x/3.2,(q.y+1.2)/1.5))+.08*w);
float s=smoothstep(.55,.9,sin(q.x*9.+2.*sin(q.y*5.))*sin(q.y*8.+2.*sin(q.x*4.)))*.35;
gl_FragColor=vec4(vec3(.62,.1,.08)*(.5+.6*max(0.,n.z)),smoothstep(1.,4.,q.z)*max(a,b)*(.6+s)*k);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  }), [])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); rodi.uniforms.k.value = 0.42 + 0.58 * k.current; const b = Math.max(0.2, 1 - Math.abs((t.current % 4.6) - 0.15) / 0.13)
    lok.current.forEach((m, i) => { if (m) m.rotation.x = i % 2 ? 3.54 - 0.12 * b : -0.35 + 0.88 * b }); if (rot.current) rot.current.rotation.y = -0.1 + 0.18 * Math.sin(t.current * 0.5)
  })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.25, 0]} scale={sima ? 0.46 : 0.95}><group ref={rot} scale={0.205}>
    <mesh geometry={g.hud} material={hud} raycast={() => null} /><mesh geometry={g.eyru} material={hud} raycast={() => null} /><mesh geometry={g.hud} material={rodi} renderOrder={5} raycast={() => null} />
    {AUGU.map((p, i) => <group key={i} position={p}>
      {([[1.22, Math.PI, '#e6dcd6'], [1.235, 0.5, '#5a6a8a'], [1.25, 0.23, '#0a060a']] as const).map(([r, w, c]) => <mesh key={c} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[r, 40, 24, 0, Math.PI * 2, 0, w]} /><meshPhysicalMaterial color={c} roughness={0.3} clearcoat={0.8} envMapIntensity={0.3} /></mesh>)}
      {[0, 1].map((j) => <mesh key={j} ref={(m) => { lok.current[i * 2 + j] = m }} geometry={kupa} material={hud} raycast={() => null} />)}
    </group>)}
  </group>
    {/* Sólarljós */}
    <Agnir n={40} litur="#ffd870" ljos={0.5} f={(i, tt, o) => { const q = (slembi(i, 1701) + tt * 0.35) % 1; if (slembi(i, 1702) > k.current) return false; o.position.set(3 - 2.6 * q + 1.6 * (slembi(i, 1703) - 0.5), 3 - 2.9 * q + 1.2 * (slembi(i, 1704) - 0.5), 2.6 - 0.7 * q); o.rotation.z = -0.73; o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 6)) }}><capsuleGeometry args={[0.022, 0.2, 6, 8]} /></Agnir>
    <Merki key={v} position={[0, sima ? -2.6 : -2.95, 0]} texti={v ? 'Roði þar sem sólin skín' : 'Lítil sól, daufari roði'} flokkur="fremst" />
  </group>
}

/* ---------- Geislar brjóta DNA ---------- */
const VEF: P3[] = Array.from({ length: 23 }, (_, i) => { const r = i < 7 ? 0 : i < 15 ? 1 : 2, j = r === 0 ? i : r === 1 ? i - 7 : i - 15; return [(j - (r === 1 ? 3.5 : r ? 3.5 : 3)) * 0.82, (1 - r) * 0.95, 0.2 * (slembi(i, 1711) - 0.5)] })
export function Geislar({ v }: Senueigindi) {
  const t0 = useTimi(v), brot = (i: number) => { const s = 1.2 + 1.5 * slembi(i, 1712), e = v && slembi(i, 1713) < 0.7 ? 0 : S(t0.current, s + 2 + 1.5 * slembi(i, 1714), s + 3.2 + 1.5 * slembi(i, 1714)); return S(t0.current, s, s + 0.2) * (1 - e) }, dau = (i: number) => (v && slembi(i, 1713) < 0.7 ? S(t0.current, 6, 8.5) : 0), l = useMemo(() => [new THREE.Color('#8ab0c8'), new THREE.Color('#5a5260')], [])
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    <Agnir key={v} n={23} litur="#fff" lita={(i, c) => { c.copy(l[0]).lerp(l[1], dau(i)) }} f={(i, t, o) => { o.position.set(...VEF[i]); o.rotation.set(0, 0, i); o.scale.setScalar(0.4 * (1 - 0.35 * dau(i)) * (1 + 0.012 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={23} litur="#5a68b0" ljos={0.05} f={(i, _t, o) => { const p = VEF[i]; o.position.set(p[0], p[1], p[2] + 0.32); o.scale.setScalar(0.19 * (1 - 0.4 * dau(i))) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={69} litur={BROT} ljos={0.45} r={0.055} f={(i, t, o) => { const k = Math.floor(i / 3), b = brot(k) * (1 - dau(k)); if (b < 0.03) return false; const p = VEF[k], w = (i % 3) * 2.1 + k; o.position.set(p[0] + 0.1 * Math.cos(w), p[1] + 0.1 * Math.sin(w), p[2] + 0.53); o.scale.setScalar(b * (1 + 0.2 * Math.sin(t * 6 + i))) }} />
    <Agnir n={14} litur="#d8c8ff" ljos={0.5} f={(i, _t, o) => { const u = (t0.current - 0.4 - 0.16 * i) / 0.6; if (u < 0 || u > 1) return false; const p = VEF[(i * 5) % 23]; o.position.set(p[0] + 2 * (1 - u), p[1] + 3 * (1 - u), 0.6); o.rotation.z = -0.588; o.scale.setScalar(Math.min(1, (1 - u) * 5)) }}><capsuleGeometry args={[0.03, 0.6, 6, 10]} /></Agnir>
    <Merki key={'m' + v} position={[0, -2.75, 0]} texti={v ? 'Fleiri frumur deyja' : 'Flest brot lagast'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tölur ---------- */
const KR = [[53, 'Krabbamein: 53 af 100'], [35, 'Fleiri en eitt: 35 af 100'], [29, 'Fyrir 18 ára: 29 af 100']] as const
export const Krabbamein = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={20} lit={KR[v][0]} c={[BROT, '#c87ab0', B][v]} merki={KR[v][1]} />
export const Haedin = () => <Sulur s={[{ n: 'Karlar: 149', h: 149 / 200, c: A }, { n: 'Konur: 138', h: 138 / 200, c: B }]} merki="Meðalhæð í sentímetrum" />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={15} haed={-0.26} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Fjoldinn = () => <Punktar n={294} b={21} lit={294} c={A} merki="294 skráðir í öllum heiminum" />
