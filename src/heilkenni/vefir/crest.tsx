import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { litningsnet } from '../Litningar'
import { Mott, Rammi, S } from '../Rammi'
import { FRUMA } from './wiskottaldrich'
export { Lungnaaedin as Lungun } from './eisenmenger'

const KOLL = '#d8b890', KALK = '#d8d0b8', MOT = '#58b0d0', LYF = '#6ac890'

/* ---------- Höndin í kulda ---------- */
const HUD = [new THREE.Color(0.5, 0.31, 0.25), new THREE.Color(0.8, 0.74, 0.7), new THREE.Color(0.22, 0.25, 0.5), new THREE.Color(0.66, 0.12, 0.12)]
/** litur: 0 venjulegur, 1 hvítur, 2 blár, 3 rauður. styrkur: hve mikið af fingrunum breytist. */
function Hond({ litur, styrkur = 1, kuldi, lyf, merki, lykill }: { litur: number; styrkur?: number; kuldi?: boolean; lyf?: boolean; merki: string; lykill: string }) {
  const g = useNet('likami'), snu = useRef<THREE.Group>(null), T = useRef(0), st = useMjukt(styrkur, 0.9), ly = useMjukt(lyf ? 1 : 0, 1)
  const e = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color().copy(HUD[0]) }, h: { value: HUD[0] }, k: { value: 0 } },
    vertexShader: 'varying vec3 q,n,w;void main(){q=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;w=m.xyz;gl_Position=projectionMatrix*m;}',
    fragmentShader: `uniform vec3 c,h;uniform float k;varying vec3 q,n,w;
      void main(){if(q.x>-2.05||q.y>-.62)discard;
        float b=1.-smoothstep(-1.62-.04*sin(q.x*17.),-1.36-.05*sin(q.x*13.+q.z*7.),q.y+(1.-k)*.32);
        vec3 u=normalize(gl_FrontFacing?n:-n);float d=.32+.62*max(0.,dot(u,normalize(vec3(-.4,.6,.75)))),f=pow(1.-max(0.,dot(u,normalize(-w))),2.5);
        vec3 a=mix(h,c,b*k);a*=1.-.65*smoothstep(-.85,-.62,q.y);
        gl_FragColor=vec4(a*d+vec3(.1,.09,.15)*f,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); (e.uniforms.c.value as THREE.Color).lerp(HUD[litur], Math.min(1, dt * 2)); e.uniforms.k.value = st.current; if (snu.current) snu.current.rotation.y = -0.75 + 0.35 * Math.sin(T.current * 0.45) })
  return <Rammi y={0.35} snu={[0.05, 0, 0]}>
    <group ref={snu} scale={2.75}><group rotation={[0, 0, Math.PI]}><group position={[2.78, 1.3, -0.63]}><mesh geometry={g.hud} material={e} raycast={() => null} /></group></group></group>
    {/* Kaldar agnir í loftinu */}
    {kuldi && <Agnir n={46} litur="#a8c8e0" ljos={0.3} r={0.035} f={(i, t, o) => { const u = (slembi(i, 2101) + t * (0.06 + 0.04 * slembi(i, 2102))) % 1; o.position.set(-2.9 + 5.8 * slembi(i, 2103) + 0.2 * Math.sin(t + i), 2.7 - 4.9 * u, -1 + 2.4 * slembi(i, 2104)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />}
    {/* Lyfið berst með blóðinu upp í fingurna */}
    <Agnir n={40} litur={LYF} ljos={0.35} r={0.05} f={(i, t, o) => { if (ly.current < 0.05) return false; const u = (slembi(i, 2105) + t * 0.14) % 1, d = (i % 4 - 1.5) * 0.32; o.position.set(d * (0.5 + 0.9 * u) + 0.1, -1.9 + 3.7 * u, 1.3); o.scale.setScalar(ly.current * Math.min(1, u * 7, (1 - u) * 7)) }}><octahedronGeometry args={[0.05, 0]} /></Agnir>
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Fingurnir = ({ v }: Senueigindi) => <Hond litur={v + 1} kuldi={v === 0} lykill={'r' + v} merki={['Slagæðarnar herpast', 'Súrefnið klárast', 'Blóðið flæðir aftur inn'][v]} />
export const Lyfin = ({ v }: Senueigindi) => <Hond litur={1} styrkur={v ? 0.35 : 1} kuldi lyf={!!v} lykill={'l' + v} merki={v ? 'Æðarnar slaka betur á' : 'Æðarnar herpast í kulda'} />

/* ---------- Húðin í þversniði ---------- */
const NK = 260, UT = new THREE.Vector3(0, 1, 0)
/** v 0: laust kollagen. v 1: þéttur örvefur. v 2: kalk sest í undirhúðina. */
export function Hudin({ v }: Senueigindi) {
  const k = useMjukt(v ? 1 : 0, 0.7), ka = useMjukt(v === 2 ? 1 : 0, 0.7), s = useMemo(() => new THREE.Vector3(), []), har = useRef<THREE.Group>(null)
  useFrame(() => { if (har.current) { har.current.scale.setScalar(Math.max(0.01, 1 - k.current)); har.current.visible = k.current < 0.95 } })
  const yfir = useMemo(() => { const g = new THREE.BoxGeometry(6, 0.3, 2.2, 80, 4, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, p.getY(i) + (p.getY(i) < 0 ? 0.09 * Math.sin(x * 7) * Math.cos(z * 6) : 0.025 * Math.sin(x * 9 + z * 4))) } g.computeVertexNormals(); return g }, [])
  return <Rammi y={0.35} snu={[0.24, -0.3, 0]}>
    <mesh geometry={yfir} position={[0, 1.65, 0]} raycast={() => null}><Mott c="#b8806c" /></mesh>
    {/* Kollagen */}
    <Agnir n={NK} litur={KOLL} ljos={0.04} f={(i, t, o) => {
      const synd = i % 2 === 0 || k.current > 0.02; if (!synd) return false
      const x = (slembi(i, 2111) - 0.5) * 5.4, y = 1.4 - 2.15 * slembi(i, 2112), z = (slembi(i, 2113) - 0.5) * 1.9, a = (slembi(i, 2114) - 0.5) * 2.6 * (1 - 0.88 * k.current)
      o.position.set(x + 0.02 * Math.sin(t + i), y, z); s.set(Math.cos(a), Math.sin(a), 0.5 * (slembi(i, 2115) - 0.5) * (1 - k.current)).normalize(); o.quaternion.setFromUnitVectors(UT, s); const f = (i % 2 === 0 ? 1 : k.current) * (1 + 0.55 * k.current); o.scale.set(f, 0.8 + 0.4 * k.current, f)
    }}><capsuleGeometry args={[0.045, 0.75, 6, 10]} /></Agnir>
    {/* Bandvefsfrumur sem búa það til */}
    <Agnir n={9} litur="#7a90d0" ljos={0.1} f={(i, t, o) => { if (i > 3 && k.current < 0.1) return false; o.position.set(-2.4 + 4.8 * ((i * 0.618) % 1), 1.1 - 1.7 * slembi(i, 2116), 1.08); o.rotation.z = 0.3 * Math.sin(i * 3); const p = (i > 3 ? k.current : 1) * (1 + 0.07 * Math.sin(t * 3 + i)); o.scale.set(0.3 * p, 0.12 * p, 0.12 * p) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    {/* Hár og svitakirtill sem hverfa */}
    <group ref={har} position={[1.55, 1.7, 0.4]}><mesh position={[0.05, 0.1, 0]} rotation={[0, 0, -0.15]} raycast={() => null}><cylinderGeometry args={[0.035, 0.06, 2.3, 14]} /><Mott c="#4a3024" /></mesh><mesh geometry={FRUMA} position={[-0.13, -1.1, 0]} scale={[0.17, 0.22, 0.17]} raycast={() => null}><Mott c="#6a4438" /></mesh></group>
    {/* Fitan undir */}
    <Agnir n={66} litur="#c8a050" ljos={0.03} f={(i, t, o) => { const r = Math.floor(i / 22), c = i % 22; o.position.set((c % 11 - 5) * 0.54 + (r % 2) * 0.27, -1.1 - r * 0.42, c < 11 ? 0.55 : -0.3); o.scale.setScalar(0.3 * (1 + 0.02 * Math.sin(t + i))) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    {/* Kalk */}
    <Agnir n={34} litur={KALK} ljos={0.08} f={(i, _t, o) => { const a = S(ka.current, 0.6 * slembi(i, 2117), 0.6 * slembi(i, 2117) + 0.35); if (a < 0.03) return false; const h = i % 2, w = i * 2.4, r = 0.42 * Math.sqrt(slembi(i, 2118)); o.position.set((h ? -1.35 : 0.85) + Math.cos(w) * r * 1.3, (h ? -0.85 : -1.2) + Math.sin(w) * r * 0.8, 1.0 + 0.15 * slembi(i, 2119)); o.rotation.set(i, i * 2, i); o.scale.setScalar(a * (0.12 + 0.12 * slembi(i, 2120))) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
    <Merki position={[-2.4, 2.25, 0]} texti="Yfirhúð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={['Laust net af kollageni', 'Þéttur örvefur', 'Kalk sest undir húðina'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Vélindað ---------- */
const VN = 110, VM = 34
/** v 0: bylgja ýtir bitanum niður. v 1: veggurinn er stífur, bitinn sígur hægt og magasýra kemst upp. */
export function Velindad({ v }: Senueigindi) {
  const k = useMjukt(v, 0.9), t0 = useTimi(v), biti = useRef<THREE.Mesh>(null), L = () => (v ? 9 : 4.5), u = () => (t0.current % L()) / L()
  const g = useMemo(() => { const q = new THREE.BufferGeometry(), ho: number[] = []; q.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((VN + 1) * (VM + 1) * 3), 3)); for (let i = 0; i < VN; i++) for (let j = 0; j < VM; j++) { const a = i * (VM + 1) + j; ho.push(a, a + 1, a + VM + 1, a + 1, a + VM + 2, a + VM + 1) } q.setIndex(ho); return q }, [])
  const by = () => 2.3 - 3.9 * u()
  useFrame(() => {
    const p = g.attributes.position as THREE.BufferAttribute, b = by()
    for (let i = 0; i <= VN; i++) {
      const y = 2.35 - 3.75 * (i / VN), hreyf = 1 - k.current, d = y - b
      const r = 0.52 + 0.1 * k.current + hreyf * (0.16 * Math.exp(-((d / 0.32) ** 2)) - 0.3 * Math.exp(-(((d - 0.62) / 0.3) ** 2))) - (0.3 - 0.24 * k.current) * S(-y, 0.95, 1.4) * (1 - hreyf * Math.exp(-((d / 0.5) ** 2)))
      for (let j = 0; j <= VM; j++) { const w = Math.PI * (0.96 + 1.08 * (j / VM)); p.setXYZ(i * (VM + 1) + j, Math.cos(w) * r, y, Math.sin(w) * r) }
    }
    p.needsUpdate = true; g.computeVertexNormals()
    if (biti.current) { biti.current.position.set(0, b, 0.02); const q = u(); biti.current.scale.setScalar(0.36 * Math.min(1, q * 12, (1 - q) * 10)); biti.current.rotation.set(t0.current * 0.5, 0, t0.current * 0.3) }
  })
  return <Rammi y={0.35} snu={[0.06, -0.12, 0]}>
    <mesh geometry={g} raycast={() => null}><Mott c="#c07a70" /></mesh>
    <mesh geometry={FRUMA} position={[0.55, -1.95, -0.1]} scale={[1.25, 0.62, 0.7]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b86a60" transparent opacity={0.42} depthWrite={false} roughness={0.6} side={THREE.DoubleSide} /></mesh>
    <mesh ref={biti} geometry={FRUMA} raycast={() => null}><Mott c="#c89a58" /></mesh>
    {/* Magasýra */}
    <Agnir n={70} litur="#b8c840" ljos={0.2} r={0.05} f={(i, t, o) => { if (i < 34) { const w = i * 2.4 + t * 0.4, r = Math.sqrt(slembi(i, 2131)); o.position.set(0.55 + Math.cos(w) * r * 0.95, -2.05 + Math.sin(w) * r * 0.32, 0.35); return } const q = (slembi(i, 2132) + t * 0.09) % 1; if (slembi(i, 2133) > k.current) return false; o.position.set((slembi(i, 2134) - 0.5) * 0.7, -1.5 + 2.1 * q, 0.25); o.scale.setScalar(Math.min(1, q * 7, (1 - q) * 4)) }} />
    <Merki position={[-1.5, 1.7, 0]} texti="Vélinda" flokkur="daufur" /><Merki position={[2.3, -1.6, 0]} texti="Magi" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Stífur veggur, sýran kemst upp' : 'Bylgja ýtir bitanum niður'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Mótefnin á litningunum ---------- */
const NM = 46
/** v 0: mótefnin setjast á mitti litninganna. v 1: þau setjast víða á DNA, þar sem ensímið er. */
export function Motefnid({ v }: Senueigindi) {
  const t0 = useTimi(v), g = useMemo(() => [1, 3, 8].map((n) => litningsnet(n, 0.0145)), []), X = [-1.75, 0, 1.75], hopur = useRef<(THREE.Group | null)[]>([])
  const y = useMemo(() => new THREE.CapsuleGeometry(0.035, 0.17, 6, 10), []), HAFT = useMemo(() => g.map((q) => { q.computeBoundingBox(); const b = q.boundingBox!, h = b.max.y - b.min.y, p = q.attributes.position; let m = 9, my = 0; for (let i = 0; i < p.count; i++) { const yy = p.getY(i); if (Math.abs(yy) > h * 0.42) continue; const r = Math.hypot(p.getX(i), p.getZ(i)); if (r < m) { m = r; my = yy } } return { my, h } }), [g])
  useFrame(({ clock }) => hopur.current.forEach((m, i) => { if (m) m.rotation.y = 0.5 * Math.sin(clock.elapsedTime * 0.5 + i) }))
  const sett = (i: number, t: number, o: THREE.Object3D) => {
    const c = i % 3, { my, h } = HAFT[c], a = S(t0.current, 0.2 + 2 * slembi(i, 2141), 1.4 + 2 * slembi(i, 2141)), hl = i % 2 ? 1 : -1, yy = v ? (slembi(i, 2142) - 0.5) * h * 0.92 : my + (slembi(i, 2142) - 0.5) * 0.3, x = X[c] + hl * (0.15 + 0.05 * slembi(i, 2143)) + hl * 1.6 * (1 - a)
    o.position.set(x, yy + 1.5 * (1 - a) * (slembi(i, 2144) - 0.5) + 0.02 * Math.sin(t * 2 + i), 0.12 + 0.2 * slembi(i, 2145)); return hl
  }
  return <Rammi y={0.35} snu={[0.05, -0.1, 0]}>
    {g.map((q, i) => <group key={i} ref={(m) => { hopur.current[i] = m }} position={[X[i], 0, 0]}><mesh geometry={q} raycast={() => null}><meshPhysicalMaterial color={['#a87ab8', '#c08a70', '#7a90c0'][i]} vertexColors roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh></group>)}
    {/* Mótefni: stofn og tveir armar */}
    {[0, 1, 2].map((d) => <Agnir key={d} n={NM} litur={MOT} ljos={0.2} f={(i, t, o) => { const hl = sett(i, t, o), w = d === 0 ? 0 : d === 1 ? 0.75 : -0.75; o.position.x += hl * (d === 0 ? 0.26 : 0.09); o.position.y += d === 0 ? 0 : 0.075 * (d === 1 ? 1 : -1); o.rotation.z = Math.PI / 2 + w * hl * -1 }}><primitive object={y} attach="geometry" /></Agnir>)}
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Mótefni gegn topoisomerase I' : 'Mótefnin sitja á centromere'} flokkur="fremst" />
  </Rammi>
}
export const Fjoldinn = () => <Punktar n={100} b={20} lit={75} c="#d08aa0" merki="Um 3 af hverjum 4 eru konur" />
