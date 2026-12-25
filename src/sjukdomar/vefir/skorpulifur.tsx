import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'

/** f: fita. b: bólga. o: örvefur og hnútar. st: stærð. th: þrýstingur í portæð. v: vökvi í kviðarholi. */
const STIG = [
  { f: 0, b: 0, o: 0, st: 1, th: 0, v: 0, merki: 'Slétt og mjúk lifur' },
  { f: 1, b: 0, o: 0, st: 1.13, th: 0, v: 0, merki: 'Fita safnast í frumurnar' },
  { f: 0.75, b: 1, o: 0.28, st: 1.08, th: 0.2, v: 0, merki: 'Bólga og byrjandi örvefur' },
  { f: 0.15, b: 0.35, o: 1, st: 0.9, th: 0.7, v: 0.12, merki: 'Hnútar umluktir örvef' },
  { f: 0, b: 0.25, o: 1.15, st: 0.8, th: 1, v: 1, merki: 'Lifrin er hörð og skroppin' },
]
type P3 = [number, number, number]
const brot = (x: number) => x - Math.floor(x), HR3 = (i: number, j: number, k: number, o: number) => brot(Math.sin(i * 1.71 + j * 2.93 + k * 4.37 + o) * 47.31), KV = 1.9
/** Fjarlægð í næstu hnútmiðju og á skilin við þann næsta. Sama fall er skrifað í GLSL svo örin falli saman við dældirnar. */
function hnutur(x: number, y: number, z: number) {
  const X = x * KV, Y = y * KV, Z = z * KV, a = Math.floor(X), b = Math.floor(Y), c = Math.floor(Z); let d1 = 9, d2 = 9
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const p = a + i, q = b + j, r = c + k, d = Math.hypot(p + HR3(p, q, r, 0) - X, q + HR3(p, q, r, 1.3) - Y, r + HR3(p, q, r, 2.6) - Z); if (d < d1) { d2 = d1; d1 = d } else if (d < d2) d2 = d }
  return d2 - d1
}
const GLSL = `vec3 X=vO*${KV.toFixed(1)},c=floor(X);float d1=9.,d2=9.;
for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 p=c+vec3(i,j,k);float w=p.x*1.71+p.y*2.93+p.z*4.37;float d=distance(p+fract(sin(vec3(w,w+1.3,w+2.6))*47.31),X);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
float skil=1.-smoothstep(.02,.15,d2-d1),su=vs(vO*3.2),ko=vs(vO*22.);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.5,.31,.07),vec3(.62,.42,.12),ko),kF*(.55+.4*su));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.06,.04),kB*smoothstep(.45,.75,vs(vO*4.6+3.))*.75);
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.26,.1,.04),vec3(.36,.15,.05),su),clamp(kO,0.,1.)*.7);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.42,.32),skil*clamp(kO,0.,1.)*.75);`
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
/** Portæðin kemur neðan frá þörmunum. Hjáleiðin liggur upp að vélinda. */
const PORT = kr([[1.6, -4.6, 0.4], [1.35, -3.5, 0.6], [0.7, -2.6, 0.85], [0.1, -1.7, 0.8], [-0.3, -0.8, 0.3]]), HJA = kr([[1.35, -3.5, 0.6], [2.3, -2.7, 0.7], [3, -1.4, 0.5], [3.2, 0.1, 0.4], [3.05, 1.5, 0.4], [3.25, 2.8, 0.3], [3.15, 4.2, 0.2]])
const NB = 96, HR = 18
function ror(k: THREE.Curve<THREE.Vector3>) { const g = new THREE.TubeGeometry(k, NB, 1, HR, false), u = Float32Array.from(g.attributes.position.array), m = Array.from({ length: NB + 1 }, (_, i) => k.getPointAt(i / NB)); return { g, set: (r: (u: number) => number) => { const P = g.attributes.position; for (let i = 0; i <= NB; i++) { const q = r(i / NB); for (let h = 0; h <= HR; h++) { const n = i * (HR + 1) + h; P.setXYZ(n, m[i].x + (u[n * 3] - m[i].x) * q, m[i].y + (u[n * 3 + 1] - m[i].y) * q, m[i].z + (u[n * 3 + 2] - m[i].z) * q) } } P.needsUpdate = true; g.computeVertexNormals() } } }
export function Skorpa({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), n = useNet('lifrin').lifrin, bf = useNet('blodfrumur'), F = useMjukt(a.f, 0.6), B = useMjukt(a.b, 0.7), O = useMjukt(a.o, 0.5), S = useMjukt(a.st, 0.6), H = useMjukt(a.th, 0.5), V = useMjukt(a.v, 0.5), T = useRef(0), ferd = useRef(0), hj = useRef(0), m = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), []), sid = useRef(NaN)
  const { e, u } = useBodefni({ a: '#8e3428', b: '#581c18', tid: 2.4, hryf: 0.006, gljai: 0.7 }, 'skorpa', GLSL, { kF: 0, kB: 0, kO: 0 })
  const aed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4a62b8', transparent: true, opacity: 0.5, roughness: 0.25, clearcoat: 0.8, depthWrite: false }), []), vatn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e0a84a', transparent: true, opacity: 0.34, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), []), port = useMemo(() => ror(PORT), []), hja = useMemo(() => ror(HJA), [])
  /** Hnúðótt lögun lifrarinnar er geymd sem annað form svo hægt sé að breyta á milli. */
  const g = useMemo(() => {
    const q = new THREE.BufferGeometry(), P = n.attributes.position, N = n.attributes.normal, U = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), h = 0.15 * mjuk(0, 0.36, hnutur(x, y, z)) - 0.09; U[i * 3] = x + N.getX(i) * h; U[i * 3 + 1] = y + N.getY(i) * h; U[i * 3 + 2] = z + N.getZ(i) * h }
    q.setAttribute('position', P.clone()); q.setAttribute('normal', N.clone()); if (n.index) q.setIndex(n.index.clone())
    const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.BufferAttribute(U, 3)); if (n.index) t.setIndex(n.index); t.computeVertexNormals()
    q.morphAttributes.position = [t.attributes.position as THREE.BufferAttribute]; q.morphAttributes.normal = [t.attributes.normal as THREE.BufferAttribute]; return q
  }, [n])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; ferd.current += d * lerp(0.11, 0.035, H.current); hj.current += d * 0.09 * H.current; u.kF.value = F.current; u.kB.value = B.current; u.kO.value = O.current
    if (m.current) { m.current.scale.setScalar(S.current * (1 + 0.004 * Math.sin(T.current * 1.4))); if (m.current.morphTargetInfluences) m.current.morphTargetInfluences[0] = O.current }
    if (!(Math.abs(H.current - sid.current) <= 0.002)) { sid.current = H.current; const h = H.current; port.set((q) => 0.26 + 0.17 * h * mjuk(0.95, 0.7, q)); hja.set((q) => (0.055 + 0.13 * h) * (1 + h * 0.75 * mjuk(0.35, 0.55, q) * Math.sin(q * 62)) + 0.02) }
  })
  const yf = (x: number) => -5.25 + 3.1 * V.current + 0.05 * Math.sin(x * 1.7 + T.current * 1.3) + 0.035 * Math.sin(x * 3.1 - T.current)
  return <group position={sima ? [-0.1, 1, 0] : [0.55, 0.55, 0]} scale={sima ? 0.5 : 0.88}>
    <group position={[-0.7, 0.75, -0.2]} rotation={[0.12, -0.12, 0]}><mesh ref={m} geometry={g} material={e} morphTargetInfluences={[0]} frustumCulled={false} raycast={() => null} /></group>
    <mesh geometry={port.g} material={aed} renderOrder={2} raycast={() => null} /><mesh geometry={hja.g} material={aed} renderOrder={2} raycast={() => null} />
    <Agnir n={130} litur="#8a3a78" ljos={0.35} f={(i, t, o) => { const q = (slembi(i, 1) + ferd.current * (0.8 + 0.4 * slembi(i, 2))) % 1; PORT.getPointAt(q, v); const r = (0.2 + 0.12 * H.current) * Math.sqrt(slembi(i, 3)), w = slembi(i, 4) * 6.283; o.position.set(v.x + Math.cos(w) * r, v.y + Math.sin(w) * r * 0.5, v.z + Math.sin(w) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.085 * Math.min(1, q * 14, (1 - q) * 14)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={90} litur="#8a3a78" ljos={0.35} f={(i, t, o) => { if (slembi(i, 5) > H.current) return false; const q = (slembi(i, 6) + hj.current * (0.8 + 0.4 * slembi(i, 7))) % 1; HJA.getPointAt(q, v); const r = 0.12 * Math.sqrt(slembi(i, 8)), w = slembi(i, 9) * 6.283; o.position.set(v.x + Math.cos(w) * r, v.y, v.z + Math.sin(w) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.075 * Math.min(1, q * 14, (1 - q) * 14)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Vökvi í kviðarholinu */}
    <group position={[0, 0, 1.6]} visible={a.v > 0}><Jardlag x0={-5.6} x1={5.6} dypt={3.4} topp={(x) => yf(x)} botn={() => -5.25} efni={vatn} lykill={() => (V.current < 0.02 ? 0 : T.current)} rod={5} /></group>
    <Merki position={[-1.6, 1.6, 1.6]} hlid={sima ? 0 : -60} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />{!(sima && a.v > 0.5) && <Merki position={[1.05, -3, 0.9]} hlid={sima ? -70 : -90} texti={a.th > 0.5 ? 'Þrýstingur í portæð' : 'Portæð frá þörmum'} flokkur={a.th > 0.5 ? 'lina' : 'lina daufur'} />}
    {a.th > 0.5 && <Merki position={[3.2, 1.2, 0.5]} hlid={sima ? 0 : 60} texti={sima ? 'Æðahnútar' : 'Æðahnútar við vélinda'} flokkur={sima ? '' : 'lina'} />}{a.v > 0.5 && <Merki position={[-3.4, -2.7, 1.8]} texti="Vökvi í kviðarholi" flokkur="" />}
  </group>
}
