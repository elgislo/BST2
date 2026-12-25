/** Heilinn sofandi. Sama hnitakerfi og í Heilamynd.tsx: 1 eining = 10 cm, hægri hlið við −x.
 * SV geymir hvað er í gangi og er lesið í hverjum ramma, svo spjaldið þarf ekki að teiknast upp á nýtt. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, slembi } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'
import { Braut } from './Heilamynd'

export const STOD: Record<string, P3> = {
  stofn: [0.02, 6.66, -0.11], midheili: [0, 6.87, -0.12], stuka: [0.12, 7.04, -0.12], undirstuka: [0.03, 6.92, 0.1],
  kongull: [0.01, 6.94, -0.26], dreki: [0.27, 6.88, -0.11], ennisblad: [0.3, 7.44, 0.44], hnakkablad: [0.17, 6.95, -0.72], maena: [0.02, 6.3, -0.2],
}
const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'], STOFN = ['midheili', 'bru', 'maenukylfa']
/** Vökubrautir upp í börkinn og hemjandi brautin niður í mænu sem lamar vöðvana í draumsvefni. */
const V = STOD.stofn, U = STOD.undirstuka
const LEIDIR: P3[][] = [
  [V, [0.05, 6.95, 0], [0.14, 7.3, 0.36], [0.26, 7.48, 0.52]], [V, [0.06, 7, -0.06], [0.16, 7.42, 0.08], [0.26, 7.66, 0.06]],
  [V, [0.05, 6.98, -0.14], [0.18, 7.32, -0.32], [0.3, 7.52, -0.46]], [V, [0.04, 6.9, -0.32], [0.14, 7, -0.6], [0.19, 7.02, -0.82]],
  [U, [0.1, 7.06, 0.34], [0.2, 7.24, 0.56]], [U, [0.02, 6.84, 0.02], V],
]
const LOMUN: P3[] = [V, [0.03, 6.5, -0.16], STOD.maena]
/** Boð úr drekanum yfir í börkinn, endurspilunin í djúpsvefni. */
const ENDURLEID: P3[][] = [
  [STOD.dreki, [0.22, 7.1, 0.1], [0.3, 7.36, 0.4]], [STOD.dreki, [0.26, 7.1, -0.3], [0.3, 7.28, -0.58]], [STOD.dreki, [0.3, 7.22, -0.02], [0.4, 7.5, 0.04]],
]

/** Það sem er að gerast núna. b: vaka í börkinum, dj: dýpt hæga svefnsins, sn: svefnsnældur, re: draumsvefn, lo: lömun vöðva, en: endurspilun. */
export const SV = { b: 1, dj: 0, sn: 0, re: 0, lo: 0, en: 0, kof: 0 }

/** Börkurinn með hægri bylgju sem ferðast aftur eftir honum. Bylgjan sést sem ljós rönd; styrkur hennar er SV.dj. */
function Barkarbylgja({ geo }: { geo: THREE.BufferGeometry[] }) {
  const m = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color('#ffb0a4') }, d: { value: new THREE.Color('#8f9cff') }, t: { value: 0 }, a: { value: 0 }, s: { value: 1 } },
    vertexShader: 'varying vec3 n,v,o;void main(){vec4 q=modelViewMatrix*vec4(position,1.);o=position;n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'uniform vec3 c,d;uniform float t,a,s;varying vec3 n,v,o;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float b=fract((o.z-.6)*.9+t);float w=a*smoothstep(0.,.18,b)*(1.-smoothstep(.18,.5,b));gl_FragColor=vec4(mix(c,d,a*.6)+d*w*1.6,(.02+f*.42)*(.4+.6*s)+w*.22);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), u = m.uniforms
    u.t.value += d * (0.14 + 0.5 * SV.b)
    u.a.value += (SV.dj - u.a.value) * Math.min(1, d * 3)
    u.s.value += (Math.max(SV.b, SV.re) - u.s.value) * Math.min(1, d * 3)
  })
  return <>{geo.map((g, i) => <mesh key={i} geometry={g} material={m} raycast={() => null} renderOrder={6} />)}</>
}

