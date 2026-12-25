import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const SUR = '#7ac8f0', BLA = '#5a62b8', RAUD = '#d83a44', NO = '#a8d850', BOLA = '#e8f0ff'

/* ---------- Loftskiptin í víðri og þröngri háræð ---------- */
const TOPP = 0.35, LOFT: P3[] = [[-2.25, 1.62, 0], [0, 1.62, 0], [2.25, 1.62, 0]]
interface Loftstada { vid: number; sur?: number; merki: string; lykill: string }
/** vid: 0 þröng æð og kornin fara eitt í einu, 1 víð æð. sur: aukasúrefni í loftinu. */
function Loftskipti({ vid, sur = 0, merki, lykill }: Loftstada) {
  const g = useNet('blodfrumur'), k = useMjukt(vid, 0.7), s = useMjukt(sur, 0.8), T = useRef(0), a = useMemo(() => new THREE.Color(BLA), []), b = useMemo(() => new THREE.Color(RAUD), []), nedri = useRef<THREE.Group>(null), blod = useRef<THREE.Mesh>(null)
  const haed = () => 0.62 + 1.75 * k.current, N = 64
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) * (1 + 0.5 * k.current); if (nedri.current) nedri.current.position.y = TOPP - haed(); if (blod.current) { blod.current.scale.y = haed(); blod.current.position.y = TOPP - haed() / 2 } })
  /* Rauða kornið: röð 0 er næst loftinu. Aðrar raðir sjást aðeins þegar æðin er víð. */
  const rod = (i: number) => i % 5, u = (i: number) => (Math.floor(i / 5) / Math.ceil(N / 5) + 0.037 * rod(i) + T.current * 0.075) % 1
  const dypt = (i: number) => 0.31 + rod(i) * 0.44
  return <Rammi y={0.45} snu={[0.08, -0.14, 0]}>
    {LOFT.map((p, i) => <mesh key={i} position={p} renderOrder={4} raycast={() => null}><sphereGeometry args={[1.12, 48, 32]} /><meshPhysicalMaterial color="#d8a0a0" transparent opacity={0.24} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>)}
    {/* Þunnar frumur í báðum veggjum æðarinnar */}
    <Agnir n={13} litur="#c87a80" ljos={0.04} f={(i, _t, o) => { o.position.set(-3.1 + i * 0.52, TOPP + 0.06, 0); o.rotation.z = Math.PI / 2; o.scale.set(1, 1, 3.4) }}><capsuleGeometry args={[0.055, 0.42, 8, 14]} /></Agnir>
    <group ref={nedri}><Agnir n={13} litur="#c87a80" ljos={0.04} f={(i, _t, o) => { o.position.set(-3.1 + i * 0.52, -0.06, 0); o.rotation.z = Math.PI / 2; o.scale.set(1, 1, 3.4) }}><capsuleGeometry args={[0.055, 0.42, 8, 14]} /></Agnir></group>
    <mesh ref={blod} renderOrder={3} raycast={() => null}><boxGeometry args={[6.6, 1, 0.5]} /><meshPhysicalMaterial color="#6a3050" transparent opacity={0.3} depthWrite={false} roughness={0.8} envMapIntensity={0.2} /></mesh>
    <Agnir n={N} litur="#fff" ljos={0} lita={(i, c) => { const r = rod(i), n = Math.max(0, 1 - (r / (1.2 + 1.6 * s.current)) ** 2), upp = S(u(i), 0.12 + 0.05 * r, 0.6 + 0.08 * r); c.copy(a).lerp(b, upp * n) }} f={(i, t, o) => { const r = rod(i), d = dypt(i); if (d > haed() - 0.18 && r > 0) return false; const x = u(i); o.position.set(-3.3 + 6.6 * x, TOPP - d + 0.03 * Math.sin(t * 2 + i), 0.12 * Math.sin(i * 2.4)); o.rotation.set(0.5 + i, t * 0.4 + i, 0); o.scale.setScalar(0.23 * Math.min(1, x * 12, (1 - x) * 12)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Súrefni fer úr loftinu yfir í blóðið og nær aðeins stutta leið */}
    <Agnir n={150} litur={SUR} ljos={0.35} r={0.045} f={(i, t, o) => { if (slembi(i, 1201) > 0.42 + 0.58 * s.current) return false; const q = (slembi(i, 1202) + t * 0.17) % 1, p = LOFT[i % 3], w = slembi(i, 1203) * 6.28, m = 0.85 * Math.sqrt(slembi(i, 1204)), nid = S(q, 0.45, 0.95), y0 = p[1] + Math.sin(w) * m; o.position.set(p[0] + Math.cos(w) * m, y0 + (TOPP - 0.2 - (0.35 + 0.75 * s.current) * slembi(i, 1205) - y0) * nid, 0.35); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 6)) }} />
    <Merki position={[-2.3, 2.95, 0]} texti="Lungnablöðrur" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.65, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Haraedin = ({ v }: Senueigindi) => <Loftskipti vid={v} lykill={'h' + v} merki={v ? 'Blá korn sleppa framhjá súrefninu' : 'Öll kornin fá súrefni'} />