/** Kjarni sem lýsir eftir virkni. */
function Kjarni({ geo, litur, v, grunnur = 0.05 }: { geo: THREE.BufferGeometry; litur: string; v: () => number; grunnur?: number }) {
  const m = useMemo(() => { const m = vefjaefni({ a: litur, b: '#4a2a50', tid: 7, hryf: 0.005, gljai: 0.5 }); m.emissive.set(litur); return m }, [litur])
  useFrame((_, dt) => { m.emissiveIntensity += (grunnur + 0.9 * v() - m.emissiveIntensity) * Math.min(1, Math.min(dt, 0.05) * 7) })
  return <mesh geometry={geo} material={m} raycast={() => null} />
}

/** Heilinn yfir nóttina. Börkurinn, vökukerfið, stúkan með snældunum og köngullinn með melatóníninu. */
export function Svefnheili({ children }: { children?: ReactNode }) {
  const g = useNet('heili'), stofn = useMemo(() => glerefni('#ffd9b0', 0.3), [])
  const L = LEIDIR, kong = useRef<THREE.MeshPhysicalMaterial>(null)
  const geo = useMemo(() => BORKUR.map((n) => g[n]), [g])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); if (kong.current) kong.current.emissiveIntensity += (0.15 + 1.5 * (1 - SV.b) - kong.current.emissiveIntensity) * Math.min(1, d * 4) })
  return <group>
    <Barkarbylgja geo={geo} />
    {STOFN.map((n) => <mesh key={n} geometry={g[n]} material={stofn} raycast={() => null} renderOrder={5} />)}
    <Kjarni geo={g.stuka} litur="#8fb7ff" v={() => 0.25 * SV.dj + SV.sn} />
    <Kjarni geo={g.undirstuka} litur="#ff9ad0" v={() => 0.3 + 0.7 * SV.b} />
    <Kjarni geo={g.dreki} litur="#c9a0ff" v={() => 0.1 + 0.9 * SV.en} />
    <mesh geometry={g.heilakongull} raycast={() => null}><meshPhysicalMaterial ref={kong} color="#8fe0ff" emissive="#5fc0ff" emissiveIntensity={0.2} roughness={0.4} /></mesh>
    {L.map((p, i) => <Braut key={i} p={p} litur="#ff9a3c" magn={() => Math.max(SV.b, 0.75 * SV.re)} n={10} hradi={0.7} r={0.007} />)}
    <Braut p={LOMUN} litur="#7fd8ff" magn={() => SV.lo} n={10} hradi={0.5} r={0.008} />
    {ENDURLEID.map((p, i) => <Braut key={`e${i}`} p={p} litur="#c9a0ff" magn={() => SV.en} n={8} hradi={0.9} r={0.006} />)}
    {/* Svefnsnældurnar sjást sem örsnöggir blossar milli stúku og barkar. */}
    <Agnir n={26} litur="#bcd8ff" ljos={0.9} r={0.016} f={(i, t, o) => {
      if (SV.sn < 0.05) return false
      const u = (slembi(i, 3) + t * 0.55) % 1, a = STOD.stuka, b: P3 = [0.1 + slembi(i, 1) * 0.42, 7.2 + slembi(i, 2) * 0.4, -0.6 + slembi(i, 4) * 1.1]
      o.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u)
      o.scale.setScalar(SV.sn * Math.min(1, u * 8, (1 - u) * 8))
    }} />
    {/* Adenósín safnast upp í vöku og hverfur í svefni. Koffín situr eftir sem ljósir punktar. */}
    <Agnir n={30} litur="#ffe8a0" ljos={0.7} r={0.013} f={(i, t, o) => {
      const s = SV.kof
      if (s < 0.04 || slembi(i, 6) > s) return false
      o.position.set(-0.1 + slembi(i, 7) * 0.5, 6.84 + slembi(i, 8) * 0.22, -0.3 + slembi(i, 9) * 0.5)
      o.position.y += 0.02 * Math.sin(t * 1.4 + i)
      o.scale.setScalar(Math.min(1, s * 3))
    }} />
    {children}
  </group>
}