export const Surefnid = ({ v }: Senueigindi) => <Loftskipti vid={1} sur={v} lykill={'s' + v} merki={v ? 'Súrefnið nær lengra inn í blóðið' : 'Venjulegt loft'} />
export const Igraedslan = ({ v }: Senueigindi) => <Loftskipti vid={[1, 0.45, 0][v]} lykill={'i' + v} merki={['Æðarnar eru víðar', 'Æðarnar þrengjast', 'Loftskiptin eru aftur greið'][v]} />

/* ---------- Bolurinn með lungum og lifur ---------- */
const LUNGU = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], MIDJA = 3.6
export function useBolur() {
  return useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `varying vec3 n,v,q;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.8),a=smoothstep(-.8,1.2,q.y);gl_FragColor=vec4(vec3(.5,.42,.68)*(.35+.65*f),(.1+.5*f)*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }), [])
}
/** Lungnaefni: x er hve mikið blóð safnast neðst (0 jafnt, 1 neðst). */
function useLungu() {
  return useMemo(() => new THREE.ShaderMaterial({ transparent: true, uniforms: { x: { value: 0 } },
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `uniform float x;varying vec3 n,v,q;void main(){vec3 a=normalize(n);float l=.35+.65*max(0.,dot(a,normalize(vec3(-.3,.8,.6)))),f=pow(1.-max(0.,dot(a,normalize(v))),2.);
      float b=mix(.42,1.-smoothstep(2.9,4.3,q.y+.06*sin(q.x*8.)),x);vec3 c=mix(vec3(.85,.6,.6),vec3(.42,.2,.5),b);gl_FragColor=vec4(c*l+f*.15,.8);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }), [])
}
function Likami({ stand, no, lif, merki, lykill }: { stand: number; no: number; lif?: boolean; merki: string; lykill: string }) {
  const sima = useSima(), l = useNet('likami'), o = useNet('ondun'), hud = useBolur(), lungu = useLungu(), k = useMjukt(stand, 0.9), n = useMjukt(no, 0.8), velta = useRef<THREE.Group>(null), snu = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { lungu.uniforms.x.value = lif ? 0.35 : k.current; if (velta.current) velta.current.rotation.z = lif ? 0 : (Math.PI / 2) * (1 - S(k.current, 0, 1)); if (snu.current) snu.current.rotation.y = 0.18 * Math.sin(clock.elapsedTime * 0.4) })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.35, 0]} scale={sima ? 0.36 : 0.72}><group ref={velta}><group ref={snu}><group position={[0, -MIDJA, 0]}>
    <mesh geometry={l.hud} material={hud} renderOrder={5} raycast={() => null} />
    {LUNGU.map((q) => <mesh key={q} geometry={o[q]} material={lungu} renderOrder={2} raycast={() => null} />)}
    {lif && <mesh geometry={l.lifur} raycast={() => null}><Mott c="#b08850" /></mesh>}
    {/* Blóð í lungunum: safnast neðst þegar staðið er */}
    <Agnir n={110} litur="#6a5ac0" ljos={0.25} r={0.06} f={(i, t, q) => { if (lif) return false; const h = i % 2 ? 1 : -1, r = slembi(i, 1211), y = (4.7 - 1.7 * r) * (1 - k.current) + (3.75 - 0.85 * r) * k.current, w = i * 2.4; q.position.set(h * (0.72 + 0.32 * Math.cos(w) * Math.sqrt(slembi(i, 1212))), y + 0.05 * Math.sin(t * 1.5 + i), 0.55 + 0.25 * Math.sin(w)) }} />
    {/* NO og fleiri boðefni berast til lungnanna */}
    <Agnir n={120} litur={NO} ljos={0.35} r={0.05} f={(i, t, q) => { if (!lif || slembi(i, 1213) > n.current) return false; const u = (slembi(i, 1214) + t * 0.14) % 1, h = i % 2 ? 1 : -1, b = S(u, 0.35, 1); q.position.set(-0.3 * (1 - b) + h * (0.35 + 0.65 * slembi(i, 1215)) * b + 0.45 * (slembi(i, 1216) - 0.5) * (1 - b), 2.6 + (0.6 + 1.6 * slembi(i, 1217)) * u + 0.3 * b, 0.75); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
  </group></group></group>
    {lif && <Merki position={[-1.9, -1.2, 0]} texti="Lifur" flokkur="daufur" />}<Merki position={[2.2, 1.5, 0]} texti="Lungu" flokkur="daufur" />
    <Merki key={lykill} position={[0, sima ? -3.1 : -3.75, 0]} texti={merki} flokkur="fremst" />
  </group>
}
export const Tengslin = ({ v }: Senueigindi) => <Likami lif stand={0} no={v ? 1 : 0.08} lykill={'t' + v} merki={v ? 'Mikið NO víkkar æðar í lungum' : 'Lítið af NO'} />
export const Stadan = ({ v }: Senueigindi) => <Likami stand={v ? 0 : 1} no={0} lykill={'l' + v} merki={v ? 'Blóðið dreifist um lungun' : 'Blóðið safnast neðst í lungun'} />

/* ---------- Bólurnar í hjartaómun ---------- */
const LEID: P3[] = [[-3.4, 1.7, 0], [-2.2, 0.9, 0], [-1.75, -0.2, 0], [-0.9, 0.35, 0], [0, 0.55, 0], [0.9, 0.35, 0], [1.75, -0.2, 0], [2.2, 0.9, 0], [3.4, 1.7, 0]]
export function Bolurnar({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), F = useMemo(() => new THREE.CatmullRomCurve3(LEID.map((q) => new THREE.Vector3(...q))), []), holf = useRef<(THREE.Mesh | null)[]>([]), aedar = useRef<THREE.Group>(null)
  const [inn, ut] = useMemo(() => [slanga(LEID.slice(0, 3), 0.24, 40), slanga(LEID.slice(6), 0.24, 40)], []), har = useMemo(() => Array.from({ length: 5 }, (_, i) => slanga([[-1.35, 0.1, 0], [-0.7, 1.05 - i * 0.42, 0.1], [0.7, 1.05 - i * 0.42, 0.1], [1.35, 0.1, 0]], 0.09, 50)), []), vidar = useMemo(() => Array.from({ length: 5 }, (_, i) => slanga([[-1.35, 0.1, 0], [-0.7, 1.05 - i * 0.42, 0.1], [0.7, 1.05 - i * 0.42, 0.1], [1.35, 0.1, 0]], 0.2, 50)), []), morf = useMemo(() => har.map((g) => g.clone()), [har])
  useFrame(({ clock }) => { const s = Math.max(0, Math.sin(clock.elapsedTime * 5)) ** 2; holf.current.forEach((m) => m?.scale.set(0.95 - 0.06 * s, 1.15 - 0.09 * s, 0.75)); morf.forEach((g, j) => { const p = g.attributes.position.array as Float32Array, a = har[j].attributes.position.array, b = vidar[j].attributes.position.array; for (let i = 0; i < p.length; i++) p[i] = a[i] + (b[i] - a[i]) * k.current; g.attributes.position.needsUpdate = true }) })
  return <Rammi y={0.35} snu={[0.06, -0.1, 0]}>
    {[-1.85, 1.85].map((x, i) => <mesh key={i} ref={(m) => { holf.current[i] = m }} position={[x, -0.35, 0]} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /><meshPhysicalMaterial color={i ? '#c84a58' : '#5a68b8'} transparent opacity={0.4} depthWrite={false} roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh>)}
    {[inn, ut].map((g, i) => <mesh key={i} geometry={g} renderOrder={3} raycast={() => null}><Mott c={i ? '#c84a58' : '#5a68b8'} transparent opacity={0.4} depthWrite={false} /></mesh>)}
    <group ref={aedar}>{morf.map((g, i) => <mesh key={i} geometry={g} renderOrder={3} raycast={() => null}><Mott c="#a86a90" transparent opacity={0.5} depthWrite={false} /></mesh>)}</group>
    <Agnir n={90} litur={BOLA} ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1221) + t * 0.09) % 1, gegn = slembi(i, 1222) < k.current * 0.75; if (!gegn && u > 0.44) return false; F.getPoint(u, o.position); const r = u > 0.33 && u < 0.67 ? 1 : 0, m = S(u, 0.33, 0.45) * (1 - S(u, 0.55, 0.67)); o.position.y = o.position.y * (1 - m * r) + (1.05 - (i % 5) * 0.42) * m * r + 0.1 * Math.sin(i * 5) * (1 - m); const hol = Math.exp(-(((Math.abs(o.position.x) - 1.85) / 0.4) ** 2)); o.position.x += hol * 0.45 * Math.cos(i * 2.4 + t); o.position.y += hol * 0.5 * Math.sin(i * 2.4 + t); o.position.z = 0.3; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9) * (gegn ? 1 : 1 - S(u, 0.38, 0.44))) }}><sphereGeometry args={[0.085, 18, 14]} /></Agnir>
    <Merki position={[-1.9, -1.85, 0]} texti="Hægra hjarta" flokkur="daufur" /><Merki position={[1.9, -1.85, 0]} texti="Vinstra hjarta" flokkur="daufur" /><Merki position={[0, 1.75, 0]} texti="Æðar í lungum" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Bólurnar komast alla leið í gegn' : 'Bólurnar stoppa í lungunum'} flokkur="fremst" />
  </Rammi>
}
export const Fjoldinn = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 30 : 5} lit="#6a8ae0" />
